export const id = 310;
export const ids = [310];
export const modules = {
  44970: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ
    });
    var aZ = QZ(42589),
      sZ = QZ(2662),
      GZ = QZ(5046);
    const pZ = 1e3;

    function yZ(ZZ) {
      let fZ;
      const QZ = () => {
          clearTimeout(fZ);
          const ZZ = (0, GZ.x)(),
            QZ = (0, aZ.i)(ZZ);
          null !== QZ && (fZ = setTimeout(yZ, Math.min(QZ - ZZ + pZ, sZ.c)))
        },
        yZ = () => {
          ZZ(), QZ()
        },
        rZ = (0, GZ.q)(yZ);
      return QZ(), () => {
        clearTimeout(fZ), rZ()
      }
    }
  },
  44962: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      g: () => pZ,
      h: () => sZ
    });
    var aZ = QZ(42144);

    function sZ(ZZ) {
      const fZ = new Map;
      for (const aZ of ZZ) {
        var QZ;
        if (aZ) fZ.set(aZ.currency, (null !== (QZ = fZ.get(aZ.currency)) && void 0 !== QZ ? QZ : 0) + aZ.amount)
      }
      return [...fZ].map((ZZ => {
        let [fZ, QZ] = ZZ;
        return {
          currency: fZ,
          amount: QZ
        }
      }))
    }

    function GZ(ZZ) {
      let fZ = 0;
      for (const QZ of ZZ.achClaims) fZ += QZ.achXp;
      return {
        keys: ZZ.achClaims.map((ZZ => {
          let {
            achKey: fZ
          } = ZZ;
          return fZ
        })),
        xp: fZ,
        rewards: sZ(ZZ.achClaims.map((ZZ => {
          let {
            achReward: fZ
          } = ZZ;
          return fZ && {
            currency: fZ.achCurrency,
            amount: fZ.achAmount
          }
        }))),
        newLevel: aZ.c ? ZZ.achNewLevel : null
      }
    }

    function pZ(ZZ, fZ) {
      const QZ = [ZZ.newLevel, fZ.newLevel].filter((ZZ => null !== ZZ));
      return {
        keys: [...ZZ.keys, ...fZ.keys],
        xp: ZZ.xp + fZ.xp,
        rewards: sZ([...ZZ.rewards, ...fZ.rewards]),
        newLevel: 0 === QZ.length ? null : Math.max(...QZ)
      }
    }
  },
  44931: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => qZ
    });
    var aZ = QZ(4768),
      sZ = QZ(4775),
      GZ = QZ(42574),
      pZ = QZ(42606),
      yZ = QZ(44939),
      rZ = QZ(39965),
      NZ = QZ(42589),
      gZ = QZ(42144),
      IZ = QZ(44946),
      CZ = QZ(4761);
    class KZ {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, yZ.d)(fZ, "all");
        this.record = ZZ, this.pC = fZ, this.isScopeUnlockable = QZ, this.releaseNow = aZ
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(ZZ) {
        return Object.hasOwn(this.record.unlocks, ZZ)
      }
      isClaimed(ZZ) {
        return Object.hasOwn(this.record.claims, ZZ)
      }
      isUnclaimed(ZZ) {
        return this.isUnlocked(ZZ) && !this.isClaimed(ZZ) && null !== this.pC.getDefinition(ZZ) && this.release.isKeyShown(ZZ)
      }
      isClaimable(ZZ, fZ) {
        return this.isUnclaimed(ZZ) && this.pC.givesClaimAt(ZZ, fZ)
      }
      getUnclaimedKeys() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((fZ => {
          var QZ;
          return this.isUnclaimed(fZ) && (null === ZZ || (null === (QZ = (0, aZ.i)(fZ)) || void 0 === QZ ? void 0 : QZ.scope) === ZZ)
        })).sort(((ZZ, fZ) => this.record.unlocks[ZZ] - this.record.unlocks[fZ]))
      }
      getClaimableKeys(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(fZ).filter((fZ => this.pC.givesClaimAt(fZ, ZZ)))
      }
      getCounter(ZZ, fZ) {
        var QZ;
        return ZZ === sZ.pb && sZ.G.includes(fZ) ? this.getDerivedCounters()[fZ] : null !== (QZ = this.record.counters[(0, aZ.e)(ZZ, fZ)]) && void 0 !== QZ ? QZ : 0
      }
      getDerivedCounters() {
        const {
          shown: ZZ
        } = this.release;
        let fZ = 0;
        for (const aZ in this.record.unlocks) !aZ.startsWith(`${sZ.pb}/`) && ZZ.getDefinition(aZ) && fZ++;
        const QZ = ZZ.sets.filter((fZ => fZ !== ZZ.globalSet && this.isSetMastered(fZ))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: fZ,
          achievement_xp: this.getAchievementXp(),
          games_mastered: QZ
        }
      }
      getShownDerivedCounters() {
        const ZZ = this.getDerivedCounters(),
          fZ = {};
        for (const QZ of sZ.G) {
          const GZ = (0, aZ.e)(sZ.pb, QZ);
          this.release.isCounterShown(GZ) && (fZ[GZ] = ZZ[QZ])
        }
        return fZ
      }
      getAchievementXp() {
        let ZZ = 0;
        for (const fZ in this.record.claims) {
          const QZ = this.pC.getDefinition(fZ);
          QZ && this.isUnlocked(fZ) && (ZZ += (0, sZ.ib)(QZ))
        }
        return ZZ
      }
      getPlayXp() {
        var ZZ;
        return Math.floor(null !== (ZZ = this.record.counters[aZ.b]) && void 0 !== ZZ ? ZZ : 0) * rZ.b
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, gZ.m)(this.getXp())
      }
      isSetMastered(ZZ) {
        const fZ = (0, sZ.lb)(ZZ);
        return (0, sZ.lb)(ZZ, Number.POSITIVE_INFINITY).length > 0 && fZ.length > 0 && fZ.every((fZ => this.isUnlocked((0, aZ.e)(ZZ.scope, fZ))))
      }
      applyIncrement(ZZ, fZ, QZ, aZ) {
        const sZ = this.addToSum(ZZ, fZ, QZ);
        return sZ ? this.unlockReachedTargets(sZ, fZ, aZ) : []
      }
      unlockCounterTargets(ZZ, fZ, QZ) {
        const aZ = this.getStoredCounterSet(ZZ, fZ, "sum");
        return aZ ? this.unlockReachedTargets(aZ, fZ, QZ) : []
      }
      applyMax(ZZ, fZ, QZ, aZ) {
        return this.raiseCounter(this.getStoredCounterSet(ZZ, fZ, "max"), ZZ, fZ, QZ, aZ)
      }
      seedCounter(ZZ, fZ, QZ, aZ) {
        var sZ;
        return this.raiseCounter(null !== (sZ = this.getStoredCounterSet(ZZ, fZ, "sum")) && void 0 !== sZ ? sZ : this.getStoredCounterSet(ZZ, fZ, "max"), ZZ, fZ, QZ, aZ)
      }
      raiseCounter(ZZ, fZ, QZ, sZ, GZ) {
        var pZ;
        if (!ZZ || !(Number.isSafeInteger(sZ) && sZ >= 0)) return console.warn(`Ignored achievement counter ${fZ}/${QZ} raised to ${sZ}`), [];
        const yZ = (0, aZ.e)(fZ, QZ);
        return sZ <= (null !== (pZ = this.record.counters[yZ]) && void 0 !== pZ ? pZ : 0) ? [] : (this.record.counters[yZ] = sZ, this.unlockReachedTargets(ZZ, QZ, GZ))
      }
      unlock(ZZ, fZ, QZ) {
        return this.unlockWithoutMeta(ZZ, fZ, QZ) ? [(0, aZ.e)(ZZ, fZ), ...this.evaluateDerivedUnlocks(QZ)] : []
      }
      unlockWithoutMeta(ZZ, fZ, QZ) {
        const GZ = (0, aZ.e)(ZZ, fZ),
          pZ = this.pC.getDefinition(GZ);
        return !pZ || pZ.progress || (0, sZ.rb)(pZ, 1e3 * QZ) ? (console.warn(`Ignored direct unlock of achievement ${GZ}`), !1) : !(this.isUnlocked(GZ) || !this.isScopeUnlockable(ZZ)) && (this.record.unlocks[GZ] = QZ, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: ZZ
        } = this.record, fZ = CZ.g.filter((fZ => this.isUnlocked(fZ) && !ZZ.includes(fZ)));
        return this.record.announcedOutOfGame = (0, pZ.j)([...ZZ, ...fZ]), fZ
      }
      markModePlayed(ZZ, fZ) {
        const QZ = this.pC.getModeKey(ZZ);
        return !this.record.modesPlayed.includes(QZ) && this.record.modesPlayed.length < pZ.b && this.record.modesPlayed.push(QZ), this.evaluateDerivedUnlocks(fZ)
      }
      evaluateDerivedUnlocks(ZZ) {
        const fZ = this.release.shown.globalSet,
          QZ = [];
        let aZ;
        do {
          aZ = QZ.length;
          const GZ = this.getDerivedCounters();
          for (const aZ of sZ.G) Object.hasOwn(fZ.counters, aZ) && QZ.push(...this.unlockTargetsAt(fZ, aZ, GZ[aZ], ZZ))
        } while (QZ.length > aZ);
        return QZ
      }
      getUnlockSteps(ZZ) {
        return ZZ.map((ZZ => {
          const fZ = this.pC.getDefinition(ZZ);
          return {
            key: ZZ,
            unlockedAt: this.record.unlocks[ZZ],
            xp: fZ ? (0, sZ.ib)(fZ) : 0
          }
        }))
      }
      claimWithoutMeta(ZZ, fZ) {
        const QZ = (0, aZ.i)(ZZ);
        return !!(QZ && this.isClaimable(ZZ, 1e3 * fZ) && this.isScopeUnlockable(QZ.scope)) && (this.record.claims[ZZ] = fZ, !0)
      }
      getClaimSteps(ZZ) {
        const fZ = ZZ.map((ZZ => this.pC.getDefinition(ZZ))),
          QZ = fZ.map((ZZ => ZZ ? (0, sZ.ib)(ZZ) : 0));
        let aZ = this.getXp();
        for (const sZ of QZ) aZ -= sZ;
        let GZ = (0, gZ.m)(aZ).level;
        return ZZ.map(((ZZ, sZ) => {
          var pZ;
          aZ += QZ[sZ];
          const yZ = (0, gZ.m)(aZ).level,
            rZ = fZ[sZ],
            IZ = {
              key: ZZ,
              xp: rZ ? (0, NZ.h)(rZ, 1e3 * (null !== (pZ = this.record.claims[ZZ]) && void 0 !== pZ ? pZ : 0)) : 0,
              newLevel: yZ > GZ ? yZ : null
            };
          return GZ = yZ, IZ
        }))
      }
      setShowcase(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const QZ = ZZ.length <= pZ.c && new Set(ZZ).size === ZZ.length && ZZ.every((ZZ => this.isUnlocked(ZZ) && null !== this.pC.getDefinition(ZZ) && this.release.isKeyShown(ZZ)));
        return QZ && (this.record.showcase = [...ZZ], this.record.showcaseChosenAt = Math.max(fZ, this.record.showcaseChosenAt + 1)), QZ
      }
      unlockStoredTargets(ZZ, fZ) {
        const QZ = this.pC.getAchievementSet(ZZ);
        return QZ ? Object.keys(QZ.counters).flatMap((ZZ => "derived" === (0, sZ.L)(QZ, ZZ) ? [] : this.unlockReachedTargets(QZ, ZZ, fZ))) : []
      }
      getStoredCounterSet(ZZ, fZ, QZ) {
        const aZ = this.pC.getAchievementSet(ZZ);
        return aZ && Object.hasOwn(aZ.counters, fZ) && (0, sZ.L)(aZ, fZ) === QZ ? aZ : null
      }
      addToSum(ZZ, fZ, QZ) {
        var sZ;
        const GZ = this.getStoredCounterSet(ZZ, fZ, "sum");
        if (!GZ || ! function(ZZ) {
            return Number.isSafeInteger(ZZ) && ZZ > 0
          }(QZ)) return console.warn(`Ignored achievement increment of ${ZZ}/${fZ} by ${QZ}`), null;
        const pZ = (0, aZ.e)(ZZ, fZ);
        return this.record.counters[pZ] = (null !== (sZ = this.record.counters[pZ]) && void 0 !== sZ ? sZ : 0) + QZ, GZ
      }
      unlockReachedTargets(ZZ, fZ, QZ) {
        const sZ = this.unlockTargetsAt(ZZ, fZ, this.record.counters[(0, aZ.e)(ZZ.scope, fZ)], QZ);
        return sZ.length > 0 ? [...sZ, ...this.evaluateDerivedUnlocks(QZ)] : []
      }
      unlockTargetsAt(ZZ, fZ, QZ, GZ) {
        const pZ = [];
        if (!this.isScopeUnlockable(ZZ.scope)) return pZ;
        for (const yZ of (0, sZ.W)(ZZ, fZ)) {
          const fZ = (0, aZ.e)(ZZ.scope, yZ),
            rZ = ZZ.achievements[yZ];
          !(0, sZ.rb)(rZ, 1e3 * GZ) && !this.isUnlocked(fZ) && QZ >= rZ.progress.target && (this.record.unlocks[fZ] = GZ, this.record.showcase = (0, IZ.e)(this.pC, fZ, this.record.showcase), pZ.push(fZ))
        }
        return pZ
      }
    }
    var vZ = QZ(5046);
    const uZ = (0, aZ.e)(sZ.pb, "modes_played");

    function qZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GZ.e,
        QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, vZ.x)();
      const aZ = {
          ...(0, pZ.e)(),
          unlocks: {
            ...ZZ.unlocks
          },
          claims: {
            ...ZZ.claims
          },
          counters: {
            ...ZZ.counters
          }
        },
        sZ = (0, yZ.d)(fZ, ZZ.releasedScopes),
        rZ = new KZ(aZ, fZ, void 0, sZ),
        NZ = {
          ...ZZ.counters
        };
      for (const [GZ, pZ] of Object.entries(rZ.getShownDerivedCounters())) GZ !== uZ && (NZ[GZ] = pZ);
      const gZ = rZ.getClaimableKeys(QZ);
      return {
        hasRecord: ZZ.hasRecord,
        releasedScopes: ZZ.releasedScopes,
        shown: sZ.shown,
        scopes: [...ZZ.scopes],
        rewardScopes: [...ZZ.rewardScopes],
        unlocks: ZZ.unlocks,
        claims: ZZ.claims,
        counters: NZ,
        xp: rZ.getXp(),
        level: rZ.getLevel(),
        unclaimed: gZ,
        claimable: gZ.filter((QZ => fZ.isClaimableIn(QZ, ZZ.rewardScopes))),
        showcase: sZ.shown.getKnownKeys(ZZ.showcase),
        creatorGames: ZZ.creatorGames,
        creatorSet: ZZ.creatorSet,
        companions: ZZ.companions,
        ...!0 === ZZ.hidden && {
          hidden: !0
        }
      }
    }
  },
  44959: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      AchievementClientState: () => hZ,
      achievementClientState: () => JZ
    });
    var aZ = QZ(155),
      sZ = QZ(23),
      GZ = QZ(42574),
      pZ = QZ(43044),
      yZ = QZ(42606),
      rZ = QZ(4768),
      NZ = QZ(44946),
      gZ = QZ(44944),
      IZ = QZ(44962),
      CZ = QZ(44970),
      KZ = QZ(44931),
      vZ = QZ(2637),
      uZ = QZ(1756),
      qZ = QZ(1764);
    class zZ {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(ZZ) {
        return this.listeners.add(ZZ), this.held.length > 0 && queueMicrotask((() => {
          const ZZ = this.held;
          this.held = [];
          for (const fZ of ZZ) this.tell(fZ)
        })), () => {
          this.listeners.delete(ZZ)
        }
      }
      emit(ZZ) {
        0 === this.listeners.size ? this.held.push(ZZ) : this.tell(ZZ)
      }
      dropHeld() {
        this.held = []
      }
      tell(ZZ) {
        for (const fZ of this.listeners) fZ(ZZ)
      }
    }
    class hZ {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GZ.e;
        this.sender = ZZ, this.pC = fZ, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new zZ, this.backfills = new zZ, this.claimed = new zZ, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(oZ())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(ZZ) {
        return this.listeners.add(ZZ), this.stopWatchingClaimXp ??= (0, CZ.d)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var fZ;
          (this.listeners.delete(ZZ), 0 === this.listeners.size) && (null === (fZ = this.stopWatchingClaimXp) || void 0 === fZ || fZ.call(this), this.stopWatchingClaimXp = null)
        }
      }
      onUnlock(ZZ) {
        return this.unlocks.subscribe(ZZ)
      }
      onBackfill(ZZ) {
        return this.backfills.subscribe(ZZ)
      }
      onClaimed(ZZ) {
        return this.claimed.subscribe(ZZ)
      }
      setRequestSender(ZZ) {
        const fZ = this.sender;
        return this.sender = ZZ, fZ
      }
      applyServerMessage(ZZ) {
        const fZ = (0, pZ.j)(ZZ);
        fZ && this.apply(fZ)
      }
      setShowcase(ZZ) {
        return ZZ.length <= yZ.c && new Set(ZZ).size === ZZ.length && ZZ.every((ZZ => Object.hasOwn(this.snapshot.unlocks, ZZ) && null !== this.snapshot.shown.getDefinition(ZZ))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...ZZ]
        }, {
          ...this.snapshot,
          showcase: [...ZZ]
        })
      }
      claim(ZZ) {
        const fZ = [...new Set(ZZ)].filter((ZZ => this.snapshot.claimable.includes(ZZ)));
        let QZ = !1;
        for (let aZ = 0; aZ < fZ.length; aZ += pZ.c) {
          const ZZ = fZ.slice(aZ, aZ + pZ.c);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: ZZ
            }, this.withClaimed(ZZ))) break;
          QZ = !0
        }
        return QZ
      }
      claimAll(ZZ) {
        const fZ = this.snapshot.claimable.filter((fZ => {
          var QZ;
          return null === ZZ || (null === (QZ = (0, rZ.i)(fZ)) || void 0 === QZ ? void 0 : QZ.scope) === ZZ
        }));
        return fZ.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: ZZ
        }, this.withClaimed(fZ))
      }
      sendShown(ZZ, fZ) {
        const QZ = this.snapshot;
        return this.snapshot = fZ, this.notify(), !!this.sender.send(ZZ) || (this.snapshot === fZ && (this.snapshot = QZ, this.notify()), !1)
      }
      apply(ZZ) {
        switch (ZZ.achKind) {
          case "snapshot":
            return void this.applySnapshot(ZZ);
          case "unlock":
            return void this.applyUnlock(ZZ);
          case "claimed": {
            const fZ = (0, IZ.e)(ZZ);
            return this.markClaimed(fZ.keys), this.claimed.emit(fZ), void sZ.l.jI("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...ZZ.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const fZ of ZZ.achKeys) this.announced.add(fZ);
            return void this.backfills.emit({
              scope: ZZ.achScope,
              keys: ZZ.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(ZZ.achShown)
        }
      }
      applyShown(ZZ) {
        const fZ = !ZZ;
        if (fZ !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), fZ)
            for (const ZZ of [this.unlocks, this.backfills, this.claimed]) ZZ.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...oZ(),
            ...fZ ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(ZZ) {
        var fZ;
        const QZ = ZZ.achCreatorSet;
        for (const aZ of this.announced) Object.hasOwn(ZZ.achUnlocks, aZ) || this.announced.delete(aZ);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (fZ = ZZ.achReleasedScopes) && void 0 !== fZ ? fZ : [],
          scopes: ZZ.achScopes,
          rewardScopes: ZZ.achRewardScopes,
          unlocks: nZ(ZZ.achUnlocks),
          claims: nZ(ZZ.achClaims),
          counters: nZ(ZZ.achCounters),
          companions: nZ(ZZ.achCompanions),
          showcase: ZZ.achShowcase,
          creatorGames: ZZ.achCreatorGames.map((ZZ => {
            let {
              achScope: fZ,
              achGameName: QZ,
              achPlayedAt: aZ
            } = ZZ;
            return {
              scope: fZ,
              name: QZ,
              playedAt: aZ
            }
          })),
          creatorSet: QZ && {
            game: {
              scope: QZ.achScope,
              name: QZ.achGameName
            },
            achievements: QZ.achAchievements.map((ZZ => {
              let {
                achId: fZ,
                achTitle: QZ,
                achDescription: aZ,
                achTarget: sZ
              } = ZZ;
              return {
                id: fZ,
                title: QZ,
                description: aZ,
                ...null === sZ ? {} : {
                  target: sZ
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(ZZ) {
        const {
          achKey: fZ
        } = ZZ;
        if (this.announced.has(fZ)) return;
        this.announced.add(fZ);
        const QZ = {
            ...this.snapshot.unlocks,
            [fZ]: ZZ.achUnlockedAt
          },
          aZ = (0, NZ.e)(this.pC, fZ, this.snapshot.showcase),
          sZ = this.withCreatorGameFirst(fZ, ZZ.achUnlockedAt),
          GZ = ZZ.achWith,
          pZ = null === GZ ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [fZ]: GZ
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: QZ,
          showcase: aZ,
          creatorGames: sZ,
          companions: pZ
        }), this.notify(), this.unlocks.emit({
          key: fZ,
          unlockedAt: ZZ.achUnlockedAt,
          companion: GZ
        })
      }
      markClaimed(ZZ) {
        const fZ = this.withClaimed(ZZ);
        fZ !== this.snapshot && (this.snapshot = fZ, this.notify())
      }
      withClaimed(ZZ) {
        const fZ = ZZ.filter((ZZ => !Object.hasOwn(this.snapshot.claims, ZZ)));
        if (0 === fZ.length) return this.snapshot;
        const QZ = Math.floor(Date.now() / 1e3),
          aZ = nZ(this.snapshot.claims);
        for (const sZ of fZ) aZ[sZ] = QZ;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: aZ
        })
      }
      withCreatorGameFirst(ZZ, fZ) {
        var QZ;
        const {
          creatorGames: aZ,
          creatorSet: sZ
        } = this.snapshot, GZ = null === (QZ = (0, rZ.i)(ZZ)) || void 0 === QZ ? void 0 : QZ.scope;
        if (!sZ || GZ !== sZ.game.scope) return aZ;
        const pZ = aZ.filter((ZZ => ZZ.scope !== GZ));
        return [{
          scope: GZ,
          name: sZ.game.name,
          playedAt: fZ
        }, ...pZ].slice(0, yZ.f)
      }
      buildSnapshot(ZZ) {
        return (0, KZ.d)(ZZ, this.pC)
      }
      notify() {
        for (const ZZ of this.listeners) ZZ()
      }
    }

    function oZ() {
      return {
        hasRecord: !1,
        releasedScopes: gZ.e.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, aZ.j)(),
        claims: (0, aZ.j)(),
        counters: (0, aZ.j)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, aZ.j)()
      }
    }

    function nZ(ZZ) {
      const fZ = (0, aZ.j)();
      for (const QZ in ZZ) fZ[QZ] = ZZ[QZ];
      return fZ
    }
    const JZ = new hZ(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, qZ.c.subscribe("connectedGameChanged", (() => {
          (0, uZ.e)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(ZZ) {
        if (null === (0, uZ.e)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, uZ.e)().websocketUrl), this.queued.push(ZZ);
        try {
          this.flush()
        } catch (fZ) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", fZ), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const ZZ = Date.now();
        for (; this.sentAtMs.length > 0 && ZZ - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const fZ = this.queued.shift();
          vZ.gameBridge.send("achievementRequest", fZ), this.sentAtMs.push(ZZ)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (ZZ) {
            this.dropQueued(), console.warn("Dropped achievement requests", ZZ)
          }
        }), this.sentAtMs[0] + 1e4 - ZZ))
      }
    })
  },
  44944: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => gZ,
      g: () => rZ,
      i: () => NZ
    });
    var aZ = QZ(42582),
      sZ = QZ(4783),
      GZ = QZ(4768),
      pZ = QZ(4775);

    function yZ(ZZ) {
      return (0, sZ.f)() || aZ.k.includes(ZZ)
    }

    function rZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, sZ.f)() || (0, aZ.g)(ZZ, fZ, QZ)
    }

    function NZ(ZZ, fZ) {
      return fZ === pZ.pb || (0, GZ.f)(fZ) || ("all" === ZZ || ZZ.includes(fZ)) && yZ(fZ)
    }
    const gZ = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, sZ.f)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(gZ)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  42144: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ,
      f: () => uZ,
      i: () => vZ,
      m: () => IZ
    });
    var aZ = QZ(39965);
    const sZ = !1,
      GZ = 12e3,
      pZ = 101,
      yZ = aZ.b,
      rZ = (() => {
        const ZZ = (GZ / 1e3) ** (1 / (pZ - 2)),
          fZ = 1e3 / yZ,
          QZ = [0, 0];
        for (let aZ = 2; aZ <= pZ; aZ++) QZ.push(QZ[aZ - 1] + Math.round(fZ * ZZ ** (aZ - 2)) * yZ);
        return QZ
      })();

    function NZ(ZZ) {
      return ZZ < pZ ? rZ[ZZ + 1] - rZ[ZZ] : GZ
    }

    function gZ(ZZ) {
      return ZZ <= pZ ? rZ[Math.max(ZZ, 1)] : rZ[pZ] + (ZZ - pZ) * GZ
    }

    function IZ(ZZ) {
      let fZ;
      if (ZZ >= rZ[pZ]) fZ = pZ + Math.floor((ZZ - rZ[pZ]) / GZ);
      else
        for (fZ = 1; rZ[fZ + 1] <= ZZ;) fZ++;
      return {
        level: fZ,
        xpIntoLevel: ZZ - gZ(fZ),
        xpForNextLevel: NZ(fZ)
      }
    }
    const CZ = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      KZ = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function vZ(ZZ) {
      return KZ[function(ZZ) {
        var fZ;
        return (null !== (fZ = CZ.findLast((fZ => {
          let [, QZ] = fZ;
          return ZZ >= QZ
        }))) && void 0 !== fZ ? fZ : CZ[0])[0]
      }(ZZ)]
    }
    const uZ = "trophy"
  },
  42606: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ,
      c: () => yZ,
      e: () => CZ,
      f: () => NZ,
      j: () => KZ
    });
    var aZ = QZ(155),
      sZ = QZ(4768),
      GZ = QZ(4775),
      pZ = QZ(4761);
    const yZ = 3,
      rZ = 64,
      NZ = 20,
      gZ = 64,
      IZ = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function CZ() {
      return {
        unlocks: (0, aZ.j)(),
        claims: (0, aZ.j)(),
        counters: (0, aZ.j)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, aZ.j)(),
        companions: (0, aZ.j)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, aZ.j)(),
        schema: IZ,
        unknownFields: (0, aZ.j)()
      }
    }

    function KZ(ZZ) {
      const fZ = new Set(ZZ.filter((ZZ => {
          var fZ;
          return "string" === typeof ZZ && (null === (fZ = (0, sZ.i)(ZZ)) || void 0 === fZ ? void 0 : fZ.scope) === GZ.pb
        }))),
        QZ = pZ.g.filter((ZZ => fZ.has(ZZ)));
      return [...new Set([...QZ, ...fZ])].slice(0, gZ)
    }
  },
  44939: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => uZ
    });
    var aZ = QZ(155),
      sZ = QZ(44944),
      GZ = QZ(4768),
      pZ = QZ(42574),
      yZ = QZ(4775);

    function rZ(ZZ) {
      return (0, yZ.lb)(ZZ, Number.POSITIVE_INFINITY)
    }

    function NZ(ZZ) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rZ(ZZ)).reduce(((fZ, QZ) => fZ + (0, yZ.ib)(ZZ.achievements[QZ])), 0)
    }

    function gZ(ZZ, fZ, QZ) {
      return rZ(ZZ).filter((aZ => {
        const sZ = ZZ.achievements[aZ].progress;
        return (null === sZ || void 0 === sZ ? void 0 : sZ.counter) === fZ && sZ.target > QZ
      }))
    }

    function IZ(ZZ) {
      const fZ = fZ => (0, sZ.g)(ZZ.scope, fZ),
        QZ = fZ => (0, sZ.g)(ZZ.scope, fZ, "counter");
      return Object.keys(ZZ.achievements).every(fZ) && Object.keys(ZZ.counters).every(QZ) ? ZZ : {
        ...ZZ,
        achievements: (0, aZ.n)(ZZ.achievements, fZ),
        counters: (0, aZ.n)(ZZ.counters, QZ)
      }
    }
    class CZ {
      constructor(ZZ, fZ) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = ZZ => (0, GZ.f)(ZZ) || null !== this.shown.getAchievementSet(ZZ), this.isKeyShown = ZZ => {
          var fZ;
          const QZ = null === (fZ = (0, GZ.i)(ZZ)) || void 0 === fZ ? void 0 : fZ.scope;
          return void 0 !== QZ && ((0, GZ.f)(QZ) || null !== this.shown.getDefinition(ZZ))
        }, this.isCounterShown = ZZ => {
          const fZ = (0, GZ.i)(ZZ);
          if (!fZ) return !1;
          if ((0, GZ.f)(fZ.scope)) return !0;
          const QZ = this.shown.getAchievementSet(fZ.scope);
          return null !== QZ && Object.hasOwn(QZ.counters, fZ.name)
        };
        const QZ = ZZ.sets.filter((QZ => QZ !== ZZ.globalSet && (0, sZ.i)(fZ, QZ.scope))).map(IZ),
          aZ = function(ZZ, fZ) {
            const QZ = fZ.reduce(((ZZ, fZ) => ZZ + rZ(fZ).length), 0),
              aZ = fZ.filter((ZZ => rZ(ZZ).length > 0)).length,
              sZ = [...gZ(ZZ, "achievements_unlocked", QZ), ...gZ(ZZ, "games_mastered", aZ)],
              GZ = rZ(ZZ).flatMap((fZ => {
                const QZ = ZZ.achievements[fZ].progress;
                return "achievement_xp" === (null === QZ || void 0 === QZ ? void 0 : QZ.counter) ? [{
                  id: fZ,
                  target: QZ.target
                }] : []
              })).sort(((ZZ, fZ) => ZZ.target - fZ.target)),
              pZ = rZ(ZZ).filter((ZZ => !sZ.includes(ZZ) && !GZ.some((fZ => fZ.id === ZZ))));
            let IZ = NZ(ZZ, pZ) + fZ.reduce(((ZZ, fZ) => ZZ + NZ(fZ)), 0),
              CZ = 0;
            for (; CZ < GZ.length && GZ[CZ].target <= IZ;) IZ += (0, yZ.ib)(ZZ.achievements[GZ[CZ].id]), CZ++;
            if (sZ.push(...GZ.slice(CZ).map((ZZ => ZZ.id))), 0 === sZ.length) return ZZ;
            const KZ = {
              ...ZZ.achievements
            };
            for (const yZ of sZ) delete KZ[yZ];
            return {
              ...ZZ,
              achievements: KZ
            }
          }(IZ(ZZ.globalSet), QZ),
          CZ = [aZ, ...QZ],
          KZ = CZ.length === ZZ.sets.length && CZ.every((fZ => ZZ.sets.includes(fZ)));
        this.shown = KZ ? ZZ : new pZ.b(CZ), this.scopes = CZ.map((ZZ => {
          let {
            scope: fZ
          } = ZZ;
          return fZ
        }))
      }
    }
    const KZ = new WeakMap,
      vZ = 16;

    function uZ(ZZ, fZ) {
      const QZ = "all" === fZ ? "*" : [...fZ].sort().join(",");
      let aZ = KZ.get(ZZ);
      aZ || (aZ = new Map, KZ.set(ZZ, aZ));
      let sZ = aZ.get(QZ);
      return sZ || (aZ.size >= vZ && aZ.clear(), sZ = new CZ(ZZ, fZ), aZ.set(QZ, sZ)), sZ
    }
  },
  44946: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ
    });
    var aZ = QZ(4768),
      sZ = QZ(4775);

    function GZ(ZZ, fZ) {
      var QZ, GZ;
      const pZ = (0, aZ.i)(fZ),
        yZ = pZ && ZZ.getAchievementSet(pZ.scope),
        rZ = null === (QZ = ZZ.getDefinition(fZ)) || void 0 === QZ || null === (GZ = QZ.progress) || void 0 === GZ ? void 0 : GZ.counter;
      return yZ && void 0 !== rZ ? (0, sZ.fb)(yZ, rZ).map((ZZ => (0, aZ.e)(yZ.scope, ZZ))) : []
    }

    function pZ(ZZ, fZ, QZ) {
      const aZ = ZZ.indexOf(fZ);
      return aZ >= 0 && aZ < ZZ.indexOf(QZ) ? QZ : fZ
    }

    function yZ(ZZ, fZ, QZ) {
      const aZ = GZ(ZZ, fZ),
        sZ = QZ.map((ZZ => pZ(aZ, ZZ, fZ)));
      return [...new Set(sZ)]
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);