export const id = 171;
export const ids = [171];
export const modules = {
  10421: (UU, pU, aU) => {
    function EU(UU) {
      return new Promise((pU => {
        let aU = UU.length;
        for (const EU of UU) EU.then((UU => {
          aU--, null === UU && 0 !== aU || pU(UU)
        }))
      }))
    }
    aU.d(pU, {
      d: () => EU
    })
  },
  10419: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => fU,
      f: () => ZU,
      i: () => IU,
      m: () => PU
    });
    var EU = aU(10437),
      cU = aU(1690),
      XU = aU(43),
      dU = aU(871),
      HU = aU(10421),
      sU = aU(1572),
      hU = aU(2437),
      DU = aU(10423),
      vU = aU(10439),
      AU = aU(10426),
      nU = aU(2560),
      MU = aU(1821),
      KU = aU(1566),
      VU = aU(8138),
      bU = aU(10432);
    const CU = 1728e5,
      rU = 216e5,
      TU = 12e4,
      fU = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      WU = new Set(["socket_closed", "socket_timeout"]),
      qU = vU.g + 500,
      lU = "gameServerRoute";

    function RU(UU) {
      if ("object" !== typeof UU || null === UU) return null;
      const {
        route: pU,
        until: aU,
        directTries: EU,
        silent: cU
      } = UU;
      if ("cloudflare" !== pU && "direct" !== pU || "number" !== typeof aU) return null;
      return {
        route: pU,
        until: aU,
        ..."object" === typeof EU && null !== EU ? {
          directTries: EU
        } : {},
        ...!0 === cU ? {
          silent: cU
        } : {}
      }
    }

    function FU(UU) {
      return UU.toLowerCase()
    }

    function PU(UU, pU) {
      return UU.replace(/\/\/[^/:?]+/, `//${pU}`)
    }

    function IU(UU) {
      return new URL(UU).hostname
    }
    const ZU = new class {
      constructor(UU) {
        this.deps = UU, this.autoRetriesLeft = 1, this.aliasFailedAt = null, this.directRttTimed = !1, this.moved = null, this.quickMovesOver = !1
      }
      hostFor(UU) {
        return (0, EU.j)(UU) && this.holdsAlias() && !this.triesDirect(UU) ? (0, EU.c)(UU) : UU
      }
      async afterJoinFailed(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const cU = IU(UU);
        if ((0, EU.f)(cU)) return await this.afterAliasJoinFailed(cU, pU, aU);
        const {
          gameServerUnreachable: XU,
          joinFailure: dU
        } = pU;
        return this.triesDirect(cU) && void 0 !== dU && "refused" !== dU.at ? (this.endDirectTry(cU), void 0 === XU || WU.has(dU.at) ? null : "reroute") : void 0 !== XU && this.checksJoinsTo(cU) && this.settle(cU, await this.check(cU)) ? "reroute" : null
      }
      afterAttemptFailed(UU, pU) {
        let {
          joinFailure: aU
        } = pU;
        this.deps.enabled && void 0 !== aU && "refused" !== aU.at && (0, EU.j)(IU(UU)) && this.deps.report("game_server_route", `direct_join_failed:${aU.at}`, aU.code)
      }
      async afterEarlySilence(UU, pU) {
        const aU = IU(UU);
        this.triesDirect(aU) && this.endDirectTry(aU);
        const cU = this.stored();
        if ((0, EU.f)(aU) && "cloudflare" === (null === cU || void 0 === cU ? void 0 : cU.route) && cU.until - this.deps.now() <= rU && this.deps.storage.removeItem(lU), !this.deps.enabled || !(0, EU.j)(aU)) return null;
        const XU = (0, EU.c)(aU),
          dU = this.probeHost(XU, 4e3);
        if (await this.deps.silenceSwitchOff()) return null;
        const {
          answer: HU
        } = await dU;
        return "ours" !== HU ? "none" === HU ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", pU), PU(UU, XU))
      }
      afterCarried(UU) {
        this.deps.report("game_server_route", "early_silence_carried", UU);
        const pU = this.deps.now(),
          aU = this.aliasHold(),
          EU = null !== aU && aU.until - pU > TU ? aU : null;
        this.store({
          ...null !== EU && void 0 !== EU ? EU : {
            route: "cloudflare",
            until: pU + rU
          },
          silent: !0
        })
      }
      holdsAlias() {
        return this.deps.enabled && "cloudflare" === this.heldRoute()
      }
      aliasFailurePending() {
        return null !== this.aliasFailedAt
      }
      hasAutoRetry() {
        return this.autoRetriesLeft > 0
      }
      takeAutoRetry() {
        return !(this.autoRetriesLeft <= 0) && (this.autoRetriesLeft--, !0)
      }
      async waitToRetry(UU) {
        const pU = 1e3 + 2e3 * this.deps.random();
        return await this.wait(pU, UU)
      }
      async wait(UU, pU) {
        return await this.deps.sleep(UU, pU).then((() => !0), (() => !1))
      }
      async waitForLeave(UU) {
        return await this.wait(qU, UU)
      }
      afterAutoRetryJoined(UU) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", UU)
      }
      afterAutoRetryFailed(UU) {
        if (!this.deps.enabled) return;
        if (null === UU) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: pU
        } = UU;
        void 0 === pU ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === pU.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", pU.code) : this.deps.report("game_server_route", `cf_retry_failed:${pU.at}`, pU.code)
      }
      afterMatchmade(UU) {
        if (this.moved = null, !this.deps.enabled || null === this.aliasFailedAt) return;
        const pU = (0, EU.f)(IU(UU));
        this.deps.report("game_server_route", pU ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => UU,
          cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.deps.quickMove.country = cU;
        const XU = IU(UU),
          dU = this.silentTriesEnd(pU),
          sU = this.checkDirectTry(pU, EU, dU);
        return this.deps.enabled && this.checksJoinsTo(XU) ? await (0, HU.d)([sU, this.moveQuickly(pU, EU), this.checkSlowJoin(XU, pU, aU, EU, dU)]) : await sU
      }
      async silentTriesEnd(UU) {
        if (!this.holdsAlias()) return !1;
        const pU = new Promise((pU => {
          UU.addEventListener("abort", (() => {
            pU(!1)
          }), {
            once: !0
          })
        }));
        return await Promise.race([this.deps.silentTriesEnd(), pU])
      }
      async checkDirectTry(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.silentTriesEnd(UU);
        if (!await aU) return null;
        for (; this.holdsAlias() && !UU.aborted;) {
          const aU = new sU.d(UU),
            EU = await Promise.race([this.deps.seatLegs.whenSlow(aU.signal).then((() => "blocked")), this.deps.silentRooms.whenSlow(aU.signal).then((() => "silent_room"))]);
          if (aU.controller.abort(), aU.unfollow(), UU.aborted) return null;
          const cU = IU(pU());
          if (this.triesDirect(cU) && ("blocked" === EU || "trying" === this.directTryOf(cU))) return "silent_room" === EU && this.deps.report("game_server_route", "direct_try_silent_room", 0), this.endDirectTry(cU, "silent_room" === EU), EU;
          await this.deps.sleep(1e3, UU).catch((() => {}))
        }
        return null
      }
      async checkSlowJoin(UU, pU, aU, EU, cU) {
        const XU = this.triesDirect(UU);
        if (!await this.deps.seatLegs.whenSlow(pU)) return null;
        if (XU && this.triesDirect(UU) && await cU) return null;
        if (this.triesDirect(UU)) return IU(EU()) !== UU ? null : (this.endDirectTry(UU), "blocked");
        const dU = this.deps.seatLegs.answered,
          HU = await this.check(UU);
        return aU() ? this.settle(UU, HU) ? "blocked" : "reported" : "blocked" !== HU.outcome || pU.aborted || this.deps.seatLegs.answered !== dU ? null : (this.settle(UU, HU), "blocked")
      }
      async moveQuickly(UU, pU) {
        const aU = this.deps.now(),
          EU = await this.deps.quickMove.silentAddress((() => {
            const UU = IU(pU());
            return !this.quickMovesOver && this.checksJoinsTo(UU) ? UU : null
          }), UU);
        if (null === EU) return null;
        if (this.triesDirect(EU.host)) return this.endDirectTry(EU.host), "moved";
        const cU = this.deps.now();
        this.deps.report("game_server_route", "quick_cf", cU - aU);
        const XU = {
          placedAt: aU,
          until: cU + TU,
          ownAnswered: !1
        };
        return this.moved = XU, null === this.aliasHold() && this.store({
          route: "cloudflare",
          until: XU.until
        }), this.settleMove(XU, EU), "moved"
      }
      async settleMove(UU, pU) {
        let {
          host: aU,
          later: EU,
          aliasMs: cU
        } = pU;
        const XU = await EU;
        if ("unknown" === XU) return;
        const dU = this.stored(),
          HU = (null === dU || void 0 === dU ? void 0 : dU.until) === UU.until ? dU : null;
        if ("answered" === XU) return UU.ownAnswered = !0, this.quickMovesOver = !0, this.deps.report("game_server_route", "quick_own_late", this.deps.now() - UU.placedAt), void(null !== HU && this.deps.storage.removeItem(lU));
        this.reportBlocked(aU, cU), null !== HU && this.store({
          ...HU,
          until: this.deps.now() + CU
        })
      }
      movedWrongly() {
        var UU;
        return !0 === (null === (UU = this.moved) || void 0 === UU ? void 0 : UU.ownAnswered) && null === this.aliasHold()
      }
      afterAliasJoinLeft(UU) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", UU)
      }
      afterJoined(UU) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const pU = IU(UU),
          aU = (0, EU.f)(pU);
        if (!aU && !(0, EU.j)(pU)) return;
        aU ? (this.deps.report("game_server_route", "cf_join", 0), null !== this.moved && this.deps.report("game_server_route", "quick_cf_joined", this.deps.now() - this.moved.placedAt)) : this.triesDirect(pU) && this.deps.report("game_server_route", "direct_try_joined", 0), this.moved = null;
        const cU = aU || this.deps.random() < .01,
          XU = this.deps.sampledPage && !this.directRttTimed;
        if (!cU && !XU) return;
        this.directRttTimed = !0;
        const dU = aU ? (0, EU.e)(pU) : pU;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(dU, "direct", "direct_failed"), cU && await this.reportRtt((0, EU.c)(dU), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(UU, pU, aU) {
        var cU;
        let {
          gameServerUnreachable: XU,
          joinFailure: dU
        } = pU;
        if (void 0 === dU) return null;
        if ("refused" === dU.at) return this.deps.report("game_server_route", "cf_join_refused", dU.code), null;
        if (this.deps.report("game_server_route", `cf_join_failed:${dU.at}`, dU.code), null !== aU && this.deps.report("game_server_route", "cf_failed_since_route", aU), this.aliasFailedAt = this.deps.now(), void 0 === XU) return null;
        const HU = !this.movedWrongly() && "cloudflare" === (null === (cU = this.stored()) || void 0 === cU ? void 0 : cU.route) && "ours" === (await this.probeHost(UU)).answer;
        return this.movedWrongly() ? WU.has(dU.at) ? null : "retry" : HU ? ("seat_lost" === dU.at && this.checkDirect((0, EU.e)(UU)), "cloudflare" === this.heldRoute() && fU.has(dU.at) ? "retry" : null) : (this.deps.report("game_server_route", "cf_unreachable", 0), this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null)
      }
      async checkDirect(UU) {
        const pU = this.directTryOf(UU);
        if ("unchecked" !== pU && "silent" !== pU) return;
        const {
          answer: aU,
          ms: EU
        } = await this.probeHost(UU, 4e3);
        if (this.directTryOf(UU) !== pU) return;
        const cU = "ours" === aU;
        this.recordDirectTry(UU, cU ? "silent" === pU ? "trying_again" : "trying" : "spent"), cU && this.deps.report("game_server_route", "direct_try", EU)
      }
      triesDirect(UU) {
        const pU = this.directTryOf(UU);
        return this.deps.enabled && ("trying" === pU || "trying_again" === pU)
      }
      directTryOf(UU) {
        var pU, aU;
        const EU = this.aliasHold();
        return null === EU || !0 === EU.silent ? null : null !== (pU = null === (aU = EU.directTries) || void 0 === aU ? void 0 : aU[FU(UU)]) && void 0 !== pU ? pU : "unchecked"
      }
      endDirectTry(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.recordDirectTry(UU, pU ? "silent" : "spent"), this.deps.report("game_server_route", "direct_try_failed", 0)
      }
      recordDirectTry(UU, pU) {
        const aU = this.aliasHold();
        null !== aU && this.store({
          ...aU,
          directTries: {
            ...aU.directTries,
            [FU(UU)]: pU
          }
        })
      }
      checksJoinsTo(UU) {
        return (0, EU.j)(UU) && "direct" !== this.heldRoute()
      }
      settle(UU, pU) {
        let {
          outcome: aU,
          cfMs: EU
        } = pU;
        return "blocked" !== aU ? (this.deps.report("game_server_route", aU, EU), !1) : (this.reportBlocked(UU, EU), this.store({
          route: "cloudflare",
          until: this.deps.now() + CU
        }), !0)
      }
      reportBlocked(UU, pU) {
        this.deps.report("game_server_route", "blocked", pU), this.deps.quickMove.isOn() && this.deps.report("game_server_route", "blocked_server", (0, VU.b)(UU) >>> 1)
      }
      async check(UU) {
        const pU = this.probeHost((0, EU.c)(UU));
        if ("none" !== (await this.probeHost(UU)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: aU,
          ms: cU
        } = await pU;
        return "ours" !== aU && "ipv6Refused" !== aU ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(UU)).answer ? {
          outcome: "direct_reachable",
          cfMs: cU
        } : {
          outcome: "ipv6Refused" === aU ? "blocked_ipv6" : "blocked",
          cfMs: cU
        }
      }
      async reportRtt(UU, pU, aU) {
        const EU = "ours" === (await this.probeHost(UU)).answer ? await this.probeHost(UU) : null;
        "ours" === (null === EU || void 0 === EU ? void 0 : EU.answer) ? this.deps.report("game_server_rtt", pU, EU.ms): this.deps.report("game_server_rtt", aU, 0)
      }
      probeHost(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8e3;
        return this.deps.probe((0, bU.h)(UU), pU)
      }
      stored() {
        return RU(this.deps.storage.getItem(lU))
      }
      heldRoute() {
        var UU, pU;
        return null !== (UU = null === (pU = this.hold()) || void 0 === pU ? void 0 : pU.route) && void 0 !== UU ? UU : null
      }
      aliasHold() {
        const UU = this.hold();
        return "cloudflare" === (null === UU || void 0 === UU ? void 0 : UU.route) ? UU : null
      }
      hold() {
        const UU = this.stored();
        return null !== UU && UU.until > this.deps.now() ? UU : null
      }
      store(UU) {
        this.deps.storage.setItem(lU, UU)
      }
    }({
      storage: XU.g,
      silenceSwitchOff: () => (0, KU.c)(cU.i, {
        maxAgeMs: 0,
        timeoutMs: 4e3
      }),
      silentTriesEnd: async () => !1 === await (0, KU.B)(cU.wb, {
        maxAgeMs: 3e4
      }),
      probe: bU.d,
      report: nU.N,
      sampledPage: MU.e,
      enabled: !(0, dU.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: UU => new Promise((pU => {
        setTimeout(pU, UU)
      })),
      sleep: hU.b,
      seatLegs: AU.L,
      silentRooms: AU.I,
      quickMove: (0, DU.i)()
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);