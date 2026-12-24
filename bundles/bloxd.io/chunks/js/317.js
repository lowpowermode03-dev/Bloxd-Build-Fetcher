export const id = 317;
export const ids = [316, 317];
export const modules = {
  44410: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi,
      g: () => li
    });
    var ei = Ui(4729),
      Ri = Ui(1470),
      Wi = Ui(42056),
      mi = Ui(1366);

    function li(ii) {
      return `AchievementDifficulty-${ii}`
    }

    function Gi(ii) {
      let {
        difficulty: ui,
        labelShown: Ui = !0
      } = ii;
      const {
        t: Gi
      } = (0, Ri.H)(), Ii = ei.d.indexOf(ui) + 1;
      return (0, mi.jsxs)("span", {
        className: `AchievementDifficultyPips ${li(ui)}`,
        children: [(0, mi.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: ei.d.map(((ii, ui) => (0, mi.jsx)("span", {
            className: ui < Ii ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, ii)))
        }), (0, mi.jsx)("span", {
          className: Ui ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Wi.o)(Gi, ui)
        })]
      })
    }
  },
  44399: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(1470),
      mi = Ui(1366);

    function li(ii) {
      let {
        value: ui,
        target: Ui,
        compact: ei = !1
      } = ii;
      const {
        t: li,
        selectedLanguage: Gi
      } = (0, Wi.H)(), Ii = li("achievements:progress", {
        value: ui.toLocaleString(Gi.code),
        target: Ui.toLocaleString(Gi.code)
      });
      return (0, mi.jsxs)("div", {
        className: Ri()("AchievementProgress", {
          Compact: ei
        }),
        children: [(0, mi.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Ui,
          "aria-valuenow": ui,
          "aria-valuetext": Ii,
          children: (0, mi.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*ui/Ui)}%`
            }
          })
        }), (0, mi.jsx)("span", {
          className: "AchievementProgressLabel",
          children: Ii
        })]
      })
    }
  },
  44433: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ii
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(1470),
      mi = Ui(1845),
      li = Ui(42056),
      Gi = Ui(1366);

    function Ii(ii) {
      let {
        rarity: ui,
        className: Ui
      } = ii;
      const {
        t: ei,
        selectedLanguage: Ii
      } = (0, Wi.H)();
      return (0, Gi.jsxs)("span", {
        className: Ri()("AchievementRarityLabel", `AchievementRarity-${ui.tier}`, Ui),
        children: [(0, Gi.jsx)(mi.e, {
          name: "gem"
        }), (0, li.z)(ei, Ii.code, ui)]
      })
    }
  },
  44423: (ii, ui, Ui) => {
    Ui.d(ui, {
      B: () => Zi,
      E: () => vi,
      d: () => Di,
      f: () => Si,
      i: () => Qi,
      l: () => li,
      o: () => Pi,
      s: () => zi,
      w: () => Yi,
      y: () => Xi,
      z: () => Ii
    });
    var ei = Ui(4729),
      Ri = Ui(44390),
      Wi = Ui(44425);

    function mi(ii) {
      var ui, Ui;
      const ei = ii.filter((ii => null !== ii.unlockedAt)),
        Ri = null !== (ui = ei.at(-1)) && void 0 !== ui ? ui : ii[0],
        Wi = null !== (Ui = ii.slice(null === Ri.unlockedAt ? 0 : ii.indexOf(Ri) + 1).find((ii => null === ii.unlockedAt))) && void 0 !== Ui ? Ui : null,
        mi = ei.filter((ii => ii.toClaim));
      return {
        key: ii[0].key,
        tiers: ii,
        face: Ri,
        next: Wi,
        toClaim: mi
      }
    }

    function li(ii) {
      if (0 === ii.toClaim.length) return null;
      const ui = ii.toClaim.filter((ii => ii.claimableHere)),
        Ui = ui.length > 0 ? ui : ii.toClaim;
      let ei = 0;
      for (const Ri of Ui) ei += Ri.xp;
      return {
        keys: ui.map((ii => ii.key)),
        xp: ei,
        rewards: (0, Ri.k)(Ui.map((ii => ii.reward))),
        here: ui.length > 0
      }
    }

    function Gi(ii) {
      let ui = null;
      for (const Ui of ii.toClaim) Ui.claimableHere && (null === ui || Ui.unlockedAt > ui) && (ui = Ui.unlockedAt);
      return ui
    }

    function Ii(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Si((0, Wi.t)(ii, ui, Ui).filter((ii => !(0, ei.nb)(ii.definition, Ui))), (0, ei.eb)(ui))
    }

    function vi(ii, ui) {
      return (0, ei.ib)(ii, ui).length > 0
    }

    function Si(ii, ui) {
      const Ui = new Map(ii.map((ii => [ii.id, ii]))),
        ei = new Map;
      for (const Wi of ui) {
        const ii = Wi.ids.flatMap((ii => {
          var ui;
          return null !== (ui = Ui.get(ii)) && void 0 !== ui ? ui : []
        }));
        for (const ui of Wi.ids) ei.set(ui, ii)
      }
      const Ri = [];
      for (const Wi of ii) {
        const ii = ei.get(Wi.id);
        ii ? ii[0] === Wi && Ri.push(mi(ii)) : Ri.push(mi([Wi]))
      }
      return Ri
    }

    function Pi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const Ui = ii.scopes.filter((ii => ii !== ei.mb)),
        Ri = ii => {
          if (ii.scope === ei.mb) return Ui.length;
          const ui = Ui.indexOf(ii.scope);
          return -1 === ui ? Ui.length + 1 : ui
        };
      return ii.shown.sets.filter((ii => vi(ii, ui))).sort(((ii, ui) => Ri(ii) - Ri(ui)))
    }

    function Di(ii, ui) {
      return ii.tiers.some((ii => ii.key === ui))
    }

    function Zi(ii, ui) {
      var Ui;
      return null !== (Ui = ii.tiers.find((ii => ii.key === ui))) && void 0 !== Ui ? Ui : ii.face
    }

    function Xi(ii, ui) {
      return ii.tiers.filter((ii => ii !== ui))
    }

    function Qi(ii, ui) {
      var Ui;
      return null !== (Ui = ii.find((ii => Di(ii, ui)))) && void 0 !== Ui ? Ui : null
    }

    function zi(ii) {
      var ui, Ui;
      let ei = null;
      for (const mi of ii) {
        var Ri;
        const {
          next: ii
        } = mi;
        if (!ii || !(0, Wi.z)(ii)) continue;
        const ui = null === (Ri = ei) || void 0 === Ri ? void 0 : Ri.next;
        (!ui || (0, Wi.h)(ii, ui) < 0) && (ei = mi)
      }
      return null !== (ui = null === (Ui = ei) || void 0 === Ui ? void 0 : Ui.key) && void 0 !== ui ? ui : null
    }

    function Yi(ii, ui) {
      var Ui, ei, Ri, mi, li;
      let Ii = null;
      for (const Wi of ui) {
        const ii = Gi(Wi);
        null !== ii && (null === Ii || ii > Ii.at) && (Ii = {
          key: Wi.key,
          at: ii
        })
      }
      if (Ii) return Ii.key;
      const vi = null === (Ui = ui[0]) || void 0 === Ui ? void 0 : Ui.face.scope,
        Si = void 0 !== vi && ii.scopes.includes(vi) ? zi(ui) : null;
      if (null !== Si) return Si;
      const Pi = null !== (ei = null !== (Ri = null !== (mi = ui.find((ii => {
        let {
          next: ui
        } = ii;
        return null !== ui && (0, Wi.z)(ui)
      }))) && void 0 !== mi ? mi : ui.find((ii => {
        let {
          next: ui
        } = ii;
        return null !== ui && !ui.hidden
      }))) && void 0 !== Ri ? Ri : ui.find((ii => {
        let {
          next: ui
        } = ii;
        return null !== ui
      }))) && void 0 !== ei ? ei : ui[0];
      return null !== (li = null === Pi || void 0 === Pi ? void 0 : Pi.key) && void 0 !== li ? li : null
    }
  },
  44376: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Si,
      f: () => Ii,
      g: () => Di
    });
    var ei = Ui(80),
      Ri = Ui(44385);

    function Wi(ii) {
      let {
        achRarities: ui
      } = ii;
      return new Map(Object.entries(ui).map((ii => {
        let [ui, {
          achPercent: Ui,
          achTier: ei
        }] = ii;
        return [ui, {
          percent: Ui,
          tier: ei
        }]
      })))
    }
    var mi = Ui(1996),
      li = Ui(1399),
      Gi = Ui(22);

    function Ii() {
      const [ii, ui] = (0, ei.useState)((() => Ri.achievementClientState.getSnapshot()));
      return (0, ei.useEffect)((() => (ui(Ri.achievementClientState.getSnapshot()), Ri.achievementClientState.subscribe((() => {
        ui(Ri.achievementClientState.getSnapshot())
      })))), []), ii
    }
    const vi = new class {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = ii, this.now = ui, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(ii) {
        return this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }
      }
      load() {
        const ii = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && ii - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ii, this.fetchRarities().then((ii => {
          this.mocked || this.set(Wi(ii))
        }), (ii => {
          console.error("Failed to load achievement rarities", ii)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(ii) {
        this.mocked = !0, this.set(Wi(ii))
      }
      set(ii) {
        this.rarities = ii;
        for (const ui of this.listeners) ui()
      }
    }((async () => mi.d.makeSocialApiRequest("/social/get-achievement-rarity", await li.userContextManager.getCurrentUserContext())));

    function Si() {
      const [ii, ui] = (0, ei.useState)((() => vi.get()));
      return (0, ei.useEffect)((() => (vi.load(), ui(vi.get()), vi.subscribe((() => {
        ui(vi.get())
      })))), []), ii
    }
    const Pi = (0, ei.createContext)(null);

    function Di() {
      const ii = (0, ei.useContext)(Pi),
        {
          gameState: ui
        } = (0, Gi.j)(["gameState"]),
        {
          hasRecord: Ui
        } = Ii();
      return null !== ii && void 0 !== ii ? ii : "inGame" === ui && Ui
    }
  },
  44418: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Si,
      d: () => Xi,
      e: () => si,
      g: () => Yi,
      k: () => zi,
      l: () => Qi,
      p: () => Oi
    });
    var ei = Ui(80),
      Ri = Ui(4729),
      Wi = Ui(44423),
      mi = Ui(42056),
      li = Ui(44425);
    const Gi = 6e4,
      Ii = 60 * Gi,
      vi = 24 * Ii;

    function Si(ii, ui) {
      const Ui = ii - ui;
      return Ui <= 0 ? null : Ui >= vi ? {
        unit: "days",
        count: Math.floor(Ui / vi)
      } : Ui >= Ii ? {
        unit: "hours",
        count: Math.floor(Ui / Ii)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(Ui / Gi))
      }
    }

    function Pi(ii) {
      let {
        retiresAt: ui
      } = ii;
      return void 0 === ui ? null : Date.parse(ui)
    }

    function Di(ii) {
      return ii.hidesCountdown ? null : Pi(ii)
    }

    function Zi(ii, ui) {
      return (0, Ri.nb)(ii, ui) ? null : Di(ii)
    }

    function Xi(ii, ui) {
      let Ui = null;
      for (const ei of ii.tiers) {
        const ii = null === ei.unlockedAt ? Zi(ei.definition, ui) : null;
        null !== ii && (null === Ui || ii < Ui) && (Ui = ii)
      }
      return Ui
    }

    function Qi(ii) {
      const ui = Object.values(ii.achievements).map((ii => {
        var ui;
        return null !== (ui = Di(ii)) && void 0 !== ui ? ui : Number.NaN
      }));
      return ui.length > 0 && !Number.isNaN(ui[0]) && ui.every((ii => ii === ui[0])) ? ui[0] : null
    }

    function zi(ii) {
      if (void 0 === ii.retiresAt) return null;
      const ui = void 0 === ii.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(ii.addedAt);
      return Math.max(ui, Date.parse(ii.retiresAt) - vi)
    }

    function Yi(ii, ui, Ui, ei) {
      let {
        definition: Wi,
        unlockedAt: li
      } = Ui;
      const Gi = null === li ? Zi(Wi, ei) : null,
        Ii = null === Gi ? null : Si(Gi, ei);
      if (null !== Ii) return (0, mi.s)(ii, ui, Ii);
      if (!(0, Ri.nb)(Wi, ei)) return null;
      const vi = zi(Wi);
      return null === vi ? ii("achievements:limitedTime") : ii("achievements:limitedTimeOn", {
        date: (0, mi.g)(ui, vi)
      })
    }

    function di(ii, ui, Ui) {
      const ei = Object.keys(ui.achievements).filter((ii => (0, Ri.nb)(ui.achievements[ii], Ui))).map((Ui => (0, li.o)(ii, ui, Ui))).filter((ii => null !== ii.unlockedAt)),
        mi = Object.keys(ui.counters).map((ii => ({
          counter: ii,
          ids: (0, Ri.S)(ui, ii)
        })));
      return (0, Wi.f)(ei, mi)
    }

    function si(ii, ui) {
      const Ui = [],
        ei = [];
      for (const Ri of ii.shown.sets) {
        const mi = di(ii, Ri, ui);
        0 !== mi.length && ((0, Wi.E)(Ri, ui) ? Ui.push(...mi) : ei.push({
          set: Ri,
          badges: mi
        }))
      }
      return Ui.length > 0 ? [{
        set: null,
        badges: Ui
      }, ...ei] : ei
    }

    function Oi(ii) {
      const [ui, Ui] = (0, ei.useState)(Date.now);
      let Wi = Number.POSITIVE_INFINITY;
      for (const ei of ii)
        for (const ii of Object.values(ei.achievements)) {
          const Ui = (0, Ri.nb)(ii, ui) ? null : Pi(ii);
          Wi = Math.min(Wi, null !== Ui && void 0 !== Ui ? Ui : Number.POSITIVE_INFINITY)
        }
      return (0, ei.useEffect)((() => {
        if (Wi === Number.POSITIVE_INFINITY) return;
        const ii = setTimeout((() => {
          Ui(Date.now())
        }), Math.min(Gi, Wi - ui));
        return () => {
          clearTimeout(ii)
        }
      }), [ui, Wi]), ui
    }
  },
  44425: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => si,
      E: () => gi,
      d: () => Zi,
      h: () => Ti,
      k: () => zi,
      o: () => Di,
      q: () => Qi,
      t: () => di,
      x: () => Xi,
      z: () => ti
    });
    var ei = Ui(159),
      Ri = Ui(4729),
      Wi = Ui(4724),
      mi = Ui(42039),
      li = Ui(44359),
      Gi = Ui(41650),
      Ii = Ui(4716);
    const vi = new Map;

    function Si(ii) {
      let ui = vi.get(ii);
      if (!ui) {
        ui = new Map;
        for (const Ui of (0, Ri.eb)(ii)) Ui.ids.forEach(((ii, ei) => {
          ui.set(ii, {
            index: ei + 1,
            count: Ui.ids.length
          })
        }));
        vi.set(ii, ui)
      }
      return ui
    }

    function Pi(ii, ui) {
      var Ui;
      const ei = null === (Ui = ui.progress) || void 0 === Ui ? void 0 : Ui.counter;
      return ii.scope === Ri.mb && void 0 !== ei && Ri.F.includes(ei)
    }

    function Di(ii, ui, Ui) {
      var li, Gi, Ii, vi;
      const Di = ui.achievements[Ui],
        Zi = (0, Wi.c)(ui.scope, Ui),
        Xi = Object.hasOwn(ii.unlocks, Zi) ? ii.unlocks[Zi] : null,
        Qi = ii.unclaimed.includes(Zi),
        zi = null !== (li = null === (Gi = Di.progress) || void 0 === Gi ? void 0 : Gi.target) && void 0 !== li ? li : 0,
        Yi = Di.progress && (0, Wi.c)(ui.scope, Di.progress.counter),
        di = Yi && Object.hasOwn(ii.counters, Yi) ? ii.counters[Yi] : 0,
        si = void 0 !== ii.otherPlayer,
        Oi = !si && null === Xi && void 0 !== Di.progress && zi > 1;
      return {
        key: Zi,
        scope: ui.scope,
        id: Ui,
        definition: Di,
        difficulty: (0, Ri.R)(Di),
        xp: (0, Ri.fb)(Di),
        unlockedAt: Xi,
        undated: si && null !== Xi,
        toClaim: Qi,
        claimableHere: Qi && mi.g.isClaimableIn(Zi, ii.rewardScopes),
        reward: mi.g.getReward(Zi),
        progress: Oi ? {
          value: Math.min(di, zi),
          target: zi
        } : null,
        tier: null !== (Ii = Si(ui).get(Ui)) && void 0 !== Ii ? Ii : null,
        hidden: null === Xi && !0 === Di.secret,
        meta: Pi(ui, Di),
        progressLimit: (0, Ri.T)(ui, Di),
        companion: null === Xi ? null : null !== (vi = (0, ei.e)(ii.companions, Zi)) && void 0 !== vi ? vi : null,
        countsIn: (0, Ri.N)(ui, Ui),
        countsInMaxPerMinute: (0, Ri.V)(ui, Di)
      }
    }

    function Zi(ii, ui, Ui) {
      var Ri, Wi;
      const Ii = (0, ei.j)();
      for (const ei of ui.achUnlocked) Ii[ei] = 0;
      return {
        hasRecord: !0,
        releasedScopes: Ui,
        shown: (0, li.c)(mi.g, Ui).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: Ii,
        claims: Ii,
        counters: (0, ei.j)(),
        xp: null !== (Ri = ii.achXp) && void 0 !== Ri ? Ri : 0,
        level: (0, Gi.l)(null !== (Wi = ii.achXp) && void 0 !== Wi ? Wi : 0),
        unclaimed: [],
        claimable: [],
        showcase: ii.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, ei.j)(),
        otherPlayer: {
          secrets: ui.achSecrets
        }
      }
    }

    function Xi(ii, ui) {
      var Ui, Ri, Wi;
      return null !== (Ui = (0, ei.e)(null !== (Ri = null === (Wi = ii.otherPlayer) || void 0 === Wi ? void 0 : Wi.secrets) && void 0 !== Ri ? Ri : {}, ui)) && void 0 !== Ui ? Ui : 0
    }

    function Qi(ii) {
      const ui = new Map;
      for (const {
          definition: ei
        }
        of ii) {
        var Ui;
        if (ei.hint) ui.set(ei.hint, (null !== (Ui = ui.get(ei.hint)) && void 0 !== Ui ? Ui : 0) + 1)
      }
      return [...ui]
    }

    function zi(ii, ui) {
      const Ui = (0, Wi.k)(ui),
        ei = Ui && ii.shown.getAchievementSet(Ui.scope);
      return ei && Object.hasOwn(ei.achievements, Ui.name) ? Di(ii, ei, Ui.name) : null
    }

    function Yi(ii, ui) {
      return (0, Ii.f)(ui) || Object.hasOwn(ii.unlocks, ui)
    }

    function di(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(ui.achievements).map((Ui => Di(ii, ui, Ui))).filter((ui => Yi(ii, ui.key) && (!(0, Ri.nb)(ui.definition, Ui) || null !== ui.unlockedAt)))
    }

    function si(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        ei = 0,
        mi = 0,
        li = 0;
      const Gi = [];
      for (const Ii of (0, Ri.ib)(ui, Ui)) {
        const Ui = (0, Wi.c)(ui.scope, Ii);
        if (!Yi(ii, Ui)) continue;
        Gi.push(Ii);
        const vi = (0, Ri.fb)(ui.achievements[Ii]);
        li += vi, Object.hasOwn(ii.unlocks, Ui) && (ei++, mi += Object.hasOwn(ii.claims, Ui) ? vi : 0)
      }
      return ei = Math.min(Gi.length, ei + Xi(ii, ui.scope)), {
        scope: ui.scope,
        unlocked: ei,
        total: Gi.length,
        toClaim: ii.unclaimed.filter((ii => {
          const Ui = (0, Wi.k)(ii);
          return (null === Ui || void 0 === Ui ? void 0 : Ui.scope) === ui.scope && Gi.includes(Ui.name)
        })).length,
        earnedXp: mi,
        totalXp: li,
        fraction: 0 === Gi.length ? 0 : ei / Gi.length,
        mastered: Gi.length > 0 && ei === Gi.length
      }
    }

    function Oi(ii) {
      return null === ii.progress ? 0 : ii.progress.value / ii.progress.target
    }

    function ti(ii) {
      return null === ii.unlockedAt && !ii.hidden && !(0, Ri.nb)(ii.definition) && null !== ii.progress && ii.progress.value > 0
    }

    function Ti(ii, ui) {
      return Oi(ui) - Oi(ii) || ii.xp - ui.xp
    }
    const qi = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function gi(ii) {
      let ui = ii,
        Ui = "";
      for (const [ei, Ri] of qi)
        for (; ui >= ei;) Ui += Ri, ui -= ei;
      return Ui
    }
  },
  42068: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      getPlayerAchievementsRequest: () => Oi,
      invalidatePlayerAchievements: () => Xi,
      prefetchPlayerAchievements: () => ti,
      usePlayerAchievements: () => Ti
    });
    var ei = Ui(80),
      Ri = Ui(2240),
      Wi = Ui.n(Ri),
      mi = Ui(433),
      li = Ui(458),
      Gi = Ui(2396),
      Ii = Ui(1996),
      vi = Ui(2248),
      Si = Ui(2246),
      Pi = Ui(1397);
    const Di = new(Wi())({
        ttl: 6e4,
        max: 100
      }),
      Zi = new Set;

    function Xi() {
      Di.clear();
      for (const ii of Zi) ii()
    }

    function Qi(ii) {
      var ui, Ui, ei;
      return `${null!==(ui=ii.playerUrlId)&&void 0!==ui?ui:""}|${null!==(Ui=ii.playerLowerCaseName)&&void 0!==Ui?Ui:""}|${null!==(ei=ii.achScope)&&void 0!==ei?ei:""}|${!0===ii.achAll}`
    }
    const zi = new Set([420, 435]),
      Yi = new WeakSet;
    const di = 1500;

    function si(ii, ui) {
      const Ui = Qi(ui),
        ei = Di.get(Ui);
      if ((null === ei || void 0 === ei ? void 0 : ei.userContext) === ii) return ei.response;
      const Ri = async function(ii, ui) {
        try {
          return await ii()
        } catch (ei) {
          var Ui;
          if (!(ei instanceof mi.d) || 429 !== ei.httpCode) throw ei;
          if (await (0, li.I)((0, vi.i)(Math.max(di, null !== (Ui = ei.retryAfterMs) && void 0 !== Ui ? Ui : 0))), !ui()) throw Yi.add(ei), ei;
          return ii()
        }
      }((() => Ii.d.makeSocialApiRequest("/social/get-player-achievements", ii, ui)), (() => {
        var ii;
        return (null === (ii = Di.get(Ui)) || void 0 === ii ? void 0 : ii.response) === Ri
      })).then((ii => function(ii) {
        var ui, Ui;
        return null === ii.achView ? ii : {
          ...ii,
          achReleasedScopes: null !== (ui = ii.achReleasedScopes) && void 0 !== ui ? ui : [],
          achOwnAll: null !== (Ui = ii.achOwnAll) && void 0 !== Ui ? Ui : null
        }
      }(ii)));
      return Di.set(Ui, {
        userContext: ii,
        response: Ri
      }), Ri.catch((ii => {
        var ui;
        ! function(ii) {
          ii instanceof mi.d && zi.has(ii.httpCode) || ii instanceof Error && Yi.has(ii) || (0, Gi.reportClientError)("uncaught", ii, `achievements_${(0,Si.f)(ii)}`)
        }(ii), (null === (ui = Di.get(Ui)) || void 0 === ui ? void 0 : ui.response) === Ri && Di.delete(Ui)
      })), Ri
    }

    function Oi(ii) {
      return ii.urlId ? {
        playerUrlId: ii.urlId
      } : {
        playerLowerCaseName: ii.name.toLowerCase()
      }
    }

    function ti(ii, ui) {
      si(ii, Oi(ui))
    }

    function Ti(ii) {
      const {
        userContext: ui,
        isUserContextUpdating: Ui
      } = (0, Pi.d)(), Ri = null === ii || void 0 === ii ? void 0 : ii.playerUrlId, Wi = null === ii || void 0 === ii ? void 0 : ii.playerLowerCaseName, mi = null === ii || void 0 === ii ? void 0 : ii.achScope, li = null === ii || void 0 === ii ? void 0 : ii.achAll, Gi = ii && Qi(ii), [Ii, vi] = (0, ei.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [Si, Di] = (0, ei.useState)(0);
      return (0, ei.useEffect)((() => {
        const ii = () => {
          Di((ii => ii + 1))
        };
        return Zi.add(ii), () => {
          Zi.delete(ii)
        }
      }), []), (0, ei.useEffect)((() => {
        if (null === Gi || Ui) return;
        let ii = !0;
        return vi((ii => ii.key === Gi && ii.userContext === ui && "loaded" === ii.state.status ? ii : {
          key: Gi,
          userContext: ui,
          state: {
            status: "loading"
          }
        })), si(ui, {
          playerUrlId: Ri,
          playerLowerCaseName: Wi,
          achScope: mi,
          achAll: li
        }).then((Ui => {
          ii && vi({
            key: Gi,
            userContext: ui,
            state: {
              status: "loaded",
              response: Ui
            }
          })
        })).catch((Ui => {
          console.error("Failed to load player achievements", Ui), ii && vi({
            key: Gi,
            userContext: ui,
            state: {
              status: "failed"
            }
          })
        })), () => {
          ii = !1
        }
      }), [Gi, Ui, ui, Si]), Ii.key === Gi ? Ii.state : {
        status: "loading"
      }
    }
  },
  42484: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ri,
      g: () => ei,
      k: () => li
    });
    const ei = "Plugin|Achievements",
      Ri = 8,
      Wi = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function mi(ii) {
      return "object" === typeof ii && null !== ii && !Array.isArray(ii)
    }

    function li(ii) {
      return mi(ii) && Wi.includes(ii.achKind) ? ii : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  44408: () => {}
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);