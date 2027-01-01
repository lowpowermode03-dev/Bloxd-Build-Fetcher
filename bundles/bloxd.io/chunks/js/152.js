export const id = 152;
export const ids = [151, 152];
export const modules = {
  14027: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => LF
    });
    var IC = zC(2081),
      wC = zC(29),
      cC = zC(8022),
      gC = zC(81),
      yC = zC(1981);

    function kC(CC) {
      const FC = (0, wC.i)(CC),
        [zC, IC] = (0, gC.useState)(0),
        [cC, kC] = (0, gC.useState)(!1);
      (0, yC.d)("gameJoined", (() => {
        (0, wC.i)(wC.b.get("gameState")) && (IC((CC => CC + 1)), kC(!0))
      })), (0, gC.useEffect)((() => {
        FC || kC(!1)
      }), [FC]);
      const GC = "inGame" === CC;
      return {
        mounted: GC || FC && cC,
        shown: GC,
        key: zC
      }
    }

    function GC() {
      const [, CC] = (0, gC.useState)(0);
      return (0, gC.useEffect)((() => {
        if (void 0 !== cC.JoinWaitPrewarm) return;
        let FC = !0;
        return cC.inGameUiLibrariesPromise.then((() => {
          FC && CC((CC => CC + 1))
        }), (() => {})), () => {
          FC = !1
        }
      }), []), cC.JoinWaitPrewarm
    }
    var vC = zC(2744),
      pC = zC(2068),
      nC = zC(1874),
      MC = zC(1598),
      NC = zC(14034),
      iC = zC(14036),
      tC = zC(14045),
      JC = zC(3307),
      fC = zC(453),
      UC = zC(1479),
      SC = zC(1593),
      PC = zC(37),
      WC = zC(1574),
      VC = zC(2470),
      aC = zC(119),
      HC = zC(921),
      RC = zC(3131),
      OC = zC(1812),
      bC = zC(1977),
      xC = zC(6916);

    function ZC(CC) {
      return !/^F\d+$/.test(CC.key) && (0, xC.d)(CC)
    }

    function EC() {
      (0, bC.d)();
      const CC = () => {
          setTimeout(bC.r, 0)
        },
        FC = FC => {
          ZC(FC) && CC()
        };
      return window.addEventListener("click", CC), window.addEventListener("keydown", FC), () => {
        window.removeEventListener("click", CC), window.removeEventListener("keydown", FC)
      }
    }
    var QC = zC(7255),
      DC = zC(7825),
      uC = zC(7631),
      qC = zC(7522),
      dC = zC(7059),
      hC = zC(3322),
      TC = zC(134),
      BC = zC(11122),
      XC = zC(142),
      mC = zC(814),
      LC = zC(162),
      lC = zC(7543),
      eC = zC(810),
      sC = zC(2052),
      jC = zC(1880),
      KC = zC(14047),
      YC = zC(6843),
      rC = zC(1449);

    function AC() {
      (0, gC.useEffect)((() => {
        YC.g.skipPlayWait()
      }), [])
    }

    function oC(CC) {
      let {
        onApply: FC,
        onSkip: zC
      } = CC;
      const {
        t: IC
      } = (0, MC.D)();
      return AC(), (0, rC.jsx)(jC.g, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, rC.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [IC("customTexturePack:downloadPrompt"), (0, rC.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: IC("customTexturePack:authorWarning")
          }), (0, rC.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: IC("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: FC
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: zC
        }
      })
    }

    function CF(CC) {
      let {
        onRetry: FC,
        onSkip: zC
      } = CC;
      return AC(), (0, rC.jsx)(jC.g, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: FC
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: zC
        }
      })
    }
    async function FF(CC, FC) {
      let zC = !1;
      const IC = nC.NotificationProvider.showCustomPopup({
          body: FC => CC((() => {
            zC = !0, FC()
          }), FC),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        wC = () => {
          IC.tearDownNotification()
        };
      return null === FC || void 0 === FC || FC.addEventListener("abort", wC, {
        once: !0
      }), await IC.getResult(), null === FC || void 0 === FC || FC.removeEventListener("abort", wC), zC && !(null !== FC && void 0 !== FC && FC.aborted)
    }

    function zF() {
      return FF(((CC, FC) => (0, rC.jsx)(oC, {
        onApply: CC,
        onSkip: FC
      })))
    }
    zF.failed = (CC, FC) => {
      return (0, sC.e)(FC) ? Promise.resolve(!1) : FF(((CC, FC) => (0, rC.jsx)(CF, {
        onRetry: CC,
        onSkip: FC
      })), zC);
      var zC
    };
    let IF = {
      wanted: !1
    };

    function wF() {
      IF.wanted = !1;
      const CC = {
        wanted: !0
      };
      return IF = CC, () => CC.wanted
    }
    let cF = null;

    function gF(CC, FC) {
      const zC = cF;
      cF = CC;
      const IC = wC.b.get("gameEntrySource");
      return "autoReconnect" !== IC && "manualReconnect" !== IC && (null === zC || CC !== zC && !FC && "inGameReplay" !== IC && "partyJoin" !== IC)
    }
    let yF = null;

    function kF(CC) {
      CC.setGamePackConfirm(zF), yF = CC
    }
    var GF = zC(1298),
      vF = zC(2647),
      pF = zC(2630),
      nF = zC(7512),
      MF = zC(2549),
      NF = zC(2583),
      iF = zC(14052),
      tF = zC(2511),
      JF = zC(14056),
      fF = zC(3225),
      UF = zC(14061),
      SF = zC(7282);
    class PF extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }

    function WF(CC, FC, zC, IC) {
      const wC = (0, UF.i)();
      cC.matchmakingLibrariesPromise.then((CC => {
        CC.loadGameAheadOfCode(FC, IC)
      })).catch((() => {})), (0, UF.k)({
        key: (0, UF.f)(CC, FC),
        settled: Promise.all([cC.matchmakingLibrariesPromise, UC.userContextManager.getCurrentUserContext()]).then((IC => {
          let [cC, gC] = IC;
          if ((0, UF.i)() !== wC) throw new PF;
          return zC.mark("phase_ahead_sent"), cC.matchmakeForAhead(CC, FC, gC).then((CC => (zC.markAnswer("ahead", CC), CC)))
        })).catch((CC => ({
          result: CC instanceof PF ? WC.b.errorWithCode(CC.message, fC.l.REQUEST_TO_MATCHMAKING, {
            severity: "low",
            EF: !0
          }) : WC.b.errorWithCode(String(CC), fC.l.REQUEST_TO_MATCHMAKING, {
            error: CC,
            severity: "medium"
          }),
          at: performance.now()
        })))
      })
    }
    var VF = zC(8155),
      aF = zC(1858),
      HF = zC(14063),
      RF = zC(1701),
      OF = zC(2467),
      bF = zC(14070),
      xF = zC(1243),
      ZF = zC(14077),
      EF = zC(1229);

    function QF(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, BC.h)();
      const wC = (0, BC.e)((0, TC.c)(CC, FC), IC);
      return void 0 === zC ? wC : (0, TC.q)(wC, zC)
    }

    function DF() {
      vC.gameBridge.send("setLookSensitivity", (0, ZF.c)())
    }
    const uF = 45e3;
    async function qF(CC, FC, zC, IC, wC, gC, yC) {
      try {
        await (0, EF.p)(cC.reqLibsLoadedPromise, uF, "Required libraries timed out", void 0, (() => (0, EF.k)() || (0, aF.h)()))
      } catch (kC) {
        const CC = kC instanceof EF.i ? `Required libraries still loading after ${uF/1e3} s: ${(0,cC.requiredLibsPending)().join(", ")}` : kC.toString();
        return WC.b.errorWithCode(CC, fC.l.LOAD_REQUIRED_LIBS, {
          error: kC,
          severity: "medium"
        })
      }
      return PC.k.sp("matchmakeAndPlayStepCompleted", {
        step: fC.l.LOAD_REQUIRED_LIBS,
        totalSubSteps: 1
      }), yC.mark("phase_libs"), (0, cC.matchmakeAndPlayMaybeUnloaded)(CC, FC, zC, IC, wC, gC, yC)
    }

    function dF(CC, FC) {
      return JC.b.setupDiscordLobby(CC, "classic").then((() => ({
        next: "matchmake",
        discordContext: CC
      }))).catch((async CC => {
        if (console.error("Failed to setup discord lobby", CC), null !== wC.b.get("discordContext") || !FC()) return {
          next: "back"
        };
        const zC = await (0, pF.e)();
        return null === zC ? {
          next: "home"
        } : dF(zC, FC)
      }))
    }

    function hF(CC, FC) {
      switch (CC.next) {
        case "joinWithContext":
          return dF(CC.discordContext, FC);
        case "discordLogin":
        case "home":
          return {
            next: CC.next
          };
        case "joinByName":
          return {
            next: "matchmake"
          }
      }
    }

    function TF() {
      var CC;
      return null !== (CC = YC.g.playInputAt()) && void 0 !== CC ? CC : performance.now()
    }

    function BF(CC) {
      if (null === CC || void 0 === CC || !CC.isError()) return !1;
      const FC = CC.asError();
      return FC.code === fC.l.REQUEST_TO_MATCHMAKING && !(0, OF.b)(FC.debugResult.error)
    }

    function XF(CC) {
      return !0 === (null === CC || void 0 === CC ? void 0 : CC.isError()) && !0 === CC.asError().debugResult.serverWaitEnded
    }
    async function mF(CC, FC, zC, IC) {
      const cC = (0, VF.I)(FC);
      async function gC(CC, FC, zC, gC) {
        if (gC.aborted) return null;
        null === wC.b.get("gameEntrySource") && (0, wC.m)("directPlayUrl"), (0, KC.loadWasmPlay)().catch((() => {})), wC.b.set({
          gameState: "findingLobby"
        }), PC.k.sp("loadingScreenState", "loadingPage:findingLobby");
        const yC = await UC.userContextManager.getCurrentUserContext();
        yC.markTrafficCodeWanted(), yC.playerHasRank("admin") || vC.gameBridge.send("setRequestedReview", null), vC.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: FC,
          discordContext: CC instanceof mC.f ? CC.getSerialisableParams() : null
        });
        const kC = YC.g.playInputAt();
        (0, MF.i)(null !== kC && void 0 !== kC ? kC : performance.now()), IC.fromTap = null !== kC, IC.mark("phase_join_started");
        const GC = await qF(CC, FC, zC, yC, gC, cC, IC),
          pC = GC.isError() ? GC.asError() : null;
        if (gC.aborted) return pC && (0, JF.g)(GC), vC.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== pC && void 0 !== pC && pC.debugResult.EF) return console.log("Join cancelled:", pC.message), null;
        if (pC) return GC;
        const {
          gameNameWithVariation: nC,
          lobbyName: MC
        } = GC.getValue();
        return DF(), (0, RF.xb)().setGameViewShown(!0), yC.recordJoin(nC, MC), (0, lC.g)(nC), (0, OC.S)(), GC
      }
      return cC && (0, wC.m)("updateRejoin"), (0, fF.m)((async wC => {
        IC.mark("phase_prepared");
        const yC = SC.i.waitOnCheckFromPlay();
        try {
          var kC;
          let IC = CC,
            yC = await gC(IC, FC, zC, wC);
          for (let CC = 0; cC && CC < VF.i; CC++) {
            if (XF(yC)) {
              if ("string" !== typeof IC || !(0, eC.A)(IC)) break;
              CC = VF.i - 1, (0, HF.k)(wC)
            }
            if (!BF(yC) || !await (0, VF.K)((0, VF.o)(CC), wC)) break;
            IC = (0, VF.r)(IC, CC + 1, "string" === typeof IC && (0, eC.A)(IC)), yC = await gC(IC, FC, zC, wC)
          }
          return null !== (kC = yC) && void 0 !== kC && kC.isError() && (0, JF.g)(yC), yC
        } catch (GC) {
          if ((0, tF.reportClientError)("matchmake_failed", GC, "unexpected"), vC.gameBridge.send("leaveGame", {
              reloadPath: wC.aborted ? null : "/"
            }), wC.aborted) return null;
          throw GC
        } finally {
          yC()
        }
      }), (async CC => {
        var zC;
        if ((0, NF.k)(), cC) return void(0, NF.g)("rejoin");
        const IC = (0, OC.G)();
        null !== IC && (await IC, CC.aborted) || (null !== (zC = XC.e[FC]) && void 0 !== zC && zC.playAdBeforeMatchmaking ? (YC.g.skipPlayWait(), await new Promise((CC => {
          (0, OC.kb)((() => {
            CC(!0)
          }), "video_start", !0, NF.f)
        }))) : (0, OC.kb)((() => {}), "video_start", !0, NF.g))
      }))
    }

    function LF() {
      const {
        t: CC
      } = (0, MC.D)(), FC = (0, pC.useNavigatePreserveSearch)(), zC = (0, IC.t)(), JC = (0, IC.C)(), SC = (0, gC.useRef)({
        t: CC,
        navigate: FC
      });
      SC.current = {
        t: CC,
        navigate: FC
      };
      const WC = (0, gC.useRef)("");
      WC.current = zC.pathname + zC.search;
      const {
        gameState: xC,
        clientEscMenuOptions: ZC
      } = (0, wC.q)(["gameState", "clientEscMenuOptions"]), TC = (0, gC.useRef)(null), mC = (0, gC.useRef)(!1), lC = (0, gC.useRef)(!1), [sC, jC] = (0, gC.useState)(0);
      (0, yC.d)(RF.e, (() => {
        lC.current = !0, jC((CC => CC + 1))
      })), (0, gC.useEffect)((() => () => {
        PC.k.sp("leftPlayPage")
      }), []), (0, fF.n)(), (0, fF.p)(), (0, gC.useEffect)((() => {
        let CC = !0;
        return (0, KC.loadWasmPlay)().then((FC => {
          CC && kF(FC)
        })).catch((() => {})), () => {
          var FC;
          CC = !1, IF.wanted = !1, cF = null, null === (FC = yF) || void 0 === FC || FC.setGamePackConfirm(null), yF = null
        }
      }), []), (0, gC.useEffect)((() => {
        var CC, FC, IC, cC;
        const gC = lC.current;
        lC.current = !1;
        const {
          t: yC,
          navigate: kC
        } = SC.current, GC = (0, GF.n)(JC, zC.search);
        if (JC.lobbyName && !new URLSearchParams(zC.search).has("lobby")) return void kC(QF(GC.gameNameWithVariation, GC.lobbyName, GC.review), {
          replace: !0
        });
        let MC = Promise.resolve({
          next: "matchmake"
        });
        const bC = (0, GF.d)(zC.pathname, GC.lobbyName, wC.b.get("discordContext"));
        if (zC.pathname === GF.b) {
          if (null === bC) return void kC("/")
        } else if (!GC.gameNameWithVariation || !(0, eC.x)(GC.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${GC.gameNameWithVariation}`), void kC(-1);
        const xC = TC.current;
        if (!gC && null !== xC && GC.gameNameWithVariation === xC.gameNameWithVariation && GC.lobbyName === xC.lobbyName) return;
        if (vC.gameBridge.latest("connectedGame").replay) return void(0, fF.k)(null);
        if ("releaseCountdown" === (null === (CC = (0, hC.i)(GC.gameNameWithVariation)) || void 0 === CC ? void 0 : CC.type)) return console.error(`Game hasn't been released yet: ${GC.gameNameWithVariation}`), void kC(-1);
        let ZC = !1;
        const EC = zC.pathname + zC.search,
          QC = () => !ZC && WC.current === EC;
        null !== bC ? MC = dF(bC, QC) : (0, HC.isDiscordClient)() && (0, GF.g)(GC.lobbyName) && (MC = (0, GF.j)(GC.lobbyName, {
          getActivitySdk: () => OC.bloxdSdkManager.discordActivity(),
          getUserContext: () => UC.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: vF.c,
          activityDiscordContextByLoggingInAgain: async () => QC() ? await (0, pF.e)() : null
        }).then((CC => hF(CC, QC)), (() => ({
          next: "matchmake"
        }))));
        const sC = mC.current;
        mC.current = !1, (0, OC.N)(), vC.gameBridge.send("setRequestedReview", null !== (FC = GC.review) && void 0 !== FC ? FC : null), wC.b.set({
          gameState: "loadingScreen"
        });
        const jC = wF(),
          YC = new iF.c,
          AC = GC.gameNameWithVariation,
          oC = void 0 !== AC && (0, LC.k)(AC);
        let CF = Promise.resolve();
        if (AC) {
          const CC = gF(AC, sC),
            FC = Promise.all([(0, KC.loadWasmPlay)(), UC.userContextManager.getCurrentUserContext()]).then((FC => {
              let [zC, IC] = FC;
              if (YC.mark("phase_pack_begin"), jC()) return (0, bF.g)(), kF(zC), zC.packForGame(AC, IC, jC, CC)
            })).catch((CC => {
              console.error("Failed to check for custom texture pack", CC)
            })).then((() => {
              YC.mark("phase_pack")
            }));
          CF = FC;
          const zC = oC ? FC : (0, KC.loadWasmPlay)().catch((() => {})),
            IC = MC;
          MC = zC.then((() => IC))
        }(0, bF.i)(CF);
        const FF = {
          game: GC.gameNameWithVariation,
          custom: oC,
          lobbyName: null !== (IC = GC.lobbyName) && void 0 !== IC ? IC : null,
          direct: null !== GC.directJoinVmUrl && void 0 !== GC.directJoinVmUrl,
          discord: null !== bC || (0, GF.g)(GC.lobbyName),
          adBeforeMatchmaking: void 0 !== AC && !0 === (null === (cC = XC.e[AC]) || void 0 === cC ? void 0 : cC.playAdBeforeMatchmaking),
          afterAnother: null !== TC.current || (0, fF.e)()
        };
        (0, UF.k)(null), (0, SF.b)();
        const zF = void 0 === (IF = FF).game || IF.custom || IF.direct || IF.discord || IF.adBeforeMatchmaking || IF.afterAnother ? null : () => {
          (0, MF.e)(TF()), WF(FF.lobbyName, FF.game, YC, QC)
        };
        var IF;
        const cF = null !== TC.current;
        TC.current = null, (0, fF.k)(null);
        const yF = () => {
          sC || vC.gameBridge.latest("connectedGame").review ? (0, pC.navigateToHomePage)() : (mC.current = cF, kC(-1))
        };
        return (0, UF.b)(MC, zF, (CC => {
          let {
            next: FC,
            discordContext: zC
          } = CC;
          QC() && (YC.mark("phase_gate"), "matchmake" === FC ? mF(null !== zC && void 0 !== zC ? zC : GC.lobbyName, zC ? "classic" : GC.gameNameWithVariation, GC.directJoinVmUrl, YC).then((CC => {
            if (null !== CC && QC())
              if (CC.isError()) {
                var FC, zC;
                const IC = CC.asError(),
                  cC = null !== (FC = IC.debugResult.severity) && void 0 !== FC ? FC : "high";
                if (PC.k.sp("joinFailed", {
                    step: null !== (zC = IC.code) && void 0 !== zC ? zC : null,
                    severity: cC
                  }), (0, OF.b)(IC.debugResult.error)) return void OF.f.reload();
                if (IC.code === fC.l.SHADER_PACK) return void(0, nF.b)(IC.message, kC);
                const gC = wC.b.get("gameEntrySource"),
                  pC = (0, BC.h)(),
                  MC = IC.code === fC.l.INITIALISE_WEBGL ? (0, uC.b)() : null,
                  {
                    error: JC
                  } = IC.debugResult;
                let UC;
                if ((0, tC.c)(yC, IC)) UC = Promise.resolve(!1);
                else if (null !== MC) UC = (0, uC.j)(MC);
                else if (JC instanceof dC.k) UC = (0, qC.d)(JC);
                else {
                  let CC;
                  switch (cC) {
                    case "low":
                      CC = "face-diagonal-mouth";
                      break;
                    case "medium":
                      CC = "face-worried";
                      break;
                    case "high":
                      CC = "face-dizzy"
                  }
                  const FC = JC instanceof EF.i;
                  let zC = (0, NC.f)(IC.message);
                  FC ? zC = yC("general:gameFilesStalled") : IC.debugResult.gameServerUnreachable ? zC = yC((0, aC.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, iC.e)(IC.debugResult.joinFailure) && (zC = yC((0, iC.i)()));
                  UC = nC.NotificationProvider.showPromptPopup({
                    icon: CC,
                    title: fC.P[IC.code],
                    subtitle: (0, rC.jsxs)(rC.Fragment, {
                      children: [zC, JC instanceof Error && !FC && (0, rC.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, rC.jsx)(DC.b, {
                          errorString: JC.stack
                        })
                      })]
                    }),
                    confirmText: yC("general:tryAgain"),
                    cancelText: yC("general:cancel")
                  }).getResult().then((CC => !0 === CC))
                }
                UC.then((CC => {
                  if (CC) {
                    (0, wC.m)(gC);
                    const CC = QF(GC.gameNameWithVariation, GC.lobbyName, GC.review, pC);
                    "low" === cC ? kC(CC) : (0, VC.reloadBloxd)(CC)
                  }
                })), vC.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), yF()
              } else {
                const {
                  gameNameWithVariation: FC,
                  lobbyName: zC
                } = CC.getValue();
                TC.current = {
                  gameNameWithVariation: FC,
                  lobbyName: zC
                };
                const IC = QF(FC, zC, GC.review);
                kC(IC, {
                  replace: !0
                })
              }
          })).catch((CC => {
            if (!QC()) return;
            PC.k.sp("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const FC = (0, BC.h)();
            nC.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, rC.jsxs)(rC.Fragment, {
                children: [yC("homePage:pleaseCopyError"), (0, rC.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, rC.jsx)(DC.b, {
                    errorString: CC.stack
                  })
                })]
              }),
              confirmText: yC("general:tryAgain"),
              cancelText: yC("general:cancel")
            }).getResult().then((CC => {
              !0 === CC && (0, VC.reloadBloxd)(QF(GC.gameNameWithVariation, GC.lobbyName, GC.review, FC))
            })), yF()
          })) : "discordLogin" === FC ? ((0, RC.d)(), (0, pC.navigateToHomePage)()) : "home" === FC ? (0, pC.navigateToHomePage)() : kC(-1))
        }), QC), () => {
          ZC = !0
        }
      }), [JC, zC.search, zC.pathname, sC]), (0, gC.useEffect)((() => {
        const CC = "inGame" === xC && (0, QC.o)();
        ZC.disableFullscreen && (0, bC.f)() ? (0, bC.h)() : ZC.disableFullscreen || !(0, bC.g)() || CC || (0, bC.s)({
          automatic: !0
        })
      }), [xC, ZC]), (0, gC.useEffect)((() => {
        if ("inGame" === xC && !ZC.disableFullscreen && !(0, aC.isMobile)()) return EC()
      }), [xC, ZC.disableFullscreen]), (0, gC.useEffect)((() => {
        "inGame" === xC && DF()
      }), [xC, ZC]), (0, gC.useEffect)((() => {
        if ("inGame" !== xC) return;
        const CC = (0, xF.y)(DF),
          FC = (0, PC.o)("appManagerUpdated|isTouchScreen", DF);
        return () => {
          CC(), FC()
        }
      }), [xC]);
      const YC = kC(xC),
        AC = GC();
      return (0, rC.jsxs)(rC.Fragment, {
        children: [(0, wC.i)(xC) && void 0 !== AC && (0, rC.jsx)(AC, {}), YC.mounted && (0, rC.jsx)(cC.InGameUi, {
          shown: YC.shown
        }, YC.key)]
      })
    }
  },
  14045: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => tC,
      f: () => JC
    });
    var IC = zC(453),
      wC = zC(990),
      cC = zC(162),
      gC = zC(1398),
      yC = zC(810),
      kC = zC(2744),
      GC = zC(3322),
      vC = zC(2052),
      pC = zC(1874),
      nC = zC(1479),
      MC = zC(14036),
      NC = zC(2068),
      iC = zC(2099);

    function tC(CC, FC) {
      const zC = !0 === FC.debugResult.gameRefused,
        cC = zC || FC.code === IC.l.REQUEST_TO_MATCHMAKING ? (0, MC.l)(FC.message) : null;
      if (null !== cC) return aC(CC, CC((0, MC.q)(cC)), CC(MC.n[cC])), !0;
      if (zC) return VC(CC).then((zC => {
        aC(CC, zC, FC.message)
      })), !0;
      const {
        joinFailure: gC
      } = FC.debugResult, yC = "refused" === (null === gC || void 0 === gC ? void 0 : gC.at) ? gC.code : null;
      return yC === wC.d.reviewLobbyEmpty.code ? (aC(CC, CC("general:cantJoinThisGame"), wC.d.reviewLobbyEmpty.text), !0) : yC === wC.d.schematicNotPublished.code ? (fC(CC, FC.message), !0) : (yC === wC.d.schematicBanned.code || yC === wC.d.customGameTakenDown.code) && (WC(SC()).then((FC => {
        JC(CC, FC)
      })), !0)
    }

    function JC(CC, FC) {
      !0 !== (null === FC || void 0 === FC ? void 0 : FC.takenDown) ? aC(CC, CC("general:cantJoinThisGame"), wC.d.customGameTakenDown.text) : PC(CC, "lock", CC("studio:gameTakenDownTitle", {
        game: FC.name
      }), CC("studio:viewInStudio"), FC.schematicId)
    }
    async function fC(CC, FC) {
      const zC = SC(),
        IC = await WC(zC);
      null !== IC && !IC.gamePublished && await UC(IC) ? await PC(CC, "rocket-launch", CC("studio:gameNotPublishedTitle", {
        game: IC.name
      }), CC("studio:publishInStudio"), zC) : aC(CC, CC("general:cantJoinThisGame"), FC)
    }
    async function UC(CC) {
      const FC = await nC.userContextManager.getCurrentUserContext();
      return !FC.playerHasRank("developer") || FC.getPlayerName() === CC.owner.name
    }

    function SC() {
      return (0, cC.u)(kC.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function PC(CC, FC, zC, IC, wC) {
      !0 === await pC.NotificationProvider.showPromptPopup({
        icon: FC,
        title: zC,
        confirmText: IC,
        cancelText: CC("general:cancel")
      }).getResult() && (0, NC.navigatePreserveSearch)((0, iC.p)((0, gC.b)(wC), "manage"))
    }
    async function WC(CC) {
      try {
        return await vC.d.getGame(await nC.userContextManager.getCurrentUserContext(), CC, !0)
      } catch (FC) {
        return (0, vC.e)(FC) || console.error(`Failed to get game ${CC}`, FC), null
      }
    }
    async function VC(CC) {
      const {
        gameNameWithVariation: FC,
        lobbyName: zC,
        shownLobbyName: IC
      } = kC.gameBridge.latest("connectedGame"), wC = "classic" === FC && (0, yC.w)(zC) ? IC : await (0, GC.e)(CC, FC, zC);
      return "" !== wC ? CC("general:cantJoinGame", {
        game: wC
      }) : CC("general:cantJoinThisGame")
    }

    function aC(CC, FC, zC) {
      pC.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: FC,
        subtitle: zC,
        confirmText: CC("general:ok"),
        cancelText: ""
      })
    }
  },
  11122: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => tC,
      e: () => iC,
      h: () => NC,
      j: () => pC,
      m: () => MC
    });
    var IC = zC(11126),
      wC = zC(453),
      cC = zC(2052),
      gC = zC(125),
      yC = zC(1479),
      kC = zC(11124);
    const GC = "~potg",
      vC = "~start";

    function pC(CC, FC) {
      const {
        from: zC,
        followEntityId: wC
      } = FC, cC = null !== wC && IC.d.test(wC) ? `~${wC}` : "";
      return "start" === zC ? "" === cC ? CC : `${CC}${vC}${cC}` : `${CC}${GC}${cC}`
    }

    function nC(CC) {
      const FC = CC.includes(vC),
        zC = FC ? vC : GC,
        wC = CC.indexOf(zC),
        cC = wC < 0 ? CC : CC.slice(0, wC);
      if (!(0, IC.n)(cC)) return null;
      if (wC < 0) return {
        key: cC,
        start: {
          from: "start",
          followEntityId: null
        }
      };
      const gC = CC.slice(wC + zC.length);
      if ("" !== gC && !gC.startsWith("~")) return null;
      return {
        key: cC,
        start: {
          from: FC ? "start" : "playOfTheGame",
          followEntityId: IC.d.test(gC.slice(1)) ? gC.slice(1) : null
        }
      }
    }

    function MC() {
      const CC = gC.currentUrl.getSearchParam(gC.MATCH_REPLAY_PARAM);
      return null === CC ? null : (gC.currentUrl.removeSearchParam(gC.MATCH_REPLAY_PARAM), nC(CC))
    }

    function NC() {
      return gC.currentUrl.getSearchParam(gC.MATCH_REPLAY_PARAM)
    }

    function iC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NC();
      if (null === FC) return CC;
      const zC = new URL(CC, window.location.origin);
      return zC.searchParams.set(gC.MATCH_REPLAY_PARAM, FC), zC.pathname + zC.search + zC.hash
    }
    async function tC(CC) {
      (0, kC.h)(kC.d.matchDownloading);
      try {
        return {
          bytes: await cC.d.getMatchReplay(await yC.userContextManager.getCurrentUserContext(), CC),
          source: {
            fileName: CC.slice(CC.lastIndexOf("/") + 1),
            matchKey: CC
          }
        }
      } catch (FC) {
        const CC = FC instanceof wC.b && 435 === FC.httpCode && (0, IC.j)(FC.responseBody) ? kC.d.matchNotKept : kC.d.matchDownloadFailed;
        throw new Error(CC.text, {
          cause: FC
        })
      } finally {
        (0, kC.f)(kC.d.matchDownloading)
      }
    }
  },
  11124: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      f: () => GC,
      h: () => vC,
      l: () => kC
    });
    var IC = zC(37);
    const wC = 1500,
      cC = 1e3,
      gC = {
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
      yC = new Set(Object.values(gC).filter((CC => "Error" === CC.type)).map((CC => CC.text)));

    function kC(CC) {
      return CC instanceof Error && yC.has(CC.message) ? CC.message : void 0
    }

    function GC(CC) {
      IC.k.sp("hideBottomMessage", CC.text)
    }

    function vC(CC) {
      var FC;
      const zC = null !== (FC = CC.timeoutMs) && void 0 !== FC ? FC : "Error" === CC.type ? wC : cC;
      IC.k.sp("showBottomMessage", {
        message: CC.text,
        timeoutLength: zC,
        type: CC.type
      })
    }
  },
  14070: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => kC,
      e: () => gC,
      g: () => yC,
      i: () => cC
    });
    let IC = Promise.resolve(),
      wC = !1;

    function cC(CC) {
      IC = CC, wC = !1;
      const FC = () => {
        IC === CC && (wC = !1)
      };
      CC.then(FC, FC)
    }

    function gC() {
      return IC
    }

    function yC() {
      wC = !0
    }

    function kC() {
      return wC
    }
  },
  14036: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      e: () => kC,
      f: () => gC,
      i: () => vC,
      l: () => pC,
      n: () => MC,
      q: () => nC
    });
    var IC = zC(990),
      wC = zC(8861);

    function cC(CC) {
      return gC(CC) === IC.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function gC(CC) {
      return "object" === typeof CC && null !== CC ? CC.code : void 0
    }
    const yC = new Set([IC.d.failedConnectionArgs.code, IC.d.failedConnectionArgs2.code, IC.d.failedConnectionArgs4.code, IC.d.failedConnectionArgs5.code]);

    function kC(CC) {
      return "refused" === (null === CC || void 0 === CC ? void 0 : CC.at) && yC.has(CC.code)
    }
    let GC = 0;

    function vC() {
      return GC++, 1 === GC ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function pC(CC) {
      var FC;
      return null !== (FC = Object.keys(wC.b).find((FC => wC.b[FC] === CC))) && void 0 !== FC ? FC : null
    }

    function nC(CC) {
      return "notWhitelisted" === CC ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const MC = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  14077: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC
    });
    var IC = zC(29),
      wC = zC(1243),
      cC = zC(119);

    function gC() {
      const CC = IC.b.get("clientEscMenuOptions");
      return IC.b.get("isTouchScreen") || (0, cC.isMobile)() ? (0, wC.u)(CC) : CC.mouseSensitivity
    }
  },
  14034: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => vC,
      f: () => GC
    });
    var IC = zC(169);

    function wC(CC) {
      if (!CC.startsWith("{")) return CC;
      let FC;
      try {
        FC = JSON.parse(CC)
      } catch {
        return CC
      }
      return cC(FC) ? FC : CC
    }

    function cC(CC) {
      if (null === (0, IC.od)(CC)) return !1;
      const {
        params: FC
      } = CC;
      return void 0 === FC || "object" === typeof FC && null !== FC && Object.values(FC).every((CC => "string" === typeof CC))
    }
    var gC = zC(1598),
      yC = zC(1623);

    function kC(CC) {
      return (0, gC.x)(yC.e.get().getCurrentLanguageCode(), CC.translationKey, CC.params)
    }

    function GC(CC) {
      const FC = wC(CC);
      return "string" === typeof FC ? FC : kC(FC)
    }

    function vC(CC) {
      const FC = wC(CC);
      return "string" === typeof FC ? FC : kC({
        translationKey: "moderation:kicked",
        params: {
          reason: kC(FC)
        }
      })
    }
  },
  11126: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => vC,
      g: () => gC,
      j: () => wC,
      n: () => MC
    });
    const IC = {
      reason: "matchNotKept"
    };

    function wC(CC) {
      return "object" === typeof CC && null !== CC && CC.reason === IC.reason
    }
    const cC = "replays/m/",
      gC = 7776e6,
      yC = "A-Za-z0-9_",
      kC = new RegExp(`^${cC.replace(/\//g,"\\/")}\\d{8}\\/[${yC}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function GC(CC) {
      return "string" === typeof CC && kC.test(CC)
    }
    const vC = /^[0-9A-Za-z_-]{1,24}$/;
    const pC = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${kC.source})|(${pC.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function nC(CC) {
      return "string" === typeof CC && pC.test(CC)
    }

    function MC(CC) {
      return GC(CC) || nC(CC)
    }
  },
  8861: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      c: () => wC,
      d: () => pC,
      h: () => nC,
      i: () => tC,
      j: () => kC,
      k: () => IC,
      m: () => MC,
      n: () => NC,
      o: () => iC,
      s: () => cC,
      t: () => yC,
      v: () => GC
    });
    const IC = ["public", "unlisted", "private"],
      wC = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      cC = 20,
      gC = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      yC = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      kC = ["default", "customSchematic"],
      GC = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      vC = ["survival", "peaceful", "creative"],
      pC = ["default", "flat", "twoDimensions", "skyGrid"],
      nC = ["dayNight", "fallDamage", "survivalGuns"],
      MC = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function NC(CC) {
      return vC.includes(CC)
    }

    function iC(CC) {
      return pC.includes(CC)
    }
    const tC = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);