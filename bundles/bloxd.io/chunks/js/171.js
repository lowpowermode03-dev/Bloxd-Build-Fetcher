export const id = 171;
export const ids = [171];
export const modules = {
  10770: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      f: () => li
    });
    var ei = Ui(121);
    const Ri = "AW-16469618203",
      Wi = !(0, ei.isMobileApp)();

    function mi() {
      Wi && window.gtag("config", Ri)
    }

    function li() {
      Wi && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${Ri}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  42232: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi,
      h: () => mi,
      k: () => li
    });
    let ei = !1;
    const Ri = [];

    function Wi() {
      return ei
    }

    function mi(ii) {
      if (ei === ii) return !1;
      ei = ii;
      for (const ui of Ri) ui();
      return !0
    }

    function li(ii) {
      Ri.push(ii)
    }
  },
  42211: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li,
      f: () => mi,
      g: () => Gi
    });
    var ei = Ui(42217);
    let Ri = 0;
    const Wi = new Set;

    function mi(ii) {
      Ri++;
      const ui = (0, ei.h)(),
        Ui = () => {
          if (ui(), Ri--, 0 === Ri)
            for (const ii of [...Wi]) ii()
        };
      return ii.then(Ui, Ui), ii
    }

    function li() {
      return Ri > 0
    }

    function Gi(ii) {
      return new Promise((ui => {
        let Ui = !1;
        const ei = () => {
            Ui || (Ui = !0, clearTimeout(mi), Wi.delete(ei), setTimeout(ui, 0))
          },
          mi = setTimeout(ei, ii);
        0 !== Ri ? Wi.add(ei) : ei()
      }))
    }
  },
  42189: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi,
      d: () => Wi
    });
    const ei = 2;

    function Ri(ii) {
      var ui;
      return !0 !== (null === ii || void 0 === ii ? void 0 : ii.saveData) && !/2g$/.test(null !== (ui = null === ii || void 0 === ii ? void 0 : ii.effectiveType) && void 0 !== ui ? ui : "")
    }

    function Wi() {
      return Ri(navigator.connection)
    }

    function mi(ii) {
      return function(ii, ui, Ui) {
        return void 0 !== ii && Ri(ii) && "cellular" !== ii.type && (Ui || void 0 !== ui && ui > 0 && ui <= ei)
      }(navigator.connection, navigator.hardwareConcurrency, ii)
    }
  },
  42182: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      loadCharacterCustomisationUI: () => Ku,
      loadCharacterPreview: () => cu,
      loadGameAheadOfCode: () => yu,
      matchmakeAndPlay: () => au,
      matchmakeForAhead: () => Gu,
      setUpGame: () => ou
    });
    var ei = Ui(1515),
      Ri = Ui(433),
      Wi = Ui(22),
      mi = Ui(7513),
      li = Ui(42189),
      Gi = Ui(1004),
      Ii = Ui(2173),
      vi = Ui(6157),
      Si = Ui(6140),
      Pi = Ui(42198),
      Di = Ui(6131),
      Zi = Ui(6167);
    var Xi = Ui(121),
      Qi = Ui(45),
      zi = Ui(10660);
    const Yi = "shaderPackListingCheckedAt",
      di = 36e5;
    var si = Ui(458),
      Oi = Ui(771),
      ti = Ui(9862),
      Ti = Ui(764),
      qi = Ui(42224),
      gi = Ui(31),
      ri = Ui(1495),
      ki = Ui(2427),
      ji = Ui(2260),
      ni = Ui(2477),
      Vi = Ui(6373),
      Hi = Ui(1755),
      Ei = Ui(1771),
      fi = Ui(1996),
      Ni = Ui(1478),
      yi = Ui(42206),
      Ki = Ui(9851),
      ci = Ui(2349),
      oi = Ui(10770),
      Fi = Ui(6781),
      xi = Ui(13458),
      ai = Ui(42211),
      Ai = Ui(13466),
      Mi = Ui(914),
      bi = Ui(1746),
      Ji = Ui(13450),
      wi = Ui(1708),
      Bi = Ui(2392);
    const Li = {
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
      Ci = new Set([...Ki.e, "seat_timeout"]);

    function iu(ii, ui) {
      if (!ii.isError() || ui.direct || ui.review) return null;
      const {
        code: Ui,
        debugResult: ei
      } = ii.asError(), {
        YU: Wi,
        gameRefused: mi,
        rematch: li,
        gameServerUnreachable: Gi,
        joinFailure: Ii,
        error: vi
      } = ei;
      return !0 === Wi || !0 === mi || !0 === li ? null : Ui === Ri.i.REQUEST_TO_MATCHMAKING ? (0, Bi.e)(vi) && !ui.updateRejoin && !0 !== ei.serverWaitEnded ? "matchmake" : null : Ui !== Ri.i.CONNECT_TO_GAME_SERVER || void 0 === Ii ? null : "refused" === Ii.at ? Ii.code === Mi.d.lobbyIsFull.code && ui.quickPlay ? "place_gone" : null : void 0 !== Gi && Ci.has(Ii.at) ? "timedOut" === Gi ? "timeout" : "network" : null
    }
    const uu = {
      readFlag: () => (0, wi.l)(bi.h, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: Ki.g,
      reportFailure: Ji.h,
      reportOutcome: ki.s,
      now: () => performance.now()
    };
    async function Uu(ii, ui, Ui) {
      var ei;
      let Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : uu;
      const Wi = await ii(!1),
        mi = iu(Wi, ui);
      if (null === mi || !0 === (null === (ei = ui.matchmadeAgain) || void 0 === ei ? void 0 : ei.call(ui))) return Wi;
      Ri.reportFailure(Wi);
      const li = Ri.now();
      if (!await async function(ii, ui, Ui, ei) {
          const {
            route: Ri
          } = Ui;
          if (ui.aborted || Ui.pageHidden() || Ri.holdsAlias() || Ri.aliasFailurePending() || !Ri.hasAutoRetry()) return !1;
          let Wi = await Ui.readFlag();
          if (!1 === Wi || ui.aborted) return !1;
          if (!await Ri.waitToRetry(ui) || Ui.pageHidden()) return !1;
          if (null === Wi) {
            if (Wi = await Ui.readFlag(), ui.aborted) return !1;
            null === Wi && Ui.reportOutcome(Li[ii].unreadable, Ui.now() - ei)
          }
          return !0 === Wi && !Ui.pageHidden() && Ri.takeAutoRetry()
        }(mi, Ui, Ri, li)) return Wi;
      console.log(`Joining again after a ${mi} failure`);
      const Gi = await ii(!0);
      return Ui.aborted ? Gi.isError() ? Wi : Gi : Gi.isError() && !(0, Ji.d)(Gi.asError().debugResult) ? Gi : (Ri.reportOutcome(Gi.isError() ? Li[mi].failed : Li[mi].ok, Ri.now() - li), Gi.isError() && function(ii, ui) {
        return null !== iu(ii, {
          ...ui,
          updateRejoin: !1
        }) || !0 === ii.asError().debugResult.rematch
      }(Gi, ui) ? Wi : Gi)
    }

    function eu(ii) {
      null !== ii && Ki.g.afterAliasJoinLeft(performance.now() - ii)
    }

    function Ru() {
      return ei.c.errorWithCode("Left the game while it loaded", Ri.i.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        YU: !0
      })
    }

    function Wu(ii, ui, Ui, ei, Ri) {
      const Wi = mu(ii);
      !(0, si.C)(Wi) && (0, Fi.i)() && fi.d.getLobbyKnownPlayers(Ui, ui, Wi).then((ii => {
        !0 !== (null === ei || void 0 === ei ? void 0 : ei.aborted) && (0, Fi.j)(ii.knownPlayers, Ri)
      })).catch((ii => {
        console.warn("Couldn't read the lobby's friends and network players", ii), !0 !== (null === ei || void 0 === ei ? void 0 : ei.aborted) && (0, Fi.j)([], Ri)
      }))
    }

    function mu(ii) {
      return ii instanceof Oi.g ? ii.getLobbyName() : ii
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const lu = 1e4;

    function Gu(ii, ui, Ui, Wi) {
      let mi = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        li = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : mi,
        Gi = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Ii = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, ji.l)();
      const vi = performance.now();
      return (0, ai.f)(async function(ii, ui, Ui, Wi) {
        let mi = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          li = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Gi = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Ii = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, si.C)(ii) && !(ii instanceof Oi.g) && ii.length > Ti.N) return console.error("Invalid lobby ID:", ii), ei.c.errorWithCode("This lobby link's name is too long. Ask for a new link.", Ri.i.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let vi = (0, Fi.c)(mi);
        const Si = () => {
          (0, Fi.g)(vi) && (0, Fi.c)(li)
        };
        Gi && Wu(ii, ui, Ui, Wi, vi);
        return await fi.d.matchmakePlayer(Ui, ii, ui, (0, yi.b)(), Ii, (0, Ei.i)()).then((Ri => {
          if (!1 === Ri.succeeded) return Si(), (0, Ai.g)(Ri.failReason, Ri.retryAfterMs);
          const {
            gameServerHost: mi,
            lobbyName: li,
            gameNameWithVariation: Ii
          } = Ri, Pi = mu(ii);
          if (void 0 !== Ri.knownPlayers || (0, si.C)(Pi)) {
            var Di;
            (0, Fi.j)(null !== (Di = Ri.knownPlayers) && void 0 !== Di ? Di : [], vi)
          } else {
            ((0, Ti.kb)(Pi) !== (0, Ti.kb)(li) || !(0, Ti.z)(li) && (0, qi.c)(Ii) !== (0, qi.c)(ui)) && !0 !== (null === Wi || void 0 === Wi ? void 0 : Wi.aborted) && (0, Fi.g)(vi) ? (vi = (0, Fi.c)(), Wu(li, Ii, Ui, Wi, vi)) : !Gi && !0 !== (null === Wi || void 0 === Wi ? void 0 : Wi.aborted) && (0, Fi.g)(vi) && Wu(ii, ui, Ui, Wi, vi)
          }
          const Zi = Iu(Ki.g.hostFor(mi));
          return Zi.isError() ? (Si(), Zi.asError().forward()) : ei.c.value({
            endpoint: Zi.getValue(),
            gameNameWithVariation: Ii,
            lobbyName: li
          })
        })).catch((ii => (console.error("Bad response from the matchmaking server:", ii), Si(), (0, Ai.k)(ii))))
      }(ii, ui, Ui, Wi, li, mi, Gi, Ii).then((ii => ({
        result: ii,
        at: performance.now(),
        askedAt: vi
      }))))
    }

    function Iu(ii) {
      const ui = Ni.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(ii);
      return ui.isError() ? ei.c.errorWithCode(ui.asError().message, Ri.i.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : ei.c.value(ui.getValue())
    }
    window.leaveGame = () => {
      (0, Ei.m)("/")
    };
    var vu = Ui(2633),
      Su = Ui(476),
      Pu = Ui(42232),
      Du = Ui(7205),
      Zu = Ui(2190),
      Xu = Ui(2591);

    function Qu() {
      return !1 !== vu.e.get("canCustomiseChar")
    }
    let zu = !1;
    var Yu = Ui(7517),
      du = Ui(1521),
      su = Ui(952),
      Ou = Ui(42240),
      tu = Ui(1650),
      Tu = Ui(6837),
      qu = Ui(13439);
    let hu = !1;

    function gu() {
      return {
        joinStarted: mi.d,
        language: du.d.get().getCurrentLanguageCode()
      }
    }

    function ru() {
      return new Promise((ii => {
        (0, Yu.o)(ii)
      }))
    }

    function ku() {
      (0, mi.d)() || (0, qu.loadWasmPlayAhead)().catch((ii => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", ii)
      }))
    }

    function ju(ii) {
      (0, Tu.e)(), hu || (0, Ou.b)({
        step: "skip",
        reason: ii
      })
    }

    function nu() {
      (0, mi.d)() ? ju("join_first"): (0, qu.importClientLoad)().then((async ii => {
        if ((0, mi.d)()) return void ju("join_first");
        hu = !0, (0, tu.j)("prefetch");
        const ui = ii.startLoadAheadOfJoin(gu());
        (0, su.f)((() => {
          (0, mi.d)() || ii.probeWebgl2AheadOfJoin()
        })), await ui, (0, Tu.e)(), (0, su.f)(ku)
      }), (ii => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", ii), ju("chunk_failed")
      }))
    }
    var Vu = Ui(1153),
      Hu = Ui(1228),
      Eu = Ui(1399);

    function fu() {
      Eu.userContextManager.getCurrentUserContext().then((ii => {
        ii.markTrafficCodeWanted()
      }), (() => {}))
    }
    let Nu = null;

    function yu(ii, ui) {
      (Nu ??= (0, wi.l)(bi.H).then((ii => !0 === ii), (() => !1)), Nu).then((async Ui => {
        if (!Ui || !ui()) return;
        const ei = await (0, qu.loadWasmPlay)();
        ui() && ei.loadGameAheadOfCode(ii, ui)
      })).catch((() => {}))
    }

    function Ku() {
      return Promise.all([Ui.e(271), Ui.e(276)]).then((() => Ui(54659)))
    }

    function cu() {
      return Ui.e(271).then((() => Ui(54666)))
    }
    async function ou() {
      return await async function() {
        if ((0, Yu.d)()) {
          if ((0, li.d)()) try {
            await (0, Yu.n)("wasm loads ahead");
            const ii = await (0, qu.importClientLoad)();
            hu = !0, (0, tu.j)("prefetch"), await Promise.race([ii.startLoadAheadOfJoin(gu()), ru()]), await (0, Yu.n)("wasm previews");
            const {
              pagePreviews: ui
            } = await Promise.all([Ui.e(224), Ui.e(105), Ui.e(121), Ui.e(303), Ui.e(288), Ui.e(206), Ui.e(123), Ui.e(311), Ui.e(307), Ui.e(112), Ui.e(287), Ui.e(59), Ui.e(203), Ui.e(346), Ui.e(306), Ui.e(84)]).then((() => Ui(54698)));
            ui().prefetch((0, Yu.d)() ? Yu.n : void 0)
          } catch (ii) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", ii)
          }
          await ru()
        }
      }(), (0, qu.loadWasmPreviews)()
    }
    zu || (zu = !0, document.addEventListener("keydown", (ii => {
      ! function(ii, ui) {
        if (!Wi.c.get("isKeydownEnabled") || ii.repeat || (0, Du.b)(ii)) return;
        if ("Escape" !== ii.key && (0, Du.f)(ii.target)) return;
        const Ui = ii.code;
        "Escape" === ii.key ? (0, Zu.h)(ii) : Xu.x.OpenSettingsPage.includes(Ui) ? (0, Zu.T)(ii, Su.r.SETTINGS) : Xu.x.OpenSettings.includes(Ui) ? (0, Zu.Q)(ii) : Xu.x.OpenCharacterCustomization.includes(Ui) ? (0, Pu.e)() || (0, Zu.T)(ii, Su.r.CUSTOMISATION, ui()) : Xu.x.ShowDebugOverlay.includes(Ui) && Wi.c.set({
          showDebugOverlay: !Wi.c.get("showDebugOverlay")
        })
      }(ii, Qu)
    }))), (0, li.d)() ? (0, tu.d)((() => {
      (0, Ii.g)(nu)
    })) : ju("save_data");
    const Fu = Wi.c.get("router");
    null === Fu ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function ii(ui) {
        if ((0, Hu.g)(ui.state.location.pathname)) return fu(), void(0, qu.loadWasmPlay)().catch((() => {}));
        const Ui = ui.subscribe((ei => {
          (0, Hu.g)(ei.location.pathname) && (Ui(), fu(), (0, Vu.e)().then((() => {
            ii(ui)
          })))
        }))
      }(Fu),
      function() {
        const {
          canUseShaderPacks: ii
        } = Xi.featureFlags.settings;
        var ui, ei;
        (0, Si.g)(ii) && !(0, Si.f)(ii) && (ui = Qi.i.getItem(Yi), ei = Date.now(), "number" !== typeof ui || ei < ui || ei - ui >= di) && (0, Ii.g)((() => {
          (async function() {
            if ("landingPage" !== Wi.c.get("gameState")) return;
            const ii = await (0, zi.g)();
            if (void 0 === (null === ii || void 0 === ii ? void 0 : ii.listing)) return;
            Qi.i.setItem(Yi, Date.now());
            const {
              followListingUpdates: ui
            } = await Promise.all([Ui.e(105), Ui.e(200), Ui.e(201), Ui.e(143)]).then((() => Ui(54692)));
            await ui(ii, ii.listing) || Qi.i.removeItem(Yi)
          })().catch((ii => {
            console.error("Failed to check the shader pack listing for an update", ii)
          }))
        }))
      }(), Pi.shaderPackPage.prefetchHint() && (0, li.d)() && (0, Ii.g)((() => {
        (0, mi.d)() || (0, vi.d)() || (0, Di.shaderPackPresetTestUndecided)() || (0, Zi.shaderPackPresetV2Undecided)() || (0, Di.shaderPackPresetTestLeftHere)() || (0, Gi.d)() || ((0, Si.d)(!0), Pi.shaderPackPage.loadAhead().finally((() => {
          (0, Si.d)(!1)
        })))
      }));
    const xu = function(ii) {
      const ui = function(ii) {
        return async function(ui, Ui, Wi, mi, li, Gi, Ii) {
          let {
            retrying: vi,
            state: Si
          } = ui;
          const Pi = vi ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let Di, Zi = performance.now();
          Gi.addEventListener("abort", (() => {
            (0, Fi.c)()
          }), {
            once: !0
          });
          const {
            serverWait: Xi
          } = Si, Qi = function() {
            let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return Gu(Ui, Wi, li, Gi, ii, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ii, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, si.C)(mi)) {
            if (Gi.aborted) return Ru();
            const ii = Ui instanceof Oi.g || vi ? null : (0, xi.o)((0, xi.h)(Ui, Wi));
            let ui = await (null !== ii && void 0 !== ii ? ii : Qi(!1, vi)),
              ei = null === ii ? ui : null;
            if (null !== ii && performance.now() - ui.at > lu && !Gi.aborted) {
              const ii = await Qi(!0);
              ei = ii, ii.result.isError() && !ui.result.isError() || (ui = ii)
            }
            const Ri = await (0, Ai.m)(ui, (ii => Qi(!1, !1, !0, ii)), Xi);
            if (null === Ri) return Ru();
            Ri !== ui && (ei = Ri), null !== ei && (null === Pi || void 0 === Pi || Pi.markAnswer("own", ei)), ui = Ri;
            const mi = ui.result;
            if (Zi = ui.at, Gi.aborted || Vi.g.matchmakingEnded(mi.isError() ? null : ui.at), mi.isError()) {
              const ii = mi.asError();
              return console.log("Join room did not succeed, reason:", ii.message), ii.forward()
            }
            Di = mi.getValue(), Ki.g.afterMatchmade(Di.endpoint)
          } else {
            Vi.g.skipPlayWait(), Wu(Ui, Wi, li, Gi, (0, Fi.c)());
            const ii = Iu(mi.replace("https://", "").replace("http://", ""));
            if (ii.isError()) return ii.asError().forward();
            Di = {
              endpoint: ii.getValue(),
              gameNameWithVariation: Wi,
              lobbyName: Ui instanceof Oi.g ? Ui.getLobbyName() : Ui
            }
          }
          if (Gi.aborted) return Ru();
          console.log(`Connecting to ${Di.gameNameWithVariation} in lobby ${Di.lobbyName} on game server ${Di.endpoint}`), gi.h.dS("matchmakeAndPlayStepCompleted", {
            step: Ri.i.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, ki.j)((0, si.C)(mi) ? Pi : null), Si.loadStartMarked || (ni.c.markGameLoadStart((0, ci.f)()), Si.loadStartMarked = !0), (0, Ei.p)({
            websocketUrl: Di.endpoint,
            gameNameWithVariation: Di.gameNameWithVariation,
            lobbyName: Di.lobbyName
          }), gi.h.dS("loadingScreenState", "loadingPage:loadingGame");
          const zi = async () => {
            const ii = await async function(ii, ui, Ui) {
              const ei = await (0, Ai.m)(await ii(!1, !1), (ui => ii(!0, ui)), Ui);
              if (null === ei) return Ru();
              const Ri = ei.result;
              if (!Ri.isError() && !ui.aborted) {
                const {
                  endpoint: ii,
                  gameNameWithVariation: ui,
                  lobbyName: Ui
                } = Ri.getValue();
                (0, Ei.p)({
                  websocketUrl: ii,
                  gameNameWithVariation: ui,
                  lobbyName: Ui
                })
              }
              return Ri
            }(((ii, ui) => Qi(!1, !0, ii, ui)), Gi, Xi);
            return ii.isError() || (Di = ii.getValue(), Zi = performance.now()), ii
          }, Yi = !(0, si.C)(mi), di = ui => ii({
            place: Di,
            userContext: li,
            direct: Yi,
            matchedAt: Zi,
            rematch: zi
          }, ui), Ti = () => (0, ti.h)(new URL(Di.endpoint).hostname), qi = Ti() ? performance.now() : null, ji = Yi ? {
            result: await di(Gi),
            blockedAt: null,
            failureChecked: !1
          } : await async function(ii, ui, Ui) {
            const ei = new ri.d(Ui),
              Ri = new AbortController;
            let Wi = null,
              mi = !1,
              li = null;
            const Gi = Ki.g.checkStalledJoin(ii, Ri.signal, (() => mi)).then((ii => {
              li = ii, "blocked" === ii && (Wi = performance.now(), ei.controller.abort())
            }));
            try {
              const ii = await ui(ei.signal);
              return mi = ii.isError() && void 0 !== ii.asError().debugResult.gameServerUnreachable, Ri.abort(), mi && await Gi, {
                result: ii,
                blockedAt: Wi,
                failureChecked: "reported" === li
              }
            } finally {
              Ri.abort(), ei.unfollow()
            }
          }(Di.endpoint, di, Gi);
          let fi = null !== qi && void 0 !== qi ? qi : ji.blockedAt,
            Ni = ji.result;
          const yi = () => null === fi ? null : performance.now() - fi,
            ai = Ni.isError() && !0 === Ni.asError().debugResult.rematch,
            Mi = ai && !vi;
          let bi = null;
          if (!Ni.isError() || Yi || Gi.aborted || ai || null !== ji.blockedAt || ji.failureChecked || (bi = await Ki.g.afterJoinFailed(Di.endpoint, Ni.asError().debugResult, yi())), Ni.isError() && !Yi && ("reroute" === bi || !Gi.aborted && (Mi || null !== ji.blockedAt))) {
            if (ai || (fi ??= performance.now(), gi.h.dS("gameServerRouteSwitched")), Gi.aborted) return eu(fi), Ru();
            console.log("Matchmaking again"), Si.matchmadeAgain = !0;
            const ii = await zi();
            if (ii.isError()) return ii.asError().forward();
            if (Gi.aborted) return eu(fi), Ru();
            Ni = await di(Gi), bi = null, !Ni.isError() || Gi.aborted || ai && !Ti() || (bi = await Ki.g.afterJoinFailed(Di.endpoint, Ni.asError().debugResult, yi()))
          }
          if (Ni.isError() && "retry" === bi && !Gi.aborted && Ki.g.takeAutoRetry()) {
            if (!await Ki.g.waitToRetry(Gi)) return Ru();
            console.log("Joining through Cloudflare again"), Si.matchmadeAgain = !0;
            const ii = await zi();
            if (Gi.aborted) return Ru();
            if (ii.isError()) return Ki.g.afterAutoRetryFailed(null), Ni.asError().forward();
            if (Ni = await di(Gi), Ni.isError() && !Gi.aborted) {
              const ii = Ni.asError().debugResult;
              await Ki.g.afterJoinFailed(Di.endpoint, ii, null), Ki.g.afterAutoRetryFailed(ii)
            } else if (!Ni.isError()) {
              var Ji;
              Ki.g.afterAutoRetryJoined(null !== (Ji = yi()) && void 0 !== Ji ? Ji : 0)
            }
          }
          return Ni.isError() ? (!0 === Ni.asError().debugResult.YU && Gi.aborted && eu(fi), Ni.asError().forward()) : (Ki.g.afterJoined(Di.endpoint), gi.h.dS("joinedGame", {
            gameNameWithVariation: Di.gameNameWithVariation,
            lobbyName: Di.lobbyName
          }), (0, Hi.W)(), (0, oi.f)(), ei.c.value({
            gameNameWithVariation: Di.gameNameWithVariation,
            lobbyName: Di.lobbyName
          }))
        }
      }(ii);
      return function() {
        for (var ii = arguments.length, Ui = new Array(ii), ei = 0; ei < ii; ei++) Ui[ei] = arguments[ei];
        const [Ri, , Wi, , mi, li] = Ui, Gi = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new Ai.c(mi, (ii => {
            gi.h.dS("waitingForServer", ii)
          }))
        };
        return Uu((ii => ui({
          retrying: ii,
          state: Gi
        }, ...Ui)), {
          direct: !(0, si.C)(Wi),
          quickPlay: (0, si.C)(Ri),
          updateRejoin: li,
          review: (0, Ei.i)(),
          matchmadeAgain: () => Gi.matchmadeAgain
        }, mi)
      }
    }((async function(ii, ui) {
      let {
        place: Ui,
        userContext: Wi,
        direct: mi,
        matchedAt: li,
        rematch: Gi
      } = ii;
      const Ii = mi ? 1 / 0 : li;
      let vi;
      try {
        vi = await (0, qu.loadWasmPlay)()
      } catch (Si) {
        return console.error("The wasm client did not load:", Si), (0, Ei.p)({
          websocketUrl: null
        }), ei.c.errorWithCode(String(Si), Ri.i.CONNECT_TO_GAME_SERVER, {
          error: Si,
          severity: ui.aborted ? "low" : "medium",
          YU: ui.aborted
        })
      }
      return vi.playWasmGame({
        userContext: Wi,
        place: Ui,
        matchedAt: Ii,
        rematch: Gi
      }, ui)
    }));

    function au() {
      return (0, qu.loadWasmPlay)().catch((() => {})), xu(...arguments)
    }
  },
  9851: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => vi,
      g: () => Di
    });
    var ei = Ui(9862),
      Ri = Ui(45),
      Wi = Ui(829),
      mi = Ui(1495),
      li = Ui(2487),
      Gi = Ui(9859),
      Ii = Ui(2427);
    const vi = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      Si = "gameServerRoute";
    async function Pi(ii) {
      if (!ii.ok) {
        const ui = await ii.text().catch((() => ""));
        return 403 === ii.status && ui === ei.b ? "ipv6Refused" : "other"
      }
      const ui = await ii.json().catch((() => null));
      return "object" === typeof ui && null !== ui && Number.isFinite(ui.version) ? "ours" : "other"
    }
    const Di = new class {
      constructor(ii) {
        this.deps = ii, this.autoRetriesLeft = 1, this.aliasFailedAt = null
      }
      hostFor(ii) {
        return (0, ei.k)(ii) && this.holdsAlias() ? (0, ei.d)(ii) : ii
      }
      async afterJoinFailed(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const Ri = new URL(ii).hostname;
        return (0, ei.h)(Ri) ? await this.afterAliasJoinFailed(Ri, ui, Ui) : void 0 !== ui.gameServerUnreachable && this.checksJoinsTo(Ri) && this.settle(await this.check(Ri)) ? "reroute" : null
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
      async waitToRetry(ii) {
        const ui = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(ui, ii).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(ii) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", ii)
      }
      afterAutoRetryFailed(ii) {
        if (!this.deps.enabled) return;
        if (null === ii) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: ui
        } = ii;
        void 0 === ui ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === ui.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", ui.code) : this.deps.report("game_server_route", `cf_retry_failed:${ui.at}`, ui.code)
      }
      afterMatchmade(ii) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const ui = (0, ei.h)(new URL(ii).hostname);
        this.deps.report("game_server_route", ui ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(ii, ui, Ui) {
        const ei = new URL(ii).hostname;
        if (!this.deps.enabled || !this.checksJoinsTo(ei) || !await this.deps.seatLegs.whenSlow(ui)) return null;
        const Ri = this.deps.seatLegs.answered,
          Wi = await this.check(ei);
        return Ui() ? this.settle(Wi) ? "blocked" : "reported" : "blocked" !== Wi.outcome || ui.aborted || this.deps.seatLegs.answered !== Ri ? null : (this.settle(Wi), "blocked")
      }
      afterAliasJoinLeft(ii) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", ii)
      }
      afterJoined(ii) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const ui = new URL(ii).hostname,
          Ui = (0, ei.h)(ui);
        if (Ui) this.deps.report("game_server_route", "cf_join", 0);
        else if (!(0, ei.k)(ui) || this.deps.random() >= .01) return;
        const Ri = Ui ? (0, ei.g)(ui) : ui;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(Ri, "direct", "direct_failed"), await this.reportRtt((0, ei.d)(Ri), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(ii, ui, Ui) {
        var ei;
        let {
          gameServerUnreachable: Ri,
          joinFailure: Wi
        } = ui;
        return void 0 === Wi ? null : "refused" === Wi.at ? (this.deps.report("game_server_route", "cf_join_refused", Wi.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${Wi.at}`, Wi.code), null !== Ui && this.deps.report("game_server_route", "cf_failed_since_route", Ui), this.aliasFailedAt = this.deps.now(), void 0 === Ri ? null : "cloudflare" === (null === (ei = this.stored()) || void 0 === ei ? void 0 : ei.route) && "ours" === (await this.probeHost(ii)).answer ? "cloudflare" === this.heldRoute() && vi.has(Wi.at) ? "retry" : null : (this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(ii) {
        return (0, ei.k)(ii) && "direct" !== this.heldRoute()
      }
      settle(ii) {
        let {
          outcome: ui,
          cfMs: Ui
        } = ii;
        return this.deps.report("game_server_route", ui, Ui), "blocked" === ui && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(ii) {
        const ui = this.probeHost((0, ei.d)(ii));
        if ("none" !== (await this.probeHost(ii)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: Ui,
          ms: Ri
        } = await ui;
        return "ours" !== Ui && "ipv6Refused" !== Ui ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(ii)).answer ? {
          outcome: "direct_reachable",
          cfMs: Ri
        } : {
          outcome: "ipv6Refused" === Ui ? "blocked_ipv6" : "blocked",
          cfMs: Ri
        }
      }
      async reportRtt(ii, ui, Ui) {
        const ei = "ours" === (await this.probeHost(ii)).answer ? await this.probeHost(ii) : null;
        "ours" === (null === ei || void 0 === ei ? void 0 : ei.answer) ? this.deps.report("game_server_rtt", ui, ei.ms): this.deps.report("game_server_rtt", Ui, 0)
      }
      probeHost(ii) {
        return this.deps.probe(`https://${ii}/version`, 8e3)
      }
      stored() {
        return function(ii) {
          if ("object" !== typeof ii || null === ii) return null;
          const {
            route: ui,
            until: Ui
          } = ii;
          return "cloudflare" !== ui && "direct" !== ui || "number" !== typeof Ui ? null : {
            route: ui,
            until: Ui
          }
        }(this.deps.storage.getItem(Si))
      }
      heldRoute() {
        const ii = this.stored();
        return null !== ii && ii.until > this.deps.now() ? ii.route : null
      }
      store(ii) {
        this.deps.storage.setItem(Si, ii)
      }
    }({
      storage: Ri.i,
      probe: async function(ii, ui) {
        const Ui = performance.now(),
          ei = await (0, mi.l)(ii, {
            cache: "no-store"
          }, ui, (async ii => {
            const ui = Math.round(performance.now() - Ui);
            return {
              answer: await Pi(ii),
              ms: ui
            }
          }));
        return null !== ei && void 0 !== ei ? ei : {
          answer: "none",
          ms: 0
        }
      },
      report: Ii.O,
      enabled: !(0, Wi.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: ii => new Promise((ui => {
        setTimeout(ui, ii)
      })),
      sleep: li.c,
      seatLegs: Gi.j
    })
  },
  42208: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Pi,
      e: () => vi,
      i: () => Di,
      l: () => Si
    });
    var ei = Ui(171),
      Ri = Ui(1125),
      Wi = Ui(1200),
      mi = Ui(45);
    const li = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Gi = "playSessionGameNameWithVariation",
      Ii = "wasMatchmakePlayer";

    function vi() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l;
      (0, Wi.i)(ii, li)
    }

    function Si() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l).setItem(Ii, !0)
    }

    function Pi() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l;
      return (0, Wi.e)(ii, li)
    }

    function Di(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mi.l;
      const Ui = (0, Wi.e)(ui, li),
        vi = function(ii) {
          const ui = ii.getItem(Gi);
          return "string" !== typeof ui ? null : ui
        }(ui),
        Si = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l).getItem(Ii)
        }(ui);
      let Pi;
      return Pi = null !== Ui && null !== vi && (0, Wi.h)(ui, li) && function(ii, ui, Ui) {
          const Ri = (0, ei.Lb)(ii),
            Wi = (0, ei.Lb)(ui),
            mi = (0, ei.Fb)(ii),
            li = (0, ei.Fb)(ui);
          return !(Ri !== Wi || !Ui) || Ri === Wi && mi === li
        }(vi, ii, Si) ? Ui : (0, Ri.d)(), (0, Wi.j)(ui, li, Pi), ui.setItem(Gi, ii),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l).removeItem(Ii)
        }(ui), Pi
    }
  },
  42206: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ki,
      e: () => ji
    });
    var ei = Ui(162),
      Ri = Ui(159),
      Wi = Ui(1026),
      mi = Ui(5934),
      li = Ui(467),
      Gi = Ui(3957),
      Ii = Ui(171),
      vi = Ui(489),
      Si = Ui(2456),
      Pi = Ui(1616),
      Di = Ui(7281),
      Zi = Ui(121),
      Xi = Ui(829),
      Qi = Ui(2365),
      zi = Ui(785),
      Yi = Ui(42208),
      di = Ui(45),
      si = Ui(1198),
      Oi = Ui(2205),
      ti = Ui(1030),
      Ti = Ui(41820),
      qi = Ui(1771),
      gi = Ui(39181),
      ri = Ui(2268);

    function ki() {
      var ii, ui;
      return [...null !== (ii = navigator.languages) && void 0 !== ii ? ii : [null !== (ui = navigator.language) && void 0 !== ui ? ui : "none"], "En-GB"]
    }

    function ji(ii, ui, Ui, ji, ni) {
      const Vi = (0, ei.j)(ui) ? (0, ei.t)(ui) : null,
        Hi = ii.isLoggedIn() && void 0 !== (0, Ri.e)(Wi.p, Xi.siteUsed) ? (0, ti.h)() : null,
        {
          review: Ei
        } = (0, qi.b)(),
        fi = {
          cookies: (0, Qi.getAllCookiesForGameNameWithVariation)(ui),
          isMobile: (0, Zi.isMobile)(),
          isUsingCustomGameTexturePack: null !== Vi && ni(Vi),
          generalCookies: {
            joinDiscord: !!di.i.getItem("DiscordPressed"),
            newGo: Di.c,
            ...(0, Oi.g)(ii.getMetricsCookies()),
            trafficCode: ji,
            compliance: Zi.compliance,
            [mi.e]: String(!(0, gi.e)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Zi.getBrowserName)(),
            version: (0, Zi.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Zi.getPlatformType)(),
            deviceType: (0, zi.d)()
          },
          isLoggedIn: ii.isLoggedIn(),
          lobbyName: Ui,
          languages: ki(),
          version: li.b,
          siteUsed: Xi.siteUsed,
          subsiteUsed: Xi.subsiteUsed,
          playSessionId: (0, Yi.i)(ui),
          visitSessionId: (0, si.getVisitSessionId)(),
          clientReason: Si.r.reason,
          budgetBasis: (0, Ti.k)(),
          utcOffsetMinutes: (0, Gi.j)(),
          inputClass: (0, ri.b)(),
          ...null !== Pi.l && {
            diagClaim: Pi.l.claimId
          },
          ...null !== Hi && {
            webGpuLoss: Hi
          },
          ...null !== Ei && {
            review: Ei
          }
        };
      return null !== Vi && (0, Ii.zc)(Vi) ? (fi.lobbyName = (0, ei.i)(Vi, (0, ei.r)(ui), Ui), {
        roomName: `classic_${vi.g}`,
        joinOptions: fi
      }) : {
        roomName: ui,
        joinOptions: fi
      }
    }
  },
  42240: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    var ei = Ui(1612);

    function Ri(ii) {
      const ui = Math.round(performance.now());
      if ("finish" === ii.step) {
        const {
          tookMs: Ui,
          ...Ri
        } = ii;
        (0, ei.logClientMeasurement)("wasm_load_ahead", {
          ms: ui,
          took: Math.round(Ui)
        }, Ri)
      } else(0, ei.logClientMeasurement)("wasm_load_ahead", {
        ms: ui
      }, ii)
    }
  },
  9862: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi,
      d: () => Ri,
      g: () => Wi,
      h: () => mi,
      k: () => li
    });
    const ei = "cf-";

    function Ri(ii) {
      return `${ei}${ii}`
    }

    function Wi(ii) {
      return ii.slice(ei.length)
    }

    function mi(ii) {
      return ii.startsWith(Ri("game-server-"))
    }

    function li(ii) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(ii)
    }
    const Gi = "ipv6_unsupported"
  },
  42224: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ri
    });
    var ei = Ui(143);

    function Ri(ii) {
      var ui, Ui;
      return null !== (ui = null === (Ui = (0, ei.t)(ii)) || void 0 === Ui ? void 0 : Ui.defaultListedVariation) && void 0 !== ui ? ui : ii
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);