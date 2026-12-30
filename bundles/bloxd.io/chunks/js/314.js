export const id = 314;
export const ids = [314];
export const modules = {
  44977: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow
    });
    var sw = xw(42619),
      Kw = xw(2846),
      ow = xw(5266);
    const vw = 1e3;

    function Ow(ww) {
      let dw;
      const xw = () => {
          clearTimeout(dw);
          const ww = (0, ow.D)(),
            xw = (0, sw.i)(ww);
          null !== xw && (dw = setTimeout(Ow, Math.min(xw - ww + vw, Kw.c)))
        },
        Ow = () => {
          ww(), xw()
        },
        Ww = (0, ow.x)(Ow);
      return xw(), () => {
        clearTimeout(dw), Ww()
      }
    }
  },
  44975: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      f: () => vw,
      h: () => Kw
    });
    var sw = xw(42175);

    function Kw(ww) {
      const dw = new Map;
      for (const sw of ww) {
        var xw;
        if (sw) dw.set(sw.currency, (null !== (xw = dw.get(sw.currency)) && void 0 !== xw ? xw : 0) + sw.amount)
      }
      return [...dw].map((ww => {
        let [dw, xw] = ww;
        return {
          currency: dw,
          amount: xw
        }
      }))
    }

    function ow(ww) {
      let dw = 0;
      for (const xw of ww.achClaims) dw += xw.achXp;
      return {
        keys: ww.achClaims.map((ww => {
          let {
            achKey: dw
          } = ww;
          return dw
        })),
        xp: dw,
        rewards: Kw(ww.achClaims.map((ww => {
          let {
            achReward: dw
          } = ww;
          return dw && {
            currency: dw.achCurrency,
            amount: dw.achAmount
          }
        }))),
        newLevel: sw.c ? ww.achNewLevel : null
      }
    }

    function vw(ww, dw) {
      const xw = [ww.newLevel, dw.newLevel].filter((ww => null !== ww));
      return {
        keys: [...ww.keys, ...dw.keys],
        xp: ww.xp + dw.xp,
        rewards: Kw([...ww.rewards, ...dw.rewards]),
        newLevel: 0 === xw.length ? null : Math.max(...xw)
      }
    }
  },
  44929: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => tw
    });
    var sw = xw(5183),
      Kw = xw(5185),
      ow = xw(42611),
      vw = xw(42630),
      Ow = xw(44935),
      Ww = xw(40047),
      Sw = xw(42619),
      Cw = xw(42175),
      Hw = xw(44948),
      bw = xw(5177);
    class mw {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ow.d)(dw, "all");
        this.record = ww, this.Eb = dw, this.isScopeUnlockable = xw, this.releaseNow = sw
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(ww) {
        return Object.hasOwn(this.record.unlocks, ww)
      }
      isClaimed(ww) {
        return Object.hasOwn(this.record.claims, ww)
      }
      isUnclaimed(ww) {
        return this.isUnlocked(ww) && !this.isClaimed(ww) && null !== this.Eb.getDefinition(ww) && this.release.isKeyShown(ww)
      }
      isClaimable(ww, dw) {
        return this.isUnclaimed(ww) && this.Eb.givesClaimAt(ww, dw)
      }
      getUnclaimedKeys() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((dw => {
          var xw;
          return this.isUnclaimed(dw) && (null === ww || (null === (xw = (0, sw.k)(dw)) || void 0 === xw ? void 0 : xw.scope) === ww)
        })).sort(((ww, dw) => this.record.unlocks[ww] - this.record.unlocks[dw]))
      }
      getClaimableKeys(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(dw).filter((dw => this.Eb.givesClaimAt(dw, ww)))
      }
      getCounter(ww, dw) {
        var xw;
        return ww === Kw.vb && Kw.K.includes(dw) ? this.getDerivedCounters()[dw] : null !== (xw = this.record.counters[(0, sw.e)(ww, dw)]) && void 0 !== xw ? xw : 0
      }
      getDerivedCounters() {
        const {
          shown: ww
        } = this.release;
        let dw = 0;
        for (const sw in this.record.unlocks) !sw.startsWith(`${Kw.vb}/`) && ww.getDefinition(sw) && dw++;
        const xw = ww.sets.filter((dw => dw !== ww.globalSet && this.isSetMastered(dw))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: dw,
          achievement_xp: this.getAchievementXp(),
          games_mastered: xw
        }
      }
      getShownDerivedCounters() {
        const ww = this.getDerivedCounters(),
          dw = {};
        for (const xw of Kw.K) {
          const ow = (0, sw.e)(Kw.vb, xw);
          this.release.isCounterShown(ow) && (dw[ow] = ww[xw])
        }
        return dw
      }
      getAchievementXp() {
        let ww = 0;
        for (const dw in this.record.claims) {
          const xw = this.Eb.getDefinition(dw);
          xw && this.isUnlocked(dw) && (ww += (0, Kw.pb)(xw))
        }
        return ww
      }
      getPlayXp() {
        var ww;
        return Math.floor(null !== (ww = this.record.counters[sw.c]) && void 0 !== ww ? ww : 0) * Ww.c
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, Cw.j)(this.getXp())
      }
      isSetMastered(ww) {
        const dw = (0, Kw.sb)(ww);
        return (0, Kw.sb)(ww, Number.POSITIVE_INFINITY).length > 0 && dw.length > 0 && dw.every((dw => this.isUnlocked((0, sw.e)(ww.scope, dw))))
      }
      applyIncrement(ww, dw, xw, sw) {
        const Kw = this.addToSum(ww, dw, xw);
        return Kw ? this.unlockReachedTargets(Kw, dw, sw) : []
      }
      unlockCounterTargets(ww, dw, xw) {
        const sw = this.getStoredCounterSet(ww, dw, "sum");
        return sw ? this.unlockReachedTargets(sw, dw, xw) : []
      }
      applyMax(ww, dw, xw, sw) {
        return this.raiseCounter(this.getStoredCounterSet(ww, dw, "max"), ww, dw, xw, sw)
      }
      seedCounter(ww, dw, xw, sw) {
        var Kw;
        return this.raiseCounter(null !== (Kw = this.getStoredCounterSet(ww, dw, "sum")) && void 0 !== Kw ? Kw : this.getStoredCounterSet(ww, dw, "max"), ww, dw, xw, sw)
      }
      raiseCounter(ww, dw, xw, Kw, ow) {
        var vw;
        if (!ww || !(Number.isSafeInteger(Kw) && Kw >= 0)) return console.warn(`Ignored achievement counter ${dw}/${xw} raised to ${Kw}`), [];
        const Ow = (0, sw.e)(dw, xw);
        return Kw <= (null !== (vw = this.record.counters[Ow]) && void 0 !== vw ? vw : 0) ? [] : (this.record.counters[Ow] = Kw, this.unlockReachedTargets(ww, xw, ow))
      }
      unlock(ww, dw, xw) {
        return this.unlockWithoutMeta(ww, dw, xw) ? [(0, sw.e)(ww, dw), ...this.evaluateDerivedUnlocks(xw)] : []
      }
      unlockWithoutMeta(ww, dw, xw) {
        const ow = (0, sw.e)(ww, dw),
          vw = this.Eb.getDefinition(ow);
        return !vw || vw.progress || (0, Kw.yb)(vw, 1e3 * xw) ? (console.warn(`Ignored direct unlock of achievement ${ow}`), !1) : !(this.isUnlocked(ow) || !this.isScopeUnlockable(ww)) && (this.record.unlocks[ow] = xw, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: ww
        } = this.record, dw = bw.h.filter((dw => this.isUnlocked(dw) && !ww.includes(dw)));
        return this.record.announcedOutOfGame = (0, vw.l)([...ww, ...dw]), dw
      }
      markModePlayed(ww, dw) {
        const xw = this.Eb.getModeKey(ww);
        return !this.record.modesPlayed.includes(xw) && this.record.modesPlayed.length < vw.b && this.record.modesPlayed.push(xw), this.evaluateDerivedUnlocks(dw)
      }
      evaluateDerivedUnlocks(ww) {
        const dw = this.release.shown.globalSet,
          xw = [];
        let sw;
        do {
          sw = xw.length;
          const ow = this.getDerivedCounters();
          for (const sw of Kw.K) Object.hasOwn(dw.counters, sw) && xw.push(...this.unlockTargetsAt(dw, sw, ow[sw], ww))
        } while (xw.length > sw);
        return xw
      }
      getUnlockSteps(ww) {
        return ww.map((ww => {
          const dw = this.Eb.getDefinition(ww);
          return {
            key: ww,
            unlockedAt: this.record.unlocks[ww],
            xp: dw ? (0, Kw.pb)(dw) : 0
          }
        }))
      }
      claimWithoutMeta(ww, dw) {
        const xw = (0, sw.k)(ww);
        return !!(xw && this.isClaimable(ww, 1e3 * dw) && this.isScopeUnlockable(xw.scope)) && (this.record.claims[ww] = dw, !0)
      }
      getClaimSteps(ww) {
        const dw = ww.map((ww => this.Eb.getDefinition(ww))),
          xw = dw.map((ww => ww ? (0, Kw.pb)(ww) : 0));
        let sw = this.getXp();
        for (const Kw of xw) sw -= Kw;
        let ow = (0, Cw.j)(sw).level;
        return ww.map(((ww, Kw) => {
          var vw;
          sw += xw[Kw];
          const Ow = (0, Cw.j)(sw).level,
            Ww = dw[Kw],
            Hw = {
              key: ww,
              xp: Ww ? (0, Sw.h)(Ww, 1e3 * (null !== (vw = this.record.claims[ww]) && void 0 !== vw ? vw : 0)) : 0,
              newLevel: Ow > ow ? Ow : null
            };
          return ow = Ow, Hw
        }))
      }
      setShowcase(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const xw = ww.length <= vw.e && new Set(ww).size === ww.length && ww.every((ww => this.isUnlocked(ww) && null !== this.Eb.getDefinition(ww) && this.release.isKeyShown(ww)));
        return xw && (this.record.showcase = [...ww], this.record.showcaseChosenAt = Math.max(dw, this.record.showcaseChosenAt + 1)), xw
      }
      unlockStoredTargets(ww, dw) {
        const xw = this.Eb.getAchievementSet(ww);
        return xw ? Object.keys(xw.counters).flatMap((ww => "derived" === (0, Kw.S)(xw, ww) ? [] : this.unlockReachedTargets(xw, ww, dw))) : []
      }
      getStoredCounterSet(ww, dw, xw) {
        const sw = this.Eb.getAchievementSet(ww);
        return sw && Object.hasOwn(sw.counters, dw) && (0, Kw.S)(sw, dw) === xw ? sw : null
      }
      addToSum(ww, dw, xw) {
        var Kw;
        const ow = this.getStoredCounterSet(ww, dw, "sum");
        if (!ow || ! function(ww) {
            return Number.isSafeInteger(ww) && ww > 0
          }(xw)) return console.warn(`Ignored achievement increment of ${ww}/${dw} by ${xw}`), null;
        const vw = (0, sw.e)(ww, dw);
        return this.record.counters[vw] = (null !== (Kw = this.record.counters[vw]) && void 0 !== Kw ? Kw : 0) + xw, ow
      }
      unlockReachedTargets(ww, dw, xw) {
        const Kw = this.unlockTargetsAt(ww, dw, this.record.counters[(0, sw.e)(ww.scope, dw)], xw);
        return Kw.length > 0 ? [...Kw, ...this.evaluateDerivedUnlocks(xw)] : []
      }
      unlockTargetsAt(ww, dw, xw, ow) {
        const vw = [];
        if (!this.isScopeUnlockable(ww.scope)) return vw;
        for (const Ow of (0, Kw.bb)(ww, dw)) {
          const dw = (0, sw.e)(ww.scope, Ow),
            Ww = ww.achievements[Ow];
          !(0, Kw.yb)(Ww, 1e3 * ow) && !this.isUnlocked(dw) && xw >= Ww.progress.target && (this.record.unlocks[dw] = ow, this.record.showcase = (0, Hw.c)(this.Eb, dw, this.record.showcase), vw.push(dw))
        }
        return vw
      }
    }
    var Dw = xw(5266);
    const Yw = (0, sw.e)(Kw.vb, "modes_played");

    function tw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ow.h,
        xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Dw.D)();
      const sw = {
          ...(0, vw.f)(),
          unlocks: {
            ...ww.unlocks
          },
          claims: {
            ...ww.claims
          },
          counters: {
            ...ww.counters
          }
        },
        Kw = (0, Ow.d)(dw, ww.releasedScopes),
        Ww = new mw(sw, dw, void 0, Kw),
        Sw = {
          ...ww.counters
        };
      for (const [ow, vw] of Object.entries(Ww.getShownDerivedCounters())) ow !== Yw && (Sw[ow] = vw);
      const Cw = Ww.getClaimableKeys(xw);
      return {
        hasRecord: ww.hasRecord,
        releasedScopes: ww.releasedScopes,
        shown: Kw.shown,
        scopes: [...ww.scopes],
        rewardScopes: [...ww.rewardScopes],
        unlocks: ww.unlocks,
        claims: ww.claims,
        counters: Sw,
        xp: Ww.getXp(),
        level: Ww.getLevel(),
        unclaimed: Cw,
        claimable: Cw.filter((xw => dw.isClaimableIn(xw, ww.rewardScopes))),
        showcase: Kw.shown.getKnownKeys(ww.showcase),
        creatorGames: ww.creatorGames,
        creatorSet: ww.creatorSet,
        companions: ww.companions,
        ...!0 === ww.hidden && {
          hidden: !0
        }
      }
    }
  },
  44966: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      AchievementClientState: () => nw,
      achievementClientState: () => Nw
    });
    var sw = xw(149),
      Kw = xw(17),
      ow = xw(42611),
      vw = xw(43009),
      Ow = xw(42630),
      Ww = xw(5183),
      Sw = xw(44948),
      Cw = xw(44940),
      Hw = xw(44975),
      bw = xw(44977),
      mw = xw(44929),
      Dw = xw(2826),
      Yw = xw(1847),
      tw = xw(1859);
    class Mw {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(ww) {
        return this.listeners.add(ww), this.held.length > 0 && queueMicrotask((() => {
          const ww = this.held;
          this.held = [];
          for (const dw of ww) this.tell(dw)
        })), () => {
          this.listeners.delete(ww)
        }
      }
      emit(ww) {
        0 === this.listeners.size ? this.held.push(ww) : this.tell(ww)
      }
      dropHeld() {
        this.held = []
      }
      tell(ww) {
        for (const dw of this.listeners) dw(ww)
      }
    }
    class nw {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ow.h;
        this.sender = ww, this.Eb = dw, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Mw, this.backfills = new Mw, this.claimed = new Mw, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(Vw())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(ww) {
        return this.listeners.add(ww), this.stopWatchingClaimXp ??= (0, bw.c)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var dw;
          (this.listeners.delete(ww), 0 === this.listeners.size) && (null === (dw = this.stopWatchingClaimXp) || void 0 === dw || dw.call(this), this.stopWatchingClaimXp = null)
        }
      }
      onUnlock(ww) {
        return this.unlocks.subscribe(ww)
      }
      onBackfill(ww) {
        return this.backfills.subscribe(ww)
      }
      onClaimed(ww) {
        return this.claimed.subscribe(ww)
      }
      setRequestSender(ww) {
        const dw = this.sender;
        return this.sender = ww, dw
      }
      applyServerMessage(ww) {
        const dw = (0, vw.h)(ww);
        dw && this.apply(dw)
      }
      setShowcase(ww) {
        return ww.length <= Ow.e && new Set(ww).size === ww.length && ww.every((ww => Object.hasOwn(this.snapshot.unlocks, ww) && null !== this.snapshot.shown.getDefinition(ww))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...ww]
        }, {
          ...this.snapshot,
          showcase: [...ww]
        })
      }
      claim(ww) {
        const dw = [...new Set(ww)].filter((ww => this.snapshot.claimable.includes(ww)));
        let xw = !1;
        for (let sw = 0; sw < dw.length; sw += vw.d) {
          const ww = dw.slice(sw, sw + vw.d);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: ww
            }, this.withClaimed(ww))) break;
          xw = !0
        }
        return xw
      }
      claimAll(ww) {
        const dw = this.snapshot.claimable.filter((dw => {
          var xw;
          return null === ww || (null === (xw = (0, Ww.k)(dw)) || void 0 === xw ? void 0 : xw.scope) === ww
        }));
        return dw.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: ww
        }, this.withClaimed(dw))
      }
      sendShown(ww, dw) {
        const xw = this.snapshot;
        return this.snapshot = dw, this.notify(), !!this.sender.send(ww) || (this.snapshot === dw && (this.snapshot = xw, this.notify()), !1)
      }
      apply(ww) {
        switch (ww.achKind) {
          case "snapshot":
            return void this.applySnapshot(ww);
          case "unlock":
            return void this.applyUnlock(ww);
          case "claimed": {
            const dw = (0, Hw.b)(ww);
            return this.markClaimed(dw.keys), this.claimed.emit(dw), void Kw.m.Mb("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...ww.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const dw of ww.achKeys) this.announced.add(dw);
            return void this.backfills.emit({
              scope: ww.achScope,
              keys: ww.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(ww.achShown)
        }
      }
      applyShown(ww) {
        const dw = !ww;
        if (dw !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), dw)
            for (const ww of [this.unlocks, this.backfills, this.claimed]) ww.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...Vw(),
            ...dw ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(ww) {
        var dw;
        const xw = ww.achCreatorSet;
        for (const sw of this.announced) Object.hasOwn(ww.achUnlocks, sw) || this.announced.delete(sw);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (dw = ww.achReleasedScopes) && void 0 !== dw ? dw : [],
          scopes: ww.achScopes,
          rewardScopes: ww.achRewardScopes,
          unlocks: Iw(ww.achUnlocks),
          claims: Iw(ww.achClaims),
          counters: Iw(ww.achCounters),
          companions: Iw(ww.achCompanions),
          showcase: ww.achShowcase,
          creatorGames: ww.achCreatorGames.map((ww => {
            let {
              achScope: dw,
              achGameName: xw,
              achPlayedAt: sw
            } = ww;
            return {
              scope: dw,
              name: xw,
              playedAt: sw
            }
          })),
          creatorSet: xw && {
            game: {
              scope: xw.achScope,
              name: xw.achGameName
            },
            achievements: xw.achAchievements.map((ww => {
              let {
                achId: dw,
                achTitle: xw,
                achDescription: sw,
                achTarget: Kw
              } = ww;
              return {
                id: dw,
                title: xw,
                description: sw,
                ...null === Kw ? {} : {
                  target: Kw
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(ww) {
        const {
          achKey: dw
        } = ww;
        if (this.announced.has(dw)) return;
        this.announced.add(dw);
        const xw = {
            ...this.snapshot.unlocks,
            [dw]: ww.achUnlockedAt
          },
          sw = (0, Sw.c)(this.Eb, dw, this.snapshot.showcase),
          Kw = this.withCreatorGameFirst(dw, ww.achUnlockedAt),
          ow = ww.achWith,
          vw = null === ow ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [dw]: ow
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: xw,
          showcase: sw,
          creatorGames: Kw,
          companions: vw
        }), this.notify(), this.unlocks.emit({
          key: dw,
          unlockedAt: ww.achUnlockedAt,
          companion: ow
        })
      }
      markClaimed(ww) {
        const dw = this.withClaimed(ww);
        dw !== this.snapshot && (this.snapshot = dw, this.notify())
      }
      withClaimed(ww) {
        const dw = ww.filter((ww => !Object.hasOwn(this.snapshot.claims, ww)));
        if (0 === dw.length) return this.snapshot;
        const xw = Math.floor(Date.now() / 1e3),
          sw = Iw(this.snapshot.claims);
        for (const Kw of dw) sw[Kw] = xw;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: sw
        })
      }
      withCreatorGameFirst(ww, dw) {
        var xw;
        const {
          creatorGames: sw,
          creatorSet: Kw
        } = this.snapshot, ow = null === (xw = (0, Ww.k)(ww)) || void 0 === xw ? void 0 : xw.scope;
        if (!Kw || ow !== Kw.game.scope) return sw;
        const vw = sw.filter((ww => ww.scope !== ow));
        return [{
          scope: ow,
          name: Kw.game.name,
          playedAt: dw
        }, ...vw].slice(0, Ow.i)
      }
      buildSnapshot(ww) {
        return (0, mw.e)(ww, this.Eb)
      }
      notify() {
        for (const ww of this.listeners) ww()
      }
    }

    function Vw() {
      return {
        hasRecord: !1,
        releasedScopes: Cw.e.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, sw.i)(),
        claims: (0, sw.i)(),
        counters: (0, sw.i)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, sw.i)()
      }
    }

    function Iw(ww) {
      const dw = (0, sw.i)();
      for (const xw in ww) dw[xw] = ww[xw];
      return dw
    }
    const Nw = new nw(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, tw.c.subscribe("connectedGameChanged", (() => {
          (0, Yw.e)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(ww) {
        if (null === (0, Yw.e)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, Yw.e)().websocketUrl), this.queued.push(ww);
        try {
          this.flush()
        } catch (dw) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", dw), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const ww = Date.now();
        for (; this.sentAtMs.length > 0 && ww - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const dw = this.queued.shift();
          Dw.gameBridge.send("achievementRequest", dw), this.sentAtMs.push(ww)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (ww) {
            this.dropQueued(), console.warn("Dropped achievement requests", ww)
          }
        }), this.sentAtMs[0] + 1e4 - ww))
      }
    })
  },
  44940: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Cw,
      h: () => Ww,
      l: () => Sw
    });
    var sw = xw(42614),
      Kw = xw(5192),
      ow = xw(5183),
      vw = xw(5185);

    function Ow(ww) {
      return (0, Kw.f)() || sw.h.includes(ww)
    }

    function Ww(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, Kw.f)() || (0, sw.e)(ww, dw, xw)
    }

    function Sw(ww, dw) {
      return dw === vw.vb || (0, ow.g)(dw) || ("all" === ww || ww.includes(dw)) && Ow(dw)
    }
    const Cw = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, Kw.f)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(Cw)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  42175: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      e: () => Yw,
      f: () => Dw,
      j: () => Hw
    });
    var sw = xw(40047);
    const Kw = !1,
      ow = 12e3,
      vw = 101,
      Ow = sw.c,
      Ww = (() => {
        const ww = (ow / 1e3) ** (1 / (vw - 2)),
          dw = 1e3 / Ow,
          xw = [0, 0];
        for (let sw = 2; sw <= vw; sw++) xw.push(xw[sw - 1] + Math.round(dw * ww ** (sw - 2)) * Ow);
        return xw
      })();

    function Sw(ww) {
      return ww < vw ? Ww[ww + 1] - Ww[ww] : ow
    }

    function Cw(ww) {
      return ww <= vw ? Ww[Math.max(ww, 1)] : Ww[vw] + (ww - vw) * ow
    }

    function Hw(ww) {
      let dw;
      if (ww >= Ww[vw]) dw = vw + Math.floor((ww - Ww[vw]) / ow);
      else
        for (dw = 1; Ww[dw + 1] <= ww;) dw++;
      return {
        level: dw,
        xpIntoLevel: ww - Cw(dw),
        xpForNextLevel: Sw(dw)
      }
    }
    const bw = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      mw = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Dw(ww) {
      return mw[function(ww) {
        var dw;
        return (null !== (dw = bw.findLast((dw => {
          let [, xw] = dw;
          return ww >= xw
        }))) && void 0 !== dw ? dw : bw[0])[0]
      }(ww)]
    }
    const Yw = "trophy"
  },
  42630: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ww,
      e: () => Ow,
      f: () => bw,
      i: () => Sw,
      l: () => mw
    });
    var sw = xw(149),
      Kw = xw(5183),
      ow = xw(5185),
      vw = xw(5177);
    const Ow = 3,
      Ww = 64,
      Sw = 20,
      Cw = 64,
      Hw = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function bw() {
      return {
        unlocks: (0, sw.i)(),
        claims: (0, sw.i)(),
        counters: (0, sw.i)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, sw.i)(),
        companions: (0, sw.i)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, sw.i)(),
        schema: Hw,
        unknownFields: (0, sw.i)()
      }
    }

    function mw(ww) {
      const dw = new Set(ww.filter((ww => {
          var dw;
          return "string" === typeof ww && (null === (dw = (0, Kw.k)(ww)) || void 0 === dw ? void 0 : dw.scope) === ow.vb
        }))),
        xw = vw.h.filter((ww => dw.has(ww)));
      return [...new Set([...xw, ...dw])].slice(0, Cw)
    }
  },
  44935: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Yw
    });
    var sw = xw(149),
      Kw = xw(44940),
      ow = xw(5183),
      vw = xw(42611),
      Ow = xw(5185);

    function Ww(ww) {
      return (0, Ow.sb)(ww, Number.POSITIVE_INFINITY)
    }

    function Sw(ww) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ww(ww)).reduce(((dw, xw) => dw + (0, Ow.pb)(ww.achievements[xw])), 0)
    }

    function Cw(ww, dw, xw) {
      return Ww(ww).filter((sw => {
        const Kw = ww.achievements[sw].progress;
        return (null === Kw || void 0 === Kw ? void 0 : Kw.counter) === dw && Kw.target > xw
      }))
    }

    function Hw(ww) {
      const dw = dw => (0, Kw.h)(ww.scope, dw),
        xw = dw => (0, Kw.h)(ww.scope, dw, "counter");
      return Object.keys(ww.achievements).every(dw) && Object.keys(ww.counters).every(xw) ? ww : {
        ...ww,
        achievements: (0, sw.k)(ww.achievements, dw),
        counters: (0, sw.k)(ww.counters, xw)
      }
    }
    class bw {
      constructor(ww, dw) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = ww => (0, ow.g)(ww) || null !== this.shown.getAchievementSet(ww), this.isKeyShown = ww => {
          var dw;
          const xw = null === (dw = (0, ow.k)(ww)) || void 0 === dw ? void 0 : dw.scope;
          return void 0 !== xw && ((0, ow.g)(xw) || null !== this.shown.getDefinition(ww))
        }, this.isCounterShown = ww => {
          const dw = (0, ow.k)(ww);
          if (!dw) return !1;
          if ((0, ow.g)(dw.scope)) return !0;
          const xw = this.shown.getAchievementSet(dw.scope);
          return null !== xw && Object.hasOwn(xw.counters, dw.name)
        };
        const xw = ww.sets.filter((xw => xw !== ww.globalSet && (0, Kw.l)(dw, xw.scope))).map(Hw),
          sw = function(ww, dw) {
            const xw = dw.reduce(((ww, dw) => ww + Ww(dw).length), 0),
              sw = dw.filter((ww => Ww(ww).length > 0)).length,
              Kw = [...Cw(ww, "achievements_unlocked", xw), ...Cw(ww, "games_mastered", sw)],
              ow = Ww(ww).flatMap((dw => {
                const xw = ww.achievements[dw].progress;
                return "achievement_xp" === (null === xw || void 0 === xw ? void 0 : xw.counter) ? [{
                  id: dw,
                  target: xw.target
                }] : []
              })).sort(((ww, dw) => ww.target - dw.target)),
              vw = Ww(ww).filter((ww => !Kw.includes(ww) && !ow.some((dw => dw.id === ww))));
            let Hw = Sw(ww, vw) + dw.reduce(((ww, dw) => ww + Sw(dw)), 0),
              bw = 0;
            for (; bw < ow.length && ow[bw].target <= Hw;) Hw += (0, Ow.pb)(ww.achievements[ow[bw].id]), bw++;
            if (Kw.push(...ow.slice(bw).map((ww => ww.id))), 0 === Kw.length) return ww;
            const mw = {
              ...ww.achievements
            };
            for (const Ow of Kw) delete mw[Ow];
            return {
              ...ww,
              achievements: mw
            }
          }(Hw(ww.globalSet), xw),
          bw = [sw, ...xw],
          mw = bw.length === ww.sets.length && bw.every((dw => ww.sets.includes(dw)));
        this.shown = mw ? ww : new vw.e(bw), this.scopes = bw.map((ww => {
          let {
            scope: dw
          } = ww;
          return dw
        }))
      }
    }
    const mw = new WeakMap,
      Dw = 16;

    function Yw(ww, dw) {
      const xw = "all" === dw ? "*" : [...dw].sort().join(",");
      let sw = mw.get(ww);
      sw || (sw = new Map, mw.set(ww, sw));
      let Kw = sw.get(xw);
      return Kw || (sw.size >= Dw && sw.clear(), Kw = new bw(ww, dw), sw.set(xw, Kw)), Kw
    }
  },
  44948: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow
    });
    var sw = xw(5183),
      Kw = xw(5185);

    function ow(ww, dw) {
      var xw, ow;
      const vw = (0, sw.k)(dw),
        Ow = vw && ww.getAchievementSet(vw.scope),
        Ww = null === (xw = ww.getDefinition(dw)) || void 0 === xw || null === (ow = xw.progress) || void 0 === ow ? void 0 : ow.counter;
      return Ow && void 0 !== Ww ? (0, Kw.jb)(Ow, Ww).map((ww => (0, sw.e)(Ow.scope, ww))) : []
    }

    function vw(ww, dw, xw) {
      const sw = ww.indexOf(dw);
      return sw >= 0 && sw < ww.indexOf(xw) ? xw : dw
    }

    function Ow(ww, dw, xw) {
      const sw = ow(ww, dw),
        Kw = xw.map((ww => vw(sw, ww, dw)));
      return [...new Set(Kw)]
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);