export const id = 169;
export const ids = [169];
export const modules = {
  10505: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV,
      e: () => KV
    });
    var kV = FV(116);
    const iV = "AW-16469618203",
      lV = !(0, kV.isMobileApp)();

    function fV() {
      lV && window.gtag("config", iV)
    }

    function KV() {
      lV && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${iV}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  42131: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV,
      h: () => fV,
      i: () => KV
    });
    let kV = !1;
    const iV = [];

    function lV() {
      return kV
    }

    function fV(VV) {
      if (kV === VV) return !1;
      kV = VV;
      for (const GV of iV) GV();
      return !0
    }

    function KV(VV) {
      iV.push(VV)
    }
  },
  42116: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      h: () => fV,
      i: () => yV
    });
    var kV = FV(42121);
    let iV = 0;
    const lV = new Set;

    function fV(VV) {
      iV++;
      const GV = (0, kV.h)(),
        FV = () => {
          if (GV(), iV--, 0 === iV)
            for (const VV of [...lV]) VV()
        };
      return VV.then(FV, FV), VV
    }

    function KV() {
      return iV > 0
    }

    function yV(VV) {
      return new Promise((GV => {
        let FV = !1;
        const kV = () => {
            FV || (FV = !0, clearTimeout(fV), lV.delete(kV), setTimeout(GV, 0))
          },
          fV = setTimeout(kV, VV);
        0 !== iV ? lV.add(kV) : kV()
      }))
    }
  },
  42091: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV,
      d: () => lV
    });
    const kV = 2;

    function iV(VV) {
      var GV;
      return !0 !== (null === VV || void 0 === VV ? void 0 : VV.saveData) && !/2g$/.test(null !== (GV = null === VV || void 0 === VV ? void 0 : VV.effectiveType) && void 0 !== GV ? GV : "")
    }

    function lV() {
      return iV(navigator.connection)
    }

    function fV(VV) {
      return function(VV, GV, FV) {
        return void 0 !== VV && iV(VV) && "cellular" !== VV.type && (FV || void 0 !== GV && GV > 0 && GV <= kV)
      }(navigator.connection, navigator.hardwareConcurrency, VV)
    }
  },
  42085: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      loadCharacterCustomisationUI: () => EG,
      loadCharacterPreview: () => uG,
      loadGameAheadOfCode: () => JG,
      matchmakeAndPlay: () => vG,
      matchmakeForAhead: () => fG,
      setUpGame: () => rG
    });
    var kV = FV(1614),
      iV = FV(453),
      lV = FV(21),
      fV = FV(7282),
      KV = FV(42091),
      yV = FV(1021),
      IV = FV(2193),
      dV = FV(5846),
      XV = FV(5834),
      MV = FV(42096),
      LV = FV(5822),
      jV = FV(5860);
    var RV = FV(116),
      eV = FV(36),
      gV = FV(10419);
    const YV = "shaderPackListingCheckedAt",
      wV = 36e5;
    var oV = FV(472),
      OV = FV(790),
      tV = FV(9669),
      qV = FV(786),
      AV = FV(42125),
      TV = FV(27),
      cV = FV(1591),
      pV = FV(2490),
      aV = FV(2295),
      BV = FV(2526),
      mV = FV(6054),
      DV = FV(1832),
      CV = FV(1837),
      UV = FV(2019),
      JV = FV(1572),
      EV = FV(42102),
      uV = FV(9659),
      rV = FV(2399),
      ZV = FV(10505),
      WV = FV(6490),
      vV = FV(13153),
      SV = FV(42116),
      PV = FV(13157),
      HV = FV(948),
      nV = FV(1828),
      xV = FV(13150),
      sV = FV(1795),
      NV = FV(2459);
    const zV = {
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
      bV = new Set([...uV.b, "seat_timeout"]);

    function hV(VV, GV) {
      if (!VV.isError() || GV.direct || GV.review) return null;
      const {
        code: FV,
        debugResult: kV
      } = VV.asError(), {
        uG: lV,
        gameRefused: fV,
        rematch: KV,
        gameServerUnreachable: yV,
        joinFailure: IV,
        error: dV
      } = kV;
      return !0 === lV || !0 === fV || !0 === KV ? null : FV === iV.o.REQUEST_TO_MATCHMAKING ? (0, NV.c)(dV) && !GV.updateRejoin && !0 !== kV.serverWaitEnded ? "matchmake" : null : FV !== iV.o.CONNECT_TO_GAME_SERVER || void 0 === IV ? null : "refused" === IV.at ? IV.code === HV.e.lobbyIsFull.code && GV.quickPlay ? "place_gone" : null : void 0 !== yV && bV.has(IV.at) ? "timedOut" === yV ? "timeout" : "network" : null
    }
    const QV = {
      readFlag: () => (0, sV.o)(nV.h, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: uV.d,
      reportFailure: xV.c,
      reportOutcome: pV.B,
      now: () => performance.now()
    };
    async function VG(VV, GV, FV) {
      var kV;
      let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : QV;
      const lV = await VV(!1),
        fV = hV(lV, GV);
      if (null === fV || !0 === (null === (kV = GV.matchmadeAgain) || void 0 === kV ? void 0 : kV.call(GV))) return lV;
      iV.reportFailure(lV);
      const KV = iV.now();
      if (!await async function(VV, GV, FV, kV) {
          const {
            route: iV
          } = FV;
          if (GV.aborted || FV.pageHidden() || iV.holdsAlias() || iV.aliasFailurePending() || !iV.hasAutoRetry()) return !1;
          let lV = await FV.readFlag();
          if (!1 === lV || GV.aborted) return !1;
          if (!await iV.waitToRetry(GV) || FV.pageHidden()) return !1;
          if (null === lV) {
            if (lV = await FV.readFlag(), GV.aborted) return !1;
            null === lV && FV.reportOutcome(zV[VV].unreadable, FV.now() - kV)
          }
          return !0 === lV && !FV.pageHidden() && iV.takeAutoRetry()
        }(fV, FV, iV, KV)) return lV;
      console.log(`Joining again after a ${fV} failure`);
      const yV = await VV(!0);
      return FV.aborted ? yV.isError() ? lV : yV : yV.isError() && !(0, xV.b)(yV.asError().debugResult) ? yV : (iV.reportOutcome(yV.isError() ? zV[fV].failed : zV[fV].ok, iV.now() - KV), yV.isError() && function(VV, GV) {
        return null !== hV(VV, {
          ...GV,
          updateRejoin: !1
        }) || !0 === VV.asError().debugResult.rematch
      }(yV, GV) ? lV : yV)
    }

    function GG(VV) {
      null !== VV && uV.d.afterAliasJoinLeft(performance.now() - VV)
    }

    function FG() {
      return kV.c.errorWithCode("Left the game while it loaded", iV.o.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        uG: !0
      })
    }

    function kG(VV, GV, FV, kV, iV) {
      const lV = iG(VV);
      !(0, oV.E)(lV) && (0, WV.f)() && UV.e.getLobbyKnownPlayers(FV, GV, lV).then((VV => {
        !0 !== (null === kV || void 0 === kV ? void 0 : kV.aborted) && (0, WV.j)(VV.knownPlayers, iV)
      })).catch((VV => {
        console.warn("Couldn't read the lobby's friends and network players", VV), !0 !== (null === kV || void 0 === kV ? void 0 : kV.aborted) && (0, WV.j)([], iV)
      }))
    }

    function iG(VV) {
      return VV instanceof OV.g ? VV.getLobbyName() : VV
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const lG = 1e4;

    function fG(VV, GV, FV, lV) {
      let fV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        KV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : fV,
        yV = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        IV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, aV.h)();
      const dV = performance.now();
      return (0, SV.h)(async function(VV, GV, FV, lV) {
        let fV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          KV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          yV = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          IV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, oV.E)(VV) && !(VV instanceof OV.g) && VV.length > qV.G) return console.error("Invalid lobby ID:", VV), kV.c.errorWithCode("This lobby link's name is too long. Ask for a new link.", iV.o.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let dV = (0, WV.b)(fV);
        const XV = () => {
          (0, WV.d)(dV) && (0, WV.b)(KV)
        };
        yV && kG(VV, GV, FV, lV, dV);
        return await UV.e.matchmakePlayer(FV, VV, GV, (0, EV.d)(), IV, (0, CV.h)()).then((iV => {
          if (!1 === iV.succeeded) return XV(), (0, PV.h)(iV.failReason, iV.retryAfterMs);
          const {
            gameServerHost: fV,
            lobbyName: KV,
            gameNameWithVariation: IV
          } = iV, MV = iG(VV);
          if (void 0 !== iV.knownPlayers || (0, oV.E)(MV)) {
            var LV;
            (0, WV.j)(null !== (LV = iV.knownPlayers) && void 0 !== LV ? LV : [], dV)
          } else {
            ((0, qV.ib)(MV) !== (0, qV.ib)(KV) || !(0, qV.w)(KV) && (0, AV.b)(IV) !== (0, AV.b)(GV)) && !0 !== (null === lV || void 0 === lV ? void 0 : lV.aborted) && (0, WV.d)(dV) ? (dV = (0, WV.b)(), kG(KV, IV, FV, lV, dV)) : !yV && !0 !== (null === lV || void 0 === lV ? void 0 : lV.aborted) && (0, WV.d)(dV) && kG(VV, GV, FV, lV, dV)
          }
          const jV = KG(uV.d.hostFor(fV));
          return jV.isError() ? (XV(), jV.asError().forward()) : kV.c.value({
            endpoint: jV.getValue(),
            gameNameWithVariation: IV,
            lobbyName: KV
          })
        })).catch((VV => (console.error("Bad response from the matchmaking server:", VV), XV(), (0, PV.l)(VV))))
      }(VV, GV, FV, lV, KV, fV, yV, IV).then((VV => ({
        result: VV,
        at: performance.now(),
        askedAt: dV
      }))))
    }

    function KG(VV) {
      const GV = JV.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(VV);
      return GV.isError() ? kV.c.errorWithCode(GV.asError().message, iV.o.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : kV.c.value(GV.getValue())
    }
    window.leaveGame = () => {
      (0, CV.l)("/")
    };
    var yG = FV(2674),
      IG = FV(481),
      dG = FV(42131),
      XG = FV(2429),
      MG = FV(2208),
      LG = FV(2619);

    function jG() {
      return !1 !== yG.b.get("canCustomiseChar")
    }
    let RG = !1;
    var eG = FV(7286),
      gG = FV(1623),
      YG = FV(971),
      wG = FV(42140),
      oG = FV(1750),
      OG = FV(6561),
      tG = FV(13140);
    let qG = !1;

    function AG() {
      return {
        joinStarted: fV.d,
        language: gG.f.get().getCurrentLanguageCode()
      }
    }

    function TG() {
      return new Promise((VV => {
        (0, eG.p)(VV)
      }))
    }

    function cG() {
      (0, fV.d)() || (0, tG.loadWasmPlayAhead)().catch((VV => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", VV)
      }))
    }

    function pG(VV) {
      (0, OG.e)(), qG || (0, wG.c)({
        step: "skip",
        reason: VV
      })
    }

    function aG() {
      (0, fV.d)() ? pG("join_first"): (0, tG.importClientLoad)().then((async VV => {
        if ((0, fV.d)()) return void pG("join_first");
        qG = !0, (0, oG.n)("prefetch");
        const GV = VV.startLoadAheadOfJoin(AG());
        (0, YG.d)((() => {
          (0, fV.d)() || VV.probeWebgl2AheadOfJoin()
        })), await GV, (0, OG.e)(), (0, YG.d)(cG)
      }), (VV => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", VV), pG("chunk_failed")
      }))
    }
    var BG = FV(1194),
      mG = FV(1311),
      DG = FV(1475);

    function CG() {
      DG.userContextManager.getCurrentUserContext().then((VV => {
        VV.markTrafficCodeWanted()
      }), (() => {}))
    }
    let UG = null;

    function JG(VV, GV) {
      (UG ??= (0, sV.o)(nV.G).then((VV => !0 === VV), (() => !1)), UG).then((async FV => {
        if (!FV || !GV()) return;
        const kV = await (0, tG.loadWasmPlay)();
        GV() && kV.loadGameAheadOfCode(VV, GV)
      })).catch((() => {}))
    }

    function EG() {
      return Promise.all([FV.e(269), FV.e(274)]).then((() => FV(54386)))
    }

    function uG() {
      return FV.e(269).then((() => FV(54394)))
    }
    async function rG() {
      return await async function() {
        if ((0, eG.e)()) {
          if ((0, KV.d)()) try {
            await (0, eG.m)("wasm loads ahead");
            const VV = await (0, tG.importClientLoad)();
            qG = !0, (0, oG.n)("prefetch"), await Promise.race([VV.startLoadAheadOfJoin(AG()), TG()]), await (0, eG.m)("wasm previews");
            const {
              pagePreviews: GV
            } = await Promise.all([FV.e(222), FV.e(104), FV.e(119), FV.e(302), FV.e(287), FV.e(204), FV.e(286), FV.e(110), FV.e(285), FV.e(58), FV.e(201), FV.e(344), FV.e(305), FV.e(83)]).then((() => FV(54412)));
            GV().prefetch((0, eG.e)() ? eG.m : void 0)
          } catch (VV) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", VV)
          }
          await TG()
        }
      }(), (0, tG.loadWasmPreviews)()
    }
    RG || (RG = !0, document.addEventListener("keydown", (VV => {
      ! function(VV, GV) {
        if (!lV.e.get("isKeydownEnabled") || VV.repeat || (0, XG.d)(VV)) return;
        if ("Escape" !== VV.key && (0, XG.e)(VV.target)) return;
        const FV = VV.code;
        "Escape" === VV.key ? (0, MG.j)(VV) : LG.y.OpenSettingsPage.includes(FV) ? (0, MG.N)(VV, IG.j.SETTINGS) : LG.y.OpenSettings.includes(FV) ? (0, MG.M)(VV) : LG.y.OpenCharacterCustomization.includes(FV) ? (0, dG.e)() || (0, MG.N)(VV, IG.j.CUSTOMISATION, GV()) : LG.y.ShowDebugOverlay.includes(FV) && lV.e.set({
          showDebugOverlay: !lV.e.get("showDebugOverlay")
        })
      }(VV, jG)
    }))), (0, KV.d)() ? (0, oG.d)((() => {
      (0, IV.g)(aG)
    })) : pG("save_data");
    const ZG = lV.e.get("router");
    null === ZG ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function VV(GV) {
        if ((0, mG.f)(GV.state.location.pathname)) return CG(), void(0, tG.loadWasmPlay)().catch((() => {}));
        const FV = GV.subscribe((kV => {
          (0, mG.f)(kV.location.pathname) && (FV(), CG(), (0, BG.h)().then((() => {
            VV(GV)
          })))
        }))
      }(ZG),
      function() {
        const {
          canUseShaderPacks: VV
        } = RV.featureFlags.settings;
        var GV, kV;
        (0, XV.j)(VV) && !(0, XV.g)(VV) && (GV = eV.j.getItem(YV), kV = Date.now(), "number" !== typeof GV || kV < GV || kV - GV >= wV) && (0, IV.g)((() => {
          (async function() {
            if ("landingPage" !== lV.e.get("gameState")) return;
            const VV = await (0, gV.i)();
            if (void 0 === (null === VV || void 0 === VV ? void 0 : VV.listing)) return;
            eV.j.setItem(YV, Date.now());
            const {
              followListingUpdates: GV
            } = await Promise.all([FV.e(104), FV.e(198), FV.e(199), FV.e(139)]).then((() => FV(54410)));
            await GV(VV, VV.listing) || eV.j.removeItem(YV)
          })().catch((VV => {
            console.error("Failed to check the shader pack listing for an update", VV)
          }))
        }))
      }(), MV.shaderPackPage.prefetchHint() && (0, KV.d)() && (0, IV.g)((() => {
        (0, fV.d)() || (0, dV.d)() || (0, LV.shaderPackPresetTestUndecided)() || (0, jV.shaderPackPresetV2Undecided)() || (0, LV.shaderPackPresetTestLeftHere)() || (0, yV.e)() || ((0, XV.c)(!0), MV.shaderPackPage.loadAhead().finally((() => {
          (0, XV.c)(!1)
        })))
      }));
    const WG = function(VV) {
      const GV = function(VV) {
        return async function(GV, FV, lV, fV, KV, yV, IV) {
          let {
            retrying: dV,
            state: XV
          } = GV;
          const MV = dV ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let LV, jV = performance.now();
          yV.addEventListener("abort", (() => {
            (0, WV.b)()
          }), {
            once: !0
          });
          const {
            serverWait: RV
          } = XV, eV = function() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return fG(FV, lV, KV, yV, VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, oV.E)(fV)) {
            if (yV.aborted) return FG();
            const VV = FV instanceof OV.g || dV ? null : (0, vV.j)((0, vV.f)(FV, lV));
            let GV = await (null !== VV && void 0 !== VV ? VV : eV(!1, dV)),
              kV = null === VV ? GV : null;
            if (null !== VV && performance.now() - GV.at > lG && !yV.aborted) {
              const VV = await eV(!0);
              kV = VV, VV.result.isError() && !GV.result.isError() || (GV = VV)
            }
            const iV = await (0, PV.q)(GV, (VV => eV(!1, !1, !0, VV)), RV);
            if (null === iV) return FG();
            iV !== GV && (kV = iV), null !== kV && (null === MV || void 0 === MV || MV.markAnswer("own", kV)), GV = iV;
            const fV = GV.result;
            if (jV = GV.at, yV.aborted || mV.d.matchmakingEnded(fV.isError() ? null : GV.at), fV.isError()) {
              const VV = fV.asError();
              return console.log("Join room did not succeed, reason:", VV.message), VV.forward()
            }
            LV = fV.getValue(), uV.d.afterMatchmade(LV.endpoint)
          } else {
            mV.d.skipPlayWait(), kG(FV, lV, KV, yV, (0, WV.b)());
            const VV = KG(fV.replace("https://", "").replace("http://", ""));
            if (VV.isError()) return VV.asError().forward();
            LV = {
              endpoint: VV.getValue(),
              gameNameWithVariation: lV,
              lobbyName: FV instanceof OV.g ? FV.getLobbyName() : FV
            }
          }
          if (yV.aborted) return FG();
          console.log(`Connecting to ${LV.gameNameWithVariation} in lobby ${LV.lobbyName} on game server ${LV.endpoint}`), TV.i.wX("matchmakeAndPlayStepCompleted", {
            step: iV.o.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, pV.q)((0, oV.E)(fV) ? MV : null), XV.loadStartMarked || (BV.c.markGameLoadStart((0, rV.e)()), XV.loadStartMarked = !0), (0, CV.o)({
            websocketUrl: LV.endpoint,
            gameNameWithVariation: LV.gameNameWithVariation,
            lobbyName: LV.lobbyName
          }), TV.i.wX("loadingScreenState", "loadingPage:loadingGame");
          const gV = async () => {
            const VV = await async function(VV, GV, FV) {
              const kV = await (0, PV.q)(await VV(!1, !1), (GV => VV(!0, GV)), FV);
              if (null === kV) return FG();
              const iV = kV.result;
              if (!iV.isError() && !GV.aborted) {
                const {
                  endpoint: VV,
                  gameNameWithVariation: GV,
                  lobbyName: FV
                } = iV.getValue();
                (0, CV.o)({
                  websocketUrl: VV,
                  gameNameWithVariation: GV,
                  lobbyName: FV
                })
              }
              return iV
            }(((VV, GV) => eV(!1, !0, VV, GV)), yV, RV);
            return VV.isError() || (LV = VV.getValue(), jV = performance.now()), VV
          }, YV = !(0, oV.E)(fV), wV = GV => VV({
            place: LV,
            userContext: KV,
            direct: YV,
            matchedAt: jV,
            rematch: gV
          }, GV), qV = () => (0, tV.l)(new URL(LV.endpoint).hostname), AV = qV() ? performance.now() : null, aV = YV ? {
            result: await wV(yV),
            blockedAt: null,
            failureChecked: !1
          } : await async function(VV, GV, FV) {
            const kV = new cV.c(FV),
              iV = new AbortController;
            let lV = null,
              fV = !1,
              KV = null;
            const yV = uV.d.checkStalledJoin(VV, iV.signal, (() => fV)).then((VV => {
              KV = VV, "blocked" === VV && (lV = performance.now(), kV.controller.abort())
            }));
            try {
              const VV = await GV(kV.signal);
              return fV = VV.isError() && void 0 !== VV.asError().debugResult.gameServerUnreachable, iV.abort(), fV && await yV, {
                result: VV,
                blockedAt: lV,
                failureChecked: "reported" === KV
              }
            } finally {
              iV.abort(), kV.unfollow()
            }
          }(LV.endpoint, wV, yV);
          let UV = null !== AV && void 0 !== AV ? AV : aV.blockedAt,
            JV = aV.result;
          const EV = () => null === UV ? null : performance.now() - UV,
            SV = JV.isError() && !0 === JV.asError().debugResult.rematch,
            HV = SV && !dV;
          let nV = null;
          if (!JV.isError() || YV || yV.aborted || SV || null !== aV.blockedAt || aV.failureChecked || (nV = await uV.d.afterJoinFailed(LV.endpoint, JV.asError().debugResult, EV())), JV.isError() && !YV && ("reroute" === nV || !yV.aborted && (HV || null !== aV.blockedAt))) {
            if (SV || (UV ??= performance.now(), TV.i.wX("gameServerRouteSwitched")), yV.aborted) return GG(UV), FG();
            console.log("Matchmaking again"), XV.matchmadeAgain = !0;
            const VV = await gV();
            if (VV.isError()) return VV.asError().forward();
            if (yV.aborted) return GG(UV), FG();
            JV = await wV(yV), nV = null, !JV.isError() || yV.aborted || SV && !qV() || (nV = await uV.d.afterJoinFailed(LV.endpoint, JV.asError().debugResult, EV()))
          }
          if (JV.isError() && "retry" === nV && !yV.aborted && uV.d.takeAutoRetry()) {
            if (!await uV.d.waitToRetry(yV)) return FG();
            console.log("Joining through Cloudflare again"), XV.matchmadeAgain = !0;
            const VV = await gV();
            if (yV.aborted) return FG();
            if (VV.isError()) return uV.d.afterAutoRetryFailed(null), JV.asError().forward();
            if (JV = await wV(yV), JV.isError() && !yV.aborted) {
              const VV = JV.asError().debugResult;
              await uV.d.afterJoinFailed(LV.endpoint, VV, null), uV.d.afterAutoRetryFailed(VV)
            } else if (!JV.isError()) {
              var xV;
              uV.d.afterAutoRetryJoined(null !== (xV = EV()) && void 0 !== xV ? xV : 0)
            }
          }
          return JV.isError() ? (!0 === JV.asError().debugResult.uG && yV.aborted && GG(UV), JV.asError().forward()) : (uV.d.afterJoined(LV.endpoint), TV.i.wX("joinedGame", {
            gameNameWithVariation: LV.gameNameWithVariation,
            lobbyName: LV.lobbyName
          }), (0, DV.gb)(), (0, ZV.e)(), kV.c.value({
            gameNameWithVariation: LV.gameNameWithVariation,
            lobbyName: LV.lobbyName
          }))
        }
      }(VV);
      return function() {
        for (var VV = arguments.length, FV = new Array(VV), kV = 0; kV < VV; kV++) FV[kV] = arguments[kV];
        const [iV, , lV, , fV, KV] = FV, yV = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new PV.e(fV, (VV => {
            TV.i.wX("waitingForServer", VV)
          }))
        };
        return VG((VV => GV({
          retrying: VV,
          state: yV
        }, ...FV)), {
          direct: !(0, oV.E)(lV),
          quickPlay: (0, oV.E)(iV),
          updateRejoin: KV,
          review: (0, CV.h)(),
          matchmadeAgain: () => yV.matchmadeAgain
        }, fV)
      }
    }((async function(VV, GV) {
      let {
        place: FV,
        userContext: lV,
        direct: fV,
        matchedAt: KV,
        rematch: yV
      } = VV;
      const IV = fV ? 1 / 0 : KV;
      let dV;
      try {
        dV = await (0, tG.loadWasmPlay)()
      } catch (XV) {
        return console.error("The wasm client did not load:", XV), (0, CV.o)({
          websocketUrl: null
        }), kV.c.errorWithCode(String(XV), iV.o.CONNECT_TO_GAME_SERVER, {
          error: XV,
          severity: GV.aborted ? "low" : "medium",
          uG: GV.aborted
        })
      }
      return dV.playWasmGame({
        userContext: lV,
        place: FV,
        matchedAt: IV,
        rematch: yV
      }, GV)
    }));

    function vG() {
      return (0, tG.loadWasmPlay)().catch((() => {})), WG(...arguments)
    }
  },
  9659: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV,
      d: () => LV
    });
    var kV = FV(9669),
      iV = FV(36),
      lV = FV(862),
      fV = FV(1591),
      KV = FV(2534),
      yV = FV(9662),
      IV = FV(2490);
    const dV = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      XV = "gameServerRoute";
    async function MV(VV) {
      if (!VV.ok) {
        const GV = await VV.text().catch((() => ""));
        return 403 === VV.status && GV === kV.b ? "ipv6Refused" : "other"
      }
      const GV = await VV.json().catch((() => null));
      return "object" === typeof GV && null !== GV && Number.isFinite(GV.version) ? "ours" : "other"
    }
    const LV = new class {
      constructor(VV) {
        this.deps = VV, this.autoRetriesLeft = 1, this.aliasFailedAt = null
      }
      hostFor(VV) {
        return (0, kV.n)(VV) && this.holdsAlias() ? (0, kV.f)(VV) : VV
      }
      async afterJoinFailed(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const iV = new URL(VV).hostname;
        return (0, kV.l)(iV) ? await this.afterAliasJoinFailed(iV, GV, FV) : void 0 !== GV.gameServerUnreachable && this.checksJoinsTo(iV) && this.settle(await this.check(iV)) ? "reroute" : null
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
      async waitToRetry(VV) {
        const GV = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(GV, VV).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(VV) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", VV)
      }
      afterAutoRetryFailed(VV) {
        if (!this.deps.enabled) return;
        if (null === VV) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: GV
        } = VV;
        void 0 === GV ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === GV.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", GV.code) : this.deps.report("game_server_route", `cf_retry_failed:${GV.at}`, GV.code)
      }
      afterMatchmade(VV) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const GV = (0, kV.l)(new URL(VV).hostname);
        this.deps.report("game_server_route", GV ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(VV, GV, FV) {
        const kV = new URL(VV).hostname;
        if (!this.deps.enabled || !this.checksJoinsTo(kV) || !await this.deps.seatLegs.whenSlow(GV)) return null;
        const iV = this.deps.seatLegs.answered,
          lV = await this.check(kV);
        return FV() ? this.settle(lV) ? "blocked" : "reported" : "blocked" !== lV.outcome || GV.aborted || this.deps.seatLegs.answered !== iV ? null : (this.settle(lV), "blocked")
      }
      afterAliasJoinLeft(VV) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", VV)
      }
      afterJoined(VV) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const GV = new URL(VV).hostname,
          FV = (0, kV.l)(GV);
        if (FV) this.deps.report("game_server_route", "cf_join", 0);
        else if (!(0, kV.n)(GV) || this.deps.random() >= .01) return;
        const iV = FV ? (0, kV.h)(GV) : GV;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(iV, "direct", "direct_failed"), await this.reportRtt((0, kV.f)(iV), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(VV, GV, FV) {
        var kV;
        let {
          gameServerUnreachable: iV,
          joinFailure: lV
        } = GV;
        return void 0 === lV ? null : "refused" === lV.at ? (this.deps.report("game_server_route", "cf_join_refused", lV.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${lV.at}`, lV.code), null !== FV && this.deps.report("game_server_route", "cf_failed_since_route", FV), this.aliasFailedAt = this.deps.now(), void 0 === iV ? null : "cloudflare" === (null === (kV = this.stored()) || void 0 === kV ? void 0 : kV.route) && "ours" === (await this.probeHost(VV)).answer ? "cloudflare" === this.heldRoute() && dV.has(lV.at) ? "retry" : null : (this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(VV) {
        return (0, kV.n)(VV) && "direct" !== this.heldRoute()
      }
      settle(VV) {
        let {
          outcome: GV,
          cfMs: FV
        } = VV;
        return this.deps.report("game_server_route", GV, FV), "blocked" === GV && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(VV) {
        const GV = this.probeHost((0, kV.f)(VV));
        if ("none" !== (await this.probeHost(VV)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: FV,
          ms: iV
        } = await GV;
        return "ours" !== FV && "ipv6Refused" !== FV ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(VV)).answer ? {
          outcome: "direct_reachable",
          cfMs: iV
        } : {
          outcome: "ipv6Refused" === FV ? "blocked_ipv6" : "blocked",
          cfMs: iV
        }
      }
      async reportRtt(VV, GV, FV) {
        const kV = "ours" === (await this.probeHost(VV)).answer ? await this.probeHost(VV) : null;
        "ours" === (null === kV || void 0 === kV ? void 0 : kV.answer) ? this.deps.report("game_server_rtt", GV, kV.ms): this.deps.report("game_server_rtt", FV, 0)
      }
      probeHost(VV) {
        return this.deps.probe(`https://${VV}/version`, 8e3)
      }
      stored() {
        return function(VV) {
          if ("object" !== typeof VV || null === VV) return null;
          const {
            route: GV,
            until: FV
          } = VV;
          return "cloudflare" !== GV && "direct" !== GV || "number" !== typeof FV ? null : {
            route: GV,
            until: FV
          }
        }(this.deps.storage.getItem(XV))
      }
      heldRoute() {
        const VV = this.stored();
        return null !== VV && VV.until > this.deps.now() ? VV.route : null
      }
      store(VV) {
        this.deps.storage.setItem(XV, VV)
      }
    }({
      storage: iV.j,
      probe: async function(VV, GV) {
        const FV = performance.now(),
          kV = await (0, fV.p)(VV, {
            cache: "no-store"
          }, GV, (async VV => {
            const GV = Math.round(performance.now() - FV);
            return {
              answer: await MV(VV),
              ms: GV
            }
          }));
        return null !== kV && void 0 !== kV ? kV : {
          answer: "none",
          ms: 0
        }
      },
      report: IV.Q,
      enabled: !(0, lV.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: VV => new Promise((GV => {
        setTimeout(GV, VV)
      })),
      sleep: KV.d,
      seatLegs: yV.g
    })
  },
  42107: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => MV,
      c: () => dV,
      f: () => LV,
      j: () => XV
    });
    var kV = FV(169),
      iV = FV(1164),
      lV = FV(1263),
      fV = FV(36);
    const KV = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      yV = "playSessionGameNameWithVariation",
      IV = "wasMatchmakePlayer";

    function dV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m;
      (0, lV.j)(VV, KV)
    }

    function XV() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m).setItem(IV, !0)
    }

    function MV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m;
      return (0, lV.c)(VV, KV)
    }

    function LV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fV.m;
      const FV = (0, lV.c)(GV, KV),
        dV = function(VV) {
          const GV = VV.getItem(yV);
          return "string" !== typeof GV ? null : GV
        }(GV),
        XV = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m).getItem(IV)
        }(GV);
      let MV;
      return MV = null !== FV && null !== dV && (0, lV.g)(GV, KV) && function(VV, GV, FV) {
          const iV = (0, kV.Ab)(VV),
            lV = (0, kV.Ab)(GV),
            fV = (0, kV.vb)(VV),
            KV = (0, kV.vb)(GV);
          return !(iV !== lV || !FV) || iV === lV && fV === KV
        }(dV, VV, XV) ? FV : (0, iV.e)(), (0, lV.n)(GV, KV, MV), GV.setItem(yV, VV),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m).removeItem(IV)
        }(GV), MV
    }
  },
  42102: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => pV,
      g: () => aV
    });
    var kV = FV(167),
      iV = FV(162),
      lV = FV(1044),
      fV = FV(5661),
      KV = FV(479),
      yV = FV(3952),
      IV = FV(169),
      dV = FV(491),
      XV = FV(2517),
      MV = FV(1708),
      LV = FV(7001),
      jV = FV(116),
      RV = FV(862),
      eV = FV(2423),
      gV = FV(813),
      YV = FV(42107),
      wV = FV(36),
      oV = FV(1257),
      OV = FV(2228),
      tV = FV(1052),
      qV = FV(41710),
      AV = FV(1837),
      TV = FV(39146),
      cV = FV(2298);

    function pV() {
      var VV, GV;
      return [...null !== (VV = navigator.languages) && void 0 !== VV ? VV : [null !== (GV = navigator.language) && void 0 !== GV ? GV : "none"], "en-Gb"]
    }

    function aV(VV, GV, FV, aV, BV) {
      const mV = (0, kV.j)(GV) ? (0, kV.v)(GV) : null,
        DV = VV.isLoggedIn() && void 0 !== (0, iV.d)(lV.m, RV.siteUsed) ? (0, tV.f)() : null,
        {
          review: CV
        } = (0, AV.b)(),
        UV = {
          cookies: (0, eV.getAllCookiesForGameNameWithVariation)(GV),
          isMobile: (0, jV.isMobile)(),
          isUsingCustomGameTexturePack: null !== mV && BV(mV),
          generalCookies: {
            joinDiscord: !!wV.j.getItem("DiscordPressed"),
            newGo: LV.c,
            ...(0, OV.f)(VV.getMetricsCookies()),
            trafficCode: aV,
            compliance: jV.compliance,
            [fV.d]: String(!(0, TV.d)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, jV.getBrowserName)(),
            version: (0, jV.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, jV.getPlatformType)(),
            deviceType: (0, gV.b)()
          },
          isLoggedIn: VV.isLoggedIn(),
          lobbyName: FV,
          languages: pV(),
          version: KV.e,
          siteUsed: RV.siteUsed,
          subsiteUsed: RV.subsiteUsed,
          playSessionId: (0, YV.f)(GV),
          visitSessionId: (0, oV.getVisitSessionId)(),
          clientReason: XV.p.reason,
          budgetBasis: (0, qV.h)(),
          utcOffsetMinutes: (0, yV.g)(),
          inputClass: (0, cV.e)(),
          ...null !== MV.r && {
            diagClaim: MV.r.claimId
          },
          ...null !== DV && {
            webGpuLoss: DV
          },
          ...null !== CV && {
            review: CV
          }
        };
      return null !== mV && (0, IV.mc)(mV) ? (UV.lobbyName = (0, kV.g)(mV, (0, kV.r)(GV), FV), {
        roomName: `classic_${dV.f}`,
        joinOptions: UV
      }) : {
        roomName: GV,
        joinOptions: UV
      }
    }
  },
  42140: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iV
    });
    var kV = FV(1699);

    function iV(VV) {
      const GV = Math.round(performance.now());
      if ("finish" === VV.step) {
        const {
          tookMs: FV,
          ...iV
        } = VV;
        (0, kV.logClientMeasurement)("wasm_load_ahead", {
          ms: GV,
          took: Math.round(FV)
        }, iV)
      } else(0, kV.logClientMeasurement)("wasm_load_ahead", {
        ms: GV
      }, VV)
    }
  },
  9669: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => yV,
      f: () => iV,
      h: () => lV,
      l: () => fV,
      n: () => KV
    });
    const kV = "cf-";

    function iV(VV) {
      return `${kV}${VV}`
    }

    function lV(VV) {
      return VV.slice(kV.length)
    }

    function fV(VV) {
      return VV.startsWith(iV("game-server-"))
    }

    function KV(VV) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(VV)
    }
    const yV = "ipv6_unsupported"
  },
  42125: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV
    });
    var kV = FV(146);

    function iV(VV) {
      var GV, FV;
      return null !== (GV = null === (FV = (0, kV.q)(VV)) || void 0 === FV ? void 0 : FV.defaultListedVariation) && void 0 !== GV ? GV : VV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);