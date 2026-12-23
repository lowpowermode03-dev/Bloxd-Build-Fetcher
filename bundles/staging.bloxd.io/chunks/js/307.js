export const id = 307;
export const ids = [307];
export const modules = {
  44426: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV
    });
    var kV = FV(41952),
      iV = FV(2671),
      lV = FV(5190);
    const fV = 1e3;

    function KV(VV) {
      let GV;
      const FV = () => {
          clearTimeout(GV);
          const VV = (0, lV.u)(),
            FV = (0, kV.l)(VV);
          null !== FV && (GV = setTimeout(KV, Math.min(FV - VV + fV, iV.c)))
        },
        KV = () => {
          VV(), FV()
        },
        yV = (0, lV.p)(KV);
      return FV(), () => {
        clearTimeout(GV), yV()
      }
    }
  },
  44417: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      e: () => fV,
      h: () => iV
    });
    var kV = FV(41541);

    function iV(VV) {
      const GV = new Map;
      for (const kV of VV) {
        var FV;
        if (kV) GV.set(kV.currency, (null !== (FV = GV.get(kV.currency)) && void 0 !== FV ? FV : 0) + kV.amount)
      }
      return [...GV].map((VV => {
        let [GV, FV] = VV;
        return {
          currency: GV,
          amount: FV
        }
      }))
    }

    function lV(VV) {
      let GV = 0;
      for (const FV of VV.achClaims) GV += FV.achXp;
      return {
        keys: VV.achClaims.map((VV => {
          let {
            achKey: GV
          } = VV;
          return GV
        })),
        xp: GV,
        rewards: iV(VV.achClaims.map((VV => {
          let {
            achReward: GV
          } = VV;
          return GV && {
            currency: GV.achCurrency,
            amount: GV.achAmount
          }
        }))),
        newLevel: kV.b ? VV.achNewLevel : null
      }
    }

    function fV(VV, GV) {
      const FV = [VV.newLevel, GV.newLevel].filter((VV => null !== VV));
      return {
        keys: [...VV.keys, ...GV.keys],
        xp: VV.xp + GV.xp,
        rewards: iV([...VV.rewards, ...GV.rewards]),
        newLevel: 0 === FV.length ? null : Math.max(...FV)
      }
    }
  },
  44374: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => eV
    });
    var kV = FV(4497),
      iV = FV(4500),
      lV = FV(41940),
      fV = FV(41970),
      KV = FV(44382),
      yV = FV(39427),
      IV = FV(41952),
      dV = FV(41541),
      XV = FV(44397),
      MV = FV(4493);
    class LV {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KV.e)(GV, "all");
        this.record = VV, this.aX = GV, this.isScopeUnlockable = FV, this.releaseNow = kV
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(VV) {
        return Object.hasOwn(this.record.unlocks, VV)
      }
      isClaimed(VV) {
        return Object.hasOwn(this.record.claims, VV)
      }
      isUnclaimed(VV) {
        return this.isUnlocked(VV) && !this.isClaimed(VV) && null !== this.aX.getDefinition(VV) && this.release.isKeyShown(VV)
      }
      isClaimable(VV, GV) {
        return this.isUnclaimed(VV) && this.aX.givesClaimAt(VV, GV)
      }
      getUnclaimedKeys() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((GV => {
          var FV;
          return this.isUnclaimed(GV) && (null === VV || (null === (FV = (0, kV.n)(GV)) || void 0 === FV ? void 0 : FV.scope) === VV)
        })).sort(((VV, GV) => this.record.unlocks[VV] - this.record.unlocks[GV]))
      }
      getClaimableKeys(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(GV).filter((GV => this.aX.givesClaimAt(GV, VV)))
      }
      getCounter(VV, GV) {
        var FV;
        return VV === iV.V && iV.w.includes(GV) ? this.getDerivedCounters()[GV] : null !== (FV = this.record.counters[(0, kV.g)(VV, GV)]) && void 0 !== FV ? FV : 0
      }
      getDerivedCounters() {
        const {
          shown: VV
        } = this.release;
        let GV = 0;
        for (const kV in this.record.unlocks) !kV.startsWith(`${iV.V}/`) && VV.getDefinition(kV) && GV++;
        const FV = VV.sets.filter((GV => GV !== VV.globalSet && this.isSetMastered(GV))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: GV,
          achievement_xp: this.getAchievementXp(),
          games_mastered: FV
        }
      }
      getShownDerivedCounters() {
        const VV = this.getDerivedCounters(),
          GV = {};
        for (const FV of iV.w) {
          const lV = (0, kV.g)(iV.V, FV);
          this.release.isCounterShown(lV) && (GV[lV] = VV[FV])
        }
        return GV
      }
      getAchievementXp() {
        let VV = 0;
        for (const GV in this.record.claims) {
          const FV = this.aX.getDefinition(GV);
          FV && this.isUnlocked(GV) && (VV += (0, iV.Q)(FV))
        }
        return VV
      }
      getPlayXp() {
        var VV;
        return Math.floor(null !== (VV = this.record.counters[kV.c]) && void 0 !== VV ? VV : 0) * yV.d
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, dV.h)(this.getXp())
      }
      isSetMastered(VV) {
        const GV = (0, iV.S)(VV);
        return (0, iV.S)(VV, Number.POSITIVE_INFINITY).length > 0 && GV.length > 0 && GV.every((GV => this.isUnlocked((0, kV.g)(VV.scope, GV))))
      }
      applyIncrement(VV, GV, FV, kV) {
        const iV = this.addToSum(VV, GV, FV);
        return iV ? this.unlockReachedTargets(iV, GV, kV) : []
      }
      unlockCounterTargets(VV, GV, FV) {
        const kV = this.getStoredCounterSet(VV, GV, "sum");
        return kV ? this.unlockReachedTargets(kV, GV, FV) : []
      }
      applyMax(VV, GV, FV, kV) {
        return this.raiseCounter(this.getStoredCounterSet(VV, GV, "max"), VV, GV, FV, kV)
      }
      seedCounter(VV, GV, FV, kV) {
        var iV;
        return this.raiseCounter(null !== (iV = this.getStoredCounterSet(VV, GV, "sum")) && void 0 !== iV ? iV : this.getStoredCounterSet(VV, GV, "max"), VV, GV, FV, kV)
      }
      raiseCounter(VV, GV, FV, iV, lV) {
        var fV;
        if (!VV || !(Number.isSafeInteger(iV) && iV >= 0)) return console.warn(`Ignored achievement counter ${GV}/${FV} raised to ${iV}`), [];
        const KV = (0, kV.g)(GV, FV);
        return iV <= (null !== (fV = this.record.counters[KV]) && void 0 !== fV ? fV : 0) ? [] : (this.record.counters[KV] = iV, this.unlockReachedTargets(VV, FV, lV))
      }
      unlock(VV, GV, FV) {
        return this.unlockWithoutMeta(VV, GV, FV) ? [(0, kV.g)(VV, GV), ...this.evaluateDerivedUnlocks(FV)] : []
      }
      unlockWithoutMeta(VV, GV, FV) {
        const lV = (0, kV.g)(VV, GV),
          fV = this.aX.getDefinition(lV);
        return !fV || fV.progress || (0, iV.Z)(fV, 1e3 * FV) ? (console.warn(`Ignored direct unlock of achievement ${lV}`), !1) : !(this.isUnlocked(lV) || !this.isScopeUnlockable(VV)) && (this.record.unlocks[lV] = FV, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: VV
        } = this.record, GV = MV.g.filter((GV => this.isUnlocked(GV) && !VV.includes(GV)));
        return this.record.announcedOutOfGame = (0, fV.q)([...VV, ...GV]), GV
      }
      markModePlayed(VV, GV) {
        const FV = this.aX.getModeKey(VV);
        return !this.record.modesPlayed.includes(FV) && this.record.modesPlayed.length < fV.e && this.record.modesPlayed.push(FV), this.evaluateDerivedUnlocks(GV)
      }
      evaluateDerivedUnlocks(VV) {
        const GV = this.release.shown.globalSet,
          FV = [];
        let kV;
        do {
          kV = FV.length;
          const lV = this.getDerivedCounters();
          for (const kV of iV.w) Object.hasOwn(GV.counters, kV) && FV.push(...this.unlockTargetsAt(GV, kV, lV[kV], VV))
        } while (FV.length > kV);
        return FV
      }
      getUnlockSteps(VV) {
        return VV.map((VV => {
          const GV = this.aX.getDefinition(VV);
          return {
            key: VV,
            unlockedAt: this.record.unlocks[VV],
            xp: GV ? (0, iV.Q)(GV) : 0
          }
        }))
      }
      claimWithoutMeta(VV, GV) {
        const FV = (0, kV.n)(VV);
        return !!(FV && this.isClaimable(VV, 1e3 * GV) && this.isScopeUnlockable(FV.scope)) && (this.record.claims[VV] = GV, !0)
      }
      getClaimSteps(VV) {
        const GV = VV.map((VV => this.aX.getDefinition(VV))),
          FV = GV.map((VV => VV ? (0, iV.Q)(VV) : 0));
        let kV = this.getXp();
        for (const iV of FV) kV -= iV;
        let lV = (0, dV.h)(kV).level;
        return VV.map(((VV, iV) => {
          var fV;
          kV += FV[iV];
          const KV = (0, dV.h)(kV).level,
            yV = GV[iV],
            XV = {
              key: VV,
              xp: yV ? (0, IV.h)(yV, 1e3 * (null !== (fV = this.record.claims[VV]) && void 0 !== fV ? fV : 0)) : 0,
              newLevel: KV > lV ? KV : null
            };
          return lV = KV, XV
        }))
      }
      setShowcase(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const FV = VV.length <= fV.i && new Set(VV).size === VV.length && VV.every((VV => this.isUnlocked(VV) && null !== this.aX.getDefinition(VV) && this.release.isKeyShown(VV)));
        return FV && (this.record.showcase = [...VV], this.record.showcaseChosenAt = Math.max(GV, this.record.showcaseChosenAt + 1)), FV
      }
      unlockStoredTargets(VV, GV) {
        const FV = this.aX.getAchievementSet(VV);
        return FV ? Object.keys(FV.counters).flatMap((VV => "derived" === (0, iV.B)(FV, VV) ? [] : this.unlockReachedTargets(FV, VV, GV))) : []
      }
      getStoredCounterSet(VV, GV, FV) {
        const kV = this.aX.getAchievementSet(VV);
        return kV && Object.hasOwn(kV.counters, GV) && (0, iV.B)(kV, GV) === FV ? kV : null
      }
      addToSum(VV, GV, FV) {
        var iV;
        const lV = this.getStoredCounterSet(VV, GV, "sum");
        if (!lV || ! function(VV) {
            return Number.isSafeInteger(VV) && VV > 0
          }(FV)) return console.warn(`Ignored achievement increment of ${VV}/${GV} by ${FV}`), null;
        const fV = (0, kV.g)(VV, GV);
        return this.record.counters[fV] = (null !== (iV = this.record.counters[fV]) && void 0 !== iV ? iV : 0) + FV, lV
      }
      unlockReachedTargets(VV, GV, FV) {
        const iV = this.unlockTargetsAt(VV, GV, this.record.counters[(0, kV.g)(VV.scope, GV)], FV);
        return iV.length > 0 ? [...iV, ...this.evaluateDerivedUnlocks(FV)] : []
      }
      unlockTargetsAt(VV, GV, FV, lV) {
        const fV = [];
        if (!this.isScopeUnlockable(VV.scope)) return fV;
        for (const KV of (0, iV.H)(VV, GV)) {
          const GV = (0, kV.g)(VV.scope, KV),
            yV = VV.achievements[KV];
          !(0, iV.Z)(yV, 1e3 * lV) && !this.isUnlocked(GV) && FV >= yV.progress.target && (this.record.unlocks[GV] = lV, this.record.showcase = (0, XV.d)(this.aX, GV, this.record.showcase), fV.push(GV))
        }
        return fV
      }
    }
    var jV = FV(5190);
    const RV = (0, kV.g)(iV.V, "modes_played");

    function eV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lV.e,
        FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, jV.u)();
      const kV = {
          ...(0, fV.m)(),
          unlocks: {
            ...VV.unlocks
          },
          claims: {
            ...VV.claims
          },
          counters: {
            ...VV.counters
          }
        },
        iV = (0, KV.e)(GV, VV.releasedScopes),
        yV = new LV(kV, GV, void 0, iV),
        IV = {
          ...VV.counters
        };
      for (const [lV, fV] of Object.entries(yV.getShownDerivedCounters())) lV !== RV && (IV[lV] = fV);
      const dV = yV.getClaimableKeys(FV);
      return {
        hasRecord: VV.hasRecord,
        releasedScopes: VV.releasedScopes,
        shown: iV.shown,
        scopes: [...VV.scopes],
        rewardScopes: [...VV.rewardScopes],
        unlocks: VV.unlocks,
        claims: VV.claims,
        counters: IV,
        xp: yV.getXp(),
        level: yV.getLevel(),
        unclaimed: dV,
        claimable: dV.filter((FV => GV.isClaimableIn(FV, VV.rewardScopes))),
        showcase: iV.shown.getKnownKeys(VV.showcase),
        creatorGames: VV.creatorGames,
        creatorSet: VV.creatorSet,
        companions: VV.companions,
        ...!0 === VV.hidden && {
          hidden: !0
        }
      }
    }
  },
  44411: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      AchievementClientState: () => YV,
      achievementClientState: () => OV
    });
    var kV = FV(162),
      iV = FV(27),
      lV = FV(41940),
      fV = FV(42505),
      KV = FV(41970),
      yV = FV(4497),
      IV = FV(44397),
      dV = FV(44388),
      XV = FV(44417),
      MV = FV(44426),
      LV = FV(44374),
      jV = FV(2645),
      RV = FV(1837),
      eV = FV(1848);
    class gV {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(VV) {
        return this.listeners.add(VV), this.held.length > 0 && queueMicrotask((() => {
          const VV = this.held;
          this.held = [];
          for (const GV of VV) this.tell(GV)
        })), () => {
          this.listeners.delete(VV)
        }
      }
      emit(VV) {
        0 === this.listeners.size ? this.held.push(VV) : this.tell(VV)
      }
      dropHeld() {
        this.held = []
      }
      tell(VV) {
        for (const GV of this.listeners) GV(VV)
      }
    }
    class YV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lV.e;
        this.sender = VV, this.aX = GV, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new gV, this.backfills = new gV, this.claimed = new gV, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(wV())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(VV) {
        return this.listeners.add(VV), this.stopWatchingClaimXp ??= (0, MV.b)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var GV;
          (this.listeners.delete(VV), 0 === this.listeners.size) && (null === (GV = this.stopWatchingClaimXp) || void 0 === GV || GV.call(this), this.stopWatchingClaimXp = null)
        }
      }
      onUnlock(VV) {
        return this.unlocks.subscribe(VV)
      }
      onBackfill(VV) {
        return this.backfills.subscribe(VV)
      }
      onClaimed(VV) {
        return this.claimed.subscribe(VV)
      }
      setRequestSender(VV) {
        const GV = this.sender;
        return this.sender = VV, GV
      }
      applyServerMessage(VV) {
        const GV = (0, fV.l)(VV);
        GV && this.apply(GV)
      }
      setShowcase(VV) {
        return VV.length <= KV.i && new Set(VV).size === VV.length && VV.every((VV => Object.hasOwn(this.snapshot.unlocks, VV) && null !== this.snapshot.shown.getDefinition(VV))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...VV]
        }, {
          ...this.snapshot,
          showcase: [...VV]
        })
      }
      claim(VV) {
        const GV = [...new Set(VV)].filter((VV => this.snapshot.claimable.includes(VV)));
        let FV = !1;
        for (let kV = 0; kV < GV.length; kV += fV.d) {
          const VV = GV.slice(kV, kV + fV.d);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: VV
            }, this.withClaimed(VV))) break;
          FV = !0
        }
        return FV
      }
      claimAll(VV) {
        const GV = this.snapshot.claimable.filter((GV => {
          var FV;
          return null === VV || (null === (FV = (0, yV.n)(GV)) || void 0 === FV ? void 0 : FV.scope) === VV
        }));
        return GV.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: VV
        }, this.withClaimed(GV))
      }
      sendShown(VV, GV) {
        const FV = this.snapshot;
        return this.snapshot = GV, this.notify(), !!this.sender.send(VV) || (this.snapshot === GV && (this.snapshot = FV, this.notify()), !1)
      }
      apply(VV) {
        switch (VV.achKind) {
          case "snapshot":
            return void this.applySnapshot(VV);
          case "unlock":
            return void this.applyUnlock(VV);
          case "claimed": {
            const GV = (0, XV.d)(VV);
            return this.markClaimed(GV.keys), this.claimed.emit(GV), void iV.i.wX("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...VV.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const GV of VV.achKeys) this.announced.add(GV);
            return void this.backfills.emit({
              scope: VV.achScope,
              keys: VV.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(VV.achShown)
        }
      }
      applyShown(VV) {
        const GV = !VV;
        if (GV !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), GV)
            for (const VV of [this.unlocks, this.backfills, this.claimed]) VV.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...wV(),
            ...GV ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(VV) {
        var GV;
        const FV = VV.achCreatorSet;
        for (const kV of this.announced) Object.hasOwn(VV.achUnlocks, kV) || this.announced.delete(kV);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (GV = VV.achReleasedScopes) && void 0 !== GV ? GV : [],
          scopes: VV.achScopes,
          rewardScopes: VV.achRewardScopes,
          unlocks: oV(VV.achUnlocks),
          claims: oV(VV.achClaims),
          counters: oV(VV.achCounters),
          companions: oV(VV.achCompanions),
          showcase: VV.achShowcase,
          creatorGames: VV.achCreatorGames.map((VV => {
            let {
              achScope: GV,
              achGameName: FV,
              achPlayedAt: kV
            } = VV;
            return {
              scope: GV,
              name: FV,
              playedAt: kV
            }
          })),
          creatorSet: FV && {
            game: {
              scope: FV.achScope,
              name: FV.achGameName
            },
            achievements: FV.achAchievements.map((VV => {
              let {
                achId: GV,
                achTitle: FV,
                achDescription: kV,
                achTarget: iV
              } = VV;
              return {
                id: GV,
                title: FV,
                description: kV,
                ...null === iV ? {} : {
                  target: iV
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(VV) {
        const {
          achKey: GV
        } = VV;
        if (this.announced.has(GV)) return;
        this.announced.add(GV);
        const FV = {
            ...this.snapshot.unlocks,
            [GV]: VV.achUnlockedAt
          },
          kV = (0, IV.d)(this.aX, GV, this.snapshot.showcase),
          iV = this.withCreatorGameFirst(GV, VV.achUnlockedAt),
          lV = VV.achWith,
          fV = null === lV ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [GV]: lV
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: FV,
          showcase: kV,
          creatorGames: iV,
          companions: fV
        }), this.notify(), this.unlocks.emit({
          key: GV,
          unlockedAt: VV.achUnlockedAt,
          companion: lV
        })
      }
      markClaimed(VV) {
        const GV = this.withClaimed(VV);
        GV !== this.snapshot && (this.snapshot = GV, this.notify())
      }
      withClaimed(VV) {
        const GV = VV.filter((VV => !Object.hasOwn(this.snapshot.claims, VV)));
        if (0 === GV.length) return this.snapshot;
        const FV = Math.floor(Date.now() / 1e3),
          kV = oV(this.snapshot.claims);
        for (const iV of GV) kV[iV] = FV;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: kV
        })
      }
      withCreatorGameFirst(VV, GV) {
        var FV;
        const {
          creatorGames: kV,
          creatorSet: iV
        } = this.snapshot, lV = null === (FV = (0, yV.n)(VV)) || void 0 === FV ? void 0 : FV.scope;
        if (!iV || lV !== iV.game.scope) return kV;
        const fV = kV.filter((VV => VV.scope !== lV));
        return [{
          scope: lV,
          name: iV.game.name,
          playedAt: GV
        }, ...fV].slice(0, KV.o)
      }
      buildSnapshot(VV) {
        return (0, LV.b)(VV, this.aX)
      }
      notify() {
        for (const VV of this.listeners) VV()
      }
    }

    function wV() {
      return {
        hasRecord: !1,
        releasedScopes: dV.b.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, kV.h)(),
        claims: (0, kV.h)(),
        counters: (0, kV.h)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, kV.h)()
      }
    }

    function oV(VV) {
      const GV = (0, kV.h)();
      for (const FV in VV) GV[FV] = VV[FV];
      return GV
    }
    const OV = new YV(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, eV.e.subscribe("connectedGameChanged", (() => {
          (0, RV.b)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(VV) {
        if (null === (0, RV.b)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, RV.b)().websocketUrl), this.queued.push(VV);
        try {
          this.flush()
        } catch (GV) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", GV), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const VV = Date.now();
        for (; this.sentAtMs.length > 0 && VV - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const GV = this.queued.shift();
          jV.gameBridge.send("achievementRequest", GV), this.sentAtMs.push(VV)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (VV) {
            this.dropQueued(), console.warn("Dropped achievement requests", VV)
          }
        }), this.sentAtMs[0] + 1e4 - VV))
      }
    })
  },
  44388: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV,
      e: () => yV,
      g: () => IV
    });
    var kV = FV(41945),
      iV = FV(4503),
      lV = FV(4497),
      fV = FV(4500);

    function KV(VV) {
      return (0, iV.f)() || kV.k.includes(VV)
    }

    function yV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, iV.f)() || (0, kV.g)(VV, GV, FV)
    }

    function IV(VV, GV) {
      return GV === fV.V || (0, lV.j)(GV) || ("all" === VV || VV.includes(GV)) && KV(GV)
    }
    const dV = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, iV.f)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(dV)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  41541: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV,
      c: () => RV,
      e: () => jV,
      h: () => XV
    });
    var kV = FV(39427);
    const iV = !1,
      lV = 12e3,
      fV = 101,
      KV = kV.d,
      yV = (() => {
        const VV = (lV / 1e3) ** (1 / (fV - 2)),
          GV = 1e3 / KV,
          FV = [0, 0];
        for (let kV = 2; kV <= fV; kV++) FV.push(FV[kV - 1] + Math.round(GV * VV ** (kV - 2)) * KV);
        return FV
      })();

    function IV(VV) {
      return VV < fV ? yV[VV + 1] - yV[VV] : lV
    }

    function dV(VV) {
      return VV <= fV ? yV[Math.max(VV, 1)] : yV[fV] + (VV - fV) * lV
    }

    function XV(VV) {
      let GV;
      if (VV >= yV[fV]) GV = fV + Math.floor((VV - yV[fV]) / lV);
      else
        for (GV = 1; yV[GV + 1] <= VV;) GV++;
      return {
        level: GV,
        xpIntoLevel: VV - dV(GV),
        xpForNextLevel: IV(GV)
      }
    }
    const MV = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      LV = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function jV(VV) {
      return LV[function(VV) {
        var GV;
        return (null !== (GV = MV.findLast((GV => {
          let [, FV] = GV;
          return VV >= FV
        }))) && void 0 !== GV ? GV : MV[0])[0]
      }(VV)]
    }
    const RV = "trophy"
  },
  41970: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => yV,
      i: () => KV,
      m: () => MV,
      o: () => IV,
      q: () => LV
    });
    var kV = FV(162),
      iV = FV(4497),
      lV = FV(4500),
      fV = FV(4493);
    const KV = 3,
      yV = 64,
      IV = 20,
      dV = 64,
      XV = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function MV() {
      return {
        unlocks: (0, kV.h)(),
        claims: (0, kV.h)(),
        counters: (0, kV.h)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, kV.h)(),
        companions: (0, kV.h)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, kV.h)(),
        schema: XV,
        unknownFields: (0, kV.h)()
      }
    }

    function LV(VV) {
      const GV = new Set(VV.filter((VV => {
          var GV;
          return "string" === typeof VV && (null === (GV = (0, iV.n)(VV)) || void 0 === GV ? void 0 : GV.scope) === lV.V
        }))),
        FV = fV.g.filter((VV => GV.has(VV)));
      return [...new Set([...FV, ...GV])].slice(0, dV)
    }
  },
  44382: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => RV
    });
    var kV = FV(162),
      iV = FV(44388),
      lV = FV(4497),
      fV = FV(41940),
      KV = FV(4500);

    function yV(VV) {
      return (0, KV.S)(VV, Number.POSITIVE_INFINITY)
    }

    function IV(VV) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yV(VV)).reduce(((GV, FV) => GV + (0, KV.Q)(VV.achievements[FV])), 0)
    }

    function dV(VV, GV, FV) {
      return yV(VV).filter((kV => {
        const iV = VV.achievements[kV].progress;
        return (null === iV || void 0 === iV ? void 0 : iV.counter) === GV && iV.target > FV
      }))
    }

    function XV(VV) {
      const GV = GV => (0, iV.e)(VV.scope, GV),
        FV = GV => (0, iV.e)(VV.scope, GV, "counter");
      return Object.keys(VV.achievements).every(GV) && Object.keys(VV.counters).every(FV) ? VV : {
        ...VV,
        achievements: (0, kV.i)(VV.achievements, GV),
        counters: (0, kV.i)(VV.counters, FV)
      }
    }
    class MV {
      constructor(VV, GV) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = VV => (0, lV.j)(VV) || null !== this.shown.getAchievementSet(VV), this.isKeyShown = VV => {
          var GV;
          const FV = null === (GV = (0, lV.n)(VV)) || void 0 === GV ? void 0 : GV.scope;
          return void 0 !== FV && ((0, lV.j)(FV) || null !== this.shown.getDefinition(VV))
        }, this.isCounterShown = VV => {
          const GV = (0, lV.n)(VV);
          if (!GV) return !1;
          if ((0, lV.j)(GV.scope)) return !0;
          const FV = this.shown.getAchievementSet(GV.scope);
          return null !== FV && Object.hasOwn(FV.counters, GV.name)
        };
        const FV = VV.sets.filter((FV => FV !== VV.globalSet && (0, iV.g)(GV, FV.scope))).map(XV),
          kV = function(VV, GV) {
            const FV = GV.reduce(((VV, GV) => VV + yV(GV).length), 0),
              kV = GV.filter((VV => yV(VV).length > 0)).length,
              iV = [...dV(VV, "achievements_unlocked", FV), ...dV(VV, "games_mastered", kV)],
              lV = yV(VV).flatMap((GV => {
                const FV = VV.achievements[GV].progress;
                return "achievement_xp" === (null === FV || void 0 === FV ? void 0 : FV.counter) ? [{
                  id: GV,
                  target: FV.target
                }] : []
              })).sort(((VV, GV) => VV.target - GV.target)),
              fV = yV(VV).filter((VV => !iV.includes(VV) && !lV.some((GV => GV.id === VV))));
            let XV = IV(VV, fV) + GV.reduce(((VV, GV) => VV + IV(GV)), 0),
              MV = 0;
            for (; MV < lV.length && lV[MV].target <= XV;) XV += (0, KV.Q)(VV.achievements[lV[MV].id]), MV++;
            if (iV.push(...lV.slice(MV).map((VV => VV.id))), 0 === iV.length) return VV;
            const LV = {
              ...VV.achievements
            };
            for (const KV of iV) delete LV[KV];
            return {
              ...VV,
              achievements: LV
            }
          }(XV(VV.globalSet), FV),
          MV = [kV, ...FV],
          LV = MV.length === VV.sets.length && MV.every((GV => VV.sets.includes(GV)));
        this.shown = LV ? VV : new fV.b(MV), this.scopes = MV.map((VV => {
          let {
            scope: GV
          } = VV;
          return GV
        }))
      }
    }
    const LV = new WeakMap,
      jV = 16;

    function RV(VV, GV) {
      const FV = "all" === GV ? "*" : [...GV].sort().join(",");
      let kV = LV.get(VV);
      kV || (kV = new Map, LV.set(VV, kV));
      let iV = kV.get(FV);
      return iV || (kV.size >= jV && kV.clear(), iV = new MV(VV, GV), kV.set(FV, iV)), iV
    }
  },
  44397: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV
    });
    var kV = FV(4497),
      iV = FV(4500);

    function lV(VV, GV) {
      var FV, lV;
      const fV = (0, kV.n)(GV),
        KV = fV && VV.getAchievementSet(fV.scope),
        yV = null === (FV = VV.getDefinition(GV)) || void 0 === FV || null === (lV = FV.progress) || void 0 === lV ? void 0 : lV.counter;
      return KV && void 0 !== yV ? (0, iV.O)(KV, yV).map((VV => (0, kV.g)(KV.scope, VV))) : []
    }

    function fV(VV, GV, FV) {
      const kV = VV.indexOf(GV);
      return kV >= 0 && kV < VV.indexOf(FV) ? FV : GV
    }

    function KV(VV, GV, FV) {
      const kV = lV(VV, GV),
        iV = FV.map((VV => fV(kV, VV, GV)));
      return [...new Set(iV)]
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);