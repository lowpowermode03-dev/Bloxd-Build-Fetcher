export const id = 314;
export const ids = [314];
export const modules = {
  44898: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh
    });
    var xh = Bh(42555),
      Vh = Bh(2669),
      kh = Bh(5157);
    const Oh = 1e3;

    function vh(hh) {
      let bh;
      const Bh = () => {
          clearTimeout(bh);
          const hh = (0, kh.C)(),
            Bh = (0, xh.h)(hh);
          null !== Bh && (bh = setTimeout(vh, Math.min(Bh - hh + Oh, Vh.c)))
        },
        vh = () => {
          hh(), Bh()
        },
        Zh = (0, kh.u)(vh);
      return Bh(), () => {
        clearTimeout(bh), Zh()
      }
    }
  },
  44892: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => kh,
      f: () => Oh,
      i: () => Vh
    });
    var xh = Bh(42090);

    function Vh(hh) {
      const bh = new Map;
      for (const xh of hh) {
        var Bh;
        if (xh) bh.set(xh.currency, (null !== (Bh = bh.get(xh.currency)) && void 0 !== Bh ? Bh : 0) + xh.amount)
      }
      return [...bh].map((hh => {
        let [bh, Bh] = hh;
        return {
          currency: bh,
          amount: Bh
        }
      }))
    }

    function kh(hh) {
      let bh = 0;
      for (const Bh of hh.achClaims) bh += Bh.achXp;
      return {
        keys: hh.achClaims.map((hh => {
          let {
            achKey: bh
          } = hh;
          return bh
        })),
        xp: bh,
        rewards: Vh(hh.achClaims.map((hh => {
          let {
            achReward: bh
          } = hh;
          return bh && {
            currency: bh.achCurrency,
            amount: bh.achAmount
          }
        }))),
        newLevel: xh.c ? hh.achNewLevel : null
      }
    }

    function Oh(hh, bh) {
      const Bh = [hh.newLevel, bh.newLevel].filter((hh => null !== hh));
      return {
        keys: [...hh.keys, ...bh.keys],
        xp: hh.xp + bh.xp,
        rewards: Vh([...hh.rewards, ...bh.rewards]),
        newLevel: 0 === Bh.length ? null : Math.max(...Bh)
      }
    }
  },
  44869: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => fh
    });
    var xh = Bh(5049),
      Vh = Bh(5052),
      kh = Bh(42542),
      Oh = Bh(42566),
      vh = Bh(44872),
      Zh = Bh(39936),
      Rh = Bh(42555),
      nh = Bh(42090),
      oh = Bh(44885),
      Wh = Bh(5042);
    class Th {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vh.c)(bh, "all");
        this.record = hh, this.TW = bh, this.isScopeUnlockable = Bh, this.releaseNow = xh
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(hh) {
        return Object.hasOwn(this.record.unlocks, hh)
      }
      isClaimed(hh) {
        return Object.hasOwn(this.record.claims, hh)
      }
      isUnclaimed(hh) {
        return this.isUnlocked(hh) && !this.isClaimed(hh) && null !== this.TW.getDefinition(hh) && this.release.isKeyShown(hh)
      }
      isClaimable(hh, bh) {
        return this.isUnclaimed(hh) && this.TW.givesClaimAt(hh, bh)
      }
      getUnclaimedKeys() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((bh => {
          var Bh;
          return this.isUnclaimed(bh) && (null === hh || (null === (Bh = (0, xh.q)(bh)) || void 0 === Bh ? void 0 : Bh.scope) === hh)
        })).sort(((hh, bh) => this.record.unlocks[hh] - this.record.unlocks[bh]))
      }
      getClaimableKeys(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(bh).filter((bh => this.TW.givesClaimAt(bh, hh)))
      }
      getCounter(hh, bh) {
        var Bh;
        return hh === Vh.qb && Vh.J.includes(bh) ? this.getDerivedCounters()[bh] : null !== (Bh = this.record.counters[(0, xh.i)(hh, bh)]) && void 0 !== Bh ? Bh : 0
      }
      getDerivedCounters() {
        const {
          shown: hh
        } = this.release;
        let bh = 0;
        for (const xh in this.record.unlocks) !xh.startsWith(`${Vh.qb}/`) && hh.getDefinition(xh) && bh++;
        const Bh = hh.sets.filter((bh => bh !== hh.globalSet && this.isSetMastered(bh))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: bh,
          achievement_xp: this.getAchievementXp(),
          games_mastered: Bh
        }
      }
      getShownDerivedCounters() {
        const hh = this.getDerivedCounters(),
          bh = {};
        for (const Bh of Vh.J) {
          const kh = (0, xh.i)(Vh.qb, Bh);
          this.release.isCounterShown(kh) && (bh[kh] = hh[Bh])
        }
        return bh
      }
      getAchievementXp() {
        let hh = 0;
        for (const bh in this.record.claims) {
          const Bh = this.TW.getDefinition(bh);
          Bh && this.isUnlocked(bh) && (hh += (0, Vh.mb)(Bh))
        }
        return hh
      }
      getPlayXp() {
        var hh;
        return Math.floor(null !== (hh = this.record.counters[xh.e]) && void 0 !== hh ? hh : 0) * Zh.c
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, nh.j)(this.getXp())
      }
      isSetMastered(hh) {
        const bh = (0, Vh.ob)(hh);
        return (0, Vh.ob)(hh, Number.POSITIVE_INFINITY).length > 0 && bh.length > 0 && bh.every((bh => this.isUnlocked((0, xh.i)(hh.scope, bh))))
      }
      applyIncrement(hh, bh, Bh, xh) {
        const Vh = this.addToSum(hh, bh, Bh);
        return Vh ? this.unlockReachedTargets(Vh, bh, xh) : []
      }
      unlockCounterTargets(hh, bh, Bh) {
        const xh = this.getStoredCounterSet(hh, bh, "sum");
        return xh ? this.unlockReachedTargets(xh, bh, Bh) : []
      }
      applyMax(hh, bh, Bh, xh) {
        return this.raiseCounter(this.getStoredCounterSet(hh, bh, "max"), hh, bh, Bh, xh)
      }
      seedCounter(hh, bh, Bh, xh) {
        var Vh;
        return this.raiseCounter(null !== (Vh = this.getStoredCounterSet(hh, bh, "sum")) && void 0 !== Vh ? Vh : this.getStoredCounterSet(hh, bh, "max"), hh, bh, Bh, xh)
      }
      raiseCounter(hh, bh, Bh, Vh, kh) {
        var Oh;
        if (!hh || !(Number.isSafeInteger(Vh) && Vh >= 0)) return console.warn(`Ignored achievement counter ${bh}/${Bh} raised to ${Vh}`), [];
        const vh = (0, xh.i)(bh, Bh);
        return Vh <= (null !== (Oh = this.record.counters[vh]) && void 0 !== Oh ? Oh : 0) ? [] : (this.record.counters[vh] = Vh, this.unlockReachedTargets(hh, Bh, kh))
      }
      unlock(hh, bh, Bh) {
        return this.unlockWithoutMeta(hh, bh, Bh) ? [(0, xh.i)(hh, bh), ...this.evaluateDerivedUnlocks(Bh)] : []
      }
      unlockWithoutMeta(hh, bh, Bh) {
        const kh = (0, xh.i)(hh, bh),
          Oh = this.TW.getDefinition(kh);
        return !Oh || Oh.progress || (0, Vh.ub)(Oh, 1e3 * Bh) ? (console.warn(`Ignored direct unlock of achievement ${kh}`), !1) : !(this.isUnlocked(kh) || !this.isScopeUnlockable(hh)) && (this.record.unlocks[kh] = Bh, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: hh
        } = this.record, bh = Wh.f.filter((bh => this.isUnlocked(bh) && !hh.includes(bh)));
        return this.record.announcedOutOfGame = (0, Oh.i)([...hh, ...bh]), bh
      }
      markModePlayed(hh, bh) {
        const Bh = this.TW.getModeKey(hh);
        return !this.record.modesPlayed.includes(Bh) && this.record.modesPlayed.length < Oh.b && this.record.modesPlayed.push(Bh), this.evaluateDerivedUnlocks(bh)
      }
      evaluateDerivedUnlocks(hh) {
        const bh = this.release.shown.globalSet,
          Bh = [];
        let xh;
        do {
          xh = Bh.length;
          const kh = this.getDerivedCounters();
          for (const xh of Vh.J) Object.hasOwn(bh.counters, xh) && Bh.push(...this.unlockTargetsAt(bh, xh, kh[xh], hh))
        } while (Bh.length > xh);
        return Bh
      }
      getUnlockSteps(hh) {
        return hh.map((hh => {
          const bh = this.TW.getDefinition(hh);
          return {
            key: hh,
            unlockedAt: this.record.unlocks[hh],
            xp: bh ? (0, Vh.mb)(bh) : 0
          }
        }))
      }
      claimWithoutMeta(hh, bh) {
        const Bh = (0, xh.q)(hh);
        return !!(Bh && this.isClaimable(hh, 1e3 * bh) && this.isScopeUnlockable(Bh.scope)) && (this.record.claims[hh] = bh, !0)
      }
      getClaimSteps(hh) {
        const bh = hh.map((hh => this.TW.getDefinition(hh))),
          Bh = bh.map((hh => hh ? (0, Vh.mb)(hh) : 0));
        let xh = this.getXp();
        for (const Vh of Bh) xh -= Vh;
        let kh = (0, nh.j)(xh).level;
        return hh.map(((hh, Vh) => {
          var Oh;
          xh += Bh[Vh];
          const vh = (0, nh.j)(xh).level,
            Zh = bh[Vh],
            oh = {
              key: hh,
              xp: Zh ? (0, Rh.g)(Zh, 1e3 * (null !== (Oh = this.record.claims[hh]) && void 0 !== Oh ? Oh : 0)) : 0,
              newLevel: vh > kh ? vh : null
            };
          return kh = vh, oh
        }))
      }
      setShowcase(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Bh = hh.length <= Oh.d && new Set(hh).size === hh.length && hh.every((hh => this.isUnlocked(hh) && null !== this.TW.getDefinition(hh) && this.release.isKeyShown(hh)));
        return Bh && (this.record.showcase = [...hh], this.record.showcaseChosenAt = Math.max(bh, this.record.showcaseChosenAt + 1)), Bh
      }
      unlockStoredTargets(hh, bh) {
        const Bh = this.TW.getAchievementSet(hh);
        return Bh ? Object.keys(Bh.counters).flatMap((hh => "derived" === (0, Vh.O)(Bh, hh) ? [] : this.unlockReachedTargets(Bh, hh, bh))) : []
      }
      getStoredCounterSet(hh, bh, Bh) {
        const xh = this.TW.getAchievementSet(hh);
        return xh && Object.hasOwn(xh.counters, bh) && (0, Vh.O)(xh, bh) === Bh ? xh : null
      }
      addToSum(hh, bh, Bh) {
        var Vh;
        const kh = this.getStoredCounterSet(hh, bh, "sum");
        if (!kh || ! function(hh) {
            return Number.isSafeInteger(hh) && hh > 0
          }(Bh)) return console.warn(`Ignored achievement increment of ${hh}/${bh} by ${Bh}`), null;
        const Oh = (0, xh.i)(hh, bh);
        return this.record.counters[Oh] = (null !== (Vh = this.record.counters[Oh]) && void 0 !== Vh ? Vh : 0) + Bh, kh
      }
      unlockReachedTargets(hh, bh, Bh) {
        const Vh = this.unlockTargetsAt(hh, bh, this.record.counters[(0, xh.i)(hh.scope, bh)], Bh);
        return Vh.length > 0 ? [...Vh, ...this.evaluateDerivedUnlocks(Bh)] : []
      }
      unlockTargetsAt(hh, bh, Bh, kh) {
        const Oh = [];
        if (!this.isScopeUnlockable(hh.scope)) return Oh;
        for (const vh of (0, Vh.T)(hh, bh)) {
          const bh = (0, xh.i)(hh.scope, vh),
            Zh = hh.achievements[vh];
          !(0, Vh.ub)(Zh, 1e3 * kh) && !this.isUnlocked(bh) && Bh >= Zh.progress.target && (this.record.unlocks[bh] = kh, this.record.showcase = (0, oh.c)(this.TW, bh, this.record.showcase), Oh.push(bh))
        }
        return Oh
      }
    }
    var Hh = Bh(5157);
    const th = (0, xh.i)(Vh.qb, "modes_played");

    function fh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kh.e,
        Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Hh.C)();
      const xh = {
          ...(0, Oh.g)(),
          unlocks: {
            ...hh.unlocks
          },
          claims: {
            ...hh.claims
          },
          counters: {
            ...hh.counters
          }
        },
        Vh = (0, vh.c)(bh, hh.releasedScopes),
        Zh = new Th(xh, bh, void 0, Vh),
        Rh = {
          ...hh.counters
        };
      for (const [kh, Oh] of Object.entries(Zh.getShownDerivedCounters())) kh !== th && (Rh[kh] = Oh);
      const nh = Zh.getClaimableKeys(Bh);
      return {
        hasRecord: hh.hasRecord,
        releasedScopes: hh.releasedScopes,
        shown: Vh.shown,
        scopes: [...hh.scopes],
        rewardScopes: [...hh.rewardScopes],
        unlocks: hh.unlocks,
        claims: hh.claims,
        counters: Rh,
        xp: Zh.getXp(),
        level: Zh.getLevel(),
        unclaimed: nh,
        claimable: nh.filter((Bh => bh.isClaimableIn(Bh, hh.rewardScopes))),
        showcase: Vh.shown.getKnownKeys(hh.showcase),
        creatorGames: hh.creatorGames,
        creatorSet: hh.creatorSet,
        companions: hh.companions,
        ...!0 === hh.hidden && {
          hidden: !0
        }
      }
    }
  },
  44890: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      AchievementClientState: () => Kh,
      achievementClientState: () => lh
    });
    var xh = Bh(119),
      Vh = Bh(23),
      kh = Bh(42542),
      Oh = Bh(42963),
      vh = Bh(42566),
      Zh = Bh(5049),
      Rh = Bh(44885),
      nh = Bh(44881),
      oh = Bh(44892),
      Wh = Bh(44898),
      Th = Bh(44869),
      Hh = Bh(2639),
      th = Bh(1748),
      fh = Bh(1760);
    class Xh {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(hh) {
        return this.listeners.add(hh), this.held.length > 0 && queueMicrotask((() => {
          const hh = this.held;
          this.held = [];
          for (const bh of hh) this.tell(bh)
        })), () => {
          this.listeners.delete(hh)
        }
      }
      emit(hh) {
        0 === this.listeners.size ? this.held.push(hh) : this.tell(hh)
      }
      dropHeld() {
        this.held = []
      }
      tell(hh) {
        for (const bh of this.listeners) bh(hh)
      }
    }
    class Kh {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kh.e;
        this.sender = hh, this.TW = bh, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Xh, this.backfills = new Xh, this.claimed = new Xh, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(mh())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(hh) {
        return this.listeners.add(hh), this.stopWatchingClaimXp ??= (0, Wh.e)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var bh;
          (this.listeners.delete(hh), 0 === this.listeners.size) && (null === (bh = this.stopWatchingClaimXp) || void 0 === bh || bh.call(this), this.stopWatchingClaimXp = null)
        }
      }
      onUnlock(hh) {
        return this.unlocks.subscribe(hh)
      }
      onBackfill(hh) {
        return this.backfills.subscribe(hh)
      }
      onClaimed(hh) {
        return this.claimed.subscribe(hh)
      }
      setRequestSender(hh) {
        const bh = this.sender;
        return this.sender = hh, bh
      }
      applyServerMessage(hh) {
        const bh = (0, Oh.g)(hh);
        bh && this.apply(bh)
      }
      setShowcase(hh) {
        return hh.length <= vh.d && new Set(hh).size === hh.length && hh.every((hh => Object.hasOwn(this.snapshot.unlocks, hh) && null !== this.snapshot.shown.getDefinition(hh))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...hh]
        }, {
          ...this.snapshot,
          showcase: [...hh]
        })
      }
      claim(hh) {
        const bh = [...new Set(hh)].filter((hh => this.snapshot.claimable.includes(hh)));
        let Bh = !1;
        for (let xh = 0; xh < bh.length; xh += Oh.d) {
          const hh = bh.slice(xh, xh + Oh.d);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: hh
            }, this.withClaimed(hh))) break;
          Bh = !0
        }
        return Bh
      }
      claimAll(hh) {
        const bh = this.snapshot.claimable.filter((bh => {
          var Bh;
          return null === hh || (null === (Bh = (0, Zh.q)(bh)) || void 0 === Bh ? void 0 : Bh.scope) === hh
        }));
        return bh.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: hh
        }, this.withClaimed(bh))
      }
      sendShown(hh, bh) {
        const Bh = this.snapshot;
        return this.snapshot = bh, this.notify(), !!this.sender.send(hh) || (this.snapshot === bh && (this.snapshot = Bh, this.notify()), !1)
      }
      apply(hh) {
        switch (hh.achKind) {
          case "snapshot":
            return void this.applySnapshot(hh);
          case "unlock":
            return void this.applyUnlock(hh);
          case "claimed": {
            const bh = (0, oh.e)(hh);
            return this.markClaimed(bh.keys), this.claimed.emit(bh), void Vh.i.OW("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...hh.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const bh of hh.achKeys) this.announced.add(bh);
            return void this.backfills.emit({
              scope: hh.achScope,
              keys: hh.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(hh.achShown)
        }
      }
      applyShown(hh) {
        const bh = !hh;
        if (bh !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), bh)
            for (const hh of [this.unlocks, this.backfills, this.claimed]) hh.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...mh(),
            ...bh ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(hh) {
        var bh;
        const Bh = hh.achCreatorSet;
        for (const xh of this.announced) Object.hasOwn(hh.achUnlocks, xh) || this.announced.delete(xh);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (bh = hh.achReleasedScopes) && void 0 !== bh ? bh : [],
          scopes: hh.achScopes,
          rewardScopes: hh.achRewardScopes,
          unlocks: wh(hh.achUnlocks),
          claims: wh(hh.achClaims),
          counters: wh(hh.achCounters),
          companions: wh(hh.achCompanions),
          showcase: hh.achShowcase,
          creatorGames: hh.achCreatorGames.map((hh => {
            let {
              achScope: bh,
              achGameName: Bh,
              achPlayedAt: xh
            } = hh;
            return {
              scope: bh,
              name: Bh,
              playedAt: xh
            }
          })),
          creatorSet: Bh && {
            game: {
              scope: Bh.achScope,
              name: Bh.achGameName
            },
            achievements: Bh.achAchievements.map((hh => {
              let {
                achId: bh,
                achTitle: Bh,
                achDescription: xh,
                achTarget: Vh
              } = hh;
              return {
                id: bh,
                title: Bh,
                description: xh,
                ...null === Vh ? {} : {
                  target: Vh
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(hh) {
        const {
          achKey: bh
        } = hh;
        if (this.announced.has(bh)) return;
        this.announced.add(bh);
        const Bh = {
            ...this.snapshot.unlocks,
            [bh]: hh.achUnlockedAt
          },
          xh = (0, Rh.c)(this.TW, bh, this.snapshot.showcase),
          Vh = this.withCreatorGameFirst(bh, hh.achUnlockedAt),
          kh = hh.achWith,
          Oh = null === kh ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [bh]: kh
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: Bh,
          showcase: xh,
          creatorGames: Vh,
          companions: Oh
        }), this.notify(), this.unlocks.emit({
          key: bh,
          unlockedAt: hh.achUnlockedAt,
          companion: kh
        })
      }
      markClaimed(hh) {
        const bh = this.withClaimed(hh);
        bh !== this.snapshot && (this.snapshot = bh, this.notify())
      }
      withClaimed(hh) {
        const bh = hh.filter((hh => !Object.hasOwn(this.snapshot.claims, hh)));
        if (0 === bh.length) return this.snapshot;
        const Bh = Math.floor(Date.now() / 1e3),
          xh = wh(this.snapshot.claims);
        for (const Vh of bh) xh[Vh] = Bh;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: xh
        })
      }
      withCreatorGameFirst(hh, bh) {
        var Bh;
        const {
          creatorGames: xh,
          creatorSet: Vh
        } = this.snapshot, kh = null === (Bh = (0, Zh.q)(hh)) || void 0 === Bh ? void 0 : Bh.scope;
        if (!Vh || kh !== Vh.game.scope) return xh;
        const Oh = xh.filter((hh => hh.scope !== kh));
        return [{
          scope: kh,
          name: Vh.game.name,
          playedAt: bh
        }, ...Oh].slice(0, vh.h)
      }
      buildSnapshot(hh) {
        return (0, Th.e)(hh, this.TW)
      }
      notify() {
        for (const hh of this.listeners) hh()
      }
    }

    function mh() {
      return {
        hasRecord: !1,
        releasedScopes: nh.d.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, xh.f)(),
        claims: (0, xh.f)(),
        counters: (0, xh.f)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, xh.f)()
      }
    }

    function wh(hh) {
      const bh = (0, xh.f)();
      for (const Bh in hh) bh[Bh] = hh[Bh];
      return bh
    }
    const lh = new Kh(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, fh.b.subscribe("connectedGameChanged", (() => {
          (0, th.c)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(hh) {
        if (null === (0, th.c)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, th.c)().websocketUrl), this.queued.push(hh);
        try {
          this.flush()
        } catch (bh) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", bh), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const hh = Date.now();
        for (; this.sentAtMs.length > 0 && hh - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const bh = this.queued.shift();
          Hh.gameBridge.send("achievementRequest", bh), this.sentAtMs.push(hh)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (hh) {
            this.dropQueued(), console.warn("Dropped achievement requests", hh)
          }
        }), this.sentAtMs[0] + 1e4 - hh))
      }
    })
  },
  44881: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => nh,
      f: () => Zh,
      g: () => Rh
    });
    var xh = Bh(42551),
      Vh = Bh(5060),
      kh = Bh(5049),
      Oh = Bh(5052);

    function vh(hh) {
      return (0, Vh.d)() || xh.h.includes(hh)
    }

    function Zh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, Vh.d)() || (0, xh.e)(hh, bh, Bh)
    }

    function Rh(hh, bh) {
      return bh === Oh.qb || (0, kh.m)(bh) || ("all" === hh || hh.includes(bh)) && vh(bh)
    }
    const nh = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, Vh.d)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(nh)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  42090: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh,
      e: () => th,
      f: () => Hh,
      j: () => oh
    });
    var xh = Bh(39936);
    const Vh = !1,
      kh = 12e3,
      Oh = 101,
      vh = xh.c,
      Zh = (() => {
        const hh = (kh / 1e3) ** (1 / (Oh - 2)),
          bh = 1e3 / vh,
          Bh = [0, 0];
        for (let xh = 2; xh <= Oh; xh++) Bh.push(Bh[xh - 1] + Math.round(bh * hh ** (xh - 2)) * vh);
        return Bh
      })();

    function Rh(hh) {
      return hh < Oh ? Zh[hh + 1] - Zh[hh] : kh
    }

    function nh(hh) {
      return hh <= Oh ? Zh[Math.max(hh, 1)] : Zh[Oh] + (hh - Oh) * kh
    }

    function oh(hh) {
      let bh;
      if (hh >= Zh[Oh]) bh = Oh + Math.floor((hh - Zh[Oh]) / kh);
      else
        for (bh = 1; Zh[bh + 1] <= hh;) bh++;
      return {
        level: bh,
        xpIntoLevel: hh - nh(bh),
        xpForNextLevel: Rh(bh)
      }
    }
    const Wh = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Th = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Hh(hh) {
      return Th[function(hh) {
        var bh;
        return (null !== (bh = Wh.findLast((bh => {
          let [, Bh] = bh;
          return hh >= Bh
        }))) && void 0 !== bh ? bh : Wh[0])[0]
      }(hh)]
    }
    const th = "trophy"
  },
  42566: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Zh,
      d: () => vh,
      g: () => Wh,
      h: () => Rh,
      i: () => Th
    });
    var xh = Bh(119),
      Vh = Bh(5049),
      kh = Bh(5052),
      Oh = Bh(5042);
    const vh = 3,
      Zh = 64,
      Rh = 20,
      nh = 64,
      oh = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function Wh() {
      return {
        unlocks: (0, xh.f)(),
        claims: (0, xh.f)(),
        counters: (0, xh.f)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, xh.f)(),
        companions: (0, xh.f)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, xh.f)(),
        schema: oh,
        unknownFields: (0, xh.f)()
      }
    }

    function Th(hh) {
      const bh = new Set(hh.filter((hh => {
          var bh;
          return "string" === typeof hh && (null === (bh = (0, Vh.q)(hh)) || void 0 === bh ? void 0 : bh.scope) === kh.qb
        }))),
        Bh = Oh.f.filter((hh => bh.has(hh)));
      return [...new Set([...Bh, ...bh])].slice(0, nh)
    }
  },
  44872: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => th
    });
    var xh = Bh(119),
      Vh = Bh(44881),
      kh = Bh(5049),
      Oh = Bh(42542),
      vh = Bh(5052);

    function Zh(hh) {
      return (0, vh.ob)(hh, Number.POSITIVE_INFINITY)
    }

    function Rh(hh) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zh(hh)).reduce(((bh, Bh) => bh + (0, vh.mb)(hh.achievements[Bh])), 0)
    }

    function nh(hh, bh, Bh) {
      return Zh(hh).filter((xh => {
        const Vh = hh.achievements[xh].progress;
        return (null === Vh || void 0 === Vh ? void 0 : Vh.counter) === bh && Vh.target > Bh
      }))
    }

    function oh(hh) {
      const bh = bh => (0, Vh.f)(hh.scope, bh),
        Bh = bh => (0, Vh.f)(hh.scope, bh, "counter");
      return Object.keys(hh.achievements).every(bh) && Object.keys(hh.counters).every(Bh) ? hh : {
        ...hh,
        achievements: (0, xh.h)(hh.achievements, bh),
        counters: (0, xh.h)(hh.counters, Bh)
      }
    }
    class Wh {
      constructor(hh, bh) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = hh => (0, kh.m)(hh) || null !== this.shown.getAchievementSet(hh), this.isKeyShown = hh => {
          var bh;
          const Bh = null === (bh = (0, kh.q)(hh)) || void 0 === bh ? void 0 : bh.scope;
          return void 0 !== Bh && ((0, kh.m)(Bh) || null !== this.shown.getDefinition(hh))
        }, this.isCounterShown = hh => {
          const bh = (0, kh.q)(hh);
          if (!bh) return !1;
          if ((0, kh.m)(bh.scope)) return !0;
          const Bh = this.shown.getAchievementSet(bh.scope);
          return null !== Bh && Object.hasOwn(Bh.counters, bh.name)
        };
        const Bh = hh.sets.filter((Bh => Bh !== hh.globalSet && (0, Vh.g)(bh, Bh.scope))).map(oh),
          xh = function(hh, bh) {
            const Bh = bh.reduce(((hh, bh) => hh + Zh(bh).length), 0),
              xh = bh.filter((hh => Zh(hh).length > 0)).length,
              Vh = [...nh(hh, "achievements_unlocked", Bh), ...nh(hh, "games_mastered", xh)],
              kh = Zh(hh).flatMap((bh => {
                const Bh = hh.achievements[bh].progress;
                return "achievement_xp" === (null === Bh || void 0 === Bh ? void 0 : Bh.counter) ? [{
                  id: bh,
                  target: Bh.target
                }] : []
              })).sort(((hh, bh) => hh.target - bh.target)),
              Oh = Zh(hh).filter((hh => !Vh.includes(hh) && !kh.some((bh => bh.id === hh))));
            let oh = Rh(hh, Oh) + bh.reduce(((hh, bh) => hh + Rh(bh)), 0),
              Wh = 0;
            for (; Wh < kh.length && kh[Wh].target <= oh;) oh += (0, vh.mb)(hh.achievements[kh[Wh].id]), Wh++;
            if (Vh.push(...kh.slice(Wh).map((hh => hh.id))), 0 === Vh.length) return hh;
            const Th = {
              ...hh.achievements
            };
            for (const vh of Vh) delete Th[vh];
            return {
              ...hh,
              achievements: Th
            }
          }(oh(hh.globalSet), Bh),
          Wh = [xh, ...Bh],
          Th = Wh.length === hh.sets.length && Wh.every((bh => hh.sets.includes(bh)));
        this.shown = Th ? hh : new Oh.b(Wh), this.scopes = Wh.map((hh => {
          let {
            scope: bh
          } = hh;
          return bh
        }))
      }
    }
    const Th = new WeakMap,
      Hh = 16;

    function th(hh, bh) {
      const Bh = "all" === bh ? "*" : [...bh].sort().join(",");
      let xh = Th.get(hh);
      xh || (xh = new Map, Th.set(hh, xh));
      let Vh = xh.get(Bh);
      return Vh || (xh.size >= Hh && xh.clear(), Vh = new Wh(hh, bh), xh.set(Bh, Vh)), Vh
    }
  },
  44885: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => vh
    });
    var xh = Bh(5049),
      Vh = Bh(5052);

    function kh(hh, bh) {
      var Bh, kh;
      const Oh = (0, xh.q)(bh),
        vh = Oh && hh.getAchievementSet(Oh.scope),
        Zh = null === (Bh = hh.getDefinition(bh)) || void 0 === Bh || null === (kh = Bh.progress) || void 0 === kh ? void 0 : kh.counter;
      return vh && void 0 !== Zh ? (0, Vh.eb)(vh, Zh).map((hh => (0, xh.i)(vh.scope, hh))) : []
    }

    function Oh(hh, bh, Bh) {
      const xh = hh.indexOf(bh);
      return xh >= 0 && xh < hh.indexOf(Bh) ? Bh : bh
    }

    function vh(hh, bh, Bh) {
      const xh = kh(hh, bh),
        Vh = Bh.map((hh => Oh(xh, hh, bh)));
      return [...new Set(Vh)]
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);