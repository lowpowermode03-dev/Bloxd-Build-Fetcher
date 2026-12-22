export const id = 167;
export const ids = [167];
export const modules = {
  10254: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      d: () => SI
    });
    var AI = eI(121);
    const XI = "AW-16469618203",
      aI = !(0, AI.isMobileApp)();

    function KI() {
      aI && window.gtag("config", XI)
    }

    function SI() {
      aI && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${XI}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  42105: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      f: () => KI,
      h: () => SI
    });
    let AI = !1;
    const XI = [];

    function aI() {
      return AI
    }

    function KI(II) {
      if (AI === II) return !1;
      AI = II;
      for (const LI of XI) LI();
      return !0
    }

    function SI(II) {
      XI.push(II)
    }
  },
  42092: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      g: () => KI,
      k: () => fI
    });
    var AI = eI(42099);
    let XI = 0;
    const aI = new Set;

    function KI(II) {
      XI++;
      const LI = (0, AI.g)(),
        eI = () => {
          if (LI(), XI--, 0 === XI)
            for (const II of [...aI]) II()
        };
      return II.then(eI, eI), II
    }

    function SI() {
      return XI > 0
    }

    function fI(II) {
      return new Promise((LI => {
        let eI = !1;
        const AI = () => {
            eI || (eI = !0, clearTimeout(KI), aI.delete(AI), setTimeout(LI, 0))
          },
          KI = setTimeout(AI, II);
        0 !== XI ? aI.add(AI) : AI()
      }))
    }
  },
  42077: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      e: () => aI
    });
    const AI = 2;

    function XI(II) {
      var LI;
      return !0 !== (null === II || void 0 === II ? void 0 : II.saveData) && !/2g$/.test(null !== (LI = null === II || void 0 === II ? void 0 : II.effectiveType) && void 0 !== LI ? LI : "")
    }

    function aI() {
      return XI(navigator.connection)
    }

    function KI(II) {
      return function(II, LI, eI) {
        return void 0 !== II && XI(II) && "cellular" !== II.type && (eI || void 0 !== LI && LI > 0 && LI <= AI)
      }(navigator.connection, navigator.hardwareConcurrency, II)
    }
  },
  42074: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      loadCharacterCustomisationUI: () => ZL,
      loadCharacterPreview: () => jL,
      loadGameAheadOfCode: () => NL,
      matchmakeAndPlay: () => EL,
      matchmakeForAhead: () => KL,
      setUpGame: () => QL
    });
    var AI = eI(1490),
      XI = eI(707),
      aI = eI(26),
      KI = eI(7080),
      SI = eI(42077),
      fI = eI(977),
      GI = eI(2081),
      uI = eI(5704),
      yI = eI(5691),
      TI = eI(42080),
      HI = eI(5681),
      vI = eI(5715);
    var cI = eI(121),
      JI = eI(42),
      BI = eI(10150);
    const hI = "shaderPackListingCheckedAt",
      pI = 36e5;
    var zI = eI(725),
      dI = eI(426),
      CI = eI(9413),
      wI = eI(424),
      mI = eI(42103),
      UI = eI(29),
      sI = eI(1464),
      WI = eI(2360),
      FI = eI(2166),
      lI = eI(2410),
      nI = eI(5891),
      DI = eI(1702),
      OI = eI(1713),
      MI = eI(1905),
      NI = eI(1451),
      ZI = eI(42085),
      jI = eI(9407),
      QI = eI(2265),
      iI = eI(10254),
      VI = eI(6316),
      EI = eI(12939),
      xI = eI(42092),
      YI = eI(12943),
      rI = eI(896),
      RI = eI(1698),
      qI = eI(12935),
      tI = eI(1665),
      gI = eI(2331);
    const PI = {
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
      bI = new Set([...jI.d, "seat_timeout"]);

    function kI(II, LI) {
      if (!II.isError() || LI.direct || LI.review) return null;
      const {
        code: eI,
        debugResult: AI
      } = II.asError(), {
        VL: aI,
        gameRefused: KI,
        rematch: SI,
        gameServerUnreachable: fI,
        joinFailure: GI,
        error: uI
      } = AI;
      return !0 === aI || !0 === KI || !0 === SI ? null : eI === XI.o.REQUEST_TO_MATCHMAKING ? (0, gI.b)(uI) && !LI.updateRejoin && !0 !== AI.serverWaitEnded ? "matchmake" : null : eI !== XI.o.CONNECT_TO_GAME_SERVER || void 0 === GI ? null : "refused" === GI.at ? GI.code === rI.e.lobbyIsFull.code && LI.quickPlay ? "place_gone" : null : void 0 !== fI && bI.has(GI.at) ? "timedOut" === fI ? "timeout" : "network" : null
    }
    const oI = {
      readFlag: () => (0, tI.l)(RI.i, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: jI.f,
      reportFailure: qI.h,
      reportOutcome: WI.p,
      now: () => performance.now()
    };
    async function IL(II, LI, eI) {
      var AI;
      let XI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : oI;
      const aI = await II(!1),
        KI = kI(aI, LI);
      if (null === KI || !0 === (null === (AI = LI.matchmadeAgain) || void 0 === AI ? void 0 : AI.call(LI))) return aI;
      XI.reportFailure(aI);
      const SI = XI.now();
      if (!await async function(II, LI, eI, AI) {
          const {
            route: XI
          } = eI;
          if (LI.aborted || eI.pageHidden() || XI.holdsAlias() || XI.aliasFailurePending() || !XI.hasAutoRetry()) return !1;
          let aI = await eI.readFlag();
          if (!1 === aI || LI.aborted) return !1;
          if (!await XI.waitToRetry(LI) || eI.pageHidden()) return !1;
          if (null === aI) {
            if (aI = await eI.readFlag(), LI.aborted) return !1;
            null === aI && eI.reportOutcome(PI[II].unreadable, eI.now() - AI)
          }
          return !0 === aI && !eI.pageHidden() && XI.takeAutoRetry()
        }(KI, eI, XI, SI)) return aI;
      console.log(`Joining again after a ${KI} failure`);
      const fI = await II(!0);
      return eI.aborted ? fI.isError() ? aI : fI : fI.isError() && !(0, qI.e)(fI.asError().debugResult) ? fI : (XI.reportOutcome(fI.isError() ? PI[KI].failed : PI[KI].ok, XI.now() - SI), fI.isError() && function(II, LI) {
        return null !== kI(II, {
          ...LI,
          updateRejoin: !1
        }) || !0 === II.asError().debugResult.rematch
      }(fI, LI) ? aI : fI)
    }

    function LL(II) {
      null !== II && jI.f.afterAliasJoinLeft(performance.now() - II)
    }

    function eL() {
      return AI.c.errorWithCode("Left the game while it loaded", XI.o.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        VL: !0
      })
    }

    function AL(II, LI, eI, AI, XI) {
      const aI = XL(II);
      !(0, zI.G)(aI) && (0, VI.f)() && MI.b.getLobbyKnownPlayers(eI, LI, aI).then((II => {
        !0 !== (null === AI || void 0 === AI ? void 0 : AI.aborted) && (0, VI.j)(II.knownPlayers, XI)
      })).catch((II => {
        console.warn("Couldn't read the lobby's friends and network players", II), !0 !== (null === AI || void 0 === AI ? void 0 : AI.aborted) && (0, VI.j)([], XI)
      }))
    }

    function XL(II) {
      return II instanceof dI.g ? II.getLobbyName() : II
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const aL = 1e4;

    function KL(II, LI, eI, aI) {
      let KI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        SI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : KI,
        fI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        GI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, FI.p)();
      const uI = performance.now();
      return (0, xI.g)(async function(II, LI, eI, aI) {
        let KI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          SI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          fI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          GI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, zI.G)(II) && !(II instanceof dI.g) && II.length > wI.z) return console.error("Invalid lobby ID:", II), AI.c.errorWithCode("This lobby link's name is too long. Ask for a new link.", XI.o.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let uI = (0, VI.d)(KI);
        const yI = () => {
          (0, VI.e)(uI) && (0, VI.d)(SI)
        };
        fI && AL(II, LI, eI, aI, uI);
        return await MI.b.matchmakePlayer(eI, II, LI, (0, ZI.d)(), GI, (0, OI.k)()).then((XI => {
          if (!1 === XI.succeeded) return yI(), (0, YI.d)(XI.failReason, XI.retryAfterMs);
          const {
            gameServerHost: KI,
            lobbyName: SI,
            gameNameWithVariation: GI
          } = XI, TI = XL(II);
          if (void 0 !== XI.knownPlayers || (0, zI.G)(TI)) {
            var HI;
            (0, VI.j)(null !== (HI = XI.knownPlayers) && void 0 !== HI ? HI : [], uI)
          } else {
            ((0, wI.cb)(TI) !== (0, wI.cb)(SI) || !(0, wI.q)(SI) && (0, mI.e)(GI) !== (0, mI.e)(LI)) && !0 !== (null === aI || void 0 === aI ? void 0 : aI.aborted) && (0, VI.e)(uI) ? (uI = (0, VI.d)(), AL(SI, GI, eI, aI, uI)) : !fI && !0 !== (null === aI || void 0 === aI ? void 0 : aI.aborted) && (0, VI.e)(uI) && AL(II, LI, eI, aI, uI)
          }
          const vI = SL(jI.f.hostFor(KI));
          return vI.isError() ? (yI(), vI.asError().forward()) : AI.c.value({
            endpoint: vI.getValue(),
            gameNameWithVariation: GI,
            lobbyName: SI
          })
        })).catch((II => (console.error("Bad response from the matchmaking server:", II), yI(), (0, YI.g)(II))))
      }(II, LI, eI, aI, SI, KI, fI, GI).then((II => ({
        result: II,
        at: performance.now(),
        askedAt: uI
      }))))
    }

    function SL(II) {
      const LI = NI.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(II);
      return LI.isError() ? AI.c.errorWithCode(LI.asError().message, XI.o.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : AI.c.value(LI.getValue())
    }
    window.leaveGame = () => {
      (0, OI.m)("/")
    };
    var fL = eI(2562),
      GL = eI(435),
      uL = eI(42105),
      yL = eI(2299),
      TL = eI(2089),
      HL = eI(2502);

    function vL() {
      return !1 !== fL.c.get("canCustomiseChar")
    }
    let cL = !1;
    var JL = eI(7089),
      BL = eI(1493),
      hL = eI(915),
      pL = eI(42109),
      zL = eI(1613),
      dL = eI(6374),
      CL = eI(12922);
    let wL = !1;

    function mL() {
      return {
        joinStarted: KI.b,
        language: BL.i.get().getCurrentLanguageCode()
      }
    }

    function UL() {
      return new Promise((II => {
        (0, JL.s)(II)
      }))
    }

    function sL() {
      (0, KI.b)() || (0, CL.loadWasmPlayAhead)().catch((II => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", II)
      }))
    }

    function WL(II) {
      (0, dL.c)(), wL || (0, pL.c)({
        step: "skip",
        reason: II
      })
    }

    function FL() {
      (0, KI.b)() ? WL("join_first"): (0, CL.importClientLoad)().then((async II => {
        if ((0, KI.b)()) return void WL("join_first");
        wL = !0, (0, zL.m)("prefetch");
        const LI = II.startLoadAheadOfJoin(mL());
        (0, hL.f)((() => {
          (0, KI.b)() || II.probeWebgl2AheadOfJoin()
        })), await LI, (0, dL.c)(), (0, hL.f)(sL)
      }), (II => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", II), WL("chunk_failed")
      }))
    }
    var lL = eI(1119),
      nL = eI(1234),
      DL = eI(1374);

    function OL() {
      DL.userContextManager.getCurrentUserContext().then((II => {
        II.markTrafficCodeWanted()
      }), (() => {}))
    }
    let ML = null;

    function NL(II, LI) {
      (ML ??= (0, tI.l)(RI.E).then((II => !0 === II), (() => !1)), ML).then((async eI => {
        if (!eI || !LI()) return;
        const AI = await (0, CL.loadWasmPlay)();
        LI() && AI.loadGameAheadOfCode(II, LI)
      })).catch((() => {}))
    }

    function ZL() {
      return Promise.all([eI.e(269), eI.e(272)]).then((() => eI(54593)))
    }

    function jL() {
      return eI.e(269).then((() => eI(54601)))
    }
    async function QL() {
      return await async function() {
        if ((0, JL.d)()) {
          if ((0, SI.e)()) try {
            await (0, JL.o)("wasm loads ahead");
            const II = await (0, CL.importClientLoad)();
            wL = !0, (0, zL.m)("prefetch"), await Promise.race([II.startLoadAheadOfJoin(mL()), UL()]), await (0, JL.o)("wasm previews");
            const {
              pagePreviews: LI
            } = await Promise.all([eI.e(221), eI.e(104), eI.e(119), eI.e(303), eI.e(288), eI.e(203), eI.e(286), eI.e(110), eI.e(285), eI.e(58), eI.e(200), eI.e(345), eI.e(306), eI.e(83)]).then((() => eI(54631)));
            LI().prefetch((0, JL.d)() ? JL.o : void 0)
          } catch (II) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", II)
          }
          await UL()
        }
      }(), (0, CL.loadWasmPreviews)()
    }
    cL || (cL = !0, document.addEventListener("keydown", (II => {
      ! function(II, LI) {
        if (!aI.e.get("isKeydownEnabled") || II.repeat || (0, yL.e)(II)) return;
        if ("Escape" !== II.key && (0, yL.i)(II.target)) return;
        const eI = II.code;
        "Escape" === II.key ? (0, TL.p)(II) : HL.y.OpenSettingsPage.includes(eI) ? (0, TL.Z)(II, GL.r.SETTINGS) : HL.y.OpenSettings.includes(eI) ? (0, TL.X)(II) : HL.y.OpenCharacterCustomization.includes(eI) ? (0, uL.d)() || (0, TL.Z)(II, GL.r.CUSTOMISATION, LI()) : HL.y.ShowDebugOverlay.includes(eI) && aI.e.set({
          showDebugOverlay: !aI.e.get("showDebugOverlay")
        })
      }(II, vL)
    }))), (0, SI.e)() ? (0, zL.f)((() => {
      (0, GI.d)(FL)
    })) : WL("save_data");
    const iL = aI.e.get("router");
    null === iL ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function II(LI) {
        if ((0, nL.g)(LI.state.location.pathname)) return OL(), void(0, CL.loadWasmPlay)().catch((() => {}));
        const eI = LI.subscribe((AI => {
          (0, nL.g)(AI.location.pathname) && (eI(), OL(), (0, lL.h)().then((() => {
            II(LI)
          })))
        }))
      }(iL),
      function() {
        const {
          canUseShaderPacks: II
        } = cI.featureFlags.settings;
        var LI, AI;
        (0, yI.k)(II) && !(0, yI.i)(II) && (LI = JI.g.getItem(hI), AI = Date.now(), "number" !== typeof LI || AI < LI || AI - LI >= pI) && (0, GI.d)((() => {
          (async function() {
            if ("landingPage" !== aI.e.get("gameState")) return;
            const II = await (0, BI.g)();
            if (void 0 === (null === II || void 0 === II ? void 0 : II.listing)) return;
            JI.g.setItem(hI, Date.now());
            const {
              followListingUpdates: LI
            } = await Promise.all([eI.e(104), eI.e(197), eI.e(198), eI.e(138)]).then((() => eI(54629)));
            await LI(II, II.listing) || JI.g.removeItem(hI)
          })().catch((II => {
            console.error("Failed to check the shader pack listing for an update", II)
          }))
        }))
      }(), TI.shaderPackPage.prefetchHint() && (0, SI.e)() && (0, GI.d)((() => {
        (0, KI.b)() || (0, uI.b)() || (0, HI.shaderPackPresetTestUndecided)() || (0, vI.shaderPackPresetV2Undecided)() || (0, HI.shaderPackPresetTestLeftHere)() || (0, fI.b)() || ((0, yI.c)(!0), TI.shaderPackPage.loadAhead().finally((() => {
          (0, yI.c)(!1)
        })))
      }));
    const VL = function(II) {
      const LI = function(II) {
        return async function(LI, eI, aI, KI, SI, fI, GI) {
          let {
            retrying: uI,
            state: yI
          } = LI;
          const TI = uI ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let HI, vI = performance.now();
          fI.addEventListener("abort", (() => {
            (0, VI.d)()
          }), {
            once: !0
          });
          const {
            serverWait: cI
          } = yI, JI = function() {
            let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return KL(eI, aI, SI, fI, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, zI.G)(KI)) {
            if (fI.aborted) return eL();
            const II = eI instanceof dI.g || uI ? null : (0, EI.m)((0, EI.f)(eI, aI));
            let LI = await (null !== II && void 0 !== II ? II : JI(!1, uI)),
              AI = null === II ? LI : null;
            if (null !== II && performance.now() - LI.at > aL && !fI.aborted) {
              const II = await JI(!0);
              AI = II, II.result.isError() && !LI.result.isError() || (LI = II)
            }
            const XI = await (0, YI.m)(LI, (II => JI(!1, !1, !0, II)), cI);
            if (null === XI) return eL();
            XI !== LI && (AI = XI), null !== AI && (null === TI || void 0 === TI || TI.markAnswer("own", AI)), LI = XI;
            const KI = LI.result;
            if (vI = LI.at, fI.aborted || nI.d.matchmakingEnded(KI.isError() ? null : LI.at), KI.isError()) {
              const II = KI.asError();
              return console.log("Join room did not succeed, reason:", II.message), II.forward()
            }
            HI = KI.getValue(), jI.f.afterMatchmade(HI.endpoint)
          } else {
            nI.d.skipPlayWait(), AL(eI, aI, SI, fI, (0, VI.d)());
            const II = SL(KI.replace("https://", "").replace("http://", ""));
            if (II.isError()) return II.asError().forward();
            HI = {
              endpoint: II.getValue(),
              gameNameWithVariation: aI,
              lobbyName: eI instanceof dI.g ? eI.getLobbyName() : eI
            }
          }
          if (fI.aborted) return eL();
          console.log(`Connecting to ${HI.gameNameWithVariation} in lobby ${HI.lobbyName} on game server ${HI.endpoint}`), UI.i.zy("matchmakeAndPlayStepCompleted", {
            step: XI.o.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, WI.i)((0, zI.G)(KI) ? TI : null), yI.loadStartMarked || (lI.b.markGameLoadStart((0, QI.d)()), yI.loadStartMarked = !0), (0, OI.p)({
            websocketUrl: HI.endpoint,
            gameNameWithVariation: HI.gameNameWithVariation,
            lobbyName: HI.lobbyName
          }), UI.i.zy("loadingScreenState", "loadingPage:loadingGame");
          const BI = async () => {
            const II = await async function(II, LI, eI) {
              const AI = await (0, YI.m)(await II(!1, !1), (LI => II(!0, LI)), eI);
              if (null === AI) return eL();
              const XI = AI.result;
              if (!XI.isError() && !LI.aborted) {
                const {
                  endpoint: II,
                  gameNameWithVariation: LI,
                  lobbyName: eI
                } = XI.getValue();
                (0, OI.p)({
                  websocketUrl: II,
                  gameNameWithVariation: LI,
                  lobbyName: eI
                })
              }
              return XI
            }(((II, LI) => JI(!1, !0, II, LI)), fI, cI);
            return II.isError() || (HI = II.getValue(), vI = performance.now()), II
          }, hI = !(0, zI.G)(KI), pI = LI => II({
            place: HI,
            userContext: SI,
            direct: hI,
            matchedAt: vI,
            rematch: BI
          }, LI), wI = () => (0, CI.k)(new URL(HI.endpoint).hostname), mI = wI() ? performance.now() : null, FI = hI ? {
            result: await pI(fI),
            blockedAt: null,
            failureChecked: !1
          } : await async function(II, LI, eI) {
            const AI = new sI.d(eI),
              XI = new AbortController;
            let aI = null,
              KI = !1,
              SI = null;
            const fI = jI.f.checkStalledJoin(II, XI.signal, (() => KI)).then((II => {
              SI = II, "blocked" === II && (aI = performance.now(), AI.controller.abort())
            }));
            try {
              const II = await LI(AI.signal);
              return KI = II.isError() && void 0 !== II.asError().debugResult.gameServerUnreachable, XI.abort(), KI && await fI, {
                result: II,
                blockedAt: aI,
                failureChecked: "reported" === SI
              }
            } finally {
              XI.abort(), AI.unfollow()
            }
          }(HI.endpoint, pI, fI);
          let MI = null !== mI && void 0 !== mI ? mI : FI.blockedAt,
            NI = FI.result;
          const ZI = () => null === MI ? null : performance.now() - MI,
            xI = NI.isError() && !0 === NI.asError().debugResult.rematch,
            rI = xI && !uI;
          let RI = null;
          if (!NI.isError() || hI || fI.aborted || xI || null !== FI.blockedAt || FI.failureChecked || (RI = await jI.f.afterJoinFailed(HI.endpoint, NI.asError().debugResult, ZI())), NI.isError() && !hI && ("reroute" === RI || !fI.aborted && (rI || null !== FI.blockedAt))) {
            if (xI || (MI ??= performance.now(), UI.i.zy("gameServerRouteSwitched")), fI.aborted) return LL(MI), eL();
            console.log("Matchmaking again"), yI.matchmadeAgain = !0;
            const II = await BI();
            if (II.isError()) return II.asError().forward();
            if (fI.aborted) return LL(MI), eL();
            NI = await pI(fI), RI = null, !NI.isError() || fI.aborted || xI && !wI() || (RI = await jI.f.afterJoinFailed(HI.endpoint, NI.asError().debugResult, ZI()))
          }
          if (NI.isError() && "retry" === RI && !fI.aborted && jI.f.takeAutoRetry()) {
            if (!await jI.f.waitToRetry(fI)) return eL();
            console.log("Joining through Cloudflare again"), yI.matchmadeAgain = !0;
            const II = await BI();
            if (fI.aborted) return eL();
            if (II.isError()) return jI.f.afterAutoRetryFailed(null), NI.asError().forward();
            if (NI = await pI(fI), NI.isError() && !fI.aborted) {
              const II = NI.asError().debugResult;
              await jI.f.afterJoinFailed(HI.endpoint, II, null), jI.f.afterAutoRetryFailed(II)
            } else if (!NI.isError()) {
              var qI;
              jI.f.afterAutoRetryJoined(null !== (qI = ZI()) && void 0 !== qI ? qI : 0)
            }
          }
          return NI.isError() ? (!0 === NI.asError().debugResult.VL && fI.aborted && LL(MI), NI.asError().forward()) : (jI.f.afterJoined(HI.endpoint), UI.i.zy("joinedGame", {
            gameNameWithVariation: HI.gameNameWithVariation,
            lobbyName: HI.lobbyName
          }), (0, DI.eb)(), (0, iI.d)(), AI.c.value({
            gameNameWithVariation: HI.gameNameWithVariation,
            lobbyName: HI.lobbyName
          }))
        }
      }(II);
      return function() {
        for (var II = arguments.length, eI = new Array(II), AI = 0; AI < II; AI++) eI[AI] = arguments[AI];
        const [XI, , aI, , KI, SI] = eI, fI = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new YI.b(KI, (II => {
            UI.i.zy("waitingForServer", II)
          }))
        };
        return IL((II => LI({
          retrying: II,
          state: fI
        }, ...eI)), {
          direct: !(0, zI.G)(aI),
          quickPlay: (0, zI.G)(XI),
          updateRejoin: SI,
          review: (0, OI.k)(),
          matchmadeAgain: () => fI.matchmadeAgain
        }, KI)
      }
    }((async function(II, LI) {
      let {
        place: eI,
        userContext: aI,
        direct: KI,
        matchedAt: SI,
        rematch: fI
      } = II;
      const GI = KI ? 1 / 0 : SI;
      let uI;
      try {
        uI = await (0, CL.loadWasmPlay)()
      } catch (yI) {
        return console.error("The wasm client did not load:", yI), (0, OI.p)({
          websocketUrl: null
        }), AI.c.errorWithCode(String(yI), XI.o.CONNECT_TO_GAME_SERVER, {
          error: yI,
          severity: LI.aborted ? "low" : "medium",
          VL: LI.aborted
        })
      }
      return uI.playWasmGame({
        userContext: aI,
        place: eI,
        matchedAt: GI,
        rematch: fI
      }, LI)
    }));

    function EL() {
      return (0, CL.loadWasmPlay)().catch((() => {})), VL(...arguments)
    }
  },
  9407: (II, LI, eI) => {
    eI.d(LI, {
      d: () => uI,
      f: () => HI
    });
    var AI = eI(9413),
      XI = eI(42),
      aI = eI(813),
      KI = eI(1464),
      SI = eI(2416),
      fI = eI(9409),
      GI = eI(2360);
    const uI = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      yI = "gameServerRoute";
    async function TI(II) {
      if (!II.ok) {
        const LI = await II.text().catch((() => ""));
        return 403 === II.status && LI === AI.c ? "ipv6Refused" : "other"
      }
      const LI = await II.json().catch((() => null));
      return "object" === typeof LI && null !== LI && Number.isFinite(LI.version) ? "ours" : "other"
    }
    const HI = new class {
      constructor(II) {
        this.deps = II, this.autoRetriesLeft = 1, this.aliasFailedAt = null
      }
      hostFor(II) {
        return (0, AI.o)(II) && this.holdsAlias() ? (0, AI.e)(II) : II
      }
      async afterJoinFailed(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const XI = new URL(II).hostname;
        return (0, AI.k)(XI) ? await this.afterAliasJoinFailed(XI, LI, eI) : void 0 !== LI.gameServerUnreachable && this.checksJoinsTo(XI) && this.settle(await this.check(XI)) ? "reroute" : null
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
      async waitToRetry(II) {
        const LI = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(LI, II).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(II) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", II)
      }
      afterAutoRetryFailed(II) {
        if (!this.deps.enabled) return;
        if (null === II) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: LI
        } = II;
        void 0 === LI ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === LI.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", LI.code) : this.deps.report("game_server_route", `cf_retry_failed:${LI.at}`, LI.code)
      }
      afterMatchmade(II) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const LI = (0, AI.k)(new URL(II).hostname);
        this.deps.report("game_server_route", LI ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(II, LI, eI) {
        const AI = new URL(II).hostname;
        if (!this.deps.enabled || !this.checksJoinsTo(AI) || !await this.deps.seatLegs.whenSlow(LI)) return null;
        const XI = this.deps.seatLegs.answered,
          aI = await this.check(AI);
        return eI() ? this.settle(aI) ? "blocked" : "reported" : "blocked" !== aI.outcome || LI.aborted || this.deps.seatLegs.answered !== XI ? null : (this.settle(aI), "blocked")
      }
      afterAliasJoinLeft(II) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", II)
      }
      afterJoined(II) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const LI = new URL(II).hostname,
          eI = (0, AI.k)(LI);
        if (eI) this.deps.report("game_server_route", "cf_join", 0);
        else if (!(0, AI.o)(LI) || this.deps.random() >= .01) return;
        const XI = eI ? (0, AI.i)(LI) : LI;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(XI, "direct", "direct_failed"), await this.reportRtt((0, AI.e)(XI), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(II, LI, eI) {
        var AI;
        let {
          gameServerUnreachable: XI,
          joinFailure: aI
        } = LI;
        return void 0 === aI ? null : "refused" === aI.at ? (this.deps.report("game_server_route", "cf_join_refused", aI.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${aI.at}`, aI.code), null !== eI && this.deps.report("game_server_route", "cf_failed_since_route", eI), this.aliasFailedAt = this.deps.now(), void 0 === XI ? null : "cloudflare" === (null === (AI = this.stored()) || void 0 === AI ? void 0 : AI.route) && "ours" === (await this.probeHost(II)).answer ? "cloudflare" === this.heldRoute() && uI.has(aI.at) ? "retry" : null : (this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(II) {
        return (0, AI.o)(II) && "direct" !== this.heldRoute()
      }
      settle(II) {
        let {
          outcome: LI,
          cfMs: eI
        } = II;
        return this.deps.report("game_server_route", LI, eI), "blocked" === LI && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(II) {
        const LI = this.probeHost((0, AI.e)(II));
        if ("none" !== (await this.probeHost(II)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: eI,
          ms: XI
        } = await LI;
        return "ours" !== eI && "ipv6Refused" !== eI ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(II)).answer ? {
          outcome: "direct_reachable",
          cfMs: XI
        } : {
          outcome: "ipv6Refused" === eI ? "blocked_ipv6" : "blocked",
          cfMs: XI
        }
      }
      async reportRtt(II, LI, eI) {
        const AI = "ours" === (await this.probeHost(II)).answer ? await this.probeHost(II) : null;
        "ours" === (null === AI || void 0 === AI ? void 0 : AI.answer) ? this.deps.report("game_server_rtt", LI, AI.ms): this.deps.report("game_server_rtt", eI, 0)
      }
      probeHost(II) {
        return this.deps.probe(`https://${II}/version`, 8e3)
      }
      stored() {
        return function(II) {
          if ("object" !== typeof II || null === II) return null;
          const {
            route: LI,
            until: eI
          } = II;
          return "cloudflare" !== LI && "direct" !== LI || "number" !== typeof eI ? null : {
            route: LI,
            until: eI
          }
        }(this.deps.storage.getItem(yI))
      }
      heldRoute() {
        const II = this.stored();
        return null !== II && II.until > this.deps.now() ? II.route : null
      }
      store(II) {
        this.deps.storage.setItem(yI, II)
      }
    }({
      storage: XI.g,
      probe: async function(II, LI) {
        const eI = performance.now(),
          AI = await (0, KI.p)(II, {
            cache: "no-store"
          }, LI, (async II => {
            const LI = Math.round(performance.now() - eI);
            return {
              answer: await TI(II),
              ms: LI
            }
          }));
        return null !== AI && void 0 !== AI ? AI : {
          answer: "none",
          ms: 0
        }
      },
      report: GI.C,
      enabled: !(0, aI.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: II => new Promise((LI => {
        setTimeout(LI, II)
      })),
      sleep: SI.e,
      seatLegs: fI.k
    })
  },
  42087: (II, LI, eI) => {
    eI.d(LI, {
      e: () => TI,
      f: () => uI,
      h: () => HI,
      i: () => yI
    });
    var AI = eI(441),
      XI = eI(1091),
      aI = eI(1194),
      KI = eI(42);
    const SI = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      fI = "playSessionGameNameWithVariation",
      GI = "wasMatchmakePlayer";

    function uI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KI.j;
      (0, aI.l)(II, SI)
    }

    function yI() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KI.j).setItem(GI, !0)
    }

    function TI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KI.j;
      return (0, aI.e)(II, SI)
    }

    function HI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KI.j;
      const eI = (0, aI.e)(LI, SI),
        uI = function(II) {
          const LI = II.getItem(fI);
          return "string" !== typeof LI ? null : LI
        }(LI),
        yI = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KI.j).getItem(GI)
        }(LI);
      let TI;
      return TI = null !== eI && null !== uI && (0, aI.i)(LI, SI) && function(II, LI, eI) {
          const XI = (0, AI.Ib)(II),
            aI = (0, AI.Ib)(LI),
            KI = (0, AI.Fb)(II),
            SI = (0, AI.Fb)(LI);
          return !(XI !== aI || !eI) || XI === aI && KI === SI
        }(uI, II, yI) ? eI : (0, XI.e)(), (0, aI.m)(LI, SI, TI), LI.setItem(fI, II),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KI.j).removeItem(GI)
        }(LI), TI
    }
  },
  42085: (II, LI, eI) => {
    eI.d(LI, {
      d: () => WI,
      h: () => FI
    });
    var AI = eI(733),
      XI = eI(162),
      aI = eI(996),
      KI = eI(5506),
      SI = eI(728),
      fI = eI(3811),
      GI = eI(441),
      uI = eI(742),
      yI = eI(2383),
      TI = eI(1592),
      HI = eI(6815),
      vI = eI(121),
      cI = eI(813),
      JI = eI(2294),
      BI = eI(767),
      hI = eI(42087),
      pI = eI(42),
      zI = eI(1187),
      dI = eI(2111),
      CI = eI(999),
      wI = eI(41708),
      mI = eI(1713),
      UI = eI(39076),
      sI = eI(2173);

    function WI() {
      var II, LI;
      return [...null !== (II = navigator.languages) && void 0 !== II ? II : [null !== (LI = navigator.language) && void 0 !== LI ? LI : "none"], "En-Gb"]
    }

    function FI(II, LI, eI, FI, lI) {
      const nI = (0, AI.l)(LI) ? (0, AI.y)(LI) : null,
        DI = II.isLoggedIn() && void 0 !== (0, XI.b)(aI.n, cI.siteUsed) ? (0, CI.f)() : null,
        {
          review: OI
        } = (0, mI.d)(),
        MI = {
          cookies: (0, JI.getAllCookiesForGameNameWithVariation)(LI),
          isMobile: (0, vI.isMobile)(),
          isUsingCustomGameTexturePack: null !== nI && lI(nI),
          generalCookies: {
            joinDiscord: !!pI.g.getItem("DiscordPressed"),
            newGo: HI.d,
            ...(0, dI.e)(II.getMetricsCookies()),
            trafficCode: FI,
            compliance: vI.compliance,
            [KI.e]: String(!(0, UI.c)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, vI.getBrowserName)(),
            version: (0, vI.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, vI.getPlatformType)(),
            deviceType: (0, BI.d)()
          },
          isLoggedIn: II.isLoggedIn(),
          lobbyName: eI,
          languages: WI(),
          version: SI.b,
          siteUsed: cI.siteUsed,
          subsiteUsed: cI.subsiteUsed,
          playSessionId: (0, hI.h)(LI),
          visitSessionId: (0, zI.getVisitSessionId)(),
          clientReason: yI.p.reason,
          budgetBasis: (0, wI.j)(),
          utcOffsetMinutes: (0, fI.m)(),
          inputClass: (0, sI.c)(),
          ...null !== TI.q && {
            diagClaim: TI.q.claimId
          },
          ...null !== DI && {
            webGpuLoss: DI
          },
          ...null !== OI && {
            review: OI
          }
        };
      return null !== nI && (0, GI.yc)(nI) ? (MI.lobbyName = (0, AI.h)(nI, (0, AI.v)(LI), eI), {
        roomName: `classic_${uI.e}`,
        joinOptions: MI
      }) : {
        roomName: LI,
        joinOptions: MI
      }
    }
  },
  42109: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI
    });
    var AI = eI(1584);

    function XI(II) {
      const LI = Math.round(performance.now());
      if ("finish" === II.step) {
        const {
          tookMs: eI,
          ...XI
        } = II;
        (0, AI.logClientMeasurement)("wasm_load_ahead", {
          ms: LI,
          took: Math.round(eI)
        }, XI)
      } else(0, AI.logClientMeasurement)("wasm_load_ahead", {
        ms: LI
      }, II)
    }
  },
  9413: (II, LI, eI) => {
    eI.d(LI, {
      c: () => fI,
      e: () => XI,
      i: () => aI,
      k: () => KI,
      o: () => SI
    });
    const AI = "cf-";

    function XI(II) {
      return `${AI}${II}`
    }

    function aI(II) {
      return II.slice(AI.length)
    }

    function KI(II) {
      return II.startsWith(XI("game-server-"))
    }

    function SI(II) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(II)
    }
    const fI = "ipv6_unsupported"
  },
  42103: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI
    });
    var AI = eI(146);

    function XI(II) {
      var LI, eI;
      return null !== (LI = null === (eI = (0, AI.s)(II)) || void 0 === eI ? void 0 : eI.defaultListedVariation) && void 0 !== LI ? LI : II
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);