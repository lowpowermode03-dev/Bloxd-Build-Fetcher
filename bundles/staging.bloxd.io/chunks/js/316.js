export const id = 316;
export const ids = [316];
export const modules = {
  45279: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD
    });
    var cD = aD(42852),
      mD = aD(2788),
      kD = aD(5279);
    const TD = 1e3;

    function vD(DD) {
      let ED;
      const aD = () => {
          clearTimeout(ED);
          const DD = (0, kD.A)(),
            aD = (0, cD.h)(DD);
          null !== aD && (ED = setTimeout(vD, Math.min(aD - DD + TD, mD.c)))
        },
        vD = () => {
          DD(), aD()
        },
        nD = (0, kD.u)(vD);
      return aD(), () => {
        clearTimeout(ED), nD()
      }
    }
  },
  45273: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => kD,
      d: () => TD,
      g: () => mD
    });
    var cD = aD(42397);

    function mD(DD) {
      const ED = new Map;
      for (const cD of DD) {
        var aD;
        if (cD) ED.set(cD.currency, (null !== (aD = ED.get(cD.currency)) && void 0 !== aD ? aD : 0) + cD.amount)
      }
      return [...ED].map((DD => {
        let [ED, aD] = DD;
        return {
          currency: ED,
          amount: aD
        }
      }))
    }

    function kD(DD) {
      let ED = 0;
      for (const aD of DD.achClaims) ED += aD.achXp;
      return {
        keys: DD.achClaims.map((DD => {
          let {
            achKey: ED
          } = DD;
          return ED
        })),
        xp: ED,
        rewards: mD(DD.achClaims.map((DD => {
          let {
            achReward: ED
          } = DD;
          return ED && {
            currency: ED.achCurrency,
            amount: ED.achAmount
          }
        }))),
        newLevel: cD.e ? DD.achNewLevel : null
      }
    }

    function TD(DD, ED) {
      const aD = [DD.newLevel, ED.newLevel].filter((DD => null !== DD));
      return {
        keys: [...DD.keys, ...ED.keys],
        xp: DD.xp + ED.xp,
        rewards: mD([...DD.rewards, ...ED.rewards]),
        newLevel: 0 === aD.length ? null : Math.max(...aD)
      }
    }
  },
  45242: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => jD
    });
    var cD = aD(5173),
      mD = aD(5182),
      kD = aD(42840),
      TD = aD(42857),
      vD = aD(45244),
      nD = aD(40229),
      sD = aD(42852),
      ID = aD(42397),
      uD = aD(45255),
      yD = aD(5169);
    class SD {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vD.d)(ED, "all");
        this.record = DD, this.vy = ED, this.isScopeUnlockable = aD, this.releaseNow = cD
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(DD) {
        return Object.hasOwn(this.record.unlocks, DD)
      }
      isClaimed(DD) {
        return Object.hasOwn(this.record.claims, DD)
      }
      isUnclaimed(DD) {
        return this.isUnlocked(DD) && !this.isClaimed(DD) && null !== this.vy.getDefinition(DD) && this.release.isKeyShown(DD)
      }
      isClaimable(DD, ED) {
        return this.isUnclaimed(DD) && this.vy.givesClaimAt(DD, ED)
      }
      getUnclaimedKeys() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((ED => {
          var aD;
          return this.isUnclaimed(ED) && (null === DD || (null === (aD = (0, cD.k)(ED)) || void 0 === aD ? void 0 : aD.scope) === DD)
        })).sort(((DD, ED) => this.record.unlocks[DD] - this.record.unlocks[ED]))
      }
      getClaimableKeys(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(ED).filter((ED => this.vy.givesClaimAt(ED, DD)))
      }
      getCounter(DD, ED) {
        var aD;
        return DD === mD.db && mD.A.includes(ED) ? this.getDerivedCounters()[ED] : null !== (aD = this.record.counters[(0, cD.f)(DD, ED)]) && void 0 !== aD ? aD : 0
      }
      getDerivedCounters() {
        const {
          shown: DD
        } = this.release;
        let ED = 0;
        for (const cD in this.record.unlocks) !cD.startsWith(`${mD.db}/`) && DD.getDefinition(cD) && ED++;
        const aD = DD.sets.filter((ED => ED !== DD.globalSet && this.isSetMastered(ED))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: ED,
          achievement_xp: this.getAchievementXp(),
          games_mastered: aD
        }
      }
      getShownDerivedCounters() {
        const DD = this.getDerivedCounters(),
          ED = {};
        for (const aD of mD.A) {
          const kD = (0, cD.f)(mD.db, aD);
          this.release.isCounterShown(kD) && (ED[kD] = DD[aD])
        }
        return ED
      }
      getAchievementXp() {
        let DD = 0;
        for (const ED in this.record.claims) {
          const aD = this.vy.getDefinition(ED);
          aD && this.isUnlocked(ED) && (DD += (0, mD._)(aD))
        }
        return DD
      }
      getPlayXp() {
        var DD;
        return Math.floor(null !== (DD = this.record.counters[cD.c]) && void 0 !== DD ? DD : 0) * nD.e
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, ID.o)(this.getXp())
      }
      isSetMastered(DD) {
        const ED = (0, mD.cb)(DD);
        return (0, mD.cb)(DD, Number.POSITIVE_INFINITY).length > 0 && ED.length > 0 && ED.every((ED => this.isUnlocked((0, cD.f)(DD.scope, ED))))
      }
      applyIncrement(DD, ED, aD, cD) {
        const mD = this.addToSum(DD, ED, aD);
        return mD ? this.unlockReachedTargets(mD, ED, cD) : []
      }
      unlockCounterTargets(DD, ED, aD) {
        const cD = this.getStoredCounterSet(DD, ED, "sum");
        return cD ? this.unlockReachedTargets(cD, ED, aD) : []
      }
      applyMax(DD, ED, aD, cD) {
        return this.raiseCounter(this.getStoredCounterSet(DD, ED, "max"), DD, ED, aD, cD)
      }
      seedCounter(DD, ED, aD, cD) {
        var mD;
        return this.raiseCounter(null !== (mD = this.getStoredCounterSet(DD, ED, "sum")) && void 0 !== mD ? mD : this.getStoredCounterSet(DD, ED, "max"), DD, ED, aD, cD)
      }
      raiseCounter(DD, ED, aD, mD, kD) {
        var TD;
        if (!DD || !(Number.isSafeInteger(mD) && mD >= 0)) return console.warn(`Ignored achievement counter ${ED}/${aD} raised to ${mD}`), [];
        const vD = (0, cD.f)(ED, aD);
        return mD <= (null !== (TD = this.record.counters[vD]) && void 0 !== TD ? TD : 0) ? [] : (this.record.counters[vD] = mD, this.unlockReachedTargets(DD, aD, kD))
      }
      unlock(DD, ED, aD) {
        return this.unlockWithoutMeta(DD, ED, aD) ? [(0, cD.f)(DD, ED), ...this.evaluateDerivedUnlocks(aD)] : []
      }
      unlockWithoutMeta(DD, ED, aD) {
        const kD = (0, cD.f)(DD, ED),
          TD = this.vy.getDefinition(kD);
        return !TD || TD.progress || (0, mD.fb)(TD, 1e3 * aD) ? (console.warn(`Ignored direct unlock of achievement ${kD}`), !1) : !(this.isUnlocked(kD) || !this.isScopeUnlockable(DD)) && (this.record.unlocks[kD] = aD, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: DD
        } = this.record, ED = yD.f.filter((ED => this.isUnlocked(ED) && !DD.includes(ED)));
        return this.record.announcedOutOfGame = (0, TD.j)([...DD, ...ED]), ED
      }
      markModePlayed(DD, ED) {
        const aD = this.vy.getModeKey(DD);
        return !this.record.modesPlayed.includes(aD) && this.record.modesPlayed.length < TD.b && this.record.modesPlayed.push(aD), this.evaluateDerivedUnlocks(ED)
      }
      evaluateDerivedUnlocks(DD) {
        const ED = this.release.shown.globalSet,
          aD = [];
        let cD;
        do {
          cD = aD.length;
          const kD = this.getDerivedCounters();
          for (const cD of mD.A) Object.hasOwn(ED.counters, cD) && aD.push(...this.unlockTargetsAt(ED, cD, kD[cD], DD))
        } while (aD.length > cD);
        return aD
      }
      getUnlockSteps(DD) {
        return DD.map((DD => {
          const ED = this.vy.getDefinition(DD);
          return {
            key: DD,
            unlockedAt: this.record.unlocks[DD],
            xp: ED ? (0, mD._)(ED) : 0
          }
        }))
      }
      claimWithoutMeta(DD, ED) {
        const aD = (0, cD.k)(DD);
        return !!(aD && this.isClaimable(DD, 1e3 * ED) && this.isScopeUnlockable(aD.scope)) && (this.record.claims[DD] = ED, !0)
      }
      getClaimSteps(DD) {
        const ED = DD.map((DD => this.vy.getDefinition(DD))),
          aD = ED.map((DD => DD ? (0, mD._)(DD) : 0));
        let cD = this.getXp();
        for (const mD of aD) cD -= mD;
        let kD = (0, ID.o)(cD).level;
        return DD.map(((DD, mD) => {
          var TD;
          cD += aD[mD];
          const vD = (0, ID.o)(cD).level,
            nD = ED[mD],
            uD = {
              key: DD,
              xp: nD ? (0, sD.g)(nD, 1e3 * (null !== (TD = this.record.claims[DD]) && void 0 !== TD ? TD : 0)) : 0,
              newLevel: vD > kD ? vD : null
            };
          return kD = vD, uD
        }))
      }
      setShowcase(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const aD = DD.length <= TD.c && new Set(DD).size === DD.length && DD.every((DD => this.isUnlocked(DD) && null !== this.vy.getDefinition(DD) && this.release.isKeyShown(DD)));
        return aD && (this.record.showcase = [...DD], this.record.showcaseChosenAt = Math.max(ED, this.record.showcaseChosenAt + 1)), aD
      }
      unlockStoredTargets(DD, ED) {
        const aD = this.vy.getAchievementSet(DD);
        return aD ? Object.keys(aD.counters).flatMap((DD => "derived" === (0, mD.F)(aD, DD) ? [] : this.unlockReachedTargets(aD, DD, ED))) : []
      }
      getStoredCounterSet(DD, ED, aD) {
        const cD = this.vy.getAchievementSet(DD);
        return cD && Object.hasOwn(cD.counters, ED) && (0, mD.F)(cD, ED) === aD ? cD : null
      }
      addToSum(DD, ED, aD) {
        var mD;
        const kD = this.getStoredCounterSet(DD, ED, "sum");
        if (!kD || ! function(DD) {
            return Number.isSafeInteger(DD) && DD > 0
          }(aD)) return console.warn(`Ignored achievement increment of ${DD}/${ED} by ${aD}`), null;
        const TD = (0, cD.f)(DD, ED);
        return this.record.counters[TD] = (null !== (mD = this.record.counters[TD]) && void 0 !== mD ? mD : 0) + aD, kD
      }
      unlockReachedTargets(DD, ED, aD) {
        const mD = this.unlockTargetsAt(DD, ED, this.record.counters[(0, cD.f)(DD.scope, ED)], aD);
        return mD.length > 0 ? [...mD, ...this.evaluateDerivedUnlocks(aD)] : []
      }
      unlockTargetsAt(DD, ED, aD, kD) {
        const TD = [];
        if (!this.isScopeUnlockable(DD.scope)) return TD;
        for (const vD of (0, mD.M)(DD, ED)) {
          const ED = (0, cD.f)(DD.scope, vD),
            nD = DD.achievements[vD];
          !(0, mD.fb)(nD, 1e3 * kD) && !this.isUnlocked(ED) && aD >= nD.progress.target && (this.record.unlocks[ED] = kD, this.record.showcase = (0, uD.d)(this.vy, ED, this.record.showcase), TD.push(ED))
        }
        return TD
      }
    }
    var CD = aD(5279);
    const FD = (0, cD.f)(mD.db, "modes_played");

    function jD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kD.d,
        aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, CD.A)();
      const cD = {
          ...(0, TD.d)(),
          unlocks: {
            ...DD.unlocks
          },
          claims: {
            ...DD.claims
          },
          counters: {
            ...DD.counters
          }
        },
        mD = (0, vD.d)(ED, DD.releasedScopes),
        nD = new SD(cD, ED, void 0, mD),
        sD = {
          ...DD.counters
        };
      for (const [kD, TD] of Object.entries(nD.getShownDerivedCounters())) kD !== FD && (sD[kD] = TD);
      const ID = nD.getClaimableKeys(aD);
      return {
        hasRecord: DD.hasRecord,
        releasedScopes: DD.releasedScopes,
        shown: mD.shown,
        scopes: [...DD.scopes],
        rewardScopes: [...DD.rewardScopes],
        unlocks: DD.unlocks,
        claims: DD.claims,
        counters: sD,
        xp: nD.getXp(),
        level: nD.getLevel(),
        unclaimed: ID,
        claimable: ID.filter((aD => ED.isClaimableIn(aD, DD.rewardScopes))),
        showcase: mD.shown.getKnownKeys(DD.showcase),
        creatorGames: DD.creatorGames,
        creatorSet: DD.creatorSet,
        companions: DD.companions,
        ...!0 === DD.hidden && {
          hidden: !0
        }
      }
    }
  },
  45266: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      AchievementClientState: () => eD,
      achievementClientState: () => wD
    });
    var cD = aD(140),
      mD = aD(28),
      kD = aD(42840),
      TD = aD(43267),
      vD = aD(42857),
      nD = aD(5173),
      sD = aD(45255),
      ID = aD(45250),
      uD = aD(45273),
      yD = aD(45279),
      SD = aD(45242),
      CD = aD(2772),
      FD = aD(1815),
      jD = aD(1827);
    class VD {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(DD) {
        return this.listeners.add(DD), this.held.length > 0 && queueMicrotask((() => {
          const DD = this.held;
          this.held = [];
          for (const ED of DD) this.tell(ED)
        })), () => {
          this.listeners.delete(DD)
        }
      }
      emit(DD) {
        0 === this.listeners.size ? this.held.push(DD) : this.tell(DD)
      }
      dropHeld() {
        this.held = []
      }
      tell(DD) {
        for (const ED of this.listeners) ED(DD)
      }
    }
    class eD {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kD.d;
        this.sender = DD, this.vy = ED, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new VD, this.backfills = new VD, this.claimed = new VD, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(bD())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(DD) {
        return this.listeners.add(DD), this.stopWatchingClaimXp ??= (0, yD.d)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var ED;
          (this.listeners.delete(DD), 0 === this.listeners.size) && (null === (ED = this.stopWatchingClaimXp) || void 0 === ED || ED.call(this), this.stopWatchingClaimXp = null)
        }
      }
      onUnlock(DD) {
        return this.unlocks.subscribe(DD)
      }
      onBackfill(DD) {
        return this.backfills.subscribe(DD)
      }
      onClaimed(DD) {
        return this.claimed.subscribe(DD)
      }
      setRequestSender(DD) {
        const ED = this.sender;
        return this.sender = DD, ED
      }
      applyServerMessage(DD) {
        const ED = (0, TD.k)(DD);
        ED && this.apply(ED)
      }
      setShowcase(DD) {
        return DD.length <= vD.c && new Set(DD).size === DD.length && DD.every((DD => Object.hasOwn(this.snapshot.unlocks, DD) && null !== this.snapshot.shown.getDefinition(DD))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...DD]
        }, {
          ...this.snapshot,
          showcase: [...DD]
        })
      }
      claim(DD) {
        const ED = [...new Set(DD)].filter((DD => this.snapshot.claimable.includes(DD)));
        let aD = !1;
        for (let cD = 0; cD < ED.length; cD += TD.c) {
          const DD = ED.slice(cD, cD + TD.c);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: DD
            }, this.withClaimed(DD))) break;
          aD = !0
        }
        return aD
      }
      claimAll(DD) {
        const ED = this.snapshot.claimable.filter((ED => {
          var aD;
          return null === DD || (null === (aD = (0, nD.k)(ED)) || void 0 === aD ? void 0 : aD.scope) === DD
        }));
        return ED.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: DD
        }, this.withClaimed(ED))
      }
      sendShown(DD, ED) {
        const aD = this.snapshot;
        return this.snapshot = ED, this.notify(), !!this.sender.send(DD) || (this.snapshot === ED && (this.snapshot = aD, this.notify()), !1)
      }
      apply(DD) {
        switch (DD.achKind) {
          case "snapshot":
            return void this.applySnapshot(DD);
          case "unlock":
            return void this.applyUnlock(DD);
          case "claimed": {
            const ED = (0, uD.b)(DD);
            return this.markClaimed(ED.keys), this.claimed.emit(ED), void mD.l.Ou("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...DD.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const ED of DD.achKeys) this.announced.add(ED);
            return void this.backfills.emit({
              scope: DD.achScope,
              keys: DD.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(DD.achShown)
        }
      }
      applyShown(DD) {
        const ED = !DD;
        if (ED !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), ED)
            for (const DD of [this.unlocks, this.backfills, this.claimed]) DD.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...bD(),
            ...ED ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(DD) {
        var ED;
        const aD = DD.achCreatorSet;
        for (const cD of this.announced) Object.hasOwn(DD.achUnlocks, cD) || this.announced.delete(cD);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (ED = DD.achReleasedScopes) && void 0 !== ED ? ED : [],
          scopes: DD.achScopes,
          rewardScopes: DD.achRewardScopes,
          unlocks: WD(DD.achUnlocks),
          claims: WD(DD.achClaims),
          counters: WD(DD.achCounters),
          companions: WD(DD.achCompanions),
          showcase: DD.achShowcase,
          creatorGames: DD.achCreatorGames.map((DD => {
            let {
              achScope: ED,
              achGameName: aD,
              achPlayedAt: cD
            } = DD;
            return {
              scope: ED,
              name: aD,
              playedAt: cD
            }
          })),
          creatorSet: aD && {
            game: {
              scope: aD.achScope,
              name: aD.achGameName
            },
            achievements: aD.achAchievements.map((DD => {
              let {
                achId: ED,
                achTitle: aD,
                achDescription: cD,
                achTarget: mD
              } = DD;
              return {
                id: ED,
                title: aD,
                description: cD,
                ...null === mD ? {} : {
                  target: mD
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(DD) {
        const {
          achKey: ED
        } = DD;
        if (this.announced.has(ED)) return;
        this.announced.add(ED);
        const aD = {
            ...this.snapshot.unlocks,
            [ED]: DD.achUnlockedAt
          },
          cD = (0, sD.d)(this.vy, ED, this.snapshot.showcase),
          mD = this.withCreatorGameFirst(ED, DD.achUnlockedAt),
          kD = DD.achWith,
          TD = null === kD ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [ED]: kD
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: aD,
          showcase: cD,
          creatorGames: mD,
          companions: TD
        }), this.notify(), this.unlocks.emit({
          key: ED,
          unlockedAt: DD.achUnlockedAt,
          companion: kD
        })
      }
      markClaimed(DD) {
        const ED = this.withClaimed(DD);
        ED !== this.snapshot && (this.snapshot = ED, this.notify())
      }
      withClaimed(DD) {
        const ED = DD.filter((DD => !Object.hasOwn(this.snapshot.claims, DD)));
        if (0 === ED.length) return this.snapshot;
        const aD = Math.floor(Date.now() / 1e3),
          cD = WD(this.snapshot.claims);
        for (const mD of ED) cD[mD] = aD;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: cD
        })
      }
      withCreatorGameFirst(DD, ED) {
        var aD;
        const {
          creatorGames: cD,
          creatorSet: mD
        } = this.snapshot, kD = null === (aD = (0, nD.k)(DD)) || void 0 === aD ? void 0 : aD.scope;
        if (!mD || kD !== mD.game.scope) return cD;
        const TD = cD.filter((DD => DD.scope !== kD));
        return [{
          scope: kD,
          name: mD.game.name,
          playedAt: ED
        }, ...TD].slice(0, vD.f)
      }
      buildSnapshot(DD) {
        return (0, SD.d)(DD, this.vy)
      }
      notify() {
        for (const DD of this.listeners) DD()
      }
    }

    function bD() {
      return {
        hasRecord: !1,
        releasedScopes: ID.b.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, cD.e)(),
        claims: (0, cD.e)(),
        counters: (0, cD.e)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, cD.e)()
      }
    }

    function WD(DD) {
      const ED = (0, cD.e)();
      for (const aD in DD) ED[aD] = DD[aD];
      return ED
    }
    const wD = new eD(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, jD.d.subscribe("connectedGameChanged", (() => {
          (0, FD.e)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(DD) {
        if (null === (0, FD.e)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, FD.e)().websocketUrl), this.queued.push(DD);
        try {
          this.flush()
        } catch (ED) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", ED), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const DD = Date.now();
        for (; this.sentAtMs.length > 0 && DD - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const ED = this.queued.shift();
          CD.gameBridge.send("achievementRequest", ED), this.sentAtMs.push(DD)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (DD) {
            this.dropQueued(), console.warn("Dropped achievement requests", DD)
          }
        }), this.sentAtMs[0] + 1e4 - DD))
      }
    })
  },
  45250: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => ID,
      f: () => nD,
      g: () => sD
    });
    var cD = aD(42847),
      mD = aD(5191),
      kD = aD(5173),
      TD = aD(5182);

    function vD(DD) {
      return (0, mD.f)() || cD.h.includes(DD)
    }

    function nD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, mD.f)() || (0, cD.e)(DD, ED, aD)
    }

    function sD(DD, ED) {
      return ED === TD.db || (0, kD.j)(ED) || ("all" === DD || DD.includes(ED)) && vD(ED)
    }
    const ID = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, mD.f)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(ID)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  42397: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD,
      i: () => FD,
      k: () => CD,
      o: () => uD
    });
    var cD = aD(40229);
    const mD = !1,
      kD = 12e3,
      TD = 101,
      vD = cD.e,
      nD = (() => {
        const DD = (kD / 1e3) ** (1 / (TD - 2)),
          ED = 1e3 / vD,
          aD = [0, 0];
        for (let cD = 2; cD <= TD; cD++) aD.push(aD[cD - 1] + Math.round(ED * DD ** (cD - 2)) * vD);
        return aD
      })();

    function sD(DD) {
      return DD < TD ? nD[DD + 1] - nD[DD] : kD
    }

    function ID(DD) {
      return DD <= TD ? nD[Math.max(DD, 1)] : nD[TD] + (DD - TD) * kD
    }

    function uD(DD) {
      let ED;
      if (DD >= nD[TD]) ED = TD + Math.floor((DD - nD[TD]) / kD);
      else
        for (ED = 1; nD[ED + 1] <= DD;) ED++;
      return {
        level: ED,
        xpIntoLevel: DD - ID(ED),
        xpForNextLevel: sD(ED)
      }
    }
    const yD = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      SD = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function CD(DD) {
      return SD[function(DD) {
        var ED;
        return (null !== (ED = yD.findLast((ED => {
          let [, aD] = ED;
          return DD >= aD
        }))) && void 0 !== ED ? ED : yD[0])[0]
      }(DD)]
    }
    const FD = "trophy"
  },
  42857: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => nD,
      c: () => vD,
      d: () => yD,
      f: () => sD,
      j: () => SD
    });
    var cD = aD(140),
      mD = aD(5173),
      kD = aD(5182),
      TD = aD(5169);
    const vD = 3,
      nD = 64,
      sD = 20,
      ID = 64,
      uD = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function yD() {
      return {
        unlocks: (0, cD.e)(),
        claims: (0, cD.e)(),
        counters: (0, cD.e)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, cD.e)(),
        companions: (0, cD.e)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, cD.e)(),
        schema: uD,
        unknownFields: (0, cD.e)()
      }
    }

    function SD(DD) {
      const ED = new Set(DD.filter((DD => {
          var ED;
          return "string" === typeof DD && (null === (ED = (0, mD.k)(DD)) || void 0 === ED ? void 0 : ED.scope) === kD.db
        }))),
        aD = TD.f.filter((DD => ED.has(DD)));
      return [...new Set([...aD, ...ED])].slice(0, ID)
    }
  },
  45244: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => FD
    });
    var cD = aD(140),
      mD = aD(45250),
      kD = aD(5173),
      TD = aD(42840),
      vD = aD(5182);

    function nD(DD) {
      return (0, vD.cb)(DD, Number.POSITIVE_INFINITY)
    }

    function sD(DD) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nD(DD)).reduce(((ED, aD) => ED + (0, vD._)(DD.achievements[aD])), 0)
    }

    function ID(DD, ED, aD) {
      return nD(DD).filter((cD => {
        const mD = DD.achievements[cD].progress;
        return (null === mD || void 0 === mD ? void 0 : mD.counter) === ED && mD.target > aD
      }))
    }

    function uD(DD) {
      const ED = ED => (0, mD.f)(DD.scope, ED),
        aD = ED => (0, mD.f)(DD.scope, ED, "counter");
      return Object.keys(DD.achievements).every(ED) && Object.keys(DD.counters).every(aD) ? DD : {
        ...DD,
        achievements: (0, cD.h)(DD.achievements, ED),
        counters: (0, cD.h)(DD.counters, aD)
      }
    }
    class yD {
      constructor(DD, ED) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = DD => (0, kD.j)(DD) || null !== this.shown.getAchievementSet(DD), this.isKeyShown = DD => {
          var ED;
          const aD = null === (ED = (0, kD.k)(DD)) || void 0 === ED ? void 0 : ED.scope;
          return void 0 !== aD && ((0, kD.j)(aD) || null !== this.shown.getDefinition(DD))
        }, this.isCounterShown = DD => {
          const ED = (0, kD.k)(DD);
          if (!ED) return !1;
          if ((0, kD.j)(ED.scope)) return !0;
          const aD = this.shown.getAchievementSet(ED.scope);
          return null !== aD && Object.hasOwn(aD.counters, ED.name)
        };
        const aD = DD.sets.filter((aD => aD !== DD.globalSet && (0, mD.g)(ED, aD.scope))).map(uD),
          cD = function(DD, ED) {
            const aD = ED.reduce(((DD, ED) => DD + nD(ED).length), 0),
              cD = ED.filter((DD => nD(DD).length > 0)).length,
              mD = [...ID(DD, "achievements_unlocked", aD), ...ID(DD, "games_mastered", cD)],
              kD = nD(DD).flatMap((ED => {
                const aD = DD.achievements[ED].progress;
                return "achievement_xp" === (null === aD || void 0 === aD ? void 0 : aD.counter) ? [{
                  id: ED,
                  target: aD.target
                }] : []
              })).sort(((DD, ED) => DD.target - ED.target)),
              TD = nD(DD).filter((DD => !mD.includes(DD) && !kD.some((ED => ED.id === DD))));
            let uD = sD(DD, TD) + ED.reduce(((DD, ED) => DD + sD(ED)), 0),
              yD = 0;
            for (; yD < kD.length && kD[yD].target <= uD;) uD += (0, vD._)(DD.achievements[kD[yD].id]), yD++;
            if (mD.push(...kD.slice(yD).map((DD => DD.id))), 0 === mD.length) return DD;
            const SD = {
              ...DD.achievements
            };
            for (const vD of mD) delete SD[vD];
            return {
              ...DD,
              achievements: SD
            }
          }(uD(DD.globalSet), aD),
          yD = [cD, ...aD],
          SD = yD.length === DD.sets.length && yD.every((ED => DD.sets.includes(ED)));
        this.shown = SD ? DD : new TD.b(yD), this.scopes = yD.map((DD => {
          let {
            scope: ED
          } = DD;
          return ED
        }))
      }
    }
    const SD = new WeakMap,
      CD = 16;

    function FD(DD, ED) {
      const aD = "all" === ED ? "*" : [...ED].sort().join(",");
      let cD = SD.get(DD);
      cD || (cD = new Map, SD.set(DD, cD));
      let mD = cD.get(aD);
      return mD || (cD.size >= CD && cD.clear(), mD = new yD(DD, ED), cD.set(aD, mD)), mD
    }
  },
  45255: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD
    });
    var cD = aD(5173),
      mD = aD(5182);

    function kD(DD, ED) {
      var aD, kD;
      const TD = (0, cD.k)(ED),
        vD = TD && DD.getAchievementSet(TD.scope),
        nD = null === (aD = DD.getDefinition(ED)) || void 0 === aD || null === (kD = aD.progress) || void 0 === kD ? void 0 : kD.counter;
      return vD && void 0 !== nD ? (0, mD.V)(vD, nD).map((DD => (0, cD.f)(vD.scope, DD))) : []
    }

    function TD(DD, ED, aD) {
      const cD = DD.indexOf(ED);
      return cD >= 0 && cD < DD.indexOf(aD) ? aD : ED
    }

    function vD(DD, ED, aD) {
      const cD = kD(DD, ED),
        mD = aD.map((DD => TD(cD, DD, ED)));
      return [...new Set(mD)]
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);