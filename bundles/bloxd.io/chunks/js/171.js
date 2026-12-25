export const id = 171;
export const ids = [171];
export const modules = {
  10751: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt,
      e: () => Lt
    });
    var kt = Bt(112);
    const St = "AW-16469618203",
      Nt = !(0, kt.isMobileApp)();

    function gt() {
      Nt && window.gtag("config", St)
    }

    function Lt() {
      Nt && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${St}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  42306: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      g: () => gt,
      h: () => Lt
    });
    let kt = !1;
    const St = [];

    function Nt() {
      return kt
    }

    function gt(tt) {
      if (kt === tt) return !1;
      kt = tt;
      for (const rt of St) rt();
      return !0
    }

    function Lt(tt) {
      St.push(tt)
    }
  },
  42297: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt,
      h: () => gt,
      l: () => Yt
    });
    var kt = Bt(42299);
    let St = 0;
    const Nt = new Set;

    function gt(tt) {
      St++;
      const rt = (0, kt.f)(),
        Bt = () => {
          if (rt(), St--, 0 === St)
            for (const tt of [...Nt]) tt()
        };
      return tt.then(Bt, Bt), tt
    }

    function Lt() {
      return St > 0
    }

    function Yt(tt) {
      return new Promise((rt => {
        let Bt = !1;
        const kt = () => {
            Bt || (Bt = !0, clearTimeout(gt), Nt.delete(kt), setTimeout(rt, 0))
          },
          gt = setTimeout(kt, tt);
        0 !== St ? Nt.add(kt) : kt()
      }))
    }
  },
  42275: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      f: () => Nt
    });
    const kt = 2;

    function St(tt) {
      var rt;
      return !0 !== (null === tt || void 0 === tt ? void 0 : tt.saveData) && !/2g$/.test(null !== (rt = null === tt || void 0 === tt ? void 0 : tt.effectiveType) && void 0 !== rt ? rt : "")
    }

    function Nt() {
      return St(navigator.connection)
    }

    function gt(tt) {
      return function(tt, rt, Bt) {
        return void 0 !== tt && St(tt) && "cellular" !== tt.type && (Bt || void 0 !== rt && rt > 0 && rt <= kt)
      }(navigator.connection, navigator.hardwareConcurrency, tt)
    }
  },
  42269: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      loadCharacterCustomisationUI: () => Vr,
      loadCharacterPreview: () => Tr,
      loadGameAheadOfCode: () => Cr,
      matchmakeAndPlay: () => qr,
      matchmakeForAhead: () => Lr,
      setUpGame: () => ur
    });
    var kt = Bt(1501),
      St = Bt(459),
      Nt = Bt(13),
      gt = Bt(7400),
      Lt = Bt(42275),
      Yt = Bt(992),
      Dt = Bt(2115),
      dt = Bt(6014),
      xt = Bt(6002),
      nt = Bt(42281),
      Ut = Bt(5990),
      Mt = Bt(6027);
    var it = Bt(112),
      Wt = Bt(31),
      ft = Bt(10657);
    const Kt = "shaderPackListingCheckedAt",
      Zt = 36e5;
    var Xt = Bt(467),
      Qt = Bt(782),
      wt = Bt(9865),
      ht = Bt(778),
      Ot = Bt(42302),
      jt = Bt(19),
      Pt = Bt(1487),
      ct = Bt(2385),
      bt = Bt(2211),
      mt = Bt(2436),
      yt = Bt(6194),
      Ft = Bt(1745),
      pt = Bt(1759),
      st = Bt(1960),
      Ct = Bt(1465),
      Vt = Bt(42283),
      Tt = Bt(9852),
      ut = Bt(2304),
      Jt = Bt(10751),
      At = Bt(6598),
      qt = Bt(13377),
      zt = Bt(42297),
      lt = Bt(13381),
      ot = Bt(931),
      et = Bt(1739),
      Ht = Bt(13372),
      vt = Bt(1704),
      It = Bt(2358);
    const Gt = {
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
      Rt = new Set([...Tt.b, "seat_timeout"]);

    function Et(tt, rt) {
      if (!tt.isError() || rt.direct || rt.review) return null;
      const {
        code: Bt,
        debugResult: kt
      } = tt.asError(), {
        PB: Nt,
        gameRefused: gt,
        rematch: Lt,
        gameServerUnreachable: Yt,
        joinFailure: Dt,
        error: dt
      } = kt;
      return !0 === Nt || !0 === gt || !0 === Lt ? null : Bt === St.n.REQUEST_TO_MATCHMAKING ? (0, It.d)(dt) && !rt.updateRejoin && !0 !== kt.serverWaitEnded ? "matchmake" : null : Bt !== St.n.CONNECT_TO_GAME_SERVER || void 0 === Dt ? null : "refused" === Dt.at ? Dt.code === ot.e.lobbyIsFull.code && rt.quickPlay ? "place_gone" : null : void 0 !== Yt && Rt.has(Dt.at) ? "timedOut" === Yt ? "timeout" : "network" : null
    }
    const tr = {
      readFlag: () => (0, vt.o)(et.e, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: Tt.c,
      reportFailure: Ht.g,
      reportOutcome: ct.t,
      now: () => performance.now()
    };
    async function rr(tt, rt, Bt) {
      var kt;
      let St = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tr;
      const Nt = await tt(!1),
        gt = Et(Nt, rt);
      if (null === gt || !0 === (null === (kt = rt.matchmadeAgain) || void 0 === kt ? void 0 : kt.call(rt))) return Nt;
      St.reportFailure(Nt);
      const Lt = St.now();
      if (!await async function(tt, rt, Bt, kt) {
          const {
            route: St
          } = Bt;
          if (rt.aborted || Bt.pageHidden() || St.holdsAlias() || St.aliasFailurePending() || !St.hasAutoRetry()) return !1;
          let Nt = await Bt.readFlag();
          if (!1 === Nt || rt.aborted) return !1;
          if (!await St.waitToRetry(rt) || Bt.pageHidden()) return !1;
          if (null === Nt) {
            if (Nt = await Bt.readFlag(), rt.aborted) return !1;
            null === Nt && Bt.reportOutcome(Gt[tt].unreadable, Bt.now() - kt)
          }
          return !0 === Nt && !Bt.pageHidden() && St.takeAutoRetry()
        }(gt, Bt, St, Lt)) return Nt;
      console.log(`Joining again after a ${gt} failure`);
      const Yt = await tt(!0);
      return Bt.aborted ? Yt.isError() ? Nt : Yt : Yt.isError() && !(0, Ht.d)(Yt.asError().debugResult) ? Yt : (St.reportOutcome(Yt.isError() ? Gt[gt].failed : Gt[gt].ok, St.now() - Lt), Yt.isError() && function(tt, rt) {
        return null !== Et(tt, {
          ...rt,
          updateRejoin: !1
        }) || !0 === tt.asError().debugResult.rematch
      }(Yt, rt) ? Nt : Yt)
    }

    function Br(tt) {
      null !== tt && Tt.c.afterAliasJoinLeft(performance.now() - tt)
    }

    function kr() {
      return kt.b.errorWithCode("Left the game while it loaded", St.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        PB: !0
      })
    }

    function Sr(tt, rt, Bt, kt, St) {
      const Nt = Nr(tt);
      !(0, Xt.D)(Nt) && (0, At.e)() && st.e.getLobbyKnownPlayers(Bt, rt, Nt).then((tt => {
        !0 !== (null === kt || void 0 === kt ? void 0 : kt.aborted) && (0, At.g)(tt.knownPlayers, St)
      })).catch((tt => {
        console.warn("Couldn't read the lobby's friends and network players", tt), !0 !== (null === kt || void 0 === kt ? void 0 : kt.aborted) && (0, At.g)([], St)
      }))
    }

    function Nr(tt) {
      return tt instanceof Qt.g ? tt.getLobbyName() : tt
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const gr = 1e4;

    function Lr(tt, rt, Bt, Nt) {
      let gt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Lt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : gt,
        Yt = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Dt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, bt.i)();
      const dt = performance.now();
      return (0, zt.h)(async function(tt, rt, Bt, Nt) {
        let gt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Lt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Yt = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Dt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, Xt.D)(tt) && !(tt instanceof Qt.g) && tt.length > ht.H) return console.error("Invalid lobby ID:", tt), kt.b.errorWithCode("This lobby link's name is too long. Ask for a new link.", St.n.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let dt = (0, At.b)(gt);
        const xt = () => {
          (0, At.c)(dt) && (0, At.b)(Lt)
        };
        Yt && Sr(tt, rt, Bt, Nt, dt);
        return await st.e.matchmakePlayer(Bt, tt, rt, (0, Vt.d)(), Dt, (0, pt.i)()).then((St => {
          if (!1 === St.succeeded) return xt(), (0, lt.f)(St.failReason, St.retryAfterMs);
          const {
            gameServerHost: gt,
            lobbyName: Lt,
            gameNameWithVariation: Dt
          } = St, nt = Nr(tt);
          if (void 0 !== St.knownPlayers || (0, Xt.D)(nt)) {
            var Ut;
            (0, At.g)(null !== (Ut = St.knownPlayers) && void 0 !== Ut ? Ut : [], dt)
          } else {
            ((0, ht.nb)(nt) !== (0, ht.nb)(Lt) || !(0, ht.x)(Lt) && (0, Ot.e)(Dt) !== (0, Ot.e)(rt)) && !0 !== (null === Nt || void 0 === Nt ? void 0 : Nt.aborted) && (0, At.c)(dt) ? (dt = (0, At.b)(), Sr(Lt, Dt, Bt, Nt, dt)) : !Yt && !0 !== (null === Nt || void 0 === Nt ? void 0 : Nt.aborted) && (0, At.c)(dt) && Sr(tt, rt, Bt, Nt, dt)
          }
          const Mt = Yr(Tt.c.hostFor(gt));
          return Mt.isError() ? (xt(), Mt.asError().forward()) : kt.b.value({
            endpoint: Mt.getValue(),
            gameNameWithVariation: Dt,
            lobbyName: Lt
          })
        })).catch((tt => (console.error("Bad response from the matchmaking server:", tt), xt(), (0, lt.i)(tt))))
      }(tt, rt, Bt, Nt, Lt, gt, Yt, Dt).then((tt => ({
        result: tt,
        at: performance.now(),
        askedAt: dt
      }))))
    }

    function Yr(tt) {
      const rt = Ct.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(tt);
      return rt.isError() ? kt.b.errorWithCode(rt.asError().message, St.n.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : kt.b.value(rt.getValue())
    }
    window.leaveGame = () => {
      (0, pt.m)("/")
    };
    var Dr = Bt(2600),
      dr = Bt(471),
      xr = Bt(42306),
      nr = Bt(7030),
      Ur = Bt(2127),
      Mr = Bt(2542);

    function ir() {
      return !1 !== Dr.c.get("canCustomiseChar")
    }
    let Wr = !1;
    var fr = Bt(7402),
      Kr = Bt(1503),
      Zr = Bt(956),
      Xr = Bt(42315),
      Qr = Bt(1645),
      wr = Bt(6641),
      hr = Bt(13360);
    let Or = !1;

    function jr() {
      return {
        joinStarted: gt.c,
        language: Kr.d.get().getCurrentLanguageCode()
      }
    }

    function Pr() {
      return new Promise((tt => {
        (0, fr.v)(tt)
      }))
    }

    function cr() {
      (0, gt.c)() || (0, hr.loadWasmPlayAhead)().catch((tt => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", tt)
      }))
    }

    function br(tt) {
      (0, wr.d)(), Or || (0, Xr.d)({
        step: "skip",
        reason: tt
      })
    }

    function mr() {
      (0, gt.c)() ? br("join_first"): (0, hr.importClientLoad)().then((async tt => {
        if ((0, gt.c)()) return void br("join_first");
        Or = !0, (0, Qr.p)("prefetch");
        const rt = tt.startLoadAheadOfJoin(jr());
        (0, Zr.c)((() => {
          (0, gt.c)() || tt.probeWebgl2AheadOfJoin()
        })), await rt, (0, wr.d)(), (0, Zr.c)(cr)
      }), (tt => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", tt), br("chunk_failed")
      }))
    }
    var yr = Bt(1120),
      Fr = Bt(1234),
      pr = Bt(1375);

    function ar() {
      pr.userContextManager.getCurrentUserContext().then((tt => {
        tt.markTrafficCodeWanted()
      }), (() => {}))
    }
    let sr = null;

    function Cr(tt, rt) {
      (sr ??= (0, vt.o)(et.z).then((tt => !0 === tt), (() => !1)), sr).then((async Bt => {
        if (!Bt || !rt()) return;
        const kt = await (0, hr.loadWasmPlay)();
        rt() && kt.loadGameAheadOfCode(tt, rt)
      })).catch((() => {}))
    }

    function Vr() {
      return Promise.all([Bt.e(271), Bt.e(276)]).then((() => Bt(54515)))
    }

    function Tr() {
      return Bt.e(271).then((() => Bt(54522)))
    }
    async function ur() {
      return await async function() {
        if ((0, fr.f)()) {
          if ((0, Lt.f)()) try {
            await (0, fr.u)("wasm loads ahead");
            const tt = await (0, hr.importClientLoad)();
            Or = !0, (0, Qr.p)("prefetch"), await Promise.race([tt.startLoadAheadOfJoin(jr()), Pr()]), await (0, fr.u)("wasm previews");
            const {
              pagePreviews: rt
            } = await Promise.all([Bt.e(224), Bt.e(105), Bt.e(121), Bt.e(303), Bt.e(288), Bt.e(206), Bt.e(123), Bt.e(311), Bt.e(307), Bt.e(112), Bt.e(287), Bt.e(59), Bt.e(203), Bt.e(346), Bt.e(306), Bt.e(84)]).then((() => Bt(54549)));
            rt().prefetch((0, fr.f)() ? fr.u : void 0)
          } catch (tt) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", tt)
          }
          await Pr()
        }
      }(), (0, hr.loadWasmPreviews)()
    }
    Wr || (Wr = !0, document.addEventListener("keydown", (tt => {
      ! function(tt, rt) {
        if (!Nt.e.get("isKeydownEnabled") || tt.repeat || (0, nr.c)(tt)) return;
        if ("Escape" !== tt.key && (0, nr.f)(tt.target)) return;
        const Bt = tt.code;
        "Escape" === tt.key ? (0, Ur.h)(tt) : Mr.t.OpenSettingsPage.includes(Bt) ? (0, Ur.O)(tt, dr.j.SETTINGS) : Mr.t.OpenSettings.includes(Bt) ? (0, Ur.K)(tt) : Mr.t.OpenCharacterCustomization.includes(Bt) ? (0, xr.c)() || (0, Ur.O)(tt, dr.j.CUSTOMISATION, rt()) : Mr.t.ShowDebugOverlay.includes(Bt) && Nt.e.set({
          showDebugOverlay: !Nt.e.get("showDebugOverlay")
        })
      }(tt, ir)
    }))), (0, Lt.f)() ? (0, Qr.f)((() => {
      (0, Dt.f)(mr)
    })) : br("save_data");
    const Jr = Nt.e.get("router");
    null === Jr ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function tt(rt) {
        if ((0, Fr.d)(rt.state.location.pathname)) return ar(), void(0, hr.loadWasmPlay)().catch((() => {}));
        const Bt = rt.subscribe((kt => {
          (0, Fr.d)(kt.location.pathname) && (Bt(), ar(), (0, yr.g)().then((() => {
            tt(rt)
          })))
        }))
      }(Jr),
      function() {
        const {
          canUseShaderPacks: tt
        } = it.featureFlags.settings;
        var rt, kt;
        (0, xt.o)(tt) && !(0, xt.m)(tt) && (rt = Wt.i.getItem(Kt), kt = Date.now(), "number" !== typeof rt || kt < rt || kt - rt >= Zt) && (0, Dt.f)((() => {
          (async function() {
            if ("landingPage" !== Nt.e.get("gameState")) return;
            const tt = await (0, ft.g)();
            if (void 0 === (null === tt || void 0 === tt ? void 0 : tt.listing)) return;
            Wt.i.setItem(Kt, Date.now());
            const {
              followListingUpdates: rt
            } = await Promise.all([Bt.e(105), Bt.e(200), Bt.e(201), Bt.e(143)]).then((() => Bt(54544)));
            await rt(tt, tt.listing) || Wt.i.removeItem(Kt)
          })().catch((tt => {
            console.error("Failed to check the shader pack listing for an update", tt)
          }))
        }))
      }(), nt.shaderPackPage.prefetchHint() && (0, Lt.f)() && (0, Dt.f)((() => {
        (0, gt.c)() || (0, dt.b)() || (0, Ut.shaderPackPresetTestUndecided)() || (0, Mt.shaderPackPresetV2Undecided)() || (0, Ut.shaderPackPresetTestLeftHere)() || (0, Yt.d)() || ((0, xt.e)(!0), nt.shaderPackPage.loadAhead().finally((() => {
          (0, xt.e)(!1)
        })))
      }));
    const Ar = function(tt) {
      const rt = function(tt) {
        return async function(rt, Bt, Nt, gt, Lt, Yt, Dt) {
          let {
            retrying: dt,
            state: xt
          } = rt;
          const nt = dt ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let Ut, Mt = performance.now();
          Yt.addEventListener("abort", (() => {
            (0, At.b)()
          }), {
            once: !0
          });
          const {
            serverWait: it
          } = xt, Wt = function() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return Lr(Bt, Nt, Lt, Yt, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, Xt.D)(gt)) {
            if (Yt.aborted) return kr();
            const tt = Bt instanceof Qt.g || dt ? null : (0, qt.n)((0, qt.h)(Bt, Nt));
            let rt = await (null !== tt && void 0 !== tt ? tt : Wt(!1, dt)),
              kt = null === tt ? rt : null;
            if (null !== tt && performance.now() - rt.at > gr && !Yt.aborted) {
              const tt = await Wt(!0);
              kt = tt, tt.result.isError() && !rt.result.isError() || (rt = tt)
            }
            const St = await (0, lt.p)(rt, (tt => Wt(!1, !1, !0, tt)), it);
            if (null === St) return kr();
            St !== rt && (kt = St), null !== kt && (null === nt || void 0 === nt || nt.markAnswer("own", kt)), rt = St;
            const gt = rt.result;
            if (Mt = rt.at, Yt.aborted || yt.e.matchmakingEnded(gt.isError() ? null : rt.at), gt.isError()) {
              const tt = gt.asError();
              return console.log("Join room did not succeed, reason:", tt.message), tt.forward()
            }
            Ut = gt.getValue(), Tt.c.afterMatchmade(Ut.endpoint)
          } else {
            yt.e.skipPlayWait(), Sr(Bt, Nt, Lt, Yt, (0, At.b)());
            const tt = Yr(gt.replace("https://", "").replace("http://", ""));
            if (tt.isError()) return tt.asError().forward();
            Ut = {
              endpoint: tt.getValue(),
              gameNameWithVariation: Nt,
              lobbyName: Bt instanceof Qt.g ? Bt.getLobbyName() : Bt
            }
          }
          if (Yt.aborted) return kr();
          console.log(`Connecting to ${Ut.gameNameWithVariation} in lobby ${Ut.lobbyName} on game server ${Ut.endpoint}`), jt.g.Fx("matchmakeAndPlayStepCompleted", {
            step: St.n.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, ct.l)((0, Xt.D)(gt) ? nt : null), xt.loadStartMarked || (mt.c.markGameLoadStart((0, ut.e)()), xt.loadStartMarked = !0), (0, pt.p)({
            websocketUrl: Ut.endpoint,
            gameNameWithVariation: Ut.gameNameWithVariation,
            lobbyName: Ut.lobbyName
          }), jt.g.Fx("loadingScreenState", "loadingPage:loadingGame");
          const ft = async () => {
            const tt = await async function(tt, rt, Bt) {
              const kt = await (0, lt.p)(await tt(!1, !1), (rt => tt(!0, rt)), Bt);
              if (null === kt) return kr();
              const St = kt.result;
              if (!St.isError() && !rt.aborted) {
                const {
                  endpoint: tt,
                  gameNameWithVariation: rt,
                  lobbyName: Bt
                } = St.getValue();
                (0, pt.p)({
                  websocketUrl: tt,
                  gameNameWithVariation: rt,
                  lobbyName: Bt
                })
              }
              return St
            }(((tt, rt) => Wt(!1, !0, tt, rt)), Yt, it);
            return tt.isError() || (Ut = tt.getValue(), Mt = performance.now()), tt
          }, Kt = !(0, Xt.D)(gt), Zt = rt => tt({
            place: Ut,
            userContext: Lt,
            direct: Kt,
            matchedAt: Mt,
            rematch: ft
          }, rt), ht = () => (0, wt.l)(new URL(Ut.endpoint).hostname), Ot = ht() ? performance.now() : null, bt = Kt ? {
            result: await Zt(Yt),
            blockedAt: null,
            failureChecked: !1
          } : await async function(tt, rt, Bt) {
            const kt = new Pt.e(Bt),
              St = new AbortController;
            let Nt = null,
              gt = !1,
              Lt = null;
            const Yt = Tt.c.checkStalledJoin(tt, St.signal, (() => gt)).then((tt => {
              Lt = tt, "blocked" === tt && (Nt = performance.now(), kt.controller.abort())
            }));
            try {
              const tt = await rt(kt.signal);
              return gt = tt.isError() && void 0 !== tt.asError().debugResult.gameServerUnreachable, St.abort(), gt && await Yt, {
                result: tt,
                blockedAt: Nt,
                failureChecked: "reported" === Lt
              }
            } finally {
              St.abort(), kt.unfollow()
            }
          }(Ut.endpoint, Zt, Yt);
          let st = null !== Ot && void 0 !== Ot ? Ot : bt.blockedAt,
            Ct = bt.result;
          const Vt = () => null === st ? null : performance.now() - st,
            zt = Ct.isError() && !0 === Ct.asError().debugResult.rematch,
            ot = zt && !dt;
          let et = null;
          if (!Ct.isError() || Kt || Yt.aborted || zt || null !== bt.blockedAt || bt.failureChecked || (et = await Tt.c.afterJoinFailed(Ut.endpoint, Ct.asError().debugResult, Vt())), Ct.isError() && !Kt && ("reroute" === et || !Yt.aborted && (ot || null !== bt.blockedAt))) {
            if (zt || (st ??= performance.now(), jt.g.Fx("gameServerRouteSwitched")), Yt.aborted) return Br(st), kr();
            console.log("Matchmaking again"), xt.matchmadeAgain = !0;
            const tt = await ft();
            if (tt.isError()) return tt.asError().forward();
            if (Yt.aborted) return Br(st), kr();
            Ct = await Zt(Yt), et = null, !Ct.isError() || Yt.aborted || zt && !ht() || (et = await Tt.c.afterJoinFailed(Ut.endpoint, Ct.asError().debugResult, Vt()))
          }
          if (Ct.isError() && "retry" === et && !Yt.aborted && Tt.c.takeAutoRetry()) {
            if (!await Tt.c.waitToRetry(Yt)) return kr();
            console.log("Joining through Cloudflare again"), xt.matchmadeAgain = !0;
            const tt = await ft();
            if (Yt.aborted) return kr();
            if (tt.isError()) return Tt.c.afterAutoRetryFailed(null), Ct.asError().forward();
            if (Ct = await Zt(Yt), Ct.isError() && !Yt.aborted) {
              const tt = Ct.asError().debugResult;
              await Tt.c.afterJoinFailed(Ut.endpoint, tt, null), Tt.c.afterAutoRetryFailed(tt)
            } else if (!Ct.isError()) {
              var Ht;
              Tt.c.afterAutoRetryJoined(null !== (Ht = Vt()) && void 0 !== Ht ? Ht : 0)
            }
          }
          return Ct.isError() ? (!0 === Ct.asError().debugResult.PB && Yt.aborted && Br(st), Ct.asError().forward()) : (Tt.c.afterJoined(Ut.endpoint), jt.g.Fx("joinedGame", {
            gameNameWithVariation: Ut.gameNameWithVariation,
            lobbyName: Ut.lobbyName
          }), (0, Ft.$)(), (0, Jt.e)(), kt.b.value({
            gameNameWithVariation: Ut.gameNameWithVariation,
            lobbyName: Ut.lobbyName
          }))
        }
      }(tt);
      return function() {
        for (var tt = arguments.length, Bt = new Array(tt), kt = 0; kt < tt; kt++) Bt[kt] = arguments[kt];
        const [St, , Nt, , gt, Lt] = Bt, Yt = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new lt.c(gt, (tt => {
            jt.g.Fx("waitingForServer", tt)
          }))
        };
        return rr((tt => rt({
          retrying: tt,
          state: Yt
        }, ...Bt)), {
          direct: !(0, Xt.D)(Nt),
          quickPlay: (0, Xt.D)(St),
          updateRejoin: Lt,
          review: (0, pt.i)(),
          matchmadeAgain: () => Yt.matchmadeAgain
        }, gt)
      }
    }((async function(tt, rt) {
      let {
        place: Bt,
        userContext: Nt,
        direct: gt,
        matchedAt: Lt,
        rematch: Yt
      } = tt;
      const Dt = gt ? 1 / 0 : Lt;
      let dt;
      try {
        dt = await (0, hr.loadWasmPlay)()
      } catch (xt) {
        return console.error("The wasm client did not load:", xt), (0, pt.p)({
          websocketUrl: null
        }), kt.b.errorWithCode(String(xt), St.n.CONNECT_TO_GAME_SERVER, {
          error: xt,
          severity: rt.aborted ? "low" : "medium",
          PB: rt.aborted
        })
      }
      return dt.playWasmGame({
        userContext: Nt,
        place: Bt,
        matchedAt: Dt,
        rematch: Yt
      }, rt)
    }));

    function qr() {
      return (0, hr.loadWasmPlay)().catch((() => {})), Ar(...arguments)
    }
  },
  9852: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt,
      c: () => Ut
    });
    var kt = Bt(9865),
      St = Bt(31),
      Nt = Bt(855),
      gt = Bt(1487),
      Lt = Bt(2447),
      Yt = Bt(9859),
      Dt = Bt(2385);
    const dt = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      xt = "gameServerRoute";
    async function nt(tt) {
      if (!tt.ok) {
        const rt = await tt.text().catch((() => ""));
        return 403 === tt.status && rt === kt.c ? "ipv6Refused" : "other"
      }
      const rt = await tt.json().catch((() => null));
      return "object" === typeof rt && null !== rt && Number.isFinite(rt.version) ? "ours" : "other"
    }
    const Ut = new class {
      constructor(tt) {
        this.deps = tt, this.autoRetriesLeft = 1, this.aliasFailedAt = null
      }
      hostFor(tt) {
        return (0, kt.n)(tt) && this.holdsAlias() ? (0, kt.f)(tt) : tt
      }
      async afterJoinFailed(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const St = new URL(tt).hostname;
        return (0, kt.l)(St) ? await this.afterAliasJoinFailed(St, rt, Bt) : void 0 !== rt.gameServerUnreachable && this.checksJoinsTo(St) && this.settle(await this.check(St)) ? "reroute" : null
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
      async waitToRetry(tt) {
        const rt = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(rt, tt).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(tt) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", tt)
      }
      afterAutoRetryFailed(tt) {
        if (!this.deps.enabled) return;
        if (null === tt) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: rt
        } = tt;
        void 0 === rt ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === rt.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", rt.code) : this.deps.report("game_server_route", `cf_retry_failed:${rt.at}`, rt.code)
      }
      afterMatchmade(tt) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const rt = (0, kt.l)(new URL(tt).hostname);
        this.deps.report("game_server_route", rt ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(tt, rt, Bt) {
        const kt = new URL(tt).hostname;
        if (!this.deps.enabled || !this.checksJoinsTo(kt) || !await this.deps.seatLegs.whenSlow(rt)) return null;
        const St = this.deps.seatLegs.answered,
          Nt = await this.check(kt);
        return Bt() ? this.settle(Nt) ? "blocked" : "reported" : "blocked" !== Nt.outcome || rt.aborted || this.deps.seatLegs.answered !== St ? null : (this.settle(Nt), "blocked")
      }
      afterAliasJoinLeft(tt) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", tt)
      }
      afterJoined(tt) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const rt = new URL(tt).hostname,
          Bt = (0, kt.l)(rt);
        if (Bt) this.deps.report("game_server_route", "cf_join", 0);
        else if (!(0, kt.n)(rt) || this.deps.random() >= .01) return;
        const St = Bt ? (0, kt.i)(rt) : rt;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(St, "direct", "direct_failed"), await this.reportRtt((0, kt.f)(St), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(tt, rt, Bt) {
        var kt;
        let {
          gameServerUnreachable: St,
          joinFailure: Nt
        } = rt;
        return void 0 === Nt ? null : "refused" === Nt.at ? (this.deps.report("game_server_route", "cf_join_refused", Nt.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${Nt.at}`, Nt.code), null !== Bt && this.deps.report("game_server_route", "cf_failed_since_route", Bt), this.aliasFailedAt = this.deps.now(), void 0 === St ? null : "cloudflare" === (null === (kt = this.stored()) || void 0 === kt ? void 0 : kt.route) && "ours" === (await this.probeHost(tt)).answer ? "cloudflare" === this.heldRoute() && dt.has(Nt.at) ? "retry" : null : (this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(tt) {
        return (0, kt.n)(tt) && "direct" !== this.heldRoute()
      }
      settle(tt) {
        let {
          outcome: rt,
          cfMs: Bt
        } = tt;
        return this.deps.report("game_server_route", rt, Bt), "blocked" === rt && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(tt) {
        const rt = this.probeHost((0, kt.f)(tt));
        if ("none" !== (await this.probeHost(tt)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: Bt,
          ms: St
        } = await rt;
        return "ours" !== Bt && "ipv6Refused" !== Bt ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(tt)).answer ? {
          outcome: "direct_reachable",
          cfMs: St
        } : {
          outcome: "ipv6Refused" === Bt ? "blocked_ipv6" : "blocked",
          cfMs: St
        }
      }
      async reportRtt(tt, rt, Bt) {
        const kt = "ours" === (await this.probeHost(tt)).answer ? await this.probeHost(tt) : null;
        "ours" === (null === kt || void 0 === kt ? void 0 : kt.answer) ? this.deps.report("game_server_rtt", rt, kt.ms): this.deps.report("game_server_rtt", Bt, 0)
      }
      probeHost(tt) {
        return this.deps.probe(`https://${tt}/version`, 8e3)
      }
      stored() {
        return function(tt) {
          if ("object" !== typeof tt || null === tt) return null;
          const {
            route: rt,
            until: Bt
          } = tt;
          return "cloudflare" !== rt && "direct" !== rt || "number" !== typeof Bt ? null : {
            route: rt,
            until: Bt
          }
        }(this.deps.storage.getItem(xt))
      }
      heldRoute() {
        const tt = this.stored();
        return null !== tt && tt.until > this.deps.now() ? tt.route : null
      }
      store(tt) {
        this.deps.storage.setItem(xt, tt)
      }
    }({
      storage: St.i,
      probe: async function(tt, rt) {
        const Bt = performance.now(),
          kt = await (0, gt.m)(tt, {
            cache: "no-store"
          }, rt, (async tt => {
            const rt = Math.round(performance.now() - Bt);
            return {
              answer: await nt(tt),
              ms: rt
            }
          }));
        return null !== kt && void 0 !== kt ? kt : {
          answer: "none",
          ms: 0
        }
      },
      report: Dt.K,
      enabled: !(0, Nt.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: tt => new Promise((rt => {
        setTimeout(rt, tt)
      })),
      sleep: Lt.d,
      seatLegs: Yt.j
    })
  },
  42292: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => nt,
      f: () => dt,
      g: () => Ut,
      k: () => xt
    });
    var kt = Bt(155),
      St = Bt(1108),
      Nt = Bt(1196),
      gt = Bt(31);
    const Lt = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Yt = "playSessionGameNameWithVariation",
      Dt = "wasMatchmakePlayer";

    function dt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gt.m;
      (0, Nt.g)(tt, Lt)
    }

    function xt() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gt.m).setItem(Dt, !0)
    }

    function nt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gt.m;
      return (0, Nt.d)(tt, Lt)
    }

    function Ut(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gt.m;
      const Bt = (0, Nt.d)(rt, Lt),
        dt = function(tt) {
          const rt = tt.getItem(Yt);
          return "string" !== typeof rt ? null : rt
        }(rt),
        xt = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gt.m).getItem(Dt)
        }(rt);
      let nt;
      return nt = null !== Bt && null !== dt && (0, Nt.f)(rt, Lt) && function(tt, rt, Bt) {
          const St = (0, kt.Ab)(tt),
            Nt = (0, kt.Ab)(rt),
            gt = (0, kt.ub)(tt),
            Lt = (0, kt.ub)(rt);
          return !(St !== Nt || !Bt) || St === Nt && gt === Lt
        }(dt, tt, xt) ? Bt : (0, St.e)(), (0, Nt.j)(rt, Lt, nt), rt.setItem(Yt, tt),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gt.m).removeItem(Dt)
        }(rt), nt
    }
  },
  42283: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => ct,
      f: () => bt
    });
    var kt = Bt(153),
      St = Bt(147),
      Nt = Bt(1008),
      gt = Bt(5806),
      Lt = Bt(469),
      Yt = Bt(3833),
      Dt = Bt(155),
      dt = Bt(482),
      xt = Bt(2421),
      nt = Bt(1597),
      Ut = Bt(7113),
      Mt = Bt(112),
      it = Bt(855),
      Wt = Bt(2320),
      ft = Bt(811),
      Kt = Bt(42292),
      Zt = Bt(31),
      Xt = Bt(1187),
      Qt = Bt(2144),
      wt = Bt(1011),
      ht = Bt(41861),
      Ot = Bt(1759),
      jt = Bt(39244),
      Pt = Bt(2217);

    function ct() {
      var tt, rt;
      return [...null !== (tt = navigator.languages) && void 0 !== tt ? tt : [null !== (rt = navigator.language) && void 0 !== rt ? rt : "none"], "En-GB"]
    }

    function bt(tt, rt, Bt, bt, mt) {
      const yt = (0, kt.j)(rt) ? (0, kt.u)(rt) : null,
        Ft = tt.isLoggedIn() && void 0 !== (0, St.c)(Nt.p, it.siteUsed) ? (0, wt.d)() : null,
        {
          review: pt
        } = (0, Ot.b)(),
        st = {
          cookies: (0, Wt.getAllCookiesForGameNameWithVariation)(rt),
          isMobile: (0, Mt.isMobile)(),
          isUsingCustomGameTexturePack: null !== yt && mt(yt),
          generalCookies: {
            joinDiscord: !!Zt.i.getItem("DiscordPressed"),
            newGo: Ut.d,
            ...(0, Qt.f)(tt.getMetricsCookies()),
            trafficCode: bt,
            compliance: Mt.compliance,
            [gt.e]: String(!(0, jt.d)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Mt.getBrowserName)(),
            version: (0, Mt.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Mt.getPlatformType)(),
            deviceType: (0, ft.b)()
          },
          isLoggedIn: tt.isLoggedIn(),
          lobbyName: Bt,
          languages: ct(),
          version: Lt.d,
          siteUsed: it.siteUsed,
          subsiteUsed: it.subsiteUsed,
          playSessionId: (0, Kt.g)(rt),
          visitSessionId: (0, Xt.getVisitSessionId)(),
          clientReason: xt.m.reason,
          budgetBasis: (0, ht.h)(),
          utcOffsetMinutes: (0, Yt.h)(),
          inputClass: (0, Pt.b)(),
          ...null !== nt.o && {
            diagClaim: nt.o.claimId
          },
          ...null !== Ft && {
            webGpuLoss: Ft
          },
          ...null !== pt && {
            review: pt
          }
        };
      return null !== yt && (0, Dt.pc)(yt) ? (st.lobbyName = (0, kt.i)(yt, (0, kt.s)(rt), Bt), {
        roomName: `classic_${dt.f}`,
        joinOptions: st
      }) : {
        roomName: rt,
        joinOptions: st
      }
    }
  },
  42315: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => St
    });
    var kt = Bt(1595);

    function St(tt) {
      const rt = Math.round(performance.now());
      if ("finish" === tt.step) {
        const {
          tookMs: Bt,
          ...St
        } = tt;
        (0, kt.logClientMeasurement)("wasm_load_ahead", {
          ms: rt,
          took: Math.round(Bt)
        }, St)
      } else(0, kt.logClientMeasurement)("wasm_load_ahead", {
        ms: rt
      }, tt)
    }
  },
  9865: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Yt,
      f: () => St,
      i: () => Nt,
      l: () => gt,
      n: () => Lt
    });
    const kt = "cf-";

    function St(tt) {
      return `${kt}${tt}`
    }

    function Nt(tt) {
      return tt.slice(kt.length)
    }

    function gt(tt) {
      return tt.startsWith(St("game-server-"))
    }

    function Lt(tt) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(tt)
    }
    const Yt = "ipv6_unsupported"
  },
  42302: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => St
    });
    var kt = Bt(136);

    function St(tt) {
      var rt, Bt;
      return null !== (rt = null === (Bt = (0, kt.q)(tt)) || void 0 === Bt ? void 0 : Bt.defaultListedVariation) && void 0 !== rt ? rt : tt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);