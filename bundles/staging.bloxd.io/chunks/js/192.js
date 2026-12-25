export const id = 192;
export const ids = [192];
export const modules = {
  13343: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => Vr
    });
    var kt = Bt(1989),
      St = Bt(13),
      Nt = Bt(7393),
      gt = Bt(69),
      Lt = Bt(1895);
    var Yt = Bt(2571),
      Dt = Bt(1977),
      dt = Bt(1781),
      xt = Bt(1452),
      nt = Bt(13351),
      Ut = Bt(13353),
      Mt = Bt(13358),
      it = Bt(3063),
      Wt = Bt(459),
      ft = Bt(1375),
      Kt = Bt(1446),
      Zt = Bt(19),
      Xt = Bt(1501),
      Qt = Bt(2320),
      wt = Bt(112),
      ht = Bt(855),
      Ot = Bt(2915),
      jt = Bt(1745),
      Pt = Bt(1879),
      ct = Bt(6268);

    function bt() {
      (0, Pt.e)();
      const tt = () => {
          setTimeout(Pt.s, 0)
        },
        rt = rt => {
          (function(tt) {
            return !/^F\d+$/.test(tt.key) && (0, ct.c)(tt)
          })(rt) && tt()
        };
      return window.addEventListener("click", tt), window.addEventListener("keydown", rt), () => {
        window.removeEventListener("click", tt), window.removeEventListener("keydown", rt)
      }
    }
    var mt = Bt(6565),
      yt = Bt(7121),
      Ft = Bt(6912),
      pt = Bt(6821),
      st = Bt(6406),
      Ct = Bt(3078),
      Vt = Bt(131),
      Tt = Bt(10426),
      ut = Bt(136),
      Jt = Bt(782),
      At = Bt(153),
      qt = Bt(6847),
      zt = Bt(778),
      lt = Bt(1960),
      ot = Bt(1784),
      et = Bt(13360),
      Ht = Bt(6194),
      vt = Bt(1338);

    function It() {
      (0, gt.useEffect)((() => {
        Ht.e.skipPlayWait()
      }), [])
    }

    function Gt(tt) {
      let {
        onApply: rt,
        onSkip: Bt
      } = tt;
      const {
        t: kt
      } = (0, xt.B)();
      return It(), (0, vt.jsx)(ot.k, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, vt.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [kt("customTexturePack:downloadPrompt"), (0, vt.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: kt("customTexturePack:authorWarning")
          }), (0, vt.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: kt("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: rt
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Bt
        }
      })
    }

    function Rt(tt) {
      let {
        onRetry: rt,
        onSkip: Bt
      } = tt;
      return It(), (0, vt.jsx)(ot.k, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: rt
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Bt
        }
      })
    }
    async function Et(tt, rt) {
      let Bt = !1;
      const kt = dt.NotificationProvider.showCustomPopup({
          body: rt => tt((() => {
            Bt = !0, rt()
          }), rt),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        St = () => {
          kt.tearDownNotification()
        };
      return null === rt || void 0 === rt || rt.addEventListener("abort", St, {
        once: !0
      }), await kt.getResult(), null === rt || void 0 === rt || rt.removeEventListener("abort", St), Bt && !(null !== rt && void 0 !== rt && rt.aborted)
    }

    function tr() {
      return Et(((tt, rt) => (0, vt.jsx)(Gt, {
        onApply: tt,
        onSkip: rt
      })))
    }
    tr.failed = (tt, rt) => {
      return (0, lt.i)(rt) ? Promise.resolve(!1) : Et(((tt, rt) => (0, vt.jsx)(Rt, {
        onRetry: tt,
        onSkip: rt
      })), Bt);
      var Bt
    };
    let rr = {
      wanted: !1
    };
    let Br = null;

    function kr(tt) {
      tt.setGamePackConfirm(tr), Br = tt
    }
    var Sr = Bt(1168),
      Nr = Bt(6835),
      gr = Bt(6809),
      Lr = Bt(2385),
      Yr = Bt(13369),
      Dr = Bt(2362),
      dr = Bt(13372),
      xr = Bt(2991),
      nr = Bt(13377),
      Ur = Bt(6598);
    class Mr extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var ir = Bt(7484),
      Wr = Bt(13381),
      fr = Bt(1590),
      Kr = Bt(2312),
      Zr = Bt(13386),
      Xr = Bt(1115),
      Qr = Bt(13389),
      wr = Bt(1957),
      hr = Bt(1135),
      Or = Bt(3269),
      jr = Bt(831);

    function Pr() {
      !(0, jr.g)("portrait_fov_v1") && (0, hr.f)() && ((0, jr.l)("portrait_fov_v1"), (0, Or.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, wr.flushClientAnalyticsEvents)())
    }
    var cr = Bt(1110);

    function br(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Tt.j)();
      const St = (0, Tt.f)((0, Vt.c)(tt, rt), kt);
      return void 0 === Bt ? St : (0, Vt.q)(St, Bt)
    }

    function mr() {
      Yt.gameBridge.send("setLookSensitivity", (0, Qr.b)())
    }
    const yr = 45e3;

    function Fr(tt) {
      return it.d.setupDiscordLobby(tt, "classic").then((() => ({
        next: "matchmake",
        discordContext: tt
      }))).catch((tt => (console.error("Failed to setup discord lobby", tt), {
        next: "back"
      })))
    }

    function pr(tt) {
      switch (tt.next) {
        case "joinWithContext":
          return Fr(tt.discordContext);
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

    function ar(tt) {
      if (null === tt || void 0 === tt || !tt.isError()) return !1;
      const rt = tt.asError();
      return rt.code === Wt.n.REQUEST_TO_MATCHMAKING && !(0, Kr.e)(rt.debugResult.error)
    }

    function sr(tt) {
      return !0 === (null === tt || void 0 === tt ? void 0 : tt.isError()) && !0 === tt.asError().debugResult.serverWaitEnded
    }
    async function Cr(tt, rt, Bt, kt) {
      const gt = (0, ir.O)(rt);
      async function Lt(tt, rt, Bt, Lt) {
        if (Lt.aborted) return null;
        null === St.e.get("gameEntrySource") && (0, St.i)("directPlayUrl"), (0, et.loadWasmPlay)().catch((() => {})), St.e.set({
          gameState: "findingLobby"
        }), Zt.g.Fx("loadingScreenState", "loadingPage:findingLobby");
        const Dt = await ft.userContextManager.getCurrentUserContext();
        Dt.markTrafficCodeWanted(), Dt.playerHasRank("admin") || Yt.gameBridge.send("setRequestedReview", null), Yt.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: rt,
          discordContext: tt instanceof Jt.g ? tt.getSerialisableParams() : null
        });
        const dt = Ht.e.playInputAt();
        (0, Lr.h)(null !== dt && void 0 !== dt ? dt : performance.now()), kt.fromTap = null !== dt, kt.mark("phase_join_started");
        const xt = await async function(tt, rt, Bt, kt, St, gt, Lt) {
          try {
            await (0, cr.i)(Nt.reqLibsLoadedPromise, yr, "Required libraries timed out")
          } catch (Yt) {
            const tt = Yt instanceof cr.f ? `Required libraries still loading after ${yr/1e3} s: ${(0,Nt.requiredLibsPending)().join(", ")}` : Yt.toString();
            return Xt.b.errorWithCode(tt, Wt.n.LOAD_REQUIRED_LIBS, {
              error: Yt,
              severity: "medium"
            })
          }
          return Zt.g.Fx("matchmakeAndPlayStepCompleted", {
            step: Wt.n.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), Lt.mark("phase_libs"), (0, Nt.matchmakeAndPlayMaybeUnloaded)(tt, rt, Bt, kt, St, gt, Lt)
        }(tt, rt, Bt, Dt, Lt, gt, kt), nt = xt.isError() ? xt.asError() : null;
        if (Lt.aborted) return nt && (0, dr.g)(xt), Yt.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== nt && void 0 !== nt && nt.debugResult.PB) return console.log("Join cancelled:", nt.message), null;
        if (nt) return xt;
        const {
          gameNameWithVariation: Ut,
          lobbyName: Mt
        } = xt.getValue();
        return mr(), (0, fr.rb)().setGameViewShown(!0), Dt.recordJoin(Ut, Mt), (0, qt.d)(Ut), (0, jt.W)(), xt
      }
      return gt && (0, St.i)("updateRejoin"), (0, xr.l)((async St => {
        kt.mark("phase_prepared");
        const Nt = Kt.k.waitOnCheckFromPlay();
        try {
          var Dt;
          let kt = tt,
            Nt = await Lt(kt, rt, Bt, St);
          for (let tt = 0; gt && tt < ir.j; tt++) {
            if (sr(Nt)) {
              if ("string" !== typeof kt || !(0, zt.A)(kt)) break;
              tt = ir.j - 1, (0, Wr.l)(St)
            }
            if (!ar(Nt) || !await (0, ir.R)((0, ir.p)(tt), St)) break;
            kt = (0, ir.s)(kt, tt + 1, "string" === typeof kt && (0, zt.A)(kt)), Nt = await Lt(kt, rt, Bt, St)
          }
          return null !== (Dt = Nt) && void 0 !== Dt && Dt.isError() && (0, dr.g)(Nt), Nt
        } catch (dt) {
          if ((0, Dr.reportClientError)("matchmake_failed", dt, "unexpected"), Yt.gameBridge.send("leaveGame", {
              reloadPath: St.aborted ? null : "/"
            }), St.aborted) return null;
          throw dt
        } finally {
          Nt()
        }
      }), (async tt => {
        var Bt;
        if (gt) return;
        const kt = (0, jt.N)();
        null !== kt && (await kt, tt.aborted) || (null !== (Bt = ut.d[rt]) && void 0 !== Bt && Bt.playAdBeforeMatchmaking ? (Ht.e.skipPlayWait(), await new Promise((tt => {
          (0, jt.nb)((() => {
            tt(!0)
          }), "video_start")
        }))) : (0, jt.nb)((() => {}), "video_start"))
      }))
    }

    function Vr() {
      const {
        t: tt
      } = (0, xt.B)(), rt = (0, Dt.useNavigatePreserveSearch)(), Bt = (0, kt.q)(), it = (0, kt.x)(), Kt = (0, gt.useRef)({
        t: tt,
        navigate: rt
      });
      Kt.current = {
        t: tt,
        navigate: rt
      };
      const ct = (0, gt.useRef)("");
      ct.current = Bt.pathname + Bt.search;
      const {
        gameState: Vt,
        clientEscMenuOptions: Jt
      } = (0, St.j)(["gameState", "clientEscMenuOptions"]), qt = (0, gt.useRef)(null), lt = (0, gt.useRef)(!1), ot = (0, gt.useRef)(!1), [It, Gt] = (0, gt.useState)(0);
      (0, Lt.e)(fr.e, (() => {
        ot.current = !0, Gt((tt => tt + 1))
      })), (0, gt.useEffect)((() => () => {
        Zt.g.Fx("leftPlayPage")
      }), []), (0, xr.p)(), (0, xr.q)(), (0, gt.useEffect)((() => {
        let tt = !0;
        return (0, et.loadWasmPlay)().then((rt => {
          tt && kr(rt)
        })).catch((() => {})), () => {
          var rt;
          tt = !1, rr.wanted = !1, null === (rt = Br) || void 0 === rt || rt.setGamePackConfirm(null), Br = null
        }
      }), []), (0, gt.useEffect)((() => {
        var tt, rt, kt, gt;
        const Lt = ot.current;
        ot.current = !1;
        const {
          t: xt,
          navigate: Pt
        } = Kt.current, bt = (0, Sr.n)(it, Bt.search);
        if (it.lobbyName && !new URLSearchParams(Bt.search).has("lobby")) return void Pt(br(bt.gameNameWithVariation, bt.lobbyName, bt.review), {
          replace: !0
        });
        let mt = Promise.resolve({
          next: "matchmake"
        });
        const Vt = (0, Sr.h)(Bt.pathname, bt.lobbyName, St.e.get("discordContext"));
        if (Bt.pathname === Sr.e) {
          if (null === Vt) return void Pt("/")
        } else if (!bt.gameNameWithVariation || !(0, zt.y)(bt.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${bt.gameNameWithVariation}`), void Pt(-1);
        const Jt = qt.current;
        if (!Lt && null !== Jt && bt.gameNameWithVariation === Jt.gameNameWithVariation && bt.lobbyName === Jt.lobbyName) return;
        if (Yt.gameBridge.latest("connectedGame").replay) return void(0, xr.j)(null);
        if ("releaseCountdown" === (null === (tt = (0, Ct.m)(bt.gameNameWithVariation)) || void 0 === tt ? void 0 : tt.type)) return console.error(`Game hasn't been released yet: ${bt.gameNameWithVariation}`), void Pt(-1);
        null !== Vt ? mt = Fr(Vt) : (0, ht.isDiscordClient)() && (0, Sr.i)(bt.lobbyName) && (mt = (0, Sr.m)(bt.lobbyName, {
          getActivitySdk: () => jt.bloxdSdkManager.discordActivity(),
          getUserContext: () => ft.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: Nr.b
        }).then(pr, (() => ({
          next: "matchmake"
        }))));
        const It = lt.current;
        lt.current = !1, (0, jt.T)(), Yt.gameBridge.send("setRequestedReview", null !== (rt = bt.review) && void 0 !== rt ? rt : null), St.e.set({
          gameState: "loadingScreen"
        });
        const Gt = function() {
            rr.wanted = !1;
            const tt = {
              wanted: !0
            };
            return rr = tt, () => tt.wanted
          }(),
          Rt = new Yr.e,
          Et = bt.gameNameWithVariation,
          tr = void 0 !== Et && (0, At.j)(Et);
        let Br = Promise.resolve();
        if (Et) {
          const tt = Promise.all([(0, et.loadWasmPlay)(), ft.userContextManager.getCurrentUserContext()]).then((tt => {
            let [rt, Bt] = tt;
            if (Rt.mark("phase_pack_begin"), Gt()) return (0, Zr.h)(), kr(rt), rt.packForGame(Et, Bt, Gt)
          })).catch((tt => {
            console.error("Failed to check for custom texture pack", tt)
          })).then((() => {
            Rt.mark("phase_pack")
          }));
          Br = tt;
          const rt = tr ? tt : (0, et.loadWasmPlay)().catch((() => {})),
            Bt = mt;
          mt = rt.then((() => Bt))
        }(0, Zr.k)(Br);
        const Dr = {
          game: bt.gameNameWithVariation,
          custom: tr,
          lobbyName: null !== (kt = bt.lobbyName) && void 0 !== kt ? kt : null,
          direct: null !== bt.directJoinVmUrl && void 0 !== bt.directJoinVmUrl,
          discord: null !== Vt || (0, Sr.i)(bt.lobbyName),
          adBeforeMatchmaking: void 0 !== Et && !0 === (null === (gt = ut.d[Et]) || void 0 === gt ? void 0 : gt.playAdBeforeMatchmaking),
          afterAnother: null !== qt.current || (0, xr.d)()
        };
        (0, nr.m)(null), (0, Ur.b)();
        const dr = void 0 === (ir = Dr).game || ir.custom || ir.direct || ir.discord || ir.adBeforeMatchmaking || ir.afterAnother ? null : () => {
          (0, Lr.f)(function() {
            var tt;
            return null !== (tt = Ht.e.playInputAt()) && void 0 !== tt ? tt : performance.now()
          }()),
          function(tt, rt, Bt, kt) {
            const St = (0, nr.j)();
            Nt.matchmakingLibrariesPromise.then((tt => {
              tt.loadGameAheadOfCode(rt, kt)
            })).catch((() => {})), (0, nr.m)({
              key: (0, nr.h)(tt, rt),
              settled: Promise.all([Nt.matchmakingLibrariesPromise, ft.userContextManager.getCurrentUserContext()]).then((kt => {
                let [Nt, gt] = kt;
                if ((0, nr.j)() !== St) throw new Mr;
                return Bt.mark("phase_ahead_sent"), Nt.matchmakeForAhead(tt, rt, gt).then((tt => (Bt.markAnswer("ahead", tt), tt)))
              })).catch((tt => ({
                result: tt instanceof Mr ? Xt.b.errorWithCode(tt.message, Wt.n.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  PB: !0
                }) : Xt.b.errorWithCode(String(tt), Wt.n.REQUEST_TO_MATCHMAKING, {
                  error: tt,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(Dr.lobbyName, Dr.game, Rt, wr)
        };
        var ir;
        const Wr = null !== qt.current;
        qt.current = null, (0, xr.j)(null);
        const fr = () => {
          It || Yt.gameBridge.latest("connectedGame").review ? (0, Dt.navigateToHomePage)() : (lt.current = Wr, Pt(-1))
        };
        let Xr = !1;
        const Qr = Bt.pathname + Bt.search,
          wr = () => !Xr && ct.current === Qr;
        return (0, nr.d)(mt, dr, (tt => {
          let {
            next: rt,
            discordContext: Bt
          } = tt;
          wr() && (Rt.mark("phase_gate"), "matchmake" === rt ? Cr(null !== Bt && void 0 !== Bt ? Bt : bt.lobbyName, Bt ? "classic" : bt.gameNameWithVariation, bt.directJoinVmUrl, Rt).then((tt => {
            if (null !== tt && wr())
              if (tt.isError()) {
                var rt, Bt;
                const kt = tt.asError(),
                  Nt = null !== (rt = kt.debugResult.severity) && void 0 !== rt ? rt : "high";
                if (Zt.g.Fx("joinFailed", {
                    step: null !== (Bt = kt.code) && void 0 !== Bt ? Bt : null,
                    severity: Nt
                  }), (0, Kr.e)(kt.debugResult.error)) return void Kr.h.reload();
                if (kt.code === Wt.n.SHADER_PACK) return void(0, gr.c)(kt.message, Pt);
                const gt = St.e.get("gameEntrySource"),
                  Lt = (0, Tt.j)(),
                  Dt = kt.code === Wt.n.INITIALISE_WEBGL ? (0, Ft.b)() : null,
                  {
                    error: it
                  } = kt.debugResult;
                let ft;
                if ((0, Mt.c)(xt, kt)) ft = Promise.resolve(!1);
                else if (null !== Dt) ft = (0, Ft.e)(Dt);
                else if (it instanceof st.l) ft = (0, pt.f)(it);
                else {
                  let tt;
                  switch (Nt) {
                    case "low":
                      tt = "face-diagonal-mouth";
                      break;
                    case "medium":
                      tt = "face-worried";
                      break;
                    case "high":
                      tt = "face-dizzy"
                  }
                  const rt = it instanceof cr.f;
                  let Bt = (0, nt.e)(kt.message);
                  rt ? Bt = xt("general:gameFilesStalled") : kt.debugResult.gameServerUnreachable ? Bt = xt((0, wt.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, Ut.f)(kt.debugResult.joinFailure) && (Bt = xt((0, Ut.l)()));
                  ft = dt.NotificationProvider.showPromptPopup({
                    icon: tt,
                    title: Wt.L[kt.code],
                    subtitle: (0, vt.jsxs)(vt.Fragment, {
                      children: [Bt, it instanceof Error && !rt && (0, vt.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, vt.jsx)(yt.b, {
                          errorString: it.stack
                        })
                      })]
                    }),
                    confirmText: xt("general:tryAgain"),
                    cancelText: xt("general:cancel")
                  }).getResult().then((tt => !0 === tt))
                }
                ft.then((tt => {
                  if (tt) {
                    (0, St.i)(gt);
                    const tt = br(bt.gameNameWithVariation, bt.lobbyName, bt.review, Lt);
                    "low" === Nt ? Pt(tt) : (0, Qt.reloadBloxd)(tt)
                  }
                })), Yt.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), fr()
              } else {
                const {
                  gameNameWithVariation: rt,
                  lobbyName: Bt
                } = tt.getValue();
                qt.current = {
                  gameNameWithVariation: rt,
                  lobbyName: Bt
                };
                const kt = br(rt, Bt, bt.review);
                Pt(kt, {
                  replace: !0
                })
              }
          })).catch((tt => {
            if (!wr()) return;
            Zt.g.Fx("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const rt = (0, Tt.j)();
            dt.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, vt.jsxs)(vt.Fragment, {
                children: [xt("homePage:pleaseCopyError"), (0, vt.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, vt.jsx)(yt.b, {
                    errorString: tt.stack
                  })
                })]
              }),
              confirmText: xt("general:tryAgain"),
              cancelText: xt("general:cancel")
            }).getResult().then((tt => {
              !0 === tt && (0, Qt.reloadBloxd)(br(bt.gameNameWithVariation, bt.lobbyName, bt.review, rt))
            })), fr()
          })) : "discordLogin" === rt ? ((0, Ot.c)(), (0, Dt.navigateToHomePage)()) : Pt(-1))
        }), wr), () => {
          Xr = !0
        }
      }), [it, Bt.search, Bt.pathname, It]), (0, gt.useEffect)((() => {
        const tt = "inGame" === Vt && (0, mt.p)();
        Jt.disableFullscreen && (0, Pt.i)() ? (0, Pt.m)() : Jt.disableFullscreen || !(0, Pt.j)() || tt || (0, Pt.w)({
          automatic: !0
        })
      }), [Vt, Jt]), (0, gt.useEffect)((() => {
        if ("inGame" === Vt && !Jt.disableFullscreen && !(0, wt.isMobile)()) return bt()
      }), [Vt, Jt.disableFullscreen]), (0, gt.useEffect)((() => {
        "inGame" === Vt && mr()
      }), [Vt, Jt]), (0, gt.useEffect)((() => {
        if ("inGame" !== Vt) return;
        const tt = (0, Xr.x)(mr),
          rt = (0, Zt.j)("appManagerUpdated|isTouchScreen", mr),
          Bt = ((0, Xr.p)() && Pr(), (0, Xr.x)((tt => {
            tt && Pr()
          })));
        return () => {
          tt(), rt(), Bt()
        }
      }), [Vt]);
      const Rt = function(tt) {
          const rt = (0, St.h)(tt),
            [Bt, kt] = (0, gt.useState)(0),
            [Nt, Yt] = (0, gt.useState)(!1);
          (0, Lt.e)("gameJoined", (() => {
            (0, St.h)(St.e.get("gameState")) && (kt((tt => tt + 1)), Yt(!0))
          })), (0, gt.useEffect)((() => {
            rt || Yt(!1)
          }), [rt]);
          const Dt = "inGame" === tt;
          return {
            mounted: Dt || rt && Nt,
            shown: Dt,
            key: Bt
          }
        }(Vt),
        Et = function() {
          const [, tt] = (0, gt.useState)(0);
          return (0, gt.useEffect)((() => {
            if (void 0 !== Nt.JoinWaitPrewarm) return;
            let rt = !0;
            return Nt.inGameUiLibrariesPromise.then((() => {
              rt && tt((tt => tt + 1))
            }), (() => {})), () => {
              rt = !1
            }
          }), []), Nt.JoinWaitPrewarm
        }();
      return (0, vt.jsxs)(vt.Fragment, {
        children: [(0, St.h)(Vt) && void 0 !== Et && (0, vt.jsx)(Et, {}), Rt.mounted && (0, vt.jsx)(Nt.InGameUi, {
          shown: Rt.shown
        }, Rt.key)]
      })
    }
  },
  13358: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Wt,
      e: () => ft
    });
    var kt = Bt(459),
      St = Bt(931),
      Nt = Bt(153),
      gt = Bt(1289),
      Lt = Bt(778),
      Yt = Bt(2571),
      Dt = Bt(3078),
      dt = Bt(1960),
      xt = Bt(1781),
      nt = Bt(1375),
      Ut = Bt(13353),
      Mt = Bt(1977),
      it = Bt(2002);

    function Wt(tt, rt) {
      const Bt = !0 === rt.debugResult.gameRefused,
        Nt = Bt || rt.code === kt.n.REQUEST_TO_MATCHMAKING ? (0, Ut.o)(rt.message) : null;
      if (null !== Nt) return Qt(tt, tt((0, Ut.t)(Nt)), tt(Ut.q[Nt])), !0;
      if (Bt) return async function(tt) {
        const {
          gameNameWithVariation: rt,
          lobbyName: Bt,
          shownLobbyName: kt
        } = Yt.gameBridge.latest("connectedGame"), St = "classic" === rt && (0, Lt.x)(Bt) ? kt : await (0, Dt.k)(tt, rt, Bt);
        return "" !== St ? tt("general:cantJoinGame", {
          game: St
        }) : tt("general:cantJoinThisGame")
      }(tt).then((Bt => {
        Qt(tt, Bt, rt.message)
      })), !0;
      const {
        joinFailure: gt
      } = rt.debugResult, dt = "refused" === (null === gt || void 0 === gt ? void 0 : gt.at) ? gt.code : null;
      return dt === St.e.reviewLobbyEmpty.code ? (Qt(tt, tt("general:cantJoinThisGame"), St.e.reviewLobbyEmpty.text), !0) : dt === St.e.schematicNotPublished.code ? (async function(tt, rt) {
        const Bt = Kt(),
          kt = await Xt(Bt);
        if (null === kt || kt.gamePublished || !await async function(tt) {
            const rt = await nt.userContextManager.getCurrentUserContext();
            return !rt.playerHasRank("developer") || rt.getPlayerName() === tt.owner.name
          }(kt)) return void Qt(tt, tt("general:cantJoinThisGame"), rt);
        await Zt(tt, "rocket-launch", tt("studio:gameNotPublishedTitle", {
          game: kt.name
        }), tt("studio:publishInStudio"), Bt)
      }(tt, rt.message), !0) : (dt === St.e.schematicBanned.code || dt === St.e.customGameTakenDown.code) && (Xt(Kt()).then((rt => {
        ft(tt, rt)
      })), !0)
    }

    function ft(tt, rt) {
      !0 !== (null === rt || void 0 === rt ? void 0 : rt.takenDown) ? Qt(tt, tt("general:cantJoinThisGame"), St.e.customGameTakenDown.text) : Zt(tt, "lock", tt("studio:gameTakenDownTitle", {
        game: rt.name
      }), tt("studio:viewInStudio"), rt.schematicId)
    }

    function Kt() {
      return (0, Nt.u)(Yt.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Zt(tt, rt, Bt, kt, St) {
      !0 === await xt.NotificationProvider.showPromptPopup({
        icon: rt,
        title: Bt,
        confirmText: kt,
        cancelText: tt("general:cancel")
      }).getResult() && (0, Mt.navigatePreserveSearch)((0, it.p)((0, gt.e)(St), "manage"))
    }
    async function Xt(tt) {
      try {
        return await dt.e.getGame(await nt.userContextManager.getCurrentUserContext(), tt, !0)
      } catch (rt) {
        return (0, dt.i)(rt) || console.error(`Failed to get game ${tt}`, rt), null
      }
    }

    function Qt(tt, rt, Bt) {
      xt.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: rt,
        subtitle: Bt,
        confirmText: tt("general:ok"),
        cancelText: ""
      })
    }
  },
  10426: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => it,
      f: () => Mt,
      j: () => Ut,
      l: () => xt,
      o: () => nt
    });
    var kt = Bt(10437),
      St = Bt(459),
      Nt = Bt(1960),
      gt = Bt(122),
      Lt = Bt(1375),
      Yt = Bt(10429);
    const Dt = "~potg",
      dt = "~start";

    function xt(tt, rt) {
      const {
        from: Bt,
        followEntityId: St
      } = rt, Nt = null !== St && kt.b.test(St) ? `~${St}` : "";
      return "start" === Bt ? "" === Nt ? tt : `${tt}${dt}${Nt}` : `${tt}${Dt}${Nt}`
    }

    function nt() {
      const tt = gt.currentUrl.getSearchParam(gt.MATCH_REPLAY_PARAM);
      return null === tt ? null : (gt.currentUrl.removeSearchParam(gt.MATCH_REPLAY_PARAM), function(tt) {
        const rt = tt.includes(dt),
          Bt = rt ? dt : Dt,
          St = tt.indexOf(Bt),
          Nt = St < 0 ? tt : tt.slice(0, St);
        if (!(0, kt.g)(Nt)) return null;
        if (St < 0) return {
          key: Nt,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const gt = tt.slice(St + Bt.length);
        return "" === gt || gt.startsWith("~") ? {
          key: Nt,
          start: {
            from: rt ? "start" : "playOfTheGame",
            followEntityId: kt.b.test(gt.slice(1)) ? gt.slice(1) : null
          }
        } : null
      }(tt))
    }

    function Ut() {
      return gt.currentUrl.getSearchParam(gt.MATCH_REPLAY_PARAM)
    }

    function Mt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ut();
      if (null === rt) return tt;
      const Bt = new URL(tt, window.location.origin);
      return Bt.searchParams.set(gt.MATCH_REPLAY_PARAM, rt), Bt.pathname + Bt.search + Bt.hash
    }
    async function it(tt) {
      (0, Yt.h)(Yt.c.matchDownloading);
      try {
        return {
          bytes: await Nt.e.getMatchReplay(await Lt.userContextManager.getCurrentUserContext(), tt),
          source: {
            fileName: tt.slice(tt.lastIndexOf("/") + 1),
            matchKey: tt
          }
        }
      } catch (rt) {
        const tt = rt instanceof St.c && 435 === rt.httpCode && (0, kt.f)(rt.responseBody) ? Yt.c.matchNotKept : Yt.c.matchDownloadFailed;
        throw new Error(tt.text, {
          cause: rt
        })
      } finally {
        (0, Yt.f)(Yt.c.matchDownloading)
      }
    }
  },
  10429: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      f: () => Dt,
      h: () => dt,
      i: () => Yt
    });
    var kt = Bt(19);
    const St = 1500,
      Nt = 1e3,
      gt = {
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
      Lt = new Set(Object.values(gt).filter((tt => "Error" === tt.type)).map((tt => tt.text)));

    function Yt(tt) {
      return tt instanceof Error && Lt.has(tt.message) ? tt.message : void 0
    }

    function Dt(tt) {
      kt.g.Fx("hideBottomMessage", tt.text)
    }

    function dt(tt) {
      var rt;
      const Bt = null !== (rt = tt.timeoutMs) && void 0 !== rt ? rt : "Error" === tt.type ? St : Nt;
      kt.g.Fx("showBottomMessage", {
        message: tt.text,
        timeoutLength: Bt,
        type: tt.type
      })
    }
  },
  13386: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Yt,
      f: () => gt,
      h: () => Lt,
      k: () => Nt
    });
    let kt = Promise.resolve(),
      St = !1;

    function Nt(tt) {
      kt = tt, St = !1;
      const rt = () => {
        kt === tt && (St = !1)
      };
      tt.then(rt, rt)
    }

    function gt() {
      return kt
    }

    function Lt() {
      St = !0
    }

    function Yt() {
      return St
    }
  },
  13353: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      f: () => Yt,
      h: () => gt,
      l: () => dt,
      o: () => xt,
      q: () => Ut,
      t: () => nt
    });
    var kt = Bt(931),
      St = Bt(7251);

    function Nt(tt) {
      return gt(tt) === kt.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function gt(tt) {
      return "object" === typeof tt && null !== tt ? tt.code : void 0
    }
    const Lt = new Set([kt.e.failedConnectionArgs.code, kt.e.failedConnectionArgs2.code, kt.e.failedConnectionArgs4.code, kt.e.failedConnectionArgs5.code]);

    function Yt(tt) {
      return "refused" === (null === tt || void 0 === tt ? void 0 : tt.at) && Lt.has(tt.code)
    }
    let Dt = 0;

    function dt() {
      return Dt++, 1 === Dt ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function xt(tt) {
      var rt;
      return null !== (rt = Object.keys(St.e).find((rt => St.e[rt] === tt))) && void 0 !== rt ? rt : null
    }

    function nt(tt) {
      return "notWhitelisted" === tt ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Ut = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13389: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt
    });
    var kt = Bt(13),
      St = Bt(1115),
      Nt = Bt(112);

    function gt() {
      const tt = kt.e.get("clientEscMenuOptions");
      return kt.e.get("isTouchScreen") || (0, Nt.isMobile)() ? (0, St.t)(tt) : tt.mouseSensitivity
    }
  },
  13351: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Dt,
      e: () => Yt
    });
    var kt = Bt(155);

    function St(tt) {
      if (!tt.startsWith("{")) return tt;
      let rt;
      try {
        rt = JSON.parse(tt)
      } catch {
        return tt
      }
      return function(tt) {
        if (null === (0, kt.qd)(tt)) return !1;
        const {
          params: rt
        } = tt;
        return void 0 === rt || "object" === typeof rt && null !== rt && Object.values(rt).every((tt => "string" === typeof tt))
      }(rt) ? rt : tt
    }
    var Nt = Bt(1452),
      gt = Bt(1503);

    function Lt(tt) {
      return (0, Nt.w)(gt.d.get().getCurrentLanguageCode(), tt.translationKey, tt.params)
    }

    function Yt(tt) {
      const rt = St(tt);
      return "string" === typeof rt ? rt : Lt(rt)
    }

    function Dt(tt) {
      const rt = St(tt);
      return "string" === typeof rt ? rt : Lt({
        translationKey: "moderation:kicked",
        params: {
          reason: Lt(rt)
        }
      })
    }
  },
  10437: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt,
      e: () => gt,
      f: () => St,
      g: () => nt
    });
    const kt = {
      reason: "matchNotKept"
    };

    function St(tt) {
      return "object" === typeof tt && null !== tt && tt.reason === kt.reason
    }
    const Nt = "replays/m/",
      gt = 7776e6,
      Lt = "A-Za-z0-9_",
      Yt = new RegExp(`^${Nt.replace(/\//g,"\\/")}\\d{8}\\/[${Lt}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Dt(tt) {
      return "string" === typeof tt && Yt.test(tt)
    }
    const dt = /^[0-9A-Za-z_-]{1,24}$/;
    const xt = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Yt.source})|(${xt.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function nt(tt) {
      return Dt(tt) || function(tt) {
        return "string" === typeof tt && xt.test(tt)
      }(tt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);