export const id = 321;
export const ids = [320, 321];
export const modules = {
  44911: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Zh,
      f: () => vh
    });
    var xh = Bh(5052),
      Vh = Bh(1467),
      kh = Bh(42561),
      Oh = Bh(1364);

    function vh(hh) {
      return `AchievementDifficulty-${hh}`
    }

    function Zh(hh) {
      let {
        difficulty: bh,
        labelShown: Bh = !0
      } = hh;
      const {
        t: Zh
      } = (0, Vh.D)(), Rh = xh.g.indexOf(bh) + 1;
      return (0, Oh.jsxs)("span", {
        className: `AchievementDifficultyPips ${vh(bh)}`,
        children: [(0, Oh.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: xh.g.map(((hh, bh) => (0, Oh.jsx)("span", {
            className: bh < Rh ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, hh)))
        }), (0, Oh.jsx)("span", {
          className: Bh ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, kh.j)(Zh, bh)
        })]
      })
    }
  },
  44902: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1467),
      Oh = Bh(1364);

    function vh(hh) {
      let {
        value: bh,
        target: Bh,
        compact: xh = !1
      } = hh;
      const {
        t: vh,
        selectedLanguage: Zh
      } = (0, kh.D)(), Rh = vh("achievements:progress", {
        value: bh.toLocaleString(Zh.code),
        target: Bh.toLocaleString(Zh.code)
      });
      return (0, Oh.jsxs)("div", {
        className: Vh()("AchievementProgress", {
          Compact: xh
        }),
        children: [(0, Oh.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Bh,
          "aria-valuenow": bh,
          "aria-valuetext": Rh,
          children: (0, Oh.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*bh/Bh)}%`
            }
          })
        }), (0, Oh.jsx)("span", {
          className: "AchievementProgressLabel",
          children: Rh
        })]
      })
    }
  },
  44928: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Rh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1467),
      Oh = Bh(1835),
      vh = Bh(42561),
      Zh = Bh(1364);

    function Rh(hh) {
      let {
        rarity: bh,
        className: Bh
      } = hh;
      const {
        t: xh,
        selectedLanguage: Rh
      } = (0, kh.D)();
      return (0, Zh.jsxs)("span", {
        className: Vh()("AchievementRarityLabel", `AchievementRarity-${bh.tier}`, Bh),
        children: [(0, Zh.jsx)(Oh.b, {
          name: "gem"
        }), (0, vh.s)(xh, Rh.code, bh)]
      })
    }
  },
  44920: (hh, bh, Bh) => {
    Bh.d(bh, {
      B: () => nh,
      c: () => Th,
      g: () => oh,
      k: () => fh,
      n: () => vh,
      q: () => Wh,
      r: () => Xh,
      t: () => Kh,
      v: () => th,
      y: () => Rh,
      z: () => Hh
    });
    var xh = Bh(5052),
      Vh = Bh(44892),
      kh = Bh(44923);

    function Oh(hh) {
      var bh, Bh;
      const xh = hh.filter((hh => null !== hh.unlockedAt)),
        Vh = null !== (bh = xh.at(-1)) && void 0 !== bh ? bh : hh[0],
        kh = null !== (Bh = hh.slice(null === Vh.unlockedAt ? 0 : hh.indexOf(Vh) + 1).find((hh => null === hh.unlockedAt))) && void 0 !== Bh ? Bh : null,
        Oh = xh.filter((hh => hh.toClaim));
      return {
        key: hh[0].key,
        tiers: hh,
        face: Vh,
        next: kh,
        toClaim: Oh
      }
    }

    function vh(hh) {
      if (0 === hh.toClaim.length) return null;
      const bh = hh.toClaim.filter((hh => hh.claimableHere)),
        Bh = bh.length > 0 ? bh : hh.toClaim;
      let xh = 0;
      for (const Vh of Bh) xh += Vh.xp;
      return {
        keys: bh.map((hh => hh.key)),
        xp: xh,
        rewards: (0, Vh.i)(Bh.map((hh => hh.reward))),
        here: bh.length > 0
      }
    }

    function Zh(hh) {
      let bh = null;
      for (const Bh of hh.toClaim) Bh.claimableHere && (null === bh || Bh.unlockedAt > bh) && (bh = Bh.unlockedAt);
      return bh
    }

    function Rh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return oh((0, kh.o)(hh, bh, Bh).filter((hh => !(0, xh.ub)(hh.definition, Bh))), (0, xh.ib)(bh))
    }

    function nh(hh, bh) {
      return (0, xh.ob)(hh, bh).length > 0
    }

    function oh(hh, bh) {
      const Bh = new Map(hh.map((hh => [hh.id, hh]))),
        xh = new Map;
      for (const kh of bh) {
        const hh = kh.ids.flatMap((hh => {
          var bh;
          return null !== (bh = Bh.get(hh)) && void 0 !== bh ? bh : []
        }));
        for (const bh of kh.ids) xh.set(bh, hh)
      }
      const Vh = [];
      for (const kh of hh) {
        const hh = xh.get(kh.id);
        hh ? hh[0] === kh && Vh.push(Oh(hh)) : Vh.push(Oh([kh]))
      }
      return Vh
    }

    function Wh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const Bh = hh.scopes.filter((hh => hh !== xh.qb)),
        Vh = hh => {
          if (hh.scope === xh.qb) return Bh.length;
          const bh = Bh.indexOf(hh.scope);
          return -1 === bh ? Bh.length + 1 : bh
        };
      return hh.shown.sets.filter((hh => nh(hh, bh))).sort(((hh, bh) => Vh(hh) - Vh(bh)))
    }

    function Th(hh, bh) {
      return hh.tiers.some((hh => hh.key === bh))
    }

    function Hh(hh, bh) {
      var Bh;
      return null !== (Bh = hh.tiers.find((hh => hh.key === bh))) && void 0 !== Bh ? Bh : hh.face
    }

    function th(hh, bh) {
      return hh.tiers.filter((hh => hh !== bh))
    }

    function fh(hh, bh) {
      var Bh;
      return null !== (Bh = hh.find((hh => Th(hh, bh)))) && void 0 !== Bh ? Bh : null
    }

    function Xh(hh) {
      var bh, Bh;
      let xh = null;
      for (const Oh of hh) {
        var Vh;
        const {
          next: hh
        } = Oh;
        if (!hh || !(0, kh.w)(hh)) continue;
        const bh = null === (Vh = xh) || void 0 === Vh ? void 0 : Vh.next;
        (!bh || (0, kh.f)(hh, bh) < 0) && (xh = Oh)
      }
      return null !== (bh = null === (Bh = xh) || void 0 === Bh ? void 0 : Bh.key) && void 0 !== bh ? bh : null
    }

    function Kh(hh, bh) {
      var Bh, xh, Vh, Oh, vh;
      let Rh = null;
      for (const kh of bh) {
        const hh = Zh(kh);
        null !== hh && (null === Rh || hh > Rh.at) && (Rh = {
          key: kh.key,
          at: hh
        })
      }
      if (Rh) return Rh.key;
      const nh = null === (Bh = bh[0]) || void 0 === Bh ? void 0 : Bh.face.scope,
        oh = void 0 !== nh && hh.scopes.includes(nh) ? Xh(bh) : null;
      if (null !== oh) return oh;
      const Wh = null !== (xh = null !== (Vh = null !== (Oh = bh.find((hh => {
        let {
          next: bh
        } = hh;
        return null !== bh && (0, kh.w)(bh)
      }))) && void 0 !== Oh ? Oh : bh.find((hh => {
        let {
          next: bh
        } = hh;
        return null !== bh && !bh.hidden
      }))) && void 0 !== Vh ? Vh : bh.find((hh => {
        let {
          next: bh
        } = hh;
        return null !== bh
      }))) && void 0 !== xh ? xh : bh[0];
      return null !== (vh = null === Wh || void 0 === Wh ? void 0 : Wh.key) && void 0 !== vh ? vh : null
    }
  },
  44888: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => oh,
      d: () => Rh,
      g: () => Th
    });
    var xh = Bh(52),
      Vh = Bh(44890);

    function kh(hh) {
      let {
        achRarities: bh
      } = hh;
      return new Map(Object.entries(bh).map((hh => {
        let [bh, {
          achPercent: Bh,
          achTier: xh
        }] = hh;
        return [bh, {
          percent: Bh,
          tier: xh
        }]
      })))
    }
    var Oh = Bh(1965),
      vh = Bh(1391),
      Zh = Bh(19);

    function Rh() {
      const [hh, bh] = (0, xh.useState)((() => Vh.achievementClientState.getSnapshot()));
      return (0, xh.useEffect)((() => (bh(Vh.achievementClientState.getSnapshot()), Vh.achievementClientState.subscribe((() => {
        bh(Vh.achievementClientState.getSnapshot())
      })))), []), hh
    }
    const nh = new class {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = hh, this.now = bh, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(hh) {
        return this.listeners.add(hh), () => {
          this.listeners.delete(hh)
        }
      }
      load() {
        const hh = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && hh - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = hh, this.fetchRarities().then((hh => {
          this.mocked || this.set(kh(hh))
        }), (hh => {
          console.error("Failed to load achievement rarities", hh)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(hh) {
        this.mocked = !0, this.set(kh(hh))
      }
      set(hh) {
        this.rarities = hh;
        for (const bh of this.listeners) bh()
      }
    }((async () => Oh.c.makeSocialApiRequest("/social/get-achievement-rarity", await vh.userContextManager.getCurrentUserContext())));

    function oh() {
      const [hh, bh] = (0, xh.useState)((() => nh.get()));
      return (0, xh.useEffect)((() => (nh.load(), bh(nh.get()), nh.subscribe((() => {
        bh(nh.get())
      })))), []), hh
    }
    const Wh = (0, xh.createContext)(null);

    function Th() {
      const hh = (0, xh.useContext)(Wh),
        {
          gameState: bh
        } = (0, Zh.m)(["gameState"]),
        {
          hasRecord: Bh
        } = Rh();
      return null !== hh && void 0 !== hh ? hh : "inGame" === bh && Bh
    }
  },
  44915: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => oh,
      h: () => th,
      k: () => wh,
      l: () => Kh,
      p: () => Xh,
      q: () => fh,
      u: () => lh
    });
    var xh = Bh(52),
      Vh = Bh(5052),
      kh = Bh(44920),
      Oh = Bh(42561),
      vh = Bh(44923);
    const Zh = 6e4,
      Rh = 60 * Zh,
      nh = 24 * Rh;

    function oh(hh, bh) {
      const Bh = hh - bh;
      return Bh <= 0 ? null : Bh >= nh ? {
        unit: "days",
        count: Math.floor(Bh / nh)
      } : Bh >= Rh ? {
        unit: "hours",
        count: Math.floor(Bh / Rh)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(Bh / Zh))
      }
    }

    function Wh(hh) {
      let {
        retiresAt: bh
      } = hh;
      return void 0 === bh ? null : Date.parse(bh)
    }

    function Th(hh) {
      return hh.hidesCountdown ? null : Wh(hh)
    }

    function Hh(hh, bh) {
      return (0, Vh.ub)(hh, bh) ? null : Th(hh)
    }

    function th(hh, bh) {
      let Bh = null;
      for (const xh of hh.tiers) {
        const hh = null === xh.unlockedAt ? Hh(xh.definition, bh) : null;
        null !== hh && (null === Bh || hh < Bh) && (Bh = hh)
      }
      return Bh
    }

    function fh(hh) {
      const bh = Object.values(hh.achievements).map((hh => {
        var bh;
        return null !== (bh = Th(hh)) && void 0 !== bh ? bh : Number.NaN
      }));
      return bh.length > 0 && !Number.isNaN(bh[0]) && bh.every((hh => hh === bh[0])) ? bh[0] : null
    }

    function Xh(hh) {
      if (void 0 === hh.retiresAt) return null;
      const bh = void 0 === hh.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(hh.addedAt);
      return Math.max(bh, Date.parse(hh.retiresAt) - nh)
    }

    function Kh(hh, bh, Bh, xh) {
      let {
        definition: kh,
        unlockedAt: vh
      } = Bh;
      const Zh = null === vh ? Hh(kh, xh) : null,
        Rh = null === Zh ? null : oh(Zh, xh);
      if (null !== Rh) return (0, Oh.n)(hh, bh, Rh);
      if (!(0, Vh.ub)(kh, xh)) return null;
      const nh = Xh(kh);
      return null === nh ? hh("achievements:limitedTime") : hh("achievements:limitedTimeOn", {
        date: (0, Oh.f)(bh, nh)
      })
    }

    function mh(hh, bh, Bh) {
      const xh = Object.keys(bh.achievements).filter((hh => (0, Vh.ub)(bh.achievements[hh], Bh))).map((Bh => (0, vh.l)(hh, bh, Bh))).filter((hh => null !== hh.unlockedAt)),
        Oh = Object.keys(bh.counters).map((hh => ({
          counter: hh,
          ids: (0, Vh.T)(bh, hh)
        })));
      return (0, kh.g)(xh, Oh)
    }

    function wh(hh, bh) {
      const Bh = [],
        xh = [];
      for (const Vh of hh.shown.sets) {
        const Oh = mh(hh, Vh, bh);
        0 !== Oh.length && ((0, kh.B)(Vh, bh) ? Bh.push(...Oh) : xh.push({
          set: Vh,
          badges: Oh
        }))
      }
      return Bh.length > 0 ? [{
        set: null,
        badges: Bh
      }, ...xh] : xh
    }

    function lh(hh) {
      const [bh, Bh] = (0, xh.useState)(Date.now);
      let kh = Number.POSITIVE_INFINITY;
      for (const xh of hh)
        for (const hh of Object.values(xh.achievements)) {
          const Bh = (0, Vh.ub)(hh, bh) ? null : Wh(hh);
          kh = Math.min(kh, null !== Bh && void 0 !== Bh ? Bh : Number.POSITIVE_INFINITY)
        }
      return (0, xh.useEffect)((() => {
        if (kh === Number.POSITIVE_INFINITY) return;
        const hh = setTimeout((() => {
          Bh(Date.now())
        }), Math.min(Zh, kh - bh));
        return () => {
          clearTimeout(hh)
        }
      }), [bh, kh]), bh
    }
  },
  44923: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => Qh,
      c: () => Hh,
      f: () => ih,
      j: () => Xh,
      l: () => Th,
      m: () => fh,
      o: () => mh,
      s: () => th,
      w: () => Ch,
      y: () => wh
    });
    var xh = Bh(119),
      Vh = Bh(5052),
      kh = Bh(5049),
      Oh = Bh(42542),
      vh = Bh(44872),
      Zh = Bh(42090),
      Rh = Bh(5034);
    const nh = new Map;

    function oh(hh) {
      let bh = nh.get(hh);
      if (!bh) {
        bh = new Map;
        for (const Bh of (0, Vh.ib)(hh)) Bh.ids.forEach(((hh, xh) => {
          bh.set(hh, {
            index: xh + 1,
            count: Bh.ids.length
          })
        }));
        nh.set(hh, bh)
      }
      return bh
    }

    function Wh(hh, bh) {
      var Bh;
      const xh = null === (Bh = bh.progress) || void 0 === Bh ? void 0 : Bh.counter;
      return hh.scope === Vh.qb && void 0 !== xh && Vh.J.includes(xh)
    }

    function Th(hh, bh, Bh) {
      var vh, Zh, Rh, nh;
      const Th = bh.achievements[Bh],
        Hh = (0, kh.i)(bh.scope, Bh),
        th = Object.hasOwn(hh.unlocks, Hh) ? hh.unlocks[Hh] : null,
        fh = hh.unclaimed.includes(Hh),
        Xh = null !== (vh = null === (Zh = Th.progress) || void 0 === Zh ? void 0 : Zh.target) && void 0 !== vh ? vh : 0,
        Kh = Th.progress && (0, kh.i)(bh.scope, Th.progress.counter),
        mh = Kh && Object.hasOwn(hh.counters, Kh) ? hh.counters[Kh] : 0,
        wh = void 0 !== hh.otherPlayer,
        lh = !wh && null === th && void 0 !== Th.progress && Xh > 1;
      return {
        key: Hh,
        scope: bh.scope,
        id: Bh,
        definition: Th,
        difficulty: (0, Vh.R)(Th),
        xp: (0, Vh.mb)(Th),
        unlockedAt: th,
        undated: wh && null !== th,
        toClaim: fh,
        claimableHere: fh && Oh.e.isClaimableIn(Hh, hh.rewardScopes),
        reward: Oh.e.getReward(Hh),
        progress: lh ? {
          value: Math.min(mh, Xh),
          target: Xh
        } : null,
        tier: null !== (Rh = oh(bh).get(Bh)) && void 0 !== Rh ? Rh : null,
        hidden: null === th && !0 === Th.secret,
        meta: Wh(bh, Th),
        progressLimit: (0, Vh.W)(bh, Th),
        companion: null === th ? null : null !== (nh = (0, xh.c)(hh.companions, Hh)) && void 0 !== nh ? nh : null,
        countsIn: (0, Vh.P)(bh, Bh),
        countsInMaxPerMinute: (0, Vh._)(bh, Th)
      }
    }

    function Hh(hh, bh, Bh) {
      var Vh, kh;
      const Rh = (0, xh.f)();
      for (const xh of bh.achUnlocked) Rh[xh] = 0;
      return {
        hasRecord: !0,
        releasedScopes: Bh,
        shown: (0, vh.c)(Oh.e, Bh).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: Rh,
        claims: Rh,
        counters: (0, xh.f)(),
        xp: null !== (Vh = hh.achXp) && void 0 !== Vh ? Vh : 0,
        level: (0, Zh.j)(null !== (kh = hh.achXp) && void 0 !== kh ? kh : 0),
        unclaimed: [],
        claimable: [],
        showcase: hh.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, xh.f)(),
        otherPlayer: {
          secrets: bh.achSecrets
        }
      }
    }

    function th(hh, bh) {
      var Bh, Vh, kh;
      return null !== (Bh = (0, xh.c)(null !== (Vh = null === (kh = hh.otherPlayer) || void 0 === kh ? void 0 : kh.secrets) && void 0 !== Vh ? Vh : {}, bh)) && void 0 !== Bh ? Bh : 0
    }

    function fh(hh) {
      const bh = new Map;
      for (const {
          definition: xh
        }
        of hh) {
        var Bh;
        if (xh.hint) bh.set(xh.hint, (null !== (Bh = bh.get(xh.hint)) && void 0 !== Bh ? Bh : 0) + 1)
      }
      return [...bh]
    }

    function Xh(hh, bh) {
      const Bh = (0, kh.q)(bh),
        xh = Bh && hh.shown.getAchievementSet(Bh.scope);
      return xh && Object.hasOwn(xh.achievements, Bh.name) ? Th(hh, xh, Bh.name) : null
    }

    function Kh(hh, bh) {
      return (0, Rh.f)(bh) || Object.hasOwn(hh.unlocks, bh)
    }

    function mh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(bh.achievements).map((Bh => Th(hh, bh, Bh))).filter((bh => Kh(hh, bh.key) && (!(0, Vh.ub)(bh.definition, Bh) || null !== bh.unlockedAt)))
    }

    function wh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        xh = 0,
        Oh = 0,
        vh = 0;
      const Zh = [];
      for (const Rh of (0, Vh.ob)(bh, Bh)) {
        const Bh = (0, kh.i)(bh.scope, Rh);
        if (!Kh(hh, Bh)) continue;
        Zh.push(Rh);
        const nh = (0, Vh.mb)(bh.achievements[Rh]);
        vh += nh, Object.hasOwn(hh.unlocks, Bh) && (xh++, Oh += Object.hasOwn(hh.claims, Bh) ? nh : 0)
      }
      return xh = Math.min(Zh.length, xh + th(hh, bh.scope)), {
        scope: bh.scope,
        unlocked: xh,
        total: Zh.length,
        toClaim: hh.unclaimed.filter((hh => {
          const Bh = (0, kh.q)(hh);
          return (null === Bh || void 0 === Bh ? void 0 : Bh.scope) === bh.scope && Zh.includes(Bh.name)
        })).length,
        earnedXp: Oh,
        totalXp: vh,
        fraction: 0 === Zh.length ? 0 : xh / Zh.length,
        mastered: Zh.length > 0 && xh === Zh.length
      }
    }

    function lh(hh) {
      return null === hh.progress ? 0 : hh.progress.value / hh.progress.target
    }

    function Ch(hh) {
      return null === hh.unlockedAt && !hh.hidden && !(0, Vh.ub)(hh.definition) && null !== hh.progress && hh.progress.value > 0
    }

    function ih(hh, bh) {
      return lh(bh) - lh(hh) || hh.xp - bh.xp
    }
    const Yh = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function Qh(hh) {
      let bh = hh,
        Bh = "";
      for (const [xh, Vh] of Yh)
        for (; bh >= xh;) Bh += Vh, bh -= xh;
      return Bh
    }
  },
  42568: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      getPlayerAchievementsRequest: () => lh,
      invalidatePlayerAchievements: () => th,
      prefetchPlayerAchievements: () => Ch,
      usePlayerAchievements: () => ih
    });
    var xh = Bh(52),
      Vh = Bh(2185),
      kh = Bh.n(Vh),
      Oh = Bh(395),
      vh = Bh(419),
      Zh = Bh(2419),
      Rh = Bh(1965),
      nh = Bh(2198),
      oh = Bh(2192),
      Wh = Bh(1388);
    const Th = new(kh())({
        ttl: 6e4,
        max: 100
      }),
      Hh = new Set;

    function th() {
      Th.clear();
      for (const hh of Hh) hh()
    }

    function fh(hh) {
      var bh, Bh, xh;
      return `${null!==(bh=hh.playerUrlId)&&void 0!==bh?bh:""}|${null!==(Bh=hh.playerLowerCaseName)&&void 0!==Bh?Bh:""}|${null!==(xh=hh.achScope)&&void 0!==xh?xh:""}|${!0===hh.achAll}`
    }
    const Xh = new Set([420, 435]),
      Kh = new WeakSet;
    const mh = 1500;

    function wh(hh, bh) {
      const Bh = fh(bh),
        xh = Th.get(Bh);
      if ((null === xh || void 0 === xh ? void 0 : xh.userContext) === hh) return xh.response;
      const Vh = async function(hh, bh) {
        try {
          return await hh()
        } catch (xh) {
          var Bh;
          if (!(xh instanceof Oh.d) || 429 !== xh.httpCode) throw xh;
          if (await (0, vh.P)((0, nh.g)(Math.max(mh, null !== (Bh = xh.retryAfterMs) && void 0 !== Bh ? Bh : 0))), !bh()) throw Kh.add(xh), xh;
          return hh()
        }
      }((() => Rh.c.makeSocialApiRequest("/social/get-player-achievements", hh, bh)), (() => {
        var hh;
        return (null === (hh = Th.get(Bh)) || void 0 === hh ? void 0 : hh.response) === Vh
      })).then((hh => function(hh) {
        var bh, Bh;
        return null === hh.achView ? hh : {
          ...hh,
          achReleasedScopes: null !== (bh = hh.achReleasedScopes) && void 0 !== bh ? bh : [],
          achOwnAll: null !== (Bh = hh.achOwnAll) && void 0 !== Bh ? Bh : null
        }
      }(hh)));
      return Th.set(Bh, {
        userContext: hh,
        response: Vh
      }), Vh.catch((hh => {
        var bh;
        ! function(hh) {
          hh instanceof Oh.d && Xh.has(hh.httpCode) || hh instanceof Error && Kh.has(hh) || (0, Zh.reportClientError)("uncaught", hh, `achievements_${(0,oh.g)(hh)}`)
        }(hh), (null === (bh = Th.get(Bh)) || void 0 === bh ? void 0 : bh.response) === Vh && Th.delete(Bh)
      })), Vh
    }

    function lh(hh) {
      return hh.urlId ? {
        playerUrlId: hh.urlId
      } : {
        playerLowerCaseName: hh.name.toLowerCase()
      }
    }

    function Ch(hh, bh) {
      wh(hh, lh(bh))
    }

    function ih(hh) {
      const {
        userContext: bh,
        isUserContextUpdating: Bh
      } = (0, Wh.e)(), Vh = null === hh || void 0 === hh ? void 0 : hh.playerUrlId, kh = null === hh || void 0 === hh ? void 0 : hh.playerLowerCaseName, Oh = null === hh || void 0 === hh ? void 0 : hh.achScope, vh = null === hh || void 0 === hh ? void 0 : hh.achAll, Zh = hh && fh(hh), [Rh, nh] = (0, xh.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [oh, Th] = (0, xh.useState)(0);
      return (0, xh.useEffect)((() => {
        const hh = () => {
          Th((hh => hh + 1))
        };
        return Hh.add(hh), () => {
          Hh.delete(hh)
        }
      }), []), (0, xh.useEffect)((() => {
        if (null === Zh || Bh) return;
        let hh = !0;
        return nh((hh => hh.key === Zh && hh.userContext === bh && "loaded" === hh.state.status ? hh : {
          key: Zh,
          userContext: bh,
          state: {
            status: "loading"
          }
        })), wh(bh, {
          playerUrlId: Vh,
          playerLowerCaseName: kh,
          achScope: Oh,
          achAll: vh
        }).then((Bh => {
          hh && nh({
            key: Zh,
            userContext: bh,
            state: {
              status: "loaded",
              response: Bh
            }
          })
        })).catch((Bh => {
          console.error("Failed to load player achievements", Bh), hh && nh({
            key: Zh,
            userContext: bh,
            state: {
              status: "failed"
            }
          })
        })), () => {
          hh = !1
        }
      }), [Zh, Bh, bh, oh]), Rh.key === Zh ? Rh.state : {
        status: "loading"
      }
    }
  },
  42963: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh,
      f: () => xh,
      g: () => vh
    });
    const xh = "Plugin|Achievements",
      Vh = 8,
      kh = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function Oh(hh) {
      return "object" === typeof hh && null !== hh && !Array.isArray(hh)
    }

    function vh(hh) {
      return Oh(hh) && kh.includes(hh.achKind) ? hh : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  44905: () => {}
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);