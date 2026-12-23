export const id = 190;
export const ids = [190];
export const modules = {
  13115: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => EG
    });
    var kV = FV(2054),
      iV = FV(21),
      lV = FV(7277),
      fV = FV(76),
      KV = FV(1966);
    var yV = FV(2645),
      IV = FV(2043),
      dV = FV(1863),
      XV = FV(1565),
      MV = FV(13123),
      LV = FV(13126),
      jV = FV(13133),
      RV = FV(3108),
      eV = FV(453),
      gV = FV(1475),
      YV = FV(1558),
      wV = FV(27),
      oV = FV(1614),
      OV = FV(2423),
      tV = FV(116),
      qV = FV(862),
      AV = FV(2972),
      TV = FV(1832),
      cV = FV(1954),
      pV = FV(6115);

    function aV() {
      (0, cV.h)();
      const VV = () => {
          setTimeout(cV.v, 0)
        },
        GV = GV => {
          (function(VV) {
            return !/^F\d+$/.test(VV.key) && (0, pV.e)(VV)
          })(GV) && VV()
        };
      return window.addEventListener("click", VV), window.addEventListener("keydown", GV), () => {
        window.removeEventListener("click", VV), window.removeEventListener("keydown", GV)
      }
    }
    var BV = FV(6450),
      mV = FV(7005),
      DV = FV(6808),
      CV = FV(6712),
      UV = FV(6276),
      JV = FV(3122),
      EV = FV(138),
      uV = FV(10203),
      rV = FV(146),
      ZV = FV(790),
      WV = FV(167),
      vV = FV(6735),
      SV = FV(786),
      PV = FV(2019),
      HV = FV(1870),
      nV = FV(13140),
      xV = FV(6054),
      sV = FV(1444);

    function NV() {
      (0, fV.useEffect)((() => {
        xV.d.skipPlayWait()
      }), [])
    }

    function zV(VV) {
      let {
        onApply: GV,
        onSkip: FV
      } = VV;
      const {
        t: kV
      } = (0, XV.D)();
      return NV(), (0, sV.jsx)(HV.k, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, sV.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [kV("customTexturePack:downloadPrompt"), (0, sV.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: kV("customTexturePack:authorWarning")
          }), (0, sV.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: kV("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: GV
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: FV
        }
      })
    }

    function bV(VV) {
      let {
        onRetry: GV,
        onSkip: FV
      } = VV;
      return NV(), (0, sV.jsx)(HV.k, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: GV
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: FV
        }
      })
    }
    async function hV(VV, GV) {
      let FV = !1;
      const kV = dV.NotificationProvider.showCustomPopup({
          body: GV => VV((() => {
            FV = !0, GV()
          }), GV),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        iV = () => {
          kV.tearDownNotification()
        };
      return null === GV || void 0 === GV || GV.addEventListener("abort", iV, {
        once: !0
      }), await kV.getResult(), null === GV || void 0 === GV || GV.removeEventListener("abort", iV), FV && !(null !== GV && void 0 !== GV && GV.aborted)
    }

    function QV() {
      return hV(((VV, GV) => (0, sV.jsx)(zV, {
        onApply: VV,
        onSkip: GV
      })))
    }
    QV.failed = (VV, GV) => {
      return (0, PV.f)(GV) ? Promise.resolve(!1) : hV(((VV, GV) => (0, sV.jsx)(bV, {
        onRetry: VV,
        onSkip: GV
      })), FV);
      var FV
    };
    let VG = {
      wanted: !1
    };
    let GG = null;

    function FG(VV) {
      VV.setGamePackConfirm(QV), GG = VV
    }
    var kG = FV(1244),
      iG = FV(6726),
      lG = FV(6703),
      fG = FV(2490),
      KG = FV(13144),
      yG = FV(2461),
      IG = FV(13150),
      dG = FV(3032),
      XG = FV(13153),
      MG = FV(6490);
    class LG extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var jG = FV(7348),
      RG = FV(13157),
      eG = FV(1695),
      gG = FV(2421),
      YG = FV(13163),
      wG = FV(1184),
      oG = FV(13166),
      OG = FV(2013),
      tG = FV(1204),
      qG = FV(3340),
      AG = FV(838);

    function TG() {
      !(0, AG.h)("portrait_fov_v1") && (0, tG.l)() && ((0, AG.m)("portrait_fov_v1"), (0, qG.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, OG.flushClientAnalyticsEvents)())
    }
    var cG = FV(1173);

    function pG(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, uV.i)();
      const iV = (0, uV.h)((0, EV.b)(VV, GV), kV);
      return void 0 === FV ? iV : (0, EV.n)(iV, FV)
    }

    function aG() {
      yV.gameBridge.send("setLookSensitivity", (0, oG.c)())
    }
    const BG = 45e3;

    function mG(VV) {
      return RV.d.setupDiscordLobby(VV, "classic").then((() => ({
        next: "matchmake",
        discordContext: VV
      }))).catch((VV => (console.error("Failed to setup discord lobby", VV), {
        next: "back"
      })))
    }

    function DG(VV) {
      switch (VV.next) {
        case "joinWithContext":
          return mG(VV.discordContext);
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

    function CG(VV) {
      if (null === VV || void 0 === VV || !VV.isError()) return !1;
      const GV = VV.asError();
      return GV.code === eV.o.REQUEST_TO_MATCHMAKING && !(0, gG.e)(GV.debugResult.error)
    }

    function UG(VV) {
      return !0 === (null === VV || void 0 === VV ? void 0 : VV.isError()) && !0 === VV.asError().debugResult.serverWaitEnded
    }
    async function JG(VV, GV, FV, kV) {
      const fV = (0, jG.J)(GV);
      async function KV(VV, GV, FV, KV) {
        if (KV.aborted) return null;
        null === iV.e.get("gameEntrySource") && (0, iV.j)("directPlayUrl"), (0, nV.loadWasmPlay)().catch((() => {})), iV.e.set({
          gameState: "findingLobby"
        }), wV.i.wX("loadingScreenState", "loadingPage:findingLobby");
        const IV = await gV.userContextManager.getCurrentUserContext();
        IV.markTrafficCodeWanted(), IV.playerHasRank("admin") || yV.gameBridge.send("setRequestedReview", null), yV.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: GV,
          discordContext: VV instanceof ZV.g ? VV.getSerialisableParams() : null
        });
        const dV = xV.d.playInputAt();
        (0, fG.m)(null !== dV && void 0 !== dV ? dV : performance.now()), kV.fromTap = null !== dV, kV.mark("phase_join_started");
        const XV = await async function(VV, GV, FV, kV, iV, fV, KV) {
          try {
            await (0, cG.l)(lV.reqLibsLoadedPromise, BG, "Required libraries timed out")
          } catch (yV) {
            const VV = yV instanceof cG.f ? `Required libraries still loading after ${BG/1e3} s: ${(0,lV.requiredLibsPending)().join(", ")}` : yV.toString();
            return oV.c.errorWithCode(VV, eV.o.LOAD_REQUIRED_LIBS, {
              error: yV,
              severity: "medium"
            })
          }
          return wV.i.wX("matchmakeAndPlayStepCompleted", {
            step: eV.o.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), KV.mark("phase_libs"), (0, lV.matchmakeAndPlayMaybeUnloaded)(VV, GV, FV, kV, iV, fV, KV)
        }(VV, GV, FV, IV, KV, fV, kV), MV = XV.isError() ? XV.asError() : null;
        if (KV.aborted) return MV && (0, IG.c)(XV), yV.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== MV && void 0 !== MV && MV.debugResult.uG) return console.log("Join cancelled:", MV.message), null;
        if (MV) return XV;
        const {
          gameNameWithVariation: LV,
          lobbyName: jV
        } = XV.getValue();
        return aG(), (0, eG.jb)().setGameViewShown(!0), IV.recordJoin(LV, jV), (0, vV.e)(LV), (0, TV._)(), XV
      }
      return fV && (0, iV.j)("updateRejoin"), (0, dG.i)((async iV => {
        kV.mark("phase_prepared");
        const lV = YV.h.waitOnCheckFromPlay();
        try {
          var IV;
          let kV = VV,
            lV = await KV(kV, GV, FV, iV);
          for (let VV = 0; fV && VV < jG.i; VV++) {
            if (UG(lV)) {
              if ("string" !== typeof kV || !(0, SV.B)(kV)) break;
              VV = jG.i - 1, (0, RG.n)(iV)
            }
            if (!CG(lV) || !await (0, jG.L)((0, jG.q)(VV), iV)) break;
            kV = (0, jG.r)(kV, VV + 1, "string" === typeof kV && (0, SV.B)(kV)), lV = await KV(kV, GV, FV, iV)
          }
          return null !== (IV = lV) && void 0 !== IV && IV.isError() && (0, IG.c)(lV), lV
        } catch (dV) {
          if ((0, yG.reportClientError)("matchmake_failed", dV, "unexpected"), yV.gameBridge.send("leaveGame", {
              reloadPath: iV.aborted ? null : "/"
            }), iV.aborted) return null;
          throw dV
        } finally {
          lV()
        }
      }), (async VV => {
        var FV;
        if (fV) return;
        const kV = (0, TV.N)();
        null !== kV && (await kV, VV.aborted) || (null !== (FV = rV.d[GV]) && void 0 !== FV && FV.playAdBeforeMatchmaking ? (xV.d.skipPlayWait(), await new Promise((VV => {
          (0, TV.sb)((() => {
            VV(!0)
          }), "video_start")
        }))) : (0, TV.sb)((() => {}), "video_start"))
      }))
    }

    function EG() {
      const {
        t: VV
      } = (0, XV.D)(), GV = (0, IV.useNavigatePreserveSearch)(), FV = (0, kV.o)(), RV = (0, kV.r)(), YV = (0, fV.useRef)({
        t: VV,
        navigate: GV
      });
      YV.current = {
        t: VV,
        navigate: GV
      };
      const pV = (0, fV.useRef)("");
      pV.current = FV.pathname + FV.search;
      const {
        gameState: EV,
        clientEscMenuOptions: ZV
      } = (0, iV.l)(["gameState", "clientEscMenuOptions"]), vV = (0, fV.useRef)(null), PV = (0, fV.useRef)(!1), HV = (0, fV.useRef)(!1), [NV, zV] = (0, fV.useState)(0);
      (0, KV.d)(eG.d, (() => {
        HV.current = !0, zV((VV => VV + 1))
      })), (0, fV.useEffect)((() => () => {
        wV.i.wX("leftPlayPage")
      }), []), (0, dG.l)(), (0, dG.n)(), (0, fV.useEffect)((() => {
        let VV = !0;
        return (0, nV.loadWasmPlay)().then((GV => {
          VV && FG(GV)
        })).catch((() => {})), () => {
          var GV;
          VV = !1, VG.wanted = !1, null === (GV = GG) || void 0 === GV || GV.setGamePackConfirm(null), GG = null
        }
      }), []), (0, fV.useEffect)((() => {
        var VV, GV, kV, fV;
        const KV = HV.current;
        HV.current = !1;
        const {
          t: XV,
          navigate: cV
        } = YV.current, aV = (0, kG.o)(RV, FV.search);
        if (RV.lobbyName && !new URLSearchParams(FV.search).has("lobby")) return void cV(pG(aV.gameNameWithVariation, aV.lobbyName, aV.review), {
          replace: !0
        });
        let BV = Promise.resolve({
          next: "matchmake"
        });
        const EV = (0, kG.g)(FV.pathname, aV.lobbyName, iV.e.get("discordContext"));
        if (FV.pathname === kG.c) {
          if (null === EV) return void cV("/")
        } else if (!aV.gameNameWithVariation || !(0, SV.A)(aV.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${aV.gameNameWithVariation}`), void cV(-1);
        const ZV = vV.current;
        if (!KV && null !== ZV && aV.gameNameWithVariation === ZV.gameNameWithVariation && aV.lobbyName === ZV.lobbyName) return;
        if (yV.gameBridge.latest("connectedGame").replay) return void(0, dG.f)(null);
        if ("releaseCountdown" === (null === (VV = (0, JV.l)(aV.gameNameWithVariation)) || void 0 === VV ? void 0 : VV.type)) return console.error(`Game hasn't been released yet: ${aV.gameNameWithVariation}`), void cV(-1);
        null !== EV ? BV = mG(EV) : (0, qV.isDiscordClient)() && (0, kG.i)(aV.lobbyName) && (BV = (0, kG.k)(aV.lobbyName, {
          getActivitySdk: () => TV.bloxdSdkManager.discordActivity(),
          getUserContext: () => gV.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: iG.e
        }).then(DG, (() => ({
          next: "matchmake"
        }))));
        const NV = PV.current;
        PV.current = !1, (0, TV.V)(), yV.gameBridge.send("setRequestedReview", null !== (GV = aV.review) && void 0 !== GV ? GV : null), iV.e.set({
          gameState: "loadingScreen"
        });
        const zV = function() {
            VG.wanted = !1;
            const VV = {
              wanted: !0
            };
            return VG = VV, () => VV.wanted
          }(),
          bV = new KG.c,
          hV = aV.gameNameWithVariation,
          QV = void 0 !== hV && (0, WV.j)(hV);
        let GG = Promise.resolve();
        if (hV) {
          const VV = Promise.all([(0, nV.loadWasmPlay)(), gV.userContextManager.getCurrentUserContext()]).then((VV => {
            let [GV, FV] = VV;
            if (bV.mark("phase_pack_begin"), zV()) return (0, YG.l)(), FG(GV), GV.packForGame(hV, FV, zV)
          })).catch((VV => {
            console.error("Failed to check for custom texture pack", VV)
          })).then((() => {
            bV.mark("phase_pack")
          }));
          GG = VV;
          const GV = QV ? VV : (0, nV.loadWasmPlay)().catch((() => {})),
            FV = BV;
          BV = GV.then((() => FV))
        }(0, YG.n)(GG);
        const yG = {
          game: aV.gameNameWithVariation,
          custom: QV,
          lobbyName: null !== (kV = aV.lobbyName) && void 0 !== kV ? kV : null,
          direct: null !== aV.directJoinVmUrl && void 0 !== aV.directJoinVmUrl,
          discord: null !== EV || (0, kG.i)(aV.lobbyName),
          adBeforeMatchmaking: void 0 !== hV && !0 === (null === (fV = rV.d[hV]) || void 0 === fV ? void 0 : fV.playAdBeforeMatchmaking),
          afterAnother: null !== vV.current || (0, dG.c)()
        };
        (0, XG.h)(null), (0, MG.b)();
        const IG = void 0 === (jG = yG).game || jG.custom || jG.direct || jG.discord || jG.adBeforeMatchmaking || jG.afterAnother ? null : () => {
          (0, fG.i)(function() {
            var VV;
            return null !== (VV = xV.d.playInputAt()) && void 0 !== VV ? VV : performance.now()
          }()),
          function(VV, GV, FV, kV) {
            const iV = (0, XG.g)();
            lV.matchmakingLibrariesPromise.then((VV => {
              VV.loadGameAheadOfCode(GV, kV)
            })).catch((() => {})), (0, XG.h)({
              key: (0, XG.f)(VV, GV),
              settled: Promise.all([lV.matchmakingLibrariesPromise, gV.userContextManager.getCurrentUserContext()]).then((kV => {
                let [lV, fV] = kV;
                if ((0, XG.g)() !== iV) throw new LG;
                return FV.mark("phase_ahead_sent"), lV.matchmakeForAhead(VV, GV, fV).then((VV => (FV.markAnswer("ahead", VV), VV)))
              })).catch((VV => ({
                result: VV instanceof LG ? oV.c.errorWithCode(VV.message, eV.o.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  uG: !0
                }) : oV.c.errorWithCode(String(VV), eV.o.REQUEST_TO_MATCHMAKING, {
                  error: VV,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(yG.lobbyName, yG.game, bV, OG)
        };
        var jG;
        const RG = null !== vV.current;
        vV.current = null, (0, dG.f)(null);
        const eG = () => {
          NV || yV.gameBridge.latest("connectedGame").review ? (0, IV.navigateToHomePage)() : (PV.current = RG, cV(-1))
        };
        let wG = !1;
        const oG = FV.pathname + FV.search,
          OG = () => !wG && pV.current === oG;
        return (0, XG.b)(BV, IG, (VV => {
          let {
            next: GV,
            discordContext: FV
          } = VV;
          OG() && (bV.mark("phase_gate"), "matchmake" === GV ? JG(null !== FV && void 0 !== FV ? FV : aV.lobbyName, FV ? "classic" : aV.gameNameWithVariation, aV.directJoinVmUrl, bV).then((VV => {
            if (null !== VV && OG())
              if (VV.isError()) {
                var GV, FV;
                const kV = VV.asError(),
                  lV = null !== (GV = kV.debugResult.severity) && void 0 !== GV ? GV : "high";
                if (wV.i.wX("joinFailed", {
                    step: null !== (FV = kV.code) && void 0 !== FV ? FV : null,
                    severity: lV
                  }), (0, gG.e)(kV.debugResult.error)) return void gG.i.reload();
                if (kV.code === eV.o.SHADER_PACK) return void(0, lG.b)(kV.message, cV);
                const fV = iV.e.get("gameEntrySource"),
                  KV = (0, uV.i)(),
                  IV = kV.code === eV.o.INITIALISE_WEBGL ? (0, DV.c)() : null,
                  {
                    error: RV
                  } = kV.debugResult;
                let gV;
                if ((0, jV.e)(XV, kV)) gV = Promise.resolve(!1);
                else if (null !== IV) gV = (0, DV.h)(IV);
                else if (RV instanceof UV.k) gV = (0, CV.f)(RV);
                else {
                  let VV;
                  switch (lV) {
                    case "low":
                      VV = "face-diagonal-mouth";
                      break;
                    case "medium":
                      VV = "face-worried";
                      break;
                    case "high":
                      VV = "face-dizzy"
                  }
                  const GV = RV instanceof cG.f;
                  let FV = (0, MV.h)(kV.message);
                  GV ? FV = XV("general:gameFilesStalled") : kV.debugResult.gameServerUnreachable ? FV = XV((0, tV.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, LV.f)(kV.debugResult.joinFailure) && (FV = XV((0, LV.m)()));
                  gV = dV.NotificationProvider.showPromptPopup({
                    icon: VV,
                    title: eV.F[kV.code],
                    subtitle: (0, sV.jsxs)(sV.Fragment, {
                      children: [FV, RV instanceof Error && !GV && (0, sV.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, sV.jsx)(mV.b, {
                          errorString: RV.stack
                        })
                      })]
                    }),
                    confirmText: XV("general:tryAgain"),
                    cancelText: XV("general:cancel")
                  }).getResult().then((VV => !0 === VV))
                }
                gV.then((VV => {
                  if (VV) {
                    (0, iV.j)(fV);
                    const VV = pG(aV.gameNameWithVariation, aV.lobbyName, aV.review, KV);
                    "low" === lV ? cV(VV) : (0, OV.reloadBloxd)(VV)
                  }
                })), yV.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), eG()
              } else {
                const {
                  gameNameWithVariation: GV,
                  lobbyName: FV
                } = VV.getValue();
                vV.current = {
                  gameNameWithVariation: GV,
                  lobbyName: FV
                };
                const kV = pG(GV, FV, aV.review);
                cV(kV, {
                  replace: !0
                })
              }
          })).catch((VV => {
            if (!OG()) return;
            wV.i.wX("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const GV = (0, uV.i)();
            dV.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, sV.jsxs)(sV.Fragment, {
                children: [XV("homePage:pleaseCopyError"), (0, sV.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, sV.jsx)(mV.b, {
                    errorString: VV.stack
                  })
                })]
              }),
              confirmText: XV("general:tryAgain"),
              cancelText: XV("general:cancel")
            }).getResult().then((VV => {
              !0 === VV && (0, OV.reloadBloxd)(pG(aV.gameNameWithVariation, aV.lobbyName, aV.review, GV))
            })), eG()
          })) : "discordLogin" === GV ? ((0, AV.c)(), (0, IV.navigateToHomePage)()) : cV(-1))
        }), OG), () => {
          wG = !0
        }
      }), [RV, FV.search, FV.pathname, NV]), (0, fV.useEffect)((() => {
        const VV = "inGame" === EV && (0, BV.h)();
        ZV.disableFullscreen && (0, cV.i)() ? (0, cV.m)() : ZV.disableFullscreen || !(0, cV.l)() || VV || (0, cV.x)({
          automatic: !0
        })
      }), [EV, ZV]), (0, fV.useEffect)((() => {
        if ("inGame" === EV && !ZV.disableFullscreen && !(0, tV.isMobile)()) return aV()
      }), [EV, ZV.disableFullscreen]), (0, fV.useEffect)((() => {
        "inGame" === EV && aG()
      }), [EV, ZV]), (0, fV.useEffect)((() => {
        if ("inGame" !== EV) return;
        const VV = (0, wG.u)(aG),
          GV = (0, wV.m)("appManagerUpdated|isTouchScreen", aG),
          FV = ((0, wG.q)() && TG(), (0, wG.u)((VV => {
            VV && TG()
          })));
        return () => {
          VV(), GV(), FV()
        }
      }), [EV]);
      const bV = function(VV) {
          const GV = (0, iV.h)(VV),
            [FV, kV] = (0, fV.useState)(0),
            [lV, yV] = (0, fV.useState)(!1);
          (0, KV.d)("gameJoined", (() => {
            (0, iV.h)(iV.e.get("gameState")) && (kV((VV => VV + 1)), yV(!0))
          })), (0, fV.useEffect)((() => {
            GV || yV(!1)
          }), [GV]);
          const IV = "inGame" === VV;
          return {
            mounted: IV || GV && lV,
            shown: IV,
            key: FV
          }
        }(EV),
        hV = function() {
          const [, VV] = (0, fV.useState)(0);
          return (0, fV.useEffect)((() => {
            if (void 0 !== lV.JoinWaitPrewarm) return;
            let GV = !0;
            return lV.inGameUiLibrariesPromise.then((() => {
              GV && VV((VV => VV + 1))
            }), (() => {})), () => {
              GV = !1
            }
          }), []), lV.JoinWaitPrewarm
        }();
      return (0, sV.jsxs)(sV.Fragment, {
        children: [(0, iV.h)(EV) && void 0 !== hV && (0, sV.jsx)(hV, {}), bV.mounted && (0, sV.jsx)(lV.InGameUi, {
          shown: bV.shown
        }, bV.key)]
      })
    }
  },
  13133: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => eV,
      i: () => gV
    });
    var kV = FV(453),
      iV = FV(948),
      lV = FV(167),
      fV = FV(1387),
      KV = FV(786),
      yV = FV(2645),
      IV = FV(3122),
      dV = FV(2019),
      XV = FV(1863),
      MV = FV(1475),
      LV = FV(13126),
      jV = FV(2043),
      RV = FV(2069);

    function eV(VV, GV) {
      const FV = !0 === GV.debugResult.gameRefused,
        lV = FV || GV.code === kV.o.REQUEST_TO_MATCHMAKING ? (0, LV.p)(GV.message) : null;
      if (null !== lV) return OV(VV, VV((0, LV.v)(lV)), VV(LV.t[lV])), !0;
      if (FV) return async function(VV) {
        const {
          gameNameWithVariation: GV,
          lobbyName: FV,
          shownLobbyName: kV
        } = yV.gameBridge.latest("connectedGame"), iV = "classic" === GV && (0, KV.w)(FV) ? kV : await (0, IV.k)(VV, GV, FV);
        return "" !== iV ? VV("general:cantJoinGame", {
          game: iV
        }) : VV("general:cantJoinThisGame")
      }(VV).then((FV => {
        OV(VV, FV, GV.message)
      })), !0;
      const {
        joinFailure: fV
      } = GV.debugResult, dV = "refused" === (null === fV || void 0 === fV ? void 0 : fV.at) ? fV.code : null;
      return dV === iV.e.reviewLobbyEmpty.code ? (OV(VV, VV("general:cantJoinThisGame"), iV.e.reviewLobbyEmpty.text), !0) : dV === iV.e.schematicNotPublished.code ? (async function(VV, GV) {
        const FV = YV(),
          kV = await oV(FV);
        if (null === kV || kV.gamePublished || !await async function(VV) {
            const GV = await MV.userContextManager.getCurrentUserContext();
            return !GV.playerHasRank("developer") || GV.getPlayerName() === VV.owner.name
          }(kV)) return void OV(VV, VV("general:cantJoinThisGame"), GV);
        await wV(VV, "rocket-launch", VV("studio:gameNotPublishedTitle", {
          game: kV.name
        }), VV("studio:publishInStudio"), FV)
      }(VV, GV.message), !0) : (dV === iV.e.schematicBanned.code || dV === iV.e.customGameTakenDown.code) && (oV(YV()).then((GV => {
        gV(VV, GV)
      })), !0)
    }

    function gV(VV, GV) {
      !0 !== (null === GV || void 0 === GV ? void 0 : GV.takenDown) ? OV(VV, VV("general:cantJoinThisGame"), iV.e.customGameTakenDown.text) : wV(VV, "lock", VV("studio:gameTakenDownTitle", {
        game: GV.name
      }), VV("studio:viewInStudio"), GV.schematicId)
    }

    function YV() {
      return (0, lV.v)(yV.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function wV(VV, GV, FV, kV, iV) {
      !0 === await XV.NotificationProvider.showPromptPopup({
        icon: GV,
        title: FV,
        confirmText: kV,
        cancelText: VV("general:cancel")
      }).getResult() && (0, jV.navigatePreserveSearch)((0, RV.q)((0, fV.c)(iV), "manage"))
    }
    async function oV(VV) {
      try {
        return await dV.e.getGame(await MV.userContextManager.getCurrentUserContext(), VV, !0)
      } catch (GV) {
        return (0, dV.f)(GV) || console.error(`Failed to get game ${VV}`, GV), null
      }
    }

    function OV(VV, GV, FV) {
      XV.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: GV,
        subtitle: FV,
        confirmText: VV("general:ok"),
        cancelText: ""
      })
    }
  },
  10203: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => jV,
      h: () => LV,
      i: () => MV,
      m: () => dV,
      p: () => XV
    });
    var kV = FV(10212),
      iV = FV(453),
      lV = FV(2019),
      fV = FV(130),
      KV = FV(1475),
      yV = FV(10210);
    const IV = "~potg";

    function dV(VV, GV) {
      return "start" === GV.from ? VV : null !== GV.followEntityId && kV.d.test(GV.followEntityId) ? `${VV}${IV}~${GV.followEntityId}` : `${VV}${IV}`
    }

    function XV() {
      const VV = fV.currentUrl.getSearchParam(fV.MATCH_REPLAY_PARAM);
      return null === VV ? null : (fV.currentUrl.removeSearchParam(fV.MATCH_REPLAY_PARAM), function(VV) {
        const GV = VV.indexOf(IV),
          FV = GV < 0 ? VV : VV.slice(0, GV);
        if (!(0, kV.i)(FV)) return null;
        if (GV < 0) return {
          key: FV,
          start: {
            from: "start"
          }
        };
        const iV = VV.slice(GV + IV.length);
        return "" === iV || iV.startsWith("~") ? {
          key: FV,
          start: {
            from: "playOfTheGame",
            followEntityId: kV.d.test(iV.slice(1)) ? iV.slice(1) : null
          }
        } : null
      }(VV))
    }

    function MV() {
      return fV.currentUrl.getSearchParam(fV.MATCH_REPLAY_PARAM)
    }

    function LV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV();
      if (null === GV) return VV;
      const FV = new URL(VV, window.location.origin);
      return FV.searchParams.set(fV.MATCH_REPLAY_PARAM, GV), FV.pathname + FV.search + FV.hash
    }
    async function jV(VV) {
      (0, yV.g)(yV.b.matchDownloading);
      try {
        return {
          bytes: await lV.e.getMatchReplay(await KV.userContextManager.getCurrentUserContext(), VV),
          source: {
            fileName: VV.slice(VV.lastIndexOf("/") + 1),
            matchKey: VV
          }
        }
      } catch (GV) {
        const VV = GV instanceof iV.e && 435 === GV.httpCode && (0, kV.g)(GV.responseBody) ? yV.b.matchNotKept : yV.b.matchDownloadFailed;
        throw new Error(VV.text, {
          cause: GV
        })
      } finally {
        (0, yV.e)(yV.b.matchDownloading)
      }
    }
  },
  10210: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      e: () => IV,
      g: () => dV,
      h: () => yV
    });
    var kV = FV(27);
    const iV = 1500,
      lV = 1e3,
      fV = {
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
      KV = new Set(Object.values(fV).filter((VV => "Error" === VV.type)).map((VV => VV.text)));

    function yV(VV) {
      return VV instanceof Error && KV.has(VV.message) ? VV.message : void 0
    }

    function IV(VV) {
      kV.i.wX("hideBottomMessage", VV.text)
    }

    function dV(VV) {
      var GV;
      const FV = null !== (GV = VV.timeoutMs) && void 0 !== GV ? GV : "Error" === VV.type ? iV : lV;
      kV.i.wX("showBottomMessage", {
        message: VV.text,
        timeoutLength: FV,
        type: VV.type
      })
    }
  },
  13163: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => yV,
      h: () => fV,
      l: () => KV,
      n: () => lV
    });
    let kV = Promise.resolve(),
      iV = !1;

    function lV(VV) {
      kV = VV, iV = !1;
      const GV = () => {
        kV === VV && (iV = !1)
      };
      VV.then(GV, GV)
    }

    function fV() {
      return kV
    }

    function KV() {
      iV = !0
    }

    function yV() {
      return iV
    }
  },
  13126: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV,
      f: () => yV,
      i: () => fV,
      m: () => dV,
      p: () => XV,
      t: () => LV,
      v: () => MV
    });
    var kV = FV(948),
      iV = FV(7126);

    function lV(VV) {
      return fV(VV) === kV.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function fV(VV) {
      return "object" === typeof VV && null !== VV ? VV.code : void 0
    }
    const KV = new Set([kV.e.failedConnectionArgs.code, kV.e.failedConnectionArgs2.code, kV.e.failedConnectionArgs4.code, kV.e.failedConnectionArgs5.code]);

    function yV(VV) {
      return "refused" === (null === VV || void 0 === VV ? void 0 : VV.at) && KV.has(VV.code)
    }
    let IV = 0;

    function dV() {
      return IV++, 1 === IV ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function XV(VV) {
      var GV;
      return null !== (GV = Object.keys(iV.b).find((GV => iV.b[GV] === VV))) && void 0 !== GV ? GV : null
    }

    function MV(VV) {
      return "notWhitelisted" === VV ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const LV = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13166: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV
    });
    var kV = FV(21),
      iV = FV(1184),
      lV = FV(116);

    function fV() {
      const VV = kV.e.get("clientEscMenuOptions");
      return kV.e.get("isTouchScreen") || (0, lV.isMobile)() ? (0, iV.t)(VV) : VV.mouseSensitivity
    }
  },
  13123: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => IV,
      h: () => yV
    });
    var kV = FV(169);

    function iV(VV) {
      if (!VV.startsWith("{")) return VV;
      let GV;
      try {
        GV = JSON.parse(VV)
      } catch {
        return VV
      }
      return function(VV) {
        if (null === (0, kV.id)(VV)) return !1;
        const {
          params: GV
        } = VV;
        return void 0 === GV || "object" === typeof GV && null !== GV && Object.values(GV).every((VV => "string" === typeof VV))
      }(GV) ? GV : VV
    }
    var lV = FV(1565),
      fV = FV(1623);

    function KV(VV) {
      return (0, lV.A)(fV.f.get().getCurrentLanguageCode(), VV.translationKey, VV.params)
    }

    function yV(VV) {
      const GV = iV(VV);
      return "string" === typeof GV ? GV : KV(GV)
    }

    function IV(VV) {
      const GV = iV(VV);
      return "string" === typeof GV ? GV : KV({
        translationKey: "moderation:kicked",
        params: {
          reason: KV(GV)
        }
      })
    }
  },
  10212: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => dV,
      e: () => fV,
      g: () => iV,
      i: () => MV
    });
    const kV = {
      reason: "matchNotKept"
    };

    function iV(VV) {
      return "object" === typeof VV && null !== VV && VV.reason === kV.reason
    }
    const lV = "replays/m/",
      fV = 7776e6,
      KV = "A-Za-z0-9_",
      yV = new RegExp(`^${lV.replace(/\//g,"\\/")}\\d{8}\\/[${KV}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function IV(VV) {
      return "string" === typeof VV && yV.test(VV)
    }
    const dV = /^[0-9A-Za-z_-]{1,24}$/;
    const XV = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${yV.source})|(${XV.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function MV(VV) {
      return IV(VV) || function(VV) {
        return "string" === typeof VV && XV.test(VV)
      }(VV)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);