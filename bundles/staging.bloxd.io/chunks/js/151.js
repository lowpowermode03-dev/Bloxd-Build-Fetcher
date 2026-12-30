export const id = 151;
export const ids = [150, 151];
export const modules = {
  13933: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => ew
    });
    var pK = iK(2037),
      aK = iK(26),
      AK = iK(7925),
      XK = iK(59),
      VK = iK(1966);
    var rK = iK(2742),
      QK = iK(2029),
      WK = iK(1854),
      UK = iK(1496),
      vK = iK(13938),
      sK = iK(13942),
      jK = iK(13950),
      tK = iK(3254),
      RK = iK(414),
      cK = iK(1403),
      PK = iK(1488),
      uK = iK(29),
      YK = iK(1536),
      qK = iK(2477),
      gK = iK(96),
      IK = iK(775),
      LK = iK(3097),
      HK = iK(1777),
      hK = iK(1948),
      NK = iK(6744);

    function bK() {
      (0, hK.d)();
      const KK = () => {
          setTimeout(hK.v, 0)
        },
        wK = wK => {
          (function(KK) {
            return !/^F\d+$/.test(KK.key) && (0, NK.e)(KK)
          })(wK) && KK()
        };
      return window.addEventListener("click", KK), window.addEventListener("keydown", wK), () => {
        window.removeEventListener("click", KK), window.removeEventListener("keydown", wK)
      }
    }
    var CK = iK(7092),
      DK = iK(7687),
      JK = iK(7483),
      MK = iK(7382),
      OK = iK(6880),
      dK = iK(3271),
      fK = iK(110),
      eK = iK(10993),
      oK = iK(117),
      FK = iK(714),
      ZK = iK(140),
      xK = iK(7405),
      yK = iK(710),
      zK = iK(2018),
      SK = iK(1856),
      mK = iK(13959),
      TK = iK(6660),
      GK = iK(1368);

    function EK() {
      (0, XK.useEffect)((() => {
        TK.f.skipPlayWait()
      }), [])
    }

    function kK(KK) {
      let {
        onApply: wK,
        onSkip: iK
      } = KK;
      const {
        t: pK
      } = (0, UK.C)();
      return EK(), (0, GK.jsx)(SK.j, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, GK.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [pK("customTexturePack:downloadPrompt"), (0, GK.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: pK("customTexturePack:authorWarning")
          }), (0, GK.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: pK("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: wK
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: iK
        }
      })
    }

    function lK(KK) {
      let {
        onRetry: wK,
        onSkip: iK
      } = KK;
      return EK(), (0, GK.jsx)(SK.j, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: wK
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: iK
        }
      })
    }
    async function nK(KK, wK) {
      let iK = !1;
      const pK = WK.NotificationProvider.showCustomPopup({
          body: wK => KK((() => {
            iK = !0, wK()
          }), wK),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        aK = () => {
          pK.tearDownNotification()
        };
      return null === wK || void 0 === wK || wK.addEventListener("abort", aK, {
        once: !0
      }), await pK.getResult(), null === wK || void 0 === wK || wK.removeEventListener("abort", aK), iK && !(null !== wK && void 0 !== wK && wK.aborted)
    }

    function BK() {
      return nK(((KK, wK) => (0, GK.jsx)(kK, {
        onApply: KK,
        onSkip: wK
      })))
    }
    BK.failed = (KK, wK) => {
      return (0, zK.f)(wK) ? Promise.resolve(!1) : nK(((KK, wK) => (0, GK.jsx)(lK, {
        onRetry: KK,
        onSkip: wK
      })), iK);
      var iK
    };
    let Kw = {
      wanted: !1
    };
    let ww = null;

    function iw(KK) {
      KK.setGamePackConfirm(BK), ww = KK
    }
    var pw = iK(1180),
      aw = iK(2645),
      Aw = iK(2626),
      Xw = iK(7373),
      Vw = iK(2544),
      rw = iK(13967),
      Qw = iK(2512),
      Ww = iK(13976),
      Uw = iK(3174),
      vw = iK(13985),
      sw = iK(7119);
    class jw extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var tw = iK(8056),
      Rw = iK(13988),
      Pw = iK(1616),
      uw = iK(2471),
      Yw = iK(13996),
      qw = iK(1130),
      gw = iK(14003),
      Iw = iK(2014),
      Lw = iK(1149),
      Hw = iK(4101),
      hw = iK(755);

    function Nw() {
      !(0, hw.d)("portrait_fov_v1") && (0, Lw.f)() && ((0, hw.h)("portrait_fov_v1"), (0, Hw.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, Iw.flushClientAnalyticsEvents)())
    }
    var bw = iK(1116);

    function Cw(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, eK.f)();
      const aK = (0, eK.d)((0, fK.d)(KK, wK), pK);
      return void 0 === iK ? aK : (0, fK.q)(aK, iK)
    }

    function Dw() {
      rK.gameBridge.send("setLookSensitivity", (0, gw.c)())
    }
    const Jw = 45e3;

    function Mw(KK, wK) {
      return tK.d.setupDiscordLobby(KK, "classic").then((() => ({
        next: "matchmake",
        discordContext: KK
      }))).catch((async KK => {
        if (console.error("Failed to setup discord lobby", KK), null !== aK.e.get("discordContext") || !wK()) return {
          next: "back"
        };
        const iK = await (0, Aw.b)();
        return null === iK ? {
          next: "home"
        } : Mw(iK, wK)
      }))
    }

    function Ow(KK) {
      if (null === KK || void 0 === KK || !KK.isError()) return !1;
      const wK = KK.asError();
      return wK.code === RK.m.REQUEST_TO_MATCHMAKING && !(0, uw.e)(wK.debugResult.error)
    }

    function dw(KK) {
      return !0 === (null === KK || void 0 === KK ? void 0 : KK.isError()) && !0 === KK.asError().debugResult.serverWaitEnded
    }
    async function fw(KK, wK, iK, pK) {
      const XK = (0, tw.P)(wK);
      async function VK(KK, wK, iK, VK) {
        if (VK.aborted) return null;
        null === aK.e.get("gameEntrySource") && (0, aK.p)("directPlayUrl"), (0, mK.loadWasmPlay)().catch((() => {})), aK.e.set({
          gameState: "findingLobby"
        }), uK.m.OU("loadingScreenState", "loadingPage:findingLobby");
        const QK = await cK.userContextManager.getCurrentUserContext();
        QK.markTrafficCodeWanted(), QK.playerHasRank("admin") || rK.gameBridge.send("setRequestedReview", null), rK.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: wK,
          discordContext: KK instanceof FK.e ? KK.getSerialisableParams() : null
        });
        const WK = TK.f.playInputAt();
        (0, Vw.j)(null !== WK && void 0 !== WK ? WK : performance.now()), pK.fromTap = null !== WK, pK.mark("phase_join_started");
        const UK = await async function(KK, wK, iK, pK, aK, XK, VK) {
          try {
            await (0, bw.l)(AK.reqLibsLoadedPromise, Jw, "Required libraries timed out")
          } catch (rK) {
            const KK = rK instanceof bw.g ? `Required libraries still loading after ${Jw/1e3} s: ${(0,AK.requiredLibsPending)().join(", ")}` : rK.toString();
            return YK.c.errorWithCode(KK, RK.m.LOAD_REQUIRED_LIBS, {
              error: rK,
              severity: "medium"
            })
          }
          return uK.m.OU("matchmakeAndPlayStepCompleted", {
            step: RK.m.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), VK.mark("phase_libs"), (0, AK.matchmakeAndPlayMaybeUnloaded)(KK, wK, iK, pK, aK, XK, VK)
        }(KK, wK, iK, QK, VK, XK, pK), vK = UK.isError() ? UK.asError() : null;
        if (VK.aborted) return vK && (0, Ww.h)(UK), rK.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== vK && void 0 !== vK && vK.debugResult.VK) return console.log("Join cancelled:", vK.message), null;
        if (vK) return UK;
        const {
          gameNameWithVariation: sK,
          lobbyName: jK
        } = UK.getValue();
        return Dw(), (0, Pw.sb)().setGameViewShown(!0), QK.recordJoin(sK, jK), (0, xK.i)(sK), (0, HK.W)(), UK
      }
      return XK && (0, aK.p)("updateRejoin"), (0, Uw.n)((async aK => {
        pK.mark("phase_prepared");
        const AK = PK.j.waitOnCheckFromPlay();
        try {
          var QK;
          let pK = KK,
            AK = await VK(pK, wK, iK, aK);
          for (let KK = 0; XK && KK < tw.n; KK++) {
            if (dw(AK)) {
              if ("string" !== typeof pK || !(0, yK.B)(pK)) break;
              KK = tw.n - 1, (0, Rw.g)(aK)
            }
            if (!Ow(AK) || !await (0, tw.R)((0, tw.w)(KK), aK)) break;
            pK = (0, tw.z)(pK, KK + 1, "string" === typeof pK && (0, yK.B)(pK)), AK = await VK(pK, wK, iK, aK)
          }
          return null !== (QK = AK) && void 0 !== QK && QK.isError() && (0, Ww.h)(AK), AK
        } catch (WK) {
          if ((0, Qw.reportClientError)("matchmake_failed", WK, "unexpected"), rK.gameBridge.send("leaveGame", {
              reloadPath: aK.aborted ? null : "/"
            }), aK.aborted) return null;
          throw WK
        } finally {
          AK()
        }
      }), (async KK => {
        var iK;
        if (XK) return;
        const pK = (0, HK.I)();
        null !== pK && (await pK, KK.aborted) || (null !== (iK = oK.d[wK]) && void 0 !== iK && iK.playAdBeforeMatchmaking ? (TK.f.skipPlayWait(), await new Promise((KK => {
          (0, HK.kb)((() => {
            KK(!0)
          }), "video_start")
        }))) : (0, HK.kb)((() => {}), "video_start"))
      }))
    }

    function ew() {
      const {
        t: KK
      } = (0, UK.C)(), wK = (0, QK.useNavigatePreserveSearch)(), iK = (0, pK.r)(), tK = (0, pK.z)(), PK = (0, XK.useRef)({
        t: KK,
        navigate: wK
      });
      PK.current = {
        t: KK,
        navigate: wK
      };
      const NK = (0, XK.useRef)("");
      NK.current = iK.pathname + iK.search;
      const {
        gameState: fK,
        clientEscMenuOptions: FK
      } = (0, aK.t)(["gameState", "clientEscMenuOptions"]), xK = (0, XK.useRef)(null), zK = (0, XK.useRef)(!1), SK = (0, XK.useRef)(!1), [EK, kK] = (0, XK.useState)(0);
      (0, VK.f)(Pw.c, (() => {
        SK.current = !0, kK((KK => KK + 1))
      })), (0, XK.useEffect)((() => () => {
        uK.m.OU("leftPlayPage")
      }), []), (0, Uw.q)(), (0, Uw.s)(), (0, XK.useEffect)((() => {
        let KK = !0;
        return (0, mK.loadWasmPlay)().then((wK => {
          KK && iw(wK)
        })).catch((() => {})), () => {
          var wK;
          KK = !1, Kw.wanted = !1, null === (wK = ww) || void 0 === wK || wK.setGamePackConfirm(null), ww = null
        }
      }), []), (0, XK.useEffect)((() => {
        var KK, wK, pK, XK;
        const VK = SK.current;
        SK.current = !1;
        const {
          t: UK,
          navigate: hK
        } = PK.current, bK = (0, pw.o)(tK, iK.search);
        if (tK.lobbyName && !new URLSearchParams(iK.search).has("lobby")) return void hK(Cw(bK.gameNameWithVariation, bK.lobbyName, bK.review), {
          replace: !0
        });
        let CK = Promise.resolve({
          next: "matchmake"
        });
        const fK = (0, pw.f)(iK.pathname, bK.lobbyName, aK.e.get("discordContext"));
        if (iK.pathname === pw.b) {
          if (null === fK) return void hK("/")
        } else if (!bK.gameNameWithVariation || !(0, yK.y)(bK.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${bK.gameNameWithVariation}`), void hK(-1);
        const FK = xK.current;
        if (!VK && null !== FK && bK.gameNameWithVariation === FK.gameNameWithVariation && bK.lobbyName === FK.lobbyName) return;
        if (rK.gameBridge.latest("connectedGame").replay) return void(0, Uw.l)(null);
        if ("releaseCountdown" === (null === (KK = (0, dK.k)(bK.gameNameWithVariation)) || void 0 === KK ? void 0 : KK.type)) return console.error(`Game hasn't been released yet: ${bK.gameNameWithVariation}`), void hK(-1);
        let EK = !1;
        const kK = iK.pathname + iK.search,
          lK = () => !EK && NK.current === kK;
        null !== fK ? CK = Mw(fK, lK) : (0, IK.isDiscordClient)() && (0, pw.j)(bK.lobbyName) && (CK = (0, pw.l)(bK.lobbyName, {
          getActivitySdk: () => HK.bloxdSdkManager.discordActivity(),
          getUserContext: () => cK.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: aw.c,
          activityDiscordContextByLoggingInAgain: async () => lK() ? await (0, Aw.b)() : null
        }).then((KK => function(KK, wK) {
          switch (KK.next) {
            case "joinWithContext":
              return Mw(KK.discordContext, wK);
            case "discordLogin":
            case "home":
              return {
                next: KK.next
              };
            case "joinByName":
              return {
                next: "matchmake"
              }
          }
        }(KK, lK)), (() => ({
          next: "matchmake"
        }))));
        const nK = zK.current;
        zK.current = !1, (0, HK.O)(), rK.gameBridge.send("setRequestedReview", null !== (wK = bK.review) && void 0 !== wK ? wK : null), aK.e.set({
          gameState: "loadingScreen"
        });
        const BK = function() {
            Kw.wanted = !1;
            const KK = {
              wanted: !0
            };
            return Kw = KK, () => KK.wanted
          }(),
          ww = new rw.d,
          Qw = bK.gameNameWithVariation,
          Ww = void 0 !== Qw && (0, ZK.l)(Qw);
        let tw = Promise.resolve();
        if (Qw) {
          const KK = Promise.all([(0, mK.loadWasmPlay)(), cK.userContextManager.getCurrentUserContext()]).then((KK => {
            let [wK, iK] = KK;
            if (ww.mark("phase_pack_begin"), BK()) return (0, Yw.j)(), iw(wK), wK.packForGame(Qw, iK, BK)
          })).catch((KK => {
            console.error("Failed to check for custom texture pack", KK)
          })).then((() => {
            ww.mark("phase_pack")
          }));
          tw = KK;
          const wK = Ww ? KK : (0, mK.loadWasmPlay)().catch((() => {})),
            iK = CK;
          CK = wK.then((() => iK))
        }(0, Yw.m)(tw);
        const Rw = {
          game: bK.gameNameWithVariation,
          custom: Ww,
          lobbyName: null !== (pK = bK.lobbyName) && void 0 !== pK ? pK : null,
          direct: null !== bK.directJoinVmUrl && void 0 !== bK.directJoinVmUrl,
          discord: null !== fK || (0, pw.j)(bK.lobbyName),
          adBeforeMatchmaking: void 0 !== Qw && !0 === (null === (XK = oK.d[Qw]) || void 0 === XK ? void 0 : XK.playAdBeforeMatchmaking),
          afterAnother: null !== xK.current || (0, Uw.e)()
        };
        (0, vw.k)(null), (0, sw.e)();
        const Pw = void 0 === (qw = Rw).game || qw.custom || qw.direct || qw.discord || qw.adBeforeMatchmaking || qw.afterAnother ? null : () => {
          (0, Vw.g)(function() {
            var KK;
            return null !== (KK = TK.f.playInputAt()) && void 0 !== KK ? KK : performance.now()
          }()),
          function(KK, wK, iK, pK) {
            const aK = (0, vw.g)();
            AK.matchmakingLibrariesPromise.then((KK => {
              KK.loadGameAheadOfCode(wK, pK)
            })).catch((() => {})), (0, vw.k)({
              key: (0, vw.d)(KK, wK),
              settled: Promise.all([AK.matchmakingLibrariesPromise, cK.userContextManager.getCurrentUserContext()]).then((pK => {
                let [AK, XK] = pK;
                if ((0, vw.g)() !== aK) throw new jw;
                return iK.mark("phase_ahead_sent"), AK.matchmakeForAhead(KK, wK, XK).then((KK => (iK.markAnswer("ahead", KK), KK)))
              })).catch((KK => ({
                result: KK instanceof jw ? YK.c.errorWithCode(KK.message, RK.m.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  VK: !0
                }) : YK.c.errorWithCode(String(KK), RK.m.REQUEST_TO_MATCHMAKING, {
                  error: KK,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(Rw.lobbyName, Rw.game, ww, lK)
        };
        var qw;
        const gw = null !== xK.current;
        xK.current = null, (0, Uw.l)(null);
        const Iw = () => {
          nK || rK.gameBridge.latest("connectedGame").review ? (0, QK.navigateToHomePage)() : (zK.current = gw, hK(-1))
        };
        return (0, vw.b)(CK, Pw, (KK => {
          let {
            next: wK,
            discordContext: iK
          } = KK;
          lK() && (ww.mark("phase_gate"), "matchmake" === wK ? fw(null !== iK && void 0 !== iK ? iK : bK.lobbyName, iK ? "classic" : bK.gameNameWithVariation, bK.directJoinVmUrl, ww).then((KK => {
            if (null !== KK && lK())
              if (KK.isError()) {
                var wK, iK;
                const pK = KK.asError(),
                  AK = null !== (wK = pK.debugResult.severity) && void 0 !== wK ? wK : "high";
                if (uK.m.OU("joinFailed", {
                    step: null !== (iK = pK.code) && void 0 !== iK ? iK : null,
                    severity: AK
                  }), (0, uw.e)(pK.debugResult.error)) return void uw.i.reload();
                if (pK.code === RK.m.SHADER_PACK) return void(0, Xw.d)(pK.message, hK);
                const XK = aK.e.get("gameEntrySource"),
                  VK = (0, eK.f)(),
                  QK = pK.code === RK.m.INITIALISE_WEBGL ? (0, JK.c)() : null,
                  {
                    error: tK
                  } = pK.debugResult;
                let cK;
                if ((0, jK.b)(UK, pK)) cK = Promise.resolve(!1);
                else if (null !== QK) cK = (0, JK.g)(QK);
                else if (tK instanceof OK.j) cK = (0, MK.h)(tK);
                else {
                  let KK;
                  switch (AK) {
                    case "low":
                      KK = "face-diagonal-mouth";
                      break;
                    case "medium":
                      KK = "face-worried";
                      break;
                    case "high":
                      KK = "face-dizzy"
                  }
                  const wK = tK instanceof bw.g;
                  let iK = (0, vK.f)(pK.message);
                  wK ? iK = UK("general:gameFilesStalled") : pK.debugResult.gameServerUnreachable ? iK = UK((0, gK.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, sK.g)(pK.debugResult.joinFailure) && (iK = UK((0, sK.m)()));
                  cK = WK.NotificationProvider.showPromptPopup({
                    icon: KK,
                    title: RK.R[pK.code],
                    subtitle: (0, GK.jsxs)(GK.Fragment, {
                      children: [iK, tK instanceof Error && !wK && (0, GK.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, GK.jsx)(DK.d, {
                          errorString: tK.stack
                        })
                      })]
                    }),
                    confirmText: UK("general:tryAgain"),
                    cancelText: UK("general:cancel")
                  }).getResult().then((KK => !0 === KK))
                }
                cK.then((KK => {
                  if (KK) {
                    (0, aK.p)(XK);
                    const KK = Cw(bK.gameNameWithVariation, bK.lobbyName, bK.review, VK);
                    "low" === AK ? hK(KK) : (0, qK.reloadBloxd)(KK)
                  }
                })), rK.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), Iw()
              } else {
                const {
                  gameNameWithVariation: wK,
                  lobbyName: iK
                } = KK.getValue();
                xK.current = {
                  gameNameWithVariation: wK,
                  lobbyName: iK
                };
                const pK = Cw(wK, iK, bK.review);
                hK(pK, {
                  replace: !0
                })
              }
          })).catch((KK => {
            if (!lK()) return;
            uK.m.OU("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const wK = (0, eK.f)();
            WK.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, GK.jsxs)(GK.Fragment, {
                children: [UK("homePage:pleaseCopyError"), (0, GK.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, GK.jsx)(DK.d, {
                    errorString: KK.stack
                  })
                })]
              }),
              confirmText: UK("general:tryAgain"),
              cancelText: UK("general:cancel")
            }).getResult().then((KK => {
              !0 === KK && (0, qK.reloadBloxd)(Cw(bK.gameNameWithVariation, bK.lobbyName, bK.review, wK))
            })), Iw()
          })) : "discordLogin" === wK ? ((0, LK.e)(), (0, QK.navigateToHomePage)()) : "home" === wK ? (0, QK.navigateToHomePage)() : hK(-1))
        }), lK), () => {
          EK = !0
        }
      }), [tK, iK.search, iK.pathname, EK]), (0, XK.useEffect)((() => {
        const KK = "inGame" === fK && (0, CK.n)();
        FK.disableFullscreen && (0, hK.g)() ? (0, hK.l)() : FK.disableFullscreen || !(0, hK.h)() || KK || (0, hK.w)({
          automatic: !0
        })
      }), [fK, FK]), (0, XK.useEffect)((() => {
        if ("inGame" === fK && !FK.disableFullscreen && !(0, gK.isMobile)()) return bK()
      }), [fK, FK.disableFullscreen]), (0, XK.useEffect)((() => {
        "inGame" === fK && Dw()
      }), [fK, FK]), (0, XK.useEffect)((() => {
        if ("inGame" !== fK) return;
        const KK = (0, qw.u)(Dw),
          wK = (0, uK.o)("appManagerUpdated|isTouchScreen", Dw),
          iK = ((0, qw.q)() && Nw(), (0, qw.u)((KK => {
            KK && Nw()
          })));
        return () => {
          KK(), wK(), iK()
        }
      }), [fK]);
      const lK = function(KK) {
          const wK = (0, aK.l)(KK),
            [iK, pK] = (0, XK.useState)(0),
            [AK, rK] = (0, XK.useState)(!1);
          (0, VK.f)("gameJoined", (() => {
            (0, aK.l)(aK.e.get("gameState")) && (pK((KK => KK + 1)), rK(!0))
          })), (0, XK.useEffect)((() => {
            wK || rK(!1)
          }), [wK]);
          const QK = "inGame" === KK;
          return {
            mounted: QK || wK && AK,
            shown: QK,
            key: iK
          }
        }(fK),
        nK = function() {
          const [, KK] = (0, XK.useState)(0);
          return (0, XK.useEffect)((() => {
            if (void 0 !== AK.JoinWaitPrewarm) return;
            let wK = !0;
            return AK.inGameUiLibrariesPromise.then((() => {
              wK && KK((KK => KK + 1))
            }), (() => {})), () => {
              wK = !1
            }
          }), []), AK.JoinWaitPrewarm
        }();
      return (0, GK.jsxs)(GK.Fragment, {
        children: [(0, aK.l)(fK) && void 0 !== nK && (0, GK.jsx)(nK, {}), lK.mounted && (0, GK.jsx)(AK.InGameUi, {
          shown: lK.shown
        }, lK.key)]
      })
    }
  },
  13950: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => RK,
      f: () => cK
    });
    var pK = iK(414),
      aK = iK(866),
      AK = iK(140),
      XK = iK(1309),
      VK = iK(710),
      rK = iK(2742),
      QK = iK(3271),
      WK = iK(2018),
      UK = iK(1854),
      vK = iK(1403),
      sK = iK(13942),
      jK = iK(2029),
      tK = iK(2060);

    function RK(KK, wK) {
      const iK = !0 === wK.debugResult.gameRefused,
        AK = iK || wK.code === pK.m.REQUEST_TO_MATCHMAKING ? (0, sK.o)(wK.message) : null;
      if (null !== AK) return qK(KK, KK((0, sK.u)(AK)), KK(sK.r[AK])), !0;
      if (iK) return async function(KK) {
        const {
          gameNameWithVariation: wK,
          lobbyName: iK,
          shownLobbyName: pK
        } = rK.gameBridge.latest("connectedGame"), aK = "classic" === wK && (0, VK.w)(iK) ? pK : await (0, QK.i)(KK, wK, iK);
        return "" !== aK ? KK("general:cantJoinGame", {
          game: aK
        }) : KK("general:cantJoinThisGame")
      }(KK).then((iK => {
        qK(KK, iK, wK.message)
      })), !0;
      const {
        joinFailure: XK
      } = wK.debugResult, WK = "refused" === (null === XK || void 0 === XK ? void 0 : XK.at) ? XK.code : null;
      return WK === aK.e.reviewLobbyEmpty.code ? (qK(KK, KK("general:cantJoinThisGame"), aK.e.reviewLobbyEmpty.text), !0) : WK === aK.e.schematicNotPublished.code ? (async function(KK, wK) {
        const iK = PK(),
          pK = await YK(iK);
        if (null === pK || pK.gamePublished || !await async function(KK) {
            const wK = await vK.userContextManager.getCurrentUserContext();
            return !wK.playerHasRank("developer") || wK.getPlayerName() === KK.owner.name
          }(pK)) return void qK(KK, KK("general:cantJoinThisGame"), wK);
        await uK(KK, "rocket-launch", KK("studio:gameNotPublishedTitle", {
          game: pK.name
        }), KK("studio:publishInStudio"), iK)
      }(KK, wK.message), !0) : (WK === aK.e.schematicBanned.code || WK === aK.e.customGameTakenDown.code) && (YK(PK()).then((wK => {
        cK(KK, wK)
      })), !0)
    }

    function cK(KK, wK) {
      !0 !== (null === wK || void 0 === wK ? void 0 : wK.takenDown) ? qK(KK, KK("general:cantJoinThisGame"), aK.e.customGameTakenDown.text) : uK(KK, "lock", KK("studio:gameTakenDownTitle", {
        game: wK.name
      }), KK("studio:viewInStudio"), wK.schematicId)
    }

    function PK() {
      return (0, AK.w)(rK.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function uK(KK, wK, iK, pK, aK) {
      !0 === await UK.NotificationProvider.showPromptPopup({
        icon: wK,
        title: iK,
        confirmText: pK,
        cancelText: KK("general:cancel")
      }).getResult() && (0, jK.navigatePreserveSearch)((0, tK.u)((0, XK.c)(aK), "manage"))
    }
    async function YK(KK) {
      try {
        return await WK.e.getGame(await vK.userContextManager.getCurrentUserContext(), KK, !0)
      } catch (wK) {
        return (0, WK.f)(wK) || console.error(`Failed to get game ${KK}`, wK), null
      }
    }

    function qK(KK, wK, iK) {
      UK.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: wK,
        subtitle: iK,
        confirmText: KK("general:ok"),
        cancelText: ""
      })
    }
  },
  10993: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => tK,
      d: () => jK,
      f: () => sK,
      h: () => UK,
      i: () => vK
    });
    var pK = iK(11004),
      aK = iK(414),
      AK = iK(2018),
      XK = iK(102),
      VK = iK(1403),
      rK = iK(11001);
    const QK = "~potg",
      WK = "~start";

    function UK(KK, wK) {
      const {
        from: iK,
        followEntityId: aK
      } = wK, AK = null !== aK && pK.d.test(aK) ? `~${aK}` : "";
      return "start" === iK ? "" === AK ? KK : `${KK}${WK}${AK}` : `${KK}${QK}${AK}`
    }

    function vK() {
      const KK = XK.currentUrl.getSearchParam(XK.MATCH_REPLAY_PARAM);
      return null === KK ? null : (XK.currentUrl.removeSearchParam(XK.MATCH_REPLAY_PARAM), function(KK) {
        const wK = KK.includes(WK),
          iK = wK ? WK : QK,
          aK = KK.indexOf(iK),
          AK = aK < 0 ? KK : KK.slice(0, aK);
        if (!(0, pK.i)(AK)) return null;
        if (aK < 0) return {
          key: AK,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const XK = KK.slice(aK + iK.length);
        return "" === XK || XK.startsWith("~") ? {
          key: AK,
          start: {
            from: wK ? "start" : "playOfTheGame",
            followEntityId: pK.d.test(XK.slice(1)) ? XK.slice(1) : null
          }
        } : null
      }(KK))
    }

    function sK() {
      return XK.currentUrl.getSearchParam(XK.MATCH_REPLAY_PARAM)
    }

    function jK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sK();
      if (null === wK) return KK;
      const iK = new URL(KK, window.location.origin);
      return iK.searchParams.set(XK.MATCH_REPLAY_PARAM, wK), iK.pathname + iK.search + iK.hash
    }
    async function tK(KK) {
      (0, rK.f)(rK.d.matchDownloading);
      try {
        return {
          bytes: await AK.e.getMatchReplay(await VK.userContextManager.getCurrentUserContext(), KK),
          source: {
            fileName: KK.slice(KK.lastIndexOf("/") + 1),
            matchKey: KK
          }
        }
      } catch (wK) {
        const KK = wK instanceof aK.b && 435 === wK.httpCode && (0, pK.g)(wK.responseBody) ? rK.d.matchNotKept : rK.d.matchDownloadFailed;
        throw new Error(KK.text, {
          cause: wK
        })
      } finally {
        (0, rK.e)(rK.d.matchDownloading)
      }
    }
  },
  11001: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      e: () => QK,
      f: () => WK,
      j: () => rK
    });
    var pK = iK(29);
    const aK = 1500,
      AK = 1e3,
      XK = {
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
      VK = new Set(Object.values(XK).filter((KK => "Error" === KK.type)).map((KK => KK.text)));

    function rK(KK) {
      return KK instanceof Error && VK.has(KK.message) ? KK.message : void 0
    }

    function QK(KK) {
      pK.m.OU("hideBottomMessage", KK.text)
    }

    function WK(KK) {
      var wK;
      const iK = null !== (wK = KK.timeoutMs) && void 0 !== wK ? wK : "Error" === KK.type ? aK : AK;
      pK.m.OU("showBottomMessage", {
        message: KK.text,
        timeoutLength: iK,
        type: KK.type
      })
    }
  },
  13996: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => rK,
      g: () => XK,
      j: () => VK,
      m: () => AK
    });
    let pK = Promise.resolve(),
      aK = !1;

    function AK(KK) {
      pK = KK, aK = !1;
      const wK = () => {
        pK === KK && (aK = !1)
      };
      KK.then(wK, wK)
    }

    function XK() {
      return pK
    }

    function VK() {
      aK = !0
    }

    function rK() {
      return aK
    }
  },
  13942: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      g: () => rK,
      i: () => XK,
      m: () => WK,
      o: () => UK,
      r: () => sK,
      u: () => vK
    });
    var pK = iK(866),
      aK = iK(8773);

    function AK(KK) {
      return XK(KK) === pK.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function XK(KK) {
      return "object" === typeof KK && null !== KK ? KK.code : void 0
    }
    const VK = new Set([pK.e.failedConnectionArgs.code, pK.e.failedConnectionArgs2.code, pK.e.failedConnectionArgs4.code, pK.e.failedConnectionArgs5.code]);

    function rK(KK) {
      return "refused" === (null === KK || void 0 === KK ? void 0 : KK.at) && VK.has(KK.code)
    }
    let QK = 0;

    function WK() {
      return QK++, 1 === QK ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function UK(KK) {
      var wK;
      return null !== (wK = Object.keys(aK.d).find((wK => aK.d[wK] === KK))) && void 0 !== wK ? wK : null
    }

    function vK(KK) {
      return "notWhitelisted" === KK ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const sK = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  14003: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK
    });
    var pK = iK(26),
      aK = iK(1130),
      AK = iK(96);

    function XK() {
      const KK = pK.e.get("clientEscMenuOptions");
      return pK.e.get("isTouchScreen") || (0, AK.isMobile)() ? (0, aK.t)(KK) : KK.mouseSensitivity
    }
  },
  13938: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => QK,
      f: () => rK
    });
    var pK = iK(146);

    function aK(KK) {
      if (!KK.startsWith("{")) return KK;
      let wK;
      try {
        wK = JSON.parse(KK)
      } catch {
        return KK
      }
      return function(KK) {
        if (null === (0, pK.nd)(KK)) return !1;
        const {
          params: wK
        } = KK;
        return void 0 === wK || "object" === typeof wK && null !== wK && Object.values(wK).every((KK => "string" === typeof KK))
      }(wK) ? wK : KK
    }
    var AK = iK(1496),
      XK = iK(1538);

    function VK(KK) {
      return (0, AK.z)(XK.g.get().getCurrentLanguageCode(), KK.translationKey, KK.params)
    }

    function rK(KK) {
      const wK = aK(KK);
      return "string" === typeof wK ? wK : VK(wK)
    }

    function QK(KK) {
      const wK = aK(KK);
      return "string" === typeof wK ? wK : VK({
        translationKey: "moderation:kicked",
        params: {
          reason: VK(wK)
        }
      })
    }
  },
  11004: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK,
      f: () => XK,
      g: () => aK,
      i: () => vK
    });
    const pK = {
      reason: "matchNotKept"
    };

    function aK(KK) {
      return "object" === typeof KK && null !== KK && KK.reason === pK.reason
    }
    const AK = "replays/m/",
      XK = 7776e6,
      VK = "A-Za-z0-9_",
      rK = new RegExp(`^${AK.replace(/\//g,"\\/")}\\d{8}\\/[${VK}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function QK(KK) {
      return "string" === typeof KK && rK.test(KK)
    }
    const WK = /^[0-9A-Za-z_-]{1,24}$/;
    const UK = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${rK.source})|(${UK.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function vK(KK) {
      return QK(KK) || function(KK) {
        return "string" === typeof KK && UK.test(KK)
      }(KK)
    }
  },
  8773: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => jK,
      E: () => tK,
      I: () => AK,
      L: () => VK,
      P: () => QK,
      d: () => XK,
      g: () => aK,
      i: () => UK,
      m: () => vK,
      q: () => RK,
      s: () => rK,
      t: () => pK,
      x: () => sK
    });
    const pK = ["public", "unlisted", "private"],
      aK = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      AK = 20,
      XK = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      VK = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      rK = ["default", "customSchematic"],
      QK = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      WK = ["survival", "peaceful", "creative"],
      UK = ["default", "flat", "twoDimensions", "skyGrid"],
      vK = ["dayNight", "fallDamage", "survivalGuns"],
      sK = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function jK(KK) {
      return WK.includes(KK)
    }

    function tK(KK) {
      return UK.includes(KK)
    }
    const RK = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);