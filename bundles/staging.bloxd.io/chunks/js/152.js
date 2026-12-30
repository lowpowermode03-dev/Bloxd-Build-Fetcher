export const id = 152;
export const ids = [151, 152];
export const modules = {
  13710: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => hx
    });
    var am = Qm(2014),
      Xm = Qm(16),
      Om = Qm(7869),
      nm = Qm(54),
      gm = Qm(1920);
    var Ym = Qm(2695),
      cm = Qm(2007),
      Km = Qm(1805),
      ym = Qm(1469),
      em = Qm(13719),
      Fm = Qm(13721),
      bm = Qm(13725),
      Vm = Qm(3216),
      Dm = Qm(433),
      um = Qm(1397),
      Pm = Qm(1460),
      tm = Qm(23),
      Jm = Qm(1497),
      Am = Qm(2403),
      Zm = Qm(89),
      km = Qm(822),
      om = Qm(3032),
      Sm = Qm(1733),
      Tm = Qm(1910),
      rm = Qm(6767);

    function dm() {
      (0, Tm.g)();
      const mm = () => {
          setTimeout(Tm.u, 0)
        },
        xm = xm => {
          (function(mm) {
            return !/^F\d+$/.test(mm.key) && (0, rm.e)(mm)
          })(xm) && mm()
        };
      return window.addEventListener("click", mm), window.addEventListener("keydown", xm), () => {
        window.removeEventListener("click", mm), window.removeEventListener("keydown", xm)
      }
    }
    var sm = Qm(7087),
      Gm = Qm(7647),
      fm = Qm(7460),
      hm = Qm(7365),
      Um = Qm(6919),
      Nm = Qm(3233),
      wm = Qm(104),
      Im = Qm(10860),
      Em = Qm(110),
      Bm = Qm(720),
      pm = Qm(127),
      lm = Qm(7392),
      Mm = Qm(715),
      im = Qm(1994),
      Wm = Qm(1807),
      jm = Qm(13729),
      qm = Qm(6705),
      zm = Qm(1375);

    function Lm() {
      (0, nm.useEffect)((() => {
        qm.h.skipPlayWait()
      }), [])
    }

    function Cm(mm) {
      let {
        onApply: xm,
        onSkip: Qm
      } = mm;
      const {
        t: am
      } = (0, ym.A)();
      return Lm(), (0, zm.jsx)(Wm.j, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, zm.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [am("customTexturePack:downloadPrompt"), (0, zm.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: am("customTexturePack:authorWarning")
          }), (0, zm.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: am("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: xm
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Qm
        }
      })
    }

    function Rm(mm) {
      let {
        onRetry: xm,
        onSkip: Qm
      } = mm;
      return Lm(), (0, zm.jsx)(Wm.j, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: xm
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Qm
        }
      })
    }
    async function Hm(mm, xm) {
      let Qm = !1;
      const am = Km.NotificationProvider.showCustomPopup({
          body: xm => mm((() => {
            Qm = !0, xm()
          }), xm),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        Xm = () => {
          am.tearDownNotification()
        };
      return null === xm || void 0 === xm || xm.addEventListener("abort", Xm, {
        once: !0
      }), await am.getResult(), null === xm || void 0 === xm || xm.removeEventListener("abort", Xm), Qm && !(null !== xm && void 0 !== xm && xm.aborted)
    }

    function mx() {
      return Hm(((mm, xm) => (0, zm.jsx)(Cm, {
        onApply: mm,
        onSkip: xm
      })))
    }
    mx.failed = (mm, xm) => {
      return (0, im.c)(xm) ? Promise.resolve(!1) : Hm(((mm, xm) => (0, zm.jsx)(Rm, {
        onRetry: mm,
        onSkip: xm
      })), Qm);
      var Qm
    };
    let xx = {
      wanted: !1
    };
    let Qx = null;
    let ax = null;

    function Xx(mm) {
      mm.setGamePackConfirm(mx), ax = mm
    }
    var Ox = Qm(1178),
      nx = Qm(2607),
      gx = Qm(2590),
      Yx = Qm(7352),
      vx = Qm(2507),
      cx = Qm(2545),
      Kx = Qm(13733),
      yx = Qm(2469),
      ex = Qm(13736),
      Fx = Qm(3129),
      bx = Qm(13740),
      Vx = Qm(7120);
    class Dx extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var ux = Qm(7988),
      Px = Qm(13742),
      tx = Qm(1588),
      Jx = Qm(2397),
      Ax = Qm(13751),
      Zx = Qm(1131),
      kx = Qm(13756),
      ox = Qm(1123);

    function Sx(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Im.k)();
      const Xm = (0, Im.h)((0, wm.d)(mm, xm), am);
      return void 0 === Qm ? Xm : (0, wm.s)(Xm, Qm)
    }

    function Tx() {
      Ym.gameBridge.send("setLookSensitivity", (0, kx.c)())
    }
    const rx = 45e3;

    function dx(mm, xm) {
      return Vm.b.setupDiscordLobby(mm, "classic").then((() => ({
        next: "matchmake",
        discordContext: mm
      }))).catch((async mm => {
        if (console.error("Failed to setup discord lobby", mm), null !== Xm.e.get("discordContext") || !xm()) return {
          next: "back"
        };
        const Qm = await (0, gx.c)();
        return null === Qm ? {
          next: "home"
        } : dx(Qm, xm)
      }))
    }

    function sx(mm) {
      if (null === mm || void 0 === mm || !mm.isError()) return !1;
      const xm = mm.asError();
      return xm.code === Dm.k.REQUEST_TO_MATCHMAKING && !(0, Jx.d)(xm.debugResult.error)
    }

    function Gx(mm) {
      return !0 === (null === mm || void 0 === mm ? void 0 : mm.isError()) && !0 === mm.asError().debugResult.serverWaitEnded
    }
    async function fx(mm, xm, Qm, am) {
      const nm = (0, ux.K)(xm);
      async function gm(mm, xm, Qm, gm) {
        if (gm.aborted) return null;
        null === Xm.e.get("gameEntrySource") && (0, Xm.o)("directPlayUrl"), (0, jm.loadWasmPlay)().catch((() => {})), Xm.e.set({
          gameState: "findingLobby"
        }), tm.k.LK("loadingScreenState", "loadingPage:findingLobby");
        const cm = await um.userContextManager.getCurrentUserContext();
        cm.markTrafficCodeWanted(), cm.playerHasRank("admin") || Ym.gameBridge.send("setRequestedReview", null), Ym.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: xm,
          discordContext: mm instanceof Bm.f ? mm.getSerialisableParams() : null
        });
        const Km = qm.h.playInputAt();
        (0, vx.g)(null !== Km && void 0 !== Km ? Km : performance.now()), am.fromTap = null !== Km, am.mark("phase_join_started");
        const ym = await async function(mm, xm, Qm, am, Xm, nm, gm) {
          try {
            await (0, ox.m)(Om.reqLibsLoadedPromise, rx, "Required libraries timed out")
          } catch (Ym) {
            const mm = Ym instanceof ox.i ? `Required libraries still loading after ${rx/1e3} s: ${(0,Om.requiredLibsPending)().join(", ")}` : Ym.toString();
            return Jm.b.errorWithCode(mm, Dm.k.LOAD_REQUIRED_LIBS, {
              error: Ym,
              severity: "medium"
            })
          }
          return tm.k.LK("matchmakeAndPlayStepCompleted", {
            step: Dm.k.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), gm.mark("phase_libs"), (0, Om.matchmakeAndPlayMaybeUnloaded)(mm, xm, Qm, am, Xm, nm, gm)
        }(mm, xm, Qm, cm, gm, nm, am), em = ym.isError() ? ym.asError() : null;
        if (gm.aborted) return em && (0, ex.h)(ym), Ym.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== em && void 0 !== em && em.debugResult.bQ) return console.log("Join cancelled:", em.message), null;
        if (em) return ym;
        const {
          gameNameWithVariation: Fm,
          lobbyName: bm
        } = ym.getValue();
        return Tx(), (0, tx.vb)().setGameViewShown(!0), cm.recordJoin(Fm, bm), (0, lm.f)(Fm), (0, Sm.Z)(), ym
      }
      return nm && (0, Xm.o)("updateRejoin"), (0, Fx.m)((async Xm => {
        am.mark("phase_prepared");
        const Om = Pm.m.waitOnCheckFromPlay();
        try {
          var cm;
          let am = mm,
            Om = await gm(am, xm, Qm, Xm);
          for (let mm = 0; nm && mm < ux.j; mm++) {
            if (Gx(Om)) {
              if ("string" !== typeof am || !(0, Mm.w)(am)) break;
              mm = ux.j - 1, (0, Px.k)(Xm)
            }
            if (!sx(Om) || !await (0, ux.L)((0, ux.q)(mm), Xm)) break;
            am = (0, ux.t)(am, mm + 1, "string" === typeof am && (0, Mm.w)(am)), Om = await gm(am, xm, Qm, Xm)
          }
          return null !== (cm = Om) && void 0 !== cm && cm.isError() && (0, ex.h)(Om), Om
        } catch (Km) {
          if ((0, yx.reportClientError)("matchmake_failed", Km, "unexpected"), Ym.gameBridge.send("leaveGame", {
              reloadPath: Xm.aborted ? null : "/"
            }), Xm.aborted) return null;
          throw Km
        } finally {
          Om()
        }
      }), (async mm => {
        var Qm;
        if ((0, cx.k)(), nm) return void(0, cx.g)("rejoin");
        const am = (0, Sm.L)();
        null !== am && (await am, mm.aborted) || (null !== (Qm = Em.c[xm]) && void 0 !== Qm && Qm.playAdBeforeMatchmaking ? (qm.h.skipPlayWait(), await new Promise((mm => {
          (0, Sm.kb)((() => {
            mm(!0)
          }), "video_start", !0, cx.f)
        }))) : (0, Sm.kb)((() => {}), "video_start", !0, cx.g))
      }))
    }

    function hx() {
      const {
        t: mm
      } = (0, ym.A)(), xm = (0, cm.useNavigatePreserveSearch)(), Qm = (0, am.s)(), Vm = (0, am.C)(), Pm = (0, nm.useRef)({
        t: mm,
        navigate: xm
      });
      Pm.current = {
        t: mm,
        navigate: xm
      };
      const rm = (0, nm.useRef)("");
      rm.current = Qm.pathname + Qm.search;
      const {
        gameState: wm,
        clientEscMenuOptions: Bm
      } = (0, Xm.s)(["gameState", "clientEscMenuOptions"]), lm = (0, nm.useRef)(null), im = (0, nm.useRef)(!1), Wm = (0, nm.useRef)(!1), [Lm, Cm] = (0, nm.useState)(0);
      (0, gm.d)(tx.d, (() => {
        Wm.current = !0, Cm((mm => mm + 1))
      })), (0, nm.useEffect)((() => () => {
        tm.k.LK("leftPlayPage")
      }), []), (0, Fx.p)(), (0, Fx.t)(), (0, nm.useEffect)((() => {
        let mm = !0;
        return (0, jm.loadWasmPlay)().then((xm => {
          mm && Xx(xm)
        })).catch((() => {})), () => {
          var xm;
          mm = !1, xx.wanted = !1, Qx = null, null === (xm = ax) || void 0 === xm || xm.setGamePackConfirm(null), ax = null
        }
      }), []), (0, nm.useEffect)((() => {
        var mm, xm, am, nm;
        const gm = Wm.current;
        Wm.current = !1;
        const {
          t: ym,
          navigate: Tm
        } = Pm.current, dm = (0, Ox.q)(Vm, Qm.search);
        if (Vm.lobbyName && !new URLSearchParams(Qm.search).has("lobby")) return void Tm(Sx(dm.gameNameWithVariation, dm.lobbyName, dm.review), {
          replace: !0
        });
        let sm = Promise.resolve({
          next: "matchmake"
        });
        const wm = (0, Ox.f)(Qm.pathname, dm.lobbyName, Xm.e.get("discordContext"));
        if (Qm.pathname === Ox.c) {
          if (null === wm) return void Tm("/")
        } else if (!dm.gameNameWithVariation || !(0, Mm.t)(dm.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${dm.gameNameWithVariation}`), void Tm(-1);
        const Bm = lm.current;
        if (!gm && null !== Bm && dm.gameNameWithVariation === Bm.gameNameWithVariation && dm.lobbyName === Bm.lobbyName) return;
        if (Ym.gameBridge.latest("connectedGame").replay) return void(0, Fx.i)(null);
        if ("releaseCountdown" === (null === (mm = (0, Nm.l)(dm.gameNameWithVariation)) || void 0 === mm ? void 0 : mm.type)) return console.error(`Game hasn't been released yet: ${dm.gameNameWithVariation}`), void Tm(-1);
        let Lm = !1;
        const Cm = Qm.pathname + Qm.search,
          Rm = () => !Lm && rm.current === Cm;
        null !== wm ? sm = dx(wm, Rm) : (0, km.isDiscordClient)() && (0, Ox.j)(dm.lobbyName) && (sm = (0, Ox.n)(dm.lobbyName, {
          getActivitySdk: () => Sm.bloxdSdkManager.discordActivity(),
          getUserContext: () => um.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: nx.b,
          activityDiscordContextByLoggingInAgain: async () => Rm() ? await (0, gx.c)() : null
        }).then((mm => function(mm, xm) {
          switch (mm.next) {
            case "joinWithContext":
              return dx(mm.discordContext, xm);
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
        }(mm, Rm)), (() => ({
          next: "matchmake"
        }))));
        const Hm = im.current;
        im.current = !1, (0, Sm.U)(), Ym.gameBridge.send("setRequestedReview", null !== (xm = dm.review) && void 0 !== xm ? xm : null), Xm.e.set({
          gameState: "loadingScreen"
        });
        const mx = function() {
            xx.wanted = !1;
            const mm = {
              wanted: !0
            };
            return xx = mm, () => mm.wanted
          }(),
          ax = new Kx.e,
          cx = dm.gameNameWithVariation,
          yx = void 0 !== cx && (0, pm.g)(cx);
        let ex = Promise.resolve();
        if (cx) {
          const mm = function(mm, xm) {
              const Qm = Qx;
              Qx = mm;
              const am = Xm.e.get("gameEntrySource");
              return "autoReconnect" !== am && "manualReconnect" !== am && (null === Qm || mm !== Qm && !xm && "inGameReplay" !== am && "partyJoin" !== am)
            }(cx, Hm),
            xm = Promise.all([(0, jm.loadWasmPlay)(), um.userContextManager.getCurrentUserContext()]).then((xm => {
              let [Qm, am] = xm;
              if (ax.mark("phase_pack_begin"), mx()) return (0, Ax.e)(), Xx(Qm), Qm.packForGame(cx, am, mx, mm)
            })).catch((mm => {
              console.error("Failed to check for custom texture pack", mm)
            })).then((() => {
              ax.mark("phase_pack")
            }));
          ex = xm;
          const Qm = yx ? xm : (0, jm.loadWasmPlay)().catch((() => {})),
            am = sm;
          sm = Qm.then((() => am))
        }(0, Ax.h)(ex);
        const ux = {
          game: dm.gameNameWithVariation,
          custom: yx,
          lobbyName: null !== (am = dm.lobbyName) && void 0 !== am ? am : null,
          direct: null !== dm.directJoinVmUrl && void 0 !== dm.directJoinVmUrl,
          discord: null !== wm || (0, Ox.j)(dm.lobbyName),
          adBeforeMatchmaking: void 0 !== cx && !0 === (null === (nm = Em.c[cx]) || void 0 === nm ? void 0 : nm.playAdBeforeMatchmaking),
          afterAnother: null !== lm.current || (0, Fx.c)()
        };
        (0, bx.n)(null), (0, Vx.b)();
        const Px = void 0 === (tx = ux).game || tx.custom || tx.direct || tx.discord || tx.adBeforeMatchmaking || tx.afterAnother ? null : () => {
          (0, vx.d)(function() {
            var mm;
            return null !== (mm = qm.h.playInputAt()) && void 0 !== mm ? mm : performance.now()
          }()),
          function(mm, xm, Qm, am) {
            const Xm = (0, bx.j)();
            Om.matchmakingLibrariesPromise.then((mm => {
              mm.loadGameAheadOfCode(xm, am)
            })).catch((() => {})), (0, bx.n)({
              key: (0, bx.g)(mm, xm),
              settled: Promise.all([Om.matchmakingLibrariesPromise, um.userContextManager.getCurrentUserContext()]).then((am => {
                let [Om, nm] = am;
                if ((0, bx.j)() !== Xm) throw new Dx;
                return Qm.mark("phase_ahead_sent"), Om.matchmakeForAhead(mm, xm, nm).then((mm => (Qm.markAnswer("ahead", mm), mm)))
              })).catch((mm => ({
                result: mm instanceof Dx ? Jm.b.errorWithCode(mm.message, Dm.k.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  bQ: !0
                }) : Jm.b.errorWithCode(String(mm), Dm.k.REQUEST_TO_MATCHMAKING, {
                  error: mm,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(ux.lobbyName, ux.game, ax, Rm)
        };
        var tx;
        const Zx = null !== lm.current;
        lm.current = null, (0, Fx.i)(null);
        const kx = () => {
          Hm || Ym.gameBridge.latest("connectedGame").review ? (0, cm.navigateToHomePage)() : (im.current = Zx, Tm(-1))
        };
        return (0, bx.e)(sm, Px, (mm => {
          let {
            next: xm,
            discordContext: Qm
          } = mm;
          Rm() && (ax.mark("phase_gate"), "matchmake" === xm ? fx(null !== Qm && void 0 !== Qm ? Qm : dm.lobbyName, Qm ? "classic" : dm.gameNameWithVariation, dm.directJoinVmUrl, ax).then((mm => {
            if (null !== mm && Rm())
              if (mm.isError()) {
                var xm, Qm;
                const am = mm.asError(),
                  Om = null !== (xm = am.debugResult.severity) && void 0 !== xm ? xm : "high";
                if (tm.k.LK("joinFailed", {
                    step: null !== (Qm = am.code) && void 0 !== Qm ? Qm : null,
                    severity: Om
                  }), (0, Jx.d)(am.debugResult.error)) return void Jx.h.reload();
                if (am.code === Dm.k.SHADER_PACK) return void(0, Yx.e)(am.message, Tm);
                const nm = Xm.e.get("gameEntrySource"),
                  gm = (0, Im.k)(),
                  cm = am.code === Dm.k.INITIALISE_WEBGL ? (0, fm.e)() : null,
                  {
                    error: Vm
                  } = am.debugResult;
                let um;
                if ((0, bm.d)(ym, am)) um = Promise.resolve(!1);
                else if (null !== cm) um = (0, fm.k)(cm);
                else if (Vm instanceof Um.r) um = (0, hm.e)(Vm);
                else {
                  let mm;
                  switch (Om) {
                    case "low":
                      mm = "face-diagonal-mouth";
                      break;
                    case "medium":
                      mm = "face-worried";
                      break;
                    case "high":
                      mm = "face-dizzy"
                  }
                  const xm = Vm instanceof ox.i;
                  let Qm = (0, em.h)(am.message);
                  xm ? Qm = ym("general:gameFilesStalled") : am.debugResult.gameServerUnreachable ? Qm = ym((0, Zm.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, Fm.d)(am.debugResult.joinFailure) && (Qm = ym((0, Fm.h)()));
                  um = Km.NotificationProvider.showPromptPopup({
                    icon: mm,
                    title: Dm.K[am.code],
                    subtitle: (0, zm.jsxs)(zm.Fragment, {
                      children: [Qm, Vm instanceof Error && !xm && (0, zm.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, zm.jsx)(Gm.b, {
                          errorString: Vm.stack
                        })
                      })]
                    }),
                    confirmText: ym("general:tryAgain"),
                    cancelText: ym("general:cancel")
                  }).getResult().then((mm => !0 === mm))
                }
                um.then((mm => {
                  if (mm) {
                    (0, Xm.o)(nm);
                    const mm = Sx(dm.gameNameWithVariation, dm.lobbyName, dm.review, gm);
                    "low" === Om ? Tm(mm) : (0, Am.reloadBloxd)(mm)
                  }
                })), Ym.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), kx()
              } else {
                const {
                  gameNameWithVariation: xm,
                  lobbyName: Qm
                } = mm.getValue();
                lm.current = {
                  gameNameWithVariation: xm,
                  lobbyName: Qm
                };
                const am = Sx(xm, Qm, dm.review);
                Tm(am, {
                  replace: !0
                })
              }
          })).catch((mm => {
            if (!Rm()) return;
            tm.k.LK("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const xm = (0, Im.k)();
            Km.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, zm.jsxs)(zm.Fragment, {
                children: [ym("homePage:pleaseCopyError"), (0, zm.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, zm.jsx)(Gm.b, {
                    errorString: mm.stack
                  })
                })]
              }),
              confirmText: ym("general:tryAgain"),
              cancelText: ym("general:cancel")
            }).getResult().then((mm => {
              !0 === mm && (0, Am.reloadBloxd)(Sx(dm.gameNameWithVariation, dm.lobbyName, dm.review, xm))
            })), kx()
          })) : "discordLogin" === xm ? ((0, om.b)(), (0, cm.navigateToHomePage)()) : "home" === xm ? (0, cm.navigateToHomePage)() : Tm(-1))
        }), Rm), () => {
          Lm = !0
        }
      }), [Vm, Qm.search, Qm.pathname, Lm]), (0, nm.useEffect)((() => {
        const mm = "inGame" === wm && (0, sm.o)();
        Bm.disableFullscreen && (0, Tm.i)() ? (0, Tm.m)() : Bm.disableFullscreen || !(0, Tm.j)() || mm || (0, Tm.y)({
          automatic: !0
        })
      }), [wm, Bm]), (0, nm.useEffect)((() => {
        if ("inGame" === wm && !Bm.disableFullscreen && !(0, Zm.isMobile)()) return dm()
      }), [wm, Bm.disableFullscreen]), (0, nm.useEffect)((() => {
        "inGame" === wm && Tx()
      }), [wm, Bm]), (0, nm.useEffect)((() => {
        if ("inGame" !== wm) return;
        const mm = (0, Zx.v)(Tx),
          xm = (0, tm.n)("appManagerUpdated|isTouchScreen", Tx);
        return () => {
          mm(), xm()
        }
      }), [wm]);
      const Rm = function(mm) {
          const xm = (0, Xm.k)(mm),
            [Qm, am] = (0, nm.useState)(0),
            [Om, Ym] = (0, nm.useState)(!1);
          (0, gm.d)("gameJoined", (() => {
            (0, Xm.k)(Xm.e.get("gameState")) && (am((mm => mm + 1)), Ym(!0))
          })), (0, nm.useEffect)((() => {
            xm || Ym(!1)
          }), [xm]);
          const cm = "inGame" === mm;
          return {
            mounted: cm || xm && Om,
            shown: cm,
            key: Qm
          }
        }(wm),
        Hm = function() {
          const [, mm] = (0, nm.useState)(0);
          return (0, nm.useEffect)((() => {
            if (void 0 !== Om.JoinWaitPrewarm) return;
            let xm = !0;
            return Om.inGameUiLibrariesPromise.then((() => {
              xm && mm((mm => mm + 1))
            }), (() => {})), () => {
              xm = !1
            }
          }), []), Om.JoinWaitPrewarm
        }();
      return (0, zm.jsxs)(zm.Fragment, {
        children: [(0, Xm.k)(wm) && void 0 !== Hm && (0, zm.jsx)(Hm, {}), Rm.mounted && (0, zm.jsx)(Om.InGameUi, {
          shown: Rm.shown
        }, Rm.key)]
      })
    }
  },
  13725: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Dm,
      e: () => um
    });
    var am = Qm(433),
      Xm = Qm(898),
      Om = Qm(127),
      nm = Qm(1319),
      gm = Qm(715),
      Ym = Qm(2695),
      cm = Qm(3233),
      Km = Qm(1994),
      ym = Qm(1805),
      em = Qm(1397),
      Fm = Qm(13721),
      bm = Qm(2007),
      Vm = Qm(2033);

    function Dm(mm, xm) {
      const Qm = !0 === xm.debugResult.gameRefused,
        Om = Qm || xm.code === am.k.REQUEST_TO_MATCHMAKING ? (0, Fm.i)(xm.message) : null;
      if (null !== Om) return Am(mm, mm((0, Fm.n)(Om)), mm(Fm.j[Om])), !0;
      if (Qm) return async function(mm) {
        const {
          gameNameWithVariation: xm,
          lobbyName: Qm,
          shownLobbyName: am
        } = Ym.gameBridge.latest("connectedGame"), Xm = "classic" === xm && (0, gm.q)(Qm) ? am : await (0, cm.j)(mm, xm, Qm);
        return "" !== Xm ? mm("general:cantJoinGame", {
          game: Xm
        }) : mm("general:cantJoinThisGame")
      }(mm).then((Qm => {
        Am(mm, Qm, xm.message)
      })), !0;
      const {
        joinFailure: nm
      } = xm.debugResult, Km = "refused" === (null === nm || void 0 === nm ? void 0 : nm.at) ? nm.code : null;
      return Km === Xm.c.reviewLobbyEmpty.code ? (Am(mm, mm("general:cantJoinThisGame"), Xm.c.reviewLobbyEmpty.text), !0) : Km === Xm.c.schematicNotPublished.code ? (async function(mm, xm) {
        const Qm = Pm(),
          am = await Jm(Qm);
        if (null === am || am.gamePublished || !await async function(mm) {
            const xm = await em.userContextManager.getCurrentUserContext();
            return !xm.playerHasRank("developer") || xm.getPlayerName() === mm.owner.name
          }(am)) return void Am(mm, mm("general:cantJoinThisGame"), xm);
        await tm(mm, "rocket-launch", mm("studio:gameNotPublishedTitle", {
          game: am.name
        }), mm("studio:publishInStudio"), Qm)
      }(mm, xm.message), !0) : (Km === Xm.c.schematicBanned.code || Km === Xm.c.customGameTakenDown.code) && (Jm(Pm()).then((xm => {
        um(mm, xm)
      })), !0)
    }

    function um(mm, xm) {
      !0 !== (null === xm || void 0 === xm ? void 0 : xm.takenDown) ? Am(mm, mm("general:cantJoinThisGame"), Xm.c.customGameTakenDown.text) : tm(mm, "lock", mm("studio:gameTakenDownTitle", {
        game: xm.name
      }), mm("studio:viewInStudio"), xm.schematicId)
    }

    function Pm() {
      return (0, Om.p)(Ym.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function tm(mm, xm, Qm, am, Xm) {
      !0 === await ym.NotificationProvider.showPromptPopup({
        icon: xm,
        title: Qm,
        confirmText: am,
        cancelText: mm("general:cancel")
      }).getResult() && (0, bm.navigatePreserveSearch)((0, Vm.s)((0, nm.e)(Xm), "manage"))
    }
    async function Jm(mm) {
      try {
        return await Km.b.getGame(await em.userContextManager.getCurrentUserContext(), mm, !0)
      } catch (xm) {
        return (0, Km.c)(xm) || console.error(`Failed to get game ${mm}`, xm), null
      }
    }

    function Am(mm, xm, Qm) {
      ym.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: xm,
        subtitle: Qm,
        confirmText: mm("general:ok"),
        cancelText: ""
      })
    }
  },
  10860: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Vm,
      h: () => bm,
      k: () => Fm,
      n: () => ym,
      p: () => em
    });
    var am = Qm(10870),
      Xm = Qm(433),
      Om = Qm(1994),
      nm = Qm(102),
      gm = Qm(1397),
      Ym = Qm(10867);
    const cm = "~potg",
      Km = "~start";

    function ym(mm, xm) {
      const {
        from: Qm,
        followEntityId: Xm
      } = xm, Om = null !== Xm && am.e.test(Xm) ? `~${Xm}` : "";
      return "start" === Qm ? "" === Om ? mm : `${mm}${Km}${Om}` : `${mm}${cm}${Om}`
    }

    function em() {
      const mm = nm.currentUrl.getSearchParam(nm.MATCH_REPLAY_PARAM);
      return null === mm ? null : (nm.currentUrl.removeSearchParam(nm.MATCH_REPLAY_PARAM), function(mm) {
        const xm = mm.includes(Km),
          Qm = xm ? Km : cm,
          Xm = mm.indexOf(Qm),
          Om = Xm < 0 ? mm : mm.slice(0, Xm);
        if (!(0, am.j)(Om)) return null;
        if (Xm < 0) return {
          key: Om,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const nm = mm.slice(Xm + Qm.length);
        return "" === nm || nm.startsWith("~") ? {
          key: Om,
          start: {
            from: xm ? "start" : "playOfTheGame",
            followEntityId: am.e.test(nm.slice(1)) ? nm.slice(1) : null
          }
        } : null
      }(mm))
    }

    function Fm() {
      return nm.currentUrl.getSearchParam(nm.MATCH_REPLAY_PARAM)
    }

    function bm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fm();
      if (null === xm) return mm;
      const Qm = new URL(mm, window.location.origin);
      return Qm.searchParams.set(nm.MATCH_REPLAY_PARAM, xm), Qm.pathname + Qm.search + Qm.hash
    }
    async function Vm(mm) {
      (0, Ym.l)(Ym.d.matchDownloading);
      try {
        return {
          bytes: await Om.b.getMatchReplay(await gm.userContextManager.getCurrentUserContext(), mm),
          source: {
            fileName: mm.slice(mm.lastIndexOf("/") + 1),
            matchKey: mm
          }
        }
      } catch (xm) {
        const mm = xm instanceof Xm.d && 435 === xm.httpCode && (0, am.h)(xm.responseBody) ? Ym.d.matchNotKept : Ym.d.matchDownloadFailed;
        throw new Error(mm.text, {
          cause: xm
        })
      } finally {
        (0, Ym.h)(Ym.d.matchDownloading)
      }
    }
  },
  10867: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      h: () => cm,
      l: () => Km,
      o: () => Ym
    });
    var am = Qm(23);
    const Xm = 1500,
      Om = 1e3,
      nm = {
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
      gm = new Set(Object.values(nm).filter((mm => "Error" === mm.type)).map((mm => mm.text)));

    function Ym(mm) {
      return mm instanceof Error && gm.has(mm.message) ? mm.message : void 0
    }

    function cm(mm) {
      am.k.LK("hideBottomMessage", mm.text)
    }

    function Km(mm) {
      var xm;
      const Qm = null !== (xm = mm.timeoutMs) && void 0 !== xm ? xm : "Error" === mm.type ? Xm : Om;
      am.k.LK("showBottomMessage", {
        message: mm.text,
        timeoutLength: Qm,
        type: mm.type
      })
    }
  },
  13751: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Ym,
      c: () => nm,
      e: () => gm,
      h: () => Om
    });
    let am = Promise.resolve(),
      Xm = !1;

    function Om(mm) {
      am = mm, Xm = !1;
      const xm = () => {
        am === mm && (Xm = !1)
      };
      mm.then(xm, xm)
    }

    function nm() {
      return am
    }

    function gm() {
      Xm = !0
    }

    function Ym() {
      return Xm
    }
  },
  13721: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      d: () => Ym,
      f: () => nm,
      h: () => Km,
      i: () => ym,
      j: () => Fm,
      n: () => em
    });
    var am = Qm(898),
      Xm = Qm(8682);

    function Om(mm) {
      return nm(mm) === am.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function nm(mm) {
      return "object" === typeof mm && null !== mm ? mm.code : void 0
    }
    const gm = new Set([am.c.failedConnectionArgs.code, am.c.failedConnectionArgs2.code, am.c.failedConnectionArgs4.code, am.c.failedConnectionArgs5.code]);

    function Ym(mm) {
      return "refused" === (null === mm || void 0 === mm ? void 0 : mm.at) && gm.has(mm.code)
    }
    let cm = 0;

    function Km() {
      return cm++, 1 === cm ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function ym(mm) {
      var xm;
      return null !== (xm = Object.keys(Xm.e).find((xm => Xm.e[xm] === mm))) && void 0 !== xm ? xm : null
    }

    function em(mm) {
      return "notWhitelisted" === mm ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Fm = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13756: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm
    });
    var am = Qm(16),
      Xm = Qm(1131),
      Om = Qm(89);

    function nm() {
      const mm = am.e.get("clientEscMenuOptions");
      return am.e.get("isTouchScreen") || (0, Om.isMobile)() ? (0, Xm.t)(mm) : mm.mouseSensitivity
    }
  },
  13719: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => cm,
      h: () => Ym
    });
    var am = Qm(135);

    function Xm(mm) {
      if (!mm.startsWith("{")) return mm;
      let xm;
      try {
        xm = JSON.parse(mm)
      } catch {
        return mm
      }
      return function(mm) {
        if (null === (0, am.qd)(mm)) return !1;
        const {
          params: xm
        } = mm;
        return void 0 === xm || "object" === typeof xm && null !== xm && Object.values(xm).every((mm => "string" === typeof mm))
      }(xm) ? xm : mm
    }
    var Om = Qm(1469),
      nm = Qm(1501);

    function gm(mm) {
      return (0, Om.u)(nm.g.get().getCurrentLanguageCode(), mm.translationKey, mm.params)
    }

    function Ym(mm) {
      const xm = Xm(mm);
      return "string" === typeof xm ? xm : gm(xm)
    }

    function cm(mm) {
      const xm = Xm(mm);
      return "string" === typeof xm ? xm : gm({
        translationKey: "moderation:kicked",
        params: {
          reason: gm(xm)
        }
      })
    }
  },
  10870: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Km,
      g: () => nm,
      h: () => Xm,
      j: () => em
    });
    const am = {
      reason: "matchNotKept"
    };

    function Xm(mm) {
      return "object" === typeof mm && null !== mm && mm.reason === am.reason
    }
    const Om = "replays/m/",
      nm = 7776e6,
      gm = "A-Za-z0-9_",
      Ym = new RegExp(`^${Om.replace(/\//g,"\\/")}\\d{8}\\/[${gm}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function cm(mm) {
      return "string" === typeof mm && Ym.test(mm)
    }
    const Km = /^[0-9A-Za-z_-]{1,24}$/;
    const ym = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Ym.source})|(${ym.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function em(mm) {
      return cm(mm) || function(mm) {
        return "string" === typeof mm && ym.test(mm)
      }(mm)
    }
  },
  8682: (mm, xm, Qm) => {
    Qm.d(xm, {
      C: () => Vm,
      E: () => Om,
      H: () => gm,
      L: () => cm,
      e: () => nm,
      f: () => Xm,
      j: () => ym,
      m: () => em,
      q: () => Dm,
      s: () => Ym,
      t: () => am,
      x: () => Fm,
      y: () => bm
    });
    const am = ["public", "unlisted", "private"],
      Xm = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      Om = 20,
      nm = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      gm = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Ym = ["default", "customSchematic"],
      cm = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Km = ["survival", "peaceful", "creative"],
      ym = ["default", "flat", "twoDimensions", "skyGrid"],
      em = ["dayNight", "fallDamage", "survivalGuns"],
      Fm = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function bm(mm) {
      return Km.includes(mm)
    }

    function Vm(mm) {
      return ym.includes(mm)
    }
    const Dm = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);