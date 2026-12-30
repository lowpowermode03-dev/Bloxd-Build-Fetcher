export const id = 171;
export const ids = [171];
export const modules = {
  11200: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Bm,
      c: () => Pm
    });
    var dm = Um(1777),
      xm = Um(92);
    const Am = "AW-16469618203",
      Dm = !(0, xm.isMobileApp)() && !dm.c;

    function Bm() {
      Dm && window.gtag("config", Am)
    }

    function Pm() {
      Dm && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${Am}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  43050: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      f: () => Dm,
      g: () => Bm
    });
    let dm = !1;
    const xm = [];

    function Am() {
      return dm
    }

    function Dm(mm) {
      if (dm === mm) return !1;
      dm = mm;
      for (const Hm of xm) Hm();
      return !0
    }

    function Bm(mm) {
      xm.push(mm)
    }
  },
  43031: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      g: () => Am
    });
    var dm = Um(43038);
    let xm = 0;

    function Am(mm) {
      xm++;
      const Hm = (0, dm.f)(),
        Um = () => {
          Hm(), xm--
        };
      return mm.then(Um, Um), mm
    }

    function Dm() {
      return xm > 0
    }
  },
  43020: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm,
      d: () => Am
    });
    const dm = 2;

    function xm(mm) {
      var Hm;
      return !0 !== (null === mm || void 0 === mm ? void 0 : mm.saveData) && !/2g$/.test(null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.effectiveType) && void 0 !== Hm ? Hm : "")
    }

    function Am() {
      return xm(navigator.connection)
    }

    function Dm(mm) {
      return function(mm, Hm, Um) {
        return void 0 !== mm && xm(mm) && "cellular" !== mm.type && (Um || void 0 !== Hm && Hm > 0 && Hm <= dm)
      }(navigator.connection, navigator.hardwareConcurrency, mm)
    }
  },
  43011: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      loadCharacterCustomisationUI: () => SH,
      loadCharacterPreview: () => rH,
      loadGameAheadOfCode: () => eH,
      matchmakeAndPlay: () => VH,
      matchmakeForAhead: () => BH,
      setUpGame: () => gH
    });
    var dm = Um(1506),
      xm = Um(454),
      Am = Um(14),
      Dm = Um(7872),
      Bm = Um(43020),
      Pm = Um(966),
      Lm = Um(2174),
      Fm = Um(6419),
      hm = Um(6409),
      bm = Um(43023),
      am = Um(6392),
      km = Um(6431);
    var Rm = Um(92),
      lm = Um(25),
      Im = Um(11114);
    const Nm = "shaderPackListingCheckedAt",
      sm = 36e5;
    var pm = Um(469),
      Mm = Um(782),
      Km = Um(10313),
      Qm = Um(780),
      qm = Um(43047),
      cm = Um(17),
      Xm = Um(1493),
      tm = Um(2512),
      jm = Um(2271),
      Zm = Um(2573),
      Cm = Um(6640),
      nm = Um(1748),
      om = Um(1762),
      zm = Um(1988),
      Jm = Um(1478),
      um = Um(43025),
      Tm = Um(10304),
      em = Um(2404),
      Sm = Um(11200),
      rm = Um(7098),
      gm = Um(13863),
      ym = Um(43031),
      Em = Um(13867),
      Vm = Um(911),
      Wm = Um(1739),
      Om = Um(13856),
      fm = Um(1712),
      Gm = Um(2479);
    const wm = {
        timeout: {
          ok: "retry_ok:timeout",
          failed: "retry_failed:timeout",
          unreadable: "retry_skipped_flag_unreadable:timeout"
        },
        network: {
          ok: "retry_ok:network",
          failed: "retry_failed:network",
          unreadable: "retry_skipped_flag_unreadable:network"
        },
        matchmake: {
          ok: "retry_ok:matchmake",
          failed: "retry_failed:matchmake",
          unreadable: "retry_skipped_flag_unreadable:matchmake"
        },
        place_gone: {
          ok: "retry_ok:place_gone",
          failed: "retry_failed:place_gone",
          unreadable: "retry_skipped_flag_unreadable:place_gone"
        }
      },
      Ym = new Set([...Tm.e, "seat_timeout"]);

    function im(mm, Hm) {
      if (!mm.isError() || Hm.direct || Hm.review) return null;
      const {
        code: Um,
        debugResult: dm
      } = mm.asError(), {
        Pm: Am,
        gameRefused: Dm,
        rematch: Bm,
        gameServerUnreachable: Pm,
        joinFailure: Lm,
        error: Fm
      } = dm;
      return !0 === Am || !0 === Dm || !0 === Bm ? null : Um === xm.n.REQUEST_TO_MATCHMAKING ? (0, Gm.e)(Fm) && !Hm.updateRejoin && !0 !== dm.serverWaitEnded ? "matchmake" : null : Um !== xm.n.CONNECT_TO_GAME_SERVER || void 0 === Lm ? null : "refused" === Lm.at ? Lm.code === Vm.d.lobbyIsFull.code && Hm.quickPlay ? "place_gone" : null : void 0 !== Pm && Ym.has(Lm.at) ? "timedOut" === Pm ? "timeout" : "network" : null
    }
    const mH = {
      readFlag: () => (0, fm.w)(Wm.g, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: Tm.g,
      reportFailure: Om.f,
      reportOutcome: tm.u,
      now: () => performance.now()
    };
    async function HH(mm, Hm, Um) {
      var dm;
      let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mH;
      const Am = await mm(!1),
        Dm = im(Am, Hm);
      if (null === Dm || !0 === (null === (dm = Hm.matchmadeAgain) || void 0 === dm ? void 0 : dm.call(Hm))) return Am;
      xm.reportFailure(Am);
      const Bm = xm.now();
      if (!await async function(mm, Hm, Um, dm) {
          const {
            route: xm
          } = Um;
          if (Hm.aborted || Um.pageHidden() || xm.holdsAlias() || xm.aliasFailurePending() || !xm.hasAutoRetry()) return !1;
          let Am = await Um.readFlag();
          if (!1 === Am || Hm.aborted) return !1;
          if (!await xm.waitToRetry(Hm) || Um.pageHidden()) return !1;
          if (null === Am) {
            if (Am = await Um.readFlag(), Hm.aborted) return !1;
            null === Am && Um.reportOutcome(wm[mm].unreadable, Um.now() - dm)
          }
          return !0 === Am && !Um.pageHidden() && xm.takeAutoRetry()
        }(Dm, Um, xm, Bm)) return Am;
      console.log(`Joining again after a ${Dm} failure`);
      const Pm = await mm(!0);
      return Um.aborted ? Pm.isError() ? Am : Pm : Pm.isError() && !(0, Om.b)(Pm.asError().debugResult) ? Pm : (xm.reportOutcome(Pm.isError() ? wm[Dm].failed : wm[Dm].ok, xm.now() - Bm), Pm.isError() && function(mm, Hm) {
        return null !== im(mm, {
          ...Hm,
          updateRejoin: !1
        }) || !0 === mm.asError().debugResult.rematch
      }(Pm, Hm) ? Am : Pm)
    }

    function UH(mm) {
      null !== mm && Tm.g.afterAliasJoinLeft(performance.now() - mm)
    }

    function dH() {
      return dm.e.errorWithCode("Left the game while it loaded", xm.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        Pm: !0
      })
    }

    function xH(mm, Hm, Um, dm, xm) {
      const Am = AH(mm);
      !(0, pm.L)(Am) && (0, rm.j)() && zm.d.getLobbyKnownPlayers(Um, Hm, Am).then((mm => {
        !0 !== (null === dm || void 0 === dm ? void 0 : dm.aborted) && (0, rm.m)(mm.knownPlayers, xm)
      })).catch((mm => {
        console.warn("Couldn't read the lobby's friends and network players", mm), !0 !== (null === dm || void 0 === dm ? void 0 : dm.aborted) && (0, rm.m)([], xm)
      }))
    }

    function AH(mm) {
      return mm instanceof Mm.f ? mm.getLobbyName() : mm
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const DH = 1e4;

    function BH(mm, Hm, Um, Am) {
      let Dm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Bm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Dm,
        Pm = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Lm = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, jm.l)();
      const Fm = performance.now();
      return (0, ym.g)(async function(mm, Hm, Um, Am) {
        let Dm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Bm = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Pm = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Lm = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, pm.L)(mm) && !(mm instanceof Mm.f) && mm.length > Qm.H) return console.error("Invalid lobby ID:", mm), dm.e.errorWithCode("This lobby link's name is too long. Ask for a new link.", xm.n.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let Fm = (0, rm.e)(Dm);
        const hm = () => {
          (0, rm.g)(Fm) && (0, rm.e)(Bm)
        };
        Pm && xH(mm, Hm, Um, Am, Fm);
        return await zm.d.matchmakePlayer(Um, mm, Hm, (0, um.c)(), Lm, (0, om.j)()).then((xm => {
          if (!1 === xm.succeeded) return hm(), (0, Em.i)(xm.failReason, xm.retryAfterMs);
          const {
            gameServerHost: Dm,
            lobbyName: Bm,
            gameNameWithVariation: Lm
          } = xm, bm = AH(mm);
          if (void 0 !== xm.knownPlayers || (0, pm.L)(bm)) {
            var am;
            (0, rm.m)(null !== (am = xm.knownPlayers) && void 0 !== am ? am : [], Fm)
          } else {
            ((0, Qm.gb)(bm) !== (0, Qm.gb)(Bm) || !(0, Qm.x)(Bm) && (0, qm.d)(Lm) !== (0, qm.d)(Hm)) && !0 !== (null === Am || void 0 === Am ? void 0 : Am.aborted) && (0, rm.g)(Fm) ? (Fm = (0, rm.e)(), xH(Bm, Lm, Um, Am, Fm)) : !Pm && !0 !== (null === Am || void 0 === Am ? void 0 : Am.aborted) && (0, rm.g)(Fm) && xH(mm, Hm, Um, Am, Fm)
          }
          const km = PH(Tm.g.hostFor(Dm));
          return km.isError() ? (hm(), km.asError().forward()) : dm.e.value({
            endpoint: km.getValue(),
            gameNameWithVariation: Lm,
            lobbyName: Bm
          })
        })).catch((mm => (console.error("Bad response from the matchmaking server:", mm), hm(), (0, Em.k)(mm))))
      }(mm, Hm, Um, Am, Bm, Dm, Pm, Lm).then((mm => ({
        result: mm,
        at: performance.now(),
        askedAt: Fm
      }))))
    }

    function PH(mm) {
      const Hm = Jm.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(mm);
      return Hm.isError() ? dm.e.errorWithCode(Hm.asError().message, xm.n.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : dm.e.value(Hm.getValue())
    }
    window.leaveGame = () => {
      (0, om.n)("/")
    };
    var LH = Um(2727),
      FH = Um(2297),
      hH = Um(5944);

    function bH(mm) {
      const Hm = document.activeElement;
      "click" === mm.type && 0 === mm.detail || (0, FH.r)(mm) || "inGame" !== Am.d.get("gameState") || Hm instanceof HTMLElement && Hm.matches("button, [role=button], [role=switch], [role=checkbox]") && !Hm.matches("[aria-haspopup], [role=dialog] *, .GenericPopup *, .CodeEditorBg *") && setTimeout((() => {
        var mm;
        if (document.activeElement !== Hm) return;
        const Um = Hm.closest(".GameBackgroundScreen");
        if (null === Um) return void Hm.blur();
        const dm = null !== (mm = (0, hH.i)(Hm, "y", Um)) && void 0 !== mm ? mm : Um,
          xm = dm.hasAttribute("tabindex");
        xm || (dm.tabIndex = -1), dm.style.outline = "none";
        const Am = mm => {
          " " === mm.key && mm.target === dm && mm.preventDefault()
        };
        dm.addEventListener("keydown", Am), dm.focus({
          preventScroll: !0
        });
        document.addEventListener("mousedown", (() => {
          xm || dm.removeAttribute("tabindex"), dm.style.outline = "", dm.removeEventListener("keydown", Am)
        }), {
          capture: !0,
          once: !0
        })
      }), 0)
    }
    var aH = Um(483),
      kH = Um(43050),
      RH = Um(7555),
      lH = Um(2179),
      IH = Um(2672);

    function NH() {
      return !1 !== LH.c.get("canCustomiseChar")
    }
    let sH = !1;
    var pH = Um(7874),
      MH = Um(1511),
      KH = Um(930),
      QH = Um(43052),
      qH = Um(1653),
      cH = Um(7149),
      vH = Um(13842);
    let XH = !1;

    function tH() {
      return {
        joinStarted: Dm.d,
        language: MH.f.get().getCurrentLanguageCode()
      }
    }

    function jH() {
      return new Promise((mm => {
        (0, pH.t)(mm)
      }))
    }

    function ZH() {
      (0, Dm.d)() || (0, vH.loadWasmPlayAhead)().catch((mm => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", mm)
      }))
    }

    function CH(mm) {
      (0, cH.c)(), XH || (0, QH.b)({
        step: "skip",
        reason: mm
      })
    }

    function nH() {
      (0, Dm.d)() ? CH("join_first"): (0, vH.importClientLoad)().then((async mm => {
        if ((0, Dm.d)()) return void CH("join_first");
        XH = !0, (0, qH.g)("prefetch");
        const Hm = mm.startLoadAheadOfJoin(tH());
        (0, KH.e)((() => {
          (0, Dm.d)() || mm.probeWebgl2AheadOfJoin()
        })), await Hm, (0, cH.c)(), (0, KH.e)(ZH)
      }), (mm => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", mm), CH("chunk_failed")
      }))
    }
    var oH = Um(1147),
      zH = Um(1231),
      JH = Um(1385);

    function uH() {
      JH.userContextManager.getCurrentUserContext().then((mm => {
        mm.markTrafficCodeWanted()
      }), (() => {}))
    }
    let TH = null;

    function eH(mm, Hm) {
      (TH ??= (0, fm.w)(Wm.D).then((mm => !0 === mm), (() => !1)), TH).then((async Um => {
        if (!Um || !Hm()) return;
        const dm = await (0, vH.loadWasmPlay)();
        Hm() && dm.loadGameAheadOfCode(mm, Hm)
      })).catch((() => {}))
    }

    function SH() {
      return Promise.all([Um.e(273), Um.e(279)]).then((() => Um(55284)))
    }

    function rH() {
      return Um.e(273).then((() => Um(55289)))
    }
    async function gH() {
      return await async function() {
        if ((0, pH.d)()) {
          if ((0, Bm.d)()) try {
            await (0, pH.s)("wasm loads ahead");
            const mm = await (0, vH.importClientLoad)();
            XH = !0, (0, qH.g)("prefetch"), await Promise.race([mm.startLoadAheadOfJoin(tH()), jH()]), await (0, pH.s)("wasm previews");
            const {
              pagePreviews: Hm
            } = await Promise.all([Um.e(227), Um.e(106), Um.e(122), Um.e(308), Um.e(152), Um.e(291), Um.e(123), Um.e(316), Um.e(312), Um.e(113), Um.e(290), Um.e(60), Um.e(205), Um.e(349), Um.e(311), Um.e(85)]).then((() => Um(55324)));
            Hm().prefetch((0, pH.d)() ? pH.s : void 0)
          } catch (mm) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", mm)
          }
          await jH()
        }
      }(), (0, vH.loadWasmPreviews)()
    }
    sH || (sH = !0, document.addEventListener("keydown", (mm => {
      ! function(mm, Hm) {
        if (!Am.d.get("isKeydownEnabled") || mm.repeat || (0, RH.d)(mm)) return;
        if ("Escape" !== mm.key && (0, RH.f)(mm.target)) return;
        const Um = mm.code;
        "Escape" === mm.key ? (0, lH.f)(mm) : IH.A.OpenSettingsPage.includes(Um) ? (0, lH.R)(mm, aH.q.SETTINGS) : IH.A.OpenSettings.includes(Um) ? (0, lH.N)(mm) : IH.A.OpenCharacterCustomization.includes(Um) ? (0, kH.c)() || (0, lH.R)(mm, aH.q.CUSTOMISATION, Hm()) : IH.A.ShowDebugOverlay.includes(Um) && Am.d.set({
          showDebugOverlay: !Am.d.get("showDebugOverlay")
        })
      }(mm, NH)
    })), document.addEventListener("pointerup", bH, !0), document.addEventListener("click", bH, !0)), (0, Bm.d)() ? (0, Lm.g)(nH) : CH("save_data");
    const yH = Am.d.get("router");
    null === yH ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function mm(Hm) {
        if ((0, zH.f)(Hm.state.location.pathname)) return uH(), void(0, vH.loadWasmPlay)().catch((() => {}));
        const Um = Hm.subscribe((dm => {
          (0, zH.f)(dm.location.pathname) && (Um(), uH(), (0, oH.g)().then((() => {
            mm(Hm)
          })))
        }))
      }(yH),
      function() {
        const {
          canUseShaderPacks: mm
        } = Rm.featureFlags.settings;
        var Hm, dm;
        (0, hm.l)(mm) && !(0, hm.i)(mm) && (Hm = lm.f.getItem(Nm), dm = Date.now(), "number" !== typeof Hm || dm < Hm || dm - Hm >= sm) && (0, Lm.g)((() => {
          (async function() {
            if ("landingPage" !== Am.d.get("gameState")) return;
            const mm = await (0, Im.f)();
            if (void 0 === (null === mm || void 0 === mm ? void 0 : mm.listing)) return;
            lm.f.setItem(Nm, Date.now());
            const {
              followListingUpdates: Hm
            } = await Promise.all([Um.e(106), Um.e(202), Um.e(203), Um.e(200)]).then((() => Um(55315)));
            await Hm(mm, mm.listing) || lm.f.removeItem(Nm)
          })().catch((mm => {
            console.error("Failed to check the shader pack listing for an update", mm)
          }))
        }))
      }(), bm.shaderPackPage.prefetchHint() && (0, Bm.d)() && (0, Lm.g)((() => {
        (0, Dm.d)() || (0, Fm.b)() || (0, am.shaderPackPresetTestUndecided)() || (0, km.shaderPackPresetV2Undecided)() || (0, am.shaderPackPresetTestLeftHere)() || (0, Pm.c)() || ((0, hm.b)(!0), bm.shaderPackPage.loadAhead().finally((() => {
          (0, hm.b)(!1)
        })))
      }));
    const EH = function(mm) {
      const Hm = function(mm) {
        return async function(Hm, Um, Am, Dm, Bm, Pm, Lm) {
          let {
            retrying: Fm,
            state: hm
          } = Hm;
          const bm = Fm ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let am, km = performance.now();
          Pm.addEventListener("abort", (() => {
            (0, rm.e)()
          }), {
            once: !0
          });
          const {
            serverWait: Rm
          } = hm, lm = function() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return BH(Um, Am, Bm, Pm, mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, pm.L)(Dm)) {
            if (Pm.aborted) return dH();
            const mm = Um instanceof Mm.f || Fm ? null : (0, gm.n)((0, gm.f)(Um, Am));
            let Hm = await (null !== mm && void 0 !== mm ? mm : lm(!1, Fm)),
              dm = null === mm ? Hm : null;
            if (null !== mm && performance.now() - Hm.at > DH && !Pm.aborted) {
              const mm = await lm(!0);
              dm = mm, mm.result.isError() && !Hm.result.isError() || (Hm = mm)
            }
            const xm = await (0, Em.p)(Hm, (mm => lm(!1, !1, !0, mm)), Rm);
            if (null === xm) return dH();
            xm !== Hm && (dm = xm), null !== dm && (null === bm || void 0 === bm || bm.markAnswer("own", dm)), Hm = xm;
            const Dm = Hm.result;
            if (km = Hm.at, Pm.aborted || Cm.g.matchmakingEnded(Dm.isError() ? null : Hm.at), Dm.isError()) {
              const mm = Dm.asError();
              return console.log("Join room did not succeed, reason:", mm.message), mm.forward()
            }
            am = Dm.getValue(), Tm.g.afterMatchmade(am.endpoint)
          } else {
            Cm.g.skipPlayWait(), xH(Um, Am, Bm, Pm, (0, rm.e)());
            const mm = PH(Dm.replace("https://", "").replace("http://", ""));
            if (mm.isError()) return mm.asError().forward();
            am = {
              endpoint: mm.getValue(),
              gameNameWithVariation: Am,
              lobbyName: Um instanceof Mm.f ? Um.getLobbyName() : Um
            }
          }
          if (Pm.aborted) return dH();
          console.log(`Connecting to ${am.gameNameWithVariation} in lobby ${am.lobbyName} on game server ${am.endpoint}`), cm.l.Oh("matchmakeAndPlayStepCompleted", {
            step: xm.n.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, tm.i)((0, pm.L)(Dm) ? bm : null), hm.loadStartMarked || (Zm.c.markGameLoadStart((0, em.e)()), hm.loadStartMarked = !0), (0, om.u)({
            websocketUrl: am.endpoint,
            gameNameWithVariation: am.gameNameWithVariation,
            lobbyName: am.lobbyName
          }), cm.l.Oh("loadingScreenState", "loadingPage:loadingGame");
          const Im = async () => {
            const mm = await async function(mm, Hm, Um) {
              const dm = await (0, Em.p)(await mm(!1, !1), (Hm => mm(!0, Hm)), Um);
              if (null === dm) return dH();
              const xm = dm.result;
              if (!xm.isError() && !Hm.aborted) {
                const {
                  endpoint: mm,
                  gameNameWithVariation: Hm,
                  lobbyName: Um
                } = xm.getValue();
                (0, om.u)({
                  websocketUrl: mm,
                  gameNameWithVariation: Hm,
                  lobbyName: Um
                })
              }
              return xm
            }(((mm, Hm) => lm(!1, !0, mm, Hm)), Pm, Rm);
            return mm.isError() || (am = mm.getValue(), km = performance.now()), mm
          }, Nm = !(0, pm.L)(Dm), sm = async Hm => {
            const Um = await mm({
              place: am,
              userContext: Bm,
              direct: Nm,
              matchedAt: km,
              rematch: Im
            }, Hm);
            return Um.isError() && !Hm.aborted && Tm.g.afterAttemptFailed(am.endpoint, Um.asError().debugResult), Um
          }, Qm = () => (0, Km.n)(new URL(am.endpoint).hostname), qm = Qm() ? performance.now() : null, jm = Nm ? {
            result: await sm(Pm),
            blockedAt: null,
            failureChecked: !1
          } : await async function(mm, Hm, Um) {
            const dm = new Xm.e(Um),
              xm = new AbortController;
            let Am = null,
              Dm = !1,
              Bm = null;
            const Pm = Tm.g.checkStalledJoin(mm, xm.signal, (() => Dm)).then((mm => {
              Bm = mm, "blocked" === mm && (Am = performance.now(), dm.controller.abort())
            }));
            try {
              const mm = await Hm(dm.signal);
              return Dm = mm.isError() && void 0 !== mm.asError().debugResult.gameServerUnreachable, xm.abort(), Dm && await Pm, {
                result: mm,
                blockedAt: Am,
                failureChecked: "reported" === Bm
              }
            } finally {
              xm.abort(), dm.unfollow()
            }
          }(am.endpoint, sm, Pm);
          let zm = null !== qm && void 0 !== qm ? qm : jm.blockedAt,
            Jm = jm.result;
          const um = () => null === zm ? null : performance.now() - zm,
            ym = Jm.isError() && !0 === Jm.asError().debugResult.rematch,
            Vm = ym && !Fm;
          let Wm = null;
          if (!Jm.isError() || Nm || Pm.aborted || ym || null !== jm.blockedAt || jm.failureChecked || (Wm = await Tm.g.afterJoinFailed(am.endpoint, Jm.asError().debugResult, um())), Jm.isError() && !Nm && ("reroute" === Wm || !Pm.aborted && (Vm || null !== jm.blockedAt))) {
            if (ym || (zm ??= performance.now(), cm.l.Oh("gameServerRouteSwitched")), Pm.aborted) return UH(zm), dH();
            console.log("Matchmaking again"), hm.matchmadeAgain = !0;
            const mm = await Im();
            if (mm.isError()) return mm.asError().forward();
            if (Pm.aborted) return UH(zm), dH();
            Jm = await sm(Pm), Wm = null, !Jm.isError() || Pm.aborted || ym && !Qm() || (Wm = await Tm.g.afterJoinFailed(am.endpoint, Jm.asError().debugResult, um()))
          }
          if (Jm.isError() && "retry" === Wm && !Pm.aborted && Tm.g.takeAutoRetry()) {
            if (!await Tm.g.waitToRetry(Pm)) return dH();
            console.log("Joining through Cloudflare again"), hm.matchmadeAgain = !0;
            const mm = await Im();
            if (Pm.aborted) return dH();
            if (mm.isError()) return Tm.g.afterAutoRetryFailed(null), Jm.asError().forward();
            if (Jm = await sm(Pm), Jm.isError() && !Pm.aborted) {
              const mm = Jm.asError().debugResult;
              await Tm.g.afterJoinFailed(am.endpoint, mm, null), Tm.g.afterAutoRetryFailed(mm)
            } else if (!Jm.isError()) {
              var Om;
              Tm.g.afterAutoRetryJoined(null !== (Om = um()) && void 0 !== Om ? Om : 0)
            }
          }
          return Jm.isError() ? (!0 === Jm.asError().debugResult.Pm && Pm.aborted && UH(zm), Jm.asError().forward()) : (Tm.g.afterJoined(am.endpoint), cm.l.Oh("joinedGame", {
            gameNameWithVariation: am.gameNameWithVariation,
            lobbyName: am.lobbyName
          }), (0, nm.ab)(), (0, Sm.c)(), dm.e.value({
            gameNameWithVariation: am.gameNameWithVariation,
            lobbyName: am.lobbyName
          }))
        }
      }(mm);
      return function() {
        for (var mm = arguments.length, Um = new Array(mm), dm = 0; dm < mm; dm++) Um[dm] = arguments[dm];
        const [xm, , Am, , Dm, Bm] = Um, Pm = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new Em.e(Dm, (mm => {
            cm.l.Oh("waitingForServer", mm)
          }))
        };
        return HH((mm => Hm({
          retrying: mm,
          state: Pm
        }, ...Um)), {
          direct: !(0, pm.L)(Am),
          quickPlay: (0, pm.L)(xm),
          updateRejoin: Bm,
          review: (0, om.j)(),
          matchmadeAgain: () => Pm.matchmadeAgain
        }, Dm)
      }
    }((async function(mm, Hm) {
      let {
        place: Um,
        userContext: Am,
        direct: Dm,
        matchedAt: Bm,
        rematch: Pm
      } = mm;
      const Lm = Dm ? 1 / 0 : Bm;
      let Fm;
      try {
        Fm = await (0, vH.loadWasmPlay)()
      } catch (hm) {
        return console.error("The wasm client did not load:", hm), (0, om.u)({
          websocketUrl: null
        }), dm.e.errorWithCode(String(hm), xm.n.CONNECT_TO_GAME_SERVER, {
          error: hm,
          severity: Hm.aborted ? "low" : "medium",
          Pm: Hm.aborted
        })
      }
      return Fm.playWasmGame({
        userContext: Am,
        place: Um,
        matchedAt: Lm,
        rematch: Pm
      }, Hm)
    }));

    function VH() {
      return (0, vH.loadWasmPlay)().catch((() => {})), EH(...arguments)
    }
  },
  10304: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => km,
      g: () => pm,
      j: () => Im,
      k: () => Nm,
      n: () => lm
    });
    var dm = Um(10313),
      xm = Um(1739),
      Am = Um(25),
      Dm = Um(843),
      Bm = Um(1493),
      Pm = Um(2400),
      Lm = Um(10306),
      Fm = Um(2512),
      hm = Um(1729),
      bm = Um(1712);
    const am = 216e5,
      km = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      Rm = "gameServerRoute";

    function lm(mm, Hm) {
      return mm.replace(/\/\/[^/:?]+/, `//${Hm}`)
    }

    function Im(mm) {
      return new URL(mm).hostname
    }
    async function Nm(mm, Hm) {
      const Um = performance.now(),
        dm = await (0, Bm.t)(mm, {
          cache: "no-store"
        }, Hm, (async mm => {
          const Hm = Math.round(performance.now() - Um);
          return {
            answer: await sm(mm),
            ms: Hm
          }
        }));
      return null !== dm && void 0 !== dm ? dm : {
        answer: "none",
        ms: 0
      }
    }
    async function sm(mm) {
      if (!mm.ok) {
        const Hm = await mm.text().catch((() => ""));
        return 403 === mm.status && Hm === dm.e ? "ipv6Refused" : "other"
      }
      const Hm = await mm.json().catch((() => null));
      return "object" === typeof Hm && null !== Hm && Number.isFinite(Hm.version) ? "ours" : "other"
    }
    const pm = new class {
      constructor(mm) {
        this.deps = mm, this.autoRetriesLeft = 1, this.aliasFailedAt = null, this.directRttTimed = !1
      }
      hostFor(mm) {
        return (0, dm.r)(mm) && this.holdsAlias() ? (0, dm.i)(mm) : mm
      }
      async afterJoinFailed(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const xm = Im(mm);
        return (0, dm.n)(xm) ? await this.afterAliasJoinFailed(xm, Hm, Um) : void 0 !== Hm.gameServerUnreachable && this.checksJoinsTo(xm) && this.settle(await this.check(xm)) ? "reroute" : null
      }
      afterAttemptFailed(mm, Hm) {
        let {
          joinFailure: Um
        } = Hm;
        this.deps.enabled && void 0 !== Um && "refused" !== Um.at && (0, dm.r)(Im(mm)) && this.deps.report("game_server_route", `direct_join_failed:${Um.at}`, Um.code)
      }
      async afterEarlySilence(mm, Hm) {
        const Um = Im(mm),
          xm = this.stored();
        if ((0, dm.n)(Um) && "cloudflare" === (null === xm || void 0 === xm ? void 0 : xm.route) && xm.until - this.deps.now() <= am && this.deps.storage.removeItem(Rm), !this.deps.enabled || !(0, dm.r)(Um)) return null;
        const Am = (0, dm.i)(Um),
          Dm = this.probeHost(Am, 4e3);
        if (await this.deps.silenceSwitchOff()) return null;
        const {
          answer: Bm
        } = await Dm;
        return "ours" !== Bm ? "none" === Bm ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", Hm), lm(mm, Am))
      }
      afterCarried(mm) {
        this.deps.report("game_server_route", "early_silence_carried", mm), "cloudflare" !== this.heldRoute() && this.store({
          route: "cloudflare",
          until: this.deps.now() + am
        })
      }
      holdsAlias() {
        return this.deps.enabled && "cloudflare" === this.heldRoute()
      }
      aliasFailurePending() {
        return null !== this.aliasFailedAt
      }
      hasAutoRetry() {
        return this.autoRetriesLeft > 0
      }
      takeAutoRetry() {
        return !(this.autoRetriesLeft <= 0) && (this.autoRetriesLeft--, !0)
      }
      async waitToRetry(mm) {
        const Hm = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(Hm, mm).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(mm) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", mm)
      }
      afterAutoRetryFailed(mm) {
        if (!this.deps.enabled) return;
        if (null === mm) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: Hm
        } = mm;
        void 0 === Hm ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === Hm.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", Hm.code) : this.deps.report("game_server_route", `cf_retry_failed:${Hm.at}`, Hm.code)
      }
      afterMatchmade(mm) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const Hm = (0, dm.n)(Im(mm));
        this.deps.report("game_server_route", Hm ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(mm, Hm, Um) {
        const dm = Im(mm);
        if (!this.deps.enabled || !this.checksJoinsTo(dm) || !await this.deps.seatLegs.whenSlow(Hm)) return null;
        const xm = this.deps.seatLegs.answered,
          Am = await this.check(dm);
        return Um() ? this.settle(Am) ? "blocked" : "reported" : "blocked" !== Am.outcome || Hm.aborted || this.deps.seatLegs.answered !== xm ? null : (this.settle(Am), "blocked")
      }
      afterAliasJoinLeft(mm) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", mm)
      }
      afterJoined(mm) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const Hm = Im(mm),
          Um = (0, dm.n)(Hm);
        if (!Um && !(0, dm.r)(Hm)) return;
        Um && this.deps.report("game_server_route", "cf_join", 0);
        const xm = Um || this.deps.random() < .01,
          Am = this.deps.sampledPage && !this.directRttTimed;
        if (!xm && !Am) return;
        this.directRttTimed = !0;
        const Dm = Um ? (0, dm.m)(Hm) : Hm;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(Dm, "direct", "direct_failed"), xm && await this.reportRtt((0, dm.i)(Dm), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(mm, Hm, Um) {
        var dm;
        let {
          gameServerUnreachable: xm,
          joinFailure: Am
        } = Hm;
        return void 0 === Am ? null : "refused" === Am.at ? (this.deps.report("game_server_route", "cf_join_refused", Am.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${Am.at}`, Am.code), null !== Um && this.deps.report("game_server_route", "cf_failed_since_route", Um), this.aliasFailedAt = this.deps.now(), void 0 === xm ? null : "cloudflare" === (null === (dm = this.stored()) || void 0 === dm ? void 0 : dm.route) && "ours" === (await this.probeHost(mm)).answer ? "cloudflare" === this.heldRoute() && km.has(Am.at) ? "retry" : null : (this.deps.report("game_server_route", "cf_unreachable", 0), this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(mm) {
        return (0, dm.r)(mm) && "direct" !== this.heldRoute()
      }
      settle(mm) {
        let {
          outcome: Hm,
          cfMs: Um
        } = mm;
        return this.deps.report("game_server_route", Hm, Um), "blocked" === Hm && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(mm) {
        const Hm = this.probeHost((0, dm.i)(mm));
        if ("none" !== (await this.probeHost(mm)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: Um,
          ms: xm
        } = await Hm;
        return "ours" !== Um && "ipv6Refused" !== Um ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(mm)).answer ? {
          outcome: "direct_reachable",
          cfMs: xm
        } : {
          outcome: "ipv6Refused" === Um ? "blocked_ipv6" : "blocked",
          cfMs: xm
        }
      }
      async reportRtt(mm, Hm, Um) {
        const dm = "ours" === (await this.probeHost(mm)).answer ? await this.probeHost(mm) : null;
        "ours" === (null === dm || void 0 === dm ? void 0 : dm.answer) ? this.deps.report("game_server_rtt", Hm, dm.ms): this.deps.report("game_server_rtt", Um, 0)
      }
      probeHost(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8e3;
        return this.deps.probe(`https://${mm}/version`, Hm)
      }
      stored() {
        return function(mm) {
          if ("object" !== typeof mm || null === mm) return null;
          const {
            route: Hm,
            until: Um
          } = mm;
          return "cloudflare" !== Hm && "direct" !== Hm || "number" !== typeof Um ? null : {
            route: Hm,
            until: Um
          }
        }(this.deps.storage.getItem(Rm))
      }
      heldRoute() {
        const mm = this.stored();
        return null !== mm && mm.until > this.deps.now() ? mm.route : null
      }
      store(mm) {
        this.deps.storage.setItem(Rm, mm)
      }
    }({
      storage: Am.f,
      silenceSwitchOff: () => (0, bm.e)(xm.i, {
        maxAgeMs: 0,
        timeoutMs: 4e3
      }),
      probe: Nm,
      report: Fm.V,
      sampledPage: hm.e,
      enabled: !(0, Dm.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: mm => new Promise((Hm => {
        setTimeout(Hm, mm)
      })),
      sleep: Pm.c,
      seatLegs: Lm.f
    })
  },
  43027: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => bm,
      f: () => Fm,
      h: () => am,
      k: () => hm
    });
    var dm = Um(151),
      xm = Um(1111),
      Am = Um(1200),
      Dm = Um(25);
    const Bm = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Pm = "playSessionGameNameWithVariation",
      Lm = "wasMatchmakePlayer";

    function Fm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dm.i;
      (0, Am.f)(mm, Bm)
    }

    function hm() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dm.i).setItem(Lm, !0)
    }

    function bm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dm.i;
      return (0, Am.b)(mm, Bm)
    }

    function am(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dm.i;
      const Um = (0, Am.b)(Hm, Bm),
        Fm = function(mm) {
          const Hm = mm.getItem(Pm);
          return "string" !== typeof Hm ? null : Hm
        }(Hm),
        hm = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dm.i).getItem(Lm)
        }(Hm);
      let bm;
      return bm = null !== Um && null !== Fm && (0, Am.e)(Hm, Bm) && function(mm, Hm, Um) {
          const xm = (0, dm.Db)(mm),
            Am = (0, dm.Db)(Hm),
            Dm = (0, dm.xb)(mm),
            Bm = (0, dm.xb)(Hm);
          return !(xm !== Am || !Um) || xm === Am && Dm === Bm
        }(Fm, mm, hm) ? Um : (0, xm.e)(), (0, Am.h)(Hm, Bm, bm), Hm.setItem(Pm, mm),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dm.i).removeItem(Lm)
        }(Hm), bm
    }
  },
  43025: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => tm,
      d: () => jm
    });
    var dm = Um(144),
      xm = Um(135),
      Am = Um(998),
      Dm = Um(3931),
      Bm = Um(478),
      Pm = Um(4691),
      Lm = Um(151),
      Fm = Um(492),
      hm = Um(2544),
      bm = Um(1612),
      am = Um(7629),
      km = Um(92),
      Rm = Um(843),
      lm = Um(2438),
      Im = Um(801),
      Nm = Um(43027),
      sm = Um(25),
      pm = Um(1197),
      Mm = Um(2194),
      Km = Um(1005),
      Qm = Um(42589),
      qm = Um(1762),
      cm = Um(7181),
      Xm = Um(2273);

    function tm() {
      var mm, Hm;
      return [...null !== (mm = navigator.languages) && void 0 !== mm ? mm : [null !== (Hm = navigator.language) && void 0 !== Hm ? Hm : "none"], "En-Gb"]
    }

    function jm(mm, Hm, Um, jm, Zm) {
      const Cm = (0, dm.i)(Hm) ? (0, dm.r)(Hm) : null,
        nm = mm.isLoggedIn() && void 0 !== (0, xm.c)(Am.j, Rm.siteUsed) ? (0, Km.d)() : null,
        {
          review: om
        } = (0, qm.b)(),
        zm = {
          cookies: (0, lm.getAllCookiesForGameNameWithVariation)(Hm),
          isMobile: (0, km.isMobile)(),
          isUsingCustomGameTexturePack: null !== Cm && Zm(Cm),
          generalCookies: {
            joinDiscord: !!sm.f.getItem("DiscordPressed"),
            newGo: am.c,
            ...(0, Mm.c)(mm.getMetricsCookies()),
            trafficCode: jm,
            compliance: km.compliance,
            [Dm.e]: String(!(0, cm.e)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, km.getBrowserName)(),
            version: (0, km.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, km.getPlatformType)(),
            deviceType: (0, Im.c)()
          },
          isLoggedIn: mm.isLoggedIn(),
          lobbyName: Um,
          languages: tm(),
          version: Bm.d,
          siteUsed: Rm.siteUsed,
          subsiteUsed: Rm.subsiteUsed,
          playSessionId: (0, Nm.h)(Hm),
          visitSessionId: (0, pm.f)(),
          clientReason: hm.p.reason,
          budgetBasis: (0, Qm.h)(),
          utcOffsetMinutes: (0, Pm.f)(),
          inputClass: (0, Xm.e)(),
          ...null !== bm.n && {
            diagClaim: bm.n.claimId
          },
          ...null !== nm && {
            webGpuLoss: nm
          },
          ...null !== om && {
            review: om
          }
        };
      return null !== Cm && (0, Lm.rc)(Cm) ? (zm.lobbyName = (0, dm.h)(Cm, (0, dm.q)(Hm), Um), {
        roomName: `classic_${Fm.i}`,
        joinOptions: zm
      }) : {
        roomName: Hm,
        joinOptions: zm
      }
    }
  },
  43052: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm
    });
    var dm = Um(1607);

    function xm(mm) {
      const Hm = Math.round(performance.now());
      if ("finish" === mm.step) {
        const {
          tookMs: Um,
          ...xm
        } = mm;
        (0, dm.logClientMeasurement)("wasm_load_ahead", {
          ms: Hm,
          took: Math.round(Um)
        }, xm)
      } else(0, dm.logClientMeasurement)("wasm_load_ahead", {
        ms: Hm
      }, mm)
    }
  },
  10313: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Pm,
      i: () => xm,
      m: () => Am,
      n: () => Dm,
      r: () => Bm
    });
    const dm = "cf-";

    function xm(mm) {
      return `${dm}${mm}`
    }

    function Am(mm) {
      return mm.slice(dm.length)
    }

    function Dm(mm) {
      return mm.startsWith(xm("game-server-"))
    }

    function Bm(mm) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(mm)
    }
    const Pm = "ipv6_unsupported"
  },
  43047: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm
    });
    var dm = Um(121);

    function xm(mm) {
      var Hm, Um;
      return null !== (Hm = null === (Um = (0, dm.j)(mm)) || void 0 === Um ? void 0 : Um.defaultListedVariation) && void 0 !== Hm ? Hm : mm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);