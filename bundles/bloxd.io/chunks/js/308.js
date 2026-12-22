export const id = 308;
export const ids = [308];
export const modules = {
  44524: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => pF
    });
    var EF = yF(42070),
      VF = yF(2660),
      UF = yF(5131);
    const ZF = 1e3;

    function pF(FF) {
      let LF;
      const yF = () => {
          clearTimeout(LF);
          const FF = (0, UF.C)(),
            yF = (0, EF.k)(FF);
          null !== yF && (LF = setTimeout(pF, Math.min(yF - FF + ZF, VF.c)))
        },
        pF = () => {
          FF(), yF()
        },
        uF = (0, UF.s)(pF);
      return yF(), () => {
        clearTimeout(LF), uF()
      }
    }
  },
  44517: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF,
      f: () => ZF,
      j: () => VF
    });
    var EF = yF(41653);

    function VF(FF) {
      const LF = new Map;
      for (const EF of FF) {
        var yF;
        if (EF) LF.set(EF.currency, (null !== (yF = LF.get(EF.currency)) && void 0 !== yF ? yF : 0) + EF.amount)
      }
      return [...LF].map((FF => {
        let [LF, yF] = FF;
        return {
          currency: LF,
          amount: yF
        }
      }))
    }

    function UF(FF) {
      let LF = 0;
      for (const yF of FF.achClaims) LF += yF.achXp;
      return {
        keys: FF.achClaims.map((FF => {
          let {
            achKey: LF
          } = FF;
          return LF
        })),
        xp: LF,
        rewards: VF(FF.achClaims.map((FF => {
          let {
            achReward: LF
          } = FF;
          return LF && {
            currency: LF.achCurrency,
            amount: LF.achAmount
          }
        }))),
        newLevel: EF.c ? FF.achNewLevel : null
      }
    }

    function ZF(FF, LF) {
      const yF = [FF.newLevel, LF.newLevel].filter((FF => null !== FF));
      return {
        keys: [...FF.keys, ...LF.keys],
        xp: FF.xp + LF.xp,
        rewards: VF([...FF.rewards, ...LF.rewards]),
        newLevel: 0 === yF.length ? null : Math.max(...yF)
      }
    }
  },
  44490: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => eF
    });
    var EF = yF(4422),
      VF = yF(4427),
      UF = yF(42056),
      ZF = yF(42081),
      pF = yF(44493),
      uF = yF(39442),
      HF = yF(42070),
      NF = yF(41653),
      rF = yF(44506),
      AF = yF(4415);
    class CF {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, pF.c)(LF, "all");
        this.record = FF, this.Qr = LF, this.isScopeUnlockable = yF, this.releaseNow = EF
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(FF) {
        return Object.hasOwn(this.record.unlocks, FF)
      }
      isClaimed(FF) {
        return Object.hasOwn(this.record.claims, FF)
      }
      isUnclaimed(FF) {
        return this.isUnlocked(FF) && !this.isClaimed(FF) && null !== this.Qr.getDefinition(FF) && this.release.isKeyShown(FF)
      }
      isClaimable(FF, LF) {
        return this.isUnclaimed(FF) && this.Qr.givesClaimAt(FF, LF)
      }
      getUnclaimedKeys() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((LF => {
          var yF;
          return this.isUnclaimed(LF) && (null === FF || (null === (yF = (0, EF.h)(LF)) || void 0 === yF ? void 0 : yF.scope) === FF)
        })).sort(((FF, LF) => this.record.unlocks[FF] - this.record.unlocks[LF]))
      }
      getClaimableKeys(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(LF).filter((LF => this.Qr.givesClaimAt(LF, FF)))
      }
      getCounter(FF, LF) {
        var yF;
        return FF === VF.pb && VF.I.includes(LF) ? this.getDerivedCounters()[LF] : null !== (yF = this.record.counters[(0, EF.d)(FF, LF)]) && void 0 !== yF ? yF : 0
      }
      getDerivedCounters() {
        const {
          shown: FF
        } = this.release;
        let LF = 0;
        for (const EF in this.record.unlocks) !EF.startsWith(`${VF.pb}/`) && FF.getDefinition(EF) && LF++;
        const yF = FF.sets.filter((LF => LF !== FF.globalSet && this.isSetMastered(LF))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: LF,
          achievement_xp: this.getAchievementXp(),
          games_mastered: yF
        }
      }
      getShownDerivedCounters() {
        const FF = this.getDerivedCounters(),
          LF = {};
        for (const yF of VF.I) {
          const UF = (0, EF.d)(VF.pb, yF);
          this.release.isCounterShown(UF) && (LF[UF] = FF[yF])
        }
        return LF
      }
      getAchievementXp() {
        let FF = 0;
        for (const LF in this.record.claims) {
          const yF = this.Qr.getDefinition(LF);
          yF && this.isUnlocked(LF) && (FF += (0, VF.nb)(yF))
        }
        return FF
      }
      getPlayXp() {
        var FF;
        return Math.floor(null !== (FF = this.record.counters[EF.c]) && void 0 !== FF ? FF : 0) * uF.c
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, NF.j)(this.getXp())
      }
      isSetMastered(FF) {
        const LF = (0, VF.ob)(FF);
        return (0, VF.ob)(FF, Number.POSITIVE_INFINITY).length > 0 && LF.length > 0 && LF.every((LF => this.isUnlocked((0, EF.d)(FF.scope, LF))))
      }
      applyIncrement(FF, LF, yF, EF) {
        const VF = this.addToSum(FF, LF, yF);
        return VF ? this.unlockReachedTargets(VF, LF, EF) : []
      }
      unlockCounterTargets(FF, LF, yF) {
        const EF = this.getStoredCounterSet(FF, LF, "sum");
        return EF ? this.unlockReachedTargets(EF, LF, yF) : []
      }
      applyMax(FF, LF, yF, EF) {
        return this.raiseCounter(this.getStoredCounterSet(FF, LF, "max"), FF, LF, yF, EF)
      }
      seedCounter(FF, LF, yF, EF) {
        var VF;
        return this.raiseCounter(null !== (VF = this.getStoredCounterSet(FF, LF, "sum")) && void 0 !== VF ? VF : this.getStoredCounterSet(FF, LF, "max"), FF, LF, yF, EF)
      }
      raiseCounter(FF, LF, yF, VF, UF) {
        var ZF;
        if (!FF || !(Number.isSafeInteger(VF) && VF >= 0)) return console.warn(`Ignored achievement counter ${LF}/${yF} raised to ${VF}`), [];
        const pF = (0, EF.d)(LF, yF);
        return VF <= (null !== (ZF = this.record.counters[pF]) && void 0 !== ZF ? ZF : 0) ? [] : (this.record.counters[pF] = VF, this.unlockReachedTargets(FF, yF, UF))
      }
      unlock(FF, LF, yF) {
        return this.unlockWithoutMeta(FF, LF, yF) ? [(0, EF.d)(FF, LF), ...this.evaluateDerivedUnlocks(yF)] : []
      }
      unlockWithoutMeta(FF, LF, yF) {
        const UF = (0, EF.d)(FF, LF),
          ZF = this.Qr.getDefinition(UF);
        return !ZF || ZF.progress || (0, VF.sb)(ZF, 1e3 * yF) ? (console.warn(`Ignored direct unlock of achievement ${UF}`), !1) : !(this.isUnlocked(UF) || !this.isScopeUnlockable(FF)) && (this.record.unlocks[UF] = yF, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: FF
        } = this.record, LF = AF.f.filter((LF => this.isUnlocked(LF) && !FF.includes(LF)));
        return this.record.announcedOutOfGame = (0, ZF.n)([...FF, ...LF]), LF
      }
      markModePlayed(FF, LF) {
        const yF = this.Qr.getModeKey(FF);
        return !this.record.modesPlayed.includes(yF) && this.record.modesPlayed.length < ZF.c && this.record.modesPlayed.push(yF), this.evaluateDerivedUnlocks(LF)
      }
      evaluateDerivedUnlocks(FF) {
        const LF = this.release.shown.globalSet,
          yF = [];
        let EF;
        do {
          EF = yF.length;
          const UF = this.getDerivedCounters();
          for (const EF of VF.I) Object.hasOwn(LF.counters, EF) && yF.push(...this.unlockTargetsAt(LF, EF, UF[EF], FF))
        } while (yF.length > EF);
        return yF
      }
      getUnlockSteps(FF) {
        return FF.map((FF => {
          const LF = this.Qr.getDefinition(FF);
          return {
            key: FF,
            unlockedAt: this.record.unlocks[FF],
            xp: LF ? (0, VF.nb)(LF) : 0
          }
        }))
      }
      claimWithoutMeta(FF, LF) {
        const yF = (0, EF.h)(FF);
        return !!(yF && this.isClaimable(FF, 1e3 * LF) && this.isScopeUnlockable(yF.scope)) && (this.record.claims[FF] = LF, !0)
      }
      getClaimSteps(FF) {
        const LF = FF.map((FF => this.Qr.getDefinition(FF))),
          yF = LF.map((FF => FF ? (0, VF.nb)(FF) : 0));
        let EF = this.getXp();
        for (const VF of yF) EF -= VF;
        let UF = (0, NF.j)(EF).level;
        return FF.map(((FF, VF) => {
          var ZF;
          EF += yF[VF];
          const pF = (0, NF.j)(EF).level,
            uF = LF[VF],
            rF = {
              key: FF,
              xp: uF ? (0, HF.g)(uF, 1e3 * (null !== (ZF = this.record.claims[FF]) && void 0 !== ZF ? ZF : 0)) : 0,
              newLevel: pF > UF ? pF : null
            };
          return UF = pF, rF
        }))
      }
      setShowcase(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const yF = FF.length <= ZF.g && new Set(FF).size === FF.length && FF.every((FF => this.isUnlocked(FF) && null !== this.Qr.getDefinition(FF) && this.release.isKeyShown(FF)));
        return yF && (this.record.showcase = [...FF], this.record.showcaseChosenAt = Math.max(LF, this.record.showcaseChosenAt + 1)), yF
      }
      unlockStoredTargets(FF, LF) {
        const yF = this.Qr.getAchievementSet(FF);
        return yF ? Object.keys(yF.counters).flatMap((FF => "derived" === (0, VF.Q)(yF, FF) ? [] : this.unlockReachedTargets(yF, FF, LF))) : []
      }
      getStoredCounterSet(FF, LF, yF) {
        const EF = this.Qr.getAchievementSet(FF);
        return EF && Object.hasOwn(EF.counters, LF) && (0, VF.Q)(EF, LF) === yF ? EF : null
      }
      addToSum(FF, LF, yF) {
        var VF;
        const UF = this.getStoredCounterSet(FF, LF, "sum");
        if (!UF || !(Number.isSafeInteger(yF) && yF > 0)) return console.warn(`Ignored achievement increment of ${FF}/${LF} by ${yF}`), null;
        const ZF = (0, EF.d)(FF, LF);
        return this.record.counters[ZF] = (null !== (VF = this.record.counters[ZF]) && void 0 !== VF ? VF : 0) + yF, UF
      }
      unlockReachedTargets(FF, LF, yF) {
        const VF = this.unlockTargetsAt(FF, LF, this.record.counters[(0, EF.d)(FF.scope, LF)], yF);
        return VF.length > 0 ? [...VF, ...this.evaluateDerivedUnlocks(yF)] : []
      }
      unlockTargetsAt(FF, LF, yF, UF) {
        const ZF = [];
        if (!this.isScopeUnlockable(FF.scope)) return ZF;
        for (const pF of (0, VF.W)(FF, LF)) {
          const LF = (0, EF.d)(FF.scope, pF),
            uF = FF.achievements[pF];
          !(0, VF.sb)(uF, 1e3 * UF) && !this.isUnlocked(LF) && yF >= uF.progress.target && (this.record.unlocks[LF] = UF, this.record.showcase = (0, rF.b)(this.Qr, LF, this.record.showcase), ZF.push(LF))
        }
        return ZF
      }
    }
    var JF = yF(5131);
    const GF = (0, EF.d)(VF.pb, "modes_played");

    function eF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UF.d,
        yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, JF.C)();
      const EF = {
          ...(0, ZF.i)(),
          unlocks: {
            ...FF.unlocks
          },
          claims: {
            ...FF.claims
          },
          counters: {
            ...FF.counters
          }
        },
        VF = (0, pF.c)(LF, FF.releasedScopes),
        uF = new CF(EF, LF, void 0, VF),
        HF = {
          ...FF.counters
        };
      for (const [UF, ZF] of Object.entries(uF.getShownDerivedCounters())) UF !== GF && (HF[UF] = ZF);
      const NF = uF.getClaimableKeys(yF);
      return {
        hasRecord: FF.hasRecord,
        releasedScopes: FF.releasedScopes,
        shown: VF.shown,
        scopes: [...FF.scopes],
        rewardScopes: [...FF.rewardScopes],
        unlocks: FF.unlocks,
        claims: FF.claims,
        counters: HF,
        xp: uF.getXp(),
        level: uF.getLevel(),
        unclaimed: NF,
        claimable: NF.filter((yF => LF.isClaimableIn(yF, FF.rewardScopes))),
        showcase: VF.shown.getKnownKeys(FF.showcase),
        creatorGames: FF.creatorGames,
        creatorSet: FF.creatorSet,
        companions: FF.companions,
        ...!0 === FF.hidden && {
          hidden: !0
        }
      }
    }
  },
  44512: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      AchievementClientState: () => vF,
      achievementClientState: () => wF
    });
    var EF = yF(144),
      VF = yF(22),
      UF = yF(42056),
      ZF = yF(42600),
      pF = yF(42081),
      uF = yF(4422),
      HF = yF(44506),
      NF = yF(44499),
      rF = yF(44517),
      AF = yF(44524),
      CF = yF(44490),
      JF = yF(2639),
      GF = yF(1765),
      eF = yF(1772);
    class bF {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(FF) {
        return this.listeners.add(FF), this.held.length > 0 && queueMicrotask((() => {
          const FF = this.held;
          this.held = [];
          for (const LF of FF) this.tell(LF)
        })), () => {
          this.listeners.delete(FF)
        }
      }
      emit(FF) {
        0 === this.listeners.size ? this.held.push(FF) : this.tell(FF)
      }
      dropHeld() {
        this.held = []
      }
      tell(FF) {
        for (const LF of this.listeners) LF(FF)
      }
    }
    class vF {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UF.d;
        this.sender = FF, this.Qr = LF, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new bF, this.backfills = new bF, this.claimed = new bF, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(QF())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(FF) {
        return this.listeners.add(FF), this.stopWatchingClaimXp ??= (0, AF.e)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var LF;
          (this.listeners.delete(FF), 0 === this.listeners.size) && (null === (LF = this.stopWatchingClaimXp) || void 0 === LF || LF.call(this), this.stopWatchingClaimXp = null)
        }
      }
      onUnlock(FF) {
        return this.unlocks.subscribe(FF)
      }
      onBackfill(FF) {
        return this.backfills.subscribe(FF)
      }
      onClaimed(FF) {
        return this.claimed.subscribe(FF)
      }
      setRequestSender(FF) {
        const LF = this.sender;
        return this.sender = FF, LF
      }
      applyServerMessage(FF) {
        const LF = (0, ZF.j)(FF);
        LF && this.apply(LF)
      }
      setShowcase(FF) {
        return FF.length <= pF.g && new Set(FF).size === FF.length && FF.every((FF => Object.hasOwn(this.snapshot.unlocks, FF) && null !== this.snapshot.shown.getDefinition(FF))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...FF]
        }, {
          ...this.snapshot,
          showcase: [...FF]
        })
      }
      claim(FF) {
        const LF = [...new Set(FF)].filter((FF => this.snapshot.claimable.includes(FF)));
        let yF = !1;
        for (let EF = 0; EF < LF.length; EF += ZF.e) {
          const FF = LF.slice(EF, EF + ZF.e);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: FF
            }, this.withClaimed(FF))) break;
          yF = !0
        }
        return yF
      }
      claimAll(FF) {
        const LF = this.snapshot.claimable.filter((LF => {
          var yF;
          return null === FF || (null === (yF = (0, uF.h)(LF)) || void 0 === yF ? void 0 : yF.scope) === FF
        }));
        return LF.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: FF
        }, this.withClaimed(LF))
      }
      sendShown(FF, LF) {
        const yF = this.snapshot;
        return this.snapshot = LF, this.notify(), !!this.sender.send(FF) || (this.snapshot === LF && (this.snapshot = yF, this.notify()), !1)
      }
      apply(FF) {
        switch (FF.achKind) {
          case "snapshot":
            return void this.applySnapshot(FF);
          case "unlock":
            return void this.applyUnlock(FF);
          case "claimed": {
            const LF = (0, rF.b)(FF);
            return this.markClaimed(LF.keys), this.claimed.emit(LF), void VF.j.Hr("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...FF.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const LF of FF.achKeys) this.announced.add(LF);
            return void this.backfills.emit({
              scope: FF.achScope,
              keys: FF.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(FF.achShown)
        }
      }
      applyShown(FF) {
        const LF = !FF;
        if (LF !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), LF)
            for (const FF of [this.unlocks, this.backfills, this.claimed]) FF.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...QF(),
            ...LF ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(FF) {
        var LF;
        const yF = FF.achCreatorSet;
        for (const EF of this.announced) Object.hasOwn(FF.achUnlocks, EF) || this.announced.delete(EF);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (LF = FF.achReleasedScopes) && void 0 !== LF ? LF : [],
          scopes: FF.achScopes,
          rewardScopes: FF.achRewardScopes,
          unlocks: MF(FF.achUnlocks),
          claims: MF(FF.achClaims),
          counters: MF(FF.achCounters),
          companions: MF(FF.achCompanions),
          showcase: FF.achShowcase,
          creatorGames: FF.achCreatorGames.map((FF => {
            let {
              achScope: LF,
              achGameName: yF,
              achPlayedAt: EF
            } = FF;
            return {
              scope: LF,
              name: yF,
              playedAt: EF
            }
          })),
          creatorSet: yF && {
            game: {
              scope: yF.achScope,
              name: yF.achGameName
            },
            achievements: yF.achAchievements.map((FF => {
              let {
                achId: LF,
                achTitle: yF,
                achDescription: EF,
                achTarget: VF
              } = FF;
              return {
                id: LF,
                title: yF,
                description: EF,
                ...null === VF ? {} : {
                  target: VF
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(FF) {
        const {
          achKey: LF
        } = FF;
        if (this.announced.has(LF)) return;
        this.announced.add(LF);
        const yF = {
            ...this.snapshot.unlocks,
            [LF]: FF.achUnlockedAt
          },
          EF = (0, HF.b)(this.Qr, LF, this.snapshot.showcase),
          VF = this.withCreatorGameFirst(LF, FF.achUnlockedAt),
          UF = FF.achWith,
          ZF = null === UF ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [LF]: UF
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: yF,
          showcase: EF,
          creatorGames: VF,
          companions: ZF
        }), this.notify(), this.unlocks.emit({
          key: LF,
          unlockedAt: FF.achUnlockedAt,
          companion: UF
        })
      }
      markClaimed(FF) {
        const LF = this.withClaimed(FF);
        LF !== this.snapshot && (this.snapshot = LF, this.notify())
      }
      withClaimed(FF) {
        const LF = FF.filter((FF => !Object.hasOwn(this.snapshot.claims, FF)));
        if (0 === LF.length) return this.snapshot;
        const yF = Math.floor(Date.now() / 1e3),
          EF = MF(this.snapshot.claims);
        for (const VF of LF) EF[VF] = yF;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: EF
        })
      }
      withCreatorGameFirst(FF, LF) {
        var yF;
        const {
          creatorGames: EF,
          creatorSet: VF
        } = this.snapshot, UF = null === (yF = (0, uF.h)(FF)) || void 0 === yF ? void 0 : yF.scope;
        if (!VF || UF !== VF.game.scope) return EF;
        const ZF = EF.filter((FF => FF.scope !== UF));
        return [{
          scope: UF,
          name: VF.game.name,
          playedAt: LF
        }, ...ZF].slice(0, pF.m)
      }
      buildSnapshot(FF) {
        return (0, CF.e)(FF, this.Qr)
      }
      notify() {
        for (const FF of this.listeners) FF()
      }
    }

    function QF() {
      return {
        hasRecord: !1,
        releasedScopes: NF.b.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, EF.e)(),
        claims: (0, EF.e)(),
        counters: (0, EF.e)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, EF.e)()
      }
    }

    function MF(FF) {
      const LF = (0, EF.e)();
      for (const yF in FF) LF[yF] = FF[yF];
      return LF
    }
    const wF = new vF(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, eF.b.subscribe("connectedGameChanged", (() => {
          (0, GF.b)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(FF) {
        if (null === (0, GF.b)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, GF.b)().websocketUrl), this.queued.push(FF);
        try {
          this.flush()
        } catch (LF) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", LF), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const FF = Date.now();
        for (; this.sentAtMs.length > 0 && FF - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const LF = this.queued.shift();
          JF.gameBridge.send("achievementRequest", LF), this.sentAtMs.push(FF)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (FF) {
            this.dropQueued(), console.warn("Dropped achievement requests", FF)
          }
        }), this.sentAtMs[0] + 1e4 - FF))
      }
    })
  },
  44499: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => NF,
      f: () => uF,
      j: () => HF
    });
    var EF = yF(42065),
      VF = yF(4430),
      UF = yF(4422),
      ZF = yF(4427);

    function pF(FF) {
      return (0, VF.d)() || EF.g.includes(FF)
    }

    function uF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, VF.d)() || (0, EF.f)(FF, LF, yF)
    }

    function HF(FF, LF) {
      return LF === ZF.pb || (0, UF.e)(LF) || ("all" === FF || FF.includes(LF)) && pF(LF)
    }
    const NF = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, VF.d)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(NF)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  41653: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF,
      e: () => GF,
      f: () => JF,
      j: () => rF
    });
    var EF = yF(39442);
    const VF = !1,
      UF = 12e3,
      ZF = 101,
      pF = EF.c,
      uF = (() => {
        const FF = (UF / 1e3) ** (1 / (ZF - 2)),
          LF = 1e3 / pF,
          yF = [0, 0];
        for (let EF = 2; EF <= ZF; EF++) yF.push(yF[EF - 1] + Math.round(LF * FF ** (EF - 2)) * pF);
        return yF
      })();

    function HF(FF) {
      return FF < ZF ? uF[FF + 1] - uF[FF] : UF
    }

    function NF(FF) {
      return FF <= ZF ? uF[Math.max(FF, 1)] : uF[ZF] + (FF - ZF) * UF
    }

    function rF(FF) {
      let LF;
      if (FF >= uF[ZF]) LF = ZF + Math.floor((FF - uF[ZF]) / UF);
      else
        for (LF = 1; uF[LF + 1] <= FF;) LF++;
      return {
        level: LF,
        xpIntoLevel: FF - NF(LF),
        xpForNextLevel: HF(LF)
      }
    }
    const AF = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      CF = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function JF(FF) {
      return CF[function(FF) {
        var LF;
        return (null !== (LF = AF.findLast((LF => {
          let [, yF] = LF;
          return FF >= yF
        }))) && void 0 !== LF ? LF : AF[0])[0]
      }(FF)]
    }
    const GF = "trophy"
  },
  42081: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => uF,
      g: () => pF,
      i: () => AF,
      m: () => HF,
      n: () => CF
    });
    var EF = yF(144),
      VF = yF(4422),
      UF = yF(4427),
      ZF = yF(4415);
    const pF = 3,
      uF = 64,
      HF = 20,
      NF = 64,
      rF = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function AF() {
      return {
        unlocks: (0, EF.e)(),
        claims: (0, EF.e)(),
        counters: (0, EF.e)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, EF.e)(),
        companions: (0, EF.e)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, EF.e)(),
        schema: rF,
        unknownFields: (0, EF.e)()
      }
    }

    function CF(FF) {
      const LF = new Set(FF.filter((FF => {
          var LF;
          return "string" === typeof FF && (null === (LF = (0, VF.h)(FF)) || void 0 === LF ? void 0 : LF.scope) === UF.pb
        }))),
        yF = ZF.f.filter((FF => LF.has(FF)));
      return [...new Set([...yF, ...LF])].slice(0, NF)
    }
  },
  44493: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => GF
    });
    var EF = yF(144),
      VF = yF(44499),
      UF = yF(4422),
      ZF = yF(42056),
      pF = yF(4427);

    function uF(FF) {
      return (0, pF.ob)(FF, Number.POSITIVE_INFINITY)
    }

    function HF(FF) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uF(FF)).reduce(((LF, yF) => LF + (0, pF.nb)(FF.achievements[yF])), 0)
    }

    function NF(FF, LF, yF) {
      return uF(FF).filter((EF => {
        const VF = FF.achievements[EF].progress;
        return (null === VF || void 0 === VF ? void 0 : VF.counter) === LF && VF.target > yF
      }))
    }

    function rF(FF) {
      const LF = LF => (0, VF.f)(FF.scope, LF),
        yF = LF => (0, VF.f)(FF.scope, LF, "counter");
      return Object.keys(FF.achievements).every(LF) && Object.keys(FF.counters).every(yF) ? FF : {
        ...FF,
        achievements: (0, EF.g)(FF.achievements, LF),
        counters: (0, EF.g)(FF.counters, yF)
      }
    }
    class AF {
      constructor(FF, LF) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = FF => (0, UF.e)(FF) || null !== this.shown.getAchievementSet(FF), this.isKeyShown = FF => {
          var LF;
          const yF = null === (LF = (0, UF.h)(FF)) || void 0 === LF ? void 0 : LF.scope;
          return void 0 !== yF && ((0, UF.e)(yF) || null !== this.shown.getDefinition(FF))
        }, this.isCounterShown = FF => {
          const LF = (0, UF.h)(FF);
          if (!LF) return !1;
          if ((0, UF.e)(LF.scope)) return !0;
          const yF = this.shown.getAchievementSet(LF.scope);
          return null !== yF && Object.hasOwn(yF.counters, LF.name)
        };
        const yF = FF.sets.filter((yF => yF !== FF.globalSet && (0, VF.j)(LF, yF.scope))).map(rF),
          EF = function(FF, LF) {
            const yF = LF.reduce(((FF, LF) => FF + uF(LF).length), 0),
              EF = LF.filter((FF => uF(FF).length > 0)).length,
              VF = [...NF(FF, "achievements_unlocked", yF), ...NF(FF, "games_mastered", EF)],
              UF = uF(FF).flatMap((LF => {
                const yF = FF.achievements[LF].progress;
                return "achievement_xp" === (null === yF || void 0 === yF ? void 0 : yF.counter) ? [{
                  id: LF,
                  target: yF.target
                }] : []
              })).sort(((FF, LF) => FF.target - LF.target)),
              ZF = uF(FF).filter((FF => !VF.includes(FF) && !UF.some((LF => LF.id === FF))));
            let rF = HF(FF, ZF) + LF.reduce(((FF, LF) => FF + HF(LF)), 0),
              AF = 0;
            for (; AF < UF.length && UF[AF].target <= rF;) rF += (0, pF.nb)(FF.achievements[UF[AF].id]), AF++;
            if (VF.push(...UF.slice(AF).map((FF => FF.id))), 0 === VF.length) return FF;
            const CF = {
              ...FF.achievements
            };
            for (const pF of VF) delete CF[pF];
            return {
              ...FF,
              achievements: CF
            }
          }(rF(FF.globalSet), yF),
          AF = [EF, ...yF],
          CF = AF.length === FF.sets.length && AF.every((LF => FF.sets.includes(LF)));
        this.shown = CF ? FF : new ZF.b(AF), this.scopes = AF.map((FF => {
          let {
            scope: LF
          } = FF;
          return LF
        }))
      }
    }
    const CF = new WeakMap,
      JF = 16;

    function GF(FF, LF) {
      const yF = "all" === LF ? "*" : [...LF].sort().join(",");
      let EF = CF.get(FF);
      EF || (EF = new Map, CF.set(FF, EF));
      let VF = EF.get(yF);
      return VF || (EF.size >= JF && EF.clear(), VF = new AF(FF, LF), EF.set(yF, VF)), VF
    }
  },
  44506: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF
    });
    var EF = yF(4422),
      VF = yF(4427);

    function UF(FF, LF) {
      var yF, UF;
      const ZF = (0, EF.h)(LF),
        pF = ZF && FF.getAchievementSet(ZF.scope),
        uF = null === (yF = FF.getDefinition(LF)) || void 0 === yF || null === (UF = yF.progress) || void 0 === UF ? void 0 : UF.counter;
      return pF && void 0 !== uF ? (0, VF.gb)(pF, uF).map((FF => (0, EF.d)(pF.scope, FF))) : []
    }

    function ZF(FF, LF, yF) {
      const EF = FF.indexOf(LF);
      return EF >= 0 && EF < FF.indexOf(yF) ? yF : LF
    }

    function pF(FF, LF, yF) {
      const EF = UF(FF, LF),
        VF = yF.map((FF => ZF(EF, FF, LF)));
      return [...new Set(VF)]
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);