export const id = 309;
export const ids = [309];
export const modules = {
  44439: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt
    });
    var kt = Bt(42134),
      St = Bt(2591),
      Nt = Bt(5331);
    const gt = 1e3;

    function Lt(tt) {
      let rt;
      const Bt = () => {
          clearTimeout(rt);
          const tt = (0, Nt.w)(),
            Bt = (0, kt.h)(tt);
          null !== Bt && (rt = setTimeout(Lt, Math.min(Bt - tt + gt, St.e)))
        },
        Lt = () => {
          tt(), Bt()
        },
        Yt = (0, Nt.n)(Lt);
      return Bt(), () => {
        clearTimeout(rt), Yt()
      }
    }
  },
  44436: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      g: () => gt,
      k: () => St
    });
    var kt = Bt(41701);

    function St(tt) {
      const rt = new Map;
      for (const kt of tt) {
        var Bt;
        if (kt) rt.set(kt.currency, (null !== (Bt = rt.get(kt.currency)) && void 0 !== Bt ? Bt : 0) + kt.amount)
      }
      return [...rt].map((tt => {
        let [rt, Bt] = tt;
        return {
          currency: rt,
          amount: Bt
        }
      }))
    }

    function Nt(tt) {
      let rt = 0;
      for (const Bt of tt.achClaims) rt += Bt.achXp;
      return {
        keys: tt.achClaims.map((tt => {
          let {
            achKey: rt
          } = tt;
          return rt
        })),
        xp: rt,
        rewards: St(tt.achClaims.map((tt => {
          let {
            achReward: rt
          } = tt;
          return rt && {
            currency: rt.achCurrency,
            amount: rt.achAmount
          }
        }))),
        newLevel: kt.b ? tt.achNewLevel : null
      }
    }

    function gt(tt, rt) {
      const Bt = [tt.newLevel, rt.newLevel].filter((tt => null !== tt));
      return {
        keys: [...tt.keys, ...rt.keys],
        xp: tt.xp + rt.xp,
        rewards: St([...tt.rewards, ...rt.rewards]),
        newLevel: 0 === Bt.length ? null : Math.max(...Bt)
      }
    }
  },
  44406: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Wt
    });
    var kt = Bt(4607),
      St = Bt(4610),
      Nt = Bt(42123),
      gt = Bt(42143),
      Lt = Bt(44411),
      Yt = Bt(39491),
      Dt = Bt(42134),
      dt = Bt(41701),
      xt = Bt(44418),
      nt = Bt(4603);
    class Ut {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Lt.c)(rt, "all");
        this.record = tt, this.qx = rt, this.isScopeUnlockable = Bt, this.releaseNow = kt
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(tt) {
        return Object.hasOwn(this.record.unlocks, tt)
      }
      isClaimed(tt) {
        return Object.hasOwn(this.record.claims, tt)
      }
      isUnclaimed(tt) {
        return this.isUnlocked(tt) && !this.isClaimed(tt) && null !== this.qx.getDefinition(tt) && this.release.isKeyShown(tt)
      }
      isClaimable(tt, rt) {
        return this.isUnclaimed(tt) && this.qx.givesClaimAt(tt, rt)
      }
      getUnclaimedKeys() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((rt => {
          var Bt;
          return this.isUnclaimed(rt) && (null === tt || (null === (Bt = (0, kt.l)(rt)) || void 0 === Bt ? void 0 : Bt.scope) === tt)
        })).sort(((tt, rt) => this.record.unlocks[tt] - this.record.unlocks[rt]))
      }
      getClaimableKeys(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(rt).filter((rt => this.qx.givesClaimAt(rt, tt)))
      }
      getCounter(tt, rt) {
        var Bt;
        return tt === St.db && St.t.includes(rt) ? this.getDerivedCounters()[rt] : null !== (Bt = this.record.counters[(0, kt.f)(tt, rt)]) && void 0 !== Bt ? Bt : 0
      }
      getDerivedCounters() {
        const {
          shown: tt
        } = this.release;
        let rt = 0;
        for (const kt in this.record.unlocks) !kt.startsWith(`${St.db}/`) && tt.getDefinition(kt) && rt++;
        const Bt = tt.sets.filter((rt => rt !== tt.globalSet && this.isSetMastered(rt))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: rt,
          achievement_xp: this.getAchievementXp(),
          games_mastered: Bt
        }
      }
      getShownDerivedCounters() {
        const tt = this.getDerivedCounters(),
          rt = {};
        for (const Bt of St.t) {
          const Nt = (0, kt.f)(St.db, Bt);
          this.release.isCounterShown(Nt) && (rt[Nt] = tt[Bt])
        }
        return rt
      }
      getAchievementXp() {
        let tt = 0;
        for (const rt in this.record.claims) {
          const Bt = this.qx.getDefinition(rt);
          Bt && this.isUnlocked(rt) && (tt += (0, St.Z)(Bt))
        }
        return tt
      }
      getPlayXp() {
        var tt;
        return Math.floor(null !== (tt = this.record.counters[kt.b]) && void 0 !== tt ? tt : 0) * Yt.e
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, dt.m)(this.getXp())
      }
      isSetMastered(tt) {
        const rt = (0, St.bb)(tt);
        return (0, St.bb)(tt, Number.POSITIVE_INFINITY).length > 0 && rt.length > 0 && rt.every((rt => this.isUnlocked((0, kt.f)(tt.scope, rt))))
      }
      applyIncrement(tt, rt, Bt, kt) {
        const St = this.addToSum(tt, rt, Bt);
        return St ? this.unlockReachedTargets(St, rt, kt) : []
      }
      unlockCounterTargets(tt, rt, Bt) {
        const kt = this.getStoredCounterSet(tt, rt, "sum");
        return kt ? this.unlockReachedTargets(kt, rt, Bt) : []
      }
      applyMax(tt, rt, Bt, kt) {
        return this.raiseCounter(this.getStoredCounterSet(tt, rt, "max"), tt, rt, Bt, kt)
      }
      seedCounter(tt, rt, Bt, kt) {
        var St;
        return this.raiseCounter(null !== (St = this.getStoredCounterSet(tt, rt, "sum")) && void 0 !== St ? St : this.getStoredCounterSet(tt, rt, "max"), tt, rt, Bt, kt)
      }
      raiseCounter(tt, rt, Bt, St, Nt) {
        var gt;
        if (!tt || !(Number.isSafeInteger(St) && St >= 0)) return console.warn(`Ignored achievement counter ${rt}/${Bt} raised to ${St}`), [];
        const Lt = (0, kt.f)(rt, Bt);
        return St <= (null !== (gt = this.record.counters[Lt]) && void 0 !== gt ? gt : 0) ? [] : (this.record.counters[Lt] = St, this.unlockReachedTargets(tt, Bt, Nt))
      }
      unlock(tt, rt, Bt) {
        return this.unlockWithoutMeta(tt, rt, Bt) ? [(0, kt.f)(tt, rt), ...this.evaluateDerivedUnlocks(Bt)] : []
      }
      unlockWithoutMeta(tt, rt, Bt) {
        const Nt = (0, kt.f)(tt, rt),
          gt = this.qx.getDefinition(Nt);
        return !gt || gt.progress || (0, St.eb)(gt, 1e3 * Bt) ? (console.warn(`Ignored direct unlock of achievement ${Nt}`), !1) : !(this.isUnlocked(Nt) || !this.isScopeUnlockable(tt)) && (this.record.unlocks[Nt] = Bt, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: tt
        } = this.record, rt = nt.h.filter((rt => this.isUnlocked(rt) && !tt.includes(rt)));
        return this.record.announcedOutOfGame = (0, gt.m)([...tt, ...rt]), rt
      }
      markModePlayed(tt, rt) {
        const Bt = this.qx.getModeKey(tt);
        return !this.record.modesPlayed.includes(Bt) && this.record.modesPlayed.length < gt.c && this.record.modesPlayed.push(Bt), this.evaluateDerivedUnlocks(rt)
      }
      evaluateDerivedUnlocks(tt) {
        const rt = this.release.shown.globalSet,
          Bt = [];
        let kt;
        do {
          kt = Bt.length;
          const Nt = this.getDerivedCounters();
          for (const kt of St.t) Object.hasOwn(rt.counters, kt) && Bt.push(...this.unlockTargetsAt(rt, kt, Nt[kt], tt))
        } while (Bt.length > kt);
        return Bt
      }
      getUnlockSteps(tt) {
        return tt.map((tt => {
          const rt = this.qx.getDefinition(tt);
          return {
            key: tt,
            unlockedAt: this.record.unlocks[tt],
            xp: rt ? (0, St.Z)(rt) : 0
          }
        }))
      }
      claimWithoutMeta(tt, rt) {
        const Bt = (0, kt.l)(tt);
        return !!(Bt && this.isClaimable(tt, 1e3 * rt) && this.isScopeUnlockable(Bt.scope)) && (this.record.claims[tt] = rt, !0)
      }
      getClaimSteps(tt) {
        const rt = tt.map((tt => this.qx.getDefinition(tt))),
          Bt = rt.map((tt => tt ? (0, St.Z)(tt) : 0));
        let kt = this.getXp();
        for (const St of Bt) kt -= St;
        let Nt = (0, dt.m)(kt).level;
        return tt.map(((tt, St) => {
          var gt;
          kt += Bt[St];
          const Lt = (0, dt.m)(kt).level,
            Yt = rt[St],
            xt = {
              key: tt,
              xp: Yt ? (0, Dt.d)(Yt, 1e3 * (null !== (gt = this.record.claims[tt]) && void 0 !== gt ? gt : 0)) : 0,
              newLevel: Lt > Nt ? Lt : null
            };
          return Nt = Lt, xt
        }))
      }
      setShowcase(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Bt = tt.length <= gt.e && new Set(tt).size === tt.length && tt.every((tt => this.isUnlocked(tt) && null !== this.qx.getDefinition(tt) && this.release.isKeyShown(tt)));
        return Bt && (this.record.showcase = [...tt], this.record.showcaseChosenAt = Math.max(rt, this.record.showcaseChosenAt + 1)), Bt
      }
      unlockStoredTargets(tt, rt) {
        const Bt = this.qx.getAchievementSet(tt);
        return Bt ? Object.keys(Bt.counters).flatMap((tt => "derived" === (0, St.z)(Bt, tt) ? [] : this.unlockReachedTargets(Bt, tt, rt))) : []
      }
      getStoredCounterSet(tt, rt, Bt) {
        const kt = this.qx.getAchievementSet(tt);
        return kt && Object.hasOwn(kt.counters, rt) && (0, St.z)(kt, rt) === Bt ? kt : null
      }
      addToSum(tt, rt, Bt) {
        var St;
        const Nt = this.getStoredCounterSet(tt, rt, "sum");
        if (!Nt || ! function(tt) {
            return Number.isSafeInteger(tt) && tt > 0
          }(Bt)) return console.warn(`Ignored achievement increment of ${tt}/${rt} by ${Bt}`), null;
        const gt = (0, kt.f)(tt, rt);
        return this.record.counters[gt] = (null !== (St = this.record.counters[gt]) && void 0 !== St ? St : 0) + Bt, Nt
      }
      unlockReachedTargets(tt, rt, Bt) {
        const St = this.unlockTargetsAt(tt, rt, this.record.counters[(0, kt.f)(tt.scope, rt)], Bt);
        return St.length > 0 ? [...St, ...this.evaluateDerivedUnlocks(Bt)] : []
      }
      unlockTargetsAt(tt, rt, Bt, Nt) {
        const gt = [];
        if (!this.isScopeUnlockable(tt.scope)) return gt;
        for (const Lt of (0, St.H)(tt, rt)) {
          const rt = (0, kt.f)(tt.scope, Lt),
            Yt = tt.achievements[Lt];
          !(0, St.eb)(Yt, 1e3 * Nt) && !this.isUnlocked(rt) && Bt >= Yt.progress.target && (this.record.unlocks[rt] = Nt, this.record.showcase = (0, xt.c)(this.qx, rt, this.record.showcase), gt.push(rt))
        }
        return gt
      }
    }
    var Mt = Bt(5331);
    const it = (0, kt.f)(St.db, "modes_played");

    function Wt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Nt.d,
        Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Mt.w)();
      const kt = {
          ...(0, gt.f)(),
          unlocks: {
            ...tt.unlocks
          },
          claims: {
            ...tt.claims
          },
          counters: {
            ...tt.counters
          }
        },
        St = (0, Lt.c)(rt, tt.releasedScopes),
        Yt = new Ut(kt, rt, void 0, St),
        Dt = {
          ...tt.counters
        };
      for (const [Nt, gt] of Object.entries(Yt.getShownDerivedCounters())) Nt !== it && (Dt[Nt] = gt);
      const dt = Yt.getClaimableKeys(Bt);
      return {
        hasRecord: tt.hasRecord,
        releasedScopes: tt.releasedScopes,
        shown: St.shown,
        scopes: [...tt.scopes],
        rewardScopes: [...tt.rewardScopes],
        unlocks: tt.unlocks,
        claims: tt.claims,
        counters: Dt,
        xp: Yt.getXp(),
        level: Yt.getLevel(),
        unclaimed: dt,
        claimable: dt.filter((Bt => rt.isClaimableIn(Bt, tt.rewardScopes))),
        showcase: St.shown.getKnownKeys(tt.showcase),
        creatorGames: tt.creatorGames,
        creatorSet: tt.creatorSet,
        companions: tt.companions,
        ...!0 === tt.hidden && {
          hidden: !0
        }
      }
    }
  },
  44427: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      AchievementClientState: () => Kt,
      achievementClientState: () => Qt
    });
    var kt = Bt(147),
      St = Bt(19),
      Nt = Bt(42123),
      gt = Bt(42593),
      Lt = Bt(42143),
      Yt = Bt(4607),
      Dt = Bt(44418),
      dt = Bt(44416),
      xt = Bt(44436),
      nt = Bt(44439),
      Ut = Bt(44406),
      Mt = Bt(2571),
      it = Bt(1759),
      Wt = Bt(1764);
    class ft {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(tt) {
        return this.listeners.add(tt), this.held.length > 0 && queueMicrotask((() => {
          const tt = this.held;
          this.held = [];
          for (const rt of tt) this.tell(rt)
        })), () => {
          this.listeners.delete(tt)
        }
      }
      emit(tt) {
        0 === this.listeners.size ? this.held.push(tt) : this.tell(tt)
      }
      dropHeld() {
        this.held = []
      }
      tell(tt) {
        for (const rt of this.listeners) rt(tt)
      }
    }
    class Kt {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Nt.d;
        this.sender = tt, this.qx = rt, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new ft, this.backfills = new ft, this.claimed = new ft, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(Zt())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(tt) {
        return this.listeners.add(tt), this.stopWatchingClaimXp ??= (0, nt.c)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var rt;
          (this.listeners.delete(tt), 0 === this.listeners.size) && (null === (rt = this.stopWatchingClaimXp) || void 0 === rt || rt.call(this), this.stopWatchingClaimXp = null)
        }
      }
      onUnlock(tt) {
        return this.unlocks.subscribe(tt)
      }
      onBackfill(tt) {
        return this.backfills.subscribe(tt)
      }
      onClaimed(tt) {
        return this.claimed.subscribe(tt)
      }
      setRequestSender(tt) {
        const rt = this.sender;
        return this.sender = tt, rt
      }
      applyServerMessage(tt) {
        const rt = (0, gt.h)(tt);
        rt && this.apply(rt)
      }
      setShowcase(tt) {
        return tt.length <= Lt.e && new Set(tt).size === tt.length && tt.every((tt => Object.hasOwn(this.snapshot.unlocks, tt) && null !== this.snapshot.shown.getDefinition(tt))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...tt]
        }, {
          ...this.snapshot,
          showcase: [...tt]
        })
      }
      claim(tt) {
        const rt = [...new Set(tt)].filter((tt => this.snapshot.claimable.includes(tt)));
        let Bt = !1;
        for (let kt = 0; kt < rt.length; kt += gt.e) {
          const tt = rt.slice(kt, kt + gt.e);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: tt
            }, this.withClaimed(tt))) break;
          Bt = !0
        }
        return Bt
      }
      claimAll(tt) {
        const rt = this.snapshot.claimable.filter((rt => {
          var Bt;
          return null === tt || (null === (Bt = (0, Yt.l)(rt)) || void 0 === Bt ? void 0 : Bt.scope) === tt
        }));
        return rt.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: tt
        }, this.withClaimed(rt))
      }
      sendShown(tt, rt) {
        const Bt = this.snapshot;
        return this.snapshot = rt, this.notify(), !!this.sender.send(tt) || (this.snapshot === rt && (this.snapshot = Bt, this.notify()), !1)
      }
      apply(tt) {
        switch (tt.achKind) {
          case "snapshot":
            return void this.applySnapshot(tt);
          case "unlock":
            return void this.applyUnlock(tt);
          case "claimed": {
            const rt = (0, xt.d)(tt);
            return this.markClaimed(rt.keys), this.claimed.emit(rt), void St.g.Fx("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...tt.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const rt of tt.achKeys) this.announced.add(rt);
            return void this.backfills.emit({
              scope: tt.achScope,
              keys: tt.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(tt.achShown)
        }
      }
      applyShown(tt) {
        const rt = !tt;
        if (rt !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), rt)
            for (const tt of [this.unlocks, this.backfills, this.claimed]) tt.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...Zt(),
            ...rt ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(tt) {
        var rt;
        const Bt = tt.achCreatorSet;
        for (const kt of this.announced) Object.hasOwn(tt.achUnlocks, kt) || this.announced.delete(kt);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (rt = tt.achReleasedScopes) && void 0 !== rt ? rt : [],
          scopes: tt.achScopes,
          rewardScopes: tt.achRewardScopes,
          unlocks: Xt(tt.achUnlocks),
          claims: Xt(tt.achClaims),
          counters: Xt(tt.achCounters),
          companions: Xt(tt.achCompanions),
          showcase: tt.achShowcase,
          creatorGames: tt.achCreatorGames.map((tt => {
            let {
              achScope: rt,
              achGameName: Bt,
              achPlayedAt: kt
            } = tt;
            return {
              scope: rt,
              name: Bt,
              playedAt: kt
            }
          })),
          creatorSet: Bt && {
            game: {
              scope: Bt.achScope,
              name: Bt.achGameName
            },
            achievements: Bt.achAchievements.map((tt => {
              let {
                achId: rt,
                achTitle: Bt,
                achDescription: kt,
                achTarget: St
              } = tt;
              return {
                id: rt,
                title: Bt,
                description: kt,
                ...null === St ? {} : {
                  target: St
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(tt) {
        const {
          achKey: rt
        } = tt;
        if (this.announced.has(rt)) return;
        this.announced.add(rt);
        const Bt = {
            ...this.snapshot.unlocks,
            [rt]: tt.achUnlockedAt
          },
          kt = (0, Dt.c)(this.qx, rt, this.snapshot.showcase),
          St = this.withCreatorGameFirst(rt, tt.achUnlockedAt),
          Nt = tt.achWith,
          gt = null === Nt ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [rt]: Nt
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: Bt,
          showcase: kt,
          creatorGames: St,
          companions: gt
        }), this.notify(), this.unlocks.emit({
          key: rt,
          unlockedAt: tt.achUnlockedAt,
          companion: Nt
        })
      }
      markClaimed(tt) {
        const rt = this.withClaimed(tt);
        rt !== this.snapshot && (this.snapshot = rt, this.notify())
      }
      withClaimed(tt) {
        const rt = tt.filter((tt => !Object.hasOwn(this.snapshot.claims, tt)));
        if (0 === rt.length) return this.snapshot;
        const Bt = Math.floor(Date.now() / 1e3),
          kt = Xt(this.snapshot.claims);
        for (const St of rt) kt[St] = Bt;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: kt
        })
      }
      withCreatorGameFirst(tt, rt) {
        var Bt;
        const {
          creatorGames: kt,
          creatorSet: St
        } = this.snapshot, Nt = null === (Bt = (0, Yt.l)(tt)) || void 0 === Bt ? void 0 : Bt.scope;
        if (!St || Nt !== St.game.scope) return kt;
        const gt = kt.filter((tt => tt.scope !== Nt));
        return [{
          scope: Nt,
          name: St.game.name,
          playedAt: rt
        }, ...gt].slice(0, Lt.i)
      }
      buildSnapshot(tt) {
        return (0, Ut.e)(tt, this.qx)
      }
      notify() {
        for (const tt of this.listeners) tt()
      }
    }

    function Zt() {
      return {
        hasRecord: !1,
        releasedScopes: dt.e.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, kt.f)(),
        claims: (0, kt.f)(),
        counters: (0, kt.f)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, kt.f)()
      }
    }

    function Xt(tt) {
      const rt = (0, kt.f)();
      for (const Bt in tt) rt[Bt] = tt[Bt];
      return rt
    }
    const Qt = new Kt(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, Wt.c.subscribe("connectedGameChanged", (() => {
          (0, it.b)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(tt) {
        if (null === (0, it.b)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, it.b)().websocketUrl), this.queued.push(tt);
        try {
          this.flush()
        } catch (rt) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", rt), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const tt = Date.now();
        for (; this.sentAtMs.length > 0 && tt - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const rt = this.queued.shift();
          Mt.gameBridge.send("achievementRequest", rt), this.sentAtMs.push(tt)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (tt) {
            this.dropQueued(), console.warn("Dropped achievement requests", tt)
          }
        }), this.sentAtMs[0] + 1e4 - tt))
      }
    })
  },
  44416: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => dt,
      f: () => Yt,
      h: () => Dt
    });
    var kt = Bt(42126),
      St = Bt(4617),
      Nt = Bt(4607),
      gt = Bt(4610);

    function Lt(tt) {
      return (0, St.f)() || kt.j.includes(tt)
    }

    function Yt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, St.f)() || (0, kt.f)(tt, rt, Bt)
    }

    function Dt(tt, rt) {
      return rt === gt.db || (0, Nt.i)(rt) || ("all" === tt || tt.includes(rt)) && Lt(rt)
    }
    const dt = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, St.f)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(dt)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  41701: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St,
      f: () => it,
      i: () => Mt,
      m: () => xt
    });
    var kt = Bt(39491);
    const St = !1,
      Nt = 12e3,
      gt = 101,
      Lt = kt.e,
      Yt = (() => {
        const tt = (Nt / 1e3) ** (1 / (gt - 2)),
          rt = 1e3 / Lt,
          Bt = [0, 0];
        for (let kt = 2; kt <= gt; kt++) Bt.push(Bt[kt - 1] + Math.round(rt * tt ** (kt - 2)) * Lt);
        return Bt
      })();

    function Dt(tt) {
      return tt < gt ? Yt[tt + 1] - Yt[tt] : Nt
    }

    function dt(tt) {
      return tt <= gt ? Yt[Math.max(tt, 1)] : Yt[gt] + (tt - gt) * Nt
    }

    function xt(tt) {
      let rt;
      if (tt >= Yt[gt]) rt = gt + Math.floor((tt - Yt[gt]) / Nt);
      else
        for (rt = 1; Yt[rt + 1] <= tt;) rt++;
      return {
        level: rt,
        xpIntoLevel: tt - dt(rt),
        xpForNextLevel: Dt(rt)
      }
    }
    const nt = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Ut = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Mt(tt) {
      return Ut[function(tt) {
        var rt;
        return (null !== (rt = nt.findLast((rt => {
          let [, Bt] = rt;
          return tt >= Bt
        }))) && void 0 !== rt ? rt : nt[0])[0]
      }(tt)]
    }
    const it = "trophy"
  },
  42143: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Yt,
      e: () => Lt,
      f: () => nt,
      i: () => Dt,
      m: () => Ut
    });
    var kt = Bt(147),
      St = Bt(4607),
      Nt = Bt(4610),
      gt = Bt(4603);
    const Lt = 3,
      Yt = 64,
      Dt = 20,
      dt = 64,
      xt = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function nt() {
      return {
        unlocks: (0, kt.f)(),
        claims: (0, kt.f)(),
        counters: (0, kt.f)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, kt.f)(),
        companions: (0, kt.f)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, kt.f)(),
        schema: xt,
        unknownFields: (0, kt.f)()
      }
    }

    function Ut(tt) {
      const rt = new Set(tt.filter((tt => {
          var rt;
          return "string" === typeof tt && (null === (rt = (0, St.l)(tt)) || void 0 === rt ? void 0 : rt.scope) === Nt.db
        }))),
        Bt = gt.h.filter((tt => rt.has(tt)));
      return [...new Set([...Bt, ...rt])].slice(0, dt)
    }
  },
  44411: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => it
    });
    var kt = Bt(147),
      St = Bt(44416),
      Nt = Bt(4607),
      gt = Bt(42123),
      Lt = Bt(4610);

    function Yt(tt) {
      return (0, Lt.bb)(tt, Number.POSITIVE_INFINITY)
    }

    function Dt(tt) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yt(tt)).reduce(((rt, Bt) => rt + (0, Lt.Z)(tt.achievements[Bt])), 0)
    }

    function dt(tt, rt, Bt) {
      return Yt(tt).filter((kt => {
        const St = tt.achievements[kt].progress;
        return (null === St || void 0 === St ? void 0 : St.counter) === rt && St.target > Bt
      }))
    }

    function xt(tt) {
      const rt = rt => (0, St.f)(tt.scope, rt),
        Bt = rt => (0, St.f)(tt.scope, rt, "counter");
      return Object.keys(tt.achievements).every(rt) && Object.keys(tt.counters).every(Bt) ? tt : {
        ...tt,
        achievements: (0, kt.j)(tt.achievements, rt),
        counters: (0, kt.j)(tt.counters, Bt)
      }
    }
    class nt {
      constructor(tt, rt) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = tt => (0, Nt.i)(tt) || null !== this.shown.getAchievementSet(tt), this.isKeyShown = tt => {
          var rt;
          const Bt = null === (rt = (0, Nt.l)(tt)) || void 0 === rt ? void 0 : rt.scope;
          return void 0 !== Bt && ((0, Nt.i)(Bt) || null !== this.shown.getDefinition(tt))
        }, this.isCounterShown = tt => {
          const rt = (0, Nt.l)(tt);
          if (!rt) return !1;
          if ((0, Nt.i)(rt.scope)) return !0;
          const Bt = this.shown.getAchievementSet(rt.scope);
          return null !== Bt && Object.hasOwn(Bt.counters, rt.name)
        };
        const Bt = tt.sets.filter((Bt => Bt !== tt.globalSet && (0, St.h)(rt, Bt.scope))).map(xt),
          kt = function(tt, rt) {
            const Bt = rt.reduce(((tt, rt) => tt + Yt(rt).length), 0),
              kt = rt.filter((tt => Yt(tt).length > 0)).length,
              St = [...dt(tt, "achievements_unlocked", Bt), ...dt(tt, "games_mastered", kt)],
              Nt = Yt(tt).flatMap((rt => {
                const Bt = tt.achievements[rt].progress;
                return "achievement_xp" === (null === Bt || void 0 === Bt ? void 0 : Bt.counter) ? [{
                  id: rt,
                  target: Bt.target
                }] : []
              })).sort(((tt, rt) => tt.target - rt.target)),
              gt = Yt(tt).filter((tt => !St.includes(tt) && !Nt.some((rt => rt.id === tt))));
            let xt = Dt(tt, gt) + rt.reduce(((tt, rt) => tt + Dt(rt)), 0),
              nt = 0;
            for (; nt < Nt.length && Nt[nt].target <= xt;) xt += (0, Lt.Z)(tt.achievements[Nt[nt].id]), nt++;
            if (St.push(...Nt.slice(nt).map((tt => tt.id))), 0 === St.length) return tt;
            const Ut = {
              ...tt.achievements
            };
            for (const Lt of St) delete Ut[Lt];
            return {
              ...tt,
              achievements: Ut
            }
          }(xt(tt.globalSet), Bt),
          nt = [kt, ...Bt],
          Ut = nt.length === tt.sets.length && nt.every((rt => tt.sets.includes(rt)));
        this.shown = Ut ? tt : new gt.c(nt), this.scopes = nt.map((tt => {
          let {
            scope: rt
          } = tt;
          return rt
        }))
      }
    }
    const Ut = new WeakMap,
      Mt = 16;

    function it(tt, rt) {
      const Bt = "all" === rt ? "*" : [...rt].sort().join(",");
      let kt = Ut.get(tt);
      kt || (kt = new Map, Ut.set(tt, kt));
      let St = kt.get(Bt);
      return St || (kt.size >= Mt && kt.clear(), St = new nt(tt, rt), kt.set(Bt, St)), St
    }
  },
  44418: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt
    });
    var kt = Bt(4607),
      St = Bt(4610);

    function Nt(tt, rt) {
      var Bt, Nt;
      const gt = (0, kt.l)(rt),
        Lt = gt && tt.getAchievementSet(gt.scope),
        Yt = null === (Bt = tt.getDefinition(rt)) || void 0 === Bt || null === (Nt = Bt.progress) || void 0 === Nt ? void 0 : Nt.counter;
      return Lt && void 0 !== Yt ? (0, St.T)(Lt, Yt).map((tt => (0, kt.f)(Lt.scope, tt))) : []
    }

    function gt(tt, rt, Bt) {
      const kt = tt.indexOf(rt);
      return kt >= 0 && kt < tt.indexOf(Bt) ? Bt : rt
    }

    function Lt(tt, rt, Bt) {
      const kt = Nt(tt, rt),
        St = Bt.map((tt => gt(kt, tt, rt)));
      return [...new Set(St)]
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);