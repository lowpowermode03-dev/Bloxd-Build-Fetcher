export const id = 301;
export const ids = [301];
export const modules = {
  43993: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE
    });
    var uE = XE(41556),
      OE = XE(2649),
      pE = XE(5164);
    const lE = 1e3;

    function UE(EE) {
      let mE;
      const XE = () => {
          clearTimeout(mE);
          const EE = (0, pE.C)(),
            XE = (0, uE.j)(EE);
          null !== XE && (mE = setTimeout(UE, Math.min(XE - EE + lE, OE.b)))
        },
        UE = () => {
          EE(), XE()
        },
        DE = (0, pE.s)(UE);
      return XE(), () => {
        clearTimeout(mE), DE()
      }
    }
  },
  43988: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE,
      e: () => lE,
      g: () => OE
    });
    var uE = XE(41164);

    function OE(EE) {
      const mE = new Map;
      for (const uE of EE) {
        var XE;
        if (uE) mE.set(uE.currency, (null !== (XE = mE.get(uE.currency)) && void 0 !== XE ? XE : 0) + uE.amount)
      }
      return [...mE].map((EE => {
        let [mE, XE] = EE;
        return {
          currency: mE,
          amount: XE
        }
      }))
    }

    function pE(EE) {
      let mE = 0;
      for (const XE of EE.achClaims) mE += XE.achXp;
      return {
        keys: EE.achClaims.map((EE => {
          let {
            achKey: mE
          } = EE;
          return mE
        })),
        xp: mE,
        rewards: OE(EE.achClaims.map((EE => {
          let {
            achReward: mE
          } = EE;
          return mE && {
            currency: mE.achCurrency,
            amount: mE.achAmount
          }
        }))),
        newLevel: uE.e ? EE.achNewLevel : null
      }
    }

    function lE(EE, mE) {
      const XE = [EE.newLevel, mE.newLevel].filter((EE => null !== EE));
      return {
        keys: [...EE.keys, ...mE.keys],
        xp: EE.xp + mE.xp,
        rewards: OE([...EE.rewards, ...mE.rewards]),
        newLevel: 0 === XE.length ? null : Math.max(...XE)
      }
    }
  },
  43949: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => AE
    });
    var uE = XE(4435),
      OE = XE(4444),
      pE = XE(41542),
      lE = XE(41570),
      UE = XE(43957),
      DE = XE(38971),
      qE = XE(41556),
      CE = XE(41164),
      IE = XE(43969),
      cE = XE(4426);
    class LE {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, UE.b)(mE, "all");
        this.record = EE, this.JI = mE, this.isScopeUnlockable = XE, this.releaseNow = uE
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(EE) {
        return Object.hasOwn(this.record.unlocks, EE)
      }
      isClaimed(EE) {
        return Object.hasOwn(this.record.claims, EE)
      }
      isUnclaimed(EE) {
        return this.isUnlocked(EE) && !this.isClaimed(EE) && null !== this.JI.getDefinition(EE) && this.release.isKeyShown(EE)
      }
      isClaimable(EE, mE) {
        return this.isUnclaimed(EE) && this.JI.givesClaimAt(EE, mE)
      }
      getUnclaimedKeys() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((mE => {
          var XE;
          return this.isUnclaimed(mE) && (null === EE || (null === (XE = (0, uE.f)(mE)) || void 0 === XE ? void 0 : XE.scope) === EE)
        })).sort(((EE, mE) => this.record.unlocks[EE] - this.record.unlocks[mE]))
      }
      getClaimableKeys(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(mE).filter((mE => this.JI.givesClaimAt(mE, EE)))
      }
      getCounter(EE, mE) {
        var XE;
        return EE === OE.bb && OE.B.includes(mE) ? this.getDerivedCounters()[mE] : null !== (XE = this.record.counters[(0, uE.c)(EE, mE)]) && void 0 !== XE ? XE : 0
      }
      getDerivedCounters() {
        const {
          shown: EE
        } = this.release;
        let mE = 0;
        for (const uE in this.record.unlocks) !uE.startsWith(`${OE.bb}/`) && EE.getDefinition(uE) && mE++;
        const XE = EE.sets.filter((mE => mE !== EE.globalSet && this.isSetMastered(mE))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: mE,
          achievement_xp: this.getAchievementXp(),
          games_mastered: XE
        }
      }
      getShownDerivedCounters() {
        const EE = this.getDerivedCounters(),
          mE = {};
        for (const XE of OE.B) {
          const pE = (0, uE.c)(OE.bb, XE);
          this.release.isCounterShown(pE) && (mE[pE] = EE[XE])
        }
        return mE
      }
      getAchievementXp() {
        let EE = 0;
        for (const mE in this.record.claims) {
          const XE = this.JI.getDefinition(mE);
          XE && this.isUnlocked(mE) && (EE += (0, OE.$)(XE))
        }
        return EE
      }
      getPlayXp() {
        var EE;
        return Math.floor(null !== (EE = this.record.counters[uE.b]) && void 0 !== EE ? EE : 0) * DE.b
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, CE.p)(this.getXp())
      }
      isSetMastered(EE) {
        const mE = (0, OE.ab)(EE);
        return (0, OE.ab)(EE, Number.POSITIVE_INFINITY).length > 0 && mE.length > 0 && mE.every((mE => this.isUnlocked((0, uE.c)(EE.scope, mE))))
      }
      applyIncrement(EE, mE, XE, uE) {
        const OE = this.addToSum(EE, mE, XE);
        return OE ? this.unlockReachedTargets(OE, mE, uE) : []
      }
      unlockCounterTargets(EE, mE, XE) {
        const uE = this.getStoredCounterSet(EE, mE, "sum");
        return uE ? this.unlockReachedTargets(uE, mE, XE) : []
      }
      applyMax(EE, mE, XE, uE) {
        return this.raiseCounter(this.getStoredCounterSet(EE, mE, "max"), EE, mE, XE, uE)
      }
      seedCounter(EE, mE, XE, uE) {
        var OE;
        return this.raiseCounter(null !== (OE = this.getStoredCounterSet(EE, mE, "sum")) && void 0 !== OE ? OE : this.getStoredCounterSet(EE, mE, "max"), EE, mE, XE, uE)
      }
      raiseCounter(EE, mE, XE, OE, pE) {
        var lE;
        if (!EE || !(Number.isSafeInteger(OE) && OE >= 0)) return console.warn(`Ignored achievement counter ${mE}/${XE} raised to ${OE}`), [];
        const UE = (0, uE.c)(mE, XE);
        return OE <= (null !== (lE = this.record.counters[UE]) && void 0 !== lE ? lE : 0) ? [] : (this.record.counters[UE] = OE, this.unlockReachedTargets(EE, XE, pE))
      }
      unlock(EE, mE, XE) {
        return this.unlockWithoutMeta(EE, mE, XE) ? [(0, uE.c)(EE, mE), ...this.evaluateDerivedUnlocks(XE)] : []
      }
      unlockWithoutMeta(EE, mE, XE) {
        const pE = (0, uE.c)(EE, mE),
          lE = this.JI.getDefinition(pE);
        return !lE || lE.progress || (0, OE.db)(lE, 1e3 * XE) ? (console.warn(`Ignored direct unlock of achievement ${pE}`), !1) : !(this.isUnlocked(pE) || !this.isScopeUnlockable(EE)) && (this.record.unlocks[pE] = XE, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: EE
        } = this.record, mE = cE.e.filter((mE => this.isUnlocked(mE) && !EE.includes(mE)));
        return this.record.announcedOutOfGame = (0, lE.k)([...EE, ...mE]), mE
      }
      markModePlayed(EE, mE) {
        const XE = this.JI.getModeKey(EE);
        return !this.record.modesPlayed.includes(XE) && this.record.modesPlayed.length < lE.b && this.record.modesPlayed.push(XE), this.evaluateDerivedUnlocks(mE)
      }
      evaluateDerivedUnlocks(EE) {
        const mE = this.release.shown.globalSet,
          XE = [];
        let uE;
        do {
          uE = XE.length;
          const pE = this.getDerivedCounters();
          for (const uE of OE.B) Object.hasOwn(mE.counters, uE) && XE.push(...this.unlockTargetsAt(mE, uE, pE[uE], EE))
        } while (XE.length > uE);
        return XE
      }
      getUnlockSteps(EE) {
        return EE.map((EE => {
          const mE = this.JI.getDefinition(EE);
          return {
            key: EE,
            unlockedAt: this.record.unlocks[EE],
            xp: mE ? (0, OE.$)(mE) : 0
          }
        }))
      }
      claimWithoutMeta(EE, mE) {
        const XE = (0, uE.f)(EE);
        return !!(XE && this.isClaimable(EE, 1e3 * mE) && this.isScopeUnlockable(XE.scope)) && (this.record.claims[EE] = mE, !0)
      }
      getClaimSteps(EE) {
        const mE = EE.map((EE => this.JI.getDefinition(EE))),
          XE = mE.map((EE => EE ? (0, OE.$)(EE) : 0));
        let uE = this.getXp();
        for (const OE of XE) uE -= OE;
        let pE = (0, CE.p)(uE).level;
        return EE.map(((EE, OE) => {
          var lE;
          uE += XE[OE];
          const UE = (0, CE.p)(uE).level,
            DE = mE[OE],
            IE = {
              key: EE,
              xp: DE ? (0, qE.f)(DE, 1e3 * (null !== (lE = this.record.claims[EE]) && void 0 !== lE ? lE : 0)) : 0,
              newLevel: UE > pE ? UE : null
            };
          return pE = UE, IE
        }))
      }
      setShowcase(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const XE = EE.length <= lE.c && new Set(EE).size === EE.length && EE.every((EE => this.isUnlocked(EE) && null !== this.JI.getDefinition(EE) && this.release.isKeyShown(EE)));
        return XE && (this.record.showcase = [...EE], this.record.showcaseChosenAt = Math.max(mE, this.record.showcaseChosenAt + 1)), XE
      }
      unlockStoredTargets(EE, mE) {
        const XE = this.JI.getAchievementSet(EE);
        return XE ? Object.keys(XE.counters).flatMap((EE => "derived" === (0, OE.H)(XE, EE) ? [] : this.unlockReachedTargets(XE, EE, mE))) : []
      }
      getStoredCounterSet(EE, mE, XE) {
        const uE = this.JI.getAchievementSet(EE);
        return uE && Object.hasOwn(uE.counters, mE) && (0, OE.H)(uE, mE) === XE ? uE : null
      }
      addToSum(EE, mE, XE) {
        var OE;
        const pE = this.getStoredCounterSet(EE, mE, "sum");
        if (!pE || !(Number.isSafeInteger(XE) && XE > 0)) return console.warn(`Ignored achievement increment of ${EE}/${mE} by ${XE}`), null;
        const lE = (0, uE.c)(EE, mE);
        return this.record.counters[lE] = (null !== (OE = this.record.counters[lE]) && void 0 !== OE ? OE : 0) + XE, pE
      }
      unlockReachedTargets(EE, mE, XE) {
        const OE = this.unlockTargetsAt(EE, mE, this.record.counters[(0, uE.c)(EE.scope, mE)], XE);
        return OE.length > 0 ? [...OE, ...this.evaluateDerivedUnlocks(XE)] : []
      }
      unlockTargetsAt(EE, mE, XE, pE) {
        const lE = [];
        if (!this.isScopeUnlockable(EE.scope)) return lE;
        for (const UE of (0, OE.N)(EE, mE)) {
          const mE = (0, uE.c)(EE.scope, UE),
            DE = EE.achievements[UE];
          !(0, OE.db)(DE, 1e3 * pE) && !this.isUnlocked(mE) && XE >= DE.progress.target && (this.record.unlocks[mE] = pE, this.record.showcase = (0, IE.c)(this.JI, mE, this.record.showcase), lE.push(mE))
        }
        return lE
      }
    }
    var ME = XE(5164);
    const eE = (0, uE.c)(OE.bb, "modes_played");

    function AE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pE.h,
        XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, ME.C)();
      const uE = {
          ...(0, lE.d)(),
          unlocks: {
            ...EE.unlocks
          },
          claims: {
            ...EE.claims
          },
          counters: {
            ...EE.counters
          }
        },
        OE = (0, UE.b)(mE, EE.releasedScopes),
        DE = new LE(uE, mE, void 0, OE),
        qE = {
          ...EE.counters
        };
      for (const [pE, lE] of Object.entries(DE.getShownDerivedCounters())) pE !== eE && (qE[pE] = lE);
      const CE = DE.getClaimableKeys(XE);
      return {
        hasRecord: EE.hasRecord,
        releasedScopes: EE.releasedScopes,
        shown: OE.shown,
        scopes: [...EE.scopes],
        rewardScopes: [...EE.rewardScopes],
        unlocks: EE.unlocks,
        claims: EE.claims,
        counters: qE,
        xp: DE.getXp(),
        level: DE.getLevel(),
        unclaimed: CE,
        claimable: CE.filter((XE => mE.isClaimableIn(XE, EE.rewardScopes))),
        showcase: OE.shown.getKnownKeys(EE.showcase),
        creatorGames: EE.creatorGames,
        creatorSet: EE.creatorSet,
        companions: EE.companions,
        ...!0 === EE.hidden && {
          hidden: !0
        }
      }
    }
  },
  43983: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      AchievementClientState: () => oE,
      achievementClientState: () => yE
    });
    var uE = XE(170),
      OE = XE(33),
      pE = XE(41542),
      lE = XE(42100),
      UE = XE(41570),
      DE = XE(4435),
      qE = XE(43969),
      CE = XE(43962),
      IE = XE(43988),
      cE = XE(43993),
      LE = XE(43949),
      ME = XE(2630),
      eE = XE(1817),
      AE = XE(1833);
    class PE {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(EE) {
        return this.listeners.add(EE), this.held.length > 0 && queueMicrotask((() => {
          const EE = this.held;
          this.held = [];
          for (const mE of EE) this.tell(mE)
        })), () => {
          this.listeners.delete(EE)
        }
      }
      emit(EE) {
        0 === this.listeners.size ? this.held.push(EE) : this.tell(EE)
      }
      dropHeld() {
        this.held = []
      }
      tell(EE) {
        for (const mE of this.listeners) mE(EE)
      }
    }
    class oE {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pE.h;
        this.sender = EE, this.JI = mE, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new PE, this.backfills = new PE, this.claimed = new PE, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(JE())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(EE) {
        return this.listeners.add(EE), this.stopWatchingClaimXp ??= (0, cE.c)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var mE;
          (this.listeners.delete(EE), 0 === this.listeners.size) && (null === (mE = this.stopWatchingClaimXp) || void 0 === mE || mE.call(this), this.stopWatchingClaimXp = null)
        }
      }
      onUnlock(EE) {
        return this.unlocks.subscribe(EE)
      }
      onBackfill(EE) {
        return this.backfills.subscribe(EE)
      }
      onClaimed(EE) {
        return this.claimed.subscribe(EE)
      }
      setRequestSender(EE) {
        const mE = this.sender;
        return this.sender = EE, mE
      }
      applyServerMessage(EE) {
        const mE = (0, lE.j)(EE);
        mE && this.apply(mE)
      }
      setShowcase(EE) {
        return EE.length <= UE.c && new Set(EE).size === EE.length && EE.every((EE => Object.hasOwn(this.snapshot.unlocks, EE) && null !== this.snapshot.shown.getDefinition(EE))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...EE]
        }, {
          ...this.snapshot,
          showcase: [...EE]
        })
      }
      claim(EE) {
        const mE = [...new Set(EE)].filter((EE => this.snapshot.claimable.includes(EE)));
        let XE = !1;
        for (let uE = 0; uE < mE.length; uE += lE.d) {
          const EE = mE.slice(uE, uE + lE.d);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: EE
            }, this.withClaimed(EE))) break;
          XE = !0
        }
        return XE
      }
      claimAll(EE) {
        const mE = this.snapshot.claimable.filter((mE => {
          var XE;
          return null === EE || (null === (XE = (0, DE.f)(mE)) || void 0 === XE ? void 0 : XE.scope) === EE
        }));
        return mE.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: EE
        }, this.withClaimed(mE))
      }
      sendShown(EE, mE) {
        const XE = this.snapshot;
        return this.snapshot = mE, this.notify(), !!this.sender.send(EE) || (this.snapshot === mE && (this.snapshot = XE, this.notify()), !1)
      }
      apply(EE) {
        switch (EE.achKind) {
          case "snapshot":
            return void this.applySnapshot(EE);
          case "unlock":
            return void this.applyUnlock(EE);
          case "claimed": {
            const mE = (0, IE.d)(EE);
            return this.markClaimed(mE.keys), this.claimed.emit(mE), void OE.n.DI("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...EE.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const mE of EE.achKeys) this.announced.add(mE);
            return void this.backfills.emit({
              scope: EE.achScope,
              keys: EE.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(EE.achShown)
        }
      }
      applyShown(EE) {
        const mE = !EE;
        if (mE !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), mE)
            for (const EE of [this.unlocks, this.backfills, this.claimed]) EE.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...JE(),
            ...mE ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(EE) {
        var mE;
        const XE = EE.achCreatorSet;
        for (const uE of this.announced) Object.hasOwn(EE.achUnlocks, uE) || this.announced.delete(uE);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (mE = EE.achReleasedScopes) && void 0 !== mE ? mE : [],
          scopes: EE.achScopes,
          rewardScopes: EE.achRewardScopes,
          unlocks: TE(EE.achUnlocks),
          claims: TE(EE.achClaims),
          counters: TE(EE.achCounters),
          companions: TE(EE.achCompanions),
          showcase: EE.achShowcase,
          creatorGames: EE.achCreatorGames.map((EE => {
            let {
              achScope: mE,
              achGameName: XE,
              achPlayedAt: uE
            } = EE;
            return {
              scope: mE,
              name: XE,
              playedAt: uE
            }
          })),
          creatorSet: XE && {
            game: {
              scope: XE.achScope,
              name: XE.achGameName
            },
            achievements: XE.achAchievements.map((EE => {
              let {
                achId: mE,
                achTitle: XE,
                achDescription: uE,
                achTarget: OE
              } = EE;
              return {
                id: mE,
                title: XE,
                description: uE,
                ...null === OE ? {} : {
                  target: OE
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(EE) {
        const {
          achKey: mE
        } = EE;
        if (this.announced.has(mE)) return;
        this.announced.add(mE);
        const XE = {
            ...this.snapshot.unlocks,
            [mE]: EE.achUnlockedAt
          },
          uE = (0, qE.c)(this.JI, mE, this.snapshot.showcase),
          OE = this.withCreatorGameFirst(mE, EE.achUnlockedAt),
          pE = EE.achWith,
          lE = null === pE ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [mE]: pE
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: XE,
          showcase: uE,
          creatorGames: OE,
          companions: lE
        }), this.notify(), this.unlocks.emit({
          key: mE,
          unlockedAt: EE.achUnlockedAt,
          companion: pE
        })
      }
      markClaimed(EE) {
        const mE = this.withClaimed(EE);
        mE !== this.snapshot && (this.snapshot = mE, this.notify())
      }
      withClaimed(EE) {
        const mE = EE.filter((EE => !Object.hasOwn(this.snapshot.claims, EE)));
        if (0 === mE.length) return this.snapshot;
        const XE = Math.floor(Date.now() / 1e3),
          uE = TE(this.snapshot.claims);
        for (const OE of mE) uE[OE] = XE;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: uE
        })
      }
      withCreatorGameFirst(EE, mE) {
        var XE;
        const {
          creatorGames: uE,
          creatorSet: OE
        } = this.snapshot, pE = null === (XE = (0, DE.f)(EE)) || void 0 === XE ? void 0 : XE.scope;
        if (!OE || pE !== OE.game.scope) return uE;
        const lE = uE.filter((EE => EE.scope !== pE));
        return [{
          scope: pE,
          name: OE.game.name,
          playedAt: mE
        }, ...lE].slice(0, UE.g)
      }
      buildSnapshot(EE) {
        return (0, LE.c)(EE, this.JI)
      }
      notify() {
        for (const EE of this.listeners) EE()
      }
    }

    function JE() {
      return {
        hasRecord: !1,
        releasedScopes: CE.d.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, uE.j)(),
        claims: (0, uE.j)(),
        counters: (0, uE.j)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, uE.j)()
      }
    }

    function TE(EE) {
      const mE = (0, uE.j)();
      for (const XE in EE) mE[XE] = EE[XE];
      return mE
    }
    const yE = new oE(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, AE.e.subscribe("connectedGameChanged", (() => {
          (0, eE.d)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(EE) {
        if (null === (0, eE.d)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, eE.d)().websocketUrl), this.queued.push(EE);
        try {
          this.flush()
        } catch (mE) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", mE), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const EE = Date.now();
        for (; this.sentAtMs.length > 0 && EE - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const mE = this.queued.shift();
          ME.gameBridge.send("achievementRequest", mE), this.sentAtMs.push(EE)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (EE) {
            this.dropQueued(), console.warn("Dropped achievement requests", EE)
          }
        }), this.sentAtMs[0] + 1e4 - EE))
      }
    })
  },
  43962: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => CE,
      g: () => DE,
      h: () => qE
    });
    var uE = XE(41549),
      OE = XE(4449),
      pE = XE(4435),
      lE = XE(4444);

    function UE(EE) {
      return (0, OE.d)() || uE.f.includes(EE)
    }

    function DE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, OE.d)() || (0, uE.d)(EE, mE, XE)
    }

    function qE(EE, mE) {
      return mE === lE.bb || (0, pE.e)(mE) || ("all" === EE || EE.includes(mE)) && UE(mE)
    }
    const CE = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, OE.d)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(CE)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  41164: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => OE,
      i: () => eE,
      l: () => ME,
      p: () => IE
    });
    var uE = XE(38971);
    const OE = !1,
      pE = 12e3,
      lE = 101,
      UE = uE.b,
      DE = (() => {
        const EE = (pE / 1e3) ** (1 / (lE - 2)),
          mE = 1e3 / UE,
          XE = [0, 0];
        for (let uE = 2; uE <= lE; uE++) XE.push(XE[uE - 1] + Math.round(mE * EE ** (uE - 2)) * UE);
        return XE
      })();

    function qE(EE) {
      return EE < lE ? DE[EE + 1] - DE[EE] : pE
    }

    function CE(EE) {
      return EE <= lE ? DE[Math.max(EE, 1)] : DE[lE] + (EE - lE) * pE
    }

    function IE(EE) {
      let mE;
      if (EE >= DE[lE]) mE = lE + Math.floor((EE - DE[lE]) / pE);
      else
        for (mE = 1; DE[mE + 1] <= EE;) mE++;
      return {
        level: mE,
        xpIntoLevel: EE - CE(mE),
        xpForNextLevel: qE(mE)
      }
    }
    const cE = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      LE = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function ME(EE) {
      return LE[function(EE) {
        var mE;
        return (null !== (mE = cE.findLast((mE => {
          let [, XE] = mE;
          return EE >= XE
        }))) && void 0 !== mE ? mE : cE[0])[0]
      }(EE)]
    }
    const eE = "trophy"
  },
  41570: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => DE,
      c: () => UE,
      d: () => cE,
      g: () => qE,
      k: () => LE
    });
    var uE = XE(170),
      OE = XE(4435),
      pE = XE(4444),
      lE = XE(4426);
    const UE = 3,
      DE = 64,
      qE = 20,
      CE = 64,
      IE = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function cE() {
      return {
        unlocks: (0, uE.j)(),
        claims: (0, uE.j)(),
        counters: (0, uE.j)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, uE.j)(),
        companions: (0, uE.j)(),
        announcedOutOfGame: [],
        schema: IE,
        unknownFields: (0, uE.j)()
      }
    }

    function LE(EE) {
      const mE = new Set(EE.filter((EE => {
          var mE;
          return "string" === typeof EE && (null === (mE = (0, OE.f)(EE)) || void 0 === mE ? void 0 : mE.scope) === pE.bb
        }))),
        XE = lE.e.filter((EE => mE.has(EE)));
      return [...new Set([...XE, ...mE])].slice(0, CE)
    }
  },
  43957: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => eE
    });
    var uE = XE(170),
      OE = XE(43962),
      pE = XE(4435),
      lE = XE(41542),
      UE = XE(4444);

    function DE(EE) {
      return (0, UE.ab)(EE, Number.POSITIVE_INFINITY)
    }

    function qE(EE) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DE(EE)).reduce(((mE, XE) => mE + (0, UE.$)(EE.achievements[XE])), 0)
    }

    function CE(EE, mE, XE) {
      return DE(EE).filter((uE => {
        const OE = EE.achievements[uE].progress;
        return (null === OE || void 0 === OE ? void 0 : OE.counter) === mE && OE.target > XE
      }))
    }

    function IE(EE) {
      const mE = mE => (0, OE.g)(EE.scope, mE),
        XE = mE => (0, OE.g)(EE.scope, mE, "counter");
      return Object.keys(EE.achievements).every(mE) && Object.keys(EE.counters).every(XE) ? EE : {
        ...EE,
        achievements: (0, uE.l)(EE.achievements, mE),
        counters: (0, uE.l)(EE.counters, XE)
      }
    }
    class cE {
      constructor(EE, mE) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = EE => (0, pE.e)(EE) || null !== this.shown.getAchievementSet(EE), this.isKeyShown = EE => {
          var mE;
          const XE = null === (mE = (0, pE.f)(EE)) || void 0 === mE ? void 0 : mE.scope;
          return void 0 !== XE && ((0, pE.e)(XE) || null !== this.shown.getDefinition(EE))
        }, this.isCounterShown = EE => {
          const mE = (0, pE.f)(EE);
          if (!mE) return !1;
          if ((0, pE.e)(mE.scope)) return !0;
          const XE = this.shown.getAchievementSet(mE.scope);
          return null !== XE && Object.hasOwn(XE.counters, mE.name)
        };
        const XE = EE.sets.filter((XE => XE !== EE.globalSet && (0, OE.h)(mE, XE.scope))).map(IE),
          uE = function(EE, mE) {
            const XE = mE.reduce(((EE, mE) => EE + DE(mE).length), 0),
              uE = mE.filter((EE => DE(EE).length > 0)).length,
              OE = [...CE(EE, "achievements_unlocked", XE), ...CE(EE, "games_mastered", uE)],
              pE = DE(EE).flatMap((mE => {
                const XE = EE.achievements[mE].progress;
                return "achievement_xp" === (null === XE || void 0 === XE ? void 0 : XE.counter) ? [{
                  id: mE,
                  target: XE.target
                }] : []
              })).sort(((EE, mE) => EE.target - mE.target)),
              lE = DE(EE).filter((EE => !OE.includes(EE) && !pE.some((mE => mE.id === EE))));
            let IE = qE(EE, lE) + mE.reduce(((EE, mE) => EE + qE(mE)), 0),
              cE = 0;
            for (; cE < pE.length && pE[cE].target <= IE;) IE += (0, UE.$)(EE.achievements[pE[cE].id]), cE++;
            if (OE.push(...pE.slice(cE).map((EE => EE.id))), 0 === OE.length) return EE;
            const LE = {
              ...EE.achievements
            };
            for (const UE of OE) delete LE[UE];
            return {
              ...EE,
              achievements: LE
            }
          }(IE(EE.globalSet), XE),
          cE = [uE, ...XE],
          LE = cE.length === EE.sets.length && cE.every((mE => EE.sets.includes(mE)));
        this.shown = LE ? EE : new lE.d(cE), this.scopes = cE.map((EE => {
          let {
            scope: mE
          } = EE;
          return mE
        }))
      }
    }
    const LE = new WeakMap,
      ME = 16;

    function eE(EE, mE) {
      const XE = "all" === mE ? "*" : [...mE].sort().join(",");
      let uE = LE.get(EE);
      uE || (uE = new Map, LE.set(EE, uE));
      let OE = uE.get(XE);
      return OE || (uE.size >= ME && uE.clear(), OE = new cE(EE, mE), uE.set(XE, OE)), OE
    }
  },
  43969: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE
    });
    var uE = XE(4435),
      OE = XE(4444);

    function pE(EE, mE) {
      var XE, pE;
      const lE = (0, uE.f)(mE),
        UE = lE && EE.getAchievementSet(lE.scope),
        DE = null === (XE = EE.getDefinition(mE)) || void 0 === XE || null === (pE = XE.progress) || void 0 === pE ? void 0 : pE.counter;
      return UE && void 0 !== DE ? (0, OE.W)(UE, DE).map((EE => (0, uE.c)(UE.scope, EE))) : []
    }

    function lE(EE, mE, XE) {
      const uE = EE.indexOf(mE);
      return uE >= 0 && uE < EE.indexOf(XE) ? XE : mE
    }

    function UE(EE, mE, XE) {
      const uE = pE(EE, mE),
        OE = XE.map((EE => lE(uE, EE, mE)));
      return [...new Set(OE)]
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);