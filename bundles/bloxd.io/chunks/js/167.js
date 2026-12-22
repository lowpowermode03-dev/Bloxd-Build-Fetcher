export const id = 167;
export const ids = [167];
export const modules = {
  10487: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => xk,
      f: () => Hk
    });
    var Qk = Gk(110);
    const hk = "AW-16469618203",
      ck = !(0, Qk.isMobileApp)();

    function xk() {
      ck && window.gtag("config", hk)
    }

    function Hk() {
      ck && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${hk}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  42099: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ck,
      g: () => xk,
      i: () => Hk
    });
    let Qk = !1;
    const hk = [];

    function ck() {
      return Qk
    }

    function xk(kk) {
      if (Qk === kk) return !1;
      Qk = kk;
      for (const mk of hk) mk();
      return !0
    }

    function Hk(kk) {
      hk.push(kk)
    }
  },
  42086: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk,
      h: () => xk,
      i: () => Jk
    });
    var Qk = Gk(42091);
    let hk = 0;
    const ck = new Set;

    function xk(kk) {
      hk++;
      const mk = (0, Qk.h)(),
        Gk = () => {
          if (mk(), hk--, 0 === hk)
            for (const kk of [...ck]) kk()
        };
      return kk.then(Gk, Gk), kk
    }

    function Hk() {
      return hk > 0
    }

    function Jk(kk) {
      return new Promise((mk => {
        let Gk = !1;
        const Qk = () => {
            Gk || (Gk = !0, clearTimeout(xk), ck.delete(Qk), setTimeout(mk, 0))
          },
          xk = setTimeout(Qk, kk);
        0 !== hk ? ck.add(Qk) : Qk()
      }))
    }
  },
  42070: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => xk,
      e: () => ck
    });
    const Qk = 2;

    function hk(kk) {
      var mk;
      return !0 !== (null === kk || void 0 === kk ? void 0 : kk.saveData) && !/2g$/.test(null !== (mk = null === kk || void 0 === kk ? void 0 : kk.effectiveType) && void 0 !== mk ? mk : "")
    }

    function ck() {
      return hk(navigator.connection)
    }

    function xk(kk) {
      return function(kk, mk, Gk) {
        return void 0 !== kk && hk(kk) && "cellular" !== kk.type && (Gk || void 0 !== mk && mk > 0 && mk <= Qk)
      }(navigator.connection, navigator.hardwareConcurrency, kk)
    }
  },
  42067: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      loadCharacterCustomisationUI: () => Om,
      loadCharacterPreview: () => Km,
      loadGameAheadOfCode: () => Ym,
      matchmakeAndPlay: () => Nm,
      matchmakeForAhead: () => Hm,
      setUpGame: () => bm
    });
    var Qk = Gk(1473),
      hk = Gk(730),
      ck = Gk(19),
      xk = Gk(7225),
      Hk = Gk(42070),
      Jk = Gk(980),
      dk = Gk(2098),
      Zk = Gk(5865),
      jk = Gk(5853),
      Mk = Gk(42072),
      nk = Gk(5844),
      ek = Gk(5869);
    var Xk = Gk(110),
      Uk = Gk(39),
      gk = Gk(10389);
    const lk = "shaderPackListingCheckedAt",
      pk = 36e5;
    var qk = Gk(745),
      Ck = Gk(436),
      Rk = Gk(9613),
      Pk = Gk(434),
      Lk = Gk(42095),
      ik = Gk(27),
      Ik = Gk(1450),
      Tk = Gk(2389),
      vk = Gk(2182),
      Sk = Gk(2439),
      uk = Gk(6059),
      Dk = Gk(1707),
      ak = Gk(1724),
      wk = Gk(1958),
      Ek = Gk(1439),
      Yk = Gk(42074),
      Ok = Gk(9598),
      Kk = Gk(2272),
      bk = Gk(10487),
      tk = Gk(6457),
      Bk = Gk(13128),
      Nk = Gk(42086),
      Wk = Gk(13136),
      Vk = Gk(906),
      zk = Gk(1698),
      Ak = Gk(13119),
      yk = Gk(1655),
      Fk = Gk(2345);
    const fk = {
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
      rk = new Set([...Ok.b, "seat_timeout"]);

    function sk(kk, mk) {
      if (!kk.isError() || mk.direct || mk.review) return null;
      const {
        code: Gk,
        debugResult: Qk
      } = kk.asError(), {
        Nm: ck,
        gameRefused: xk,
        rematch: Hk,
        gameServerUnreachable: Jk,
        joinFailure: dk,
        error: Zk
      } = Qk;
      return !0 === ck || !0 === xk || !0 === Hk ? null : Gk === hk.i.REQUEST_TO_MATCHMAKING ? (0, Fk.c)(Zk) && !mk.updateRejoin && !0 !== Qk.serverWaitEnded ? "matchmake" : null : Gk !== hk.i.CONNECT_TO_GAME_SERVER || void 0 === dk ? null : "refused" === dk.at ? dk.code === Vk.c.lobbyIsFull.code && mk.quickPlay ? "place_gone" : null : void 0 !== Jk && rk.has(dk.at) ? "timedOut" === Jk ? "timeout" : "network" : null
    }
    const km = {
      readFlag: () => (0, yk.o)(zk.e, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: Ok.d,
      reportFailure: Ak.d,
      reportOutcome: Tk.x,
      now: () => performance.now()
    };
    async function mm(kk, mk, Gk) {
      var Qk;
      let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : km;
      const ck = await kk(!1),
        xk = sk(ck, mk);
      if (null === xk || !0 === (null === (Qk = mk.matchmadeAgain) || void 0 === Qk ? void 0 : Qk.call(mk))) return ck;
      hk.reportFailure(ck);
      const Hk = hk.now();
      if (!await async function(kk, mk, Gk, Qk) {
          const {
            route: hk
          } = Gk;
          if (mk.aborted || Gk.pageHidden() || hk.holdsAlias() || hk.aliasFailurePending() || !hk.hasAutoRetry()) return !1;
          let ck = await Gk.readFlag();
          if (!1 === ck || mk.aborted) return !1;
          if (!await hk.waitToRetry(mk) || Gk.pageHidden()) return !1;
          if (null === ck) {
            if (ck = await Gk.readFlag(), mk.aborted) return !1;
            null === ck && Gk.reportOutcome(fk[kk].unreadable, Gk.now() - Qk)
          }
          return !0 === ck && !Gk.pageHidden() && hk.takeAutoRetry()
        }(xk, Gk, hk, Hk)) return ck;
      console.log(`Joining again after a ${xk} failure`);
      const Jk = await kk(!0);
      return Gk.aborted ? Jk.isError() ? ck : Jk : Jk.isError() && !(0, Ak.c)(Jk.asError().debugResult) ? Jk : (hk.reportOutcome(Jk.isError() ? fk[xk].failed : fk[xk].ok, hk.now() - Hk), Jk.isError() && function(kk, mk) {
        return null !== sk(kk, {
          ...mk,
          updateRejoin: !1
        }) || !0 === kk.asError().debugResult.rematch
      }(Jk, mk) ? ck : Jk)
    }

    function Gm(kk) {
      null !== kk && Ok.d.afterAliasJoinLeft(performance.now() - kk)
    }

    function Qm() {
      return Qk.d.errorWithCode("Left the game while it loaded", hk.i.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        Nm: !0
      })
    }

    function hm(kk, mk, Gk, Qk, hk) {
      const ck = cm(kk);
      !(0, qk.F)(ck) && (0, tk.g)() && wk.b.getLobbyKnownPlayers(Gk, mk, ck).then((kk => {
        !0 !== (null === Qk || void 0 === Qk ? void 0 : Qk.aborted) && (0, tk.h)(kk.knownPlayers, hk)
      })).catch((kk => {
        console.warn("Couldn't read the lobby's friends and network players", kk), !0 !== (null === Qk || void 0 === Qk ? void 0 : Qk.aborted) && (0, tk.h)([], hk)
      }))
    }

    function cm(kk) {
      return kk instanceof Ck.e ? kk.getLobbyName() : kk
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const xm = 1e4;

    function Hm(kk, mk, Gk, ck) {
      let xk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Hk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xk,
        Jk = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        dk = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, vk.k)();
      const Zk = performance.now();
      return (0, Nk.h)(async function(kk, mk, Gk, ck) {
        let xk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Hk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Jk = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          dk = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, qk.F)(kk) && !(kk instanceof Ck.e) && kk.length > Pk.w) return console.error("Invalid lobby ID:", kk), Qk.d.errorWithCode("This lobby link's name is too long. Ask for a new link.", hk.i.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let Zk = (0, tk.b)(xk);
        const jk = () => {
          (0, tk.e)(Zk) && (0, tk.b)(Hk)
        };
        Jk && hm(kk, mk, Gk, ck, Zk);
        return await wk.b.matchmakePlayer(Gk, kk, mk, (0, Yk.b)(), dk, (0, ak.l)()).then((hk => {
          if (!1 === hk.succeeded) return jk(), (0, Wk.h)(hk.failReason, hk.retryAfterMs);
          const {
            gameServerHost: xk,
            lobbyName: Hk,
            gameNameWithVariation: dk
          } = hk, Mk = cm(kk);
          if (void 0 !== hk.knownPlayers || (0, qk.F)(Mk)) {
            var nk;
            (0, tk.h)(null !== (nk = hk.knownPlayers) && void 0 !== nk ? nk : [], Zk)
          } else {
            ((0, Pk.W)(Mk) !== (0, Pk.W)(Hk) || !(0, Pk.r)(Hk) && (0, Lk.c)(dk) !== (0, Lk.c)(mk)) && !0 !== (null === ck || void 0 === ck ? void 0 : ck.aborted) && (0, tk.e)(Zk) ? (Zk = (0, tk.b)(), hm(Hk, dk, Gk, ck, Zk)) : !Jk && !0 !== (null === ck || void 0 === ck ? void 0 : ck.aborted) && (0, tk.e)(Zk) && hm(kk, mk, Gk, ck, Zk)
          }
          const ek = Jm(Ok.d.hostFor(xk));
          return ek.isError() ? (jk(), ek.asError().forward()) : Qk.d.value({
            endpoint: ek.getValue(),
            gameNameWithVariation: dk,
            lobbyName: Hk
          })
        })).catch((kk => (console.error("Bad response from the matchmaking server:", kk), jk(), (0, Wk.i)(kk))))
      }(kk, mk, Gk, ck, Hk, xk, Jk, dk).then((kk => ({
        result: kk,
        at: performance.now(),
        askedAt: Zk
      }))))
    }

    function Jm(kk) {
      const mk = Ek.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(kk);
      return mk.isError() ? Qk.d.errorWithCode(mk.asError().message, hk.i.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : Qk.d.value(mk.getValue())
    }
    window.leaveGame = () => {
      (0, ak.m)("/")
    };
    var dm = Gk(2600),
      Zm = Gk(439),
      jm = Gk(42099),
      Mm = Gk(2308),
      nm = Gk(2113),
      em = Gk(2560);

    function Xm() {
      return !1 !== dm.c.get("canCustomiseChar")
    }
    let Um = !1;
    var gm = Gk(7229),
      lm = Gk(1480),
      pm = Gk(932),
      qm = Gk(42107),
      Cm = Gk(1610),
      om = Gk(6511),
      Rm = Gk(13108);
    let Pm = !1;

    function Lm() {
      return {
        joinStarted: xk.c,
        language: lm.e.get().getCurrentLanguageCode()
      }
    }

    function im() {
      return new Promise((kk => {
        (0, gm.n)(kk)
      }))
    }

    function Im() {
      (0, xk.c)() || (0, Rm.loadWasmPlayAhead)().catch((kk => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", kk)
      }))
    }

    function Tm(kk) {
      (0, om.b)(), Pm || (0, qm.e)({
        step: "skip",
        reason: kk
      })
    }

    function Sm() {
      (0, xk.c)() ? Tm("join_first"): (0, Rm.importClientLoad)().then((async kk => {
        if ((0, xk.c)()) return void Tm("join_first");
        Pm = !0, (0, Cm.p)("prefetch");
        const mk = kk.startLoadAheadOfJoin(Lm());
        (0, pm.h)((() => {
          (0, xk.c)() || kk.probeWebgl2AheadOfJoin()
        })), await mk, (0, om.b)(), (0, pm.h)(Im)
      }), (kk => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", kk), Tm("chunk_failed")
      }))
    }
    var um = Gk(1114),
      Dm = Gk(1199),
      am = Gk(1362);

    function wm() {
      am.userContextManager.getCurrentUserContext().then((kk => {
        kk.markTrafficCodeWanted()
      }), (() => {}))
    }
    let Em = null;

    function Ym(kk, mk) {
      (Em ??= (0, yk.o)(zk.D).then((kk => !0 === kk), (() => !1)), Em).then((async Gk => {
        if (!Gk || !mk()) return;
        const Qk = await (0, Rm.loadWasmPlay)();
        mk() && Qk.loadGameAheadOfCode(kk, mk)
      })).catch((() => {}))
    }

    function Om() {
      return Promise.all([Gk.e(269), Gk.e(272)]).then((() => Gk(54518)))
    }

    function Km() {
      return Gk.e(269).then((() => Gk(54524)))
    }
    async function bm() {
      return await async function() {
        if ((0, gm.c)()) {
          if ((0, Hk.e)()) try {
            await (0, gm.l)("wasm loads ahead");
            const kk = await (0, Rm.importClientLoad)();
            Pm = !0, (0, Cm.p)("prefetch"), await Promise.race([kk.startLoadAheadOfJoin(Lm()), im()]), await (0, gm.l)("wasm previews");
            const {
              pagePreviews: mk
            } = await Promise.all([Gk.e(221), Gk.e(104), Gk.e(119), Gk.e(303), Gk.e(288), Gk.e(203), Gk.e(286), Gk.e(110), Gk.e(285), Gk.e(58), Gk.e(200), Gk.e(345), Gk.e(306), Gk.e(83)]).then((() => Gk(54546)));
            mk().prefetch((0, gm.c)() ? gm.l : void 0)
          } catch (kk) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", kk)
          }
          await im()
        }
      }(), (0, Rm.loadWasmPreviews)()
    }
    Um || (Um = !0, document.addEventListener("keydown", (kk => {
      ! function(kk, mk) {
        if (!ck.b.get("isKeydownEnabled") || kk.repeat || (0, Mm.d)(kk)) return;
        if ("Escape" !== kk.key && (0, Mm.f)(kk.target)) return;
        const Gk = kk.code;
        "Escape" === kk.key ? (0, nm.l)(kk) : em.A.OpenSettingsPage.includes(Gk) ? (0, nm.M)(kk, Zm.p.SETTINGS) : em.A.OpenSettings.includes(Gk) ? (0, nm.L)(kk) : em.A.OpenCharacterCustomization.includes(Gk) ? (0, jm.d)() || (0, nm.M)(kk, Zm.p.CUSTOMISATION, mk()) : em.A.ShowDebugOverlay.includes(Gk) && ck.b.set({
          showDebugOverlay: !ck.b.get("showDebugOverlay")
        })
      }(kk, Xm)
    }))), (0, Hk.e)() ? (0, Cm.f)((() => {
      (0, dk.e)(Sm)
    })) : Tm("save_data");
    const tm = ck.b.get("router");
    null === tm ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function kk(mk) {
        if ((0, Dm.f)(mk.state.location.pathname)) return wm(), void(0, Rm.loadWasmPlay)().catch((() => {}));
        const Gk = mk.subscribe((Qk => {
          (0, Dm.f)(Qk.location.pathname) && (Gk(), wm(), (0, um.d)().then((() => {
            kk(mk)
          })))
        }))
      }(tm),
      function() {
        const {
          canUseShaderPacks: kk
        } = Xk.featureFlags.settings;
        var mk, Qk;
        (0, jk.m)(kk) && !(0, jk.i)(kk) && (mk = Uk.j.getItem(lk), Qk = Date.now(), "number" !== typeof mk || Qk < mk || Qk - mk >= pk) && (0, dk.e)((() => {
          (async function() {
            if ("landingPage" !== ck.b.get("gameState")) return;
            const kk = await (0, gk.g)();
            if (void 0 === (null === kk || void 0 === kk ? void 0 : kk.listing)) return;
            Uk.j.setItem(lk, Date.now());
            const {
              followListingUpdates: mk
            } = await Promise.all([Gk.e(104), Gk.e(197), Gk.e(198), Gk.e(138)]).then((() => Gk(54542)));
            await mk(kk, kk.listing) || Uk.j.removeItem(lk)
          })().catch((kk => {
            console.error("Failed to check the shader pack listing for an update", kk)
          }))
        }))
      }(), Mk.shaderPackPage.prefetchHint() && (0, Hk.e)() && (0, dk.e)((() => {
        (0, xk.c)() || (0, Zk.b)() || (0, nk.shaderPackPresetTestUndecided)() || (0, ek.shaderPackPresetV2Undecided)() || (0, nk.shaderPackPresetTestLeftHere)() || (0, Jk.b)() || ((0, jk.c)(!0), Mk.shaderPackPage.loadAhead().finally((() => {
          (0, jk.c)(!1)
        })))
      }));
    const Bm = function(kk) {
      const mk = function(kk) {
        return async function(mk, Gk, ck, xk, Hk, Jk, dk) {
          let {
            retrying: Zk,
            state: jk
          } = mk;
          const Mk = Zk ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let nk, ek = performance.now();
          Jk.addEventListener("abort", (() => {
            (0, tk.b)()
          }), {
            once: !0
          });
          const {
            serverWait: Xk
          } = jk, Uk = function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return Hm(Gk, ck, Hk, Jk, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, qk.F)(xk)) {
            if (Jk.aborted) return Qm();
            const kk = Gk instanceof Ck.e || Zk ? null : (0, Bk.q)((0, Bk.g)(Gk, ck));
            let mk = await (null !== kk && void 0 !== kk ? kk : Uk(!1, Zk)),
              Qk = null === kk ? mk : null;
            if (null !== kk && performance.now() - mk.at > xm && !Jk.aborted) {
              const kk = await Uk(!0);
              Qk = kk, kk.result.isError() && !mk.result.isError() || (mk = kk)
            }
            const hk = await (0, Wk.o)(mk, (kk => Uk(!1, !1, !0, kk)), Xk);
            if (null === hk) return Qm();
            hk !== mk && (Qk = hk), null !== Qk && (null === Mk || void 0 === Mk || Mk.markAnswer("own", Qk)), mk = hk;
            const xk = mk.result;
            if (ek = mk.at, Jk.aborted || uk.c.matchmakingEnded(xk.isError() ? null : mk.at), xk.isError()) {
              const kk = xk.asError();
              return console.log("Join room did not succeed, reason:", kk.message), kk.forward()
            }
            nk = xk.getValue(), Ok.d.afterMatchmade(nk.endpoint)
          } else {
            uk.c.skipPlayWait(), hm(Gk, ck, Hk, Jk, (0, tk.b)());
            const kk = Jm(xk.replace("https://", "").replace("http://", ""));
            if (kk.isError()) return kk.asError().forward();
            nk = {
              endpoint: kk.getValue(),
              gameNameWithVariation: ck,
              lobbyName: Gk instanceof Ck.e ? Gk.getLobbyName() : Gk
            }
          }
          if (Jk.aborted) return Qm();
          console.log(`Connecting to ${nk.gameNameWithVariation} in lobby ${nk.lobbyName} on game server ${nk.endpoint}`), ik.l.Ij("matchmakeAndPlayStepCompleted", {
            step: hk.i.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, Tk.k)((0, qk.F)(xk) ? Mk : null), jk.loadStartMarked || (Sk.e.markGameLoadStart((0, Kk.i)()), jk.loadStartMarked = !0), (0, ak.q)({
            websocketUrl: nk.endpoint,
            gameNameWithVariation: nk.gameNameWithVariation,
            lobbyName: nk.lobbyName
          }), ik.l.Ij("loadingScreenState", "loadingPage:loadingGame");
          const gk = async () => {
            const kk = await async function(kk, mk, Gk) {
              const Qk = await (0, Wk.o)(await kk(!1, !1), (mk => kk(!0, mk)), Gk);
              if (null === Qk) return Qm();
              const hk = Qk.result;
              if (!hk.isError() && !mk.aborted) {
                const {
                  endpoint: kk,
                  gameNameWithVariation: mk,
                  lobbyName: Gk
                } = hk.getValue();
                (0, ak.q)({
                  websocketUrl: kk,
                  gameNameWithVariation: mk,
                  lobbyName: Gk
                })
              }
              return hk
            }(((kk, mk) => Uk(!1, !0, kk, mk)), Jk, Xk);
            return kk.isError() || (nk = kk.getValue(), ek = performance.now()), kk
          }, lk = !(0, qk.F)(xk), pk = mk => kk({
            place: nk,
            userContext: Hk,
            direct: lk,
            matchedAt: ek,
            rematch: gk
          }, mk), Pk = () => (0, Rk.m)(new URL(nk.endpoint).hostname), Lk = Pk() ? performance.now() : null, vk = lk ? {
            result: await pk(Jk),
            blockedAt: null,
            failureChecked: !1
          } : await async function(kk, mk, Gk) {
            const Qk = new Ik.e(Gk),
              hk = new AbortController;
            let ck = null,
              xk = !1,
              Hk = null;
            const Jk = Ok.d.checkStalledJoin(kk, hk.signal, (() => xk)).then((kk => {
              Hk = kk, "blocked" === kk && (ck = performance.now(), Qk.controller.abort())
            }));
            try {
              const kk = await mk(Qk.signal);
              return xk = kk.isError() && void 0 !== kk.asError().debugResult.gameServerUnreachable, hk.abort(), xk && await Jk, {
                result: kk,
                blockedAt: ck,
                failureChecked: "reported" === Hk
              }
            } finally {
              hk.abort(), Qk.unfollow()
            }
          }(nk.endpoint, pk, Jk);
          let wk = null !== Lk && void 0 !== Lk ? Lk : vk.blockedAt,
            Ek = vk.result;
          const Yk = () => null === wk ? null : performance.now() - wk,
            Nk = Ek.isError() && !0 === Ek.asError().debugResult.rematch,
            Vk = Nk && !Zk;
          let zk = null;
          if (!Ek.isError() || lk || Jk.aborted || Nk || null !== vk.blockedAt || vk.failureChecked || (zk = await Ok.d.afterJoinFailed(nk.endpoint, Ek.asError().debugResult, Yk())), Ek.isError() && !lk && ("reroute" === zk || !Jk.aborted && (Vk || null !== vk.blockedAt))) {
            if (Nk || (wk ??= performance.now(), ik.l.Ij("gameServerRouteSwitched")), Jk.aborted) return Gm(wk), Qm();
            console.log("Matchmaking again"), jk.matchmadeAgain = !0;
            const kk = await gk();
            if (kk.isError()) return kk.asError().forward();
            if (Jk.aborted) return Gm(wk), Qm();
            Ek = await pk(Jk), zk = null, !Ek.isError() || Jk.aborted || Nk && !Pk() || (zk = await Ok.d.afterJoinFailed(nk.endpoint, Ek.asError().debugResult, Yk()))
          }
          if (Ek.isError() && "retry" === zk && !Jk.aborted && Ok.d.takeAutoRetry()) {
            if (!await Ok.d.waitToRetry(Jk)) return Qm();
            console.log("Joining through Cloudflare again"), jk.matchmadeAgain = !0;
            const kk = await gk();
            if (Jk.aborted) return Qm();
            if (kk.isError()) return Ok.d.afterAutoRetryFailed(null), Ek.asError().forward();
            if (Ek = await pk(Jk), Ek.isError() && !Jk.aborted) {
              const kk = Ek.asError().debugResult;
              await Ok.d.afterJoinFailed(nk.endpoint, kk, null), Ok.d.afterAutoRetryFailed(kk)
            } else if (!Ek.isError()) {
              var Ak;
              Ok.d.afterAutoRetryJoined(null !== (Ak = Yk()) && void 0 !== Ak ? Ak : 0)
            }
          }
          return Ek.isError() ? (!0 === Ek.asError().debugResult.Nm && Jk.aborted && Gm(wk), Ek.asError().forward()) : (Ok.d.afterJoined(nk.endpoint), ik.l.Ij("joinedGame", {
            gameNameWithVariation: nk.gameNameWithVariation,
            lobbyName: nk.lobbyName
          }), (0, Dk.eb)(), (0, bk.f)(), Qk.d.value({
            gameNameWithVariation: nk.gameNameWithVariation,
            lobbyName: nk.lobbyName
          }))
        }
      }(kk);
      return function() {
        for (var kk = arguments.length, Gk = new Array(kk), Qk = 0; Qk < kk; Qk++) Gk[Qk] = arguments[Qk];
        const [hk, , ck, , xk, Hk] = Gk, Jk = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new Wk.e(xk, (kk => {
            ik.l.Ij("waitingForServer", kk)
          }))
        };
        return mm((kk => mk({
          retrying: kk,
          state: Jk
        }, ...Gk)), {
          direct: !(0, qk.F)(ck),
          quickPlay: (0, qk.F)(hk),
          updateRejoin: Hk,
          review: (0, ak.l)(),
          matchmadeAgain: () => Jk.matchmadeAgain
        }, xk)
      }
    }((async function(kk, mk) {
      let {
        place: Gk,
        userContext: ck,
        direct: xk,
        matchedAt: Hk,
        rematch: Jk
      } = kk;
      const dk = xk ? 1 / 0 : Hk;
      let Zk;
      try {
        Zk = await (0, Rm.loadWasmPlay)()
      } catch (jk) {
        return console.error("The wasm client did not load:", jk), (0, ak.q)({
          websocketUrl: null
        }), Qk.d.errorWithCode(String(jk), hk.i.CONNECT_TO_GAME_SERVER, {
          error: jk,
          severity: mk.aborted ? "low" : "medium",
          Nm: mk.aborted
        })
      }
      return Zk.playWasmGame({
        userContext: ck,
        place: Gk,
        matchedAt: dk,
        rematch: Jk
      }, mk)
    }));

    function Nm() {
      return (0, Rm.loadWasmPlay)().catch((() => {})), Bm(...arguments)
    }
  },
  9598: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Zk,
      d: () => nk
    });
    var Qk = Gk(9613),
      hk = Gk(39),
      ck = Gk(822),
      xk = Gk(1450),
      Hk = Gk(2449),
      Jk = Gk(9605),
      dk = Gk(2389);
    const Zk = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      jk = "gameServerRoute";
    async function Mk(kk) {
      if (!kk.ok) {
        const mk = await kk.text().catch((() => ""));
        return 403 === kk.status && mk === Qk.c ? "ipv6Refused" : "other"
      }
      const mk = await kk.json().catch((() => null));
      return "object" === typeof mk && null !== mk && Number.isFinite(mk.version) ? "ours" : "other"
    }
    const nk = new class {
      constructor(kk) {
        this.deps = kk, this.autoRetriesLeft = 1, this.aliasFailedAt = null
      }
      hostFor(kk) {
        return (0, Qk.n)(kk) && this.holdsAlias() ? (0, Qk.g)(kk) : kk
      }
      async afterJoinFailed(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const hk = new URL(kk).hostname;
        return (0, Qk.m)(hk) ? await this.afterAliasJoinFailed(hk, mk, Gk) : void 0 !== mk.gameServerUnreachable && this.checksJoinsTo(hk) && this.settle(await this.check(hk)) ? "reroute" : null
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
      async waitToRetry(kk) {
        const mk = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(mk, kk).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(kk) {
        this.deps.enabled && this.deps.Ej("game_server_route", "cf_retry_joined", kk)
      }
      afterAutoRetryFailed(kk) {
        if (!this.deps.enabled) return;
        if (null === kk) return void this.deps.Ej("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: mk
        } = kk;
        void 0 === mk ? this.deps.Ej("game_server_route", "cf_retry_failed:other", 0) : "refused" === mk.at ? this.deps.Ej("game_server_route", "cf_retry_failed:refused", mk.code) : this.deps.Ej("game_server_route", `cf_retry_failed:${mk.at}`, mk.code)
      }
      afterMatchmade(kk) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const mk = (0, Qk.m)(new URL(kk).hostname);
        this.deps.Ej("game_server_route", mk ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(kk, mk, Gk) {
        const Qk = new URL(kk).hostname;
        if (!this.deps.enabled || !this.checksJoinsTo(Qk) || !await this.deps.seatLegs.whenSlow(mk)) return null;
        const hk = this.deps.seatLegs.answered,
          ck = await this.check(Qk);
        return Gk() ? this.settle(ck) ? "blocked" : "reported" : "blocked" !== ck.outcome || mk.aborted || this.deps.seatLegs.answered !== hk ? null : (this.settle(ck), "blocked")
      }
      afterAliasJoinLeft(kk) {
        this.deps.enabled && this.deps.Ej("game_server_route", "cf_join_left", kk)
      }
      afterJoined(kk) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const mk = new URL(kk).hostname,
          Gk = (0, Qk.m)(mk);
        if (Gk) this.deps.Ej("game_server_route", "cf_join", 0);
        else if (!(0, Qk.n)(mk) || this.deps.random() >= .01) return;
        const hk = Gk ? (0, Qk.k)(mk) : mk;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(hk, "direct", "direct_failed"), await this.reportRtt((0, Qk.g)(hk), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(kk, mk, Gk) {
        var Qk;
        let {
          gameServerUnreachable: hk,
          joinFailure: ck
        } = mk;
        return void 0 === ck ? null : "refused" === ck.at ? (this.deps.Ej("game_server_route", "cf_join_refused", ck.code), null) : (this.deps.Ej("game_server_route", `cf_join_failed:${ck.at}`, ck.code), null !== Gk && this.deps.Ej("game_server_route", "cf_failed_since_route", Gk), this.aliasFailedAt = this.deps.now(), void 0 === hk ? null : "cloudflare" === (null === (Qk = this.stored()) || void 0 === Qk ? void 0 : Qk.route) && "ours" === (await this.probeHost(kk)).answer ? "cloudflare" === this.heldRoute() && Zk.has(ck.at) ? "retry" : null : (this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(kk) {
        return (0, Qk.n)(kk) && "direct" !== this.heldRoute()
      }
      settle(kk) {
        let {
          outcome: mk,
          cfMs: Gk
        } = kk;
        return this.deps.Ej("game_server_route", mk, Gk), "blocked" === mk && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(kk) {
        const mk = this.probeHost((0, Qk.g)(kk));
        if ("none" !== (await this.probeHost(kk)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: Gk,
          ms: hk
        } = await mk;
        return "ours" !== Gk && "ipv6Refused" !== Gk ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(kk)).answer ? {
          outcome: "direct_reachable",
          cfMs: hk
        } : {
          outcome: "ipv6Refused" === Gk ? "blocked_ipv6" : "blocked",
          cfMs: hk
        }
      }
      async reportRtt(kk, mk, Gk) {
        const Qk = "ours" === (await this.probeHost(kk)).answer ? await this.probeHost(kk) : null;
        "ours" === (null === Qk || void 0 === Qk ? void 0 : Qk.answer) ? this.deps.Ej("game_server_rtt", mk, Qk.ms): this.deps.Ej("game_server_rtt", Gk, 0)
      }
      probeHost(kk) {
        return this.deps.probe(`https://${kk}/version`, 8e3)
      }
      stored() {
        return function(kk) {
          if ("object" !== typeof kk || null === kk) return null;
          const {
            route: mk,
            until: Gk
          } = kk;
          return "cloudflare" !== mk && "direct" !== mk || "number" !== typeof Gk ? null : {
            route: mk,
            until: Gk
          }
        }(this.deps.storage.getItem(jk))
      }
      heldRoute() {
        const kk = this.stored();
        return null !== kk && kk.until > this.deps.now() ? kk.route : null
      }
      store(kk) {
        this.deps.storage.setItem(jk, kk)
      }
    }({
      storage: hk.j,
      probe: async function(kk, mk) {
        const Gk = performance.now(),
          Qk = await (0, xk.s)(kk, {
            cache: "no-store"
          }, mk, (async kk => {
            const mk = Math.round(performance.now() - Gk);
            return {
              answer: await Mk(kk),
              ms: mk
            }
          }));
        return null !== Qk && void 0 !== Qk ? Qk : {
          answer: "none",
          ms: 0
        }
      },
      Ej: dk.M,
      enabled: !(0, ck.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: kk => new Promise((mk => {
        setTimeout(mk, kk)
      })),
      sleep: Hk.e,
      seatLegs: Jk.i
    })
  },
  42077: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk,
      h: () => Zk,
      k: () => nk,
      n: () => jk
    });
    var Qk = Gk(450),
      hk = Gk(1098),
      ck = Gk(1173),
      xk = Gk(39);
    const Hk = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Jk = "playSessionGameNameWithVariation",
      dk = "wasMatchmakePlayer";

    function Zk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l;
      (0, ck.h)(kk, Hk)
    }

    function jk() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l).setItem(dk, !0)
    }

    function Mk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l;
      return (0, ck.c)(kk, Hk)
    }

    function nk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xk.l;
      const Gk = (0, ck.c)(mk, Hk),
        Zk = function(kk) {
          const mk = kk.getItem(Jk);
          return "string" !== typeof mk ? null : mk
        }(mk),
        jk = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l).getItem(dk)
        }(mk);
      let Mk;
      return Mk = null !== Gk && null !== Zk && (0, ck.d)(mk, Hk) && function(kk, mk, Gk) {
          const hk = (0, Qk.Cb)(kk),
            ck = (0, Qk.Cb)(mk),
            xk = (0, Qk.wb)(kk),
            Hk = (0, Qk.wb)(mk);
          return !(hk !== ck || !Gk) || hk === ck && xk === Hk
        }(Zk, kk, jk) ? Gk : (0, hk.h)(), (0, ck.j)(mk, Hk, Mk), mk.setItem(Jk, kk),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l).removeItem(dk)
        }(mk), Mk
    }
  },
  42074: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Tk,
      f: () => vk
    });
    var Qk = Gk(757),
      hk = Gk(151),
      ck = Gk(1001),
      xk = Gk(5656),
      Hk = Gk(749),
      Jk = Gk(3889),
      dk = Gk(450),
      Zk = Gk(760),
      jk = Gk(2418),
      Mk = Gk(1567),
      nk = Gk(6937),
      ek = Gk(110),
      Xk = Gk(822),
      Uk = Gk(2300),
      gk = Gk(780),
      lk = Gk(42077),
      pk = Gk(39),
      qk = Gk(1164),
      Ck = Gk(2127),
      Rk = Gk(1006),
      Pk = Gk(41680),
      Lk = Gk(1724),
      ik = Gk(39012),
      Ik = Gk(2184);

    function Tk() {
      var kk, mk;
      return [...null !== (kk = navigator.languages) && void 0 !== kk ? kk : [null !== (mk = navigator.language) && void 0 !== mk ? mk : "none"], "En-Gb"]
    }

    function vk(kk, mk, Gk, vk, Sk) {
      const uk = (0, Qk.j)(mk) ? (0, Qk.t)(mk) : null,
        Dk = kk.isLoggedIn() && void 0 !== (0, hk.e)(ck.l, Xk.siteUsed) ? (0, Rk.i)() : null,
        {
          review: ak
        } = (0, Lk.c)(),
        wk = {
          cookies: (0, Uk.getAllCookiesForGameNameWithVariation)(mk),
          isMobile: (0, ek.isMobile)(),
          isUsingCustomGameTexturePack: null !== uk && Sk(uk),
          generalCookies: {
            joinDiscord: !!pk.j.getItem("DiscordPressed"),
            newGo: nk.d,
            ...(0, Ck.h)(kk.getMetricsCookies()),
            trafficCode: vk,
            compliance: ek.compliance,
            [xk.c]: String(!(0, ik.e)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, ek.getBrowserName)(),
            version: (0, ek.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, ek.getPlatformType)(),
            deviceType: (0, gk.b)()
          },
          isLoggedIn: kk.isLoggedIn(),
          lobbyName: Gk,
          languages: Tk(),
          version: Hk.c,
          siteUsed: Xk.siteUsed,
          subsiteUsed: Xk.subsiteUsed,
          playSessionId: (0, lk.k)(mk),
          visitSessionId: (0, qk.getVisitSessionId)(),
          clientReason: jk.p.reason,
          budgetBasis: (0, Pk.h)(),
          utcOffsetMinutes: (0, Jk.g)(),
          inputClass: (0, Ik.d)(),
          ...null !== Mk.p && {
            diagClaim: Mk.p.claimId
          },
          ...null !== Dk && {
            webGpuLoss: Dk
          },
          ...null !== ak && {
            review: ak
          }
        };
      return null !== uk && (0, dk.rc)(uk) ? (wk.lobbyName = (0, Qk.i)(uk, (0, Qk.r)(mk), Gk), {
        roomName: `classic_${Zk.f}`,
        joinOptions: wk
      }) : {
        roomName: mk,
        joinOptions: wk
      }
    }
  },
  42107: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => hk
    });
    var Qk = Gk(1561);

    function hk(kk) {
      const mk = Math.round(performance.now());
      if ("finish" === kk.step) {
        const {
          tookMs: Gk,
          ...hk
        } = kk;
        (0, Qk.logClientMeasurement)("wasm_load_ahead", {
          ms: mk,
          took: Math.round(Gk)
        }, hk)
      } else(0, Qk.logClientMeasurement)("wasm_load_ahead", {
        ms: mk
      }, kk)
    }
  },
  9613: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Jk,
      g: () => hk,
      k: () => ck,
      m: () => xk,
      n: () => Hk
    });
    const Qk = "cf-";

    function hk(kk) {
      return `${Qk}${kk}`
    }

    function ck(kk) {
      return kk.slice(Qk.length)
    }

    function xk(kk) {
      return kk.startsWith(hk("game-server-"))
    }

    function Hk(kk) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(kk)
    }
    const Jk = "ipv6_unsupported"
  },
  42095: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk
    });
    var Qk = Gk(131);

    function hk(kk) {
      var mk, Gk;
      return null !== (mk = null === (Gk = (0, Qk.q)(kk)) || void 0 === Gk ? void 0 : Gk.defaultListedVariation) && void 0 !== mk ? mk : kk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);