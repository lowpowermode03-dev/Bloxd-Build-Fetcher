export const id = 321;
export const ids = [320, 321];
export const modules = {
  44988: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ww,
      f: () => Ow
    });
    var sw = xw(5185),
      Kw = xw(1567),
      ow = xw(42626),
      vw = xw(1446);

    function Ow(ww) {
      return `AchievementDifficulty-${ww}`
    }

    function Ww(ww) {
      let {
        difficulty: dw,
        labelShown: xw = !0
      } = ww;
      const {
        t: Ww
      } = (0, Kw.I)(), Sw = sw.d.indexOf(dw) + 1;
      return (0, vw.jsxs)("span", {
        className: `AchievementDifficultyPips ${Ow(dw)}`,
        children: [(0, vw.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: sw.d.map(((ww, dw) => (0, vw.jsx)("span", {
            className: dw < Sw ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, ww)))
        }), (0, vw.jsx)("span", {
          className: xw ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, ow.l)(Ww, dw)
        })]
      })
    }
  },
  44979: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1567),
      vw = xw(1446);

    function Ow(ww) {
      let {
        value: dw,
        target: xw,
        compact: sw = !1
      } = ww;
      const {
        t: Ow,
        selectedLanguage: Ww
      } = (0, ow.I)(), Sw = Ow("achievements:progress", {
        value: dw.toLocaleString(Ww.code),
        target: xw.toLocaleString(Ww.code)
      });
      return (0, vw.jsxs)("div", {
        className: Kw()("AchievementProgress", {
          Compact: sw
        }),
        children: [(0, vw.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": xw,
          "aria-valuenow": dw,
          "aria-valuetext": Sw,
          children: (0, vw.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*dw/xw)}%`
            }
          })
        }), (0, vw.jsx)("span", {
          className: "AchievementProgressLabel",
          children: Sw
        })]
      })
    }
  },
  45014: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Sw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1567),
      vw = xw(1943),
      Ow = xw(42626),
      Ww = xw(1446);

    function Sw(ww) {
      let {
        rarity: dw,
        className: xw
      } = ww;
      const {
        t: sw,
        selectedLanguage: Sw
      } = (0, ow.I)();
      return (0, Ww.jsxs)("span", {
        className: Kw()("AchievementRarityLabel", `AchievementRarity-${dw.tier}`, xw),
        children: [(0, Ww.jsx)(vw.b, {
          name: "gem"
        }), (0, Ow.w)(sw, Sw.code, dw)]
      })
    }
  },
  45e3: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => Dw,
      E: () => Cw,
      b: () => mw,
      e: () => Hw,
      f: () => tw,
      h: () => Ow,
      l: () => bw,
      p: () => Mw,
      t: () => nw,
      v: () => Yw,
      x: () => Sw
    });
    var sw = xw(5185),
      Kw = xw(44975),
      ow = xw(45006);

    function vw(ww) {
      var dw, xw;
      const sw = ww.filter((ww => null !== ww.unlockedAt)),
        Kw = null !== (dw = sw.at(-1)) && void 0 !== dw ? dw : ww[0],
        ow = null !== (xw = ww.slice(null === Kw.unlockedAt ? 0 : ww.indexOf(Kw) + 1).find((ww => null === ww.unlockedAt))) && void 0 !== xw ? xw : null,
        vw = sw.filter((ww => ww.toClaim));
      return {
        key: ww[0].key,
        tiers: ww,
        face: Kw,
        next: ow,
        toClaim: vw
      }
    }

    function Ow(ww) {
      if (0 === ww.toClaim.length) return null;
      const dw = ww.toClaim.filter((ww => ww.claimableHere)),
        xw = dw.length > 0 ? dw : ww.toClaim;
      let sw = 0;
      for (const Kw of xw) sw += Kw.xp;
      return {
        keys: dw.map((ww => ww.key)),
        xp: sw,
        rewards: (0, Kw.h)(xw.map((ww => ww.reward))),
        here: dw.length > 0
      }
    }

    function Ww(ww) {
      let dw = null;
      for (const xw of ww.toClaim) xw.claimableHere && (null === dw || xw.unlockedAt > dw) && (dw = xw.unlockedAt);
      return dw
    }

    function Sw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Hw((0, ow.n)(ww, dw, xw).filter((ww => !(0, sw.yb)(ww.definition, xw))), (0, sw.mb)(dw))
    }

    function Cw(ww, dw) {
      return (0, sw.sb)(ww, dw).length > 0
    }

    function Hw(ww, dw) {
      const xw = new Map(ww.map((ww => [ww.id, ww]))),
        sw = new Map;
      for (const ow of dw) {
        const ww = ow.ids.flatMap((ww => {
          var dw;
          return null !== (dw = xw.get(ww)) && void 0 !== dw ? dw : []
        }));
        for (const dw of ow.ids) sw.set(dw, ww)
      }
      const Kw = [];
      for (const ow of ww) {
        const ww = sw.get(ow.id);
        ww ? ww[0] === ow && Kw.push(vw(ww)) : Kw.push(vw([ow]))
      }
      return Kw
    }

    function bw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const xw = ww.scopes.filter((ww => ww !== sw.vb)),
        Kw = ww => {
          if (ww.scope === sw.vb) return xw.length;
          const dw = xw.indexOf(ww.scope);
          return -1 === dw ? xw.length + 1 : dw
        };
      return ww.shown.sets.filter((ww => Cw(ww, dw))).sort(((ww, dw) => Kw(ww) - Kw(dw)))
    }

    function mw(ww, dw) {
      return ww.tiers.some((ww => ww.key === dw))
    }

    function Dw(ww, dw) {
      var xw;
      return null !== (xw = ww.tiers.find((ww => ww.key === dw))) && void 0 !== xw ? xw : ww.face
    }

    function Yw(ww, dw) {
      return ww.tiers.filter((ww => ww !== dw))
    }

    function tw(ww, dw) {
      var xw;
      return null !== (xw = ww.find((ww => mw(ww, dw)))) && void 0 !== xw ? xw : null
    }

    function Mw(ww) {
      var dw, xw;
      let sw = null;
      for (const vw of ww) {
        var Kw;
        const {
          next: ww
        } = vw;
        if (!ww || !(0, ow.t)(ww)) continue;
        const dw = null === (Kw = sw) || void 0 === Kw ? void 0 : Kw.next;
        (!dw || (0, ow.e)(ww, dw) < 0) && (sw = vw)
      }
      return null !== (dw = null === (xw = sw) || void 0 === xw ? void 0 : xw.key) && void 0 !== dw ? dw : null
    }

    function nw(ww, dw) {
      var xw, sw, Kw, vw, Ow;
      let Sw = null;
      for (const ow of dw) {
        const ww = Ww(ow);
        null !== ww && (null === Sw || ww > Sw.at) && (Sw = {
          key: ow.key,
          at: ww
        })
      }
      if (Sw) return Sw.key;
      const Cw = null === (xw = dw[0]) || void 0 === xw ? void 0 : xw.face.scope,
        Hw = void 0 !== Cw && ww.scopes.includes(Cw) ? Mw(dw) : null;
      if (null !== Hw) return Hw;
      const bw = null !== (sw = null !== (Kw = null !== (vw = dw.find((ww => {
        let {
          next: dw
        } = ww;
        return null !== dw && (0, ow.t)(dw)
      }))) && void 0 !== vw ? vw : dw.find((ww => {
        let {
          next: dw
        } = ww;
        return null !== dw && !dw.hidden
      }))) && void 0 !== Kw ? Kw : dw.find((ww => {
        let {
          next: dw
        } = ww;
        return null !== dw
      }))) && void 0 !== sw ? sw : dw[0];
      return null !== (Ow = null === bw || void 0 === bw ? void 0 : bw.key) && void 0 !== Ow ? Ow : null
    }
  },
  44957: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Hw,
      d: () => Sw,
      g: () => mw
    });
    var sw = xw(66),
      Kw = xw(44966);

    function ow(ww) {
      let {
        achRarities: dw
      } = ww;
      return new Map(Object.entries(dw).map((ww => {
        let [dw, {
          achPercent: xw,
          achTier: sw
        }] = ww;
        return [dw, {
          percent: xw,
          tier: sw
        }]
      })))
    }
    var vw = xw(2100),
      Ow = xw(1481),
      Ww = xw(14);

    function Sw() {
      const [ww, dw] = (0, sw.useState)((() => Kw.achievementClientState.getSnapshot()));
      return (0, sw.useEffect)((() => (dw(Kw.achievementClientState.getSnapshot()), Kw.achievementClientState.subscribe((() => {
        dw(Kw.achievementClientState.getSnapshot())
      })))), []), ww
    }
    const Cw = new class {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = ww, this.now = dw, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      load() {
        const ww = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && ww - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ww, this.fetchRarities().then((ww => {
          this.mocked || this.set(ow(ww))
        }), (ww => {
          console.error("Failed to load achievement rarities", ww)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(ww) {
        this.mocked = !0, this.set(ow(ww))
      }
      set(ww) {
        this.rarities = ww;
        for (const dw of this.listeners) dw()
      }
    }((async () => vw.d.makeSocialApiRequest("/social/get-achievement-rarity", await Ow.userContextManager.getCurrentUserContext())));

    function Hw() {
      const [ww, dw] = (0, sw.useState)((() => Cw.get()));
      return (0, sw.useEffect)((() => (Cw.load(), dw(Cw.get()), Cw.subscribe((() => {
        dw(Cw.get())
      })))), []), ww
    }
    const bw = (0, sw.createContext)(null);

    function mw() {
      const ww = (0, sw.useContext)(bw),
        {
          gameState: dw
        } = (0, Ww.o)(["gameState"]),
        {
          hasRecord: xw
        } = Sw();
      return null !== ww && void 0 !== ww ? ww : "inGame" === dw && xw
    }
  },
  44994: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Hw,
      d: () => Yw,
      g: () => Iw,
      i: () => nw,
      m: () => Mw,
      q: () => tw,
      t: () => Nw
    });
    var sw = xw(66),
      Kw = xw(5185),
      ow = xw(45e3),
      vw = xw(42626),
      Ow = xw(45006);
    const Ww = 6e4,
      Sw = 60 * Ww,
      Cw = 24 * Sw;

    function Hw(ww, dw) {
      const xw = ww - dw;
      return xw <= 0 ? null : xw >= Cw ? {
        unit: "days",
        count: Math.floor(xw / Cw)
      } : xw >= Sw ? {
        unit: "hours",
        count: Math.floor(xw / Sw)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(xw / Ww))
      }
    }

    function bw(ww) {
      let {
        retiresAt: dw
      } = ww;
      return void 0 === dw ? null : Date.parse(dw)
    }

    function mw(ww) {
      return ww.hidesCountdown ? null : bw(ww)
    }

    function Dw(ww, dw) {
      return (0, Kw.yb)(ww, dw) ? null : mw(ww)
    }

    function Yw(ww, dw) {
      let xw = null;
      for (const sw of ww.tiers) {
        const ww = null === sw.unlockedAt ? Dw(sw.definition, dw) : null;
        null !== ww && (null === xw || ww < xw) && (xw = ww)
      }
      return xw
    }

    function tw(ww) {
      const dw = Object.values(ww.achievements).map((ww => {
        var dw;
        return null !== (dw = mw(ww)) && void 0 !== dw ? dw : Number.NaN
      }));
      return dw.length > 0 && !Number.isNaN(dw[0]) && dw.every((ww => ww === dw[0])) ? dw[0] : null
    }

    function Mw(ww) {
      if (void 0 === ww.retiresAt) return null;
      const dw = void 0 === ww.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(ww.addedAt);
      return Math.max(dw, Date.parse(ww.retiresAt) - Cw)
    }

    function nw(ww, dw, xw, sw) {
      let {
        definition: ow,
        unlockedAt: Ow
      } = xw;
      const Ww = null === Ow ? Dw(ow, sw) : null,
        Sw = null === Ww ? null : Hw(Ww, sw);
      if (null !== Sw) return (0, vw.p)(ww, dw, Sw);
      if (!(0, Kw.yb)(ow, sw)) return null;
      const Cw = Mw(ow);
      return null === Cw ? ww("achievements:limitedTime") : ww("achievements:limitedTimeOn", {
        date: (0, vw.f)(dw, Cw)
      })
    }

    function Vw(ww, dw, xw) {
      const sw = Object.keys(dw.achievements).filter((ww => (0, Kw.yb)(dw.achievements[ww], xw))).map((xw => (0, Ow.k)(ww, dw, xw))).filter((ww => null !== ww.unlockedAt)),
        vw = Object.keys(dw.counters).map((ww => ({
          counter: ww,
          ids: (0, Kw.bb)(dw, ww)
        })));
      return (0, ow.e)(sw, vw)
    }

    function Iw(ww, dw) {
      const xw = [],
        sw = [];
      for (const Kw of ww.shown.sets) {
        const vw = Vw(ww, Kw, dw);
        0 !== vw.length && ((0, ow.E)(Kw, dw) ? xw.push(...vw) : sw.push({
          set: Kw,
          badges: vw
        }))
      }
      return xw.length > 0 ? [{
        set: null,
        badges: xw
      }, ...sw] : sw
    }

    function Nw(ww) {
      const [dw, xw] = (0, sw.useState)(Date.now);
      let ow = Number.POSITIVE_INFINITY;
      for (const sw of ww)
        for (const ww of Object.values(sw.achievements)) {
          const xw = (0, Kw.yb)(ww, dw) ? null : bw(ww);
          ow = Math.min(ow, null !== xw && void 0 !== xw ? xw : Number.POSITIVE_INFINITY)
        }
      return (0, sw.useEffect)((() => {
        if (ow === Number.POSITIVE_INFINITY) return;
        const ww = setTimeout((() => {
          xw(Date.now())
        }), Math.min(Ww, ow - dw));
        return () => {
          clearTimeout(ww)
        }
      }), [dw, ow]), dw
    }
  },
  45006: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Dw,
      e: () => yw,
      g: () => Mw,
      k: () => mw,
      l: () => tw,
      n: () => Vw,
      p: () => Yw,
      t: () => Pw,
      w: () => Iw,
      x: () => fw
    });
    var sw = xw(149),
      Kw = xw(5185),
      ow = xw(5183),
      vw = xw(42611),
      Ow = xw(44935),
      Ww = xw(42175),
      Sw = xw(5168);
    const Cw = new Map;

    function Hw(ww) {
      let dw = Cw.get(ww);
      if (!dw) {
        dw = new Map;
        for (const xw of (0, Kw.mb)(ww)) xw.ids.forEach(((ww, sw) => {
          dw.set(ww, {
            index: sw + 1,
            count: xw.ids.length
          })
        }));
        Cw.set(ww, dw)
      }
      return dw
    }

    function bw(ww, dw) {
      var xw;
      const sw = null === (xw = dw.progress) || void 0 === xw ? void 0 : xw.counter;
      return ww.scope === Kw.vb && void 0 !== sw && Kw.K.includes(sw)
    }

    function mw(ww, dw, xw) {
      var Ow, Ww, Sw, Cw;
      const mw = dw.achievements[xw],
        Dw = (0, ow.e)(dw.scope, xw),
        Yw = Object.hasOwn(ww.unlocks, Dw) ? ww.unlocks[Dw] : null,
        tw = ww.unclaimed.includes(Dw),
        Mw = null !== (Ow = null === (Ww = mw.progress) || void 0 === Ww ? void 0 : Ww.target) && void 0 !== Ow ? Ow : 0,
        nw = mw.progress && (0, ow.e)(dw.scope, mw.progress.counter),
        Vw = nw && Object.hasOwn(ww.counters, nw) ? ww.counters[nw] : 0,
        Iw = void 0 !== ww.otherPlayer,
        Nw = !Iw && null === Yw && void 0 !== mw.progress && Mw > 1;
      return {
        key: Dw,
        scope: dw.scope,
        id: xw,
        definition: mw,
        difficulty: (0, Kw.Z)(mw),
        xp: (0, Kw.pb)(mw),
        unlockedAt: Yw,
        undated: Iw && null !== Yw,
        toClaim: tw,
        claimableHere: tw && vw.h.isClaimableIn(Dw, ww.rewardScopes),
        reward: vw.h.getReward(Dw),
        progress: Nw ? {
          value: Math.min(Vw, Mw),
          target: Mw
        } : null,
        tier: null !== (Sw = Hw(dw).get(xw)) && void 0 !== Sw ? Sw : null,
        hidden: null === Yw && !0 === mw.secret,
        meta: bw(dw, mw),
        progressLimit: (0, Kw.cb)(dw, mw),
        companion: null === Yw ? null : null !== (Cw = (0, sw.e)(ww.companions, Dw)) && void 0 !== Cw ? Cw : null,
        countsIn: (0, Kw.V)(dw, xw),
        countsInMaxPerMinute: (0, Kw.gb)(dw, mw)
      }
    }

    function Dw(ww, dw, xw) {
      var Kw, ow;
      const Sw = (0, sw.i)();
      for (const sw of dw.achUnlocked) Sw[sw] = 0;
      return {
        hasRecord: !0,
        releasedScopes: xw,
        shown: (0, Ow.d)(vw.h, xw).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: Sw,
        claims: Sw,
        counters: (0, sw.i)(),
        xp: null !== (Kw = ww.achXp) && void 0 !== Kw ? Kw : 0,
        level: (0, Ww.j)(null !== (ow = ww.achXp) && void 0 !== ow ? ow : 0),
        unclaimed: [],
        claimable: [],
        showcase: ww.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, sw.i)(),
        otherPlayer: {
          secrets: dw.achSecrets
        }
      }
    }

    function Yw(ww, dw) {
      var xw, Kw, ow;
      return null !== (xw = (0, sw.e)(null !== (Kw = null === (ow = ww.otherPlayer) || void 0 === ow ? void 0 : ow.secrets) && void 0 !== Kw ? Kw : {}, dw)) && void 0 !== xw ? xw : 0
    }

    function tw(ww) {
      const dw = new Map;
      for (const {
          definition: sw
        }
        of ww) {
        var xw;
        if (sw.hint) dw.set(sw.hint, (null !== (xw = dw.get(sw.hint)) && void 0 !== xw ? xw : 0) + 1)
      }
      return [...dw]
    }

    function Mw(ww, dw) {
      const xw = (0, ow.k)(dw),
        sw = xw && ww.shown.getAchievementSet(xw.scope);
      return sw && Object.hasOwn(sw.achievements, xw.name) ? mw(ww, sw, xw.name) : null
    }

    function nw(ww, dw) {
      return (0, Sw.f)(dw) || Object.hasOwn(ww.unlocks, dw)
    }

    function Vw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(dw.achievements).map((xw => mw(ww, dw, xw))).filter((dw => nw(ww, dw.key) && (!(0, Kw.yb)(dw.definition, xw) || null !== dw.unlockedAt)))
    }

    function Iw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        sw = 0,
        vw = 0,
        Ow = 0;
      const Ww = [];
      for (const Sw of (0, Kw.sb)(dw, xw)) {
        const xw = (0, ow.e)(dw.scope, Sw);
        if (!nw(ww, xw)) continue;
        Ww.push(Sw);
        const Cw = (0, Kw.pb)(dw.achievements[Sw]);
        Ow += Cw, Object.hasOwn(ww.unlocks, xw) && (sw++, vw += Object.hasOwn(ww.claims, xw) ? Cw : 0)
      }
      return sw = Math.min(Ww.length, sw + Yw(ww, dw.scope)), {
        scope: dw.scope,
        unlocked: sw,
        total: Ww.length,
        toClaim: ww.unclaimed.filter((ww => {
          const xw = (0, ow.k)(ww);
          return (null === xw || void 0 === xw ? void 0 : xw.scope) === dw.scope && Ww.includes(xw.name)
        })).length,
        earnedXp: vw,
        totalXp: Ow,
        fraction: 0 === Ww.length ? 0 : sw / Ww.length,
        mastered: Ww.length > 0 && sw === Ww.length
      }
    }

    function Nw(ww) {
      return null === ww.progress ? 0 : ww.progress.value / ww.progress.target
    }

    function Pw(ww) {
      return null === ww.unlockedAt && !ww.hidden && !(0, Kw.yb)(ww.definition) && null !== ww.progress && ww.progress.value > 0
    }

    function yw(ww, dw) {
      return Nw(dw) - Nw(ww) || ww.xp - dw.xp
    }
    const Ew = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function fw(ww) {
      let dw = ww,
        xw = "";
      for (const [sw, Kw] of Ew)
        for (; dw >= sw;) xw += Kw, dw -= sw;
      return xw
    }
  },
  42638: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      getPlayerAchievementsRequest: () => Nw,
      invalidatePlayerAchievements: () => Yw,
      prefetchPlayerAchievements: () => Pw,
      usePlayerAchievements: () => yw
    });
    var sw = xw(66),
      Kw = xw(2378),
      ow = xw.n(Kw),
      vw = xw(456),
      Ow = xw(476),
      Ww = xw(2606),
      Sw = xw(2100),
      Cw = xw(2394),
      Hw = xw(2388),
      bw = xw(1473);
    const mw = new(ow())({
        ttl: 6e4,
        max: 100
      }),
      Dw = new Set;

    function Yw() {
      mw.clear();
      for (const ww of Dw) ww()
    }

    function tw(ww) {
      var dw, xw, sw;
      return `${null!==(dw=ww.playerUrlId)&&void 0!==dw?dw:""}|${null!==(xw=ww.playerLowerCaseName)&&void 0!==xw?xw:""}|${null!==(sw=ww.achScope)&&void 0!==sw?sw:""}|${!0===ww.achAll}`
    }
    const Mw = new Set([420, 435]),
      nw = new WeakSet;
    const Vw = 1500;

    function Iw(ww, dw) {
      const xw = tw(dw),
        sw = mw.get(xw);
      if ((null === sw || void 0 === sw ? void 0 : sw.userContext) === ww) return sw.response;
      const Kw = async function(ww, dw) {
        try {
          return await ww()
        } catch (sw) {
          var xw;
          if (!(sw instanceof vw.d) || 429 !== sw.httpCode) throw sw;
          if (await (0, Ow.O)((0, Cw.g)(Math.max(Vw, null !== (xw = sw.retryAfterMs) && void 0 !== xw ? xw : 0))), !dw()) throw nw.add(sw), sw;
          return ww()
        }
      }((() => Sw.d.makeSocialApiRequest("/social/get-player-achievements", ww, dw)), (() => {
        var ww;
        return (null === (ww = mw.get(xw)) || void 0 === ww ? void 0 : ww.response) === Kw
      })).then((ww => function(ww) {
        var dw, xw;
        return null === ww.achView ? ww : {
          ...ww,
          achReleasedScopes: null !== (dw = ww.achReleasedScopes) && void 0 !== dw ? dw : [],
          achOwnAll: null !== (xw = ww.achOwnAll) && void 0 !== xw ? xw : null
        }
      }(ww)));
      return mw.set(xw, {
        userContext: ww,
        response: Kw
      }), Kw.catch((ww => {
        var dw;
        ! function(ww) {
          ww instanceof vw.d && Mw.has(ww.httpCode) || ww instanceof Error && nw.has(ww) || (0, Ww.reportClientError)("uncaught", ww, `achievements_${(0,Hw.h)(ww)}`)
        }(ww), (null === (dw = mw.get(xw)) || void 0 === dw ? void 0 : dw.response) === Kw && mw.delete(xw)
      })), Kw
    }

    function Nw(ww) {
      return ww.urlId ? {
        playerUrlId: ww.urlId
      } : {
        playerLowerCaseName: ww.name.toLowerCase()
      }
    }

    function Pw(ww, dw) {
      Iw(ww, Nw(dw))
    }

    function yw(ww) {
      const {
        userContext: dw,
        isUserContextUpdating: xw
      } = (0, bw.b)(), Kw = null === ww || void 0 === ww ? void 0 : ww.playerUrlId, ow = null === ww || void 0 === ww ? void 0 : ww.playerLowerCaseName, vw = null === ww || void 0 === ww ? void 0 : ww.achScope, Ow = null === ww || void 0 === ww ? void 0 : ww.achAll, Ww = ww && tw(ww), [Sw, Cw] = (0, sw.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [Hw, mw] = (0, sw.useState)(0);
      return (0, sw.useEffect)((() => {
        const ww = () => {
          mw((ww => ww + 1))
        };
        return Dw.add(ww), () => {
          Dw.delete(ww)
        }
      }), []), (0, sw.useEffect)((() => {
        if (null === Ww || xw) return;
        let ww = !0;
        return Cw((ww => ww.key === Ww && ww.userContext === dw && "loaded" === ww.state.status ? ww : {
          key: Ww,
          userContext: dw,
          state: {
            status: "loading"
          }
        })), Iw(dw, {
          playerUrlId: Kw,
          playerLowerCaseName: ow,
          achScope: vw,
          achAll: Ow
        }).then((xw => {
          ww && Cw({
            key: Ww,
            userContext: dw,
            state: {
              status: "loaded",
              response: xw
            }
          })
        })).catch((xw => {
          console.error("Failed to load player achievements", xw), ww && Cw({
            key: Ww,
            userContext: dw,
            state: {
              status: "failed"
            }
          })
        })), () => {
          ww = !1
        }
      }), [Ww, xw, dw, Hw]), Sw.key === Ww ? Sw.state : {
        status: "loading"
      }
    }
  },
  43009: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw,
      f: () => sw,
      h: () => Ow
    });
    const sw = "Plugin|Achievements",
      Kw = 8,
      ow = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function vw(ww) {
      return "object" === typeof ww && null !== ww && !Array.isArray(ww)
    }

    function Ow(ww) {
      return vw(ww) && ow.includes(ww.achKind) ? ww : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  44982: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);