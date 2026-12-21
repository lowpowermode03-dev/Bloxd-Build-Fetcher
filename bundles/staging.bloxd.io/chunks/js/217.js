export const id = 217;
export const ids = [217];
export const modules = {
  12850: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => gm
    });
    var uE = XE(2059),
      OE = XE(25),
      pE = XE(7255),
      lE = XE(86),
      UE = XE(1979);
    var DE = XE(2630),
      qE = XE(2050),
      CE = XE(1850),
      IE = XE(1530),
      cE = XE(12852),
      LE = XE(12858),
      ME = XE(12860),
      eE = XE(3071),
      AE = XE(739),
      PE = XE(1448),
      oE = XE(1524),
      JE = XE(33),
      TE = XE(1575),
      yE = XE(2391),
      bE = XE(129),
      HE = XE(848),
      hE = XE(2920),
      jE = XE(1806),
      zE = XE(1968),
      QE = XE(6147);

    function SE() {
      (0, zE.f)();
      const EE = () => {
          setTimeout(zE.w, 0)
        },
        mE = mE => {
          (function(EE) {
            return !/^F\d+$/.test(EE.key) && (0, QE.b)(EE)
          })(mE) && EE()
        };
      return window.addEventListener("click", EE), window.addEventListener("keydown", mE), () => {
        window.removeEventListener("click", EE), window.removeEventListener("keydown", mE)
      }
    }
    var iE = XE(6478),
      sE = XE(6993),
      RE = XE(6823),
      BE = XE(6726),
      fE = XE(6308),
      KE = XE(3089),
      gE = XE(146),
      WE = XE(12867),
      xE = XE(148),
      NE = XE(449),
      FE = XE(769),
      wE = XE(6751),
      GE = XE(441),
      vE = XE(2032),
      nE = XE(1859),
      VE = XE(12882),
      YE = XE(6077),
      kE = XE(1412);

    function rE() {
      (0, lE.useEffect)((() => {
        YE.g.skipPlayWait()
      }), [])
    }

    function ZE(EE) {
      let {
        onApply: mE,
        onSkip: XE
      } = EE;
      const {
        t: uE
      } = (0, IE.F)();
      return rE(), (0, kE.jsx)(nE.k, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, kE.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [uE("customTexturePack:downloadPrompt"), (0, kE.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: uE("customTexturePack:authorWarning")
          }), (0, kE.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: uE("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: mE
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: XE
        }
      })
    }

    function dE(EE) {
      let {
        onRetry: mE,
        onSkip: XE
      } = EE;
      return rE(), (0, kE.jsx)(nE.k, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: mE
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: XE
        }
      })
    }
    async function aE(EE, mE) {
      let XE = !1;
      const uE = CE.NotificationProvider.showCustomPopup({
          body: mE => EE((() => {
            XE = !0, mE()
          }), mE),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        OE = () => {
          uE.tearDownNotification()
        };
      return null === mE || void 0 === mE || mE.addEventListener("abort", OE, {
        once: !0
      }), await uE.getResult(), null === mE || void 0 === mE || mE.removeEventListener("abort", OE), XE && !(null !== mE && void 0 !== mE && mE.aborted)
    }

    function tE() {
      return aE(((EE, mE) => (0, kE.jsx)(ZE, {
        onApply: EE,
        onSkip: mE
      })))
    }
    tE.failed = (EE, mE) => {
      return (0, vE.c)(mE) ? Promise.resolve(!1) : aE(((EE, mE) => (0, kE.jsx)(dE, {
        onRetry: EE,
        onSkip: mE
      })), XE);
      var XE
    };
    let Em = {
      wanted: !1
    };
    let mm = null;

    function Xm(EE) {
      EE.setGamePackConfirm(tE), mm = EE
    }
    var um = XE(1236),
      Om = XE(6741),
      pm = XE(6712),
      lm = XE(2464),
      Um = XE(12890),
      Dm = XE(2433),
      qm = XE(12892),
      Cm = XE(2992),
      Im = XE(12901),
      cm = XE(6508);
    class Lm extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var Mm = XE(7336),
      em = XE(12910),
      Am = XE(1661),
      Pm = XE(2387),
      om = XE(12917),
      Jm = XE(1182),
      Tm = XE(12921),
      ym = XE(2030),
      bm = XE(1203),
      Hm = XE(3315),
      hm = XE(831);

    function jm() {
      !(0, hm.c)("portrait_fov_v1") && (0, bm.d)() && ((0, hm.f)("portrait_fov_v1"), (0, Hm.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, ym.flushClientAnalyticsEvents)())
    }
    var zm = XE(1168);

    function Qm(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, WE.l)();
      const OE = (0, WE.i)((0, gE.c)(EE, mE), uE);
      return void 0 === XE ? OE : (0, gE.n)(OE, XE)
    }

    function Sm() {
      DE.gameBridge.send("setLookSensitivity", (0, Tm.c)())
    }
    const im = 45e3;

    function sm(EE) {
      return eE.e.setupDiscordLobby(EE, "classic").then((() => ({
        next: "matchmake",
        discordContext: EE
      }))).catch((EE => (console.error("Failed to setup discord lobby", EE), {
        next: "back"
      })))
    }

    function Rm(EE) {
      switch (EE.next) {
        case "joinWithContext":
          return sm(EE.discordContext);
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

    function Bm(EE) {
      if (null === EE || void 0 === EE || !EE.isError()) return !1;
      const mE = EE.asError();
      return mE.code === AE.o.REQUEST_TO_MATCHMAKING && !(0, Pm.b)(mE.debugResult.error)
    }

    function fm(EE) {
      return !0 === (null === EE || void 0 === EE ? void 0 : EE.isError()) && !0 === EE.asError().debugResult.serverWaitEnded
    }
    async function Km(EE, mE, XE, uE) {
      const lE = (0, Mm.J)(mE);
      async function UE(EE, mE, XE, UE) {
        if (UE.aborted) return null;
        null === OE.e.get("gameEntrySource") && (0, OE.l)("directPlayUrl"), (0, VE.loadWasmPlay)().catch((() => {})), OE.e.set({
          gameState: "findingLobby"
        }), JE.n.DI("loadingScreenState", "loadingPage:findingLobby");
        const qE = await PE.userContextManager.getCurrentUserContext();
        qE.markTrafficCodeWanted(), qE.playerHasRank("admin") || DE.gameBridge.send("setRequestedReview", null), DE.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: mE,
          discordContext: EE instanceof NE.g ? EE.getSerialisableParams() : null
        });
        const CE = YE.g.playInputAt();
        (0, lm.k)(null !== CE && void 0 !== CE ? CE : performance.now()), uE.fromTap = null !== CE, uE.mark("phase_join_started");
        const IE = await async function(EE, mE, XE, uE, OE, lE, UE) {
          try {
            await (0, zm.j)(pE.reqLibsLoadedPromise, im, "Required libraries timed out")
          } catch (DE) {
            const EE = DE instanceof zm.f ? `Required libraries still loading after ${im/1e3} s: ${(0,pE.requiredLibsPending)().join(", ")}` : DE.toString();
            return TE.d.errorWithCode(EE, AE.o.LOAD_REQUIRED_LIBS, {
              error: DE,
              severity: "medium"
            })
          }
          return JE.n.DI("matchmakeAndPlayStepCompleted", {
            step: AE.o.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), UE.mark("phase_libs"), (0, pE.matchmakeAndPlayMaybeUnloaded)(EE, mE, XE, uE, OE, lE, UE)
        }(EE, mE, XE, qE, UE, lE, uE), cE = IE.isError() ? IE.asError() : null;
        if (UE.aborted) return cE && (0, qm.e)(IE), DE.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== cE && void 0 !== cE && cE.debugResult.zu) return console.log("Join cancelled:", cE.message), null;
        if (cE) return IE;
        const {
          gameNameWithVariation: LE,
          lobbyName: ME
        } = IE.getValue();
        return Sm(), (0, Am.fb)().setGameViewShown(!0), qE.recordJoin(LE, ME), (0, wE.e)(LE), (0, jE.W)(), IE
      }
      return lE && (0, OE.l)("updateRejoin"), (0, Cm.i)((async OE => {
        uE.mark("phase_prepared");
        const pE = oE.m.waitOnCheckFromPlay();
        try {
          var qE;
          let uE = EE,
            pE = await UE(uE, mE, XE, OE);
          for (let EE = 0; lE && EE < Mm.l; EE++) {
            if (fm(pE)) {
              if ("string" !== typeof uE || !(0, GE.y)(uE)) break;
              EE = Mm.l - 1, (0, em.g)(OE)
            }
            if (!Bm(pE) || !await (0, Mm.K)((0, Mm.p)(EE), OE)) break;
            uE = (0, Mm.s)(uE, EE + 1, "string" === typeof uE && (0, GE.y)(uE)), pE = await UE(uE, mE, XE, OE)
          }
          return null !== (qE = pE) && void 0 !== qE && qE.isError() && (0, qm.e)(pE), pE
        } catch (CE) {
          if ((0, Dm.reportClientError)("matchmake_failed", CE, "unexpected"), DE.gameBridge.send("leaveGame", {
              reloadPath: OE.aborted ? null : "/"
            }), OE.aborted) return null;
          throw CE
        } finally {
          pE()
        }
      }), (async EE => {
        var XE;
        if (lE) return;
        const uE = (0, jE.J)();
        null !== uE && (await uE, EE.aborted) || (null !== (XE = xE.c[mE]) && void 0 !== XE && XE.playAdBeforeMatchmaking ? (YE.g.skipPlayWait(), await new Promise((EE => {
          (0, jE.jb)((() => {
            EE(!0)
          }), "video_start")
        }))) : (0, jE.jb)((() => {}), "video_start"))
      }))
    }

    function gm() {
      const {
        t: EE
      } = (0, IE.F)(), mE = (0, qE.useNavigatePreserveSearch)(), XE = (0, uE.w)(), eE = (0, uE.E)(), oE = (0, lE.useRef)({
        t: EE,
        navigate: mE
      });
      oE.current = {
        t: EE,
        navigate: mE
      };
      const QE = (0, lE.useRef)("");
      QE.current = XE.pathname + XE.search;
      const {
        gameState: gE,
        clientEscMenuOptions: NE
      } = (0, OE.m)(["gameState", "clientEscMenuOptions"]), wE = (0, lE.useRef)(null), vE = (0, lE.useRef)(!1), nE = (0, lE.useRef)(!1), [rE, ZE] = (0, lE.useState)(0);
      (0, UE.c)(Am.d, (() => {
        nE.current = !0, ZE((EE => EE + 1))
      })), (0, lE.useEffect)((() => () => {
        JE.n.DI("leftPlayPage")
      }), []), (0, Cm.l)(), (0, Cm.n)(), (0, lE.useEffect)((() => {
        let EE = !0;
        return (0, VE.loadWasmPlay)().then((mE => {
          EE && Xm(mE)
        })).catch((() => {})), () => {
          var mE;
          EE = !1, Em.wanted = !1, null === (mE = mm) || void 0 === mE || mE.setGamePackConfirm(null), mm = null
        }
      }), []), (0, lE.useEffect)((() => {
        var EE, mE, uE, lE;
        const UE = nE.current;
        nE.current = !1;
        const {
          t: IE,
          navigate: zE
        } = oE.current, SE = (0, um.m)(eE, XE.search);
        if (eE.lobbyName && !new URLSearchParams(XE.search).has("lobby")) return void zE(Qm(SE.gameNameWithVariation, SE.lobbyName, SE.review), {
          replace: !0
        });
        let iE = Promise.resolve({
          next: "matchmake"
        });
        const gE = (0, um.f)(XE.pathname, SE.lobbyName, OE.e.get("discordContext"));
        if (XE.pathname === um.b) {
          if (null === gE) return void zE("/")
        } else if (!SE.gameNameWithVariation || !(0, GE.v)(SE.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${SE.gameNameWithVariation}`), void zE(-1);
        const NE = wE.current;
        if (!UE && null !== NE && SE.gameNameWithVariation === NE.gameNameWithVariation && SE.lobbyName === NE.lobbyName) return;
        if (DE.gameBridge.latest("connectedGame").replay) return void(0, Cm.h)(null);
        if ("releaseCountdown" === (null === (EE = (0, KE.l)(SE.gameNameWithVariation)) || void 0 === EE ? void 0 : EE.type)) return console.error(`Game hasn't been released yet: ${SE.gameNameWithVariation}`), void zE(-1);
        null !== gE ? iE = sm(gE) : (0, HE.isDiscordClient)() && (0, um.i)(SE.lobbyName) && (iE = (0, um.j)(SE.lobbyName, {
          getActivitySdk: () => jE.bloxdSdkManager.discordActivity(),
          getUserContext: () => PE.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: Om.b
        }).then(Rm, (() => ({
          next: "matchmake"
        }))));
        const rE = vE.current;
        vE.current = !1, (0, jE.P)(), DE.gameBridge.send("setRequestedReview", null !== (mE = SE.review) && void 0 !== mE ? mE : null), OE.e.set({
          gameState: "loadingScreen"
        });
        const ZE = function() {
            Em.wanted = !1;
            const EE = {
              wanted: !0
            };
            return Em = EE, () => EE.wanted
          }(),
          dE = new Um.d,
          aE = SE.gameNameWithVariation,
          tE = void 0 !== aE && (0, FE.k)(aE);
        let mm = Promise.resolve();
        if (aE) {
          const EE = Promise.all([(0, VE.loadWasmPlay)(), PE.userContextManager.getCurrentUserContext()]).then((EE => {
            let [mE, XE] = EE;
            if (dE.mark("phase_pack_begin"), ZE()) return (0, om.j)(), Xm(mE), mE.packForGame(aE, XE, ZE)
          })).catch((EE => {
            console.error("Failed to check for custom texture pack", EE)
          })).then((() => {
            dE.mark("phase_pack")
          }));
          mm = EE;
          const mE = tE ? EE : (0, VE.loadWasmPlay)().catch((() => {})),
            XE = iE;
          iE = mE.then((() => XE))
        }(0, om.k)(mm);
        const Dm = {
          game: SE.gameNameWithVariation,
          custom: tE,
          lobbyName: null !== (uE = SE.lobbyName) && void 0 !== uE ? uE : null,
          direct: null !== SE.directJoinVmUrl && void 0 !== SE.directJoinVmUrl,
          discord: null !== gE || (0, um.i)(SE.lobbyName),
          adBeforeMatchmaking: void 0 !== aE && !0 === (null === (lE = xE.c[aE]) || void 0 === lE ? void 0 : lE.playAdBeforeMatchmaking),
          afterAnother: null !== wE.current || (0, Cm.c)()
        };
        (0, Im.k)(null), (0, cm.b)();
        const qm = void 0 === (Mm = Dm).game || Mm.custom || Mm.direct || Mm.discord || Mm.adBeforeMatchmaking || Mm.afterAnother ? null : () => {
          (0, lm.g)(function() {
            var EE;
            return null !== (EE = YE.g.playInputAt()) && void 0 !== EE ? EE : performance.now()
          }()),
          function(EE, mE, XE, uE) {
            const OE = (0, Im.i)();
            pE.matchmakingLibrariesPromise.then((EE => {
              EE.loadGameAheadOfCode(mE, uE)
            })).catch((() => {})), (0, Im.k)({
              key: (0, Im.h)(EE, mE),
              settled: Promise.all([pE.matchmakingLibrariesPromise, PE.userContextManager.getCurrentUserContext()]).then((uE => {
                let [pE, lE] = uE;
                if ((0, Im.i)() !== OE) throw new Lm;
                return XE.mark("phase_ahead_sent"), pE.matchmakeForAhead(EE, mE, lE).then((EE => (XE.markAnswer("ahead", EE), EE)))
              })).catch((EE => ({
                result: EE instanceof Lm ? TE.d.errorWithCode(EE.message, AE.o.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  zu: !0
                }) : TE.d.errorWithCode(String(EE), AE.o.REQUEST_TO_MATCHMAKING, {
                  error: EE,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(Dm.lobbyName, Dm.game, dE, ym)
        };
        var Mm;
        const em = null !== wE.current;
        wE.current = null, (0, Cm.h)(null);
        const Am = () => {
          rE || DE.gameBridge.latest("connectedGame").review ? (0, qE.navigateToHomePage)() : (vE.current = em, zE(-1))
        };
        let Jm = !1;
        const Tm = XE.pathname + XE.search,
          ym = () => !Jm && QE.current === Tm;
        return (0, Im.d)(iE, qm, (EE => {
          let {
            next: mE,
            discordContext: XE
          } = EE;
          ym() && (dE.mark("phase_gate"), "matchmake" === mE ? Km(null !== XE && void 0 !== XE ? XE : SE.lobbyName, XE ? "classic" : SE.gameNameWithVariation, SE.directJoinVmUrl, dE).then((EE => {
            if (null !== EE && ym())
              if (EE.isError()) {
                var mE, XE;
                const uE = EE.asError(),
                  pE = null !== (mE = uE.debugResult.severity) && void 0 !== mE ? mE : "high";
                if (JE.n.DI("joinFailed", {
                    step: null !== (XE = uE.code) && void 0 !== XE ? XE : null,
                    severity: pE
                  }), (0, Pm.b)(uE.debugResult.error)) return void Pm.e.reload();
                if (uE.code === AE.o.SHADER_PACK) return void(0, pm.d)(uE.message, zE);
                const lE = OE.e.get("gameEntrySource"),
                  UE = (0, WE.l)(),
                  qE = uE.code === AE.o.INITIALISE_WEBGL ? (0, RE.c)() : null,
                  {
                    error: eE
                  } = uE.debugResult;
                let PE;
                if ((0, ME.e)(IE, uE)) PE = Promise.resolve(!1);
                else if (null !== qE) PE = (0, RE.h)(qE);
                else if (eE instanceof fE.m) PE = (0, BE.e)(eE);
                else {
                  let EE;
                  switch (pE) {
                    case "low":
                      EE = "face-diagonal-mouth";
                      break;
                    case "medium":
                      EE = "face-worried";
                      break;
                    case "high":
                      EE = "face-dizzy"
                  }
                  const mE = eE instanceof zm.f;
                  let XE = (0, cE.i)(uE.message);
                  mE ? XE = IE("general:gameFilesStalled") : uE.debugResult.gameServerUnreachable ? XE = IE((0, bE.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, LE.e)(uE.debugResult.joinFailure) && (XE = IE((0, LE.k)()));
                  PE = CE.NotificationProvider.showPromptPopup({
                    icon: EE,
                    title: AE.L[uE.code],
                    subtitle: (0, kE.jsxs)(kE.Fragment, {
                      children: [XE, eE instanceof Error && !mE && (0, kE.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, kE.jsx)(sE.c, {
                          errorString: eE.stack
                        })
                      })]
                    }),
                    confirmText: IE("general:tryAgain"),
                    cancelText: IE("general:cancel")
                  }).getResult().then((EE => !0 === EE))
                }
                PE.then((EE => {
                  if (EE) {
                    (0, OE.l)(lE);
                    const EE = Qm(SE.gameNameWithVariation, SE.lobbyName, SE.review, UE);
                    "low" === pE ? zE(EE) : (0, yE.reloadBloxd)(EE)
                  }
                })), DE.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), Am()
              } else {
                const {
                  gameNameWithVariation: mE,
                  lobbyName: XE
                } = EE.getValue();
                wE.current = {
                  gameNameWithVariation: mE,
                  lobbyName: XE
                };
                const uE = Qm(mE, XE, SE.review);
                zE(uE, {
                  replace: !0
                })
              }
          })).catch((EE => {
            if (!ym()) return;
            JE.n.DI("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const mE = (0, WE.l)();
            CE.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, kE.jsxs)(kE.Fragment, {
                children: [IE("homePage:pleaseCopyError"), (0, kE.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, kE.jsx)(sE.c, {
                    errorString: EE.stack
                  })
                })]
              }),
              confirmText: IE("general:tryAgain"),
              cancelText: IE("general:cancel")
            }).getResult().then((EE => {
              !0 === EE && (0, yE.reloadBloxd)(Qm(SE.gameNameWithVariation, SE.lobbyName, SE.review, mE))
            })), Am()
          })) : "discordLogin" === mE ? ((0, hE.d)(), (0, qE.navigateToHomePage)()) : zE(-1))
        }), ym), () => {
          Jm = !0
        }
      }), [eE, XE.search, XE.pathname, rE]), (0, lE.useEffect)((() => {
        const EE = "inGame" === gE && (0, iE.m)();
        NE.disableFullscreen && (0, zE.h)() ? (0, zE.k)() : NE.disableFullscreen || !(0, zE.j)() || EE || (0, zE.y)({
          automatic: !0
        })
      }), [gE, NE]), (0, lE.useEffect)((() => {
        if ("inGame" === gE && !NE.disableFullscreen && !(0, bE.isMobile)()) return SE()
      }), [gE, NE.disableFullscreen]), (0, lE.useEffect)((() => {
        "inGame" === gE && Sm()
      }), [gE, NE]), (0, lE.useEffect)((() => {
        if ("inGame" !== gE) return;
        const EE = (0, Jm.t)(Sm),
          mE = (0, JE.q)("appManagerUpdated|isTouchScreen", Sm),
          XE = ((0, Jm.p)() && jm(), (0, Jm.t)((EE => {
            EE && jm()
          })));
        return () => {
          EE(), mE(), XE()
        }
      }), [gE]);
      const dE = function(EE) {
          const mE = (0, OE.k)(EE),
            [XE, uE] = (0, lE.useState)(0),
            [pE, DE] = (0, lE.useState)(!1);
          (0, UE.c)("gameJoined", (() => {
            (0, OE.k)(OE.e.get("gameState")) && (uE((EE => EE + 1)), DE(!0))
          })), (0, lE.useEffect)((() => {
            mE || DE(!1)
          }), [mE]);
          const qE = "inGame" === EE;
          return {
            mounted: qE || mE && pE,
            shown: qE,
            key: XE
          }
        }(gE),
        aE = function() {
          const [, EE] = (0, lE.useState)(0);
          return (0, lE.useEffect)((() => {
            if (void 0 !== pE.JoinWaitPrewarm) return;
            let mE = !0;
            return pE.inGameUiLibrariesPromise.then((() => {
              mE && EE((EE => EE + 1))
            }), (() => {})), () => {
              mE = !1
            }
          }), []), pE.JoinWaitPrewarm
        }();
      return (0, kE.jsxs)(kE.Fragment, {
        children: [(0, OE.k)(gE) && void 0 !== aE && (0, kE.jsx)(aE, {}), dE.mounted && (0, kE.jsx)(pE.InGameUi, {
          shown: dE.shown
        }, dE.key)]
      })
    }
  },
  12860: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => AE,
      g: () => PE
    });
    var uE = XE(739),
      OE = XE(939),
      pE = XE(769),
      lE = XE(1362),
      UE = XE(441),
      DE = XE(2630),
      qE = XE(3089),
      CE = XE(2032),
      IE = XE(1850),
      cE = XE(1448),
      LE = XE(12858),
      ME = XE(2050),
      eE = XE(2071);

    function AE(EE, mE) {
      const XE = !0 === mE.debugResult.gameRefused,
        pE = XE || mE.code === uE.o.REQUEST_TO_MATCHMAKING ? (0, LE.m)(mE.message) : null;
      if (null !== pE) return yE(EE, EE((0, LE.p)(pE)), EE(LE.o[pE])), !0;
      if (XE) return async function(EE) {
        const {
          gameNameWithVariation: mE,
          lobbyName: XE,
          shownLobbyName: uE
        } = DE.gameBridge.latest("connectedGame"), OE = "classic" === mE && (0, UE.u)(XE) ? uE : await (0, qE.h)(EE, mE, XE);
        return "" !== OE ? EE("general:cantJoinGame", {
          game: OE
        }) : EE("general:cantJoinThisGame")
      }(EE).then((XE => {
        yE(EE, XE, mE.message)
      })), !0;
      const {
        joinFailure: lE
      } = mE.debugResult, CE = "refused" === (null === lE || void 0 === lE ? void 0 : lE.at) ? lE.code : null;
      return CE === OE.e.reviewLobbyEmpty.code ? (yE(EE, EE("general:cantJoinThisGame"), OE.e.reviewLobbyEmpty.text), !0) : CE === OE.e.schematicNotPublished.code ? (async function(EE, mE) {
        const XE = oE(),
          uE = await TE(XE);
        if (null === uE || uE.gamePublished || !await async function(EE) {
            const mE = await cE.userContextManager.getCurrentUserContext();
            return !mE.playerHasRank("developer") || mE.getPlayerName() === EE.owner.name
          }(uE)) return void yE(EE, EE("general:cantJoinThisGame"), mE);
        await JE(EE, "rocket-launch", EE("studio:gameNotPublishedTitle", {
          game: uE.name
        }), EE("studio:publishInStudio"), XE)
      }(EE, mE.message), !0) : (CE === OE.e.schematicBanned.code || CE === OE.e.customGameTakenDown.code) && (TE(oE()).then((mE => {
        PE(EE, mE)
      })), !0)
    }

    function PE(EE, mE) {
      !0 !== (null === mE || void 0 === mE ? void 0 : mE.takenDown) ? yE(EE, EE("general:cantJoinThisGame"), OE.e.customGameTakenDown.text) : JE(EE, "lock", EE("studio:gameTakenDownTitle", {
        game: mE.name
      }), EE("studio:viewInStudio"), mE.schematicId)
    }

    function oE() {
      return (0, pE.u)(DE.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function JE(EE, mE, XE, uE, OE) {
      !0 === await IE.NotificationProvider.showPromptPopup({
        icon: mE,
        title: XE,
        confirmText: uE,
        cancelText: EE("general:cancel")
      }).getResult() && (0, ME.navigatePreserveSearch)((0, eE.r)((0, lE.d)(OE), "manage"))
    }
    async function TE(EE) {
      try {
        return await CE.b.getGame(await cE.userContextManager.getCurrentUserContext(), EE, !0)
      } catch (mE) {
        return (0, CE.c)(mE) || console.error(`Failed to get game ${EE}`, mE), null
      }
    }

    function yE(EE, mE, XE) {
      IE.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: mE,
        subtitle: XE,
        confirmText: EE("general:ok"),
        cancelText: ""
      })
    }
  },
  12867: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => eE,
      i: () => ME,
      l: () => LE,
      p: () => cE
    });
    const uE = {
      reason: "matchNotKept"
    };
    const OE = "replays/m/",
      pE = "A-Za-z0-9_",
      lE = new RegExp(`^${OE.replace(/\//g,"\\/")}\\d{8}\\/[${pE}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var UE = XE(739),
      DE = XE(2032),
      qE = XE(140),
      CE = XE(1448),
      IE = XE(12875);

    function cE() {
      const EE = qE.currentUrl.getSearchParam(qE.MATCH_REPLAY_PARAM);
      return null === EE ? null : (qE.currentUrl.removeSearchParam(qE.MATCH_REPLAY_PARAM), function(EE) {
        return "string" === typeof EE && lE.test(EE)
      }(EE) ? EE : null)
    }

    function LE() {
      return qE.currentUrl.getSearchParam(qE.MATCH_REPLAY_PARAM)
    }

    function ME(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LE();
      if (null === mE) return EE;
      const XE = new URL(EE, window.location.origin);
      return XE.searchParams.set(qE.MATCH_REPLAY_PARAM, mE), XE.pathname + XE.search + XE.hash
    }
    async function eE(EE) {
      (0, IE.h)(IE.c.matchDownloading);
      try {
        return {
          bytes: await DE.b.getMatchReplay(await CE.userContextManager.getCurrentUserContext(), EE),
          source: {
            fileName: EE.slice(EE.lastIndexOf("/") + 1)
          }
        }
      } catch (XE) {
        const EE = XE instanceof UE.d && 435 === XE.httpCode && ("object" === typeof(mE = XE.responseBody) && null !== mE && mE.reason === uE.reason) ? IE.c.matchNotKept : IE.c.matchDownloadFailed;
        throw new Error(EE.text, {
          cause: XE
        })
      } finally {
        (0, IE.f)(IE.c.matchDownloading)
      }
      var mE
    }
  },
  12875: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE,
      f: () => qE,
      h: () => CE,
      l: () => DE
    });
    var uE = XE(33);
    const OE = 1500,
      pE = 1e3,
      lE = {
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
      UE = new Set(Object.values(lE).filter((EE => "Error" === EE.type)).map((EE => EE.text)));

    function DE(EE) {
      return EE instanceof Error && UE.has(EE.message) ? EE.message : void 0
    }

    function qE(EE) {
      uE.n.DI("hideBottomMessage", EE.text)
    }

    function CE(EE) {
      var mE;
      const XE = null !== (mE = EE.timeoutMs) && void 0 !== mE ? mE : "Error" === EE.type ? OE : pE;
      uE.n.DI("showBottomMessage", {
        message: EE.text,
        timeoutLength: XE,
        type: EE.type
      })
    }
  },
  12917: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => DE,
      f: () => lE,
      j: () => UE,
      k: () => pE
    });
    let uE = Promise.resolve(),
      OE = !1;

    function pE(EE) {
      uE = EE, OE = !1;
      const mE = () => {
        uE === EE && (OE = !1)
      };
      EE.then(mE, mE)
    }

    function lE() {
      return uE
    }

    function UE() {
      OE = !0
    }

    function DE() {
      return OE
    }
  },
  12858: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE,
      e: () => DE,
      h: () => lE,
      k: () => CE,
      m: () => IE,
      o: () => LE,
      p: () => cE
    });
    var uE = XE(939),
      OE = XE(7094);

    function pE(EE) {
      return lE(EE) === uE.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function lE(EE) {
      return "object" === typeof EE && null !== EE ? EE.code : void 0
    }
    const UE = new Set([uE.e.failedConnectionArgs.code, uE.e.failedConnectionArgs2.code, uE.e.failedConnectionArgs4.code, uE.e.failedConnectionArgs5.code]);

    function DE(EE) {
      return "refused" === (null === EE || void 0 === EE ? void 0 : EE.at) && UE.has(EE.code)
    }
    let qE = 0;

    function CE() {
      return qE++, 1 === qE ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function IE(EE) {
      var mE;
      return null !== (mE = Object.keys(OE.c).find((mE => OE.c[mE] === EE))) && void 0 !== mE ? mE : null
    }

    function cE(EE) {
      return "notWhitelisted" === EE ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const LE = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  12921: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE
    });
    var uE = XE(25),
      OE = XE(1182),
      pE = XE(129);

    function lE() {
      const EE = uE.e.get("clientEscMenuOptions");
      return uE.e.get("isTouchScreen") || (0, pE.isMobile)() ? (0, OE.q)(EE) : EE.mouseSensitivity
    }
  },
  12852: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => qE,
      i: () => DE
    });
    var uE = XE(460);

    function OE(EE) {
      if (!EE.startsWith("{")) return EE;
      let mE;
      try {
        mE = JSON.parse(EE)
      } catch {
        return EE
      }
      return function(EE) {
        if (null === (0, uE.qd)(EE)) return !1;
        const {
          params: mE
        } = EE;
        return void 0 === mE || "object" === typeof mE && null !== mE && Object.values(mE).every((EE => "string" === typeof EE))
      }(mE) ? mE : EE
    }
    var pE = XE(1530),
      lE = XE(1580);

    function UE(EE) {
      return (0, pE.A)(lE.c.get().getCurrentLanguageCode(), EE.translationKey, EE.params)
    }

    function DE(EE) {
      const mE = OE(EE);
      return "string" === typeof mE ? mE : UE(mE)
    }

    function qE(EE) {
      const mE = OE(EE);
      return "string" === typeof mE ? mE : UE({
        translationKey: "moderation:kicked",
        params: {
          reason: UE(mE)
        }
      })
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);