export const id = 151;
export const ids = [150, 151];
export const modules = {
  13818: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => uH
    });
    var dm = Um(2008),
      xm = Um(14),
      Am = Um(7865),
      Dm = Um(50),
      Bm = Um(1934);
    var Pm = Um(2704),
      Lm = Um(1997),
      Fm = Um(1814),
      hm = Um(1471),
      bm = Um(13820),
      am = Um(13827),
      km = Um(13836),
      Rm = Um(3240),
      lm = Um(454),
      Im = Um(1385),
      Nm = Um(1464),
      sm = Um(17),
      pm = Um(1506),
      Mm = Um(2438),
      Km = Um(92),
      Qm = Um(843),
      qm = Um(3067),
      cm = Um(1748),
      Xm = Um(1918),
      tm = Um(6717);

    function jm() {
      (0, Xm.h)();
      const mm = () => {
          setTimeout(Xm.t, 0)
        },
        Hm = Hm => {
          (function(mm) {
            return !/^F\d+$/.test(mm.key) && (0, tm.c)(mm)
          })(Hm) && mm()
        };
      return window.addEventListener("click", mm), window.addEventListener("keydown", Hm), () => {
        window.removeEventListener("click", mm), window.removeEventListener("keydown", Hm)
      }
    }
    var Zm = Um(7071),
      Cm = Um(7632),
      nm = Um(7423),
      om = Um(7334),
      zm = Um(6859),
      Jm = Um(3255),
      um = Um(115),
      Tm = Um(10877),
      em = Um(121),
      Sm = Um(782),
      rm = Um(144),
      gm = Um(7351),
      ym = Um(780),
      Em = Um(1988),
      Vm = Um(1820),
      Wm = Um(13842),
      Om = Um(6640),
      fm = Um(1361);

    function Gm() {
      (0, Dm.useEffect)((() => {
        Om.g.skipPlayWait()
      }), [])
    }

    function wm(mm) {
      let {
        onApply: Hm,
        onSkip: Um
      } = mm;
      const {
        t: dm
      } = (0, hm.I)();
      return Gm(), (0, fm.jsx)(Vm.m, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, fm.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [dm("customTexturePack:downloadPrompt"), (0, fm.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: dm("customTexturePack:authorWarning")
          }), (0, fm.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: dm("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: Hm
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Um
        }
      })
    }

    function Ym(mm) {
      let {
        onRetry: Hm,
        onSkip: Um
      } = mm;
      return Gm(), (0, fm.jsx)(Vm.m, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: Hm
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Um
        }
      })
    }
    async function im(mm, Hm) {
      let Um = !1;
      const dm = Fm.NotificationProvider.showCustomPopup({
          body: Hm => mm((() => {
            Um = !0, Hm()
          }), Hm),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        xm = () => {
          dm.tearDownNotification()
        };
      return null === Hm || void 0 === Hm || Hm.addEventListener("abort", xm, {
        once: !0
      }), await dm.getResult(), null === Hm || void 0 === Hm || Hm.removeEventListener("abort", xm), Um && !(null !== Hm && void 0 !== Hm && Hm.aborted)
    }

    function mH() {
      return im(((mm, Hm) => (0, fm.jsx)(wm, {
        onApply: mm,
        onSkip: Hm
      })))
    }
    mH.failed = (mm, Hm) => {
      return (0, Em.g)(Hm) ? Promise.resolve(!1) : im(((mm, Hm) => (0, fm.jsx)(Ym, {
        onRetry: mm,
        onSkip: Hm
      })), Um);
      var Um
    };
    let HH = {
      wanted: !1
    };
    let UH = null;

    function dH(mm) {
      mm.setGamePackConfirm(mH), UH = mm
    }
    var xH = Um(1181),
      AH = Um(2590),
      DH = Um(2581),
      BH = Um(7326),
      PH = Um(2512),
      LH = Um(13851),
      FH = Um(2483),
      hH = Um(13856),
      bH = Um(3158),
      aH = Um(13863),
      kH = Um(7098);
    class RH extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var lH = Um(7971),
      IH = Um(13867),
      NH = Um(1603),
      sH = Um(2431),
      pH = Um(13869),
      MH = Um(1131),
      KH = Um(13878),
      QH = Um(1984),
      qH = Um(1153),
      cH = Um(4125),
      vH = Um(825);

    function XH() {
      !(0, vH.g)("portrait_fov_v1") && (0, qH.h)() && ((0, vH.m)("portrait_fov_v1"), (0, cH.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, QH.flushClientAnalyticsEvents)())
    }
    var tH = Um(1120);

    function jH(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Tm.i)();
      const xm = (0, Tm.e)((0, um.c)(mm, Hm), dm);
      return void 0 === Um ? xm : (0, um.r)(xm, Um)
    }

    function ZH() {
      Pm.gameBridge.send("setLookSensitivity", (0, KH.e)())
    }
    const CH = 45e3;

    function nH(mm, Hm) {
      return Rm.c.setupDiscordLobby(mm, "classic").then((() => ({
        next: "matchmake",
        discordContext: mm
      }))).catch((async mm => {
        if (console.error("Failed to setup discord lobby", mm), null !== xm.d.get("discordContext") || !Hm()) return {
          next: "back"
        };
        const Um = await (0, DH.d)();
        return null === Um ? {
          next: "home"
        } : nH(Um, Hm)
      }))
    }

    function oH(mm) {
      if (null === mm || void 0 === mm || !mm.isError()) return !1;
      const Hm = mm.asError();
      return Hm.code === lm.n.REQUEST_TO_MATCHMAKING && !(0, sH.b)(Hm.debugResult.error)
    }

    function zH(mm) {
      return !0 === (null === mm || void 0 === mm ? void 0 : mm.isError()) && !0 === mm.asError().debugResult.serverWaitEnded
    }
    async function JH(mm, Hm, Um, dm) {
      const Dm = (0, lH.I)(Hm);
      async function Bm(mm, Hm, Um, Bm) {
        if (Bm.aborted) return null;
        null === xm.d.get("gameEntrySource") && (0, xm.j)("directPlayUrl"), (0, Wm.loadWasmPlay)().catch((() => {})), xm.d.set({
          gameState: "findingLobby"
        }), sm.l.Oh("loadingScreenState", "loadingPage:findingLobby");
        const Lm = await Im.userContextManager.getCurrentUserContext();
        Lm.markTrafficCodeWanted(), Lm.playerHasRank("admin") || Pm.gameBridge.send("setRequestedReview", null), Pm.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: Hm,
          discordContext: mm instanceof Sm.f ? mm.getSerialisableParams() : null
        });
        const Fm = Om.g.playInputAt();
        (0, PH.h)(null !== Fm && void 0 !== Fm ? Fm : performance.now()), dm.fromTap = null !== Fm, dm.mark("phase_join_started");
        const hm = await async function(mm, Hm, Um, dm, xm, Dm, Bm) {
          try {
            await (0, tH.i)(Am.reqLibsLoadedPromise, CH, "Required libraries timed out")
          } catch (Pm) {
            const mm = Pm instanceof tH.g ? `Required libraries still loading after ${CH/1e3} s: ${(0,Am.requiredLibsPending)().join(", ")}` : Pm.toString();
            return pm.e.errorWithCode(mm, lm.n.LOAD_REQUIRED_LIBS, {
              error: Pm,
              severity: "medium"
            })
          }
          return sm.l.Oh("matchmakeAndPlayStepCompleted", {
            step: lm.n.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), Bm.mark("phase_libs"), (0, Am.matchmakeAndPlayMaybeUnloaded)(mm, Hm, Um, dm, xm, Dm, Bm)
        }(mm, Hm, Um, Lm, Bm, Dm, dm), bm = hm.isError() ? hm.asError() : null;
        if (Bm.aborted) return bm && (0, hH.f)(hm), Pm.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== bm && void 0 !== bm && bm.debugResult.Pm) return console.log("Join cancelled:", bm.message), null;
        if (bm) return hm;
        const {
          gameNameWithVariation: am,
          lobbyName: km
        } = hm.getValue();
        return ZH(), (0, NH.vb)().setGameViewShown(!0), Lm.recordJoin(am, km), (0, gm.h)(am), (0, cm.W)(), hm
      }
      return Dm && (0, xm.j)("updateRejoin"), (0, bH.l)((async xm => {
        dm.mark("phase_prepared");
        const Am = Nm.i.waitOnCheckFromPlay();
        try {
          var Lm;
          let dm = mm,
            Am = await Bm(dm, Hm, Um, xm);
          for (let mm = 0; Dm && mm < lH.i; mm++) {
            if (zH(Am)) {
              if ("string" !== typeof dm || !(0, ym.C)(dm)) break;
              mm = lH.i - 1, (0, IH.o)(xm)
            }
            if (!oH(Am) || !await (0, lH.K)((0, lH.q)(mm), xm)) break;
            dm = (0, lH.u)(dm, mm + 1, "string" === typeof dm && (0, ym.C)(dm)), Am = await Bm(dm, Hm, Um, xm)
          }
          return null !== (Lm = Am) && void 0 !== Lm && Lm.isError() && (0, hH.f)(Am), Am
        } catch (Fm) {
          if ((0, FH.reportClientError)("matchmake_failed", Fm, "unexpected"), Pm.gameBridge.send("leaveGame", {
              reloadPath: xm.aborted ? null : "/"
            }), xm.aborted) return null;
          throw Fm
        } finally {
          Am()
        }
      }), (async mm => {
        var Um;
        if (Dm) return;
        const dm = (0, cm.L)();
        null !== dm && (await dm, mm.aborted) || (null !== (Um = em.b[Hm]) && void 0 !== Um && Um.playAdBeforeMatchmaking ? (Om.g.skipPlayWait(), await new Promise((mm => {
          (0, cm.ob)((() => {
            mm(!0)
          }), "video_start")
        }))) : (0, cm.ob)((() => {}), "video_start"))
      }))
    }

    function uH() {
      const {
        t: mm
      } = (0, hm.I)(), Hm = (0, Lm.useNavigatePreserveSearch)(), Um = (0, dm.q)(), Rm = (0, dm.A)(), Nm = (0, Dm.useRef)({
        t: mm,
        navigate: Hm
      });
      Nm.current = {
        t: mm,
        navigate: Hm
      };
      const tm = (0, Dm.useRef)("");
      tm.current = Um.pathname + Um.search;
      const {
        gameState: um,
        clientEscMenuOptions: Sm
      } = (0, xm.l)(["gameState", "clientEscMenuOptions"]), gm = (0, Dm.useRef)(null), Em = (0, Dm.useRef)(!1), Vm = (0, Dm.useRef)(!1), [Gm, wm] = (0, Dm.useState)(0);
      (0, Bm.e)(NH.c, (() => {
        Vm.current = !0, wm((mm => mm + 1))
      })), (0, Dm.useEffect)((() => () => {
        sm.l.Oh("leftPlayPage")
      }), []), (0, bH.p)(), (0, bH.q)(), (0, Dm.useEffect)((() => {
        let mm = !0;
        return (0, Wm.loadWasmPlay)().then((Hm => {
          mm && dH(Hm)
        })).catch((() => {})), () => {
          var Hm;
          mm = !1, HH.wanted = !1, null === (Hm = UH) || void 0 === Hm || Hm.setGamePackConfirm(null), UH = null
        }
      }), []), (0, Dm.useEffect)((() => {
        var mm, Hm, dm, Dm;
        const Bm = Vm.current;
        Vm.current = !1;
        const {
          t: hm,
          navigate: Xm
        } = Nm.current, jm = (0, xH.o)(Rm, Um.search);
        if (Rm.lobbyName && !new URLSearchParams(Um.search).has("lobby")) return void Xm(jH(jm.gameNameWithVariation, jm.lobbyName, jm.review), {
          replace: !0
        });
        let Zm = Promise.resolve({
          next: "matchmake"
        });
        const um = (0, xH.e)(Um.pathname, jm.lobbyName, xm.d.get("discordContext"));
        if (Um.pathname === xH.b) {
          if (null === um) return void Xm("/")
        } else if (!jm.gameNameWithVariation || !(0, ym.B)(jm.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${jm.gameNameWithVariation}`), void Xm(-1);
        const Sm = gm.current;
        if (!Bm && null !== Sm && jm.gameNameWithVariation === Sm.gameNameWithVariation && jm.lobbyName === Sm.lobbyName) return;
        if (Pm.gameBridge.latest("connectedGame").replay) return void(0, bH.i)(null);
        if ("releaseCountdown" === (null === (mm = (0, Jm.g)(jm.gameNameWithVariation)) || void 0 === mm ? void 0 : mm.type)) return console.error(`Game hasn't been released yet: ${jm.gameNameWithVariation}`), void Xm(-1);
        let Gm = !1;
        const wm = Um.pathname + Um.search,
          Ym = () => !Gm && tm.current === wm;
        null !== um ? Zm = nH(um, Ym) : (0, Qm.isDiscordClient)() && (0, xH.h)(jm.lobbyName) && (Zm = (0, xH.k)(jm.lobbyName, {
          getActivitySdk: () => cm.bloxdSdkManager.discordActivity(),
          getUserContext: () => Im.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: AH.d,
          activityDiscordContextByLoggingInAgain: async () => Ym() ? await (0, DH.d)() : null
        }).then((mm => function(mm, Hm) {
          switch (mm.next) {
            case "joinWithContext":
              return nH(mm.discordContext, Hm);
            case "discordLogin":
            case "home":
              return {
                next: mm.next
              };
            case "joinByName":
              return {
                next: "matchmake"
              }
          }
        }(mm, Ym)), (() => ({
          next: "matchmake"
        }))));
        const im = Em.current;
        Em.current = !1, (0, cm.T)(), Pm.gameBridge.send("setRequestedReview", null !== (Hm = jm.review) && void 0 !== Hm ? Hm : null), xm.d.set({
          gameState: "loadingScreen"
        });
        const mH = function() {
            HH.wanted = !1;
            const mm = {
              wanted: !0
            };
            return HH = mm, () => mm.wanted
          }(),
          UH = new LH.c,
          FH = jm.gameNameWithVariation,
          hH = void 0 !== FH && (0, rm.i)(FH);
        let lH = Promise.resolve();
        if (FH) {
          const mm = Promise.all([(0, Wm.loadWasmPlay)(), Im.userContextManager.getCurrentUserContext()]).then((mm => {
            let [Hm, Um] = mm;
            if (UH.mark("phase_pack_begin"), mH()) return (0, pH.f)(), dH(Hm), Hm.packForGame(FH, Um, mH)
          })).catch((mm => {
            console.error("Failed to check for custom texture pack", mm)
          })).then((() => {
            UH.mark("phase_pack")
          }));
          lH = mm;
          const Hm = hH ? mm : (0, Wm.loadWasmPlay)().catch((() => {})),
            Um = Zm;
          Zm = Hm.then((() => Um))
        }(0, pH.i)(lH);
        const IH = {
          game: jm.gameNameWithVariation,
          custom: hH,
          lobbyName: null !== (dm = jm.lobbyName) && void 0 !== dm ? dm : null,
          direct: null !== jm.directJoinVmUrl && void 0 !== jm.directJoinVmUrl,
          discord: null !== um || (0, xH.h)(jm.lobbyName),
          adBeforeMatchmaking: void 0 !== FH && !0 === (null === (Dm = em.b[FH]) || void 0 === Dm ? void 0 : Dm.playAdBeforeMatchmaking),
          afterAnother: null !== gm.current || (0, bH.c)()
        };
        (0, aH.j)(null), (0, kH.e)();
        const NH = void 0 === (MH = IH).game || MH.custom || MH.direct || MH.discord || MH.adBeforeMatchmaking || MH.afterAnother ? null : () => {
          (0, PH.f)(function() {
            var mm;
            return null !== (mm = Om.g.playInputAt()) && void 0 !== mm ? mm : performance.now()
          }()),
          function(mm, Hm, Um, dm) {
            const xm = (0, aH.h)();
            Am.matchmakingLibrariesPromise.then((mm => {
              mm.loadGameAheadOfCode(Hm, dm)
            })).catch((() => {})), (0, aH.j)({
              key: (0, aH.f)(mm, Hm),
              settled: Promise.all([Am.matchmakingLibrariesPromise, Im.userContextManager.getCurrentUserContext()]).then((dm => {
                let [Am, Dm] = dm;
                if ((0, aH.h)() !== xm) throw new RH;
                return Um.mark("phase_ahead_sent"), Am.matchmakeForAhead(mm, Hm, Dm).then((mm => (Um.markAnswer("ahead", mm), mm)))
              })).catch((mm => ({
                result: mm instanceof RH ? pm.e.errorWithCode(mm.message, lm.n.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  Pm: !0
                }) : pm.e.errorWithCode(String(mm), lm.n.REQUEST_TO_MATCHMAKING, {
                  error: mm,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(IH.lobbyName, IH.game, UH, Ym)
        };
        var MH;
        const KH = null !== gm.current;
        gm.current = null, (0, bH.i)(null);
        const QH = () => {
          im || Pm.gameBridge.latest("connectedGame").review ? (0, Lm.navigateToHomePage)() : (Em.current = KH, Xm(-1))
        };
        return (0, aH.d)(Zm, NH, (mm => {
          let {
            next: Hm,
            discordContext: Um
          } = mm;
          Ym() && (UH.mark("phase_gate"), "matchmake" === Hm ? JH(null !== Um && void 0 !== Um ? Um : jm.lobbyName, Um ? "classic" : jm.gameNameWithVariation, jm.directJoinVmUrl, UH).then((mm => {
            if (null !== mm && Ym())
              if (mm.isError()) {
                var Hm, Um;
                const dm = mm.asError(),
                  Am = null !== (Hm = dm.debugResult.severity) && void 0 !== Hm ? Hm : "high";
                if (sm.l.Oh("joinFailed", {
                    step: null !== (Um = dm.code) && void 0 !== Um ? Um : null,
                    severity: Am
                  }), (0, sH.b)(dm.debugResult.error)) return void sH.e.reload();
                if (dm.code === lm.n.SHADER_PACK) return void(0, BH.b)(dm.message, Xm);
                const Dm = xm.d.get("gameEntrySource"),
                  Bm = (0, Tm.i)(),
                  Lm = dm.code === lm.n.INITIALISE_WEBGL ? (0, nm.c)() : null,
                  {
                    error: Rm
                  } = dm.debugResult;
                let Im;
                if ((0, km.e)(hm, dm)) Im = Promise.resolve(!1);
                else if (null !== Lm) Im = (0, nm.f)(Lm);
                else if (Rm instanceof zm.p) Im = (0, om.d)(Rm);
                else {
                  let mm;
                  switch (Am) {
                    case "low":
                      mm = "face-diagonal-mouth";
                      break;
                    case "medium":
                      mm = "face-worried";
                      break;
                    case "high":
                      mm = "face-dizzy"
                  }
                  const Hm = Rm instanceof tH.g;
                  let Um = (0, bm.c)(dm.message);
                  Hm ? Um = hm("general:gameFilesStalled") : dm.debugResult.gameServerUnreachable ? Um = hm((0, Km.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, am.d)(dm.debugResult.joinFailure) && (Um = hm((0, am.j)()));
                  Im = Fm.NotificationProvider.showPromptPopup({
                    icon: mm,
                    title: lm.R[dm.code],
                    subtitle: (0, fm.jsxs)(fm.Fragment, {
                      children: [Um, Rm instanceof Error && !Hm && (0, fm.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, fm.jsx)(Cm.b, {
                          errorString: Rm.stack
                        })
                      })]
                    }),
                    confirmText: hm("general:tryAgain"),
                    cancelText: hm("general:cancel")
                  }).getResult().then((mm => !0 === mm))
                }
                Im.then((mm => {
                  if (mm) {
                    (0, xm.j)(Dm);
                    const mm = jH(jm.gameNameWithVariation, jm.lobbyName, jm.review, Bm);
                    "low" === Am ? Xm(mm) : (0, Mm.reloadBloxd)(mm)
                  }
                })), Pm.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), QH()
              } else {
                const {
                  gameNameWithVariation: Hm,
                  lobbyName: Um
                } = mm.getValue();
                gm.current = {
                  gameNameWithVariation: Hm,
                  lobbyName: Um
                };
                const dm = jH(Hm, Um, jm.review);
                Xm(dm, {
                  replace: !0
                })
              }
          })).catch((mm => {
            if (!Ym()) return;
            sm.l.Oh("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const Hm = (0, Tm.i)();
            Fm.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, fm.jsxs)(fm.Fragment, {
                children: [hm("homePage:pleaseCopyError"), (0, fm.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, fm.jsx)(Cm.b, {
                    errorString: mm.stack
                  })
                })]
              }),
              confirmText: hm("general:tryAgain"),
              cancelText: hm("general:cancel")
            }).getResult().then((mm => {
              !0 === mm && (0, Mm.reloadBloxd)(jH(jm.gameNameWithVariation, jm.lobbyName, jm.review, Hm))
            })), QH()
          })) : "discordLogin" === Hm ? ((0, qm.c)(), (0, Lm.navigateToHomePage)()) : "home" === Hm ? (0, Lm.navigateToHomePage)() : Xm(-1))
        }), Ym), () => {
          Gm = !0
        }
      }), [Rm, Um.search, Um.pathname, Gm]), (0, Dm.useEffect)((() => {
        const mm = "inGame" === um && (0, Zm.h)();
        Sm.disableFullscreen && (0, Xm.i)() ? (0, Xm.m)() : Sm.disableFullscreen || !(0, Xm.l)() || mm || (0, Xm.w)({
          automatic: !0
        })
      }), [um, Sm]), (0, Dm.useEffect)((() => {
        if ("inGame" === um && !Sm.disableFullscreen && !(0, Km.isMobile)()) return jm()
      }), [um, Sm.disableFullscreen]), (0, Dm.useEffect)((() => {
        "inGame" === um && ZH()
      }), [um, Sm]), (0, Dm.useEffect)((() => {
        if ("inGame" !== um) return;
        const mm = (0, MH.x)(ZH),
          Hm = (0, sm.p)("appManagerUpdated|isTouchScreen", ZH),
          Um = ((0, MH.s)() && XH(), (0, MH.x)((mm => {
            mm && XH()
          })));
        return () => {
          mm(), Hm(), Um()
        }
      }), [um]);
      const Ym = function(mm) {
          const Hm = (0, xm.i)(mm),
            [Um, dm] = (0, Dm.useState)(0),
            [Am, Pm] = (0, Dm.useState)(!1);
          (0, Bm.e)("gameJoined", (() => {
            (0, xm.i)(xm.d.get("gameState")) && (dm((mm => mm + 1)), Pm(!0))
          })), (0, Dm.useEffect)((() => {
            Hm || Pm(!1)
          }), [Hm]);
          const Lm = "inGame" === mm;
          return {
            mounted: Lm || Hm && Am,
            shown: Lm,
            key: Um
          }
        }(um),
        im = function() {
          const [, mm] = (0, Dm.useState)(0);
          return (0, Dm.useEffect)((() => {
            if (void 0 !== Am.JoinWaitPrewarm) return;
            let Hm = !0;
            return Am.inGameUiLibrariesPromise.then((() => {
              Hm && mm((mm => mm + 1))
            }), (() => {})), () => {
              Hm = !1
            }
          }), []), Am.JoinWaitPrewarm
        }();
      return (0, fm.jsxs)(fm.Fragment, {
        children: [(0, xm.i)(um) && void 0 !== im && (0, fm.jsx)(im, {}), Ym.mounted && (0, fm.jsx)(Am.InGameUi, {
          shown: Ym.shown
        }, Ym.key)]
      })
    }
  },
  13836: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => lm,
      i: () => Im
    });
    var dm = Um(454),
      xm = Um(911),
      Am = Um(144),
      Dm = Um(1299),
      Bm = Um(780),
      Pm = Um(2704),
      Lm = Um(3255),
      Fm = Um(1988),
      hm = Um(1814),
      bm = Um(1385),
      am = Um(13827),
      km = Um(1997),
      Rm = Um(2028);

    function lm(mm, Hm) {
      const Um = !0 === Hm.debugResult.gameRefused,
        Am = Um || Hm.code === dm.n.REQUEST_TO_MATCHMAKING ? (0, am.l)(Hm.message) : null;
      if (null !== Am) return Mm(mm, mm((0, am.q)(Am)), mm(am.m[Am])), !0;
      if (Um) return async function(mm) {
        const {
          gameNameWithVariation: Hm,
          lobbyName: Um,
          shownLobbyName: dm
        } = Pm.gameBridge.latest("connectedGame"), xm = "classic" === Hm && (0, Bm.x)(Um) ? dm : await (0, Lm.e)(mm, Hm, Um);
        return "" !== xm ? mm("general:cantJoinGame", {
          game: xm
        }) : mm("general:cantJoinThisGame")
      }(mm).then((Um => {
        Mm(mm, Um, Hm.message)
      })), !0;
      const {
        joinFailure: Dm
      } = Hm.debugResult, Fm = "refused" === (null === Dm || void 0 === Dm ? void 0 : Dm.at) ? Dm.code : null;
      return Fm === xm.d.reviewLobbyEmpty.code ? (Mm(mm, mm("general:cantJoinThisGame"), xm.d.reviewLobbyEmpty.text), !0) : Fm === xm.d.schematicNotPublished.code ? (async function(mm, Hm) {
        const Um = Nm(),
          dm = await pm(Um);
        if (null === dm || dm.gamePublished || !await async function(mm) {
            const Hm = await bm.userContextManager.getCurrentUserContext();
            return !Hm.playerHasRank("developer") || Hm.getPlayerName() === mm.owner.name
          }(dm)) return void Mm(mm, mm("general:cantJoinThisGame"), Hm);
        await sm(mm, "rocket-launch", mm("studio:gameNotPublishedTitle", {
          game: dm.name
        }), mm("studio:publishInStudio"), Um)
      }(mm, Hm.message), !0) : (Fm === xm.d.schematicBanned.code || Fm === xm.d.customGameTakenDown.code) && (pm(Nm()).then((Hm => {
        Im(mm, Hm)
      })), !0)
    }

    function Im(mm, Hm) {
      !0 !== (null === Hm || void 0 === Hm ? void 0 : Hm.takenDown) ? Mm(mm, mm("general:cantJoinThisGame"), xm.d.customGameTakenDown.text) : sm(mm, "lock", mm("studio:gameTakenDownTitle", {
        game: Hm.name
      }), mm("studio:viewInStudio"), Hm.schematicId)
    }

    function Nm() {
      return (0, Am.r)(Pm.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function sm(mm, Hm, Um, dm, xm) {
      !0 === await hm.NotificationProvider.showPromptPopup({
        icon: Hm,
        title: Um,
        confirmText: dm,
        cancelText: mm("general:cancel")
      }).getResult() && (0, km.navigatePreserveSearch)((0, Rm.x)((0, Dm.e)(xm), "manage"))
    }
    async function pm(mm) {
      try {
        return await Fm.d.getGame(await bm.userContextManager.getCurrentUserContext(), mm, !0)
      } catch (Hm) {
        return (0, Fm.g)(Hm) || console.error(`Failed to get game ${mm}`, Hm), null
      }
    }

    function Mm(mm, Hm, Um) {
      hm.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Hm,
        subtitle: Um,
        confirmText: mm("general:ok"),
        cancelText: ""
      })
    }
  },
  10877: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Rm,
      e: () => km,
      i: () => am,
      m: () => hm,
      q: () => bm
    });
    var dm = Um(10888),
      xm = Um(454),
      Am = Um(1988),
      Dm = Um(106),
      Bm = Um(1385),
      Pm = Um(10885);
    const Lm = "~potg",
      Fm = "~start";

    function hm(mm, Hm) {
      const {
        from: Um,
        followEntityId: xm
      } = Hm, Am = null !== xm && dm.d.test(xm) ? `~${xm}` : "";
      return "start" === Um ? "" === Am ? mm : `${mm}${Fm}${Am}` : `${mm}${Lm}${Am}`
    }

    function bm() {
      const mm = Dm.currentUrl.getSearchParam(Dm.MATCH_REPLAY_PARAM);
      return null === mm ? null : (Dm.currentUrl.removeSearchParam(Dm.MATCH_REPLAY_PARAM), function(mm) {
        const Hm = mm.includes(Fm),
          Um = Hm ? Fm : Lm,
          xm = mm.indexOf(Um),
          Am = xm < 0 ? mm : mm.slice(0, xm);
        if (!(0, dm.m)(Am)) return null;
        if (xm < 0) return {
          key: Am,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const Dm = mm.slice(xm + Um.length);
        return "" === Dm || Dm.startsWith("~") ? {
          key: Am,
          start: {
            from: Hm ? "start" : "playOfTheGame",
            followEntityId: dm.d.test(Dm.slice(1)) ? Dm.slice(1) : null
          }
        } : null
      }(mm))
    }

    function am() {
      return Dm.currentUrl.getSearchParam(Dm.MATCH_REPLAY_PARAM)
    }

    function km(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : am();
      if (null === Hm) return mm;
      const Um = new URL(mm, window.location.origin);
      return Um.searchParams.set(Dm.MATCH_REPLAY_PARAM, Hm), Um.pathname + Um.search + Um.hash
    }
    async function Rm(mm) {
      (0, Pm.j)(Pm.c.matchDownloading);
      try {
        return {
          bytes: await Am.d.getMatchReplay(await Bm.userContextManager.getCurrentUserContext(), mm),
          source: {
            fileName: mm.slice(mm.lastIndexOf("/") + 1),
            matchKey: mm
          }
        }
      } catch (Hm) {
        const mm = Hm instanceof xm.b && 435 === Hm.httpCode && (0, dm.i)(Hm.responseBody) ? Pm.c.matchNotKept : Pm.c.matchDownloadFailed;
        throw new Error(mm.text, {
          cause: Hm
        })
      } finally {
        (0, Pm.g)(Pm.c.matchDownloading)
      }
    }
  },
  10885: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm,
      g: () => Lm,
      j: () => Fm,
      l: () => Pm
    });
    var dm = Um(17);
    const xm = 1500,
      Am = 1e3,
      Dm = {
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
      Bm = new Set(Object.values(Dm).filter((mm => "Error" === mm.type)).map((mm => mm.text)));

    function Pm(mm) {
      return mm instanceof Error && Bm.has(mm.message) ? mm.message : void 0
    }

    function Lm(mm) {
      dm.l.Oh("hideBottomMessage", mm.text)
    }

    function Fm(mm) {
      var Hm;
      const Um = null !== (Hm = mm.timeoutMs) && void 0 !== Hm ? Hm : "Error" === mm.type ? xm : Am;
      dm.l.Oh("showBottomMessage", {
        message: mm.text,
        timeoutLength: Um,
        type: mm.type
      })
    }
  },
  13869: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Pm,
      c: () => Dm,
      f: () => Bm,
      i: () => Am
    });
    let dm = Promise.resolve(),
      xm = !1;

    function Am(mm) {
      dm = mm, xm = !1;
      const Hm = () => {
        dm === mm && (xm = !1)
      };
      mm.then(Hm, Hm)
    }

    function Dm() {
      return dm
    }

    function Bm() {
      xm = !0
    }

    function Pm() {
      return xm
    }
  },
  13827: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      d: () => Pm,
      h: () => Dm,
      j: () => Fm,
      l: () => hm,
      m: () => am,
      q: () => bm
    });
    var dm = Um(911),
      xm = Um(8729);

    function Am(mm) {
      return Dm(mm) === dm.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function Dm(mm) {
      return "object" === typeof mm && null !== mm ? mm.code : void 0
    }
    const Bm = new Set([dm.d.failedConnectionArgs.code, dm.d.failedConnectionArgs2.code, dm.d.failedConnectionArgs4.code, dm.d.failedConnectionArgs5.code]);

    function Pm(mm) {
      return "refused" === (null === mm || void 0 === mm ? void 0 : mm.at) && Bm.has(mm.code)
    }
    let Lm = 0;

    function Fm() {
      return Lm++, 1 === Lm ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function hm(mm) {
      var Hm;
      return null !== (Hm = Object.keys(xm.d).find((Hm => xm.d[Hm] === mm))) && void 0 !== Hm ? Hm : null
    }

    function bm(mm) {
      return "notWhitelisted" === mm ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const am = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13878: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm
    });
    var dm = Um(14),
      xm = Um(1131),
      Am = Um(92);

    function Dm() {
      const mm = dm.d.get("clientEscMenuOptions");
      return dm.d.get("isTouchScreen") || (0, Am.isMobile)() ? (0, xm.v)(mm) : mm.mouseSensitivity
    }
  },
  13820: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Lm,
      c: () => Pm
    });
    var dm = Um(151);

    function xm(mm) {
      if (!mm.startsWith("{")) return mm;
      let Hm;
      try {
        Hm = JSON.parse(mm)
      } catch {
        return mm
      }
      return function(mm) {
        if (null === (0, dm.id)(mm)) return !1;
        const {
          params: Hm
        } = mm;
        return void 0 === Hm || "object" === typeof Hm && null !== Hm && Object.values(Hm).every((mm => "string" === typeof mm))
      }(Hm) ? Hm : mm
    }
    var Am = Um(1471),
      Dm = Um(1511);

    function Bm(mm) {
      return (0, Am.F)(Dm.f.get().getCurrentLanguageCode(), mm.translationKey, mm.params)
    }

    function Pm(mm) {
      const Hm = xm(mm);
      return "string" === typeof Hm ? Hm : Bm(Hm)
    }

    function Lm(mm) {
      const Hm = xm(mm);
      return "string" === typeof Hm ? Hm : Bm({
        translationKey: "moderation:kicked",
        params: {
          reason: Bm(Hm)
        }
      })
    }
  },
  10888: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Fm,
      h: () => Dm,
      i: () => xm,
      m: () => bm
    });
    const dm = {
      reason: "matchNotKept"
    };

    function xm(mm) {
      return "object" === typeof mm && null !== mm && mm.reason === dm.reason
    }
    const Am = "replays/m/",
      Dm = 7776e6,
      Bm = "A-Za-z0-9_",
      Pm = new RegExp(`^${Am.replace(/\//g,"\\/")}\\d{8}\\/[${Bm}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Lm(mm) {
      return "string" === typeof mm && Pm.test(mm)
    }
    const Fm = /^[0-9A-Za-z_-]{1,24}$/;
    const hm = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Pm.source})|(${hm.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function bm(mm) {
      return Lm(mm) || function(mm) {
        return "string" === typeof mm && hm.test(mm)
      }(mm)
    }
  },
  8729: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Rm,
      C: () => Am,
      D: () => Bm,
      G: () => Lm,
      d: () => Dm,
      e: () => xm,
      i: () => hm,
      k: () => bm,
      m: () => lm,
      q: () => Pm,
      s: () => dm,
      v: () => am,
      x: () => km
    });
    const dm = ["public", "unlisted", "private"],
      xm = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      Am = 20,
      Dm = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      Bm = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Pm = ["default", "customSchematic"],
      Lm = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Fm = ["survival", "peaceful", "creative"],
      hm = ["default", "flat", "twoDimensions", "skyGrid"],
      bm = ["dayNight", "fallDamage", "survivalGuns"],
      am = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function km(mm) {
      return Fm.includes(mm)
    }

    function Rm(mm) {
      return hm.includes(mm)
    }
    const lm = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);