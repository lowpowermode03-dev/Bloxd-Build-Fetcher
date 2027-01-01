export const id = 171;
export const ids = [171];
export const modules = {
  10481: (CC, FC, zC) => {
    function IC(CC) {
      return new Promise((FC => {
        let zC = CC.length;
        for (const IC of CC) IC.then((CC => {
          zC--, null === CC && 0 !== zC || FC(CC)
        }))
      }))
    }
    zC.d(FC, {
      e: () => IC
    })
  },
  10472: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => PC,
      g: () => xC,
      h: () => bC,
      j: () => OC
    });
    var IC = zC(10497),
      wC = zC(1684),
      cC = zC(53),
      gC = zC(921),
      yC = zC(10481),
      kC = zC(1555),
      GC = zC(2418),
      vC = zC(10484),
      pC = zC(10505),
      nC = zC(10489),
      MC = zC(2549),
      NC = zC(1798),
      iC = zC(1546),
      tC = zC(8160),
      JC = zC(10494);
    const fC = 1728e5,
      UC = 216e5,
      SC = 12e4,
      PC = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      WC = new Set(["socket_closed", "socket_timeout"]),
      VC = pC.c + 500,
      aC = "gameServerRoute";

    function HC(CC) {
      if ("object" !== typeof CC || null === CC) return null;
      const {
        route: FC,
        until: zC,
        directTries: IC,
        silent: wC
      } = CC;
      if ("cloudflare" !== FC && "direct" !== FC || "number" !== typeof zC) return null;
      return {
        route: FC,
        until: zC,
        ..."object" === typeof IC && null !== IC ? {
          directTries: IC
        } : {},
        ...!0 === wC ? {
          silent: wC
        } : {}
      }
    }

    function RC(CC) {
      return CC.toLowerCase()
    }

    function OC(CC, FC) {
      return CC.replace(/\/\/[^/:?]+/, `//${FC}`)
    }

    function bC(CC) {
      return new URL(CC).hostname
    }
    const xC = new class {
      constructor(CC) {
        this.deps = CC, this.autoRetriesLeft = 1, this.aliasFailedAt = null, this.directRttTimed = !1, this.moved = null, this.quickMovesOver = !1
      }
      hostFor(CC) {
        return (0, IC.q)(CC) && this.holdsAlias() && !this.triesDirect(CC) ? (0, IC.g)(CC) : CC
      }
      async afterJoinFailed(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const wC = bC(CC);
        if ((0, IC.o)(wC)) return await this.afterAliasJoinFailed(wC, FC, zC);
        const {
          gameServerUnreachable: cC,
          joinFailure: gC
        } = FC;
        return this.triesDirect(wC) && void 0 !== gC && "refused" !== gC.at ? (this.endDirectTry(wC), void 0 === cC || WC.has(gC.at) ? null : "reroute") : void 0 !== cC && this.checksJoinsTo(wC) && this.settle(wC, await this.check(wC)) ? "reroute" : null
      }
      afterAttemptFailed(CC, FC) {
        let {
          joinFailure: zC
        } = FC;
        this.deps.enabled && void 0 !== zC && "refused" !== zC.at && (0, IC.q)(bC(CC)) && this.deps.report("game_server_route", `direct_join_failed:${zC.at}`, zC.code)
      }
      async afterEarlySilence(CC, FC) {
        const zC = bC(CC);
        this.triesDirect(zC) && this.endDirectTry(zC);
        const wC = this.stored();
        if ((0, IC.o)(zC) && "cloudflare" === (null === wC || void 0 === wC ? void 0 : wC.route) && wC.until - this.deps.now() <= UC && this.deps.storage.removeItem(aC), !this.deps.enabled || !(0, IC.q)(zC)) return null;
        const cC = (0, IC.g)(zC),
          gC = this.probeHost(cC, 4e3);
        if (await this.deps.silenceSwitchOff()) return null;
        const {
          answer: yC
        } = await gC;
        return "ours" !== yC ? "none" === yC ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", FC), OC(CC, cC))
      }
      afterCarried(CC) {
        this.deps.report("game_server_route", "early_silence_carried", CC);
        const FC = this.deps.now(),
          zC = this.aliasHold(),
          IC = null !== zC && zC.until - FC > SC ? zC : null;
        this.store({
          ...null !== IC && void 0 !== IC ? IC : {
            route: "cloudflare",
            until: FC + UC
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
      async waitToRetry(CC) {
        const FC = 1e3 + 2e3 * this.deps.random();
        return await this.wait(FC, CC)
      }
      async wait(CC, FC) {
        return await this.deps.sleep(CC, FC).then((() => !0), (() => !1))
      }
      async waitForLeave(CC) {
        return await this.wait(VC, CC)
      }
      afterAutoRetryJoined(CC) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", CC)
      }
      afterAutoRetryFailed(CC) {
        if (!this.deps.enabled) return;
        if (null === CC) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: FC
        } = CC;
        void 0 === FC ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === FC.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", FC.code) : this.deps.report("game_server_route", `cf_retry_failed:${FC.at}`, FC.code)
      }
      afterMatchmade(CC) {
        if (this.moved = null, !this.deps.enabled || null === this.aliasFailedAt) return;
        const FC = (0, IC.o)(bC(CC));
        this.deps.report("game_server_route", FC ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => CC,
          wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.deps.quickMove.country = wC;
        const cC = bC(CC),
          gC = this.silentTriesEnd(FC),
          kC = this.checkDirectTry(FC, IC, gC);
        return this.deps.enabled && this.checksJoinsTo(cC) ? await (0, yC.e)([kC, this.moveQuickly(FC, IC), this.checkSlowJoin(cC, FC, zC, IC, gC)]) : await kC
      }
      async silentTriesEnd(CC) {
        if (!this.holdsAlias()) return !1;
        const FC = new Promise((FC => {
          CC.addEventListener("abort", (() => {
            FC(!1)
          }), {
            once: !0
          })
        }));
        return await Promise.race([this.deps.silentTriesEnd(), FC])
      }
      async checkDirectTry(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.silentTriesEnd(CC);
        if (!await zC) return null;
        for (; this.holdsAlias() && !CC.aborted;) {
          const zC = new kC.b(CC),
            IC = await Promise.race([this.deps.seatLegs.whenSlow(zC.signal).then((() => "blocked")), this.deps.silentRooms.whenSlow(zC.signal).then((() => "silent_room"))]);
          if (zC.controller.abort(), zC.unfollow(), CC.aborted) return null;
          const wC = bC(FC());
          if (this.triesDirect(wC) && ("blocked" === IC || "trying" === this.directTryOf(wC))) return "silent_room" === IC && this.deps.report("game_server_route", "direct_try_silent_room", 0), this.endDirectTry(wC, "silent_room" === IC), IC;
          await this.deps.sleep(1e3, CC).catch((() => {}))
        }
        return null
      }
      async checkSlowJoin(CC, FC, zC, IC, wC) {
        const cC = this.triesDirect(CC);
        if (!await this.deps.seatLegs.whenSlow(FC)) return null;
        if (cC && this.triesDirect(CC) && await wC) return null;
        if (this.triesDirect(CC)) return bC(IC()) !== CC ? null : (this.endDirectTry(CC), "blocked");
        const gC = this.deps.seatLegs.answered,
          yC = await this.check(CC);
        return zC() ? this.settle(CC, yC) ? "blocked" : "reported" : "blocked" !== yC.outcome || FC.aborted || this.deps.seatLegs.answered !== gC ? null : (this.settle(CC, yC), "blocked")
      }
      async moveQuickly(CC, FC) {
        const zC = this.deps.now(),
          IC = await this.deps.quickMove.silentAddress((() => {
            const CC = bC(FC());
            return !this.quickMovesOver && this.checksJoinsTo(CC) ? CC : null
          }), CC);
        if (null === IC) return null;
        if (this.triesDirect(IC.host)) return this.endDirectTry(IC.host), "moved";
        const wC = this.deps.now();
        this.deps.report("game_server_route", "quick_cf", wC - zC);
        const cC = {
          placedAt: zC,
          until: wC + SC,
          ownAnswered: !1
        };
        return this.moved = cC, null === this.aliasHold() && this.store({
          route: "cloudflare",
          until: cC.until
        }), this.settleMove(cC, IC), "moved"
      }
      async settleMove(CC, FC) {
        let {
          host: zC,
          later: IC,
          aliasMs: wC
        } = FC;
        const cC = await IC;
        if ("unknown" === cC) return;
        const gC = this.stored(),
          yC = (null === gC || void 0 === gC ? void 0 : gC.until) === CC.until ? gC : null;
        if ("answered" === cC) return CC.ownAnswered = !0, this.quickMovesOver = !0, this.deps.report("game_server_route", "quick_own_late", this.deps.now() - CC.placedAt), void(null !== yC && this.deps.storage.removeItem(aC));
        this.reportBlocked(zC, wC), null !== yC && this.store({
          ...yC,
          until: this.deps.now() + fC
        })
      }
      movedWrongly() {
        var CC;
        return !0 === (null === (CC = this.moved) || void 0 === CC ? void 0 : CC.ownAnswered) && null === this.aliasHold()
      }
      afterAliasJoinLeft(CC) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", CC)
      }
      afterJoined(CC) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const FC = bC(CC),
          zC = (0, IC.o)(FC);
        if (!zC && !(0, IC.q)(FC)) return;
        zC ? (this.deps.report("game_server_route", "cf_join", 0), null !== this.moved && this.deps.report("game_server_route", "quick_cf_joined", this.deps.now() - this.moved.placedAt)) : this.triesDirect(FC) && this.deps.report("game_server_route", "direct_try_joined", 0), this.moved = null;
        const wC = zC || this.deps.random() < .01,
          cC = this.deps.sampledPage && !this.directRttTimed;
        if (!wC && !cC) return;
        this.directRttTimed = !0;
        const gC = zC ? (0, IC.k)(FC) : FC;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(gC, "direct", "direct_failed"), wC && await this.reportRtt((0, IC.g)(gC), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(CC, FC, zC) {
        var wC;
        let {
          gameServerUnreachable: cC,
          joinFailure: gC
        } = FC;
        if (void 0 === gC) return null;
        if ("refused" === gC.at) return this.deps.report("game_server_route", "cf_join_refused", gC.code), null;
        if (this.deps.report("game_server_route", `cf_join_failed:${gC.at}`, gC.code), null !== zC && this.deps.report("game_server_route", "cf_failed_since_route", zC), this.aliasFailedAt = this.deps.now(), void 0 === cC) return null;
        const yC = !this.movedWrongly() && "cloudflare" === (null === (wC = this.stored()) || void 0 === wC ? void 0 : wC.route) && "ours" === (await this.probeHost(CC)).answer;
        return this.movedWrongly() ? WC.has(gC.at) ? null : "retry" : yC ? ("seat_lost" === gC.at && this.checkDirect((0, IC.k)(CC)), "cloudflare" === this.heldRoute() && PC.has(gC.at) ? "retry" : null) : (this.deps.report("game_server_route", "cf_unreachable", 0), this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null)
      }
      async checkDirect(CC) {
        const FC = this.directTryOf(CC);
        if ("unchecked" !== FC && "silent" !== FC) return;
        const {
          answer: zC,
          ms: IC
        } = await this.probeHost(CC, 4e3);
        if (this.directTryOf(CC) !== FC) return;
        const wC = "ours" === zC;
        this.recordDirectTry(CC, wC ? "silent" === FC ? "trying_again" : "trying" : "spent"), wC && this.deps.report("game_server_route", "direct_try", IC)
      }
      triesDirect(CC) {
        const FC = this.directTryOf(CC);
        return this.deps.enabled && ("trying" === FC || "trying_again" === FC)
      }
      directTryOf(CC) {
        var FC, zC;
        const IC = this.aliasHold();
        return null === IC || !0 === IC.silent ? null : null !== (FC = null === (zC = IC.directTries) || void 0 === zC ? void 0 : zC[RC(CC)]) && void 0 !== FC ? FC : "unchecked"
      }
      endDirectTry(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.recordDirectTry(CC, FC ? "silent" : "spent"), this.deps.report("game_server_route", "direct_try_failed", 0)
      }
      recordDirectTry(CC, FC) {
        const zC = this.aliasHold();
        null !== zC && this.store({
          ...zC,
          directTries: {
            ...zC.directTries,
            [RC(CC)]: FC
          }
        })
      }
      checksJoinsTo(CC) {
        return (0, IC.q)(CC) && "direct" !== this.heldRoute()
      }
      settle(CC, FC) {
        let {
          outcome: zC,
          cfMs: IC
        } = FC;
        return "blocked" !== zC ? (this.deps.report("game_server_route", zC, IC), !1) : (this.reportBlocked(CC, IC), this.store({
          route: "cloudflare",
          until: this.deps.now() + fC
        }), !0)
      }
      reportBlocked(CC, FC) {
        this.deps.report("game_server_route", "blocked", FC), this.deps.quickMove.isOn() && this.deps.report("game_server_route", "blocked_server", (0, tC.d)(CC) >>> 1)
      }
      async check(CC) {
        const FC = this.probeHost((0, IC.g)(CC));
        if ("none" !== (await this.probeHost(CC)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: zC,
          ms: wC
        } = await FC;
        return "ours" !== zC && "ipv6Refused" !== zC ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(CC)).answer ? {
          outcome: "direct_reachable",
          cfMs: wC
        } : {
          outcome: "ipv6Refused" === zC ? "blocked_ipv6" : "blocked",
          cfMs: wC
        }
      }
      async reportRtt(CC, FC, zC) {
        const IC = "ours" === (await this.probeHost(CC)).answer ? await this.probeHost(CC) : null;
        "ours" === (null === IC || void 0 === IC ? void 0 : IC.answer) ? this.deps.report("game_server_rtt", FC, IC.ms): this.deps.report("game_server_rtt", zC, 0)
      }
      probeHost(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8e3;
        return this.deps.probe((0, JC.h)(CC), FC)
      }
      stored() {
        return HC(this.deps.storage.getItem(aC))
      }
      heldRoute() {
        var CC, FC;
        return null !== (CC = null === (FC = this.hold()) || void 0 === FC ? void 0 : FC.route) && void 0 !== CC ? CC : null
      }
      aliasHold() {
        const CC = this.hold();
        return "cloudflare" === (null === CC || void 0 === CC ? void 0 : CC.route) ? CC : null
      }
      hold() {
        const CC = this.stored();
        return null !== CC && CC.until > this.deps.now() ? CC : null
      }
      store(CC) {
        this.deps.storage.setItem(aC, CC)
      }
    }({
      storage: cC.k,
      silenceSwitchOff: () => (0, iC.b)(wC.l, {
        maxAgeMs: 0,
        timeoutMs: 4e3
      }),
      silentTriesEnd: async () => !1 === await (0, iC.v)(wC.Cb, {
        maxAgeMs: 3e4
      }),
      probe: JC.d,
      report: MC.V,
      sampledPage: NC.d,
      enabled: !(0, gC.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: CC => new Promise((FC => {
        setTimeout(FC, CC)
      })),
      sleep: GC.e,
      seatLegs: nC.F,
      silentRooms: nC.D,
      quickMove: (0, vC.d)()
    })
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);