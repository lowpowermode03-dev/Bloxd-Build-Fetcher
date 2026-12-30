export const id = 314;
export const ids = [314];
export const modules = {
  44930: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK
    });
    var pK = iK(42531),
      aK = iK(2763),
      AK = iK(5300);
    const XK = 1e3;

    function VK(KK) {
      let wK;
      const iK = () => {
          clearTimeout(wK);
          const KK = (0, AK.B)(),
            iK = (0, pK.j)(KK);
          null !== iK && (wK = setTimeout(VK, Math.min(iK - KK + XK, aK.b)))
        },
        VK = () => {
          KK(), iK()
        },
        rK = (0, AK.u)(VK);
      return iK(), () => {
        clearTimeout(wK), rK()
      }
    }
  },
  44926: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK,
      d: () => XK,
      f: () => aK
    });
    var pK = iK(42099);

    function aK(KK) {
      const wK = new Map;
      for (const pK of KK) {
        var iK;
        if (pK) wK.set(pK.currency, (null !== (iK = wK.get(pK.currency)) && void 0 !== iK ? iK : 0) + pK.amount)
      }
      return [...wK].map((KK => {
        let [wK, iK] = KK;
        return {
          currency: wK,
          amount: iK
        }
      }))
    }

    function AK(KK) {
      let wK = 0;
      for (const iK of KK.achClaims) wK += iK.achXp;
      return {
        keys: KK.achClaims.map((KK => {
          let {
            achKey: wK
          } = KK;
          return wK
        })),
        xp: wK,
        rewards: aK(KK.achClaims.map((KK => {
          let {
            achReward: wK
          } = KK;
          return wK && {
            currency: wK.achCurrency,
            amount: wK.achAmount
          }
        }))),
        newLevel: pK.c ? KK.achNewLevel : null
      }
    }

    function XK(KK, wK) {
      const iK = [KK.newLevel, wK.newLevel].filter((KK => null !== KK));
      return {
        keys: [...KK.keys, ...wK.keys],
        xp: KK.xp + wK.xp,
        rewards: aK([...KK.rewards, ...wK.rewards]),
        newLevel: 0 === iK.length ? null : Math.max(...iK)
      }
    }
  },
  44889: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => RK
    });
    var pK = iK(5207),
      aK = iK(5213),
      AK = iK(42516),
      XK = iK(42543),
      VK = iK(44896),
      rK = iK(39971),
      QK = iK(42531),
      WK = iK(42099),
      UK = iK(44904),
      vK = iK(5201);
    class sK {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, VK.e)(wK, "all");
        this.record = KK, this.xU = wK, this.isScopeUnlockable = iK, this.releaseNow = pK
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(KK) {
        return Object.hasOwn(this.record.unlocks, KK)
      }
      isClaimed(KK) {
        return Object.hasOwn(this.record.claims, KK)
      }
      isUnclaimed(KK) {
        return this.isUnlocked(KK) && !this.isClaimed(KK) && null !== this.xU.getDefinition(KK) && this.release.isKeyShown(KK)
      }
      isClaimable(KK, wK) {
        return this.isUnclaimed(KK) && this.xU.givesClaimAt(KK, wK)
      }
      getUnclaimedKeys() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((wK => {
          var iK;
          return this.isUnclaimed(wK) && (null === KK || (null === (iK = (0, pK.j)(wK)) || void 0 === iK ? void 0 : iK.scope) === KK)
        })).sort(((KK, wK) => this.record.unlocks[KK] - this.record.unlocks[wK]))
      }
      getClaimableKeys(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(wK).filter((wK => this.xU.givesClaimAt(wK, KK)))
      }
      getCounter(KK, wK) {
        var iK;
        return KK === aK.V && aK.w.includes(wK) ? this.getDerivedCounters()[wK] : null !== (iK = this.record.counters[(0, pK.e)(KK, wK)]) && void 0 !== iK ? iK : 0
      }
      getDerivedCounters() {
        const {
          shown: KK
        } = this.release;
        let wK = 0;
        for (const pK in this.record.unlocks) !pK.startsWith(`${aK.V}/`) && KK.getDefinition(pK) && wK++;
        const iK = KK.sets.filter((wK => wK !== KK.globalSet && this.isSetMastered(wK))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: wK,
          achievement_xp: this.getAchievementXp(),
          games_mastered: iK
        }
      }
      getShownDerivedCounters() {
        const KK = this.getDerivedCounters(),
          wK = {};
        for (const iK of aK.w) {
          const AK = (0, pK.e)(aK.V, iK);
          this.release.isCounterShown(AK) && (wK[AK] = KK[iK])
        }
        return wK
      }
      getAchievementXp() {
        let KK = 0;
        for (const wK in this.record.claims) {
          const iK = this.xU.getDefinition(wK);
          iK && this.isUnlocked(wK) && (KK += (0, aK.Q)(iK))
        }
        return KK
      }
      getPlayXp() {
        var KK;
        return Math.floor(null !== (KK = this.record.counters[pK.b]) && void 0 !== KK ? KK : 0) * rK.d
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, WK.f)(this.getXp())
      }
      isSetMastered(KK) {
        const wK = (0, aK.U)(KK);
        return (0, aK.U)(KK, Number.POSITIVE_INFINITY).length > 0 && wK.length > 0 && wK.every((wK => this.isUnlocked((0, pK.e)(KK.scope, wK))))
      }
      applyIncrement(KK, wK, iK, pK) {
        const aK = this.addToSum(KK, wK, iK);
        return aK ? this.unlockReachedTargets(aK, wK, pK) : []
      }
      unlockCounterTargets(KK, wK, iK) {
        const pK = this.getStoredCounterSet(KK, wK, "sum");
        return pK ? this.unlockReachedTargets(pK, wK, iK) : []
      }
      applyMax(KK, wK, iK, pK) {
        return this.raiseCounter(this.getStoredCounterSet(KK, wK, "max"), KK, wK, iK, pK)
      }
      seedCounter(KK, wK, iK, pK) {
        var aK;
        return this.raiseCounter(null !== (aK = this.getStoredCounterSet(KK, wK, "sum")) && void 0 !== aK ? aK : this.getStoredCounterSet(KK, wK, "max"), KK, wK, iK, pK)
      }
      raiseCounter(KK, wK, iK, aK, AK) {
        var XK;
        if (!KK || !(Number.isSafeInteger(aK) && aK >= 0)) return console.warn(`Ignored achievement counter ${wK}/${iK} raised to ${aK}`), [];
        const VK = (0, pK.e)(wK, iK);
        return aK <= (null !== (XK = this.record.counters[VK]) && void 0 !== XK ? XK : 0) ? [] : (this.record.counters[VK] = aK, this.unlockReachedTargets(KK, iK, AK))
      }
      unlock(KK, wK, iK) {
        return this.unlockWithoutMeta(KK, wK, iK) ? [(0, pK.e)(KK, wK), ...this.evaluateDerivedUnlocks(iK)] : []
      }
      unlockWithoutMeta(KK, wK, iK) {
        const AK = (0, pK.e)(KK, wK),
          XK = this.xU.getDefinition(AK);
        return !XK || XK.progress || (0, aK.Z)(XK, 1e3 * iK) ? (console.warn(`Ignored direct unlock of achievement ${AK}`), !1) : !(this.isUnlocked(AK) || !this.isScopeUnlockable(KK)) && (this.record.unlocks[AK] = iK, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: KK
        } = this.record, wK = vK.i.filter((wK => this.isUnlocked(wK) && !KK.includes(wK)));
        return this.record.announcedOutOfGame = (0, XK.l)([...KK, ...wK]), wK
      }
      markModePlayed(KK, wK) {
        const iK = this.xU.getModeKey(KK);
        return !this.record.modesPlayed.includes(iK) && this.record.modesPlayed.length < XK.d && this.record.modesPlayed.push(iK), this.evaluateDerivedUnlocks(wK)
      }
      evaluateDerivedUnlocks(KK) {
        const wK = this.release.shown.globalSet,
          iK = [];
        let pK;
        do {
          pK = iK.length;
          const AK = this.getDerivedCounters();
          for (const pK of aK.w) Object.hasOwn(wK.counters, pK) && iK.push(...this.unlockTargetsAt(wK, pK, AK[pK], KK))
        } while (iK.length > pK);
        return iK
      }
      getUnlockSteps(KK) {
        return KK.map((KK => {
          const wK = this.xU.getDefinition(KK);
          return {
            key: KK,
            unlockedAt: this.record.unlocks[KK],
            xp: wK ? (0, aK.Q)(wK) : 0
          }
        }))
      }
      claimWithoutMeta(KK, wK) {
        const iK = (0, pK.j)(KK);
        return !!(iK && this.isClaimable(KK, 1e3 * wK) && this.isScopeUnlockable(iK.scope)) && (this.record.claims[KK] = wK, !0)
      }
      getClaimSteps(KK) {
        const wK = KK.map((KK => this.xU.getDefinition(KK))),
          iK = wK.map((KK => KK ? (0, aK.Q)(KK) : 0));
        let pK = this.getXp();
        for (const aK of iK) pK -= aK;
        let AK = (0, WK.f)(pK).level;
        return KK.map(((KK, aK) => {
          var XK;
          pK += iK[aK];
          const VK = (0, WK.f)(pK).level,
            rK = wK[aK],
            UK = {
              key: KK,
              xp: rK ? (0, QK.i)(rK, 1e3 * (null !== (XK = this.record.claims[KK]) && void 0 !== XK ? XK : 0)) : 0,
              newLevel: VK > AK ? VK : null
            };
          return AK = VK, UK
        }))
      }
      setShowcase(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const iK = KK.length <= XK.f && new Set(KK).size === KK.length && KK.every((KK => this.isUnlocked(KK) && null !== this.xU.getDefinition(KK) && this.release.isKeyShown(KK)));
        return iK && (this.record.showcase = [...KK], this.record.showcaseChosenAt = Math.max(wK, this.record.showcaseChosenAt + 1)), iK
      }
      unlockStoredTargets(KK, wK) {
        const iK = this.xU.getAchievementSet(KK);
        return iK ? Object.keys(iK.counters).flatMap((KK => "derived" === (0, aK.y)(iK, KK) ? [] : this.unlockReachedTargets(iK, KK, wK))) : []
      }
      getStoredCounterSet(KK, wK, iK) {
        const pK = this.xU.getAchievementSet(KK);
        return pK && Object.hasOwn(pK.counters, wK) && (0, aK.y)(pK, wK) === iK ? pK : null
      }
      addToSum(KK, wK, iK) {
        var aK;
        const AK = this.getStoredCounterSet(KK, wK, "sum");
        if (!AK || ! function(KK) {
            return Number.isSafeInteger(KK) && KK > 0
          }(iK)) return console.warn(`Ignored achievement increment of ${KK}/${wK} by ${iK}`), null;
        const XK = (0, pK.e)(KK, wK);
        return this.record.counters[XK] = (null !== (aK = this.record.counters[XK]) && void 0 !== aK ? aK : 0) + iK, AK
      }
      unlockReachedTargets(KK, wK, iK) {
        const aK = this.unlockTargetsAt(KK, wK, this.record.counters[(0, pK.e)(KK.scope, wK)], iK);
        return aK.length > 0 ? [...aK, ...this.evaluateDerivedUnlocks(iK)] : []
      }
      unlockTargetsAt(KK, wK, iK, AK) {
        const XK = [];
        if (!this.isScopeUnlockable(KK.scope)) return XK;
        for (const VK of (0, aK.F)(KK, wK)) {
          const wK = (0, pK.e)(KK.scope, VK),
            rK = KK.achievements[VK];
          !(0, aK.Z)(rK, 1e3 * AK) && !this.isUnlocked(wK) && iK >= rK.progress.target && (this.record.unlocks[wK] = AK, this.record.showcase = (0, UK.e)(this.xU, wK, this.record.showcase), XK.push(wK))
        }
        return XK
      }
    }
    var jK = iK(5300);
    const tK = (0, pK.e)(aK.V, "modes_played");

    function RK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AK.e,
        iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, jK.B)();
      const pK = {
          ...(0, XK.g)(),
          unlocks: {
            ...KK.unlocks
          },
          claims: {
            ...KK.claims
          },
          counters: {
            ...KK.counters
          }
        },
        aK = (0, VK.e)(wK, KK.releasedScopes),
        rK = new sK(pK, wK, void 0, aK),
        QK = {
          ...KK.counters
        };
      for (const [AK, XK] of Object.entries(rK.getShownDerivedCounters())) AK !== tK && (QK[AK] = XK);
      const WK = rK.getClaimableKeys(iK);
      return {
        hasRecord: KK.hasRecord,
        releasedScopes: KK.releasedScopes,
        shown: aK.shown,
        scopes: [...KK.scopes],
        rewardScopes: [...KK.rewardScopes],
        unlocks: KK.unlocks,
        claims: KK.claims,
        counters: QK,
        xp: rK.getXp(),
        level: rK.getLevel(),
        unclaimed: WK,
        claimable: WK.filter((iK => wK.isClaimableIn(iK, KK.rewardScopes))),
        showcase: aK.shown.getKnownKeys(KK.showcase),
        creatorGames: KK.creatorGames,
        creatorSet: KK.creatorSet,
        companions: KK.companions,
        ...!0 === KK.hidden && {
          hidden: !0
        }
      }
    }
  },
  44918: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      AchievementClientState: () => PK,
      achievementClientState: () => qK
    });
    var pK = iK(137),
      aK = iK(29),
      AK = iK(42516),
      XK = iK(42949),
      VK = iK(42543),
      rK = iK(5207),
      QK = iK(44904),
      WK = iK(44901),
      UK = iK(44926),
      vK = iK(44930),
      sK = iK(44889),
      jK = iK(2742),
      tK = iK(1787),
      RK = iK(1798);
    class cK {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(KK) {
        return this.listeners.add(KK), this.held.length > 0 && queueMicrotask((() => {
          const KK = this.held;
          this.held = [];
          for (const wK of KK) this.tell(wK)
        })), () => {
          this.listeners.delete(KK)
        }
      }
      emit(KK) {
        0 === this.listeners.size ? this.held.push(KK) : this.tell(KK)
      }
      dropHeld() {
        this.held = []
      }
      tell(KK) {
        for (const wK of this.listeners) wK(KK)
      }
    }
    class PK {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AK.e;
        this.sender = KK, this.xU = wK, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new cK, this.backfills = new cK, this.claimed = new cK, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(uK())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(KK) {
        return this.listeners.add(KK), this.stopWatchingClaimXp ??= (0, vK.b)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var wK;
          (this.listeners.delete(KK), 0 === this.listeners.size) && (null === (wK = this.stopWatchingClaimXp) || void 0 === wK || wK.call(this), this.stopWatchingClaimXp = null)
        }
      }
      onUnlock(KK) {
        return this.unlocks.subscribe(KK)
      }
      onBackfill(KK) {
        return this.backfills.subscribe(KK)
      }
      onClaimed(KK) {
        return this.claimed.subscribe(KK)
      }
      setRequestSender(KK) {
        const wK = this.sender;
        return this.sender = KK, wK
      }
      applyServerMessage(KK) {
        const wK = (0, XK.i)(KK);
        wK && this.apply(wK)
      }
      setShowcase(KK) {
        return KK.length <= VK.f && new Set(KK).size === KK.length && KK.every((KK => Object.hasOwn(this.snapshot.unlocks, KK) && null !== this.snapshot.shown.getDefinition(KK))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...KK]
        }, {
          ...this.snapshot,
          showcase: [...KK]
        })
      }
      claim(KK) {
        const wK = [...new Set(KK)].filter((KK => this.snapshot.claimable.includes(KK)));
        let iK = !1;
        for (let pK = 0; pK < wK.length; pK += XK.e) {
          const KK = wK.slice(pK, pK + XK.e);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: KK
            }, this.withClaimed(KK))) break;
          iK = !0
        }
        return iK
      }
      claimAll(KK) {
        const wK = this.snapshot.claimable.filter((wK => {
          var iK;
          return null === KK || (null === (iK = (0, rK.j)(wK)) || void 0 === iK ? void 0 : iK.scope) === KK
        }));
        return wK.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: KK
        }, this.withClaimed(wK))
      }
      sendShown(KK, wK) {
        const iK = this.snapshot;
        return this.snapshot = wK, this.notify(), !!this.sender.send(KK) || (this.snapshot === wK && (this.snapshot = iK, this.notify()), !1)
      }
      apply(KK) {
        switch (KK.achKind) {
          case "snapshot":
            return void this.applySnapshot(KK);
          case "unlock":
            return void this.applyUnlock(KK);
          case "claimed": {
            const wK = (0, UK.c)(KK);
            return this.markClaimed(wK.keys), this.claimed.emit(wK), void aK.m.OU("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...KK.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const wK of KK.achKeys) this.announced.add(wK);
            return void this.backfills.emit({
              scope: KK.achScope,
              keys: KK.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(KK.achShown)
        }
      }
      applyShown(KK) {
        const wK = !KK;
        if (wK !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), wK)
            for (const KK of [this.unlocks, this.backfills, this.claimed]) KK.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...uK(),
            ...wK ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(KK) {
        var wK;
        const iK = KK.achCreatorSet;
        for (const pK of this.announced) Object.hasOwn(KK.achUnlocks, pK) || this.announced.delete(pK);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (wK = KK.achReleasedScopes) && void 0 !== wK ? wK : [],
          scopes: KK.achScopes,
          rewardScopes: KK.achRewardScopes,
          unlocks: YK(KK.achUnlocks),
          claims: YK(KK.achClaims),
          counters: YK(KK.achCounters),
          companions: YK(KK.achCompanions),
          showcase: KK.achShowcase,
          creatorGames: KK.achCreatorGames.map((KK => {
            let {
              achScope: wK,
              achGameName: iK,
              achPlayedAt: pK
            } = KK;
            return {
              scope: wK,
              name: iK,
              playedAt: pK
            }
          })),
          creatorSet: iK && {
            game: {
              scope: iK.achScope,
              name: iK.achGameName
            },
            achievements: iK.achAchievements.map((KK => {
              let {
                achId: wK,
                achTitle: iK,
                achDescription: pK,
                achTarget: aK
              } = KK;
              return {
                id: wK,
                title: iK,
                description: pK,
                ...null === aK ? {} : {
                  target: aK
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(KK) {
        const {
          achKey: wK
        } = KK;
        if (this.announced.has(wK)) return;
        this.announced.add(wK);
        const iK = {
            ...this.snapshot.unlocks,
            [wK]: KK.achUnlockedAt
          },
          pK = (0, QK.e)(this.xU, wK, this.snapshot.showcase),
          aK = this.withCreatorGameFirst(wK, KK.achUnlockedAt),
          AK = KK.achWith,
          XK = null === AK ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [wK]: AK
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: iK,
          showcase: pK,
          creatorGames: aK,
          companions: XK
        }), this.notify(), this.unlocks.emit({
          key: wK,
          unlockedAt: KK.achUnlockedAt,
          companion: AK
        })
      }
      markClaimed(KK) {
        const wK = this.withClaimed(KK);
        wK !== this.snapshot && (this.snapshot = wK, this.notify())
      }
      withClaimed(KK) {
        const wK = KK.filter((KK => !Object.hasOwn(this.snapshot.claims, KK)));
        if (0 === wK.length) return this.snapshot;
        const iK = Math.floor(Date.now() / 1e3),
          pK = YK(this.snapshot.claims);
        for (const aK of wK) pK[aK] = iK;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: pK
        })
      }
      withCreatorGameFirst(KK, wK) {
        var iK;
        const {
          creatorGames: pK,
          creatorSet: aK
        } = this.snapshot, AK = null === (iK = (0, rK.j)(KK)) || void 0 === iK ? void 0 : iK.scope;
        if (!aK || AK !== aK.game.scope) return pK;
        const XK = pK.filter((KK => KK.scope !== AK));
        return [{
          scope: AK,
          name: aK.game.name,
          playedAt: wK
        }, ...XK].slice(0, VK.j)
      }
      buildSnapshot(KK) {
        return (0, sK.d)(KK, this.xU)
      }
      notify() {
        for (const KK of this.listeners) KK()
      }
    }

    function uK() {
      return {
        hasRecord: !1,
        releasedScopes: WK.b.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, pK.f)(),
        claims: (0, pK.f)(),
        counters: (0, pK.f)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, pK.f)()
      }
    }

    function YK(KK) {
      const wK = (0, pK.f)();
      for (const iK in KK) wK[iK] = KK[iK];
      return wK
    }
    const qK = new PK(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, RK.d.subscribe("connectedGameChanged", (() => {
          (0, tK.b)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(KK) {
        if (null === (0, tK.b)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, tK.b)().websocketUrl), this.queued.push(KK);
        try {
          this.flush()
        } catch (wK) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", wK), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const KK = Date.now();
        for (; this.sentAtMs.length > 0 && KK - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const wK = this.queued.shift();
          jK.gameBridge.send("achievementRequest", wK), this.sentAtMs.push(KK)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (KK) {
            this.dropQueued(), console.warn("Dropped achievement requests", KK)
          }
        }), this.sentAtMs[0] + 1e4 - KK))
      }
    })
  },
  44901: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => WK,
      d: () => rK,
      h: () => QK
    });
    var pK = iK(42525),
      aK = iK(5217),
      AK = iK(5207),
      XK = iK(5213);

    function VK(KK) {
      return (0, aK.f)() || pK.i.includes(KK)
    }

    function rK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, aK.f)() || (0, pK.f)(KK, wK, iK)
    }

    function QK(KK, wK) {
      return wK === XK.V || (0, AK.i)(wK) || ("all" === KK || KK.includes(wK)) && VK(wK)
    }
    const WK = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, aK.f)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(WK)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  42099: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK,
      d: () => tK,
      e: () => jK,
      f: () => UK
    });
    var pK = iK(39971);
    const aK = !1,
      AK = 12e3,
      XK = 101,
      VK = pK.d,
      rK = (() => {
        const KK = (AK / 1e3) ** (1 / (XK - 2)),
          wK = 1e3 / VK,
          iK = [0, 0];
        for (let pK = 2; pK <= XK; pK++) iK.push(iK[pK - 1] + Math.round(wK * KK ** (pK - 2)) * VK);
        return iK
      })();

    function QK(KK) {
      return KK < XK ? rK[KK + 1] - rK[KK] : AK
    }

    function WK(KK) {
      return KK <= XK ? rK[Math.max(KK, 1)] : rK[XK] + (KK - XK) * AK
    }

    function UK(KK) {
      let wK;
      if (KK >= rK[XK]) wK = XK + Math.floor((KK - rK[XK]) / AK);
      else
        for (wK = 1; rK[wK + 1] <= KK;) wK++;
      return {
        level: wK,
        xpIntoLevel: KK - WK(wK),
        xpForNextLevel: QK(wK)
      }
    }
    const vK = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      sK = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function jK(KK) {
      return sK[function(KK) {
        var wK;
        return (null !== (wK = vK.findLast((wK => {
          let [, iK] = wK;
          return KK >= iK
        }))) && void 0 !== wK ? wK : vK[0])[0]
      }(KK)]
    }
    const tK = "trophy"
  },
  42543: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK,
      f: () => VK,
      g: () => vK,
      j: () => QK,
      l: () => sK
    });
    var pK = iK(137),
      aK = iK(5207),
      AK = iK(5213),
      XK = iK(5201);
    const VK = 3,
      rK = 64,
      QK = 20,
      WK = 64,
      UK = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function vK() {
      return {
        unlocks: (0, pK.f)(),
        claims: (0, pK.f)(),
        counters: (0, pK.f)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, pK.f)(),
        companions: (0, pK.f)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, pK.f)(),
        schema: UK,
        unknownFields: (0, pK.f)()
      }
    }

    function sK(KK) {
      const wK = new Set(KK.filter((KK => {
          var wK;
          return "string" === typeof KK && (null === (wK = (0, aK.j)(KK)) || void 0 === wK ? void 0 : wK.scope) === AK.V
        }))),
        iK = XK.i.filter((KK => wK.has(KK)));
      return [...new Set([...iK, ...wK])].slice(0, WK)
    }
  },
  44896: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => tK
    });
    var pK = iK(137),
      aK = iK(44901),
      AK = iK(5207),
      XK = iK(42516),
      VK = iK(5213);

    function rK(KK) {
      return (0, VK.U)(KK, Number.POSITIVE_INFINITY)
    }

    function QK(KK) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rK(KK)).reduce(((wK, iK) => wK + (0, VK.Q)(KK.achievements[iK])), 0)
    }

    function WK(KK, wK, iK) {
      return rK(KK).filter((pK => {
        const aK = KK.achievements[pK].progress;
        return (null === aK || void 0 === aK ? void 0 : aK.counter) === wK && aK.target > iK
      }))
    }

    function UK(KK) {
      const wK = wK => (0, aK.d)(KK.scope, wK),
        iK = wK => (0, aK.d)(KK.scope, wK, "counter");
      return Object.keys(KK.achievements).every(wK) && Object.keys(KK.counters).every(iK) ? KK : {
        ...KK,
        achievements: (0, pK.h)(KK.achievements, wK),
        counters: (0, pK.h)(KK.counters, iK)
      }
    }
    class vK {
      constructor(KK, wK) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = KK => (0, AK.i)(KK) || null !== this.shown.getAchievementSet(KK), this.isKeyShown = KK => {
          var wK;
          const iK = null === (wK = (0, AK.j)(KK)) || void 0 === wK ? void 0 : wK.scope;
          return void 0 !== iK && ((0, AK.i)(iK) || null !== this.shown.getDefinition(KK))
        }, this.isCounterShown = KK => {
          const wK = (0, AK.j)(KK);
          if (!wK) return !1;
          if ((0, AK.i)(wK.scope)) return !0;
          const iK = this.shown.getAchievementSet(wK.scope);
          return null !== iK && Object.hasOwn(iK.counters, wK.name)
        };
        const iK = KK.sets.filter((iK => iK !== KK.globalSet && (0, aK.h)(wK, iK.scope))).map(UK),
          pK = function(KK, wK) {
            const iK = wK.reduce(((KK, wK) => KK + rK(wK).length), 0),
              pK = wK.filter((KK => rK(KK).length > 0)).length,
              aK = [...WK(KK, "achievements_unlocked", iK), ...WK(KK, "games_mastered", pK)],
              AK = rK(KK).flatMap((wK => {
                const iK = KK.achievements[wK].progress;
                return "achievement_xp" === (null === iK || void 0 === iK ? void 0 : iK.counter) ? [{
                  id: wK,
                  target: iK.target
                }] : []
              })).sort(((KK, wK) => KK.target - wK.target)),
              XK = rK(KK).filter((KK => !aK.includes(KK) && !AK.some((wK => wK.id === KK))));
            let UK = QK(KK, XK) + wK.reduce(((KK, wK) => KK + QK(wK)), 0),
              vK = 0;
            for (; vK < AK.length && AK[vK].target <= UK;) UK += (0, VK.Q)(KK.achievements[AK[vK].id]), vK++;
            if (aK.push(...AK.slice(vK).map((KK => KK.id))), 0 === aK.length) return KK;
            const sK = {
              ...KK.achievements
            };
            for (const VK of aK) delete sK[VK];
            return {
              ...KK,
              achievements: sK
            }
          }(UK(KK.globalSet), iK),
          vK = [pK, ...iK],
          sK = vK.length === KK.sets.length && vK.every((wK => KK.sets.includes(wK)));
        this.shown = sK ? KK : new XK.d(vK), this.scopes = vK.map((KK => {
          let {
            scope: wK
          } = KK;
          return wK
        }))
      }
    }
    const sK = new WeakMap,
      jK = 16;

    function tK(KK, wK) {
      const iK = "all" === wK ? "*" : [...wK].sort().join(",");
      let pK = sK.get(KK);
      pK || (pK = new Map, sK.set(KK, pK));
      let aK = pK.get(iK);
      return aK || (pK.size >= jK && pK.clear(), aK = new vK(KK, wK), pK.set(iK, aK)), aK
    }
  },
  44904: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => VK
    });
    var pK = iK(5207),
      aK = iK(5213);

    function AK(KK, wK) {
      var iK, AK;
      const XK = (0, pK.j)(wK),
        VK = XK && KK.getAchievementSet(XK.scope),
        rK = null === (iK = KK.getDefinition(wK)) || void 0 === iK || null === (AK = iK.progress) || void 0 === AK ? void 0 : AK.counter;
      return VK && void 0 !== rK ? (0, aK.O)(VK, rK).map((KK => (0, pK.e)(VK.scope, KK))) : []
    }

    function XK(KK, wK, iK) {
      const pK = KK.indexOf(wK);
      return pK >= 0 && pK < KK.indexOf(iK) ? iK : wK
    }

    function VK(KK, wK, iK) {
      const pK = AK(KK, wK),
        aK = iK.map((KK => XK(pK, KK, wK)));
      return [...new Set(aK)]
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);