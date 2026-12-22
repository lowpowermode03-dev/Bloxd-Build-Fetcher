export const id = 308;
export const ids = [308];
export const modules = {
  44430: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Hk
    });
    var Qk = Gk(41936),
      hk = Gk(2598),
      ck = Gk(5201);
    const xk = 1e3;

    function Hk(kk) {
      let mk;
      const Gk = () => {
          clearTimeout(mk);
          const kk = (0, ck.z)(),
            Gk = (0, Qk.i)(kk);
          null !== Gk && (mk = setTimeout(Hk, Math.min(Gk - kk + xk, hk.c)))
        },
        Hk = () => {
          kk(), Gk()
        },
        Jk = (0, ck.p)(Hk);
      return Gk(), () => {
        clearTimeout(mk), Jk()
      }
    }
  },
  44426: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      g: () => xk,
      h: () => hk
    });
    var Qk = Gk(41512);

    function hk(kk) {
      const mk = new Map;
      for (const Qk of kk) {
        var Gk;
        if (Qk) mk.set(Qk.currency, (null !== (Gk = mk.get(Qk.currency)) && void 0 !== Gk ? Gk : 0) + Qk.amount)
      }
      return [...mk].map((kk => {
        let [mk, Gk] = kk;
        return {
          currency: mk,
          amount: Gk
        }
      }))
    }

    function ck(kk) {
      let mk = 0;
      for (const Gk of kk.achClaims) mk += Gk.achXp;
      return {
        keys: kk.achClaims.map((kk => {
          let {
            achKey: mk
          } = kk;
          return mk
        })),
        xp: mk,
        rewards: hk(kk.achClaims.map((kk => {
          let {
            achReward: mk
          } = kk;
          return mk && {
            currency: mk.achCurrency,
            amount: mk.achAmount
          }
        }))),
        newLevel: Qk.c ? kk.achNewLevel : null
      }
    }

    function xk(kk, mk) {
      const Gk = [kk.newLevel, mk.newLevel].filter((kk => null !== kk));
      return {
        keys: [...kk.keys, ...mk.keys],
        xp: kk.xp + mk.xp,
        rewards: hk([...kk.rewards, ...mk.rewards]),
        newLevel: 0 === Gk.length ? null : Math.max(...Gk)
      }
    }
  },
  44390: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Uk
    });
    var Qk = Gk(4454),
      hk = Gk(4458),
      ck = Gk(41925),
      xk = Gk(41946),
      Hk = Gk(44395),
      Jk = Gk(39283),
      dk = Gk(41936),
      Zk = Gk(41512),
      jk = Gk(44409),
      Mk = Gk(4450);
    class nk {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Hk.e)(mk, "all");
        this.record = kk, this.Oj = mk, this.isScopeUnlockable = Gk, this.releaseNow = Qk
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(kk) {
        return Object.hasOwn(this.record.unlocks, kk)
      }
      isClaimed(kk) {
        return Object.hasOwn(this.record.claims, kk)
      }
      isUnclaimed(kk) {
        return this.isUnlocked(kk) && !this.isClaimed(kk) && null !== this.Oj.getDefinition(kk) && this.release.isKeyShown(kk)
      }
      isClaimable(kk, mk) {
        return this.isUnclaimed(kk) && this.Oj.givesClaimAt(kk, mk)
      }
      getUnclaimedKeys() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((mk => {
          var Gk;
          return this.isUnclaimed(mk) && (null === kk || (null === (Gk = (0, Qk.j)(mk)) || void 0 === Gk ? void 0 : Gk.scope) === kk)
        })).sort(((kk, mk) => this.record.unlocks[kk] - this.record.unlocks[mk]))
      }
      getClaimableKeys(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(mk).filter((mk => this.Oj.givesClaimAt(mk, kk)))
      }
      getCounter(kk, mk) {
        var Gk;
        return kk === hk.cb && hk.x.includes(mk) ? this.getDerivedCounters()[mk] : null !== (Gk = this.record.counters[(0, Qk.g)(kk, mk)]) && void 0 !== Gk ? Gk : 0
      }
      getDerivedCounters() {
        const {
          shown: kk
        } = this.release;
        let mk = 0;
        for (const Qk in this.record.unlocks) !Qk.startsWith(`${hk.cb}/`) && kk.getDefinition(Qk) && mk++;
        const Gk = kk.sets.filter((mk => mk !== kk.globalSet && this.isSetMastered(mk))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: mk,
          achievement_xp: this.getAchievementXp(),
          games_mastered: Gk
        }
      }
      getShownDerivedCounters() {
        const kk = this.getDerivedCounters(),
          mk = {};
        for (const Gk of hk.x) {
          const ck = (0, Qk.g)(hk.cb, Gk);
          this.release.isCounterShown(ck) && (mk[ck] = kk[Gk])
        }
        return mk
      }
      getAchievementXp() {
        let kk = 0;
        for (const mk in this.record.claims) {
          const Gk = this.Oj.getDefinition(mk);
          Gk && this.isUnlocked(mk) && (kk += (0, hk.Y)(Gk))
        }
        return kk
      }
      getPlayXp() {
        var kk;
        return Math.floor(null !== (kk = this.record.counters[Qk.e]) && void 0 !== kk ? kk : 0) * Jk.b
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, Zk.g)(this.getXp())
      }
      isSetMastered(kk) {
        const mk = (0, hk.$)(kk);
        return (0, hk.$)(kk, Number.POSITIVE_INFINITY).length > 0 && mk.length > 0 && mk.every((mk => this.isUnlocked((0, Qk.g)(kk.scope, mk))))
      }
      applyIncrement(kk, mk, Gk, Qk) {
        const hk = this.addToSum(kk, mk, Gk);
        return hk ? this.unlockReachedTargets(hk, mk, Qk) : []
      }
      unlockCounterTargets(kk, mk, Gk) {
        const Qk = this.getStoredCounterSet(kk, mk, "sum");
        return Qk ? this.unlockReachedTargets(Qk, mk, Gk) : []
      }
      applyMax(kk, mk, Gk, Qk) {
        return this.raiseCounter(this.getStoredCounterSet(kk, mk, "max"), kk, mk, Gk, Qk)
      }
      seedCounter(kk, mk, Gk, Qk) {
        var hk;
        return this.raiseCounter(null !== (hk = this.getStoredCounterSet(kk, mk, "sum")) && void 0 !== hk ? hk : this.getStoredCounterSet(kk, mk, "max"), kk, mk, Gk, Qk)
      }
      raiseCounter(kk, mk, Gk, hk, ck) {
        var xk;
        if (!kk || !(Number.isSafeInteger(hk) && hk >= 0)) return console.warn(`Ignored achievement counter ${mk}/${Gk} raised to ${hk}`), [];
        const Hk = (0, Qk.g)(mk, Gk);
        return hk <= (null !== (xk = this.record.counters[Hk]) && void 0 !== xk ? xk : 0) ? [] : (this.record.counters[Hk] = hk, this.unlockReachedTargets(kk, Gk, ck))
      }
      unlock(kk, mk, Gk) {
        return this.unlockWithoutMeta(kk, mk, Gk) ? [(0, Qk.g)(kk, mk), ...this.evaluateDerivedUnlocks(Gk)] : []
      }
      unlockWithoutMeta(kk, mk, Gk) {
        const ck = (0, Qk.g)(kk, mk),
          xk = this.Oj.getDefinition(ck);
        return !xk || xk.progress || (0, hk.fb)(xk, 1e3 * Gk) ? (console.warn(`Ignored direct unlock of achievement ${ck}`), !1) : !(this.isUnlocked(ck) || !this.isScopeUnlockable(kk)) && (this.record.unlocks[ck] = Gk, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: kk
        } = this.record, mk = Mk.c.filter((mk => this.isUnlocked(mk) && !kk.includes(mk)));
        return this.record.announcedOutOfGame = (0, xk.s)([...kk, ...mk]), mk
      }
      markModePlayed(kk, mk) {
        const Gk = this.Oj.getModeKey(kk);
        return !this.record.modesPlayed.includes(Gk) && this.record.modesPlayed.length < xk.e && this.record.modesPlayed.push(Gk), this.evaluateDerivedUnlocks(mk)
      }
      evaluateDerivedUnlocks(kk) {
        const mk = this.release.shown.globalSet,
          Gk = [];
        let Qk;
        do {
          Qk = Gk.length;
          const ck = this.getDerivedCounters();
          for (const Qk of hk.x) Object.hasOwn(mk.counters, Qk) && Gk.push(...this.unlockTargetsAt(mk, Qk, ck[Qk], kk))
        } while (Gk.length > Qk);
        return Gk
      }
      getUnlockSteps(kk) {
        return kk.map((kk => {
          const mk = this.Oj.getDefinition(kk);
          return {
            key: kk,
            unlockedAt: this.record.unlocks[kk],
            xp: mk ? (0, hk.Y)(mk) : 0
          }
        }))
      }
      claimWithoutMeta(kk, mk) {
        const Gk = (0, Qk.j)(kk);
        return !!(Gk && this.isClaimable(kk, 1e3 * mk) && this.isScopeUnlockable(Gk.scope)) && (this.record.claims[kk] = mk, !0)
      }
      getClaimSteps(kk) {
        const mk = kk.map((kk => this.Oj.getDefinition(kk))),
          Gk = mk.map((kk => kk ? (0, hk.Y)(kk) : 0));
        let Qk = this.getXp();
        for (const hk of Gk) Qk -= hk;
        let ck = (0, Zk.g)(Qk).level;
        return kk.map(((kk, hk) => {
          var xk;
          Qk += Gk[hk];
          const Hk = (0, Zk.g)(Qk).level,
            Jk = mk[hk],
            jk = {
              key: kk,
              xp: Jk ? (0, dk.f)(Jk, 1e3 * (null !== (xk = this.record.claims[kk]) && void 0 !== xk ? xk : 0)) : 0,
              newLevel: Hk > ck ? Hk : null
            };
          return ck = Hk, jk
        }))
      }
      setShowcase(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Gk = kk.length <= xk.h && new Set(kk).size === kk.length && kk.every((kk => this.isUnlocked(kk) && null !== this.Oj.getDefinition(kk) && this.release.isKeyShown(kk)));
        return Gk && (this.record.showcase = [...kk], this.record.showcaseChosenAt = Math.max(mk, this.record.showcaseChosenAt + 1)), Gk
      }
      unlockStoredTargets(kk, mk) {
        const Gk = this.Oj.getAchievementSet(kk);
        return Gk ? Object.keys(Gk.counters).flatMap((kk => "derived" === (0, hk.B)(Gk, kk) ? [] : this.unlockReachedTargets(Gk, kk, mk))) : []
      }
      getStoredCounterSet(kk, mk, Gk) {
        const Qk = this.Oj.getAchievementSet(kk);
        return Qk && Object.hasOwn(Qk.counters, mk) && (0, hk.B)(Qk, mk) === Gk ? Qk : null
      }
      addToSum(kk, mk, Gk) {
        var hk;
        const ck = this.getStoredCounterSet(kk, mk, "sum");
        if (!ck || !(Number.isSafeInteger(Gk) && Gk > 0)) return console.warn(`Ignored achievement increment of ${kk}/${mk} by ${Gk}`), null;
        const xk = (0, Qk.g)(kk, mk);
        return this.record.counters[xk] = (null !== (hk = this.record.counters[xk]) && void 0 !== hk ? hk : 0) + Gk, ck
      }
      unlockReachedTargets(kk, mk, Gk) {
        const hk = this.unlockTargetsAt(kk, mk, this.record.counters[(0, Qk.g)(kk.scope, mk)], Gk);
        return hk.length > 0 ? [...hk, ...this.evaluateDerivedUnlocks(Gk)] : []
      }
      unlockTargetsAt(kk, mk, Gk, ck) {
        const xk = [];
        if (!this.isScopeUnlockable(kk.scope)) return xk;
        for (const Hk of (0, hk.J)(kk, mk)) {
          const mk = (0, Qk.g)(kk.scope, Hk),
            Jk = kk.achievements[Hk];
          !(0, hk.fb)(Jk, 1e3 * ck) && !this.isUnlocked(mk) && Gk >= Jk.progress.target && (this.record.unlocks[mk] = ck, this.record.showcase = (0, jk.e)(this.Oj, mk, this.record.showcase), xk.push(mk))
        }
        return xk
      }
    }
    var ek = Gk(5201);
    const Xk = (0, Qk.g)(hk.cb, "modes_played");

    function Uk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ck.d,
        Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, ek.z)();
      const Qk = {
          ...(0, xk.k)(),
          unlocks: {
            ...kk.unlocks
          },
          claims: {
            ...kk.claims
          },
          counters: {
            ...kk.counters
          }
        },
        hk = (0, Hk.e)(mk, kk.releasedScopes),
        Jk = new nk(Qk, mk, void 0, hk),
        dk = {
          ...kk.counters
        };
      for (const [ck, xk] of Object.entries(Jk.getShownDerivedCounters())) ck !== Xk && (dk[ck] = xk);
      const Zk = Jk.getClaimableKeys(Gk);
      return {
        hasRecord: kk.hasRecord,
        releasedScopes: kk.releasedScopes,
        shown: hk.shown,
        scopes: [...kk.scopes],
        rewardScopes: [...kk.rewardScopes],
        unlocks: kk.unlocks,
        claims: kk.claims,
        counters: dk,
        xp: Jk.getXp(),
        level: Jk.getLevel(),
        unclaimed: Zk,
        claimable: Zk.filter((Gk => mk.isClaimableIn(Gk, kk.rewardScopes))),
        showcase: hk.shown.getKnownKeys(kk.showcase),
        creatorGames: kk.creatorGames,
        creatorSet: kk.creatorSet,
        companions: kk.companions,
        ...!0 === kk.hidden && {
          hidden: !0
        }
      }
    }
  },
  44422: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      AchievementClientState: () => lk,
      achievementClientState: () => Ck
    });
    var Qk = Gk(151),
      hk = Gk(27),
      ck = Gk(41925),
      xk = Gk(42511),
      Hk = Gk(41946),
      Jk = Gk(4454),
      dk = Gk(44409),
      Zk = Gk(44400),
      jk = Gk(44426),
      Mk = Gk(44430),
      nk = Gk(44390),
      ek = Gk(2579),
      Xk = Gk(1724),
      Uk = Gk(1739);
    class gk {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(kk) {
        return this.listeners.add(kk), this.held.length > 0 && queueMicrotask((() => {
          const kk = this.held;
          this.held = [];
          for (const mk of kk) this.tell(mk)
        })), () => {
          this.listeners.delete(kk)
        }
      }
      emit(kk) {
        0 === this.listeners.size ? this.held.push(kk) : this.tell(kk)
      }
      dropHeld() {
        this.held = []
      }
      tell(kk) {
        for (const mk of this.listeners) mk(kk)
      }
    }
    class lk {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ck.d;
        this.sender = kk, this.Oj = mk, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new gk, this.backfills = new gk, this.claimed = new gk, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(pk())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(kk) {
        return this.listeners.add(kk), this.stopWatchingClaimXp ??= (0, Mk.d)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var mk;
          (this.listeners.delete(kk), 0 === this.listeners.size) && (null === (mk = this.stopWatchingClaimXp) || void 0 === mk || mk.call(this), this.stopWatchingClaimXp = null)
        }
      }
      onUnlock(kk) {
        return this.unlocks.subscribe(kk)
      }
      onBackfill(kk) {
        return this.backfills.subscribe(kk)
      }
      onClaimed(kk) {
        return this.claimed.subscribe(kk)
      }
      setRequestSender(kk) {
        const mk = this.sender;
        return this.sender = kk, mk
      }
      applyServerMessage(kk) {
        const mk = (0, xk.i)(kk);
        mk && this.apply(mk)
      }
      setShowcase(kk) {
        return kk.length <= Hk.h && new Set(kk).size === kk.length && kk.every((kk => Object.hasOwn(this.snapshot.unlocks, kk) && null !== this.snapshot.shown.getDefinition(kk))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...kk]
        }, {
          ...this.snapshot,
          showcase: [...kk]
        })
      }
      claim(kk) {
        const mk = [...new Set(kk)].filter((kk => this.snapshot.claimable.includes(kk)));
        let Gk = !1;
        for (let Qk = 0; Qk < mk.length; Qk += xk.d) {
          const kk = mk.slice(Qk, Qk + xk.d);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: kk
            }, this.withClaimed(kk))) break;
          Gk = !0
        }
        return Gk
      }
      claimAll(kk) {
        const mk = this.snapshot.claimable.filter((mk => {
          var Gk;
          return null === kk || (null === (Gk = (0, Jk.j)(mk)) || void 0 === Gk ? void 0 : Gk.scope) === kk
        }));
        return mk.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: kk
        }, this.withClaimed(mk))
      }
      sendShown(kk, mk) {
        const Gk = this.snapshot;
        return this.snapshot = mk, this.notify(), !!this.sender.send(kk) || (this.snapshot === mk && (this.snapshot = Gk, this.notify()), !1)
      }
      apply(kk) {
        switch (kk.achKind) {
          case "snapshot":
            return void this.applySnapshot(kk);
          case "unlock":
            return void this.applyUnlock(kk);
          case "claimed": {
            const mk = (0, jk.c)(kk);
            return this.markClaimed(mk.keys), this.claimed.emit(mk), void hk.l.Ij("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...kk.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const mk of kk.achKeys) this.announced.add(mk);
            return void this.backfills.emit({
              scope: kk.achScope,
              keys: kk.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(kk.achShown)
        }
      }
      applyShown(kk) {
        const mk = !kk;
        if (mk !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), mk)
            for (const kk of [this.unlocks, this.backfills, this.claimed]) kk.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...pk(),
            ...mk ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(kk) {
        var mk;
        const Gk = kk.achCreatorSet;
        for (const Qk of this.announced) Object.hasOwn(kk.achUnlocks, Qk) || this.announced.delete(Qk);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (mk = kk.achReleasedScopes) && void 0 !== mk ? mk : [],
          scopes: kk.achScopes,
          rewardScopes: kk.achRewardScopes,
          unlocks: qk(kk.achUnlocks),
          claims: qk(kk.achClaims),
          counters: qk(kk.achCounters),
          companions: qk(kk.achCompanions),
          showcase: kk.achShowcase,
          creatorGames: kk.achCreatorGames.map((kk => {
            let {
              achScope: mk,
              achGameName: Gk,
              achPlayedAt: Qk
            } = kk;
            return {
              scope: mk,
              name: Gk,
              playedAt: Qk
            }
          })),
          creatorSet: Gk && {
            game: {
              scope: Gk.achScope,
              name: Gk.achGameName
            },
            achievements: Gk.achAchievements.map((kk => {
              let {
                achId: mk,
                achTitle: Gk,
                achDescription: Qk,
                achTarget: hk
              } = kk;
              return {
                id: mk,
                title: Gk,
                description: Qk,
                ...null === hk ? {} : {
                  target: hk
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(kk) {
        const {
          achKey: mk
        } = kk;
        if (this.announced.has(mk)) return;
        this.announced.add(mk);
        const Gk = {
            ...this.snapshot.unlocks,
            [mk]: kk.achUnlockedAt
          },
          Qk = (0, dk.e)(this.Oj, mk, this.snapshot.showcase),
          hk = this.withCreatorGameFirst(mk, kk.achUnlockedAt),
          ck = kk.achWith,
          xk = null === ck ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [mk]: ck
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: Gk,
          showcase: Qk,
          creatorGames: hk,
          companions: xk
        }), this.notify(), this.unlocks.emit({
          key: mk,
          unlockedAt: kk.achUnlockedAt,
          companion: ck
        })
      }
      markClaimed(kk) {
        const mk = this.withClaimed(kk);
        mk !== this.snapshot && (this.snapshot = mk, this.notify())
      }
      withClaimed(kk) {
        const mk = kk.filter((kk => !Object.hasOwn(this.snapshot.claims, kk)));
        if (0 === mk.length) return this.snapshot;
        const Gk = Math.floor(Date.now() / 1e3),
          Qk = qk(this.snapshot.claims);
        for (const hk of mk) Qk[hk] = Gk;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: Qk
        })
      }
      withCreatorGameFirst(kk, mk) {
        var Gk;
        const {
          creatorGames: Qk,
          creatorSet: hk
        } = this.snapshot, ck = null === (Gk = (0, Jk.j)(kk)) || void 0 === Gk ? void 0 : Gk.scope;
        if (!hk || ck !== hk.game.scope) return Qk;
        const xk = Qk.filter((kk => kk.scope !== ck));
        return [{
          scope: ck,
          name: hk.game.name,
          playedAt: mk
        }, ...xk].slice(0, Hk.o)
      }
      buildSnapshot(kk) {
        return (0, nk.d)(kk, this.Oj)
      }
      notify() {
        for (const kk of this.listeners) kk()
      }
    }

    function pk() {
      return {
        hasRecord: !1,
        releasedScopes: Zk.b.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, Qk.l)(),
        claims: (0, Qk.l)(),
        counters: (0, Qk.l)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, Qk.l)()
      }
    }

    function qk(kk) {
      const mk = (0, Qk.l)();
      for (const Gk in kk) mk[Gk] = kk[Gk];
      return mk
    }
    const Ck = new lk(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, Uk.b.subscribe("connectedGameChanged", (() => {
          (0, Xk.c)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(kk) {
        if (null === (0, Xk.c)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, Xk.c)().websocketUrl), this.queued.push(kk);
        try {
          this.flush()
        } catch (mk) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", mk), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const kk = Date.now();
        for (; this.sentAtMs.length > 0 && kk - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const mk = this.queued.shift();
          ek.gameBridge.send("achievementRequest", mk), this.sentAtMs.push(kk)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (kk) {
            this.dropQueued(), console.warn("Dropped achievement requests", kk)
          }
        }), this.sentAtMs[0] + 1e4 - kk))
      }
    })
  },
  44400: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Zk,
      f: () => Jk,
      g: () => dk
    });
    var Qk = Gk(41931),
      hk = Gk(4466),
      ck = Gk(4454),
      xk = Gk(4458);

    function Hk(kk) {
      return (0, hk.g)() || Qk.h.includes(kk)
    }

    function Jk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, hk.g)() || (0, Qk.f)(kk, mk, Gk)
    }

    function dk(kk, mk) {
      return mk === xk.cb || (0, ck.h)(mk) || ("all" === kk || kk.includes(mk)) && Hk(mk)
    }
    const Zk = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, hk.g)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(Zk)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  41512: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk,
      d: () => Xk,
      f: () => ek,
      g: () => jk
    });
    var Qk = Gk(39283);
    const hk = !1,
      ck = 12e3,
      xk = 101,
      Hk = Qk.b,
      Jk = (() => {
        const kk = (ck / 1e3) ** (1 / (xk - 2)),
          mk = 1e3 / Hk,
          Gk = [0, 0];
        for (let Qk = 2; Qk <= xk; Qk++) Gk.push(Gk[Qk - 1] + Math.round(mk * kk ** (Qk - 2)) * Hk);
        return Gk
      })();

    function dk(kk) {
      return kk < xk ? Jk[kk + 1] - Jk[kk] : ck
    }

    function Zk(kk) {
      return kk <= xk ? Jk[Math.max(kk, 1)] : Jk[xk] + (kk - xk) * ck
    }

    function jk(kk) {
      let mk;
      if (kk >= Jk[xk]) mk = xk + Math.floor((kk - Jk[xk]) / ck);
      else
        for (mk = 1; Jk[mk + 1] <= kk;) mk++;
      return {
        level: mk,
        xpIntoLevel: kk - Zk(mk),
        xpForNextLevel: dk(mk)
      }
    }
    const Mk = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      nk = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function ek(kk) {
      return nk[function(kk) {
        var mk;
        return (null !== (mk = Mk.findLast((mk => {
          let [, Gk] = mk;
          return kk >= Gk
        }))) && void 0 !== mk ? mk : Mk[0])[0]
      }(kk)]
    }
    const Xk = "trophy"
  },
  41946: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Jk,
      h: () => Hk,
      k: () => Mk,
      o: () => dk,
      s: () => nk
    });
    var Qk = Gk(151),
      hk = Gk(4454),
      ck = Gk(4458),
      xk = Gk(4450);
    const Hk = 3,
      Jk = 64,
      dk = 20,
      Zk = 64,
      jk = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function Mk() {
      return {
        unlocks: (0, Qk.l)(),
        claims: (0, Qk.l)(),
        counters: (0, Qk.l)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, Qk.l)(),
        companions: (0, Qk.l)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, Qk.l)(),
        schema: jk,
        unknownFields: (0, Qk.l)()
      }
    }

    function nk(kk) {
      const mk = new Set(kk.filter((kk => {
          var mk;
          return "string" === typeof kk && (null === (mk = (0, hk.j)(kk)) || void 0 === mk ? void 0 : mk.scope) === ck.cb
        }))),
        Gk = xk.c.filter((kk => mk.has(kk)));
      return [...new Set([...Gk, ...mk])].slice(0, Zk)
    }
  },
  44395: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Xk
    });
    var Qk = Gk(151),
      hk = Gk(44400),
      ck = Gk(4454),
      xk = Gk(41925),
      Hk = Gk(4458);

    function Jk(kk) {
      return (0, Hk.$)(kk, Number.POSITIVE_INFINITY)
    }

    function dk(kk) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jk(kk)).reduce(((mk, Gk) => mk + (0, Hk.Y)(kk.achievements[Gk])), 0)
    }

    function Zk(kk, mk, Gk) {
      return Jk(kk).filter((Qk => {
        const hk = kk.achievements[Qk].progress;
        return (null === hk || void 0 === hk ? void 0 : hk.counter) === mk && hk.target > Gk
      }))
    }

    function jk(kk) {
      const mk = mk => (0, hk.f)(kk.scope, mk),
        Gk = mk => (0, hk.f)(kk.scope, mk, "counter");
      return Object.keys(kk.achievements).every(mk) && Object.keys(kk.counters).every(Gk) ? kk : {
        ...kk,
        achievements: (0, Qk.p)(kk.achievements, mk),
        counters: (0, Qk.p)(kk.counters, Gk)
      }
    }
    class Mk {
      constructor(kk, mk) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = kk => (0, ck.h)(kk) || null !== this.shown.getAchievementSet(kk), this.isKeyShown = kk => {
          var mk;
          const Gk = null === (mk = (0, ck.j)(kk)) || void 0 === mk ? void 0 : mk.scope;
          return void 0 !== Gk && ((0, ck.h)(Gk) || null !== this.shown.getDefinition(kk))
        }, this.isCounterShown = kk => {
          const mk = (0, ck.j)(kk);
          if (!mk) return !1;
          if ((0, ck.h)(mk.scope)) return !0;
          const Gk = this.shown.getAchievementSet(mk.scope);
          return null !== Gk && Object.hasOwn(Gk.counters, mk.name)
        };
        const Gk = kk.sets.filter((Gk => Gk !== kk.globalSet && (0, hk.g)(mk, Gk.scope))).map(jk),
          Qk = function(kk, mk) {
            const Gk = mk.reduce(((kk, mk) => kk + Jk(mk).length), 0),
              Qk = mk.filter((kk => Jk(kk).length > 0)).length,
              hk = [...Zk(kk, "achievements_unlocked", Gk), ...Zk(kk, "games_mastered", Qk)],
              ck = Jk(kk).flatMap((mk => {
                const Gk = kk.achievements[mk].progress;
                return "achievement_xp" === (null === Gk || void 0 === Gk ? void 0 : Gk.counter) ? [{
                  id: mk,
                  target: Gk.target
                }] : []
              })).sort(((kk, mk) => kk.target - mk.target)),
              xk = Jk(kk).filter((kk => !hk.includes(kk) && !ck.some((mk => mk.id === kk))));
            let jk = dk(kk, xk) + mk.reduce(((kk, mk) => kk + dk(mk)), 0),
              Mk = 0;
            for (; Mk < ck.length && ck[Mk].target <= jk;) jk += (0, Hk.Y)(kk.achievements[ck[Mk].id]), Mk++;
            if (hk.push(...ck.slice(Mk).map((kk => kk.id))), 0 === hk.length) return kk;
            const nk = {
              ...kk.achievements
            };
            for (const Hk of hk) delete nk[Hk];
            return {
              ...kk,
              achievements: nk
            }
          }(jk(kk.globalSet), Gk),
          Mk = [Qk, ...Gk],
          nk = Mk.length === kk.sets.length && Mk.every((mk => kk.sets.includes(mk)));
        this.shown = nk ? kk : new xk.c(Mk), this.scopes = Mk.map((kk => {
          let {
            scope: mk
          } = kk;
          return mk
        }))
      }
    }
    const nk = new WeakMap,
      ek = 16;

    function Xk(kk, mk) {
      const Gk = "all" === mk ? "*" : [...mk].sort().join(",");
      let Qk = nk.get(kk);
      Qk || (Qk = new Map, nk.set(kk, Qk));
      let hk = Qk.get(Gk);
      return hk || (Qk.size >= ek && Qk.clear(), hk = new Mk(kk, mk), Qk.set(Gk, hk)), hk
    }
  },
  44409: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk
    });
    var Qk = Gk(4454),
      hk = Gk(4458);

    function ck(kk, mk) {
      var Gk, ck;
      const xk = (0, Qk.j)(mk),
        Hk = xk && kk.getAchievementSet(xk.scope),
        Jk = null === (Gk = kk.getDefinition(mk)) || void 0 === Gk || null === (ck = Gk.progress) || void 0 === ck ? void 0 : ck.counter;
      return Hk && void 0 !== Jk ? (0, hk.U)(Hk, Jk).map((kk => (0, Qk.g)(Hk.scope, kk))) : []
    }

    function xk(kk, mk, Gk) {
      const Qk = kk.indexOf(mk);
      return Qk >= 0 && Qk < kk.indexOf(Gk) ? Gk : mk
    }

    function Hk(kk, mk, Gk) {
      const Qk = ck(kk, mk),
        hk = Gk.map((kk => xk(Qk, kk, mk)));
      return [...new Set(hk)]
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);