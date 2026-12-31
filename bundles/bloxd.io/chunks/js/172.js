export const id = 172;
export const ids = [172];
export const modules = {
  11373: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU,
      f: () => sU
    });
    var EU = aU(1865),
      cU = aU(106);
    const XU = "AW-16469618203",
      dU = !(0, cU.isMobileApp)() && !EU.c;

    function HU() {
      dU && window.gtag("config", XU)
    }

    function sU() {
      dU && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${XU}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  43256: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => XU,
      f: () => dU,
      g: () => HU
    });
    let EU = !1;
    const cU = [];

    function XU() {
      return EU
    }

    function dU(UU) {
      if (EU === UU) return !1;
      EU = UU;
      for (const pU of cU) pU();
      return !0
    }

    function HU(UU) {
      cU.push(UU)
    }
  },
  43236: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      g: () => XU
    });
    var EU = aU(43242);
    let cU = 0;

    function XU(UU) {
      cU++;
      const pU = (0, EU.f)(),
        aU = () => {
          pU(), cU--
        };
      return UU.then(aU, aU), UU
    }

    function dU() {
      return cU > 0
    }
  },
  43218: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU,
      g: () => XU
    });
    const EU = 2;

    function cU(UU) {
      var pU;
      return !0 !== (null === UU || void 0 === UU ? void 0 : UU.saveData) && !/2g$/.test(null !== (pU = null === UU || void 0 === UU ? void 0 : UU.effectiveType) && void 0 !== pU ? pU : "")
    }

    function XU() {
      return cU(navigator.connection)
    }

    function dU(UU, pU, aU) {
      return void 0 !== UU && cU(UU) && "cellular" !== UU.type && (aU || void 0 !== pU && pU > 0 && pU <= EU)
    }

    function HU(UU) {
      return dU(navigator.connection, navigator.hardwareConcurrency, UU)
    }
  },
  43214: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      loadCharacterCustomisationUI: () => mp,
      loadCharacterPreview: () => wp,
      loadGameAheadOfCode: () => gp,
      matchmakeAndPlay: () => aa,
      matchmakeForAhead: () => Ap,
      setUpGame: () => Op
    });
    var EU = aU(1584),
      cU = aU(434),
      XU = aU(28),
      dU = aU(8034),
      HU = aU(43218),
      sU = aU(1030),
      hU = aU(2223),
      DU = aU(6604),
      vU = aU(6593),
      AU = aU(43220),
      nU = aU(6586),
      MU = aU(6617);
    var KU = aU(106),
      VU = aU(43),
      bU = aU(11270);
    const CU = "shaderPackListingCheckedAt";
    async function rU() {
      if ("landingPage" !== XU.e.get("gameState")) return;
      const UU = await (0, bU.e)();
      if (void 0 === (null === UU || void 0 === UU ? void 0 : UU.listing)) return;
      VU.g.setItem(CU, Date.now());
      const {
        followListingUpdates: pU
      } = await Promise.all([aU.e(107), aU.e(204), aU.e(205), aU.e(202)]).then((() => aU(55649)));
      await pU(UU, UU.listing) || VU.g.removeItem(CU)
    }
    var TU = aU(455),
      fU = aU(777),
      WU = aU(10437),
      qU = aU(951),
      lU = aU(768),
      RU = aU(43248),
      FU = aU(31),
      PU = aU(1572),
      IU = aU(2560),
      ZU = aU(2336),
      xU = aU(2626),
      zU = aU(6853),
      BU = aU(1832),
      uU = aU(1846),
      YU = aU(2056),
      NU = aU(1577),
      LU = aU(43224),
      GU = aU(10419),
      SU = aU(10423),
      iU = aU(2439),
      jU = aU(11373),
      eU = aU(7274),
      QU = aU(14047),
      tU = aU(43236),
      JU = aU(14051),
      yU = aU(1690),
      kU = aU(14043),
      oU = aU(1566),
      gU = aU(2517);
    const mU = {
        timeout: {
          ok: "retry_ok:timeout",
          failed: "retry_failed:timeout",
          unreadable: "retry_skipped_flag_unreadable:timeout"
        },
        network: {
          ok: "retry_ok:network",
          failed: "retry_failed:network",
          unreadable: "retry_skipped_flag_unreadable:network"
        },
        matchmake: {
          ok: "retry_ok:matchmake",
          failed: "retry_failed:matchmake",
          unreadable: "retry_skipped_flag_unreadable:matchmake"
        },
        place_gone: {
          ok: "retry_ok:place_gone",
          failed: "retry_failed:place_gone",
          unreadable: "retry_skipped_flag_unreadable:place_gone"
        }
      },
      wU = new Set([...GU.e, "seat_timeout"]);

    function OU(UU, pU) {
      if (!UU.isError() || pU.direct || pU.review) return null;
      const {
        code: aU,
        debugResult: EU
      } = UU.asError(), {
        Fp: XU,
        gameRefused: dU,
        rematch: HU,
        gameServerUnreachable: sU,
        joinFailure: hU,
        error: DU
      } = EU;
      return !0 === XU || !0 === dU || !0 === HU ? null : aU === cU.l.REQUEST_TO_MATCHMAKING ? (0, gU.d)(DU) && !pU.updateRejoin && !0 !== EU.serverWaitEnded ? "matchmake" : null : aU !== cU.l.CONNECT_TO_GAME_SERVER || void 0 === hU ? null : "refused" === hU.at ? hU.code === qU.c.lobbyIsFull.code && pU.quickPlay ? "place_gone" : null : void 0 !== sU && wU.has(hU.at) ? "timedOut" === sU ? "timeout" : "network" : null
    }
    const Up = {
      readFlag: () => (0, oU.v)(yU.g, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: GU.f,
      reportFailure: kU.g,
      reportOutcome: IU.t,
      now: () => performance.now()
    };
    async function pp(UU, pU, aU) {
      var EU;
      let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Up;
      const XU = await UU(!1),
        dU = OU(XU, pU);
      if (null === dU || !0 === (null === (EU = pU.matchmadeAgain) || void 0 === EU ? void 0 : EU.call(pU))) return XU;
      cU.reportFailure(XU);
      const HU = cU.now();
      if (!await Ep(dU, aU, cU, HU)) return XU;
      console.log(`Joining again after a ${dU} failure`);
      const sU = await UU(!0);
      return aU.aborted ? sU.isError() ? XU : sU : sU.isError() && !(0, kU.d)(sU.asError().debugResult) ? sU : (cU.reportOutcome(sU.isError() ? mU[dU].failed : mU[dU].ok, cU.now() - HU), sU.isError() && ap(sU, pU) ? XU : sU)
    }

    function ap(UU, pU) {
      return null !== OU(UU, {
        ...pU,
        updateRejoin: !1
      }) || !0 === UU.asError().debugResult.rematch
    }
    async function Ep(UU, pU, aU, EU) {
      const {
        route: cU
      } = aU;
      if (pU.aborted || aU.pageHidden() || cU.holdsAlias() || cU.aliasFailurePending() || !cU.hasAutoRetry()) return !1;
      let XU = await aU.readFlag();
      if (!1 === XU || pU.aborted) return !1;
      if (!await cU.waitToRetry(pU) || aU.pageHidden()) return !1;
      if (null === XU) {
        if (XU = await aU.readFlag(), pU.aborted) return !1;
        null === XU && aU.reportOutcome(mU[UU].unreadable, aU.now() - EU)
      }
      return !0 === XU && !aU.pageHidden() && cU.takeAutoRetry()
    }

    function cp(UU) {
      return async function(pU, aU, XU, dU, HU, sU, hU) {
        let {
          retrying: DU,
          state: vU
        } = pU;
        const AU = DU ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        let nU, MU = performance.now();
        sU.addEventListener("abort", (() => {
          (0, eU.d)()
        }), {
          once: !0
        });
        const {
          serverWait: KU
        } = vU, VU = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return Ap(aU, XU, HU, sU, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
        };
        if ((0, TU.I)(dU)) {
          if (sU.aborted) return Hp();
          const UU = aU instanceof fU.g || DU ? null : (0, QU.p)((0, QU.g)(aU, XU));
          let pU = await (null !== UU && void 0 !== UU ? UU : VU(!1, DU)),
            EU = null === UU ? pU : null;
          if (null !== UU && performance.now() - pU.at > vp && !sU.aborted) {
            const UU = await VU(!0);
            EU = UU, UU.result.isError() && !pU.result.isError() || (pU = UU)
          }
          const cU = await (0, JU.i)(pU, (UU => VU(!1, !1, !0, UU)), KU);
          if (null === cU) return Hp();
          cU !== pU && (EU = cU), null !== EU && (null === AU || void 0 === AU || AU.markAnswer("own", EU)), pU = cU;
          const dU = pU.result;
          if (MU = pU.at, sU.aborted || zU.e.matchmakingEnded(dU.isError() ? null : pU.at), dU.isError()) {
            const UU = dU.asError();
            return console.log("Join room did not succeed, reason:", UU.message), UU.forward()
          }
          nU = dU.getValue(), GU.f.afterMatchmade(nU.endpoint)
        } else {
          zU.e.skipPlayWait(), hp(aU, XU, HU, sU, (0, eU.d)());
          const UU = Mp(dU.replace("https://", "").replace("http://", ""));
          if (UU.isError()) return UU.asError().forward();
          nU = {
            endpoint: UU.getValue(),
            gameNameWithVariation: XU,
            lobbyName: aU instanceof fU.g ? aU.getLobbyName() : aU
          }
        }
        if (sU.aborted) return Hp();
        console.log(`Connecting to ${nU.gameNameWithVariation} in lobby ${nU.lobbyName} on game server ${nU.endpoint}`), FU.n.Ov("matchmakeAndPlayStepCompleted", {
          step: cU.l.REQUEST_TO_MATCHMAKING,
          totalSubSteps: 1
        }), (0, IU.j)((0, TU.I)(dU) ? AU : null), vU.loadStartMarked || (xU.b.markGameLoadStart((0, iU.e)()), vU.loadStartMarked = !0), (0, uU.s)({
          websocketUrl: nU.endpoint,
          gameNameWithVariation: nU.gameNameWithVariation,
          lobbyName: nU.lobbyName
        }), FU.n.Ov("loadingScreenState", "loadingPage:loadingGame");
        const bU = async () => {
          const UU = await sp(((UU, pU) => VU(!1, !0, UU, pU)), sU, KU);
          return UU.isError() || (nU = UU.getValue(), MU = performance.now()), UU
        }, CU = !(0, TU.I)(dU), rU = async pU => {
          const aU = await UU({
            place: nU,
            userContext: HU,
            direct: CU,
            matchedAt: MU,
            rematch: bU
          }, pU);
          return aU.isError() && !pU.aborted && GU.f.afterAttemptFailed(nU.endpoint, aU.asError().debugResult), aU
        }, lU = () => (0, WU.f)(new URL(nU.endpoint).hostname), RU = () => nU.endpoint, PU = (UU, pU) => GU.f.checkStalledJoin(nU.endpoint, UU, pU, RU, HU.getCountryCode()), ZU = UU => GU.f.checkDirectTry(UU, RU), YU = lU() ? performance.now() : null, NU = CU ? {
          result: await rU(sU),
          blockedAt: null,
          failureChecked: !1,
          awaitsLeave: !1
        } : await Xp(PU, rU, sU);
        let LU = null !== YU && void 0 !== YU ? YU : NU.blockedAt,
          SU = NU.result;
        const tU = () => null === LU ? null : performance.now() - LU,
          yU = SU.isError() && !0 === SU.asError().debugResult.rematch,
          kU = yU && !DU;
        let oU = null,
          gU = !1,
          mU = !1;
        if (!SU.isError() || CU || sU.aborted || yU || null !== NU.blockedAt || NU.failureChecked || (oU = await GU.f.afterJoinFailed(nU.endpoint, SU.asError().debugResult, tU())), SU.isError() && !CU && ("reroute" === oU || !sU.aborted && (kU || null !== NU.blockedAt))) {
          if (yU || (LU ??= performance.now(), FU.n.Ov("gameServerRouteSwitched")), NU.awaitsLeave && await GU.f.waitForLeave(sU), sU.aborted) return dp(LU), Hp();
          console.log("Matchmaking again"), vU.matchmadeAgain = !0;
          const UU = await bU();
          if (UU.isError()) return UU.asError().forward();
          if (sU.aborted) return dp(LU), Hp();
          var wU;
          if (yU) LU = lU() ? null !== (wU = LU) && void 0 !== wU ? wU : performance.now() : null;
          const pU = GU.f.holdsAlias() && GU.f.hasAutoRetry() ? await Xp(ZU, rU, sU) : {
              result: await rU(sU),
              blockedAt: null,
              awaitsLeave: !1
            },
            aU = null !== pU.blockedAt && pU.result.isError() && !sU.aborted;
          if (gU = pU.awaitsLeave, SU = aU ? SU : pU.result, oU = aU ? "retry" : null, !aU && SU.isError() && !sU.aborted && (!yU || lU() || GU.f.holdsAlias())) {
            const UU = await GU.f.afterJoinFailed(nU.endpoint, SU.asError().debugResult, tU());
            oU = "reroute" === UU ? "retry" : UU;
            const {
              rematch: pU,
              joinFailure: aU
            } = SU.asError().debugResult;
            mU = NU.awaitsLeave && (!0 === pU || (null === aU || void 0 === aU ? void 0 : aU.code) === qU.c.cannotJoinTwice.code), mU && (oU = "retry")
          }
        }
        if (SU.isError() && "retry" === oU && !sU.aborted && GU.f.takeAutoRetry()) {
          var OU;
          const UU = SU,
            pU = mU || !0 === UU.asError().debugResult.Fp;
          if (!await (gU ? GU.f.waitForLeave(sU) : GU.f.waitToRetry(sU))) return Hp();
          console.log("Joining again"), vU.matchmadeAgain = !0;
          const aU = await bU();
          if (sU.aborted) return Hp();
          if (aU.isError()) return GU.f.afterAutoRetryFailed(null), pU ? aU.asError().forward() : UU.asError().forward();
          LU = lU() ? null !== (OU = LU) && void 0 !== OU ? OU : performance.now() : null;
          const EU = async () => SU.isError() && !sU.aborted ? await GU.f.afterJoinFailed(nU.endpoint, SU.asError().debugResult, null) : null, cU = await Xp(PU, rU, sU);
          SU = cU.result;
          const XU = null !== cU.blockedAt || !cU.failureChecked && "reroute" === await EU();
          if (SU.isError() && XU && !sU.aborted) {
            if (cU.awaitsLeave && !await GU.f.waitForLeave(sU)) return Hp();
            const aU = await bU();
            if (sU.aborted) return Hp();
            if (aU.isError()) return GU.f.afterAutoRetryFailed(null), pU ? aU.asError().forward() : UU.asError().forward();
            LU = lU() ? performance.now() : null, SU = await rU(sU), await EU()
          }
          var Up;
          if (lU())
            if (SU.isError()) sU.aborted || GU.f.afterAutoRetryFailed(SU.asError().debugResult);
            else GU.f.afterAutoRetryJoined(null !== (Up = tU()) && void 0 !== Up ? Up : 0)
        }
        return SU.isError() ? (!0 === SU.asError().debugResult.Fp && sU.aborted && dp(LU), SU.asError().forward()) : (GU.f.afterJoined(nU.endpoint), FU.n.Ov("joinedGame", {
          gameNameWithVariation: nU.gameNameWithVariation,
          lobbyName: nU.lobbyName
        }), (0, BU.W)(), (0, jU.f)(), EU.c.value({
          gameNameWithVariation: nU.gameNameWithVariation,
          lobbyName: nU.lobbyName
        }))
      }
    }
    async function Xp(UU, pU, aU) {
      const EU = new PU.d(aU),
        cU = new AbortController;
      let XU = null,
        dU = !1;
      const HU = {
          found: null
        },
        sU = UU(cU.signal, (() => dU)).then((UU => {
          HU.found = UU, null !== UU && "reported" !== UU && (XU = performance.now(), (0, PU.i)(EU.controller, "moved" === UU ? SU.d : void 0))
        }));
      try {
        const UU = await pU(EU.signal);
        return dU = UU.isError() && void 0 !== UU.asError().debugResult.gameServerUnreachable, cU.abort(), dU && await sU, {
          result: UU,
          blockedAt: XU,
          failureChecked: "reported" === HU.found,
          awaitsLeave: "silent_room" === HU.found
        }
      } finally {
        cU.abort(), EU.unfollow()
      }
    }

    function dp(UU) {
      null !== UU && GU.f.afterAliasJoinLeft(performance.now() - UU)
    }

    function Hp() {
      return EU.c.errorWithCode("Left the game while it loaded", cU.l.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        Fp: !0
      })
    }
    async function sp(UU, pU, aU) {
      const EU = await (0, JU.i)(await UU(!1, !1), (pU => UU(!0, pU)), aU);
      if (null === EU) return Hp();
      const cU = EU.result;
      if (!cU.isError() && !pU.aborted) {
        const {
          endpoint: UU,
          gameNameWithVariation: pU,
          lobbyName: aU
        } = cU.getValue();
        (0, uU.s)({
          websocketUrl: UU,
          gameNameWithVariation: pU,
          lobbyName: aU
        })
      }
      return cU
    }

    function hp(UU, pU, aU, EU, cU) {
      const XU = Dp(UU);
      !(0, TU.I)(XU) && (0, eU.f)() && YU.e.getLobbyKnownPlayers(aU, pU, XU).then((UU => {
        !0 !== (null === EU || void 0 === EU ? void 0 : EU.aborted) && (0, eU.g)(UU.knownPlayers, cU)
      })).catch((UU => {
        console.warn("Couldn't read the lobby's friends and network players", UU), !0 !== (null === EU || void 0 === EU ? void 0 : EU.aborted) && (0, eU.g)([], cU)
      }))
    }

    function Dp(UU) {
      return UU instanceof fU.g ? UU.getLobbyName() : UU
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const vp = 1e4;

    function Ap(UU, pU, aU, EU) {
      let cU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        XU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : cU,
        dU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        HU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, ZU.h)();
      const sU = performance.now();
      return (0, tU.g)(np(UU, pU, aU, EU, XU, cU, dU, HU).then((UU => ({
        result: UU,
        at: performance.now(),
        askedAt: sU
      }))))
    }
    async function np(UU, pU, aU, XU) {
      let dU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        HU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        sU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        hU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      if (!(0, TU.I)(UU) && !(UU instanceof fU.g) && UU.length > lU.G) return console.error("Invalid lobby ID:", UU), EU.c.errorWithCode("This lobby link's name is too long. Ask for a new link.", cU.l.REQUEST_TO_MATCHMAKING, {
        severity: "low"
      });
      let DU = (0, eU.d)(dU);
      const vU = () => {
        (0, eU.e)(DU) && (0, eU.d)(HU)
      };
      return sU && hp(UU, pU, aU, XU, DU), await YU.e.matchmakePlayer(aU, UU, pU, (0, LU.c)(), hU, (0, uU.m)()).then((cU => {
        if (!1 === cU.succeeded) return vU(), (0, JU.c)(cU.failReason, cU.retryAfterMs);
        const {
          gameServerHost: dU,
          lobbyName: HU,
          gameNameWithVariation: hU
        } = cU, AU = Dp(UU);
        if (void 0 !== cU.knownPlayers || (0, TU.I)(AU)) {
          var nU;
          (0, eU.g)(null !== (nU = cU.knownPlayers) && void 0 !== nU ? nU : [], DU)
        } else {
          ((0, lU.fb)(AU) !== (0, lU.fb)(HU) || !(0, lU.t)(HU) && (0, RU.d)(hU) !== (0, RU.d)(pU)) && !0 !== (null === XU || void 0 === XU ? void 0 : XU.aborted) && (0, eU.e)(DU) ? (DU = (0, eU.d)(), hp(HU, hU, aU, XU, DU)) : !sU && !0 !== (null === XU || void 0 === XU ? void 0 : XU.aborted) && (0, eU.e)(DU) && hp(UU, pU, aU, XU, DU)
        }
        const MU = Mp(GU.f.hostFor(dU));
        return MU.isError() ? (vU(), MU.asError().forward()) : EU.c.value({
          endpoint: MU.getValue(),
          gameNameWithVariation: hU,
          lobbyName: HU
        })
      })).catch((UU => (console.error("Bad response from the matchmaking server:", UU), vU(), (0, JU.e)(UU))))
    }

    function Mp(UU) {
      const pU = NU.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(UU);
      return pU.isError() ? EU.c.errorWithCode(pU.asError().message, cU.l.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : EU.c.value(pU.getValue())
    }
    window.leaveGame = () => {
      (0, uU.o)("/")
    };
    var Kp = aU(2791),
      Vp = aU(2351),
      bp = aU(6151);

    function Cp(UU) {
      const pU = document.activeElement;
      "click" === UU.type && 0 === UU.detail || (0, Vp.r)(UU) || "inGame" !== XU.e.get("gameState") || pU instanceof HTMLElement && pU.matches("button, [role=button], [role=switch], [role=checkbox]") && !pU.matches("[aria-haspopup], [role=dialog] *, .GenericPopup *, .CodeEditorBg *") && setTimeout((() => {
        var UU;
        if (document.activeElement !== pU) return;
        const aU = pU.closest(".GameBackgroundScreen");
        if (null === aU) return void pU.blur();
        const EU = null !== (UU = (0, bp.g)(pU, "y", aU)) && void 0 !== UU ? UU : aU,
          cU = EU.hasAttribute("tabindex");
        cU || (EU.tabIndex = -1), EU.style.outline = "none";
        const XU = UU => {
          " " === UU.key && UU.target === EU && UU.preventDefault()
        };
        EU.addEventListener("keydown", XU), EU.focus({
          preventScroll: !0
        });
        document.addEventListener("mousedown", (() => {
          cU || EU.removeAttribute("tabindex"), EU.style.outline = "", EU.removeEventListener("keydown", XU)
        }), {
          capture: !0,
          once: !0
        })
      }), 0)
    }
    var rp = aU(467),
      Tp = aU(43256),
      fp = aU(1685),
      Wp = aU(2231),
      qp = aU(5157),
      lp = aU(2728);

    function Rp(UU, pU) {
      if (!XU.e.get("isKeydownEnabled") || UU.repeat || (0, fp.c)(UU) || (0, qp.g)(UU)) return;
      if ("Escape" !== UU.key && (0, fp.h)(UU.target)) return;
      const aU = UU.code;
      "Escape" === UU.key ? (0, Wp.n)(UU) : lp.D.OpenSettingsPage.includes(aU) ? (0, Wp.V)(UU, rp.t.SETTINGS) : lp.D.OpenSettings.includes(aU) ? (0, Wp.R)(UU) : lp.D.OpenCharacterCustomization.includes(aU) ? (0, Tp.d)() || (0, Wp.V)(UU, rp.t.CUSTOMISATION, pU()) : lp.D.ShowDebugOverlay.includes(aU) && XU.e.set({
        showDebugOverlay: !XU.e.get("showDebugOverlay")
      })
    }

    function Fp() {
      return !1 !== Kp.e.get("canCustomiseChar")
    }
    let Pp = !1;
    var Ip = aU(8041),
      Zp = aU(1628),
      xp = aU(979),
      zp = aU(43260),
      Bp = aU(1767),
      Yp = aU(7327),
      Np = aU(14034);
    let Lp = !1;

    function Gp() {
      return {
        joinStarted: dU.d,
        language: Zp.f.get().getCurrentLanguageCode()
      }
    }

    function Sp() {
      return new Promise((UU => {
        (0, Ip.x)(UU)
      }))
    }
    async function ip() {
      if ((0, Ip.h)()) {
        if ((0, HU.g)()) try {
          await (0, Ip.t)("wasm loads ahead");
          const UU = await (0, Np.importClientLoad)();
          Lp = !0, (0, Bp.e)("prefetch"), await Promise.race([UU.startLoadAheadOfJoin(Gp()), Sp()]), await (0, Ip.t)("wasm previews");
          const {
            pagePreviews: pU
          } = await Promise.all([aU.e(230), aU.e(107), aU.e(123), aU.e(311), aU.e(153), aU.e(294), aU.e(124), aU.e(319), aU.e(315), aU.e(293), aU.e(114), aU.e(60), aU.e(207), aU.e(353), aU.e(314), aU.e(85)]).then((() => aU(55653)));
          pU().prefetch((0, Ip.h)() ? Ip.t : void 0)
        } catch (UU) {
          console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", UU)
        }
        await Sp()
      }
    }

    function jp() {
      (0, dU.d)() || (0, Np.loadWasmPlayAhead)().catch((UU => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", UU)
      }))
    }

    function ep(UU) {
      (0, Yp.c)(), Lp || (0, zp.d)({
        step: "skip",
        reason: UU
      })
    }

    function Qp() {
      (0, dU.d)() ? ep("join_first"): (0, Np.importClientLoad)().then((async UU => {
        if ((0, dU.d)()) return void ep("join_first");
        Lp = !0, (0, Bp.e)("prefetch");
        const pU = UU.startLoadAheadOfJoin(Gp());
        (0, xp.i)((() => {
          (0, dU.d)() || UU.probeWebgl2AheadOfJoin()
        })), await pU, (0, Yp.c)(), (0, xp.i)(jp)
      }), (UU => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", UU), ep("chunk_failed")
      }))
    }
    var tp = aU(1203),
      Jp = aU(1322),
      yp = aU(1484);

    function kp() {
      yp.userContextManager.getCurrentUserContext().then((UU => {
        UU.markTrafficCodeWanted()
      }), (() => {}))
    }
    let op = null;

    function gp(UU, pU) {
      (op ??= (0, oU.v)(yU.S).then((UU => !0 === UU), (() => !1)), op).then((async aU => {
        if (!aU || !pU()) return;
        const EU = await (0, Np.loadWasmPlay)();
        pU() && EU.loadGameAheadOfCode(UU, pU)
      })).catch((() => {}))
    }

    function mp() {
      return Promise.all([aU.e(276), aU.e(282)]).then((() => aU(55616)))
    }

    function wp() {
      return aU.e(276).then((() => aU(55623)))
    }
    async function Op() {
      return await ip(), (0, Np.loadWasmPreviews)()
    }
    Pp || (Pp = !0, document.addEventListener("keydown", (UU => {
      Rp(UU, Fp)
    })), document.addEventListener("pointerup", Cp, !0), document.addEventListener("click", Cp, !0)), (0, HU.g)() ? (0, hU.g)(Qp) : ep("save_data");
    const Ua = XU.e.get("router");
    null === Ua ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function UU(pU) {
        if ((0, Jp.f)(pU.state.location.pathname)) return kp(), void(0, Np.loadWasmPlay)().catch((() => {}));
        const aU = pU.subscribe((EU => {
          (0, Jp.f)(EU.location.pathname) && (aU(), kp(), (0, tp.f)().then((() => {
            UU(pU)
          })))
        }))
      }(Ua),
      function() {
        const {
          canUseShaderPacks: UU
        } = KU.featureFlags.settings;
        var pU, aU;
        (0, vU.o)(UU) && !(0, vU.l)(UU) && (pU = VU.g.getItem(CU), aU = Date.now(), "number" !== typeof pU || aU < pU || aU - pU >= 36e5) && (0, hU.g)((() => {
          rU().catch((UU => {
            console.error("Failed to check the shader pack listing for an update", UU)
          }))
        }))
      }(), AU.shaderPackPage.prefetchHint() && (0, HU.g)() && (0, hU.g)((() => {
        (0, dU.d)() || (0, DU.c)() || (0, nU.shaderPackPresetTestUndecided)() || (0, MU.shaderPackPresetV2Undecided)() || (0, nU.shaderPackPresetTestLeftHere)() || (0, sU.d)() || ((0, vU.e)(!0), AU.shaderPackPage.loadAhead().finally((() => {
          (0, vU.e)(!1)
        })))
      }));
    const pa = function(UU) {
      const pU = cp(UU);
      return function() {
        for (var UU = arguments.length, aU = new Array(UU), EU = 0; EU < UU; EU++) aU[EU] = arguments[EU];
        const [cU, , XU, , dU, HU] = aU, sU = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new JU.b(dU, (UU => {
            FU.n.Ov("waitingForServer", UU)
          }))
        };
        return pp((UU => pU({
          retrying: UU,
          state: sU
        }, ...aU)), {
          direct: !(0, TU.I)(XU),
          quickPlay: (0, TU.I)(cU),
          updateRejoin: HU,
          review: (0, uU.m)(),
          matchmadeAgain: () => sU.matchmadeAgain
        }, dU)
      }
    }((async function(UU, pU) {
      let {
        place: aU,
        userContext: XU,
        direct: dU,
        matchedAt: HU,
        rematch: sU
      } = UU;
      const hU = dU ? 1 / 0 : HU;
      let DU;
      try {
        DU = await (0, Np.loadWasmPlay)()
      } catch (vU) {
        return console.error("The wasm client did not load:", vU), (0, uU.s)({
          websocketUrl: null
        }), EU.c.errorWithCode(String(vU), cU.l.CONNECT_TO_GAME_SERVER, {
          error: vU,
          severity: pU.aborted ? "low" : "medium",
          Fp: pU.aborted
        })
      }
      return DU.playWasmGame({
        userContext: XU,
        place: aU,
        matchedAt: hU,
        rematch: sU
      }, pU)
    }));

    function aa() {
      return (0, Np.loadWasmPlay)().catch((() => {})), pa(...arguments)
    }
  },
  43231: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => VU,
      f: () => DU,
      g: () => bU,
      k: () => AU
    });
    var EU = aU(153),
      cU = aU(1177),
      XU = aU(1282),
      dU = aU(43);
    const HU = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      sU = "playSessionGameNameWithVariation",
      hU = "wasMatchmakePlayer";

    function DU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j;
      (0, XU.i)(UU, HU)
    }

    function vU(UU, pU, aU) {
      const cU = (0, EU.Mb)(UU),
        XU = (0, EU.Mb)(pU),
        dU = (0, EU.Gb)(UU),
        HU = (0, EU.Gb)(pU);
      return !(cU !== XU || !aU) || cU === XU && dU === HU
    }

    function AU() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j).setItem(hU, !0)
    }

    function nU() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j).removeItem(hU)
    }

    function MU() {
      return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j).getItem(hU)
    }

    function KU(UU) {
      const pU = UU.getItem(sU);
      return "string" !== typeof pU ? null : pU
    }

    function VU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j;
      return (0, XU.e)(UU, HU)
    }

    function bU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dU.j;
      const aU = (0, XU.e)(pU, HU),
        EU = KU(pU),
        hU = MU(pU);
      let DU;
      return DU = null !== aU && null !== EU && (0, XU.f)(pU, HU) && vU(EU, UU, hU) ? aU : (0, cU.d)(), (0, XU.j)(pU, HU, DU), pU.setItem(sU, UU), nU(pU), DU
    }
  },
  43224: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => PU,
      f: () => IU
    });
    var EU = aU(144),
      cU = aU(139),
      XU = aU(1064),
      dU = aU(3977),
      HU = aU(463),
      sU = aU(4793),
      hU = aU(153),
      DU = aU(473),
      vU = aU(2597),
      AU = aU(1722),
      nU = aU(7792),
      MU = aU(106),
      KU = aU(871),
      VU = aU(2485),
      bU = aU(823),
      CU = aU(43231),
      rU = aU(43),
      TU = aU(1274),
      fU = aU(2252),
      WU = aU(1068),
      qU = aU(42784),
      lU = aU(1846),
      RU = aU(7368),
      FU = aU(2338);

    function PU() {
      var UU, pU;
      return [...null !== (UU = navigator.languages) && void 0 !== UU ? UU : [null !== (pU = navigator.language) && void 0 !== pU ? pU : "none"], "En-Gb"]
    }

    function IU(UU, pU, aU, IU, ZU) {
      const xU = (0, EU.i)(pU) ? (0, EU.s)(pU) : null,
        zU = UU.isLoggedIn() && void 0 !== (0, cU.c)(XU.n, KU.siteUsed) ? (0, WU.e)() : null,
        {
          review: BU
        } = (0, lU.b)(),
        uU = {
          cookies: (0, VU.getAllCookiesForGameNameWithVariation)(pU),
          isMobile: (0, MU.isMobile)(),
          isUsingCustomGameTexturePack: null !== xU && ZU(xU),
          generalCookies: {
            joinDiscord: !!rU.g.getItem("DiscordPressed"),
            newGo: nU.b,
            ...(0, fU.e)(UU.getMetricsCookies()),
            trafficCode: IU,
            compliance: MU.compliance,
            [dU.c]: String(!(0, RU.c)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, MU.getBrowserName)(),
            version: (0, MU.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, MU.getPlatformType)(),
            deviceType: (0, bU.c)()
          },
          isLoggedIn: UU.isLoggedIn(),
          lobbyName: aU,
          languages: PU(),
          version: HU.b,
          siteUsed: KU.siteUsed,
          subsiteUsed: KU.subsiteUsed,
          playSessionId: (0, CU.g)(pU),
          visitSessionId: (0, TU.l)(),
          clientReason: vU.n.reason,
          budgetBasis: (0, qU.j)(),
          utcOffsetMinutes: (0, sU.h)(),
          inputClass: (0, FU.e)(),
          ...null !== AU.u && {
            diagClaim: AU.u.claimId
          },
          ...null !== zU && {
            webGpuLoss: zU
          },
          ...null !== BU && {
            review: BU
          }
        };
      return null !== xU && (0, hU.Ic)(xU) ? (uU.lobbyName = (0, EU.e)(xU, (0, EU.p)(pU), aU), {
        roomName: `classic_${DU.f}`,
        joinOptions: uU
      }) : {
        roomName: pU,
        joinOptions: uU
      }
    }
  },
  10423: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => AU,
      e: () => nU,
      i: () => VU
    });
    var EU = aU(10437),
      cU = aU(1690),
      XU = aU(1572),
      dU = aU(1566),
      HU = aU(10426),
      sU = aU(10432),
      hU = aU(1182);
    const DU = 1e3,
      vU = 3e4,
      AU = new DOMException("The join moved to its server's Cloudflare alias", "AbortError");

    function nU(UU) {
      const pU = new AbortController,
        aU = () => {
          (0, XU.f)(UU) === AU && pU.abort()
        };
      return aU(), null === UU || void 0 === UU || UU.addEventListener("abort", aU, {
        once: !0
      }), pU.signal
    }
    class MU {
      constructor(UU) {
        this.deps = UU, this.country = null
      }
      isOn() {
        return this.deps.isOn(this.country)
      }
      async silentAddress(UU, pU) {
        const aU = this.deps.seats.answered;
        if (!await this.deps.seats.whenSlow(pU) || !this.isOn()) return null;
        const EU = UU();
        if (null === EU) return null;
        const cU = new XU.d(pU),
          dU = () => {
            cU.controller.abort()
          },
          HU = this.deps.onPage("hidden", dU),
          sU = new Promise((UU => {
            cU.signal.addEventListener("abort", (() => {
              UU(null)
            }), {
              once: !0
            })
          })),
          hU = () => !cU.signal.aborted && this.deps.seats.answered === aU && UU() === EU;
        try {
          return hU() ? await Promise.race([this.watch(EU, hU, dU, cU.signal), sU]) : null
        } finally {
          HU(), cU.unfollow(), dU()
        }
      }
      async watch(UU, pU, aU, cU) {
        let XU = this.askOwn(UU, 0, cU);
        if (XU.ended.then((async pU => {
            let {
              answered: EU
            } = pU;
            EU ? aU() : cU.aborted || (XU = this.askOwn(UU, HU.w, cU), (await XU.ended).answered && aU())
          })), await this.deps.wait(HU.d - HU.s, cU), !pU()) return null;
        const [dU, hU] = await Promise.all([this.deps.probe((0, sU.h)((0, EU.c)(UU)), (HU.r - HU.s) / HU.n), this.deps.isOnNow(this.country)]);
        if ("ours" !== dU.answer || !hU) return null;
        const DU = Math.max(HU.m - HU.s, HU.n * dU.ms),
          vU = () => XU.askedAfterMs + DU - XU.sinceAsked.elapsedMs();
        for (; vU() > 0 && !cU.aborted;) await this.deps.wait(vU(), cU);
        return await this.deps.wait(HU.g, cU), pU() ? {
          host: UU,
          aliasMs: dU.ms,
          later: this.later(UU, XU.ended)
        } : null
      }
      askOwn(UU, pU, aU) {
        const EU = new hU.b(pU + HU.x, (() => {}));
        return {
          askedAfterMs: pU,
          sinceAsked: EU,
          ended: (async () => {
            if (pU > 0 && (await this.deps.wait(pU, aU), aU.aborted)) return EU.stop(), {
              answered: !1,
              ranOut: !1
            };
            const cU = await this.ask(UU, HU.x);
            return cU.answered && EU.stop(), cU
          })()
        }
      }
      async later(UU, pU) {
        let aU = pU;
        for (;;) {
          let pU = !1;
          const EU = this.deps.onPage("hidden", (() => {
              pU = !0
            })),
            cU = await this.lateAnswer(UU, aU);
          if (EU(), "answered" === cU || !pU) return cU;
          await this.shown(), aU = this.ask(UU, HU.x)
        }
      }
      async lateAnswer(UU, pU) {
        const aU = await pU;
        if (aU.answered) return "answered";
        const cU = await this.deps.probe((0, sU.h)((0, EU.c)(UU)), HU.i);
        return (await this.ask(UU, aU.ranOut ? HU.i : HU.x)).answered ? "answered" : "ours" === cU.answer ? "silent" : "unknown"
      }
      async shown() {
        let UU = () => {};
        await new Promise((pU => {
          UU = this.deps.onPage("shown", pU)
        })), UU()
      }
      async ask(UU, pU) {
        const aU = performance.now(),
          EU = "none" !== (await this.deps.probe((0, sU.h)(UU), pU)).answer;
        return {
          answered: EU,
          ranOut: !EU && performance.now() - aU >= pU
        }
      }
    }

    function KU(UU, pU) {
      const aU = () => {
        (0, hU.j)() === ("hidden" === UU) && pU()
      };
      return aU(), document.addEventListener("visibilitychange", aU), () => {
        document.removeEventListener("visibilitychange", aU)
      }
    }

    function VU() {
      return new MU({
        isOn: UU => !0 === (0, dU.j)(cU.m, {
          country: UU
        }),
        isOnNow: async UU => {
          const pU = {
            maxAgeMs: vU,
            timeoutMs: DU,
            country: UU
          };
          return !0 === await (0, dU.v)(cU.m, pU)
        },
        probe: sU.d,
        seats: HU.F,
        wait: hU.k,
        onPage: KU
      })
    }
  },
  10432: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU,
      h: () => XU
    });
    var EU = aU(10437),
      cU = aU(1572);

    function XU(UU) {
      return `https://${UU}/version`
    }
    async function dU(UU, pU) {
      const aU = performance.now(),
        EU = await (0, cU.p)(UU, {
          cache: "no-store"
        }, pU, (async UU => {
          const pU = Math.round(performance.now() - aU);
          return {
            answer: await HU(UU),
            ms: pU
          }
        }));
      return null !== EU && void 0 !== EU ? EU : {
        answer: "none",
        ms: 0
      }
    }
    async function HU(UU) {
      if (!UU.ok) {
        const pU = await UU.text().catch((() => ""));
        return 403 === UU.status && pU === EU.b ? "ipv6Refused" : "other"
      }
      const pU = await UU.json().catch((() => null));
      return "object" === typeof pU && null !== pU && Number.isFinite(pU.version) ? "ours" : "other"
    }
  },
  43260: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => cU
    });
    var EU = aU(1718);

    function cU(UU) {
      const pU = Math.round(performance.now());
      if ("finish" === UU.step) {
        const {
          tookMs: aU,
          ...cU
        } = UU;
        (0, EU.logClientMeasurement)("wasm_load_ahead", {
          ms: pU,
          took: Math.round(aU)
        }, cU)
      } else(0, EU.logClientMeasurement)("wasm_load_ahead", {
        ms: pU
      }, UU)
    }
  },
  10437: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => sU,
      c: () => cU,
      e: () => XU,
      f: () => dU,
      j: () => HU
    });
    const EU = "cf-";

    function cU(UU) {
      return `${EU}${UU}`
    }

    function XU(UU) {
      return UU.slice(EU.length)
    }

    function dU(UU) {
      return UU.startsWith(cU("game-server-"))
    }

    function HU(UU) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(UU)
    }
    const sU = "ipv6_unsupported"
  },
  43248: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => cU
    });
    var EU = aU(125);

    function cU(UU) {
      var pU, aU;
      return null !== (pU = null === (aU = (0, EU.o)(UU)) || void 0 === aU ? void 0 : aU.defaultListedVariation) && void 0 !== pU ? pU : UU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);