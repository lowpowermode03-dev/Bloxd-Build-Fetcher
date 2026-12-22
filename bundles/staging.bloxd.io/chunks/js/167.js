export const id = 167;
export const ids = [167];
export const modules = {
  10441: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      e: () => pF
    });
    var EF = yF(104);
    const VF = "AW-16469618203",
      UF = !(0, EF.isMobileApp)();

    function ZF() {
      UF && window.gtag("config", VF)
    }

    function pF() {
      UF && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${VF}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  42225: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF,
      c: () => ZF,
      f: () => pF
    });
    let EF = !1;
    const VF = [];

    function UF() {
      return EF
    }

    function ZF(FF) {
      if (EF === FF) return !1;
      EF = FF;
      for (const LF of VF) LF();
      return !0
    }

    function pF(FF) {
      VF.push(FF)
    }
  },
  42213: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF,
      f: () => ZF,
      h: () => uF
    });
    var EF = yF(42215);
    let VF = 0;
    const UF = new Set;

    function ZF(FF) {
      VF++;
      const LF = (0, EF.d)(),
        yF = () => {
          if (LF(), VF--, 0 === VF)
            for (const FF of [...UF]) FF()
        };
      return FF.then(yF, yF), FF
    }

    function pF() {
      return VF > 0
    }

    function uF(FF) {
      return new Promise((LF => {
        let yF = !1;
        const EF = () => {
            yF || (yF = !0, clearTimeout(ZF), UF.delete(EF), setTimeout(LF, 0))
          },
          ZF = setTimeout(EF, FF);
        0 !== VF ? UF.add(EF) : EF()
      }))
    }
  },
  42197: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF,
      g: () => UF
    });
    const EF = 2;

    function VF(FF) {
      var LF;
      return !0 !== (null === FF || void 0 === FF ? void 0 : FF.saveData) && !/2g$/.test(null !== (LF = null === FF || void 0 === FF ? void 0 : FF.effectiveType) && void 0 !== LF ? LF : "")
    }

    function UF() {
      return VF(navigator.connection)
    }

    function ZF(FF) {
      return function(FF, LF, yF) {
        return void 0 !== FF && VF(FF) && "cellular" !== FF.type && (yF || void 0 !== LF && LF > 0 && LF <= EF)
      }(navigator.connection, navigator.hardwareConcurrency, FF)
    }
  },
  42192: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      loadCharacterCustomisationUI: () => KL,
      loadCharacterPreview: () => cL,
      loadGameAheadOfCode: () => WL,
      matchmakeAndPlay: () => BL,
      matchmakeForAhead: () => ZL,
      setUpGame: () => mL
    });
    var EF = yF(1512),
      VF = yF(683),
      UF = yF(15),
      ZF = yF(7217),
      pF = yF(42197),
      uF = yF(952),
      HF = yF(2162),
      NF = yF(5835),
      rF = yF(5824),
      AF = yF(42202),
      CF = yF(5813),
      JF = yF(5848);
    var GF = yF(104),
      eF = yF(36),
      bF = yF(10338);
    const vF = "shaderPackListingCheckedAt",
      QF = 36e5;
    var MF = yF(698),
      wF = yF(427),
      aF = yF(9547),
      RF = yF(419),
      qF = yF(42223),
      gF = yF(22),
      fF = yF(1494),
      tF = yF(2455),
      XF = yF(2248),
      kF = yF(2498),
      PF = yF(6048),
      nF = yF(1750),
      IF = yF(1765),
      DF = yF(1984),
      WF = yF(1484),
      KF = yF(42206),
      cF = yF(9533),
      mF = yF(2349),
      hF = yF(10441),
      zF = yF(6448),
      BF = yF(13113),
      oF = yF(42213),
      sF = yF(13116),
      SF = yF(870),
      lF = yF(1745),
      OF = yF(13106),
      jF = yF(1715),
      YF = yF(2419);
    const xF = {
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
      TF = new Set([...cF.d, "seat_timeout"]);

    function iF(FF, LF) {
      if (!FF.isError() || LF.direct || LF.review) return null;
      const {
        code: yF,
        debugResult: EF
      } = FF.asError(), {
        hL: UF,
        gameRefused: ZF,
        rematch: pF,
        gameServerUnreachable: uF,
        joinFailure: HF,
        error: NF
      } = EF;
      return !0 === UF || !0 === ZF || !0 === pF ? null : yF === VF.q.REQUEST_TO_MATCHMAKING ? (0, YF.e)(NF) && !LF.updateRejoin && !0 !== EF.serverWaitEnded ? "matchmake" : null : yF !== VF.q.CONNECT_TO_GAME_SERVER || void 0 === HF ? null : "refused" === HF.at ? HF.code === SF.e.lobbyIsFull.code && LF.quickPlay ? "place_gone" : null : void 0 !== uF && TF.has(HF.at) ? "timedOut" === uF ? "timeout" : "network" : null
    }
    const dF = {
      readFlag: () => (0, jF.n)(lF.g, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: cF.g,
      reportFailure: OF.f,
      reportOutcome: tF.s,
      now: () => performance.now()
    };
    async function FL(FF, LF, yF) {
      var EF;
      let VF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dF;
      const UF = await FF(!1),
        ZF = iF(UF, LF);
      if (null === ZF || !0 === (null === (EF = LF.matchmadeAgain) || void 0 === EF ? void 0 : EF.call(LF))) return UF;
      VF.reportFailure(UF);
      const pF = VF.now();
      if (!await async function(FF, LF, yF, EF) {
          const {
            route: VF
          } = yF;
          if (LF.aborted || yF.pageHidden() || VF.holdsAlias() || VF.aliasFailurePending() || !VF.hasAutoRetry()) return !1;
          let UF = await yF.readFlag();
          if (!1 === UF || LF.aborted) return !1;
          if (!await VF.waitToRetry(LF) || yF.pageHidden()) return !1;
          if (null === UF) {
            if (UF = await yF.readFlag(), LF.aborted) return !1;
            null === UF && yF.reportOutcome(xF[FF].unreadable, yF.now() - EF)
          }
          return !0 === UF && !yF.pageHidden() && VF.takeAutoRetry()
        }(ZF, yF, VF, pF)) return UF;
      console.log(`Joining again after a ${ZF} failure`);
      const uF = await FF(!0);
      return yF.aborted ? uF.isError() ? UF : uF : uF.isError() && !(0, OF.c)(uF.asError().debugResult) ? uF : (VF.reportOutcome(uF.isError() ? xF[ZF].failed : xF[ZF].ok, VF.now() - pF), uF.isError() && function(FF, LF) {
        return null !== iF(FF, {
          ...LF,
          updateRejoin: !1
        }) || !0 === FF.asError().debugResult.rematch
      }(uF, LF) ? UF : uF)
    }

    function LL(FF) {
      null !== FF && cF.g.afterAliasJoinLeft(performance.now() - FF)
    }

    function yL() {
      return EF.d.errorWithCode("Left the game while it loaded", VF.q.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        hL: !0
      })
    }

    function EL(FF, LF, yF, EF, VF) {
      const UF = VL(FF);
      !(0, MF.J)(UF) && (0, zF.k)() && DF.b.getLobbyKnownPlayers(yF, LF, UF).then((FF => {
        !0 !== (null === EF || void 0 === EF ? void 0 : EF.aborted) && (0, zF.o)(FF.knownPlayers, VF)
      })).catch((FF => {
        console.warn("Couldn't read the lobby's friends and network players", FF), !0 !== (null === EF || void 0 === EF ? void 0 : EF.aborted) && (0, zF.o)([], VF)
      }))
    }

    function VL(FF) {
      return FF instanceof wF.d ? FF.getLobbyName() : FF
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const UL = 1e4;

    function ZL(FF, LF, yF, UF) {
      let ZF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        pF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ZF,
        uF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        HF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, XF.k)();
      const NF = performance.now();
      return (0, oF.f)(async function(FF, LF, yF, UF) {
        let ZF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          pF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          uF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          HF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, MF.J)(FF) && !(FF instanceof wF.d) && FF.length > RF.A) return console.error("Invalid lobby ID:", FF), EF.d.errorWithCode("This lobby link's name is too long. Ask for a new link.", VF.q.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let NF = (0, zF.e)(ZF);
        const rF = () => {
          (0, zF.g)(NF) && (0, zF.e)(pF)
        };
        uF && EL(FF, LF, yF, UF, NF);
        return await DF.b.matchmakePlayer(yF, FF, LF, (0, KF.c)(), HF, (0, IF.m)()).then((VF => {
          if (!1 === VF.succeeded) return rF(), (0, sF.g)(VF.failReason, VF.retryAfterMs);
          const {
            gameServerHost: ZF,
            lobbyName: pF,
            gameNameWithVariation: HF
          } = VF, AF = VL(FF);
          if (void 0 !== VF.knownPlayers || (0, MF.J)(AF)) {
            var CF;
            (0, zF.o)(null !== (CF = VF.knownPlayers) && void 0 !== CF ? CF : [], NF)
          } else {
            ((0, RF.X)(AF) !== (0, RF.X)(pF) || !(0, RF.q)(pF) && (0, qF.e)(HF) !== (0, qF.e)(LF)) && !0 !== (null === UF || void 0 === UF ? void 0 : UF.aborted) && (0, zF.g)(NF) ? (NF = (0, zF.e)(), EL(pF, HF, yF, UF, NF)) : !uF && !0 !== (null === UF || void 0 === UF ? void 0 : UF.aborted) && (0, zF.g)(NF) && EL(FF, LF, yF, UF, NF)
          }
          const JF = pL(cF.g.hostFor(ZF));
          return JF.isError() ? (rF(), JF.asError().forward()) : EF.d.value({
            endpoint: JF.getValue(),
            gameNameWithVariation: HF,
            lobbyName: pF
          })
        })).catch((FF => (console.error("Bad response from the matchmaking server:", FF), rF(), (0, sF.j)(FF))))
      }(FF, LF, yF, UF, pF, ZF, uF, HF).then((FF => ({
        result: FF,
        at: performance.now(),
        askedAt: NF
      }))))
    }

    function pL(FF) {
      const LF = WF.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(FF);
      return LF.isError() ? EF.d.errorWithCode(LF.asError().message, VF.q.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : EF.d.value(LF.getValue())
    }
    window.leaveGame = () => {
      (0, IF.p)("/")
    };
    var uL = yF(2669),
      HL = yF(430),
      NL = yF(42225),
      rL = yF(2384),
      AL = yF(2172),
      CL = yF(2611);

    function JL() {
      return !1 !== uL.c.get("canCustomiseChar")
    }
    let GL = !1;
    var eL = yF(7219),
      bL = yF(1516),
      vL = yF(894),
      QL = yF(42228),
      ML = yF(1667),
      wL = yF(6508),
      aL = yF(13093);
    let RL = !1;

    function qL() {
      return {
        joinStarted: ZF.c,
        language: bL.f.get().getCurrentLanguageCode()
      }
    }

    function gL() {
      return new Promise((FF => {
        (0, eL.r)(FF)
      }))
    }

    function fL() {
      (0, ZF.c)() || (0, aL.loadWasmPlayAhead)().catch((FF => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", FF)
      }))
    }

    function tL(FF) {
      (0, wL.c)(), RL || (0, QL.c)({
        step: "skip",
        reason: FF
      })
    }

    function XL() {
      (0, ZF.c)() ? tL("join_first"): (0, aL.importClientLoad)().then((async FF => {
        if ((0, ZF.c)()) return void tL("join_first");
        RL = !0, (0, ML.r)("prefetch");
        const LF = FF.startLoadAheadOfJoin(qL());
        (0, vL.i)((() => {
          (0, ZF.c)() || FF.probeWebgl2AheadOfJoin()
        })), await LF, (0, wL.c)(), (0, vL.i)(fL)
      }), (FF => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", FF), tL("chunk_failed")
      }))
    }
    var kL = yF(1084),
      PL = yF(1212),
      nL = yF(1379);

    function IL() {
      nL.userContextManager.getCurrentUserContext().then((FF => {
        FF.markTrafficCodeWanted()
      }), (() => {}))
    }
    let DL = null;

    function WL(FF, LF) {
      (DL ??= (0, jF.n)(lF.L).then((FF => !0 === FF), (() => !1)), DL).then((async yF => {
        if (!yF || !LF()) return;
        const EF = await (0, aL.loadWasmPlay)();
        LF() && EF.loadGameAheadOfCode(FF, LF)
      })).catch((() => {}))
    }

    function KL() {
      return Promise.all([yF.e(269), yF.e(272)]).then((() => yF(54527)))
    }

    function cL() {
      return yF.e(269).then((() => yF(54529)))
    }
    async function mL() {
      return await async function() {
        if ((0, eL.e)()) {
          if ((0, pF.g)()) try {
            await (0, eL.o)("wasm loads ahead");
            const FF = await (0, aL.importClientLoad)();
            RL = !0, (0, ML.r)("prefetch"), await Promise.race([FF.startLoadAheadOfJoin(qL()), gL()]), await (0, eL.o)("wasm previews");
            const {
              pagePreviews: LF
            } = await Promise.all([yF.e(221), yF.e(104), yF.e(119), yF.e(303), yF.e(288), yF.e(203), yF.e(286), yF.e(110), yF.e(285), yF.e(58), yF.e(200), yF.e(345), yF.e(306), yF.e(83)]).then((() => yF(54557)));
            LF().prefetch((0, eL.e)() ? eL.o : void 0)
          } catch (FF) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", FF)
          }
          await gL()
        }
      }(), (0, aL.loadWasmPreviews)()
    }
    GL || (GL = !0, document.addEventListener("keydown", (FF => {
      ! function(FF, LF) {
        if (!UF.b.get("isKeydownEnabled") || FF.repeat || (0, rL.e)(FF)) return;
        if ("Escape" !== FF.key && (0, rL.g)(FF.target)) return;
        const yF = FF.code;
        "Escape" === FF.key ? (0, AL.g)(FF) : CL.x.OpenSettingsPage.includes(yF) ? (0, AL.N)(FF, HL.m.SETTINGS) : CL.x.OpenSettings.includes(yF) ? (0, AL.K)(FF) : CL.x.OpenCharacterCustomization.includes(yF) ? (0, NL.b)() || (0, AL.N)(FF, HL.m.CUSTOMISATION, LF()) : CL.x.ShowDebugOverlay.includes(yF) && UF.b.set({
          showDebugOverlay: !UF.b.get("showDebugOverlay")
        })
      }(FF, JL)
    }))), (0, pF.g)() ? (0, ML.c)((() => {
      (0, HF.e)(XL)
    })) : tL("save_data");
    const hL = UF.b.get("router");
    null === hL ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function FF(LF) {
        if ((0, PL.f)(LF.state.location.pathname)) return IL(), void(0, aL.loadWasmPlay)().catch((() => {}));
        const yF = LF.subscribe((EF => {
          (0, PL.f)(EF.location.pathname) && (yF(), IL(), (0, kL.f)().then((() => {
            FF(LF)
          })))
        }))
      }(hL),
      function() {
        const {
          canUseShaderPacks: FF
        } = GF.featureFlags.settings;
        var LF, EF;
        (0, rF.k)(FF) && !(0, rF.h)(FF) && (LF = eF.g.getItem(vF), EF = Date.now(), "number" !== typeof LF || EF < LF || EF - LF >= QF) && (0, HF.e)((() => {
          (async function() {
            if ("landingPage" !== UF.b.get("gameState")) return;
            const FF = await (0, bF.h)();
            if (void 0 === (null === FF || void 0 === FF ? void 0 : FF.listing)) return;
            eF.g.setItem(vF, Date.now());
            const {
              followListingUpdates: LF
            } = await Promise.all([yF.e(104), yF.e(197), yF.e(198), yF.e(138)]).then((() => yF(54552)));
            await LF(FF, FF.listing) || eF.g.removeItem(vF)
          })().catch((FF => {
            console.error("Failed to check the shader pack listing for an update", FF)
          }))
        }))
      }(), AF.shaderPackPage.prefetchHint() && (0, pF.g)() && (0, HF.e)((() => {
        (0, ZF.c)() || (0, NF.d)() || (0, CF.shaderPackPresetTestUndecided)() || (0, JF.shaderPackPresetV2Undecided)() || (0, CF.shaderPackPresetTestLeftHere)() || (0, uF.c)() || ((0, rF.b)(!0), AF.shaderPackPage.loadAhead().finally((() => {
          (0, rF.b)(!1)
        })))
      }));
    const zL = function(FF) {
      const LF = function(FF) {
        return async function(LF, yF, UF, ZF, pF, uF, HF) {
          let {
            retrying: NF,
            state: rF
          } = LF;
          const AF = NF ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let CF, JF = performance.now();
          uF.addEventListener("abort", (() => {
            (0, zF.e)()
          }), {
            once: !0
          });
          const {
            serverWait: GF
          } = rF, eF = function() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return ZL(yF, UF, pF, uF, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, MF.J)(ZF)) {
            if (uF.aborted) return yL();
            const FF = yF instanceof wF.d || NF ? null : (0, BF.k)((0, BF.d)(yF, UF));
            let LF = await (null !== FF && void 0 !== FF ? FF : eF(!1, NF)),
              EF = null === FF ? LF : null;
            if (null !== FF && performance.now() - LF.at > UL && !uF.aborted) {
              const FF = await eF(!0);
              EF = FF, FF.result.isError() && !LF.result.isError() || (LF = FF)
            }
            const VF = await (0, sF.q)(LF, (FF => eF(!1, !1, !0, FF)), GF);
            if (null === VF) return yL();
            VF !== LF && (EF = VF), null !== EF && (null === AF || void 0 === AF || AF.markAnswer("own", EF)), LF = VF;
            const ZF = LF.result;
            if (JF = LF.at, uF.aborted || PF.d.matchmakingEnded(ZF.isError() ? null : LF.at), ZF.isError()) {
              const FF = ZF.asError();
              return console.log("Join room did not succeed, reason:", FF.message), FF.forward()
            }
            CF = ZF.getValue(), cF.g.afterMatchmade(CF.endpoint)
          } else {
            PF.d.skipPlayWait(), EL(yF, UF, pF, uF, (0, zF.e)());
            const FF = pL(ZF.replace("https://", "").replace("http://", ""));
            if (FF.isError()) return FF.asError().forward();
            CF = {
              endpoint: FF.getValue(),
              gameNameWithVariation: UF,
              lobbyName: yF instanceof wF.d ? yF.getLobbyName() : yF
            }
          }
          if (uF.aborted) return yL();
          console.log(`Connecting to ${CF.gameNameWithVariation} in lobby ${CF.lobbyName} on game server ${CF.endpoint}`), gF.j.Hr("matchmakeAndPlayStepCompleted", {
            step: VF.q.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, tF.i)((0, MF.J)(ZF) ? AF : null), rF.loadStartMarked || (kF.e.markGameLoadStart((0, mF.g)()), rF.loadStartMarked = !0), (0, IF.x)({
            websocketUrl: CF.endpoint,
            gameNameWithVariation: CF.gameNameWithVariation,
            lobbyName: CF.lobbyName
          }), gF.j.Hr("loadingScreenState", "loadingPage:loadingGame");
          const bF = async () => {
            const FF = await async function(FF, LF, yF) {
              const EF = await (0, sF.q)(await FF(!1, !1), (LF => FF(!0, LF)), yF);
              if (null === EF) return yL();
              const VF = EF.result;
              if (!VF.isError() && !LF.aborted) {
                const {
                  endpoint: FF,
                  gameNameWithVariation: LF,
                  lobbyName: yF
                } = VF.getValue();
                (0, IF.x)({
                  websocketUrl: FF,
                  gameNameWithVariation: LF,
                  lobbyName: yF
                })
              }
              return VF
            }(((FF, LF) => eF(!1, !0, FF, LF)), uF, GF);
            return FF.isError() || (CF = FF.getValue(), JF = performance.now()), FF
          }, vF = !(0, MF.J)(ZF), QF = LF => FF({
            place: CF,
            userContext: pF,
            direct: vF,
            matchedAt: JF,
            rematch: bF
          }, LF), RF = () => (0, aF.l)(new URL(CF.endpoint).hostname), qF = RF() ? performance.now() : null, XF = vF ? {
            result: await QF(uF),
            blockedAt: null,
            failureChecked: !1
          } : await async function(FF, LF, yF) {
            const EF = new fF.e(yF),
              VF = new AbortController;
            let UF = null,
              ZF = !1,
              pF = null;
            const uF = cF.g.checkStalledJoin(FF, VF.signal, (() => ZF)).then((FF => {
              pF = FF, "blocked" === FF && (UF = performance.now(), EF.controller.abort())
            }));
            try {
              const FF = await LF(EF.signal);
              return ZF = FF.isError() && void 0 !== FF.asError().debugResult.gameServerUnreachable, VF.abort(), ZF && await uF, {
                result: FF,
                blockedAt: UF,
                failureChecked: "reported" === pF
              }
            } finally {
              VF.abort(), EF.unfollow()
            }
          }(CF.endpoint, QF, uF);
          let DF = null !== qF && void 0 !== qF ? qF : XF.blockedAt,
            WF = XF.result;
          const KF = () => null === DF ? null : performance.now() - DF,
            oF = WF.isError() && !0 === WF.asError().debugResult.rematch,
            SF = oF && !NF;
          let lF = null;
          if (!WF.isError() || vF || uF.aborted || oF || null !== XF.blockedAt || XF.failureChecked || (lF = await cF.g.afterJoinFailed(CF.endpoint, WF.asError().debugResult, KF())), WF.isError() && !vF && ("reroute" === lF || !uF.aborted && (SF || null !== XF.blockedAt))) {
            if (oF || (DF ??= performance.now(), gF.j.Hr("gameServerRouteSwitched")), uF.aborted) return LL(DF), yL();
            console.log("Matchmaking again"), rF.matchmadeAgain = !0;
            const FF = await bF();
            if (FF.isError()) return FF.asError().forward();
            if (uF.aborted) return LL(DF), yL();
            WF = await QF(uF), lF = null, !WF.isError() || uF.aborted || oF && !RF() || (lF = await cF.g.afterJoinFailed(CF.endpoint, WF.asError().debugResult, KF()))
          }
          if (WF.isError() && "retry" === lF && !uF.aborted && cF.g.takeAutoRetry()) {
            if (!await cF.g.waitToRetry(uF)) return yL();
            console.log("Joining through Cloudflare again"), rF.matchmadeAgain = !0;
            const FF = await bF();
            if (uF.aborted) return yL();
            if (FF.isError()) return cF.g.afterAutoRetryFailed(null), WF.asError().forward();
            if (WF = await QF(uF), WF.isError() && !uF.aborted) {
              const FF = WF.asError().debugResult;
              await cF.g.afterJoinFailed(CF.endpoint, FF, null), cF.g.afterAutoRetryFailed(FF)
            } else if (!WF.isError()) {
              var OF;
              cF.g.afterAutoRetryJoined(null !== (OF = KF()) && void 0 !== OF ? OF : 0)
            }
          }
          return WF.isError() ? (!0 === WF.asError().debugResult.hL && uF.aborted && LL(DF), WF.asError().forward()) : (cF.g.afterJoined(CF.endpoint), gF.j.Hr("joinedGame", {
            gameNameWithVariation: CF.gameNameWithVariation,
            lobbyName: CF.lobbyName
          }), (0, nF._)(), (0, hF.e)(), EF.d.value({
            gameNameWithVariation: CF.gameNameWithVariation,
            lobbyName: CF.lobbyName
          }))
        }
      }(FF);
      return function() {
        for (var FF = arguments.length, yF = new Array(FF), EF = 0; EF < FF; EF++) yF[EF] = arguments[EF];
        const [VF, , UF, , ZF, pF] = yF, uF = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new sF.d(ZF, (FF => {
            gF.j.Hr("waitingForServer", FF)
          }))
        };
        return FL((FF => LF({
          retrying: FF,
          state: uF
        }, ...yF)), {
          direct: !(0, MF.J)(UF),
          quickPlay: (0, MF.J)(VF),
          updateRejoin: pF,
          review: (0, IF.m)(),
          matchmadeAgain: () => uF.matchmadeAgain
        }, ZF)
      }
    }((async function(FF, LF) {
      let {
        place: yF,
        userContext: UF,
        direct: ZF,
        matchedAt: pF,
        rematch: uF
      } = FF;
      const HF = ZF ? 1 / 0 : pF;
      let NF;
      try {
        NF = await (0, aL.loadWasmPlay)()
      } catch (rF) {
        return console.error("The wasm client did not load:", rF), (0, IF.x)({
          websocketUrl: null
        }), EF.d.errorWithCode(String(rF), VF.q.CONNECT_TO_GAME_SERVER, {
          error: rF,
          severity: LF.aborted ? "low" : "medium",
          hL: LF.aborted
        })
      }
      return NF.playWasmGame({
        userContext: UF,
        place: yF,
        matchedAt: HF,
        rematch: uF
      }, LF)
    }));

    function BL() {
      return (0, aL.loadWasmPlay)().catch((() => {})), zL(...arguments)
    }
  },
  9533: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => NF,
      g: () => CF
    });
    var EF = yF(9547),
      VF = yF(36),
      UF = yF(784),
      ZF = yF(1494),
      pF = yF(2509),
      uF = yF(9539),
      HF = yF(2455);
    const NF = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      rF = "gameServerRoute";
    async function AF(FF) {
      if (!FF.ok) {
        const LF = await FF.text().catch((() => ""));
        return 403 === FF.status && LF === EF.d ? "ipv6Refused" : "other"
      }
      const LF = await FF.json().catch((() => null));
      return "object" === typeof LF && null !== LF && Number.isFinite(LF.version) ? "ours" : "other"
    }
    const CF = new class {
      constructor(FF) {
        this.deps = FF, this.autoRetriesLeft = 1, this.aliasFailedAt = null
      }
      hostFor(FF) {
        return (0, EF.m)(FF) && this.holdsAlias() ? (0, EF.g)(FF) : FF
      }
      async afterJoinFailed(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const VF = new URL(FF).hostname;
        return (0, EF.l)(VF) ? await this.afterAliasJoinFailed(VF, LF, yF) : void 0 !== LF.gameServerUnreachable && this.checksJoinsTo(VF) && this.settle(await this.check(VF)) ? "reroute" : null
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
      async waitToRetry(FF) {
        const LF = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(LF, FF).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(FF) {
        this.deps.enabled && this.deps.br("game_server_route", "cf_retry_joined", FF)
      }
      afterAutoRetryFailed(FF) {
        if (!this.deps.enabled) return;
        if (null === FF) return void this.deps.br("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: LF
        } = FF;
        void 0 === LF ? this.deps.br("game_server_route", "cf_retry_failed:other", 0) : "refused" === LF.at ? this.deps.br("game_server_route", "cf_retry_failed:refused", LF.code) : this.deps.br("game_server_route", `cf_retry_failed:${LF.at}`, LF.code)
      }
      afterMatchmade(FF) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const LF = (0, EF.l)(new URL(FF).hostname);
        this.deps.br("game_server_route", LF ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(FF, LF, yF) {
        const EF = new URL(FF).hostname;
        if (!this.deps.enabled || !this.checksJoinsTo(EF) || !await this.deps.seatLegs.whenSlow(LF)) return null;
        const VF = this.deps.seatLegs.answered,
          UF = await this.check(EF);
        return yF() ? this.settle(UF) ? "blocked" : "reported" : "blocked" !== UF.outcome || LF.aborted || this.deps.seatLegs.answered !== VF ? null : (this.settle(UF), "blocked")
      }
      afterAliasJoinLeft(FF) {
        this.deps.enabled && this.deps.br("game_server_route", "cf_join_left", FF)
      }
      afterJoined(FF) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const LF = new URL(FF).hostname,
          yF = (0, EF.l)(LF);
        if (yF) this.deps.br("game_server_route", "cf_join", 0);
        else if (!(0, EF.m)(LF) || this.deps.random() >= .01) return;
        const VF = yF ? (0, EF.i)(LF) : LF;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(VF, "direct", "direct_failed"), await this.reportRtt((0, EF.g)(VF), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(FF, LF, yF) {
        var EF;
        let {
          gameServerUnreachable: VF,
          joinFailure: UF
        } = LF;
        return void 0 === UF ? null : "refused" === UF.at ? (this.deps.br("game_server_route", "cf_join_refused", UF.code), null) : (this.deps.br("game_server_route", `cf_join_failed:${UF.at}`, UF.code), null !== yF && this.deps.br("game_server_route", "cf_failed_since_route", yF), this.aliasFailedAt = this.deps.now(), void 0 === VF ? null : "cloudflare" === (null === (EF = this.stored()) || void 0 === EF ? void 0 : EF.route) && "ours" === (await this.probeHost(FF)).answer ? "cloudflare" === this.heldRoute() && NF.has(UF.at) ? "retry" : null : (this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(FF) {
        return (0, EF.m)(FF) && "direct" !== this.heldRoute()
      }
      settle(FF) {
        let {
          outcome: LF,
          cfMs: yF
        } = FF;
        return this.deps.br("game_server_route", LF, yF), "blocked" === LF && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(FF) {
        const LF = this.probeHost((0, EF.g)(FF));
        if ("none" !== (await this.probeHost(FF)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: yF,
          ms: VF
        } = await LF;
        return "ours" !== yF && "ipv6Refused" !== yF ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(FF)).answer ? {
          outcome: "direct_reachable",
          cfMs: VF
        } : {
          outcome: "ipv6Refused" === yF ? "blocked_ipv6" : "blocked",
          cfMs: VF
        }
      }
      async reportRtt(FF, LF, yF) {
        const EF = "ours" === (await this.probeHost(FF)).answer ? await this.probeHost(FF) : null;
        "ours" === (null === EF || void 0 === EF ? void 0 : EF.answer) ? this.deps.br("game_server_rtt", LF, EF.ms): this.deps.br("game_server_rtt", yF, 0)
      }
      probeHost(FF) {
        return this.deps.probe(`https://${FF}/version`, 8e3)
      }
      stored() {
        return function(FF) {
          if ("object" !== typeof FF || null === FF) return null;
          const {
            route: LF,
            until: yF
          } = FF;
          return "cloudflare" !== LF && "direct" !== LF || "number" !== typeof yF ? null : {
            route: LF,
            until: yF
          }
        }(this.deps.storage.getItem(rF))
      }
      heldRoute() {
        const FF = this.stored();
        return null !== FF && FF.until > this.deps.now() ? FF.route : null
      }
      store(FF) {
        this.deps.storage.setItem(rF, FF)
      }
    }({
      storage: VF.g,
      probe: async function(FF, LF) {
        const yF = performance.now(),
          EF = await (0, ZF.r)(FF, {
            cache: "no-store"
          }, LF, (async FF => {
            const LF = Math.round(performance.now() - yF);
            return {
              answer: await AF(FF),
              ms: LF
            }
          }));
        return null !== EF && void 0 !== EF ? EF : {
          answer: "none",
          ms: 0
        }
      },
      br: HF.H,
      enabled: !(0, UF.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: FF => new Promise((LF => {
        setTimeout(LF, FF)
      })),
      sleep: pF.b,
      seatLegs: uF.k
    })
  },
  42209: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => AF,
      e: () => NF,
      g: () => CF,
      k: () => rF
    });
    var EF = yF(439),
      VF = yF(1056),
      UF = yF(1162),
      ZF = yF(36);
    const pF = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      uF = "playSessionGameNameWithVariation",
      HF = "wasMatchmakePlayer";

    function NF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZF.j;
      (0, UF.f)(FF, pF)
    }

    function rF() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZF.j).setItem(HF, !0)
    }

    function AF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZF.j;
      return (0, UF.d)(FF, pF)
    }

    function CF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZF.j;
      const yF = (0, UF.d)(LF, pF),
        NF = function(FF) {
          const LF = FF.getItem(uF);
          return "string" !== typeof LF ? null : LF
        }(LF),
        rF = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZF.j).getItem(HF)
        }(LF);
      let AF;
      return AF = null !== yF && null !== NF && (0, UF.e)(LF, pF) && function(FF, LF, yF) {
          const VF = (0, EF.Cb)(FF),
            UF = (0, EF.Cb)(LF),
            ZF = (0, EF.wb)(FF),
            pF = (0, EF.wb)(LF);
          return !(VF !== UF || !yF) || VF === UF && ZF === pF
        }(NF, FF, rF) ? yF : (0, VF.f)(), (0, UF.g)(LF, pF, AF), LF.setItem(uF, FF),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZF.j).removeItem(HF)
        }(LF), AF
    }
  },
  42206: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => tF,
      e: () => XF
    });
    var EF = yF(713),
      VF = yF(144),
      UF = yF(970),
      ZF = yF(5628),
      pF = yF(705),
      uF = yF(3869),
      HF = yF(439),
      NF = yF(716),
      rF = yF(2484),
      AF = yF(1620),
      CF = yF(6966),
      JF = yF(104),
      GF = yF(784),
      eF = yF(2378),
      bF = yF(736),
      vF = yF(42209),
      QF = yF(36),
      MF = yF(1153),
      wF = yF(2191),
      aF = yF(973),
      RF = yF(41806),
      qF = yF(1765),
      gF = yF(39167),
      fF = yF(2250);

    function tF() {
      var FF, LF;
      return [...null !== (FF = navigator.languages) && void 0 !== FF ? FF : [null !== (LF = navigator.language) && void 0 !== LF ? LF : "none"], "En-Gb"]
    }

    function XF(FF, LF, yF, XF, kF) {
      const PF = (0, EF.e)(LF) ? (0, EF.k)(LF) : null,
        nF = FF.isLoggedIn() && void 0 !== (0, VF.b)(UF.o, GF.siteUsed) ? (0, aF.h)() : null,
        {
          review: IF
        } = (0, qF.b)(),
        DF = {
          cookies: (0, eF.getAllCookiesForGameNameWithVariation)(LF),
          isMobile: (0, JF.isMobile)(),
          isUsingCustomGameTexturePack: null !== PF && kF(PF),
          generalCookies: {
            joinDiscord: !!QF.g.getItem("DiscordPressed"),
            newGo: CF.c,
            ...(0, wF.f)(FF.getMetricsCookies()),
            trafficCode: XF,
            compliance: JF.compliance,
            [ZF.d]: String(!(0, gF.d)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, JF.getBrowserName)(),
            version: (0, JF.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, JF.getPlatformType)(),
            deviceType: (0, bF.c)()
          },
          isLoggedIn: FF.isLoggedIn(),
          lobbyName: yF,
          languages: tF(),
          version: pF.d,
          siteUsed: GF.siteUsed,
          subsiteUsed: GF.subsiteUsed,
          playSessionId: (0, vF.g)(LF),
          visitSessionId: (0, MF.getVisitSessionId)(),
          clientReason: rF.p.reason,
          budgetBasis: (0, RF.f)(),
          utcOffsetMinutes: (0, uF.k)(),
          inputClass: (0, fF.b)(),
          ...null !== AF.p && {
            diagClaim: AF.p.claimId
          },
          ...null !== nF && {
            webGpuLoss: nF
          },
          ...null !== IF && {
            review: IF
          }
        };
      return null !== PF && (0, HF.rc)(PF) ? (DF.lobbyName = (0, EF.d)(PF, (0, EF.h)(LF), yF), {
        roomName: `classic_${NF.g}`,
        joinOptions: DF
      }) : {
        roomName: LF,
        joinOptions: DF
      }
    }
  },
  42228: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF
    });
    var EF = yF(1616);

    function VF(FF) {
      const LF = Math.round(performance.now());
      if ("finish" === FF.step) {
        const {
          tookMs: yF,
          ...VF
        } = FF;
        (0, EF.logClientMeasurement)("wasm_load_ahead", {
          ms: LF,
          took: Math.round(yF)
        }, VF)
      } else(0, EF.logClientMeasurement)("wasm_load_ahead", {
        ms: LF
      }, FF)
    }
  },
  9547: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => uF,
      g: () => VF,
      i: () => UF,
      l: () => ZF,
      m: () => pF
    });
    const EF = "cf-";

    function VF(FF) {
      return `${EF}${FF}`
    }

    function UF(FF) {
      return FF.slice(EF.length)
    }

    function ZF(FF) {
      return FF.startsWith(VF("game-server-"))
    }

    function pF(FF) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(FF)
    }
    const uF = "ipv6_unsupported"
  },
  42223: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF
    });
    var EF = yF(126);

    function VF(FF) {
      var LF, yF;
      return null !== (LF = null === (yF = (0, EF.s)(FF)) || void 0 === yF ? void 0 : yF.defaultListedVariation) && void 0 !== LF ? LF : FF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);