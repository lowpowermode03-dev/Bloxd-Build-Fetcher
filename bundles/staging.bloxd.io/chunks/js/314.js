export const id = 314;
export const ids = [314];
export const modules = {
  45255: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm
    });
    var dm = Um(42880),
      xm = Um(2723),
      Am = Um(5212);
    const Dm = 1e3;

    function Bm(mm) {
      let Hm;
      const Um = () => {
          clearTimeout(Hm);
          const mm = (0, Am.L)(),
            Um = (0, dm.j)(mm);
          null !== Um && (Hm = setTimeout(Bm, Math.min(Um - mm + Dm, xm.b)))
        },
        Bm = () => {
          mm(), Um()
        },
        Pm = (0, Am.A)(Bm);
      return Um(), () => {
        clearTimeout(Hm), Pm()
      }
    }
  },
  45247: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am,
      h: () => Dm,
      j: () => xm
    });
    var dm = Um(42411);

    function xm(mm) {
      const Hm = new Map;
      for (const dm of mm) {
        var Um;
        if (dm) Hm.set(dm.currency, (null !== (Um = Hm.get(dm.currency)) && void 0 !== Um ? Um : 0) + dm.amount)
      }
      return [...Hm].map((mm => {
        let [Hm, Um] = mm;
        return {
          currency: Hm,
          amount: Um
        }
      }))
    }

    function Am(mm) {
      let Hm = 0;
      for (const Um of mm.achClaims) Hm += Um.achXp;
      return {
        keys: mm.achClaims.map((mm => {
          let {
            achKey: Hm
          } = mm;
          return Hm
        })),
        xp: Hm,
        rewards: xm(mm.achClaims.map((mm => {
          let {
            achReward: Hm
          } = mm;
          return Hm && {
            currency: Hm.achCurrency,
            amount: Hm.achAmount
          }
        }))),
        newLevel: dm.e ? mm.achNewLevel : null
      }
    }

    function Dm(mm, Hm) {
      const Um = [mm.newLevel, Hm.newLevel].filter((mm => null !== mm));
      return {
        keys: [...mm.keys, ...Hm.keys],
        xp: mm.xp + Hm.xp,
        rewards: xm([...mm.rewards, ...Hm.rewards]),
        newLevel: 0 === Um.length ? null : Math.max(...Um)
      }
    }
  },
  45204: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => lm
    });
    var dm = Um(5127),
      xm = Um(5132),
      Am = Um(42873),
      Dm = Um(42894),
      Bm = Um(45209),
      Pm = Um(40201),
      Lm = Um(42880),
      Fm = Um(42411),
      hm = Um(45223),
      bm = Um(5124);
    class am {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Bm.b)(Hm, "all");
        this.record = mm, this.Hb = Hm, this.isScopeUnlockable = Um, this.releaseNow = dm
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
        return this.isUnlocked(mm) && !this.isClaimed(mm) && null !== this.Hb.getDefinition(mm) && this.release.isKeyShown(mm)
      }
      isClaimable(mm, Hm) {
        return this.isUnclaimed(mm) && this.Hb.givesClaimAt(mm, Hm)
      }
      getUnclaimedKeys() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((Hm => {
          var Um;
          return this.isUnclaimed(Hm) && (null === mm || (null === (Um = (0, dm.m)(Hm)) || void 0 === Um ? void 0 : Um.scope) === mm)
        })).sort(((mm, Hm) => this.record.unlocks[mm] - this.record.unlocks[Hm]))
      }
      getClaimableKeys(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(Hm).filter((Hm => this.Hb.givesClaimAt(Hm, mm)))
      }
      getCounter(mm, Hm) {
        var Um;
        return mm === xm.cb && xm.B.includes(Hm) ? this.getDerivedCounters()[Hm] : null !== (Um = this.record.counters[(0, dm.h)(mm, Hm)]) && void 0 !== Um ? Um : 0
      }
      getDerivedCounters() {
        const {
          shown: mm
        } = this.release;
        let Hm = 0;
        for (const dm in this.record.unlocks) !dm.startsWith(`${xm.cb}/`) && mm.getDefinition(dm) && Hm++;
        const Um = mm.sets.filter((Hm => Hm !== mm.globalSet && this.isSetMastered(Hm))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: Hm,
          achievement_xp: this.getAchievementXp(),
          games_mastered: Um
        }
      }
      getShownDerivedCounters() {
        const mm = this.getDerivedCounters(),
          Hm = {};
        for (const Um of xm.B) {
          const Am = (0, dm.h)(xm.cb, Um);
          this.release.isCounterShown(Am) && (Hm[Am] = mm[Um])
        }
        return Hm
      }
      getAchievementXp() {
        let mm = 0;
        for (const Hm in this.record.claims) {
          const Um = this.Hb.getDefinition(Hm);
          Um && this.isUnlocked(Hm) && (mm += (0, xm.Z)(Um))
        }
        return mm
      }
      getPlayXp() {
        var mm;
        return Math.floor(null !== (mm = this.record.counters[dm.e]) && void 0 !== mm ? mm : 0) * Pm.b
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, Fm.o)(this.getXp())
      }
      isSetMastered(mm) {
        const Hm = (0, xm._)(mm);
        return (0, xm._)(mm, Number.POSITIVE_INFINITY).length > 0 && Hm.length > 0 && Hm.every((Hm => this.isUnlocked((0, dm.h)(mm.scope, Hm))))
      }
      applyIncrement(mm, Hm, Um, dm) {
        const xm = this.addToSum(mm, Hm, Um);
        return xm ? this.unlockReachedTargets(xm, Hm, dm) : []
      }
      unlockCounterTargets(mm, Hm, Um) {
        const dm = this.getStoredCounterSet(mm, Hm, "sum");
        return dm ? this.unlockReachedTargets(dm, Hm, Um) : []
      }
      applyMax(mm, Hm, Um, dm) {
        return this.raiseCounter(this.getStoredCounterSet(mm, Hm, "max"), mm, Hm, Um, dm)
      }
      seedCounter(mm, Hm, Um, dm) {
        var xm;
        return this.raiseCounter(null !== (xm = this.getStoredCounterSet(mm, Hm, "sum")) && void 0 !== xm ? xm : this.getStoredCounterSet(mm, Hm, "max"), mm, Hm, Um, dm)
      }
      raiseCounter(mm, Hm, Um, xm, Am) {
        var Dm;
        if (!mm || !(Number.isSafeInteger(xm) && xm >= 0)) return console.warn(`Ignored achievement counter ${Hm}/${Um} raised to ${xm}`), [];
        const Bm = (0, dm.h)(Hm, Um);
        return xm <= (null !== (Dm = this.record.counters[Bm]) && void 0 !== Dm ? Dm : 0) ? [] : (this.record.counters[Bm] = xm, this.unlockReachedTargets(mm, Um, Am))
      }
      unlock(mm, Hm, Um) {
        return this.unlockWithoutMeta(mm, Hm, Um) ? [(0, dm.h)(mm, Hm), ...this.evaluateDerivedUnlocks(Um)] : []
      }
      unlockWithoutMeta(mm, Hm, Um) {
        const Am = (0, dm.h)(mm, Hm),
          Dm = this.Hb.getDefinition(Am);
        return !Dm || Dm.progress || (0, xm.db)(Dm, 1e3 * Um) ? (console.warn(`Ignored direct unlock of achievement ${Am}`), !1) : !(this.isUnlocked(Am) || !this.isScopeUnlockable(mm)) && (this.record.unlocks[Am] = Um, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: mm
        } = this.record, Hm = bm.f.filter((Hm => this.isUnlocked(Hm) && !mm.includes(Hm)));
        return this.record.announcedOutOfGame = (0, Dm.p)([...mm, ...Hm]), Hm
      }
      markModePlayed(mm, Hm) {
        const Um = this.Hb.getModeKey(mm);
        return !this.record.modesPlayed.includes(Um) && this.record.modesPlayed.length < Dm.c && this.record.modesPlayed.push(Um), this.evaluateDerivedUnlocks(Hm)
      }
      evaluateDerivedUnlocks(mm) {
        const Hm = this.release.shown.globalSet,
          Um = [];
        let dm;
        do {
          dm = Um.length;
          const Am = this.getDerivedCounters();
          for (const dm of xm.B) Object.hasOwn(Hm.counters, dm) && Um.push(...this.unlockTargetsAt(Hm, dm, Am[dm], mm))
        } while (Um.length > dm);
        return Um
      }
      getUnlockSteps(mm) {
        return mm.map((mm => {
          const Hm = this.Hb.getDefinition(mm);
          return {
            key: mm,
            unlockedAt: this.record.unlocks[mm],
            xp: Hm ? (0, xm.Z)(Hm) : 0
          }
        }))
      }
      claimWithoutMeta(mm, Hm) {
        const Um = (0, dm.m)(mm);
        return !!(Um && this.isClaimable(mm, 1e3 * Hm) && this.isScopeUnlockable(Um.scope)) && (this.record.claims[mm] = Hm, !0)
      }
      getClaimSteps(mm) {
        const Hm = mm.map((mm => this.Hb.getDefinition(mm))),
          Um = Hm.map((mm => mm ? (0, xm.Z)(mm) : 0));
        let dm = this.getXp();
        for (const xm of Um) dm -= xm;
        let Am = (0, Fm.o)(dm).level;
        return mm.map(((mm, xm) => {
          var Dm;
          dm += Um[xm];
          const Bm = (0, Fm.o)(dm).level,
            Pm = Hm[xm],
            hm = {
              key: mm,
              xp: Pm ? (0, Lm.f)(Pm, 1e3 * (null !== (Dm = this.record.claims[mm]) && void 0 !== Dm ? Dm : 0)) : 0,
              newLevel: Bm > Am ? Bm : null
            };
          return Am = Bm, hm
        }))
      }
      setShowcase(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Um = mm.length <= Dm.f && new Set(mm).size === mm.length && mm.every((mm => this.isUnlocked(mm) && null !== this.Hb.getDefinition(mm) && this.release.isKeyShown(mm)));
        return Um && (this.record.showcase = [...mm], this.record.showcaseChosenAt = Math.max(Hm, this.record.showcaseChosenAt + 1)), Um
      }
      unlockStoredTargets(mm, Hm) {
        const Um = this.Hb.getAchievementSet(mm);
        return Um ? Object.keys(Um.counters).flatMap((mm => "derived" === (0, xm.F)(Um, mm) ? [] : this.unlockReachedTargets(Um, mm, Hm))) : []
      }
      getStoredCounterSet(mm, Hm, Um) {
        const dm = this.Hb.getAchievementSet(mm);
        return dm && Object.hasOwn(dm.counters, Hm) && (0, xm.F)(dm, Hm) === Um ? dm : null
      }
      addToSum(mm, Hm, Um) {
        var xm;
        const Am = this.getStoredCounterSet(mm, Hm, "sum");
        if (!Am || ! function(mm) {
            return Number.isSafeInteger(mm) && mm > 0
          }(Um)) return console.warn(`Ignored achievement increment of ${mm}/${Hm} by ${Um}`), null;
        const Dm = (0, dm.h)(mm, Hm);
        return this.record.counters[Dm] = (null !== (xm = this.record.counters[Dm]) && void 0 !== xm ? xm : 0) + Um, Am
      }
      unlockReachedTargets(mm, Hm, Um) {
        const xm = this.unlockTargetsAt(mm, Hm, this.record.counters[(0, dm.h)(mm.scope, Hm)], Um);
        return xm.length > 0 ? [...xm, ...this.evaluateDerivedUnlocks(Um)] : []
      }
      unlockTargetsAt(mm, Hm, Um, Am) {
        const Dm = [];
        if (!this.isScopeUnlockable(mm.scope)) return Dm;
        for (const Bm of (0, xm.N)(mm, Hm)) {
          const Hm = (0, dm.h)(mm.scope, Bm),
            Pm = mm.achievements[Bm];
          !(0, xm.db)(Pm, 1e3 * Am) && !this.isUnlocked(Hm) && Um >= Pm.progress.target && (this.record.unlocks[Hm] = Am, this.record.showcase = (0, hm.b)(this.Hb, Hm, this.record.showcase), Dm.push(Hm))
        }
        return Dm
      }
    }
    var km = Um(5212);
    const Rm = (0, dm.h)(xm.cb, "modes_played");

    function lm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Am.i,
        Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, km.L)();
      const dm = {
          ...(0, Dm.j)(),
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
        xm = (0, Bm.b)(Hm, mm.releasedScopes),
        Pm = new am(dm, Hm, void 0, xm),
        Lm = {
          ...mm.counters
        };
      for (const [Am, Dm] of Object.entries(Pm.getShownDerivedCounters())) Am !== Rm && (Lm[Am] = Dm);
      const Fm = Pm.getClaimableKeys(Um);
      return {
        hasRecord: mm.hasRecord,
        releasedScopes: mm.releasedScopes,
        shown: xm.shown,
        scopes: [...mm.scopes],
        rewardScopes: [...mm.rewardScopes],
        unlocks: mm.unlocks,
        claims: mm.claims,
        counters: Lm,
        xp: Pm.getXp(),
        level: Pm.getLevel(),
        unclaimed: Fm,
        claimable: Fm.filter((Um => Hm.isClaimableIn(Um, mm.rewardScopes))),
        showcase: xm.shown.getKnownKeys(mm.showcase),
        creatorGames: mm.creatorGames,
        creatorSet: mm.creatorSet,
        companions: mm.companions,
        ...!0 === mm.hidden && {
          hidden: !0
        }
      }
    }
  },
  45238: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      AchievementClientState: () => Nm,
      achievementClientState: () => Mm
    });
    var dm = Um(135),
      xm = Um(17),
      Am = Um(42873),
      Dm = Um(43294),
      Bm = Um(42894),
      Pm = Um(5127),
      Lm = Um(45223),
      Fm = Um(45215),
      hm = Um(45247),
      bm = Um(45255),
      am = Um(45204),
      km = Um(2704),
      Rm = Um(1762),
      lm = Um(1771);
    class Im {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(mm) {
        return this.listeners.add(mm), this.held.length > 0 && queueMicrotask((() => {
          const mm = this.held;
          this.held = [];
          for (const Hm of mm) this.tell(Hm)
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
        for (const Hm of this.listeners) Hm(mm)
      }
    }
    class Nm {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Am.i;
        this.sender = mm, this.Hb = Hm, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Im, this.backfills = new Im, this.claimed = new Im, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(sm())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(mm) {
        return this.listeners.add(mm), this.stopWatchingClaimXp ??= (0, bm.d)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var Hm;
          (this.listeners.delete(mm), 0 === this.listeners.size) && (null === (Hm = this.stopWatchingClaimXp) || void 0 === Hm || Hm.call(this), this.stopWatchingClaimXp = null)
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
        const Hm = this.sender;
        return this.sender = mm, Hm
      }
      applyServerMessage(mm) {
        const Hm = (0, Dm.j)(mm);
        Hm && this.apply(Hm)
      }
      setShowcase(mm) {
        return mm.length <= Bm.f && new Set(mm).size === mm.length && mm.every((mm => Object.hasOwn(this.snapshot.unlocks, mm) && null !== this.snapshot.shown.getDefinition(mm))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...mm]
        }, {
          ...this.snapshot,
          showcase: [...mm]
        })
      }
      claim(mm) {
        const Hm = [...new Set(mm)].filter((mm => this.snapshot.claimable.includes(mm)));
        let Um = !1;
        for (let dm = 0; dm < Hm.length; dm += Dm.b) {
          const mm = Hm.slice(dm, dm + Dm.b);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: mm
            }, this.withClaimed(mm))) break;
          Um = !0
        }
        return Um
      }
      claimAll(mm) {
        const Hm = this.snapshot.claimable.filter((Hm => {
          var Um;
          return null === mm || (null === (Um = (0, Pm.m)(Hm)) || void 0 === Um ? void 0 : Um.scope) === mm
        }));
        return Hm.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: mm
        }, this.withClaimed(Hm))
      }
      sendShown(mm, Hm) {
        const Um = this.snapshot;
        return this.snapshot = Hm, this.notify(), !!this.sender.send(mm) || (this.snapshot === Hm && (this.snapshot = Um, this.notify()), !1)
      }
      apply(mm) {
        switch (mm.achKind) {
          case "snapshot":
            return void this.applySnapshot(mm);
          case "unlock":
            return void this.applyUnlock(mm);
          case "claimed": {
            const Hm = (0, hm.d)(mm);
            return this.markClaimed(Hm.keys), this.claimed.emit(Hm), void xm.l.Oh("achievementsClaimed")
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
            for (const Hm of mm.achKeys) this.announced.add(Hm);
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
        const Hm = !mm;
        if (Hm !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), Hm)
            for (const mm of [this.unlocks, this.backfills, this.claimed]) mm.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...sm(),
            ...Hm ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(mm) {
        var Hm;
        const Um = mm.achCreatorSet;
        for (const dm of this.announced) Object.hasOwn(mm.achUnlocks, dm) || this.announced.delete(dm);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (Hm = mm.achReleasedScopes) && void 0 !== Hm ? Hm : [],
          scopes: mm.achScopes,
          rewardScopes: mm.achRewardScopes,
          unlocks: pm(mm.achUnlocks),
          claims: pm(mm.achClaims),
          counters: pm(mm.achCounters),
          companions: pm(mm.achCompanions),
          showcase: mm.achShowcase,
          creatorGames: mm.achCreatorGames.map((mm => {
            let {
              achScope: Hm,
              achGameName: Um,
              achPlayedAt: dm
            } = mm;
            return {
              scope: Hm,
              name: Um,
              playedAt: dm
            }
          })),
          creatorSet: Um && {
            game: {
              scope: Um.achScope,
              name: Um.achGameName
            },
            achievements: Um.achAchievements.map((mm => {
              let {
                achId: Hm,
                achTitle: Um,
                achDescription: dm,
                achTarget: xm
              } = mm;
              return {
                id: Hm,
                title: Um,
                description: dm,
                ...null === xm ? {} : {
                  target: xm
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(mm) {
        const {
          achKey: Hm
        } = mm;
        if (this.announced.has(Hm)) return;
        this.announced.add(Hm);
        const Um = {
            ...this.snapshot.unlocks,
            [Hm]: mm.achUnlockedAt
          },
          dm = (0, Lm.b)(this.Hb, Hm, this.snapshot.showcase),
          xm = this.withCreatorGameFirst(Hm, mm.achUnlockedAt),
          Am = mm.achWith,
          Dm = null === Am ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [Hm]: Am
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: Um,
          showcase: dm,
          creatorGames: xm,
          companions: Dm
        }), this.notify(), this.unlocks.emit({
          key: Hm,
          unlockedAt: mm.achUnlockedAt,
          companion: Am
        })
      }
      markClaimed(mm) {
        const Hm = this.withClaimed(mm);
        Hm !== this.snapshot && (this.snapshot = Hm, this.notify())
      }
      withClaimed(mm) {
        const Hm = mm.filter((mm => !Object.hasOwn(this.snapshot.claims, mm)));
        if (0 === Hm.length) return this.snapshot;
        const Um = Math.floor(Date.now() / 1e3),
          dm = pm(this.snapshot.claims);
        for (const xm of Hm) dm[xm] = Um;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: dm
        })
      }
      withCreatorGameFirst(mm, Hm) {
        var Um;
        const {
          creatorGames: dm,
          creatorSet: xm
        } = this.snapshot, Am = null === (Um = (0, Pm.m)(mm)) || void 0 === Um ? void 0 : Um.scope;
        if (!xm || Am !== xm.game.scope) return dm;
        const Dm = dm.filter((mm => mm.scope !== Am));
        return [{
          scope: Am,
          name: xm.game.name,
          playedAt: Hm
        }, ...Dm].slice(0, Bm.n)
      }
      buildSnapshot(mm) {
        return (0, am.d)(mm, this.Hb)
      }
      notify() {
        for (const mm of this.listeners) mm()
      }
    }

    function sm() {
      return {
        hasRecord: !1,
        releasedScopes: Fm.c.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, dm.f)(),
        claims: (0, dm.f)(),
        counters: (0, dm.f)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, dm.f)()
      }
    }

    function pm(mm) {
      const Hm = (0, dm.f)();
      for (const Um in mm) Hm[Um] = mm[Um];
      return Hm
    }
    const Mm = new Nm(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, lm.d.subscribe("connectedGameChanged", (() => {
          (0, Rm.b)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(mm) {
        if (null === (0, Rm.b)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, Rm.b)().websocketUrl), this.queued.push(mm);
        try {
          this.flush()
        } catch (Hm) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", Hm), !1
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
          const Hm = this.queued.shift();
          km.gameBridge.send("achievementRequest", Hm), this.sentAtMs.push(mm)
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
  45215: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Fm,
      d: () => Pm,
      h: () => Lm
    });
    var dm = Um(42875),
      xm = Um(5138),
      Am = Um(5127),
      Dm = Um(5132);

    function Bm(mm) {
      return (0, xm.g)() || dm.i.includes(mm)
    }

    function Pm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, xm.g)() || (0, dm.f)(mm, Hm, Um)
    }

    function Lm(mm, Hm) {
      return Hm === Dm.cb || (0, Am.j)(Hm) || ("all" === mm || mm.includes(Hm)) && Bm(Hm)
    }
    const Fm = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, xm.g)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(Fm)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  42411: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      i: () => Rm,
      m: () => km,
      o: () => hm
    });
    var dm = Um(40201);
    const xm = !1,
      Am = 12e3,
      Dm = 101,
      Bm = dm.b,
      Pm = (() => {
        const mm = (Am / 1e3) ** (1 / (Dm - 2)),
          Hm = 1e3 / Bm,
          Um = [0, 0];
        for (let dm = 2; dm <= Dm; dm++) Um.push(Um[dm - 1] + Math.round(Hm * mm ** (dm - 2)) * Bm);
        return Um
      })();

    function Lm(mm) {
      return mm < Dm ? Pm[mm + 1] - Pm[mm] : Am
    }

    function Fm(mm) {
      return mm <= Dm ? Pm[Math.max(mm, 1)] : Pm[Dm] + (mm - Dm) * Am
    }

    function hm(mm) {
      let Hm;
      if (mm >= Pm[Dm]) Hm = Dm + Math.floor((mm - Pm[Dm]) / Am);
      else
        for (Hm = 1; Pm[Hm + 1] <= mm;) Hm++;
      return {
        level: Hm,
        xpIntoLevel: mm - Fm(Hm),
        xpForNextLevel: Lm(Hm)
      }
    }
    const bm = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      am = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function km(mm) {
      return am[function(mm) {
        var Hm;
        return (null !== (Hm = bm.findLast((Hm => {
          let [, Um] = Hm;
          return mm >= Um
        }))) && void 0 !== Hm ? Hm : bm[0])[0]
      }(mm)]
    }
    const Rm = "trophy"
  },
  42894: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Pm,
      f: () => Bm,
      j: () => bm,
      n: () => Lm,
      p: () => am
    });
    var dm = Um(135),
      xm = Um(5127),
      Am = Um(5132),
      Dm = Um(5124);
    const Bm = 3,
      Pm = 64,
      Lm = 20,
      Fm = 64,
      hm = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function bm() {
      return {
        unlocks: (0, dm.f)(),
        claims: (0, dm.f)(),
        counters: (0, dm.f)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, dm.f)(),
        companions: (0, dm.f)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, dm.f)(),
        schema: hm,
        unknownFields: (0, dm.f)()
      }
    }

    function am(mm) {
      const Hm = new Set(mm.filter((mm => {
          var Hm;
          return "string" === typeof mm && (null === (Hm = (0, xm.m)(mm)) || void 0 === Hm ? void 0 : Hm.scope) === Am.cb
        }))),
        Um = Dm.f.filter((mm => Hm.has(mm)));
      return [...new Set([...Um, ...Hm])].slice(0, Fm)
    }
  },
  45209: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Rm
    });
    var dm = Um(135),
      xm = Um(45215),
      Am = Um(5127),
      Dm = Um(42873),
      Bm = Um(5132);

    function Pm(mm) {
      return (0, Bm._)(mm, Number.POSITIVE_INFINITY)
    }

    function Lm(mm) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pm(mm)).reduce(((Hm, Um) => Hm + (0, Bm.Z)(mm.achievements[Um])), 0)
    }

    function Fm(mm, Hm, Um) {
      return Pm(mm).filter((dm => {
        const xm = mm.achievements[dm].progress;
        return (null === xm || void 0 === xm ? void 0 : xm.counter) === Hm && xm.target > Um
      }))
    }

    function hm(mm) {
      const Hm = Hm => (0, xm.d)(mm.scope, Hm),
        Um = Hm => (0, xm.d)(mm.scope, Hm, "counter");
      return Object.keys(mm.achievements).every(Hm) && Object.keys(mm.counters).every(Um) ? mm : {
        ...mm,
        achievements: (0, dm.i)(mm.achievements, Hm),
        counters: (0, dm.i)(mm.counters, Um)
      }
    }
    class bm {
      constructor(mm, Hm) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = mm => (0, Am.j)(mm) || null !== this.shown.getAchievementSet(mm), this.isKeyShown = mm => {
          var Hm;
          const Um = null === (Hm = (0, Am.m)(mm)) || void 0 === Hm ? void 0 : Hm.scope;
          return void 0 !== Um && ((0, Am.j)(Um) || null !== this.shown.getDefinition(mm))
        }, this.isCounterShown = mm => {
          const Hm = (0, Am.m)(mm);
          if (!Hm) return !1;
          if ((0, Am.j)(Hm.scope)) return !0;
          const Um = this.shown.getAchievementSet(Hm.scope);
          return null !== Um && Object.hasOwn(Um.counters, Hm.name)
        };
        const Um = mm.sets.filter((Um => Um !== mm.globalSet && (0, xm.h)(Hm, Um.scope))).map(hm),
          dm = function(mm, Hm) {
            const Um = Hm.reduce(((mm, Hm) => mm + Pm(Hm).length), 0),
              dm = Hm.filter((mm => Pm(mm).length > 0)).length,
              xm = [...Fm(mm, "achievements_unlocked", Um), ...Fm(mm, "games_mastered", dm)],
              Am = Pm(mm).flatMap((Hm => {
                const Um = mm.achievements[Hm].progress;
                return "achievement_xp" === (null === Um || void 0 === Um ? void 0 : Um.counter) ? [{
                  id: Hm,
                  target: Um.target
                }] : []
              })).sort(((mm, Hm) => mm.target - Hm.target)),
              Dm = Pm(mm).filter((mm => !xm.includes(mm) && !Am.some((Hm => Hm.id === mm))));
            let hm = Lm(mm, Dm) + Hm.reduce(((mm, Hm) => mm + Lm(Hm)), 0),
              bm = 0;
            for (; bm < Am.length && Am[bm].target <= hm;) hm += (0, Bm.Z)(mm.achievements[Am[bm].id]), bm++;
            if (xm.push(...Am.slice(bm).map((mm => mm.id))), 0 === xm.length) return mm;
            const am = {
              ...mm.achievements
            };
            for (const Bm of xm) delete am[Bm];
            return {
              ...mm,
              achievements: am
            }
          }(hm(mm.globalSet), Um),
          bm = [dm, ...Um],
          am = bm.length === mm.sets.length && bm.every((Hm => mm.sets.includes(Hm)));
        this.shown = am ? mm : new Dm.e(bm), this.scopes = bm.map((mm => {
          let {
            scope: Hm
          } = mm;
          return Hm
        }))
      }
    }
    const am = new WeakMap,
      km = 16;

    function Rm(mm, Hm) {
      const Um = "all" === Hm ? "*" : [...Hm].sort().join(",");
      let dm = am.get(mm);
      dm || (dm = new Map, am.set(mm, dm));
      let xm = dm.get(Um);
      return xm || (dm.size >= km && dm.clear(), xm = new bm(mm, Hm), dm.set(Um, xm)), xm
    }
  },
  45223: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Bm
    });
    var dm = Um(5127),
      xm = Um(5132);

    function Am(mm, Hm) {
      var Um, Am;
      const Dm = (0, dm.m)(Hm),
        Bm = Dm && mm.getAchievementSet(Dm.scope),
        Pm = null === (Um = mm.getDefinition(Hm)) || void 0 === Um || null === (Am = Um.progress) || void 0 === Am ? void 0 : Am.counter;
      return Bm && void 0 !== Pm ? (0, xm.X)(Bm, Pm).map((mm => (0, dm.h)(Bm.scope, mm))) : []
    }

    function Dm(mm, Hm, Um) {
      const dm = mm.indexOf(Hm);
      return dm >= 0 && dm < mm.indexOf(Um) ? Um : Hm
    }

    function Bm(mm, Hm, Um) {
      const dm = Am(mm, Hm),
        xm = Um.map((mm => Dm(dm, mm, Hm)));
      return [...new Set(xm)]
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);