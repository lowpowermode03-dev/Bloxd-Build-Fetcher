export const id = 192;
export const ids = [192];
export const modules = {
  13418: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => Ku
    });
    var ei = Ui(2020),
      Ri = Ui(22),
      Wi = Ui(7509),
      mi = Ui(80),
      li = Ui(1928);
    var Gi = Ui(2616),
      Ii = Ui(2013),
      vi = Ui(1803),
      Si = Ui(1470),
      Pi = Ui(13425),
      Di = Ui(13429),
      Zi = Ui(13436),
      Xi = Ui(3097),
      Qi = Ui(433),
      zi = Ui(1399),
      Yi = Ui(1466),
      di = Ui(31),
      si = Ui(1515),
      Oi = Ui(2365),
      ti = Ui(121),
      Ti = Ui(829),
      qi = Ui(2958),
      gi = Ui(1755),
      ri = Ui(1915),
      ki = Ui(6440);

    function ji() {
      (0, ri.f)();
      const ii = () => {
          setTimeout(ri.t, 0)
        },
        ui = ui => {
          (function(ii) {
            return !/^F\d+$/.test(ii.key) && (0, ki.c)(ii)
          })(ui) && ii()
        };
      return window.addEventListener("click", ii), window.addEventListener("keydown", ui), () => {
        window.removeEventListener("click", ii), window.removeEventListener("keydown", ui)
      }
    }
    var ni = Ui(6738),
      Vi = Ui(7284),
      Hi = Ui(7094),
      Ei = Ui(6999),
      fi = Ui(6561),
      Ni = Ui(3120),
      yi = Ui(138),
      Ki = Ui(10430),
      ci = Ui(143),
      oi = Ui(771),
      Fi = Ui(162),
      xi = Ui(7026),
      ai = Ui(764),
      Ai = Ui(1996),
      Mi = Ui(1807),
      bi = Ui(13439),
      Ji = Ui(6373),
      wi = Ui(1366);

    function Bi() {
      (0, mi.useEffect)((() => {
        Ji.g.skipPlayWait()
      }), [])
    }

    function Li(ii) {
      let {
        onApply: ui,
        onSkip: Ui
      } = ii;
      const {
        t: ei
      } = (0, Si.H)();
      return Bi(), (0, wi.jsx)(Mi.j, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, wi.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [ei("customTexturePack:downloadPrompt"), (0, wi.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: ei("customTexturePack:authorWarning")
          }), (0, wi.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: ei("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: ui
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Ui
        }
      })
    }

    function Ci(ii) {
      let {
        onRetry: ui,
        onSkip: Ui
      } = ii;
      return Bi(), (0, wi.jsx)(Mi.j, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: ui
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Ui
        }
      })
    }
    async function iu(ii, ui) {
      let Ui = !1;
      const ei = vi.NotificationProvider.showCustomPopup({
          body: ui => ii((() => {
            Ui = !0, ui()
          }), ui),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        Ri = () => {
          ei.tearDownNotification()
        };
      return null === ui || void 0 === ui || ui.addEventListener("abort", Ri, {
        once: !0
      }), await ei.getResult(), null === ui || void 0 === ui || ui.removeEventListener("abort", Ri), Ui && !(null !== ui && void 0 !== ui && ui.aborted)
    }

    function uu() {
      return iu(((ii, ui) => (0, wi.jsx)(Li, {
        onApply: ii,
        onSkip: ui
      })))
    }
    uu.failed = (ii, ui) => {
      return (0, Ai.f)(ui) ? Promise.resolve(!1) : iu(((ii, ui) => (0, wi.jsx)(Ci, {
        onRetry: ii,
        onSkip: ui
      })), Ui);
      var Ui
    };
    let Uu = {
      wanted: !1
    };
    let eu = null;

    function Ru(ii) {
      ii.setGamePackConfirm(uu), eu = ii
    }
    var Wu = Ui(1187),
      mu = Ui(7015),
      lu = Ui(6983),
      Gu = Ui(2427),
      Iu = Ui(13444),
      vu = Ui(2396),
      Su = Ui(13450),
      Pu = Ui(3043),
      Du = Ui(13458),
      Zu = Ui(6781);
    class Xu extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var Qu = Ui(7578),
      zu = Ui(13466),
      Yu = Ui(1609),
      du = Ui(2363),
      su = Ui(13469),
      Ou = Ui(1139),
      tu = Ui(13473),
      Tu = Ui(1991),
      qu = Ui(1158),
      hu = Ui(3339),
      gu = Ui(812);

    function ru() {
      !(0, gu.d)("portrait_fov_v1") && (0, qu.j)() && ((0, gu.g)("portrait_fov_v1"), (0, hu.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, Tu.flushClientAnalyticsEvents)())
    }
    var ku = Ui(1129);

    function ju(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ki.k)();
      const Ri = (0, Ki.h)((0, yi.b)(ii, ui), ei);
      return void 0 === Ui ? Ri : (0, yi.p)(Ri, Ui)
    }

    function nu() {
      Gi.gameBridge.send("setLookSensitivity", (0, tu.d)())
    }
    const Vu = 45e3;

    function Hu(ii) {
      return Xi.e.setupDiscordLobby(ii, "classic").then((() => ({
        next: "matchmake",
        discordContext: ii
      }))).catch((ii => (console.error("Failed to setup discord lobby", ii), {
        next: "back"
      })))
    }

    function Eu(ii) {
      switch (ii.next) {
        case "joinWithContext":
          return Hu(ii.discordContext);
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

    function fu(ii) {
      if (null === ii || void 0 === ii || !ii.isError()) return !1;
      const ui = ii.asError();
      return ui.code === Qi.i.REQUEST_TO_MATCHMAKING && !(0, du.b)(ui.debugResult.error)
    }

    function Nu(ii) {
      return !0 === (null === ii || void 0 === ii ? void 0 : ii.isError()) && !0 === ii.asError().debugResult.serverWaitEnded
    }
    async function yu(ii, ui, Ui, ei) {
      const mi = (0, Qu.M)(ui);
      async function li(ii, ui, Ui, li) {
        if (li.aborted) return null;
        null === Ri.c.get("gameEntrySource") && (0, Ri.h)("directPlayUrl"), (0, bi.loadWasmPlay)().catch((() => {})), Ri.c.set({
          gameState: "findingLobby"
        }), di.h.dS("loadingScreenState", "loadingPage:findingLobby");
        const Ii = await zi.userContextManager.getCurrentUserContext();
        Ii.markTrafficCodeWanted(), Ii.playerHasRank("admin") || Gi.gameBridge.send("setRequestedReview", null), Gi.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: ui,
          discordContext: ii instanceof oi.g ? ii.getSerialisableParams() : null
        });
        const vi = Ji.g.playInputAt();
        (0, Gu.g)(null !== vi && void 0 !== vi ? vi : performance.now()), ei.fromTap = null !== vi, ei.mark("phase_join_started");
        const Si = await async function(ii, ui, Ui, ei, Ri, mi, li) {
          try {
            await (0, ku.n)(Wi.reqLibsLoadedPromise, Vu, "Required libraries timed out")
          } catch (Gi) {
            const ii = Gi instanceof ku.f ? `Required libraries still loading after ${Vu/1e3} s: ${(0,Wi.requiredLibsPending)().join(", ")}` : Gi.toString();
            return si.c.errorWithCode(ii, Qi.i.LOAD_REQUIRED_LIBS, {
              error: Gi,
              severity: "medium"
            })
          }
          return di.h.dS("matchmakeAndPlayStepCompleted", {
            step: Qi.i.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), li.mark("phase_libs"), (0, Wi.matchmakeAndPlayMaybeUnloaded)(ii, ui, Ui, ei, Ri, mi, li)
        }(ii, ui, Ui, Ii, li, mi, ei), Pi = Si.isError() ? Si.asError() : null;
        if (li.aborted) return Pi && (0, Su.h)(Si), Gi.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== Pi && void 0 !== Pi && Pi.debugResult.YU) return console.log("Join cancelled:", Pi.message), null;
        if (Pi) return Si;
        const {
          gameNameWithVariation: Di,
          lobbyName: Zi
        } = Si.getValue();
        return nu(), (0, Yu.jb)().setGameViewShown(!0), Ii.recordJoin(Di, Zi), (0, xi.f)(Di), (0, gi.S)(), Si
      }
      return mi && (0, Ri.h)("updateRejoin"), (0, Pu.k)((async Ri => {
        ei.mark("phase_prepared");
        const Wi = Yi.h.waitOnCheckFromPlay();
        try {
          var Ii;
          let ei = ii,
            Wi = await li(ei, ui, Ui, Ri);
          for (let ii = 0; mi && ii < Qu.j; ii++) {
            if (Nu(Wi)) {
              if ("string" !== typeof ei || !(0, ai.G)(ei)) break;
              ii = Qu.j - 1, (0, zu.l)(Ri)
            }
            if (!fu(Wi) || !await (0, Qu.Q)((0, Qu.r)(ii), Ri)) break;
            ei = (0, Qu.v)(ei, ii + 1, "string" === typeof ei && (0, ai.G)(ei)), Wi = await li(ei, ui, Ui, Ri)
          }
          return null !== (Ii = Wi) && void 0 !== Ii && Ii.isError() && (0, Su.h)(Wi), Wi
        } catch (vi) {
          if ((0, vu.reportClientError)("matchmake_failed", vi, "unexpected"), Gi.gameBridge.send("leaveGame", {
              reloadPath: Ri.aborted ? null : "/"
            }), Ri.aborted) return null;
          throw vi
        } finally {
          Wi()
        }
      }), (async ii => {
        var Ui;
        if (mi) return;
        const ei = (0, gi.H)();
        null !== ei && (await ei, ii.aborted) || (null !== (Ui = ci.d[ui]) && void 0 !== Ui && Ui.playAdBeforeMatchmaking ? (Ji.g.skipPlayWait(), await new Promise((ii => {
          (0, gi.jb)((() => {
            ii(!0)
          }), "video_start")
        }))) : (0, gi.jb)((() => {}), "video_start"))
      }))
    }

    function Ku() {
      const {
        t: ii
      } = (0, Si.H)(), ui = (0, Ii.useNavigatePreserveSearch)(), Ui = (0, ei.x)(), Xi = (0, ei.C)(), Yi = (0, mi.useRef)({
        t: ii,
        navigate: ui
      });
      Yi.current = {
        t: ii,
        navigate: ui
      };
      const ki = (0, mi.useRef)("");
      ki.current = Ui.pathname + Ui.search;
      const {
        gameState: yi,
        clientEscMenuOptions: oi
      } = (0, Ri.j)(["gameState", "clientEscMenuOptions"]), xi = (0, mi.useRef)(null), Ai = (0, mi.useRef)(!1), Mi = (0, mi.useRef)(!1), [Bi, Li] = (0, mi.useState)(0);
      (0, li.h)(Yu.e, (() => {
        Mi.current = !0, Li((ii => ii + 1))
      })), (0, mi.useEffect)((() => () => {
        di.h.dS("leftPlayPage")
      }), []), (0, Pu.n)(), (0, Pu.q)(), (0, mi.useEffect)((() => {
        let ii = !0;
        return (0, bi.loadWasmPlay)().then((ui => {
          ii && Ru(ui)
        })).catch((() => {})), () => {
          var ui;
          ii = !1, Uu.wanted = !1, null === (ui = eu) || void 0 === ui || ui.setGamePackConfirm(null), eu = null
        }
      }), []), (0, mi.useEffect)((() => {
        var ii, ui, ei, mi;
        const li = Mi.current;
        Mi.current = !1;
        const {
          t: Si,
          navigate: ri
        } = Yi.current, ji = (0, Wu.n)(Xi, Ui.search);
        if (Xi.lobbyName && !new URLSearchParams(Ui.search).has("lobby")) return void ri(ju(ji.gameNameWithVariation, ji.lobbyName, ji.review), {
          replace: !0
        });
        let ni = Promise.resolve({
          next: "matchmake"
        });
        const yi = (0, Wu.g)(Ui.pathname, ji.lobbyName, Ri.c.get("discordContext"));
        if (Ui.pathname === Wu.c) {
          if (null === yi) return void ri("/")
        } else if (!ji.gameNameWithVariation || !(0, ai.D)(ji.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${ji.gameNameWithVariation}`), void ri(-1);
        const oi = xi.current;
        if (!li && null !== oi && ji.gameNameWithVariation === oi.gameNameWithVariation && ji.lobbyName === oi.lobbyName) return;
        if (Gi.gameBridge.latest("connectedGame").replay) return void(0, Pu.i)(null);
        if ("releaseCountdown" === (null === (ii = (0, Ni.j)(ji.gameNameWithVariation)) || void 0 === ii ? void 0 : ii.type)) return console.error(`Game hasn't been released yet: ${ji.gameNameWithVariation}`), void ri(-1);
        null !== yi ? ni = Hu(yi) : (0, Ti.isDiscordClient)() && (0, Wu.i)(ji.lobbyName) && (ni = (0, Wu.l)(ji.lobbyName, {
          getActivitySdk: () => gi.bloxdSdkManager.discordActivity(),
          getUserContext: () => zi.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: mu.d
        }).then(Eu, (() => ({
          next: "matchmake"
        }))));
        const Bi = Ai.current;
        Ai.current = !1, (0, gi.P)(), Gi.gameBridge.send("setRequestedReview", null !== (ui = ji.review) && void 0 !== ui ? ui : null), Ri.c.set({
          gameState: "loadingScreen"
        });
        const Li = function() {
            Uu.wanted = !1;
            const ii = {
              wanted: !0
            };
            return Uu = ii, () => ii.wanted
          }(),
          Ci = new Iu.e,
          iu = ji.gameNameWithVariation,
          uu = void 0 !== iu && (0, Fi.j)(iu);
        let eu = Promise.resolve();
        if (iu) {
          const ii = Promise.all([(0, bi.loadWasmPlay)(), zi.userContextManager.getCurrentUserContext()]).then((ii => {
            let [ui, Ui] = ii;
            if (Ci.mark("phase_pack_begin"), Li()) return (0, su.i)(), Ru(ui), ui.packForGame(iu, Ui, Li)
          })).catch((ii => {
            console.error("Failed to check for custom texture pack", ii)
          })).then((() => {
            Ci.mark("phase_pack")
          }));
          eu = ii;
          const ui = uu ? ii : (0, bi.loadWasmPlay)().catch((() => {})),
            Ui = ni;
          ni = ui.then((() => Ui))
        }(0, su.k)(eu);
        const vu = {
          game: ji.gameNameWithVariation,
          custom: uu,
          lobbyName: null !== (ei = ji.lobbyName) && void 0 !== ei ? ei : null,
          direct: null !== ji.directJoinVmUrl && void 0 !== ji.directJoinVmUrl,
          discord: null !== yi || (0, Wu.i)(ji.lobbyName),
          adBeforeMatchmaking: void 0 !== iu && !0 === (null === (mi = ci.d[iu]) || void 0 === mi ? void 0 : mi.playAdBeforeMatchmaking),
          afterAnother: null !== xi.current || (0, Pu.d)()
        };
        (0, Du.m)(null), (0, Zu.c)();
        const Su = void 0 === (Qu = vu).game || Qu.custom || Qu.direct || Qu.discord || Qu.adBeforeMatchmaking || Qu.afterAnother ? null : () => {
          (0, Gu.d)(function() {
            var ii;
            return null !== (ii = Ji.g.playInputAt()) && void 0 !== ii ? ii : performance.now()
          }()),
          function(ii, ui, Ui, ei) {
            const Ri = (0, Du.l)();
            Wi.matchmakingLibrariesPromise.then((ii => {
              ii.loadGameAheadOfCode(ui, ei)
            })).catch((() => {})), (0, Du.m)({
              key: (0, Du.h)(ii, ui),
              settled: Promise.all([Wi.matchmakingLibrariesPromise, zi.userContextManager.getCurrentUserContext()]).then((ei => {
                let [Wi, mi] = ei;
                if ((0, Du.l)() !== Ri) throw new Xu;
                return Ui.mark("phase_ahead_sent"), Wi.matchmakeForAhead(ii, ui, mi).then((ii => (Ui.markAnswer("ahead", ii), ii)))
              })).catch((ii => ({
                result: ii instanceof Xu ? si.c.errorWithCode(ii.message, Qi.i.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  YU: !0
                }) : si.c.errorWithCode(String(ii), Qi.i.REQUEST_TO_MATCHMAKING, {
                  error: ii,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(vu.lobbyName, vu.game, Ci, Tu)
        };
        var Qu;
        const zu = null !== xi.current;
        xi.current = null, (0, Pu.i)(null);
        const Yu = () => {
          Bi || Gi.gameBridge.latest("connectedGame").review ? (0, Ii.navigateToHomePage)() : (Ai.current = zu, ri(-1))
        };
        let Ou = !1;
        const tu = Ui.pathname + Ui.search,
          Tu = () => !Ou && ki.current === tu;
        return (0, Du.d)(ni, Su, (ii => {
          let {
            next: ui,
            discordContext: Ui
          } = ii;
          Tu() && (Ci.mark("phase_gate"), "matchmake" === ui ? yu(null !== Ui && void 0 !== Ui ? Ui : ji.lobbyName, Ui ? "classic" : ji.gameNameWithVariation, ji.directJoinVmUrl, Ci).then((ii => {
            if (null !== ii && Tu())
              if (ii.isError()) {
                var ui, Ui;
                const ei = ii.asError(),
                  Wi = null !== (ui = ei.debugResult.severity) && void 0 !== ui ? ui : "high";
                if (di.h.dS("joinFailed", {
                    step: null !== (Ui = ei.code) && void 0 !== Ui ? Ui : null,
                    severity: Wi
                  }), (0, du.b)(ei.debugResult.error)) return void du.c.reload();
                if (ei.code === Qi.i.SHADER_PACK) return void(0, lu.e)(ei.message, ri);
                const mi = Ri.c.get("gameEntrySource"),
                  li = (0, Ki.k)(),
                  Ii = ei.code === Qi.i.INITIALISE_WEBGL ? (0, Hi.d)() : null,
                  {
                    error: Xi
                  } = ei.debugResult;
                let zi;
                if ((0, Zi.d)(Si, ei)) zi = Promise.resolve(!1);
                else if (null !== Ii) zi = (0, Hi.k)(Ii);
                else if (Xi instanceof fi.n) zi = (0, Ei.i)(Xi);
                else {
                  let ii;
                  switch (Wi) {
                    case "low":
                      ii = "face-diagonal-mouth";
                      break;
                    case "medium":
                      ii = "face-worried";
                      break;
                    case "high":
                      ii = "face-dizzy"
                  }
                  const ui = Xi instanceof ku.f;
                  let Ui = (0, Pi.f)(ei.message);
                  ui ? Ui = Si("general:gameFilesStalled") : ei.debugResult.gameServerUnreachable ? Ui = Si((0, ti.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, Di.h)(ei.debugResult.joinFailure) && (Ui = Si((0, Di.l)()));
                  zi = vi.NotificationProvider.showPromptPopup({
                    icon: ii,
                    title: Qi.C[ei.code],
                    subtitle: (0, wi.jsxs)(wi.Fragment, {
                      children: [Ui, Xi instanceof Error && !ui && (0, wi.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, wi.jsx)(Vi.e, {
                          errorString: Xi.stack
                        })
                      })]
                    }),
                    confirmText: Si("general:tryAgain"),
                    cancelText: Si("general:cancel")
                  }).getResult().then((ii => !0 === ii))
                }
                zi.then((ii => {
                  if (ii) {
                    (0, Ri.h)(mi);
                    const ii = ju(ji.gameNameWithVariation, ji.lobbyName, ji.review, li);
                    "low" === Wi ? ri(ii) : (0, Oi.reloadBloxd)(ii)
                  }
                })), Gi.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), Yu()
              } else {
                const {
                  gameNameWithVariation: ui,
                  lobbyName: Ui
                } = ii.getValue();
                xi.current = {
                  gameNameWithVariation: ui,
                  lobbyName: Ui
                };
                const ei = ju(ui, Ui, ji.review);
                ri(ei, {
                  replace: !0
                })
              }
          })).catch((ii => {
            if (!Tu()) return;
            di.h.dS("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const ui = (0, Ki.k)();
            vi.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, wi.jsxs)(wi.Fragment, {
                children: [Si("homePage:pleaseCopyError"), (0, wi.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, wi.jsx)(Vi.e, {
                    errorString: ii.stack
                  })
                })]
              }),
              confirmText: Si("general:tryAgain"),
              cancelText: Si("general:cancel")
            }).getResult().then((ii => {
              !0 === ii && (0, Oi.reloadBloxd)(ju(ji.gameNameWithVariation, ji.lobbyName, ji.review, ui))
            })), Yu()
          })) : "discordLogin" === ui ? ((0, qi.b)(), (0, Ii.navigateToHomePage)()) : ri(-1))
        }), Tu), () => {
          Ou = !0
        }
      }), [Xi, Ui.search, Ui.pathname, Bi]), (0, mi.useEffect)((() => {
        const ii = "inGame" === yi && (0, ni.j)();
        oi.disableFullscreen && (0, ri.h)() ? (0, ri.k)() : oi.disableFullscreen || !(0, ri.j)() || ii || (0, ri.u)({
          automatic: !0
        })
      }), [yi, oi]), (0, mi.useEffect)((() => {
        if ("inGame" === yi && !oi.disableFullscreen && !(0, ti.isMobile)()) return ji()
      }), [yi, oi.disableFullscreen]), (0, mi.useEffect)((() => {
        "inGame" === yi && nu()
      }), [yi, oi]), (0, mi.useEffect)((() => {
        if ("inGame" !== yi) return;
        const ii = (0, Ou.u)(nu),
          ui = (0, di.k)("appManagerUpdated|isTouchScreen", nu),
          Ui = ((0, Ou.p)() && ru(), (0, Ou.u)((ii => {
            ii && ru()
          })));
        return () => {
          ii(), ui(), Ui()
        }
      }), [yi]);
      const Ci = function(ii) {
          const ui = (0, Ri.g)(ii),
            [Ui, ei] = (0, mi.useState)(0),
            [Wi, Gi] = (0, mi.useState)(!1);
          (0, li.h)("gameJoined", (() => {
            (0, Ri.g)(Ri.c.get("gameState")) && (ei((ii => ii + 1)), Gi(!0))
          })), (0, mi.useEffect)((() => {
            ui || Gi(!1)
          }), [ui]);
          const Ii = "inGame" === ii;
          return {
            mounted: Ii || ui && Wi,
            shown: Ii,
            key: Ui
          }
        }(yi),
        iu = function() {
          const [, ii] = (0, mi.useState)(0);
          return (0, mi.useEffect)((() => {
            if (void 0 !== Wi.JoinWaitPrewarm) return;
            let ui = !0;
            return Wi.inGameUiLibrariesPromise.then((() => {
              ui && ii((ii => ii + 1))
            }), (() => {})), () => {
              ui = !1
            }
          }), []), Wi.JoinWaitPrewarm
        }();
      return (0, wi.jsxs)(wi.Fragment, {
        children: [(0, Ri.g)(yi) && void 0 !== iu && (0, wi.jsx)(iu, {}), Ci.mounted && (0, wi.jsx)(Wi.InGameUi, {
          shown: Ci.shown
        }, Ci.key)]
      })
    }
  },
  13436: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Qi,
      g: () => zi
    });
    var ei = Ui(433),
      Ri = Ui(914),
      Wi = Ui(162),
      mi = Ui(1294),
      li = Ui(764),
      Gi = Ui(2616),
      Ii = Ui(3120),
      vi = Ui(1996),
      Si = Ui(1803),
      Pi = Ui(1399),
      Di = Ui(13429),
      Zi = Ui(2013),
      Xi = Ui(2038);

    function Qi(ii, ui) {
      const Ui = !0 === ui.debugResult.gameRefused,
        Wi = Ui || ui.code === ei.i.REQUEST_TO_MATCHMAKING ? (0, Di.m)(ui.message) : null;
      if (null !== Wi) return Oi(ii, ii((0, Di.r)(Wi)), ii(Di.p[Wi])), !0;
      if (Ui) return async function(ii) {
        const {
          gameNameWithVariation: ui,
          lobbyName: Ui,
          shownLobbyName: ei
        } = Gi.gameBridge.latest("connectedGame"), Ri = "classic" === ui && (0, li.z)(Ui) ? ei : await (0, Ii.f)(ii, ui, Ui);
        return "" !== Ri ? ii("general:cantJoinGame", {
          game: Ri
        }) : ii("general:cantJoinThisGame")
      }(ii).then((Ui => {
        Oi(ii, Ui, ui.message)
      })), !0;
      const {
        joinFailure: mi
      } = ui.debugResult, vi = "refused" === (null === mi || void 0 === mi ? void 0 : mi.at) ? mi.code : null;
      return vi === Ri.d.reviewLobbyEmpty.code ? (Oi(ii, ii("general:cantJoinThisGame"), Ri.d.reviewLobbyEmpty.text), !0) : vi === Ri.d.schematicNotPublished.code ? (async function(ii, ui) {
        const Ui = Yi(),
          ei = await si(Ui);
        if (null === ei || ei.gamePublished || !await async function(ii) {
            const ui = await Pi.userContextManager.getCurrentUserContext();
            return !ui.playerHasRank("developer") || ui.getPlayerName() === ii.owner.name
          }(ei)) return void Oi(ii, ii("general:cantJoinThisGame"), ui);
        await di(ii, "rocket-launch", ii("studio:gameNotPublishedTitle", {
          game: ei.name
        }), ii("studio:publishInStudio"), Ui)
      }(ii, ui.message), !0) : (vi === Ri.d.schematicBanned.code || vi === Ri.d.customGameTakenDown.code) && (si(Yi()).then((ui => {
        zi(ii, ui)
      })), !0)
    }

    function zi(ii, ui) {
      !0 !== (null === ui || void 0 === ui ? void 0 : ui.takenDown) ? Oi(ii, ii("general:cantJoinThisGame"), Ri.d.customGameTakenDown.text) : di(ii, "lock", ii("studio:gameTakenDownTitle", {
        game: ui.name
      }), ii("studio:viewInStudio"), ui.schematicId)
    }

    function Yi() {
      return (0, Wi.t)(Gi.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function di(ii, ui, Ui, ei, Ri) {
      !0 === await Si.NotificationProvider.showPromptPopup({
        icon: ui,
        title: Ui,
        confirmText: ei,
        cancelText: ii("general:cancel")
      }).getResult() && (0, Zi.navigatePreserveSearch)((0, Xi.w)((0, mi.b)(Ri), "manage"))
    }
    async function si(ii) {
      try {
        return await vi.d.getGame(await Pi.userContextManager.getCurrentUserContext(), ii, !0)
      } catch (ui) {
        return (0, vi.f)(ui) || console.error(`Failed to get game ${ii}`, ui), null
      }
    }

    function Oi(ii, ui, Ui) {
      Si.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: ui,
        subtitle: Ui,
        confirmText: ii("general:ok"),
        cancelText: ""
      })
    }
  },
  10430: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Xi,
      h: () => Zi,
      k: () => Di,
      o: () => Si,
      q: () => Pi
    });
    var ei = Ui(10443),
      Ri = Ui(433),
      Wi = Ui(1996),
      mi = Ui(135),
      li = Ui(1399),
      Gi = Ui(10435);
    const Ii = "~potg",
      vi = "~start";

    function Si(ii, ui) {
      const {
        from: Ui,
        followEntityId: Ri
      } = ui, Wi = null !== Ri && ei.e.test(Ri) ? `~${Ri}` : "";
      return "start" === Ui ? "" === Wi ? ii : `${ii}${vi}${Wi}` : `${ii}${Ii}${Wi}`
    }

    function Pi() {
      const ii = mi.currentUrl.getSearchParam(mi.MATCH_REPLAY_PARAM);
      return null === ii ? null : (mi.currentUrl.removeSearchParam(mi.MATCH_REPLAY_PARAM), function(ii) {
        const ui = ii.includes(vi),
          Ui = ui ? vi : Ii,
          Ri = ii.indexOf(Ui),
          Wi = Ri < 0 ? ii : ii.slice(0, Ri);
        if (!(0, ei.m)(Wi)) return null;
        if (Ri < 0) return {
          key: Wi,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const mi = ii.slice(Ri + Ui.length);
        return "" === mi || mi.startsWith("~") ? {
          key: Wi,
          start: {
            from: ui ? "start" : "playOfTheGame",
            followEntityId: ei.e.test(mi.slice(1)) ? mi.slice(1) : null
          }
        } : null
      }(ii))
    }

    function Di() {
      return mi.currentUrl.getSearchParam(mi.MATCH_REPLAY_PARAM)
    }

    function Zi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Di();
      if (null === ui) return ii;
      const Ui = new URL(ii, window.location.origin);
      return Ui.searchParams.set(mi.MATCH_REPLAY_PARAM, ui), Ui.pathname + Ui.search + Ui.hash
    }
    async function Xi(ii) {
      (0, Gi.h)(Gi.c.matchDownloading);
      try {
        return {
          bytes: await Wi.d.getMatchReplay(await li.userContextManager.getCurrentUserContext(), ii),
          source: {
            fileName: ii.slice(ii.lastIndexOf("/") + 1),
            matchKey: ii
          }
        }
      } catch (ui) {
        const ii = ui instanceof Ri.d && 435 === ui.httpCode && (0, ei.k)(ui.responseBody) ? Gi.c.matchNotKept : Gi.c.matchDownloadFailed;
        throw new Error(ii.text, {
          cause: ui
        })
      } finally {
        (0, Gi.d)(Gi.c.matchDownloading)
      }
    }
  },
  10435: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi,
      d: () => Ii,
      h: () => vi,
      j: () => Gi
    });
    var ei = Ui(31);
    const Ri = 1500,
      Wi = 1e3,
      mi = {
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
      li = new Set(Object.values(mi).filter((ii => "Error" === ii.type)).map((ii => ii.text)));

    function Gi(ii) {
      return ii instanceof Error && li.has(ii.message) ? ii.message : void 0
    }

    function Ii(ii) {
      ei.h.dS("hideBottomMessage", ii.text)
    }

    function vi(ii) {
      var ui;
      const Ui = null !== (ui = ii.timeoutMs) && void 0 !== ui ? ui : "Error" === ii.type ? Ri : Wi;
      ei.h.dS("showBottomMessage", {
        message: ii.text,
        timeoutLength: Ui,
        type: ii.type
      })
    }
  },
  13469: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi,
      f: () => mi,
      i: () => li,
      k: () => Wi
    });
    let ei = Promise.resolve(),
      Ri = !1;

    function Wi(ii) {
      ei = ii, Ri = !1;
      const ui = () => {
        ei === ii && (Ri = !1)
      };
      ii.then(ui, ui)
    }

    function mi() {
      return ei
    }

    function li() {
      Ri = !0
    }

    function Gi() {
      return Ri
    }
  },
  13429: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi,
      h: () => Gi,
      k: () => mi,
      l: () => vi,
      m: () => Si,
      p: () => Di,
      r: () => Pi
    });
    var ei = Ui(914),
      Ri = Ui(7387);

    function Wi(ii) {
      return mi(ii) === ei.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function mi(ii) {
      return "object" === typeof ii && null !== ii ? ii.code : void 0
    }
    const li = new Set([ei.d.failedConnectionArgs.code, ei.d.failedConnectionArgs2.code, ei.d.failedConnectionArgs4.code, ei.d.failedConnectionArgs5.code]);

    function Gi(ii) {
      return "refused" === (null === ii || void 0 === ii ? void 0 : ii.at) && li.has(ii.code)
    }
    let Ii = 0;

    function vi() {
      return Ii++, 1 === Ii ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Si(ii) {
      var ui;
      return null !== (ui = Object.keys(Ri.c).find((ui => Ri.c[ui] === ii))) && void 0 !== ui ? ui : null
    }

    function Pi(ii) {
      return "notWhitelisted" === ii ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Di = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13473: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi
    });
    var ei = Ui(22),
      Ri = Ui(1139),
      Wi = Ui(121);

    function mi() {
      const ii = ei.c.get("clientEscMenuOptions");
      return ei.c.get("isTouchScreen") || (0, Wi.isMobile)() ? (0, Ri.s)(ii) : ii.mouseSensitivity
    }
  },
  13425: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ii,
      f: () => Gi
    });
    var ei = Ui(171);

    function Ri(ii) {
      if (!ii.startsWith("{")) return ii;
      let ui;
      try {
        ui = JSON.parse(ii)
      } catch {
        return ii
      }
      return function(ii) {
        if (null === (0, ei.Ed)(ii)) return !1;
        const {
          params: ui
        } = ii;
        return void 0 === ui || "object" === typeof ui && null !== ui && Object.values(ui).every((ii => "string" === typeof ii))
      }(ui) ? ui : ii
    }
    var Wi = Ui(1470),
      mi = Ui(1521);

    function li(ii) {
      return (0, Wi.C)(mi.d.get().getCurrentLanguageCode(), ii.translationKey, ii.params)
    }

    function Gi(ii) {
      const ui = Ri(ii);
      return "string" === typeof ui ? ui : li(ui)
    }

    function Ii(ii) {
      const ui = Ri(ii);
      return "string" === typeof ui ? ui : li({
        translationKey: "moderation:kicked",
        params: {
          reason: li(ui)
        }
      })
    }
  },
  10443: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => vi,
      i: () => mi,
      k: () => Ri,
      m: () => Pi
    });
    const ei = {
      reason: "matchNotKept"
    };

    function Ri(ii) {
      return "object" === typeof ii && null !== ii && ii.reason === ei.reason
    }
    const Wi = "replays/m/",
      mi = 7776e6,
      li = "A-Za-z0-9_",
      Gi = new RegExp(`^${Wi.replace(/\//g,"\\/")}\\d{8}\\/[${li}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Ii(ii) {
      return "string" === typeof ii && Gi.test(ii)
    }
    const vi = /^[0-9A-Za-z_-]{1,24}$/;
    const Si = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Gi.source})|(${Si.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function Pi(ii) {
      return Ii(ii) || function(ii) {
        return "string" === typeof ii && Si.test(ii)
      }(ii)
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);