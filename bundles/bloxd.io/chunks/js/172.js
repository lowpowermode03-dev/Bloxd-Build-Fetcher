export const id = 172;
export const ids = [172];
export const modules = {
  11222: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      i: () => nD
    });
    var cD = aD(1834),
      mD = aD(104);
    const kD = "AW-16469618203",
      TD = !(0, mD.isMobileApp)() && !cD.d;

    function vD() {
      TD && window.gtag("config", kD)
    }

    function nD() {
      TD && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${kD}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  42997: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      f: () => TD,
      h: () => vD
    });
    let cD = !1;
    const mD = [];

    function kD() {
      return cD
    }

    function TD(DD) {
      if (cD === DD) return !1;
      cD = DD;
      for (const ED of mD) ED();
      return !0
    }

    function vD(DD) {
      mD.push(DD)
    }
  },
  42976: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      i: () => kD
    });
    var cD = aD(42983);
    let mD = 0;

    function kD(DD) {
      mD++;
      const ED = (0, cD.e)(),
        aD = () => {
          ED(), mD--
        };
      return DD.then(aD, aD), DD
    }

    function TD() {
      return mD > 0
    }
  },
  42963: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      f: () => kD
    });
    const cD = 2;

    function mD(DD) {
      var ED;
      return !0 !== (null === DD || void 0 === DD ? void 0 : DD.saveData) && !/2g$/.test(null !== (ED = null === DD || void 0 === DD ? void 0 : DD.effectiveType) && void 0 !== ED ? ED : "")
    }

    function kD() {
      return mD(navigator.connection)
    }

    function TD(DD) {
      return function(DD, ED, aD) {
        return void 0 !== DD && mD(DD) && "cellular" !== DD.type && (aD || void 0 !== ED && ED > 0 && ED <= cD)
      }(navigator.connection, navigator.hardwareConcurrency, DD)
    }
  },
  42957: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      loadCharacterCustomisationUI: () => LE,
      loadCharacterPreview: () => xE,
      loadGameAheadOfCode: () => oE,
      matchmakeAndPlay: () => lE,
      matchmakeForAhead: () => TE,
      setUpGame: () => iE
    });
    var cD = aD(1555),
      mD = aD(412),
      kD = aD(25),
      TD = aD(7911),
      vD = aD(42963),
      nD = aD(967),
      sD = aD(2228),
      ID = aD(6490),
      uD = aD(6482),
      yD = aD(42967),
      SD = aD(6470),
      CD = aD(6503);
    var FD = aD(104),
      jD = aD(44),
      VD = aD(11129);
    const eD = "shaderPackListingCheckedAt",
      bD = 36e5;
    var WD = aD(433),
      wD = aD(721),
      MD = aD(10349),
      AD = aD(715),
      PD = aD(42990),
      ND = aD(28),
      GD = aD(1546),
      tD = aD(2571),
      KD = aD(2326),
      HD = aD(2638),
      QD = aD(6723),
      rD = aD(1803),
      qD = aD(1815),
      BD = aD(2062),
      JD = aD(1530),
      RD = aD(42970),
      XD = aD(10334),
      oD = aD(2441),
      LD = aD(11222),
      xD = aD(7191),
      iD = aD(13879),
      zD = aD(42976),
      fD = aD(13881),
      lD = aD(879),
      hD = aD(1632),
      YD = aD(13876),
      UD = aD(1762),
      pD = aD(2529);
    const gD = {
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
      ZD = new Set([...XD.d, "seat_timeout"]);

    function OD(DD, ED) {
      if (!DD.isError() || ED.direct || ED.review) return null;
      const {
        code: aD,
        debugResult: cD
      } = DD.asError(), {
        ka: kD,
        gameRefused: TD,
        rematch: vD,
        gameServerUnreachable: nD,
        joinFailure: sD,
        error: ID
      } = cD;
      return !0 === kD || !0 === TD || !0 === vD ? null : aD === mD.p.REQUEST_TO_MATCHMAKING ? (0, pD.h)(ID) && !ED.updateRejoin && !0 !== cD.serverWaitEnded ? "matchmake" : null : aD !== mD.p.CONNECT_TO_GAME_SERVER || void 0 === sD ? null : "refused" === sD.at ? sD.code === lD.b.lobbyIsFull.code && ED.quickPlay ? "place_gone" : null : void 0 !== nD && ZD.has(sD.at) ? "timedOut" === nD ? "timeout" : "network" : null
    }
    const dD = {
      readFlag: () => (0, UD.r)(hD.i, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: XD.g,
      reportFailure: YD.f,
      reportOutcome: tD.t,
      now: () => performance.now()
    };
    async function DE(DD, ED, aD) {
      var cD;
      let mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dD;
      const kD = await DD(!1),
        TD = OD(kD, ED);
      if (null === TD || !0 === (null === (cD = ED.matchmadeAgain) || void 0 === cD ? void 0 : cD.call(ED))) return kD;
      mD.reportFailure(kD);
      const vD = mD.now();
      if (!await async function(DD, ED, aD, cD) {
          const {
            route: mD
          } = aD;
          if (ED.aborted || aD.pageHidden() || mD.holdsAlias() || mD.aliasFailurePending() || !mD.hasAutoRetry()) return !1;
          let kD = await aD.readFlag();
          if (!1 === kD || ED.aborted) return !1;
          if (!await mD.waitToRetry(ED) || aD.pageHidden()) return !1;
          if (null === kD) {
            if (kD = await aD.readFlag(), ED.aborted) return !1;
            null === kD && aD.reportOutcome(gD[DD].unreadable, aD.now() - cD)
          }
          return !0 === kD && !aD.pageHidden() && mD.takeAutoRetry()
        }(TD, aD, mD, vD)) return kD;
      console.log(`Joining again after a ${TD} failure`);
      const nD = await DD(!0);
      return aD.aborted ? nD.isError() ? kD : nD : nD.isError() && !(0, YD.c)(nD.asError().debugResult) ? nD : (mD.reportOutcome(nD.isError() ? gD[TD].failed : gD[TD].ok, mD.now() - vD), nD.isError() && function(DD, ED) {
        return null !== OD(DD, {
          ...ED,
          updateRejoin: !1
        }) || !0 === DD.asError().debugResult.rematch
      }(nD, ED) ? kD : nD)
    }

    function EE(DD) {
      null !== DD && XD.g.afterAliasJoinLeft(performance.now() - DD)
    }

    function aE() {
      return cD.c.errorWithCode("Left the game while it loaded", mD.p.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ka: !0
      })
    }

    function cE(DD, ED, aD, cD, mD) {
      const kD = mE(DD);
      !(0, WD.L)(kD) && (0, xD.f)() && BD.b.getLobbyKnownPlayers(aD, ED, kD).then((DD => {
        !0 !== (null === cD || void 0 === cD ? void 0 : cD.aborted) && (0, xD.h)(DD.knownPlayers, mD)
      })).catch((DD => {
        console.warn("Couldn't read the lobby's friends and network players", DD), !0 !== (null === cD || void 0 === cD ? void 0 : cD.aborted) && (0, xD.h)([], mD)
      }))
    }

    function mE(DD) {
      return DD instanceof wD.e ? DD.getLobbyName() : DD
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const kE = 1e4;

    function TE(DD, ED, aD, kD) {
      let TD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        vD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : TD,
        nD = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        sD = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, KD.n)();
      const ID = performance.now();
      return (0, zD.i)(async function(DD, ED, aD, kD) {
        let TD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          vD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          nD = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          sD = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, WD.L)(DD) && !(DD instanceof wD.e) && DD.length > AD.E) return console.error("Invalid lobby ID:", DD), cD.c.errorWithCode("This lobby link's name is too long. Ask for a new link.", mD.p.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let ID = (0, xD.b)(TD);
        const uD = () => {
          (0, xD.c)(ID) && (0, xD.b)(vD)
        };
        nD && cE(DD, ED, aD, kD, ID);
        return await BD.b.matchmakePlayer(aD, DD, ED, (0, RD.c)(), sD, (0, qD.m)()).then((mD => {
          if (!1 === mD.succeeded) return uD(), (0, fD.e)(mD.failReason, mD.retryAfterMs);
          const {
            gameServerHost: TD,
            lobbyName: vD,
            gameNameWithVariation: sD
          } = mD, yD = mE(DD);
          if (void 0 !== mD.knownPlayers || (0, WD.L)(yD)) {
            var SD;
            (0, xD.h)(null !== (SD = mD.knownPlayers) && void 0 !== SD ? SD : [], ID)
          } else {
            ((0, AD.fb)(yD) !== (0, AD.fb)(vD) || !(0, AD.u)(vD) && (0, PD.e)(sD) !== (0, PD.e)(ED)) && !0 !== (null === kD || void 0 === kD ? void 0 : kD.aborted) && (0, xD.c)(ID) ? (ID = (0, xD.b)(), cE(vD, sD, aD, kD, ID)) : !nD && !0 !== (null === kD || void 0 === kD ? void 0 : kD.aborted) && (0, xD.c)(ID) && cE(DD, ED, aD, kD, ID)
          }
          const CD = vE(XD.g.hostFor(TD));
          return CD.isError() ? (uD(), CD.asError().forward()) : cD.c.value({
            endpoint: CD.getValue(),
            gameNameWithVariation: sD,
            lobbyName: vD
          })
        })).catch((DD => (console.error("Bad response from the matchmaking server:", DD), uD(), (0, fD.h)(DD))))
      }(DD, ED, aD, kD, vD, TD, nD, sD).then((DD => ({
        result: DD,
        at: performance.now(),
        askedAt: ID
      }))))
    }

    function vE(DD) {
      const ED = JD.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(DD);
      return ED.isError() ? cD.c.errorWithCode(ED.asError().message, mD.p.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : cD.c.value(ED.getValue())
    }
    window.leaveGame = () => {
      (0, qD.n)("/")
    };
    var nE = aD(2797),
      sE = aD(2345),
      IE = aD(6072);

    function uE(DD) {
      const ED = document.activeElement;
      "click" === DD.type && 0 === DD.detail || (0, sE.o)(DD) || "inGame" !== kD.d.get("gameState") || ED instanceof HTMLElement && ED.matches("button, [role=button], [role=switch], [role=checkbox]") && !ED.matches("[aria-haspopup], [role=dialog] *, .GenericPopup *, .CodeEditorBg *") && setTimeout((() => {
        var DD;
        if (document.activeElement !== ED) return;
        const aD = ED.closest(".GameBackgroundScreen");
        if (null === aD) return void ED.blur();
        const cD = null !== (DD = (0, IE.k)(ED, "y", aD)) && void 0 !== DD ? DD : aD,
          mD = cD.hasAttribute("tabindex");
        mD || (cD.tabIndex = -1), cD.style.outline = "none";
        const kD = DD => {
          " " === DD.key && DD.target === cD && DD.preventDefault()
        };
        cD.addEventListener("keydown", kD), cD.focus({
          preventScroll: !0
        });
        document.addEventListener("mousedown", (() => {
          mD || cD.removeAttribute("tabindex"), cD.style.outline = "", cD.removeEventListener("keydown", kD)
        }), {
          capture: !0,
          once: !0
        })
      }), 0)
    }
    var yE = aD(442),
      SE = aD(42997),
      CE = aD(1618),
      FE = aD(2238),
      jE = aD(2740);

    function VE() {
      return !1 !== nE.e.get("canCustomiseChar")
    }
    let eE = !1;
    var bE = aD(7914),
      WE = aD(1559),
      wE = aD(905),
      ME = aD(43006),
      AE = aD(1700),
      PE = aD(7242),
      NE = aD(13866);
    let GE = !1;

    function tE() {
      return {
        joinStarted: TD.c,
        language: WE.g.get().getCurrentLanguageCode()
      }
    }

    function KE() {
      return new Promise((DD => {
        (0, bE.j)(DD)
      }))
    }

    function HE() {
      (0, TD.c)() || (0, NE.loadWasmPlayAhead)().catch((DD => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", DD)
      }))
    }

    function QE(DD) {
      (0, PE.e)(), GE || (0, ME.c)({
        step: "skip",
        reason: DD
      })
    }

    function rE() {
      (0, TD.c)() ? QE("join_first"): (0, NE.importClientLoad)().then((async DD => {
        if ((0, TD.c)()) return void QE("join_first");
        GE = !0, (0, AE.g)("prefetch");
        const ED = DD.startLoadAheadOfJoin(tE());
        (0, wE.f)((() => {
          (0, TD.c)() || DD.probeWebgl2AheadOfJoin()
        })), await ED, (0, PE.e)(), (0, wE.f)(HE)
      }), (DD => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", DD), QE("chunk_failed")
      }))
    }
    var qE = aD(1178),
      BE = aD(1309),
      JE = aD(1456);

    function RE() {
      JE.userContextManager.getCurrentUserContext().then((DD => {
        DD.markTrafficCodeWanted()
      }), (() => {}))
    }
    let XE = null;

    function oE(DD, ED) {
      (XE ??= (0, UD.r)(hD.K).then((DD => !0 === DD), (() => !1)), XE).then((async aD => {
        if (!aD || !ED()) return;
        const cD = await (0, NE.loadWasmPlay)();
        ED() && cD.loadGameAheadOfCode(DD, ED)
      })).catch((() => {}))
    }

    function LE() {
      return Promise.all([aD.e(275), aD.e(281)]).then((() => aD(55437)))
    }

    function xE() {
      return aD.e(275).then((() => aD(55444)))
    }
    async function iE() {
      return await async function() {
        if ((0, bE.c)()) {
          if ((0, vD.f)()) try {
            await (0, bE.h)("wasm loads ahead");
            const DD = await (0, NE.importClientLoad)();
            GE = !0, (0, AE.g)("prefetch"), await Promise.race([DD.startLoadAheadOfJoin(tE()), KE()]), await (0, bE.h)("wasm previews");
            const {
              pagePreviews: ED
            } = await Promise.all([aD.e(228), aD.e(107), aD.e(123), aD.e(310), aD.e(153), aD.e(293), aD.e(124), aD.e(318), aD.e(314), aD.e(114), aD.e(292), aD.e(60), aD.e(206), aD.e(351), aD.e(313), aD.e(85)]).then((() => aD(55475)));
            ED().prefetch((0, bE.c)() ? bE.h : void 0)
          } catch (DD) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", DD)
          }
          await KE()
        }
      }(), (0, NE.loadWasmPreviews)()
    }
    eE || (eE = !0, document.addEventListener("keydown", (DD => {
      ! function(DD, ED) {
        if (!kD.d.get("isKeydownEnabled") || DD.repeat || (0, CE.b)(DD)) return;
        if ("Escape" !== DD.key && (0, CE.e)(DD.target)) return;
        const aD = DD.code;
        "Escape" === DD.key ? (0, FE.m)(DD) : jE.C.OpenSettingsPage.includes(aD) ? (0, FE.S)(DD, yE.p.SETTINGS) : jE.C.OpenSettings.includes(aD) ? (0, FE.Q)(DD) : jE.C.OpenCharacterCustomization.includes(aD) ? (0, SE.d)() || (0, FE.S)(DD, yE.p.CUSTOMISATION, ED()) : jE.C.ShowDebugOverlay.includes(aD) && kD.d.set({
          showDebugOverlay: !kD.d.get("showDebugOverlay")
        })
      }(DD, VE)
    })), document.addEventListener("pointerup", uE, !0), document.addEventListener("click", uE, !0)), (0, vD.f)() ? (0, sD.d)(rE) : QE("save_data");
    const zE = kD.d.get("router");
    null === zE ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function DD(ED) {
        if ((0, BE.g)(ED.state.location.pathname)) return RE(), void(0, NE.loadWasmPlay)().catch((() => {}));
        const aD = ED.subscribe((cD => {
          (0, BE.g)(cD.location.pathname) && (aD(), RE(), (0, qE.d)().then((() => {
            DD(ED)
          })))
        }))
      }(zE),
      function() {
        const {
          canUseShaderPacks: DD
        } = FD.featureFlags.settings;
        var ED, cD;
        (0, uD.g)(DD) && !(0, uD.f)(DD) && (ED = jD.h.getItem(eD), cD = Date.now(), "number" !== typeof ED || cD < ED || cD - ED >= bD) && (0, sD.d)((() => {
          (async function() {
            if ("landingPage" !== kD.d.get("gameState")) return;
            const DD = await (0, VD.g)();
            if (void 0 === (null === DD || void 0 === DD ? void 0 : DD.listing)) return;
            jD.h.setItem(eD, Date.now());
            const {
              followListingUpdates: ED
            } = await Promise.all([aD.e(107), aD.e(203), aD.e(204), aD.e(201)]).then((() => aD(55468)));
            await ED(DD, DD.listing) || jD.h.removeItem(eD)
          })().catch((DD => {
            console.error("Failed to check the shader pack listing for an update", DD)
          }))
        }))
      }(), yD.shaderPackPage.prefetchHint() && (0, vD.f)() && (0, sD.d)((() => {
        (0, TD.c)() || (0, ID.d)() || (0, SD.shaderPackPresetTestUndecided)() || (0, CD.shaderPackPresetV2Undecided)() || (0, SD.shaderPackPresetTestLeftHere)() || (0, nD.e)() || ((0, uD.b)(!0), yD.shaderPackPage.loadAhead().finally((() => {
          (0, uD.b)(!1)
        })))
      }));
    const fE = function(DD) {
      const ED = function(DD) {
        return async function(ED, aD, kD, TD, vD, nD, sD) {
          let {
            retrying: ID,
            state: uD
          } = ED;
          const yD = ID ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let SD, CD = performance.now();
          nD.addEventListener("abort", (() => {
            (0, xD.b)()
          }), {
            once: !0
          });
          const {
            serverWait: FD
          } = uD, jD = function() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return TE(aD, kD, vD, nD, DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, WD.L)(TD)) {
            if (nD.aborted) return aE();
            const DD = aD instanceof wD.e || ID ? null : (0, iD.k)((0, iD.e)(aD, kD));
            let ED = await (null !== DD && void 0 !== DD ? DD : jD(!1, ID)),
              cD = null === DD ? ED : null;
            if (null !== DD && performance.now() - ED.at > kE && !nD.aborted) {
              const DD = await jD(!0);
              cD = DD, DD.result.isError() && !ED.result.isError() || (ED = DD)
            }
            const mD = await (0, fD.n)(ED, (DD => jD(!1, !1, !0, DD)), FD);
            if (null === mD) return aE();
            mD !== ED && (cD = mD), null !== cD && (null === yD || void 0 === yD || yD.markAnswer("own", cD)), ED = mD;
            const TD = ED.result;
            if (CD = ED.at, nD.aborted || QD.i.matchmakingEnded(TD.isError() ? null : ED.at), TD.isError()) {
              const DD = TD.asError();
              return console.log("Join room did not succeed, reason:", DD.message), DD.forward()
            }
            SD = TD.getValue(), XD.g.afterMatchmade(SD.endpoint)
          } else {
            QD.i.skipPlayWait(), cE(aD, kD, vD, nD, (0, xD.b)());
            const DD = vE(TD.replace("https://", "").replace("http://", ""));
            if (DD.isError()) return DD.asError().forward();
            SD = {
              endpoint: DD.getValue(),
              gameNameWithVariation: kD,
              lobbyName: aD instanceof wD.e ? aD.getLobbyName() : aD
            }
          }
          if (nD.aborted) return aE();
          console.log(`Connecting to ${SD.gameNameWithVariation} in lobby ${SD.lobbyName} on game server ${SD.endpoint}`), ND.l.Ou("matchmakeAndPlayStepCompleted", {
            step: mD.p.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, tD.k)((0, WD.L)(TD) ? yD : null), uD.loadStartMarked || (HD.b.markGameLoadStart((0, oD.f)()), uD.loadStartMarked = !0), (0, qD.s)({
            websocketUrl: SD.endpoint,
            gameNameWithVariation: SD.gameNameWithVariation,
            lobbyName: SD.lobbyName
          }), ND.l.Ou("loadingScreenState", "loadingPage:loadingGame");
          const VD = async () => {
            const DD = await async function(DD, ED, aD) {
              const cD = await (0, fD.n)(await DD(!1, !1), (ED => DD(!0, ED)), aD);
              if (null === cD) return aE();
              const mD = cD.result;
              if (!mD.isError() && !ED.aborted) {
                const {
                  endpoint: DD,
                  gameNameWithVariation: ED,
                  lobbyName: aD
                } = mD.getValue();
                (0, qD.s)({
                  websocketUrl: DD,
                  gameNameWithVariation: ED,
                  lobbyName: aD
                })
              }
              return mD
            }(((DD, ED) => jD(!1, !0, DD, ED)), nD, FD);
            return DD.isError() || (SD = DD.getValue(), CD = performance.now()), DD
          }, eD = !(0, WD.L)(TD), bD = async ED => {
            const aD = await DD({
              place: SD,
              userContext: vD,
              direct: eD,
              matchedAt: CD,
              rematch: VD
            }, ED);
            return aD.isError() && !ED.aborted && XD.g.afterAttemptFailed(SD.endpoint, aD.asError().debugResult), aD
          }, AD = () => (0, MD.k)(new URL(SD.endpoint).hostname), PD = AD() ? performance.now() : null, KD = eD ? {
            result: await bD(nD),
            blockedAt: null,
            failureChecked: !1
          } : await async function(DD, ED, aD) {
            const cD = new GD.d(aD),
              mD = new AbortController;
            let kD = null,
              TD = !1,
              vD = null;
            const nD = XD.g.checkStalledJoin(DD, mD.signal, (() => TD)).then((DD => {
              vD = DD, "blocked" === DD && (kD = performance.now(), cD.controller.abort())
            }));
            try {
              const DD = await ED(cD.signal);
              return TD = DD.isError() && void 0 !== DD.asError().debugResult.gameServerUnreachable, mD.abort(), TD && await nD, {
                result: DD,
                blockedAt: kD,
                failureChecked: "reported" === vD
              }
            } finally {
              mD.abort(), cD.unfollow()
            }
          }(SD.endpoint, bD, nD);
          let BD = null !== PD && void 0 !== PD ? PD : KD.blockedAt,
            JD = KD.result;
          const RD = () => null === BD ? null : performance.now() - BD,
            zD = JD.isError() && !0 === JD.asError().debugResult.rematch,
            lD = zD && !ID;
          let hD = null;
          if (!JD.isError() || eD || nD.aborted || zD || null !== KD.blockedAt || KD.failureChecked || (hD = await XD.g.afterJoinFailed(SD.endpoint, JD.asError().debugResult, RD())), JD.isError() && !eD && ("reroute" === hD || !nD.aborted && (lD || null !== KD.blockedAt))) {
            if (zD || (BD ??= performance.now(), ND.l.Ou("gameServerRouteSwitched")), nD.aborted) return EE(BD), aE();
            console.log("Matchmaking again"), uD.matchmadeAgain = !0;
            const DD = await VD();
            if (DD.isError()) return DD.asError().forward();
            if (nD.aborted) return EE(BD), aE();
            JD = await bD(nD), hD = null, !JD.isError() || nD.aborted || zD && !AD() || (hD = await XD.g.afterJoinFailed(SD.endpoint, JD.asError().debugResult, RD()))
          }
          if (JD.isError() && "retry" === hD && !nD.aborted && XD.g.takeAutoRetry()) {
            if (!await XD.g.waitToRetry(nD)) return aE();
            console.log("Joining through Cloudflare again"), uD.matchmadeAgain = !0;
            const DD = await VD();
            if (nD.aborted) return aE();
            if (DD.isError()) return XD.g.afterAutoRetryFailed(null), JD.asError().forward();
            if (JD = await bD(nD), JD.isError() && !nD.aborted) {
              const DD = JD.asError().debugResult;
              await XD.g.afterJoinFailed(SD.endpoint, DD, null), XD.g.afterAutoRetryFailed(DD)
            } else if (!JD.isError()) {
              var YD;
              XD.g.afterAutoRetryJoined(null !== (YD = RD()) && void 0 !== YD ? YD : 0)
            }
          }
          return JD.isError() ? (!0 === JD.asError().debugResult.ka && nD.aborted && EE(BD), JD.asError().forward()) : (XD.g.afterJoined(SD.endpoint), ND.l.Ou("joinedGame", {
            gameNameWithVariation: SD.gameNameWithVariation,
            lobbyName: SD.lobbyName
          }), (0, rD.W)(), (0, LD.i)(), cD.c.value({
            gameNameWithVariation: SD.gameNameWithVariation,
            lobbyName: SD.lobbyName
          }))
        }
      }(DD);
      return function() {
        for (var DD = arguments.length, aD = new Array(DD), cD = 0; cD < DD; cD++) aD[cD] = arguments[cD];
        const [mD, , kD, , TD, vD] = aD, nD = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new fD.d(TD, (DD => {
            ND.l.Ou("waitingForServer", DD)
          }))
        };
        return DE((DD => ED({
          retrying: DD,
          state: nD
        }, ...aD)), {
          direct: !(0, WD.L)(kD),
          quickPlay: (0, WD.L)(mD),
          updateRejoin: vD,
          review: (0, qD.m)(),
          matchmadeAgain: () => nD.matchmadeAgain
        }, TD)
      }
    }((async function(DD, ED) {
      let {
        place: aD,
        userContext: kD,
        direct: TD,
        matchedAt: vD,
        rematch: nD
      } = DD;
      const sD = TD ? 1 / 0 : vD;
      let ID;
      try {
        ID = await (0, NE.loadWasmPlay)()
      } catch (uD) {
        return console.error("The wasm client did not load:", uD), (0, qD.s)({
          websocketUrl: null
        }), cD.c.errorWithCode(String(uD), mD.p.CONNECT_TO_GAME_SERVER, {
          error: uD,
          severity: ED.aborted ? "low" : "medium",
          ka: ED.aborted
        })
      }
      return ID.playWasmGame({
        userContext: kD,
        place: aD,
        matchedAt: sD,
        rematch: nD
      }, ED)
    }));

    function lE() {
      return (0, NE.loadWasmPlay)().catch((() => {})), fE(...arguments)
    }
  },
  10334: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => CD,
      g: () => WD,
      i: () => VD,
      m: () => eD,
      o: () => jD
    });
    var cD = aD(10349),
      mD = aD(1632),
      kD = aD(44),
      TD = aD(806),
      vD = aD(1546),
      nD = aD(2438),
      sD = aD(10341),
      ID = aD(2571),
      uD = aD(1790),
      yD = aD(1762);
    const SD = 216e5,
      CD = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      FD = "gameServerRoute";

    function jD(DD, ED) {
      return DD.replace(/\/\/[^/:?]+/, `//${ED}`)
    }

    function VD(DD) {
      return new URL(DD).hostname
    }
    async function eD(DD, ED) {
      const aD = performance.now(),
        cD = await (0, vD.u)(DD, {
          cache: "no-store"
        }, ED, (async DD => {
          const ED = Math.round(performance.now() - aD);
          return {
            answer: await bD(DD),
            ms: ED
          }
        }));
      return null !== cD && void 0 !== cD ? cD : {
        answer: "none",
        ms: 0
      }
    }
    async function bD(DD) {
      if (!DD.ok) {
        const ED = await DD.text().catch((() => ""));
        return 403 === DD.status && ED === cD.c ? "ipv6Refused" : "other"
      }
      const ED = await DD.json().catch((() => null));
      return "object" === typeof ED && null !== ED && Number.isFinite(ED.version) ? "ours" : "other"
    }
    const WD = new class {
      constructor(DD) {
        this.deps = DD, this.autoRetriesLeft = 1, this.aliasFailedAt = null, this.directRttTimed = !1
      }
      hostFor(DD) {
        return (0, cD.l)(DD) && this.holdsAlias() ? (0, cD.e)(DD) : DD
      }
      async afterJoinFailed(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const mD = VD(DD);
        return (0, cD.k)(mD) ? await this.afterAliasJoinFailed(mD, ED, aD) : void 0 !== ED.gameServerUnreachable && this.checksJoinsTo(mD) && this.settle(await this.check(mD)) ? "reroute" : null
      }
      afterAttemptFailed(DD, ED) {
        let {
          joinFailure: aD
        } = ED;
        this.deps.enabled && void 0 !== aD && "refused" !== aD.at && (0, cD.l)(VD(DD)) && this.deps.report("game_server_route", `direct_join_failed:${aD.at}`, aD.code)
      }
      async afterEarlySilence(DD, ED) {
        const aD = VD(DD),
          mD = this.stored();
        if ((0, cD.k)(aD) && "cloudflare" === (null === mD || void 0 === mD ? void 0 : mD.route) && mD.until - this.deps.now() <= SD && this.deps.storage.removeItem(FD), !this.deps.enabled || !(0, cD.l)(aD)) return null;
        const kD = (0, cD.e)(aD),
          TD = this.probeHost(kD, 4e3);
        if (await this.deps.silenceSwitchOff()) return null;
        const {
          answer: vD
        } = await TD;
        return "ours" !== vD ? "none" === vD ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", ED), jD(DD, kD))
      }
      afterCarried(DD) {
        this.deps.report("game_server_route", "early_silence_carried", DD), "cloudflare" !== this.heldRoute() && this.store({
          route: "cloudflare",
          until: this.deps.now() + SD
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
      async waitToRetry(DD) {
        const ED = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(ED, DD).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(DD) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", DD)
      }
      afterAutoRetryFailed(DD) {
        if (!this.deps.enabled) return;
        if (null === DD) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: ED
        } = DD;
        void 0 === ED ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === ED.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", ED.code) : this.deps.report("game_server_route", `cf_retry_failed:${ED.at}`, ED.code)
      }
      afterMatchmade(DD) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const ED = (0, cD.k)(VD(DD));
        this.deps.report("game_server_route", ED ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(DD, ED, aD) {
        const cD = VD(DD);
        if (!this.deps.enabled || !this.checksJoinsTo(cD) || !await this.deps.seatLegs.whenSlow(ED)) return null;
        const mD = this.deps.seatLegs.answered,
          kD = await this.check(cD);
        return aD() ? this.settle(kD) ? "blocked" : "reported" : "blocked" !== kD.outcome || ED.aborted || this.deps.seatLegs.answered !== mD ? null : (this.settle(kD), "blocked")
      }
      afterAliasJoinLeft(DD) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", DD)
      }
      afterJoined(DD) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const ED = VD(DD),
          aD = (0, cD.k)(ED);
        if (!aD && !(0, cD.l)(ED)) return;
        aD && this.deps.report("game_server_route", "cf_join", 0);
        const mD = aD || this.deps.random() < .01,
          kD = this.deps.sampledPage && !this.directRttTimed;
        if (!mD && !kD) return;
        this.directRttTimed = !0;
        const TD = aD ? (0, cD.g)(ED) : ED;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(TD, "direct", "direct_failed"), mD && await this.reportRtt((0, cD.e)(TD), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(DD, ED, aD) {
        var cD;
        let {
          gameServerUnreachable: mD,
          joinFailure: kD
        } = ED;
        return void 0 === kD ? null : "refused" === kD.at ? (this.deps.report("game_server_route", "cf_join_refused", kD.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${kD.at}`, kD.code), null !== aD && this.deps.report("game_server_route", "cf_failed_since_route", aD), this.aliasFailedAt = this.deps.now(), void 0 === mD ? null : "cloudflare" === (null === (cD = this.stored()) || void 0 === cD ? void 0 : cD.route) && "ours" === (await this.probeHost(DD)).answer ? "cloudflare" === this.heldRoute() && CD.has(kD.at) ? "retry" : null : (this.deps.report("game_server_route", "cf_unreachable", 0), this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(DD) {
        return (0, cD.l)(DD) && "direct" !== this.heldRoute()
      }
      settle(DD) {
        let {
          outcome: ED,
          cfMs: aD
        } = DD;
        return this.deps.report("game_server_route", ED, aD), "blocked" === ED && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(DD) {
        const ED = this.probeHost((0, cD.e)(DD));
        if ("none" !== (await this.probeHost(DD)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: aD,
          ms: mD
        } = await ED;
        return "ours" !== aD && "ipv6Refused" !== aD ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(DD)).answer ? {
          outcome: "direct_reachable",
          cfMs: mD
        } : {
          outcome: "ipv6Refused" === aD ? "blocked_ipv6" : "blocked",
          cfMs: mD
        }
      }
      async reportRtt(DD, ED, aD) {
        const cD = "ours" === (await this.probeHost(DD)).answer ? await this.probeHost(DD) : null;
        "ours" === (null === cD || void 0 === cD ? void 0 : cD.answer) ? this.deps.report("game_server_rtt", ED, cD.ms): this.deps.report("game_server_rtt", aD, 0)
      }
      probeHost(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8e3;
        return this.deps.probe(`https://${DD}/version`, ED)
      }
      stored() {
        return function(DD) {
          if ("object" !== typeof DD || null === DD) return null;
          const {
            route: ED,
            until: aD
          } = DD;
          return "cloudflare" !== ED && "direct" !== ED || "number" !== typeof aD ? null : {
            route: ED,
            until: aD
          }
        }(this.deps.storage.getItem(FD))
      }
      heldRoute() {
        const DD = this.stored();
        return null !== DD && DD.until > this.deps.now() ? DD.route : null
      }
      store(DD) {
        this.deps.storage.setItem(FD, DD)
      }
    }({
      storage: kD.h,
      silenceSwitchOff: () => (0, yD.b)(mD.j, {
        maxAgeMs: 0,
        timeoutMs: 4e3
      }),
      probe: eD,
      report: ID.O,
      sampledPage: uD.e,
      enabled: !(0, TD.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: DD => new Promise((ED => {
        setTimeout(ED, DD)
      })),
      sleep: nD.e,
      seatLegs: sD.k
    })
  },
  42972: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => yD,
      i: () => ID,
      j: () => SD,
      n: () => uD
    });
    var cD = aD(148),
      mD = aD(1135),
      kD = aD(1260),
      TD = aD(44);
    const vD = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      nD = "playSessionGameNameWithVariation",
      sD = "wasMatchmakePlayer";

    function ID() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TD.j;
      (0, kD.i)(DD, vD)
    }

    function uD() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TD.j).setItem(sD, !0)
    }

    function yD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TD.j;
      return (0, kD.c)(DD, vD)
    }

    function SD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TD.j;
      const aD = (0, kD.c)(ED, vD),
        ID = function(DD) {
          const ED = DD.getItem(nD);
          return "string" !== typeof ED ? null : ED
        }(ED),
        uD = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TD.j).getItem(sD)
        }(ED);
      let yD;
      return yD = null !== aD && null !== ID && (0, kD.e)(ED, vD) && function(DD, ED, aD) {
          const mD = (0, cD.Gb)(DD),
            kD = (0, cD.Gb)(ED),
            TD = (0, cD.Ab)(DD),
            vD = (0, cD.Ab)(ED);
          return !(mD !== kD || !aD) || mD === kD && TD === vD
        }(ID, DD, uD) ? aD : (0, mD.e)(), (0, kD.l)(ED, vD, yD), ED.setItem(nD, DD),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TD.j).removeItem(sD)
        }(ED), yD
    }
  },
  42970: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => tD,
      g: () => KD
    });
    var cD = aD(144),
      mD = aD(140),
      kD = aD(1004),
      TD = aD(3972),
      vD = aD(436),
      nD = aD(2513),
      sD = aD(148),
      ID = aD(453),
      uD = aD(2606),
      yD = aD(1669),
      SD = aD(7680),
      CD = aD(104),
      FD = aD(806),
      jD = aD(2478),
      VD = aD(759),
      eD = aD(42972),
      bD = aD(44),
      WD = aD(1254),
      wD = aD(2250),
      MD = aD(1011),
      AD = aD(42564),
      PD = aD(1815),
      ND = aD(7280),
      GD = aD(2333);

    function tD() {
      var DD, ED;
      return [...null !== (DD = navigator.languages) && void 0 !== DD ? DD : [null !== (ED = navigator.language) && void 0 !== ED ? ED : "none"], "en-gb"]
    }

    function KD(DD, ED, aD, KD, HD) {
      const QD = (0, cD.k)(ED) ? (0, cD.r)(ED) : null,
        rD = DD.isLoggedIn() && void 0 !== (0, mD.b)(kD.k, FD.siteUsed) ? (0, MD.g)() : null,
        {
          review: qD
        } = (0, PD.e)(),
        BD = {
          cookies: (0, jD.getAllCookiesForGameNameWithVariation)(ED),
          isMobile: (0, CD.isMobile)(),
          isUsingCustomGameTexturePack: null !== QD && HD(QD),
          generalCookies: {
            joinDiscord: !!bD.h.getItem("DiscordPressed"),
            newGo: SD.e,
            ...(0, wD.g)(DD.getMetricsCookies()),
            trafficCode: KD,
            compliance: CD.compliance,
            [TD.b]: String(!(0, ND.b)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, CD.getBrowserName)(),
            version: (0, CD.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, CD.getPlatformType)(),
            deviceType: (0, VD.d)()
          },
          isLoggedIn: DD.isLoggedIn(),
          lobbyName: aD,
          languages: tD(),
          version: vD.d,
          siteUsed: FD.siteUsed,
          subsiteUsed: FD.subsiteUsed,
          playSessionId: (0, eD.j)(ED),
          visitSessionId: (0, WD.j)(),
          clientReason: uD.o.reason,
          budgetBasis: (0, AD.h)(),
          utcOffsetMinutes: (0, nD.i)(),
          inputClass: (0, GD.c)(),
          ...null !== yD.m && {
            diagClaim: yD.m.claimId
          },
          ...null !== rD && {
            webGpuLoss: rD
          },
          ...null !== qD && {
            review: qD
          }
        };
      return null !== QD && (0, sD.xc)(QD) ? (BD.lobbyName = (0, cD.g)(QD, (0, cD.q)(ED), aD), {
        roomName: `classic_${ID.g}`,
        joinOptions: BD
      }) : {
        roomName: ED,
        joinOptions: BD
      }
    }
  },
  43006: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD
    });
    var cD = aD(1665);

    function mD(DD) {
      const ED = Math.round(performance.now());
      if ("finish" === DD.step) {
        const {
          tookMs: aD,
          ...mD
        } = DD;
        (0, cD.logClientMeasurement)("wasm_load_ahead", {
          ms: ED,
          took: Math.round(aD)
        }, mD)
      } else(0, cD.logClientMeasurement)("wasm_load_ahead", {
        ms: ED
      }, DD)
    }
  },
  10349: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD,
      e: () => mD,
      g: () => kD,
      k: () => TD,
      l: () => vD
    });
    const cD = "cf-";

    function mD(DD) {
      return `${cD}${DD}`
    }

    function kD(DD) {
      return DD.slice(cD.length)
    }

    function TD(DD) {
      return DD.startsWith(mD("game-server-"))
    }

    function vD(DD) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(DD)
    }
    const nD = "ipv6_unsupported"
  },
  42990: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD
    });
    var cD = aD(128);

    function mD(DD) {
      var ED, aD;
      return null !== (ED = null === (aD = (0, cD.p)(DD)) || void 0 === aD ? void 0 : aD.defaultListedVariation) && void 0 !== ED ? ED : DD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);