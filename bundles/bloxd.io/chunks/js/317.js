export const id = 317;
export const ids = [317];
export const modules = {
  45204: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC
    });
    var IC = zC(42818),
      wC = zC(2771),
      cC = zC(5401);
    const gC = 1e3;

    function yC(CC) {
      let FC;
      const zC = () => {
          clearTimeout(FC);
          const CC = (0, cC.y)(),
            zC = (0, IC.h)(CC);
          null !== zC && (FC = setTimeout(yC, Math.min(zC - CC + gC, wC.e)))
        },
        yC = () => {
          CC(), zC()
        },
        kC = (0, cC.t)(yC);
      return zC(), () => {
        clearTimeout(FC), kC()
      }
    }
  },
  45201: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      f: () => gC,
      h: () => wC
    });
    var IC = zC(42367);

    function wC(CC) {
      const FC = new Map;
      for (const IC of CC) {
        var zC;
        if (IC) FC.set(IC.currency, (null !== (zC = FC.get(IC.currency)) && void 0 !== zC ? zC : 0) + IC.amount)
      }
      return [...FC].map((CC => {
        let [FC, zC] = CC;
        return {
          currency: FC,
          amount: zC
        }
      }))
    }

    function cC(CC) {
      let FC = 0;
      for (const zC of CC.achClaims) FC += zC.achXp;
      return {
        keys: CC.achClaims.map((CC => {
          let {
            achKey: FC
          } = CC;
          return FC
        })),
        xp: FC,
        rewards: wC(CC.achClaims.map((CC => {
          let {
            achReward: FC
          } = CC;
          return FC && {
            currency: FC.achCurrency,
            amount: FC.achAmount
          }
        }))),
        newLevel: IC.b ? CC.achNewLevel : null
      }
    }

    function gC(CC, FC) {
      const zC = [CC.newLevel, FC.newLevel].filter((CC => null !== CC));
      return {
        keys: [...CC.keys, ...FC.keys],
        xp: CC.xp + FC.xp,
        rewards: wC([...CC.rewards, ...FC.rewards]),
        newLevel: 0 === zC.length ? null : Math.max(...zC)
      }
    }
  },
  45162: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => JC
    });
    var IC = zC(5296),
      wC = zC(5305),
      cC = zC(42808),
      gC = zC(42832),
      yC = zC(45170),
      kC = zC(40189),
      GC = zC(42818),
      vC = zC(42367),
      pC = zC(45183),
      nC = zC(5289);

    function MC(CC) {
      return Number.isSafeInteger(CC) && CC > 0
    }
    class NC {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, yC.e)(FC, "all");
        this.record = CC, this.Fn = FC, this.isScopeUnlockable = zC, this.releaseNow = IC
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(CC) {
        return Object.hasOwn(this.record.unlocks, CC)
      }
      isClaimed(CC) {
        return Object.hasOwn(this.record.claims, CC)
      }
      isUnclaimed(CC) {
        return this.isUnlocked(CC) && !this.isClaimed(CC) && null !== this.Fn.getDefinition(CC) && this.release.isKeyShown(CC)
      }
      isClaimable(CC, FC) {
        return this.isUnclaimed(CC) && this.Fn.givesClaimAt(CC, FC)
      }
      getUnclaimedKeys() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((FC => {
          var zC;
          return this.isUnclaimed(FC) && (null === CC || (null === (zC = (0, IC.h)(FC)) || void 0 === zC ? void 0 : zC.scope) === CC)
        })).sort(((CC, FC) => this.record.unlocks[CC] - this.record.unlocks[FC]))
      }
      getClaimableKeys(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(FC).filter((FC => this.Fn.givesClaimAt(FC, CC)))
      }
      getCounter(CC, FC) {
        var zC;
        return CC === wC.db && wC.w.includes(FC) ? this.getDerivedCounters()[FC] : null !== (zC = this.record.counters[(0, IC.e)(CC, FC)]) && void 0 !== zC ? zC : 0
      }
      getDerivedCounters() {
        const {
          shown: CC
        } = this.release;
        let FC = 0;
        for (const IC in this.record.unlocks) !IC.startsWith(`${wC.db}/`) && CC.getDefinition(IC) && FC++;
        const zC = CC.sets.filter((FC => FC !== CC.globalSet && this.isSetMastered(FC))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: FC,
          achievement_xp: this.getAchievementXp(),
          games_mastered: zC
        }
      }
      getShownDerivedCounters() {
        const CC = this.getDerivedCounters(),
          FC = {};
        for (const zC of wC.w) {
          const cC = (0, IC.e)(wC.db, zC);
          this.release.isCounterShown(cC) && (FC[cC] = CC[zC])
        }
        return FC
      }
      getAchievementXp() {
        let CC = 0;
        for (const FC in this.record.claims) {
          const zC = this.Fn.getDefinition(FC);
          zC && this.isUnlocked(FC) && (CC += (0, wC.X)(zC))
        }
        return CC
      }
      getPlayXp() {
        var CC;
        return Math.floor(null !== (CC = this.record.counters[IC.d]) && void 0 !== CC ? CC : 0) * kC.e
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, vC.j)(this.getXp())
      }
      isSetMastered(CC) {
        const FC = (0, wC.$)(CC);
        return (0, wC.$)(CC, Number.POSITIVE_INFINITY).length > 0 && FC.length > 0 && FC.every((FC => this.isUnlocked((0, IC.e)(CC.scope, FC))))
      }
      applyIncrement(CC, FC, zC, IC) {
        const wC = this.addToSum(CC, FC, zC);
        return wC ? this.unlockReachedTargets(wC, FC, IC) : []
      }
      unlockCounterTargets(CC, FC, zC) {
        const IC = this.getStoredCounterSet(CC, FC, "sum");
        return IC ? this.unlockReachedTargets(IC, FC, zC) : []
      }
      applyMax(CC, FC, zC, IC) {
        return this.raiseCounter(this.getStoredCounterSet(CC, FC, "max"), CC, FC, zC, IC)
      }
      seedCounter(CC, FC, zC, IC) {
        var wC;
        return this.raiseCounter(null !== (wC = this.getStoredCounterSet(CC, FC, "sum")) && void 0 !== wC ? wC : this.getStoredCounterSet(CC, FC, "max"), CC, FC, zC, IC)
      }
      raiseCounter(CC, FC, zC, wC, cC) {
        var gC;
        if (!CC || !(Number.isSafeInteger(wC) && wC >= 0)) return console.warn(`Ignored achievement counter ${FC}/${zC} raised to ${wC}`), [];
        const yC = (0, IC.e)(FC, zC);
        return wC <= (null !== (gC = this.record.counters[yC]) && void 0 !== gC ? gC : 0) ? [] : (this.record.counters[yC] = wC, this.unlockReachedTargets(CC, zC, cC))
      }
      unlock(CC, FC, zC) {
        return this.unlockWithoutMeta(CC, FC, zC) ? [(0, IC.e)(CC, FC), ...this.evaluateDerivedUnlocks(zC)] : []
      }
      unlockWithoutMeta(CC, FC, zC) {
        const cC = (0, IC.e)(CC, FC),
          gC = this.Fn.getDefinition(cC);
        return !gC || gC.progress || (0, wC.hb)(gC, 1e3 * zC) ? (console.warn(`Ignored direct unlock of achievement ${cC}`), !1) : !(this.isUnlocked(cC) || !this.isScopeUnlockable(CC)) && (this.record.unlocks[cC] = zC, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: CC
        } = this.record, FC = nC.f.filter((FC => this.isUnlocked(FC) && !CC.includes(FC)));
        return this.record.announcedOutOfGame = (0, gC.n)([...CC, ...FC]), FC
      }
      markModePlayed(CC, FC) {
        const zC = this.Fn.getModeKey(CC);
        return !this.record.modesPlayed.includes(zC) && this.record.modesPlayed.length < gC.e && this.record.modesPlayed.push(zC), this.evaluateDerivedUnlocks(FC)
      }
      evaluateDerivedUnlocks(CC) {
        const FC = this.release.shown.globalSet,
          zC = [];
        let IC;
        do {
          IC = zC.length;
          const cC = this.getDerivedCounters();
          for (const IC of wC.w) Object.hasOwn(FC.counters, IC) && zC.push(...this.unlockTargetsAt(FC, IC, cC[IC], CC))
        } while (zC.length > IC);
        return zC
      }
      getUnlockSteps(CC) {
        return CC.map((CC => {
          const FC = this.Fn.getDefinition(CC);
          return {
            key: CC,
            unlockedAt: this.record.unlocks[CC],
            xp: FC ? (0, wC.X)(FC) : 0
          }
        }))
      }
      claimWithoutMeta(CC, FC) {
        const zC = (0, IC.h)(CC);
        return !!(zC && this.isClaimable(CC, 1e3 * FC) && this.isScopeUnlockable(zC.scope)) && (this.record.claims[CC] = FC, !0)
      }
      getClaimSteps(CC) {
        const FC = CC.map((CC => this.Fn.getDefinition(CC))),
          zC = FC.map((CC => CC ? (0, wC.X)(CC) : 0));
        let IC = this.getXp();
        for (const wC of zC) IC -= wC;
        let cC = (0, vC.j)(IC).level;
        return CC.map(((CC, wC) => {
          var gC;
          IC += zC[wC];
          const yC = (0, vC.j)(IC).level,
            kC = FC[wC],
            pC = {
              key: CC,
              xp: kC ? (0, GC.d)(kC, 1e3 * (null !== (gC = this.record.claims[CC]) && void 0 !== gC ? gC : 0)) : 0,
              newLevel: yC > cC ? yC : null
            };
          return cC = yC, pC
        }))
      }
      setShowcase(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const zC = CC.length <= gC.g && new Set(CC).size === CC.length && CC.every((CC => this.isUnlocked(CC) && null !== this.Fn.getDefinition(CC) && this.release.isKeyShown(CC)));
        return zC && (this.record.showcase = [...CC], this.record.showcaseChosenAt = Math.max(FC, this.record.showcaseChosenAt + 1)), zC
      }
      unlockStoredTargets(CC, FC) {
        const zC = this.Fn.getAchievementSet(CC);
        return zC ? Object.keys(zC.counters).flatMap((CC => "derived" === (0, wC.D)(zC, CC) ? [] : this.unlockReachedTargets(zC, CC, FC))) : []
      }
      getStoredCounterSet(CC, FC, zC) {
        const IC = this.Fn.getAchievementSet(CC);
        return IC && Object.hasOwn(IC.counters, FC) && (0, wC.D)(IC, FC) === zC ? IC : null
      }
      addToSum(CC, FC, zC) {
        var wC;
        const cC = this.getStoredCounterSet(CC, FC, "sum");
        if (!cC || !MC(zC)) return console.warn(`Ignored achievement increment of ${CC}/${FC} by ${zC}`), null;
        const gC = (0, IC.e)(CC, FC);
        return this.record.counters[gC] = (null !== (wC = this.record.counters[gC]) && void 0 !== wC ? wC : 0) + zC, cC
      }
      unlockReachedTargets(CC, FC, zC) {
        const wC = this.unlockTargetsAt(CC, FC, this.record.counters[(0, IC.e)(CC.scope, FC)], zC);
        return wC.length > 0 ? [...wC, ...this.evaluateDerivedUnlocks(zC)] : []
      }
      unlockTargetsAt(CC, FC, zC, cC) {
        const gC = [];
        if (!this.isScopeUnlockable(CC.scope)) return gC;
        for (const yC of (0, wC.J)(CC, FC)) {
          const FC = (0, IC.e)(CC.scope, yC),
            kC = CC.achievements[yC];
          !(0, wC.hb)(kC, 1e3 * cC) && !this.isUnlocked(FC) && zC >= kC.progress.target && (this.record.unlocks[FC] = cC, this.record.showcase = (0, pC.c)(this.Fn, FC, this.record.showcase), gC.push(FC))
        }
        return gC
      }
    }
    var iC = zC(5401);
    const tC = (0, IC.e)(wC.db, "modes_played");

    function JC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cC.e,
        zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, iC.y)();
      const IC = {
          ...(0, gC.h)(),
          unlocks: {
            ...CC.unlocks
          },
          claims: {
            ...CC.claims
          },
          counters: {
            ...CC.counters
          }
        },
        wC = (0, yC.e)(FC, CC.releasedScopes),
        kC = new NC(IC, FC, void 0, wC),
        GC = {
          ...CC.counters
        };
      for (const [cC, gC] of Object.entries(kC.getShownDerivedCounters())) cC !== tC && (GC[cC] = gC);
      const vC = kC.getClaimableKeys(zC);
      return {
        hasRecord: CC.hasRecord,
        releasedScopes: CC.releasedScopes,
        shown: wC.shown,
        scopes: [...CC.scopes],
        rewardScopes: [...CC.rewardScopes],
        unlocks: CC.unlocks,
        claims: CC.claims,
        counters: GC,
        xp: kC.getXp(),
        level: kC.getLevel(),
        unclaimed: vC,
        claimable: vC.filter((zC => FC.isClaimableIn(zC, CC.rewardScopes))),
        showcase: wC.shown.getKnownKeys(CC.showcase),
        creatorGames: CC.creatorGames,
        creatorSet: CC.creatorSet,
        companions: CC.companions,
        ...!0 === CC.hidden && {
          hidden: !0
        }
      }
    }
  },
  45192: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      AchievementClientState: () => fC,
      achievementClientState: () => PC
    });
    var IC = zC(156),
      wC = zC(37),
      cC = zC(42808),
      gC = zC(43250),
      yC = zC(42832),
      kC = zC(5296),
      GC = zC(45183),
      vC = zC(45178),
      pC = zC(45201),
      nC = zC(45204),
      MC = zC(45162),
      NC = zC(2744),
      iC = zC(1817),
      tC = zC(1825);
    class JC {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(CC) {
        return this.listeners.add(CC), this.held.length > 0 && queueMicrotask((() => {
          const CC = this.held;
          this.held = [];
          for (const FC of CC) this.tell(FC)
        })), () => {
          this.listeners.delete(CC)
        }
      }
      emit(CC) {
        0 === this.listeners.size ? this.held.push(CC) : this.tell(CC)
      }
      dropHeld() {
        this.held = []
      }
      tell(CC) {
        for (const FC of this.listeners) FC(CC)
      }
    }
    class fC {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cC.e;
        this.sender = CC, this.Fn = FC, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new JC, this.backfills = new JC, this.claimed = new JC, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(UC())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(CC) {
        return this.listeners.add(CC), this.stopWatchingClaimXp ??= (0, nC.b)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var FC;
          (this.listeners.delete(CC), 0 === this.listeners.size) && (null === (FC = this.stopWatchingClaimXp) || void 0 === FC || FC.call(this), this.stopWatchingClaimXp = null)
        }
      }
      onUnlock(CC) {
        return this.unlocks.subscribe(CC)
      }
      onBackfill(CC) {
        return this.backfills.subscribe(CC)
      }
      onClaimed(CC) {
        return this.claimed.subscribe(CC)
      }
      setRequestSender(CC) {
        const FC = this.sender;
        return this.sender = CC, FC
      }
      applyServerMessage(CC) {
        const FC = (0, gC.e)(CC);
        FC && this.apply(FC)
      }
      setShowcase(CC) {
        return CC.length <= yC.g && new Set(CC).size === CC.length && CC.every((CC => Object.hasOwn(this.snapshot.unlocks, CC) && null !== this.snapshot.shown.getDefinition(CC))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...CC]
        }, {
          ...this.snapshot,
          showcase: [...CC]
        })
      }
      claim(CC) {
        const FC = [...new Set(CC)].filter((CC => this.snapshot.claimable.includes(CC)));
        let zC = !1;
        for (let IC = 0; IC < FC.length; IC += gC.c) {
          const CC = FC.slice(IC, IC + gC.c);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: CC
            }, this.withClaimed(CC))) break;
          zC = !0
        }
        return zC
      }
      claimAll(CC) {
        const FC = this.snapshot.claimable.filter((FC => {
          var zC;
          return null === CC || (null === (zC = (0, kC.h)(FC)) || void 0 === zC ? void 0 : zC.scope) === CC
        }));
        return FC.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: CC
        }, this.withClaimed(FC))
      }
      sendShown(CC, FC) {
        const zC = this.snapshot;
        return this.snapshot = FC, this.notify(), !!this.sender.send(CC) || (this.snapshot === FC && (this.snapshot = zC, this.notify()), !1)
      }
      apply(CC) {
        switch (CC.achKind) {
          case "snapshot":
            return void this.applySnapshot(CC);
          case "unlock":
            return void this.applyUnlock(CC);
          case "claimed": {
            const FC = (0, pC.c)(CC);
            return this.markClaimed(FC.keys), this.claimed.emit(FC), void wC.k.sp("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...CC.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const FC of CC.achKeys) this.announced.add(FC);
            return void this.backfills.emit({
              scope: CC.achScope,
              keys: CC.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(CC.achShown)
        }
      }
      applyShown(CC) {
        const FC = !CC;
        if (FC !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), FC)
            for (const CC of [this.unlocks, this.backfills, this.claimed]) CC.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...UC(),
            ...FC ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(CC) {
        var FC;
        const zC = CC.achCreatorSet;
        for (const IC of this.announced) Object.hasOwn(CC.achUnlocks, IC) || this.announced.delete(IC);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (FC = CC.achReleasedScopes) && void 0 !== FC ? FC : [],
          scopes: CC.achScopes,
          rewardScopes: CC.achRewardScopes,
          unlocks: SC(CC.achUnlocks),
          claims: SC(CC.achClaims),
          counters: SC(CC.achCounters),
          companions: SC(CC.achCompanions),
          showcase: CC.achShowcase,
          creatorGames: CC.achCreatorGames.map((CC => {
            let {
              achScope: FC,
              achGameName: zC,
              achPlayedAt: IC
            } = CC;
            return {
              scope: FC,
              name: zC,
              playedAt: IC
            }
          })),
          creatorSet: zC && {
            game: {
              scope: zC.achScope,
              name: zC.achGameName
            },
            achievements: zC.achAchievements.map((CC => {
              let {
                achId: FC,
                achTitle: zC,
                achDescription: IC,
                achTarget: wC
              } = CC;
              return {
                id: FC,
                title: zC,
                description: IC,
                ...null === wC ? {} : {
                  target: wC
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(CC) {
        const {
          achKey: FC
        } = CC;
        if (this.announced.has(FC)) return;
        this.announced.add(FC);
        const zC = {
            ...this.snapshot.unlocks,
            [FC]: CC.achUnlockedAt
          },
          IC = (0, GC.c)(this.Fn, FC, this.snapshot.showcase),
          wC = this.withCreatorGameFirst(FC, CC.achUnlockedAt),
          cC = CC.achWith,
          gC = null === cC ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [FC]: cC
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: zC,
          showcase: IC,
          creatorGames: wC,
          companions: gC
        }), this.notify(), this.unlocks.emit({
          key: FC,
          unlockedAt: CC.achUnlockedAt,
          companion: cC
        })
      }
      markClaimed(CC) {
        const FC = this.withClaimed(CC);
        FC !== this.snapshot && (this.snapshot = FC, this.notify())
      }
      withClaimed(CC) {
        const FC = CC.filter((CC => !Object.hasOwn(this.snapshot.claims, CC)));
        if (0 === FC.length) return this.snapshot;
        const zC = Math.floor(Date.now() / 1e3),
          IC = SC(this.snapshot.claims);
        for (const wC of FC) IC[wC] = zC;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: IC
        })
      }
      withCreatorGameFirst(CC, FC) {
        var zC;
        const {
          creatorGames: IC,
          creatorSet: wC
        } = this.snapshot, cC = null === (zC = (0, kC.h)(CC)) || void 0 === zC ? void 0 : zC.scope;
        if (!wC || cC !== wC.game.scope) return IC;
        const gC = IC.filter((CC => CC.scope !== cC));
        return [{
          scope: cC,
          name: wC.game.name,
          playedAt: FC
        }, ...gC].slice(0, yC.k)
      }
      buildSnapshot(CC) {
        return (0, MC.d)(CC, this.Fn)
      }
      notify() {
        for (const CC of this.listeners) CC()
      }
    }

    function UC() {
      return {
        hasRecord: !1,
        releasedScopes: vC.b.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, IC.e)(),
        claims: (0, IC.e)(),
        counters: (0, IC.e)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, IC.e)()
      }
    }

    function SC(CC) {
      const FC = (0, IC.e)();
      for (const zC in CC) FC[zC] = CC[zC];
      return FC
    }
    const PC = new fC(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, tC.c.subscribe("connectedGameChanged", (() => {
          (0, iC.b)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(CC) {
        if (null === (0, iC.b)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, iC.b)().websocketUrl), this.queued.push(CC);
        try {
          this.flush()
        } catch (FC) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", FC), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const CC = Date.now();
        for (; this.sentAtMs.length > 0 && CC - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const FC = this.queued.shift();
          NC.gameBridge.send("achievementRequest", FC), this.sentAtMs.push(CC)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (CC) {
            this.dropQueued(), console.warn("Dropped achievement requests", CC)
          }
        }), this.sentAtMs[0] + 1e4 - CC))
      }
    })
  },
  45178: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => vC,
      e: () => kC,
      i: () => GC
    });
    var IC = zC(42812),
      wC = zC(5311),
      cC = zC(5296),
      gC = zC(5305);

    function yC(CC) {
      return (0, wC.i)() || IC.j.includes(CC)
    }

    function kC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, wC.i)() || (0, IC.h)(CC, FC, zC)
    }

    function GC(CC, FC) {
      return FC === gC.db || (0, cC.g)(FC) || ("all" === CC || CC.includes(FC)) && yC(FC)
    }
    const vC = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, wC.i)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(vC)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  42367: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      c: () => tC,
      f: () => iC,
      j: () => pC
    });
    var IC = zC(40189);
    const wC = !1,
      cC = 12e3,
      gC = 101,
      yC = IC.e,
      kC = (() => {
        const CC = (cC / 1e3) ** (1 / (gC - 2)),
          FC = 1e3 / yC,
          zC = [0, 0];
        for (let IC = 2; IC <= gC; IC++) zC.push(zC[IC - 1] + Math.round(FC * CC ** (IC - 2)) * yC);
        return zC
      })();

    function GC(CC) {
      return CC < gC ? kC[CC + 1] - kC[CC] : cC
    }

    function vC(CC) {
      return CC <= gC ? kC[Math.max(CC, 1)] : kC[gC] + (CC - gC) * cC
    }

    function pC(CC) {
      let FC;
      if (CC >= kC[gC]) FC = gC + Math.floor((CC - kC[gC]) / cC);
      else
        for (FC = 1; kC[FC + 1] <= CC;) FC++;
      return {
        level: FC,
        xpIntoLevel: CC - vC(FC),
        xpForNextLevel: GC(FC)
      }
    }
    const nC = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      MC = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function NC(CC) {
      var FC;
      return (null !== (FC = nC.findLast((FC => {
        let [, zC] = FC;
        return CC >= zC
      }))) && void 0 !== FC ? FC : nC[0])[0]
    }

    function iC(CC) {
      return MC[NC(CC)]
    }
    const tC = "trophy"
  },
  42832: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => kC,
      g: () => yC,
      h: () => nC,
      k: () => GC,
      n: () => MC
    });
    var IC = zC(156),
      wC = zC(5296),
      cC = zC(5305),
      gC = zC(5289);
    const yC = 3,
      kC = 64,
      GC = 20,
      vC = 64,
      pC = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function nC() {
      return {
        unlocks: (0, IC.e)(),
        claims: (0, IC.e)(),
        counters: (0, IC.e)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, IC.e)(),
        companions: (0, IC.e)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, IC.e)(),
        schema: pC,
        unknownFields: (0, IC.e)()
      }
    }

    function MC(CC) {
      const FC = new Set(CC.filter((CC => {
          var FC;
          return "string" === typeof CC && (null === (FC = (0, wC.h)(CC)) || void 0 === FC ? void 0 : FC.scope) === cC.db
        }))),
        zC = gC.f.filter((CC => FC.has(CC)));
      return [...new Set([...zC, ...FC])].slice(0, vC)
    }
  },
  45170: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => tC
    });
    var IC = zC(156),
      wC = zC(45178),
      cC = zC(5296),
      gC = zC(42808),
      yC = zC(5305);

    function kC(CC) {
      return (0, yC.$)(CC, Number.POSITIVE_INFINITY)
    }

    function GC(CC) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kC(CC)).reduce(((FC, zC) => FC + (0, yC.X)(CC.achievements[zC])), 0)
    }

    function vC(CC, FC, zC) {
      return kC(CC).filter((IC => {
        const wC = CC.achievements[IC].progress;
        return (null === wC || void 0 === wC ? void 0 : wC.counter) === FC && wC.target > zC
      }))
    }

    function pC(CC) {
      const FC = FC => (0, wC.e)(CC.scope, FC),
        zC = FC => (0, wC.e)(CC.scope, FC, "counter");
      return Object.keys(CC.achievements).every(FC) && Object.keys(CC.counters).every(zC) ? CC : {
        ...CC,
        achievements: (0, IC.h)(CC.achievements, FC),
        counters: (0, IC.h)(CC.counters, zC)
      }
    }

    function nC(CC, FC) {
      const zC = FC.reduce(((CC, FC) => CC + kC(FC).length), 0),
        IC = FC.filter((CC => kC(CC).length > 0)).length,
        wC = [...vC(CC, "achievements_unlocked", zC), ...vC(CC, "games_mastered", IC)],
        cC = kC(CC).flatMap((FC => {
          const zC = CC.achievements[FC].progress;
          return "achievement_xp" === (null === zC || void 0 === zC ? void 0 : zC.counter) ? [{
            id: FC,
            target: zC.target
          }] : []
        })).sort(((CC, FC) => CC.target - FC.target)),
        gC = kC(CC).filter((CC => !wC.includes(CC) && !cC.some((FC => FC.id === CC))));
      let pC = GC(CC, gC) + FC.reduce(((CC, FC) => CC + GC(FC)), 0),
        nC = 0;
      for (; nC < cC.length && cC[nC].target <= pC;) pC += (0, yC.X)(CC.achievements[cC[nC].id]), nC++;
      if (wC.push(...cC.slice(nC).map((CC => CC.id))), 0 === wC.length) return CC;
      const MC = {
        ...CC.achievements
      };
      for (const yC of wC) delete MC[yC];
      return {
        ...CC,
        achievements: MC
      }
    }
    class MC {
      constructor(CC, FC) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = CC => (0, cC.g)(CC) || null !== this.shown.getAchievementSet(CC), this.isKeyShown = CC => {
          var FC;
          const zC = null === (FC = (0, cC.h)(CC)) || void 0 === FC ? void 0 : FC.scope;
          return void 0 !== zC && ((0, cC.g)(zC) || null !== this.shown.getDefinition(CC))
        }, this.isCounterShown = CC => {
          const FC = (0, cC.h)(CC);
          if (!FC) return !1;
          if ((0, cC.g)(FC.scope)) return !0;
          const zC = this.shown.getAchievementSet(FC.scope);
          return null !== zC && Object.hasOwn(zC.counters, FC.name)
        };
        const zC = CC.sets.filter((zC => zC !== CC.globalSet && (0, wC.i)(FC, zC.scope))).map(pC),
          IC = [nC(pC(CC.globalSet), zC), ...zC],
          yC = IC.length === CC.sets.length && IC.every((FC => CC.sets.includes(FC)));
        this.shown = yC ? CC : new gC.b(IC), this.scopes = IC.map((CC => {
          let {
            scope: FC
          } = CC;
          return FC
        }))
      }
    }
    const NC = new WeakMap,
      iC = 16;

    function tC(CC, FC) {
      const zC = "all" === FC ? "*" : [...FC].sort().join(",");
      let IC = NC.get(CC);
      IC || (IC = new Map, NC.set(CC, IC));
      let wC = IC.get(zC);
      return wC || (IC.size >= iC && IC.clear(), wC = new MC(CC, FC), IC.set(zC, wC)), wC
    }
  },
  45183: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC
    });
    var IC = zC(5296),
      wC = zC(5305);

    function cC(CC, FC) {
      var zC, cC;
      const gC = (0, IC.h)(FC),
        yC = gC && CC.getAchievementSet(gC.scope),
        kC = null === (zC = CC.getDefinition(FC)) || void 0 === zC || null === (cC = zC.progress) || void 0 === cC ? void 0 : cC.counter;
      return yC && void 0 !== kC ? (0, wC.U)(yC, kC).map((CC => (0, IC.e)(yC.scope, CC))) : []
    }

    function gC(CC, FC, zC) {
      const IC = CC.indexOf(FC);
      return IC >= 0 && IC < CC.indexOf(zC) ? zC : FC
    }

    function yC(CC, FC, zC) {
      const IC = cC(CC, FC),
        wC = zC.map((CC => gC(IC, CC, FC)));
      return [...new Set(wC)]
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);