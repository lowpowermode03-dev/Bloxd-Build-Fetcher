export const id = 316;
export const ids = [316];
export const modules = {
  44848: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm
    });
    var am = Qm(42447),
      Xm = Qm(2720),
      Om = Qm(5355);
    const nm = 1e3;

    function gm(mm) {
      let xm;
      const Qm = () => {
          clearTimeout(xm);
          const mm = (0, Om.v)(),
            Qm = (0, am.h)(mm);
          null !== Qm && (xm = setTimeout(gm, Math.min(Qm - mm + nm, Xm.c)))
        },
        gm = () => {
          mm(), Qm()
        },
        Ym = (0, Om.p)(gm);
      return Qm(), () => {
        clearTimeout(xm), Ym()
      }
    }
  },
  44843: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      d: () => nm,
      e: () => Xm
    });
    var am = Qm(42005);

    function Xm(mm) {
      const xm = new Map;
      for (const am of mm) {
        var Qm;
        if (am) xm.set(am.currency, (null !== (Qm = xm.get(am.currency)) && void 0 !== Qm ? Qm : 0) + am.amount)
      }
      return [...xm].map((mm => {
        let [xm, Qm] = mm;
        return {
          currency: xm,
          amount: Qm
        }
      }))
    }

    function Om(mm) {
      let xm = 0;
      for (const Qm of mm.achClaims) xm += Qm.achXp;
      return {
        keys: mm.achClaims.map((mm => {
          let {
            achKey: xm
          } = mm;
          return xm
        })),
        xp: xm,
        rewards: Xm(mm.achClaims.map((mm => {
          let {
            achReward: xm
          } = mm;
          return xm && {
            currency: xm.achCurrency,
            amount: xm.achAmount
          }
        }))),
        newLevel: am.b ? mm.achNewLevel : null
      }
    }

    function nm(mm, xm) {
      const Qm = [mm.newLevel, xm.newLevel].filter((mm => null !== mm));
      return {
        keys: [...mm.keys, ...xm.keys],
        xp: mm.xp + xm.xp,
        rewards: Xm([...mm.rewards, ...xm.rewards]),
        newLevel: 0 === Qm.length ? null : Math.max(...Qm)
      }
    }
  },
  44807: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Dm
    });
    var am = Qm(5261),
      Xm = Qm(5268),
      Om = Qm(42432),
      nm = Qm(42465),
      gm = Qm(44811),
      Ym = Qm(39912),
      cm = Qm(42447),
      Km = Qm(42005),
      ym = Qm(44826),
      em = Qm(5256);
    class Fm {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gm.e)(xm, "all");
        this.record = mm, this.Xy = xm, this.isScopeUnlockable = Qm, this.releaseNow = am
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(mm) {
        return Object.hasOwn(this.record.unlocks, mm)
      }
      isClaimed(mm) {
        return Object.hasOwn(this.record.claims, mm)
      }
      isUnclaimed(mm) {
        return this.isUnlocked(mm) && !this.isClaimed(mm) && null !== this.Xy.getDefinition(mm) && this.release.isKeyShown(mm)
      }
      isClaimable(mm, xm) {
        return this.isUnclaimed(mm) && this.Xy.givesClaimAt(mm, xm)
      }
      getUnclaimedKeys() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((xm => {
          var Qm;
          return this.isUnclaimed(xm) && (null === mm || (null === (Qm = (0, am.m)(xm)) || void 0 === Qm ? void 0 : Qm.scope) === mm)
        })).sort(((mm, xm) => this.record.unlocks[mm] - this.record.unlocks[xm]))
      }
      getClaimableKeys(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(xm).filter((xm => this.Xy.givesClaimAt(xm, mm)))
      }
      getCounter(mm, xm) {
        var Qm;
        return mm === Xm._ && Xm.x.includes(xm) ? this.getDerivedCounters()[xm] : null !== (Qm = this.record.counters[(0, am.h)(mm, xm)]) && void 0 !== Qm ? Qm : 0
      }
      getDerivedCounters() {
        const {
          shown: mm
        } = this.release;
        let xm = 0;
        for (const am in this.record.unlocks) !am.startsWith(`${Xm._}/`) && mm.getDefinition(am) && xm++;
        const Qm = mm.sets.filter((xm => xm !== mm.globalSet && this.isSetMastered(xm))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: xm,
          achievement_xp: this.getAchievementXp(),
          games_mastered: Qm
        }
      }
      getShownDerivedCounters() {
        const mm = this.getDerivedCounters(),
          xm = {};
        for (const Qm of Xm.x) {
          const Om = (0, am.h)(Xm._, Qm);
          this.release.isCounterShown(Om) && (xm[Om] = mm[Qm])
        }
        return xm
      }
      getAchievementXp() {
        let mm = 0;
        for (const xm in this.record.claims) {
          const Qm = this.Xy.getDefinition(xm);
          Qm && this.isUnlocked(xm) && (mm += (0, Xm.X)(Qm))
        }
        return mm
      }
      getPlayXp() {
        var mm;
        return Math.floor(null !== (mm = this.record.counters[am.d]) && void 0 !== mm ? mm : 0) * Ym.c
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, Km.n)(this.getXp())
      }
      isSetMastered(mm) {
        const xm = (0, Xm.Y)(mm);
        return (0, Xm.Y)(mm, Number.POSITIVE_INFINITY).length > 0 && xm.length > 0 && xm.every((xm => this.isUnlocked((0, am.h)(mm.scope, xm))))
      }
      applyIncrement(mm, xm, Qm, am) {
        const Xm = this.addToSum(mm, xm, Qm);
        return Xm ? this.unlockReachedTargets(Xm, xm, am) : []
      }
      unlockCounterTargets(mm, xm, Qm) {
        const am = this.getStoredCounterSet(mm, xm, "sum");
        return am ? this.unlockReachedTargets(am, xm, Qm) : []
      }
      applyMax(mm, xm, Qm, am) {
        return this.raiseCounter(this.getStoredCounterSet(mm, xm, "max"), mm, xm, Qm, am)
      }
      seedCounter(mm, xm, Qm, am) {
        var Xm;
        return this.raiseCounter(null !== (Xm = this.getStoredCounterSet(mm, xm, "sum")) && void 0 !== Xm ? Xm : this.getStoredCounterSet(mm, xm, "max"), mm, xm, Qm, am)
      }
      raiseCounter(mm, xm, Qm, Xm, Om) {
        var nm;
        if (!mm || !(Number.isSafeInteger(Xm) && Xm >= 0)) return console.warn(`Ignored achievement counter ${xm}/${Qm} raised to ${Xm}`), [];
        const gm = (0, am.h)(xm, Qm);
        return Xm <= (null !== (nm = this.record.counters[gm]) && void 0 !== nm ? nm : 0) ? [] : (this.record.counters[gm] = Xm, this.unlockReachedTargets(mm, Qm, Om))
      }
      unlock(mm, xm, Qm) {
        return this.unlockWithoutMeta(mm, xm, Qm) ? [(0, am.h)(mm, xm), ...this.evaluateDerivedUnlocks(Qm)] : []
      }
      unlockWithoutMeta(mm, xm, Qm) {
        const Om = (0, am.h)(mm, xm),
          nm = this.Xy.getDefinition(Om);
        return !nm || nm.progress || (0, Xm.cb)(nm, 1e3 * Qm) ? (console.warn(`Ignored direct unlock of achievement ${Om}`), !1) : !(this.isUnlocked(Om) || !this.isScopeUnlockable(mm)) && (this.record.unlocks[Om] = Qm, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: mm
        } = this.record, xm = em.f.filter((xm => this.isUnlocked(xm) && !mm.includes(xm)));
        return this.record.announcedOutOfGame = (0, nm.p)([...mm, ...xm]), xm
      }
      markModePlayed(mm, xm) {
        const Qm = this.Xy.getModeKey(mm);
        return !this.record.modesPlayed.includes(Qm) && this.record.modesPlayed.length < nm.d && this.record.modesPlayed.push(Qm), this.evaluateDerivedUnlocks(xm)
      }
      evaluateDerivedUnlocks(mm) {
        const xm = this.release.shown.globalSet,
          Qm = [];
        let am;
        do {
          am = Qm.length;
          const Om = this.getDerivedCounters();
          for (const am of Xm.x) Object.hasOwn(xm.counters, am) && Qm.push(...this.unlockTargetsAt(xm, am, Om[am], mm))
        } while (Qm.length > am);
        return Qm
      }
      getUnlockSteps(mm) {
        return mm.map((mm => {
          const xm = this.Xy.getDefinition(mm);
          return {
            key: mm,
            unlockedAt: this.record.unlocks[mm],
            xp: xm ? (0, Xm.X)(xm) : 0
          }
        }))
      }
      claimWithoutMeta(mm, xm) {
        const Qm = (0, am.m)(mm);
        return !!(Qm && this.isClaimable(mm, 1e3 * xm) && this.isScopeUnlockable(Qm.scope)) && (this.record.claims[mm] = xm, !0)
      }
      getClaimSteps(mm) {
        const xm = mm.map((mm => this.Xy.getDefinition(mm))),
          Qm = xm.map((mm => mm ? (0, Xm.X)(mm) : 0));
        let am = this.getXp();
        for (const Xm of Qm) am -= Xm;
        let Om = (0, Km.n)(am).level;
        return mm.map(((mm, Xm) => {
          var nm;
          am += Qm[Xm];
          const gm = (0, Km.n)(am).level,
            Ym = xm[Xm],
            ym = {
              key: mm,
              xp: Ym ? (0, cm.f)(Ym, 1e3 * (null !== (nm = this.record.claims[mm]) && void 0 !== nm ? nm : 0)) : 0,
              newLevel: gm > Om ? gm : null
            };
          return Om = gm, ym
        }))
      }
      setShowcase(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Qm = mm.length <= nm.g && new Set(mm).size === mm.length && mm.every((mm => this.isUnlocked(mm) && null !== this.Xy.getDefinition(mm) && this.release.isKeyShown(mm)));
        return Qm && (this.record.showcase = [...mm], this.record.showcaseChosenAt = Math.max(xm, this.record.showcaseChosenAt + 1)), Qm
      }
      unlockStoredTargets(mm, xm) {
        const Qm = this.Xy.getAchievementSet(mm);
        return Qm ? Object.keys(Qm.counters).flatMap((mm => "derived" === (0, Xm.B)(Qm, mm) ? [] : this.unlockReachedTargets(Qm, mm, xm))) : []
      }
      getStoredCounterSet(mm, xm, Qm) {
        const am = this.Xy.getAchievementSet(mm);
        return am && Object.hasOwn(am.counters, xm) && (0, Xm.B)(am, xm) === Qm ? am : null
      }
      addToSum(mm, xm, Qm) {
        var Xm;
        const Om = this.getStoredCounterSet(mm, xm, "sum");
        if (!Om || ! function(mm) {
            return Number.isSafeInteger(mm) && mm > 0
          }(Qm)) return console.warn(`Ignored achievement increment of ${mm}/${xm} by ${Qm}`), null;
        const nm = (0, am.h)(mm, xm);
        return this.record.counters[nm] = (null !== (Xm = this.record.counters[nm]) && void 0 !== Xm ? Xm : 0) + Qm, Om
      }
      unlockReachedTargets(mm, xm, Qm) {
        const Xm = this.unlockTargetsAt(mm, xm, this.record.counters[(0, am.h)(mm.scope, xm)], Qm);
        return Xm.length > 0 ? [...Xm, ...this.evaluateDerivedUnlocks(Qm)] : []
      }
      unlockTargetsAt(mm, xm, Qm, Om) {
        const nm = [];
        if (!this.isScopeUnlockable(mm.scope)) return nm;
        for (const gm of (0, Xm.J)(mm, xm)) {
          const xm = (0, am.h)(mm.scope, gm),
            Ym = mm.achievements[gm];
          !(0, Xm.cb)(Ym, 1e3 * Om) && !this.isUnlocked(xm) && Qm >= Ym.progress.target && (this.record.unlocks[xm] = Om, this.record.showcase = (0, ym.b)(this.Xy, xm, this.record.showcase), nm.push(xm))
        }
        return nm
      }
    }
    var bm = Qm(5355);
    const Vm = (0, am.h)(Xm._, "modes_played");

    function Dm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Om.f,
        Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, bm.v)();
      const am = {
          ...(0, nm.j)(),
          unlocks: {
            ...mm.unlocks
          },
          claims: {
            ...mm.claims
          },
          counters: {
            ...mm.counters
          }
        },
        Xm = (0, gm.e)(xm, mm.releasedScopes),
        Ym = new Fm(am, xm, void 0, Xm),
        cm = {
          ...mm.counters
        };
      for (const [Om, nm] of Object.entries(Ym.getShownDerivedCounters())) Om !== Vm && (cm[Om] = nm);
      const Km = Ym.getClaimableKeys(Qm);
      return {
        hasRecord: mm.hasRecord,
        releasedScopes: mm.releasedScopes,
        shown: Xm.shown,
        scopes: [...mm.scopes],
        rewardScopes: [...mm.rewardScopes],
        unlocks: mm.unlocks,
        claims: mm.claims,
        counters: cm,
        xp: Ym.getXp(),
        level: Ym.getLevel(),
        unclaimed: Km,
        claimable: Km.filter((Qm => xm.isClaimableIn(Qm, mm.rewardScopes))),
        showcase: Xm.shown.getKnownKeys(mm.showcase),
        creatorGames: mm.creatorGames,
        creatorSet: mm.creatorSet,
        companions: mm.companions,
        ...!0 === mm.hidden && {
          hidden: !0
        }
      }
    }
  },
  44834: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      AchievementClientState: () => Pm,
      achievementClientState: () => Am
    });
    var am = Qm(123),
      Xm = Qm(23),
      Om = Qm(42432),
      nm = Qm(42916),
      gm = Qm(42465),
      Ym = Qm(5261),
      cm = Qm(44826),
      Km = Qm(44819),
      ym = Qm(44843),
      em = Qm(44848),
      Fm = Qm(44807),
      bm = Qm(2695),
      Vm = Qm(1747),
      Dm = Qm(1756);
    class um {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(mm) {
        return this.listeners.add(mm), this.held.length > 0 && queueMicrotask((() => {
          const mm = this.held;
          this.held = [];
          for (const xm of mm) this.tell(xm)
        })), () => {
          this.listeners.delete(mm)
        }
      }
      emit(mm) {
        0 === this.listeners.size ? this.held.push(mm) : this.tell(mm)
      }
      dropHeld() {
        this.held = []
      }
      tell(mm) {
        for (const xm of this.listeners) xm(mm)
      }
    }
    class Pm {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Om.f;
        this.sender = mm, this.Xy = xm, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new um, this.backfills = new um, this.claimed = new um, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(tm())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(mm) {
        return this.listeners.add(mm), this.stopWatchingClaimXp ??= (0, em.d)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var xm;
          (this.listeners.delete(mm), 0 === this.listeners.size) && (null === (xm = this.stopWatchingClaimXp) || void 0 === xm || xm.call(this), this.stopWatchingClaimXp = null)
        }
      }
      onUnlock(mm) {
        return this.unlocks.subscribe(mm)
      }
      onBackfill(mm) {
        return this.backfills.subscribe(mm)
      }
      onClaimed(mm) {
        return this.claimed.subscribe(mm)
      }
      setRequestSender(mm) {
        const xm = this.sender;
        return this.sender = mm, xm
      }
      applyServerMessage(mm) {
        const xm = (0, nm.h)(mm);
        xm && this.apply(xm)
      }
      setShowcase(mm) {
        return mm.length <= gm.g && new Set(mm).size === mm.length && mm.every((mm => Object.hasOwn(this.snapshot.unlocks, mm) && null !== this.snapshot.shown.getDefinition(mm))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...mm]
        }, {
          ...this.snapshot,
          showcase: [...mm]
        })
      }
      claim(mm) {
        const xm = [...new Set(mm)].filter((mm => this.snapshot.claimable.includes(mm)));
        let Qm = !1;
        for (let am = 0; am < xm.length; am += nm.b) {
          const mm = xm.slice(am, am + nm.b);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: mm
            }, this.withClaimed(mm))) break;
          Qm = !0
        }
        return Qm
      }
      claimAll(mm) {
        const xm = this.snapshot.claimable.filter((xm => {
          var Qm;
          return null === mm || (null === (Qm = (0, Ym.m)(xm)) || void 0 === Qm ? void 0 : Qm.scope) === mm
        }));
        return xm.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: mm
        }, this.withClaimed(xm))
      }
      sendShown(mm, xm) {
        const Qm = this.snapshot;
        return this.snapshot = xm, this.notify(), !!this.sender.send(mm) || (this.snapshot === xm && (this.snapshot = Qm, this.notify()), !1)
      }
      apply(mm) {
        switch (mm.achKind) {
          case "snapshot":
            return void this.applySnapshot(mm);
          case "unlock":
            return void this.applyUnlock(mm);
          case "claimed": {
            const xm = (0, ym.b)(mm);
            return this.markClaimed(xm.keys), this.claimed.emit(xm), void Xm.k.LK("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...mm.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const xm of mm.achKeys) this.announced.add(xm);
            return void this.backfills.emit({
              scope: mm.achScope,
              keys: mm.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(mm.achShown)
        }
      }
      applyShown(mm) {
        const xm = !mm;
        if (xm !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), xm)
            for (const mm of [this.unlocks, this.backfills, this.claimed]) mm.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...tm(),
            ...xm ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(mm) {
        var xm;
        const Qm = mm.achCreatorSet;
        for (const am of this.announced) Object.hasOwn(mm.achUnlocks, am) || this.announced.delete(am);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (xm = mm.achReleasedScopes) && void 0 !== xm ? xm : [],
          scopes: mm.achScopes,
          rewardScopes: mm.achRewardScopes,
          unlocks: Jm(mm.achUnlocks),
          claims: Jm(mm.achClaims),
          counters: Jm(mm.achCounters),
          companions: Jm(mm.achCompanions),
          showcase: mm.achShowcase,
          creatorGames: mm.achCreatorGames.map((mm => {
            let {
              achScope: xm,
              achGameName: Qm,
              achPlayedAt: am
            } = mm;
            return {
              scope: xm,
              name: Qm,
              playedAt: am
            }
          })),
          creatorSet: Qm && {
            game: {
              scope: Qm.achScope,
              name: Qm.achGameName
            },
            achievements: Qm.achAchievements.map((mm => {
              let {
                achId: xm,
                achTitle: Qm,
                achDescription: am,
                achTarget: Xm
              } = mm;
              return {
                id: xm,
                title: Qm,
                description: am,
                ...null === Xm ? {} : {
                  target: Xm
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(mm) {
        const {
          achKey: xm
        } = mm;
        if (this.announced.has(xm)) return;
        this.announced.add(xm);
        const Qm = {
            ...this.snapshot.unlocks,
            [xm]: mm.achUnlockedAt
          },
          am = (0, cm.b)(this.Xy, xm, this.snapshot.showcase),
          Xm = this.withCreatorGameFirst(xm, mm.achUnlockedAt),
          Om = mm.achWith,
          nm = null === Om ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [xm]: Om
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: Qm,
          showcase: am,
          creatorGames: Xm,
          companions: nm
        }), this.notify(), this.unlocks.emit({
          key: xm,
          unlockedAt: mm.achUnlockedAt,
          companion: Om
        })
      }
      markClaimed(mm) {
        const xm = this.withClaimed(mm);
        xm !== this.snapshot && (this.snapshot = xm, this.notify())
      }
      withClaimed(mm) {
        const xm = mm.filter((mm => !Object.hasOwn(this.snapshot.claims, mm)));
        if (0 === xm.length) return this.snapshot;
        const Qm = Math.floor(Date.now() / 1e3),
          am = Jm(this.snapshot.claims);
        for (const Xm of xm) am[Xm] = Qm;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: am
        })
      }
      withCreatorGameFirst(mm, xm) {
        var Qm;
        const {
          creatorGames: am,
          creatorSet: Xm
        } = this.snapshot, Om = null === (Qm = (0, Ym.m)(mm)) || void 0 === Qm ? void 0 : Qm.scope;
        if (!Xm || Om !== Xm.game.scope) return am;
        const nm = am.filter((mm => mm.scope !== Om));
        return [{
          scope: Om,
          name: Xm.game.name,
          playedAt: xm
        }, ...nm].slice(0, gm.l)
      }
      buildSnapshot(mm) {
        return (0, Fm.c)(mm, this.Xy)
      }
      notify() {
        for (const mm of this.listeners) mm()
      }
    }

    function tm() {
      return {
        hasRecord: !1,
        releasedScopes: Km.d.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, am.d)(),
        claims: (0, am.d)(),
        counters: (0, am.d)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, am.d)()
      }
    }

    function Jm(mm) {
      const xm = (0, am.d)();
      for (const Qm in mm) xm[Qm] = mm[Qm];
      return xm
    }
    const Am = new Pm(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, Dm.b.subscribe("connectedGameChanged", (() => {
          (0, Vm.e)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(mm) {
        if (null === (0, Vm.e)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, Vm.e)().websocketUrl), this.queued.push(mm);
        try {
          this.flush()
        } catch (xm) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", xm), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const mm = Date.now();
        for (; this.sentAtMs.length > 0 && mm - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const xm = this.queued.shift();
          bm.gameBridge.send("achievementRequest", xm), this.sentAtMs.push(mm)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (mm) {
            this.dropQueued(), console.warn("Dropped achievement requests", mm)
          }
        }), this.sentAtMs[0] + 1e4 - mm))
      }
    })
  },
  44819: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Km,
      f: () => Ym,
      j: () => cm
    });
    var am = Qm(42440),
      Xm = Qm(5275),
      Om = Qm(5261),
      nm = Qm(5268);

    function gm(mm) {
      return (0, Xm.f)() || am.j.includes(mm)
    }

    function Ym(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, Xm.f)() || (0, am.g)(mm, xm, Qm)
    }

    function cm(mm, xm) {
      return xm === nm._ || (0, Om.j)(xm) || ("all" === mm || mm.includes(xm)) && gm(xm)
    }
    const Km = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, Xm.f)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(Km)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  42005: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm,
      f: () => Vm,
      j: () => bm,
      n: () => ym
    });
    var am = Qm(39912);
    const Xm = !1,
      Om = 12e3,
      nm = 101,
      gm = am.c,
      Ym = (() => {
        const mm = (Om / 1e3) ** (1 / (nm - 2)),
          xm = 1e3 / gm,
          Qm = [0, 0];
        for (let am = 2; am <= nm; am++) Qm.push(Qm[am - 1] + Math.round(xm * mm ** (am - 2)) * gm);
        return Qm
      })();

    function cm(mm) {
      return mm < nm ? Ym[mm + 1] - Ym[mm] : Om
    }

    function Km(mm) {
      return mm <= nm ? Ym[Math.max(mm, 1)] : Ym[nm] + (mm - nm) * Om
    }

    function ym(mm) {
      let xm;
      if (mm >= Ym[nm]) xm = nm + Math.floor((mm - Ym[nm]) / Om);
      else
        for (xm = 1; Ym[xm + 1] <= mm;) xm++;
      return {
        level: xm,
        xpIntoLevel: mm - Km(xm),
        xpForNextLevel: cm(xm)
      }
    }
    const em = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Fm = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function bm(mm) {
      return Fm[function(mm) {
        var xm;
        return (null !== (xm = em.findLast((xm => {
          let [, Qm] = xm;
          return mm >= Qm
        }))) && void 0 !== xm ? xm : em[0])[0]
      }(mm)]
    }
    const Vm = "trophy"
  },
  42465: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Ym,
      g: () => gm,
      j: () => em,
      l: () => cm,
      p: () => Fm
    });
    var am = Qm(123),
      Xm = Qm(5261),
      Om = Qm(5268),
      nm = Qm(5256);
    const gm = 3,
      Ym = 64,
      cm = 20,
      Km = 64,
      ym = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function em() {
      return {
        unlocks: (0, am.d)(),
        claims: (0, am.d)(),
        counters: (0, am.d)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, am.d)(),
        companions: (0, am.d)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, am.d)(),
        schema: ym,
        unknownFields: (0, am.d)()
      }
    }

    function Fm(mm) {
      const xm = new Set(mm.filter((mm => {
          var xm;
          return "string" === typeof mm && (null === (xm = (0, Xm.m)(mm)) || void 0 === xm ? void 0 : xm.scope) === Om._
        }))),
        Qm = nm.f.filter((mm => xm.has(mm)));
      return [...new Set([...Qm, ...xm])].slice(0, Km)
    }
  },
  44811: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Vm
    });
    var am = Qm(123),
      Xm = Qm(44819),
      Om = Qm(5261),
      nm = Qm(42432),
      gm = Qm(5268);

    function Ym(mm) {
      return (0, gm.Y)(mm, Number.POSITIVE_INFINITY)
    }

    function cm(mm) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ym(mm)).reduce(((xm, Qm) => xm + (0, gm.X)(mm.achievements[Qm])), 0)
    }

    function Km(mm, xm, Qm) {
      return Ym(mm).filter((am => {
        const Xm = mm.achievements[am].progress;
        return (null === Xm || void 0 === Xm ? void 0 : Xm.counter) === xm && Xm.target > Qm
      }))
    }

    function ym(mm) {
      const xm = xm => (0, Xm.f)(mm.scope, xm),
        Qm = xm => (0, Xm.f)(mm.scope, xm, "counter");
      return Object.keys(mm.achievements).every(xm) && Object.keys(mm.counters).every(Qm) ? mm : {
        ...mm,
        achievements: (0, am.f)(mm.achievements, xm),
        counters: (0, am.f)(mm.counters, Qm)
      }
    }
    class em {
      constructor(mm, xm) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = mm => (0, Om.j)(mm) || null !== this.shown.getAchievementSet(mm), this.isKeyShown = mm => {
          var xm;
          const Qm = null === (xm = (0, Om.m)(mm)) || void 0 === xm ? void 0 : xm.scope;
          return void 0 !== Qm && ((0, Om.j)(Qm) || null !== this.shown.getDefinition(mm))
        }, this.isCounterShown = mm => {
          const xm = (0, Om.m)(mm);
          if (!xm) return !1;
          if ((0, Om.j)(xm.scope)) return !0;
          const Qm = this.shown.getAchievementSet(xm.scope);
          return null !== Qm && Object.hasOwn(Qm.counters, xm.name)
        };
        const Qm = mm.sets.filter((Qm => Qm !== mm.globalSet && (0, Xm.j)(xm, Qm.scope))).map(ym),
          am = function(mm, xm) {
            const Qm = xm.reduce(((mm, xm) => mm + Ym(xm).length), 0),
              am = xm.filter((mm => Ym(mm).length > 0)).length,
              Xm = [...Km(mm, "achievements_unlocked", Qm), ...Km(mm, "games_mastered", am)],
              Om = Ym(mm).flatMap((xm => {
                const Qm = mm.achievements[xm].progress;
                return "achievement_xp" === (null === Qm || void 0 === Qm ? void 0 : Qm.counter) ? [{
                  id: xm,
                  target: Qm.target
                }] : []
              })).sort(((mm, xm) => mm.target - xm.target)),
              nm = Ym(mm).filter((mm => !Xm.includes(mm) && !Om.some((xm => xm.id === mm))));
            let ym = cm(mm, nm) + xm.reduce(((mm, xm) => mm + cm(xm)), 0),
              em = 0;
            for (; em < Om.length && Om[em].target <= ym;) ym += (0, gm.X)(mm.achievements[Om[em].id]), em++;
            if (Xm.push(...Om.slice(em).map((mm => mm.id))), 0 === Xm.length) return mm;
            const Fm = {
              ...mm.achievements
            };
            for (const gm of Xm) delete Fm[gm];
            return {
              ...mm,
              achievements: Fm
            }
          }(ym(mm.globalSet), Qm),
          em = [am, ...Qm],
          Fm = em.length === mm.sets.length && em.every((xm => mm.sets.includes(xm)));
        this.shown = Fm ? mm : new nm.b(em), this.scopes = em.map((mm => {
          let {
            scope: xm
          } = mm;
          return xm
        }))
      }
    }
    const Fm = new WeakMap,
      bm = 16;

    function Vm(mm, xm) {
      const Qm = "all" === xm ? "*" : [...xm].sort().join(",");
      let am = Fm.get(mm);
      am || (am = new Map, Fm.set(mm, am));
      let Xm = am.get(Qm);
      return Xm || (am.size >= bm && am.clear(), Xm = new em(mm, xm), am.set(Qm, Xm)), Xm
    }
  },
  44826: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm
    });
    var am = Qm(5261),
      Xm = Qm(5268);

    function Om(mm, xm) {
      var Qm, Om;
      const nm = (0, am.m)(xm),
        gm = nm && mm.getAchievementSet(nm.scope),
        Ym = null === (Qm = mm.getDefinition(xm)) || void 0 === Qm || null === (Om = Qm.progress) || void 0 === Om ? void 0 : Om.counter;
      return gm && void 0 !== Ym ? (0, Xm.T)(gm, Ym).map((mm => (0, am.h)(gm.scope, mm))) : []
    }

    function nm(mm, xm, Qm) {
      const am = mm.indexOf(xm);
      return am >= 0 && am < mm.indexOf(Qm) ? Qm : xm
    }

    function gm(mm, xm, Qm) {
      const am = Om(mm, xm),
        Xm = Qm.map((mm => nm(am, mm, xm)));
      return [...new Set(Xm)]
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);