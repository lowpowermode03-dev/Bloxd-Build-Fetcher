export const id = 317;
export const ids = [317];
export const modules = {
  45437: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU
    });
    var EU = aU(43083),
      cU = aU(2788),
      XU = aU(5405);
    const dU = 1e3;

    function HU(UU) {
      let pU;
      const aU = () => {
          clearTimeout(pU);
          const UU = (0, XU.A)(),
            aU = (0, EU.i)(UU);
          null !== aU && (pU = setTimeout(HU, Math.min(aU - UU + dU, cU.e)))
        },
        HU = () => {
          UU(), aU()
        },
        sU = (0, XU.q)(HU);
      return aU(), () => {
        clearTimeout(pU), sU()
      }
    }
  },
  45434: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      c: () => dU,
      g: () => cU
    });
    var EU = aU(42606);

    function cU(UU) {
      const pU = new Map;
      for (const EU of UU) {
        var aU;
        if (EU) pU.set(EU.currency, (null !== (aU = pU.get(EU.currency)) && void 0 !== aU ? aU : 0) + EU.amount)
      }
      return [...pU].map((UU => {
        let [pU, aU] = UU;
        return {
          currency: pU,
          amount: aU
        }
      }))
    }

    function XU(UU) {
      let pU = 0;
      for (const aU of UU.achClaims) pU += aU.achXp;
      return {
        keys: UU.achClaims.map((UU => {
          let {
            achKey: pU
          } = UU;
          return pU
        })),
        xp: pU,
        rewards: cU(UU.achClaims.map((UU => {
          let {
            achReward: pU
          } = UU;
          return pU && {
            currency: pU.achCurrency,
            amount: pU.achAmount
          }
        }))),
        newLevel: EU.e ? UU.achNewLevel : null
      }
    }

    function dU(UU, pU) {
      const aU = [UU.newLevel, pU.newLevel].filter((UU => null !== UU));
      return {
        keys: [...UU.keys, ...pU.keys],
        xp: UU.xp + pU.xp,
        rewards: cU([...UU.rewards, ...pU.rewards]),
        newLevel: 0 === aU.length ? null : Math.max(...aU)
      }
    }
  },
  45396: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => bU
    });
    var EU = aU(5320),
      cU = aU(5324),
      XU = aU(43069),
      dU = aU(43092),
      HU = aU(45405),
      sU = aU(40494),
      hU = aU(43083),
      DU = aU(42606),
      vU = aU(45416),
      AU = aU(5314);

    function nU(UU) {
      return Number.isSafeInteger(UU) && UU > 0
    }
    class MU {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, HU.d)(pU, "all");
        this.record = UU, this.dA = pU, this.isScopeUnlockable = aU, this.releaseNow = EU
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(UU) {
        return Object.hasOwn(this.record.unlocks, UU)
      }
      isClaimed(UU) {
        return Object.hasOwn(this.record.claims, UU)
      }
      isUnclaimed(UU) {
        return this.isUnlocked(UU) && !this.isClaimed(UU) && null !== this.dA.getDefinition(UU) && this.release.isKeyShown(UU)
      }
      isClaimable(UU, pU) {
        return this.isUnclaimed(UU) && this.dA.givesClaimAt(UU, pU)
      }
      getUnclaimedKeys() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((pU => {
          var aU;
          return this.isUnclaimed(pU) && (null === UU || (null === (aU = (0, EU.l)(pU)) || void 0 === aU ? void 0 : aU.scope) === UU)
        })).sort(((UU, pU) => this.record.unlocks[UU] - this.record.unlocks[pU]))
      }
      getClaimableKeys(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(pU).filter((pU => this.dA.givesClaimAt(pU, UU)))
      }
      getCounter(UU, pU) {
        var aU;
        return UU === cU.fb && cU.D.includes(pU) ? this.getDerivedCounters()[pU] : null !== (aU = this.record.counters[(0, EU.g)(UU, pU)]) && void 0 !== aU ? aU : 0
      }
      getDerivedCounters() {
        const {
          shown: UU
        } = this.release;
        let pU = 0;
        for (const EU in this.record.unlocks) !EU.startsWith(`${cU.fb}/`) && UU.getDefinition(EU) && pU++;
        const aU = UU.sets.filter((pU => pU !== UU.globalSet && this.isSetMastered(pU))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: pU,
          achievement_xp: this.getAchievementXp(),
          games_mastered: aU
        }
      }
      getShownDerivedCounters() {
        const UU = this.getDerivedCounters(),
          pU = {};
        for (const aU of cU.D) {
          const XU = (0, EU.g)(cU.fb, aU);
          this.release.isCounterShown(XU) && (pU[XU] = UU[aU])
        }
        return pU
      }
      getAchievementXp() {
        let UU = 0;
        for (const pU in this.record.claims) {
          const aU = this.dA.getDefinition(pU);
          aU && this.isUnlocked(pU) && (UU += (0, cU.bb)(aU))
        }
        return UU
      }
      getPlayXp() {
        var UU;
        return Math.floor(null !== (UU = this.record.counters[EU.c]) && void 0 !== UU ? UU : 0) * sU.d
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, DU.m)(this.getXp())
      }
      isSetMastered(UU) {
        const pU = (0, cU.eb)(UU);
        return (0, cU.eb)(UU, Number.POSITIVE_INFINITY).length > 0 && pU.length > 0 && pU.every((pU => this.isUnlocked((0, EU.g)(UU.scope, pU))))
      }
      applyIncrement(UU, pU, aU, EU) {
        const cU = this.addToSum(UU, pU, aU);
        return cU ? this.unlockReachedTargets(cU, pU, EU) : []
      }
      unlockCounterTargets(UU, pU, aU) {
        const EU = this.getStoredCounterSet(UU, pU, "sum");
        return EU ? this.unlockReachedTargets(EU, pU, aU) : []
      }
      applyMax(UU, pU, aU, EU) {
        return this.raiseCounter(this.getStoredCounterSet(UU, pU, "max"), UU, pU, aU, EU)
      }
      seedCounter(UU, pU, aU, EU) {
        var cU;
        return this.raiseCounter(null !== (cU = this.getStoredCounterSet(UU, pU, "sum")) && void 0 !== cU ? cU : this.getStoredCounterSet(UU, pU, "max"), UU, pU, aU, EU)
      }
      raiseCounter(UU, pU, aU, cU, XU) {
        var dU;
        if (!UU || !(Number.isSafeInteger(cU) && cU >= 0)) return console.warn(`Ignored achievement counter ${pU}/${aU} raised to ${cU}`), [];
        const HU = (0, EU.g)(pU, aU);
        return cU <= (null !== (dU = this.record.counters[HU]) && void 0 !== dU ? dU : 0) ? [] : (this.record.counters[HU] = cU, this.unlockReachedTargets(UU, aU, XU))
      }
      unlock(UU, pU, aU) {
        return this.unlockWithoutMeta(UU, pU, aU) ? [(0, EU.g)(UU, pU), ...this.evaluateDerivedUnlocks(aU)] : []
      }
      unlockWithoutMeta(UU, pU, aU) {
        const XU = (0, EU.g)(UU, pU),
          dU = this.dA.getDefinition(XU);
        return !dU || dU.progress || (0, cU.ib)(dU, 1e3 * aU) ? (console.warn(`Ignored direct unlock of achievement ${XU}`), !1) : !(this.isUnlocked(XU) || !this.isScopeUnlockable(UU)) && (this.record.unlocks[XU] = aU, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: UU
        } = this.record, pU = AU.g.filter((pU => this.isUnlocked(pU) && !UU.includes(pU)));
        return this.record.announcedOutOfGame = (0, dU.i)([...UU, ...pU]), pU
      }
      markModePlayed(UU, pU) {
        const aU = this.dA.getModeKey(UU);
        return !this.record.modesPlayed.includes(aU) && this.record.modesPlayed.length < dU.e && this.record.modesPlayed.push(aU), this.evaluateDerivedUnlocks(pU)
      }
      evaluateDerivedUnlocks(UU) {
        const pU = this.release.shown.globalSet,
          aU = [];
        let EU;
        do {
          EU = aU.length;
          const XU = this.getDerivedCounters();
          for (const EU of cU.D) Object.hasOwn(pU.counters, EU) && aU.push(...this.unlockTargetsAt(pU, EU, XU[EU], UU))
        } while (aU.length > EU);
        return aU
      }
      getUnlockSteps(UU) {
        return UU.map((UU => {
          const pU = this.dA.getDefinition(UU);
          return {
            key: UU,
            unlockedAt: this.record.unlocks[UU],
            xp: pU ? (0, cU.bb)(pU) : 0
          }
        }))
      }
      claimWithoutMeta(UU, pU) {
        const aU = (0, EU.l)(UU);
        return !!(aU && this.isClaimable(UU, 1e3 * pU) && this.isScopeUnlockable(aU.scope)) && (this.record.claims[UU] = pU, !0)
      }
      getClaimSteps(UU) {
        const pU = UU.map((UU => this.dA.getDefinition(UU))),
          aU = pU.map((UU => UU ? (0, cU.bb)(UU) : 0));
        let EU = this.getXp();
        for (const cU of aU) EU -= cU;
        let XU = (0, DU.m)(EU).level;
        return UU.map(((UU, cU) => {
          var dU;
          EU += aU[cU];
          const HU = (0, DU.m)(EU).level,
            sU = pU[cU],
            vU = {
              key: UU,
              xp: sU ? (0, hU.f)(sU, 1e3 * (null !== (dU = this.record.claims[UU]) && void 0 !== dU ? dU : 0)) : 0,
              newLevel: HU > XU ? HU : null
            };
          return XU = HU, vU
        }))
      }
      setShowcase(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const aU = UU.length <= dU.f && new Set(UU).size === UU.length && UU.every((UU => this.isUnlocked(UU) && null !== this.dA.getDefinition(UU) && this.release.isKeyShown(UU)));
        return aU && (this.record.showcase = [...UU], this.record.showcaseChosenAt = Math.max(pU, this.record.showcaseChosenAt + 1)), aU
      }
      unlockStoredTargets(UU, pU) {
        const aU = this.dA.getAchievementSet(UU);
        return aU ? Object.keys(aU.counters).flatMap((UU => "derived" === (0, cU.G)(aU, UU) ? [] : this.unlockReachedTargets(aU, UU, pU))) : []
      }
      getStoredCounterSet(UU, pU, aU) {
        const EU = this.dA.getAchievementSet(UU);
        return EU && Object.hasOwn(EU.counters, pU) && (0, cU.G)(EU, pU) === aU ? EU : null
      }
      addToSum(UU, pU, aU) {
        var cU;
        const XU = this.getStoredCounterSet(UU, pU, "sum");
        if (!XU || !nU(aU)) return console.warn(`Ignored achievement increment of ${UU}/${pU} by ${aU}`), null;
        const dU = (0, EU.g)(UU, pU);
        return this.record.counters[dU] = (null !== (cU = this.record.counters[dU]) && void 0 !== cU ? cU : 0) + aU, XU
      }
      unlockReachedTargets(UU, pU, aU) {
        const cU = this.unlockTargetsAt(UU, pU, this.record.counters[(0, EU.g)(UU.scope, pU)], aU);
        return cU.length > 0 ? [...cU, ...this.evaluateDerivedUnlocks(aU)] : []
      }
      unlockTargetsAt(UU, pU, aU, XU) {
        const dU = [];
        if (!this.isScopeUnlockable(UU.scope)) return dU;
        for (const HU of (0, cU.L)(UU, pU)) {
          const pU = (0, EU.g)(UU.scope, HU),
            sU = UU.achievements[HU];
          !(0, cU.ib)(sU, 1e3 * XU) && !this.isUnlocked(pU) && aU >= sU.progress.target && (this.record.unlocks[pU] = XU, this.record.showcase = (0, vU.d)(this.dA, pU, this.record.showcase), dU.push(pU))
        }
        return dU
      }
    }
    var KU = aU(5405);
    const VU = (0, EU.g)(cU.fb, "modes_played");

    function bU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XU.h,
        aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, KU.A)();
      const EU = {
          ...(0, dU.g)(),
          unlocks: {
            ...UU.unlocks
          },
          claims: {
            ...UU.claims
          },
          counters: {
            ...UU.counters
          }
        },
        cU = (0, HU.d)(pU, UU.releasedScopes),
        sU = new MU(EU, pU, void 0, cU),
        hU = {
          ...UU.counters
        };
      for (const [XU, dU] of Object.entries(sU.getShownDerivedCounters())) XU !== VU && (hU[XU] = dU);
      const DU = sU.getClaimableKeys(aU);
      return {
        hasRecord: UU.hasRecord,
        releasedScopes: UU.releasedScopes,
        shown: cU.shown,
        scopes: [...UU.scopes],
        rewardScopes: [...UU.rewardScopes],
        unlocks: UU.unlocks,
        claims: UU.claims,
        counters: hU,
        xp: sU.getXp(),
        level: sU.getLevel(),
        unclaimed: DU,
        claimable: DU.filter((aU => pU.isClaimableIn(aU, UU.rewardScopes))),
        showcase: cU.shown.getKnownKeys(UU.showcase),
        creatorGames: UU.creatorGames,
        creatorSet: UU.creatorSet,
        companions: UU.companions,
        ...!0 === UU.hidden && {
          hidden: !0
        }
      }
    }
  },
  45428: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      AchievementClientState: () => CU,
      achievementClientState: () => fU
    });
    var EU = aU(139),
      cU = aU(31),
      XU = aU(43069),
      dU = aU(43518),
      HU = aU(43092),
      sU = aU(5320),
      hU = aU(45416),
      DU = aU(45409),
      vU = aU(45434),
      AU = aU(45437),
      nU = aU(45396),
      MU = aU(2760),
      KU = aU(1846),
      VU = aU(1852);
    class bU {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(UU) {
        return this.listeners.add(UU), this.held.length > 0 && queueMicrotask((() => {
          const UU = this.held;
          this.held = [];
          for (const pU of UU) this.tell(pU)
        })), () => {
          this.listeners.delete(UU)
        }
      }
      emit(UU) {
        0 === this.listeners.size ? this.held.push(UU) : this.tell(UU)
      }
      dropHeld() {
        this.held = []
      }
      tell(UU) {
        for (const pU of this.listeners) pU(UU)
      }
    }
    class CU {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XU.h;
        this.sender = UU, this.dA = pU, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new bU, this.backfills = new bU, this.claimed = new bU, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(rU())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(UU) {
        return this.listeners.add(UU), this.stopWatchingClaimXp ??= (0, AU.c)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var pU;
          (this.listeners.delete(UU), 0 === this.listeners.size) && (null === (pU = this.stopWatchingClaimXp) || void 0 === pU || pU.call(this), this.stopWatchingClaimXp = null)
        }
      }
      onUnlock(UU) {
        return this.unlocks.subscribe(UU)
      }
      onBackfill(UU) {
        return this.backfills.subscribe(UU)
      }
      onClaimed(UU) {
        return this.claimed.subscribe(UU)
      }
      setRequestSender(UU) {
        const pU = this.sender;
        return this.sender = UU, pU
      }
      applyServerMessage(UU) {
        const pU = (0, dU.g)(UU);
        pU && this.apply(pU)
      }
      setShowcase(UU) {
        return UU.length <= HU.f && new Set(UU).size === UU.length && UU.every((UU => Object.hasOwn(this.snapshot.unlocks, UU) && null !== this.snapshot.shown.getDefinition(UU))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...UU]
        }, {
          ...this.snapshot,
          showcase: [...UU]
        })
      }
      claim(UU) {
        const pU = [...new Set(UU)].filter((UU => this.snapshot.claimable.includes(UU)));
        let aU = !1;
        for (let EU = 0; EU < pU.length; EU += dU.d) {
          const UU = pU.slice(EU, EU + dU.d);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: UU
            }, this.withClaimed(UU))) break;
          aU = !0
        }
        return aU
      }
      claimAll(UU) {
        const pU = this.snapshot.claimable.filter((pU => {
          var aU;
          return null === UU || (null === (aU = (0, sU.l)(pU)) || void 0 === aU ? void 0 : aU.scope) === UU
        }));
        return pU.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: UU
        }, this.withClaimed(pU))
      }
      sendShown(UU, pU) {
        const aU = this.snapshot;
        return this.snapshot = pU, this.notify(), !!this.sender.send(UU) || (this.snapshot === pU && (this.snapshot = aU, this.notify()), !1)
      }
      apply(UU) {
        switch (UU.achKind) {
          case "snapshot":
            return void this.applySnapshot(UU);
          case "unlock":
            return void this.applyUnlock(UU);
          case "claimed": {
            const pU = (0, vU.b)(UU);
            return this.markClaimed(pU.keys), this.claimed.emit(pU), void cU.n.Ov("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...UU.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const pU of UU.achKeys) this.announced.add(pU);
            return void this.backfills.emit({
              scope: UU.achScope,
              keys: UU.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(UU.achShown)
        }
      }
      applyShown(UU) {
        const pU = !UU;
        if (pU !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), pU)
            for (const UU of [this.unlocks, this.backfills, this.claimed]) UU.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...rU(),
            ...pU ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(UU) {
        var pU;
        const aU = UU.achCreatorSet;
        for (const EU of this.announced) Object.hasOwn(UU.achUnlocks, EU) || this.announced.delete(EU);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (pU = UU.achReleasedScopes) && void 0 !== pU ? pU : [],
          scopes: UU.achScopes,
          rewardScopes: UU.achRewardScopes,
          unlocks: TU(UU.achUnlocks),
          claims: TU(UU.achClaims),
          counters: TU(UU.achCounters),
          companions: TU(UU.achCompanions),
          showcase: UU.achShowcase,
          creatorGames: UU.achCreatorGames.map((UU => {
            let {
              achScope: pU,
              achGameName: aU,
              achPlayedAt: EU
            } = UU;
            return {
              scope: pU,
              name: aU,
              playedAt: EU
            }
          })),
          creatorSet: aU && {
            game: {
              scope: aU.achScope,
              name: aU.achGameName
            },
            achievements: aU.achAchievements.map((UU => {
              let {
                achId: pU,
                achTitle: aU,
                achDescription: EU,
                achTarget: cU
              } = UU;
              return {
                id: pU,
                title: aU,
                description: EU,
                ...null === cU ? {} : {
                  target: cU
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(UU) {
        const {
          achKey: pU
        } = UU;
        if (this.announced.has(pU)) return;
        this.announced.add(pU);
        const aU = {
            ...this.snapshot.unlocks,
            [pU]: UU.achUnlockedAt
          },
          EU = (0, hU.d)(this.dA, pU, this.snapshot.showcase),
          cU = this.withCreatorGameFirst(pU, UU.achUnlockedAt),
          XU = UU.achWith,
          dU = null === XU ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [pU]: XU
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: aU,
          showcase: EU,
          creatorGames: cU,
          companions: dU
        }), this.notify(), this.unlocks.emit({
          key: pU,
          unlockedAt: UU.achUnlockedAt,
          companion: XU
        })
      }
      markClaimed(UU) {
        const pU = this.withClaimed(UU);
        pU !== this.snapshot && (this.snapshot = pU, this.notify())
      }
      withClaimed(UU) {
        const pU = UU.filter((UU => !Object.hasOwn(this.snapshot.claims, UU)));
        if (0 === pU.length) return this.snapshot;
        const aU = Math.floor(Date.now() / 1e3),
          EU = TU(this.snapshot.claims);
        for (const cU of pU) EU[cU] = aU;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: EU
        })
      }
      withCreatorGameFirst(UU, pU) {
        var aU;
        const {
          creatorGames: EU,
          creatorSet: cU
        } = this.snapshot, XU = null === (aU = (0, sU.l)(UU)) || void 0 === aU ? void 0 : aU.scope;
        if (!cU || XU !== cU.game.scope) return EU;
        const dU = EU.filter((UU => UU.scope !== XU));
        return [{
          scope: XU,
          name: cU.game.name,
          playedAt: pU
        }, ...dU].slice(0, HU.h)
      }
      buildSnapshot(UU) {
        return (0, nU.b)(UU, this.dA)
      }
      notify() {
        for (const UU of this.listeners) UU()
      }
    }

    function rU() {
      return {
        hasRecord: !1,
        releasedScopes: DU.c.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, EU.k)(),
        claims: (0, EU.k)(),
        counters: (0, EU.k)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, EU.k)()
      }
    }

    function TU(UU) {
      const pU = (0, EU.k)();
      for (const aU in UU) pU[aU] = UU[aU];
      return pU
    }
    const fU = new CU(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, VU.c.subscribe("connectedGameChanged", (() => {
          (0, KU.b)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(UU) {
        if (null === (0, KU.b)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, KU.b)().websocketUrl), this.queued.push(UU);
        try {
          this.flush()
        } catch (pU) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", pU), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const UU = Date.now();
        for (; this.sentAtMs.length > 0 && UU - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const pU = this.queued.shift();
          MU.gameBridge.send("achievementRequest", pU), this.sentAtMs.push(UU)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (UU) {
            this.dropQueued(), console.warn("Dropped achievement requests", UU)
          }
        }), this.sentAtMs[0] + 1e4 - UU))
      }
    })
  },
  45409: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => DU,
      f: () => sU,
      h: () => hU
    });
    var EU = aU(43074),
      cU = aU(5328),
      XU = aU(5320),
      dU = aU(5324);

    function HU(UU) {
      return (0, cU.f)() || EU.g.includes(UU)
    }

    function sU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, cU.f)() || (0, EU.d)(UU, pU, aU)
    }

    function hU(UU, pU) {
      return pU === dU.fb || (0, XU.k)(pU) || ("all" === UU || UU.includes(pU)) && HU(pU)
    }
    const DU = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, cU.f)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(DU)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  42606: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      g: () => VU,
      j: () => KU,
      m: () => vU
    });
    var EU = aU(40494);
    const cU = !1,
      XU = 12e3,
      dU = 101,
      HU = EU.d,
      sU = (() => {
        const UU = (XU / 1e3) ** (1 / (dU - 2)),
          pU = 1e3 / HU,
          aU = [0, 0];
        for (let EU = 2; EU <= dU; EU++) aU.push(aU[EU - 1] + Math.round(pU * UU ** (EU - 2)) * HU);
        return aU
      })();

    function hU(UU) {
      return UU < dU ? sU[UU + 1] - sU[UU] : XU
    }

    function DU(UU) {
      return UU <= dU ? sU[Math.max(UU, 1)] : sU[dU] + (UU - dU) * XU
    }

    function vU(UU) {
      let pU;
      if (UU >= sU[dU]) pU = dU + Math.floor((UU - sU[dU]) / XU);
      else
        for (pU = 1; sU[pU + 1] <= UU;) pU++;
      return {
        level: pU,
        xpIntoLevel: UU - DU(pU),
        xpForNextLevel: hU(pU)
      }
    }
    const AU = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      nU = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function MU(UU) {
      var pU;
      return (null !== (pU = AU.findLast((pU => {
        let [, aU] = pU;
        return UU >= aU
      }))) && void 0 !== pU ? pU : AU[0])[0]
    }

    function KU(UU) {
      return nU[MU(UU)]
    }
    const VU = "trophy"
  },
  43092: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => sU,
      f: () => HU,
      g: () => AU,
      h: () => hU,
      i: () => nU
    });
    var EU = aU(139),
      cU = aU(5320),
      XU = aU(5324),
      dU = aU(5314);
    const HU = 3,
      sU = 64,
      hU = 20,
      DU = 64,
      vU = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function AU() {
      return {
        unlocks: (0, EU.k)(),
        claims: (0, EU.k)(),
        counters: (0, EU.k)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, EU.k)(),
        companions: (0, EU.k)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, EU.k)(),
        schema: vU,
        unknownFields: (0, EU.k)()
      }
    }

    function nU(UU) {
      const pU = new Set(UU.filter((UU => {
          var pU;
          return "string" === typeof UU && (null === (pU = (0, cU.l)(UU)) || void 0 === pU ? void 0 : pU.scope) === XU.fb
        }))),
        aU = dU.g.filter((UU => pU.has(UU)));
      return [...new Set([...aU, ...pU])].slice(0, DU)
    }
  },
  45405: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => VU
    });
    var EU = aU(139),
      cU = aU(45409),
      XU = aU(5320),
      dU = aU(43069),
      HU = aU(5324);

    function sU(UU) {
      return (0, HU.eb)(UU, Number.POSITIVE_INFINITY)
    }

    function hU(UU) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sU(UU)).reduce(((pU, aU) => pU + (0, HU.bb)(UU.achievements[aU])), 0)
    }

    function DU(UU, pU, aU) {
      return sU(UU).filter((EU => {
        const cU = UU.achievements[EU].progress;
        return (null === cU || void 0 === cU ? void 0 : cU.counter) === pU && cU.target > aU
      }))
    }

    function vU(UU) {
      const pU = pU => (0, cU.f)(UU.scope, pU),
        aU = pU => (0, cU.f)(UU.scope, pU, "counter");
      return Object.keys(UU.achievements).every(pU) && Object.keys(UU.counters).every(aU) ? UU : {
        ...UU,
        achievements: (0, EU.n)(UU.achievements, pU),
        counters: (0, EU.n)(UU.counters, aU)
      }
    }

    function AU(UU, pU) {
      const aU = pU.reduce(((UU, pU) => UU + sU(pU).length), 0),
        EU = pU.filter((UU => sU(UU).length > 0)).length,
        cU = [...DU(UU, "achievements_unlocked", aU), ...DU(UU, "games_mastered", EU)],
        XU = sU(UU).flatMap((pU => {
          const aU = UU.achievements[pU].progress;
          return "achievement_xp" === (null === aU || void 0 === aU ? void 0 : aU.counter) ? [{
            id: pU,
            target: aU.target
          }] : []
        })).sort(((UU, pU) => UU.target - pU.target)),
        dU = sU(UU).filter((UU => !cU.includes(UU) && !XU.some((pU => pU.id === UU))));
      let vU = hU(UU, dU) + pU.reduce(((UU, pU) => UU + hU(pU)), 0),
        AU = 0;
      for (; AU < XU.length && XU[AU].target <= vU;) vU += (0, HU.bb)(UU.achievements[XU[AU].id]), AU++;
      if (cU.push(...XU.slice(AU).map((UU => UU.id))), 0 === cU.length) return UU;
      const nU = {
        ...UU.achievements
      };
      for (const HU of cU) delete nU[HU];
      return {
        ...UU,
        achievements: nU
      }
    }
    class nU {
      constructor(UU, pU) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = UU => (0, XU.k)(UU) || null !== this.shown.getAchievementSet(UU), this.isKeyShown = UU => {
          var pU;
          const aU = null === (pU = (0, XU.l)(UU)) || void 0 === pU ? void 0 : pU.scope;
          return void 0 !== aU && ((0, XU.k)(aU) || null !== this.shown.getDefinition(UU))
        }, this.isCounterShown = UU => {
          const pU = (0, XU.l)(UU);
          if (!pU) return !1;
          if ((0, XU.k)(pU.scope)) return !0;
          const aU = this.shown.getAchievementSet(pU.scope);
          return null !== aU && Object.hasOwn(aU.counters, pU.name)
        };
        const aU = UU.sets.filter((aU => aU !== UU.globalSet && (0, cU.h)(pU, aU.scope))).map(vU),
          EU = [AU(vU(UU.globalSet), aU), ...aU],
          HU = EU.length === UU.sets.length && EU.every((pU => UU.sets.includes(pU)));
        this.shown = HU ? UU : new dU.e(EU), this.scopes = EU.map((UU => {
          let {
            scope: pU
          } = UU;
          return pU
        }))
      }
    }
    const MU = new WeakMap,
      KU = 16;

    function VU(UU, pU) {
      const aU = "all" === pU ? "*" : [...pU].sort().join(",");
      let EU = MU.get(UU);
      EU || (EU = new Map, MU.set(UU, EU));
      let cU = EU.get(aU);
      return cU || (EU.size >= KU && EU.clear(), cU = new nU(UU, pU), EU.set(aU, cU)), cU
    }
  },
  45416: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU
    });
    var EU = aU(5320),
      cU = aU(5324);

    function XU(UU, pU) {
      var aU, XU;
      const dU = (0, EU.l)(pU),
        HU = dU && UU.getAchievementSet(dU.scope),
        sU = null === (aU = UU.getDefinition(pU)) || void 0 === aU || null === (XU = aU.progress) || void 0 === XU ? void 0 : XU.counter;
      return HU && void 0 !== sU ? (0, cU.W)(HU, sU).map((UU => (0, EU.g)(HU.scope, UU))) : []
    }

    function dU(UU, pU, aU) {
      const EU = UU.indexOf(pU);
      return EU >= 0 && EU < UU.indexOf(aU) ? aU : pU
    }

    function HU(UU, pU, aU) {
      const EU = XU(UU, pU),
        cU = aU.map((UU => dU(EU, UU, pU)));
      return [...new Set(cU)]
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);