export const id = 152;
export const ids = [151, 152];
export const modules = {
  14014: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => tp
    });
    var EU = aU(2082),
      cU = aU(28),
      XU = aU(8030),
      dU = aU(76),
      HU = aU(2010);

    function sU(UU) {
      const pU = (0, cU.j)(UU),
        [aU, EU] = (0, dU.useState)(0),
        [XU, sU] = (0, dU.useState)(!1);
      (0, HU.c)("gameJoined", (() => {
        (0, cU.j)(cU.e.get("gameState")) && (EU((UU => UU + 1)), sU(!0))
      })), (0, dU.useEffect)((() => {
        pU || sU(!1)
      }), [pU]);
      const hU = "inGame" === UU;
      return {
        mounted: hU || pU && XU,
        shown: hU,
        key: aU
      }
    }

    function hU() {
      const [, UU] = (0, dU.useState)(0);
      return (0, dU.useEffect)((() => {
        if (void 0 !== XU.JoinWaitPrewarm) return;
        let pU = !0;
        return XU.inGameUiLibrariesPromise.then((() => {
          pU && UU((UU => UU + 1))
        }), (() => {})), () => {
          pU = !1
        }
      }), []), XU.JoinWaitPrewarm
    }
    var DU = aU(2760),
      vU = aU(2071),
      AU = aU(1897),
      nU = aU(1609),
      MU = aU(14017),
      KU = aU(14022),
      VU = aU(14028),
      bU = aU(3308),
      CU = aU(434),
      rU = aU(1484),
      TU = aU(1604),
      fU = aU(31),
      WU = aU(1584),
      qU = aU(2485),
      lU = aU(106),
      RU = aU(871),
      FU = aU(3125),
      PU = aU(1832),
      IU = aU(1996),
      ZU = aU(6916);

    function xU(UU) {
      return !/^F\d+$/.test(UU.key) && (0, ZU.e)(UU)
    }

    function zU() {
      (0, IU.f)();
      const UU = () => {
          setTimeout(IU.t, 0)
        },
        pU = pU => {
          xU(pU) && UU()
        };
      return window.addEventListener("click", UU), window.addEventListener("keydown", pU), () => {
        window.removeEventListener("click", UU), window.removeEventListener("keydown", pU)
      }
    }
    var BU = aU(7242),
      uU = aU(7800),
      YU = aU(7600),
      NU = aU(7512),
      LU = aU(7061),
      GU = aU(3328),
      SU = aU(118),
      iU = aU(11024),
      jU = aU(125),
      eU = aU(777),
      QU = aU(144),
      tU = aU(7534),
      JU = aU(768),
      yU = aU(2056),
      kU = aU(1901),
      oU = aU(14034),
      gU = aU(6853),
      mU = aU(1455);

    function wU() {
      (0, dU.useEffect)((() => {
        gU.e.skipPlayWait()
      }), [])
    }

    function OU(UU) {
      let {
        onApply: pU,
        onSkip: aU
      } = UU;
      const {
        t: EU
      } = (0, nU.J)();
      return wU(), (0, mU.jsx)(kU.i, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, mU.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [EU("customTexturePack:downloadPrompt"), (0, mU.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: EU("customTexturePack:authorWarning")
          }), (0, mU.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: EU("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: pU
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: aU
        }
      })
    }

    function Up(UU) {
      let {
        onRetry: pU,
        onSkip: aU
      } = UU;
      return wU(), (0, mU.jsx)(kU.i, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: pU
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: aU
        }
      })
    }
    async function pp(UU, pU) {
      let aU = !1;
      const EU = AU.NotificationProvider.showCustomPopup({
          body: pU => UU((() => {
            aU = !0, pU()
          }), pU),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        cU = () => {
          EU.tearDownNotification()
        };
      return null === pU || void 0 === pU || pU.addEventListener("abort", cU, {
        once: !0
      }), await EU.getResult(), null === pU || void 0 === pU || pU.removeEventListener("abort", cU), aU && !(null !== pU && void 0 !== pU && pU.aborted)
    }

    function ap() {
      return pp(((UU, pU) => (0, mU.jsx)(OU, {
        onApply: UU,
        onSkip: pU
      })))
    }
    ap.failed = (UU, pU) => {
      return (0, yU.i)(pU) ? Promise.resolve(!1) : pp(((UU, pU) => (0, mU.jsx)(Up, {
        onRetry: UU,
        onSkip: pU
      })), aU);
      var aU
    };
    let Ep = {
      wanted: !1
    };

    function cp() {
      Ep.wanted = !1;
      const UU = {
        wanted: !0
      };
      return Ep = UU, () => UU.wanted
    }
    let Xp = null;

    function dp(UU, pU) {
      const aU = Xp;
      Xp = UU;
      const EU = cU.e.get("gameEntrySource");
      return "autoReconnect" !== EU && "manualReconnect" !== EU && (null === aU || UU !== aU && !pU && "inGameReplay" !== EU && "partyJoin" !== EU)
    }
    let Hp = null;

    function sp(UU) {
      UU.setGamePackConfirm(ap), Hp = UU
    }
    var hp = aU(1250),
      Dp = aU(2658),
      vp = aU(2638),
      Ap = aU(7505),
      np = aU(2560),
      Mp = aU(2593),
      Kp = aU(14041),
      Vp = aU(2526),
      bp = aU(14043),
      Cp = aU(3233),
      rp = aU(14047),
      Tp = aU(7274);
    class fp extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }

    function Wp(UU, pU, aU, EU) {
      const cU = (0, rp.i)();
      XU.matchmakingLibrariesPromise.then((UU => {
        UU.loadGameAheadOfCode(pU, EU)
      })).catch((() => {})), (0, rp.m)({
        key: (0, rp.g)(UU, pU),
        settled: Promise.all([XU.matchmakingLibrariesPromise, rU.userContextManager.getCurrentUserContext()]).then((EU => {
          let [XU, dU] = EU;
          if ((0, rp.i)() !== cU) throw new fp;
          return aU.mark("phase_ahead_sent"), XU.matchmakeForAhead(UU, pU, dU).then((UU => (aU.markAnswer("ahead", UU), UU)))
        })).catch((UU => ({
          result: UU instanceof fp ? WU.c.errorWithCode(UU.message, CU.l.REQUEST_TO_MATCHMAKING, {
            severity: "low",
            Fp: !0
          }) : WU.c.errorWithCode(String(UU), CU.l.REQUEST_TO_MATCHMAKING, {
            error: UU,
            severity: "medium"
          }),
          at: performance.now()
        })))
      })
    }
    var qp = aU(8134),
      lp = aU(1882),
      Rp = aU(14051),
      Fp = aU(1715),
      Pp = aU(2476),
      Ip = aU(14056),
      Zp = aU(1193),
      xp = aU(14060),
      zp = aU(1182);

    function Bp(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, iU.h)();
      const cU = (0, iU.e)((0, SU.e)(UU, pU), EU);
      return void 0 === aU ? cU : (0, SU.s)(cU, aU)
    }

    function Yp() {
      DU.gameBridge.send("setLookSensitivity", (0, xp.b)())
    }
    const Np = 45e3;
    async function Lp(UU, pU, aU, EU, cU, dU, HU) {
      try {
        await (0, zp.l)(XU.reqLibsLoadedPromise, Np, "Required libraries timed out", void 0, (() => (0, zp.j)() || (0, lp.g)()))
      } catch (sU) {
        const UU = sU instanceof zp.f ? `Required libraries still loading after ${Np/1e3} s: ${(0,XU.requiredLibsPending)().join(", ")}` : sU.toString();
        return WU.c.errorWithCode(UU, CU.l.LOAD_REQUIRED_LIBS, {
          error: sU,
          severity: "medium"
        })
      }
      return fU.n.Ov("matchmakeAndPlayStepCompleted", {
        step: CU.l.LOAD_REQUIRED_LIBS,
        totalSubSteps: 1
      }), HU.mark("phase_libs"), (0, XU.matchmakeAndPlayMaybeUnloaded)(UU, pU, aU, EU, cU, dU, HU)
    }

    function Gp(UU, pU) {
      return bU.d.setupDiscordLobby(UU, "classic").then((() => ({
        next: "matchmake",
        discordContext: UU
      }))).catch((async UU => {
        if (console.error("Failed to setup discord lobby", UU), null !== cU.e.get("discordContext") || !pU()) return {
          next: "back"
        };
        const aU = await (0, vp.d)();
        return null === aU ? {
          next: "home"
        } : Gp(aU, pU)
      }))
    }

    function Sp(UU, pU) {
      switch (UU.next) {
        case "joinWithContext":
          return Gp(UU.discordContext, pU);
        case "discordLogin":
        case "home":
          return {
            next: UU.next
          };
        case "joinByName":
          return {
            next: "matchmake"
          }
      }
    }

    function ip() {
      var UU;
      return null !== (UU = gU.e.playInputAt()) && void 0 !== UU ? UU : performance.now()
    }

    function jp(UU) {
      if (null === UU || void 0 === UU || !UU.isError()) return !1;
      const pU = UU.asError();
      return pU.code === CU.l.REQUEST_TO_MATCHMAKING && !(0, Pp.b)(pU.debugResult.error)
    }

    function ep(UU) {
      return !0 === (null === UU || void 0 === UU ? void 0 : UU.isError()) && !0 === UU.asError().debugResult.serverWaitEnded
    }
    async function Qp(UU, pU, aU, EU) {
      const XU = (0, qp.K)(pU);
      async function dU(UU, pU, aU, dU) {
        if (dU.aborted) return null;
        null === cU.e.get("gameEntrySource") && (0, cU.m)("directPlayUrl"), (0, oU.loadWasmPlay)().catch((() => {})), cU.e.set({
          gameState: "findingLobby"
        }), fU.n.Ov("loadingScreenState", "loadingPage:findingLobby");
        const HU = await rU.userContextManager.getCurrentUserContext();
        HU.markTrafficCodeWanted(), HU.playerHasRank("admin") || DU.gameBridge.send("setRequestedReview", null), DU.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: pU,
          discordContext: UU instanceof eU.g ? UU.getSerialisableParams() : null
        });
        const sU = gU.e.playInputAt();
        (0, np.g)(null !== sU && void 0 !== sU ? sU : performance.now()), EU.fromTap = null !== sU, EU.mark("phase_join_started");
        const hU = await Lp(UU, pU, aU, HU, dU, XU, EU),
          vU = hU.isError() ? hU.asError() : null;
        if (dU.aborted) return vU && (0, bp.g)(hU), DU.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== vU && void 0 !== vU && vU.debugResult.Fp) return console.log("Join cancelled:", vU.message), null;
        if (vU) return hU;
        const {
          gameNameWithVariation: AU,
          lobbyName: nU
        } = hU.getValue();
        return Yp(), (0, Fp.Bb)().setGameViewShown(!0), HU.recordJoin(AU, nU), (0, tU.d)(AU), (0, PU.S)(), hU
      }
      return XU && (0, cU.m)("updateRejoin"), (0, Cp.l)((async cU => {
        EU.mark("phase_prepared");
        const HU = TU.i.waitOnCheckFromPlay();
        try {
          var sU;
          let EU = UU,
            HU = await dU(EU, pU, aU, cU);
          for (let UU = 0; XU && UU < qp.m; UU++) {
            if (ep(HU)) {
              if ("string" !== typeof EU || !(0, JU.y)(EU)) break;
              UU = qp.m - 1, (0, Rp.f)(cU)
            }
            if (!jp(HU) || !await (0, qp.M)((0, qp.t)(UU), cU)) break;
            EU = (0, qp.v)(EU, UU + 1, "string" === typeof EU && (0, JU.y)(EU)), HU = await dU(EU, pU, aU, cU)
          }
          return null !== (sU = HU) && void 0 !== sU && sU.isError() && (0, bp.g)(HU), HU
        } catch (hU) {
          if ((0, Vp.reportClientError)("matchmake_failed", hU, "unexpected"), DU.gameBridge.send("leaveGame", {
              reloadPath: cU.aborted ? null : "/"
            }), cU.aborted) return null;
          throw hU
        } finally {
          HU()
        }
      }), (async UU => {
        var aU;
        if ((0, Mp.q)(), XU) return void(0, Mp.n)("rejoin");
        const EU = (0, PU.F)();
        null !== EU && (await EU, UU.aborted) || (null !== (aU = jU.e[pU]) && void 0 !== aU && aU.playAdBeforeMatchmaking ? (gU.e.skipPlayWait(), await new Promise((UU => {
          (0, PU.hb)((() => {
            UU(!0)
          }), "video_start", !0, Mp.j)
        }))) : (0, PU.hb)((() => {}), "video_start", !0, Mp.n))
      }))
    }

    function tp() {
      const {
        t: UU
      } = (0, nU.J)(), pU = (0, vU.useNavigatePreserveSearch)(), aU = (0, EU.u)(), bU = (0, EU.B)(), TU = (0, dU.useRef)({
        t: UU,
        navigate: pU
      });
      TU.current = {
        t: UU,
        navigate: pU
      };
      const WU = (0, dU.useRef)("");
      WU.current = aU.pathname + aU.search;
      const {
        gameState: ZU,
        clientEscMenuOptions: xU
      } = (0, cU.o)(["gameState", "clientEscMenuOptions"]), SU = (0, dU.useRef)(null), eU = (0, dU.useRef)(!1), tU = (0, dU.useRef)(!1), [yU, kU] = (0, dU.useState)(0);
      (0, HU.c)(Fp.d, (() => {
        tU.current = !0, kU((UU => UU + 1))
      })), (0, dU.useEffect)((() => () => {
        fU.n.Ov("leftPlayPage")
      }), []), (0, Cp.p)(), (0, Cp.q)(), (0, dU.useEffect)((() => {
        let UU = !0;
        return (0, oU.loadWasmPlay)().then((pU => {
          UU && sp(pU)
        })).catch((() => {})), () => {
          var pU;
          UU = !1, Ep.wanted = !1, Xp = null, null === (pU = Hp) || void 0 === pU || pU.setGamePackConfirm(null), Hp = null
        }
      }), []), (0, dU.useEffect)((() => {
        var UU, pU, EU, XU;
        const dU = tU.current;
        tU.current = !1;
        const {
          t: HU,
          navigate: sU
        } = TU.current, hU = (0, hp.i)(bU, aU.search);
        if (bU.lobbyName && !new URLSearchParams(aU.search).has("lobby")) return void sU(Bp(hU.gameNameWithVariation, hU.lobbyName, hU.review), {
          replace: !0
        });
        let nU = Promise.resolve({
          next: "matchmake"
        });
        const IU = (0, hp.f)(aU.pathname, hU.lobbyName, cU.e.get("discordContext"));
        if (aU.pathname === hp.e) {
          if (null === IU) return void sU("/")
        } else if (!hU.gameNameWithVariation || !(0, JU.v)(hU.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${hU.gameNameWithVariation}`), void sU(-1);
        const ZU = SU.current;
        if (!dU && null !== ZU && hU.gameNameWithVariation === ZU.gameNameWithVariation && hU.lobbyName === ZU.lobbyName) return;
        if (DU.gameBridge.latest("connectedGame").replay) return void(0, Cp.i)(null);
        if ("releaseCountdown" === (null === (UU = (0, GU.l)(hU.gameNameWithVariation)) || void 0 === UU ? void 0 : UU.type)) return console.error(`Game hasn't been released yet: ${hU.gameNameWithVariation}`), void sU(-1);
        let xU = !1;
        const zU = aU.pathname + aU.search,
          BU = () => !xU && WU.current === zU;
        null !== IU ? nU = Gp(IU, BU) : (0, RU.isDiscordClient)() && (0, hp.g)(hU.lobbyName) && (nU = (0, hp.h)(hU.lobbyName, {
          getActivitySdk: () => PU.bloxdSdkManager.discordActivity(),
          getUserContext: () => rU.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: Dp.b,
          activityDiscordContextByLoggingInAgain: async () => BU() ? await (0, vp.d)() : null
        }).then((UU => Sp(UU, BU)), (() => ({
          next: "matchmake"
        }))));
        const yU = eU.current;
        eU.current = !1, (0, PU.M)(), DU.gameBridge.send("setRequestedReview", null !== (pU = hU.review) && void 0 !== pU ? pU : null), cU.e.set({
          gameState: "loadingScreen"
        });
        const kU = cp(),
          gU = new Kp.e,
          wU = hU.gameNameWithVariation,
          OU = void 0 !== wU && (0, QU.i)(wU);
        let Up = Promise.resolve();
        if (wU) {
          const UU = dp(wU, yU),
            pU = Promise.all([(0, oU.loadWasmPlay)(), rU.userContextManager.getCurrentUserContext()]).then((pU => {
              let [aU, EU] = pU;
              if (gU.mark("phase_pack_begin"), kU()) return (0, Ip.k)(), sp(aU), aU.packForGame(wU, EU, kU, UU)
            })).catch((UU => {
              console.error("Failed to check for custom texture pack", UU)
            })).then((() => {
              gU.mark("phase_pack")
            }));
          Up = pU;
          const aU = OU ? pU : (0, oU.loadWasmPlay)().catch((() => {})),
            EU = nU;
          nU = aU.then((() => EU))
        }(0, Ip.l)(Up);
        const pp = {
          game: hU.gameNameWithVariation,
          custom: OU,
          lobbyName: null !== (EU = hU.lobbyName) && void 0 !== EU ? EU : null,
          direct: null !== hU.directJoinVmUrl && void 0 !== hU.directJoinVmUrl,
          discord: null !== IU || (0, hp.g)(hU.lobbyName),
          adBeforeMatchmaking: void 0 !== wU && !0 === (null === (XU = jU.e[wU]) || void 0 === XU ? void 0 : XU.playAdBeforeMatchmaking),
          afterAnother: null !== SU.current || (0, Cp.e)()
        };
        (0, rp.m)(null), (0, Tp.d)();
        const ap = void 0 === (Ep = pp).game || Ep.custom || Ep.direct || Ep.discord || Ep.adBeforeMatchmaking || Ep.afterAnother ? null : () => {
          (0, np.e)(ip()), Wp(pp.lobbyName, pp.game, gU, BU)
        };
        var Ep;
        const Xp = null !== SU.current;
        SU.current = null, (0, Cp.i)(null);
        const Hp = () => {
          yU || DU.gameBridge.latest("connectedGame").review ? (0, vU.navigateToHomePage)() : (eU.current = Xp, sU(-1))
        };
        return (0, rp.e)(nU, ap, (UU => {
          let {
            next: pU,
            discordContext: aU
          } = UU;
          BU() && (gU.mark("phase_gate"), "matchmake" === pU ? Qp(null !== aU && void 0 !== aU ? aU : hU.lobbyName, aU ? "classic" : hU.gameNameWithVariation, hU.directJoinVmUrl, gU).then((UU => {
            if (null !== UU && BU())
              if (UU.isError()) {
                var pU, aU;
                const EU = UU.asError(),
                  XU = null !== (pU = EU.debugResult.severity) && void 0 !== pU ? pU : "high";
                if (fU.n.Ov("joinFailed", {
                    step: null !== (aU = EU.code) && void 0 !== aU ? aU : null,
                    severity: XU
                  }), (0, Pp.b)(EU.debugResult.error)) return void Pp.e.reload();
                if (EU.code === CU.l.SHADER_PACK) return void(0, Ap.b)(EU.message, sU);
                const dU = cU.e.get("gameEntrySource"),
                  vU = (0, iU.h)(),
                  nU = EU.code === CU.l.INITIALISE_WEBGL ? (0, YU.b)() : null,
                  {
                    error: bU
                  } = EU.debugResult;
                let rU;
                if ((0, VU.c)(HU, EU)) rU = Promise.resolve(!1);
                else if (null !== nU) rU = (0, YU.f)(nU);
                else if (bU instanceof LU.o) rU = (0, NU.e)(bU);
                else {
                  let UU;
                  switch (XU) {
                    case "low":
                      UU = "face-diagonal-mouth";
                      break;
                    case "medium":
                      UU = "face-worried";
                      break;
                    case "high":
                      UU = "face-dizzy"
                  }
                  const pU = bU instanceof zp.f;
                  let aU = (0, MU.d)(EU.message);
                  pU ? aU = HU("general:gameFilesStalled") : EU.debugResult.gameServerUnreachable ? aU = HU((0, lU.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, KU.d)(EU.debugResult.joinFailure) && (aU = HU((0, KU.k)()));
                  rU = AU.NotificationProvider.showPromptPopup({
                    icon: UU,
                    title: CU.U[EU.code],
                    subtitle: (0, mU.jsxs)(mU.Fragment, {
                      children: [aU, bU instanceof Error && !pU && (0, mU.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, mU.jsx)(uU.d, {
                          errorString: bU.stack
                        })
                      })]
                    }),
                    confirmText: HU("general:tryAgain"),
                    cancelText: HU("general:cancel")
                  }).getResult().then((UU => !0 === UU))
                }
                rU.then((UU => {
                  if (UU) {
                    (0, cU.m)(dU);
                    const UU = Bp(hU.gameNameWithVariation, hU.lobbyName, hU.review, vU);
                    "low" === XU ? sU(UU) : (0, qU.reloadBloxd)(UU)
                  }
                })), DU.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), Hp()
              } else {
                const {
                  gameNameWithVariation: pU,
                  lobbyName: aU
                } = UU.getValue();
                SU.current = {
                  gameNameWithVariation: pU,
                  lobbyName: aU
                };
                const EU = Bp(pU, aU, hU.review);
                sU(EU, {
                  replace: !0
                })
              }
          })).catch((UU => {
            if (!BU()) return;
            fU.n.Ov("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const pU = (0, iU.h)();
            AU.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, mU.jsxs)(mU.Fragment, {
                children: [HU("homePage:pleaseCopyError"), (0, mU.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, mU.jsx)(uU.d, {
                    errorString: UU.stack
                  })
                })]
              }),
              confirmText: HU("general:tryAgain"),
              cancelText: HU("general:cancel")
            }).getResult().then((UU => {
              !0 === UU && (0, qU.reloadBloxd)(Bp(hU.gameNameWithVariation, hU.lobbyName, hU.review, pU))
            })), Hp()
          })) : "discordLogin" === pU ? ((0, FU.c)(), (0, vU.navigateToHomePage)()) : "home" === pU ? (0, vU.navigateToHomePage)() : sU(-1))
        }), BU), () => {
          xU = !0
        }
      }), [bU, aU.search, aU.pathname, yU]), (0, dU.useEffect)((() => {
        const UU = "inGame" === ZU && (0, BU.g)();
        xU.disableFullscreen && (0, IU.i)() ? (0, IU.o)() : xU.disableFullscreen || !(0, IU.l)() || UU || (0, IU.w)({
          automatic: !0
        })
      }), [ZU, xU]), (0, dU.useEffect)((() => {
        if ("inGame" === ZU && !xU.disableFullscreen && !(0, lU.isMobile)()) return zU()
      }), [ZU, xU.disableFullscreen]), (0, dU.useEffect)((() => {
        "inGame" === ZU && Yp()
      }), [ZU, xU]), (0, dU.useEffect)((() => {
        if ("inGame" !== ZU) return;
        const UU = (0, Zp.v)(Yp),
          pU = (0, fU.o)("appManagerUpdated|isTouchScreen", Yp);
        return () => {
          UU(), pU()
        }
      }), [ZU]);
      const gU = sU(ZU),
        wU = hU();
      return (0, mU.jsxs)(mU.Fragment, {
        children: [(0, cU.j)(ZU) && void 0 !== wU && (0, mU.jsx)(wU, {}), gU.mounted && (0, mU.jsx)(XU.InGameUi, {
          shown: gU.shown
        }, gU.key)]
      })
    }
  },
  14028: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => VU,
      d: () => bU
    });
    var EU = aU(434),
      cU = aU(951),
      XU = aU(144),
      dU = aU(1398),
      HU = aU(768),
      sU = aU(2760),
      hU = aU(3328),
      DU = aU(2056),
      vU = aU(1897),
      AU = aU(1484),
      nU = aU(14022),
      MU = aU(2071),
      KU = aU(2097);

    function VU(UU, pU) {
      const aU = !0 === pU.debugResult.gameRefused,
        XU = aU || pU.code === EU.l.REQUEST_TO_MATCHMAKING ? (0, nU.m)(pU.message) : null;
      if (null !== XU) return lU(UU, UU((0, nU.q)(XU)), UU(nU.p[XU])), !0;
      if (aU) return qU(UU).then((aU => {
        lU(UU, aU, pU.message)
      })), !0;
      const {
        joinFailure: dU
      } = pU.debugResult, HU = "refused" === (null === dU || void 0 === dU ? void 0 : dU.at) ? dU.code : null;
      return HU === cU.c.reviewLobbyEmpty.code ? (lU(UU, UU("general:cantJoinThisGame"), cU.c.reviewLobbyEmpty.text), !0) : HU === cU.c.schematicNotPublished.code ? (CU(UU, pU.message), !0) : (HU === cU.c.schematicBanned.code || HU === cU.c.customGameTakenDown.code) && (WU(TU()).then((pU => {
        bU(UU, pU)
      })), !0)
    }

    function bU(UU, pU) {
      !0 !== (null === pU || void 0 === pU ? void 0 : pU.takenDown) ? lU(UU, UU("general:cantJoinThisGame"), cU.c.customGameTakenDown.text) : fU(UU, "lock", UU("studio:gameTakenDownTitle", {
        game: pU.name
      }), UU("studio:viewInStudio"), pU.schematicId)
    }
    async function CU(UU, pU) {
      const aU = TU(),
        EU = await WU(aU);
      null !== EU && !EU.gamePublished && await rU(EU) ? await fU(UU, "rocket-launch", UU("studio:gameNotPublishedTitle", {
        game: EU.name
      }), UU("studio:publishInStudio"), aU) : lU(UU, UU("general:cantJoinThisGame"), pU)
    }
    async function rU(UU) {
      const pU = await AU.userContextManager.getCurrentUserContext();
      return !pU.playerHasRank("developer") || pU.getPlayerName() === UU.owner.name
    }

    function TU() {
      return (0, XU.s)(sU.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function fU(UU, pU, aU, EU, cU) {
      !0 === await vU.NotificationProvider.showPromptPopup({
        icon: pU,
        title: aU,
        confirmText: EU,
        cancelText: UU("general:cancel")
      }).getResult() && (0, MU.navigatePreserveSearch)((0, KU.t)((0, dU.d)(cU), "manage"))
    }
    async function WU(UU) {
      try {
        return await DU.e.getGame(await AU.userContextManager.getCurrentUserContext(), UU, !0)
      } catch (pU) {
        return (0, DU.i)(pU) || console.error(`Failed to get game ${UU}`, pU), null
      }
    }
    async function qU(UU) {
      const {
        gameNameWithVariation: pU,
        lobbyName: aU,
        shownLobbyName: EU
      } = sU.gameBridge.latest("connectedGame"), cU = "classic" === pU && (0, HU.t)(aU) ? EU : await (0, hU.h)(UU, pU, aU);
      return "" !== cU ? UU("general:cantJoinGame", {
        game: cU
      }) : UU("general:cantJoinThisGame")
    }

    function lU(UU, pU, aU) {
      vU.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: pU,
        subtitle: aU,
        confirmText: UU("general:ok"),
        cancelText: ""
      })
    }
  },
  11024: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => VU,
      e: () => KU,
      h: () => MU,
      k: () => vU,
      n: () => nU
    });
    var EU = aU(11034),
      cU = aU(434),
      XU = aU(2056),
      dU = aU(116),
      HU = aU(1484),
      sU = aU(11029);
    const hU = "~potg",
      DU = "~start";

    function vU(UU, pU) {
      const {
        from: aU,
        followEntityId: cU
      } = pU, XU = null !== cU && EU.c.test(cU) ? `~${cU}` : "";
      return "start" === aU ? "" === XU ? UU : `${UU}${DU}${XU}` : `${UU}${hU}${XU}`
    }

    function AU(UU) {
      const pU = UU.includes(DU),
        aU = pU ? DU : hU,
        cU = UU.indexOf(aU),
        XU = cU < 0 ? UU : UU.slice(0, cU);
      if (!(0, EU.o)(XU)) return null;
      if (cU < 0) return {
        key: XU,
        start: {
          from: "start",
          followEntityId: null
        }
      };
      const dU = UU.slice(cU + aU.length);
      if ("" !== dU && !dU.startsWith("~")) return null;
      return {
        key: XU,
        start: {
          from: pU ? "start" : "playOfTheGame",
          followEntityId: EU.c.test(dU.slice(1)) ? dU.slice(1) : null
        }
      }
    }

    function nU() {
      const UU = dU.currentUrl.getSearchParam(dU.MATCH_REPLAY_PARAM);
      return null === UU ? null : (dU.currentUrl.removeSearchParam(dU.MATCH_REPLAY_PARAM), AU(UU))
    }

    function MU() {
      return dU.currentUrl.getSearchParam(dU.MATCH_REPLAY_PARAM)
    }

    function KU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MU();
      if (null === pU) return UU;
      const aU = new URL(UU, window.location.origin);
      return aU.searchParams.set(dU.MATCH_REPLAY_PARAM, pU), aU.pathname + aU.search + aU.hash
    }
    async function VU(UU) {
      (0, sU.g)(sU.b.matchDownloading);
      try {
        return {
          bytes: await XU.e.getMatchReplay(await HU.userContextManager.getCurrentUserContext(), UU),
          source: {
            fileName: UU.slice(UU.lastIndexOf("/") + 1),
            matchKey: UU
          }
        }
      } catch (pU) {
        const UU = pU instanceof cU.c && 435 === pU.httpCode && (0, EU.k)(pU.responseBody) ? sU.b.matchNotKept : sU.b.matchDownloadFailed;
        throw new Error(UU.text, {
          cause: pU
        })
      } finally {
        (0, sU.e)(sU.b.matchDownloading)
      }
    }
  },
  11029: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      e: () => hU,
      g: () => DU,
      k: () => sU
    });
    var EU = aU(31);
    const cU = 1500,
      XU = 1e3,
      dU = {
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
      HU = new Set(Object.values(dU).filter((UU => "Error" === UU.type)).map((UU => UU.text)));

    function sU(UU) {
      return UU instanceof Error && HU.has(UU.message) ? UU.message : void 0
    }

    function hU(UU) {
      EU.n.Ov("hideBottomMessage", UU.text)
    }

    function DU(UU) {
      var pU;
      const aU = null !== (pU = UU.timeoutMs) && void 0 !== pU ? pU : "Error" === UU.type ? cU : XU;
      EU.n.Ov("showBottomMessage", {
        message: UU.text,
        timeoutLength: aU,
        type: UU.type
      })
    }
  },
  14056: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => sU,
      g: () => dU,
      k: () => HU,
      l: () => XU
    });
    let EU = Promise.resolve(),
      cU = !1;

    function XU(UU) {
      EU = UU, cU = !1;
      const pU = () => {
        EU === UU && (cU = !1)
      };
      UU.then(pU, pU)
    }

    function dU() {
      return EU
    }

    function HU() {
      cU = !0
    }

    function sU() {
      return cU
    }
  },
  14022: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      d: () => sU,
      g: () => dU,
      k: () => DU,
      m: () => vU,
      p: () => nU,
      q: () => AU
    });
    var EU = aU(951),
      cU = aU(8806);

    function XU(UU) {
      return dU(UU) === EU.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function dU(UU) {
      return "object" === typeof UU && null !== UU ? UU.code : void 0
    }
    const HU = new Set([EU.c.failedConnectionArgs.code, EU.c.failedConnectionArgs2.code, EU.c.failedConnectionArgs4.code, EU.c.failedConnectionArgs5.code]);

    function sU(UU) {
      return "refused" === (null === UU || void 0 === UU ? void 0 : UU.at) && HU.has(UU.code)
    }
    let hU = 0;

    function DU() {
      return hU++, 1 === hU ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function vU(UU) {
      var pU;
      return null !== (pU = Object.keys(cU.e).find((pU => cU.e[pU] === UU))) && void 0 !== pU ? pU : null
    }

    function AU(UU) {
      return "notWhitelisted" === UU ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const nU = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  14060: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU
    });
    var EU = aU(28),
      cU = aU(1193),
      XU = aU(106);

    function dU() {
      const UU = EU.e.get("clientEscMenuOptions");
      return EU.e.get("isTouchScreen") || (0, XU.isMobile)() ? (0, cU.u)(UU) : UU.mouseSensitivity
    }
  },
  14017: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => DU,
      d: () => hU
    });
    var EU = aU(153);

    function cU(UU) {
      if (!UU.startsWith("{")) return UU;
      let pU;
      try {
        pU = JSON.parse(UU)
      } catch {
        return UU
      }
      return XU(pU) ? pU : UU
    }

    function XU(UU) {
      if (null === (0, EU.Id)(UU)) return !1;
      const {
        params: pU
      } = UU;
      return void 0 === pU || "object" === typeof pU && null !== pU && Object.values(pU).every((UU => "string" === typeof UU))
    }
    var dU = aU(1609),
      HU = aU(1628);

    function sU(UU) {
      return (0, dU.G)(HU.f.get().getCurrentLanguageCode(), UU.translationKey, UU.params)
    }

    function hU(UU) {
      const pU = cU(UU);
      return "string" === typeof pU ? pU : sU(pU)
    }

    function DU(UU) {
      const pU = cU(UU);
      return "string" === typeof pU ? pU : sU({
        translationKey: "moderation:kicked",
        params: {
          reason: sU(pU)
        }
      })
    }
  },
  11034: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => DU,
      g: () => dU,
      k: () => cU,
      o: () => nU
    });
    const EU = {
      reason: "matchNotKept"
    };

    function cU(UU) {
      return "object" === typeof UU && null !== UU && UU.reason === EU.reason
    }
    const XU = "replays/m/",
      dU = 7776e6,
      HU = "A-Za-z0-9_",
      sU = new RegExp(`^${XU.replace(/\//g,"\\/")}\\d{8}\\/[${HU}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function hU(UU) {
      return "string" === typeof UU && sU.test(UU)
    }
    const DU = /^[0-9A-Za-z_-]{1,24}$/;
    const vU = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${sU.source})|(${vU.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function AU(UU) {
      return "string" === typeof UU && vU.test(UU)
    }

    function nU(UU) {
      return hU(UU) || AU(UU)
    }
  },
  8806: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => KU,
      D: () => XU,
      F: () => HU,
      G: () => hU,
      e: () => dU,
      h: () => cU,
      i: () => vU,
      m: () => AU,
      p: () => VU,
      t: () => sU,
      w: () => EU,
      x: () => nU,
      z: () => MU
    });
    const EU = ["public", "unlisted", "private"],
      cU = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      XU = 20,
      dU = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      HU = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      sU = ["default", "customSchematic"],
      hU = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      DU = ["survival", "peaceful", "creative"],
      vU = ["default", "flat", "twoDimensions", "skyGrid"],
      AU = ["dayNight", "fallDamage", "survivalGuns"],
      nU = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function MU(UU) {
      return DU.includes(UU)
    }

    function KU(UU) {
      return vU.includes(UU)
    }
    const VU = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);