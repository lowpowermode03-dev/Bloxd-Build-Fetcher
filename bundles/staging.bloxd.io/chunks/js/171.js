export const id = 171;
export const ids = [171];
export const modules = {
  11329: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK,
      e: () => rK
    });
    var pK = iK(1809),
      aK = iK(96);
    const AK = "AW-16469618203",
      XK = !(0, aK.isMobileApp)() && !pK.d;

    function VK() {
      XK && window.gtag("config", AK)
    }

    function rK() {
      XK && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${AK}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  42693: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK,
      c: () => XK,
      g: () => VK
    });
    let pK = !1;
    const aK = [];

    function AK() {
      return pK
    }

    function XK(KK) {
      if (pK === KK) return !1;
      pK = KK;
      for (const wK of aK) wK();
      return !0
    }

    function VK(KK) {
      aK.push(KK)
    }
  },
  42674: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK,
      e: () => AK
    });
    var pK = iK(42679);
    let aK = 0;

    function AK(KK) {
      aK++;
      const wK = (0, pK.e)(),
        iK = () => {
          wK(), aK--
        };
      return KK.then(iK, iK), KK
    }

    function XK() {
      return aK > 0
    }
  },
  42653: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      e: () => AK
    });
    const pK = 2;

    function aK(KK) {
      var wK;
      return !0 !== (null === KK || void 0 === KK ? void 0 : KK.saveData) && !/2g$/.test(null !== (wK = null === KK || void 0 === KK ? void 0 : KK.effectiveType) && void 0 !== wK ? wK : "")
    }

    function AK() {
      return aK(navigator.connection)
    }

    function XK(KK) {
      return function(KK, wK, iK) {
        return void 0 !== KK && aK(KK) && "cellular" !== KK.type && (iK || void 0 !== wK && wK > 0 && wK <= pK)
      }(navigator.connection, navigator.hardwareConcurrency, KK)
    }
  },
  42644: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      loadCharacterCustomisationUI: () => Zw,
      loadCharacterPreview: () => xw,
      loadGameAheadOfCode: () => Fw,
      matchmakeAndPlay: () => mw,
      matchmakeForAhead: () => Xw,
      setUpGame: () => yw
    });
    var pK = iK(1536),
      aK = iK(414),
      AK = iK(26),
      XK = iK(7927),
      VK = iK(42653),
      rK = iK(956),
      QK = iK(2175),
      WK = iK(6465),
      UK = iK(6452),
      vK = iK(42657),
      sK = iK(6438),
      jK = iK(6471);
    var tK = iK(96),
      RK = iK(36),
      cK = iK(11239);
    const PK = "shaderPackListingCheckedAt",
      uK = 36e5;
    var YK = iK(430),
      qK = iK(714),
      gK = iK(10422),
      IK = iK(710),
      LK = iK(42688),
      HK = iK(29),
      hK = iK(1517),
      NK = iK(2544),
      bK = iK(2288),
      CK = iK(2616),
      DK = iK(6660),
      JK = iK(1777),
      MK = iK(1787),
      OK = iK(2018),
      dK = iK(1505),
      fK = iK(42662),
      eK = iK(10407),
      oK = iK(2440),
      FK = iK(11329),
      ZK = iK(7119),
      xK = iK(13985),
      yK = iK(42674),
      zK = iK(13988),
      SK = iK(866),
      mK = iK(1774),
      TK = iK(13976),
      GK = iK(1736),
      EK = iK(2509);
    const kK = {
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
      lK = new Set([...eK.d, "seat_timeout"]);

    function nK(KK, wK) {
      if (!KK.isError() || wK.direct || wK.review) return null;
      const {
        code: iK,
        debugResult: pK
      } = KK.asError(), {
        VK: AK,
        gameRefused: XK,
        rematch: VK,
        gameServerUnreachable: rK,
        joinFailure: QK,
        error: WK
      } = pK;
      return !0 === AK || !0 === XK || !0 === VK ? null : iK === aK.m.REQUEST_TO_MATCHMAKING ? (0, EK.d)(WK) && !wK.updateRejoin && !0 !== pK.serverWaitEnded ? "matchmake" : null : iK !== aK.m.CONNECT_TO_GAME_SERVER || void 0 === QK ? null : "refused" === QK.at ? QK.code === SK.e.lobbyIsFull.code && wK.quickPlay ? "place_gone" : null : void 0 !== rK && lK.has(QK.at) ? "timedOut" === rK ? "timeout" : "network" : null
    }
    const BK = {
      readFlag: () => (0, GK.p)(mK.g, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: eK.g,
      reportFailure: TK.h,
      reportOutcome: NK.x,
      now: () => performance.now()
    };
    async function Kw(KK, wK, iK) {
      var pK;
      let aK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : BK;
      const AK = await KK(!1),
        XK = nK(AK, wK);
      if (null === XK || !0 === (null === (pK = wK.matchmadeAgain) || void 0 === pK ? void 0 : pK.call(wK))) return AK;
      aK.reportFailure(AK);
      const VK = aK.now();
      if (!await async function(KK, wK, iK, pK) {
          const {
            route: aK
          } = iK;
          if (wK.aborted || iK.pageHidden() || aK.holdsAlias() || aK.aliasFailurePending() || !aK.hasAutoRetry()) return !1;
          let AK = await iK.readFlag();
          if (!1 === AK || wK.aborted) return !1;
          if (!await aK.waitToRetry(wK) || iK.pageHidden()) return !1;
          if (null === AK) {
            if (AK = await iK.readFlag(), wK.aborted) return !1;
            null === AK && iK.reportOutcome(kK[KK].unreadable, iK.now() - pK)
          }
          return !0 === AK && !iK.pageHidden() && aK.takeAutoRetry()
        }(XK, iK, aK, VK)) return AK;
      console.log(`Joining again after a ${XK} failure`);
      const rK = await KK(!0);
      return iK.aborted ? rK.isError() ? AK : rK : rK.isError() && !(0, TK.d)(rK.asError().debugResult) ? rK : (aK.reportOutcome(rK.isError() ? kK[XK].failed : kK[XK].ok, aK.now() - VK), rK.isError() && function(KK, wK) {
        return null !== nK(KK, {
          ...wK,
          updateRejoin: !1
        }) || !0 === KK.asError().debugResult.rematch
      }(rK, wK) ? AK : rK)
    }

    function ww(KK) {
      null !== KK && eK.g.afterAliasJoinLeft(performance.now() - KK)
    }

    function iw() {
      return pK.c.errorWithCode("Left the game while it loaded", aK.m.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        VK: !0
      })
    }

    function pw(KK, wK, iK, pK, aK) {
      const AK = aw(KK);
      !(0, YK.K)(AK) && (0, ZK.m)() && OK.e.getLobbyKnownPlayers(iK, wK, AK).then((KK => {
        !0 !== (null === pK || void 0 === pK ? void 0 : pK.aborted) && (0, ZK.n)(KK.knownPlayers, aK)
      })).catch((KK => {
        console.warn("Couldn't read the lobby's friends and network players", KK), !0 !== (null === pK || void 0 === pK ? void 0 : pK.aborted) && (0, ZK.n)([], aK)
      }))
    }

    function aw(KK) {
      return KK instanceof qK.e ? KK.getLobbyName() : KK
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const Aw = 1e4;

    function Xw(KK, wK, iK, AK) {
      let XK = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        VK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : XK,
        rK = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        QK = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, bK.k)();
      const WK = performance.now();
      return (0, yK.e)(async function(KK, wK, iK, AK) {
        let XK = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          VK = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          rK = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          QK = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, YK.K)(KK) && !(KK instanceof qK.e) && KK.length > IK.G) return console.error("Invalid lobby ID:", KK), pK.c.errorWithCode("This lobby link's name is too long. Ask for a new link.", aK.m.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let WK = (0, ZK.e)(XK);
        const UK = () => {
          (0, ZK.i)(WK) && (0, ZK.e)(VK)
        };
        rK && pw(KK, wK, iK, AK, WK);
        return await OK.e.matchmakePlayer(iK, KK, wK, (0, fK.c)(), QK, (0, MK.m)()).then((aK => {
          if (!1 === aK.succeeded) return UK(), (0, zK.d)(aK.failReason, aK.retryAfterMs);
          const {
            gameServerHost: XK,
            lobbyName: VK,
            gameNameWithVariation: QK
          } = aK, vK = aw(KK);
          if (void 0 !== aK.knownPlayers || (0, YK.K)(vK)) {
            var sK;
            (0, ZK.n)(null !== (sK = aK.knownPlayers) && void 0 !== sK ? sK : [], WK)
          } else {
            ((0, IK.eb)(vK) !== (0, IK.eb)(VK) || !(0, IK.w)(VK) && (0, LK.e)(QK) !== (0, LK.e)(wK)) && !0 !== (null === AK || void 0 === AK ? void 0 : AK.aborted) && (0, ZK.i)(WK) ? (WK = (0, ZK.e)(), pw(VK, QK, iK, AK, WK)) : !rK && !0 !== (null === AK || void 0 === AK ? void 0 : AK.aborted) && (0, ZK.i)(WK) && pw(KK, wK, iK, AK, WK)
          }
          const jK = Vw(eK.g.hostFor(XK));
          return jK.isError() ? (UK(), jK.asError().forward()) : pK.c.value({
            endpoint: jK.getValue(),
            gameNameWithVariation: QK,
            lobbyName: VK
          })
        })).catch((KK => (console.error("Bad response from the matchmaking server:", KK), UK(), (0, zK.f)(KK))))
      }(KK, wK, iK, AK, VK, XK, rK, QK).then((KK => ({
        result: KK,
        at: performance.now(),
        askedAt: WK
      }))))
    }

    function Vw(KK) {
      const wK = dK.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(KK);
      return wK.isError() ? pK.c.errorWithCode(wK.asError().message, aK.m.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : pK.c.value(wK.getValue())
    }
    window.leaveGame = () => {
      (0, MK.p)("/")
    };
    var rw = iK(2765),
      Qw = iK(2309),
      Ww = iK(6006);

    function Uw(KK) {
      const wK = document.activeElement;
      "click" === KK.type && 0 === KK.detail || (0, Qw.q)(KK) || "inGame" !== AK.e.get("gameState") || wK instanceof HTMLElement && wK.matches("button, [role=button], [role=switch], [role=checkbox]") && !wK.matches("[aria-haspopup], [role=dialog] *, .GenericPopup *, .CodeEditorBg *") && setTimeout((() => {
        var KK;
        if (document.activeElement !== wK) return;
        const iK = wK.closest(".GameBackgroundScreen");
        if (null === iK) return void wK.blur();
        const pK = null !== (KK = (0, Ww.g)(wK, "y", iK)) && void 0 !== KK ? KK : iK,
          aK = pK.hasAttribute("tabindex");
        aK || (pK.tabIndex = -1), pK.style.outline = "none";
        const AK = KK => {
          " " === KK.key && KK.target === pK && KK.preventDefault()
        };
        pK.addEventListener("keydown", AK), pK.focus({
          preventScroll: !0
        });
        document.addEventListener("mousedown", (() => {
          aK || pK.removeAttribute("tabindex"), pK.style.outline = "", pK.removeEventListener("keydown", AK)
        }), {
          capture: !0,
          once: !0
        })
      }), 0)
    }
    var vw = iK(438),
      sw = iK(42693),
      jw = iK(7609),
      tw = iK(2190),
      Rw = iK(2722);

    function Pw() {
      return !1 !== rw.e.get("canCustomiseChar")
    }
    let uw = !1;
    var Yw = iK(7934),
      qw = iK(1538),
      gw = iK(896),
      Iw = iK(42700),
      Lw = iK(1678),
      Hw = iK(7177),
      hw = iK(13959);
    let Nw = !1;

    function bw() {
      return {
        joinStarted: XK.d,
        language: qw.g.get().getCurrentLanguageCode()
      }
    }

    function Cw() {
      return new Promise((KK => {
        (0, Yw.k)(KK)
      }))
    }

    function Dw() {
      (0, XK.d)() || (0, hw.loadWasmPlayAhead)().catch((KK => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", KK)
      }))
    }

    function Jw(KK) {
      (0, Hw.c)(), Nw || (0, Iw.b)({
        step: "skip",
        reason: KK
      })
    }

    function Mw() {
      (0, XK.d)() ? Jw("join_first"): (0, hw.importClientLoad)().then((async KK => {
        if ((0, XK.d)()) return void Jw("join_first");
        Nw = !0, (0, Lw.h)("prefetch");
        const wK = KK.startLoadAheadOfJoin(bw());
        (0, gw.f)((() => {
          (0, XK.d)() || KK.probeWebgl2AheadOfJoin()
        })), await wK, (0, Hw.c)(), (0, gw.f)(Dw)
      }), (KK => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", KK), Jw("chunk_failed")
      }))
    }
    var Ow = iK(1143),
      dw = iK(1238),
      fw = iK(1403);

    function ew() {
      fw.userContextManager.getCurrentUserContext().then((KK => {
        KK.markTrafficCodeWanted()
      }), (() => {}))
    }
    let ow = null;

    function Fw(KK, wK) {
      (ow ??= (0, GK.p)(mK.J).then((KK => !0 === KK), (() => !1)), ow).then((async iK => {
        if (!iK || !wK()) return;
        const pK = await (0, hw.loadWasmPlay)();
        wK() && pK.loadGameAheadOfCode(KK, wK)
      })).catch((() => {}))
    }

    function Zw() {
      return Promise.all([iK.e(273), iK.e(279)]).then((() => iK(55192)))
    }

    function xw() {
      return iK.e(273).then((() => iK(55198)))
    }
    async function yw() {
      return await async function() {
        if ((0, Yw.d)()) {
          if ((0, VK.e)()) try {
            await (0, Yw.i)("wasm loads ahead");
            const KK = await (0, hw.importClientLoad)();
            Nw = !0, (0, Lw.h)("prefetch"), await Promise.race([KK.startLoadAheadOfJoin(bw()), Cw()]), await (0, Yw.i)("wasm previews");
            const {
              pagePreviews: wK
            } = await Promise.all([iK.e(227), iK.e(106), iK.e(122), iK.e(308), iK.e(152), iK.e(291), iK.e(123), iK.e(316), iK.e(312), iK.e(113), iK.e(290), iK.e(60), iK.e(205), iK.e(349), iK.e(311), iK.e(85)]).then((() => iK(55223)));
            wK().prefetch((0, Yw.d)() ? Yw.i : void 0)
          } catch (KK) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", KK)
          }
          await Cw()
        }
      }(), (0, hw.loadWasmPreviews)()
    }
    uw || (uw = !0, document.addEventListener("keydown", (KK => {
      ! function(KK, wK) {
        if (!AK.e.get("isKeydownEnabled") || KK.repeat || (0, jw.b)(KK)) return;
        if ("Escape" !== KK.key && (0, jw.c)(KK.target)) return;
        const iK = KK.code;
        "Escape" === KK.key ? (0, tw.j)(KK) : Rw.A.OpenSettingsPage.includes(iK) ? (0, tw.T)(KK, vw.q.SETTINGS) : Rw.A.OpenSettings.includes(iK) ? (0, tw.Q)(KK) : Rw.A.OpenCharacterCustomization.includes(iK) ? (0, sw.b)() || (0, tw.T)(KK, vw.q.CUSTOMISATION, wK()) : Rw.A.ShowDebugOverlay.includes(iK) && AK.e.set({
          showDebugOverlay: !AK.e.get("showDebugOverlay")
        })
      }(KK, Pw)
    })), document.addEventListener("pointerup", Uw, !0), document.addEventListener("click", Uw, !0)), (0, VK.e)() ? (0, QK.d)(Mw) : Jw("save_data");
    const zw = AK.e.get("router");
    null === zw ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function KK(wK) {
        if ((0, dw.f)(wK.state.location.pathname)) return ew(), void(0, hw.loadWasmPlay)().catch((() => {}));
        const iK = wK.subscribe((pK => {
          (0, dw.f)(pK.location.pathname) && (iK(), ew(), (0, Ow.i)().then((() => {
            KK(wK)
          })))
        }))
      }(zw),
      function() {
        const {
          canUseShaderPacks: KK
        } = tK.featureFlags.settings;
        var wK, pK;
        (0, UK.i)(KK) && !(0, UK.h)(KK) && (wK = RK.f.getItem(PK), pK = Date.now(), "number" !== typeof wK || pK < wK || pK - wK >= uK) && (0, QK.d)((() => {
          (async function() {
            if ("landingPage" !== AK.e.get("gameState")) return;
            const KK = await (0, cK.g)();
            if (void 0 === (null === KK || void 0 === KK ? void 0 : KK.listing)) return;
            RK.f.setItem(PK, Date.now());
            const {
              followListingUpdates: wK
            } = await Promise.all([iK.e(106), iK.e(202), iK.e(203), iK.e(200)]).then((() => iK(55216)));
            await wK(KK, KK.listing) || RK.f.removeItem(PK)
          })().catch((KK => {
            console.error("Failed to check the shader pack listing for an update", KK)
          }))
        }))
      }(), vK.shaderPackPage.prefetchHint() && (0, VK.e)() && (0, QK.d)((() => {
        (0, XK.d)() || (0, WK.e)() || (0, sK.shaderPackPresetTestUndecided)() || (0, jK.shaderPackPresetV2Undecided)() || (0, sK.shaderPackPresetTestLeftHere)() || (0, rK.c)() || ((0, UK.d)(!0), vK.shaderPackPage.loadAhead().finally((() => {
          (0, UK.d)(!1)
        })))
      }));
    const Sw = function(KK) {
      const wK = function(KK) {
        return async function(wK, iK, AK, XK, VK, rK, QK) {
          let {
            retrying: WK,
            state: UK
          } = wK;
          const vK = WK ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let sK, jK = performance.now();
          rK.addEventListener("abort", (() => {
            (0, ZK.e)()
          }), {
            once: !0
          });
          const {
            serverWait: tK
          } = UK, RK = function() {
            let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return Xw(iK, AK, VK, rK, KK, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, YK.K)(XK)) {
            if (rK.aborted) return iw();
            const KK = iK instanceof qK.e || WK ? null : (0, xK.l)((0, xK.d)(iK, AK));
            let wK = await (null !== KK && void 0 !== KK ? KK : RK(!1, WK)),
              pK = null === KK ? wK : null;
            if (null !== KK && performance.now() - wK.at > Aw && !rK.aborted) {
              const KK = await RK(!0);
              pK = KK, KK.result.isError() && !wK.result.isError() || (wK = KK)
            }
            const aK = await (0, zK.i)(wK, (KK => RK(!1, !1, !0, KK)), tK);
            if (null === aK) return iw();
            aK !== wK && (pK = aK), null !== pK && (null === vK || void 0 === vK || vK.markAnswer("own", pK)), wK = aK;
            const XK = wK.result;
            if (jK = wK.at, rK.aborted || DK.f.matchmakingEnded(XK.isError() ? null : wK.at), XK.isError()) {
              const KK = XK.asError();
              return console.log("Join room did not succeed, reason:", KK.message), KK.forward()
            }
            sK = XK.getValue(), eK.g.afterMatchmade(sK.endpoint)
          } else {
            DK.f.skipPlayWait(), pw(iK, AK, VK, rK, (0, ZK.e)());
            const KK = Vw(XK.replace("https://", "").replace("http://", ""));
            if (KK.isError()) return KK.asError().forward();
            sK = {
              endpoint: KK.getValue(),
              gameNameWithVariation: AK,
              lobbyName: iK instanceof qK.e ? iK.getLobbyName() : iK
            }
          }
          if (rK.aborted) return iw();
          console.log(`Connecting to ${sK.gameNameWithVariation} in lobby ${sK.lobbyName} on game server ${sK.endpoint}`), HK.m.OU("matchmakeAndPlayStepCompleted", {
            step: aK.m.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, NK.n)((0, YK.K)(XK) ? vK : null), UK.loadStartMarked || (CK.c.markGameLoadStart((0, oK.f)()), UK.loadStartMarked = !0), (0, MK.x)({
            websocketUrl: sK.endpoint,
            gameNameWithVariation: sK.gameNameWithVariation,
            lobbyName: sK.lobbyName
          }), HK.m.OU("loadingScreenState", "loadingPage:loadingGame");
          const cK = async () => {
            const KK = await async function(KK, wK, iK) {
              const pK = await (0, zK.i)(await KK(!1, !1), (wK => KK(!0, wK)), iK);
              if (null === pK) return iw();
              const aK = pK.result;
              if (!aK.isError() && !wK.aborted) {
                const {
                  endpoint: KK,
                  gameNameWithVariation: wK,
                  lobbyName: iK
                } = aK.getValue();
                (0, MK.x)({
                  websocketUrl: KK,
                  gameNameWithVariation: wK,
                  lobbyName: iK
                })
              }
              return aK
            }(((KK, wK) => RK(!1, !0, KK, wK)), rK, tK);
            return KK.isError() || (sK = KK.getValue(), jK = performance.now()), KK
          }, PK = !(0, YK.K)(XK), uK = async wK => {
            const iK = await KK({
              place: sK,
              userContext: VK,
              direct: PK,
              matchedAt: jK,
              rematch: cK
            }, wK);
            return iK.isError() && !wK.aborted && eK.g.afterAttemptFailed(sK.endpoint, iK.asError().debugResult), iK
          }, IK = () => (0, gK.j)(new URL(sK.endpoint).hostname), LK = IK() ? performance.now() : null, bK = PK ? {
            result: await uK(rK),
            blockedAt: null,
            failureChecked: !1
          } : await async function(KK, wK, iK) {
            const pK = new hK.e(iK),
              aK = new AbortController;
            let AK = null,
              XK = !1,
              VK = null;
            const rK = eK.g.checkStalledJoin(KK, aK.signal, (() => XK)).then((KK => {
              VK = KK, "blocked" === KK && (AK = performance.now(), pK.controller.abort())
            }));
            try {
              const KK = await wK(pK.signal);
              return XK = KK.isError() && void 0 !== KK.asError().debugResult.gameServerUnreachable, aK.abort(), XK && await rK, {
                result: KK,
                blockedAt: AK,
                failureChecked: "reported" === VK
              }
            } finally {
              aK.abort(), pK.unfollow()
            }
          }(sK.endpoint, uK, rK);
          let OK = null !== LK && void 0 !== LK ? LK : bK.blockedAt,
            dK = bK.result;
          const fK = () => null === OK ? null : performance.now() - OK,
            yK = dK.isError() && !0 === dK.asError().debugResult.rematch,
            SK = yK && !WK;
          let mK = null;
          if (!dK.isError() || PK || rK.aborted || yK || null !== bK.blockedAt || bK.failureChecked || (mK = await eK.g.afterJoinFailed(sK.endpoint, dK.asError().debugResult, fK())), dK.isError() && !PK && ("reroute" === mK || !rK.aborted && (SK || null !== bK.blockedAt))) {
            if (yK || (OK ??= performance.now(), HK.m.OU("gameServerRouteSwitched")), rK.aborted) return ww(OK), iw();
            console.log("Matchmaking again"), UK.matchmadeAgain = !0;
            const KK = await cK();
            if (KK.isError()) return KK.asError().forward();
            if (rK.aborted) return ww(OK), iw();
            dK = await uK(rK), mK = null, !dK.isError() || rK.aborted || yK && !IK() || (mK = await eK.g.afterJoinFailed(sK.endpoint, dK.asError().debugResult, fK()))
          }
          if (dK.isError() && "retry" === mK && !rK.aborted && eK.g.takeAutoRetry()) {
            if (!await eK.g.waitToRetry(rK)) return iw();
            console.log("Joining through Cloudflare again"), UK.matchmadeAgain = !0;
            const KK = await cK();
            if (rK.aborted) return iw();
            if (KK.isError()) return eK.g.afterAutoRetryFailed(null), dK.asError().forward();
            if (dK = await uK(rK), dK.isError() && !rK.aborted) {
              const KK = dK.asError().debugResult;
              await eK.g.afterJoinFailed(sK.endpoint, KK, null), eK.g.afterAutoRetryFailed(KK)
            } else if (!dK.isError()) {
              var TK;
              eK.g.afterAutoRetryJoined(null !== (TK = fK()) && void 0 !== TK ? TK : 0)
            }
          }
          return dK.isError() ? (!0 === dK.asError().debugResult.VK && rK.aborted && ww(OK), dK.asError().forward()) : (eK.g.afterJoined(sK.endpoint), HK.m.OU("joinedGame", {
            gameNameWithVariation: sK.gameNameWithVariation,
            lobbyName: sK.lobbyName
          }), (0, JK.cb)(), (0, FK.e)(), pK.c.value({
            gameNameWithVariation: sK.gameNameWithVariation,
            lobbyName: sK.lobbyName
          }))
        }
      }(KK);
      return function() {
        for (var KK = arguments.length, iK = new Array(KK), pK = 0; pK < KK; pK++) iK[pK] = arguments[pK];
        const [aK, , AK, , XK, VK] = iK, rK = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new zK.b(XK, (KK => {
            HK.m.OU("waitingForServer", KK)
          }))
        };
        return Kw((KK => wK({
          retrying: KK,
          state: rK
        }, ...iK)), {
          direct: !(0, YK.K)(AK),
          quickPlay: (0, YK.K)(aK),
          updateRejoin: VK,
          review: (0, MK.m)(),
          matchmadeAgain: () => rK.matchmadeAgain
        }, XK)
      }
    }((async function(KK, wK) {
      let {
        place: iK,
        userContext: AK,
        direct: XK,
        matchedAt: VK,
        rematch: rK
      } = KK;
      const QK = XK ? 1 / 0 : VK;
      let WK;
      try {
        WK = await (0, hw.loadWasmPlay)()
      } catch (UK) {
        return console.error("The wasm client did not load:", UK), (0, MK.x)({
          websocketUrl: null
        }), pK.c.errorWithCode(String(UK), aK.m.CONNECT_TO_GAME_SERVER, {
          error: UK,
          severity: wK.aborted ? "low" : "medium",
          VK: wK.aborted
        })
      }
      return WK.playWasmGame({
        userContext: AK,
        place: iK,
        matchedAt: QK,
        rematch: rK
      }, wK)
    }));

    function mw() {
      return (0, hw.loadWasmPlay)().catch((() => {})), Sw(...arguments)
    }
  },
  10407: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => jK,
      g: () => YK,
      h: () => cK,
      j: () => PK,
      k: () => RK
    });
    var pK = iK(10422),
      aK = iK(1774),
      AK = iK(36),
      XK = iK(775),
      VK = iK(1517),
      rK = iK(2434),
      QK = iK(10413),
      WK = iK(2544),
      UK = iK(1756),
      vK = iK(1736);
    const sK = 216e5,
      jK = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      tK = "gameServerRoute";

    function RK(KK, wK) {
      return KK.replace(/\/\/[^/:?]+/, `//${wK}`)
    }

    function cK(KK) {
      return new URL(KK).hostname
    }
    async function PK(KK, wK) {
      const iK = performance.now(),
        pK = await (0, VK.p)(KK, {
          cache: "no-store"
        }, wK, (async KK => {
          const wK = Math.round(performance.now() - iK);
          return {
            answer: await uK(KK),
            ms: wK
          }
        }));
      return null !== pK && void 0 !== pK ? pK : {
        answer: "none",
        ms: 0
      }
    }
    async function uK(KK) {
      if (!KK.ok) {
        const wK = await KK.text().catch((() => ""));
        return 403 === KK.status && wK === pK.e ? "ipv6Refused" : "other"
      }
      const wK = await KK.json().catch((() => null));
      return "object" === typeof wK && null !== wK && Number.isFinite(wK.version) ? "ours" : "other"
    }
    const YK = new class {
      constructor(KK) {
        this.deps = KK, this.autoRetriesLeft = 1, this.aliasFailedAt = null, this.directRttTimed = !1
      }
      hostFor(KK) {
        return (0, pK.m)(KK) && this.holdsAlias() ? (0, pK.f)(KK) : KK
      }
      async afterJoinFailed(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const aK = cK(KK);
        return (0, pK.j)(aK) ? await this.afterAliasJoinFailed(aK, wK, iK) : void 0 !== wK.gameServerUnreachable && this.checksJoinsTo(aK) && this.settle(await this.check(aK)) ? "reroute" : null
      }
      afterAttemptFailed(KK, wK) {
        let {
          joinFailure: iK
        } = wK;
        this.deps.enabled && void 0 !== iK && "refused" !== iK.at && (0, pK.m)(cK(KK)) && this.deps.report("game_server_route", `direct_join_failed:${iK.at}`, iK.code)
      }
      async afterEarlySilence(KK, wK) {
        const iK = cK(KK),
          aK = this.stored();
        if ((0, pK.j)(iK) && "cloudflare" === (null === aK || void 0 === aK ? void 0 : aK.route) && aK.until - this.deps.now() <= sK && this.deps.storage.removeItem(tK), !this.deps.enabled || !(0, pK.m)(iK)) return null;
        const AK = (0, pK.f)(iK),
          XK = this.probeHost(AK, 4e3);
        if (await this.deps.silenceSwitchOff()) return null;
        const {
          answer: VK
        } = await XK;
        return "ours" !== VK ? "none" === VK ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", wK), RK(KK, AK))
      }
      afterCarried(KK) {
        this.deps.report("game_server_route", "early_silence_carried", KK), "cloudflare" !== this.heldRoute() && this.store({
          route: "cloudflare",
          until: this.deps.now() + sK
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
      async waitToRetry(KK) {
        const wK = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(wK, KK).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(KK) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", KK)
      }
      afterAutoRetryFailed(KK) {
        if (!this.deps.enabled) return;
        if (null === KK) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: wK
        } = KK;
        void 0 === wK ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === wK.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", wK.code) : this.deps.report("game_server_route", `cf_retry_failed:${wK.at}`, wK.code)
      }
      afterMatchmade(KK) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const wK = (0, pK.j)(cK(KK));
        this.deps.report("game_server_route", wK ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(KK, wK, iK) {
        const pK = cK(KK);
        if (!this.deps.enabled || !this.checksJoinsTo(pK) || !await this.deps.seatLegs.whenSlow(wK)) return null;
        const aK = this.deps.seatLegs.answered,
          AK = await this.check(pK);
        return iK() ? this.settle(AK) ? "blocked" : "reported" : "blocked" !== AK.outcome || wK.aborted || this.deps.seatLegs.answered !== aK ? null : (this.settle(AK), "blocked")
      }
      afterAliasJoinLeft(KK) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", KK)
      }
      afterJoined(KK) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const wK = cK(KK),
          iK = (0, pK.j)(wK);
        if (!iK && !(0, pK.m)(wK)) return;
        iK && this.deps.report("game_server_route", "cf_join", 0);
        const aK = iK || this.deps.random() < .01,
          AK = this.deps.sampledPage && !this.directRttTimed;
        if (!aK && !AK) return;
        this.directRttTimed = !0;
        const XK = iK ? (0, pK.g)(wK) : wK;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(XK, "direct", "direct_failed"), aK && await this.reportRtt((0, pK.f)(XK), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(KK, wK, iK) {
        var pK;
        let {
          gameServerUnreachable: aK,
          joinFailure: AK
        } = wK;
        return void 0 === AK ? null : "refused" === AK.at ? (this.deps.report("game_server_route", "cf_join_refused", AK.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${AK.at}`, AK.code), null !== iK && this.deps.report("game_server_route", "cf_failed_since_route", iK), this.aliasFailedAt = this.deps.now(), void 0 === aK ? null : "cloudflare" === (null === (pK = this.stored()) || void 0 === pK ? void 0 : pK.route) && "ours" === (await this.probeHost(KK)).answer ? "cloudflare" === this.heldRoute() && jK.has(AK.at) ? "retry" : null : (this.deps.report("game_server_route", "cf_unreachable", 0), this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(KK) {
        return (0, pK.m)(KK) && "direct" !== this.heldRoute()
      }
      settle(KK) {
        let {
          outcome: wK,
          cfMs: iK
        } = KK;
        return this.deps.report("game_server_route", wK, iK), "blocked" === wK && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(KK) {
        const wK = this.probeHost((0, pK.f)(KK));
        if ("none" !== (await this.probeHost(KK)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: iK,
          ms: aK
        } = await wK;
        return "ours" !== iK && "ipv6Refused" !== iK ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(KK)).answer ? {
          outcome: "direct_reachable",
          cfMs: aK
        } : {
          outcome: "ipv6Refused" === iK ? "blocked_ipv6" : "blocked",
          cfMs: aK
        }
      }
      async reportRtt(KK, wK, iK) {
        const pK = "ours" === (await this.probeHost(KK)).answer ? await this.probeHost(KK) : null;
        "ours" === (null === pK || void 0 === pK ? void 0 : pK.answer) ? this.deps.report("game_server_rtt", wK, pK.ms): this.deps.report("game_server_rtt", iK, 0)
      }
      probeHost(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8e3;
        return this.deps.probe(`https://${KK}/version`, wK)
      }
      stored() {
        return function(KK) {
          if ("object" !== typeof KK || null === KK) return null;
          const {
            route: wK,
            until: iK
          } = KK;
          return "cloudflare" !== wK && "direct" !== wK || "number" !== typeof iK ? null : {
            route: wK,
            until: iK
          }
        }(this.deps.storage.getItem(tK))
      }
      heldRoute() {
        const KK = this.stored();
        return null !== KK && KK.until > this.deps.now() ? KK.route : null
      }
      store(KK) {
        this.deps.storage.setItem(tK, KK)
      }
    }({
      storage: AK.f,
      silenceSwitchOff: () => (0, vK.c)(aK.i, {
        maxAgeMs: 0,
        timeoutMs: 4e3
      }),
      probe: PK,
      report: WK.O,
      sampledPage: UK.d,
      enabled: !(0, XK.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: KK => new Promise((wK => {
        setTimeout(wK, KK)
      })),
      sleep: rK.e,
      seatLegs: QK.d
    })
  },
  42668: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => vK,
      f: () => WK,
      g: () => sK,
      h: () => UK
    });
    var pK = iK(146),
      aK = iK(1105),
      AK = iK(1197),
      XK = iK(36);
    const VK = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      rK = "playSessionGameNameWithVariation",
      QK = "wasMatchmakePlayer";

    function WK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XK.g;
      (0, AK.j)(KK, VK)
    }

    function UK() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XK.g).setItem(QK, !0)
    }

    function vK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XK.g;
      return (0, AK.c)(KK, VK)
    }

    function sK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XK.g;
      const iK = (0, AK.c)(wK, VK),
        WK = function(KK) {
          const wK = KK.getItem(rK);
          return "string" !== typeof wK ? null : wK
        }(wK),
        UK = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XK.g).getItem(QK)
        }(wK);
      let vK;
      return vK = null !== iK && null !== WK && (0, AK.f)(wK, VK) && function(KK, wK, iK) {
          const aK = (0, pK.yb)(KK),
            AK = (0, pK.yb)(wK),
            XK = (0, pK.tb)(KK),
            VK = (0, pK.tb)(wK);
          return !(aK !== AK || !iK) || aK === AK && XK === VK
        }(WK, KK, UK) ? iK : (0, aK.d)(), (0, AK.n)(wK, VK, vK), wK.setItem(rK, KK),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XK.g).removeItem(QK)
        }(wK), vK
    }
  },
  42662: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => NK,
      e: () => bK
    });
    var pK = iK(140),
      aK = iK(137),
      AK = iK(990),
      XK = iK(3928),
      VK = iK(432),
      rK = iK(4711),
      QK = iK(146),
      WK = iK(446),
      UK = iK(2578),
      vK = iK(1632),
      sK = iK(7681),
      jK = iK(96),
      tK = iK(775),
      RK = iK(2477),
      cK = iK(732),
      PK = iK(42668),
      uK = iK(36),
      YK = iK(1193),
      qK = iK(2206),
      gK = iK(996),
      IK = iK(42260),
      LK = iK(1787),
      HK = iK(7225),
      hK = iK(2291);

    function NK() {
      var KK, wK;
      return [...null !== (KK = navigator.languages) && void 0 !== KK ? KK : [null !== (wK = navigator.language) && void 0 !== wK ? wK : "none"], "En-Gb"]
    }

    function bK(KK, wK, iK, bK, CK) {
      const DK = (0, pK.l)(wK) ? (0, pK.w)(wK) : null,
        JK = KK.isLoggedIn() && void 0 !== (0, aK.b)(AK.r, tK.siteUsed) ? (0, gK.i)() : null,
        {
          review: MK
        } = (0, LK.b)(),
        OK = {
          cookies: (0, RK.getAllCookiesForGameNameWithVariation)(wK),
          isMobile: (0, jK.isMobile)(),
          isUsingCustomGameTexturePack: null !== DK && CK(DK),
          generalCookies: {
            joinDiscord: !!uK.f.getItem("DiscordPressed"),
            newGo: sK.e,
            ...(0, qK.c)(KK.getMetricsCookies()),
            trafficCode: bK,
            compliance: jK.compliance,
            [XK.e]: String(!(0, HK.e)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, jK.getBrowserName)(),
            version: (0, jK.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, jK.getPlatformType)(),
            deviceType: (0, cK.b)()
          },
          isLoggedIn: KK.isLoggedIn(),
          lobbyName: iK,
          languages: NK(),
          version: VK.b,
          siteUsed: tK.siteUsed,
          subsiteUsed: tK.subsiteUsed,
          playSessionId: (0, PK.g)(wK),
          visitSessionId: (0, YK.m)(),
          clientReason: UK.p.reason,
          budgetBasis: (0, IK.f)(),
          utcOffsetMinutes: (0, rK.j)(),
          inputClass: (0, hK.b)(),
          ...null !== vK.n && {
            diagClaim: vK.n.claimId
          },
          ...null !== JK && {
            webGpuLoss: JK
          },
          ...null !== MK && {
            review: MK
          }
        };
      return null !== DK && (0, QK.kc)(DK) ? (OK.lobbyName = (0, pK.h)(DK, (0, pK.v)(wK), iK), {
        roomName: `classic_${WK.h}`,
        joinOptions: OK
      }) : {
        roomName: wK,
        joinOptions: OK
      }
    }
  },
  42700: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK
    });
    var pK = iK(1625);

    function aK(KK) {
      const wK = Math.round(performance.now());
      if ("finish" === KK.step) {
        const {
          tookMs: iK,
          ...aK
        } = KK;
        (0, pK.logClientMeasurement)("wasm_load_ahead", {
          ms: wK,
          took: Math.round(iK)
        }, aK)
      } else(0, pK.logClientMeasurement)("wasm_load_ahead", {
        ms: wK
      }, KK)
    }
  },
  10422: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => rK,
      f: () => aK,
      g: () => AK,
      j: () => XK,
      m: () => VK
    });
    const pK = "cf-";

    function aK(KK) {
      return `${pK}${KK}`
    }

    function AK(KK) {
      return KK.slice(pK.length)
    }

    function XK(KK) {
      return KK.startsWith(aK("game-server-"))
    }

    function VK(KK) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(KK)
    }
    const rK = "ipv6_unsupported"
  },
  42688: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK
    });
    var pK = iK(117);

    function aK(KK) {
      var wK, iK;
      return null !== (wK = null === (iK = (0, pK.s)(KK)) || void 0 === iK ? void 0 : iK.defaultListedVariation) && void 0 !== wK ? wK : KK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);