export const id = 150;
export const ids = [149, 150];
export const modules = {
  13561: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => Uf
    });
    var aZ = QZ(1979),
      sZ = QZ(20),
      GZ = QZ(7661),
      pZ = QZ(74),
      yZ = QZ(1900);
    var rZ = QZ(2637),
      NZ = QZ(1970),
      gZ = QZ(1782),
      IZ = QZ(1509),
      CZ = QZ(13564),
      KZ = QZ(13572),
      vZ = QZ(13577),
      uZ = QZ(3127),
      qZ = QZ(459),
      zZ = QZ(1428),
      hZ = QZ(1506),
      oZ = QZ(23),
      nZ = QZ(1552),
      JZ = QZ(2333),
      cZ = QZ(116),
      bZ = QZ(826),
      AZ = QZ(2987),
      WZ = QZ(1743),
      SZ = QZ(1888),
      LZ = QZ(6526);

    function eZ() {
      (0, SZ.g)();
      const ZZ = () => {
          setTimeout(SZ.q, 0)
        },
        fZ = fZ => {
          (function(ZZ) {
            return !/^F\d+$/.test(ZZ.key) && (0, LZ.c)(ZZ)
          })(fZ) && ZZ()
        };
      return window.addEventListener("click", ZZ), window.addEventListener("keydown", fZ), () => {
        window.removeEventListener("click", ZZ), window.removeEventListener("keydown", fZ)
      }
    }
    var MZ = QZ(6857),
      XZ = QZ(7447),
      dZ = QZ(7234),
      EZ = QZ(7150),
      tZ = QZ(6675),
      iZ = QZ(3146),
      HZ = QZ(137),
      PZ = QZ(10645),
      UZ = QZ(143),
      kZ = QZ(754),
      VZ = QZ(164),
      DZ = QZ(7175),
      YZ = QZ(746),
      OZ = QZ(1957),
      FZ = QZ(1791),
      TZ = QZ(13584),
      RZ = QZ(6446),
      mZ = QZ(1395);

    function lZ() {
      (0, pZ.useEffect)((() => {
        RZ.g.skipPlayWait()
      }), [])
    }

    function xZ(ZZ) {
      let {
        onApply: fZ,
        onSkip: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, IZ.J)();
      return lZ(), (0, mZ.jsx)(FZ.i, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, mZ.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [aZ("customTexturePack:downloadPrompt"), (0, mZ.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: aZ("customTexturePack:authorWarning")
          }), (0, mZ.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: aZ("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: fZ
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: QZ
        }
      })
    }

    function wZ(ZZ) {
      let {
        onRetry: fZ,
        onSkip: QZ
      } = ZZ;
      return lZ(), (0, mZ.jsx)(FZ.i, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: fZ
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: QZ
        }
      })
    }
    async function jZ(ZZ, fZ) {
      let QZ = !1;
      const aZ = gZ.NotificationProvider.showCustomPopup({
          body: fZ => ZZ((() => {
            QZ = !0, fZ()
          }), fZ),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        sZ = () => {
          aZ.tearDownNotification()
        };
      return null === fZ || void 0 === fZ || fZ.addEventListener("abort", sZ, {
        once: !0
      }), await aZ.getResult(), null === fZ || void 0 === fZ || fZ.removeEventListener("abort", sZ), QZ && !(null !== fZ && void 0 !== fZ && fZ.aborted)
    }

    function BZ() {
      return jZ(((ZZ, fZ) => (0, mZ.jsx)(xZ, {
        onApply: ZZ,
        onSkip: fZ
      })))
    }
    BZ.failed = (ZZ, fZ) => {
      return (0, OZ.e)(fZ) ? Promise.resolve(!1) : jZ(((ZZ, fZ) => (0, mZ.jsx)(wZ, {
        onRetry: ZZ,
        onSkip: fZ
      })), QZ);
      var QZ
    };
    let Zf = {
      wanted: !1
    };
    let ff = null;

    function Qf(ZZ) {
      ZZ.setGamePackConfirm(BZ), ff = ZZ
    }
    var af = QZ(1216),
      sf = QZ(2538),
      Gf = QZ(2517),
      pf = QZ(7139),
      yf = QZ(2418),
      rf = QZ(13593),
      Nf = QZ(2379),
      gf = QZ(13601),
      If = QZ(3058),
      Cf = QZ(13604),
      Kf = QZ(6896);
    class vf extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var uf = QZ(7791),
      qf = QZ(13607),
      zf = QZ(1614),
      hf = QZ(2325),
      of = QZ(13613),
      nf = QZ(1158),
      Jf = QZ(13622),
      bf = QZ(1951),
      Af = QZ(1184),
      Wf = QZ(3373),
      Sf = QZ(806);

    function Lf() {
      !(0, Sf.d)("portrait_fov_v1") && (0, Af.k)() && ((0, Sf.k)("portrait_fov_v1"), (0, Wf.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, bf.flushClientAnalyticsEvents)())
    }
    var ef = QZ(1149);

    function Mf(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, PZ.k)();
      const sZ = (0, PZ.i)((0, HZ.d)(ZZ, fZ), aZ);
      return void 0 === QZ ? sZ : (0, HZ.r)(sZ, QZ)
    }

    function Xf() {
      rZ.gameBridge.send("setLookSensitivity", (0, Jf.b)())
    }
    const df = 45e3;

    function Ef(ZZ, fZ) {
      return uZ.c.setupDiscordLobby(ZZ, "classic").then((() => ({
        next: "matchmake",
        discordContext: ZZ
      }))).catch((async ZZ => {
        if (console.error("Failed to setup discord lobby", ZZ), null !== sZ.e.get("discordContext") || !fZ()) return {
          next: "back"
        };
        const QZ = await (0, Gf.b)();
        return null === QZ ? {
          next: "home"
        } : Ef(QZ, fZ)
      }))
    }

    function tf(ZZ) {
      if (null === ZZ || void 0 === ZZ || !ZZ.isError()) return !1;
      const fZ = ZZ.asError();
      return fZ.code === qZ.n.REQUEST_TO_MATCHMAKING && !(0, hf.d)(fZ.debugResult.error)
    }

    function Hf(ZZ) {
      return !0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.isError()) && !0 === ZZ.asError().debugResult.serverWaitEnded
    }
    async function Pf(ZZ, fZ, QZ, aZ) {
      const pZ = (0, uf.Q)(fZ);
      async function yZ(ZZ, fZ, QZ, yZ) {
        if (yZ.aborted) return null;
        null === sZ.e.get("gameEntrySource") && (0, sZ.m)("directPlayUrl"), (0, TZ.loadWasmPlay)().catch((() => {})), sZ.e.set({
          gameState: "findingLobby"
        }), oZ.l.jI("loadingScreenState", "loadingPage:findingLobby");
        const NZ = await zZ.userContextManager.getCurrentUserContext();
        NZ.markTrafficCodeWanted(), NZ.playerHasRank("admin") || rZ.gameBridge.send("setRequestedReview", null), rZ.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: fZ,
          discordContext: ZZ instanceof kZ.d ? ZZ.getSerialisableParams() : null
        });
        const gZ = RZ.g.playInputAt();
        (0, yf.g)(null !== gZ && void 0 !== gZ ? gZ : performance.now()), aZ.fromTap = null !== gZ, aZ.mark("phase_join_started");
        const IZ = await async function(ZZ, fZ, QZ, aZ, sZ, pZ, yZ) {
          try {
            await (0, ef.i)(GZ.reqLibsLoadedPromise, df, "Required libraries timed out")
          } catch (rZ) {
            const ZZ = rZ instanceof ef.f ? `Required libraries still loading after ${df/1e3} s: ${(0,GZ.requiredLibsPending)().join(", ")}` : rZ.toString();
            return nZ.d.errorWithCode(ZZ, qZ.n.LOAD_REQUIRED_LIBS, {
              error: rZ,
              severity: "medium"
            })
          }
          return oZ.l.jI("matchmakeAndPlayStepCompleted", {
            step: qZ.n.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), yZ.mark("phase_libs"), (0, GZ.matchmakeAndPlayMaybeUnloaded)(ZZ, fZ, QZ, aZ, sZ, pZ, yZ)
        }(ZZ, fZ, QZ, NZ, yZ, pZ, aZ), CZ = IZ.isError() ? IZ.asError() : null;
        if (yZ.aborted) return CZ && (0, gf.d)(IZ), rZ.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== CZ && void 0 !== CZ && CZ.debugResult.GZ) return console.log("Join cancelled:", CZ.message), null;
        if (CZ) return IZ;
        const {
          gameNameWithVariation: KZ,
          lobbyName: vZ
        } = IZ.getValue();
        return Xf(), (0, zf.ub)().setGameViewShown(!0), NZ.recordJoin(KZ, vZ), (0, DZ.g)(KZ), (0, WZ.Q)(), IZ
      }
      return pZ && (0, sZ.m)("updateRejoin"), (0, If.n)((async sZ => {
        aZ.mark("phase_prepared");
        const GZ = hZ.i.waitOnCheckFromPlay();
        try {
          var NZ;
          let aZ = ZZ,
            GZ = await yZ(aZ, fZ, QZ, sZ);
          for (let ZZ = 0; pZ && ZZ < uf.n; ZZ++) {
            if (Hf(GZ)) {
              if ("string" !== typeof aZ || !(0, YZ.F)(aZ)) break;
              ZZ = uf.n - 1, (0, qf.l)(sZ)
            }
            if (!tf(GZ) || !await (0, uf.T)((0, uf.x)(ZZ), sZ)) break;
            aZ = (0, uf.A)(aZ, ZZ + 1, "string" === typeof aZ && (0, YZ.F)(aZ)), GZ = await yZ(aZ, fZ, QZ, sZ)
          }
          return null !== (NZ = GZ) && void 0 !== NZ && NZ.isError() && (0, gf.d)(GZ), GZ
        } catch (gZ) {
          if ((0, Nf.reportClientError)("matchmake_failed", gZ, "unexpected"), rZ.gameBridge.send("leaveGame", {
              reloadPath: sZ.aborted ? null : "/"
            }), sZ.aborted) return null;
          throw gZ
        } finally {
          GZ()
        }
      }), (async ZZ => {
        var QZ;
        if (pZ) return;
        const aZ = (0, WZ.F)();
        null !== aZ && (await aZ, ZZ.aborted) || (null !== (QZ = UZ.e[fZ]) && void 0 !== QZ && QZ.playAdBeforeMatchmaking ? (RZ.g.skipPlayWait(), await new Promise((ZZ => {
          (0, WZ.db)((() => {
            ZZ(!0)
          }), "video_start")
        }))) : (0, WZ.db)((() => {}), "video_start"))
      }))
    }

    function Uf() {
      const {
        t: ZZ
      } = (0, IZ.J)(), fZ = (0, NZ.useNavigatePreserveSearch)(), QZ = (0, aZ.y)(), uZ = (0, aZ.H)(), hZ = (0, pZ.useRef)({
        t: ZZ,
        navigate: fZ
      });
      hZ.current = {
        t: ZZ,
        navigate: fZ
      };
      const LZ = (0, pZ.useRef)("");
      LZ.current = QZ.pathname + QZ.search;
      const {
        gameState: HZ,
        clientEscMenuOptions: kZ
      } = (0, sZ.p)(["gameState", "clientEscMenuOptions"]), DZ = (0, pZ.useRef)(null), OZ = (0, pZ.useRef)(!1), FZ = (0, pZ.useRef)(!1), [lZ, xZ] = (0, pZ.useState)(0);
      (0, yZ.i)(zf.b, (() => {
        FZ.current = !0, xZ((ZZ => ZZ + 1))
      })), (0, pZ.useEffect)((() => () => {
        oZ.l.jI("leftPlayPage")
      }), []), (0, If.p)(), (0, If.s)(), (0, pZ.useEffect)((() => {
        let ZZ = !0;
        return (0, TZ.loadWasmPlay)().then((fZ => {
          ZZ && Qf(fZ)
        })).catch((() => {})), () => {
          var fZ;
          ZZ = !1, Zf.wanted = !1, null === (fZ = ff) || void 0 === fZ || fZ.setGamePackConfirm(null), ff = null
        }
      }), []), (0, pZ.useEffect)((() => {
        var ZZ, fZ, aZ, pZ;
        const yZ = FZ.current;
        FZ.current = !1;
        const {
          t: IZ,
          navigate: SZ
        } = hZ.current, eZ = (0, af.n)(uZ, QZ.search);
        if (uZ.lobbyName && !new URLSearchParams(QZ.search).has("lobby")) return void SZ(Mf(eZ.gameNameWithVariation, eZ.lobbyName, eZ.review), {
          replace: !0
        });
        let MZ = Promise.resolve({
          next: "matchmake"
        });
        const HZ = (0, af.f)(QZ.pathname, eZ.lobbyName, sZ.e.get("discordContext"));
        if (QZ.pathname === af.d) {
          if (null === HZ) return void SZ("/")
        } else if (!eZ.gameNameWithVariation || !(0, YZ.C)(eZ.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${eZ.gameNameWithVariation}`), void SZ(-1);
        const kZ = DZ.current;
        if (!yZ && null !== kZ && eZ.gameNameWithVariation === kZ.gameNameWithVariation && eZ.lobbyName === kZ.lobbyName) return;
        if (rZ.gameBridge.latest("connectedGame").replay) return void(0, If.j)(null);
        if ("releaseCountdown" === (null === (ZZ = (0, iZ.i)(eZ.gameNameWithVariation)) || void 0 === ZZ ? void 0 : ZZ.type)) return console.error(`Game hasn't been released yet: ${eZ.gameNameWithVariation}`), void SZ(-1);
        let lZ = !1;
        const xZ = QZ.pathname + QZ.search,
          wZ = () => !lZ && LZ.current === xZ;
        null !== HZ ? MZ = Ef(HZ, wZ) : (0, bZ.isDiscordClient)() && (0, af.g)(eZ.lobbyName) && (MZ = (0, af.k)(eZ.lobbyName, {
          getActivitySdk: () => WZ.bloxdSdkManager.discordActivity(),
          getUserContext: () => zZ.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: sf.b,
          activityDiscordContextByLoggingInAgain: async () => wZ() ? await (0, Gf.b)() : null
        }).then((ZZ => function(ZZ, fZ) {
          switch (ZZ.next) {
            case "joinWithContext":
              return Ef(ZZ.discordContext, fZ);
            case "discordLogin":
            case "home":
              return {
                next: ZZ.next
              };
            case "joinByName":
              return {
                next: "matchmake"
              }
          }
        }(ZZ, wZ)), (() => ({
          next: "matchmake"
        }))));
        const jZ = OZ.current;
        OZ.current = !1, (0, WZ.N)(), rZ.gameBridge.send("setRequestedReview", null !== (fZ = eZ.review) && void 0 !== fZ ? fZ : null), sZ.e.set({
          gameState: "loadingScreen"
        });
        const BZ = function() {
            Zf.wanted = !1;
            const ZZ = {
              wanted: !0
            };
            return Zf = ZZ, () => ZZ.wanted
          }(),
          ff = new rf.b,
          Nf = eZ.gameNameWithVariation,
          gf = void 0 !== Nf && (0, VZ.l)(Nf);
        let uf = Promise.resolve();
        if (Nf) {
          const ZZ = Promise.all([(0, TZ.loadWasmPlay)(), zZ.userContextManager.getCurrentUserContext()]).then((ZZ => {
            let [fZ, QZ] = ZZ;
            if (ff.mark("phase_pack_begin"), BZ()) return (0, of.g)(), Qf(fZ), fZ.packForGame(Nf, QZ, BZ)
          })).catch((ZZ => {
            console.error("Failed to check for custom texture pack", ZZ)
          })).then((() => {
            ff.mark("phase_pack")
          }));
          uf = ZZ;
          const fZ = gf ? ZZ : (0, TZ.loadWasmPlay)().catch((() => {})),
            QZ = MZ;
          MZ = fZ.then((() => QZ))
        }(0, of.k)(uf);
        const qf = {
          game: eZ.gameNameWithVariation,
          custom: gf,
          lobbyName: null !== (aZ = eZ.lobbyName) && void 0 !== aZ ? aZ : null,
          direct: null !== eZ.directJoinVmUrl && void 0 !== eZ.directJoinVmUrl,
          discord: null !== HZ || (0, af.g)(eZ.lobbyName),
          adBeforeMatchmaking: void 0 !== Nf && !0 === (null === (pZ = UZ.e[Nf]) || void 0 === pZ ? void 0 : pZ.playAdBeforeMatchmaking),
          afterAnother: null !== DZ.current || (0, If.e)()
        };
        (0, Cf.m)(null), (0, Kf.e)();
        const zf = void 0 === (nf = qf).game || nf.custom || nf.direct || nf.discord || nf.adBeforeMatchmaking || nf.afterAnother ? null : () => {
          (0, yf.f)(function() {
            var ZZ;
            return null !== (ZZ = RZ.g.playInputAt()) && void 0 !== ZZ ? ZZ : performance.now()
          }()),
          function(ZZ, fZ, QZ, aZ) {
            const sZ = (0, Cf.i)();
            GZ.matchmakingLibrariesPromise.then((ZZ => {
              ZZ.loadGameAheadOfCode(fZ, aZ)
            })).catch((() => {})), (0, Cf.m)({
              key: (0, Cf.f)(ZZ, fZ),
              settled: Promise.all([GZ.matchmakingLibrariesPromise, zZ.userContextManager.getCurrentUserContext()]).then((aZ => {
                let [GZ, pZ] = aZ;
                if ((0, Cf.i)() !== sZ) throw new vf;
                return QZ.mark("phase_ahead_sent"), GZ.matchmakeForAhead(ZZ, fZ, pZ).then((ZZ => (QZ.markAnswer("ahead", ZZ), ZZ)))
              })).catch((ZZ => ({
                result: ZZ instanceof vf ? nZ.d.errorWithCode(ZZ.message, qZ.n.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  GZ: !0
                }) : nZ.d.errorWithCode(String(ZZ), qZ.n.REQUEST_TO_MATCHMAKING, {
                  error: ZZ,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(qf.lobbyName, qf.game, ff, wZ)
        };
        var nf;
        const Jf = null !== DZ.current;
        DZ.current = null, (0, If.j)(null);
        const bf = () => {
          jZ || rZ.gameBridge.latest("connectedGame").review ? (0, NZ.navigateToHomePage)() : (OZ.current = Jf, SZ(-1))
        };
        return (0, Cf.c)(MZ, zf, (ZZ => {
          let {
            next: fZ,
            discordContext: QZ
          } = ZZ;
          wZ() && (ff.mark("phase_gate"), "matchmake" === fZ ? Pf(null !== QZ && void 0 !== QZ ? QZ : eZ.lobbyName, QZ ? "classic" : eZ.gameNameWithVariation, eZ.directJoinVmUrl, ff).then((ZZ => {
            if (null !== ZZ && wZ())
              if (ZZ.isError()) {
                var fZ, QZ;
                const aZ = ZZ.asError(),
                  GZ = null !== (fZ = aZ.debugResult.severity) && void 0 !== fZ ? fZ : "high";
                if (oZ.l.jI("joinFailed", {
                    step: null !== (QZ = aZ.code) && void 0 !== QZ ? QZ : null,
                    severity: GZ
                  }), (0, hf.d)(aZ.debugResult.error)) return void hf.e.reload();
                if (aZ.code === qZ.n.SHADER_PACK) return void(0, pf.b)(aZ.message, SZ);
                const pZ = sZ.e.get("gameEntrySource"),
                  yZ = (0, PZ.k)(),
                  NZ = aZ.code === qZ.n.INITIALISE_WEBGL ? (0, dZ.b)() : null,
                  {
                    error: uZ
                  } = aZ.debugResult;
                let zZ;
                if ((0, vZ.b)(IZ, aZ)) zZ = Promise.resolve(!1);
                else if (null !== NZ) zZ = (0, dZ.i)(NZ);
                else if (uZ instanceof tZ.k) zZ = (0, EZ.e)(uZ);
                else {
                  let ZZ;
                  switch (GZ) {
                    case "low":
                      ZZ = "face-diagonal-mouth";
                      break;
                    case "medium":
                      ZZ = "face-worried";
                      break;
                    case "high":
                      ZZ = "face-dizzy"
                  }
                  const fZ = uZ instanceof ef.f;
                  let QZ = (0, CZ.d)(aZ.message);
                  fZ ? QZ = IZ("general:gameFilesStalled") : aZ.debugResult.gameServerUnreachable ? QZ = IZ((0, cZ.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, KZ.d)(aZ.debugResult.joinFailure) && (QZ = IZ((0, KZ.i)()));
                  zZ = gZ.NotificationProvider.showPromptPopup({
                    icon: ZZ,
                    title: qZ.M[aZ.code],
                    subtitle: (0, mZ.jsxs)(mZ.Fragment, {
                      children: [QZ, uZ instanceof Error && !fZ && (0, mZ.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, mZ.jsx)(XZ.b, {
                          errorString: uZ.stack
                        })
                      })]
                    }),
                    confirmText: IZ("general:tryAgain"),
                    cancelText: IZ("general:cancel")
                  }).getResult().then((ZZ => !0 === ZZ))
                }
                zZ.then((ZZ => {
                  if (ZZ) {
                    (0, sZ.m)(pZ);
                    const ZZ = Mf(eZ.gameNameWithVariation, eZ.lobbyName, eZ.review, yZ);
                    "low" === GZ ? SZ(ZZ) : (0, JZ.reloadBloxd)(ZZ)
                  }
                })), rZ.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), bf()
              } else {
                const {
                  gameNameWithVariation: fZ,
                  lobbyName: QZ
                } = ZZ.getValue();
                DZ.current = {
                  gameNameWithVariation: fZ,
                  lobbyName: QZ
                };
                const aZ = Mf(fZ, QZ, eZ.review);
                SZ(aZ, {
                  replace: !0
                })
              }
          })).catch((ZZ => {
            if (!wZ()) return;
            oZ.l.jI("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const fZ = (0, PZ.k)();
            gZ.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, mZ.jsxs)(mZ.Fragment, {
                children: [IZ("homePage:pleaseCopyError"), (0, mZ.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, mZ.jsx)(XZ.b, {
                    errorString: ZZ.stack
                  })
                })]
              }),
              confirmText: IZ("general:tryAgain"),
              cancelText: IZ("general:cancel")
            }).getResult().then((ZZ => {
              !0 === ZZ && (0, JZ.reloadBloxd)(Mf(eZ.gameNameWithVariation, eZ.lobbyName, eZ.review, fZ))
            })), bf()
          })) : "discordLogin" === fZ ? ((0, AZ.c)(), (0, NZ.navigateToHomePage)()) : "home" === fZ ? (0, NZ.navigateToHomePage)() : SZ(-1))
        }), wZ), () => {
          lZ = !0
        }
      }), [uZ, QZ.search, QZ.pathname, lZ]), (0, pZ.useEffect)((() => {
        const ZZ = "inGame" === HZ && (0, MZ.j)();
        kZ.disableFullscreen && (0, SZ.h)() ? (0, SZ.k)() : kZ.disableFullscreen || !(0, SZ.i)() || ZZ || (0, SZ.u)({
          automatic: !0
        })
      }), [HZ, kZ]), (0, pZ.useEffect)((() => {
        if ("inGame" === HZ && !kZ.disableFullscreen && !(0, cZ.isMobile)()) return eZ()
      }), [HZ, kZ.disableFullscreen]), (0, pZ.useEffect)((() => {
        "inGame" === HZ && Xf()
      }), [HZ, kZ]), (0, pZ.useEffect)((() => {
        if ("inGame" !== HZ) return;
        const ZZ = (0, nf.u)(Xf),
          fZ = (0, oZ.p)("appManagerUpdated|isTouchScreen", Xf),
          QZ = ((0, nf.n)() && Lf(), (0, nf.u)((ZZ => {
            ZZ && Lf()
          })));
        return () => {
          ZZ(), fZ(), QZ()
        }
      }), [HZ]);
      const wZ = function(ZZ) {
          const fZ = (0, sZ.k)(ZZ),
            [QZ, aZ] = (0, pZ.useState)(0),
            [GZ, rZ] = (0, pZ.useState)(!1);
          (0, yZ.i)("gameJoined", (() => {
            (0, sZ.k)(sZ.e.get("gameState")) && (aZ((ZZ => ZZ + 1)), rZ(!0))
          })), (0, pZ.useEffect)((() => {
            fZ || rZ(!1)
          }), [fZ]);
          const NZ = "inGame" === ZZ;
          return {
            mounted: NZ || fZ && GZ,
            shown: NZ,
            key: QZ
          }
        }(HZ),
        jZ = function() {
          const [, ZZ] = (0, pZ.useState)(0);
          return (0, pZ.useEffect)((() => {
            if (void 0 !== GZ.JoinWaitPrewarm) return;
            let fZ = !0;
            return GZ.inGameUiLibrariesPromise.then((() => {
              fZ && ZZ((ZZ => ZZ + 1))
            }), (() => {})), () => {
              fZ = !1
            }
          }), []), GZ.JoinWaitPrewarm
        }();
      return (0, mZ.jsxs)(mZ.Fragment, {
        children: [(0, sZ.k)(HZ) && void 0 !== jZ && (0, mZ.jsx)(jZ, {}), wZ.mounted && (0, mZ.jsx)(GZ.InGameUi, {
          shown: wZ.shown
        }, wZ.key)]
      })
    }
  },
  13577: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => qZ,
      c: () => zZ
    });
    var aZ = QZ(459),
      sZ = QZ(913),
      GZ = QZ(164),
      pZ = QZ(1331),
      yZ = QZ(746),
      rZ = QZ(2637),
      NZ = QZ(3146),
      gZ = QZ(1957),
      IZ = QZ(1782),
      CZ = QZ(1428),
      KZ = QZ(13572),
      vZ = QZ(1970),
      uZ = QZ(1994);

    function qZ(ZZ, fZ) {
      const QZ = !0 === fZ.debugResult.gameRefused,
        GZ = QZ || fZ.code === aZ.n.REQUEST_TO_MATCHMAKING ? (0, KZ.m)(fZ.message) : null;
      if (null !== GZ) return JZ(ZZ, ZZ((0, KZ.s)(GZ)), ZZ(KZ.p[GZ])), !0;
      if (QZ) return async function(ZZ) {
        const {
          gameNameWithVariation: fZ,
          lobbyName: QZ,
          shownLobbyName: aZ
        } = rZ.gameBridge.latest("connectedGame"), sZ = "classic" === fZ && (0, yZ.A)(QZ) ? aZ : await (0, NZ.g)(ZZ, fZ, QZ);
        return "" !== sZ ? ZZ("general:cantJoinGame", {
          game: sZ
        }) : ZZ("general:cantJoinThisGame")
      }(ZZ).then((QZ => {
        JZ(ZZ, QZ, fZ.message)
      })), !0;
      const {
        joinFailure: pZ
      } = fZ.debugResult, gZ = "refused" === (null === pZ || void 0 === pZ ? void 0 : pZ.at) ? pZ.code : null;
      return gZ === sZ.d.reviewLobbyEmpty.code ? (JZ(ZZ, ZZ("general:cantJoinThisGame"), sZ.d.reviewLobbyEmpty.text), !0) : gZ === sZ.d.schematicNotPublished.code ? (async function(ZZ, fZ) {
        const QZ = hZ(),
          aZ = await nZ(QZ);
        if (null === aZ || aZ.gamePublished || !await async function(ZZ) {
            const fZ = await CZ.userContextManager.getCurrentUserContext();
            return !fZ.playerHasRank("developer") || fZ.getPlayerName() === ZZ.owner.name
          }(aZ)) return void JZ(ZZ, ZZ("general:cantJoinThisGame"), fZ);
        await oZ(ZZ, "rocket-launch", ZZ("studio:gameNotPublishedTitle", {
          game: aZ.name
        }), ZZ("studio:publishInStudio"), QZ)
      }(ZZ, fZ.message), !0) : (gZ === sZ.d.schematicBanned.code || gZ === sZ.d.customGameTakenDown.code) && (nZ(hZ()).then((fZ => {
        zZ(ZZ, fZ)
      })), !0)
    }

    function zZ(ZZ, fZ) {
      !0 !== (null === fZ || void 0 === fZ ? void 0 : fZ.takenDown) ? JZ(ZZ, ZZ("general:cantJoinThisGame"), sZ.d.customGameTakenDown.text) : oZ(ZZ, "lock", ZZ("studio:gameTakenDownTitle", {
        game: fZ.name
      }), ZZ("studio:viewInStudio"), fZ.schematicId)
    }

    function hZ() {
      return (0, GZ.v)(rZ.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function oZ(ZZ, fZ, QZ, aZ, sZ) {
      !0 === await IZ.NotificationProvider.showPromptPopup({
        icon: fZ,
        title: QZ,
        confirmText: aZ,
        cancelText: ZZ("general:cancel")
      }).getResult() && (0, vZ.navigatePreserveSearch)((0, uZ.v)((0, pZ.c)(sZ), "manage"))
    }
    async function nZ(ZZ) {
      try {
        return await gZ.c.getGame(await CZ.userContextManager.getCurrentUserContext(), ZZ, !0)
      } catch (fZ) {
        return (0, gZ.e)(fZ) || console.error(`Failed to get game ${ZZ}`, fZ), null
      }
    }

    function JZ(ZZ, fZ, QZ) {
      IZ.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: fZ,
        subtitle: QZ,
        confirmText: ZZ("general:ok"),
        cancelText: ""
      })
    }
  },
  10645: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => uZ,
      i: () => vZ,
      k: () => KZ,
      m: () => IZ,
      n: () => CZ
    });
    var aZ = QZ(10654),
      sZ = QZ(459),
      GZ = QZ(1957),
      pZ = QZ(128),
      yZ = QZ(1428),
      rZ = QZ(10648);
    const NZ = "~potg",
      gZ = "~start";

    function IZ(ZZ, fZ) {
      const {
        from: QZ,
        followEntityId: sZ
      } = fZ, GZ = null !== sZ && aZ.d.test(sZ) ? `~${sZ}` : "";
      return "start" === QZ ? "" === GZ ? ZZ : `${ZZ}${gZ}${GZ}` : `${ZZ}${NZ}${GZ}`
    }

    function CZ() {
      const ZZ = pZ.currentUrl.getSearchParam(pZ.MATCH_REPLAY_PARAM);
      return null === ZZ ? null : (pZ.currentUrl.removeSearchParam(pZ.MATCH_REPLAY_PARAM), function(ZZ) {
        const fZ = ZZ.includes(gZ),
          QZ = fZ ? gZ : NZ,
          sZ = ZZ.indexOf(QZ),
          GZ = sZ < 0 ? ZZ : ZZ.slice(0, sZ);
        if (!(0, aZ.k)(GZ)) return null;
        if (sZ < 0) return {
          key: GZ,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const pZ = ZZ.slice(sZ + QZ.length);
        return "" === pZ || pZ.startsWith("~") ? {
          key: GZ,
          start: {
            from: fZ ? "start" : "playOfTheGame",
            followEntityId: aZ.d.test(pZ.slice(1)) ? pZ.slice(1) : null
          }
        } : null
      }(ZZ))
    }

    function KZ() {
      return pZ.currentUrl.getSearchParam(pZ.MATCH_REPLAY_PARAM)
    }

    function vZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KZ();
      if (null === fZ) return ZZ;
      const QZ = new URL(ZZ, window.location.origin);
      return QZ.searchParams.set(pZ.MATCH_REPLAY_PARAM, fZ), QZ.pathname + QZ.search + QZ.hash
    }
    async function uZ(ZZ) {
      (0, rZ.l)(rZ.e.matchDownloading);
      try {
        return {
          bytes: await GZ.c.getMatchReplay(await yZ.userContextManager.getCurrentUserContext(), ZZ),
          source: {
            fileName: ZZ.slice(ZZ.lastIndexOf("/") + 1),
            matchKey: ZZ
          }
        }
      } catch (fZ) {
        const ZZ = fZ instanceof sZ.e && 435 === fZ.httpCode && (0, aZ.j)(fZ.responseBody) ? rZ.e.matchNotKept : rZ.e.matchDownloadFailed;
        throw new Error(ZZ.text, {
          cause: fZ
        })
      } finally {
        (0, rZ.i)(rZ.e.matchDownloading)
      }
    }
  },
  10648: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      i: () => NZ,
      l: () => gZ,
      n: () => rZ
    });
    var aZ = QZ(23);
    const sZ = 1500,
      GZ = 1e3,
      pZ = {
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
      yZ = new Set(Object.values(pZ).filter((ZZ => "Error" === ZZ.type)).map((ZZ => ZZ.text)));

    function rZ(ZZ) {
      return ZZ instanceof Error && yZ.has(ZZ.message) ? ZZ.message : void 0
    }

    function NZ(ZZ) {
      aZ.l.jI("hideBottomMessage", ZZ.text)
    }

    function gZ(ZZ) {
      var fZ;
      const QZ = null !== (fZ = ZZ.timeoutMs) && void 0 !== fZ ? fZ : "Error" === ZZ.type ? sZ : GZ;
      aZ.l.jI("showBottomMessage", {
        message: ZZ.text,
        timeoutLength: QZ,
        type: ZZ.type
      })
    }
  },
  13613: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ,
      d: () => pZ,
      g: () => yZ,
      k: () => GZ
    });
    let aZ = Promise.resolve(),
      sZ = !1;

    function GZ(ZZ) {
      aZ = ZZ, sZ = !1;
      const fZ = () => {
        aZ === ZZ && (sZ = !1)
      };
      ZZ.then(fZ, fZ)
    }

    function pZ() {
      return aZ
    }

    function yZ() {
      sZ = !0
    }

    function rZ() {
      return sZ
    }
  },
  13572: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      d: () => rZ,
      g: () => pZ,
      i: () => gZ,
      m: () => IZ,
      p: () => KZ,
      s: () => CZ
    });
    var aZ = QZ(913),
      sZ = QZ(8518);

    function GZ(ZZ) {
      return pZ(ZZ) === aZ.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function pZ(ZZ) {
      return "object" === typeof ZZ && null !== ZZ ? ZZ.code : void 0
    }
    const yZ = new Set([aZ.d.failedConnectionArgs.code, aZ.d.failedConnectionArgs2.code, aZ.d.failedConnectionArgs4.code, aZ.d.failedConnectionArgs5.code]);

    function rZ(ZZ) {
      return "refused" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.at) && yZ.has(ZZ.code)
    }
    let NZ = 0;

    function gZ() {
      return NZ++, 1 === NZ ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function IZ(ZZ) {
      var fZ;
      return null !== (fZ = Object.keys(sZ.d).find((fZ => sZ.d[fZ] === ZZ))) && void 0 !== fZ ? fZ : null
    }

    function CZ(ZZ) {
      return "notWhitelisted" === ZZ ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const KZ = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13622: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => pZ
    });
    var aZ = QZ(20),
      sZ = QZ(1158),
      GZ = QZ(116);

    function pZ() {
      const ZZ = aZ.e.get("clientEscMenuOptions");
      return aZ.e.get("isTouchScreen") || (0, GZ.isMobile)() ? (0, sZ.r)(ZZ) : ZZ.mouseSensitivity
    }
  },
  13564: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => NZ,
      d: () => rZ
    });
    var aZ = QZ(167);

    function sZ(ZZ) {
      if (!ZZ.startsWith("{")) return ZZ;
      let fZ;
      try {
        fZ = JSON.parse(ZZ)
      } catch {
        return ZZ
      }
      return function(ZZ) {
        if (null === (0, aZ.zd)(ZZ)) return !1;
        const {
          params: fZ
        } = ZZ;
        return void 0 === fZ || "object" === typeof fZ && null !== fZ && Object.values(fZ).every((ZZ => "string" === typeof ZZ))
      }(fZ) ? fZ : ZZ
    }
    var GZ = QZ(1509),
      pZ = QZ(1559);

    function yZ(ZZ) {
      return (0, GZ.C)(pZ.f.get().getCurrentLanguageCode(), ZZ.translationKey, ZZ.params)
    }

    function rZ(ZZ) {
      const fZ = sZ(ZZ);
      return "string" === typeof fZ ? fZ : yZ(fZ)
    }

    function NZ(ZZ) {
      const fZ = sZ(ZZ);
      return "string" === typeof fZ ? fZ : yZ({
        translationKey: "moderation:kicked",
        params: {
          reason: yZ(fZ)
        }
      })
    }
  },
  10654: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => gZ,
      f: () => pZ,
      j: () => sZ,
      k: () => CZ
    });
    const aZ = {
      reason: "matchNotKept"
    };

    function sZ(ZZ) {
      return "object" === typeof ZZ && null !== ZZ && ZZ.reason === aZ.reason
    }
    const GZ = "replays/m/",
      pZ = 7776e6,
      yZ = "A-Za-z0-9_",
      rZ = new RegExp(`^${GZ.replace(/\//g,"\\/")}\\d{8}\\/[${yZ}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function NZ(ZZ) {
      return "string" === typeof ZZ && rZ.test(ZZ)
    }
    const gZ = /^[0-9A-Za-z_-]{1,24}$/;
    const IZ = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${rZ.source})|(${IZ.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function CZ(ZZ) {
      return NZ(ZZ) || function(ZZ) {
        return "string" === typeof ZZ && IZ.test(ZZ)
      }(ZZ)
    }
  },
  8518: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      B: () => NZ,
      d: () => pZ,
      e: () => sZ,
      g: () => IZ,
      i: () => CZ,
      j: () => qZ,
      m: () => rZ,
      n: () => aZ,
      p: () => KZ,
      q: () => vZ,
      s: () => uZ,
      w: () => GZ,
      x: () => yZ
    });
    const aZ = ["public", "unlisted", "private"],
      sZ = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      GZ = 20,
      pZ = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      yZ = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      rZ = ["default", "customSchematic"],
      NZ = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      gZ = ["survival", "peaceful", "creative"],
      IZ = ["default", "flat", "twoDimensions", "skyGrid"],
      CZ = ["dayNight", "fallDamage", "survivalGuns"],
      KZ = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function vZ(ZZ) {
      return gZ.includes(ZZ)
    }

    function uZ(ZZ) {
      return IZ.includes(ZZ)
    }
    const qZ = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);