export const id = 317;
export const ids = [316, 317];
export const modules = {
  44458: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt,
      e: () => Lt
    });
    var kt = Bt(4610),
      St = Bt(1452),
      Nt = Bt(42139),
      gt = Bt(1338);

    function Lt(tt) {
      return `AchievementDifficulty-${tt}`
    }

    function Yt(tt) {
      let {
        difficulty: rt,
        labelShown: Bt = !0
      } = tt;
      const {
        t: Yt
      } = (0, St.B)(), Dt = kt.c.indexOf(rt) + 1;
      return (0, gt.jsxs)("span", {
        className: `AchievementDifficultyPips ${Lt(rt)}`,
        children: [(0, gt.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: kt.c.map(((tt, rt) => (0, gt.jsx)("span", {
            className: rt < Dt ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, tt)))
        }), (0, gt.jsx)("span", {
          className: Bt ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Nt.m)(Yt, rt)
        })]
      })
    }
  },
  44447: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(1452),
      gt = Bt(1338);

    function Lt(tt) {
      let {
        value: rt,
        target: Bt,
        compact: kt = !1
      } = tt;
      const {
        t: Lt,
        selectedLanguage: Yt
      } = (0, Nt.B)(), Dt = Lt("achievements:progress", {
        value: rt.toLocaleString(Yt.code),
        target: Bt.toLocaleString(Yt.code)
      });
      return (0, gt.jsxs)("div", {
        className: St()("AchievementProgress", {
          Compact: kt
        }),
        children: [(0, gt.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Bt,
          "aria-valuenow": rt,
          "aria-valuetext": Dt,
          children: (0, gt.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*rt/Bt)}%`
            }
          })
        }), (0, gt.jsx)("span", {
          className: "AchievementProgressLabel",
          children: Dt
        })]
      })
    }
  },
  44471: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Dt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(1452),
      gt = Bt(1815),
      Lt = Bt(42139),
      Yt = Bt(1338);

    function Dt(tt) {
      let {
        rarity: rt,
        className: Bt
      } = tt;
      const {
        t: kt,
        selectedLanguage: Dt
      } = (0, Nt.B)();
      return (0, Yt.jsxs)("span", {
        className: St()("AchievementRarityLabel", `AchievementRarity-${rt.tier}`, Bt),
        children: [(0, Yt.jsx)(gt.b, {
          name: "gem"
        }), (0, Lt.r)(kt, Dt.code, rt)]
      })
    }
  },
  44464: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Ut,
      f: () => xt,
      g: () => Wt,
      h: () => Lt,
      i: () => nt,
      m: () => ft,
      o: () => Kt,
      p: () => it,
      s: () => Dt,
      t: () => Mt,
      u: () => dt
    });
    var kt = Bt(4610),
      St = Bt(44436),
      Nt = Bt(44468);

    function gt(tt) {
      var rt, Bt;
      const kt = tt.filter((tt => null !== tt.unlockedAt)),
        St = null !== (rt = kt.at(-1)) && void 0 !== rt ? rt : tt[0],
        Nt = null !== (Bt = tt.slice(null === St.unlockedAt ? 0 : tt.indexOf(St) + 1).find((tt => null === tt.unlockedAt))) && void 0 !== Bt ? Bt : null,
        gt = kt.filter((tt => tt.toClaim));
      return {
        key: tt[0].key,
        tiers: tt,
        face: St,
        next: Nt,
        toClaim: gt
      }
    }

    function Lt(tt) {
      if (0 === tt.toClaim.length) return null;
      const rt = tt.toClaim.filter((tt => tt.claimableHere)),
        Bt = rt.length > 0 ? rt : tt.toClaim;
      let kt = 0;
      for (const St of Bt) kt += St.xp;
      return {
        keys: rt.map((tt => tt.key)),
        xp: kt,
        rewards: (0, St.k)(Bt.map((tt => tt.reward))),
        here: rt.length > 0
      }
    }

    function Yt(tt) {
      let rt = null;
      for (const Bt of tt.toClaim) Bt.claimableHere && (null === rt || Bt.unlockedAt > rt) && (rt = Bt.unlockedAt);
      return rt
    }

    function Dt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return xt((0, Nt.t)(tt, rt, Bt).filter((tt => !(0, kt.eb)(tt.definition, Bt))), (0, kt.W)(rt))
    }

    function dt(tt, rt) {
      return (0, kt.bb)(tt, rt).length > 0
    }

    function xt(tt, rt) {
      const Bt = new Map(tt.map((tt => [tt.id, tt]))),
        kt = new Map;
      for (const Nt of rt) {
        const tt = Nt.ids.flatMap((tt => {
          var rt;
          return null !== (rt = Bt.get(tt)) && void 0 !== rt ? rt : []
        }));
        for (const rt of Nt.ids) kt.set(rt, tt)
      }
      const St = [];
      for (const Nt of tt) {
        const tt = kt.get(Nt.id);
        tt ? tt[0] === Nt && St.push(gt(tt)) : St.push(gt([Nt]))
      }
      return St
    }

    function nt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const Bt = tt.scopes.filter((tt => tt !== kt.db)),
        St = tt => {
          if (tt.scope === kt.db) return Bt.length;
          const rt = Bt.indexOf(tt.scope);
          return -1 === rt ? Bt.length + 1 : rt
        };
      return tt.shown.sets.filter((tt => dt(tt, rt))).sort(((tt, rt) => St(tt) - St(rt)))
    }

    function Ut(tt, rt) {
      return tt.tiers.some((tt => tt.key === rt))
    }

    function Mt(tt, rt) {
      var Bt;
      return null !== (Bt = tt.tiers.find((tt => tt.key === rt))) && void 0 !== Bt ? Bt : tt.face
    }

    function it(tt, rt) {
      return tt.tiers.filter((tt => tt !== rt))
    }

    function Wt(tt, rt) {
      var Bt;
      return null !== (Bt = tt.find((tt => Ut(tt, rt)))) && void 0 !== Bt ? Bt : null
    }

    function ft(tt) {
      var rt, Bt;
      let kt = null;
      for (const gt of tt) {
        var St;
        const {
          next: tt
        } = gt;
        if (!tt || !(0, Nt.y)(tt)) continue;
        const rt = null === (St = kt) || void 0 === St ? void 0 : St.next;
        (!rt || (0, Nt.h)(tt, rt) < 0) && (kt = gt)
      }
      return null !== (rt = null === (Bt = kt) || void 0 === Bt ? void 0 : Bt.key) && void 0 !== rt ? rt : null
    }

    function Kt(tt, rt) {
      var Bt, kt, St, gt, Lt;
      let Dt = null;
      for (const Nt of rt) {
        const tt = Yt(Nt);
        null !== tt && (null === Dt || tt > Dt.at) && (Dt = {
          key: Nt.key,
          at: tt
        })
      }
      if (Dt) return Dt.key;
      const dt = null === (Bt = rt[0]) || void 0 === Bt ? void 0 : Bt.face.scope,
        xt = void 0 !== dt && tt.scopes.includes(dt) ? ft(rt) : null;
      if (null !== xt) return xt;
      const nt = null !== (kt = null !== (St = null !== (gt = rt.find((tt => {
        let {
          next: rt
        } = tt;
        return null !== rt && (0, Nt.y)(rt)
      }))) && void 0 !== gt ? gt : rt.find((tt => {
        let {
          next: rt
        } = tt;
        return null !== rt && !rt.hidden
      }))) && void 0 !== St ? St : rt.find((tt => {
        let {
          next: rt
        } = tt;
        return null !== rt
      }))) && void 0 !== kt ? kt : rt[0];
      return null !== (Lt = null === nt || void 0 === nt ? void 0 : nt.key) && void 0 !== Lt ? Lt : null
    }
  },
  44422: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => xt,
      g: () => Dt,
      i: () => Ut
    });
    var kt = Bt(69),
      St = Bt(44427);

    function Nt(tt) {
      let {
        achRarities: rt
      } = tt;
      return new Map(Object.entries(rt).map((tt => {
        let [rt, {
          achPercent: Bt,
          achTier: kt
        }] = tt;
        return [rt, {
          percent: Bt,
          tier: kt
        }]
      })))
    }
    var gt = Bt(1960),
      Lt = Bt(1375),
      Yt = Bt(13);

    function Dt() {
      const [tt, rt] = (0, kt.useState)((() => St.achievementClientState.getSnapshot()));
      return (0, kt.useEffect)((() => (rt(St.achievementClientState.getSnapshot()), St.achievementClientState.subscribe((() => {
        rt(St.achievementClientState.getSnapshot())
      })))), []), tt
    }
    const dt = new class {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = tt, this.now = rt, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      load() {
        const tt = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && tt - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = tt, this.fetchRarities().then((tt => {
          this.mocked || this.set(Nt(tt))
        }), (tt => {
          console.error("Failed to load achievement rarities", tt)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(tt) {
        this.mocked = !0, this.set(Nt(tt))
      }
      set(tt) {
        this.rarities = tt;
        for (const rt of this.listeners) rt()
      }
    }((async () => gt.e.makeSocialApiRequest("/social/get-achievement-rarity", await Lt.userContextManager.getCurrentUserContext())));

    function xt() {
      const [tt, rt] = (0, kt.useState)((() => dt.get()));
      return (0, kt.useEffect)((() => (dt.load(), rt(dt.get()), dt.subscribe((() => {
        rt(dt.get())
      })))), []), tt
    }
    const nt = (0, kt.createContext)(null);

    function Ut() {
      const tt = (0, kt.useContext)(nt),
        {
          gameState: rt
        } = (0, Yt.j)(["gameState"]),
        {
          hasRecord: Bt
        } = Dt();
      return null !== tt && void 0 !== tt ? tt : "inGame" === rt && Bt
    }
  },
  44461: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => xt,
      e: () => it,
      h: () => Xt,
      k: () => Kt,
      o: () => ft,
      r: () => Wt,
      u: () => Qt
    });
    var kt = Bt(69),
      St = Bt(4610),
      Nt = Bt(44464),
      gt = Bt(42139),
      Lt = Bt(44468);
    const Yt = 6e4,
      Dt = 60 * Yt,
      dt = 24 * Dt;

    function xt(tt, rt) {
      const Bt = tt - rt;
      return Bt <= 0 ? null : Bt >= dt ? {
        unit: "days",
        count: Math.floor(Bt / dt)
      } : Bt >= Dt ? {
        unit: "hours",
        count: Math.floor(Bt / Dt)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(Bt / Yt))
      }
    }

    function nt(tt) {
      let {
        retiresAt: rt
      } = tt;
      return void 0 === rt ? null : Date.parse(rt)
    }

    function Ut(tt) {
      return tt.hidesCountdown ? null : nt(tt)
    }

    function Mt(tt, rt) {
      return (0, St.eb)(tt, rt) ? null : Ut(tt)
    }

    function it(tt, rt) {
      let Bt = null;
      for (const kt of tt.tiers) {
        const tt = null === kt.unlockedAt ? Mt(kt.definition, rt) : null;
        null !== tt && (null === Bt || tt < Bt) && (Bt = tt)
      }
      return Bt
    }

    function Wt(tt) {
      const rt = Object.values(tt.achievements).map((tt => {
        var rt;
        return null !== (rt = Ut(tt)) && void 0 !== rt ? rt : Number.NaN
      }));
      return rt.length > 0 && !Number.isNaN(rt[0]) && rt.every((tt => tt === rt[0])) ? rt[0] : null
    }

    function ft(tt) {
      if (void 0 === tt.retiresAt) return null;
      const rt = void 0 === tt.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(tt.addedAt);
      return Math.max(rt, Date.parse(tt.retiresAt) - dt)
    }

    function Kt(tt, rt, Bt, kt) {
      let {
        definition: Nt,
        unlockedAt: Lt
      } = Bt;
      const Yt = null === Lt ? Mt(Nt, kt) : null,
        Dt = null === Yt ? null : xt(Yt, kt);
      if (null !== Dt) return (0, gt.p)(tt, rt, Dt);
      if (!(0, St.eb)(Nt, kt)) return null;
      const dt = ft(Nt);
      return null === dt ? tt("achievements:limitedTime") : tt("achievements:limitedTimeOn", {
        date: (0, gt.f)(rt, dt)
      })
    }

    function Zt(tt, rt, Bt) {
      const kt = Object.keys(rt.achievements).filter((tt => (0, St.eb)(rt.achievements[tt], Bt))).map((Bt => (0, Lt.n)(tt, rt, Bt))).filter((tt => null !== tt.unlockedAt)),
        gt = Object.keys(rt.counters).map((tt => ({
          counter: tt,
          ids: (0, St.H)(rt, tt)
        })));
      return (0, Nt.f)(kt, gt)
    }

    function Xt(tt, rt) {
      const Bt = [],
        kt = [];
      for (const St of tt.shown.sets) {
        const gt = Zt(tt, St, rt);
        0 !== gt.length && ((0, Nt.u)(St, rt) ? Bt.push(...gt) : kt.push({
          set: St,
          badges: gt
        }))
      }
      return Bt.length > 0 ? [{
        set: null,
        badges: Bt
      }, ...kt] : kt
    }

    function Qt(tt) {
      const [rt, Bt] = (0, kt.useState)(Date.now);
      let Nt = Number.POSITIVE_INFINITY;
      for (const kt of tt)
        for (const tt of Object.values(kt.achievements)) {
          const Bt = (0, St.eb)(tt, rt) ? null : nt(tt);
          Nt = Math.min(Nt, null !== Bt && void 0 !== Bt ? Bt : Number.POSITIVE_INFINITY)
        }
      return (0, kt.useEffect)((() => {
        if (Nt === Number.POSITIVE_INFINITY) return;
        const tt = setTimeout((() => {
          Bt(Date.now())
        }), Math.min(Yt, Nt - rt));
        return () => {
          clearTimeout(tt)
        }
      }), [rt, Nt]), rt
    }
  },
  44468: (tt, rt, Bt) => {
    Bt.d(rt, {
      B: () => Xt,
      C: () => jt,
      e: () => Mt,
      h: () => ht,
      k: () => ft,
      n: () => Ut,
      q: () => Wt,
      t: () => Zt,
      w: () => it,
      y: () => wt
    });
    var kt = Bt(147),
      St = Bt(4610),
      Nt = Bt(4607),
      gt = Bt(42123),
      Lt = Bt(44411),
      Yt = Bt(41701),
      Dt = Bt(4598);
    const dt = new Map;

    function xt(tt) {
      let rt = dt.get(tt);
      if (!rt) {
        rt = new Map;
        for (const Bt of (0, St.W)(tt)) Bt.ids.forEach(((tt, kt) => {
          rt.set(tt, {
            index: kt + 1,
            count: Bt.ids.length
          })
        }));
        dt.set(tt, rt)
      }
      return rt
    }

    function nt(tt, rt) {
      var Bt;
      const kt = null === (Bt = rt.progress) || void 0 === Bt ? void 0 : Bt.counter;
      return tt.scope === St.db && void 0 !== kt && St.t.includes(kt)
    }

    function Ut(tt, rt, Bt) {
      var Lt, Yt, Dt, dt;
      const Ut = rt.achievements[Bt],
        Mt = (0, Nt.f)(rt.scope, Bt),
        it = Object.hasOwn(tt.unlocks, Mt) ? tt.unlocks[Mt] : null,
        Wt = tt.unclaimed.includes(Mt),
        ft = null !== (Lt = null === (Yt = Ut.progress) || void 0 === Yt ? void 0 : Yt.target) && void 0 !== Lt ? Lt : 0,
        Kt = Ut.progress && (0, Nt.f)(rt.scope, Ut.progress.counter),
        Zt = Kt && Object.hasOwn(tt.counters, Kt) ? tt.counters[Kt] : 0,
        Xt = void 0 !== tt.otherPlayer,
        Qt = !Xt && null === it && void 0 !== Ut.progress && ft > 1;
      return {
        key: Mt,
        scope: rt.scope,
        id: Bt,
        definition: Ut,
        difficulty: (0, St.E)(Ut),
        xp: (0, St.Z)(Ut),
        unlockedAt: it,
        undated: Xt && null !== it,
        toClaim: Wt,
        claimableHere: Wt && gt.d.isClaimableIn(Mt, tt.rewardScopes),
        reward: gt.d.getReward(Mt),
        progress: Qt ? {
          value: Math.min(Zt, ft),
          target: ft
        } : null,
        tier: null !== (Dt = xt(rt).get(Bt)) && void 0 !== Dt ? Dt : null,
        hidden: null === it && !0 === Ut.secret,
        meta: nt(rt, Ut),
        progressLimit: (0, St.L)(rt, Ut),
        companion: null === it ? null : null !== (dt = (0, kt.c)(tt.companions, Mt)) && void 0 !== dt ? dt : null,
        countsIn: (0, St.D)(rt, Bt),
        countsInMaxPerMinute: (0, St.O)(rt, Ut)
      }
    }

    function Mt(tt, rt, Bt) {
      var St, Nt;
      const Dt = (0, kt.f)();
      for (const kt of rt.achUnlocked) Dt[kt] = 0;
      return {
        hasRecord: !0,
        releasedScopes: Bt,
        shown: (0, Lt.c)(gt.d, Bt).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: Dt,
        claims: Dt,
        counters: (0, kt.f)(),
        xp: null !== (St = tt.achXp) && void 0 !== St ? St : 0,
        level: (0, Yt.m)(null !== (Nt = tt.achXp) && void 0 !== Nt ? Nt : 0),
        unclaimed: [],
        claimable: [],
        showcase: tt.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, kt.f)(),
        otherPlayer: {
          secrets: rt.achSecrets
        }
      }
    }

    function it(tt, rt) {
      var Bt, St, Nt;
      return null !== (Bt = (0, kt.c)(null !== (St = null === (Nt = tt.otherPlayer) || void 0 === Nt ? void 0 : Nt.secrets) && void 0 !== St ? St : {}, rt)) && void 0 !== Bt ? Bt : 0
    }

    function Wt(tt) {
      const rt = new Map;
      for (const {
          definition: kt
        }
        of tt) {
        var Bt;
        if (kt.hint) rt.set(kt.hint, (null !== (Bt = rt.get(kt.hint)) && void 0 !== Bt ? Bt : 0) + 1)
      }
      return [...rt]
    }

    function ft(tt, rt) {
      const Bt = (0, Nt.l)(rt),
        kt = Bt && tt.shown.getAchievementSet(Bt.scope);
      return kt && Object.hasOwn(kt.achievements, Bt.name) ? Ut(tt, kt, Bt.name) : null
    }

    function Kt(tt, rt) {
      return (0, Dt.e)(rt) || Object.hasOwn(tt.unlocks, rt)
    }

    function Zt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(rt.achievements).map((Bt => Ut(tt, rt, Bt))).filter((rt => Kt(tt, rt.key) && (!(0, St.eb)(rt.definition, Bt) || null !== rt.unlockedAt)))
    }

    function Xt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        kt = 0,
        gt = 0,
        Lt = 0;
      const Yt = [];
      for (const Dt of (0, St.bb)(rt, Bt)) {
        const Bt = (0, Nt.f)(rt.scope, Dt);
        if (!Kt(tt, Bt)) continue;
        Yt.push(Dt);
        const dt = (0, St.Z)(rt.achievements[Dt]);
        Lt += dt, Object.hasOwn(tt.unlocks, Bt) && (kt++, gt += Object.hasOwn(tt.claims, Bt) ? dt : 0)
      }
      return kt = Math.min(Yt.length, kt + it(tt, rt.scope)), {
        scope: rt.scope,
        unlocked: kt,
        total: Yt.length,
        toClaim: tt.unclaimed.filter((tt => {
          const Bt = (0, Nt.l)(tt);
          return (null === Bt || void 0 === Bt ? void 0 : Bt.scope) === rt.scope && Yt.includes(Bt.name)
        })).length,
        earnedXp: gt,
        totalXp: Lt,
        fraction: 0 === Yt.length ? 0 : kt / Yt.length,
        mastered: Yt.length > 0 && kt === Yt.length
      }
    }

    function Qt(tt) {
      return null === tt.progress ? 0 : tt.progress.value / tt.progress.target
    }

    function wt(tt) {
      return null === tt.unlockedAt && !tt.hidden && !(0, St.eb)(tt.definition) && null !== tt.progress && tt.progress.value > 0
    }

    function ht(tt, rt) {
      return Qt(rt) - Qt(tt) || tt.xp - rt.xp
    }
    const Ot = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function jt(tt) {
      let rt = tt,
        Bt = "";
      for (const [kt, St] of Ot)
        for (; rt >= kt;) Bt += St, rt -= kt;
      return Bt
    }
  },
  42152: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      getPlayerAchievementsRequest: () => Qt,
      invalidatePlayerAchievements: () => it,
      prefetchPlayerAchievements: () => wt,
      usePlayerAchievements: () => ht
    });
    var kt = Bt(69),
      St = Bt(2188),
      Nt = Bt.n(St),
      gt = Bt(459),
      Lt = Bt(467),
      Yt = Bt(2362),
      Dt = Bt(1960),
      dt = Bt(2200),
      xt = Bt(2194),
      nt = Bt(1366);
    const Ut = new(Nt())({
        ttl: 6e4,
        max: 100
      }),
      Mt = new Set;

    function it() {
      Ut.clear();
      for (const tt of Mt) tt()
    }

    function Wt(tt) {
      var rt, Bt, kt;
      return `${null!==(rt=tt.playerUrlId)&&void 0!==rt?rt:""}|${null!==(Bt=tt.playerLowerCaseName)&&void 0!==Bt?Bt:""}|${null!==(kt=tt.achScope)&&void 0!==kt?kt:""}|${!0===tt.achAll}`
    }
    const ft = new Set([420, 435]),
      Kt = new WeakSet;
    const Zt = 1500;

    function Xt(tt, rt) {
      const Bt = Wt(rt),
        kt = Ut.get(Bt);
      if ((null === kt || void 0 === kt ? void 0 : kt.userContext) === tt) return kt.response;
      const St = async function(tt, rt) {
        try {
          return await tt()
        } catch (kt) {
          var Bt;
          if (!(kt instanceof gt.c) || 429 !== kt.httpCode) throw kt;
          if (await (0, Lt.I)((0, dt.l)(Math.max(Zt, null !== (Bt = kt.retryAfterMs) && void 0 !== Bt ? Bt : 0))), !rt()) throw Kt.add(kt), kt;
          return tt()
        }
      }((() => Dt.e.makeSocialApiRequest("/social/get-player-achievements", tt, rt)), (() => {
        var tt;
        return (null === (tt = Ut.get(Bt)) || void 0 === tt ? void 0 : tt.response) === St
      })).then((tt => function(tt) {
        var rt, Bt;
        return null === tt.achView ? tt : {
          ...tt,
          achReleasedScopes: null !== (rt = tt.achReleasedScopes) && void 0 !== rt ? rt : [],
          achOwnAll: null !== (Bt = tt.achOwnAll) && void 0 !== Bt ? Bt : null
        }
      }(tt)));
      return Ut.set(Bt, {
        userContext: tt,
        response: St
      }), St.catch((tt => {
        var rt;
        ! function(tt) {
          tt instanceof gt.c && ft.has(tt.httpCode) || tt instanceof Error && Kt.has(tt) || (0, Yt.reportClientError)("uncaught", tt, `achievements_${(0,xt.g)(tt)}`)
        }(tt), (null === (rt = Ut.get(Bt)) || void 0 === rt ? void 0 : rt.response) === St && Ut.delete(Bt)
      })), St
    }

    function Qt(tt) {
      return tt.urlId ? {
        playerUrlId: tt.urlId
      } : {
        playerLowerCaseName: tt.name.toLowerCase()
      }
    }

    function wt(tt, rt) {
      Xt(tt, Qt(rt))
    }

    function ht(tt) {
      const {
        userContext: rt,
        isUserContextUpdating: Bt
      } = (0, nt.e)(), St = null === tt || void 0 === tt ? void 0 : tt.playerUrlId, Nt = null === tt || void 0 === tt ? void 0 : tt.playerLowerCaseName, gt = null === tt || void 0 === tt ? void 0 : tt.achScope, Lt = null === tt || void 0 === tt ? void 0 : tt.achAll, Yt = tt && Wt(tt), [Dt, dt] = (0, kt.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [xt, Ut] = (0, kt.useState)(0);
      return (0, kt.useEffect)((() => {
        const tt = () => {
          Ut((tt => tt + 1))
        };
        return Mt.add(tt), () => {
          Mt.delete(tt)
        }
      }), []), (0, kt.useEffect)((() => {
        if (null === Yt || Bt) return;
        let tt = !0;
        return dt((tt => tt.key === Yt && tt.userContext === rt && "loaded" === tt.state.status ? tt : {
          key: Yt,
          userContext: rt,
          state: {
            status: "loading"
          }
        })), Xt(rt, {
          playerUrlId: St,
          playerLowerCaseName: Nt,
          achScope: gt,
          achAll: Lt
        }).then((Bt => {
          tt && dt({
            key: Yt,
            userContext: rt,
            state: {
              status: "loaded",
              response: Bt
            }
          })
        })).catch((Bt => {
          console.error("Failed to load player achievements", Bt), tt && dt({
            key: Yt,
            userContext: rt,
            state: {
              status: "failed"
            }
          })
        })), () => {
          tt = !1
        }
      }), [Yt, Bt, rt, xt]), Dt.key === Yt ? Dt.state : {
        status: "loading"
      }
    }
  },
  42593: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => St,
      f: () => kt,
      h: () => Lt
    });
    const kt = "Plugin|Achievements",
      St = 8,
      Nt = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function gt(tt) {
      return "object" === typeof tt && null !== tt && !Array.isArray(tt)
    }

    function Lt(tt) {
      return gt(tt) && Nt.includes(tt.achKind) ? tt : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  44453: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);