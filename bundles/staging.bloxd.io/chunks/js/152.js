export const id = 152;
export const ids = [151, 152];
export const modules = {
  13845: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => qE
    });
    var cD = aD(2092),
      mD = aD(25),
      kD = aD(7903),
      TD = aD(70),
      vD = aD(2e3);
    var nD = aD(2772),
      sD = aD(2079),
      ID = aD(1870),
      uD = aD(1522),
      yD = aD(13847),
      SD = aD(13855),
      CD = aD(13861),
      FD = aD(3259),
      jD = aD(412),
      VD = aD(1456),
      eD = aD(1518),
      bD = aD(28),
      WD = aD(1555),
      wD = aD(2478),
      MD = aD(104),
      AD = aD(806),
      PD = aD(3104),
      ND = aD(1803),
      GD = aD(1991),
      tD = aD(6782);

    function KD() {
      (0, GD.g)();
      const DD = () => {
          setTimeout(GD.w, 0)
        },
        ED = ED => {
          (function(DD) {
            return !/^F\d+$/.test(DD.key) && (0, tD.b)(DD)
          })(ED) && DD()
        };
      return window.addEventListener("click", DD), window.addEventListener("keydown", ED), () => {
        window.removeEventListener("click", DD), window.removeEventListener("keydown", ED)
      }
    }
    var HD = aD(7154),
      QD = aD(7685),
      rD = aD(7536),
      qD = aD(7443),
      BD = aD(6930),
      JD = aD(3274),
      RD = aD(120),
      XD = aD(10901),
      oD = aD(128),
      LD = aD(721),
      xD = aD(144),
      iD = aD(7474),
      zD = aD(715),
      fD = aD(2062),
      lD = aD(1877),
      hD = aD(13866),
      YD = aD(6723),
      UD = aD(1435);

    function pD() {
      (0, TD.useEffect)((() => {
        YD.i.skipPlayWait()
      }), [])
    }

    function gD(DD) {
      let {
        onApply: ED,
        onSkip: aD
      } = DD;
      const {
        t: cD
      } = (0, uD.H)();
      return pD(), (0, UD.jsx)(lD.k, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, UD.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [cD("customTexturePack:downloadPrompt"), (0, UD.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: cD("customTexturePack:authorWarning")
          }), (0, UD.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: cD("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: ED
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: aD
        }
      })
    }

    function ZD(DD) {
      let {
        onRetry: ED,
        onSkip: aD
      } = DD;
      return pD(), (0, UD.jsx)(lD.k, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: ED
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: aD
        }
      })
    }
    async function OD(DD, ED) {
      let aD = !1;
      const cD = ID.NotificationProvider.showCustomPopup({
          body: ED => DD((() => {
            aD = !0, ED()
          }), ED),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        mD = () => {
          cD.tearDownNotification()
        };
      return null === ED || void 0 === ED || ED.addEventListener("abort", mD, {
        once: !0
      }), await cD.getResult(), null === ED || void 0 === ED || ED.removeEventListener("abort", mD), aD && !(null !== ED && void 0 !== ED && ED.aborted)
    }

    function dD() {
      return OD(((DD, ED) => (0, UD.jsx)(gD, {
        onApply: DD,
        onSkip: ED
      })))
    }
    dD.failed = (DD, ED) => {
      return (0, fD.c)(ED) ? Promise.resolve(!1) : OD(((DD, ED) => (0, UD.jsx)(ZD, {
        onRetry: DD,
        onSkip: ED
      })), aD);
      var aD
    };
    let DE = {
      wanted: !1
    };
    let EE = null;
    let aE = null;

    function cE(DD) {
      DD.setGamePackConfirm(dD), aE = DD
    }
    var mE = aD(1233),
      kE = aD(2662),
      TE = aD(2643),
      vE = aD(7429),
      nE = aD(2571),
      sE = aD(2597),
      IE = aD(13874),
      uE = aD(2536),
      yE = aD(13876),
      SE = aD(3178),
      CE = aD(13879),
      FE = aD(7191);
    class jE extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var VE = aD(8002),
      eE = aD(13881),
      bE = aD(1656),
      WE = aD(2475),
      wE = aD(13884),
      ME = aD(1162),
      AE = aD(13893),
      PE = aD(1144);

    function NE(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, XD.g)();
      const mD = (0, XD.c)((0, RD.e)(DD, ED), cD);
      return void 0 === aD ? mD : (0, RD.p)(mD, aD)
    }

    function GE() {
      nD.gameBridge.send("setLookSensitivity", (0, AE.b)())
    }
    const tE = 45e3;

    function KE(DD, ED) {
      return FD.b.setupDiscordLobby(DD, "classic").then((() => ({
        next: "matchmake",
        discordContext: DD
      }))).catch((async DD => {
        if (console.error("Failed to setup discord lobby", DD), null !== mD.d.get("discordContext") || !ED()) return {
          next: "back"
        };
        const aD = await (0, TE.c)();
        return null === aD ? {
          next: "home"
        } : KE(aD, ED)
      }))
    }

    function HE(DD) {
      if (null === DD || void 0 === DD || !DD.isError()) return !1;
      const ED = DD.asError();
      return ED.code === jD.p.REQUEST_TO_MATCHMAKING && !(0, WE.b)(ED.debugResult.error)
    }

    function QE(DD) {
      return !0 === (null === DD || void 0 === DD ? void 0 : DD.isError()) && !0 === DD.asError().debugResult.serverWaitEnded
    }
    async function rE(DD, ED, aD, cD) {
      const TD = (0, VE.Q)(ED);
      async function vD(DD, ED, aD, vD) {
        if (vD.aborted) return null;
        null === mD.d.get("gameEntrySource") && (0, mD.j)("directPlayUrl"), (0, hD.loadWasmPlay)().catch((() => {})), mD.d.set({
          gameState: "findingLobby"
        }), bD.l.Ou("loadingScreenState", "loadingPage:findingLobby");
        const sD = await VD.userContextManager.getCurrentUserContext();
        sD.markTrafficCodeWanted(), sD.playerHasRank("admin") || nD.gameBridge.send("setRequestedReview", null), nD.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: ED,
          discordContext: DD instanceof LD.e ? DD.getSerialisableParams() : null
        });
        const ID = YD.i.playInputAt();
        (0, nE.i)(null !== ID && void 0 !== ID ? ID : performance.now()), cD.fromTap = null !== ID, cD.mark("phase_join_started");
        const uD = await async function(DD, ED, aD, cD, mD, TD, vD) {
          try {
            await (0, PE.l)(kD.reqLibsLoadedPromise, tE, "Required libraries timed out")
          } catch (nD) {
            const DD = nD instanceof PE.f ? `Required libraries still loading after ${tE/1e3} s: ${(0,kD.requiredLibsPending)().join(", ")}` : nD.toString();
            return WD.c.errorWithCode(DD, jD.p.LOAD_REQUIRED_LIBS, {
              error: nD,
              severity: "medium"
            })
          }
          return bD.l.Ou("matchmakeAndPlayStepCompleted", {
            step: jD.p.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), vD.mark("phase_libs"), (0, kD.matchmakeAndPlayMaybeUnloaded)(DD, ED, aD, cD, mD, TD, vD)
        }(DD, ED, aD, sD, vD, TD, cD), yD = uD.isError() ? uD.asError() : null;
        if (vD.aborted) return yD && (0, yE.f)(uD), nD.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== yD && void 0 !== yD && yD.debugResult.ka) return console.log("Join cancelled:", yD.message), null;
        if (yD) return uD;
        const {
          gameNameWithVariation: SD,
          lobbyName: CD
        } = uD.getValue();
        return GE(), (0, bE.zb)().setGameViewShown(!0), sD.recordJoin(SD, CD), (0, iD.f)(SD), (0, ND.T)(), uD
      }
      return TD && (0, mD.j)("updateRejoin"), (0, SE.h)((async mD => {
        cD.mark("phase_prepared");
        const kD = eD.i.waitOnCheckFromPlay();
        try {
          var sD;
          let cD = DD,
            kD = await vD(cD, ED, aD, mD);
          for (let DD = 0; TD && DD < VE.m; DD++) {
            if (QE(kD)) {
              if ("string" !== typeof cD || !(0, zD.y)(cD)) break;
              DD = VE.m - 1, (0, eE.k)(mD)
            }
            if (!HE(kD) || !await (0, VE.S)((0, VE.y)(DD), mD)) break;
            cD = (0, VE.A)(cD, DD + 1, "string" === typeof cD && (0, zD.y)(cD)), kD = await vD(cD, ED, aD, mD)
          }
          return null !== (sD = kD) && void 0 !== sD && sD.isError() && (0, yE.f)(kD), kD
        } catch (ID) {
          if ((0, uE.reportClientError)("matchmake_failed", ID, "unexpected"), nD.gameBridge.send("leaveGame", {
              reloadPath: mD.aborted ? null : "/"
            }), mD.aborted) return null;
          throw ID
        } finally {
          kD()
        }
      }), (async DD => {
        var aD;
        if ((0, sE.k)(), TD) return void(0, sE.j)("rejoin");
        const cD = (0, ND.G)();
        null !== cD && (await cD, DD.aborted) || (null !== (aD = oD.c[ED]) && void 0 !== aD && aD.playAdBeforeMatchmaking ? (YD.i.skipPlayWait(), await new Promise((DD => {
          (0, ND.eb)((() => {
            DD(!0)
          }), "video_start", !0, sE.h)
        }))) : (0, ND.eb)((() => {}), "video_start", !0, sE.j))
      }))
    }

    function qE() {
      const {
        t: DD
      } = (0, uD.H)(), ED = (0, sD.useNavigatePreserveSearch)(), aD = (0, cD.o)(), FD = (0, cD.z)(), eD = (0, TD.useRef)({
        t: DD,
        navigate: ED
      });
      eD.current = {
        t: DD,
        navigate: ED
      };
      const tD = (0, TD.useRef)("");
      tD.current = aD.pathname + aD.search;
      const {
        gameState: RD,
        clientEscMenuOptions: LD
      } = (0, mD.n)(["gameState", "clientEscMenuOptions"]), iD = (0, TD.useRef)(null), fD = (0, TD.useRef)(!1), lD = (0, TD.useRef)(!1), [pD, gD] = (0, TD.useState)(0);
      (0, vD.e)(bE.c, (() => {
        lD.current = !0, gD((DD => DD + 1))
      })), (0, TD.useEffect)((() => () => {
        bD.l.Ou("leftPlayPage")
      }), []), (0, SE.j)(), (0, SE.n)(), (0, TD.useEffect)((() => {
        let DD = !0;
        return (0, hD.loadWasmPlay)().then((ED => {
          DD && cE(ED)
        })).catch((() => {})), () => {
          var ED;
          DD = !1, DE.wanted = !1, EE = null, null === (ED = aE) || void 0 === ED || ED.setGamePackConfirm(null), aE = null
        }
      }), []), (0, TD.useEffect)((() => {
        var DD, ED, cD, TD;
        const vD = lD.current;
        lD.current = !1;
        const {
          t: uD,
          navigate: GD
        } = eD.current, KD = (0, mE.r)(FD, aD.search);
        if (FD.lobbyName && !new URLSearchParams(aD.search).has("lobby")) return void GD(NE(KD.gameNameWithVariation, KD.lobbyName, KD.review), {
          replace: !0
        });
        let HD = Promise.resolve({
          next: "matchmake"
        });
        const RD = (0, mE.i)(aD.pathname, KD.lobbyName, mD.d.get("discordContext"));
        if (aD.pathname === mE.e) {
          if (null === RD) return void GD("/")
        } else if (!KD.gameNameWithVariation || !(0, zD.x)(KD.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${KD.gameNameWithVariation}`), void GD(-1);
        const LD = iD.current;
        if (!vD && null !== LD && KD.gameNameWithVariation === LD.gameNameWithVariation && KD.lobbyName === LD.lobbyName) return;
        if (nD.gameBridge.latest("connectedGame").replay) return void(0, SE.g)(null);
        if ("releaseCountdown" === (null === (DD = (0, JD.j)(KD.gameNameWithVariation)) || void 0 === DD ? void 0 : DD.type)) return console.error(`Game hasn't been released yet: ${KD.gameNameWithVariation}`), void GD(-1);
        let pD = !1;
        const gD = aD.pathname + aD.search,
          ZD = () => !pD && tD.current === gD;
        null !== RD ? HD = KE(RD, ZD) : (0, AD.isDiscordClient)() && (0, mE.m)(KD.lobbyName) && (HD = (0, mE.n)(KD.lobbyName, {
          getActivitySdk: () => ND.bloxdSdkManager.discordActivity(),
          getUserContext: () => VD.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: kE.d,
          activityDiscordContextByLoggingInAgain: async () => ZD() ? await (0, TE.c)() : null
        }).then((DD => function(DD, ED) {
          switch (DD.next) {
            case "joinWithContext":
              return KE(DD.discordContext, ED);
            case "discordLogin":
            case "home":
              return {
                next: DD.next
              };
            case "joinByName":
              return {
                next: "matchmake"
              }
          }
        }(DD, ZD)), (() => ({
          next: "matchmake"
        }))));
        const OD = fD.current;
        fD.current = !1, (0, ND.P)(), nD.gameBridge.send("setRequestedReview", null !== (ED = KD.review) && void 0 !== ED ? ED : null), mD.d.set({
          gameState: "loadingScreen"
        });
        const dD = function() {
            DE.wanted = !1;
            const DD = {
              wanted: !0
            };
            return DE = DD, () => DD.wanted
          }(),
          aE = new IE.d,
          sE = KD.gameNameWithVariation,
          uE = void 0 !== sE && (0, xD.k)(sE);
        let yE = Promise.resolve();
        if (sE) {
          const DD = function(DD, ED) {
              const aD = EE;
              EE = DD;
              const cD = mD.d.get("gameEntrySource");
              return "autoReconnect" !== cD && "manualReconnect" !== cD && (null === aD || DD !== aD && !ED && "inGameReplay" !== cD && "partyJoin" !== cD)
            }(sE, OD),
            ED = Promise.all([(0, hD.loadWasmPlay)(), VD.userContextManager.getCurrentUserContext()]).then((ED => {
              let [aD, cD] = ED;
              if (aE.mark("phase_pack_begin"), dD()) return (0, wE.h)(), cE(aD), aD.packForGame(sE, cD, dD, DD)
            })).catch((DD => {
              console.error("Failed to check for custom texture pack", DD)
            })).then((() => {
              aE.mark("phase_pack")
            }));
          yE = ED;
          const aD = uE ? ED : (0, hD.loadWasmPlay)().catch((() => {})),
            cD = HD;
          HD = aD.then((() => cD))
        }(0, wE.l)(yE);
        const VE = {
          game: KD.gameNameWithVariation,
          custom: uE,
          lobbyName: null !== (cD = KD.lobbyName) && void 0 !== cD ? cD : null,
          direct: null !== KD.directJoinVmUrl && void 0 !== KD.directJoinVmUrl,
          discord: null !== RD || (0, mE.m)(KD.lobbyName),
          adBeforeMatchmaking: void 0 !== sE && !0 === (null === (TD = oD.c[sE]) || void 0 === TD ? void 0 : TD.playAdBeforeMatchmaking),
          afterAnother: null !== iD.current || (0, SE.c)()
        };
        (0, CE.h)(null), (0, FE.b)();
        const eE = void 0 === (bE = VE).game || bE.custom || bE.direct || bE.discord || bE.adBeforeMatchmaking || bE.afterAnother ? null : () => {
          (0, nE.f)(function() {
            var DD;
            return null !== (DD = YD.i.playInputAt()) && void 0 !== DD ? DD : performance.now()
          }()),
          function(DD, ED, aD, cD) {
            const mD = (0, CE.g)();
            kD.matchmakingLibrariesPromise.then((DD => {
              DD.loadGameAheadOfCode(ED, cD)
            })).catch((() => {})), (0, CE.h)({
              key: (0, CE.e)(DD, ED),
              settled: Promise.all([kD.matchmakingLibrariesPromise, VD.userContextManager.getCurrentUserContext()]).then((cD => {
                let [kD, TD] = cD;
                if ((0, CE.g)() !== mD) throw new jE;
                return aD.mark("phase_ahead_sent"), kD.matchmakeForAhead(DD, ED, TD).then((DD => (aD.markAnswer("ahead", DD), DD)))
              })).catch((DD => ({
                result: DD instanceof jE ? WD.c.errorWithCode(DD.message, jD.p.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  ka: !0
                }) : WD.c.errorWithCode(String(DD), jD.p.REQUEST_TO_MATCHMAKING, {
                  error: DD,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(VE.lobbyName, VE.game, aE, ZD)
        };
        var bE;
        const ME = null !== iD.current;
        iD.current = null, (0, SE.g)(null);
        const AE = () => {
          OD || nD.gameBridge.latest("connectedGame").review ? (0, sD.navigateToHomePage)() : (fD.current = ME, GD(-1))
        };
        return (0, CE.c)(HD, eE, (DD => {
          let {
            next: ED,
            discordContext: aD
          } = DD;
          ZD() && (aE.mark("phase_gate"), "matchmake" === ED ? rE(null !== aD && void 0 !== aD ? aD : KD.lobbyName, aD ? "classic" : KD.gameNameWithVariation, KD.directJoinVmUrl, aE).then((DD => {
            if (null !== DD && ZD())
              if (DD.isError()) {
                var ED, aD;
                const cD = DD.asError(),
                  kD = null !== (ED = cD.debugResult.severity) && void 0 !== ED ? ED : "high";
                if (bD.l.Ou("joinFailed", {
                    step: null !== (aD = cD.code) && void 0 !== aD ? aD : null,
                    severity: kD
                  }), (0, WE.b)(cD.debugResult.error)) return void WE.f.reload();
                if (cD.code === jD.p.SHADER_PACK) return void(0, vE.d)(cD.message, GD);
                const TD = mD.d.get("gameEntrySource"),
                  vD = (0, XD.g)(),
                  sD = cD.code === jD.p.INITIALISE_WEBGL ? (0, rD.d)() : null,
                  {
                    error: FD
                  } = cD.debugResult;
                let VD;
                if ((0, CD.c)(uD, cD)) VD = Promise.resolve(!1);
                else if (null !== sD) VD = (0, rD.i)(sD);
                else if (FD instanceof BD.k) VD = (0, qD.h)(FD);
                else {
                  let DD;
                  switch (kD) {
                    case "low":
                      DD = "face-diagonal-mouth";
                      break;
                    case "medium":
                      DD = "face-worried";
                      break;
                    case "high":
                      DD = "face-dizzy"
                  }
                  const ED = FD instanceof PE.f;
                  let aD = (0, yD.f)(cD.message);
                  ED ? aD = uD("general:gameFilesStalled") : cD.debugResult.gameServerUnreachable ? aD = uD((0, MD.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, SD.f)(cD.debugResult.joinFailure) && (aD = uD((0, SD.j)()));
                  VD = ID.NotificationProvider.showPromptPopup({
                    icon: DD,
                    title: jD.O[cD.code],
                    subtitle: (0, UD.jsxs)(UD.Fragment, {
                      children: [aD, FD instanceof Error && !ED && (0, UD.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, UD.jsx)(QD.b, {
                          errorString: FD.stack
                        })
                      })]
                    }),
                    confirmText: uD("general:tryAgain"),
                    cancelText: uD("general:cancel")
                  }).getResult().then((DD => !0 === DD))
                }
                VD.then((DD => {
                  if (DD) {
                    (0, mD.j)(TD);
                    const DD = NE(KD.gameNameWithVariation, KD.lobbyName, KD.review, vD);
                    "low" === kD ? GD(DD) : (0, wD.reloadBloxd)(DD)
                  }
                })), nD.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), AE()
              } else {
                const {
                  gameNameWithVariation: ED,
                  lobbyName: aD
                } = DD.getValue();
                iD.current = {
                  gameNameWithVariation: ED,
                  lobbyName: aD
                };
                const cD = NE(ED, aD, KD.review);
                GD(cD, {
                  replace: !0
                })
              }
          })).catch((DD => {
            if (!ZD()) return;
            bD.l.Ou("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const ED = (0, XD.g)();
            ID.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, UD.jsxs)(UD.Fragment, {
                children: [uD("homePage:pleaseCopyError"), (0, UD.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, UD.jsx)(QD.b, {
                    errorString: DD.stack
                  })
                })]
              }),
              confirmText: uD("general:tryAgain"),
              cancelText: uD("general:cancel")
            }).getResult().then((DD => {
              !0 === DD && (0, wD.reloadBloxd)(NE(KD.gameNameWithVariation, KD.lobbyName, KD.review, ED))
            })), AE()
          })) : "discordLogin" === ED ? ((0, PD.e)(), (0, sD.navigateToHomePage)()) : "home" === ED ? (0, sD.navigateToHomePage)() : GD(-1))
        }), ZD), () => {
          pD = !0
        }
      }), [FD, aD.search, aD.pathname, pD]), (0, TD.useEffect)((() => {
        const DD = "inGame" === RD && (0, HD.k)();
        LD.disableFullscreen && (0, GD.i)() ? (0, GD.p)() : LD.disableFullscreen || !(0, GD.l)() || DD || (0, GD.y)({
          automatic: !0
        })
      }), [RD, LD]), (0, TD.useEffect)((() => {
        if ("inGame" === RD && !LD.disableFullscreen && !(0, MD.isMobile)()) return KD()
      }), [RD, LD.disableFullscreen]), (0, TD.useEffect)((() => {
        "inGame" === RD && GE()
      }), [RD, LD]), (0, TD.useEffect)((() => {
        if ("inGame" !== RD) return;
        const DD = (0, ME.v)(GE),
          ED = (0, bD.m)("appManagerUpdated|isTouchScreen", GE);
        return () => {
          DD(), ED()
        }
      }), [RD]);
      const ZD = function(DD) {
          const ED = (0, mD.i)(DD),
            [aD, cD] = (0, TD.useState)(0),
            [kD, nD] = (0, TD.useState)(!1);
          (0, vD.e)("gameJoined", (() => {
            (0, mD.i)(mD.d.get("gameState")) && (cD((DD => DD + 1)), nD(!0))
          })), (0, TD.useEffect)((() => {
            ED || nD(!1)
          }), [ED]);
          const sD = "inGame" === DD;
          return {
            mounted: sD || ED && kD,
            shown: sD,
            key: aD
          }
        }(RD),
        OD = function() {
          const [, DD] = (0, TD.useState)(0);
          return (0, TD.useEffect)((() => {
            if (void 0 !== kD.JoinWaitPrewarm) return;
            let ED = !0;
            return kD.inGameUiLibrariesPromise.then((() => {
              ED && DD((DD => DD + 1))
            }), (() => {})), () => {
              ED = !1
            }
          }), []), kD.JoinWaitPrewarm
        }();
      return (0, UD.jsxs)(UD.Fragment, {
        children: [(0, mD.i)(RD) && void 0 !== OD && (0, UD.jsx)(OD, {}), ZD.mounted && (0, UD.jsx)(kD.InGameUi, {
          shown: ZD.shown
        }, ZD.key)]
      })
    }
  },
  13861: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => jD,
      g: () => VD
    });
    var cD = aD(412),
      mD = aD(879),
      kD = aD(144),
      TD = aD(1366),
      vD = aD(715),
      nD = aD(2772),
      sD = aD(3274),
      ID = aD(2062),
      uD = aD(1870),
      yD = aD(1456),
      SD = aD(13855),
      CD = aD(2079),
      FD = aD(2108);

    function jD(DD, ED) {
      const aD = !0 === ED.debugResult.gameRefused,
        kD = aD || ED.code === cD.p.REQUEST_TO_MATCHMAKING ? (0, SD.l)(ED.message) : null;
      if (null !== kD) return wD(DD, DD((0, SD.o)(kD)), DD(SD.m[kD])), !0;
      if (aD) return async function(DD) {
        const {
          gameNameWithVariation: ED,
          lobbyName: aD,
          shownLobbyName: cD
        } = nD.gameBridge.latest("connectedGame"), mD = "classic" === ED && (0, vD.u)(aD) ? cD : await (0, sD.g)(DD, ED, aD);
        return "" !== mD ? DD("general:cantJoinGame", {
          game: mD
        }) : DD("general:cantJoinThisGame")
      }(DD).then((aD => {
        wD(DD, aD, ED.message)
      })), !0;
      const {
        joinFailure: TD
      } = ED.debugResult, ID = "refused" === (null === TD || void 0 === TD ? void 0 : TD.at) ? TD.code : null;
      return ID === mD.b.reviewLobbyEmpty.code ? (wD(DD, DD("general:cantJoinThisGame"), mD.b.reviewLobbyEmpty.text), !0) : ID === mD.b.schematicNotPublished.code ? (async function(DD, ED) {
        const aD = eD(),
          cD = await WD(aD);
        if (null === cD || cD.gamePublished || !await async function(DD) {
            const ED = await yD.userContextManager.getCurrentUserContext();
            return !ED.playerHasRank("developer") || ED.getPlayerName() === DD.owner.name
          }(cD)) return void wD(DD, DD("general:cantJoinThisGame"), ED);
        await bD(DD, "rocket-launch", DD("studio:gameNotPublishedTitle", {
          game: cD.name
        }), DD("studio:publishInStudio"), aD)
      }(DD, ED.message), !0) : (ID === mD.b.schematicBanned.code || ID === mD.b.customGameTakenDown.code) && (WD(eD()).then((ED => {
        VD(DD, ED)
      })), !0)
    }

    function VD(DD, ED) {
      !0 !== (null === ED || void 0 === ED ? void 0 : ED.takenDown) ? wD(DD, DD("general:cantJoinThisGame"), mD.b.customGameTakenDown.text) : bD(DD, "lock", DD("studio:gameTakenDownTitle", {
        game: ED.name
      }), DD("studio:viewInStudio"), ED.schematicId)
    }

    function eD() {
      return (0, kD.r)(nD.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function bD(DD, ED, aD, cD, mD) {
      !0 === await uD.NotificationProvider.showPromptPopup({
        icon: ED,
        title: aD,
        confirmText: cD,
        cancelText: DD("general:cancel")
      }).getResult() && (0, CD.navigatePreserveSearch)((0, FD.r)((0, TD.d)(mD), "manage"))
    }
    async function WD(DD) {
      try {
        return await ID.b.getGame(await yD.userContextManager.getCurrentUserContext(), DD, !0)
      } catch (ED) {
        return (0, ID.c)(ED) || console.error(`Failed to get game ${DD}`, ED), null
      }
    }

    function wD(DD, ED, aD) {
      uD.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: ED,
        subtitle: aD,
        confirmText: DD("general:ok"),
        cancelText: ""
      })
    }
  },
  10901: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => FD,
      c: () => CD,
      g: () => SD,
      i: () => uD,
      m: () => yD
    });
    var cD = aD(10905),
      mD = aD(412),
      kD = aD(2062),
      TD = aD(117),
      vD = aD(1456),
      nD = aD(10903);
    const sD = "~potg",
      ID = "~start";

    function uD(DD, ED) {
      const {
        from: aD,
        followEntityId: mD
      } = ED, kD = null !== mD && cD.d.test(mD) ? `~${mD}` : "";
      return "start" === aD ? "" === kD ? DD : `${DD}${ID}${kD}` : `${DD}${sD}${kD}`
    }

    function yD() {
      const DD = TD.currentUrl.getSearchParam(TD.MATCH_REPLAY_PARAM);
      return null === DD ? null : (TD.currentUrl.removeSearchParam(TD.MATCH_REPLAY_PARAM), function(DD) {
        const ED = DD.includes(ID),
          aD = ED ? ID : sD,
          mD = DD.indexOf(aD),
          kD = mD < 0 ? DD : DD.slice(0, mD);
        if (!(0, cD.o)(kD)) return null;
        if (mD < 0) return {
          key: kD,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const TD = DD.slice(mD + aD.length);
        return "" === TD || TD.startsWith("~") ? {
          key: kD,
          start: {
            from: ED ? "start" : "playOfTheGame",
            followEntityId: cD.d.test(TD.slice(1)) ? TD.slice(1) : null
          }
        } : null
      }(DD))
    }

    function SD() {
      return TD.currentUrl.getSearchParam(TD.MATCH_REPLAY_PARAM)
    }

    function CD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SD();
      if (null === ED) return DD;
      const aD = new URL(DD, window.location.origin);
      return aD.searchParams.set(TD.MATCH_REPLAY_PARAM, ED), aD.pathname + aD.search + aD.hash
    }
    async function FD(DD) {
      (0, nD.i)(nD.b.matchDownloading);
      try {
        return {
          bytes: await kD.b.getMatchReplay(await vD.userContextManager.getCurrentUserContext(), DD),
          source: {
            fileName: DD.slice(DD.lastIndexOf("/") + 1),
            matchKey: DD
          }
        }
      } catch (ED) {
        const DD = ED instanceof mD.e && 435 === ED.httpCode && (0, cD.k)(ED.responseBody) ? nD.b.matchNotKept : nD.b.matchDownloadFailed;
        throw new Error(DD.text, {
          cause: ED
        })
      } finally {
        (0, nD.f)(nD.b.matchDownloading)
      }
    }
  },
  10903: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      f: () => sD,
      i: () => ID,
      j: () => nD
    });
    var cD = aD(28);
    const mD = 1500,
      kD = 1e3,
      TD = {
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
      vD = new Set(Object.values(TD).filter((DD => "Error" === DD.type)).map((DD => DD.text)));

    function nD(DD) {
      return DD instanceof Error && vD.has(DD.message) ? DD.message : void 0
    }

    function sD(DD) {
      cD.l.Ou("hideBottomMessage", DD.text)
    }

    function ID(DD) {
      var ED;
      const aD = null !== (ED = DD.timeoutMs) && void 0 !== ED ? ED : "Error" === DD.type ? mD : kD;
      cD.l.Ou("showBottomMessage", {
        message: DD.text,
        timeoutLength: aD,
        type: DD.type
      })
    }
  },
  13884: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => nD,
      e: () => TD,
      h: () => vD,
      l: () => kD
    });
    let cD = Promise.resolve(),
      mD = !1;

    function kD(DD) {
      cD = DD, mD = !1;
      const ED = () => {
        cD === DD && (mD = !1)
      };
      DD.then(ED, ED)
    }

    function TD() {
      return cD
    }

    function vD() {
      mD = !0
    }

    function nD() {
      return mD
    }
  },
  13855: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      f: () => nD,
      i: () => TD,
      j: () => ID,
      l: () => uD,
      m: () => SD,
      o: () => yD
    });
    var cD = aD(879),
      mD = aD(8726);

    function kD(DD) {
      return TD(DD) === cD.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function TD(DD) {
      return "object" === typeof DD && null !== DD ? DD.code : void 0
    }
    const vD = new Set([cD.b.failedConnectionArgs.code, cD.b.failedConnectionArgs2.code, cD.b.failedConnectionArgs4.code, cD.b.failedConnectionArgs5.code]);

    function nD(DD) {
      return "refused" === (null === DD || void 0 === DD ? void 0 : DD.at) && vD.has(DD.code)
    }
    let sD = 0;

    function ID() {
      return sD++, 1 === sD ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function uD(DD) {
      var ED;
      return null !== (ED = Object.keys(mD.c).find((ED => mD.c[ED] === DD))) && void 0 !== ED ? ED : null
    }

    function yD(DD) {
      return "notWhitelisted" === DD ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const SD = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13893: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD
    });
    var cD = aD(25),
      mD = aD(1162),
      kD = aD(104);

    function TD() {
      const DD = cD.d.get("clientEscMenuOptions");
      return cD.d.get("isTouchScreen") || (0, kD.isMobile)() ? (0, mD.t)(DD) : DD.mouseSensitivity
    }
  },
  13847: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => sD,
      f: () => nD
    });
    var cD = aD(148);

    function mD(DD) {
      if (!DD.startsWith("{")) return DD;
      let ED;
      try {
        ED = JSON.parse(DD)
      } catch {
        return DD
      }
      return function(DD) {
        if (null === (0, cD.sd)(DD)) return !1;
        const {
          params: ED
        } = DD;
        return void 0 === ED || "object" === typeof ED && null !== ED && Object.values(ED).every((DD => "string" === typeof DD))
      }(ED) ? ED : DD
    }
    var kD = aD(1522),
      TD = aD(1559);

    function vD(DD) {
      return (0, kD.z)(TD.g.get().getCurrentLanguageCode(), DD.translationKey, DD.params)
    }

    function nD(DD) {
      const ED = mD(DD);
      return "string" === typeof ED ? ED : vD(ED)
    }

    function sD(DD) {
      const ED = mD(DD);
      return "string" === typeof ED ? ED : vD({
        translationKey: "moderation:kicked",
        params: {
          reason: vD(ED)
        }
      })
    }
  },
  10905: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => ID,
      g: () => TD,
      k: () => mD,
      o: () => yD
    });
    const cD = {
      reason: "matchNotKept"
    };

    function mD(DD) {
      return "object" === typeof DD && null !== DD && DD.reason === cD.reason
    }
    const kD = "replays/m/",
      TD = 7776e6,
      vD = "A-Za-z0-9_",
      nD = new RegExp(`^${kD.replace(/\//g,"\\/")}\\d{8}\\/[${vD}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function sD(DD) {
      return "string" === typeof DD && nD.test(DD)
    }
    const ID = /^[0-9A-Za-z_-]{1,24}$/;
    const uD = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${nD.source})|(${uD.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function yD(DD) {
      return sD(DD) || function(DD) {
        return "string" === typeof DD && uD.test(DD)
      }(DD)
    }
  },
  8726: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => FD,
      D: () => kD,
      E: () => vD,
      H: () => sD,
      c: () => TD,
      g: () => mD,
      j: () => uD,
      m: () => yD,
      p: () => jD,
      q: () => nD,
      s: () => cD,
      v: () => SD,
      z: () => CD
    });
    const cD = ["public", "unlisted", "private"],
      mD = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      kD = 20,
      TD = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      vD = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      nD = ["default", "customSchematic"],
      sD = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      ID = ["survival", "peaceful", "creative"],
      uD = ["default", "flat", "twoDimensions", "skyGrid"],
      yD = ["dayNight", "fallDamage", "survivalGuns"],
      SD = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function CD(DD) {
      return ID.includes(DD)
    }

    function FD(DD) {
      return uD.includes(DD)
    }
    const jD = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);