export const id = 151;
export const ids = [150, 151];
export const modules = {
  13680: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => Fb
    });
    var xh = Bh(1986),
      Vh = Bh(19),
      kh = Bh(7688),
      Oh = Bh(52),
      vh = Bh(1910);
    var Zh = Bh(2639),
      Rh = Bh(1974),
      nh = Bh(1804),
      oh = Bh(1467),
      Wh = Bh(13687),
      Th = Bh(13696),
      Hh = Bh(13702),
      th = Bh(3127),
      fh = Bh(395),
      Xh = Bh(1391),
      Kh = Bh(1461),
      mh = Bh(23),
      wh = Bh(1508),
      lh = Bh(2374),
      Ch = Bh(87),
      ih = Bh(810),
      Yh = Bh(2973),
      Qh = Bh(1738),
      Lh = Bh(1901),
      ph = Bh(6621);

    function dh() {
      (0, Lh.c)();
      const hh = () => {
          setTimeout(Lh.n, 0)
        },
        bh = bh => {
          (function(hh) {
            return !/^F\d+$/.test(hh.key) && (0, ph.d)(hh)
          })(bh) && hh()
        };
      return window.addEventListener("click", hh), window.addEventListener("keydown", bh), () => {
        window.removeEventListener("click", hh), window.removeEventListener("keydown", bh)
      }
    }
    var Ih = Bh(6935),
      Jh = Bh(7483),
      Sh = Bh(7287),
      ah = Bh(7211),
      Nh = Bh(6757),
      gh = Bh(3138),
      Fh = Bh(101),
      sh = Bh(10686),
      qh = Bh(104),
      zh = Bh(741),
      ch = Bh(128),
      Dh = Bh(7236),
      jh = Bh(734),
      eh = Bh(1965),
      Gh = Bh(1806),
      yh = Bh(13710),
      Ph = Bh(6537),
      rh = Bh(1364);

    function Uh() {
      (0, Oh.useEffect)((() => {
        Ph.f.skipPlayWait()
      }), [])
    }

    function Ah(hh) {
      let {
        onApply: bh,
        onSkip: Bh
      } = hh;
      const {
        t: xh
      } = (0, oh.D)();
      return Uh(), (0, rh.jsx)(Gh.l, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, rh.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [xh("customTexturePack:downloadPrompt"), (0, rh.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: xh("customTexturePack:authorWarning")
          }), (0, rh.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: xh("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: bh
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Bh
        }
      })
    }

    function Mh(hh) {
      let {
        onRetry: bh,
        onSkip: Bh
      } = hh;
      return Uh(), (0, rh.jsx)(Gh.l, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: bh
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Bh
        }
      })
    }
    async function Eh(hh, bh) {
      let Bh = !1;
      const xh = nh.NotificationProvider.showCustomPopup({
          body: bh => hh((() => {
            Bh = !0, bh()
          }), bh),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        Vh = () => {
          xh.tearDownNotification()
        };
      return null === bh || void 0 === bh || bh.addEventListener("abort", Vh, {
        once: !0
      }), await xh.getResult(), null === bh || void 0 === bh || bh.removeEventListener("abort", Vh), Bh && !(null !== bh && void 0 !== bh && bh.aborted)
    }

    function uh() {
      return Eh(((hh, bh) => (0, rh.jsx)(Ah, {
        onApply: hh,
        onSkip: bh
      })))
    }
    uh.failed = (hh, bh) => {
      return (0, eh.f)(bh) ? Promise.resolve(!1) : Eh(((hh, bh) => (0, rh.jsx)(Mh, {
        onRetry: hh,
        onSkip: bh
      })), Bh);
      var Bh
    };
    let hb = {
      wanted: !1
    };
    let bb = null;

    function Bb(hh) {
      hh.setGamePackConfirm(uh), bb = hh
    }
    var xb = Bh(1173),
      Vb = Bh(2549),
      kb = Bh(2539),
      Ob = Bh(7200),
      vb = Bh(2458),
      Zb = Bh(13719),
      Rb = Bh(2419),
      nb = Bh(13725),
      ob = Bh(3046),
      Wb = Bh(13734),
      Tb = Bh(6961);
    class Hb extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var tb = Bh(7811),
      fb = Bh(13743),
      Xb = Bh(1594),
      Kb = Bh(2372),
      mb = Bh(13750),
      wb = Bh(1109),
      lb = Bh(13758),
      Cb = Bh(1960),
      ib = Bh(1139),
      Yb = Bh(4009),
      Qb = Bh(790);

    function Lb() {
      !(0, Qb.e)("portrait_fov_v1") && (0, ib.j)() && ((0, Qb.h)("portrait_fov_v1"), (0, Yb.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, Cb.flushClientAnalyticsEvents)())
    }
    var pb = Bh(1093);

    function db(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, sh.h)();
      const Vh = (0, sh.e)((0, Fh.d)(hh, bh), xh);
      return void 0 === Bh ? Vh : (0, Fh.m)(Vh, Bh)
    }

    function Ib() {
      Zh.gameBridge.send("setLookSensitivity", (0, lb.b)())
    }
    const Jb = 45e3;

    function Sb(hh, bh) {
      return th.e.setupDiscordLobby(hh, "classic").then((() => ({
        next: "matchmake",
        discordContext: hh
      }))).catch((async hh => {
        if (console.error("Failed to setup discord lobby", hh), null !== Vh.d.get("discordContext") || !bh()) return {
          next: "back"
        };
        const Bh = await (0, kb.e)();
        return null === Bh ? {
          next: "home"
        } : Sb(Bh, bh)
      }))
    }

    function ab(hh) {
      if (null === hh || void 0 === hh || !hh.isError()) return !1;
      const bh = hh.asError();
      return bh.code === fh.j.REQUEST_TO_MATCHMAKING && !(0, Kb.b)(bh.debugResult.error)
    }

    function Nb(hh) {
      return !0 === (null === hh || void 0 === hh ? void 0 : hh.isError()) && !0 === hh.asError().debugResult.serverWaitEnded
    }
    async function gb(hh, bh, Bh, xh) {
      const Oh = (0, tb.H)(bh);
      async function vh(hh, bh, Bh, vh) {
        if (vh.aborted) return null;
        null === Vh.d.get("gameEntrySource") && (0, Vh.l)("directPlayUrl"), (0, yh.loadWasmPlay)().catch((() => {})), Vh.d.set({
          gameState: "findingLobby"
        }), mh.i.OW("loadingScreenState", "loadingPage:findingLobby");
        const Rh = await Xh.userContextManager.getCurrentUserContext();
        Rh.markTrafficCodeWanted(), Rh.playerHasRank("admin") || Zh.gameBridge.send("setRequestedReview", null), Zh.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: bh,
          discordContext: hh instanceof zh.i ? hh.getSerialisableParams() : null
        });
        const nh = Ph.f.playInputAt();
        (0, vb.i)(null !== nh && void 0 !== nh ? nh : performance.now()), xh.fromTap = null !== nh, xh.mark("phase_join_started");
        const oh = await async function(hh, bh, Bh, xh, Vh, Oh, vh) {
          try {
            await (0, pb.k)(kh.reqLibsLoadedPromise, Jb, "Required libraries timed out")
          } catch (Zh) {
            const hh = Zh instanceof pb.f ? `Required libraries still loading after ${Jb/1e3} s: ${(0,kh.requiredLibsPending)().join(", ")}` : Zh.toString();
            return wh.c.errorWithCode(hh, fh.j.LOAD_REQUIRED_LIBS, {
              error: Zh,
              severity: "medium"
            })
          }
          return mh.i.OW("matchmakeAndPlayStepCompleted", {
            step: fh.j.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), vh.mark("phase_libs"), (0, kh.matchmakeAndPlayMaybeUnloaded)(hh, bh, Bh, xh, Vh, Oh, vh)
        }(hh, bh, Bh, Rh, vh, Oh, xh), Wh = oh.isError() ? oh.asError() : null;
        if (vh.aborted) return Wh && (0, nb.c)(oh), Zh.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== Wh && void 0 !== Wh && Wh.debugResult.Zh) return console.log("Join cancelled:", Wh.message), null;
        if (Wh) return oh;
        const {
          gameNameWithVariation: Th,
          lobbyName: Hh
        } = oh.getValue();
        return Ib(), (0, Xb.Jb)().setGameViewShown(!0), Rh.recordJoin(Th, Hh), (0, Dh.f)(Th), (0, Qh.L)(), oh
      }
      return Oh && (0, Vh.l)("updateRejoin"), (0, ob.k)((async Vh => {
        xh.mark("phase_prepared");
        const kh = Kh.m.waitOnCheckFromPlay();
        try {
          var Rh;
          let xh = hh,
            kh = await vh(xh, bh, Bh, Vh);
          for (let hh = 0; Oh && hh < tb.h; hh++) {
            if (Nb(kh)) {
              if ("string" !== typeof xh || !(0, jh.t)(xh)) break;
              hh = tb.h - 1, (0, fb.k)(Vh)
            }
            if (!ab(kh) || !await (0, tb.L)((0, tb.p)(hh), Vh)) break;
            xh = (0, tb.t)(xh, hh + 1, "string" === typeof xh && (0, jh.t)(xh)), kh = await vh(xh, bh, Bh, Vh)
          }
          return null !== (Rh = kh) && void 0 !== Rh && Rh.isError() && (0, nb.c)(kh), kh
        } catch (nh) {
          if ((0, Rb.reportClientError)("matchmake_failed", nh, "unexpected"), Zh.gameBridge.send("leaveGame", {
              reloadPath: Vh.aborted ? null : "/"
            }), Vh.aborted) return null;
          throw nh
        } finally {
          kh()
        }
      }), (async hh => {
        var Bh;
        if (Oh) return;
        const xh = (0, Qh.z)();
        null !== xh && (await xh, hh.aborted) || (null !== (Bh = qh.e[bh]) && void 0 !== Bh && Bh.playAdBeforeMatchmaking ? (Ph.f.skipPlayWait(), await new Promise((hh => {
          (0, Qh.bb)((() => {
            hh(!0)
          }), "video_start")
        }))) : (0, Qh.bb)((() => {}), "video_start"))
      }))
    }

    function Fb() {
      const {
        t: hh
      } = (0, oh.D)(), bh = (0, Rh.useNavigatePreserveSearch)(), Bh = (0, xh.q)(), th = (0, xh.t)(), Kh = (0, Oh.useRef)({
        t: hh,
        navigate: bh
      });
      Kh.current = {
        t: hh,
        navigate: bh
      };
      const ph = (0, Oh.useRef)("");
      ph.current = Bh.pathname + Bh.search;
      const {
        gameState: Fh,
        clientEscMenuOptions: zh
      } = (0, Vh.m)(["gameState", "clientEscMenuOptions"]), Dh = (0, Oh.useRef)(null), eh = (0, Oh.useRef)(!1), Gh = (0, Oh.useRef)(!1), [Uh, Ah] = (0, Oh.useState)(0);
      (0, vh.h)(Xb.d, (() => {
        Gh.current = !0, Ah((hh => hh + 1))
      })), (0, Oh.useEffect)((() => () => {
        mh.i.OW("leftPlayPage")
      }), []), (0, ob.o)(), (0, ob.s)(), (0, Oh.useEffect)((() => {
        let hh = !0;
        return (0, yh.loadWasmPlay)().then((bh => {
          hh && Bb(bh)
        })).catch((() => {})), () => {
          var bh;
          hh = !1, hb.wanted = !1, null === (bh = bb) || void 0 === bh || bh.setGamePackConfirm(null), bb = null
        }
      }), []), (0, Oh.useEffect)((() => {
        var hh, bh, xh, Oh;
        const vh = Gh.current;
        Gh.current = !1;
        const {
          t: oh,
          navigate: Lh
        } = Kh.current, dh = (0, xb.r)(th, Bh.search);
        if (th.lobbyName && !new URLSearchParams(Bh.search).has("lobby")) return void Lh(db(dh.gameNameWithVariation, dh.lobbyName, dh.review), {
          replace: !0
        });
        let Ih = Promise.resolve({
          next: "matchmake"
        });
        const Fh = (0, xb.g)(Bh.pathname, dh.lobbyName, Vh.d.get("discordContext"));
        if (Bh.pathname === xb.d) {
          if (null === Fh) return void Lh("/")
        } else if (!dh.gameNameWithVariation || !(0, jh.r)(dh.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${dh.gameNameWithVariation}`), void Lh(-1);
        const zh = Dh.current;
        if (!vh && null !== zh && dh.gameNameWithVariation === zh.gameNameWithVariation && dh.lobbyName === zh.lobbyName) return;
        if (Zh.gameBridge.latest("connectedGame").replay) return void(0, ob.j)(null);
        if ("releaseCountdown" === (null === (hh = (0, gh.p)(dh.gameNameWithVariation)) || void 0 === hh ? void 0 : hh.type)) return console.error(`Game hasn't been released yet: ${dh.gameNameWithVariation}`), void Lh(-1);
        let Uh = !1;
        const Ah = Bh.pathname + Bh.search,
          Mh = () => !Uh && ph.current === Ah;
        null !== Fh ? Ih = Sb(Fh, Mh) : (0, ih.isDiscordClient)() && (0, xb.k)(dh.lobbyName) && (Ih = (0, xb.n)(dh.lobbyName, {
          getActivitySdk: () => Qh.bloxdSdkManager.discordActivity(),
          getUserContext: () => Xh.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: Vb.c,
          activityDiscordContextByLoggingInAgain: async () => Mh() ? await (0, kb.e)() : null
        }).then((hh => function(hh, bh) {
          switch (hh.next) {
            case "joinWithContext":
              return Sb(hh.discordContext, bh);
            case "discordLogin":
            case "home":
              return {
                next: hh.next
              };
            case "joinByName":
              return {
                next: "matchmake"
              }
          }
        }(hh, Mh)), (() => ({
          next: "matchmake"
        }))));
        const Eh = eh.current;
        eh.current = !1, (0, Qh.H)(), Zh.gameBridge.send("setRequestedReview", null !== (bh = dh.review) && void 0 !== bh ? bh : null), Vh.d.set({
          gameState: "loadingScreen"
        });
        const uh = function() {
            hb.wanted = !1;
            const hh = {
              wanted: !0
            };
            return hb = hh, () => hh.wanted
          }(),
          bb = new Zb.b,
          Rb = dh.gameNameWithVariation,
          nb = void 0 !== Rb && (0, ch.i)(Rb);
        let tb = Promise.resolve();
        if (Rb) {
          const hh = Promise.all([(0, yh.loadWasmPlay)(), Xh.userContextManager.getCurrentUserContext()]).then((hh => {
            let [bh, Bh] = hh;
            if (bb.mark("phase_pack_begin"), uh()) return (0, mb.j)(), Bb(bh), bh.packForGame(Rb, Bh, uh)
          })).catch((hh => {
            console.error("Failed to check for custom texture pack", hh)
          })).then((() => {
            bb.mark("phase_pack")
          }));
          tb = hh;
          const bh = nb ? hh : (0, yh.loadWasmPlay)().catch((() => {})),
            Bh = Ih;
          Ih = bh.then((() => Bh))
        }(0, mb.l)(tb);
        const fb = {
          game: dh.gameNameWithVariation,
          custom: nb,
          lobbyName: null !== (xh = dh.lobbyName) && void 0 !== xh ? xh : null,
          direct: null !== dh.directJoinVmUrl && void 0 !== dh.directJoinVmUrl,
          discord: null !== Fh || (0, xb.k)(dh.lobbyName),
          adBeforeMatchmaking: void 0 !== Rb && !0 === (null === (Oh = qh.e[Rb]) || void 0 === Oh ? void 0 : Oh.playAdBeforeMatchmaking),
          afterAnother: null !== Dh.current || (0, ob.c)()
        };
        (0, Wb.j)(null), (0, Tb.b)();
        const Xb = void 0 === (wb = fb).game || wb.custom || wb.direct || wb.discord || wb.adBeforeMatchmaking || wb.afterAnother ? null : () => {
          (0, vb.g)(function() {
            var hh;
            return null !== (hh = Ph.f.playInputAt()) && void 0 !== hh ? hh : performance.now()
          }()),
          function(hh, bh, Bh, xh) {
            const Vh = (0, Wb.f)();
            kh.matchmakingLibrariesPromise.then((hh => {
              hh.loadGameAheadOfCode(bh, xh)
            })).catch((() => {})), (0, Wb.j)({
              key: (0, Wb.c)(hh, bh),
              settled: Promise.all([kh.matchmakingLibrariesPromise, Xh.userContextManager.getCurrentUserContext()]).then((xh => {
                let [kh, Oh] = xh;
                if ((0, Wb.f)() !== Vh) throw new Hb;
                return Bh.mark("phase_ahead_sent"), kh.matchmakeForAhead(hh, bh, Oh).then((hh => (Bh.markAnswer("ahead", hh), hh)))
              })).catch((hh => ({
                result: hh instanceof Hb ? wh.c.errorWithCode(hh.message, fh.j.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  Zh: !0
                }) : wh.c.errorWithCode(String(hh), fh.j.REQUEST_TO_MATCHMAKING, {
                  error: hh,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(fb.lobbyName, fb.game, bb, Mh)
        };
        var wb;
        const lb = null !== Dh.current;
        Dh.current = null, (0, ob.j)(null);
        const Cb = () => {
          Eh || Zh.gameBridge.latest("connectedGame").review ? (0, Rh.navigateToHomePage)() : (eh.current = lb, Lh(-1))
        };
        return (0, Wb.b)(Ih, Xb, (hh => {
          let {
            next: bh,
            discordContext: Bh
          } = hh;
          Mh() && (bb.mark("phase_gate"), "matchmake" === bh ? gb(null !== Bh && void 0 !== Bh ? Bh : dh.lobbyName, Bh ? "classic" : dh.gameNameWithVariation, dh.directJoinVmUrl, bb).then((hh => {
            if (null !== hh && Mh())
              if (hh.isError()) {
                var bh, Bh;
                const xh = hh.asError(),
                  kh = null !== (bh = xh.debugResult.severity) && void 0 !== bh ? bh : "high";
                if (mh.i.OW("joinFailed", {
                    step: null !== (Bh = xh.code) && void 0 !== Bh ? Bh : null,
                    severity: kh
                  }), (0, Kb.b)(xh.debugResult.error)) return void Kb.e.reload();
                if (xh.code === fh.j.SHADER_PACK) return void(0, Ob.e)(xh.message, Lh);
                const Oh = Vh.d.get("gameEntrySource"),
                  vh = (0, sh.h)(),
                  Rh = xh.code === fh.j.INITIALISE_WEBGL ? (0, Sh.b)() : null,
                  {
                    error: th
                  } = xh.debugResult;
                let Xh;
                if ((0, Hh.c)(oh, xh)) Xh = Promise.resolve(!1);
                else if (null !== Rh) Xh = (0, Sh.f)(Rh);
                else if (th instanceof Nh.o) Xh = (0, ah.f)(th);
                else {
                  let hh;
                  switch (kh) {
                    case "low":
                      hh = "face-diagonal-mouth";
                      break;
                    case "medium":
                      hh = "face-worried";
                      break;
                    case "high":
                      hh = "face-dizzy"
                  }
                  const bh = th instanceof pb.f;
                  let Bh = (0, Wh.c)(xh.message);
                  bh ? Bh = oh("general:gameFilesStalled") : xh.debugResult.gameServerUnreachable ? Bh = oh((0, Ch.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, Th.e)(xh.debugResult.joinFailure) && (Bh = oh((0, Th.j)()));
                  Xh = nh.NotificationProvider.showPromptPopup({
                    icon: hh,
                    title: fh.N[xh.code],
                    subtitle: (0, rh.jsxs)(rh.Fragment, {
                      children: [Bh, th instanceof Error && !bh && (0, rh.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, rh.jsx)(Jh.c, {
                          errorString: th.stack
                        })
                      })]
                    }),
                    confirmText: oh("general:tryAgain"),
                    cancelText: oh("general:cancel")
                  }).getResult().then((hh => !0 === hh))
                }
                Xh.then((hh => {
                  if (hh) {
                    (0, Vh.l)(Oh);
                    const hh = db(dh.gameNameWithVariation, dh.lobbyName, dh.review, vh);
                    "low" === kh ? Lh(hh) : (0, lh.reloadBloxd)(hh)
                  }
                })), Zh.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), Cb()
              } else {
                const {
                  gameNameWithVariation: bh,
                  lobbyName: Bh
                } = hh.getValue();
                Dh.current = {
                  gameNameWithVariation: bh,
                  lobbyName: Bh
                };
                const xh = db(bh, Bh, dh.review);
                Lh(xh, {
                  replace: !0
                })
              }
          })).catch((hh => {
            if (!Mh()) return;
            mh.i.OW("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const bh = (0, sh.h)();
            nh.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, rh.jsxs)(rh.Fragment, {
                children: [oh("homePage:pleaseCopyError"), (0, rh.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, rh.jsx)(Jh.c, {
                    errorString: hh.stack
                  })
                })]
              }),
              confirmText: oh("general:tryAgain"),
              cancelText: oh("general:cancel")
            }).getResult().then((hh => {
              !0 === hh && (0, lh.reloadBloxd)(db(dh.gameNameWithVariation, dh.lobbyName, dh.review, bh))
            })), Cb()
          })) : "discordLogin" === bh ? ((0, Yh.d)(), (0, Rh.navigateToHomePage)()) : "home" === bh ? (0, Rh.navigateToHomePage)() : Lh(-1))
        }), Mh), () => {
          Uh = !0
        }
      }), [th, Bh.search, Bh.pathname, Uh]), (0, Oh.useEffect)((() => {
        const hh = "inGame" === Fh && (0, Ih.k)();
        zh.disableFullscreen && (0, Lh.e)() ? (0, Lh.i)() : zh.disableFullscreen || !(0, Lh.f)() || hh || (0, Lh.q)({
          automatic: !0
        })
      }), [Fh, zh]), (0, Oh.useEffect)((() => {
        if ("inGame" === Fh && !zh.disableFullscreen && !(0, Ch.isMobile)()) return dh()
      }), [Fh, zh.disableFullscreen]), (0, Oh.useEffect)((() => {
        "inGame" === Fh && Ib()
      }), [Fh, zh]), (0, Oh.useEffect)((() => {
        if ("inGame" !== Fh) return;
        const hh = (0, wb.y)(Ib),
          bh = (0, mh.m)("appManagerUpdated|isTouchScreen", Ib),
          Bh = ((0, wb.r)() && Lb(), (0, wb.y)((hh => {
            hh && Lb()
          })));
        return () => {
          hh(), bh(), Bh()
        }
      }), [Fh]);
      const Mh = function(hh) {
          const bh = (0, Vh.i)(hh),
            [Bh, xh] = (0, Oh.useState)(0),
            [kh, Zh] = (0, Oh.useState)(!1);
          (0, vh.h)("gameJoined", (() => {
            (0, Vh.i)(Vh.d.get("gameState")) && (xh((hh => hh + 1)), Zh(!0))
          })), (0, Oh.useEffect)((() => {
            bh || Zh(!1)
          }), [bh]);
          const Rh = "inGame" === hh;
          return {
            mounted: Rh || bh && kh,
            shown: Rh,
            key: Bh
          }
        }(Fh),
        Eh = function() {
          const [, hh] = (0, Oh.useState)(0);
          return (0, Oh.useEffect)((() => {
            if (void 0 !== kh.JoinWaitPrewarm) return;
            let bh = !0;
            return kh.inGameUiLibrariesPromise.then((() => {
              bh && hh((hh => hh + 1))
            }), (() => {})), () => {
              bh = !1
            }
          }), []), kh.JoinWaitPrewarm
        }();
      return (0, rh.jsxs)(rh.Fragment, {
        children: [(0, Vh.i)(Fh) && void 0 !== Eh && (0, rh.jsx)(Eh, {}), Mh.mounted && (0, rh.jsx)(kh.InGameUi, {
          shown: Mh.shown
        }, Mh.key)]
      })
    }
  },
  13702: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => fh,
      g: () => Xh
    });
    var xh = Bh(395),
      Vh = Bh(889),
      kh = Bh(128),
      Oh = Bh(1305),
      vh = Bh(734),
      Zh = Bh(2639),
      Rh = Bh(3138),
      nh = Bh(1965),
      oh = Bh(1804),
      Wh = Bh(1391),
      Th = Bh(13696),
      Hh = Bh(1974),
      th = Bh(2007);

    function fh(hh, bh) {
      const Bh = !0 === bh.debugResult.gameRefused,
        kh = Bh || bh.code === xh.j.REQUEST_TO_MATCHMAKING ? (0, Th.m)(bh.message) : null;
      if (null !== kh) return lh(hh, hh((0, Th.p)(kh)), hh(Th.o[kh])), !0;
      if (Bh) return async function(hh) {
        const {
          gameNameWithVariation: bh,
          lobbyName: Bh,
          shownLobbyName: xh
        } = Zh.gameBridge.latest("connectedGame"), Vh = "classic" === bh && (0, vh.o)(Bh) ? xh : await (0, Rh.l)(hh, bh, Bh);
        return "" !== Vh ? hh("general:cantJoinGame", {
          game: Vh
        }) : hh("general:cantJoinThisGame")
      }(hh).then((Bh => {
        lh(hh, Bh, bh.message)
      })), !0;
      const {
        joinFailure: Oh
      } = bh.debugResult, nh = "refused" === (null === Oh || void 0 === Oh ? void 0 : Oh.at) ? Oh.code : null;
      return nh === Vh.e.reviewLobbyEmpty.code ? (lh(hh, hh("general:cantJoinThisGame"), Vh.e.reviewLobbyEmpty.text), !0) : nh === Vh.e.schematicNotPublished.code ? (async function(hh, bh) {
        const Bh = Kh(),
          xh = await wh(Bh);
        if (null === xh || xh.gamePublished || !await async function(hh) {
            const bh = await Wh.userContextManager.getCurrentUserContext();
            return !bh.playerHasRank("developer") || bh.getPlayerName() === hh.owner.name
          }(xh)) return void lh(hh, hh("general:cantJoinThisGame"), bh);
        await mh(hh, "rocket-launch", hh("studio:gameNotPublishedTitle", {
          game: xh.name
        }), hh("studio:publishInStudio"), Bh)
      }(hh, bh.message), !0) : (nh === Vh.e.schematicBanned.code || nh === Vh.e.customGameTakenDown.code) && (wh(Kh()).then((bh => {
        Xh(hh, bh)
      })), !0)
    }

    function Xh(hh, bh) {
      !0 !== (null === bh || void 0 === bh ? void 0 : bh.takenDown) ? lh(hh, hh("general:cantJoinThisGame"), Vh.e.customGameTakenDown.text) : mh(hh, "lock", hh("studio:gameTakenDownTitle", {
        game: bh.name
      }), hh("studio:viewInStudio"), bh.schematicId)
    }

    function Kh() {
      return (0, kh.s)(Zh.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function mh(hh, bh, Bh, xh, Vh) {
      !0 === await oh.NotificationProvider.showPromptPopup({
        icon: bh,
        title: Bh,
        confirmText: xh,
        cancelText: hh("general:cancel")
      }).getResult() && (0, Hh.navigatePreserveSearch)((0, th.l)((0, Oh.e)(Vh), "manage"))
    }
    async function wh(hh) {
      try {
        return await nh.c.getGame(await Wh.userContextManager.getCurrentUserContext(), hh, !0)
      } catch (bh) {
        return (0, nh.f)(bh) || console.error(`Failed to get game ${hh}`, bh), null
      }
    }

    function lh(hh, bh, Bh) {
      oh.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: bh,
        subtitle: Bh,
        confirmText: hh("general:ok"),
        cancelText: ""
      })
    }
  },
  10686: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => th,
      e: () => Hh,
      h: () => Th,
      l: () => oh,
      o: () => Wh
    });
    var xh = Bh(10690),
      Vh = Bh(395),
      kh = Bh(1965),
      Oh = Bh(93),
      vh = Bh(1391),
      Zh = Bh(10688);
    const Rh = "~potg",
      nh = "~start";

    function oh(hh, bh) {
      const {
        from: Bh,
        followEntityId: Vh
      } = bh, kh = null !== Vh && xh.e.test(Vh) ? `~${Vh}` : "";
      return "start" === Bh ? "" === kh ? hh : `${hh}${nh}${kh}` : `${hh}${Rh}${kh}`
    }

    function Wh() {
      const hh = Oh.currentUrl.getSearchParam(Oh.MATCH_REPLAY_PARAM);
      return null === hh ? null : (Oh.currentUrl.removeSearchParam(Oh.MATCH_REPLAY_PARAM), function(hh) {
        const bh = hh.includes(nh),
          Bh = bh ? nh : Rh,
          Vh = hh.indexOf(Bh),
          kh = Vh < 0 ? hh : hh.slice(0, Vh);
        if (!(0, xh.k)(kh)) return null;
        if (Vh < 0) return {
          key: kh,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const Oh = hh.slice(Vh + Bh.length);
        return "" === Oh || Oh.startsWith("~") ? {
          key: kh,
          start: {
            from: bh ? "start" : "playOfTheGame",
            followEntityId: xh.e.test(Oh.slice(1)) ? Oh.slice(1) : null
          }
        } : null
      }(hh))
    }

    function Th() {
      return Oh.currentUrl.getSearchParam(Oh.MATCH_REPLAY_PARAM)
    }

    function Hh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Th();
      if (null === bh) return hh;
      const Bh = new URL(hh, window.location.origin);
      return Bh.searchParams.set(Oh.MATCH_REPLAY_PARAM, bh), Bh.pathname + Bh.search + Bh.hash
    }
    async function th(hh) {
      (0, Zh.j)(Zh.d.matchDownloading);
      try {
        return {
          bytes: await kh.c.getMatchReplay(await vh.userContextManager.getCurrentUserContext(), hh),
          source: {
            fileName: hh.slice(hh.lastIndexOf("/") + 1),
            matchKey: hh
          }
        }
      } catch (bh) {
        const hh = bh instanceof Vh.d && 435 === bh.httpCode && (0, xh.j)(bh.responseBody) ? Zh.d.matchNotKept : Zh.d.matchDownloadFailed;
        throw new Error(hh.text, {
          cause: bh
        })
      } finally {
        (0, Zh.h)(Zh.d.matchDownloading)
      }
    }
  },
  10688: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      h: () => Rh,
      j: () => nh,
      l: () => Zh
    });
    var xh = Bh(23);
    const Vh = 1500,
      kh = 1e3,
      Oh = {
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
      vh = new Set(Object.values(Oh).filter((hh => "Error" === hh.type)).map((hh => hh.text)));

    function Zh(hh) {
      return hh instanceof Error && vh.has(hh.message) ? hh.message : void 0
    }

    function Rh(hh) {
      xh.i.OW("hideBottomMessage", hh.text)
    }

    function nh(hh) {
      var bh;
      const Bh = null !== (bh = hh.timeoutMs) && void 0 !== bh ? bh : "Error" === hh.type ? Vh : kh;
      xh.i.OW("showBottomMessage", {
        message: hh.text,
        timeoutLength: Bh,
        type: hh.type
      })
    }
  },
  13750: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Zh,
      h: () => Oh,
      j: () => vh,
      l: () => kh
    });
    let xh = Promise.resolve(),
      Vh = !1;

    function kh(hh) {
      xh = hh, Vh = !1;
      const bh = () => {
        xh === hh && (Vh = !1)
      };
      hh.then(bh, bh)
    }

    function Oh() {
      return xh
    }

    function vh() {
      Vh = !0
    }

    function Zh() {
      return Vh
    }
  },
  13696: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      e: () => Zh,
      i: () => Oh,
      j: () => nh,
      m: () => oh,
      o: () => Th,
      p: () => Wh
    });
    var xh = Bh(889),
      Vh = Bh(8533);

    function kh(hh) {
      return Oh(hh) === xh.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function Oh(hh) {
      return "object" === typeof hh && null !== hh ? hh.code : void 0
    }
    const vh = new Set([xh.e.failedConnectionArgs.code, xh.e.failedConnectionArgs2.code, xh.e.failedConnectionArgs4.code, xh.e.failedConnectionArgs5.code]);

    function Zh(hh) {
      return "refused" === (null === hh || void 0 === hh ? void 0 : hh.at) && vh.has(hh.code)
    }
    let Rh = 0;

    function nh() {
      return Rh++, 1 === Rh ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function oh(hh) {
      var bh;
      return null !== (bh = Object.keys(Vh.b).find((bh => Vh.b[bh] === hh))) && void 0 !== bh ? bh : null
    }

    function Wh(hh) {
      return "notWhitelisted" === hh ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Th = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13758: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh
    });
    var xh = Bh(19),
      Vh = Bh(1109),
      kh = Bh(87);

    function Oh() {
      const hh = xh.d.get("clientEscMenuOptions");
      return xh.d.get("isTouchScreen") || (0, kh.isMobile)() ? (0, Vh.v)(hh) : hh.mouseSensitivity
    }
  },
  13687: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Rh,
      c: () => Zh
    });
    var xh = Bh(133);

    function Vh(hh) {
      if (!hh.startsWith("{")) return hh;
      let bh;
      try {
        bh = JSON.parse(hh)
      } catch {
        return hh
      }
      return function(hh) {
        if (null === (0, xh.nd)(hh)) return !1;
        const {
          params: bh
        } = hh;
        return void 0 === bh || "object" === typeof bh && null !== bh && Object.values(bh).every((hh => "string" === typeof hh))
      }(bh) ? bh : hh
    }
    var kh = Bh(1467),
      Oh = Bh(1514);

    function vh(hh) {
      return (0, kh.w)(Oh.f.get().getCurrentLanguageCode(), hh.translationKey, hh.params)
    }

    function Zh(hh) {
      const bh = Vh(hh);
      return "string" === typeof bh ? bh : vh(bh)
    }

    function Rh(hh) {
      const bh = Vh(hh);
      return "string" === typeof bh ? bh : vh({
        translationKey: "moderation:kicked",
        params: {
          reason: vh(bh)
        }
      })
    }
  },
  10690: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => nh,
      g: () => Oh,
      j: () => Vh,
      k: () => Wh
    });
    const xh = {
      reason: "matchNotKept"
    };

    function Vh(hh) {
      return "object" === typeof hh && null !== hh && hh.reason === xh.reason
    }
    const kh = "replays/m/",
      Oh = 7776e6,
      vh = "A-Za-z0-9_",
      Zh = new RegExp(`^${kh.replace(/\//g,"\\/")}\\d{8}\\/[${vh}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Rh(hh) {
      return "string" === typeof hh && Zh.test(hh)
    }
    const nh = /^[0-9A-Za-z_-]{1,24}$/;
    const oh = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Zh.source})|(${oh.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function Wh(hh) {
      return Rh(hh) || function(hh) {
        return "string" === typeof hh && oh.test(hh)
      }(hh)
    }
  },
  8533: (hh, bh, Bh) => {
    Bh.d(bh, {
      B: () => Hh,
      C: () => th,
      D: () => kh,
      E: () => vh,
      H: () => Rh,
      b: () => Oh,
      f: () => Vh,
      j: () => oh,
      l: () => Wh,
      p: () => fh,
      q: () => Zh,
      u: () => xh,
      y: () => Th
    });
    const xh = ["public", "unlisted", "private"],
      Vh = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      kh = 20,
      Oh = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      vh = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Zh = ["default", "customSchematic"],
      Rh = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      nh = ["survival", "peaceful", "creative"],
      oh = ["default", "flat", "twoDimensions", "skyGrid"],
      Wh = ["dayNight", "fallDamage", "survivalGuns"],
      Th = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function Hh(hh) {
      return nh.includes(hh)
    }

    function th(hh) {
      return oh.includes(hh)
    }
    const fh = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);