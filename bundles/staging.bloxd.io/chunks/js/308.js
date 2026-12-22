export const id = 308;
export const ids = [308];
export const modules = {
  44382: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI
    });
    var AI = eI(41956),
      XI = eI(2557),
      aI = eI(5054);
    const KI = 1e3;

    function SI(II) {
      let LI;
      const eI = () => {
          clearTimeout(LI);
          const II = (0, aI.r)(),
            eI = (0, AI.f)(II);
          null !== eI && (LI = setTimeout(SI, Math.min(eI - II + KI, XI.e)))
        },
        SI = () => {
          II(), eI()
        },
        fI = (0, aI.k)(SI);
      return eI(), () => {
        clearTimeout(LI), fI()
      }
    }
  },
  44374: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      g: () => KI,
      k: () => XI
    });
    var AI = eI(41534);

    function XI(II) {
      const LI = new Map;
      for (const AI of II) {
        var eI;
        if (AI) LI.set(AI.currency, (null !== (eI = LI.get(AI.currency)) && void 0 !== eI ? eI : 0) + AI.amount)
      }
      return [...LI].map((II => {
        let [LI, eI] = II;
        return {
          currency: LI,
          amount: eI
        }
      }))
    }

    function aI(II) {
      let LI = 0;
      for (const eI of II.achClaims) LI += eI.achXp;
      return {
        keys: II.achClaims.map((II => {
          let {
            achKey: LI
          } = II;
          return LI
        })),
        xp: LI,
        rewards: XI(II.achClaims.map((II => {
          let {
            achReward: LI
          } = II;
          return LI && {
            currency: LI.achCurrency,
            amount: LI.achAmount
          }
        }))),
        newLevel: AI.b ? II.achNewLevel : null
      }
    }

    function KI(II, LI) {
      const eI = [II.newLevel, LI.newLevel].filter((II => null !== II));
      return {
        keys: [...II.keys, ...LI.keys],
        xp: II.xp + LI.xp,
        rewards: XI([...II.rewards, ...LI.rewards]),
        newLevel: 0 === eI.length ? null : Math.max(...eI)
      }
    }
  },
  44344: (II, LI, eI) => {
    eI.d(LI, {
      e: () => JI
    });
    var AI = eI(4328),
      XI = eI(4335),
      aI = eI(41942),
      KI = eI(41970),
      SI = eI(44349),
      fI = eI(39339),
      GI = eI(41956),
      uI = eI(41534),
      yI = eI(44365),
      TI = eI(4326);
    class HI {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, SI.c)(LI, "all");
        this.record = II, this.Dy = LI, this.isScopeUnlockable = eI, this.releaseNow = AI
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(II) {
        return Object.hasOwn(this.record.unlocks, II)
      }
      isClaimed(II) {
        return Object.hasOwn(this.record.claims, II)
      }
      isUnclaimed(II) {
        return this.isUnlocked(II) && !this.isClaimed(II) && null !== this.Dy.getDefinition(II) && this.release.isKeyShown(II)
      }
      isClaimable(II, LI) {
        return this.isUnclaimed(II) && this.Dy.givesClaimAt(II, LI)
      }
      getUnclaimedKeys() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((LI => {
          var eI;
          return this.isUnclaimed(LI) && (null === II || (null === (eI = (0, AI.l)(LI)) || void 0 === eI ? void 0 : eI.scope) === II)
        })).sort(((II, LI) => this.record.unlocks[II] - this.record.unlocks[LI]))
      }
      getClaimableKeys(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(LI).filter((LI => this.Dy.givesClaimAt(LI, II)))
      }
      getCounter(II, LI) {
        var eI;
        return II === XI.eb && XI.C.includes(LI) ? this.getDerivedCounters()[LI] : null !== (eI = this.record.counters[(0, AI.g)(II, LI)]) && void 0 !== eI ? eI : 0
      }
      getDerivedCounters() {
        const {
          shown: II
        } = this.release;
        let LI = 0;
        for (const AI in this.record.unlocks) !AI.startsWith(`${XI.eb}/`) && II.getDefinition(AI) && LI++;
        const eI = II.sets.filter((LI => LI !== II.globalSet && this.isSetMastered(LI))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: LI,
          achievement_xp: this.getAchievementXp(),
          games_mastered: eI
        }
      }
      getShownDerivedCounters() {
        const II = this.getDerivedCounters(),
          LI = {};
        for (const eI of XI.C) {
          const aI = (0, AI.g)(XI.eb, eI);
          this.release.isCounterShown(aI) && (LI[aI] = II[eI])
        }
        return LI
      }
      getAchievementXp() {
        let II = 0;
        for (const LI in this.record.claims) {
          const eI = this.Dy.getDefinition(LI);
          eI && this.isUnlocked(LI) && (II += (0, XI.bb)(eI))
        }
        return II
      }
      getPlayXp() {
        var II;
        return Math.floor(null !== (II = this.record.counters[AI.d]) && void 0 !== II ? II : 0) * fI.d
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, uI.e)(this.getXp())
      }
      isSetMastered(II) {
        const LI = (0, XI.db)(II);
        return (0, XI.db)(II, Number.POSITIVE_INFINITY).length > 0 && LI.length > 0 && LI.every((LI => this.isUnlocked((0, AI.g)(II.scope, LI))))
      }
      applyIncrement(II, LI, eI, AI) {
        const XI = this.addToSum(II, LI, eI);
        return XI ? this.unlockReachedTargets(XI, LI, AI) : []
      }
      unlockCounterTargets(II, LI, eI) {
        const AI = this.getStoredCounterSet(II, LI, "sum");
        return AI ? this.unlockReachedTargets(AI, LI, eI) : []
      }
      applyMax(II, LI, eI, AI) {
        return this.raiseCounter(this.getStoredCounterSet(II, LI, "max"), II, LI, eI, AI)
      }
      seedCounter(II, LI, eI, AI) {
        var XI;
        return this.raiseCounter(null !== (XI = this.getStoredCounterSet(II, LI, "sum")) && void 0 !== XI ? XI : this.getStoredCounterSet(II, LI, "max"), II, LI, eI, AI)
      }
      raiseCounter(II, LI, eI, XI, aI) {
        var KI;
        if (!II || !(Number.isSafeInteger(XI) && XI >= 0)) return console.warn(`Ignored achievement counter ${LI}/${eI} raised to ${XI}`), [];
        const SI = (0, AI.g)(LI, eI);
        return XI <= (null !== (KI = this.record.counters[SI]) && void 0 !== KI ? KI : 0) ? [] : (this.record.counters[SI] = XI, this.unlockReachedTargets(II, eI, aI))
      }
      unlock(II, LI, eI) {
        return this.unlockWithoutMeta(II, LI, eI) ? [(0, AI.g)(II, LI), ...this.evaluateDerivedUnlocks(eI)] : []
      }
      unlockWithoutMeta(II, LI, eI) {
        const aI = (0, AI.g)(II, LI),
          KI = this.Dy.getDefinition(aI);
        return !KI || KI.progress || (0, XI.hb)(KI, 1e3 * eI) ? (console.warn(`Ignored direct unlock of achievement ${aI}`), !1) : !(this.isUnlocked(aI) || !this.isScopeUnlockable(II)) && (this.record.unlocks[aI] = eI, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: II
        } = this.record, LI = TI.i.filter((LI => this.isUnlocked(LI) && !II.includes(LI)));
        return this.record.announcedOutOfGame = (0, KI.r)([...II, ...LI]), LI
      }
      markModePlayed(II, LI) {
        const eI = this.Dy.getModeKey(II);
        return !this.record.modesPlayed.includes(eI) && this.record.modesPlayed.length < KI.e && this.record.modesPlayed.push(eI), this.evaluateDerivedUnlocks(LI)
      }
      evaluateDerivedUnlocks(II) {
        const LI = this.release.shown.globalSet,
          eI = [];
        let AI;
        do {
          AI = eI.length;
          const aI = this.getDerivedCounters();
          for (const AI of XI.C) Object.hasOwn(LI.counters, AI) && eI.push(...this.unlockTargetsAt(LI, AI, aI[AI], II))
        } while (eI.length > AI);
        return eI
      }
      getUnlockSteps(II) {
        return II.map((II => {
          const LI = this.Dy.getDefinition(II);
          return {
            key: II,
            unlockedAt: this.record.unlocks[II],
            xp: LI ? (0, XI.bb)(LI) : 0
          }
        }))
      }
      claimWithoutMeta(II, LI) {
        const eI = (0, AI.l)(II);
        return !!(eI && this.isClaimable(II, 1e3 * LI) && this.isScopeUnlockable(eI.scope)) && (this.record.claims[II] = LI, !0)
      }
      getClaimSteps(II) {
        const LI = II.map((II => this.Dy.getDefinition(II))),
          eI = LI.map((II => II ? (0, XI.bb)(II) : 0));
        let AI = this.getXp();
        for (const XI of eI) AI -= XI;
        let aI = (0, uI.e)(AI).level;
        return II.map(((II, XI) => {
          var KI;
          AI += eI[XI];
          const SI = (0, uI.e)(AI).level,
            fI = LI[XI],
            yI = {
              key: II,
              xp: fI ? (0, GI.d)(fI, 1e3 * (null !== (KI = this.record.claims[II]) && void 0 !== KI ? KI : 0)) : 0,
              newLevel: SI > aI ? SI : null
            };
          return aI = SI, yI
        }))
      }
      setShowcase(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const eI = II.length <= KI.i && new Set(II).size === II.length && II.every((II => this.isUnlocked(II) && null !== this.Dy.getDefinition(II) && this.release.isKeyShown(II)));
        return eI && (this.record.showcase = [...II], this.record.showcaseChosenAt = Math.max(LI, this.record.showcaseChosenAt + 1)), eI
      }
      unlockStoredTargets(II, LI) {
        const eI = this.Dy.getAchievementSet(II);
        return eI ? Object.keys(eI.counters).flatMap((II => "derived" === (0, XI.H)(eI, II) ? [] : this.unlockReachedTargets(eI, II, LI))) : []
      }
      getStoredCounterSet(II, LI, eI) {
        const AI = this.Dy.getAchievementSet(II);
        return AI && Object.hasOwn(AI.counters, LI) && (0, XI.H)(AI, LI) === eI ? AI : null
      }
      addToSum(II, LI, eI) {
        var XI;
        const aI = this.getStoredCounterSet(II, LI, "sum");
        if (!aI || !(Number.isSafeInteger(eI) && eI > 0)) return console.warn(`Ignored achievement increment of ${II}/${LI} by ${eI}`), null;
        const KI = (0, AI.g)(II, LI);
        return this.record.counters[KI] = (null !== (XI = this.record.counters[KI]) && void 0 !== XI ? XI : 0) + eI, aI
      }
      unlockReachedTargets(II, LI, eI) {
        const XI = this.unlockTargetsAt(II, LI, this.record.counters[(0, AI.g)(II.scope, LI)], eI);
        return XI.length > 0 ? [...XI, ...this.evaluateDerivedUnlocks(eI)] : []
      }
      unlockTargetsAt(II, LI, eI, aI) {
        const KI = [];
        if (!this.isScopeUnlockable(II.scope)) return KI;
        for (const SI of (0, XI.R)(II, LI)) {
          const LI = (0, AI.g)(II.scope, SI),
            fI = II.achievements[SI];
          !(0, XI.hb)(fI, 1e3 * aI) && !this.isUnlocked(LI) && eI >= fI.progress.target && (this.record.unlocks[LI] = aI, this.record.showcase = (0, yI.e)(this.Dy, LI, this.record.showcase), KI.push(LI))
        }
        return KI
      }
    }
    var vI = eI(5054);
    const cI = (0, AI.g)(XI.eb, "modes_played");

    function JI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aI.d,
        eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, vI.r)();
      const AI = {
          ...(0, KI.l)(),
          unlocks: {
            ...II.unlocks
          },
          claims: {
            ...II.claims
          },
          counters: {
            ...II.counters
          }
        },
        XI = (0, SI.c)(LI, II.releasedScopes),
        fI = new HI(AI, LI, void 0, XI),
        GI = {
          ...II.counters
        };
      for (const [aI, KI] of Object.entries(fI.getShownDerivedCounters())) aI !== cI && (GI[aI] = KI);
      const uI = fI.getClaimableKeys(eI);
      return {
        hasRecord: II.hasRecord,
        releasedScopes: II.releasedScopes,
        shown: XI.shown,
        scopes: [...II.scopes],
        rewardScopes: [...II.rewardScopes],
        unlocks: II.unlocks,
        claims: II.claims,
        counters: GI,
        xp: fI.getXp(),
        level: fI.getLevel(),
        unclaimed: uI,
        claimable: uI.filter((eI => LI.isClaimableIn(eI, II.rewardScopes))),
        showcase: XI.shown.getKnownKeys(II.showcase),
        creatorGames: II.creatorGames,
        creatorSet: II.creatorSet,
        companions: II.companions,
        ...!0 === II.hidden && {
          hidden: !0
        }
      }
    }
  },
  44371: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      AchievementClientState: () => hI,
      achievementClientState: () => dI
    });
    var AI = eI(162),
      XI = eI(29),
      aI = eI(41942),
      KI = eI(42527),
      SI = eI(41970),
      fI = eI(4328),
      GI = eI(44365),
      uI = eI(44358),
      yI = eI(44374),
      TI = eI(44382),
      HI = eI(44344),
      vI = eI(2532),
      cI = eI(1713),
      JI = eI(1722);
    class BI {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(II) {
        return this.listeners.add(II), this.held.length > 0 && queueMicrotask((() => {
          const II = this.held;
          this.held = [];
          for (const LI of II) this.tell(LI)
        })), () => {
          this.listeners.delete(II)
        }
      }
      emit(II) {
        0 === this.listeners.size ? this.held.push(II) : this.tell(II)
      }
      dropHeld() {
        this.held = []
      }
      tell(II) {
        for (const LI of this.listeners) LI(II)
      }
    }
    class hI {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aI.d;
        this.sender = II, this.Dy = LI, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new BI, this.backfills = new BI, this.claimed = new BI, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(pI())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(II) {
        return this.listeners.add(II), this.stopWatchingClaimXp ??= (0, TI.d)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var LI;
          (this.listeners.delete(II), 0 === this.listeners.size) && (null === (LI = this.stopWatchingClaimXp) || void 0 === LI || LI.call(this), this.stopWatchingClaimXp = null)
        }
      }
      onUnlock(II) {
        return this.unlocks.subscribe(II)
      }
      onBackfill(II) {
        return this.backfills.subscribe(II)
      }
      onClaimed(II) {
        return this.claimed.subscribe(II)
      }
      setRequestSender(II) {
        const LI = this.sender;
        return this.sender = II, LI
      }
      applyServerMessage(II) {
        const LI = (0, KI.d)(II);
        LI && this.apply(LI)
      }
      setShowcase(II) {
        return II.length <= SI.i && new Set(II).size === II.length && II.every((II => Object.hasOwn(this.snapshot.unlocks, II) && null !== this.snapshot.shown.getDefinition(II))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...II]
        }, {
          ...this.snapshot,
          showcase: [...II]
        })
      }
      claim(II) {
        const LI = [...new Set(II)].filter((II => this.snapshot.claimable.includes(II)));
        let eI = !1;
        for (let AI = 0; AI < LI.length; AI += KI.b) {
          const II = LI.slice(AI, AI + KI.b);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: II
            }, this.withClaimed(II))) break;
          eI = !0
        }
        return eI
      }
      claimAll(II) {
        const LI = this.snapshot.claimable.filter((LI => {
          var eI;
          return null === II || (null === (eI = (0, fI.l)(LI)) || void 0 === eI ? void 0 : eI.scope) === II
        }));
        return LI.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: II
        }, this.withClaimed(LI))
      }
      sendShown(II, LI) {
        const eI = this.snapshot;
        return this.snapshot = LI, this.notify(), !!this.sender.send(II) || (this.snapshot === LI && (this.snapshot = eI, this.notify()), !1)
      }
      apply(II) {
        switch (II.achKind) {
          case "snapshot":
            return void this.applySnapshot(II);
          case "unlock":
            return void this.applyUnlock(II);
          case "claimed": {
            const LI = (0, yI.d)(II);
            return this.markClaimed(LI.keys), this.claimed.emit(LI), void XI.i.zy("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...II.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const LI of II.achKeys) this.announced.add(LI);
            return void this.backfills.emit({
              scope: II.achScope,
              keys: II.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(II.achShown)
        }
      }
      applyShown(II) {
        const LI = !II;
        if (LI !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), LI)
            for (const II of [this.unlocks, this.backfills, this.claimed]) II.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...pI(),
            ...LI ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(II) {
        var LI;
        const eI = II.achCreatorSet;
        for (const AI of this.announced) Object.hasOwn(II.achUnlocks, AI) || this.announced.delete(AI);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (LI = II.achReleasedScopes) && void 0 !== LI ? LI : [],
          scopes: II.achScopes,
          rewardScopes: II.achRewardScopes,
          unlocks: zI(II.achUnlocks),
          claims: zI(II.achClaims),
          counters: zI(II.achCounters),
          companions: zI(II.achCompanions),
          showcase: II.achShowcase,
          creatorGames: II.achCreatorGames.map((II => {
            let {
              achScope: LI,
              achGameName: eI,
              achPlayedAt: AI
            } = II;
            return {
              scope: LI,
              name: eI,
              playedAt: AI
            }
          })),
          creatorSet: eI && {
            game: {
              scope: eI.achScope,
              name: eI.achGameName
            },
            achievements: eI.achAchievements.map((II => {
              let {
                achId: LI,
                achTitle: eI,
                achDescription: AI,
                achTarget: XI
              } = II;
              return {
                id: LI,
                title: eI,
                description: AI,
                ...null === XI ? {} : {
                  target: XI
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(II) {
        const {
          achKey: LI
        } = II;
        if (this.announced.has(LI)) return;
        this.announced.add(LI);
        const eI = {
            ...this.snapshot.unlocks,
            [LI]: II.achUnlockedAt
          },
          AI = (0, GI.e)(this.Dy, LI, this.snapshot.showcase),
          XI = this.withCreatorGameFirst(LI, II.achUnlockedAt),
          aI = II.achWith,
          KI = null === aI ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [LI]: aI
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: eI,
          showcase: AI,
          creatorGames: XI,
          companions: KI
        }), this.notify(), this.unlocks.emit({
          key: LI,
          unlockedAt: II.achUnlockedAt,
          companion: aI
        })
      }
      markClaimed(II) {
        const LI = this.withClaimed(II);
        LI !== this.snapshot && (this.snapshot = LI, this.notify())
      }
      withClaimed(II) {
        const LI = II.filter((II => !Object.hasOwn(this.snapshot.claims, II)));
        if (0 === LI.length) return this.snapshot;
        const eI = Math.floor(Date.now() / 1e3),
          AI = zI(this.snapshot.claims);
        for (const XI of LI) AI[XI] = eI;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: AI
        })
      }
      withCreatorGameFirst(II, LI) {
        var eI;
        const {
          creatorGames: AI,
          creatorSet: XI
        } = this.snapshot, aI = null === (eI = (0, fI.l)(II)) || void 0 === eI ? void 0 : eI.scope;
        if (!XI || aI !== XI.game.scope) return AI;
        const KI = AI.filter((II => II.scope !== aI));
        return [{
          scope: aI,
          name: XI.game.name,
          playedAt: LI
        }, ...KI].slice(0, SI.n)
      }
      buildSnapshot(II) {
        return (0, HI.e)(II, this.Dy)
      }
      notify() {
        for (const II of this.listeners) II()
      }
    }

    function pI() {
      return {
        hasRecord: !1,
        releasedScopes: uI.e.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, AI.h)(),
        claims: (0, AI.h)(),
        counters: (0, AI.h)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, AI.h)()
      }
    }

    function zI(II) {
      const LI = (0, AI.h)();
      for (const eI in II) LI[eI] = II[eI];
      return LI
    }
    const dI = new hI(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, JI.b.subscribe("connectedGameChanged", (() => {
          (0, cI.d)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(II) {
        if (null === (0, cI.d)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, cI.d)().websocketUrl), this.queued.push(II);
        try {
          this.flush()
        } catch (LI) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", LI), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const II = Date.now();
        for (; this.sentAtMs.length > 0 && II - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const LI = this.queued.shift();
          vI.gameBridge.send("achievementRequest", LI), this.sentAtMs.push(II)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (II) {
            this.dropQueued(), console.warn("Dropped achievement requests", II)
          }
        }), this.sentAtMs[0] + 1e4 - II))
      }
    })
  },
  44358: (II, LI, eI) => {
    eI.d(LI, {
      e: () => uI,
      i: () => fI,
      m: () => GI
    });
    var AI = eI(41950),
      XI = eI(4340),
      aI = eI(4328),
      KI = eI(4335);

    function SI(II) {
      return (0, XI.f)() || AI.h.includes(II)
    }

    function fI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, XI.f)() || (0, AI.e)(II, LI, eI)
    }

    function GI(II, LI) {
      return LI === KI.eb || (0, aI.k)(LI) || ("all" === II || II.includes(LI)) && SI(LI)
    }
    const uI = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, XI.f)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(uI)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  41534: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI,
      c: () => cI,
      d: () => vI,
      e: () => yI
    });
    var AI = eI(39339);
    const XI = !1,
      aI = 12e3,
      KI = 101,
      SI = AI.d,
      fI = (() => {
        const II = (aI / 1e3) ** (1 / (KI - 2)),
          LI = 1e3 / SI,
          eI = [0, 0];
        for (let AI = 2; AI <= KI; AI++) eI.push(eI[AI - 1] + Math.round(LI * II ** (AI - 2)) * SI);
        return eI
      })();

    function GI(II) {
      return II < KI ? fI[II + 1] - fI[II] : aI
    }

    function uI(II) {
      return II <= KI ? fI[Math.max(II, 1)] : fI[KI] + (II - KI) * aI
    }

    function yI(II) {
      let LI;
      if (II >= fI[KI]) LI = KI + Math.floor((II - fI[KI]) / aI);
      else
        for (LI = 1; fI[LI + 1] <= II;) LI++;
      return {
        level: LI,
        xpIntoLevel: II - uI(LI),
        xpForNextLevel: GI(LI)
      }
    }
    const TI = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      HI = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function vI(II) {
      return HI[function(II) {
        var LI;
        return (null !== (LI = TI.findLast((LI => {
          let [, eI] = LI;
          return II >= eI
        }))) && void 0 !== LI ? LI : TI[0])[0]
      }(II)]
    }
    const cI = "trophy"
  },
  41970: (II, LI, eI) => {
    eI.d(LI, {
      e: () => fI,
      i: () => SI,
      l: () => TI,
      n: () => GI,
      r: () => HI
    });
    var AI = eI(162),
      XI = eI(4328),
      aI = eI(4335),
      KI = eI(4326);
    const SI = 3,
      fI = 64,
      GI = 20,
      uI = 64,
      yI = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function TI() {
      return {
        unlocks: (0, AI.h)(),
        claims: (0, AI.h)(),
        counters: (0, AI.h)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, AI.h)(),
        companions: (0, AI.h)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, AI.h)(),
        schema: yI,
        unknownFields: (0, AI.h)()
      }
    }

    function HI(II) {
      const LI = new Set(II.filter((II => {
          var LI;
          return "string" === typeof II && (null === (LI = (0, XI.l)(II)) || void 0 === LI ? void 0 : LI.scope) === aI.eb
        }))),
        eI = KI.i.filter((II => LI.has(II)));
      return [...new Set([...eI, ...LI])].slice(0, uI)
    }
  },
  44349: (II, LI, eI) => {
    eI.d(LI, {
      c: () => cI
    });
    var AI = eI(162),
      XI = eI(44358),
      aI = eI(4328),
      KI = eI(41942),
      SI = eI(4335);

    function fI(II) {
      return (0, SI.db)(II, Number.POSITIVE_INFINITY)
    }

    function GI(II) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fI(II)).reduce(((LI, eI) => LI + (0, SI.bb)(II.achievements[eI])), 0)
    }

    function uI(II, LI, eI) {
      return fI(II).filter((AI => {
        const XI = II.achievements[AI].progress;
        return (null === XI || void 0 === XI ? void 0 : XI.counter) === LI && XI.target > eI
      }))
    }

    function yI(II) {
      const LI = LI => (0, XI.i)(II.scope, LI),
        eI = LI => (0, XI.i)(II.scope, LI, "counter");
      return Object.keys(II.achievements).every(LI) && Object.keys(II.counters).every(eI) ? II : {
        ...II,
        achievements: (0, AI.l)(II.achievements, LI),
        counters: (0, AI.l)(II.counters, eI)
      }
    }
    class TI {
      constructor(II, LI) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = II => (0, aI.k)(II) || null !== this.shown.getAchievementSet(II), this.isKeyShown = II => {
          var LI;
          const eI = null === (LI = (0, aI.l)(II)) || void 0 === LI ? void 0 : LI.scope;
          return void 0 !== eI && ((0, aI.k)(eI) || null !== this.shown.getDefinition(II))
        }, this.isCounterShown = II => {
          const LI = (0, aI.l)(II);
          if (!LI) return !1;
          if ((0, aI.k)(LI.scope)) return !0;
          const eI = this.shown.getAchievementSet(LI.scope);
          return null !== eI && Object.hasOwn(eI.counters, LI.name)
        };
        const eI = II.sets.filter((eI => eI !== II.globalSet && (0, XI.m)(LI, eI.scope))).map(yI),
          AI = function(II, LI) {
            const eI = LI.reduce(((II, LI) => II + fI(LI).length), 0),
              AI = LI.filter((II => fI(II).length > 0)).length,
              XI = [...uI(II, "achievements_unlocked", eI), ...uI(II, "games_mastered", AI)],
              aI = fI(II).flatMap((LI => {
                const eI = II.achievements[LI].progress;
                return "achievement_xp" === (null === eI || void 0 === eI ? void 0 : eI.counter) ? [{
                  id: LI,
                  target: eI.target
                }] : []
              })).sort(((II, LI) => II.target - LI.target)),
              KI = fI(II).filter((II => !XI.includes(II) && !aI.some((LI => LI.id === II))));
            let yI = GI(II, KI) + LI.reduce(((II, LI) => II + GI(LI)), 0),
              TI = 0;
            for (; TI < aI.length && aI[TI].target <= yI;) yI += (0, SI.bb)(II.achievements[aI[TI].id]), TI++;
            if (XI.push(...aI.slice(TI).map((II => II.id))), 0 === XI.length) return II;
            const HI = {
              ...II.achievements
            };
            for (const SI of XI) delete HI[SI];
            return {
              ...II,
              achievements: HI
            }
          }(yI(II.globalSet), eI),
          TI = [AI, ...eI],
          HI = TI.length === II.sets.length && TI.every((LI => II.sets.includes(LI)));
        this.shown = HI ? II : new KI.b(TI), this.scopes = TI.map((II => {
          let {
            scope: LI
          } = II;
          return LI
        }))
      }
    }
    const HI = new WeakMap,
      vI = 16;

    function cI(II, LI) {
      const eI = "all" === LI ? "*" : [...LI].sort().join(",");
      let AI = HI.get(II);
      AI || (AI = new Map, HI.set(II, AI));
      let XI = AI.get(eI);
      return XI || (AI.size >= vI && AI.clear(), XI = new TI(II, LI), AI.set(eI, XI)), XI
    }
  },
  44365: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI
    });
    var AI = eI(4328),
      XI = eI(4335);

    function aI(II, LI) {
      var eI, aI;
      const KI = (0, AI.l)(LI),
        SI = KI && II.getAchievementSet(KI.scope),
        fI = null === (eI = II.getDefinition(LI)) || void 0 === eI || null === (aI = eI.progress) || void 0 === aI ? void 0 : aI.counter;
      return SI && void 0 !== fI ? (0, XI._)(SI, fI).map((II => (0, AI.g)(SI.scope, II))) : []
    }

    function KI(II, LI, eI) {
      const AI = II.indexOf(LI);
      return AI >= 0 && AI < II.indexOf(eI) ? eI : LI
    }

    function SI(II, LI, eI) {
      const AI = aI(II, LI),
        XI = eI.map((II => KI(AI, II, LI)));
      return [...new Set(XI)]
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);