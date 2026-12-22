export const id = 316;
export const ids = [315, 316];
export const modules = {
  44447: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Jk,
      c: () => Hk
    });
    var Qk = Gk(4458),
      hk = Gk(1424),
      ck = Gk(41939),
      xk = Gk(1322);

    function Hk(kk) {
      return `AchievementDifficulty-${kk}`
    }

    function Jk(kk) {
      let {
        difficulty: mk,
        labelShown: Gk = !0
      } = kk;
      const {
        t: Jk
      } = (0, hk.F)(), dk = Qk.c.indexOf(mk) + 1;
      return (0, xk.jsxs)("span", {
        className: `AchievementDifficultyPips ${Hk(mk)}`,
        children: [(0, xk.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: Qk.c.map(((kk, mk) => (0, xk.jsx)("span", {
            className: mk < dk ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, kk)))
        }), (0, xk.jsx)("span", {
          className: Gk ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, ck.m)(Jk, mk)
        })]
      })
    }
  },
  44436: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Hk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(1424),
      xk = Gk(1322);

    function Hk(kk) {
      let {
        value: mk,
        target: Gk,
        compact: Qk = !1
      } = kk;
      const {
        t: Hk,
        selectedLanguage: Jk
      } = (0, ck.F)(), dk = Hk("achievements:progress", {
        value: mk.toLocaleString(Jk.code),
        target: Gk.toLocaleString(Jk.code)
      });
      return (0, xk.jsxs)("div", {
        className: hk()("AchievementProgress", {
          Compact: Qk
        }),
        children: [(0, xk.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Gk,
          "aria-valuenow": mk,
          "aria-valuetext": dk,
          children: (0, xk.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*mk/Gk)}%`
            }
          })
        }), (0, xk.jsx)("span", {
          className: "AchievementProgressLabel",
          children: dk
        })]
      })
    }
  },
  44470: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => dk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(1424),
      xk = Gk(1807),
      Hk = Gk(41939),
      Jk = Gk(1322);

    function dk(kk) {
      let {
        rarity: mk,
        className: Gk
      } = kk;
      const {
        t: Qk,
        selectedLanguage: dk
      } = (0, ck.F)();
      return (0, Jk.jsxs)("span", {
        className: hk()("AchievementRarityLabel", `AchievementRarity-${mk.tier}`, Gk),
        children: [(0, Jk.jsx)(xk.c, {
          name: "gem"
        }), (0, Hk.q)(Qk, dk.code, mk)]
      })
    }
  },
  44460: (kk, mk, Gk) => {
    Gk.d(mk, {
      D: () => ek,
      F: () => Zk,
      e: () => nk,
      f: () => jk,
      h: () => Uk,
      i: () => Hk,
      m: () => Mk,
      p: () => gk,
      t: () => lk,
      x: () => Xk,
      z: () => dk
    });
    var Qk = Gk(4458),
      hk = Gk(44426),
      ck = Gk(44465);

    function xk(kk) {
      var mk, Gk;
      const Qk = kk.filter((kk => null !== kk.unlockedAt)),
        hk = null !== (mk = Qk.at(-1)) && void 0 !== mk ? mk : kk[0],
        ck = null !== (Gk = kk.slice(null === hk.unlockedAt ? 0 : kk.indexOf(hk) + 1).find((kk => null === kk.unlockedAt))) && void 0 !== Gk ? Gk : null,
        xk = Qk.filter((kk => kk.toClaim));
      return {
        key: kk[0].key,
        tiers: kk,
        face: hk,
        next: ck,
        toClaim: xk
      }
    }

    function Hk(kk) {
      if (0 === kk.toClaim.length) return null;
      const mk = kk.toClaim.filter((kk => kk.claimableHere)),
        Gk = mk.length > 0 ? mk : kk.toClaim;
      let Qk = 0;
      for (const hk of Gk) Qk += hk.xp;
      return {
        keys: mk.map((kk => kk.key)),
        xp: Qk,
        rewards: (0, hk.h)(Gk.map((kk => kk.reward))),
        here: mk.length > 0
      }
    }

    function Jk(kk) {
      let mk = null;
      for (const Gk of kk.toClaim) Gk.claimableHere && (null === mk || Gk.unlockedAt > mk) && (mk = Gk.unlockedAt);
      return mk
    }

    function dk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return jk((0, ck.o)(kk, mk, Gk).filter((kk => !(0, Qk.fb)(kk.definition, Gk))), (0, Qk.W)(mk))
    }

    function Zk(kk, mk) {
      return (0, Qk.$)(kk, mk).length > 0
    }

    function jk(kk, mk) {
      const Gk = new Map(kk.map((kk => [kk.id, kk]))),
        Qk = new Map;
      for (const ck of mk) {
        const kk = ck.ids.flatMap((kk => {
          var mk;
          return null !== (mk = Gk.get(kk)) && void 0 !== mk ? mk : []
        }));
        for (const mk of ck.ids) Qk.set(mk, kk)
      }
      const hk = [];
      for (const ck of kk) {
        const kk = Qk.get(ck.id);
        kk ? kk[0] === ck && hk.push(xk(kk)) : hk.push(xk([ck]))
      }
      return hk
    }

    function Mk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const Gk = kk.scopes.filter((kk => kk !== Qk.cb)),
        hk = kk => {
          if (kk.scope === Qk.cb) return Gk.length;
          const mk = Gk.indexOf(kk.scope);
          return -1 === mk ? Gk.length + 1 : mk
        };
      return kk.shown.sets.filter((kk => Zk(kk, mk))).sort(((kk, mk) => hk(kk) - hk(mk)))
    }

    function nk(kk, mk) {
      return kk.tiers.some((kk => kk.key === mk))
    }

    function ek(kk, mk) {
      var Gk;
      return null !== (Gk = kk.tiers.find((kk => kk.key === mk))) && void 0 !== Gk ? Gk : kk.face
    }

    function Xk(kk, mk) {
      return kk.tiers.filter((kk => kk !== mk))
    }

    function Uk(kk, mk) {
      var Gk;
      return null !== (Gk = kk.find((kk => nk(kk, mk)))) && void 0 !== Gk ? Gk : null
    }

    function gk(kk) {
      var mk, Gk;
      let Qk = null;
      for (const xk of kk) {
        var hk;
        const {
          next: kk
        } = xk;
        if (!kk || !(0, ck.r)(kk)) continue;
        const mk = null === (hk = Qk) || void 0 === hk ? void 0 : hk.next;
        (!mk || (0, ck.f)(kk, mk) < 0) && (Qk = xk)
      }
      return null !== (mk = null === (Gk = Qk) || void 0 === Gk ? void 0 : Gk.key) && void 0 !== mk ? mk : null
    }

    function lk(kk, mk) {
      var Gk, Qk, hk, xk, Hk;
      let dk = null;
      for (const ck of mk) {
        const kk = Jk(ck);
        null !== kk && (null === dk || kk > dk.at) && (dk = {
          key: ck.key,
          at: kk
        })
      }
      if (dk) return dk.key;
      const Zk = null === (Gk = mk[0]) || void 0 === Gk ? void 0 : Gk.face.scope,
        jk = void 0 !== Zk && kk.scopes.includes(Zk) ? gk(mk) : null;
      if (null !== jk) return jk;
      const Mk = null !== (Qk = null !== (hk = null !== (xk = mk.find((kk => {
        let {
          next: mk
        } = kk;
        return null !== mk && (0, ck.r)(mk)
      }))) && void 0 !== xk ? xk : mk.find((kk => {
        let {
          next: mk
        } = kk;
        return null !== mk && !mk.hidden
      }))) && void 0 !== hk ? hk : mk.find((kk => {
        let {
          next: mk
        } = kk;
        return null !== mk
      }))) && void 0 !== Qk ? Qk : mk[0];
      return null !== (Hk = null === Mk || void 0 === Mk ? void 0 : Mk.key) && void 0 !== Hk ? Hk : null
    }
  },
  44413: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => jk,
      d: () => dk,
      e: () => nk
    });
    var Qk = Gk(68),
      hk = Gk(44422);

    function ck(kk) {
      let {
        achRarities: mk
      } = kk;
      return new Map(Object.entries(mk).map((kk => {
        let [mk, {
          achPercent: Gk,
          achTier: Qk
        }] = kk;
        return [mk, {
          percent: Gk,
          tier: Qk
        }]
      })))
    }
    var xk = Gk(1958),
      Hk = Gk(1362),
      Jk = Gk(19);

    function dk() {
      const [kk, mk] = (0, Qk.useState)((() => hk.achievementClientState.getSnapshot()));
      return (0, Qk.useEffect)((() => (mk(hk.achievementClientState.getSnapshot()), hk.achievementClientState.subscribe((() => {
        mk(hk.achievementClientState.getSnapshot())
      })))), []), kk
    }
    const Zk = new class {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = kk, this.now = mk, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      load() {
        const kk = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && kk - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = kk, this.fetchRarities().then((kk => {
          this.mocked || this.set(ck(kk))
        }), (kk => {
          console.error("Failed to load achievement rarities", kk)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(kk) {
        this.mocked = !0, this.set(ck(kk))
      }
      set(kk) {
        this.rarities = kk;
        for (const mk of this.listeners) mk()
      }
    }((async () => xk.b.makeSocialApiRequest("/social/get-achievement-rarity", await Hk.userContextManager.getCurrentUserContext())));

    function jk() {
      const [kk, mk] = (0, Qk.useState)((() => Zk.get()));
      return (0, Qk.useEffect)((() => (Zk.load(), mk(Zk.get()), Zk.subscribe((() => {
        mk(Zk.get())
      })))), []), kk
    }
    const Mk = (0, Qk.createContext)(null);

    function nk() {
      const kk = (0, Qk.useContext)(Mk),
        {
          gameState: mk
        } = (0, Jk.o)(["gameState"]),
        {
          hasRecord: Gk
        } = dk();
      return null !== kk && void 0 !== kk ? kk : "inGame" === mk && Gk
    }
  },
  44451: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => jk,
      e: () => Xk,
      i: () => qk,
      l: () => lk,
      p: () => gk,
      q: () => Uk,
      s: () => Ck
    });
    var Qk = Gk(68),
      hk = Gk(4458),
      ck = Gk(44460),
      xk = Gk(41939),
      Hk = Gk(44465);
    const Jk = 6e4,
      dk = 60 * Jk,
      Zk = 24 * dk;

    function jk(kk, mk) {
      const Gk = kk - mk;
      return Gk <= 0 ? null : Gk >= Zk ? {
        unit: "days",
        count: Math.floor(Gk / Zk)
      } : Gk >= dk ? {
        unit: "hours",
        count: Math.floor(Gk / dk)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(Gk / Jk))
      }
    }

    function Mk(kk) {
      let {
        retiresAt: mk
      } = kk;
      return void 0 === mk ? null : Date.parse(mk)
    }

    function nk(kk) {
      return kk.hidesCountdown ? null : Mk(kk)
    }

    function ek(kk, mk) {
      return (0, hk.fb)(kk, mk) ? null : nk(kk)
    }

    function Xk(kk, mk) {
      let Gk = null;
      for (const Qk of kk.tiers) {
        const kk = null === Qk.unlockedAt ? ek(Qk.definition, mk) : null;
        null !== kk && (null === Gk || kk < Gk) && (Gk = kk)
      }
      return Gk
    }

    function Uk(kk) {
      const mk = Object.values(kk.achievements).map((kk => {
        var mk;
        return null !== (mk = nk(kk)) && void 0 !== mk ? mk : Number.NaN
      }));
      return mk.length > 0 && !Number.isNaN(mk[0]) && mk.every((kk => kk === mk[0])) ? mk[0] : null
    }

    function gk(kk) {
      if (void 0 === kk.retiresAt) return null;
      const mk = void 0 === kk.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(kk.addedAt);
      return Math.max(mk, Date.parse(kk.retiresAt) - Zk)
    }

    function lk(kk, mk, Gk, Qk) {
      let {
        definition: ck,
        unlockedAt: Hk
      } = Gk;
      const Jk = null === Hk ? ek(ck, Qk) : null,
        dk = null === Jk ? null : jk(Jk, Qk);
      if (null !== dk) return (0, xk.o)(kk, mk, dk);
      if (!(0, hk.fb)(ck, Qk)) return null;
      const Zk = gk(ck);
      return null === Zk ? kk("achievements:limitedTime") : kk("achievements:limitedTimeOn", {
        date: (0, xk.f)(mk, Zk)
      })
    }

    function pk(kk, mk, Gk) {
      const Qk = Object.keys(mk.achievements).filter((kk => (0, hk.fb)(mk.achievements[kk], Gk))).map((Gk => (0, Hk.l)(kk, mk, Gk))).filter((kk => null !== kk.unlockedAt)),
        xk = Object.keys(mk.counters).map((kk => ({
          counter: kk,
          ids: (0, hk.J)(mk, kk)
        })));
      return (0, ck.f)(Qk, xk)
    }

    function qk(kk, mk) {
      const Gk = [],
        Qk = [];
      for (const hk of kk.shown.sets) {
        const xk = pk(kk, hk, mk);
        0 !== xk.length && ((0, ck.F)(hk, mk) ? Gk.push(...xk) : Qk.push({
          set: hk,
          badges: xk
        }))
      }
      return Gk.length > 0 ? [{
        set: null,
        badges: Gk
      }, ...Qk] : Qk
    }

    function Ck(kk) {
      const [mk, Gk] = (0, Qk.useState)(Date.now);
      let ck = Number.POSITIVE_INFINITY;
      for (const Qk of kk)
        for (const kk of Object.values(Qk.achievements)) {
          const Gk = (0, hk.fb)(kk, mk) ? null : Mk(kk);
          ck = Math.min(ck, null !== Gk && void 0 !== Gk ? Gk : Number.POSITIVE_INFINITY)
        }
      return (0, Qk.useEffect)((() => {
        if (ck === Number.POSITIVE_INFINITY) return;
        const kk = setTimeout((() => {
          Gk(Date.now())
        }), Math.min(Jk, ck - mk));
        return () => {
          clearTimeout(kk)
        }
      }), [mk, ck]), mk
    }
  },
  44465: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ek,
      f: () => Pk,
      h: () => gk,
      l: () => nk,
      m: () => Uk,
      o: () => pk,
      q: () => Xk,
      r: () => Rk,
      s: () => qk,
      v: () => ik
    });
    var Qk = Gk(151),
      hk = Gk(4458),
      ck = Gk(4454),
      xk = Gk(41925),
      Hk = Gk(44395),
      Jk = Gk(41512),
      dk = Gk(4447);
    const Zk = new Map;

    function jk(kk) {
      let mk = Zk.get(kk);
      if (!mk) {
        mk = new Map;
        for (const Gk of (0, hk.W)(kk)) Gk.ids.forEach(((kk, Qk) => {
          mk.set(kk, {
            index: Qk + 1,
            count: Gk.ids.length
          })
        }));
        Zk.set(kk, mk)
      }
      return mk
    }

    function Mk(kk, mk) {
      var Gk;
      const Qk = null === (Gk = mk.progress) || void 0 === Gk ? void 0 : Gk.counter;
      return kk.scope === hk.cb && void 0 !== Qk && hk.x.includes(Qk)
    }

    function nk(kk, mk, Gk) {
      var Hk, Jk, dk, Zk;
      const nk = mk.achievements[Gk],
        ek = (0, ck.g)(mk.scope, Gk),
        Xk = Object.hasOwn(kk.unlocks, ek) ? kk.unlocks[ek] : null,
        Uk = kk.unclaimed.includes(ek),
        gk = null !== (Hk = null === (Jk = nk.progress) || void 0 === Jk ? void 0 : Jk.target) && void 0 !== Hk ? Hk : 0,
        lk = nk.progress && (0, ck.g)(mk.scope, nk.progress.counter),
        pk = lk && Object.hasOwn(kk.counters, lk) ? kk.counters[lk] : 0,
        qk = void 0 !== kk.otherPlayer,
        Ck = !qk && null === Xk && void 0 !== nk.progress && gk > 1;
      return {
        key: ek,
        scope: mk.scope,
        id: Gk,
        definition: nk,
        difficulty: (0, hk.I)(nk),
        xp: (0, hk.Y)(nk),
        unlockedAt: Xk,
        undated: qk && null !== Xk,
        toClaim: Uk,
        claimableHere: Uk && xk.d.isClaimableIn(ek, kk.rewardScopes),
        reward: xk.d.getReward(ek),
        progress: Ck ? {
          value: Math.min(pk, gk),
          target: gk
        } : null,
        tier: null !== (dk = jk(mk).get(Gk)) && void 0 !== dk ? dk : null,
        hidden: null === Xk && !0 === nk.secret,
        meta: Mk(mk, nk),
        progressLimit: (0, hk.M)(mk, nk),
        companion: null === Xk ? null : null !== (Zk = (0, Qk.e)(kk.companions, ek)) && void 0 !== Zk ? Zk : null,
        countsIn: (0, hk.F)(mk, Gk),
        countsInMaxPerMinute: (0, hk.O)(mk, nk)
      }
    }

    function ek(kk, mk, Gk) {
      var hk, ck;
      const dk = (0, Qk.l)();
      for (const Qk of mk.achUnlocked) dk[Qk] = 0;
      return {
        hasRecord: !0,
        releasedScopes: Gk,
        shown: (0, Hk.e)(xk.d, Gk).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: dk,
        claims: dk,
        counters: (0, Qk.l)(),
        xp: null !== (hk = kk.achXp) && void 0 !== hk ? hk : 0,
        level: (0, Jk.g)(null !== (ck = kk.achXp) && void 0 !== ck ? ck : 0),
        unclaimed: [],
        claimable: [],
        showcase: kk.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, Qk.l)(),
        otherPlayer: {
          secrets: mk.achSecrets
        }
      }
    }

    function Xk(kk, mk) {
      var Gk, hk, ck;
      return null !== (Gk = (0, Qk.e)(null !== (hk = null === (ck = kk.otherPlayer) || void 0 === ck ? void 0 : ck.secrets) && void 0 !== hk ? hk : {}, mk)) && void 0 !== Gk ? Gk : 0
    }

    function Uk(kk) {
      const mk = new Map;
      for (const {
          definition: Qk
        }
        of kk) {
        var Gk;
        if (Qk.hint) mk.set(Qk.hint, (null !== (Gk = mk.get(Qk.hint)) && void 0 !== Gk ? Gk : 0) + 1)
      }
      return [...mk]
    }

    function gk(kk, mk) {
      const Gk = (0, ck.j)(mk),
        Qk = Gk && kk.shown.getAchievementSet(Gk.scope);
      return Qk && Object.hasOwn(Qk.achievements, Gk.name) ? nk(kk, Qk, Gk.name) : null
    }

    function lk(kk, mk) {
      return (0, dk.f)(mk) || Object.hasOwn(kk.unlocks, mk)
    }

    function pk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(mk.achievements).map((Gk => nk(kk, mk, Gk))).filter((mk => lk(kk, mk.key) && (!(0, hk.fb)(mk.definition, Gk) || null !== mk.unlockedAt)))
    }

    function qk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        Qk = 0,
        xk = 0,
        Hk = 0;
      const Jk = [];
      for (const dk of (0, hk.$)(mk, Gk)) {
        const Gk = (0, ck.g)(mk.scope, dk);
        if (!lk(kk, Gk)) continue;
        Jk.push(dk);
        const Zk = (0, hk.Y)(mk.achievements[dk]);
        Hk += Zk, Object.hasOwn(kk.unlocks, Gk) && (Qk++, xk += Object.hasOwn(kk.claims, Gk) ? Zk : 0)
      }
      return Qk = Math.min(Jk.length, Qk + Xk(kk, mk.scope)), {
        scope: mk.scope,
        unlocked: Qk,
        total: Jk.length,
        toClaim: kk.unclaimed.filter((kk => {
          const Gk = (0, ck.j)(kk);
          return (null === Gk || void 0 === Gk ? void 0 : Gk.scope) === mk.scope && Jk.includes(Gk.name)
        })).length,
        earnedXp: xk,
        totalXp: Hk,
        fraction: 0 === Jk.length ? 0 : Qk / Jk.length,
        mastered: Jk.length > 0 && Qk === Jk.length
      }
    }

    function Ck(kk) {
      return null === kk.progress ? 0 : kk.progress.value / kk.progress.target
    }

    function Rk(kk) {
      return null === kk.unlockedAt && !kk.hidden && !(0, hk.fb)(kk.definition) && null !== kk.progress && kk.progress.value > 0
    }

    function Pk(kk, mk) {
      return Ck(mk) - Ck(kk) || kk.xp - mk.xp
    }
    const Lk = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function ik(kk) {
      let mk = kk,
        Gk = "";
      for (const [Qk, hk] of Lk)
        for (; mk >= Qk;) Gk += hk, mk -= Qk;
      return Gk
    }
  },
  41951: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      getPlayerAchievementsRequest: () => Ck,
      invalidatePlayerAchievements: () => Xk,
      prefetchPlayerAchievements: () => Rk,
      usePlayerAchievements: () => Pk
    });
    var Qk = Gk(68),
      hk = Gk(2161),
      ck = Gk.n(hk),
      xk = Gk(730),
      Hk = Gk(745),
      Jk = Gk(2349),
      dk = Gk(1958),
      Zk = Gk(2174),
      jk = Gk(2168),
      Mk = Gk(1355);
    const nk = new(ck())({
        ttl: 6e4,
        max: 100
      }),
      ek = new Set;

    function Xk() {
      nk.clear();
      for (const kk of ek) kk()
    }

    function Uk(kk) {
      var mk, Gk, Qk;
      return `${null!==(mk=kk.playerUrlId)&&void 0!==mk?mk:""}|${null!==(Gk=kk.playerLowerCaseName)&&void 0!==Gk?Gk:""}|${null!==(Qk=kk.achScope)&&void 0!==Qk?Qk:""}|${!0===kk.achAll}`
    }
    const gk = new Set([420, 435]),
      lk = new WeakSet;
    const pk = 1500;

    function qk(kk, mk) {
      const Gk = Uk(mk),
        Qk = nk.get(Gk);
      if ((null === Qk || void 0 === Qk ? void 0 : Qk.userContext) === kk) return Qk.response;
      const hk = async function(kk, mk) {
        try {
          return await kk()
        } catch (Qk) {
          var Gk;
          if (!(Qk instanceof xk.b) || 429 !== Qk.httpCode) throw Qk;
          if (await (0, Hk.L)((0, Zk.f)(Math.max(pk, null !== (Gk = Qk.retryAfterMs) && void 0 !== Gk ? Gk : 0))), !mk()) throw lk.add(Qk), Qk;
          return kk()
        }
      }((() => dk.b.makeSocialApiRequest("/social/get-player-achievements", kk, mk)), (() => {
        var kk;
        return (null === (kk = nk.get(Gk)) || void 0 === kk ? void 0 : kk.response) === hk
      })).then((kk => function(kk) {
        var mk, Gk;
        return null === kk.achView ? kk : {
          ...kk,
          achReleasedScopes: null !== (mk = kk.achReleasedScopes) && void 0 !== mk ? mk : [],
          achOwnAll: null !== (Gk = kk.achOwnAll) && void 0 !== Gk ? Gk : null
        }
      }(kk)));
      return nk.set(Gk, {
        userContext: kk,
        response: hk
      }), hk.catch((kk => {
        var mk;
        ! function(kk) {
          kk instanceof xk.b && gk.has(kk.httpCode) || kk instanceof Error && lk.has(kk) || (0, Jk.reportClientError)("uncaught", kk, `achievements_${(0,jk.h)(kk)}`)
        }(kk), (null === (mk = nk.get(Gk)) || void 0 === mk ? void 0 : mk.response) === hk && nk.delete(Gk)
      })), hk
    }

    function Ck(kk) {
      return kk.urlId ? {
        playerUrlId: kk.urlId
      } : {
        playerLowerCaseName: kk.name.toLowerCase()
      }
    }

    function Rk(kk, mk) {
      qk(kk, Ck(mk))
    }

    function Pk(kk) {
      const {
        userContext: mk,
        isUserContextUpdating: Gk
      } = (0, Mk.b)(), hk = null === kk || void 0 === kk ? void 0 : kk.playerUrlId, ck = null === kk || void 0 === kk ? void 0 : kk.playerLowerCaseName, xk = null === kk || void 0 === kk ? void 0 : kk.achScope, Hk = null === kk || void 0 === kk ? void 0 : kk.achAll, Jk = kk && Uk(kk), [dk, Zk] = (0, Qk.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [jk, nk] = (0, Qk.useState)(0);
      return (0, Qk.useEffect)((() => {
        const kk = () => {
          nk((kk => kk + 1))
        };
        return ek.add(kk), () => {
          ek.delete(kk)
        }
      }), []), (0, Qk.useEffect)((() => {
        if (null === Jk || Gk) return;
        let kk = !0;
        return Zk((kk => kk.key === Jk && kk.userContext === mk && "loaded" === kk.state.status ? kk : {
          key: Jk,
          userContext: mk,
          state: {
            status: "loading"
          }
        })), qk(mk, {
          playerUrlId: hk,
          playerLowerCaseName: ck,
          achScope: xk,
          achAll: Hk
        }).then((Gk => {
          kk && Zk({
            key: Jk,
            userContext: mk,
            state: {
              status: "loaded",
              response: Gk
            }
          })
        })).catch((Gk => {
          console.error("Failed to load player achievements", Gk), kk && Zk({
            key: Jk,
            userContext: mk,
            state: {
              status: "failed"
            }
          })
        })), () => {
          kk = !1
        }
      }), [Jk, Gk, mk, jk]), dk.key === Jk ? dk.state : {
        status: "loading"
      }
    }
  },
  42511: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      h: () => Qk,
      i: () => Hk
    });
    const Qk = "Plugin|Achievements",
      hk = 8,
      ck = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function xk(kk) {
      return "object" === typeof kk && null !== kk && !Array.isArray(kk)
    }

    function Hk(kk) {
      return xk(kk) && ck.includes(kk.achKind) ? kk : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  44441: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);