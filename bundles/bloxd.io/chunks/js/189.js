export const id = 189;
export const ids = [189];
export const modules = {
  13063: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => KL
    });
    var EF = yF(2014),
      VF = yF(15),
      UF = yF(7212),
      ZF = yF(70),
      pF = yF(1920);
    var uF = yF(2639),
      HF = yF(2001),
      NF = yF(1789),
      rF = yF(1469),
      AF = yF(13071),
      CF = yF(13076),
      JF = yF(13084),
      GF = yF(3086),
      eF = yF(683),
      bF = yF(1379),
      vF = yF(1461),
      QF = yF(22),
      MF = yF(1512),
      wF = yF(2378),
      aF = yF(104),
      RF = yF(784),
      qF = yF(2939),
      gF = yF(1750),
      fF = yF(1904),
      tF = yF(6108);

    function XF() {
      (0, fF.f)();
      const FF = () => {
          setTimeout(fF.r, 0)
        },
        LF = LF => {
          (function(FF) {
            return !/^F\d+$/.test(FF.key) && (0, tF.d)(FF)
          })(LF) && FF()
        };
      return window.addEventListener("click", FF), window.addEventListener("keydown", LF), () => {
        window.removeEventListener("click", FF), window.removeEventListener("keydown", LF)
      }
    }
    var kF = yF(6416),
      PF = yF(6972),
      nF = yF(6747),
      IF = yF(6659),
      DF = yF(6256),
      WF = yF(3104),
      KF = yF(120),
      cF = yF(10128),
      mF = yF(126),
      hF = yF(427),
      zF = yF(713),
      BF = yF(6680),
      oF = yF(419),
      sF = yF(1984),
      SF = yF(1798),
      lF = yF(13093),
      OF = yF(6048),
      jF = yF(1343);

    function YF() {
      (0, ZF.useEffect)((() => {
        OF.d.skipPlayWait()
      }), [])
    }

    function xF(FF) {
      let {
        onApply: LF,
        onSkip: yF
      } = FF;
      const {
        t: EF
      } = (0, rF.H)();
      return YF(), (0, jF.jsx)(SF.l, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, jF.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [EF("customTexturePack:downloadPrompt"), (0, jF.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: EF("customTexturePack:authorWarning")
          }), (0, jF.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: EF("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: LF
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: yF
        }
      })
    }

    function TF(FF) {
      let {
        onRetry: LF,
        onSkip: yF
      } = FF;
      return YF(), (0, jF.jsx)(SF.l, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: LF
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: yF
        }
      })
    }
    async function iF(FF, LF) {
      let yF = !1;
      const EF = NF.NotificationProvider.showCustomPopup({
          body: LF => FF((() => {
            yF = !0, LF()
          }), LF),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        VF = () => {
          EF.tearDownNotification()
        };
      return null === LF || void 0 === LF || LF.addEventListener("abort", VF, {
        once: !0
      }), await EF.getResult(), null === LF || void 0 === LF || LF.removeEventListener("abort", VF), yF && !(null !== LF && void 0 !== LF && LF.aborted)
    }

    function dF() {
      return iF(((FF, LF) => (0, jF.jsx)(xF, {
        onApply: FF,
        onSkip: LF
      })))
    }
    dF.failed = (FF, LF) => {
      return (0, sF.c)(LF) ? Promise.resolve(!1) : iF(((FF, LF) => (0, jF.jsx)(TF, {
        onRetry: FF,
        onSkip: LF
      })), yF);
      var yF
    };
    let FL = {
      wanted: !1
    };
    let LL = null;

    function yL(FF) {
      FF.setGamePackConfirm(dF), LL = FF
    }
    var EL = yF(1136),
      VL = yF(6669),
      UL = yF(6650),
      ZL = yF(2455),
      pL = yF(13101),
      uL = yF(2426),
      HL = yF(13106),
      NL = yF(3005),
      rL = yF(13113),
      AL = yF(6448);
    class CL extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var JL = yF(7286),
      GL = yF(13116),
      eL = yF(1609),
      bL = yF(2376),
      vL = yF(13125),
      QL = yF(1070),
      ML = yF(13127),
      wL = yF(1980),
      aL = yF(1095),
      RL = yF(3323),
      qL = yF(761);

    function gL() {
      !(0, qL.i)("portrait_fov_v1") && (0, aL.j)() && ((0, qL.o)("portrait_fov_v1"), (0, RL.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, wL.flushClientAnalyticsEvents)())
    }
    var fL = yF(1059);

    function tL(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, cF.k)();
      const VF = (0, cF.g)((0, KF.e)(FF, LF), EF);
      return void 0 === yF ? VF : (0, KF.q)(VF, yF)
    }

    function XL() {
      uF.gameBridge.send("setLookSensitivity", (0, ML.e)())
    }
    const kL = 45e3;

    function PL(FF) {
      return GF.e.setupDiscordLobby(FF, "classic").then((() => ({
        next: "matchmake",
        discordContext: FF
      }))).catch((FF => (console.error("Failed to setup discord lobby", FF), {
        next: "back"
      })))
    }

    function nL(FF) {
      switch (FF.next) {
        case "joinWithContext":
          return PL(FF.discordContext);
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

    function IL(FF) {
      if (null === FF || void 0 === FF || !FF.isError()) return !1;
      const LF = FF.asError();
      return LF.code === eF.q.REQUEST_TO_MATCHMAKING && !(0, bL.b)(LF.debugResult.error)
    }

    function DL(FF) {
      return !0 === (null === FF || void 0 === FF ? void 0 : FF.isError()) && !0 === FF.asError().debugResult.serverWaitEnded
    }
    async function WL(FF, LF, yF, EF) {
      const ZF = (0, JL.I)(LF);
      async function pF(FF, LF, yF, pF) {
        if (pF.aborted) return null;
        null === VF.b.get("gameEntrySource") && (0, VF.h)("directPlayUrl"), (0, lF.loadWasmPlay)().catch((() => {})), VF.b.set({
          gameState: "findingLobby"
        }), QF.j.Hr("loadingScreenState", "loadingPage:findingLobby");
        const HF = await bF.userContextManager.getCurrentUserContext();
        HF.markTrafficCodeWanted(), HF.playerHasRank("admin") || uF.gameBridge.send("setRequestedReview", null), uF.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: LF,
          discordContext: FF instanceof hF.d ? FF.getSerialisableParams() : null
        });
        const NF = OF.d.playInputAt();
        (0, ZL.g)(null !== NF && void 0 !== NF ? NF : performance.now()), EF.fromTap = null !== NF, EF.mark("phase_join_started");
        const rF = await async function(FF, LF, yF, EF, VF, ZF, pF) {
          try {
            await (0, fL.f)(UF.reqLibsLoadedPromise, kL, "Required libraries timed out")
          } catch (uF) {
            const FF = uF instanceof fL.d ? `Required libraries still loading after ${kL/1e3} s: ${(0,UF.requiredLibsPending)().join(", ")}` : uF.toString();
            return MF.d.errorWithCode(FF, eF.q.LOAD_REQUIRED_LIBS, {
              error: uF,
              severity: "medium"
            })
          }
          return QF.j.Hr("matchmakeAndPlayStepCompleted", {
            step: eF.q.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), pF.mark("phase_libs"), (0, UF.matchmakeAndPlayMaybeUnloaded)(FF, LF, yF, EF, VF, ZF, pF)
        }(FF, LF, yF, HF, pF, ZF, EF), AF = rF.isError() ? rF.asError() : null;
        if (pF.aborted) return AF && (0, HL.f)(rF), uF.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== AF && void 0 !== AF && AF.debugResult.hL) return console.log("Join cancelled:", AF.message), null;
        if (AF) return rF;
        const {
          gameNameWithVariation: CF,
          lobbyName: JF
        } = rF.getValue();
        return XL(), (0, eL.kb)().setGameViewShown(!0), HF.recordJoin(CF, JF), (0, BF.g)(CF), (0, gF.U)(), rF
      }
      return ZF && (0, VF.h)("updateRejoin"), (0, NL.l)((async VF => {
        EF.mark("phase_prepared");
        const UF = vF.m.waitOnCheckFromPlay();
        try {
          var HF;
          let EF = FF,
            UF = await pF(EF, LF, yF, VF);
          for (let FF = 0; ZF && FF < JL.g; FF++) {
            if (DL(UF)) {
              if ("string" !== typeof EF || !(0, oF.v)(EF)) break;
              FF = JL.g - 1, (0, GL.n)(VF)
            }
            if (!IL(UF) || !await (0, JL.K)((0, JL.q)(FF), VF)) break;
            EF = (0, JL.s)(EF, FF + 1, "string" === typeof EF && (0, oF.v)(EF)), UF = await pF(EF, LF, yF, VF)
          }
          return null !== (HF = UF) && void 0 !== HF && HF.isError() && (0, HL.f)(UF), UF
        } catch (NF) {
          if ((0, uL.reportClientError)("matchmake_failed", NF, "unexpected"), uF.gameBridge.send("leaveGame", {
              reloadPath: VF.aborted ? null : "/"
            }), VF.aborted) return null;
          throw NF
        } finally {
          UF()
        }
      }), (async FF => {
        var yF;
        if (ZF) return;
        const EF = (0, gF.I)();
        null !== EF && (await EF, FF.aborted) || (null !== (yF = mF.b[LF]) && void 0 !== yF && yF.playAdBeforeMatchmaking ? (OF.d.skipPlayWait(), await new Promise((FF => {
          (0, gF.lb)((() => {
            FF(!0)
          }), "video_start")
        }))) : (0, gF.lb)((() => {}), "video_start"))
      }))
    }

    function KL() {
      const {
        t: FF
      } = (0, rF.H)(), LF = (0, HF.useNavigatePreserveSearch)(), yF = (0, EF.l)(), GF = (0, EF.s)(), vF = (0, ZF.useRef)({
        t: FF,
        navigate: LF
      });
      vF.current = {
        t: FF,
        navigate: LF
      };
      const tF = (0, ZF.useRef)("");
      tF.current = yF.pathname + yF.search;
      const {
        gameState: KF,
        clientEscMenuOptions: hF
      } = (0, VF.k)(["gameState", "clientEscMenuOptions"]), BF = (0, ZF.useRef)(null), sF = (0, ZF.useRef)(!1), SF = (0, ZF.useRef)(!1), [YF, xF] = (0, ZF.useState)(0);
      (0, pF.f)(eL.d, (() => {
        SF.current = !0, xF((FF => FF + 1))
      })), (0, ZF.useEffect)((() => () => {
        QF.j.Hr("leftPlayPage")
      }), []), (0, NL.n)(), (0, NL.p)(), (0, ZF.useEffect)((() => {
        let FF = !0;
        return (0, lF.loadWasmPlay)().then((LF => {
          FF && yL(LF)
        })).catch((() => {})), () => {
          var LF;
          FF = !1, FL.wanted = !1, null === (LF = LL) || void 0 === LF || LF.setGamePackConfirm(null), LL = null
        }
      }), []), (0, ZF.useEffect)((() => {
        var FF, LF, EF, ZF;
        const pF = SF.current;
        SF.current = !1;
        const {
          t: rF,
          navigate: fF
        } = vF.current, XF = (0, EL.m)(GF, yF.search);
        if (GF.lobbyName && !new URLSearchParams(yF.search).has("lobby")) return void fF(tL(XF.gameNameWithVariation, XF.lobbyName, XF.review), {
          replace: !0
        });
        let kF = Promise.resolve({
          next: "matchmake"
        });
        const KF = (0, EL.d)(yF.pathname, XF.lobbyName, VF.b.get("discordContext"));
        if (yF.pathname === EL.c) {
          if (null === KF) return void fF("/")
        } else if (!XF.gameNameWithVariation || !(0, oF.u)(XF.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${XF.gameNameWithVariation}`), void fF(-1);
        const hF = BF.current;
        if (!pF && null !== hF && XF.gameNameWithVariation === hF.gameNameWithVariation && XF.lobbyName === hF.lobbyName) return;
        if (uF.gameBridge.latest("connectedGame").replay) return void(0, NL.j)(null);
        if ("releaseCountdown" === (null === (FF = (0, WF.j)(XF.gameNameWithVariation)) || void 0 === FF ? void 0 : FF.type)) return console.error(`Game hasn't been released yet: ${XF.gameNameWithVariation}`), void fF(-1);
        null !== KF ? kF = PL(KF) : (0, RF.isDiscordClient)() && (0, EL.h)(XF.lobbyName) && (kF = (0, EL.i)(XF.lobbyName, {
          getActivitySdk: () => gF.bloxdSdkManager.discordActivity(),
          getUserContext: () => bF.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: VL.e
        }).then(nL, (() => ({
          next: "matchmake"
        }))));
        const YF = sF.current;
        sF.current = !1, (0, gF.P)(), uF.gameBridge.send("setRequestedReview", null !== (LF = XF.review) && void 0 !== LF ? LF : null), VF.b.set({
          gameState: "loadingScreen"
        });
        const xF = function() {
            FL.wanted = !1;
            const FF = {
              wanted: !0
            };
            return FL = FF, () => FF.wanted
          }(),
          TF = new pL.d,
          iF = XF.gameNameWithVariation,
          dF = void 0 !== iF && (0, zF.e)(iF);
        let LL = Promise.resolve();
        if (iF) {
          const FF = Promise.all([(0, lF.loadWasmPlay)(), bF.userContextManager.getCurrentUserContext()]).then((FF => {
            let [LF, yF] = FF;
            if (TF.mark("phase_pack_begin"), xF()) return (0, vL.h)(), yL(LF), LF.packForGame(iF, yF, xF)
          })).catch((FF => {
            console.error("Failed to check for custom texture pack", FF)
          })).then((() => {
            TF.mark("phase_pack")
          }));
          LL = FF;
          const LF = dF ? FF : (0, lF.loadWasmPlay)().catch((() => {})),
            yF = kF;
          kF = LF.then((() => yF))
        }(0, vL.j)(LL);
        const uL = {
          game: XF.gameNameWithVariation,
          custom: dF,
          lobbyName: null !== (EF = XF.lobbyName) && void 0 !== EF ? EF : null,
          direct: null !== XF.directJoinVmUrl && void 0 !== XF.directJoinVmUrl,
          discord: null !== KF || (0, EL.h)(XF.lobbyName),
          adBeforeMatchmaking: void 0 !== iF && !0 === (null === (ZF = mF.b[iF]) || void 0 === ZF ? void 0 : ZF.playAdBeforeMatchmaking),
          afterAnother: null !== BF.current || (0, NL.e)()
        };
        (0, rL.i)(null), (0, AL.e)();
        const HL = void 0 === (JL = uL).game || JL.custom || JL.direct || JL.discord || JL.adBeforeMatchmaking || JL.afterAnother ? null : () => {
          (0, ZL.c)(function() {
            var FF;
            return null !== (FF = OF.d.playInputAt()) && void 0 !== FF ? FF : performance.now()
          }()),
          function(FF, LF, yF, EF) {
            const VF = (0, rL.e)();
            UF.matchmakingLibrariesPromise.then((FF => {
              FF.loadGameAheadOfCode(LF, EF)
            })).catch((() => {})), (0, rL.i)({
              key: (0, rL.d)(FF, LF),
              settled: Promise.all([UF.matchmakingLibrariesPromise, bF.userContextManager.getCurrentUserContext()]).then((EF => {
                let [UF, ZF] = EF;
                if ((0, rL.e)() !== VF) throw new CL;
                return yF.mark("phase_ahead_sent"), UF.matchmakeForAhead(FF, LF, ZF).then((FF => (yF.markAnswer("ahead", FF), FF)))
              })).catch((FF => ({
                result: FF instanceof CL ? MF.d.errorWithCode(FF.message, eF.q.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  hL: !0
                }) : MF.d.errorWithCode(String(FF), eF.q.REQUEST_TO_MATCHMAKING, {
                  error: FF,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(uL.lobbyName, uL.game, TF, wL)
        };
        var JL;
        const GL = null !== BF.current;
        BF.current = null, (0, NL.j)(null);
        const eL = () => {
          YF || uF.gameBridge.latest("connectedGame").review ? (0, HF.navigateToHomePage)() : (sF.current = GL, fF(-1))
        };
        let QL = !1;
        const ML = yF.pathname + yF.search,
          wL = () => !QL && tF.current === ML;
        return (0, rL.b)(kF, HL, (FF => {
          let {
            next: LF,
            discordContext: yF
          } = FF;
          wL() && (TF.mark("phase_gate"), "matchmake" === LF ? WL(null !== yF && void 0 !== yF ? yF : XF.lobbyName, yF ? "classic" : XF.gameNameWithVariation, XF.directJoinVmUrl, TF).then((FF => {
            if (null !== FF && wL())
              if (FF.isError()) {
                var LF, yF;
                const EF = FF.asError(),
                  UF = null !== (LF = EF.debugResult.severity) && void 0 !== LF ? LF : "high";
                if (QF.j.Hr("joinFailed", {
                    step: null !== (yF = EF.code) && void 0 !== yF ? yF : null,
                    severity: UF
                  }), (0, bL.b)(EF.debugResult.error)) return void bL.f.reload();
                if (EF.code === eF.q.SHADER_PACK) return void(0, UL.b)(EF.message, fF);
                const ZF = VF.b.get("gameEntrySource"),
                  pF = (0, cF.k)(),
                  HF = EF.code === eF.q.INITIALISE_WEBGL ? (0, nF.e)() : null,
                  {
                    error: GF
                  } = EF.debugResult;
                let bF;
                if ((0, JF.d)(rF, EF)) bF = Promise.resolve(!1);
                else if (null !== HF) bF = (0, nF.g)(HF);
                else if (GF instanceof DF.q) bF = (0, IF.i)(GF);
                else {
                  let FF;
                  switch (UF) {
                    case "low":
                      FF = "face-diagonal-mouth";
                      break;
                    case "medium":
                      FF = "face-worried";
                      break;
                    case "high":
                      FF = "face-dizzy"
                  }
                  const LF = GF instanceof fL.d;
                  let yF = (0, AF.f)(EF.message);
                  LF ? yF = rF("general:gameFilesStalled") : EF.debugResult.gameServerUnreachable ? yF = rF((0, aF.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, CF.e)(EF.debugResult.joinFailure) && (yF = rF((0, CF.m)()));
                  bF = NF.NotificationProvider.showPromptPopup({
                    icon: FF,
                    title: eF.H[EF.code],
                    subtitle: (0, jF.jsxs)(jF.Fragment, {
                      children: [yF, GF instanceof Error && !LF && (0, jF.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, jF.jsx)(PF.e, {
                          errorString: GF.stack
                        })
                      })]
                    }),
                    confirmText: rF("general:tryAgain"),
                    cancelText: rF("general:cancel")
                  }).getResult().then((FF => !0 === FF))
                }
                bF.then((FF => {
                  if (FF) {
                    (0, VF.h)(ZF);
                    const FF = tL(XF.gameNameWithVariation, XF.lobbyName, XF.review, pF);
                    "low" === UF ? fF(FF) : (0, wF.reloadBloxd)(FF)
                  }
                })), uF.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), eL()
              } else {
                const {
                  gameNameWithVariation: LF,
                  lobbyName: yF
                } = FF.getValue();
                BF.current = {
                  gameNameWithVariation: LF,
                  lobbyName: yF
                };
                const EF = tL(LF, yF, XF.review);
                fF(EF, {
                  replace: !0
                })
              }
          })).catch((FF => {
            if (!wL()) return;
            QF.j.Hr("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const LF = (0, cF.k)();
            NF.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, jF.jsxs)(jF.Fragment, {
                children: [rF("homePage:pleaseCopyError"), (0, jF.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, jF.jsx)(PF.e, {
                    errorString: FF.stack
                  })
                })]
              }),
              confirmText: rF("general:tryAgain"),
              cancelText: rF("general:cancel")
            }).getResult().then((FF => {
              !0 === FF && (0, wF.reloadBloxd)(tL(XF.gameNameWithVariation, XF.lobbyName, XF.review, LF))
            })), eL()
          })) : "discordLogin" === LF ? ((0, qF.b)(), (0, HF.navigateToHomePage)()) : fF(-1))
        }), wL), () => {
          QL = !0
        }
      }), [GF, yF.search, yF.pathname, YF]), (0, ZF.useEffect)((() => {
        const FF = "inGame" === KF && (0, kF.g)();
        hF.disableFullscreen && (0, fF.g)() ? (0, fF.i)() : hF.disableFullscreen || !(0, fF.h)() || FF || (0, fF.v)({
          automatic: !0
        })
      }), [KF, hF]), (0, ZF.useEffect)((() => {
        if ("inGame" === KF && !hF.disableFullscreen && !(0, aF.isMobile)()) return XF()
      }), [KF, hF.disableFullscreen]), (0, ZF.useEffect)((() => {
        "inGame" === KF && XL()
      }), [KF, hF]), (0, ZF.useEffect)((() => {
        if ("inGame" !== KF) return;
        const FF = (0, QL.x)(XL),
          LF = (0, QF.l)("appManagerUpdated|isTouchScreen", XL),
          yF = ((0, QL.t)() && gL(), (0, QL.x)((FF => {
            FF && gL()
          })));
        return () => {
          FF(), LF(), yF()
        }
      }), [KF]);
      const TF = function(FF) {
          const LF = (0, VF.g)(FF),
            [yF, EF] = (0, ZF.useState)(0),
            [UF, uF] = (0, ZF.useState)(!1);
          (0, pF.f)("gameJoined", (() => {
            (0, VF.g)(VF.b.get("gameState")) && (EF((FF => FF + 1)), uF(!0))
          })), (0, ZF.useEffect)((() => {
            LF || uF(!1)
          }), [LF]);
          const HF = "inGame" === FF;
          return {
            mounted: HF || LF && UF,
            shown: HF,
            key: yF
          }
        }(KF),
        iF = function() {
          const [, FF] = (0, ZF.useState)(0);
          return (0, ZF.useEffect)((() => {
            if (void 0 !== UF.JoinWaitPrewarm) return;
            let LF = !0;
            return UF.inGameUiLibrariesPromise.then((() => {
              LF && FF((FF => FF + 1))
            }), (() => {})), () => {
              LF = !1
            }
          }), []), UF.JoinWaitPrewarm
        }();
      return (0, jF.jsxs)(jF.Fragment, {
        children: [(0, VF.g)(KF) && void 0 !== iF && (0, jF.jsx)(iF, {}), TF.mounted && (0, jF.jsx)(UF.InGameUi, {
          shown: TF.shown
        }, TF.key)]
      })
    }
  },
  13084: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => eF,
      g: () => bF
    });
    var EF = yF(683),
      VF = yF(870),
      UF = yF(713),
      ZF = yF(1275),
      pF = yF(419),
      uF = yF(2639),
      HF = yF(3104),
      NF = yF(1984),
      rF = yF(1789),
      AF = yF(1379),
      CF = yF(13076),
      JF = yF(2001),
      GF = yF(2038);

    function eF(FF, LF) {
      const yF = !0 === LF.debugResult.gameRefused,
        UF = yF || LF.code === EF.q.REQUEST_TO_MATCHMAKING ? (0, CF.p)(LF.message) : null;
      if (null !== UF) return wF(FF, FF((0, CF.v)(UF)), FF(CF.t[UF])), !0;
      if (yF) return async function(FF) {
        const {
          gameNameWithVariation: LF,
          lobbyName: yF,
          shownLobbyName: EF
        } = uF.gameBridge.latest("connectedGame"), VF = "classic" === LF && (0, pF.q)(yF) ? EF : await (0, HF.i)(FF, LF, yF);
        return "" !== VF ? FF("general:cantJoinGame", {
          game: VF
        }) : FF("general:cantJoinThisGame")
      }(FF).then((yF => {
        wF(FF, yF, LF.message)
      })), !0;
      const {
        joinFailure: ZF
      } = LF.debugResult, NF = "refused" === (null === ZF || void 0 === ZF ? void 0 : ZF.at) ? ZF.code : null;
      return NF === VF.e.reviewLobbyEmpty.code ? (wF(FF, FF("general:cantJoinThisGame"), VF.e.reviewLobbyEmpty.text), !0) : NF === VF.e.schematicNotPublished.code ? (async function(FF, LF) {
        const yF = vF(),
          EF = await MF(yF);
        if (null === EF || EF.gamePublished || !await async function(FF) {
            const LF = await AF.userContextManager.getCurrentUserContext();
            return !LF.playerHasRank("developer") || LF.getPlayerName() === FF.owner.name
          }(EF)) return void wF(FF, FF("general:cantJoinThisGame"), LF);
        await QF(FF, "rocket-launch", FF("studio:gameNotPublishedTitle", {
          game: EF.name
        }), FF("studio:publishInStudio"), yF)
      }(FF, LF.message), !0) : (NF === VF.e.schematicBanned.code || NF === VF.e.customGameTakenDown.code) && (MF(vF()).then((LF => {
        bF(FF, LF)
      })), !0)
    }

    function bF(FF, LF) {
      !0 !== (null === LF || void 0 === LF ? void 0 : LF.takenDown) ? wF(FF, FF("general:cantJoinThisGame"), VF.e.customGameTakenDown.text) : QF(FF, "lock", FF("studio:gameTakenDownTitle", {
        game: LF.name
      }), FF("studio:viewInStudio"), LF.schematicId)
    }

    function vF() {
      return (0, UF.k)(uF.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function QF(FF, LF, yF, EF, VF) {
      !0 === await rF.NotificationProvider.showPromptPopup({
        icon: LF,
        title: yF,
        confirmText: EF,
        cancelText: FF("general:cancel")
      }).getResult() && (0, JF.navigatePreserveSearch)((0, GF.p)((0, ZF.e)(VF), "manage"))
    }
    async function MF(FF) {
      try {
        return await NF.b.getGame(await AF.userContextManager.getCurrentUserContext(), FF, !0)
      } catch (LF) {
        return (0, NF.c)(LF) || console.error(`Failed to get game ${FF}`, LF), null
      }
    }

    function wF(FF, LF, yF) {
      rF.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: LF,
        subtitle: yF,
        confirmText: FF("general:ok"),
        cancelText: ""
      })
    }
  },
  10128: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => JF,
      g: () => CF,
      k: () => AF,
      m: () => NF,
      o: () => rF
    });
    var EF = yF(10135),
      VF = yF(683),
      UF = yF(1984),
      ZF = yF(113),
      pF = yF(1379),
      uF = yF(10131);
    const HF = "~potg";

    function NF(FF, LF) {
      return "start" === LF.from ? FF : null !== LF.followEntityId && EF.e.test(LF.followEntityId) ? `${FF}${HF}~${LF.followEntityId}` : `${FF}${HF}`
    }

    function rF() {
      const FF = ZF.currentUrl.getSearchParam(ZF.MATCH_REPLAY_PARAM);
      return null === FF ? null : (ZF.currentUrl.removeSearchParam(ZF.MATCH_REPLAY_PARAM), function(FF) {
        const LF = FF.indexOf(HF),
          yF = LF < 0 ? FF : FF.slice(0, LF);
        if (!(0, EF.l)(yF)) return null;
        if (LF < 0) return {
          key: yF,
          start: {
            from: "start"
          }
        };
        const VF = FF.slice(LF + HF.length);
        return "" === VF || VF.startsWith("~") ? {
          key: yF,
          start: {
            from: "playOfTheGame",
            followEntityId: EF.e.test(VF.slice(1)) ? VF.slice(1) : null
          }
        } : null
      }(FF))
    }

    function AF() {
      return ZF.currentUrl.getSearchParam(ZF.MATCH_REPLAY_PARAM)
    }

    function CF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AF();
      if (null === LF) return FF;
      const yF = new URL(FF, window.location.origin);
      return yF.searchParams.set(ZF.MATCH_REPLAY_PARAM, LF), yF.pathname + yF.search + yF.hash
    }
    async function JF(FF) {
      (0, uF.g)(uF.b.matchDownloading);
      try {
        return {
          bytes: await UF.b.getMatchReplay(await pF.userContextManager.getCurrentUserContext(), FF),
          source: {
            fileName: FF.slice(FF.lastIndexOf("/") + 1),
            matchKey: FF
          }
        }
      } catch (LF) {
        const FF = LF instanceof VF.d && 435 === LF.httpCode && (0, EF.k)(LF.responseBody) ? uF.b.matchNotKept : uF.b.matchDownloadFailed;
        throw new Error(FF.text, {
          cause: LF
        })
      } finally {
        (0, uF.e)(uF.b.matchDownloading)
      }
    }
  },
  10131: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      e: () => HF,
      g: () => NF,
      j: () => uF
    });
    var EF = yF(22);
    const VF = 1500,
      UF = 1e3,
      ZF = {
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
      pF = new Set(Object.values(ZF).filter((FF => "Error" === FF.type)).map((FF => FF.text)));

    function uF(FF) {
      return FF instanceof Error && pF.has(FF.message) ? FF.message : void 0
    }

    function HF(FF) {
      EF.j.Hr("hideBottomMessage", FF.text)
    }

    function NF(FF) {
      var LF;
      const yF = null !== (LF = FF.timeoutMs) && void 0 !== LF ? LF : "Error" === FF.type ? VF : UF;
      EF.j.Hr("showBottomMessage", {
        message: FF.text,
        timeoutLength: yF,
        type: FF.type
      })
    }
  },
  13125: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => uF,
      e: () => ZF,
      h: () => pF,
      j: () => UF
    });
    let EF = Promise.resolve(),
      VF = !1;

    function UF(FF) {
      EF = FF, VF = !1;
      const LF = () => {
        EF === FF && (VF = !1)
      };
      FF.then(LF, LF)
    }

    function ZF() {
      return EF
    }

    function pF() {
      VF = !0
    }

    function uF() {
      return VF
    }
  },
  13076: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF,
      e: () => uF,
      i: () => ZF,
      m: () => NF,
      p: () => rF,
      t: () => CF,
      v: () => AF
    });
    var EF = yF(870),
      VF = yF(7080);

    function UF(FF) {
      return ZF(FF) === EF.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function ZF(FF) {
      return "object" === typeof FF && null !== FF ? FF.code : void 0
    }
    const pF = new Set([EF.e.failedConnectionArgs.code, EF.e.failedConnectionArgs2.code, EF.e.failedConnectionArgs4.code, EF.e.failedConnectionArgs5.code]);

    function uF(FF) {
      return "refused" === (null === FF || void 0 === FF ? void 0 : FF.at) && pF.has(FF.code)
    }
    let HF = 0;

    function NF() {
      return HF++, 1 === HF ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function rF(FF) {
      var LF;
      return null !== (LF = Object.keys(VF.b).find((LF => VF.b[LF] === FF))) && void 0 !== LF ? LF : null
    }

    function AF(FF) {
      return "notWhitelisted" === FF ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const CF = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13127: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => ZF
    });
    var EF = yF(15),
      VF = yF(1070),
      UF = yF(104);

    function ZF() {
      const FF = EF.b.get("clientEscMenuOptions");
      return EF.b.get("isTouchScreen") || (0, UF.isMobile)() ? (0, VF.w)(FF) : FF.mouseSensitivity
    }
  },
  13071: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => HF,
      f: () => uF
    });
    var EF = yF(439);

    function VF(FF) {
      if (!FF.startsWith("{")) return FF;
      let LF;
      try {
        LF = JSON.parse(FF)
      } catch {
        return FF
      }
      return function(FF) {
        if (null === (0, EF.ud)(FF)) return !1;
        const {
          params: LF
        } = FF;
        return void 0 === LF || "object" === typeof LF && null !== LF && Object.values(LF).every((FF => "string" === typeof FF))
      }(LF) ? LF : FF
    }
    var UF = yF(1469),
      ZF = yF(1516);

    function pF(FF) {
      return (0, UF.A)(ZF.f.get().getCurrentLanguageCode(), FF.translationKey, FF.params)
    }

    function uF(FF) {
      const LF = VF(FF);
      return "string" === typeof LF ? LF : pF(LF)
    }

    function HF(FF) {
      const LF = VF(FF);
      return "string" === typeof LF ? LF : pF({
        translationKey: "moderation:kicked",
        params: {
          reason: pF(LF)
        }
      })
    }
  },
  10135: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => NF,
      g: () => ZF,
      k: () => VF,
      l: () => AF
    });
    const EF = {
      reason: "matchNotKept"
    };

    function VF(FF) {
      return "object" === typeof FF && null !== FF && FF.reason === EF.reason
    }
    const UF = "replays/m/",
      ZF = 7776e6,
      pF = "A-Za-z0-9_",
      uF = new RegExp(`^${UF.replace(/\//g,"\\/")}\\d{8}\\/[${pF}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function HF(FF) {
      return "string" === typeof FF && uF.test(FF)
    }
    const NF = /^[0-9A-Za-z_-]{1,24}$/;
    const rF = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${uF.source})|(${rF.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function AF(FF) {
      return HF(FF) || function(FF) {
        return "string" === typeof FF && rF.test(FF)
      }(FF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);