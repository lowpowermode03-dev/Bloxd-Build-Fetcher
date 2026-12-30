export const id = 172;
export const ids = [172];
export const modules = {
  11204: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm,
      h: () => Ym
    });
    var am = Qm(1770),
      Xm = Qm(89);
    const Om = "AW-16469618203",
      nm = !(0, Xm.isMobileApp)() && !am.b;

    function gm() {
      nm && window.gtag("config", Om)
    }

    function Ym() {
      nm && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${Om}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  42624: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      d: () => nm,
      h: () => gm
    });
    let am = !1;
    const Xm = [];

    function Om() {
      return am
    }

    function nm(mm) {
      if (am === mm) return !1;
      am = mm;
      for (const xm of Xm) xm();
      return !0
    }

    function gm(mm) {
      Xm.push(mm)
    }
  },
  42602: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm,
      d: () => Om
    });
    var am = Qm(42609);
    let Xm = 0;

    function Om(mm) {
      Xm++;
      const xm = (0, am.e)(),
        Qm = () => {
          xm(), Xm--
        };
      return mm.then(Qm, Qm), mm
    }

    function nm() {
      return Xm > 0
    }
  },
  42577: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      f: () => Om
    });
    const am = 2;

    function Xm(mm) {
      var xm;
      return !0 !== (null === mm || void 0 === mm ? void 0 : mm.saveData) && !/2g$/.test(null !== (xm = null === mm || void 0 === mm ? void 0 : mm.effectiveType) && void 0 !== xm ? xm : "")
    }

    function Om() {
      return Xm(navigator.connection)
    }

    function nm(mm) {
      return function(mm, xm, Qm) {
        return void 0 !== mm && Xm(mm) && "cellular" !== mm.type && (Qm || void 0 !== xm && xm > 0 && xm <= am)
      }(navigator.connection, navigator.hardwareConcurrency, mm)
    }
  },
  42569: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      loadCharacterCustomisationUI: () => Bx,
      loadCharacterPreview: () => px,
      loadGameAheadOfCode: () => Ex,
      matchmakeAndPlay: () => Wx,
      matchmakeForAhead: () => gx,
      setUpGame: () => lx
    });
    var am = Qm(1497),
      Xm = Qm(433),
      Om = Qm(16),
      nm = Qm(7876),
      gm = Qm(42577),
      Ym = Qm(978),
      cm = Qm(2151),
      Km = Qm(6493),
      ym = Qm(6476),
      em = Qm(42585),
      Fm = Qm(6464),
      bm = Qm(6511);
    var Vm = Qm(89),
      Dm = Qm(32),
      um = Qm(11097);
    const Pm = "shaderPackListingCheckedAt",
      tm = 36e5;
    var Jm = Qm(447),
      Am = Qm(720),
      Zm = Qm(10263),
      km = Qm(715),
      om = Qm(42615),
      Sm = Qm(23),
      Tm = Qm(1493),
      rm = Qm(2507),
      dm = Qm(2255),
      sm = Qm(2574),
      Gm = Qm(6705),
      fm = Qm(1733),
      hm = Qm(1747),
      Um = Qm(1994),
      Nm = Qm(1485),
      wm = Qm(42589),
      Im = Qm(10254),
      Em = Qm(2369),
      Bm = Qm(11204),
      pm = Qm(7120),
      lm = Qm(13740),
      Mm = Qm(42602),
      im = Qm(13742),
      Wm = Qm(898),
      jm = Qm(1567),
      qm = Qm(13736),
      zm = Qm(1700),
      Lm = Qm(2466);
    const Cm = {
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
      Rm = new Set([...Im.b, "seat_timeout"]);

    function Hm(mm, xm) {
      if (!mm.isError() || xm.direct || xm.review) return null;
      const {
        code: Qm,
        debugResult: am
      } = mm.asError(), {
        bQ: Om,
        gameRefused: nm,
        rematch: gm,
        gameServerUnreachable: Ym,
        joinFailure: cm,
        error: Km
      } = am;
      return !0 === Om || !0 === nm || !0 === gm ? null : Qm === Xm.k.REQUEST_TO_MATCHMAKING ? (0, Lm.f)(Km) && !xm.updateRejoin && !0 !== am.serverWaitEnded ? "matchmake" : null : Qm !== Xm.k.CONNECT_TO_GAME_SERVER || void 0 === cm ? null : "refused" === cm.at ? cm.code === Wm.c.lobbyIsFull.code && xm.quickPlay ? "place_gone" : null : void 0 !== Ym && Rm.has(cm.at) ? "timedOut" === Ym ? "timeout" : "network" : null
    }
    const mx = {
      readFlag: () => (0, zm.o)(jm.i, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: Im.c,
      reportFailure: qm.h,
      reportOutcome: rm.t,
      now: () => performance.now()
    };
    async function xx(mm, xm, Qm) {
      var am;
      let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mx;
      const Om = await mm(!1),
        nm = Hm(Om, xm);
      if (null === nm || !0 === (null === (am = xm.matchmadeAgain) || void 0 === am ? void 0 : am.call(xm))) return Om;
      Xm.reportFailure(Om);
      const gm = Xm.now();
      if (!await async function(mm, xm, Qm, am) {
          const {
            route: Xm
          } = Qm;
          if (xm.aborted || Qm.pageHidden() || Xm.holdsAlias() || Xm.aliasFailurePending() || !Xm.hasAutoRetry()) return !1;
          let Om = await Qm.readFlag();
          if (!1 === Om || xm.aborted) return !1;
          if (!await Xm.waitToRetry(xm) || Qm.pageHidden()) return !1;
          if (null === Om) {
            if (Om = await Qm.readFlag(), xm.aborted) return !1;
            null === Om && Qm.reportOutcome(Cm[mm].unreadable, Qm.now() - am)
          }
          return !0 === Om && !Qm.pageHidden() && Xm.takeAutoRetry()
        }(nm, Qm, Xm, gm)) return Om;
      console.log(`Joining again after a ${nm} failure`);
      const Ym = await mm(!0);
      return Qm.aborted ? Ym.isError() ? Om : Ym : Ym.isError() && !(0, qm.d)(Ym.asError().debugResult) ? Ym : (Xm.reportOutcome(Ym.isError() ? Cm[nm].failed : Cm[nm].ok, Xm.now() - gm), Ym.isError() && function(mm, xm) {
        return null !== Hm(mm, {
          ...xm,
          updateRejoin: !1
        }) || !0 === mm.asError().debugResult.rematch
      }(Ym, xm) ? Om : Ym)
    }

    function Qx(mm) {
      null !== mm && Im.c.afterAliasJoinLeft(performance.now() - mm)
    }

    function ax() {
      return am.b.errorWithCode("Left the game while it loaded", Xm.k.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        bQ: !0
      })
    }

    function Xx(mm, xm, Qm, am, Xm) {
      const Om = Ox(mm);
      !(0, Jm.F)(Om) && (0, pm.g)() && Um.b.getLobbyKnownPlayers(Qm, xm, Om).then((mm => {
        !0 !== (null === am || void 0 === am ? void 0 : am.aborted) && (0, pm.k)(mm.knownPlayers, Xm)
      })).catch((mm => {
        console.warn("Couldn't read the lobby's friends and network players", mm), !0 !== (null === am || void 0 === am ? void 0 : am.aborted) && (0, pm.k)([], Xm)
      }))
    }

    function Ox(mm) {
      return mm instanceof Am.f ? mm.getLobbyName() : mm
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const nx = 1e4;

    function gx(mm, xm, Qm, Om) {
      let nm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        gm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : nm,
        Ym = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        cm = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, dm.l)();
      const Km = performance.now();
      return (0, Mm.d)(async function(mm, xm, Qm, Om) {
        let nm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          gm = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Ym = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          cm = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, Jm.F)(mm) && !(mm instanceof Am.f) && mm.length > km.D) return console.error("Invalid lobby ID:", mm), am.b.errorWithCode("This lobby link's name is too long. Ask for a new link.", Xm.k.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let Km = (0, pm.b)(nm);
        const ym = () => {
          (0, pm.e)(Km) && (0, pm.b)(gm)
        };
        Ym && Xx(mm, xm, Qm, Om, Km);
        return await Um.b.matchmakePlayer(Qm, mm, xm, (0, wm.c)(), cm, (0, hm.k)()).then((Xm => {
          if (!1 === Xm.succeeded) return ym(), (0, im.f)(Xm.failReason, Xm.retryAfterMs);
          const {
            gameServerHost: nm,
            lobbyName: gm,
            gameNameWithVariation: cm
          } = Xm, em = Ox(mm);
          if (void 0 !== Xm.knownPlayers || (0, Jm.F)(em)) {
            var Fm;
            (0, pm.k)(null !== (Fm = Xm.knownPlayers) && void 0 !== Fm ? Fm : [], Km)
          } else {
            ((0, km.ab)(em) !== (0, km.ab)(gm) || !(0, km.q)(gm) && (0, om.e)(cm) !== (0, om.e)(xm)) && !0 !== (null === Om || void 0 === Om ? void 0 : Om.aborted) && (0, pm.e)(Km) ? (Km = (0, pm.b)(), Xx(gm, cm, Qm, Om, Km)) : !Ym && !0 !== (null === Om || void 0 === Om ? void 0 : Om.aborted) && (0, pm.e)(Km) && Xx(mm, xm, Qm, Om, Km)
          }
          const bm = Yx(Im.c.hostFor(nm));
          return bm.isError() ? (ym(), bm.asError().forward()) : am.b.value({
            endpoint: bm.getValue(),
            gameNameWithVariation: cm,
            lobbyName: gm
          })
        })).catch((mm => (console.error("Bad response from the matchmaking server:", mm), ym(), (0, im.g)(mm))))
      }(mm, xm, Qm, Om, gm, nm, Ym, cm).then((mm => ({
        result: mm,
        at: performance.now(),
        askedAt: Km
      }))))
    }

    function Yx(mm) {
      const xm = Nm.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(mm);
      return xm.isError() ? am.b.errorWithCode(xm.asError().message, Xm.k.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : am.b.value(xm.getValue())
    }
    window.leaveGame = () => {
      (0, hm.m)("/")
    };
    var vx = Qm(2724),
      cx = Qm(2282),
      Kx = Qm(6102);

    function yx(mm) {
      const xm = document.activeElement;
      "click" === mm.type && 0 === mm.detail || (0, cx.u)(mm) || "inGame" !== Om.e.get("gameState") || xm instanceof HTMLElement && xm.matches("button, [role=button], [role=switch], [role=checkbox]") && !xm.matches("[aria-haspopup], [role=dialog] *, .GenericPopup *, .CodeEditorBg *") && setTimeout((() => {
        var mm;
        if (document.activeElement !== xm) return;
        const Qm = xm.closest(".GameBackgroundScreen");
        if (null === Qm) return void xm.blur();
        const am = null !== (mm = (0, Kx.i)(xm, "y", Qm)) && void 0 !== mm ? mm : Qm,
          Xm = am.hasAttribute("tabindex");
        Xm || (am.tabIndex = -1), am.style.outline = "none";
        const Om = mm => {
          " " === mm.key && mm.target === am && mm.preventDefault()
        };
        am.addEventListener("keydown", Om), am.focus({
          preventScroll: !0
        });
        document.addEventListener("mousedown", (() => {
          Xm || am.removeAttribute("tabindex"), am.style.outline = "", am.removeEventListener("keydown", Om)
        }), {
          capture: !0,
          once: !0
        })
      }), 0)
    }
    var ex = Qm(454),
      Fx = Qm(42624),
      bx = Qm(1557),
      Vx = Qm(2162),
      Dx = Qm(2662);

    function ux() {
      return !1 !== vx.d.get("canCustomiseChar")
    }
    let Px = !1;
    var tx = Qm(7881),
      Jx = Qm(1501),
      Ax = Qm(922),
      Zx = Qm(42633),
      kx = Qm(1652),
      ox = Qm(7170),
      Sx = Qm(13729);
    let Tx = !1;

    function rx() {
      return {
        joinStarted: nm.b,
        language: Jx.g.get().getCurrentLanguageCode()
      }
    }

    function dx() {
      return new Promise((mm => {
        (0, tx.u)(mm)
      }))
    }

    function sx() {
      (0, nm.b)() || (0, Sx.loadWasmPlayAhead)().catch((mm => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", mm)
      }))
    }

    function Gx(mm) {
      (0, ox.e)(), Tx || (0, Zx.d)({
        step: "skip",
        reason: mm
      })
    }

    function fx() {
      (0, nm.b)() ? Gx("join_first"): (0, Sx.importClientLoad)().then((async mm => {
        if ((0, nm.b)()) return void Gx("join_first");
        Tx = !0, (0, kx.j)("prefetch");
        const xm = mm.startLoadAheadOfJoin(rx());
        (0, Ax.d)((() => {
          (0, nm.b)() || mm.probeWebgl2AheadOfJoin()
        })), await xm, (0, ox.e)(), (0, Ax.d)(sx)
      }), (mm => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", mm), Gx("chunk_failed")
      }))
    }
    var hx = Qm(1139),
      Ux = Qm(1246),
      Nx = Qm(1397);

    function wx() {
      Nx.userContextManager.getCurrentUserContext().then((mm => {
        mm.markTrafficCodeWanted()
      }), (() => {}))
    }
    let Ix = null;

    function Ex(mm, xm) {
      (Ix ??= (0, zm.o)(jm.S).then((mm => !0 === mm), (() => !1)), Ix).then((async Qm => {
        if (!Qm || !xm()) return;
        const am = await (0, Sx.loadWasmPlay)();
        xm() && am.loadGameAheadOfCode(mm, xm)
      })).catch((() => {}))
    }

    function Bx() {
      return Promise.all([Qm.e(275), Qm.e(281)]).then((() => Qm(54991)))
    }

    function px() {
      return Qm.e(275).then((() => Qm(54996)))
    }
    async function lx() {
      return await async function() {
        if ((0, tx.f)()) {
          if ((0, gm.f)()) try {
            await (0, tx.q)("wasm loads ahead");
            const mm = await (0, Sx.importClientLoad)();
            Tx = !0, (0, kx.j)("prefetch"), await Promise.race([mm.startLoadAheadOfJoin(rx()), dx()]), await (0, tx.q)("wasm previews");
            const {
              pagePreviews: xm
            } = await Promise.all([Qm.e(228), Qm.e(107), Qm.e(123), Qm.e(310), Qm.e(153), Qm.e(293), Qm.e(124), Qm.e(318), Qm.e(314), Qm.e(114), Qm.e(292), Qm.e(60), Qm.e(206), Qm.e(351), Qm.e(313), Qm.e(85)]).then((() => Qm(55024)));
            xm().prefetch((0, tx.f)() ? tx.q : void 0)
          } catch (mm) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", mm)
          }
          await dx()
        }
      }(), (0, Sx.loadWasmPreviews)()
    }
    Px || (Px = !0, document.addEventListener("keydown", (mm => {
      ! function(mm, xm) {
        if (!Om.e.get("isKeydownEnabled") || mm.repeat || (0, bx.c)(mm)) return;
        if ("Escape" !== mm.key && (0, bx.f)(mm.target)) return;
        const Qm = mm.code;
        "Escape" === mm.key ? (0, Vx.m)(mm) : Dx.t.OpenSettingsPage.includes(Qm) ? (0, Vx.M)(mm, ex.r.SETTINGS) : Dx.t.OpenSettings.includes(Qm) ? (0, Vx.L)(mm) : Dx.t.OpenCharacterCustomization.includes(Qm) ? (0, Fx.b)() || (0, Vx.M)(mm, ex.r.CUSTOMISATION, xm()) : Dx.t.ShowDebugOverlay.includes(Qm) && Om.e.set({
          showDebugOverlay: !Om.e.get("showDebugOverlay")
        })
      }(mm, ux)
    })), document.addEventListener("pointerup", yx, !0), document.addEventListener("click", yx, !0)), (0, gm.f)() ? (0, cm.f)(fx) : Gx("save_data");
    const Mx = Om.e.get("router");
    null === Mx ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function mm(xm) {
        if ((0, Ux.f)(xm.state.location.pathname)) return wx(), void(0, Sx.loadWasmPlay)().catch((() => {}));
        const Qm = xm.subscribe((am => {
          (0, Ux.f)(am.location.pathname) && (Qm(), wx(), (0, hx.c)().then((() => {
            mm(xm)
          })))
        }))
      }(Mx),
      function() {
        const {
          canUseShaderPacks: mm
        } = Vm.featureFlags.settings;
        var xm, am;
        (0, ym.h)(mm) && !(0, ym.e)(mm) && (xm = Dm.f.getItem(Pm), am = Date.now(), "number" !== typeof xm || am < xm || am - xm >= tm) && (0, cm.f)((() => {
          (async function() {
            if ("landingPage" !== Om.e.get("gameState")) return;
            const mm = await (0, um.d)();
            if (void 0 === (null === mm || void 0 === mm ? void 0 : mm.listing)) return;
            Dm.f.setItem(Pm, Date.now());
            const {
              followListingUpdates: xm
            } = await Promise.all([Qm.e(107), Qm.e(203), Qm.e(204), Qm.e(201)]).then((() => Qm(55021)));
            await xm(mm, mm.listing) || Dm.f.removeItem(Pm)
          })().catch((mm => {
            console.error("Failed to check the shader pack listing for an update", mm)
          }))
        }))
      }(), em.shaderPackPage.prefetchHint() && (0, gm.f)() && (0, cm.f)((() => {
        (0, nm.b)() || (0, Km.d)() || (0, Fm.shaderPackPresetTestUndecided)() || (0, bm.shaderPackPresetV2Undecided)() || (0, Fm.shaderPackPresetTestLeftHere)() || (0, Ym.b)() || ((0, ym.c)(!0), em.shaderPackPage.loadAhead().finally((() => {
          (0, ym.c)(!1)
        })))
      }));
    const ix = function(mm) {
      const xm = function(mm) {
        return async function(xm, Qm, Om, nm, gm, Ym, cm) {
          let {
            retrying: Km,
            state: ym
          } = xm;
          const em = Km ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let Fm, bm = performance.now();
          Ym.addEventListener("abort", (() => {
            (0, pm.b)()
          }), {
            once: !0
          });
          const {
            serverWait: Vm
          } = ym, Dm = function() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return gx(Qm, Om, gm, Ym, mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, Jm.F)(nm)) {
            if (Ym.aborted) return ax();
            const mm = Qm instanceof Am.f || Km ? null : (0, lm.q)((0, lm.g)(Qm, Om));
            let xm = await (null !== mm && void 0 !== mm ? mm : Dm(!1, Km)),
              am = null === mm ? xm : null;
            if (null !== mm && performance.now() - xm.at > nx && !Ym.aborted) {
              const mm = await Dm(!0);
              am = mm, mm.result.isError() && !xm.result.isError() || (xm = mm)
            }
            const Xm = await (0, im.l)(xm, (mm => Dm(!1, !1, !0, mm)), Vm);
            if (null === Xm) return ax();
            Xm !== xm && (am = Xm), null !== am && (null === em || void 0 === em || em.markAnswer("own", am)), xm = Xm;
            const nm = xm.result;
            if (bm = xm.at, Ym.aborted || Gm.h.matchmakingEnded(nm.isError() ? null : xm.at), nm.isError()) {
              const mm = nm.asError();
              return console.log("Join room did not succeed, reason:", mm.message), mm.forward()
            }
            Fm = nm.getValue(), Im.c.afterMatchmade(Fm.endpoint)
          } else {
            Gm.h.skipPlayWait(), Xx(Qm, Om, gm, Ym, (0, pm.b)());
            const mm = Yx(nm.replace("https://", "").replace("http://", ""));
            if (mm.isError()) return mm.asError().forward();
            Fm = {
              endpoint: mm.getValue(),
              gameNameWithVariation: Om,
              lobbyName: Qm instanceof Am.f ? Qm.getLobbyName() : Qm
            }
          }
          if (Ym.aborted) return ax();
          console.log(`Connecting to ${Fm.gameNameWithVariation} in lobby ${Fm.lobbyName} on game server ${Fm.endpoint}`), Sm.k.LK("matchmakeAndPlayStepCompleted", {
            step: Xm.k.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, rm.h)((0, Jm.F)(nm) ? em : null), ym.loadStartMarked || (sm.c.markGameLoadStart((0, Em.g)()), ym.loadStartMarked = !0), (0, hm.r)({
            websocketUrl: Fm.endpoint,
            gameNameWithVariation: Fm.gameNameWithVariation,
            lobbyName: Fm.lobbyName
          }), Sm.k.LK("loadingScreenState", "loadingPage:loadingGame");
          const um = async () => {
            const mm = await async function(mm, xm, Qm) {
              const am = await (0, im.l)(await mm(!1, !1), (xm => mm(!0, xm)), Qm);
              if (null === am) return ax();
              const Xm = am.result;
              if (!Xm.isError() && !xm.aborted) {
                const {
                  endpoint: mm,
                  gameNameWithVariation: xm,
                  lobbyName: Qm
                } = Xm.getValue();
                (0, hm.r)({
                  websocketUrl: mm,
                  gameNameWithVariation: xm,
                  lobbyName: Qm
                })
              }
              return Xm
            }(((mm, xm) => Dm(!1, !0, mm, xm)), Ym, Vm);
            return mm.isError() || (Fm = mm.getValue(), bm = performance.now()), mm
          }, Pm = !(0, Jm.F)(nm), tm = async xm => {
            const Qm = await mm({
              place: Fm,
              userContext: gm,
              direct: Pm,
              matchedAt: bm,
              rematch: um
            }, xm);
            return Qm.isError() && !xm.aborted && Im.c.afterAttemptFailed(Fm.endpoint, Qm.asError().debugResult), Qm
          }, km = () => (0, Zm.n)(new URL(Fm.endpoint).hostname), om = km() ? performance.now() : null, dm = Pm ? {
            result: await tm(Ym),
            blockedAt: null,
            failureChecked: !1
          } : await async function(mm, xm, Qm) {
            const am = new Tm.e(Qm),
              Xm = new AbortController;
            let Om = null,
              nm = !1,
              gm = null;
            const Ym = Im.c.checkStalledJoin(mm, Xm.signal, (() => nm)).then((mm => {
              gm = mm, "blocked" === mm && (Om = performance.now(), am.controller.abort())
            }));
            try {
              const mm = await xm(am.signal);
              return nm = mm.isError() && void 0 !== mm.asError().debugResult.gameServerUnreachable, Xm.abort(), nm && await Ym, {
                result: mm,
                blockedAt: Om,
                failureChecked: "reported" === gm
              }
            } finally {
              Xm.abort(), am.unfollow()
            }
          }(Fm.endpoint, tm, Ym);
          let Um = null !== om && void 0 !== om ? om : dm.blockedAt,
            Nm = dm.result;
          const wm = () => null === Um ? null : performance.now() - Um,
            Mm = Nm.isError() && !0 === Nm.asError().debugResult.rematch,
            Wm = Mm && !Km;
          let jm = null;
          if (!Nm.isError() || Pm || Ym.aborted || Mm || null !== dm.blockedAt || dm.failureChecked || (jm = await Im.c.afterJoinFailed(Fm.endpoint, Nm.asError().debugResult, wm())), Nm.isError() && !Pm && ("reroute" === jm || !Ym.aborted && (Wm || null !== dm.blockedAt))) {
            if (Mm || (Um ??= performance.now(), Sm.k.LK("gameServerRouteSwitched")), Ym.aborted) return Qx(Um), ax();
            console.log("Matchmaking again"), ym.matchmadeAgain = !0;
            const mm = await um();
            if (mm.isError()) return mm.asError().forward();
            if (Ym.aborted) return Qx(Um), ax();
            Nm = await tm(Ym), jm = null, !Nm.isError() || Ym.aborted || Mm && !km() || (jm = await Im.c.afterJoinFailed(Fm.endpoint, Nm.asError().debugResult, wm()))
          }
          if (Nm.isError() && "retry" === jm && !Ym.aborted && Im.c.takeAutoRetry()) {
            if (!await Im.c.waitToRetry(Ym)) return ax();
            console.log("Joining through Cloudflare again"), ym.matchmadeAgain = !0;
            const mm = await um();
            if (Ym.aborted) return ax();
            if (mm.isError()) return Im.c.afterAutoRetryFailed(null), Nm.asError().forward();
            if (Nm = await tm(Ym), Nm.isError() && !Ym.aborted) {
              const mm = Nm.asError().debugResult;
              await Im.c.afterJoinFailed(Fm.endpoint, mm, null), Im.c.afterAutoRetryFailed(mm)
            } else if (!Nm.isError()) {
              var qm;
              Im.c.afterAutoRetryJoined(null !== (qm = wm()) && void 0 !== qm ? qm : 0)
            }
          }
          return Nm.isError() ? (!0 === Nm.asError().debugResult.bQ && Ym.aborted && Qx(Um), Nm.asError().forward()) : (Im.c.afterJoined(Fm.endpoint), Sm.k.LK("joinedGame", {
            gameNameWithVariation: Fm.gameNameWithVariation,
            lobbyName: Fm.lobbyName
          }), (0, fm.ab)(), (0, Bm.h)(), am.b.value({
            gameNameWithVariation: Fm.gameNameWithVariation,
            lobbyName: Fm.lobbyName
          }))
        }
      }(mm);
      return function() {
        for (var mm = arguments.length, Qm = new Array(mm), am = 0; am < mm; am++) Qm[am] = arguments[am];
        const [Xm, , Om, , nm, gm] = Qm, Ym = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new im.d(nm, (mm => {
            Sm.k.LK("waitingForServer", mm)
          }))
        };
        return xx((mm => xm({
          retrying: mm,
          state: Ym
        }, ...Qm)), {
          direct: !(0, Jm.F)(Om),
          quickPlay: (0, Jm.F)(Xm),
          updateRejoin: gm,
          review: (0, hm.k)(),
          matchmadeAgain: () => Ym.matchmadeAgain
        }, nm)
      }
    }((async function(mm, xm) {
      let {
        place: Qm,
        userContext: Om,
        direct: nm,
        matchedAt: gm,
        rematch: Ym
      } = mm;
      const cm = nm ? 1 / 0 : gm;
      let Km;
      try {
        Km = await (0, Sx.loadWasmPlay)()
      } catch (ym) {
        return console.error("The wasm client did not load:", ym), (0, hm.r)({
          websocketUrl: null
        }), am.b.errorWithCode(String(ym), Xm.k.CONNECT_TO_GAME_SERVER, {
          error: ym,
          severity: xm.aborted ? "low" : "medium",
          bQ: xm.aborted
        })
      }
      return Km.playWasmGame({
        userContext: Om,
        place: Qm,
        matchedAt: cm,
        rematch: Ym
      }, xm)
    }));

    function Wx() {
      return (0, Sx.loadWasmPlay)().catch((() => {})), ix(...arguments)
    }
  },
  10254: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => bm,
      c: () => Jm,
      f: () => um,
      h: () => Pm,
      l: () => Dm
    });
    var am = Qm(10263),
      Xm = Qm(1567),
      Om = Qm(32),
      nm = Qm(822),
      gm = Qm(1493),
      Ym = Qm(2365),
      cm = Qm(10258),
      Km = Qm(2507),
      ym = Qm(1717),
      em = Qm(1700);
    const Fm = 216e5,
      bm = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      Vm = "gameServerRoute";

    function Dm(mm, xm) {
      return mm.replace(/\/\/[^/:?]+/, `//${xm}`)
    }

    function um(mm) {
      return new URL(mm).hostname
    }
    async function Pm(mm, xm) {
      const Qm = performance.now(),
        am = await (0, gm.p)(mm, {
          cache: "no-store"
        }, xm, (async mm => {
          const xm = Math.round(performance.now() - Qm);
          return {
            answer: await tm(mm),
            ms: xm
          }
        }));
      return null !== am && void 0 !== am ? am : {
        answer: "none",
        ms: 0
      }
    }
    async function tm(mm) {
      if (!mm.ok) {
        const xm = await mm.text().catch((() => ""));
        return 403 === mm.status && xm === am.e ? "ipv6Refused" : "other"
      }
      const xm = await mm.json().catch((() => null));
      return "object" === typeof xm && null !== xm && Number.isFinite(xm.version) ? "ours" : "other"
    }
    const Jm = new class {
      constructor(mm) {
        this.deps = mm, this.autoRetriesLeft = 1, this.aliasFailedAt = null, this.directRttTimed = !1
      }
      hostFor(mm) {
        return (0, am.p)(mm) && this.holdsAlias() ? (0, am.h)(mm) : mm
      }
      async afterJoinFailed(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const Xm = um(mm);
        return (0, am.n)(Xm) ? await this.afterAliasJoinFailed(Xm, xm, Qm) : void 0 !== xm.gameServerUnreachable && this.checksJoinsTo(Xm) && this.settle(await this.check(Xm)) ? "reroute" : null
      }
      afterAttemptFailed(mm, xm) {
        let {
          joinFailure: Qm
        } = xm;
        this.deps.enabled && void 0 !== Qm && "refused" !== Qm.at && (0, am.p)(um(mm)) && this.deps.report("game_server_route", `direct_join_failed:${Qm.at}`, Qm.code)
      }
      async afterEarlySilence(mm, xm) {
        const Qm = um(mm),
          Xm = this.stored();
        if ((0, am.n)(Qm) && "cloudflare" === (null === Xm || void 0 === Xm ? void 0 : Xm.route) && Xm.until - this.deps.now() <= Fm && this.deps.storage.removeItem(Vm), !this.deps.enabled || !(0, am.p)(Qm)) return null;
        const Om = (0, am.h)(Qm),
          nm = this.probeHost(Om, 4e3);
        if (await this.deps.silenceSwitchOff()) return null;
        const {
          answer: gm
        } = await nm;
        return "ours" !== gm ? "none" === gm ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", xm), Dm(mm, Om))
      }
      afterCarried(mm) {
        this.deps.report("game_server_route", "early_silence_carried", mm), "cloudflare" !== this.heldRoute() && this.store({
          route: "cloudflare",
          until: this.deps.now() + Fm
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
        const xm = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(xm, mm).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(mm) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", mm)
      }
      afterAutoRetryFailed(mm) {
        if (!this.deps.enabled) return;
        if (null === mm) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: xm
        } = mm;
        void 0 === xm ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === xm.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", xm.code) : this.deps.report("game_server_route", `cf_retry_failed:${xm.at}`, xm.code)
      }
      afterMatchmade(mm) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const xm = (0, am.n)(um(mm));
        this.deps.report("game_server_route", xm ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(mm, xm, Qm) {
        const am = um(mm);
        if (!this.deps.enabled || !this.checksJoinsTo(am) || !await this.deps.seatLegs.whenSlow(xm)) return null;
        const Xm = this.deps.seatLegs.answered,
          Om = await this.check(am);
        return Qm() ? this.settle(Om) ? "blocked" : "reported" : "blocked" !== Om.outcome || xm.aborted || this.deps.seatLegs.answered !== Xm ? null : (this.settle(Om), "blocked")
      }
      afterAliasJoinLeft(mm) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", mm)
      }
      afterJoined(mm) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const xm = um(mm),
          Qm = (0, am.n)(xm);
        if (!Qm && !(0, am.p)(xm)) return;
        Qm && this.deps.report("game_server_route", "cf_join", 0);
        const Xm = Qm || this.deps.random() < .01,
          Om = this.deps.sampledPage && !this.directRttTimed;
        if (!Xm && !Om) return;
        this.directRttTimed = !0;
        const nm = Qm ? (0, am.k)(xm) : xm;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(nm, "direct", "direct_failed"), Xm && await this.reportRtt((0, am.h)(nm), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(mm, xm, Qm) {
        var am;
        let {
          gameServerUnreachable: Xm,
          joinFailure: Om
        } = xm;
        return void 0 === Om ? null : "refused" === Om.at ? (this.deps.report("game_server_route", "cf_join_refused", Om.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${Om.at}`, Om.code), null !== Qm && this.deps.report("game_server_route", "cf_failed_since_route", Qm), this.aliasFailedAt = this.deps.now(), void 0 === Xm ? null : "cloudflare" === (null === (am = this.stored()) || void 0 === am ? void 0 : am.route) && "ours" === (await this.probeHost(mm)).answer ? "cloudflare" === this.heldRoute() && bm.has(Om.at) ? "retry" : null : (this.deps.report("game_server_route", "cf_unreachable", 0), this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(mm) {
        return (0, am.p)(mm) && "direct" !== this.heldRoute()
      }
      settle(mm) {
        let {
          outcome: xm,
          cfMs: Qm
        } = mm;
        return this.deps.report("game_server_route", xm, Qm), "blocked" === xm && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(mm) {
        const xm = this.probeHost((0, am.h)(mm));
        if ("none" !== (await this.probeHost(mm)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: Qm,
          ms: Xm
        } = await xm;
        return "ours" !== Qm && "ipv6Refused" !== Qm ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(mm)).answer ? {
          outcome: "direct_reachable",
          cfMs: Xm
        } : {
          outcome: "ipv6Refused" === Qm ? "blocked_ipv6" : "blocked",
          cfMs: Xm
        }
      }
      async reportRtt(mm, xm, Qm) {
        const am = "ours" === (await this.probeHost(mm)).answer ? await this.probeHost(mm) : null;
        "ours" === (null === am || void 0 === am ? void 0 : am.answer) ? this.deps.report("game_server_rtt", xm, am.ms): this.deps.report("game_server_rtt", Qm, 0)
      }
      probeHost(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8e3;
        return this.deps.probe(`https://${mm}/version`, xm)
      }
      stored() {
        return function(mm) {
          if ("object" !== typeof mm || null === mm) return null;
          const {
            route: xm,
            until: Qm
          } = mm;
          return "cloudflare" !== xm && "direct" !== xm || "number" !== typeof Qm ? null : {
            route: xm,
            until: Qm
          }
        }(this.deps.storage.getItem(Vm))
      }
      heldRoute() {
        const mm = this.stored();
        return null !== mm && mm.until > this.deps.now() ? mm.route : null
      }
      store(mm) {
        this.deps.storage.setItem(Vm, mm)
      }
    }({
      storage: Om.f,
      silenceSwitchOff: () => (0, em.c)(Xm.m, {
        maxAgeMs: 0,
        timeoutMs: 4e3
      }),
      probe: Pm,
      report: Km.P,
      sampledPage: ym.e,
      enabled: !(0, nm.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: mm => new Promise((xm => {
        setTimeout(xm, mm)
      })),
      sleep: Ym.d,
      seatLegs: cm.i
    })
  },
  42596: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => em,
      g: () => Km,
      i: () => Fm,
      m: () => ym
    });
    var am = Qm(135),
      Xm = Qm(1108),
      Om = Qm(1197),
      nm = Qm(32);
    const gm = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Ym = "playSessionGameNameWithVariation",
      cm = "wasMatchmakePlayer";

    function Km() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i;
      (0, Om.i)(mm, gm)
    }

    function ym() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i).setItem(cm, !0)
    }

    function em() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i;
      return (0, Om.c)(mm, gm)
    }

    function Fm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nm.i;
      const Qm = (0, Om.c)(xm, gm),
        Km = function(mm) {
          const xm = mm.getItem(Ym);
          return "string" !== typeof xm ? null : xm
        }(xm),
        ym = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i).getItem(cm)
        }(xm);
      let em;
      return em = null !== Qm && null !== Km && (0, Om.e)(xm, gm) && function(mm, xm, Qm) {
          const Xm = (0, am.qb)(mm),
            Om = (0, am.qb)(xm),
            nm = (0, am.ob)(mm),
            gm = (0, am.ob)(xm);
          return !(Xm !== Om || !Qm) || Xm === Om && nm === gm
        }(Km, mm, ym) ? Qm : (0, Xm.g)(), (0, Om.k)(xm, gm, em), xm.setItem(Ym, mm),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i).removeItem(cm)
        }(xm), em
    }
  },
  42589: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => rm,
      e: () => dm
    });
    var am = Qm(127),
      Xm = Qm(123),
      Om = Qm(1010),
      nm = Qm(3944),
      gm = Qm(451),
      Ym = Qm(2444),
      cm = Qm(135),
      Km = Qm(463),
      ym = Qm(2552),
      em = Qm(1603),
      Fm = Qm(7641),
      bm = Qm(89),
      Vm = Qm(822),
      Dm = Qm(2403),
      um = Qm(765),
      Pm = Qm(42596),
      tm = Qm(32),
      Jm = Qm(1189),
      Am = Qm(2181),
      Zm = Qm(1012),
      km = Qm(42204),
      om = Qm(1747),
      Sm = Qm(7202),
      Tm = Qm(2263);

    function rm() {
      var mm, xm;
      return [...null !== (mm = navigator.languages) && void 0 !== mm ? mm : [null !== (xm = navigator.language) && void 0 !== xm ? xm : "none"], "en-gb"]
    }

    function dm(mm, xm, Qm, dm, sm) {
      const Gm = (0, am.g)(xm) ? (0, am.p)(xm) : null,
        fm = mm.isLoggedIn() && void 0 !== (0, Xm.b)(Om.l, Vm.siteUsed) ? (0, Zm.h)() : null,
        {
          review: hm
        } = (0, om.e)(),
        Um = {
          cookies: (0, Dm.getAllCookiesForGameNameWithVariation)(xm),
          isMobile: (0, bm.isMobile)(),
          isUsingCustomGameTexturePack: null !== Gm && sm(Gm),
          generalCookies: {
            joinDiscord: !!tm.f.getItem("DiscordPressed"),
            newGo: Fm.c,
            ...(0, Am.f)(mm.getMetricsCookies()),
            trafficCode: dm,
            compliance: bm.compliance,
            [nm.b]: String(!(0, Sm.b)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, bm.getBrowserName)(),
            version: (0, bm.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, bm.getPlatformType)(),
            deviceType: (0, um.c)()
          },
          isLoggedIn: mm.isLoggedIn(),
          lobbyName: Qm,
          languages: rm(),
          version: gm.c,
          siteUsed: Vm.siteUsed,
          subsiteUsed: Vm.subsiteUsed,
          playSessionId: (0, Pm.i)(xm),
          visitSessionId: (0, Jm.g)(),
          clientReason: ym.o.reason,
          budgetBasis: (0, km.j)(),
          utcOffsetMinutes: (0, Ym.i)(),
          inputClass: (0, Tm.e)(),
          ...null !== em.h && {
            diagClaim: em.h.claimId
          },
          ...null !== fm && {
            webGpuLoss: fm
          },
          ...null !== hm && {
            review: hm
          }
        };
      return null !== Gm && (0, cm.hc)(Gm) ? (Um.lobbyName = (0, am.f)(Gm, (0, am.l)(xm), Qm), {
        roomName: `classic_${Km.e}`,
        joinOptions: Um
      }) : {
        roomName: xm,
        joinOptions: Um
      }
    }
  },
  42633: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm
    });
    var am = Qm(1595);

    function Xm(mm) {
      const xm = Math.round(performance.now());
      if ("finish" === mm.step) {
        const {
          tookMs: Qm,
          ...Xm
        } = mm;
        (0, am.logClientMeasurement)("wasm_load_ahead", {
          ms: xm,
          took: Math.round(Qm)
        }, Xm)
      } else(0, am.logClientMeasurement)("wasm_load_ahead", {
        ms: xm
      }, mm)
    }
  },
  10263: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym,
      h: () => Xm,
      k: () => Om,
      n: () => nm,
      p: () => gm
    });
    const am = "cf-";

    function Xm(mm) {
      return `${am}${mm}`
    }

    function Om(mm) {
      return mm.slice(am.length)
    }

    function nm(mm) {
      return mm.startsWith(Xm("game-server-"))
    }

    function gm(mm) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(mm)
    }
    const Ym = "ipv6_unsupported"
  },
  42615: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm
    });
    var am = Qm(110);

    function Xm(mm) {
      var xm, Qm;
      return null !== (xm = null === (Qm = (0, am.j)(mm)) || void 0 === Qm ? void 0 : Qm.defaultListedVariation) && void 0 !== xm ? xm : mm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);