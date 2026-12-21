export const id = 309;
export const ids = [308, 309];
export const modules = {
  44011: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE,
      g: () => UE
    });
    var uE = XE(4444),
      OE = XE(1530),
      pE = XE(41565),
      lE = XE(1412);

    function UE(EE) {
      return `AchievementDifficulty-${EE}`
    }

    function DE(EE) {
      let {
        difficulty: mE,
        labelShown: XE = !0
      } = EE;
      const {
        t: DE
      } = (0, OE.F)(), qE = uE.d.indexOf(mE) + 1;
      return (0, lE.jsxs)("span", {
        className: `AchievementDifficultyPips ${UE(mE)}`,
        children: [(0, lE.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: uE.d.map(((EE, mE) => (0, lE.jsx)("span", {
            className: mE < qE ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, EE)))
        }), (0, lE.jsx)("span", {
          className: XE ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, pE.o)(DE, mE)
        })]
      })
    }
  },
  44002: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(1530),
      lE = XE(1412);

    function UE(EE) {
      let {
        value: mE,
        target: XE,
        compact: uE = !1
      } = EE;
      const {
        t: UE,
        selectedLanguage: DE
      } = (0, pE.F)(), qE = UE("achievements:progress", {
        value: mE.toLocaleString(DE.code),
        target: XE.toLocaleString(DE.code)
      });
      return (0, lE.jsxs)("div", {
        className: OE()("AchievementProgress", {
          Compact: uE
        }),
        children: [(0, lE.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": XE,
          "aria-valuenow": mE,
          "aria-valuetext": qE,
          children: (0, lE.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*mE/XE)}%`
            }
          })
        }), (0, lE.jsx)("span", {
          className: "AchievementProgressLabel",
          children: qE
        })]
      })
    }
  },
  44034: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => qE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(1530),
      lE = XE(1897),
      UE = XE(41565),
      DE = XE(1412);

    function qE(EE) {
      let {
        rarity: mE,
        className: XE
      } = EE;
      const {
        t: uE,
        selectedLanguage: qE
      } = (0, pE.F)();
      return (0, DE.jsxs)("span", {
        className: OE()("AchievementRarityLabel", `AchievementRarity-${mE.tier}`, XE),
        children: [(0, DE.jsx)(lE.d, {
          name: "gem"
        }), (0, UE.s)(uE, qE.code, mE)]
      })
    }
  },
  44026: (EE, mE, XE) => {
    XE.d(mE, {
      B: () => CE,
      d: () => LE,
      e: () => IE,
      f: () => AE,
      h: () => UE,
      k: () => cE,
      m: () => PE,
      p: () => oE,
      t: () => eE,
      v: () => qE,
      z: () => ME
    });
    var uE = XE(4444),
      OE = XE(43988),
      pE = XE(44028);

    function lE(EE) {
      var mE, XE;
      const uE = EE.filter((EE => null !== EE.unlockedAt)),
        OE = null !== (mE = uE.at(-1)) && void 0 !== mE ? mE : EE[0],
        pE = null !== (XE = EE.slice(null === OE.unlockedAt ? 0 : EE.indexOf(OE) + 1).find((EE => null === EE.unlockedAt))) && void 0 !== XE ? XE : null,
        lE = uE.filter((EE => EE.toClaim));
      return {
        key: EE[0].key,
        tiers: EE,
        face: OE,
        next: pE,
        toClaim: lE
      }
    }

    function UE(EE) {
      if (0 === EE.toClaim.length) return null;
      const mE = EE.toClaim.filter((EE => EE.claimableHere)),
        XE = mE.length > 0 ? mE : EE.toClaim;
      let uE = 0;
      for (const OE of XE) uE += OE.xp;
      return {
        keys: mE.map((EE => EE.key)),
        xp: uE,
        rewards: (0, OE.g)(XE.map((EE => EE.reward))),
        here: mE.length > 0
      }
    }

    function DE(EE) {
      let mE = null;
      for (const XE of EE.toClaim) XE.claimableHere && (null === mE || XE.unlockedAt > mE) && (mE = XE.unlockedAt);
      return mE
    }

    function qE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return IE((0, pE.o)(EE, mE, XE).filter((EE => !(0, uE.db)(EE.definition, XE))), (0, uE._)(mE))
    }

    function CE(EE, mE) {
      return (0, uE.ab)(EE, mE).length > 0
    }

    function IE(EE, mE) {
      const XE = new Map(EE.map((EE => [EE.id, EE]))),
        uE = new Map;
      for (const pE of mE) {
        const EE = pE.ids.flatMap((EE => {
          var mE;
          return null !== (mE = XE.get(EE)) && void 0 !== mE ? mE : []
        }));
        for (const mE of pE.ids) uE.set(mE, EE)
      }
      const OE = [];
      for (const pE of EE) {
        const EE = uE.get(pE.id);
        EE ? EE[0] === pE && OE.push(lE(EE)) : OE.push(lE([pE]))
      }
      return OE
    }

    function cE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const XE = EE.scopes.filter((EE => EE !== uE.bb)),
        OE = EE => {
          if (EE.scope === uE.bb) return XE.length;
          const mE = XE.indexOf(EE.scope);
          return -1 === mE ? XE.length + 1 : mE
        };
      return EE.shown.sets.filter((EE => CE(EE, mE))).sort(((EE, mE) => OE(EE) - OE(mE)))
    }

    function LE(EE, mE) {
      return EE.tiers.some((EE => EE.key === mE))
    }

    function ME(EE, mE) {
      var XE;
      return null !== (XE = EE.tiers.find((EE => EE.key === mE))) && void 0 !== XE ? XE : EE.face
    }

    function eE(EE, mE) {
      return EE.tiers.filter((EE => EE !== mE))
    }

    function AE(EE, mE) {
      var XE;
      return null !== (XE = EE.find((EE => LE(EE, mE)))) && void 0 !== XE ? XE : null
    }

    function PE(EE) {
      var mE, XE;
      let uE = null;
      for (const lE of EE) {
        var OE;
        const {
          next: EE
        } = lE;
        if (!EE || !(0, pE.u)(EE)) continue;
        const mE = null === (OE = uE) || void 0 === OE ? void 0 : OE.next;
        (!mE || (0, pE.d)(EE, mE) < 0) && (uE = lE)
      }
      return null !== (mE = null === (XE = uE) || void 0 === XE ? void 0 : XE.key) && void 0 !== mE ? mE : null
    }

    function oE(EE, mE) {
      var XE, uE, OE, lE, UE;
      let qE = null;
      for (const pE of mE) {
        const EE = DE(pE);
        null !== EE && (null === qE || EE > qE.at) && (qE = {
          key: pE.key,
          at: EE
        })
      }
      if (qE) return qE.key;
      const CE = null === (XE = mE[0]) || void 0 === XE ? void 0 : XE.face.scope,
        IE = void 0 !== CE && EE.scopes.includes(CE) ? PE(mE) : null;
      if (null !== IE) return IE;
      const cE = null !== (uE = null !== (OE = null !== (lE = mE.find((EE => {
        let {
          next: mE
        } = EE;
        return null !== mE && (0, pE.u)(mE)
      }))) && void 0 !== lE ? lE : mE.find((EE => {
        let {
          next: mE
        } = EE;
        return null !== mE && !mE.hidden
      }))) && void 0 !== OE ? OE : mE.find((EE => {
        let {
          next: mE
        } = EE;
        return null !== mE
      }))) && void 0 !== uE ? uE : mE[0];
      return null !== (UE = null === cE || void 0 === cE ? void 0 : cE.key) && void 0 !== UE ? UE : null
    }
  },
  43976: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => IE,
      g: () => qE,
      h: () => LE
    });
    var uE = XE(86),
      OE = XE(43983);

    function pE(EE) {
      let {
        achRarities: mE
      } = EE;
      return new Map(Object.entries(mE).map((EE => {
        let [mE, {
          achPercent: XE,
          achTier: uE
        }] = EE;
        return [mE, {
          percent: XE,
          tier: uE
        }]
      })))
    }
    var lE = XE(2032),
      UE = XE(1448),
      DE = XE(25);

    function qE() {
      const [EE, mE] = (0, uE.useState)((() => OE.achievementClientState.getSnapshot()));
      return (0, uE.useEffect)((() => (mE(OE.achievementClientState.getSnapshot()), OE.achievementClientState.subscribe((() => {
        mE(OE.achievementClientState.getSnapshot())
      })))), []), EE
    }
    const CE = new class {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = EE, this.now = mE, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(EE) {
        return this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }
      }
      load() {
        const EE = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && EE - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = EE, this.fetchRarities().then((EE => {
          this.mocked || this.set(pE(EE))
        }), (EE => {
          console.error("Failed to load achievement rarities", EE)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(EE) {
        this.mocked = !0, this.set(pE(EE))
      }
      set(EE) {
        this.rarities = EE;
        for (const mE of this.listeners) mE()
      }
    }((async () => lE.b.makeSocialApiRequest("/social/get-achievement-rarity", await UE.userContextManager.getCurrentUserContext())));

    function IE() {
      const [EE, mE] = (0, uE.useState)((() => CE.get()));
      return (0, uE.useEffect)((() => (CE.load(), mE(CE.get()), CE.subscribe((() => {
        mE(CE.get())
      })))), []), EE
    }
    const cE = (0, uE.createContext)(null);

    function LE() {
      const EE = (0, uE.useContext)(cE),
        {
          gameState: mE
        } = (0, DE.m)(["gameState"]),
        {
          hasRecord: XE
        } = qE();
      return null !== EE && void 0 !== EE ? EE : "inGame" === mE && XE
    }
  },
  44017: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => IE,
      f: () => eE,
      g: () => TE,
      h: () => oE,
      l: () => PE,
      m: () => AE,
      o: () => yE
    });
    var uE = XE(86),
      OE = XE(4444),
      pE = XE(44026),
      lE = XE(41565),
      UE = XE(44028);
    const DE = 6e4,
      qE = 60 * DE,
      CE = 24 * qE;

    function IE(EE, mE) {
      const XE = EE - mE;
      return XE <= 0 ? null : XE >= CE ? {
        unit: "days",
        count: Math.floor(XE / CE)
      } : XE >= qE ? {
        unit: "hours",
        count: Math.floor(XE / qE)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(XE / DE))
      }
    }

    function cE(EE) {
      let {
        retiresAt: mE
      } = EE;
      return void 0 === mE ? null : Date.parse(mE)
    }

    function LE(EE) {
      return EE.hidesCountdown ? null : cE(EE)
    }

    function ME(EE, mE) {
      return (0, OE.db)(EE, mE) ? null : LE(EE)
    }

    function eE(EE, mE) {
      let XE = null;
      for (const uE of EE.tiers) {
        const EE = null === uE.unlockedAt ? ME(uE.definition, mE) : null;
        null !== EE && (null === XE || EE < XE) && (XE = EE)
      }
      return XE
    }

    function AE(EE) {
      const mE = Object.values(EE.achievements).map((EE => {
        var mE;
        return null !== (mE = LE(EE)) && void 0 !== mE ? mE : Number.NaN
      }));
      return mE.length > 0 && !Number.isNaN(mE[0]) && mE.every((EE => EE === mE[0])) ? mE[0] : null
    }

    function PE(EE) {
      if (void 0 === EE.retiresAt) return null;
      const mE = void 0 === EE.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(EE.addedAt);
      return Math.max(mE, Date.parse(EE.retiresAt) - CE)
    }

    function oE(EE, mE, XE, uE) {
      let {
        definition: pE,
        unlockedAt: UE
      } = XE;
      const DE = null === UE ? ME(pE, uE) : null,
        qE = null === DE ? null : IE(DE, uE);
      if (null !== qE) return (0, lE.p)(EE, mE, qE);
      if (!(0, OE.db)(pE, uE)) return null;
      const CE = PE(pE);
      return null === CE ? EE("achievements:limitedTime") : EE("achievements:limitedTimeOn", {
        date: (0, lE.d)(mE, CE)
      })
    }

    function JE(EE, mE, XE) {
      const uE = Object.keys(mE.achievements).filter((EE => (0, OE.db)(mE.achievements[EE], XE))).map((XE => (0, UE.j)(EE, mE, XE))).filter((EE => null !== EE.unlockedAt)),
        lE = Object.keys(mE.counters).map((EE => ({
          counter: EE,
          ids: (0, OE.N)(mE, EE)
        })));
      return (0, pE.e)(uE, lE)
    }

    function TE(EE, mE) {
      const XE = [],
        uE = [];
      for (const OE of EE.shown.sets) {
        const lE = JE(EE, OE, mE);
        0 !== lE.length && ((0, pE.B)(OE, mE) ? XE.push(...lE) : uE.push({
          set: OE,
          badges: lE
        }))
      }
      return XE.length > 0 ? [{
        set: null,
        badges: XE
      }, ...uE] : uE
    }

    function yE(EE) {
      const [mE, XE] = (0, uE.useState)(Date.now);
      let pE = Number.POSITIVE_INFINITY;
      for (const uE of EE)
        for (const EE of Object.values(uE.achievements)) {
          const XE = (0, OE.db)(EE, mE) ? null : cE(EE);
          pE = Math.min(pE, null !== XE && void 0 !== XE ? XE : Number.POSITIVE_INFINITY)
        }
      return (0, uE.useEffect)((() => {
        if (pE === Number.POSITIVE_INFINITY) return;
        const EE = setTimeout((() => {
          XE(Date.now())
        }), Math.min(DE, pE - mE));
        return () => {
          clearTimeout(EE)
        }
      }), [mE, pE]), mE
    }
  },
  44028: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => ME,
      d: () => HE,
      h: () => PE,
      j: () => LE,
      l: () => AE,
      o: () => JE,
      r: () => eE,
      u: () => bE,
      w: () => TE,
      x: () => jE
    });
    var uE = XE(170),
      OE = XE(4444),
      pE = XE(4435),
      lE = XE(41542),
      UE = XE(43957),
      DE = XE(41164),
      qE = XE(4421);
    const CE = new Map;

    function IE(EE) {
      let mE = CE.get(EE);
      if (!mE) {
        mE = new Map;
        for (const XE of (0, OE._)(EE)) XE.ids.forEach(((EE, uE) => {
          mE.set(EE, {
            index: uE + 1,
            count: XE.ids.length
          })
        }));
        CE.set(EE, mE)
      }
      return mE
    }

    function cE(EE, mE) {
      var XE;
      const uE = null === (XE = mE.progress) || void 0 === XE ? void 0 : XE.counter;
      return EE.scope === OE.bb && void 0 !== uE && OE.B.includes(uE)
    }

    function LE(EE, mE, XE) {
      var UE, DE, qE, CE;
      const LE = mE.achievements[XE],
        ME = (0, pE.c)(mE.scope, XE),
        eE = Object.hasOwn(EE.unlocks, ME) ? EE.unlocks[ME] : null,
        AE = EE.unclaimed.includes(ME),
        PE = null !== (UE = null === (DE = LE.progress) || void 0 === DE ? void 0 : DE.target) && void 0 !== UE ? UE : 0,
        oE = LE.progress && (0, pE.c)(mE.scope, LE.progress.counter),
        JE = oE && Object.hasOwn(EE.counters, oE) ? EE.counters[oE] : 0,
        TE = void 0 !== EE.otherPlayer,
        yE = !TE && null === eE && void 0 !== LE.progress && PE > 1;
      return {
        key: ME,
        scope: mE.scope,
        id: XE,
        definition: LE,
        difficulty: (0, OE.L)(LE),
        xp: (0, OE.$)(LE),
        unlockedAt: eE,
        undated: TE && null !== eE,
        toClaim: AE,
        claimableHere: AE && lE.h.isClaimableIn(ME, EE.rewardScopes),
        reward: lE.h.getReward(ME),
        progress: yE ? {
          value: Math.min(JE, PE),
          target: PE
        } : null,
        tier: null !== (qE = IE(mE).get(XE)) && void 0 !== qE ? qE : null,
        hidden: null === eE && !0 === LE.secret,
        meta: cE(mE, LE),
        progressLimit: (0, OE.Q)(mE, LE),
        companion: null === eE ? null : null !== (CE = (0, uE.e)(EE.companions, ME)) && void 0 !== CE ? CE : null,
        countsIn: (0, OE.K)(mE, XE),
        countsInMaxPerMinute: (0, OE.R)(mE, LE)
      }
    }

    function ME(EE, mE, XE) {
      var OE, pE;
      const qE = (0, uE.j)();
      for (const uE of mE.achUnlocked) qE[uE] = 0;
      return {
        hasRecord: !0,
        releasedScopes: XE,
        shown: (0, UE.b)(lE.h, XE).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: qE,
        claims: qE,
        counters: (0, uE.j)(),
        xp: null !== (OE = EE.achXp) && void 0 !== OE ? OE : 0,
        level: (0, DE.p)(null !== (pE = EE.achXp) && void 0 !== pE ? pE : 0),
        unclaimed: [],
        claimable: [],
        showcase: EE.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, uE.j)(),
        otherPlayer: {
          secrets: mE.achSecrets
        }
      }
    }

    function eE(EE, mE) {
      var XE, OE, pE;
      return null !== (XE = (0, uE.e)(null !== (OE = null === (pE = EE.otherPlayer) || void 0 === pE ? void 0 : pE.secrets) && void 0 !== OE ? OE : {}, mE)) && void 0 !== XE ? XE : 0
    }

    function AE(EE) {
      const mE = new Map;
      for (const {
          definition: uE
        }
        of EE) {
        var XE;
        if (uE.hint) mE.set(uE.hint, (null !== (XE = mE.get(uE.hint)) && void 0 !== XE ? XE : 0) + 1)
      }
      return [...mE]
    }

    function PE(EE, mE) {
      const XE = (0, pE.f)(mE),
        uE = XE && EE.shown.getAchievementSet(XE.scope);
      return uE && Object.hasOwn(uE.achievements, XE.name) ? LE(EE, uE, XE.name) : null
    }

    function oE(EE, mE) {
      return (0, qE.g)(mE) || Object.hasOwn(EE.unlocks, mE)
    }

    function JE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(mE.achievements).map((XE => LE(EE, mE, XE))).filter((mE => oE(EE, mE.key) && (!(0, OE.db)(mE.definition, XE) || null !== mE.unlockedAt)))
    }

    function TE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        uE = 0,
        lE = 0,
        UE = 0;
      const DE = [];
      for (const qE of (0, OE.ab)(mE, XE)) {
        const XE = (0, pE.c)(mE.scope, qE);
        if (!oE(EE, XE)) continue;
        DE.push(qE);
        const CE = (0, OE.$)(mE.achievements[qE]);
        UE += CE, Object.hasOwn(EE.unlocks, XE) && (uE++, lE += Object.hasOwn(EE.claims, XE) ? CE : 0)
      }
      return uE = Math.min(DE.length, uE + eE(EE, mE.scope)), {
        scope: mE.scope,
        unlocked: uE,
        total: DE.length,
        toClaim: EE.unclaimed.filter((EE => {
          const XE = (0, pE.f)(EE);
          return (null === XE || void 0 === XE ? void 0 : XE.scope) === mE.scope && DE.includes(XE.name)
        })).length,
        earnedXp: lE,
        totalXp: UE,
        fraction: 0 === DE.length ? 0 : uE / DE.length,
        mastered: DE.length > 0 && uE === DE.length
      }
    }

    function yE(EE) {
      return null === EE.progress ? 0 : EE.progress.value / EE.progress.target
    }

    function bE(EE) {
      return null === EE.unlockedAt && !EE.hidden && !(0, OE.db)(EE.definition) && null !== EE.progress && EE.progress.value > 0
    }

    function HE(EE, mE) {
      return yE(mE) - yE(EE) || EE.xp - mE.xp
    }
    const hE = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function jE(EE) {
      let mE = EE,
        XE = "";
      for (const [uE, OE] of hE)
        for (; mE >= uE;) XE += OE, mE -= uE;
      return XE
    }
  },
  41578: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      getPlayerAchievementsRequest: () => yE,
      invalidatePlayerAchievements: () => eE,
      prefetchPlayerAchievements: () => bE,
      usePlayerAchievements: () => HE
    });
    var uE = XE(86),
      OE = XE(2246),
      pE = XE.n(OE),
      lE = XE(739),
      UE = XE(756),
      DE = XE(2433),
      qE = XE(2032),
      CE = XE(2266),
      IE = XE(2260),
      cE = XE(1441);
    const LE = new(pE())({
        ttl: 6e4,
        max: 100
      }),
      ME = new Set;

    function eE() {
      LE.clear();
      for (const EE of ME) EE()
    }

    function AE(EE) {
      var mE, XE, uE;
      return `${null!==(mE=EE.playerUrlId)&&void 0!==mE?mE:""}|${null!==(XE=EE.playerLowerCaseName)&&void 0!==XE?XE:""}|${null!==(uE=EE.achScope)&&void 0!==uE?uE:""}|${!0===EE.achAll}`
    }
    const PE = new Set([420, 435]),
      oE = new WeakSet;
    const JE = 1500;

    function TE(EE, mE) {
      const XE = AE(mE),
        uE = LE.get(XE);
      if ((null === uE || void 0 === uE ? void 0 : uE.userContext) === EE) return uE.response;
      const OE = async function(EE, mE) {
        try {
          return await EE()
        } catch (uE) {
          var XE;
          if (!(uE instanceof lE.d) || 429 !== uE.httpCode) throw uE;
          if (await (0, UE.N)((0, CE.j)(Math.max(JE, null !== (XE = uE.retryAfterMs) && void 0 !== XE ? XE : 0))), !mE()) throw oE.add(uE), uE;
          return EE()
        }
      }((() => qE.b.makeSocialApiRequest("/social/get-player-achievements", EE, mE)), (() => {
        var EE;
        return (null === (EE = LE.get(XE)) || void 0 === EE ? void 0 : EE.response) === OE
      })).then((EE => function(EE) {
        var mE, XE;
        return null === EE.achView ? EE : {
          ...EE,
          achReleasedScopes: null !== (mE = EE.achReleasedScopes) && void 0 !== mE ? mE : [],
          achOwnAll: null !== (XE = EE.achOwnAll) && void 0 !== XE ? XE : null
        }
      }(EE)));
      return LE.set(XE, {
        userContext: EE,
        response: OE
      }), OE.catch((EE => {
        var mE;
        ! function(EE) {
          EE instanceof lE.d && PE.has(EE.httpCode) || EE instanceof Error && oE.has(EE) || (0, DE.reportClientError)("uncaught", EE, `achievements_${(0,IE.j)(EE)}`)
        }(EE), (null === (mE = LE.get(XE)) || void 0 === mE ? void 0 : mE.response) === OE && LE.delete(XE)
      })), OE
    }

    function yE(EE) {
      return EE.urlId ? {
        playerUrlId: EE.urlId
      } : {
        playerLowerCaseName: EE.name.toLowerCase()
      }
    }

    function bE(EE, mE) {
      TE(EE, yE(mE))
    }

    function HE(EE) {
      const {
        userContext: mE,
        isUserContextUpdating: XE
      } = (0, cE.d)(), OE = null === EE || void 0 === EE ? void 0 : EE.playerUrlId, pE = null === EE || void 0 === EE ? void 0 : EE.playerLowerCaseName, lE = null === EE || void 0 === EE ? void 0 : EE.achScope, UE = null === EE || void 0 === EE ? void 0 : EE.achAll, DE = EE && AE(EE), [qE, CE] = (0, uE.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [IE, LE] = (0, uE.useState)(0);
      return (0, uE.useEffect)((() => {
        const EE = () => {
          LE((EE => EE + 1))
        };
        return ME.add(EE), () => {
          ME.delete(EE)
        }
      }), []), (0, uE.useEffect)((() => {
        if (null === DE || XE) return;
        let EE = !0;
        return CE((EE => EE.key === DE && EE.userContext === mE && "loaded" === EE.state.status ? EE : {
          key: DE,
          userContext: mE,
          state: {
            status: "loading"
          }
        })), TE(mE, {
          playerUrlId: OE,
          playerLowerCaseName: pE,
          achScope: lE,
          achAll: UE
        }).then((XE => {
          EE && CE({
            key: DE,
            userContext: mE,
            state: {
              status: "loaded",
              response: XE
            }
          })
        })).catch((XE => {
          console.error("Failed to load player achievements", XE), EE && CE({
            key: DE,
            userContext: mE,
            state: {
              status: "failed"
            }
          })
        })), () => {
          EE = !1
        }
      }), [DE, XE, mE, IE]), qE.key === DE ? qE.state : {
        status: "loading"
      }
    }
  },
  42100: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE,
      h: () => uE,
      j: () => UE
    });
    const uE = "Plugin|Achievements",
      OE = 8,
      pE = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function lE(EE) {
      return "object" === typeof EE && null !== EE && !Array.isArray(EE)
    }

    function UE(EE) {
      return lE(EE) && pE.includes(EE.achKind) ? EE : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  44007: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);