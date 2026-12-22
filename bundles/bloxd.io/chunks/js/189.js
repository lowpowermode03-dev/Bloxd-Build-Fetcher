export const id = 189;
export const ids = [189];
export const modules = {
  12903: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => ZL
    });
    var AI = eI(1929),
      XI = eI(26),
      aI = eI(7078),
      KI = eI(73),
      SI = eI(1840);
    var fI = eI(2532),
      GI = eI(1921),
      uI = eI(1736),
      yI = eI(1438),
      TI = eI(12907),
      HI = eI(12913),
      vI = eI(12915),
      cI = eI(3015),
      JI = eI(707),
      BI = eI(1374),
      hI = eI(1433),
      pI = eI(29),
      zI = eI(1490),
      dI = eI(2294),
      CI = eI(121),
      wI = eI(813),
      mI = eI(2882),
      UI = eI(1702),
      sI = eI(1828),
      WI = eI(5943);

    function FI() {
      (0, sI.f)();
      const II = () => {
          setTimeout(sI.w, 0)
        },
        LI = LI => {
          (function(II) {
            return !/^F\d+$/.test(II.key) && (0, WI.d)(II)
          })(LI) && II()
        };
      return window.addEventListener("click", II), window.addEventListener("keydown", LI), () => {
        window.removeEventListener("click", II), window.removeEventListener("keydown", LI)
      }
    }
    var lI = eI(6287),
      nI = eI(6823),
      DI = eI(6629),
      OI = eI(6531),
      MI = eI(6086),
      NI = eI(3030),
      ZI = eI(139),
      jI = eI(9930),
      QI = eI(146),
      iI = eI(426),
      VI = eI(733),
      EI = eI(6562),
      xI = eI(424),
      YI = eI(1905),
      rI = eI(1743),
      RI = eI(12922),
      qI = eI(5891),
      tI = eI(1336);

    function gI() {
      (0, KI.useEffect)((() => {
        qI.d.skipPlayWait()
      }), [])
    }

    function PI(II) {
      let {
        onApply: LI,
        onSkip: eI
      } = II;
      const {
        t: AI
      } = (0, yI.C)();
      return gI(), (0, tI.jsx)(rI.m, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, tI.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [AI("customTexturePack:downloadPrompt"), (0, tI.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: AI("customTexturePack:authorWarning")
          }), (0, tI.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: AI("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: LI
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: eI
        }
      })
    }

    function bI(II) {
      let {
        onRetry: LI,
        onSkip: eI
      } = II;
      return gI(), (0, tI.jsx)(rI.m, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: LI
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: eI
        }
      })
    }
    async function kI(II, LI) {
      let eI = !1;
      const AI = uI.NotificationProvider.showCustomPopup({
          body: LI => II((() => {
            eI = !0, LI()
          }), LI),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        XI = () => {
          AI.tearDownNotification()
        };
      return null === LI || void 0 === LI || LI.addEventListener("abort", XI, {
        once: !0
      }), await AI.getResult(), null === LI || void 0 === LI || LI.removeEventListener("abort", XI), eI && !(null !== LI && void 0 !== LI && LI.aborted)
    }

    function oI() {
      return kI(((II, LI) => (0, tI.jsx)(PI, {
        onApply: II,
        onSkip: LI
      })))
    }
    oI.failed = (II, LI) => {
      return (0, YI.c)(LI) ? Promise.resolve(!1) : kI(((II, LI) => (0, tI.jsx)(bI, {
        onRetry: II,
        onSkip: LI
      })), eI);
      var eI
    };
    let IL = {
      wanted: !1
    };
    let LL = null;

    function eL(II) {
      II.setGamePackConfirm(oI), LL = II
    }
    var AL = eI(1167),
      XL = eI(6548),
      aL = eI(6518),
      KL = eI(2360),
      SL = eI(12928),
      fL = eI(2337),
      GL = eI(12935),
      uL = eI(2951),
      yL = eI(12939),
      TL = eI(6316);
    class HL extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var vL = eI(7159),
      cL = eI(12943),
      JL = eI(1576),
      BL = eI(2290),
      hL = eI(12949),
      pL = eI(1110),
      zL = eI(12952),
      dL = eI(1897),
      CL = eI(1135),
      wL = eI(3220),
      mL = eI(791);

    function UL() {
      !(0, mL.f)("portrait_fov_v1") && (0, CL.h)() && ((0, mL.l)("portrait_fov_v1"), (0, wL.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, dL.flushClientAnalyticsEvents)())
    }
    var sL = eI(1097);

    function WL(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, jI.g)();
      const XI = (0, jI.f)((0, ZI.d)(II, LI), AI);
      return void 0 === eI ? XI : (0, ZI.p)(XI, eI)
    }

    function FL() {
      fI.gameBridge.send("setLookSensitivity", (0, zL.d)())
    }
    const lL = 45e3;

    function nL(II) {
      return cI.e.setupDiscordLobby(II, "classic").then((() => ({
        next: "matchmake",
        discordContext: II
      }))).catch((II => (console.error("Failed to setup discord lobby", II), {
        next: "back"
      })))
    }

    function DL(II) {
      switch (II.next) {
        case "joinWithContext":
          return nL(II.discordContext);
        case "discordLogin":
          return {
            next: "discordLogin"
          };
        case "joinByName":
          return {
            next: "matchmake"
          }
      }
    }

    function OL(II) {
      if (null === II || void 0 === II || !II.isError()) return !1;
      const LI = II.asError();
      return LI.code === JI.o.REQUEST_TO_MATCHMAKING && !(0, BL.d)(LI.debugResult.error)
    }

    function ML(II) {
      return !0 === (null === II || void 0 === II ? void 0 : II.isError()) && !0 === II.asError().debugResult.serverWaitEnded
    }
    async function NL(II, LI, eI, AI) {
      const KI = (0, vL.J)(LI);
      async function SI(II, LI, eI, SI) {
        if (SI.aborted) return null;
        null === XI.e.get("gameEntrySource") && (0, XI.m)("directPlayUrl"), (0, RI.loadWasmPlay)().catch((() => {})), XI.e.set({
          gameState: "findingLobby"
        }), pI.i.zy("loadingScreenState", "loadingPage:findingLobby");
        const GI = await BI.userContextManager.getCurrentUserContext();
        GI.markTrafficCodeWanted(), GI.playerHasRank("admin") || fI.gameBridge.send("setRequestedReview", null), fI.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: LI,
          discordContext: II instanceof iI.g ? II.getSerialisableParams() : null
        });
        const uI = qI.d.playInputAt();
        (0, KL.h)(null !== uI && void 0 !== uI ? uI : performance.now()), AI.fromTap = null !== uI, AI.mark("phase_join_started");
        const yI = await async function(II, LI, eI, AI, XI, KI, SI) {
          try {
            await (0, sL.i)(aI.reqLibsLoadedPromise, lL, "Required libraries timed out")
          } catch (fI) {
            const II = fI instanceof sL.d ? `Required libraries still loading after ${lL/1e3} s: ${(0,aI.requiredLibsPending)().join(", ")}` : fI.toString();
            return zI.c.errorWithCode(II, JI.o.LOAD_REQUIRED_LIBS, {
              error: fI,
              severity: "medium"
            })
          }
          return pI.i.zy("matchmakeAndPlayStepCompleted", {
            step: JI.o.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), SI.mark("phase_libs"), (0, aI.matchmakeAndPlayMaybeUnloaded)(II, LI, eI, AI, XI, KI, SI)
        }(II, LI, eI, GI, SI, KI, AI), TI = yI.isError() ? yI.asError() : null;
        if (SI.aborted) return TI && (0, GL.h)(yI), fI.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== TI && void 0 !== TI && TI.debugResult.VL) return console.log("Join cancelled:", TI.message), null;
        if (TI) return yI;
        const {
          gameNameWithVariation: HI,
          lobbyName: vI
        } = yI.getValue();
        return FL(), (0, JL.lb)().setGameViewShown(!0), GI.recordJoin(HI, vI), (0, EI.e)(HI), (0, UI.ab)(), yI
      }
      return KI && (0, XI.m)("updateRejoin"), (0, uL.l)((async XI => {
        AI.mark("phase_prepared");
        const aI = hI.k.waitOnCheckFromPlay();
        try {
          var GI;
          let AI = II,
            aI = await SI(AI, LI, eI, XI);
          for (let II = 0; KI && II < vL.p; II++) {
            if (ML(aI)) {
              if ("string" !== typeof AI || !(0, xI.v)(AI)) break;
              II = vL.p - 1, (0, cL.j)(XI)
            }
            if (!OL(aI) || !await (0, vL.L)((0, vL.v)(II), XI)) break;
            AI = (0, vL.z)(AI, II + 1, "string" === typeof AI && (0, xI.v)(AI)), aI = await SI(AI, LI, eI, XI)
          }
          return null !== (GI = aI) && void 0 !== GI && GI.isError() && (0, GL.h)(aI), aI
        } catch (uI) {
          if ((0, fL.reportClientError)("matchmake_failed", uI, "unexpected"), fI.gameBridge.send("leaveGame", {
              reloadPath: XI.aborted ? null : "/"
            }), XI.aborted) return null;
          throw uI
        } finally {
          aI()
        }
      }), (async II => {
        var eI;
        if (KI) return;
        const AI = (0, UI.J)();
        null !== AI && (await AI, II.aborted) || (null !== (eI = QI.d[LI]) && void 0 !== eI && eI.playAdBeforeMatchmaking ? (qI.d.skipPlayWait(), await new Promise((II => {
          (0, UI.qb)((() => {
            II(!0)
          }), "video_start")
        }))) : (0, UI.qb)((() => {}), "video_start"))
      }))
    }

    function ZL() {
      const {
        t: II
      } = (0, yI.C)(), LI = (0, GI.useNavigatePreserveSearch)(), eI = (0, AI.r)(), cI = (0, AI.z)(), hI = (0, KI.useRef)({
        t: II,
        navigate: LI
      });
      hI.current = {
        t: II,
        navigate: LI
      };
      const WI = (0, KI.useRef)("");
      WI.current = eI.pathname + eI.search;
      const {
        gameState: ZI,
        clientEscMenuOptions: iI
      } = (0, XI.n)(["gameState", "clientEscMenuOptions"]), EI = (0, KI.useRef)(null), YI = (0, KI.useRef)(!1), rI = (0, KI.useRef)(!1), [gI, PI] = (0, KI.useState)(0);
      (0, SI.i)(JL.c, (() => {
        rI.current = !0, PI((II => II + 1))
      })), (0, KI.useEffect)((() => () => {
        pI.i.zy("leftPlayPage")
      }), []), (0, uL.o)(), (0, uL.s)(), (0, KI.useEffect)((() => {
        let II = !0;
        return (0, RI.loadWasmPlay)().then((LI => {
          II && eL(LI)
        })).catch((() => {})), () => {
          var LI;
          II = !1, IL.wanted = !1, null === (LI = LL) || void 0 === LI || LI.setGamePackConfirm(null), LL = null
        }
      }), []), (0, KI.useEffect)((() => {
        var II, LI, AI, KI;
        const SI = rI.current;
        rI.current = !1;
        const {
          t: yI,
          navigate: sI
        } = hI.current, FI = (0, AL.n)(cI, eI.search);
        if (cI.lobbyName && !new URLSearchParams(eI.search).has("lobby")) return void sI(WL(FI.gameNameWithVariation, FI.lobbyName, FI.review), {
          replace: !0
        });
        let lI = Promise.resolve({
          next: "matchmake"
        });
        const ZI = (0, AL.h)(eI.pathname, FI.lobbyName, XI.e.get("discordContext"));
        if (eI.pathname === AL.e) {
          if (null === ZI) return void sI("/")
        } else if (!FI.gameNameWithVariation || !(0, xI.s)(FI.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${FI.gameNameWithVariation}`), void sI(-1);
        const iI = EI.current;
        if (!SI && null !== iI && FI.gameNameWithVariation === iI.gameNameWithVariation && FI.lobbyName === iI.lobbyName) return;
        if (fI.gameBridge.latest("connectedGame").replay) return void(0, uL.j)(null);
        if ("releaseCountdown" === (null === (II = (0, NI.i)(FI.gameNameWithVariation)) || void 0 === II ? void 0 : II.type)) return console.error(`Game hasn't been released yet: ${FI.gameNameWithVariation}`), void sI(-1);
        null !== ZI ? lI = nL(ZI) : (0, wI.isDiscordClient)() && (0, AL.k)(FI.lobbyName) && (lI = (0, AL.l)(FI.lobbyName, {
          getActivitySdk: () => UI.bloxdSdkManager.discordActivity(),
          getUserContext: () => BI.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: XL.e
        }).then(DL, (() => ({
          next: "matchmake"
        }))));
        const gI = YI.current;
        YI.current = !1, (0, UI.V)(), fI.gameBridge.send("setRequestedReview", null !== (LI = FI.review) && void 0 !== LI ? LI : null), XI.e.set({
          gameState: "loadingScreen"
        });
        const PI = function() {
            IL.wanted = !1;
            const II = {
              wanted: !0
            };
            return IL = II, () => II.wanted
          }(),
          bI = new SL.e,
          kI = FI.gameNameWithVariation,
          oI = void 0 !== kI && (0, VI.l)(kI);
        let LL = Promise.resolve();
        if (kI) {
          const II = Promise.all([(0, RI.loadWasmPlay)(), BI.userContextManager.getCurrentUserContext()]).then((II => {
            let [LI, eI] = II;
            if (bI.mark("phase_pack_begin"), PI()) return (0, hL.j)(), eL(LI), LI.packForGame(kI, eI, PI)
          })).catch((II => {
            console.error("Failed to check for custom texture pack", II)
          })).then((() => {
            bI.mark("phase_pack")
          }));
          LL = II;
          const LI = oI ? II : (0, RI.loadWasmPlay)().catch((() => {})),
            eI = lI;
          lI = LI.then((() => eI))
        }(0, hL.l)(LL);
        const fL = {
          game: FI.gameNameWithVariation,
          custom: oI,
          lobbyName: null !== (AI = FI.lobbyName) && void 0 !== AI ? AI : null,
          direct: null !== FI.directJoinVmUrl && void 0 !== FI.directJoinVmUrl,
          discord: null !== ZI || (0, AL.k)(FI.lobbyName),
          adBeforeMatchmaking: void 0 !== kI && !0 === (null === (KI = QI.d[kI]) || void 0 === KI ? void 0 : KI.playAdBeforeMatchmaking),
          afterAnother: null !== EI.current || (0, uL.b)()
        };
        (0, yL.k)(null), (0, TL.d)();
        const GL = void 0 === (vL = fL).game || vL.custom || vL.direct || vL.discord || vL.adBeforeMatchmaking || vL.afterAnother ? null : () => {
          (0, KL.f)(function() {
            var II;
            return null !== (II = qI.d.playInputAt()) && void 0 !== II ? II : performance.now()
          }()),
          function(II, LI, eI, AI) {
            const XI = (0, yL.i)();
            aI.matchmakingLibrariesPromise.then((II => {
              II.loadGameAheadOfCode(LI, AI)
            })).catch((() => {})), (0, yL.k)({
              key: (0, yL.f)(II, LI),
              settled: Promise.all([aI.matchmakingLibrariesPromise, BI.userContextManager.getCurrentUserContext()]).then((AI => {
                let [aI, KI] = AI;
                if ((0, yL.i)() !== XI) throw new HL;
                return eI.mark("phase_ahead_sent"), aI.matchmakeForAhead(II, LI, KI).then((II => (eI.markAnswer("ahead", II), II)))
              })).catch((II => ({
                result: II instanceof HL ? zI.c.errorWithCode(II.message, JI.o.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  VL: !0
                }) : zI.c.errorWithCode(String(II), JI.o.REQUEST_TO_MATCHMAKING, {
                  error: II,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(fL.lobbyName, fL.game, bI, dL)
        };
        var vL;
        const cL = null !== EI.current;
        EI.current = null, (0, uL.j)(null);
        const JL = () => {
          gI || fI.gameBridge.latest("connectedGame").review ? (0, GI.navigateToHomePage)() : (YI.current = cL, sI(-1))
        };
        let pL = !1;
        const zL = eI.pathname + eI.search,
          dL = () => !pL && WI.current === zL;
        return (0, yL.d)(lI, GL, (II => {
          let {
            next: LI,
            discordContext: eI
          } = II;
          dL() && (bI.mark("phase_gate"), "matchmake" === LI ? NL(null !== eI && void 0 !== eI ? eI : FI.lobbyName, eI ? "classic" : FI.gameNameWithVariation, FI.directJoinVmUrl, bI).then((II => {
            if (null !== II && dL())
              if (II.isError()) {
                var LI, eI;
                const AI = II.asError(),
                  aI = null !== (LI = AI.debugResult.severity) && void 0 !== LI ? LI : "high";
                if (pI.i.zy("joinFailed", {
                    step: null !== (eI = AI.code) && void 0 !== eI ? eI : null,
                    severity: aI
                  }), (0, BL.d)(AI.debugResult.error)) return void BL.e.reload();
                if (AI.code === JI.o.SHADER_PACK) return void(0, aL.c)(AI.message, sI);
                const KI = XI.e.get("gameEntrySource"),
                  SI = (0, jI.g)(),
                  GI = AI.code === JI.o.INITIALISE_WEBGL ? (0, DI.b)() : null,
                  {
                    error: cI
                  } = AI.debugResult;
                let BI;
                if ((0, vI.d)(yI, AI)) BI = Promise.resolve(!1);
                else if (null !== GI) BI = (0, DI.h)(GI);
                else if (cI instanceof MI.n) BI = (0, OI.e)(cI);
                else {
                  let II;
                  switch (aI) {
                    case "low":
                      II = "face-diagonal-mouth";
                      break;
                    case "medium":
                      II = "face-worried";
                      break;
                    case "high":
                      II = "face-dizzy"
                  }
                  const LI = cI instanceof sL.d;
                  let eI = (0, TI.f)(AI.message);
                  LI ? eI = yI("general:gameFilesStalled") : AI.debugResult.gameServerUnreachable ? eI = yI((0, CI.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, HI.d)(AI.debugResult.joinFailure) && (eI = yI((0, HI.g)()));
                  BI = uI.NotificationProvider.showPromptPopup({
                    icon: II,
                    title: JI.I[AI.code],
                    subtitle: (0, tI.jsxs)(tI.Fragment, {
                      children: [eI, cI instanceof Error && !LI && (0, tI.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, tI.jsx)(nI.d, {
                          errorString: cI.stack
                        })
                      })]
                    }),
                    confirmText: yI("general:tryAgain"),
                    cancelText: yI("general:cancel")
                  }).getResult().then((II => !0 === II))
                }
                BI.then((II => {
                  if (II) {
                    (0, XI.m)(KI);
                    const II = WL(FI.gameNameWithVariation, FI.lobbyName, FI.review, SI);
                    "low" === aI ? sI(II) : (0, dI.reloadBloxd)(II)
                  }
                })), fI.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), JL()
              } else {
                const {
                  gameNameWithVariation: LI,
                  lobbyName: eI
                } = II.getValue();
                EI.current = {
                  gameNameWithVariation: LI,
                  lobbyName: eI
                };
                const AI = WL(LI, eI, FI.review);
                sI(AI, {
                  replace: !0
                })
              }
          })).catch((II => {
            if (!dL()) return;
            pI.i.zy("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const LI = (0, jI.g)();
            uI.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, tI.jsxs)(tI.Fragment, {
                children: [yI("homePage:pleaseCopyError"), (0, tI.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, tI.jsx)(nI.d, {
                    errorString: II.stack
                  })
                })]
              }),
              confirmText: yI("general:tryAgain"),
              cancelText: yI("general:cancel")
            }).getResult().then((II => {
              !0 === II && (0, dI.reloadBloxd)(WL(FI.gameNameWithVariation, FI.lobbyName, FI.review, LI))
            })), JL()
          })) : "discordLogin" === LI ? ((0, mI.e)(), (0, GI.navigateToHomePage)()) : sI(-1))
        }), dL), () => {
          pL = !0
        }
      }), [cI, eI.search, eI.pathname, gI]), (0, KI.useEffect)((() => {
        const II = "inGame" === ZI && (0, lI.j)();
        iI.disableFullscreen && (0, sI.j)() ? (0, sI.m)() : iI.disableFullscreen || !(0, sI.l)() || II || (0, sI.x)({
          automatic: !0
        })
      }), [ZI, iI]), (0, KI.useEffect)((() => {
        if ("inGame" === ZI && !iI.disableFullscreen && !(0, CI.isMobile)()) return FI()
      }), [ZI, iI.disableFullscreen]), (0, KI.useEffect)((() => {
        "inGame" === ZI && FL()
      }), [ZI, iI]), (0, KI.useEffect)((() => {
        if ("inGame" !== ZI) return;
        const II = (0, pL.s)(FL),
          LI = (0, pI.j)("appManagerUpdated|isTouchScreen", FL),
          eI = ((0, pL.o)() && UL(), (0, pL.s)((II => {
            II && UL()
          })));
        return () => {
          II(), LI(), eI()
        }
      }), [ZI]);
      const bI = function(II) {
          const LI = (0, XI.j)(II),
            [eI, AI] = (0, KI.useState)(0),
            [aI, fI] = (0, KI.useState)(!1);
          (0, SI.i)("gameJoined", (() => {
            (0, XI.j)(XI.e.get("gameState")) && (AI((II => II + 1)), fI(!0))
          })), (0, KI.useEffect)((() => {
            LI || fI(!1)
          }), [LI]);
          const GI = "inGame" === II;
          return {
            mounted: GI || LI && aI,
            shown: GI,
            key: eI
          }
        }(ZI),
        kI = function() {
          const [, II] = (0, KI.useState)(0);
          return (0, KI.useEffect)((() => {
            if (void 0 !== aI.JoinWaitPrewarm) return;
            let LI = !0;
            return aI.inGameUiLibrariesPromise.then((() => {
              LI && II((II => II + 1))
            }), (() => {})), () => {
              LI = !1
            }
          }), []), aI.JoinWaitPrewarm
        }();
      return (0, tI.jsxs)(tI.Fragment, {
        children: [(0, XI.j)(ZI) && void 0 !== kI && (0, tI.jsx)(kI, {}), bI.mounted && (0, tI.jsx)(aI.InGameUi, {
          shown: bI.shown
        }, bI.key)]
      })
    }
  },
  12915: (II, LI, eI) => {
    eI.d(LI, {
      d: () => JI,
      e: () => BI
    });
    var AI = eI(707),
      XI = eI(896),
      aI = eI(733),
      KI = eI(1285),
      SI = eI(424),
      fI = eI(2532),
      GI = eI(3030),
      uI = eI(1905),
      yI = eI(1736),
      TI = eI(1374),
      HI = eI(12913),
      vI = eI(1921),
      cI = eI(1950);

    function JI(II, LI) {
      const eI = !0 === LI.debugResult.gameRefused,
        aI = eI || LI.code === AI.o.REQUEST_TO_MATCHMAKING ? (0, HI.h)(LI.message) : null;
      if (null !== aI) return dI(II, II((0, HI.k)(aI)), II(HI.i[aI])), !0;
      if (eI) return async function(II) {
        const {
          gameNameWithVariation: LI,
          lobbyName: eI,
          shownLobbyName: AI
        } = fI.gameBridge.latest("connectedGame"), XI = "classic" === LI && (0, SI.q)(eI) ? AI : await (0, GI.f)(II, LI, eI);
        return "" !== XI ? II("general:cantJoinGame", {
          game: XI
        }) : II("general:cantJoinThisGame")
      }(II).then((eI => {
        dI(II, eI, LI.message)
      })), !0;
      const {
        joinFailure: KI
      } = LI.debugResult, uI = "refused" === (null === KI || void 0 === KI ? void 0 : KI.at) ? KI.code : null;
      return uI === XI.e.reviewLobbyEmpty.code ? (dI(II, II("general:cantJoinThisGame"), XI.e.reviewLobbyEmpty.text), !0) : uI === XI.e.schematicNotPublished.code ? (async function(II, LI) {
        const eI = hI(),
          AI = await zI(eI);
        if (null === AI || AI.gamePublished || !await async function(II) {
            const LI = await TI.userContextManager.getCurrentUserContext();
            return !LI.playerHasRank("developer") || LI.getPlayerName() === II.owner.name
          }(AI)) return void dI(II, II("general:cantJoinThisGame"), LI);
        await pI(II, "rocket-launch", II("studio:gameNotPublishedTitle", {
          game: AI.name
        }), II("studio:publishInStudio"), eI)
      }(II, LI.message), !0) : (uI === XI.e.schematicBanned.code || uI === XI.e.customGameTakenDown.code) && (zI(hI()).then((LI => {
        BI(II, LI)
      })), !0)
    }

    function BI(II, LI) {
      !0 !== (null === LI || void 0 === LI ? void 0 : LI.takenDown) ? dI(II, II("general:cantJoinThisGame"), XI.e.customGameTakenDown.text) : pI(II, "lock", II("studio:gameTakenDownTitle", {
        game: LI.name
      }), II("studio:viewInStudio"), LI.schematicId)
    }

    function hI() {
      return (0, aI.y)(fI.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function pI(II, LI, eI, AI, XI) {
      !0 === await yI.NotificationProvider.showPromptPopup({
        icon: LI,
        title: eI,
        confirmText: AI,
        cancelText: II("general:cancel")
      }).getResult() && (0, vI.navigatePreserveSearch)((0, cI.u)((0, KI.e)(XI), "manage"))
    }
    async function zI(II) {
      try {
        return await uI.b.getGame(await TI.userContextManager.getCurrentUserContext(), II, !0)
      } catch (LI) {
        return (0, uI.c)(LI) || console.error(`Failed to get game ${II}`, LI), null
      }
    }

    function dI(II, LI, eI) {
      yI.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: LI,
        subtitle: eI,
        confirmText: II("general:ok"),
        cancelText: ""
      })
    }
  },
  9930: (II, LI, eI) => {
    eI.d(LI, {
      e: () => vI,
      f: () => HI,
      g: () => TI,
      h: () => uI,
      i: () => yI
    });
    var AI = eI(9947),
      XI = eI(707),
      aI = eI(1905),
      KI = eI(131),
      SI = eI(1374),
      fI = eI(9938);
    const GI = "~potg";

    function uI(II, LI) {
      return "start" === LI.from ? II : null !== LI.followEntityId && AI.c.test(LI.followEntityId) ? `${II}${GI}~${LI.followEntityId}` : `${II}${GI}`
    }

    function yI() {
      const II = KI.currentUrl.getSearchParam(KI.MATCH_REPLAY_PARAM);
      return null === II ? null : (KI.currentUrl.removeSearchParam(KI.MATCH_REPLAY_PARAM), function(II) {
        const LI = II.indexOf(GI),
          eI = LI < 0 ? II : II.slice(0, LI);
        if (!(0, AI.k)(eI)) return null;
        if (LI < 0) return {
          key: eI,
          start: {
            from: "start"
          }
        };
        const XI = II.slice(LI + GI.length);
        return "" === XI || XI.startsWith("~") ? {
          key: eI,
          start: {
            from: "playOfTheGame",
            followEntityId: AI.c.test(XI.slice(1)) ? XI.slice(1) : null
          }
        } : null
      }(II))
    }

    function TI() {
      return KI.currentUrl.getSearchParam(KI.MATCH_REPLAY_PARAM)
    }

    function HI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TI();
      if (null === LI) return II;
      const eI = new URL(II, window.location.origin);
      return eI.searchParams.set(KI.MATCH_REPLAY_PARAM, LI), eI.pathname + eI.search + eI.hash
    }
    async function vI(II) {
      (0, fI.f)(fI.b.matchDownloading);
      try {
        return {
          bytes: await aI.b.getMatchReplay(await SI.userContextManager.getCurrentUserContext(), II),
          source: {
            fileName: II.slice(II.lastIndexOf("/") + 1),
            matchKey: II
          }
        }
      } catch (LI) {
        const II = LI instanceof XI.d && 435 === LI.httpCode && (0, AI.i)(LI.responseBody) ? fI.b.matchNotKept : fI.b.matchDownloadFailed;
        throw new Error(II.text, {
          cause: LI
        })
      } finally {
        (0, fI.e)(fI.b.matchDownloading)
      }
    }
  },
  9938: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      e: () => GI,
      f: () => uI,
      h: () => fI
    });
    var AI = eI(29);
    const XI = 1500,
      aI = 1e3,
      KI = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      SI = new Set(Object.values(KI).filter((II => "Error" === II.type)).map((II => II.text)));

    function fI(II) {
      return II instanceof Error && SI.has(II.message) ? II.message : void 0
    }

    function GI(II) {
      AI.i.zy("hideBottomMessage", II.text)
    }

    function uI(II) {
      var LI;
      const eI = null !== (LI = II.timeoutMs) && void 0 !== LI ? LI : "Error" === II.type ? XI : aI;
      AI.i.zy("showBottomMessage", {
        message: II.text,
        timeoutLength: eI,
        type: II.type
      })
    }
  },
  12949: (II, LI, eI) => {
    eI.d(LI, {
      e: () => fI,
      g: () => KI,
      j: () => SI,
      l: () => aI
    });
    let AI = Promise.resolve(),
      XI = !1;

    function aI(II) {
      AI = II, XI = !1;
      const LI = () => {
        AI === II && (XI = !1)
      };
      II.then(LI, LI)
    }

    function KI() {
      return AI
    }

    function SI() {
      XI = !0
    }

    function fI() {
      return XI
    }
  },
  12913: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      d: () => fI,
      e: () => KI,
      g: () => uI,
      h: () => yI,
      i: () => HI,
      k: () => TI
    });
    var AI = eI(896),
      XI = eI(6925);

    function aI(II) {
      return KI(II) === AI.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function KI(II) {
      return "object" === typeof II && null !== II ? II.code : void 0
    }
    const SI = new Set([AI.e.failedConnectionArgs.code, AI.e.failedConnectionArgs2.code, AI.e.failedConnectionArgs4.code, AI.e.failedConnectionArgs5.code]);

    function fI(II) {
      return "refused" === (null === II || void 0 === II ? void 0 : II.at) && SI.has(II.code)
    }
    let GI = 0;

    function uI() {
      return GI++, 1 === GI ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function yI(II) {
      var LI;
      return null !== (LI = Object.keys(XI.b).find((LI => XI.b[LI] === II))) && void 0 !== LI ? LI : null
    }

    function TI(II) {
      return "notWhitelisted" === II ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const HI = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  12952: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI
    });
    var AI = eI(26),
      XI = eI(1110),
      aI = eI(121);

    function KI() {
      const II = AI.e.get("clientEscMenuOptions");
      return AI.e.get("isTouchScreen") || (0, aI.isMobile)() ? (0, XI.p)(II) : II.mouseSensitivity
    }
  },
  12907: (II, LI, eI) => {
    eI.d(LI, {
      d: () => GI,
      f: () => fI
    });
    var AI = eI(441);

    function XI(II) {
      if (!II.startsWith("{")) return II;
      let LI;
      try {
        LI = JSON.parse(II)
      } catch {
        return II
      }
      return function(II) {
        if (null === (0, AI.zd)(II)) return !1;
        const {
          params: LI
        } = II;
        return void 0 === LI || "object" === typeof LI && null !== LI && Object.values(LI).every((II => "string" === typeof II))
      }(LI) ? LI : II
    }
    var aI = eI(1438),
      KI = eI(1493);

    function SI(II) {
      return (0, aI.y)(KI.i.get().getCurrentLanguageCode(), II.translationKey, II.params)
    }

    function fI(II) {
      const LI = XI(II);
      return "string" === typeof LI ? LI : SI(LI)
    }

    function GI(II) {
      const LI = XI(II);
      return "string" === typeof LI ? LI : SI({
        translationKey: "moderation:kicked",
        params: {
          reason: SI(LI)
        }
      })
    }
  },
  9947: (II, LI, eI) => {
    eI.d(LI, {
      c: () => uI,
      e: () => KI,
      i: () => XI,
      k: () => TI
    });
    const AI = {
      reason: "matchNotKept"
    };

    function XI(II) {
      return "object" === typeof II && null !== II && II.reason === AI.reason
    }
    const aI = "replays/m/",
      KI = 7776e6,
      SI = "A-Za-z0-9_",
      fI = new RegExp(`^${aI.replace(/\//g,"\\/")}\\d{8}\\/[${SI}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function GI(II) {
      return "string" === typeof II && fI.test(II)
    }
    const uI = /^[0-9A-Za-z_-]{1,24}$/;
    const yI = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${fI.source})|(${yI.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function TI(II) {
      return GI(II) || function(II) {
        return "string" === typeof II && yI.test(II)
      }(II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);