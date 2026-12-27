export const id = 318;
export const ids = [317, 318];
export const modules = {
  44994: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => rZ,
      f: () => yZ
    });
    var aZ = QZ(4775),
      sZ = QZ(1509),
      GZ = QZ(42598),
      pZ = QZ(1395);

    function yZ(ZZ) {
      return `AchievementDifficulty-${ZZ}`
    }

    function rZ(ZZ) {
      let {
        difficulty: fZ,
        labelShown: QZ = !0
      } = ZZ;
      const {
        t: rZ
      } = (0, sZ.J)(), NZ = aZ.f.indexOf(fZ) + 1;
      return (0, pZ.jsxs)("span", {
        className: `AchievementDifficultyPips ${yZ(fZ)}`,
        children: [(0, pZ.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: aZ.f.map(((ZZ, fZ) => (0, pZ.jsx)("span", {
            className: fZ < NZ ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, ZZ)))
        }), (0, pZ.jsx)("span", {
          className: QZ ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, GZ.n)(rZ, fZ)
        })]
      })
    }
  },
  44979: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(1509),
      pZ = QZ(1395);

    function yZ(ZZ) {
      let {
        value: fZ,
        target: QZ,
        compact: aZ = !1
      } = ZZ;
      const {
        t: yZ,
        selectedLanguage: rZ
      } = (0, GZ.J)(), NZ = yZ("achievements:progress", {
        value: fZ.toLocaleString(rZ.code),
        target: QZ.toLocaleString(rZ.code)
      });
      return (0, pZ.jsxs)("div", {
        className: sZ()("AchievementProgress", {
          Compact: aZ
        }),
        children: [(0, pZ.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": QZ,
          "aria-valuenow": fZ,
          "aria-valuetext": NZ,
          children: (0, pZ.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*fZ/QZ)}%`
            }
          })
        }), (0, pZ.jsx)("span", {
          className: "AchievementProgressLabel",
          children: NZ
        })]
      })
    }
  },
  45023: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => NZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(1509),
      pZ = QZ(1829),
      yZ = QZ(42598),
      rZ = QZ(1395);

    function NZ(ZZ) {
      let {
        rarity: fZ,
        className: QZ
      } = ZZ;
      const {
        t: aZ,
        selectedLanguage: NZ
      } = (0, GZ.J)();
      return (0, rZ.jsxs)("span", {
        className: sZ()("AchievementRarityLabel", `AchievementRarity-${fZ.tier}`, QZ),
        children: [(0, rZ.jsx)(pZ.d, {
          name: "gem"
        }), (0, yZ.v)(aZ, NZ.code, fZ)]
      })
    }
  },
  45008: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => KZ,
      g: () => IZ,
      h: () => qZ,
      l: () => yZ,
      p: () => CZ,
      q: () => zZ,
      s: () => hZ,
      t: () => uZ,
      v: () => NZ,
      x: () => vZ,
      y: () => gZ
    });
    var aZ = QZ(4775),
      sZ = QZ(44962),
      GZ = QZ(45015);

    function pZ(ZZ) {
      var fZ, QZ;
      const aZ = ZZ.filter((ZZ => null !== ZZ.unlockedAt)),
        sZ = null !== (fZ = aZ.at(-1)) && void 0 !== fZ ? fZ : ZZ[0],
        GZ = null !== (QZ = ZZ.slice(null === sZ.unlockedAt ? 0 : ZZ.indexOf(sZ) + 1).find((ZZ => null === ZZ.unlockedAt))) && void 0 !== QZ ? QZ : null,
        pZ = aZ.filter((ZZ => ZZ.toClaim));
      return {
        key: ZZ[0].key,
        tiers: ZZ,
        face: sZ,
        next: GZ,
        toClaim: pZ
      }
    }

    function yZ(ZZ) {
      if (0 === ZZ.toClaim.length) return null;
      const fZ = ZZ.toClaim.filter((ZZ => ZZ.claimableHere)),
        QZ = fZ.length > 0 ? fZ : ZZ.toClaim;
      let aZ = 0;
      for (const sZ of QZ) aZ += sZ.xp;
      return {
        keys: fZ.map((ZZ => ZZ.key)),
        xp: aZ,
        rewards: (0, sZ.h)(QZ.map((ZZ => ZZ.reward))),
        here: fZ.length > 0
      }
    }

    function rZ(ZZ) {
      let fZ = null;
      for (const QZ of ZZ.toClaim) QZ.claimableHere && (null === fZ || QZ.unlockedAt > fZ) && (fZ = QZ.unlockedAt);
      return fZ
    }

    function NZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return IZ((0, GZ.p)(ZZ, fZ, QZ).filter((ZZ => !(0, aZ.rb)(ZZ.definition, QZ))), (0, aZ.hb)(fZ))
    }

    function gZ(ZZ, fZ) {
      return (0, aZ.lb)(ZZ, fZ).length > 0
    }

    function IZ(ZZ, fZ) {
      const QZ = new Map(ZZ.map((ZZ => [ZZ.id, ZZ]))),
        aZ = new Map;
      for (const GZ of fZ) {
        const ZZ = GZ.ids.flatMap((ZZ => {
          var fZ;
          return null !== (fZ = QZ.get(ZZ)) && void 0 !== fZ ? fZ : []
        }));
        for (const fZ of GZ.ids) aZ.set(fZ, ZZ)
      }
      const sZ = [];
      for (const GZ of ZZ) {
        const ZZ = aZ.get(GZ.id);
        ZZ ? ZZ[0] === GZ && sZ.push(pZ(ZZ)) : sZ.push(pZ([GZ]))
      }
      return sZ
    }

    function CZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const QZ = ZZ.scopes.filter((ZZ => ZZ !== aZ.pb)),
        sZ = ZZ => {
          if (ZZ.scope === aZ.pb) return QZ.length;
          const fZ = QZ.indexOf(ZZ.scope);
          return -1 === fZ ? QZ.length + 1 : fZ
        };
      return ZZ.shown.sets.filter((ZZ => gZ(ZZ, fZ))).sort(((ZZ, fZ) => sZ(ZZ) - sZ(fZ)))
    }

    function KZ(ZZ, fZ) {
      return ZZ.tiers.some((ZZ => ZZ.key === fZ))
    }

    function vZ(ZZ, fZ) {
      var QZ;
      return null !== (QZ = ZZ.tiers.find((ZZ => ZZ.key === fZ))) && void 0 !== QZ ? QZ : ZZ.face
    }

    function uZ(ZZ, fZ) {
      return ZZ.tiers.filter((ZZ => ZZ !== fZ))
    }

    function qZ(ZZ, fZ) {
      var QZ;
      return null !== (QZ = ZZ.find((ZZ => KZ(ZZ, fZ)))) && void 0 !== QZ ? QZ : null
    }

    function zZ(ZZ) {
      var fZ, QZ;
      let aZ = null;
      for (const pZ of ZZ) {
        var sZ;
        const {
          next: ZZ
        } = pZ;
        if (!ZZ || !(0, GZ.v)(ZZ)) continue;
        const fZ = null === (sZ = aZ) || void 0 === sZ ? void 0 : sZ.next;
        (!fZ || (0, GZ.g)(ZZ, fZ) < 0) && (aZ = pZ)
      }
      return null !== (fZ = null === (QZ = aZ) || void 0 === QZ ? void 0 : QZ.key) && void 0 !== fZ ? fZ : null
    }

    function hZ(ZZ, fZ) {
      var QZ, aZ, sZ, pZ, yZ;
      let NZ = null;
      for (const GZ of fZ) {
        const ZZ = rZ(GZ);
        null !== ZZ && (null === NZ || ZZ > NZ.at) && (NZ = {
          key: GZ.key,
          at: ZZ
        })
      }
      if (NZ) return NZ.key;
      const gZ = null === (QZ = fZ[0]) || void 0 === QZ ? void 0 : QZ.face.scope,
        IZ = void 0 !== gZ && ZZ.scopes.includes(gZ) ? zZ(fZ) : null;
      if (null !== IZ) return IZ;
      const CZ = null !== (aZ = null !== (sZ = null !== (pZ = fZ.find((ZZ => {
        let {
          next: fZ
        } = ZZ;
        return null !== fZ && (0, GZ.v)(fZ)
      }))) && void 0 !== pZ ? pZ : fZ.find((ZZ => {
        let {
          next: fZ
        } = ZZ;
        return null !== fZ && !fZ.hidden
      }))) && void 0 !== sZ ? sZ : fZ.find((ZZ => {
        let {
          next: fZ
        } = ZZ;
        return null !== fZ
      }))) && void 0 !== aZ ? aZ : fZ[0];
      return null !== (yZ = null === CZ || void 0 === CZ ? void 0 : CZ.key) && void 0 !== yZ ? yZ : null
    }
  },
  44955: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => IZ,
      e: () => NZ,
      g: () => KZ
    });
    var aZ = QZ(74),
      sZ = QZ(44959);

    function GZ(ZZ) {
      let {
        achRarities: fZ
      } = ZZ;
      return new Map(Object.entries(fZ).map((ZZ => {
        let [fZ, {
          achPercent: QZ,
          achTier: aZ
        }] = ZZ;
        return [fZ, {
          percent: QZ,
          tier: aZ
        }]
      })))
    }
    var pZ = QZ(1957),
      yZ = QZ(1428),
      rZ = QZ(20);

    function NZ() {
      const [ZZ, fZ] = (0, aZ.useState)((() => sZ.achievementClientState.getSnapshot()));
      return (0, aZ.useEffect)((() => (fZ(sZ.achievementClientState.getSnapshot()), sZ.achievementClientState.subscribe((() => {
        fZ(sZ.achievementClientState.getSnapshot())
      })))), []), ZZ
    }
    const gZ = new class {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = ZZ, this.now = fZ, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(ZZ) {
        return this.listeners.add(ZZ), () => {
          this.listeners.delete(ZZ)
        }
      }
      load() {
        const ZZ = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && ZZ - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ZZ, this.fetchRarities().then((ZZ => {
          this.mocked || this.set(GZ(ZZ))
        }), (ZZ => {
          console.error("Failed to load achievement rarities", ZZ)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(ZZ) {
        this.mocked = !0, this.set(GZ(ZZ))
      }
      set(ZZ) {
        this.rarities = ZZ;
        for (const fZ of this.listeners) fZ()
      }
    }((async () => pZ.c.makeSocialApiRequest("/social/get-achievement-rarity", await yZ.userContextManager.getCurrentUserContext())));

    function IZ() {
      const [ZZ, fZ] = (0, aZ.useState)((() => gZ.get()));
      return (0, aZ.useEffect)((() => (gZ.load(), fZ(gZ.get()), gZ.subscribe((() => {
        fZ(gZ.get())
      })))), []), ZZ
    }
    const CZ = (0, aZ.createContext)(null);

    function KZ() {
      const ZZ = (0, aZ.useContext)(CZ),
        {
          gameState: fZ
        } = (0, rZ.p)(["gameState"]),
        {
          hasRecord: QZ
        } = NZ();
      return null !== ZZ && void 0 !== ZZ ? ZZ : "inGame" === fZ && QZ
    }
  },
  44999: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => IZ,
      f: () => uZ,
      g: () => nZ,
      i: () => hZ,
      k: () => zZ,
      o: () => qZ,
      r: () => JZ
    });
    var aZ = QZ(74),
      sZ = QZ(4775),
      GZ = QZ(45008),
      pZ = QZ(42598),
      yZ = QZ(45015);
    const rZ = 6e4,
      NZ = 60 * rZ,
      gZ = 24 * NZ;

    function IZ(ZZ, fZ) {
      const QZ = ZZ - fZ;
      return QZ <= 0 ? null : QZ >= gZ ? {
        unit: "days",
        count: Math.floor(QZ / gZ)
      } : QZ >= NZ ? {
        unit: "hours",
        count: Math.floor(QZ / NZ)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(QZ / rZ))
      }
    }

    function CZ(ZZ) {
      let {
        retiresAt: fZ
      } = ZZ;
      return void 0 === fZ ? null : Date.parse(fZ)
    }

    function KZ(ZZ) {
      return ZZ.hidesCountdown ? null : CZ(ZZ)
    }

    function vZ(ZZ, fZ) {
      return (0, sZ.rb)(ZZ, fZ) ? null : KZ(ZZ)
    }

    function uZ(ZZ, fZ) {
      let QZ = null;
      for (const aZ of ZZ.tiers) {
        const ZZ = null === aZ.unlockedAt ? vZ(aZ.definition, fZ) : null;
        null !== ZZ && (null === QZ || ZZ < QZ) && (QZ = ZZ)
      }
      return QZ
    }

    function qZ(ZZ) {
      const fZ = Object.values(ZZ.achievements).map((ZZ => {
        var fZ;
        return null !== (fZ = KZ(ZZ)) && void 0 !== fZ ? fZ : Number.NaN
      }));
      return fZ.length > 0 && !Number.isNaN(fZ[0]) && fZ.every((ZZ => ZZ === fZ[0])) ? fZ[0] : null
    }

    function zZ(ZZ) {
      if (void 0 === ZZ.retiresAt) return null;
      const fZ = void 0 === ZZ.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(ZZ.addedAt);
      return Math.max(fZ, Date.parse(ZZ.retiresAt) - gZ)
    }

    function hZ(ZZ, fZ, QZ, aZ) {
      let {
        definition: GZ,
        unlockedAt: yZ
      } = QZ;
      const rZ = null === yZ ? vZ(GZ, aZ) : null,
        NZ = null === rZ ? null : IZ(rZ, aZ);
      if (null !== NZ) return (0, pZ.q)(ZZ, fZ, NZ);
      if (!(0, sZ.rb)(GZ, aZ)) return null;
      const gZ = zZ(GZ);
      return null === gZ ? ZZ("achievements:limitedTime") : ZZ("achievements:limitedTimeOn", {
        date: (0, pZ.g)(fZ, gZ)
      })
    }

    function oZ(ZZ, fZ, QZ) {
      const aZ = Object.keys(fZ.achievements).filter((ZZ => (0, sZ.rb)(fZ.achievements[ZZ], QZ))).map((QZ => (0, yZ.l)(ZZ, fZ, QZ))).filter((ZZ => null !== ZZ.unlockedAt)),
        pZ = Object.keys(fZ.counters).map((ZZ => ({
          counter: ZZ,
          ids: (0, sZ.W)(fZ, ZZ)
        })));
      return (0, GZ.g)(aZ, pZ)
    }

    function nZ(ZZ, fZ) {
      const QZ = [],
        aZ = [];
      for (const sZ of ZZ.shown.sets) {
        const pZ = oZ(ZZ, sZ, fZ);
        0 !== pZ.length && ((0, GZ.y)(sZ, fZ) ? QZ.push(...pZ) : aZ.push({
          set: sZ,
          badges: pZ
        }))
      }
      return QZ.length > 0 ? [{
        set: null,
        badges: QZ
      }, ...aZ] : aZ
    }

    function JZ(ZZ) {
      const [fZ, QZ] = (0, aZ.useState)(Date.now);
      let GZ = Number.POSITIVE_INFINITY;
      for (const aZ of ZZ)
        for (const ZZ of Object.values(aZ.achievements)) {
          const QZ = (0, sZ.rb)(ZZ, fZ) ? null : CZ(ZZ);
          GZ = Math.min(GZ, null !== QZ && void 0 !== QZ ? QZ : Number.POSITIVE_INFINITY)
        }
      return (0, aZ.useEffect)((() => {
        if (GZ === Number.POSITIVE_INFINITY) return;
        const ZZ = setTimeout((() => {
          QZ(Date.now())
        }), Math.min(rZ, GZ - fZ));
        return () => {
          clearTimeout(ZZ)
        }
      }), [fZ, GZ]), fZ
    }
  },
  45015: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => WZ,
      c: () => vZ,
      g: () => bZ,
      h: () => zZ,
      l: () => KZ,
      o: () => qZ,
      p: () => oZ,
      t: () => uZ,
      v: () => cZ,
      z: () => nZ
    });
    var aZ = QZ(155),
      sZ = QZ(4775),
      GZ = QZ(4768),
      pZ = QZ(42574),
      yZ = QZ(44939),
      rZ = QZ(42144),
      NZ = QZ(4753);
    const gZ = new Map;

    function IZ(ZZ) {
      let fZ = gZ.get(ZZ);
      if (!fZ) {
        fZ = new Map;
        for (const QZ of (0, sZ.hb)(ZZ)) QZ.ids.forEach(((ZZ, aZ) => {
          fZ.set(ZZ, {
            index: aZ + 1,
            count: QZ.ids.length
          })
        }));
        gZ.set(ZZ, fZ)
      }
      return fZ
    }

    function CZ(ZZ, fZ) {
      var QZ;
      const aZ = null === (QZ = fZ.progress) || void 0 === QZ ? void 0 : QZ.counter;
      return ZZ.scope === sZ.pb && void 0 !== aZ && sZ.G.includes(aZ)
    }

    function KZ(ZZ, fZ, QZ) {
      var yZ, rZ, NZ, gZ;
      const KZ = fZ.achievements[QZ],
        vZ = (0, GZ.e)(fZ.scope, QZ),
        uZ = Object.hasOwn(ZZ.unlocks, vZ) ? ZZ.unlocks[vZ] : null,
        qZ = ZZ.unclaimed.includes(vZ),
        zZ = null !== (yZ = null === (rZ = KZ.progress) || void 0 === rZ ? void 0 : rZ.target) && void 0 !== yZ ? yZ : 0,
        hZ = KZ.progress && (0, GZ.e)(fZ.scope, KZ.progress.counter),
        oZ = hZ && Object.hasOwn(ZZ.counters, hZ) ? ZZ.counters[hZ] : 0,
        nZ = void 0 !== ZZ.otherPlayer,
        JZ = !nZ && null === uZ && void 0 !== KZ.progress && zZ > 1;
      return {
        key: vZ,
        scope: fZ.scope,
        id: QZ,
        definition: KZ,
        difficulty: (0, sZ.T)(KZ),
        xp: (0, sZ.ib)(KZ),
        unlockedAt: uZ,
        undated: nZ && null !== uZ,
        toClaim: qZ,
        claimableHere: qZ && pZ.e.isClaimableIn(vZ, ZZ.rewardScopes),
        reward: pZ.e.getReward(vZ),
        progress: JZ ? {
          value: Math.min(oZ, zZ),
          target: zZ
        } : null,
        tier: null !== (NZ = IZ(fZ).get(QZ)) && void 0 !== NZ ? NZ : null,
        hidden: null === uZ && !0 === KZ.secret,
        meta: CZ(fZ, KZ),
        progressLimit: (0, sZ.Z)(fZ, KZ),
        companion: null === uZ ? null : null !== (gZ = (0, aZ.e)(ZZ.companions, vZ)) && void 0 !== gZ ? gZ : null,
        countsIn: (0, sZ.P)(fZ, QZ),
        countsInMaxPerMinute: (0, sZ._)(fZ, KZ)
      }
    }

    function vZ(ZZ, fZ, QZ) {
      var sZ, GZ;
      const NZ = (0, aZ.j)();
      for (const aZ of fZ.achUnlocked) NZ[aZ] = 0;
      return {
        hasRecord: !0,
        releasedScopes: QZ,
        shown: (0, yZ.d)(pZ.e, QZ).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: NZ,
        claims: NZ,
        counters: (0, aZ.j)(),
        xp: null !== (sZ = ZZ.achXp) && void 0 !== sZ ? sZ : 0,
        level: (0, rZ.m)(null !== (GZ = ZZ.achXp) && void 0 !== GZ ? GZ : 0),
        unclaimed: [],
        claimable: [],
        showcase: ZZ.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, aZ.j)(),
        otherPlayer: {
          secrets: fZ.achSecrets
        }
      }
    }

    function uZ(ZZ, fZ) {
      var QZ, sZ, GZ;
      return null !== (QZ = (0, aZ.e)(null !== (sZ = null === (GZ = ZZ.otherPlayer) || void 0 === GZ ? void 0 : GZ.secrets) && void 0 !== sZ ? sZ : {}, fZ)) && void 0 !== QZ ? QZ : 0
    }

    function qZ(ZZ) {
      const fZ = new Map;
      for (const {
          definition: aZ
        }
        of ZZ) {
        var QZ;
        if (aZ.hint) fZ.set(aZ.hint, (null !== (QZ = fZ.get(aZ.hint)) && void 0 !== QZ ? QZ : 0) + 1)
      }
      return [...fZ]
    }

    function zZ(ZZ, fZ) {
      const QZ = (0, GZ.i)(fZ),
        aZ = QZ && ZZ.shown.getAchievementSet(QZ.scope);
      return aZ && Object.hasOwn(aZ.achievements, QZ.name) ? KZ(ZZ, aZ, QZ.name) : null
    }

    function hZ(ZZ, fZ) {
      return (0, NZ.d)(fZ) || Object.hasOwn(ZZ.unlocks, fZ)
    }

    function oZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(fZ.achievements).map((QZ => KZ(ZZ, fZ, QZ))).filter((fZ => hZ(ZZ, fZ.key) && (!(0, sZ.rb)(fZ.definition, QZ) || null !== fZ.unlockedAt)))
    }

    function nZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        aZ = 0,
        pZ = 0,
        yZ = 0;
      const rZ = [];
      for (const NZ of (0, sZ.lb)(fZ, QZ)) {
        const QZ = (0, GZ.e)(fZ.scope, NZ);
        if (!hZ(ZZ, QZ)) continue;
        rZ.push(NZ);
        const gZ = (0, sZ.ib)(fZ.achievements[NZ]);
        yZ += gZ, Object.hasOwn(ZZ.unlocks, QZ) && (aZ++, pZ += Object.hasOwn(ZZ.claims, QZ) ? gZ : 0)
      }
      return aZ = Math.min(rZ.length, aZ + uZ(ZZ, fZ.scope)), {
        scope: fZ.scope,
        unlocked: aZ,
        total: rZ.length,
        toClaim: ZZ.unclaimed.filter((ZZ => {
          const QZ = (0, GZ.i)(ZZ);
          return (null === QZ || void 0 === QZ ? void 0 : QZ.scope) === fZ.scope && rZ.includes(QZ.name)
        })).length,
        earnedXp: pZ,
        totalXp: yZ,
        fraction: 0 === rZ.length ? 0 : aZ / rZ.length,
        mastered: rZ.length > 0 && aZ === rZ.length
      }
    }

    function JZ(ZZ) {
      return null === ZZ.progress ? 0 : ZZ.progress.value / ZZ.progress.target
    }

    function cZ(ZZ) {
      return null === ZZ.unlockedAt && !ZZ.hidden && !(0, sZ.rb)(ZZ.definition) && null !== ZZ.progress && ZZ.progress.value > 0
    }

    function bZ(ZZ, fZ) {
      return JZ(fZ) - JZ(ZZ) || ZZ.xp - fZ.xp
    }
    const AZ = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function WZ(ZZ) {
      let fZ = ZZ,
        QZ = "";
      for (const [aZ, sZ] of AZ)
        for (; fZ >= aZ;) QZ += sZ, fZ -= aZ;
      return QZ
    }
  },
  42612: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      getPlayerAchievementsRequest: () => JZ,
      invalidatePlayerAchievements: () => uZ,
      prefetchPlayerAchievements: () => cZ,
      usePlayerAchievements: () => bZ
    });
    var aZ = QZ(74),
      sZ = QZ(2174),
      GZ = QZ.n(sZ),
      pZ = QZ(459),
      yZ = QZ(472),
      rZ = QZ(2379),
      NZ = QZ(1957),
      gZ = QZ(2195),
      IZ = QZ(2188),
      CZ = QZ(1422);
    const KZ = new(GZ())({
        ttl: 6e4,
        max: 100
      }),
      vZ = new Set;

    function uZ() {
      KZ.clear();
      for (const ZZ of vZ) ZZ()
    }

    function qZ(ZZ) {
      var fZ, QZ, aZ;
      return `${null!==(fZ=ZZ.playerUrlId)&&void 0!==fZ?fZ:""}|${null!==(QZ=ZZ.playerLowerCaseName)&&void 0!==QZ?QZ:""}|${null!==(aZ=ZZ.achScope)&&void 0!==aZ?aZ:""}|${!0===ZZ.achAll}`
    }
    const zZ = new Set([420, 435]),
      hZ = new WeakSet;
    const oZ = 1500;

    function nZ(ZZ, fZ) {
      const QZ = qZ(fZ),
        aZ = KZ.get(QZ);
      if ((null === aZ || void 0 === aZ ? void 0 : aZ.userContext) === ZZ) return aZ.response;
      const sZ = async function(ZZ, fZ) {
        try {
          return await ZZ()
        } catch (aZ) {
          var QZ;
          if (!(aZ instanceof pZ.e) || 429 !== aZ.httpCode) throw aZ;
          if (await (0, yZ.N)((0, gZ.k)(Math.max(oZ, null !== (QZ = aZ.retryAfterMs) && void 0 !== QZ ? QZ : 0))), !fZ()) throw hZ.add(aZ), aZ;
          return ZZ()
        }
      }((() => NZ.c.makeSocialApiRequest("/social/get-player-achievements", ZZ, fZ)), (() => {
        var ZZ;
        return (null === (ZZ = KZ.get(QZ)) || void 0 === ZZ ? void 0 : ZZ.response) === sZ
      })).then((ZZ => function(ZZ) {
        var fZ, QZ;
        return null === ZZ.achView ? ZZ : {
          ...ZZ,
          achReleasedScopes: null !== (fZ = ZZ.achReleasedScopes) && void 0 !== fZ ? fZ : [],
          achOwnAll: null !== (QZ = ZZ.achOwnAll) && void 0 !== QZ ? QZ : null
        }
      }(ZZ)));
      return KZ.set(QZ, {
        userContext: ZZ,
        response: sZ
      }), sZ.catch((ZZ => {
        var fZ;
        ! function(ZZ) {
          ZZ instanceof pZ.e && zZ.has(ZZ.httpCode) || ZZ instanceof Error && hZ.has(ZZ) || (0, rZ.reportClientError)("uncaught", ZZ, `achievements_${(0,IZ.i)(ZZ)}`)
        }(ZZ), (null === (fZ = KZ.get(QZ)) || void 0 === fZ ? void 0 : fZ.response) === sZ && KZ.delete(QZ)
      })), sZ
    }

    function JZ(ZZ) {
      return ZZ.urlId ? {
        playerUrlId: ZZ.urlId
      } : {
        playerLowerCaseName: ZZ.name.toLowerCase()
      }
    }

    function cZ(ZZ, fZ) {
      nZ(ZZ, JZ(fZ))
    }

    function bZ(ZZ) {
      const {
        userContext: fZ,
        isUserContextUpdating: QZ
      } = (0, CZ.d)(), sZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.playerUrlId, GZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.playerLowerCaseName, pZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.achScope, yZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.achAll, rZ = ZZ && qZ(ZZ), [NZ, gZ] = (0, aZ.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [IZ, KZ] = (0, aZ.useState)(0);
      return (0, aZ.useEffect)((() => {
        const ZZ = () => {
          KZ((ZZ => ZZ + 1))
        };
        return vZ.add(ZZ), () => {
          vZ.delete(ZZ)
        }
      }), []), (0, aZ.useEffect)((() => {
        if (null === rZ || QZ) return;
        let ZZ = !0;
        return gZ((ZZ => ZZ.key === rZ && ZZ.userContext === fZ && "loaded" === ZZ.state.status ? ZZ : {
          key: rZ,
          userContext: fZ,
          state: {
            status: "loading"
          }
        })), nZ(fZ, {
          playerUrlId: sZ,
          playerLowerCaseName: GZ,
          achScope: pZ,
          achAll: yZ
        }).then((QZ => {
          ZZ && gZ({
            key: rZ,
            userContext: fZ,
            state: {
              status: "loaded",
              response: QZ
            }
          })
        })).catch((QZ => {
          console.error("Failed to load player achievements", QZ), ZZ && gZ({
            key: rZ,
            userContext: fZ,
            state: {
              status: "failed"
            }
          })
        })), () => {
          ZZ = !1
        }
      }), [rZ, QZ, fZ, IZ]), NZ.key === rZ ? NZ.state : {
        status: "loading"
      }
    }
  },
  43044: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ,
      f: () => aZ,
      j: () => yZ
    });
    const aZ = "Plugin|Achievements",
      sZ = 8,
      GZ = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function pZ(ZZ) {
      return "object" === typeof ZZ && null !== ZZ && !Array.isArray(ZZ)
    }

    function yZ(ZZ) {
      return pZ(ZZ) && GZ.includes(ZZ.achKind) ? ZZ : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  44987: () => {}
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);