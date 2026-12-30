export const id = 151;
export const ids = [150, 151];
export const modules = {
  13698: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => rd
    });
    var sw = xw(2138),
      Kw = xw(14),
      ow = xw(7850),
      vw = xw(66),
      Ow = xw(2038);
    var Ww = xw(2826),
      Sw = xw(2125),
      Cw = xw(1897),
      Hw = xw(1567),
      bw = xw(13704),
      mw = xw(13707),
      Dw = xw(13716),
      Yw = xw(3292),
      tw = xw(456),
      Mw = xw(1481),
      nw = xw(1561),
      Vw = xw(17),
      Iw = xw(1612),
      Nw = xw(2579),
      Pw = xw(106),
      yw = xw(879),
      Ew = xw(3159),
      fw = xw(1838),
      Jw = xw(2024),
      pw = xw(6668);

    function Tw() {
      (0, Jw.g)();
      const ww = () => {
          setTimeout(Jw.x, 0)
        },
        dw = dw => {
          (function(ww) {
            return !/^F\d+$/.test(ww.key) && (0, pw.c)(ww)
          })(dw) && ww()
        };
      return window.addEventListener("click", ww), window.addEventListener("keydown", dw), () => {
        window.removeEventListener("click", ww), window.removeEventListener("keydown", dw)
      }
    }
    var Uw = xw(7026),
      iw = xw(7611),
      aw = xw(7410),
      Aw = xw(7325),
      jw = xw(6820),
      hw = xw(3303),
      qw = xw(122),
      uw = xw(10790),
      rw = xw(125),
      lw = xw(810),
      kw = xw(156),
      Qw = xw(7347),
      Rw = xw(801),
      zw = xw(2100),
      ew = xw(1904),
      Gw = xw(13719),
      Fw = xw(6590),
      Zw = xw(1446);

    function Xw() {
      (0, vw.useEffect)((() => {
        Fw.e.skipPlayWait()
      }), [])
    }

    function Bw(ww) {
      let {
        onApply: dw,
        onSkip: xw
      } = ww;
      const {
        t: sw
      } = (0, Hw.I)();
      return Xw(), (0, Zw.jsx)(ew.j, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, Zw.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [sw("customTexturePack:downloadPrompt"), (0, Zw.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: sw("customTexturePack:authorWarning")
          }), (0, Zw.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: sw("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: dw
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: xw
        }
      })
    }

    function Lw(ww) {
      let {
        onRetry: dw,
        onSkip: xw
      } = ww;
      return Xw(), (0, Zw.jsx)(ew.j, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: dw
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: xw
        }
      })
    }
    async function gw(ww, dw) {
      let xw = !1;
      const sw = Cw.NotificationProvider.showCustomPopup({
          body: dw => ww((() => {
            xw = !0, dw()
          }), dw),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        Kw = () => {
          sw.tearDownNotification()
        };
      return null === dw || void 0 === dw || dw.addEventListener("abort", Kw, {
        once: !0
      }), await sw.getResult(), null === dw || void 0 === dw || dw.removeEventListener("abort", Kw), xw && !(null !== dw && void 0 !== dw && dw.aborted)
    }

    function wd() {
      return gw(((ww, dw) => (0, Zw.jsx)(Bw, {
        onApply: ww,
        onSkip: dw
      })))
    }
    wd.failed = (ww, dw) => {
      return (0, zw.g)(dw) ? Promise.resolve(!1) : gw(((ww, dw) => (0, Zw.jsx)(Lw, {
        onRetry: ww,
        onSkip: dw
      })), xw);
      var xw
    };
    let dd = {
      wanted: !1
    };
    let xd = null;

    function sd(ww) {
      ww.setGamePackConfirm(wd), xd = ww
    }
    var Kd = xw(1248),
      od = xw(2731),
      vd = xw(2713),
      Od = xw(7321),
      Wd = xw(2637),
      Sd = xw(13726),
      Cd = xw(2606),
      Hd = xw(13734),
      bd = xw(3229),
      md = xw(13743),
      Dd = xw(7067);
    class Yd extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var td = xw(7961),
      cd = xw(13747),
      Md = xw(1693),
      nd = xw(2572),
      Vd = xw(13752),
      Id = xw(1183),
      Nd = xw(13755),
      Pd = xw(2091),
      yd = xw(1208),
      Ed = xw(4138),
      fd = xw(858);

    function Jd() {
      !(0, fd.g)("portrait_fov_v1") && (0, yd.i)() && ((0, fd.k)("portrait_fov_v1"), (0, Ed.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, Pd.flushClientAnalyticsEvents)())
    }
    var pd = xw(1173);

    function Td(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, uw.g)();
      const Kw = (0, uw.c)((0, qw.c)(ww, dw), sw);
      return void 0 === xw ? Kw : (0, qw.r)(Kw, xw)
    }

    function Ud() {
      Ww.gameBridge.send("setLookSensitivity", (0, Nd.b)())
    }
    const Ad = 45e3;

    function jd(ww, dw) {
      return Yw.c.setupDiscordLobby(ww, "classic").then((() => ({
        next: "matchmake",
        discordContext: ww
      }))).catch((async ww => {
        if (console.error("Failed to setup discord lobby", ww), null !== Kw.c.get("discordContext") || !dw()) return {
          next: "back"
        };
        const xw = await (0, vd.b)();
        return null === xw ? {
          next: "home"
        } : jd(xw, dw)
      }))
    }

    function hd(ww) {
      if (null === ww || void 0 === ww || !ww.isError()) return !1;
      const dw = ww.asError();
      return dw.code === tw.n.REQUEST_TO_MATCHMAKING && !(0, nd.b)(dw.debugResult.error)
    }

    function qd(ww) {
      return !0 === (null === ww || void 0 === ww ? void 0 : ww.isError()) && !0 === ww.asError().debugResult.serverWaitEnded
    }
    async function ud(ww, dw, xw, sw) {
      const vw = (0, td.Q)(dw);
      async function Ow(ww, dw, xw, Ow) {
        if (Ow.aborted) return null;
        null === Kw.c.get("gameEntrySource") && (0, Kw.k)("directPlayUrl"), (0, Gw.loadWasmPlay)().catch((() => {})), Kw.c.set({
          gameState: "findingLobby"
        }), Vw.m.Mb("loadingScreenState", "loadingPage:findingLobby");
        const Sw = await Mw.userContextManager.getCurrentUserContext();
        Sw.markTrafficCodeWanted(), Sw.playerHasRank("admin") || Ww.gameBridge.send("setRequestedReview", null), Ww.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: dw,
          discordContext: ww instanceof lw.g ? ww.getSerialisableParams() : null
        });
        const Cw = Fw.e.playInputAt();
        (0, Wd.i)(null !== Cw && void 0 !== Cw ? Cw : performance.now()), sw.fromTap = null !== Cw, sw.mark("phase_join_started");
        const Hw = await async function(ww, dw, xw, sw, Kw, vw, Ow) {
          try {
            await (0, pd.m)(ow.reqLibsLoadedPromise, Ad, "Required libraries timed out")
          } catch (Ww) {
            const ww = Ww instanceof pd.h ? `Required libraries still loading after ${Ad/1e3} s: ${(0,ow.requiredLibsPending)().join(", ")}` : Ww.toString();
            return Iw.b.errorWithCode(ww, tw.n.LOAD_REQUIRED_LIBS, {
              error: Ww,
              severity: "medium"
            })
          }
          return Vw.m.Mb("matchmakeAndPlayStepCompleted", {
            step: tw.n.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), Ow.mark("phase_libs"), (0, ow.matchmakeAndPlayMaybeUnloaded)(ww, dw, xw, sw, Kw, vw, Ow)
        }(ww, dw, xw, Sw, Ow, vw, sw), bw = Hw.isError() ? Hw.asError() : null;
        if (Ow.aborted) return bw && (0, Hd.h)(Hw), Ww.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== bw && void 0 !== bw && bw.debugResult.Sw) return console.log("Join cancelled:", bw.message), null;
        if (bw) return Hw;
        const {
          gameNameWithVariation: mw,
          lobbyName: Dw
        } = Hw.getValue();
        return Ud(), (0, Md.Bb)().setGameViewShown(!0), Sw.recordJoin(mw, Dw), (0, Qw.d)(mw), (0, fw.X)(), Hw
      }
      return vw && (0, Kw.k)("updateRejoin"), (0, bd.m)((async Kw => {
        sw.mark("phase_prepared");
        const ow = nw.j.waitOnCheckFromPlay();
        try {
          var Sw;
          let sw = ww,
            ow = await Ow(sw, dw, xw, Kw);
          for (let ww = 0; vw && ww < td.m; ww++) {
            if (qd(ow)) {
              if ("string" !== typeof sw || !(0, Rw.D)(sw)) break;
              ww = td.m - 1, (0, cd.i)(Kw)
            }
            if (!hd(ow) || !await (0, td.R)((0, td.v)(ww), Kw)) break;
            sw = (0, td.z)(sw, ww + 1, "string" === typeof sw && (0, Rw.D)(sw)), ow = await Ow(sw, dw, xw, Kw)
          }
          return null !== (Sw = ow) && void 0 !== Sw && Sw.isError() && (0, Hd.h)(ow), ow
        } catch (Cw) {
          if ((0, Cd.reportClientError)("matchmake_failed", Cw, "unexpected"), Ww.gameBridge.send("leaveGame", {
              reloadPath: Kw.aborted ? null : "/"
            }), Kw.aborted) return null;
          throw Cw
        } finally {
          ow()
        }
      }), (async ww => {
        var xw;
        if (vw) return;
        const sw = (0, fw.L)();
        null !== sw && (await sw, ww.aborted) || (null !== (xw = rw.c[dw]) && void 0 !== xw && xw.playAdBeforeMatchmaking ? (Fw.e.skipPlayWait(), await new Promise((ww => {
          (0, fw.nb)((() => {
            ww(!0)
          }), "video_start")
        }))) : (0, fw.nb)((() => {}), "video_start"))
      }))
    }

    function rd() {
      const {
        t: ww
      } = (0, Hw.I)(), dw = (0, Sw.useNavigatePreserveSearch)(), xw = (0, sw.s)(), Yw = (0, sw.C)(), nw = (0, vw.useRef)({
        t: ww,
        navigate: dw
      });
      nw.current = {
        t: ww,
        navigate: dw
      };
      const pw = (0, vw.useRef)("");
      pw.current = xw.pathname + xw.search;
      const {
        gameState: qw,
        clientEscMenuOptions: lw
      } = (0, Kw.o)(["gameState", "clientEscMenuOptions"]), Qw = (0, vw.useRef)(null), zw = (0, vw.useRef)(!1), ew = (0, vw.useRef)(!1), [Xw, Bw] = (0, vw.useState)(0);
      (0, Ow.h)(Md.c, (() => {
        ew.current = !0, Bw((ww => ww + 1))
      })), (0, vw.useEffect)((() => () => {
        Vw.m.Mb("leftPlayPage")
      }), []), (0, bd.n)(), (0, bd.r)(), (0, vw.useEffect)((() => {
        let ww = !0;
        return (0, Gw.loadWasmPlay)().then((dw => {
          ww && sd(dw)
        })).catch((() => {})), () => {
          var dw;
          ww = !1, dd.wanted = !1, null === (dw = xd) || void 0 === dw || dw.setGamePackConfirm(null), xd = null
        }
      }), []), (0, vw.useEffect)((() => {
        var ww, dw, sw, vw;
        const Ow = ew.current;
        ew.current = !1;
        const {
          t: Hw,
          navigate: Jw
        } = nw.current, Tw = (0, Kd.m)(Yw, xw.search);
        if (Yw.lobbyName && !new URLSearchParams(xw.search).has("lobby")) return void Jw(Td(Tw.gameNameWithVariation, Tw.lobbyName, Tw.review), {
          replace: !0
        });
        let Uw = Promise.resolve({
          next: "matchmake"
        });
        const qw = (0, Kd.f)(xw.pathname, Tw.lobbyName, Kw.c.get("discordContext"));
        if (xw.pathname === Kd.c) {
          if (null === qw) return void Jw("/")
        } else if (!Tw.gameNameWithVariation || !(0, Rw.z)(Tw.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${Tw.gameNameWithVariation}`), void Jw(-1);
        const lw = Qw.current;
        if (!Ow && null !== lw && Tw.gameNameWithVariation === lw.gameNameWithVariation && Tw.lobbyName === lw.lobbyName) return;
        if (Ww.gameBridge.latest("connectedGame").replay) return void(0, bd.j)(null);
        if ("releaseCountdown" === (null === (ww = (0, hw.l)(Tw.gameNameWithVariation)) || void 0 === ww ? void 0 : ww.type)) return console.error(`Game hasn't been released yet: ${Tw.gameNameWithVariation}`), void Jw(-1);
        let Xw = !1;
        const Bw = xw.pathname + xw.search,
          Lw = () => !Xw && pw.current === Bw;
        null !== qw ? Uw = jd(qw, Lw) : (0, yw.isDiscordClient)() && (0, Kd.h)(Tw.lobbyName) && (Uw = (0, Kd.i)(Tw.lobbyName, {
          getActivitySdk: () => fw.bloxdSdkManager.discordActivity(),
          getUserContext: () => Mw.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: od.e,
          activityDiscordContextByLoggingInAgain: async () => Lw() ? await (0, vd.b)() : null
        }).then((ww => function(ww, dw) {
          switch (ww.next) {
            case "joinWithContext":
              return jd(ww.discordContext, dw);
            case "discordLogin":
            case "home":
              return {
                next: ww.next
              };
            case "joinByName":
              return {
                next: "matchmake"
              }
          }
        }(ww, Lw)), (() => ({
          next: "matchmake"
        }))));
        const gw = zw.current;
        zw.current = !1, (0, fw.U)(), Ww.gameBridge.send("setRequestedReview", null !== (dw = Tw.review) && void 0 !== dw ? dw : null), Kw.c.set({
          gameState: "loadingScreen"
        });
        const wd = function() {
            dd.wanted = !1;
            const ww = {
              wanted: !0
            };
            return dd = ww, () => ww.wanted
          }(),
          xd = new Sd.d,
          Cd = Tw.gameNameWithVariation,
          Hd = void 0 !== Cd && (0, kw.m)(Cd);
        let td = Promise.resolve();
        if (Cd) {
          const ww = Promise.all([(0, Gw.loadWasmPlay)(), Mw.userContextManager.getCurrentUserContext()]).then((ww => {
            let [dw, xw] = ww;
            if (xd.mark("phase_pack_begin"), wd()) return (0, Vd.h)(), sd(dw), dw.packForGame(Cd, xw, wd)
          })).catch((ww => {
            console.error("Failed to check for custom texture pack", ww)
          })).then((() => {
            xd.mark("phase_pack")
          }));
          td = ww;
          const dw = Hd ? ww : (0, Gw.loadWasmPlay)().catch((() => {})),
            xw = Uw;
          Uw = dw.then((() => xw))
        }(0, Vd.i)(td);
        const cd = {
          game: Tw.gameNameWithVariation,
          custom: Hd,
          lobbyName: null !== (sw = Tw.lobbyName) && void 0 !== sw ? sw : null,
          direct: null !== Tw.directJoinVmUrl && void 0 !== Tw.directJoinVmUrl,
          discord: null !== qw || (0, Kd.h)(Tw.lobbyName),
          adBeforeMatchmaking: void 0 !== Cd && !0 === (null === (vw = rw.c[Cd]) || void 0 === vw ? void 0 : vw.playAdBeforeMatchmaking),
          afterAnother: null !== Qw.current || (0, bd.d)()
        };
        (0, md.p)(null), (0, Dd.c)();
        const Md = void 0 === (Id = cd).game || Id.custom || Id.direct || Id.discord || Id.adBeforeMatchmaking || Id.afterAnother ? null : () => {
          (0, Wd.g)(function() {
            var ww;
            return null !== (ww = Fw.e.playInputAt()) && void 0 !== ww ? ww : performance.now()
          }()),
          function(ww, dw, xw, sw) {
            const Kw = (0, md.l)();
            ow.matchmakingLibrariesPromise.then((ww => {
              ww.loadGameAheadOfCode(dw, sw)
            })).catch((() => {})), (0, md.p)({
              key: (0, md.i)(ww, dw),
              settled: Promise.all([ow.matchmakingLibrariesPromise, Mw.userContextManager.getCurrentUserContext()]).then((sw => {
                let [ow, vw] = sw;
                if ((0, md.l)() !== Kw) throw new Yd;
                return xw.mark("phase_ahead_sent"), ow.matchmakeForAhead(ww, dw, vw).then((ww => (xw.markAnswer("ahead", ww), ww)))
              })).catch((ww => ({
                result: ww instanceof Yd ? Iw.b.errorWithCode(ww.message, tw.n.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  Sw: !0
                }) : Iw.b.errorWithCode(String(ww), tw.n.REQUEST_TO_MATCHMAKING, {
                  error: ww,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(cd.lobbyName, cd.game, xd, Lw)
        };
        var Id;
        const Nd = null !== Qw.current;
        Qw.current = null, (0, bd.j)(null);
        const Pd = () => {
          gw || Ww.gameBridge.latest("connectedGame").review ? (0, Sw.navigateToHomePage)() : (zw.current = Nd, Jw(-1))
        };
        return (0, md.e)(Uw, Md, (ww => {
          let {
            next: dw,
            discordContext: xw
          } = ww;
          Lw() && (xd.mark("phase_gate"), "matchmake" === dw ? ud(null !== xw && void 0 !== xw ? xw : Tw.lobbyName, xw ? "classic" : Tw.gameNameWithVariation, Tw.directJoinVmUrl, xd).then((ww => {
            if (null !== ww && Lw())
              if (ww.isError()) {
                var dw, xw;
                const sw = ww.asError(),
                  ow = null !== (dw = sw.debugResult.severity) && void 0 !== dw ? dw : "high";
                if (Vw.m.Mb("joinFailed", {
                    step: null !== (xw = sw.code) && void 0 !== xw ? xw : null,
                    severity: ow
                  }), (0, nd.b)(sw.debugResult.error)) return void nd.c.reload();
                if (sw.code === tw.n.SHADER_PACK) return void(0, Od.d)(sw.message, Jw);
                const vw = Kw.c.get("gameEntrySource"),
                  Ow = (0, uw.g)(),
                  Sw = sw.code === tw.n.INITIALISE_WEBGL ? (0, aw.e)() : null,
                  {
                    error: Yw
                  } = sw.debugResult;
                let Mw;
                if ((0, Dw.d)(Hw, sw)) Mw = Promise.resolve(!1);
                else if (null !== Sw) Mw = (0, aw.j)(Sw);
                else if (Yw instanceof jw.m) Mw = (0, Aw.e)(Yw);
                else {
                  let ww;
                  switch (ow) {
                    case "low":
                      ww = "face-diagonal-mouth";
                      break;
                    case "medium":
                      ww = "face-worried";
                      break;
                    case "high":
                      ww = "face-dizzy"
                  }
                  const dw = Yw instanceof pd.h;
                  let xw = (0, bw.e)(sw.message);
                  dw ? xw = Hw("general:gameFilesStalled") : sw.debugResult.gameServerUnreachable ? xw = Hw((0, Pw.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, mw.e)(sw.debugResult.joinFailure) && (xw = Hw((0, mw.l)()));
                  Mw = Cw.NotificationProvider.showPromptPopup({
                    icon: ww,
                    title: tw.R[sw.code],
                    subtitle: (0, Zw.jsxs)(Zw.Fragment, {
                      children: [xw, Yw instanceof Error && !dw && (0, Zw.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, Zw.jsx)(iw.d, {
                          errorString: Yw.stack
                        })
                      })]
                    }),
                    confirmText: Hw("general:tryAgain"),
                    cancelText: Hw("general:cancel")
                  }).getResult().then((ww => !0 === ww))
                }
                Mw.then((ww => {
                  if (ww) {
                    (0, Kw.k)(vw);
                    const ww = Td(Tw.gameNameWithVariation, Tw.lobbyName, Tw.review, Ow);
                    "low" === ow ? Jw(ww) : (0, Nw.reloadBloxd)(ww)
                  }
                })), Ww.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), Pd()
              } else {
                const {
                  gameNameWithVariation: dw,
                  lobbyName: xw
                } = ww.getValue();
                Qw.current = {
                  gameNameWithVariation: dw,
                  lobbyName: xw
                };
                const sw = Td(dw, xw, Tw.review);
                Jw(sw, {
                  replace: !0
                })
              }
          })).catch((ww => {
            if (!Lw()) return;
            Vw.m.Mb("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const dw = (0, uw.g)();
            Cw.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, Zw.jsxs)(Zw.Fragment, {
                children: [Hw("homePage:pleaseCopyError"), (0, Zw.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, Zw.jsx)(iw.d, {
                    errorString: ww.stack
                  })
                })]
              }),
              confirmText: Hw("general:tryAgain"),
              cancelText: Hw("general:cancel")
            }).getResult().then((ww => {
              !0 === ww && (0, Nw.reloadBloxd)(Td(Tw.gameNameWithVariation, Tw.lobbyName, Tw.review, dw))
            })), Pd()
          })) : "discordLogin" === dw ? ((0, Ew.e)(), (0, Sw.navigateToHomePage)()) : "home" === dw ? (0, Sw.navigateToHomePage)() : Jw(-1))
        }), Lw), () => {
          Xw = !0
        }
      }), [Yw, xw.search, xw.pathname, Xw]), (0, vw.useEffect)((() => {
        const ww = "inGame" === qw && (0, Uw.n)();
        lw.disableFullscreen && (0, Jw.h)() ? (0, Jw.m)() : lw.disableFullscreen || !(0, Jw.j)() || ww || (0, Jw.A)({
          automatic: !0
        })
      }), [qw, lw]), (0, vw.useEffect)((() => {
        if ("inGame" === qw && !lw.disableFullscreen && !(0, Pw.isMobile)()) return Tw()
      }), [qw, lw.disableFullscreen]), (0, vw.useEffect)((() => {
        "inGame" === qw && Ud()
      }), [qw, lw]), (0, vw.useEffect)((() => {
        if ("inGame" !== qw) return;
        const ww = (0, Id.x)(Ud),
          dw = (0, Vw.q)("appManagerUpdated|isTouchScreen", Ud),
          xw = ((0, Id.r)() && Jd(), (0, Id.x)((ww => {
            ww && Jd()
          })));
        return () => {
          ww(), dw(), xw()
        }
      }), [qw]);
      const Lw = function(ww) {
          const dw = (0, Kw.i)(ww),
            [xw, sw] = (0, vw.useState)(0),
            [ow, Ww] = (0, vw.useState)(!1);
          (0, Ow.h)("gameJoined", (() => {
            (0, Kw.i)(Kw.c.get("gameState")) && (sw((ww => ww + 1)), Ww(!0))
          })), (0, vw.useEffect)((() => {
            dw || Ww(!1)
          }), [dw]);
          const Sw = "inGame" === ww;
          return {
            mounted: Sw || dw && ow,
            shown: Sw,
            key: xw
          }
        }(qw),
        gw = function() {
          const [, ww] = (0, vw.useState)(0);
          return (0, vw.useEffect)((() => {
            if (void 0 !== ow.JoinWaitPrewarm) return;
            let dw = !0;
            return ow.inGameUiLibrariesPromise.then((() => {
              dw && ww((ww => ww + 1))
            }), (() => {})), () => {
              dw = !1
            }
          }), []), ow.JoinWaitPrewarm
        }();
      return (0, Zw.jsxs)(Zw.Fragment, {
        children: [(0, Kw.i)(qw) && void 0 !== gw && (0, Zw.jsx)(gw, {}), Lw.mounted && (0, Zw.jsx)(ow.InGameUi, {
          shown: Lw.shown
        }, Lw.key)]
      })
    }
  },
  13716: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => tw,
      h: () => Mw
    });
    var sw = xw(456),
      Kw = xw(952),
      ow = xw(156),
      vw = xw(1390),
      Ow = xw(801),
      Ww = xw(2826),
      Sw = xw(3303),
      Cw = xw(2100),
      Hw = xw(1897),
      bw = xw(1481),
      mw = xw(13707),
      Dw = xw(2125),
      Yw = xw(2164);

    function tw(ww, dw) {
      const xw = !0 === dw.debugResult.gameRefused,
        ow = xw || dw.code === sw.n.REQUEST_TO_MATCHMAKING ? (0, mw.o)(dw.message) : null;
      if (null !== ow) return Nw(ww, ww((0, mw.v)(ow)), ww(mw.r[ow])), !0;
      if (xw) return async function(ww) {
        const {
          gameNameWithVariation: dw,
          lobbyName: xw,
          shownLobbyName: sw
        } = Ww.gameBridge.latest("connectedGame"), Kw = "classic" === dw && (0, Ow.y)(xw) ? sw : await (0, Sw.i)(ww, dw, xw);
        return "" !== Kw ? ww("general:cantJoinGame", {
          game: Kw
        }) : ww("general:cantJoinThisGame")
      }(ww).then((xw => {
        Nw(ww, xw, dw.message)
      })), !0;
      const {
        joinFailure: vw
      } = dw.debugResult, Cw = "refused" === (null === vw || void 0 === vw ? void 0 : vw.at) ? vw.code : null;
      return Cw === Kw.b.reviewLobbyEmpty.code ? (Nw(ww, ww("general:cantJoinThisGame"), Kw.b.reviewLobbyEmpty.text), !0) : Cw === Kw.b.schematicNotPublished.code ? (async function(ww, dw) {
        const xw = nw(),
          sw = await Iw(xw);
        if (null === sw || sw.gamePublished || !await async function(ww) {
            const dw = await bw.userContextManager.getCurrentUserContext();
            return !dw.playerHasRank("developer") || dw.getPlayerName() === ww.owner.name
          }(sw)) return void Nw(ww, ww("general:cantJoinThisGame"), dw);
        await Vw(ww, "rocket-launch", ww("studio:gameNotPublishedTitle", {
          game: sw.name
        }), ww("studio:publishInStudio"), xw)
      }(ww, dw.message), !0) : (Cw === Kw.b.schematicBanned.code || Cw === Kw.b.customGameTakenDown.code) && (Iw(nw()).then((dw => {
        Mw(ww, dw)
      })), !0)
    }

    function Mw(ww, dw) {
      !0 !== (null === dw || void 0 === dw ? void 0 : dw.takenDown) ? Nw(ww, ww("general:cantJoinThisGame"), Kw.b.customGameTakenDown.text) : Vw(ww, "lock", ww("studio:gameTakenDownTitle", {
        game: dw.name
      }), ww("studio:viewInStudio"), dw.schematicId)
    }

    function nw() {
      return (0, ow.v)(Ww.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Vw(ww, dw, xw, sw, Kw) {
      !0 === await Hw.NotificationProvider.showPromptPopup({
        icon: dw,
        title: xw,
        confirmText: sw,
        cancelText: ww("general:cancel")
      }).getResult() && (0, Dw.navigatePreserveSearch)((0, Yw.r)((0, vw.c)(Kw), "manage"))
    }
    async function Iw(ww) {
      try {
        return await Cw.d.getGame(await bw.userContextManager.getCurrentUserContext(), ww, !0)
      } catch (dw) {
        return (0, Cw.g)(dw) || console.error(`Failed to get game ${ww}`, dw), null
      }
    }

    function Nw(ww, dw, xw) {
      Hw.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: dw,
        subtitle: xw,
        confirmText: ww("general:ok"),
        cancelText: ""
      })
    }
  },
  10790: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Yw,
      c: () => Dw,
      g: () => mw,
      i: () => Hw,
      m: () => bw
    });
    var sw = xw(10802),
      Kw = xw(456),
      ow = xw(2100),
      vw = xw(113),
      Ow = xw(1481),
      Ww = xw(10795);
    const Sw = "~potg",
      Cw = "~start";

    function Hw(ww, dw) {
      const {
        from: xw,
        followEntityId: Kw
      } = dw, ow = null !== Kw && sw.b.test(Kw) ? `~${Kw}` : "";
      return "start" === xw ? "" === ow ? ww : `${ww}${Cw}${ow}` : `${ww}${Sw}${ow}`
    }

    function bw() {
      const ww = vw.currentUrl.getSearchParam(vw.MATCH_REPLAY_PARAM);
      return null === ww ? null : (vw.currentUrl.removeSearchParam(vw.MATCH_REPLAY_PARAM), function(ww) {
        const dw = ww.includes(Cw),
          xw = dw ? Cw : Sw,
          Kw = ww.indexOf(xw),
          ow = Kw < 0 ? ww : ww.slice(0, Kw);
        if (!(0, sw.m)(ow)) return null;
        if (Kw < 0) return {
          key: ow,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const vw = ww.slice(Kw + xw.length);
        return "" === vw || vw.startsWith("~") ? {
          key: ow,
          start: {
            from: dw ? "start" : "playOfTheGame",
            followEntityId: sw.b.test(vw.slice(1)) ? vw.slice(1) : null
          }
        } : null
      }(ww))
    }

    function mw() {
      return vw.currentUrl.getSearchParam(vw.MATCH_REPLAY_PARAM)
    }

    function Dw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mw();
      if (null === dw) return ww;
      const xw = new URL(ww, window.location.origin);
      return xw.searchParams.set(vw.MATCH_REPLAY_PARAM, dw), xw.pathname + xw.search + xw.hash
    }
    async function Yw(ww) {
      (0, Ww.e)(Ww.c.matchDownloading);
      try {
        return {
          bytes: await ow.d.getMatchReplay(await Ow.userContextManager.getCurrentUserContext(), ww),
          source: {
            fileName: ww.slice(ww.lastIndexOf("/") + 1),
            matchKey: ww
          }
        }
      } catch (dw) {
        const ww = dw instanceof Kw.d && 435 === dw.httpCode && (0, sw.i)(dw.responseBody) ? Ww.c.matchNotKept : Ww.c.matchDownloadFailed;
        throw new Error(ww.text, {
          cause: dw
        })
      } finally {
        (0, Ww.d)(Ww.c.matchDownloading)
      }
    }
  },
  10795: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      d: () => Sw,
      e: () => Cw,
      g: () => Ww
    });
    var sw = xw(17);
    const Kw = 1500,
      ow = 1e3,
      vw = {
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
      Ow = new Set(Object.values(vw).filter((ww => "Error" === ww.type)).map((ww => ww.text)));

    function Ww(ww) {
      return ww instanceof Error && Ow.has(ww.message) ? ww.message : void 0
    }

    function Sw(ww) {
      sw.m.Mb("hideBottomMessage", ww.text)
    }

    function Cw(ww) {
      var dw;
      const xw = null !== (dw = ww.timeoutMs) && void 0 !== dw ? dw : "Error" === ww.type ? Kw : ow;
      sw.m.Mb("showBottomMessage", {
        message: ww.text,
        timeoutLength: xw,
        type: ww.type
      })
    }
  },
  13752: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ww,
      e: () => vw,
      h: () => Ow,
      i: () => ow
    });
    let sw = Promise.resolve(),
      Kw = !1;

    function ow(ww) {
      sw = ww, Kw = !1;
      const dw = () => {
        sw === ww && (Kw = !1)
      };
      ww.then(dw, dw)
    }

    function vw() {
      return sw
    }

    function Ow() {
      Kw = !0
    }

    function Ww() {
      return Kw
    }
  },
  13707: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      e: () => Ww,
      i: () => vw,
      l: () => Cw,
      o: () => Hw,
      r: () => mw,
      v: () => bw
    });
    var sw = xw(952),
      Kw = xw(8669);

    function ow(ww) {
      return vw(ww) === sw.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function vw(ww) {
      return "object" === typeof ww && null !== ww ? ww.code : void 0
    }
    const Ow = new Set([sw.b.failedConnectionArgs.code, sw.b.failedConnectionArgs2.code, sw.b.failedConnectionArgs4.code, sw.b.failedConnectionArgs5.code]);

    function Ww(ww) {
      return "refused" === (null === ww || void 0 === ww ? void 0 : ww.at) && Ow.has(ww.code)
    }
    let Sw = 0;

    function Cw() {
      return Sw++, 1 === Sw ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Hw(ww) {
      var dw;
      return null !== (dw = Object.keys(Kw.b).find((dw => Kw.b[dw] === ww))) && void 0 !== dw ? dw : null
    }

    function bw(ww) {
      return "notWhitelisted" === ww ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const mw = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13755: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw
    });
    var sw = xw(14),
      Kw = xw(1183),
      ow = xw(106);

    function vw() {
      const ww = sw.c.get("clientEscMenuOptions");
      return sw.c.get("isTouchScreen") || (0, ow.isMobile)() ? (0, Kw.v)(ww) : ww.mouseSensitivity
    }
  },
  13704: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Sw,
      e: () => Ww
    });
    var sw = xw(161);

    function Kw(ww) {
      if (!ww.startsWith("{")) return ww;
      let dw;
      try {
        dw = JSON.parse(ww)
      } catch {
        return ww
      }
      return function(ww) {
        if (null === (0, sw.td)(ww)) return !1;
        const {
          params: dw
        } = ww;
        return void 0 === dw || "object" === typeof dw && null !== dw && Object.values(dw).every((ww => "string" === typeof ww))
      }(dw) ? dw : ww
    }
    var ow = xw(1567),
      vw = xw(1619);

    function Ow(ww) {
      return (0, ow.D)(vw.f.get().getCurrentLanguageCode(), ww.translationKey, ww.params)
    }

    function Ww(ww) {
      const dw = Kw(ww);
      return "string" === typeof dw ? dw : Ow(dw)
    }

    function Sw(ww) {
      const dw = Kw(ww);
      return "string" === typeof dw ? dw : Ow({
        translationKey: "moderation:kicked",
        params: {
          reason: Ow(dw)
        }
      })
    }
  },
  10802: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Cw,
      f: () => vw,
      i: () => Kw,
      m: () => bw
    });
    const sw = {
      reason: "matchNotKept"
    };

    function Kw(ww) {
      return "object" === typeof ww && null !== ww && ww.reason === sw.reason
    }
    const ow = "replays/m/",
      vw = 7776e6,
      Ow = "A-Za-z0-9_",
      Ww = new RegExp(`^${ow.replace(/\//g,"\\/")}\\d{8}\\/[${Ow}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Sw(ww) {
      return "string" === typeof ww && Ww.test(ww)
    }
    const Cw = /^[0-9A-Za-z_-]{1,24}$/;
    const Hw = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Ww.source})|(${Hw.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function bw(ww) {
      return Sw(ww) || function(ww) {
        return "string" === typeof ww && Hw.test(ww)
      }(ww)
    }
  },
  8669: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => ow,
      E: () => Ow,
      H: () => Sw,
      b: () => vw,
      f: () => Kw,
      j: () => Hw,
      l: () => bw,
      m: () => tw,
      q: () => Ww,
      r: () => sw,
      t: () => mw,
      x: () => Dw,
      z: () => Yw
    });
    const sw = ["public", "unlisted", "private"],
      Kw = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      ow = 20,
      vw = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      Ow = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Ww = ["default", "customSchematic"],
      Sw = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Cw = ["survival", "peaceful", "creative"],
      Hw = ["default", "flat", "twoDimensions", "skyGrid"],
      bw = ["dayNight", "fallDamage", "survivalGuns"],
      mw = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function Dw(ww) {
      return Cw.includes(ww)
    }

    function Yw(ww) {
      return Hw.includes(ww)
    }
    const tw = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);