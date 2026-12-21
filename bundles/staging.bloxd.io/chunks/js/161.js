export const id = 161;
export const ids = [161];
export const modules = {
  10243: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      g: () => UE
    });
    var uE = XE(129);
    const OE = "AW-16469618203",
      pE = !(0, uE.isMobileApp)();

    function lE() {
      pE && window.gtag("config", OE)
    }

    function UE() {
      pE && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${OE}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  41715: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => pE,
      f: () => lE,
      h: () => UE
    });
    let uE = !1;
    const OE = [];

    function pE() {
      return uE
    }

    function lE(EE) {
      if (uE === EE) return !1;
      uE = EE;
      for (const mE of OE) mE();
      return !0
    }

    function UE(EE) {
      OE.push(EE)
    }
  },
  41705: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE,
      d: () => lE,
      g: () => DE
    });
    var uE = XE(41708);
    let OE = 0;
    const pE = new Set;

    function lE(EE) {
      OE++;
      const mE = (0, uE.c)(),
        XE = () => {
          if (mE(), OE--, 0 === OE)
            for (const EE of [...pE]) EE()
        };
      return EE.then(XE, XE), EE
    }

    function UE() {
      return OE > 0
    }

    function DE(EE) {
      return new Promise((mE => {
        let XE = !1;
        const uE = () => {
            XE || (XE = !0, clearTimeout(lE), pE.delete(uE), setTimeout(mE, 0))
          },
          lE = setTimeout(uE, EE);
        0 !== OE ? pE.add(uE) : uE()
      }))
    }
  },
  41680: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE,
      d: () => pE
    });
    const uE = 2;

    function OE(EE) {
      var mE;
      return !0 !== (null === EE || void 0 === EE ? void 0 : EE.saveData) && !/2g$/.test(null !== (mE = null === EE || void 0 === EE ? void 0 : EE.effectiveType) && void 0 !== mE ? mE : "")
    }

    function pE() {
      return OE(navigator.connection)
    }

    function lE(EE) {
      return function(EE, mE, XE) {
        return void 0 !== EE && OE(EE) && "cellular" !== EE.type && (XE || void 0 !== mE && mE > 0 && mE <= uE)
      }(navigator.connection, navigator.hardwareConcurrency, EE)
    }
  },
  41672: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      loadCharacterCustomisationUI: () => gm,
      loadCharacterPreview: () => Wm,
      loadGameAheadOfCode: () => Km,
      matchmakeAndPlay: () => wm,
      matchmakeForAhead: () => lm,
      setUpGame: () => xm
    });
    var uE = XE(1575),
      OE = XE(739),
      pE = XE(25),
      lE = XE(7263),
      UE = XE(41680),
      DE = XE(1040),
      qE = XE(2192),
      CE = XE(5758),
      IE = XE(5774),
      cE = XE(5726),
      LE = XE(5782),
      ME = XE(5801);
    var eE = XE(129),
      AE = XE(51),
      PE = XE(5777);
    const oE = "shaderPackListingCheckedAt",
      JE = 36e5;
    var TE = XE(756),
      yE = XE(449),
      bE = XE(9606),
      HE = XE(441),
      hE = XE(41713),
      jE = XE(33),
      zE = XE(1562),
      QE = XE(2464),
      SE = XE(2273),
      iE = XE(2521),
      sE = XE(6077),
      RE = XE(1806),
      BE = XE(1817),
      fE = XE(2032),
      KE = XE(1547),
      gE = XE(41689),
      WE = XE(9595),
      xE = XE(2361),
      NE = XE(10243),
      FE = XE(6508),
      wE = XE(12901),
      GE = XE(41705),
      vE = XE(12910),
      nE = XE(939),
      VE = XE(1021),
      YE = XE(12892),
      kE = XE(1778),
      rE = XE(2429);
    const ZE = {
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
      dE = new Set([...WE.d, "seat_timeout"]);

    function aE(EE, mE) {
      if (!EE.isError() || mE.direct || mE.review) return null;
      const {
        code: XE,
        debugResult: uE
      } = EE.asError(), {
        zu: pE,
        gameRefused: lE,
        rematch: UE,
        gameServerUnreachable: DE,
        joinFailure: qE,
        error: CE
      } = uE;
      return !0 === pE || !0 === lE || !0 === UE ? null : XE === OE.o.REQUEST_TO_MATCHMAKING ? (0, rE.b)(CE) && !mE.updateRejoin && !0 !== uE.serverWaitEnded ? "matchmake" : null : XE !== OE.o.CONNECT_TO_GAME_SERVER || void 0 === qE ? null : "refused" === qE.at ? qE.code === nE.e.lobbyIsFull.code && mE.quickPlay ? "place_gone" : null : void 0 !== DE && dE.has(qE.at) ? "timedOut" === DE ? "timeout" : "network" : null
    }
    const tE = {
      readFlag: () => (0, kE.m)(VE.d, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: WE.g,
      reportFailure: YE.e,
      reportOutcome: QE.w,
      now: () => performance.now()
    };
    async function Em(EE, mE, XE) {
      var uE;
      let OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tE;
      const pE = await EE(!1),
        lE = aE(pE, mE);
      if (null === lE || !0 === (null === (uE = mE.matchmadeAgain) || void 0 === uE ? void 0 : uE.call(mE))) return pE;
      OE.reportFailure(pE);
      const UE = OE.now();
      if (!await async function(EE, mE, XE, uE) {
          const {
            route: OE
          } = XE;
          if (mE.aborted || XE.pageHidden() || OE.holdsAlias() || OE.aliasFailurePending() || !OE.hasAutoRetry()) return !1;
          let pE = await XE.readFlag();
          if (!1 === pE || mE.aborted) return !1;
          if (!await OE.waitToRetry(mE) || XE.pageHidden()) return !1;
          if (null === pE) {
            if (pE = await XE.readFlag(), mE.aborted) return !1;
            null === pE && XE.reportOutcome(ZE[EE].unreadable, XE.now() - uE)
          }
          return !0 === pE && !XE.pageHidden() && OE.takeAutoRetry()
        }(lE, XE, OE, UE)) return pE;
      console.log(`Joining again after a ${lE} failure`);
      const DE = await EE(!0);
      return XE.aborted ? DE.isError() ? pE : DE : DE.isError() && !(0, YE.c)(DE.asError().debugResult) ? DE : (OE.reportOutcome(DE.isError() ? ZE[lE].failed : ZE[lE].ok, OE.now() - UE), DE.isError() && function(EE, mE) {
        return null !== aE(EE, {
          ...mE,
          updateRejoin: !1
        }) || !0 === EE.asError().debugResult.rematch
      }(DE, mE) ? pE : DE)
    }

    function mm(EE) {
      null !== EE && WE.g.afterAliasJoinLeft(performance.now() - EE)
    }

    function Xm() {
      return uE.d.errorWithCode("Left the game while it loaded", OE.o.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        zu: !0
      })
    }

    function um(EE, mE, XE, uE, OE) {
      const pE = Om(EE);
      !(0, TE.H)(pE) && (0, FE.e)() && fE.b.getLobbyKnownPlayers(XE, mE, pE).then((EE => {
        !0 !== (null === uE || void 0 === uE ? void 0 : uE.aborted) && (0, FE.h)(EE.knownPlayers, OE)
      })).catch((EE => {
        console.warn("Couldn't read the lobby's friends and network players", EE), !0 !== (null === uE || void 0 === uE ? void 0 : uE.aborted) && (0, FE.h)([], OE)
      }))
    }

    function Om(EE) {
      return EE instanceof yE.g ? EE.getLobbyName() : EE
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const pm = 1e4;

    function lm(EE, mE, XE, pE) {
      let lE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        UE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : lE,
        DE = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        qE = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, SE.n)();
      const CE = performance.now();
      return (0, GE.d)(async function(EE, mE, XE, pE) {
        let lE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          UE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          DE = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          qE = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, TE.H)(EE) && !(EE instanceof yE.g) && EE.length > HE.B) return console.error("Invalid lobby ID:", EE), uE.d.errorWithCode("This lobby link's name is too long. Ask for a new link.", OE.o.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let CE = (0, FE.b)(lE);
        const IE = () => {
          (0, FE.d)(CE) && (0, FE.b)(UE)
        };
        DE && um(EE, mE, XE, pE, CE);
        return await fE.b.matchmakePlayer(XE, EE, mE, (0, gE.d)(), qE, (0, BE.i)()).then((OE => {
          if (!1 === OE.succeeded) return IE(), (0, vE.e)(OE.failReason, OE.retryAfterMs);
          const {
            gameServerHost: lE,
            lobbyName: UE,
            gameNameWithVariation: qE
          } = OE, cE = Om(EE);
          if (void 0 !== OE.knownPlayers || (0, TE.H)(cE)) {
            var LE;
            (0, FE.h)(null !== (LE = OE.knownPlayers) && void 0 !== LE ? LE : [], CE)
          } else {
            ((0, HE.$)(cE) !== (0, HE.$)(UE) || !(0, HE.u)(UE) && (0, hE.c)(qE) !== (0, hE.c)(mE)) && !0 !== (null === pE || void 0 === pE ? void 0 : pE.aborted) && (0, FE.d)(CE) ? (CE = (0, FE.b)(), um(UE, qE, XE, pE, CE)) : !DE && !0 !== (null === pE || void 0 === pE ? void 0 : pE.aborted) && (0, FE.d)(CE) && um(EE, mE, XE, pE, CE)
          }
          const ME = Um(WE.g.hostFor(lE));
          return ME.isError() ? (IE(), ME.asError().forward()) : uE.d.value({
            endpoint: ME.getValue(),
            gameNameWithVariation: qE,
            lobbyName: UE
          })
        })).catch((EE => (console.error("Bad response from the matchmaking server:", EE), IE(), (0, vE.f)(EE))))
      }(EE, mE, XE, pE, UE, lE, DE, qE).then((EE => ({
        result: EE,
        at: performance.now(),
        askedAt: CE
      }))))
    }

    function Um(EE) {
      const mE = KE.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(EE);
      return mE.isError() ? uE.d.errorWithCode(mE.asError().message, OE.o.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : uE.d.value(mE.getValue())
    }
    window.leaveGame = () => {
      (0, BE.m)("/")
    };
    var Dm = XE(2656),
      qm = XE(452),
      Cm = XE(41715),
      Im = XE(2394),
      cm = XE(2200),
      Lm = XE(2605);

    function Mm() {
      return !1 !== Dm.d.get("canCustomiseChar")
    }
    let em = !1;
    var Am = XE(7272),
      Pm = XE(1580),
      om = XE(962),
      Jm = XE(41720),
      Tm = XE(1718),
      ym = XE(6560),
      bm = XE(12882);
    let Hm = !1;

    function hm() {
      return {
        joinStarted: lE.c,
        language: Pm.c.get().getCurrentLanguageCode()
      }
    }

    function jm() {
      return new Promise((EE => {
        (0, Am.q)(EE)
      }))
    }

    function zm() {
      (0, lE.c)() || (0, bm.loadWasmPlayAhead)().catch((EE => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", EE)
      }))
    }

    function Qm(EE) {
      (0, ym.b)(), Hm || (0, Jm.d)({
        step: "skip",
        reason: EE
      })
    }

    function Sm() {
      (0, lE.c)() ? Qm("join_first"): (0, bm.importClientLoad)().then((async EE => {
        if ((0, lE.c)()) return void Qm("join_first");
        Hm = !0, (0, Tm.q)("prefetch");
        const mE = EE.startLoadAheadOfJoin(hm());
        (0, om.g)((() => {
          (0, lE.c)() || EE.probeWebgl2AheadOfJoin()
        })), await mE, (0, ym.b)(), (0, om.g)(zm)
      }), (EE => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", EE), Qm("chunk_failed")
      }))
    }
    var im = XE(1190),
      sm = XE(1289),
      Rm = XE(1448);

    function Bm() {
      Rm.userContextManager.getCurrentUserContext().then((EE => {
        EE.markTrafficCodeWanted()
      }), (() => {}))
    }
    let fm = null;

    function Km(EE, mE) {
      (fm ??= (0, kE.m)(VE.x).then((EE => !0 === EE), (() => !1)), fm).then((async XE => {
        if (!XE || !mE()) return;
        const uE = await (0, bm.loadWasmPlay)();
        mE() && uE.loadGameAheadOfCode(EE, mE)
      })).catch((() => {}))
    }

    function gm() {
      return Promise.all([XE.e(258), XE.e(261)]).then((() => XE(53938)))
    }

    function Wm() {
      return XE.e(258).then((() => XE(53942)))
    }
    async function xm() {
      return await async function() {
        if ((0, Am.g)()) {
          if ((0, UE.d)()) try {
            await (0, Am.m)("wasm loads ahead");
            const EE = await (0, bm.importClientLoad)();
            Hm = !0, (0, Tm.q)("prefetch"), await Promise.race([EE.startLoadAheadOfJoin(hm()), jm()]), await (0, Am.m)("wasm previews");
            const {
              pagePreviews: mE
            } = await Promise.all([XE.e(208), XE.e(104), XE.e(119), XE.e(296), XE.e(281), XE.e(189), XE.e(280), XE.e(110), XE.e(279), XE.e(58), XE.e(188), XE.e(340), XE.e(339), XE.e(83)]).then((() => XE(53950)));
            mE().prefetch((0, Am.g)() ? Am.m : void 0)
          } catch (EE) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", EE)
          }
          await jm()
        }
      }(), (0, bm.loadWasmPreviews)()
    }
    em || (em = !0, document.addEventListener("keydown", (EE => {
      ! function(EE, mE) {
        if (!pE.e.get("isKeydownEnabled") || EE.repeat || (0, Im.d)(EE)) return;
        if ("Escape" !== EE.key && (0, Im.f)(EE.target)) return;
        const XE = EE.code;
        "Escape" === EE.key ? (0, cm.o)(EE) : Lm.v.OpenSettingsPage.includes(XE) ? (0, cm.T)(EE, qm.o.SETTINGS) : Lm.v.OpenSettings.includes(XE) ? (0, cm.Q)(EE) : Lm.v.OpenCharacterCustomization.includes(XE) ? (0, Cm.e)() || (0, cm.T)(EE, qm.o.CUSTOMISATION, mE()) : Lm.v.ShowDebugOverlay.includes(XE) && pE.e.set({
          showDebugOverlay: !pE.e.get("showDebugOverlay")
        })
      }(EE, Mm)
    }))), (0, UE.d)() ? (0, Tm.f)((() => {
      (0, qE.g)(Sm)
    })) : Qm("save_data");
    const Nm = pE.e.get("router");
    null === Nm ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function EE(mE) {
        if ((0, sm.d)(mE.state.location.pathname)) return Bm(), void(0, bm.loadWasmPlay)().catch((() => {}));
        const XE = mE.subscribe((uE => {
          (0, sm.d)(uE.location.pathname) && (XE(), Bm(), (0, im.f)().then((() => {
            EE(mE)
          })))
        }))
      }(Nm),
      function() {
        const {
          canUseShaderPacks: EE
        } = eE.featureFlags.settings;
        var mE, uE;
        (0, IE.j)(EE) && !(0, IE.g)(EE) && (mE = AE.f.getItem(oE), uE = Date.now(), "number" !== typeof mE || uE < mE || uE - mE >= JE) && (0, qE.g)((() => {
          (async function() {
            if ("landingPage" !== pE.e.get("gameState")) return;
            const EE = await (0, PE.e)();
            if (void 0 === (null === EE || void 0 === EE ? void 0 : EE.listing)) return;
            AE.f.setItem(oE, Date.now());
            const {
              followListingUpdates: mE
            } = await Promise.all([XE.e(104), XE.e(185), XE.e(186), XE.e(136)]).then((() => XE(53946)));
            await mE(EE, EE.listing) || AE.f.removeItem(oE)
          })().catch((EE => {
            console.error("Failed to check the shader pack listing for an update", EE)
          }))
        }))
      }(), cE.shaderPackPage.prefetchHint() && (0, UE.d)() && (0, qE.g)((() => {
        (0, lE.c)() || (0, CE.e)() || (0, LE.shaderPackPresetTestUndecided)() || (0, ME.shaderPackPresetV2Undecided)() || (0, LE.shaderPackPresetTestLeftHere)() || (0, DE.d)() || ((0, IE.b)(!0), cE.shaderPackPage.loadAhead().finally((() => {
          (0, IE.b)(!1)
        })))
      }));
    const Fm = function(EE) {
      const mE = function(EE) {
        return async function(mE, XE, pE, lE, UE, DE, qE) {
          let {
            retrying: CE,
            state: IE
          } = mE;
          const cE = CE ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let LE, ME = performance.now();
          DE.addEventListener("abort", (() => {
            (0, FE.b)()
          }), {
            once: !0
          });
          const {
            serverWait: eE
          } = IE, AE = function() {
            let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return lm(XE, pE, UE, DE, EE, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, TE.H)(lE)) {
            if (DE.aborted) return Xm();
            const EE = XE instanceof yE.g || CE ? null : (0, wE.m)((0, wE.h)(XE, pE));
            let mE = await (null !== EE && void 0 !== EE ? EE : AE(!1, CE)),
              uE = null === EE ? mE : null;
            if (null !== EE && performance.now() - mE.at > pm && !DE.aborted) {
              const EE = await AE(!0);
              uE = EE, EE.result.isError() && !mE.result.isError() || (mE = EE)
            }
            const OE = await (0, vE.k)(mE, (EE => AE(!1, !1, !0, EE)), eE);
            if (null === OE) return Xm();
            OE !== mE && (uE = OE), null !== uE && (null === cE || void 0 === cE || cE.markAnswer("own", uE)), mE = OE;
            const lE = mE.result;
            if (ME = mE.at, DE.aborted || sE.g.matchmakingEnded(lE.isError() ? null : mE.at), lE.isError()) {
              const EE = lE.asError();
              return console.log("Join room did not succeed, reason:", EE.message), EE.forward()
            }
            LE = lE.getValue(), WE.g.afterMatchmade(LE.endpoint)
          } else {
            sE.g.skipPlayWait(), um(XE, pE, UE, DE, (0, FE.b)());
            const EE = Um(lE.replace("https://", "").replace("http://", ""));
            if (EE.isError()) return EE.asError().forward();
            LE = {
              endpoint: EE.getValue(),
              gameNameWithVariation: pE,
              lobbyName: XE instanceof yE.g ? XE.getLobbyName() : XE
            }
          }
          if (DE.aborted) return Xm();
          console.log(`Connecting to ${LE.gameNameWithVariation} in lobby ${LE.lobbyName} on game server ${LE.endpoint}`), jE.n.DI("matchmakeAndPlayStepCompleted", {
            step: OE.o.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, QE.l)((0, TE.H)(lE) ? cE : null), IE.loadStartMarked || (iE.c.markGameLoadStart((0, xE.d)()), IE.loadStartMarked = !0), (0, BE.s)({
            websocketUrl: LE.endpoint,
            gameNameWithVariation: LE.gameNameWithVariation,
            lobbyName: LE.lobbyName
          }), jE.n.DI("loadingScreenState", "loadingPage:loadingGame");
          const PE = async () => {
            const EE = await async function(EE, mE, XE) {
              const uE = await (0, vE.k)(await EE(!1, !1), (mE => EE(!0, mE)), XE);
              if (null === uE) return Xm();
              const OE = uE.result;
              if (!OE.isError() && !mE.aborted) {
                const {
                  endpoint: EE,
                  gameNameWithVariation: mE,
                  lobbyName: XE
                } = OE.getValue();
                (0, BE.s)({
                  websocketUrl: EE,
                  gameNameWithVariation: mE,
                  lobbyName: XE
                })
              }
              return OE
            }(((EE, mE) => AE(!1, !0, EE, mE)), DE, eE);
            return EE.isError() || (LE = EE.getValue(), ME = performance.now()), EE
          }, oE = !(0, TE.H)(lE), JE = mE => EE({
            place: LE,
            userContext: UE,
            direct: oE,
            matchedAt: ME,
            rematch: PE
          }, mE), HE = () => (0, bE.k)(new URL(LE.endpoint).hostname), hE = HE() ? performance.now() : null, SE = oE ? {
            result: await JE(DE),
            blockedAt: null,
            failureChecked: !1
          } : await async function(EE, mE, XE) {
            const uE = new zE.e(XE),
              OE = new AbortController;
            let pE = null,
              lE = !1,
              UE = null;
            const DE = WE.g.checkStalledJoin(EE, OE.signal, (() => lE)).then((EE => {
              UE = EE, "blocked" === EE && (pE = performance.now(), uE.controller.abort())
            }));
            try {
              const EE = await mE(uE.signal);
              return lE = EE.isError() && void 0 !== EE.asError().debugResult.gameServerUnreachable, OE.abort(), lE && await DE, {
                result: EE,
                blockedAt: pE,
                failureChecked: "reported" === UE
              }
            } finally {
              OE.abort(), uE.unfollow()
            }
          }(LE.endpoint, JE, DE);
          let fE = null !== hE && void 0 !== hE ? hE : SE.blockedAt,
            KE = SE.result;
          const gE = () => null === fE ? null : performance.now() - fE,
            GE = KE.isError() && !0 === KE.asError().debugResult.rematch,
            nE = GE && !CE;
          let VE = null;
          if (!KE.isError() || oE || DE.aborted || GE || null !== SE.blockedAt || SE.failureChecked || (VE = await WE.g.afterJoinFailed(LE.endpoint, KE.asError().debugResult, gE())), KE.isError() && !oE && ("reroute" === VE || !DE.aborted && (nE || null !== SE.blockedAt))) {
            if (GE || (fE ??= performance.now(), jE.n.DI("gameServerRouteSwitched")), DE.aborted) return mm(fE), Xm();
            console.log("Matchmaking again"), IE.matchmadeAgain = !0;
            const EE = await PE();
            if (EE.isError()) return EE.asError().forward();
            if (DE.aborted) return mm(fE), Xm();
            KE = await JE(DE), VE = null, !KE.isError() || DE.aborted || GE && !HE() || (VE = await WE.g.afterJoinFailed(LE.endpoint, KE.asError().debugResult, gE()))
          }
          if (KE.isError() && "retry" === VE && !DE.aborted && WE.g.takeAutoRetry()) {
            if (!await WE.g.waitToRetry(DE)) return Xm();
            console.log("Joining through Cloudflare again"), IE.matchmadeAgain = !0;
            const EE = await PE();
            if (DE.aborted) return Xm();
            if (EE.isError()) return WE.g.afterAutoRetryFailed(null), KE.asError().forward();
            if (KE = await JE(DE), KE.isError() && !DE.aborted) {
              const EE = KE.asError().debugResult;
              await WE.g.afterJoinFailed(LE.endpoint, EE, null), WE.g.afterAutoRetryFailed(EE)
            } else if (!KE.isError()) {
              var YE;
              WE.g.afterAutoRetryJoined(null !== (YE = gE()) && void 0 !== YE ? YE : 0)
            }
          }
          return KE.isError() ? (!0 === KE.asError().debugResult.zu && DE.aborted && mm(fE), KE.asError().forward()) : (WE.g.afterJoined(LE.endpoint), jE.n.DI("joinedGame", {
            gameNameWithVariation: LE.gameNameWithVariation,
            lobbyName: LE.lobbyName
          }), (0, RE._)(), (0, NE.g)(), uE.d.value({
            gameNameWithVariation: LE.gameNameWithVariation,
            lobbyName: LE.lobbyName
          }))
        }
      }(EE);
      return function() {
        for (var EE = arguments.length, XE = new Array(EE), uE = 0; uE < EE; uE++) XE[uE] = arguments[uE];
        const [OE, , pE, , lE, UE] = XE, DE = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new vE.c(lE, (EE => {
            jE.n.DI("waitingForServer", EE)
          }))
        };
        return Em((EE => mE({
          retrying: EE,
          state: DE
        }, ...XE)), {
          direct: !(0, TE.H)(pE),
          quickPlay: (0, TE.H)(OE),
          updateRejoin: UE,
          review: (0, BE.i)(),
          matchmadeAgain: () => DE.matchmadeAgain
        }, lE)
      }
    }((async function(EE, mE) {
      let {
        place: XE,
        userContext: pE,
        direct: lE,
        matchedAt: UE,
        rematch: DE
      } = EE;
      const qE = lE ? 1 / 0 : UE;
      let CE;
      try {
        CE = await (0, bm.loadWasmPlay)()
      } catch (IE) {
        return console.error("The wasm client did not load:", IE), (0, BE.s)({
          websocketUrl: null
        }), uE.d.errorWithCode(String(IE), OE.o.CONNECT_TO_GAME_SERVER, {
          error: IE,
          severity: mE.aborted ? "low" : "medium",
          zu: mE.aborted
        })
      }
      return CE.playWasmGame({
        userContext: pE,
        place: XE,
        matchedAt: qE,
        rematch: DE
      }, mE)
    }));

    function wm() {
      return (0, bm.loadWasmPlay)().catch((() => {})), Fm(...arguments)
    }
  },
  9595: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => CE,
      g: () => LE
    });
    var uE = XE(9606),
      OE = XE(51),
      pE = XE(848),
      lE = XE(1562),
      UE = XE(2530),
      DE = XE(9602),
      qE = XE(2464);
    const CE = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      IE = "gameServerRoute";
    async function cE(EE) {
      if (!EE.ok) {
        const mE = await EE.text().catch((() => ""));
        return 403 === EE.status && mE === uE.e ? "ipv6Refused" : "other"
      }
      const mE = await EE.json().catch((() => null));
      return "object" === typeof mE && null !== mE && Number.isFinite(mE.version) ? "ours" : "other"
    }
    const LE = new class {
      constructor(EE) {
        this.deps = EE, this.autoRetriesLeft = 1, this.aliasFailedAt = null
      }
      hostFor(EE) {
        return (0, uE.n)(EE) && this.holdsAlias() ? (0, uE.g)(EE) : EE
      }
      async afterJoinFailed(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const OE = new URL(EE).hostname;
        return (0, uE.k)(OE) ? await this.afterAliasJoinFailed(OE, mE, XE) : void 0 !== mE.gameServerUnreachable && this.checksJoinsTo(OE) && this.settle(await this.check(OE)) ? "reroute" : null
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
      async waitToRetry(EE) {
        const mE = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(mE, EE).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(EE) {
        this.deps.enabled && this.deps.AI("game_server_route", "cf_retry_joined", EE)
      }
      afterAutoRetryFailed(EE) {
        if (!this.deps.enabled) return;
        if (null === EE) return void this.deps.AI("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: mE
        } = EE;
        void 0 === mE ? this.deps.AI("game_server_route", "cf_retry_failed:other", 0) : "refused" === mE.at ? this.deps.AI("game_server_route", "cf_retry_failed:refused", mE.code) : this.deps.AI("game_server_route", `cf_retry_failed:${mE.at}`, mE.code)
      }
      afterMatchmade(EE) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const mE = (0, uE.k)(new URL(EE).hostname);
        this.deps.AI("game_server_route", mE ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(EE, mE, XE) {
        const uE = new URL(EE).hostname;
        if (!this.deps.enabled || !this.checksJoinsTo(uE) || !await this.deps.seatLegs.whenSlow(mE)) return null;
        const OE = this.deps.seatLegs.answered,
          pE = await this.check(uE);
        return XE() ? this.settle(pE) ? "blocked" : "reported" : "blocked" !== pE.outcome || mE.aborted || this.deps.seatLegs.answered !== OE ? null : (this.settle(pE), "blocked")
      }
      afterAliasJoinLeft(EE) {
        this.deps.enabled && this.deps.AI("game_server_route", "cf_join_left", EE)
      }
      afterJoined(EE) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const mE = new URL(EE).hostname,
          XE = (0, uE.k)(mE);
        if (XE) this.deps.AI("game_server_route", "cf_join", 0);
        else if (!(0, uE.n)(mE) || this.deps.random() >= .01) return;
        const OE = XE ? (0, uE.j)(mE) : mE;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(OE, "direct", "direct_failed"), await this.reportRtt((0, uE.g)(OE), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(EE, mE, XE) {
        var uE;
        let {
          gameServerUnreachable: OE,
          joinFailure: pE
        } = mE;
        return void 0 === pE ? null : "refused" === pE.at ? (this.deps.AI("game_server_route", "cf_join_refused", pE.code), null) : (this.deps.AI("game_server_route", `cf_join_failed:${pE.at}`, pE.code), null !== XE && this.deps.AI("game_server_route", "cf_failed_since_route", XE), this.aliasFailedAt = this.deps.now(), void 0 === OE ? null : "cloudflare" === (null === (uE = this.stored()) || void 0 === uE ? void 0 : uE.route) && "ours" === (await this.probeHost(EE)).answer ? "cloudflare" === this.heldRoute() && CE.has(pE.at) ? "retry" : null : (this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(EE) {
        return (0, uE.n)(EE) && "direct" !== this.heldRoute()
      }
      settle(EE) {
        let {
          outcome: mE,
          cfMs: XE
        } = EE;
        return this.deps.AI("game_server_route", mE, XE), "blocked" === mE && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(EE) {
        const mE = this.probeHost((0, uE.g)(EE));
        if ("none" !== (await this.probeHost(EE)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: XE,
          ms: OE
        } = await mE;
        return "ours" !== XE && "ipv6Refused" !== XE ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(EE)).answer ? {
          outcome: "direct_reachable",
          cfMs: OE
        } : {
          outcome: "ipv6Refused" === XE ? "blocked_ipv6" : "blocked",
          cfMs: OE
        }
      }
      async reportRtt(EE, mE, XE) {
        const uE = "ours" === (await this.probeHost(EE)).answer ? await this.probeHost(EE) : null;
        "ours" === (null === uE || void 0 === uE ? void 0 : uE.answer) ? this.deps.AI("game_server_rtt", mE, uE.ms): this.deps.AI("game_server_rtt", XE, 0)
      }
      probeHost(EE) {
        return this.deps.probe(`https://${EE}/version`, 8e3)
      }
      stored() {
        return function(EE) {
          if ("object" !== typeof EE || null === EE) return null;
          const {
            route: mE,
            until: XE
          } = EE;
          return "cloudflare" !== mE && "direct" !== mE || "number" !== typeof XE ? null : {
            route: mE,
            until: XE
          }
        }(this.deps.storage.getItem(IE))
      }
      heldRoute() {
        const EE = this.stored();
        return null !== EE && EE.until > this.deps.now() ? EE.route : null
      }
      store(EE) {
        this.deps.storage.setItem(IE, EE)
      }
    }({
      storage: OE.f,
      probe: async function(EE, mE) {
        const XE = performance.now(),
          uE = await (0, lE.t)(EE, {
            cache: "no-store"
          }, mE, (async EE => {
            const mE = Math.round(performance.now() - XE);
            return {
              answer: await cE(EE),
              ms: mE
            }
          }));
        return null !== uE && void 0 !== uE ? uE : {
          answer: "none",
          ms: 0
        }
      },
      AI: qE.J,
      enabled: !(0, pE.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: EE => new Promise((mE => {
        setTimeout(mE, EE)
      })),
      sleep: UE.b,
      seatLegs: DE.f
    })
  },
  41697: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => cE,
      g: () => CE,
      j: () => LE,
      n: () => IE
    });
    var uE = XE(460),
      OE = XE(1163),
      pE = XE(1250),
      lE = XE(51);
    const UE = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      DE = "playSessionGameNameWithVariation",
      qE = "wasMatchmakePlayer";

    function CE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j;
      (0, pE.f)(EE, UE)
    }

    function IE() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j).setItem(qE, !0)
    }

    function cE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j;
      return (0, pE.c)(EE, UE)
    }

    function LE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lE.j;
      const XE = (0, pE.c)(mE, UE),
        CE = function(EE) {
          const mE = EE.getItem(DE);
          return "string" !== typeof mE ? null : mE
        }(mE),
        IE = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j).getItem(qE)
        }(mE);
      let cE;
      return cE = null !== XE && null !== CE && (0, pE.d)(mE, UE) && function(EE, mE, XE) {
          const OE = (0, uE.Ab)(EE),
            pE = (0, uE.Ab)(mE),
            lE = (0, uE.ub)(EE),
            UE = (0, uE.ub)(mE);
          return !(OE !== pE || !XE) || OE === pE && lE === UE
        }(CE, EE, IE) ? XE : (0, OE.f)(), (0, pE.g)(mE, UE, cE), mE.setItem(DE, EE),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j).removeItem(qE)
        }(mE), cE
    }
  },
  41689: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => zE,
      e: () => QE
    });
    var uE = XE(769),
      OE = XE(170),
      pE = XE(1056),
      lE = XE(5584),
      UE = XE(765),
      DE = XE(3906),
      qE = XE(460),
      CE = XE(775),
      IE = XE(2501),
      cE = XE(1669),
      LE = XE(6991),
      ME = XE(129),
      eE = XE(848),
      AE = XE(2391),
      PE = XE(799),
      oE = XE(41697),
      JE = XE(51),
      TE = XE(1246),
      yE = XE(2217),
      bE = XE(1063),
      HE = XE(41325),
      hE = XE(1817),
      jE = XE(38685);

    function zE() {
      var EE, mE;
      return [...null !== (EE = navigator.languages) && void 0 !== EE ? EE : [null !== (mE = navigator.language) && void 0 !== mE ? mE : "none"], "En-Gb"]
    }

    function QE(EE, mE, XE, QE, SE) {
      const iE = (0, uE.k)(mE) ? (0, uE.u)(mE) : null,
        sE = EE.isLoggedIn() && void 0 !== (0, OE.e)(pE.q, eE.siteUsed) ? (0, bE.g)() : null,
        {
          review: RE
        } = (0, hE.d)(),
        BE = {
          cookies: (0, AE.getAllCookiesForGameNameWithVariation)(mE),
          isMobile: (0, ME.isMobile)(),
          isUsingCustomGameTexturePack: null !== iE && SE(iE),
          generalCookies: {
            joinDiscord: !!JE.f.getItem("DiscordPressed"),
            newGo: LE.b,
            ...(0, yE.h)(EE.getMetricsCookies()),
            trafficCode: QE,
            compliance: ME.compliance,
            [lE.b]: String(!(0, jE.e)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, ME.getBrowserName)(),
            version: (0, ME.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, ME.getPlatformType)(),
            deviceType: (0, PE.d)()
          },
          isLoggedIn: EE.isLoggedIn(),
          lobbyName: XE,
          languages: zE(),
          version: UE.d,
          siteUsed: eE.siteUsed,
          subsiteUsed: eE.subsiteUsed,
          playSessionId: (0, oE.j)(mE),
          visitSessionId: (0, TE.getVisitSessionId)(),
          clientReason: IE.m.reason,
          budgetBasis: (0, HE.j)(),
          utcOffsetMinutes: (0, DE.e)(),
          ...null !== cE.p && {
            diagClaim: cE.p.claimId
          },
          ...null !== sE && {
            webGpuLoss: sE
          },
          ...null !== RE && {
            review: RE
          }
        };
      return null !== iE && (0, qE.mc)(iE) ? (BE.lobbyName = (0, uE.g)(iE, (0, uE.s)(mE), XE), {
        roomName: `classic_${CE.i}`,
        joinOptions: BE
      }) : {
        roomName: mE,
        joinOptions: BE
      }
    }
  },
  41720: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE
    });
    var uE = XE(1663);

    function OE(EE) {
      const mE = Math.round(performance.now());
      if ("finish" === EE.step) {
        const {
          tookMs: XE,
          ...OE
        } = EE;
        (0, uE.logClientMeasurement)("wasm_load_ahead", {
          ms: mE,
          took: Math.round(XE)
        }, OE)
      } else(0, uE.logClientMeasurement)("wasm_load_ahead", {
        ms: mE
      }, EE)
    }
  },
  9606: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => DE,
      g: () => OE,
      j: () => pE,
      k: () => lE,
      n: () => UE
    });
    const uE = "cf-";

    function OE(EE) {
      return `${uE}${EE}`
    }

    function pE(EE) {
      return EE.slice(uE.length)
    }

    function lE(EE) {
      return EE.startsWith(OE("game-server-"))
    }

    function UE(EE) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(EE)
    }
    const DE = "ipv6_unsupported"
  },
  41713: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE
    });
    var uE = XE(148);

    function OE(EE) {
      var mE, XE;
      return null !== (mE = null === (XE = (0, uE.s)(EE)) || void 0 === XE ? void 0 : XE.defaultListedVariation) && void 0 !== mE ? mE : EE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);