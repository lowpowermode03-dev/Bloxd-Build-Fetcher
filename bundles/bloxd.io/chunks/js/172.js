export const id = 172;
export const ids = [172];
export const modules = {
  11491: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC,
      d: () => kC
    });
    var IC = zC(1836),
      wC = zC(119);
    const cC = "AW-16469618203",
      gC = !(0, wC.isMobileApp)() && !IC.c;

    function yC() {
      gC && window.gtag("config", cC)
    }

    function kC() {
      gC && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${cC}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  42990: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => cC,
      c: () => gC,
      g: () => yC
    });
    let IC = !1;
    const wC = [];

    function cC() {
      return IC
    }

    function gC(CC) {
      if (IC === CC) return !1;
      IC = CC;
      for (const FC of wC) FC();
      return !0
    }

    function yC(CC) {
      wC.push(CC)
    }
  },
  42968: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      i: () => cC
    });
    var IC = zC(42974);
    let wC = 0;

    function cC(CC) {
      wC++;
      const FC = (0, IC.h)(),
        zC = () => {
          FC(), wC--
        };
      return CC.then(zC, zC), CC
    }

    function gC() {
      return wC > 0
    }
  },
  42947: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC,
      g: () => cC
    });
    const IC = 2;

    function wC(CC) {
      var FC;
      return !0 !== (null === CC || void 0 === CC ? void 0 : CC.saveData) && !/2g$/.test(null !== (FC = null === CC || void 0 === CC ? void 0 : CC.effectiveType) && void 0 !== FC ? FC : "")
    }

    function cC() {
      return wC(navigator.connection)
    }

    function gC(CC, FC, zC) {
      return void 0 !== CC && wC(CC) && "cellular" !== CC.type && (zC || void 0 !== FC && FC > 0 && FC <= IC)
    }

    function yC(CC) {
      return gC(navigator.connection, navigator.hardwareConcurrency, CC)
    }
  },
  42945: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      loadCharacterCustomisationUI: () => YF,
      loadCharacterPreview: () => rF,
      loadGameAheadOfCode: () => KF,
      matchmakeAndPlay: () => Fz,
      matchmakeForAhead: () => nF,
      setUpGame: () => AF
    });
    var IC = zC(1574),
      wC = zC(453),
      cC = zC(29),
      gC = zC(8027),
      yC = zC(42947),
      kC = zC(1066),
      GC = zC(2218),
      vC = zC(6608),
      pC = zC(6599),
      nC = zC(42955),
      MC = zC(6584),
      NC = zC(6619);
    var iC = zC(119),
      tC = zC(53),
      JC = zC(11401);
    const fC = "shaderPackListingCheckedAt";
    async function UC() {
      if ("landingPage" !== cC.b.get("gameState")) return;
      const CC = await (0, JC.e)();
      if (void 0 === (null === CC || void 0 === CC ? void 0 : CC.listing)) return;
      tC.k.setItem(fC, Date.now());
      const {
        followListingUpdates: FC
      } = await Promise.all([zC.e(107), zC.e(204), zC.e(205), zC.e(202)]).then((() => zC(55293)));
      await FC(CC, CC.listing) || tC.k.removeItem(fC)
    }
    var SC = zC(467),
      PC = zC(814),
      WC = zC(10497),
      VC = zC(990),
      aC = zC(810),
      HC = zC(42981),
      RC = zC(37),
      OC = zC(1555),
      bC = zC(2549),
      xC = zC(2300),
      ZC = zC(2619),
      EC = zC(6843),
      QC = zC(1812),
      DC = zC(1817),
      uC = zC(2052),
      qC = zC(1558),
      dC = zC(42962),
      hC = zC(10472),
      TC = zC(10484),
      BC = zC(2425),
      XC = zC(11491),
      mC = zC(7282),
      LC = zC(14061),
      lC = zC(42968),
      eC = zC(14063),
      sC = zC(1684),
      jC = zC(14056),
      KC = zC(1546),
      YC = zC(2506);
    const rC = {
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
      AC = new Set([...hC.e, "seat_timeout"]);

    function oC(CC, FC) {
      if (!CC.isError() || FC.direct || FC.review) return null;
      const {
        code: zC,
        debugResult: IC
      } = CC.asError(), {
        EF: cC,
        gameRefused: gC,
        rematch: yC,
        gameServerUnreachable: kC,
        joinFailure: GC,
        error: vC
      } = IC;
      return !0 === cC || !0 === gC || !0 === yC ? null : zC === wC.l.REQUEST_TO_MATCHMAKING ? (0, YC.g)(vC) && !FC.updateRejoin && !0 !== IC.serverWaitEnded ? "matchmake" : null : zC !== wC.l.CONNECT_TO_GAME_SERVER || void 0 === GC ? null : "refused" === GC.at ? GC.code === VC.d.lobbyIsFull.code && FC.quickPlay ? "place_gone" : null : void 0 !== kC && AC.has(GC.at) ? "timedOut" === kC ? "timeout" : "network" : null
    }
    const CF = {
      readFlag: () => (0, KC.p)(sC.k, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: hC.g,
      reportFailure: jC.g,
      reportOutcome: bC.y,
      now: () => performance.now()
    };
    async function FF(CC, FC, zC) {
      var IC;
      let wC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CF;
      const cC = await CC(!1),
        gC = oC(cC, FC);
      if (null === gC || !0 === (null === (IC = FC.matchmadeAgain) || void 0 === IC ? void 0 : IC.call(FC))) return cC;
      wC.reportFailure(cC);
      const yC = wC.now();
      if (!await IF(gC, zC, wC, yC)) return cC;
      console.log(`Joining again after a ${gC} failure`);
      const kC = await CC(!0);
      return zC.aborted ? kC.isError() ? cC : kC : kC.isError() && !(0, jC.c)(kC.asError().debugResult) ? kC : (wC.reportOutcome(kC.isError() ? rC[gC].failed : rC[gC].ok, wC.now() - yC), kC.isError() && zF(kC, FC) ? cC : kC)
    }

    function zF(CC, FC) {
      return null !== oC(CC, {
        ...FC,
        updateRejoin: !1
      }) || !0 === CC.asError().debugResult.rematch
    }
    async function IF(CC, FC, zC, IC) {
      const {
        route: wC
      } = zC;
      if (FC.aborted || zC.pageHidden() || wC.holdsAlias() || wC.aliasFailurePending() || !wC.hasAutoRetry()) return !1;
      let cC = await zC.readFlag();
      if (!1 === cC || FC.aborted) return !1;
      if (!await wC.waitToRetry(FC) || zC.pageHidden()) return !1;
      if (null === cC) {
        if (cC = await zC.readFlag(), FC.aborted) return !1;
        null === cC && zC.reportOutcome(rC[CC].unreadable, zC.now() - IC)
      }
      return !0 === cC && !zC.pageHidden() && wC.takeAutoRetry()
    }

    function wF(CC) {
      return async function(FC, zC, cC, gC, yC, kC, GC) {
        let {
          retrying: vC,
          state: pC
        } = FC;
        const nC = vC ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        let MC, NC = performance.now();
        kC.addEventListener("abort", (() => {
          (0, mC.b)()
        }), {
          once: !0
        });
        const {
          serverWait: iC
        } = pC, tC = function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return nF(zC, cC, yC, kC, CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
        };
        if ((0, SC.C)(gC)) {
          if (kC.aborted) return yF();
          const CC = zC instanceof PC.f || vC ? null : (0, LC.n)((0, LC.f)(zC, cC));
          let FC = await (null !== CC && void 0 !== CC ? CC : tC(!1, vC)),
            IC = null === CC ? FC : null;
          if (null !== CC && performance.now() - FC.at > pF && !kC.aborted) {
            const CC = await tC(!0);
            IC = CC, CC.result.isError() && !FC.result.isError() || (FC = CC)
          }
          const wC = await (0, eC.m)(FC, (CC => tC(!1, !1, !0, CC)), iC);
          if (null === wC) return yF();
          wC !== FC && (IC = wC), null !== IC && (null === nC || void 0 === nC || nC.markAnswer("own", IC)), FC = wC;
          const gC = FC.result;
          if (NC = FC.at, kC.aborted || EC.g.matchmakingEnded(gC.isError() ? null : FC.at), gC.isError()) {
            const CC = gC.asError();
            return console.log("Join room did not succeed, reason:", CC.message), CC.forward()
          }
          MC = gC.getValue(), hC.g.afterMatchmade(MC.endpoint)
        } else {
          EC.g.skipPlayWait(), GF(zC, cC, yC, kC, (0, mC.b)());
          const CC = NF(gC.replace("https://", "").replace("http://", ""));
          if (CC.isError()) return CC.asError().forward();
          MC = {
            endpoint: CC.getValue(),
            gameNameWithVariation: cC,
            lobbyName: zC instanceof PC.f ? zC.getLobbyName() : zC
          }
        }
        if (kC.aborted) return yF();
        console.log(`Connecting to ${MC.gameNameWithVariation} in lobby ${MC.lobbyName} on game server ${MC.endpoint}`), RC.k.sp("matchmakeAndPlayStepCompleted", {
          step: wC.l.REQUEST_TO_MATCHMAKING,
          totalSubSteps: 1
        }), (0, bC.l)((0, SC.C)(gC) ? nC : null), pC.loadStartMarked || (ZC.c.markGameLoadStart((0, BC.d)()), pC.loadStartMarked = !0), (0, DC.u)({
          websocketUrl: MC.endpoint,
          gameNameWithVariation: MC.gameNameWithVariation,
          lobbyName: MC.lobbyName
        }), RC.k.sp("loadingScreenState", "loadingPage:loadingGame");
        const JC = async () => {
          const CC = await kF(((CC, FC) => tC(!1, !0, CC, FC)), kC, iC);
          return CC.isError() || (MC = CC.getValue(), NC = performance.now()), CC
        }, fC = !(0, SC.C)(gC), UC = async FC => {
          const zC = await CC({
            place: MC,
            userContext: yC,
            direct: fC,
            matchedAt: NC,
            rematch: JC
          }, FC);
          return zC.isError() && !FC.aborted && hC.g.afterAttemptFailed(MC.endpoint, zC.asError().debugResult), zC
        }, aC = () => (0, WC.o)(new URL(MC.endpoint).hostname), HC = () => MC.endpoint, OC = (CC, FC) => hC.g.checkStalledJoin(MC.endpoint, CC, FC, HC, yC.getCountryCode()), xC = CC => hC.g.checkDirectTry(CC, HC), uC = aC() ? performance.now() : null, qC = fC ? {
          result: await UC(kC),
          blockedAt: null,
          failureChecked: !1,
          awaitsLeave: !1
        } : await cF(OC, UC, kC);
        let dC = null !== uC && void 0 !== uC ? uC : qC.blockedAt,
          TC = qC.result;
        const lC = () => null === dC ? null : performance.now() - dC,
          sC = TC.isError() && !0 === TC.asError().debugResult.rematch,
          jC = sC && !vC;
        let KC = null,
          YC = !1,
          rC = !1;
        if (!TC.isError() || fC || kC.aborted || sC || null !== qC.blockedAt || qC.failureChecked || (KC = await hC.g.afterJoinFailed(MC.endpoint, TC.asError().debugResult, lC())), TC.isError() && !fC && ("reroute" === KC || !kC.aborted && (jC || null !== qC.blockedAt))) {
          if (sC || (dC ??= performance.now(), RC.k.sp("gameServerRouteSwitched")), qC.awaitsLeave && await hC.g.waitForLeave(kC), kC.aborted) return gF(dC), yF();
          console.log("Matchmaking again"), pC.matchmadeAgain = !0;
          const CC = await JC();
          if (CC.isError()) return CC.asError().forward();
          if (kC.aborted) return gF(dC), yF();
          var AC;
          if (sC) dC = aC() ? null !== (AC = dC) && void 0 !== AC ? AC : performance.now() : null;
          const FC = hC.g.holdsAlias() && hC.g.hasAutoRetry() ? await cF(xC, UC, kC) : {
              result: await UC(kC),
              blockedAt: null,
              awaitsLeave: !1
            },
            zC = null !== FC.blockedAt && FC.result.isError() && !kC.aborted;
          if (YC = FC.awaitsLeave, TC = zC ? TC : FC.result, KC = zC ? "retry" : null, !zC && TC.isError() && !kC.aborted && (!sC || aC() || hC.g.holdsAlias())) {
            const CC = await hC.g.afterJoinFailed(MC.endpoint, TC.asError().debugResult, lC());
            KC = "reroute" === CC ? "retry" : CC;
            const {
              rematch: FC,
              joinFailure: zC
            } = TC.asError().debugResult;
            rC = qC.awaitsLeave && (!0 === FC || (null === zC || void 0 === zC ? void 0 : zC.code) === VC.d.cannotJoinTwice.code), rC && (KC = "retry")
          }
        }
        if (TC.isError() && "retry" === KC && !kC.aborted && hC.g.takeAutoRetry()) {
          var oC;
          const CC = TC,
            FC = rC || !0 === CC.asError().debugResult.EF;
          if (!await (YC ? hC.g.waitForLeave(kC) : hC.g.waitToRetry(kC))) return yF();
          console.log("Joining again"), pC.matchmadeAgain = !0;
          const zC = await JC();
          if (kC.aborted) return yF();
          if (zC.isError()) return hC.g.afterAutoRetryFailed(null), FC ? zC.asError().forward() : CC.asError().forward();
          dC = aC() ? null !== (oC = dC) && void 0 !== oC ? oC : performance.now() : null;
          const IC = async () => TC.isError() && !kC.aborted ? await hC.g.afterJoinFailed(MC.endpoint, TC.asError().debugResult, null) : null, wC = await cF(OC, UC, kC);
          TC = wC.result;
          const cC = null !== wC.blockedAt || !wC.failureChecked && "reroute" === await IC();
          if (TC.isError() && cC && !kC.aborted) {
            if (wC.awaitsLeave && !await hC.g.waitForLeave(kC)) return yF();
            const zC = await JC();
            if (kC.aborted) return yF();
            if (zC.isError()) return hC.g.afterAutoRetryFailed(null), FC ? zC.asError().forward() : CC.asError().forward();
            dC = aC() ? performance.now() : null, TC = await UC(kC), await IC()
          }
          var CF;
          if (aC())
            if (TC.isError()) kC.aborted || hC.g.afterAutoRetryFailed(TC.asError().debugResult);
            else hC.g.afterAutoRetryJoined(null !== (CF = lC()) && void 0 !== CF ? CF : 0)
        }
        return TC.isError() ? (!0 === TC.asError().debugResult.EF && kC.aborted && gF(dC), TC.asError().forward()) : (hC.g.afterJoined(MC.endpoint), RC.k.sp("joinedGame", {
          gameNameWithVariation: MC.gameNameWithVariation,
          lobbyName: MC.lobbyName
        }), (0, QC.Z)(), (0, XC.d)(), IC.b.value({
          gameNameWithVariation: MC.gameNameWithVariation,
          lobbyName: MC.lobbyName
        }))
      }
    }
    async function cF(CC, FC, zC) {
      const IC = new OC.b(zC),
        wC = new AbortController;
      let cC = null,
        gC = !1;
      const yC = {
          found: null
        },
        kC = CC(wC.signal, (() => gC)).then((CC => {
          yC.found = CC, null !== CC && "reported" !== CC && (cC = performance.now(), (0, OC.f)(IC.controller, "moved" === CC ? TC.b : void 0))
        }));
      try {
        const CC = await FC(IC.signal);
        return gC = CC.isError() && void 0 !== CC.asError().debugResult.gameServerUnreachable, wC.abort(), gC && await kC, {
          result: CC,
          blockedAt: cC,
          failureChecked: "reported" === yC.found,
          awaitsLeave: "silent_room" === yC.found
        }
      } finally {
        wC.abort(), IC.unfollow()
      }
    }

    function gF(CC) {
      null !== CC && hC.g.afterAliasJoinLeft(performance.now() - CC)
    }

    function yF() {
      return IC.b.errorWithCode("Left the game while it loaded", wC.l.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        EF: !0
      })
    }
    async function kF(CC, FC, zC) {
      const IC = await (0, eC.m)(await CC(!1, !1), (FC => CC(!0, FC)), zC);
      if (null === IC) return yF();
      const wC = IC.result;
      if (!wC.isError() && !FC.aborted) {
        const {
          endpoint: CC,
          gameNameWithVariation: FC,
          lobbyName: zC
        } = wC.getValue();
        (0, DC.u)({
          websocketUrl: CC,
          gameNameWithVariation: FC,
          lobbyName: zC
        })
      }
      return wC
    }

    function GF(CC, FC, zC, IC, wC) {
      const cC = vF(CC);
      !(0, SC.C)(cC) && (0, mC.h)() && uC.d.getLobbyKnownPlayers(zC, FC, cC).then((CC => {
        !0 !== (null === IC || void 0 === IC ? void 0 : IC.aborted) && (0, mC.k)(CC.knownPlayers, wC)
      })).catch((CC => {
        console.warn("Couldn't read the lobby's friends and network players", CC), !0 !== (null === IC || void 0 === IC ? void 0 : IC.aborted) && (0, mC.k)([], wC)
      }))
    }

    function vF(CC) {
      return CC instanceof PC.f ? CC.getLobbyName() : CC
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const pF = 1e4;

    function nF(CC, FC, zC, IC) {
      let wC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        cC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : wC,
        gC = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        yC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, xC.g)();
      const kC = performance.now();
      return (0, lC.i)(MF(CC, FC, zC, IC, cC, wC, gC, yC).then((CC => ({
        result: CC,
        at: performance.now(),
        askedAt: kC
      }))))
    }
    async function MF(CC, FC, zC, cC) {
      let gC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        yC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        kC = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        GC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      if (!(0, SC.C)(CC) && !(CC instanceof PC.f) && CC.length > aC.H) return console.error("Invalid lobby ID:", CC), IC.b.errorWithCode("This lobby link's name is too long. Ask for a new link.", wC.l.REQUEST_TO_MATCHMAKING, {
        severity: "low"
      });
      let vC = (0, mC.b)(gC);
      const pC = () => {
        (0, mC.d)(vC) && (0, mC.b)(yC)
      };
      return kC && GF(CC, FC, zC, cC, vC), await uC.d.matchmakePlayer(zC, CC, FC, (0, dC.d)(), GC, (0, DC.l)()).then((wC => {
        if (!1 === wC.succeeded) return pC(), (0, eC.e)(wC.failReason, wC.retryAfterMs);
        const {
          gameServerHost: gC,
          lobbyName: yC,
          gameNameWithVariation: GC
        } = wC, nC = vF(CC);
        if (void 0 !== wC.knownPlayers || (0, SC.C)(nC)) {
          var MC;
          (0, mC.k)(null !== (MC = wC.knownPlayers) && void 0 !== MC ? MC : [], vC)
        } else {
          ((0, aC.hb)(nC) !== (0, aC.hb)(yC) || !(0, aC.w)(yC) && (0, HC.d)(GC) !== (0, HC.d)(FC)) && !0 !== (null === cC || void 0 === cC ? void 0 : cC.aborted) && (0, mC.d)(vC) ? (vC = (0, mC.b)(), GF(yC, GC, zC, cC, vC)) : !kC && !0 !== (null === cC || void 0 === cC ? void 0 : cC.aborted) && (0, mC.d)(vC) && GF(CC, FC, zC, cC, vC)
        }
        const NC = NF(hC.g.hostFor(gC));
        return NC.isError() ? (pC(), NC.asError().forward()) : IC.b.value({
          endpoint: NC.getValue(),
          gameNameWithVariation: GC,
          lobbyName: yC
        })
      })).catch((CC => (console.error("Bad response from the matchmaking server:", CC), pC(), (0, eC.h)(CC))))
    }

    function NF(CC) {
      const FC = qC.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(CC);
      return FC.isError() ? IC.b.errorWithCode(FC.asError().message, wC.l.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : IC.b.value(FC.getValue())
    }
    window.leaveGame = () => {
      (0, DC.n)("/")
    };
    var iF = zC(2778),
      tF = zC(2325),
      JF = zC(6153);

    function fF(CC) {
      const FC = document.activeElement;
      "click" === CC.type && 0 === CC.detail || (0, tF.s)(CC) || "inGame" !== cC.b.get("gameState") || FC instanceof HTMLElement && FC.matches("button, [role=button], [role=switch], [role=checkbox]") && !FC.matches("[aria-haspopup], [role=dialog] *, .GenericPopup *, .CodeEditorBg *") && setTimeout((() => {
        var CC;
        if (document.activeElement !== FC) return;
        const zC = FC.closest(".GameBackgroundScreen");
        if (null === zC) return void FC.blur();
        const IC = null !== (CC = (0, JF.h)(FC, "y", zC)) && void 0 !== CC ? CC : zC,
          wC = IC.hasAttribute("tabindex");
        wC || (IC.tabIndex = -1), IC.style.outline = "none";
        const cC = CC => {
          " " === CC.key && CC.target === IC && CC.preventDefault()
        };
        IC.addEventListener("keydown", cC), IC.focus({
          preventScroll: !0
        });
        document.addEventListener("mousedown", (() => {
          wC || IC.removeAttribute("tabindex"), IC.style.outline = "", IC.removeEventListener("keydown", cC)
        }), {
          capture: !0,
          once: !0
        })
      }), 0)
    }
    var UF = zC(481),
      SF = zC(42990),
      PF = zC(1670),
      WF = zC(2229),
      VF = zC(5159),
      aF = zC(2722);

    function HF(CC, FC) {
      if (!cC.b.get("isKeydownEnabled") || CC.repeat || (0, PF.e)(CC) || (0, VF.g)(CC)) return;
      if ("Escape" !== CC.key && (0, PF.i)(CC.target)) return;
      const zC = CC.code;
      "Escape" === CC.key ? (0, WF.j)(CC) : aF.B.OpenSettingsPage.includes(zC) ? (0, WF.M)(CC, UF.v.SETTINGS) : aF.B.OpenSettings.includes(zC) ? (0, WF.J)(CC) : aF.B.OpenCharacterCustomization.includes(zC) ? (0, SF.b)() || (0, WF.M)(CC, UF.v.CUSTOMISATION, FC()) : aF.B.ShowDebugOverlay.includes(zC) && cC.b.set({
        showDebugOverlay: !cC.b.get("showDebugOverlay")
      })
    }

    function RF() {
      return !1 !== iF.d.get("canCustomiseChar")
    }
    let OF = !1;
    var bF = zC(8035),
      xF = zC(1623),
      ZF = zC(1021),
      EF = zC(42999),
      QF = zC(1749),
      DF = zC(7339),
      uF = zC(14047);
    let qF = !1;

    function dF() {
      return {
        joinStarted: gC.d,
        language: xF.e.get().getCurrentLanguageCode()
      }
    }

    function hF() {
      return new Promise((CC => {
        (0, bF.v)(CC)
      }))
    }
    async function TF() {
      if ((0, bF.e)()) {
        if ((0, yC.g)()) try {
          await (0, bF.r)("wasm loads ahead");
          const CC = await (0, uF.importClientLoad)();
          qF = !0, (0, QF.g)("prefetch"), await Promise.race([CC.startLoadAheadOfJoin(dF()), hF()]), await (0, bF.r)("wasm previews");
          const {
            pagePreviews: FC
          } = await Promise.all([zC.e(230), zC.e(107), zC.e(123), zC.e(311), zC.e(153), zC.e(294), zC.e(124), zC.e(319), zC.e(315), zC.e(293), zC.e(114), zC.e(60), zC.e(207), zC.e(353), zC.e(314), zC.e(85)]).then((() => zC(55296)));
          FC().prefetch((0, bF.e)() ? bF.r : void 0)
        } catch (CC) {
          console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", CC)
        }
        await hF()
      }
    }

    function BF() {
      (0, gC.d)() || (0, uF.loadWasmPlayAhead)().catch((CC => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", CC)
      }))
    }

    function XF(CC) {
      (0, DF.e)(), qF || (0, EF.b)({
        step: "skip",
        reason: CC
      })
    }

    function mF() {
      (0, gC.d)() ? XF("join_first"): (0, uF.importClientLoad)().then((async CC => {
        if ((0, gC.d)()) return void XF("join_first");
        qF = !0, (0, QF.g)("prefetch");
        const FC = CC.startLoadAheadOfJoin(dF());
        (0, ZF.g)((() => {
          (0, gC.d)() || CC.probeWebgl2AheadOfJoin()
        })), await FC, (0, DF.e)(), (0, ZF.g)(BF)
      }), (CC => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", CC), XF("chunk_failed")
      }))
    }
    var LF = zC(1252),
      lF = zC(1350),
      eF = zC(1479);

    function sF() {
      eF.userContextManager.getCurrentUserContext().then((CC => {
        CC.markTrafficCodeWanted()
      }), (() => {}))
    }
    let jF = null;

    function KF(CC, FC) {
      (jF ??= (0, KC.p)(sC.S).then((CC => !0 === CC), (() => !1)), jF).then((async zC => {
        if (!zC || !FC()) return;
        const IC = await (0, uF.loadWasmPlay)();
        FC() && IC.loadGameAheadOfCode(CC, FC)
      })).catch((() => {}))
    }

    function YF() {
      return Promise.all([zC.e(276), zC.e(282)]).then((() => zC(55264)))
    }

    function rF() {
      return zC.e(276).then((() => zC(55266)))
    }
    async function AF() {
      return await TF(), (0, uF.loadWasmPreviews)()
    }
    OF || (OF = !0, document.addEventListener("keydown", (CC => {
      HF(CC, RF)
    })), document.addEventListener("pointerup", fF, !0), document.addEventListener("click", fF, !0)), (0, yC.g)() ? (0, GC.e)(mF) : XF("save_data");
    const oF = cC.b.get("router");
    null === oF ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function CC(FC) {
        if ((0, lF.f)(FC.state.location.pathname)) return sF(), void(0, uF.loadWasmPlay)().catch((() => {}));
        const zC = FC.subscribe((IC => {
          (0, lF.f)(IC.location.pathname) && (zC(), sF(), (0, LF.d)().then((() => {
            CC(FC)
          })))
        }))
      }(oF),
      function() {
        const {
          canUseShaderPacks: CC
        } = iC.featureFlags.settings;
        var FC, zC;
        (0, pC.g)(CC) && !(0, pC.e)(CC) && (FC = tC.k.getItem(fC), zC = Date.now(), "number" !== typeof FC || zC < FC || zC - FC >= 36e5) && (0, GC.e)((() => {
          UC().catch((CC => {
            console.error("Failed to check the shader pack listing for an update", CC)
          }))
        }))
      }(), nC.shaderPackPage.prefetchHint() && (0, yC.g)() && (0, GC.e)((() => {
        (0, gC.d)() || (0, vC.b)() || (0, MC.shaderPackPresetTestUndecided)() || (0, NC.shaderPackPresetV2Undecided)() || (0, MC.shaderPackPresetTestLeftHere)() || (0, kC.d)() || ((0, pC.b)(!0), nC.shaderPackPage.loadAhead().finally((() => {
          (0, pC.b)(!1)
        })))
      }));
    const Cz = function(CC) {
      const FC = wF(CC);
      return function() {
        for (var CC = arguments.length, zC = new Array(CC), IC = 0; IC < CC; IC++) zC[IC] = arguments[IC];
        const [wC, , cC, , gC, yC] = zC, kC = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new eC.c(gC, (CC => {
            RC.k.sp("waitingForServer", CC)
          }))
        };
        return FF((CC => FC({
          retrying: CC,
          state: kC
        }, ...zC)), {
          direct: !(0, SC.C)(cC),
          quickPlay: (0, SC.C)(wC),
          updateRejoin: yC,
          review: (0, DC.l)(),
          matchmadeAgain: () => kC.matchmadeAgain
        }, gC)
      }
    }((async function(CC, FC) {
      let {
        place: zC,
        userContext: cC,
        direct: gC,
        matchedAt: yC,
        rematch: kC
      } = CC;
      const GC = gC ? 1 / 0 : yC;
      let vC;
      try {
        vC = await (0, uF.loadWasmPlay)()
      } catch (pC) {
        return console.error("The wasm client did not load:", pC), (0, DC.u)({
          websocketUrl: null
        }), IC.b.errorWithCode(String(pC), wC.l.CONNECT_TO_GAME_SERVER, {
          error: pC,
          severity: FC.aborted ? "low" : "medium",
          EF: FC.aborted
        })
      }
      return vC.playWasmGame({
        userContext: cC,
        place: zC,
        matchedAt: GC,
        rematch: kC
      }, FC)
    }));

    function Fz() {
      return (0, uF.loadWasmPlay)().catch((() => {})), Cz(...arguments)
    }
  },
  42964: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => tC,
      i: () => vC,
      m: () => JC,
      p: () => nC
    });
    var IC = zC(169),
      wC = zC(1221),
      cC = zC(1316),
      gC = zC(53);
    const yC = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      kC = "playSessionGameNameWithVariation",
      GC = "wasMatchmakePlayer";

    function vC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gC.m;
      (0, cC.i)(CC, yC)
    }

    function pC(CC, FC, zC) {
      const wC = (0, IC.Ab)(CC),
        cC = (0, IC.Ab)(FC),
        gC = (0, IC.xb)(CC),
        yC = (0, IC.xb)(FC);
      return !(wC !== cC || !zC) || wC === cC && gC === yC
    }

    function nC() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gC.m).setItem(GC, !0)
    }

    function MC() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gC.m).removeItem(GC)
    }

    function NC() {
      return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gC.m).getItem(GC)
    }

    function iC(CC) {
      const FC = CC.getItem(kC);
      return "string" !== typeof FC ? null : FC
    }

    function tC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gC.m;
      return (0, cC.d)(CC, yC)
    }

    function JC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gC.m;
      const zC = (0, cC.d)(FC, yC),
        IC = iC(FC),
        GC = NC(FC);
      let vC;
      return vC = null !== zC && null !== IC && (0, cC.h)(FC, yC) && pC(IC, CC, GC) ? zC : (0, wC.h)(), (0, cC.m)(FC, yC, vC), FC.setItem(kC, CC), MC(FC), vC
    }
  },
  42962: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => OC,
      e: () => bC
    });
    var IC = zC(162),
      wC = zC(156),
      cC = zC(1104),
      gC = zC(3995),
      yC = zC(474),
      kC = zC(4804),
      GC = zC(169),
      vC = zC(491),
      pC = zC(2593),
      nC = zC(1712),
      MC = zC(7823),
      NC = zC(119),
      iC = zC(921),
      tC = zC(2470),
      JC = zC(862),
      fC = zC(42964),
      UC = zC(53),
      SC = zC(1312),
      PC = zC(2241),
      WC = zC(1111),
      VC = zC(42531),
      aC = zC(1817),
      HC = zC(7384),
      RC = zC(2307);

    function OC() {
      var CC, FC;
      return [...null !== (CC = navigator.languages) && void 0 !== CC ? CC : [null !== (FC = navigator.language) && void 0 !== FC ? FC : "none"], "En-Gb"]
    }

    function bC(CC, FC, zC, bC, xC) {
      const ZC = (0, IC.k)(FC) ? (0, IC.u)(FC) : null,
        EC = CC.isLoggedIn() && void 0 !== (0, wC.b)(cC.m, iC.siteUsed) ? (0, WC.d)() : null,
        {
          review: QC
        } = (0, aC.b)(),
        DC = {
          cookies: (0, tC.getAllCookiesForGameNameWithVariation)(FC),
          isMobile: (0, NC.isMobile)(),
          isUsingCustomGameTexturePack: null !== ZC && xC(ZC),
          generalCookies: {
            joinDiscord: !!UC.k.getItem("DiscordPressed"),
            newGo: MC.b,
            ...(0, PC.c)(CC.getMetricsCookies()),
            trafficCode: bC,
            compliance: NC.compliance,
            [gC.e]: String(!(0, HC.b)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, NC.getBrowserName)(),
            version: (0, NC.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, NC.getPlatformType)(),
            deviceType: (0, JC.d)()
          },
          isLoggedIn: CC.isLoggedIn(),
          lobbyName: zC,
          languages: OC(),
          version: yC.e,
          siteUsed: iC.siteUsed,
          subsiteUsed: iC.subsiteUsed,
          playSessionId: (0, fC.m)(FC),
          visitSessionId: (0, SC.j)(),
          clientReason: pC.n.reason,
          budgetBasis: (0, VC.j)(),
          utcOffsetMinutes: (0, kC.i)(),
          inputClass: (0, RC.b)(),
          ...null !== nC.o && {
            diagClaim: nC.o.claimId
          },
          ...null !== EC && {
            webGpuLoss: EC
          },
          ...null !== QC && {
            review: QC
          }
        };
      return null !== ZC && (0, GC.pc)(ZC) ? (DC.lobbyName = (0, IC.h)(ZC, (0, IC.r)(FC), zC), {
        roomName: `classic_${vC.g}`,
        joinOptions: DC
      }) : {
        roomName: FC,
        joinOptions: DC
      }
    }
  },
  10484: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => nC,
      c: () => MC,
      d: () => tC
    });
    var IC = zC(10497),
      wC = zC(1684),
      cC = zC(1555),
      gC = zC(1546),
      yC = zC(10489),
      kC = zC(10494),
      GC = zC(1229);
    const vC = 1e3,
      pC = 3e4,
      nC = new DOMException("The join moved to its server's Cloudflare alias", "AbortError");

    function MC(CC) {
      const FC = new AbortController,
        zC = () => {
          (0, cC.d)(CC) === nC && FC.abort()
        };
      return zC(), null === CC || void 0 === CC || CC.addEventListener("abort", zC, {
        once: !0
      }), FC.signal
    }
    class NC {
      constructor(CC) {
        this.deps = CC, this.country = null
      }
      isOn() {
        return this.deps.isOn(this.country)
      }
      async silentAddress(CC, FC) {
        const zC = this.deps.seats.answered;
        if (!await this.deps.seats.whenSlow(FC) || !this.isOn()) return null;
        const IC = CC();
        if (null === IC) return null;
        const wC = new cC.b(FC),
          gC = () => {
            wC.controller.abort()
          },
          yC = this.deps.onPage("hidden", gC),
          kC = new Promise((CC => {
            wC.signal.addEventListener("abort", (() => {
              CC(null)
            }), {
              once: !0
            })
          })),
          GC = () => !wC.signal.aborted && this.deps.seats.answered === zC && CC() === IC;
        try {
          return GC() ? await Promise.race([this.watch(IC, GC, gC, wC.signal), kC]) : null
        } finally {
          yC(), wC.unfollow(), gC()
        }
      }
      async watch(CC, FC, zC, wC) {
        let cC = this.askOwn(CC, 0, wC);
        if (cC.ended.then((async FC => {
            let {
              answered: IC
            } = FC;
            IC ? zC() : wC.aborted || (cC = this.askOwn(CC, yC.u, wC), (await cC.ended).answered && zC())
          })), await this.deps.wait(yC.e - yC.s, wC), !FC()) return null;
        const [gC, GC] = await Promise.all([this.deps.probe((0, kC.h)((0, IC.g)(CC)), (yC.q - yC.s) / yC.p), this.deps.isOnNow(this.country)]);
        if ("ours" !== gC.answer || !GC) return null;
        const vC = Math.max(yC.m - yC.s, yC.p * gC.ms),
          pC = () => cC.askedAfterMs + vC - cC.sinceAsked.elapsedMs();
        for (; pC() > 0 && !wC.aborted;) await this.deps.wait(pC(), wC);
        return await this.deps.wait(yC.f, wC), FC() ? {
          host: CC,
          aliasMs: gC.ms,
          later: this.later(CC, cC.ended)
        } : null
      }
      askOwn(CC, FC, zC) {
        const IC = new GC.e(FC + yC.x, (() => {}));
        return {
          askedAfterMs: FC,
          sinceAsked: IC,
          ended: (async () => {
            if (FC > 0 && (await this.deps.wait(FC, zC), zC.aborted)) return IC.stop(), {
              answered: !1,
              ranOut: !1
            };
            const wC = await this.ask(CC, yC.x);
            return wC.answered && IC.stop(), wC
          })()
        }
      }
      async later(CC, FC) {
        let zC = FC;
        for (;;) {
          let FC = !1;
          const IC = this.deps.onPage("hidden", (() => {
              FC = !0
            })),
            wC = await this.lateAnswer(CC, zC);
          if (IC(), "answered" === wC || !FC) return wC;
          await this.shown(), zC = this.ask(CC, yC.x)
        }
      }
      async lateAnswer(CC, FC) {
        const zC = await FC;
        if (zC.answered) return "answered";
        const wC = await this.deps.probe((0, kC.h)((0, IC.g)(CC)), yC.j);
        return (await this.ask(CC, zC.ranOut ? yC.j : yC.x)).answered ? "answered" : "ours" === wC.answer ? "silent" : "unknown"
      }
      async shown() {
        let CC = () => {};
        await new Promise((FC => {
          CC = this.deps.onPage("shown", FC)
        })), CC()
      }
      async ask(CC, FC) {
        const zC = performance.now(),
          IC = "none" !== (await this.deps.probe((0, kC.h)(CC), FC)).answer;
        return {
          answered: IC,
          ranOut: !IC && performance.now() - zC >= FC
        }
      }
    }

    function iC(CC, FC) {
      const zC = () => {
        (0, GC.k)() === ("hidden" === CC) && FC()
      };
      return zC(), document.addEventListener("visibilitychange", zC), () => {
        document.removeEventListener("visibilitychange", zC)
      }
    }

    function tC() {
      return new NC({
        isOn: CC => !0 === (0, gC.h)(wC.n, {
          country: CC
        }),
        isOnNow: async CC => {
          const FC = {
            maxAgeMs: pC,
            timeoutMs: vC,
            country: CC
          };
          return !0 === await (0, gC.p)(wC.n, FC)
        },
        probe: kC.d,
        seats: yC.C,
        wait: GC.n,
        onPage: iC
      })
    }
  },
  10494: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      h: () => cC
    });
    var IC = zC(10497),
      wC = zC(1555);

    function cC(CC) {
      return `https://${CC}/version`
    }
    async function gC(CC, FC) {
      const zC = performance.now(),
        IC = await (0, wC.i)(CC, {
          cache: "no-store"
        }, FC, (async CC => {
          const FC = Math.round(performance.now() - zC);
          return {
            answer: await yC(CC),
            ms: FC
          }
        }));
      return null !== IC && void 0 !== IC ? IC : {
        answer: "none",
        ms: 0
      }
    }
    async function yC(CC) {
      if (!CC.ok) {
        const FC = await CC.text().catch((() => ""));
        return 403 === CC.status && FC === IC.d ? "ipv6Refused" : "other"
      }
      const FC = await CC.json().catch((() => null));
      return "object" === typeof FC && null !== FC && Number.isFinite(FC.version) ? "ours" : "other"
    }
  },
  42999: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC
    });
    var IC = zC(1707);

    function wC(CC) {
      const FC = Math.round(performance.now());
      if ("finish" === CC.step) {
        const {
          tookMs: zC,
          ...wC
        } = CC;
        (0, IC.logClientMeasurement)("wasm_load_ahead", {
          ms: FC,
          took: Math.round(zC)
        }, wC)
      } else(0, IC.logClientMeasurement)("wasm_load_ahead", {
        ms: FC
      }, CC)
    }
  },
  10497: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC,
      g: () => wC,
      k: () => cC,
      o: () => gC,
      q: () => yC
    });
    const IC = "cf-";

    function wC(CC) {
      return `${IC}${CC}`
    }

    function cC(CC) {
      return CC.slice(IC.length)
    }

    function gC(CC) {
      return CC.startsWith(wC("game-server-"))
    }

    function yC(CC) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(CC)
    }
    const kC = "ipv6_unsupported"
  },
  42981: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => wC
    });
    var IC = zC(142);

    function wC(CC) {
      var FC, zC;
      return null !== (FC = null === (zC = (0, IC.s)(CC)) || void 0 === zC ? void 0 : zC.defaultListedVariation) && void 0 !== FC ? FC : CC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);