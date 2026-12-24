export const id = 309;
export const ids = [309];
export const modules = {
  44394: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li
    });
    var ei = Ui(42049),
      Ri = Ui(2631),
      Wi = Ui(5450);
    const mi = 1e3;

    function li(ii) {
      let ui;
      const Ui = () => {
          clearTimeout(ui);
          const ii = (0, Wi.z)(),
            Ui = (0, ei.g)(ii);
          null !== Ui && (ui = setTimeout(li, Math.min(Ui - ii + mi, Ri.e)))
        },
        li = () => {
          ii(), Ui()
        },
        Gi = (0, Wi.r)(li);
      return Ui(), () => {
        clearTimeout(ui), Gi()
      }
    }
  },
  44390: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi,
      h: () => mi,
      k: () => Ri
    });
    var ei = Ui(41650);

    function Ri(ii) {
      const ui = new Map;
      for (const ei of ii) {
        var Ui;
        if (ei) ui.set(ei.currency, (null !== (Ui = ui.get(ei.currency)) && void 0 !== Ui ? Ui : 0) + ei.amount)
      }
      return [...ui].map((ii => {
        let [ui, Ui] = ii;
        return {
          currency: ui,
          amount: Ui
        }
      }))
    }

    function Wi(ii) {
      let ui = 0;
      for (const Ui of ii.achClaims) ui += Ui.achXp;
      return {
        keys: ii.achClaims.map((ii => {
          let {
            achKey: ui
          } = ii;
          return ui
        })),
        xp: ui,
        rewards: Ri(ii.achClaims.map((ii => {
          let {
            achReward: ui
          } = ii;
          return ui && {
            currency: ui.achCurrency,
            amount: ui.achAmount
          }
        }))),
        newLevel: ei.b ? ii.achNewLevel : null
      }
    }

    function mi(ii, ui) {
      const Ui = [ii.newLevel, ui.newLevel].filter((ii => null !== ii));
      return {
        keys: [...ii.keys, ...ui.keys],
        xp: ii.xp + ui.xp,
        rewards: Ri([...ii.rewards, ...ui.rewards]),
        newLevel: 0 === Ui.length ? null : Math.max(...Ui)
      }
    }
  },
  44350: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Qi
    });
    var ei = Ui(4724),
      Ri = Ui(4729),
      Wi = Ui(42039),
      mi = Ui(42062),
      li = Ui(44359),
      Gi = Ui(39455),
      Ii = Ui(42049),
      vi = Ui(41650),
      Si = Ui(44374),
      Pi = Ui(4722);
    class Di {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, li.c)(ui, "all");
        this.record = ii, this.rS = ui, this.isScopeUnlockable = Ui, this.releaseNow = ei
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(ii) {
        return Object.hasOwn(this.record.unlocks, ii)
      }
      isClaimed(ii) {
        return Object.hasOwn(this.record.claims, ii)
      }
      isUnclaimed(ii) {
        return this.isUnlocked(ii) && !this.isClaimed(ii) && null !== this.rS.getDefinition(ii) && this.release.isKeyShown(ii)
      }
      isClaimable(ii, ui) {
        return this.isUnclaimed(ii) && this.rS.givesClaimAt(ii, ui)
      }
      getUnclaimedKeys() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((ui => {
          var Ui;
          return this.isUnclaimed(ui) && (null === ii || (null === (Ui = (0, ei.k)(ui)) || void 0 === Ui ? void 0 : Ui.scope) === ii)
        })).sort(((ii, ui) => this.record.unlocks[ii] - this.record.unlocks[ui]))
      }
      getClaimableKeys(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(ui).filter((ui => this.rS.givesClaimAt(ui, ii)))
      }
      getCounter(ii, ui) {
        var Ui;
        return ii === Ri.mb && Ri.F.includes(ui) ? this.getDerivedCounters()[ui] : null !== (Ui = this.record.counters[(0, ei.c)(ii, ui)]) && void 0 !== Ui ? Ui : 0
      }
      getDerivedCounters() {
        const {
          shown: ii
        } = this.release;
        let ui = 0;
        for (const ei in this.record.unlocks) !ei.startsWith(`${Ri.mb}/`) && ii.getDefinition(ei) && ui++;
        const Ui = ii.sets.filter((ui => ui !== ii.globalSet && this.isSetMastered(ui))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: ui,
          achievement_xp: this.getAchievementXp(),
          games_mastered: Ui
        }
      }
      getShownDerivedCounters() {
        const ii = this.getDerivedCounters(),
          ui = {};
        for (const Ui of Ri.F) {
          const Wi = (0, ei.c)(Ri.mb, Ui);
          this.release.isCounterShown(Wi) && (ui[Wi] = ii[Ui])
        }
        return ui
      }
      getAchievementXp() {
        let ii = 0;
        for (const ui in this.record.claims) {
          const Ui = this.rS.getDefinition(ui);
          Ui && this.isUnlocked(ui) && (ii += (0, Ri.fb)(Ui))
        }
        return ii
      }
      getPlayXp() {
        var ii;
        return Math.floor(null !== (ii = this.record.counters[ei.b]) && void 0 !== ii ? ii : 0) * Gi.d
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, vi.l)(this.getXp())
      }
      isSetMastered(ii) {
        const ui = (0, Ri.ib)(ii);
        return (0, Ri.ib)(ii, Number.POSITIVE_INFINITY).length > 0 && ui.length > 0 && ui.every((ui => this.isUnlocked((0, ei.c)(ii.scope, ui))))
      }
      applyIncrement(ii, ui, Ui, ei) {
        const Ri = this.addToSum(ii, ui, Ui);
        return Ri ? this.unlockReachedTargets(Ri, ui, ei) : []
      }
      unlockCounterTargets(ii, ui, Ui) {
        const ei = this.getStoredCounterSet(ii, ui, "sum");
        return ei ? this.unlockReachedTargets(ei, ui, Ui) : []
      }
      applyMax(ii, ui, Ui, ei) {
        return this.raiseCounter(this.getStoredCounterSet(ii, ui, "max"), ii, ui, Ui, ei)
      }
      seedCounter(ii, ui, Ui, ei) {
        var Ri;
        return this.raiseCounter(null !== (Ri = this.getStoredCounterSet(ii, ui, "sum")) && void 0 !== Ri ? Ri : this.getStoredCounterSet(ii, ui, "max"), ii, ui, Ui, ei)
      }
      raiseCounter(ii, ui, Ui, Ri, Wi) {
        var mi;
        if (!ii || !(Number.isSafeInteger(Ri) && Ri >= 0)) return console.warn(`Ignored achievement counter ${ui}/${Ui} raised to ${Ri}`), [];
        const li = (0, ei.c)(ui, Ui);
        return Ri <= (null !== (mi = this.record.counters[li]) && void 0 !== mi ? mi : 0) ? [] : (this.record.counters[li] = Ri, this.unlockReachedTargets(ii, Ui, Wi))
      }
      unlock(ii, ui, Ui) {
        return this.unlockWithoutMeta(ii, ui, Ui) ? [(0, ei.c)(ii, ui), ...this.evaluateDerivedUnlocks(Ui)] : []
      }
      unlockWithoutMeta(ii, ui, Ui) {
        const Wi = (0, ei.c)(ii, ui),
          mi = this.rS.getDefinition(Wi);
        return !mi || mi.progress || (0, Ri.nb)(mi, 1e3 * Ui) ? (console.warn(`Ignored direct unlock of achievement ${Wi}`), !1) : !(this.isUnlocked(Wi) || !this.isScopeUnlockable(ii)) && (this.record.unlocks[Wi] = Ui, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: ii
        } = this.record, ui = Pi.d.filter((ui => this.isUnlocked(ui) && !ii.includes(ui)));
        return this.record.announcedOutOfGame = (0, mi.m)([...ii, ...ui]), ui
      }
      markModePlayed(ii, ui) {
        const Ui = this.rS.getModeKey(ii);
        return !this.record.modesPlayed.includes(Ui) && this.record.modesPlayed.length < mi.c && this.record.modesPlayed.push(Ui), this.evaluateDerivedUnlocks(ui)
      }
      evaluateDerivedUnlocks(ii) {
        const ui = this.release.shown.globalSet,
          Ui = [];
        let ei;
        do {
          ei = Ui.length;
          const Wi = this.getDerivedCounters();
          for (const ei of Ri.F) Object.hasOwn(ui.counters, ei) && Ui.push(...this.unlockTargetsAt(ui, ei, Wi[ei], ii))
        } while (Ui.length > ei);
        return Ui
      }
      getUnlockSteps(ii) {
        return ii.map((ii => {
          const ui = this.rS.getDefinition(ii);
          return {
            key: ii,
            unlockedAt: this.record.unlocks[ii],
            xp: ui ? (0, Ri.fb)(ui) : 0
          }
        }))
      }
      claimWithoutMeta(ii, ui) {
        const Ui = (0, ei.k)(ii);
        return !!(Ui && this.isClaimable(ii, 1e3 * ui) && this.isScopeUnlockable(Ui.scope)) && (this.record.claims[ii] = ui, !0)
      }
      getClaimSteps(ii) {
        const ui = ii.map((ii => this.rS.getDefinition(ii))),
          Ui = ui.map((ii => ii ? (0, Ri.fb)(ii) : 0));
        let ei = this.getXp();
        for (const Ri of Ui) ei -= Ri;
        let Wi = (0, vi.l)(ei).level;
        return ii.map(((ii, Ri) => {
          var mi;
          ei += Ui[Ri];
          const li = (0, vi.l)(ei).level,
            Gi = ui[Ri],
            Si = {
              key: ii,
              xp: Gi ? (0, Ii.e)(Gi, 1e3 * (null !== (mi = this.record.claims[ii]) && void 0 !== mi ? mi : 0)) : 0,
              newLevel: li > Wi ? li : null
            };
          return Wi = li, Si
        }))
      }
      setShowcase(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Ui = ii.length <= mi.e && new Set(ii).size === ii.length && ii.every((ii => this.isUnlocked(ii) && null !== this.rS.getDefinition(ii) && this.release.isKeyShown(ii)));
        return Ui && (this.record.showcase = [...ii], this.record.showcaseChosenAt = Math.max(ui, this.record.showcaseChosenAt + 1)), Ui
      }
      unlockStoredTargets(ii, ui) {
        const Ui = this.rS.getAchievementSet(ii);
        return Ui ? Object.keys(Ui.counters).flatMap((ii => "derived" === (0, Ri.M)(Ui, ii) ? [] : this.unlockReachedTargets(Ui, ii, ui))) : []
      }
      getStoredCounterSet(ii, ui, Ui) {
        const ei = this.rS.getAchievementSet(ii);
        return ei && Object.hasOwn(ei.counters, ui) && (0, Ri.M)(ei, ui) === Ui ? ei : null
      }
      addToSum(ii, ui, Ui) {
        var Ri;
        const Wi = this.getStoredCounterSet(ii, ui, "sum");
        if (!Wi || ! function(ii) {
            return Number.isSafeInteger(ii) && ii > 0
          }(Ui)) return console.warn(`Ignored achievement increment of ${ii}/${ui} by ${Ui}`), null;
        const mi = (0, ei.c)(ii, ui);
        return this.record.counters[mi] = (null !== (Ri = this.record.counters[mi]) && void 0 !== Ri ? Ri : 0) + Ui, Wi
      }
      unlockReachedTargets(ii, ui, Ui) {
        const Ri = this.unlockTargetsAt(ii, ui, this.record.counters[(0, ei.c)(ii.scope, ui)], Ui);
        return Ri.length > 0 ? [...Ri, ...this.evaluateDerivedUnlocks(Ui)] : []
      }
      unlockTargetsAt(ii, ui, Ui, Wi) {
        const mi = [];
        if (!this.isScopeUnlockable(ii.scope)) return mi;
        for (const li of (0, Ri.S)(ii, ui)) {
          const ui = (0, ei.c)(ii.scope, li),
            Gi = ii.achievements[li];
          !(0, Ri.nb)(Gi, 1e3 * Wi) && !this.isUnlocked(ui) && Ui >= Gi.progress.target && (this.record.unlocks[ui] = Wi, this.record.showcase = (0, Si.c)(this.rS, ui, this.record.showcase), mi.push(ui))
        }
        return mi
      }
    }
    var Zi = Ui(5450);
    const Xi = (0, ei.c)(Ri.mb, "modes_played");

    function Qi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wi.g,
        Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Zi.z)();
      const ei = {
          ...(0, mi.g)(),
          unlocks: {
            ...ii.unlocks
          },
          claims: {
            ...ii.claims
          },
          counters: {
            ...ii.counters
          }
        },
        Ri = (0, li.c)(ui, ii.releasedScopes),
        Gi = new Di(ei, ui, void 0, Ri),
        Ii = {
          ...ii.counters
        };
      for (const [Wi, mi] of Object.entries(Gi.getShownDerivedCounters())) Wi !== Xi && (Ii[Wi] = mi);
      const vi = Gi.getClaimableKeys(Ui);
      return {
        hasRecord: ii.hasRecord,
        releasedScopes: ii.releasedScopes,
        shown: Ri.shown,
        scopes: [...ii.scopes],
        rewardScopes: [...ii.rewardScopes],
        unlocks: ii.unlocks,
        claims: ii.claims,
        counters: Ii,
        xp: Gi.getXp(),
        level: Gi.getLevel(),
        unclaimed: vi,
        claimable: vi.filter((Ui => ui.isClaimableIn(Ui, ii.rewardScopes))),
        showcase: Ri.shown.getKnownKeys(ii.showcase),
        creatorGames: ii.creatorGames,
        creatorSet: ii.creatorSet,
        companions: ii.companions,
        ...!0 === ii.hidden && {
          hidden: !0
        }
      }
    }
  },
  44385: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      AchievementClientState: () => Yi,
      achievementClientState: () => Oi
    });
    var ei = Ui(159),
      Ri = Ui(31),
      Wi = Ui(42039),
      mi = Ui(42484),
      li = Ui(42062),
      Gi = Ui(4724),
      Ii = Ui(44374),
      vi = Ui(44367),
      Si = Ui(44390),
      Pi = Ui(44394),
      Di = Ui(44350),
      Zi = Ui(2616),
      Xi = Ui(1771),
      Qi = Ui(1781);
    class zi {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(ii) {
        return this.listeners.add(ii), this.held.length > 0 && queueMicrotask((() => {
          const ii = this.held;
          this.held = [];
          for (const ui of ii) this.tell(ui)
        })), () => {
          this.listeners.delete(ii)
        }
      }
      emit(ii) {
        0 === this.listeners.size ? this.held.push(ii) : this.tell(ii)
      }
      dropHeld() {
        this.held = []
      }
      tell(ii) {
        for (const ui of this.listeners) ui(ii)
      }
    }
    class Yi {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wi.g;
        this.sender = ii, this.rS = ui, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new zi, this.backfills = new zi, this.claimed = new zi, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(di())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(ii) {
        return this.listeners.add(ii), this.stopWatchingClaimXp ??= (0, Pi.d)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var ui;
          (this.listeners.delete(ii), 0 === this.listeners.size) && (null === (ui = this.stopWatchingClaimXp) || void 0 === ui || ui.call(this), this.stopWatchingClaimXp = null)
        }
      }
      onUnlock(ii) {
        return this.unlocks.subscribe(ii)
      }
      onBackfill(ii) {
        return this.backfills.subscribe(ii)
      }
      onClaimed(ii) {
        return this.claimed.subscribe(ii)
      }
      setRequestSender(ii) {
        const ui = this.sender;
        return this.sender = ii, ui
      }
      applyServerMessage(ii) {
        const ui = (0, mi.k)(ii);
        ui && this.apply(ui)
      }
      setShowcase(ii) {
        return ii.length <= li.e && new Set(ii).size === ii.length && ii.every((ii => Object.hasOwn(this.snapshot.unlocks, ii) && null !== this.snapshot.shown.getDefinition(ii))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...ii]
        }, {
          ...this.snapshot,
          showcase: [...ii]
        })
      }
      claim(ii) {
        const ui = [...new Set(ii)].filter((ii => this.snapshot.claimable.includes(ii)));
        let Ui = !1;
        for (let ei = 0; ei < ui.length; ei += mi.e) {
          const ii = ui.slice(ei, ei + mi.e);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: ii
            }, this.withClaimed(ii))) break;
          Ui = !0
        }
        return Ui
      }
      claimAll(ii) {
        const ui = this.snapshot.claimable.filter((ui => {
          var Ui;
          return null === ii || (null === (Ui = (0, Gi.k)(ui)) || void 0 === Ui ? void 0 : Ui.scope) === ii
        }));
        return ui.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: ii
        }, this.withClaimed(ui))
      }
      sendShown(ii, ui) {
        const Ui = this.snapshot;
        return this.snapshot = ui, this.notify(), !!this.sender.send(ii) || (this.snapshot === ui && (this.snapshot = Ui, this.notify()), !1)
      }
      apply(ii) {
        switch (ii.achKind) {
          case "snapshot":
            return void this.applySnapshot(ii);
          case "unlock":
            return void this.applyUnlock(ii);
          case "claimed": {
            const ui = (0, Si.e)(ii);
            return this.markClaimed(ui.keys), this.claimed.emit(ui), void Ri.h.dS("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...ii.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const ui of ii.achKeys) this.announced.add(ui);
            return void this.backfills.emit({
              scope: ii.achScope,
              keys: ii.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(ii.achShown)
        }
      }
      applyShown(ii) {
        const ui = !ii;
        if (ui !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), ui)
            for (const ii of [this.unlocks, this.backfills, this.claimed]) ii.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...di(),
            ...ui ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(ii) {
        var ui;
        const Ui = ii.achCreatorSet;
        for (const ei of this.announced) Object.hasOwn(ii.achUnlocks, ei) || this.announced.delete(ei);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (ui = ii.achReleasedScopes) && void 0 !== ui ? ui : [],
          scopes: ii.achScopes,
          rewardScopes: ii.achRewardScopes,
          unlocks: si(ii.achUnlocks),
          claims: si(ii.achClaims),
          counters: si(ii.achCounters),
          companions: si(ii.achCompanions),
          showcase: ii.achShowcase,
          creatorGames: ii.achCreatorGames.map((ii => {
            let {
              achScope: ui,
              achGameName: Ui,
              achPlayedAt: ei
            } = ii;
            return {
              scope: ui,
              name: Ui,
              playedAt: ei
            }
          })),
          creatorSet: Ui && {
            game: {
              scope: Ui.achScope,
              name: Ui.achGameName
            },
            achievements: Ui.achAchievements.map((ii => {
              let {
                achId: ui,
                achTitle: Ui,
                achDescription: ei,
                achTarget: Ri
              } = ii;
              return {
                id: ui,
                title: Ui,
                description: ei,
                ...null === Ri ? {} : {
                  target: Ri
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(ii) {
        const {
          achKey: ui
        } = ii;
        if (this.announced.has(ui)) return;
        this.announced.add(ui);
        const Ui = {
            ...this.snapshot.unlocks,
            [ui]: ii.achUnlockedAt
          },
          ei = (0, Ii.c)(this.rS, ui, this.snapshot.showcase),
          Ri = this.withCreatorGameFirst(ui, ii.achUnlockedAt),
          Wi = ii.achWith,
          mi = null === Wi ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [ui]: Wi
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: Ui,
          showcase: ei,
          creatorGames: Ri,
          companions: mi
        }), this.notify(), this.unlocks.emit({
          key: ui,
          unlockedAt: ii.achUnlockedAt,
          companion: Wi
        })
      }
      markClaimed(ii) {
        const ui = this.withClaimed(ii);
        ui !== this.snapshot && (this.snapshot = ui, this.notify())
      }
      withClaimed(ii) {
        const ui = ii.filter((ii => !Object.hasOwn(this.snapshot.claims, ii)));
        if (0 === ui.length) return this.snapshot;
        const Ui = Math.floor(Date.now() / 1e3),
          ei = si(this.snapshot.claims);
        for (const Ri of ui) ei[Ri] = Ui;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: ei
        })
      }
      withCreatorGameFirst(ii, ui) {
        var Ui;
        const {
          creatorGames: ei,
          creatorSet: Ri
        } = this.snapshot, Wi = null === (Ui = (0, Gi.k)(ii)) || void 0 === Ui ? void 0 : Ui.scope;
        if (!Ri || Wi !== Ri.game.scope) return ei;
        const mi = ei.filter((ii => ii.scope !== Wi));
        return [{
          scope: Wi,
          name: Ri.game.name,
          playedAt: ui
        }, ...mi].slice(0, li.i)
      }
      buildSnapshot(ii) {
        return (0, Di.e)(ii, this.rS)
      }
      notify() {
        for (const ii of this.listeners) ii()
      }
    }

    function di() {
      return {
        hasRecord: !1,
        releasedScopes: vi.d.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, ei.j)(),
        claims: (0, ei.j)(),
        counters: (0, ei.j)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, ei.j)()
      }
    }

    function si(ii) {
      const ui = (0, ei.j)();
      for (const Ui in ii) ui[Ui] = ii[Ui];
      return ui
    }
    const Oi = new Yi(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, Qi.e.subscribe("connectedGameChanged", (() => {
          (0, Xi.b)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(ii) {
        if (null === (0, Xi.b)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, Xi.b)().websocketUrl), this.queued.push(ii);
        try {
          this.flush()
        } catch (ui) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", ui), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const ii = Date.now();
        for (; this.sentAtMs.length > 0 && ii - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const ui = this.queued.shift();
          Zi.gameBridge.send("achievementRequest", ui), this.sentAtMs.push(ii)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (ii) {
            this.dropQueued(), console.warn("Dropped achievement requests", ii)
          }
        }), this.sentAtMs[0] + 1e4 - ii))
      }
    })
  },
  44367: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => vi,
      g: () => Gi,
      i: () => Ii
    });
    var ei = Ui(42044),
      Ri = Ui(4733),
      Wi = Ui(4724),
      mi = Ui(4729);

    function li(ii) {
      return (0, Ri.h)() || ei.f.includes(ii)
    }

    function Gi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, Ri.h)() || (0, ei.e)(ii, ui, Ui)
    }

    function Ii(ii, ui) {
      return ui === mi.mb || (0, Wi.g)(ui) || ("all" === ii || ii.includes(ui)) && li(ui)
    }
    const vi = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, Ri.h)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(vi)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  41650: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri,
      e: () => Xi,
      i: () => Zi,
      l: () => Si
    });
    var ei = Ui(39455);
    const Ri = !1,
      Wi = 12e3,
      mi = 101,
      li = ei.d,
      Gi = (() => {
        const ii = (Wi / 1e3) ** (1 / (mi - 2)),
          ui = 1e3 / li,
          Ui = [0, 0];
        for (let ei = 2; ei <= mi; ei++) Ui.push(Ui[ei - 1] + Math.round(ui * ii ** (ei - 2)) * li);
        return Ui
      })();

    function Ii(ii) {
      return ii < mi ? Gi[ii + 1] - Gi[ii] : Wi
    }

    function vi(ii) {
      return ii <= mi ? Gi[Math.max(ii, 1)] : Gi[mi] + (ii - mi) * Wi
    }

    function Si(ii) {
      let ui;
      if (ii >= Gi[mi]) ui = mi + Math.floor((ii - Gi[mi]) / Wi);
      else
        for (ui = 1; Gi[ui + 1] <= ii;) ui++;
      return {
        level: ui,
        xpIntoLevel: ii - vi(ui),
        xpForNextLevel: Ii(ui)
      }
    }
    const Pi = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Di = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Zi(ii) {
      return Di[function(ii) {
        var ui;
        return (null !== (ui = Pi.findLast((ui => {
          let [, Ui] = ui;
          return ii >= Ui
        }))) && void 0 !== ui ? ui : Pi[0])[0]
      }(ii)]
    }
    const Xi = "trophy"
  },
  42062: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Gi,
      e: () => li,
      g: () => Pi,
      i: () => Ii,
      m: () => Di
    });
    var ei = Ui(159),
      Ri = Ui(4724),
      Wi = Ui(4729),
      mi = Ui(4722);
    const li = 3,
      Gi = 64,
      Ii = 20,
      vi = 64,
      Si = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function Pi() {
      return {
        unlocks: (0, ei.j)(),
        claims: (0, ei.j)(),
        counters: (0, ei.j)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, ei.j)(),
        companions: (0, ei.j)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, ei.j)(),
        schema: Si,
        unknownFields: (0, ei.j)()
      }
    }

    function Di(ii) {
      const ui = new Set(ii.filter((ii => {
          var ui;
          return "string" === typeof ii && (null === (ui = (0, Ri.k)(ii)) || void 0 === ui ? void 0 : ui.scope) === Wi.mb
        }))),
        Ui = mi.d.filter((ii => ui.has(ii)));
      return [...new Set([...Ui, ...ui])].slice(0, vi)
    }
  },
  44359: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Xi
    });
    var ei = Ui(159),
      Ri = Ui(44367),
      Wi = Ui(4724),
      mi = Ui(42039),
      li = Ui(4729);

    function Gi(ii) {
      return (0, li.ib)(ii, Number.POSITIVE_INFINITY)
    }

    function Ii(ii) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gi(ii)).reduce(((ui, Ui) => ui + (0, li.fb)(ii.achievements[Ui])), 0)
    }

    function vi(ii, ui, Ui) {
      return Gi(ii).filter((ei => {
        const Ri = ii.achievements[ei].progress;
        return (null === Ri || void 0 === Ri ? void 0 : Ri.counter) === ui && Ri.target > Ui
      }))
    }

    function Si(ii) {
      const ui = ui => (0, Ri.g)(ii.scope, ui),
        Ui = ui => (0, Ri.g)(ii.scope, ui, "counter");
      return Object.keys(ii.achievements).every(ui) && Object.keys(ii.counters).every(Ui) ? ii : {
        ...ii,
        achievements: (0, ei.n)(ii.achievements, ui),
        counters: (0, ei.n)(ii.counters, Ui)
      }
    }
    class Pi {
      constructor(ii, ui) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = ii => (0, Wi.g)(ii) || null !== this.shown.getAchievementSet(ii), this.isKeyShown = ii => {
          var ui;
          const Ui = null === (ui = (0, Wi.k)(ii)) || void 0 === ui ? void 0 : ui.scope;
          return void 0 !== Ui && ((0, Wi.g)(Ui) || null !== this.shown.getDefinition(ii))
        }, this.isCounterShown = ii => {
          const ui = (0, Wi.k)(ii);
          if (!ui) return !1;
          if ((0, Wi.g)(ui.scope)) return !0;
          const Ui = this.shown.getAchievementSet(ui.scope);
          return null !== Ui && Object.hasOwn(Ui.counters, ui.name)
        };
        const Ui = ii.sets.filter((Ui => Ui !== ii.globalSet && (0, Ri.i)(ui, Ui.scope))).map(Si),
          ei = function(ii, ui) {
            const Ui = ui.reduce(((ii, ui) => ii + Gi(ui).length), 0),
              ei = ui.filter((ii => Gi(ii).length > 0)).length,
              Ri = [...vi(ii, "achievements_unlocked", Ui), ...vi(ii, "games_mastered", ei)],
              Wi = Gi(ii).flatMap((ui => {
                const Ui = ii.achievements[ui].progress;
                return "achievement_xp" === (null === Ui || void 0 === Ui ? void 0 : Ui.counter) ? [{
                  id: ui,
                  target: Ui.target
                }] : []
              })).sort(((ii, ui) => ii.target - ui.target)),
              mi = Gi(ii).filter((ii => !Ri.includes(ii) && !Wi.some((ui => ui.id === ii))));
            let Si = Ii(ii, mi) + ui.reduce(((ii, ui) => ii + Ii(ui)), 0),
              Pi = 0;
            for (; Pi < Wi.length && Wi[Pi].target <= Si;) Si += (0, li.fb)(ii.achievements[Wi[Pi].id]), Pi++;
            if (Ri.push(...Wi.slice(Pi).map((ii => ii.id))), 0 === Ri.length) return ii;
            const Di = {
              ...ii.achievements
            };
            for (const li of Ri) delete Di[li];
            return {
              ...ii,
              achievements: Di
            }
          }(Si(ii.globalSet), Ui),
          Pi = [ei, ...Ui],
          Di = Pi.length === ii.sets.length && Pi.every((ui => ii.sets.includes(ui)));
        this.shown = Di ? ii : new mi.c(Pi), this.scopes = Pi.map((ii => {
          let {
            scope: ui
          } = ii;
          return ui
        }))
      }
    }
    const Di = new WeakMap,
      Zi = 16;

    function Xi(ii, ui) {
      const Ui = "all" === ui ? "*" : [...ui].sort().join(",");
      let ei = Di.get(ii);
      ei || (ei = new Map, Di.set(ii, ei));
      let Ri = ei.get(Ui);
      return Ri || (ei.size >= Zi && ei.clear(), Ri = new Pi(ii, ui), ei.set(Ui, Ri)), Ri
    }
  },
  44374: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li
    });
    var ei = Ui(4724),
      Ri = Ui(4729);

    function Wi(ii, ui) {
      var Ui, Wi;
      const mi = (0, ei.k)(ui),
        li = mi && ii.getAchievementSet(mi.scope),
        Gi = null === (Ui = ii.getDefinition(ui)) || void 0 === Ui || null === (Wi = Ui.progress) || void 0 === Wi ? void 0 : Wi.counter;
      return li && void 0 !== Gi ? (0, Ri.ab)(li, Gi).map((ii => (0, ei.c)(li.scope, ii))) : []
    }

    function mi(ii, ui, Ui) {
      const ei = ii.indexOf(ui);
      return ei >= 0 && ei < ii.indexOf(Ui) ? Ui : ui
    }

    function li(ii, ui, Ui) {
      const ei = Wi(ii, ui),
        Ri = Ui.map((ii => mi(ei, ii, ui)));
      return [...new Set(Ri)]
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);