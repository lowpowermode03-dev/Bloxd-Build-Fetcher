export const id = 189;
export const ids = [189];
export const modules = {
  13083: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Om
    });
    var Qk = Gk(1991),
      hk = Gk(19),
      ck = Gk(7222),
      xk = Gk(68),
      Hk = Gk(1905);
    var Jk = Gk(2579),
      dk = Gk(1976),
      Zk = Gk(1757),
      jk = Gk(1424),
      Mk = Gk(13090),
      nk = Gk(13099),
      ek = Gk(13102),
      Xk = Gk(3070),
      Uk = Gk(730),
      gk = Gk(1362),
      lk = Gk(1421),
      pk = Gk(27),
      qk = Gk(1473),
      Ck = Gk(2300),
      Rk = Gk(110),
      Pk = Gk(822),
      Lk = Gk(2934),
      ik = Gk(1707),
      Ik = Gk(1892),
      Tk = Gk(6107);

    function vk() {
      (0, Ik.g)();
      const kk = () => {
          setTimeout(Ik.r, 0)
        },
        mk = mk => {
          (function(kk) {
            return !/^F\d+$/.test(kk.key) && (0, Tk.e)(kk)
          })(mk) && kk()
        };
      return window.addEventListener("click", kk), window.addEventListener("keydown", mk), () => {
        window.removeEventListener("click", kk), window.removeEventListener("keydown", mk)
      }
    }
    var Sk = Gk(6425),
      uk = Gk(6943),
      Dk = Gk(6760),
      ak = Gk(6668),
      wk = Gk(6252),
      Ek = Gk(3087),
      Yk = Gk(128),
      Ok = Gk(10163),
      Kk = Gk(131),
      bk = Gk(436),
      tk = Gk(757),
      Bk = Gk(6706),
      Nk = Gk(434),
      Wk = Gk(1958),
      Vk = Gk(1762),
      zk = Gk(13108),
      Ak = Gk(6059),
      yk = Gk(1322);

    function Fk() {
      (0, xk.useEffect)((() => {
        Ak.c.skipPlayWait()
      }), [])
    }

    function fk(kk) {
      let {
        onApply: mk,
        onSkip: Gk
      } = kk;
      const {
        t: Qk
      } = (0, jk.F)();
      return Fk(), (0, yk.jsx)(Vk.k, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, yk.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [Qk("customTexturePack:downloadPrompt"), (0, yk.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: Qk("customTexturePack:authorWarning")
          }), (0, yk.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: Qk("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: mk
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Gk
        }
      })
    }

    function rk(kk) {
      let {
        onRetry: mk,
        onSkip: Gk
      } = kk;
      return Fk(), (0, yk.jsx)(Vk.k, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: mk
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Gk
        }
      })
    }
    async function sk(kk, mk) {
      let Gk = !1;
      const Qk = Zk.NotificationProvider.showCustomPopup({
          body: mk => kk((() => {
            Gk = !0, mk()
          }), mk),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        hk = () => {
          Qk.tearDownNotification()
        };
      return null === mk || void 0 === mk || mk.addEventListener("abort", hk, {
        once: !0
      }), await Qk.getResult(), null === mk || void 0 === mk || mk.removeEventListener("abort", hk), Gk && !(null !== mk && void 0 !== mk && mk.aborted)
    }

    function km() {
      return sk(((kk, mk) => (0, yk.jsx)(fk, {
        onApply: kk,
        onSkip: mk
      })))
    }
    km.failed = (kk, mk) => {
      return (0, Wk.f)(mk) ? Promise.resolve(!1) : sk(((kk, mk) => (0, yk.jsx)(rk, {
        onRetry: kk,
        onSkip: mk
      })), Gk);
      var Gk
    };
    let mm = {
      wanted: !1
    };
    let Gm = null;

    function Qm(kk) {
      kk.setGamePackConfirm(km), Gm = kk
    }
    var hm = Gk(1148),
      cm = Gk(6690),
      xm = Gk(6657),
      Hm = Gk(2389),
      Jm = Gk(13111),
      dm = Gk(2349),
      Zm = Gk(13119),
      jm = Gk(2997),
      Mm = Gk(13128),
      nm = Gk(6457);
    class em extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var Xm = Gk(7299),
      Um = Gk(13136),
      gm = Gk(1553),
      lm = Gk(2291),
      pm = Gk(13145),
      qm = Gk(1109),
      Cm = Gk(13151),
      om = Gk(1953),
      Rm = Gk(1120),
      Pm = Gk(3329),
      Lm = Gk(808);

    function im() {
      !(0, Lm.f)("portrait_fov_v1") && (0, Rm.i)() && ((0, Lm.j)("portrait_fov_v1"), (0, Pm.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, om.flushClientAnalyticsEvents)())
    }
    var Im = Gk(1104);

    function Tm(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ok.i)();
      const hk = (0, Ok.e)((0, Yk.b)(kk, mk), Qk);
      return void 0 === Gk ? hk : (0, Yk.o)(hk, Gk)
    }

    function Sm() {
      Jk.gameBridge.send("setLookSensitivity", (0, Cm.b)())
    }
    const um = 45e3;

    function Dm(kk) {
      return Xk.b.setupDiscordLobby(kk, "classic").then((() => ({
        next: "matchmake",
        discordContext: kk
      }))).catch((kk => (console.error("Failed to setup discord lobby", kk), {
        next: "back"
      })))
    }

    function am(kk) {
      switch (kk.next) {
        case "joinWithContext":
          return Dm(kk.discordContext);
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

    function wm(kk) {
      if (null === kk || void 0 === kk || !kk.isError()) return !1;
      const mk = kk.asError();
      return mk.code === Uk.i.REQUEST_TO_MATCHMAKING && !(0, lm.b)(mk.debugResult.error)
    }

    function Em(kk) {
      return !0 === (null === kk || void 0 === kk ? void 0 : kk.isError()) && !0 === kk.asError().debugResult.serverWaitEnded
    }
    async function Ym(kk, mk, Gk, Qk) {
      const xk = (0, Xm.G)(mk);
      async function Hk(kk, mk, Gk, Hk) {
        if (Hk.aborted) return null;
        null === hk.b.get("gameEntrySource") && (0, hk.l)("directPlayUrl"), (0, zk.loadWasmPlay)().catch((() => {})), hk.b.set({
          gameState: "findingLobby"
        }), pk.l.Ij("loadingScreenState", "loadingPage:findingLobby");
        const dk = await gk.userContextManager.getCurrentUserContext();
        dk.markTrafficCodeWanted(), dk.playerHasRank("admin") || Jk.gameBridge.send("setRequestedReview", null), Jk.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: mk,
          discordContext: kk instanceof bk.e ? kk.getSerialisableParams() : null
        });
        const Zk = Ak.c.playInputAt();
        (0, Hm.h)(null !== Zk && void 0 !== Zk ? Zk : performance.now()), Qk.fromTap = null !== Zk, Qk.mark("phase_join_started");
        const jk = await async function(kk, mk, Gk, Qk, hk, xk, Hk) {
          try {
            await (0, Im.o)(ck.reqLibsLoadedPromise, um, "Required libraries timed out")
          } catch (Jk) {
            const kk = Jk instanceof Im.i ? `Required libraries still loading after ${um/1e3} s: ${(0,ck.requiredLibsPending)().join(", ")}` : Jk.toString();
            return qk.d.errorWithCode(kk, Uk.i.LOAD_REQUIRED_LIBS, {
              error: Jk,
              severity: "medium"
            })
          }
          return pk.l.Ij("matchmakeAndPlayStepCompleted", {
            step: Uk.i.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), Hk.mark("phase_libs"), (0, ck.matchmakeAndPlayMaybeUnloaded)(kk, mk, Gk, Qk, hk, xk, Hk)
        }(kk, mk, Gk, dk, Hk, xk, Qk), Mk = jk.isError() ? jk.asError() : null;
        if (Hk.aborted) return Mk && (0, Zm.d)(jk), Jk.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== Mk && void 0 !== Mk && Mk.debugResult.Nm) return console.log("Join cancelled:", Mk.message), null;
        if (Mk) return jk;
        const {
          gameNameWithVariation: nk,
          lobbyName: ek
        } = jk.getValue();
        return Sm(), (0, gm.Z)().setGameViewShown(!0), dk.recordJoin(nk, ek), (0, Bk.f)(nk), (0, ik.Z)(), jk
      }
      return xk && (0, hk.l)("updateRejoin"), (0, jm.g)((async hk => {
        Qk.mark("phase_prepared");
        const ck = lk.i.waitOnCheckFromPlay();
        try {
          var dk;
          let Qk = kk,
            ck = await Hk(Qk, mk, Gk, hk);
          for (let kk = 0; xk && kk < Xm.i; kk++) {
            if (Em(ck)) {
              if ("string" !== typeof Qk || !(0, Nk.t)(Qk)) break;
              kk = Xm.i - 1, (0, Um.k)(hk)
            }
            if (!wm(ck) || !await (0, Xm.K)((0, Xm.p)(kk), hk)) break;
            Qk = (0, Xm.s)(Qk, kk + 1, "string" === typeof Qk && (0, Nk.t)(Qk)), ck = await Hk(Qk, mk, Gk, hk)
          }
          return null !== (dk = ck) && void 0 !== dk && dk.isError() && (0, Zm.d)(ck), ck
        } catch (Zk) {
          if ((0, dm.reportClientError)("matchmake_failed", Zk, "unexpected"), Jk.gameBridge.send("leaveGame", {
              reloadPath: hk.aborted ? null : "/"
            }), hk.aborted) return null;
          throw Zk
        } finally {
          ck()
        }
      }), (async kk => {
        var Gk;
        if (xk) return;
        const Qk = (0, ik.M)();
        null !== Qk && (await Qk, kk.aborted) || (null !== (Gk = Kk.e[mk]) && void 0 !== Gk && Gk.playAdBeforeMatchmaking ? (Ak.c.skipPlayWait(), await new Promise((kk => {
          (0, ik.vb)((() => {
            kk(!0)
          }), "video_start")
        }))) : (0, ik.vb)((() => {}), "video_start"))
      }))
    }

    function Om() {
      const {
        t: kk
      } = (0, jk.F)(), mk = (0, dk.useNavigatePreserveSearch)(), Gk = (0, Qk.n)(), Xk = (0, Qk.v)(), lk = (0, xk.useRef)({
        t: kk,
        navigate: mk
      });
      lk.current = {
        t: kk,
        navigate: mk
      };
      const Tk = (0, xk.useRef)("");
      Tk.current = Gk.pathname + Gk.search;
      const {
        gameState: Yk,
        clientEscMenuOptions: bk
      } = (0, hk.o)(["gameState", "clientEscMenuOptions"]), Bk = (0, xk.useRef)(null), Wk = (0, xk.useRef)(!1), Vk = (0, xk.useRef)(!1), [Fk, fk] = (0, xk.useState)(0);
      (0, Hk.h)(gm.c, (() => {
        Vk.current = !0, fk((kk => kk + 1))
      })), (0, xk.useEffect)((() => () => {
        pk.l.Ij("leftPlayPage")
      }), []), (0, jm.j)(), (0, jm.l)(), (0, xk.useEffect)((() => {
        let kk = !0;
        return (0, zk.loadWasmPlay)().then((mk => {
          kk && Qm(mk)
        })).catch((() => {})), () => {
          var mk;
          kk = !1, mm.wanted = !1, null === (mk = Gm) || void 0 === mk || mk.setGamePackConfirm(null), Gm = null
        }
      }), []), (0, xk.useEffect)((() => {
        var kk, mk, Qk, xk;
        const Hk = Vk.current;
        Vk.current = !1;
        const {
          t: jk,
          navigate: Ik
        } = lk.current, vk = (0, hm.m)(Xk, Gk.search);
        if (Xk.lobbyName && !new URLSearchParams(Gk.search).has("lobby")) return void Ik(Tm(vk.gameNameWithVariation, vk.lobbyName, vk.review), {
          replace: !0
        });
        let Sk = Promise.resolve({
          next: "matchmake"
        });
        const Yk = (0, hm.c)(Gk.pathname, vk.lobbyName, hk.b.get("discordContext"));
        if (Gk.pathname === hm.b) {
          if (null === Yk) return void Ik("/")
        } else if (!vk.gameNameWithVariation || !(0, Nk.s)(vk.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${vk.gameNameWithVariation}`), void Ik(-1);
        const bk = Bk.current;
        if (!Hk && null !== bk && vk.gameNameWithVariation === bk.gameNameWithVariation && vk.lobbyName === bk.lobbyName) return;
        if (Jk.gameBridge.latest("connectedGame").replay) return void(0, jm.e)(null);
        if ("releaseCountdown" === (null === (kk = (0, Ek.m)(vk.gameNameWithVariation)) || void 0 === kk ? void 0 : kk.type)) return console.error(`Game hasn't been released yet: ${vk.gameNameWithVariation}`), void Ik(-1);
        null !== Yk ? Sk = Dm(Yk) : (0, Pk.isDiscordClient)() && (0, hm.f)(vk.lobbyName) && (Sk = (0, hm.j)(vk.lobbyName, {
          getActivitySdk: () => ik.bloxdSdkManager.discordActivity(),
          getUserContext: () => gk.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: cm.c
        }).then(am, (() => ({
          next: "matchmake"
        }))));
        const Fk = Wk.current;
        Wk.current = !1, (0, ik.U)(), Jk.gameBridge.send("setRequestedReview", null !== (mk = vk.review) && void 0 !== mk ? mk : null), hk.b.set({
          gameState: "loadingScreen"
        });
        const fk = function() {
            mm.wanted = !1;
            const kk = {
              wanted: !0
            };
            return mm = kk, () => kk.wanted
          }(),
          rk = new Jm.c,
          sk = vk.gameNameWithVariation,
          km = void 0 !== sk && (0, tk.j)(sk);
        let Gm = Promise.resolve();
        if (sk) {
          const kk = Promise.all([(0, zk.loadWasmPlay)(), gk.userContextManager.getCurrentUserContext()]).then((kk => {
            let [mk, Gk] = kk;
            if (rk.mark("phase_pack_begin"), fk()) return (0, pm.h)(), Qm(mk), mk.packForGame(sk, Gk, fk)
          })).catch((kk => {
            console.error("Failed to check for custom texture pack", kk)
          })).then((() => {
            rk.mark("phase_pack")
          }));
          Gm = kk;
          const mk = km ? kk : (0, zk.loadWasmPlay)().catch((() => {})),
            Gk = Sk;
          Sk = mk.then((() => Gk))
        }(0, pm.j)(Gm);
        const dm = {
          game: vk.gameNameWithVariation,
          custom: km,
          lobbyName: null !== (Qk = vk.lobbyName) && void 0 !== Qk ? Qk : null,
          direct: null !== vk.directJoinVmUrl && void 0 !== vk.directJoinVmUrl,
          discord: null !== Yk || (0, hm.f)(vk.lobbyName),
          adBeforeMatchmaking: void 0 !== sk && !0 === (null === (xk = Kk.e[sk]) || void 0 === xk ? void 0 : xk.playAdBeforeMatchmaking),
          afterAnother: null !== Bk.current || (0, jm.b)()
        };
        (0, Mm.m)(null), (0, nm.b)();
        const Zm = void 0 === (Xm = dm).game || Xm.custom || Xm.direct || Xm.discord || Xm.adBeforeMatchmaking || Xm.afterAnother ? null : () => {
          (0, Hm.e)(function() {
            var kk;
            return null !== (kk = Ak.c.playInputAt()) && void 0 !== kk ? kk : performance.now()
          }()),
          function(kk, mk, Gk, Qk) {
            const hk = (0, Mm.j)();
            ck.matchmakingLibrariesPromise.then((kk => {
              kk.loadGameAheadOfCode(mk, Qk)
            })).catch((() => {})), (0, Mm.m)({
              key: (0, Mm.g)(kk, mk),
              settled: Promise.all([ck.matchmakingLibrariesPromise, gk.userContextManager.getCurrentUserContext()]).then((Qk => {
                let [ck, xk] = Qk;
                if ((0, Mm.j)() !== hk) throw new em;
                return Gk.mark("phase_ahead_sent"), ck.matchmakeForAhead(kk, mk, xk).then((kk => (Gk.markAnswer("ahead", kk), kk)))
              })).catch((kk => ({
                result: kk instanceof em ? qk.d.errorWithCode(kk.message, Uk.i.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  Nm: !0
                }) : qk.d.errorWithCode(String(kk), Uk.i.REQUEST_TO_MATCHMAKING, {
                  error: kk,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(dm.lobbyName, dm.game, rk, om)
        };
        var Xm;
        const Um = null !== Bk.current;
        Bk.current = null, (0, jm.e)(null);
        const gm = () => {
          Fk || Jk.gameBridge.latest("connectedGame").review ? (0, dk.navigateToHomePage)() : (Wk.current = Um, Ik(-1))
        };
        let qm = !1;
        const Cm = Gk.pathname + Gk.search,
          om = () => !qm && Tk.current === Cm;
        return (0, Mm.c)(Sk, Zm, (kk => {
          let {
            next: mk,
            discordContext: Gk
          } = kk;
          om() && (rk.mark("phase_gate"), "matchmake" === mk ? Ym(null !== Gk && void 0 !== Gk ? Gk : vk.lobbyName, Gk ? "classic" : vk.gameNameWithVariation, vk.directJoinVmUrl, rk).then((kk => {
            if (null !== kk && om())
              if (kk.isError()) {
                var mk, Gk;
                const Qk = kk.asError(),
                  ck = null !== (mk = Qk.debugResult.severity) && void 0 !== mk ? mk : "high";
                if (pk.l.Ij("joinFailed", {
                    step: null !== (Gk = Qk.code) && void 0 !== Gk ? Gk : null,
                    severity: ck
                  }), (0, lm.b)(Qk.debugResult.error)) return void lm.f.reload();
                if (Qk.code === Uk.i.SHADER_PACK) return void(0, xm.b)(Qk.message, Ik);
                const xk = hk.b.get("gameEntrySource"),
                  Hk = (0, Ok.i)(),
                  dk = Qk.code === Uk.i.INITIALISE_WEBGL ? (0, Dk.d)() : null,
                  {
                    error: Xk
                  } = Qk.debugResult;
                let gk;
                if ((0, ek.e)(jk, Qk)) gk = Promise.resolve(!1);
                else if (null !== dk) gk = (0, Dk.j)(dk);
                else if (Xk instanceof wk.n) gk = (0, ak.f)(Xk);
                else {
                  let kk;
                  switch (ck) {
                    case "low":
                      kk = "face-diagonal-mouth";
                      break;
                    case "medium":
                      kk = "face-worried";
                      break;
                    case "high":
                      kk = "face-dizzy"
                  }
                  const mk = Xk instanceof Im.i;
                  let Gk = (0, Mk.f)(Qk.message);
                  mk ? Gk = jk("general:gameFilesStalled") : Qk.debugResult.gameServerUnreachable ? Gk = jk((0, Rk.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, nk.f)(Qk.debugResult.joinFailure) && (Gk = jk((0, nk.l)()));
                  gk = Zk.NotificationProvider.showPromptPopup({
                    icon: kk,
                    title: Uk.y[Qk.code],
                    subtitle: (0, yk.jsxs)(yk.Fragment, {
                      children: [Gk, Xk instanceof Error && !mk && (0, yk.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, yk.jsx)(uk.c, {
                          errorString: Xk.stack
                        })
                      })]
                    }),
                    confirmText: jk("general:tryAgain"),
                    cancelText: jk("general:cancel")
                  }).getResult().then((kk => !0 === kk))
                }
                gk.then((kk => {
                  if (kk) {
                    (0, hk.l)(xk);
                    const kk = Tm(vk.gameNameWithVariation, vk.lobbyName, vk.review, Hk);
                    "low" === ck ? Ik(kk) : (0, Ck.reloadBloxd)(kk)
                  }
                })), Jk.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), gm()
              } else {
                const {
                  gameNameWithVariation: mk,
                  lobbyName: Gk
                } = kk.getValue();
                Bk.current = {
                  gameNameWithVariation: mk,
                  lobbyName: Gk
                };
                const Qk = Tm(mk, Gk, vk.review);
                Ik(Qk, {
                  replace: !0
                })
              }
          })).catch((kk => {
            if (!om()) return;
            pk.l.Ij("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const mk = (0, Ok.i)();
            Zk.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, yk.jsxs)(yk.Fragment, {
                children: [jk("homePage:pleaseCopyError"), (0, yk.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, yk.jsx)(uk.c, {
                    errorString: kk.stack
                  })
                })]
              }),
              confirmText: jk("general:tryAgain"),
              cancelText: jk("general:cancel")
            }).getResult().then((kk => {
              !0 === kk && (0, Ck.reloadBloxd)(Tm(vk.gameNameWithVariation, vk.lobbyName, vk.review, mk))
            })), gm()
          })) : "discordLogin" === mk ? ((0, Lk.b)(), (0, dk.navigateToHomePage)()) : Ik(-1))
        }), om), () => {
          qm = !0
        }
      }), [Xk, Gk.search, Gk.pathname, Fk]), (0, xk.useEffect)((() => {
        const kk = "inGame" === Yk && (0, Sk.k)();
        bk.disableFullscreen && (0, Ik.i)() ? (0, Ik.o)() : bk.disableFullscreen || !(0, Ik.l)() || kk || (0, Ik.s)({
          automatic: !0
        })
      }), [Yk, bk]), (0, xk.useEffect)((() => {
        if ("inGame" === Yk && !bk.disableFullscreen && !(0, Rk.isMobile)()) return vk()
      }), [Yk, bk.disableFullscreen]), (0, xk.useEffect)((() => {
        "inGame" === Yk && Sm()
      }), [Yk, bk]), (0, xk.useEffect)((() => {
        if ("inGame" !== Yk) return;
        const kk = (0, qm.t)(Sm),
          mk = (0, pk.n)("appManagerUpdated|isTouchScreen", Sm),
          Gk = ((0, qm.p)() && im(), (0, qm.t)((kk => {
            kk && im()
          })));
        return () => {
          kk(), mk(), Gk()
        }
      }), [Yk]);
      const rk = function(kk) {
          const mk = (0, hk.h)(kk),
            [Gk, Qk] = (0, xk.useState)(0),
            [ck, Jk] = (0, xk.useState)(!1);
          (0, Hk.h)("gameJoined", (() => {
            (0, hk.h)(hk.b.get("gameState")) && (Qk((kk => kk + 1)), Jk(!0))
          })), (0, xk.useEffect)((() => {
            mk || Jk(!1)
          }), [mk]);
          const dk = "inGame" === kk;
          return {
            mounted: dk || mk && ck,
            shown: dk,
            key: Gk
          }
        }(Yk),
        sk = function() {
          const [, kk] = (0, xk.useState)(0);
          return (0, xk.useEffect)((() => {
            if (void 0 !== ck.JoinWaitPrewarm) return;
            let mk = !0;
            return ck.inGameUiLibrariesPromise.then((() => {
              mk && kk((kk => kk + 1))
            }), (() => {})), () => {
              mk = !1
            }
          }), []), ck.JoinWaitPrewarm
        }();
      return (0, yk.jsxs)(yk.Fragment, {
        children: [(0, hk.h)(Yk) && void 0 !== sk && (0, yk.jsx)(sk, {}), rk.mounted && (0, yk.jsx)(ck.InGameUi, {
          shown: rk.shown
        }, rk.key)]
      })
    }
  },
  13102: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Uk,
      h: () => gk
    });
    var Qk = Gk(730),
      hk = Gk(906),
      ck = Gk(757),
      xk = Gk(1266),
      Hk = Gk(434),
      Jk = Gk(2579),
      dk = Gk(3087),
      Zk = Gk(1958),
      jk = Gk(1757),
      Mk = Gk(1362),
      nk = Gk(13099),
      ek = Gk(1976),
      Xk = Gk(2005);

    function Uk(kk, mk) {
      const Gk = !0 === mk.debugResult.gameRefused,
        ck = Gk || mk.code === Qk.i.REQUEST_TO_MATCHMAKING ? (0, nk.p)(mk.message) : null;
      if (null !== ck) return Ck(kk, kk((0, nk.t)(ck)), kk(nk.r[ck])), !0;
      if (Gk) return async function(kk) {
        const {
          gameNameWithVariation: mk,
          lobbyName: Gk,
          shownLobbyName: Qk
        } = Jk.gameBridge.latest("connectedGame"), hk = "classic" === mk && (0, Hk.r)(Gk) ? Qk : await (0, dk.j)(kk, mk, Gk);
        return "" !== hk ? kk("general:cantJoinGame", {
          game: hk
        }) : kk("general:cantJoinThisGame")
      }(kk).then((Gk => {
        Ck(kk, Gk, mk.message)
      })), !0;
      const {
        joinFailure: xk
      } = mk.debugResult, Zk = "refused" === (null === xk || void 0 === xk ? void 0 : xk.at) ? xk.code : null;
      return Zk === hk.c.reviewLobbyEmpty.code ? (Ck(kk, kk("general:cantJoinThisGame"), hk.c.reviewLobbyEmpty.text), !0) : Zk === hk.c.schematicNotPublished.code ? (async function(kk, mk) {
        const Gk = lk(),
          Qk = await qk(Gk);
        if (null === Qk || Qk.gamePublished || !await async function(kk) {
            const mk = await Mk.userContextManager.getCurrentUserContext();
            return !mk.playerHasRank("developer") || mk.getPlayerName() === kk.owner.name
          }(Qk)) return void Ck(kk, kk("general:cantJoinThisGame"), mk);
        await pk(kk, "rocket-launch", kk("studio:gameNotPublishedTitle", {
          game: Qk.name
        }), kk("studio:publishInStudio"), Gk)
      }(kk, mk.message), !0) : (Zk === hk.c.schematicBanned.code || Zk === hk.c.customGameTakenDown.code) && (qk(lk()).then((mk => {
        gk(kk, mk)
      })), !0)
    }

    function gk(kk, mk) {
      !0 !== (null === mk || void 0 === mk ? void 0 : mk.takenDown) ? Ck(kk, kk("general:cantJoinThisGame"), hk.c.customGameTakenDown.text) : pk(kk, "lock", kk("studio:gameTakenDownTitle", {
        game: mk.name
      }), kk("studio:viewInStudio"), mk.schematicId)
    }

    function lk() {
      return (0, ck.t)(Jk.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function pk(kk, mk, Gk, Qk, hk) {
      !0 === await jk.NotificationProvider.showPromptPopup({
        icon: mk,
        title: Gk,
        confirmText: Qk,
        cancelText: kk("general:cancel")
      }).getResult() && (0, ek.navigatePreserveSearch)((0, Xk.p)((0, xk.e)(hk), "manage"))
    }
    async function qk(kk) {
      try {
        return await Zk.b.getGame(await Mk.userContextManager.getCurrentUserContext(), kk, !0)
      } catch (mk) {
        return (0, Zk.f)(mk) || console.error(`Failed to get game ${kk}`, mk), null
      }
    }

    function Ck(kk, mk, Gk) {
      jk.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: mk,
        subtitle: Gk,
        confirmText: kk("general:ok"),
        cancelText: ""
      })
    }
  },
  10163: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ek,
      e: () => nk,
      i: () => Mk,
      m: () => Zk,
      n: () => jk
    });
    var Qk = Gk(10177),
      hk = Gk(730),
      ck = Gk(1958),
      xk = Gk(119),
      Hk = Gk(1362),
      Jk = Gk(10170);
    const dk = "~potg";

    function Zk(kk, mk) {
      return "start" === mk.from ? kk : null !== mk.followEntityId && Qk.b.test(mk.followEntityId) ? `${kk}${dk}~${mk.followEntityId}` : `${kk}${dk}`
    }

    function jk() {
      const kk = xk.currentUrl.getSearchParam(xk.MATCH_REPLAY_PARAM);
      return null === kk ? null : (xk.currentUrl.removeSearchParam(xk.MATCH_REPLAY_PARAM), function(kk) {
        const mk = kk.indexOf(dk),
          Gk = mk < 0 ? kk : kk.slice(0, mk);
        if (!(0, Qk.k)(Gk)) return null;
        if (mk < 0) return {
          key: Gk,
          start: {
            from: "start"
          }
        };
        const hk = kk.slice(mk + dk.length);
        return "" === hk || hk.startsWith("~") ? {
          key: Gk,
          start: {
            from: "playOfTheGame",
            followEntityId: Qk.b.test(hk.slice(1)) ? hk.slice(1) : null
          }
        } : null
      }(kk))
    }

    function Mk() {
      return xk.currentUrl.getSearchParam(xk.MATCH_REPLAY_PARAM)
    }

    function nk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk();
      if (null === mk) return kk;
      const Gk = new URL(kk, window.location.origin);
      return Gk.searchParams.set(xk.MATCH_REPLAY_PARAM, mk), Gk.pathname + Gk.search + Gk.hash
    }
    async function ek(kk) {
      (0, Jk.k)(Jk.c.matchDownloading);
      try {
        return {
          bytes: await ck.b.getMatchReplay(await Hk.userContextManager.getCurrentUserContext(), kk),
          source: {
            fileName: kk.slice(kk.lastIndexOf("/") + 1),
            matchKey: kk
          }
        }
      } catch (mk) {
        const kk = mk instanceof hk.b && 435 === mk.httpCode && (0, Qk.i)(mk.responseBody) ? Jk.c.matchNotKept : Jk.c.matchDownloadFailed;
        throw new Error(kk.text, {
          cause: mk
        })
      } finally {
        (0, Jk.g)(Jk.c.matchDownloading)
      }
    }
  },
  10170: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      g: () => dk,
      k: () => Zk,
      n: () => Jk
    });
    var Qk = Gk(27);
    const hk = 1500,
      ck = 1e3,
      xk = {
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
      Hk = new Set(Object.values(xk).filter((kk => "Error" === kk.type)).map((kk => kk.text)));

    function Jk(kk) {
      return kk instanceof Error && Hk.has(kk.message) ? kk.message : void 0
    }

    function dk(kk) {
      Qk.l.Ij("hideBottomMessage", kk.text)
    }

    function Zk(kk) {
      var mk;
      const Gk = null !== (mk = kk.timeoutMs) && void 0 !== mk ? mk : "Error" === kk.type ? hk : ck;
      Qk.l.Ij("showBottomMessage", {
        message: kk.text,
        timeoutLength: Gk,
        type: kk.type
      })
    }
  },
  13145: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Jk,
      f: () => xk,
      h: () => Hk,
      j: () => ck
    });
    let Qk = Promise.resolve(),
      hk = !1;

    function ck(kk) {
      Qk = kk, hk = !1;
      const mk = () => {
        Qk === kk && (hk = !1)
      };
      kk.then(mk, mk)
    }

    function xk() {
      return Qk
    }

    function Hk() {
      hk = !0
    }

    function Jk() {
      return hk
    }
  },
  13099: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck,
      f: () => Jk,
      h: () => xk,
      l: () => Zk,
      p: () => jk,
      r: () => nk,
      t: () => Mk
    });
    var Qk = Gk(906),
      hk = Gk(7066);

    function ck(kk) {
      return xk(kk) === Qk.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function xk(kk) {
      return "object" === typeof kk && null !== kk ? kk.code : void 0
    }
    const Hk = new Set([Qk.c.failedConnectionArgs.code, Qk.c.failedConnectionArgs2.code, Qk.c.failedConnectionArgs4.code, Qk.c.failedConnectionArgs5.code]);

    function Jk(kk) {
      return "refused" === (null === kk || void 0 === kk ? void 0 : kk.at) && Hk.has(kk.code)
    }
    let dk = 0;

    function Zk() {
      return dk++, 1 === dk ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function jk(kk) {
      var mk;
      return null !== (mk = Object.keys(hk.b).find((mk => hk.b[mk] === kk))) && void 0 !== mk ? mk : null
    }

    function Mk(kk) {
      return "notWhitelisted" === kk ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const nk = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13151: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => xk
    });
    var Qk = Gk(19),
      hk = Gk(1109),
      ck = Gk(110);

    function xk() {
      const kk = Qk.b.get("clientEscMenuOptions");
      return Qk.b.get("isTouchScreen") || (0, ck.isMobile)() ? (0, hk.s)(kk) : kk.mouseSensitivity
    }
  },
  13090: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => dk,
      f: () => Jk
    });
    var Qk = Gk(450);

    function hk(kk) {
      if (!kk.startsWith("{")) return kk;
      let mk;
      try {
        mk = JSON.parse(kk)
      } catch {
        return kk
      }
      return function(kk) {
        if (null === (0, Qk.hd)(kk)) return !1;
        const {
          params: mk
        } = kk;
        return void 0 === mk || "object" === typeof mk && null !== mk && Object.values(mk).every((kk => "string" === typeof kk))
      }(mk) ? mk : kk
    }
    var ck = Gk(1424),
      xk = Gk(1480);

    function Hk(kk) {
      return (0, ck.y)(xk.e.get().getCurrentLanguageCode(), kk.translationKey, kk.params)
    }

    function Jk(kk) {
      const mk = hk(kk);
      return "string" === typeof mk ? mk : Hk(mk)
    }

    function dk(kk) {
      const mk = hk(kk);
      return "string" === typeof mk ? mk : Hk({
        translationKey: "moderation:kicked",
        params: {
          reason: Hk(mk)
        }
      })
    }
  },
  10177: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Zk,
      f: () => xk,
      i: () => hk,
      k: () => Mk
    });
    const Qk = {
      reason: "matchNotKept"
    };

    function hk(kk) {
      return "object" === typeof kk && null !== kk && kk.reason === Qk.reason
    }
    const ck = "replays/m/",
      xk = 7776e6,
      Hk = "A-Za-z0-9_",
      Jk = new RegExp(`^${ck.replace(/\//g,"\\/")}\\d{8}\\/[${Hk}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function dk(kk) {
      return "string" === typeof kk && Jk.test(kk)
    }
    const Zk = /^[0-9A-Za-z_-]{1,24}$/;
    const jk = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Jk.source})|(${jk.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function Mk(kk) {
      return dk(kk) || function(kk) {
        return "string" === typeof kk && jk.test(kk)
      }(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);