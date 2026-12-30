export const id = 171;
export const ids = [171];
export const modules = {
  11098: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow,
      d: () => Ww
    });
    var sw = xw(1865),
      Kw = xw(106);
    const ow = "AW-16469618203",
      vw = !(0, Kw.isMobileApp)() && !sw.e;

    function Ow() {
      vw && window.gtag("config", ow)
    }

    function Ww() {
      vw && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${ow}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  42768: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow,
      h: () => vw,
      k: () => Ow
    });
    let sw = !1;
    const Kw = [];

    function ow() {
      return sw
    }

    function vw(ww) {
      if (sw === ww) return !1;
      sw = ww;
      for (const dw of Kw) dw();
      return !0
    }

    function Ow(ww) {
      Kw.push(ww)
    }
  },
  42755: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      g: () => ow
    });
    var sw = xw(42757);
    let Kw = 0;

    function ow(ww) {
      Kw++;
      const dw = (0, sw.h)(),
        xw = () => {
          dw(), Kw--
        };
      return ww.then(xw, xw), ww
    }

    function vw() {
      return Kw > 0
    }
  },
  42730: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw,
      f: () => ow
    });
    const sw = 2;

    function Kw(ww) {
      var dw;
      return !0 !== (null === ww || void 0 === ww ? void 0 : ww.saveData) && !/2g$/.test(null !== (dw = null === ww || void 0 === ww ? void 0 : ww.effectiveType) && void 0 !== dw ? dw : "")
    }

    function ow() {
      return Kw(navigator.connection)
    }

    function vw(ww) {
      return function(ww, dw, xw) {
        return void 0 !== ww && Kw(ww) && "cellular" !== ww.type && (xw || void 0 !== dw && dw > 0 && dw <= sw)
      }(navigator.connection, navigator.hardwareConcurrency, ww)
    }
  },
  42727: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      loadCharacterCustomisationUI: () => Qd,
      loadCharacterPreview: () => Rd,
      loadGameAheadOfCode: () => kd,
      matchmakeAndPlay: () => Fd,
      matchmakeForAhead: () => Od,
      setUpGame: () => zd
    });
    var sw = xw(1612),
      Kw = xw(456),
      ow = xw(14),
      vw = xw(7855),
      Ow = xw(42730),
      Ww = xw(1049),
      Sw = xw(2287),
      Cw = xw(6407),
      Hw = xw(6396),
      bw = xw(42738),
      mw = xw(6384),
      Dw = xw(6419);
    var Yw = xw(106),
      tw = xw(30),
      Mw = xw(11024);
    const nw = "shaderPackListingCheckedAt",
      Vw = 36e5;
    var Iw = xw(476),
      Nw = xw(810),
      Pw = xw(10241),
      yw = xw(801),
      Ew = xw(42759),
      fw = xw(17),
      Jw = xw(1600),
      pw = xw(2637),
      Tw = xw(2402),
      Uw = xw(2703),
      iw = xw(6590),
      aw = xw(1838),
      Aw = xw(1847),
      jw = xw(2100),
      hw = xw(1584),
      qw = xw(42745),
      uw = xw(10229),
      rw = xw(2543),
      lw = xw(11098),
      kw = xw(7067),
      Qw = xw(13743),
      Rw = xw(42755),
      zw = xw(13747),
      ew = xw(952),
      Gw = xw(1829),
      Fw = xw(13734),
      Zw = xw(1793),
      Xw = xw(2602);
    const Bw = {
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
      Lw = new Set([...uw.c, "seat_timeout"]);

    function gw(ww, dw) {
      if (!ww.isError() || dw.direct || dw.review) return null;
      const {
        code: xw,
        debugResult: sw
      } = ww.asError(), {
        Sw: ow,
        gameRefused: vw,
        rematch: Ow,
        gameServerUnreachable: Ww,
        joinFailure: Sw,
        error: Cw
      } = sw;
      return !0 === ow || !0 === vw || !0 === Ow ? null : xw === Kw.n.REQUEST_TO_MATCHMAKING ? (0, Xw.b)(Cw) && !dw.updateRejoin && !0 !== sw.serverWaitEnded ? "matchmake" : null : xw !== Kw.n.CONNECT_TO_GAME_SERVER || void 0 === Sw ? null : "refused" === Sw.at ? Sw.code === ew.b.lobbyIsFull.code && dw.quickPlay ? "place_gone" : null : void 0 !== Ww && Lw.has(Sw.at) ? "timedOut" === Ww ? "timeout" : "network" : null
    }
    const wd = {
      readFlag: () => (0, Zw.s)(Gw.k, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: uw.e,
      reportFailure: Fw.h,
      reportOutcome: pw.r,
      now: () => performance.now()
    };
    async function dd(ww, dw, xw) {
      var sw;
      let Kw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : wd;
      const ow = await ww(!1),
        vw = gw(ow, dw);
      if (null === vw || !0 === (null === (sw = dw.matchmadeAgain) || void 0 === sw ? void 0 : sw.call(dw))) return ow;
      Kw.reportFailure(ow);
      const Ow = Kw.now();
      if (!await async function(ww, dw, xw, sw) {
          const {
            route: Kw
          } = xw;
          if (dw.aborted || xw.pageHidden() || Kw.holdsAlias() || Kw.aliasFailurePending() || !Kw.hasAutoRetry()) return !1;
          let ow = await xw.readFlag();
          if (!1 === ow || dw.aborted) return !1;
          if (!await Kw.waitToRetry(dw) || xw.pageHidden()) return !1;
          if (null === ow) {
            if (ow = await xw.readFlag(), dw.aborted) return !1;
            null === ow && xw.reportOutcome(Bw[ww].unreadable, xw.now() - sw)
          }
          return !0 === ow && !xw.pageHidden() && Kw.takeAutoRetry()
        }(vw, xw, Kw, Ow)) return ow;
      console.log(`Joining again after a ${vw} failure`);
      const Ww = await ww(!0);
      return xw.aborted ? Ww.isError() ? ow : Ww : Ww.isError() && !(0, Fw.d)(Ww.asError().debugResult) ? Ww : (Kw.reportOutcome(Ww.isError() ? Bw[vw].failed : Bw[vw].ok, Kw.now() - Ow), Ww.isError() && function(ww, dw) {
        return null !== gw(ww, {
          ...dw,
          updateRejoin: !1
        }) || !0 === ww.asError().debugResult.rematch
      }(Ww, dw) ? ow : Ww)
    }

    function xd(ww) {
      null !== ww && uw.e.afterAliasJoinLeft(performance.now() - ww)
    }

    function sd() {
      return sw.b.errorWithCode("Left the game while it loaded", Kw.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        Sw: !0
      })
    }

    function Kd(ww, dw, xw, sw, Kw) {
      const ow = od(ww);
      !(0, Iw.J)(ow) && (0, kw.i)() && jw.d.getLobbyKnownPlayers(xw, dw, ow).then((ww => {
        !0 !== (null === sw || void 0 === sw ? void 0 : sw.aborted) && (0, kw.m)(ww.knownPlayers, Kw)
      })).catch((ww => {
        console.warn("Couldn't read the lobby's friends and network players", ww), !0 !== (null === sw || void 0 === sw ? void 0 : sw.aborted) && (0, kw.m)([], Kw)
      }))
    }

    function od(ww) {
      return ww instanceof Nw.g ? ww.getLobbyName() : ww
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const vd = 1e4;

    function Od(ww, dw, xw, ow) {
      let vw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Ow = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : vw,
        Ww = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Sw = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, Tw.i)();
      const Cw = performance.now();
      return (0, Rw.g)(async function(ww, dw, xw, ow) {
        let vw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ow = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Ww = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Sw = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, Iw.J)(ww) && !(ww instanceof Nw.g) && ww.length > yw.F) return console.error("Invalid lobby ID:", ww), sw.b.errorWithCode("This lobby link's name is too long. Ask for a new link.", Kw.n.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let Cw = (0, kw.c)(vw);
        const Hw = () => {
          (0, kw.f)(Cw) && (0, kw.c)(Ow)
        };
        Ww && Kd(ww, dw, xw, ow, Cw);
        return await jw.d.matchmakePlayer(xw, ww, dw, (0, qw.c)(), Sw, (0, Aw.n)()).then((Kw => {
          if (!1 === Kw.succeeded) return Hw(), (0, zw.e)(Kw.failReason, Kw.retryAfterMs);
          const {
            gameServerHost: vw,
            lobbyName: Ow,
            gameNameWithVariation: Sw
          } = Kw, bw = od(ww);
          if (void 0 !== Kw.knownPlayers || (0, Iw.J)(bw)) {
            var mw;
            (0, kw.m)(null !== (mw = Kw.knownPlayers) && void 0 !== mw ? mw : [], Cw)
          } else {
            ((0, yw.gb)(bw) !== (0, yw.gb)(Ow) || !(0, yw.y)(Ow) && (0, Ew.d)(Sw) !== (0, Ew.d)(dw)) && !0 !== (null === ow || void 0 === ow ? void 0 : ow.aborted) && (0, kw.f)(Cw) ? (Cw = (0, kw.c)(), Kd(Ow, Sw, xw, ow, Cw)) : !Ww && !0 !== (null === ow || void 0 === ow ? void 0 : ow.aborted) && (0, kw.f)(Cw) && Kd(ww, dw, xw, ow, Cw)
          }
          const Dw = Wd(uw.e.hostFor(vw));
          return Dw.isError() ? (Hw(), Dw.asError().forward()) : sw.b.value({
            endpoint: Dw.getValue(),
            gameNameWithVariation: Sw,
            lobbyName: Ow
          })
        })).catch((ww => (console.error("Bad response from the matchmaking server:", ww), Hw(), (0, zw.f)(ww))))
      }(ww, dw, xw, ow, Ow, vw, Ww, Sw).then((ww => ({
        result: ww,
        at: performance.now(),
        askedAt: Cw
      }))))
    }

    function Wd(ww) {
      const dw = hw.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(ww);
      return dw.isError() ? sw.b.errorWithCode(dw.asError().message, Kw.n.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : sw.b.value(dw.getValue())
    }
    window.leaveGame = () => {
      (0, Aw.p)("/")
    };
    var Sd = xw(2849),
      Cd = xw(2428),
      Hd = xw(5960);

    function bd(ww) {
      const dw = document.activeElement;
      "click" === ww.type && 0 === ww.detail || (0, Cd.s)(ww) || "inGame" !== ow.c.get("gameState") || dw instanceof HTMLElement && dw.matches("button, [role=button], [role=switch], [role=checkbox]") && !dw.matches("[aria-haspopup], [role=dialog] *, .GenericPopup *, .CodeEditorBg *") && setTimeout((() => {
        var ww;
        if (document.activeElement !== dw) return;
        const xw = dw.closest(".GameBackgroundScreen");
        if (null === xw) return void dw.blur();
        const sw = null !== (ww = (0, Hd.g)(dw, "y", xw)) && void 0 !== ww ? ww : xw,
          Kw = sw.hasAttribute("tabindex");
        Kw || (sw.tabIndex = -1), sw.style.outline = "none";
        const ow = ww => {
          " " === ww.key && ww.target === sw && ww.preventDefault()
        };
        sw.addEventListener("keydown", ow), sw.focus({
          preventScroll: !0
        });
        document.addEventListener("mousedown", (() => {
          Kw || sw.removeAttribute("tabindex"), sw.style.outline = "", sw.removeEventListener("keydown", ow)
        }), {
          capture: !0,
          once: !0
        })
      }), 0)
    }
    var md = xw(486),
      Dd = xw(42768),
      Yd = xw(7539),
      td = xw(2303),
      cd = xw(2805);

    function Md() {
      return !1 !== Sd.c.get("canCustomiseChar")
    }
    let nd = !1;
    var Vd = xw(7858),
      Id = xw(1619),
      Nd = xw(986),
      Pd = xw(42775),
      yd = xw(1746),
      Ed = xw(7130),
      fd = xw(13719);
    let Jd = !1;

    function pd() {
      return {
        joinStarted: vw.e,
        language: Id.f.get().getCurrentLanguageCode()
      }
    }

    function Td() {
      return new Promise((ww => {
        (0, Vd.s)(ww)
      }))
    }

    function Ud() {
      (0, vw.e)() || (0, fd.loadWasmPlayAhead)().catch((ww => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", ww)
      }))
    }

    function Ad(ww) {
      (0, Ed.c)(), Jd || (0, Pd.e)({
        step: "skip",
        reason: ww
      })
    }

    function jd() {
      (0, vw.e)() ? Ad("join_first"): (0, fd.importClientLoad)().then((async ww => {
        if ((0, vw.e)()) return void Ad("join_first");
        Jd = !0, (0, yd.k)("prefetch");
        const dw = ww.startLoadAheadOfJoin(pd());
        (0, Nd.e)((() => {
          (0, vw.e)() || ww.probeWebgl2AheadOfJoin()
        })), await dw, (0, Ed.c)(), (0, Nd.e)(Ud)
      }), (ww => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", ww), Ad("chunk_failed")
      }))
    }
    var hd = xw(1195),
      qd = xw(1315),
      ud = xw(1481);

    function rd() {
      ud.userContextManager.getCurrentUserContext().then((ww => {
        ww.markTrafficCodeWanted()
      }), (() => {}))
    }
    let ld = null;

    function kd(ww, dw) {
      (ld ??= (0, Zw.s)(Gw.M).then((ww => !0 === ww), (() => !1)), ld).then((async xw => {
        if (!xw || !dw()) return;
        const sw = await (0, fd.loadWasmPlay)();
        dw() && sw.loadGameAheadOfCode(ww, dw)
      })).catch((() => {}))
    }

    function Qd() {
      return Promise.all([xw.e(273), xw.e(279)]).then((() => xw(55045)))
    }

    function Rd() {
      return xw.e(273).then((() => xw(55054)))
    }
    async function zd() {
      return await async function() {
        if ((0, Vd.g)()) {
          if ((0, Ow.f)()) try {
            await (0, Vd.q)("wasm loads ahead");
            const ww = await (0, fd.importClientLoad)();
            Jd = !0, (0, yd.k)("prefetch"), await Promise.race([ww.startLoadAheadOfJoin(pd()), Td()]), await (0, Vd.q)("wasm previews");
            const {
              pagePreviews: dw
            } = await Promise.all([xw.e(227), xw.e(106), xw.e(122), xw.e(308), xw.e(152), xw.e(291), xw.e(123), xw.e(316), xw.e(312), xw.e(113), xw.e(290), xw.e(60), xw.e(205), xw.e(349), xw.e(311), xw.e(85)]).then((() => xw(55089)));
            dw().prefetch((0, Vd.g)() ? Vd.q : void 0)
          } catch (ww) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", ww)
          }
          await Td()
        }
      }(), (0, fd.loadWasmPreviews)()
    }
    nd || (nd = !0, document.addEventListener("keydown", (ww => {
      ! function(ww, dw) {
        if (!ow.c.get("isKeydownEnabled") || ww.repeat || (0, Yd.b)(ww)) return;
        if ("Escape" !== ww.key && (0, Yd.d)(ww.target)) return;
        const xw = ww.code;
        "Escape" === ww.key ? (0, td.m)(ww) : cd.v.OpenSettingsPage.includes(xw) ? (0, td.M)(ww, md.r.SETTINGS) : cd.v.OpenSettings.includes(xw) ? (0, td.L)(ww) : cd.v.OpenCharacterCustomization.includes(xw) ? (0, Dd.e)() || (0, td.M)(ww, md.r.CUSTOMISATION, dw()) : cd.v.ShowDebugOverlay.includes(xw) && ow.c.set({
          showDebugOverlay: !ow.c.get("showDebugOverlay")
        })
      }(ww, Md)
    })), document.addEventListener("pointerup", bd, !0), document.addEventListener("click", bd, !0)), (0, Ow.f)() ? (0, Sw.f)(jd) : Ad("save_data");
    const ed = ow.c.get("router");
    null === ed ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function ww(dw) {
        if ((0, qd.g)(dw.state.location.pathname)) return rd(), void(0, fd.loadWasmPlay)().catch((() => {}));
        const xw = dw.subscribe((sw => {
          (0, qd.g)(sw.location.pathname) && (xw(), rd(), (0, hd.f)().then((() => {
            ww(dw)
          })))
        }))
      }(ed),
      function() {
        const {
          canUseShaderPacks: ww
        } = Yw.featureFlags.settings;
        var dw, sw;
        (0, Hw.j)(ww) && !(0, Hw.g)(ww) && (dw = tw.k.getItem(nw), sw = Date.now(), "number" !== typeof dw || sw < dw || sw - dw >= Vw) && (0, Sw.f)((() => {
          (async function() {
            if ("landingPage" !== ow.c.get("gameState")) return;
            const ww = await (0, Mw.e)();
            if (void 0 === (null === ww || void 0 === ww ? void 0 : ww.listing)) return;
            tw.k.setItem(nw, Date.now());
            const {
              followListingUpdates: dw
            } = await Promise.all([xw.e(106), xw.e(202), xw.e(203), xw.e(200)]).then((() => xw(55084)));
            await dw(ww, ww.listing) || tw.k.removeItem(nw)
          })().catch((ww => {
            console.error("Failed to check the shader pack listing for an update", ww)
          }))
        }))
      }(), bw.shaderPackPage.prefetchHint() && (0, Ow.f)() && (0, Sw.f)((() => {
        (0, vw.e)() || (0, Cw.b)() || (0, mw.shaderPackPresetTestUndecided)() || (0, Dw.shaderPackPresetV2Undecided)() || (0, mw.shaderPackPresetTestLeftHere)() || (0, Ww.d)() || ((0, Hw.b)(!0), bw.shaderPackPage.loadAhead().finally((() => {
          (0, Hw.b)(!1)
        })))
      }));
    const Gd = function(ww) {
      const dw = function(ww) {
        return async function(dw, xw, ow, vw, Ow, Ww, Sw) {
          let {
            retrying: Cw,
            state: Hw
          } = dw;
          const bw = Cw ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let mw, Dw = performance.now();
          Ww.addEventListener("abort", (() => {
            (0, kw.c)()
          }), {
            once: !0
          });
          const {
            serverWait: Yw
          } = Hw, tw = function() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return Od(xw, ow, Ow, Ww, ww, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, Iw.J)(vw)) {
            if (Ww.aborted) return sd();
            const ww = xw instanceof Nw.g || Cw ? null : (0, Qw.s)((0, Qw.i)(xw, ow));
            let dw = await (null !== ww && void 0 !== ww ? ww : tw(!1, Cw)),
              sw = null === ww ? dw : null;
            if (null !== ww && performance.now() - dw.at > vd && !Ww.aborted) {
              const ww = await tw(!0);
              sw = ww, ww.result.isError() && !dw.result.isError() || (dw = ww)
            }
            const Kw = await (0, zw.k)(dw, (ww => tw(!1, !1, !0, ww)), Yw);
            if (null === Kw) return sd();
            Kw !== dw && (sw = Kw), null !== sw && (null === bw || void 0 === bw || bw.markAnswer("own", sw)), dw = Kw;
            const vw = dw.result;
            if (Dw = dw.at, Ww.aborted || iw.e.matchmakingEnded(vw.isError() ? null : dw.at), vw.isError()) {
              const ww = vw.asError();
              return console.log("Join room did not succeed, reason:", ww.message), ww.forward()
            }
            mw = vw.getValue(), uw.e.afterMatchmade(mw.endpoint)
          } else {
            iw.e.skipPlayWait(), Kd(xw, ow, Ow, Ww, (0, kw.c)());
            const ww = Wd(vw.replace("https://", "").replace("http://", ""));
            if (ww.isError()) return ww.asError().forward();
            mw = {
              endpoint: ww.getValue(),
              gameNameWithVariation: ow,
              lobbyName: xw instanceof Nw.g ? xw.getLobbyName() : xw
            }
          }
          if (Ww.aborted) return sd();
          console.log(`Connecting to ${mw.gameNameWithVariation} in lobby ${mw.lobbyName} on game server ${mw.endpoint}`), fw.m.Mb("matchmakeAndPlayStepCompleted", {
            step: Kw.n.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, pw.j)((0, Iw.J)(vw) ? bw : null), Hw.loadStartMarked || (Uw.e.markGameLoadStart((0, rw.f)()), Hw.loadStartMarked = !0), (0, Aw.v)({
            websocketUrl: mw.endpoint,
            gameNameWithVariation: mw.gameNameWithVariation,
            lobbyName: mw.lobbyName
          }), fw.m.Mb("loadingScreenState", "loadingPage:loadingGame");
          const Mw = async () => {
            const ww = await async function(ww, dw, xw) {
              const sw = await (0, zw.k)(await ww(!1, !1), (dw => ww(!0, dw)), xw);
              if (null === sw) return sd();
              const Kw = sw.result;
              if (!Kw.isError() && !dw.aborted) {
                const {
                  endpoint: ww,
                  gameNameWithVariation: dw,
                  lobbyName: xw
                } = Kw.getValue();
                (0, Aw.v)({
                  websocketUrl: ww,
                  gameNameWithVariation: dw,
                  lobbyName: xw
                })
              }
              return Kw
            }(((ww, dw) => tw(!1, !0, ww, dw)), Ww, Yw);
            return ww.isError() || (mw = ww.getValue(), Dw = performance.now()), ww
          }, nw = !(0, Iw.J)(vw), Vw = async dw => {
            const xw = await ww({
              place: mw,
              userContext: Ow,
              direct: nw,
              matchedAt: Dw,
              rematch: Mw
            }, dw);
            return xw.isError() && !dw.aborted && uw.e.afterAttemptFailed(mw.endpoint, xw.asError().debugResult), xw
          }, yw = () => (0, Pw.h)(new URL(mw.endpoint).hostname), Ew = yw() ? performance.now() : null, Tw = nw ? {
            result: await Vw(Ww),
            blockedAt: null,
            failureChecked: !1
          } : await async function(ww, dw, xw) {
            const sw = new Jw.d(xw),
              Kw = new AbortController;
            let ow = null,
              vw = !1,
              Ow = null;
            const Ww = uw.e.checkStalledJoin(ww, Kw.signal, (() => vw)).then((ww => {
              Ow = ww, "blocked" === ww && (ow = performance.now(), sw.controller.abort())
            }));
            try {
              const ww = await dw(sw.signal);
              return vw = ww.isError() && void 0 !== ww.asError().debugResult.gameServerUnreachable, Kw.abort(), vw && await Ww, {
                result: ww,
                blockedAt: ow,
                failureChecked: "reported" === Ow
              }
            } finally {
              Kw.abort(), sw.unfollow()
            }
          }(mw.endpoint, Vw, Ww);
          let jw = null !== Ew && void 0 !== Ew ? Ew : Tw.blockedAt,
            hw = Tw.result;
          const qw = () => null === jw ? null : performance.now() - jw,
            Rw = hw.isError() && !0 === hw.asError().debugResult.rematch,
            ew = Rw && !Cw;
          let Gw = null;
          if (!hw.isError() || nw || Ww.aborted || Rw || null !== Tw.blockedAt || Tw.failureChecked || (Gw = await uw.e.afterJoinFailed(mw.endpoint, hw.asError().debugResult, qw())), hw.isError() && !nw && ("reroute" === Gw || !Ww.aborted && (ew || null !== Tw.blockedAt))) {
            if (Rw || (jw ??= performance.now(), fw.m.Mb("gameServerRouteSwitched")), Ww.aborted) return xd(jw), sd();
            console.log("Matchmaking again"), Hw.matchmadeAgain = !0;
            const ww = await Mw();
            if (ww.isError()) return ww.asError().forward();
            if (Ww.aborted) return xd(jw), sd();
            hw = await Vw(Ww), Gw = null, !hw.isError() || Ww.aborted || Rw && !yw() || (Gw = await uw.e.afterJoinFailed(mw.endpoint, hw.asError().debugResult, qw()))
          }
          if (hw.isError() && "retry" === Gw && !Ww.aborted && uw.e.takeAutoRetry()) {
            if (!await uw.e.waitToRetry(Ww)) return sd();
            console.log("Joining through Cloudflare again"), Hw.matchmadeAgain = !0;
            const ww = await Mw();
            if (Ww.aborted) return sd();
            if (ww.isError()) return uw.e.afterAutoRetryFailed(null), hw.asError().forward();
            if (hw = await Vw(Ww), hw.isError() && !Ww.aborted) {
              const ww = hw.asError().debugResult;
              await uw.e.afterJoinFailed(mw.endpoint, ww, null), uw.e.afterAutoRetryFailed(ww)
            } else if (!hw.isError()) {
              var Fw;
              uw.e.afterAutoRetryJoined(null !== (Fw = qw()) && void 0 !== Fw ? Fw : 0)
            }
          }
          return hw.isError() ? (!0 === hw.asError().debugResult.Sw && Ww.aborted && xd(jw), hw.asError().forward()) : (uw.e.afterJoined(mw.endpoint), fw.m.Mb("joinedGame", {
            gameNameWithVariation: mw.gameNameWithVariation,
            lobbyName: mw.lobbyName
          }), (0, aw.db)(), (0, lw.d)(), sw.b.value({
            gameNameWithVariation: mw.gameNameWithVariation,
            lobbyName: mw.lobbyName
          }))
        }
      }(ww);
      return function() {
        for (var ww = arguments.length, xw = new Array(ww), sw = 0; sw < ww; sw++) xw[sw] = arguments[sw];
        const [Kw, , ow, , vw, Ow] = xw, Ww = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new zw.d(vw, (ww => {
            fw.m.Mb("waitingForServer", ww)
          }))
        };
        return dd((ww => dw({
          retrying: ww,
          state: Ww
        }, ...xw)), {
          direct: !(0, Iw.J)(ow),
          quickPlay: (0, Iw.J)(Kw),
          updateRejoin: Ow,
          review: (0, Aw.n)(),
          matchmadeAgain: () => Ww.matchmadeAgain
        }, vw)
      }
    }((async function(ww, dw) {
      let {
        place: xw,
        userContext: ow,
        direct: vw,
        matchedAt: Ow,
        rematch: Ww
      } = ww;
      const Sw = vw ? 1 / 0 : Ow;
      let Cw;
      try {
        Cw = await (0, fd.loadWasmPlay)()
      } catch (Hw) {
        return console.error("The wasm client did not load:", Hw), (0, Aw.v)({
          websocketUrl: null
        }), sw.b.errorWithCode(String(Hw), Kw.n.CONNECT_TO_GAME_SERVER, {
          error: Hw,
          severity: dw.aborted ? "low" : "medium",
          Sw: dw.aborted
        })
      }
      return Cw.playWasmGame({
        userContext: ow,
        place: xw,
        matchedAt: Sw,
        rematch: Ww
      }, dw)
    }));

    function Fd() {
      return (0, fd.loadWasmPlay)().catch((() => {})), Gd(...arguments)
    }
  },
  10229: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Dw,
      e: () => Iw,
      g: () => Mw,
      j: () => nw,
      m: () => tw
    });
    var sw = xw(10241),
      Kw = xw(1829),
      ow = xw(30),
      vw = xw(879),
      Ow = xw(1600),
      Ww = xw(2536),
      Sw = xw(10236),
      Cw = xw(2637),
      Hw = xw(1817),
      bw = xw(1793);
    const mw = 216e5,
      Dw = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      Yw = "gameServerRoute";

    function tw(ww, dw) {
      return ww.replace(/\/\/[^/:?]+/, `//${dw}`)
    }

    function Mw(ww) {
      return new URL(ww).hostname
    }
    async function nw(ww, dw) {
      const xw = performance.now(),
        sw = await (0, Ow.m)(ww, {
          cache: "no-store"
        }, dw, (async ww => {
          const dw = Math.round(performance.now() - xw);
          return {
            answer: await Vw(ww),
            ms: dw
          }
        }));
      return null !== sw && void 0 !== sw ? sw : {
        answer: "none",
        ms: 0
      }
    }
    async function Vw(ww) {
      if (!ww.ok) {
        const dw = await ww.text().catch((() => ""));
        return 403 === ww.status && dw === sw.d ? "ipv6Refused" : "other"
      }
      const dw = await ww.json().catch((() => null));
      return "object" === typeof dw && null !== dw && Number.isFinite(dw.version) ? "ours" : "other"
    }
    const Iw = new class {
      constructor(ww) {
        this.deps = ww, this.autoRetriesLeft = 1, this.aliasFailedAt = null, this.directRttTimed = !1
      }
      hostFor(ww) {
        return (0, sw.k)(ww) && this.holdsAlias() ? (0, sw.f)(ww) : ww
      }
      async afterJoinFailed(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const Kw = Mw(ww);
        return (0, sw.h)(Kw) ? await this.afterAliasJoinFailed(Kw, dw, xw) : void 0 !== dw.gameServerUnreachable && this.checksJoinsTo(Kw) && this.settle(await this.check(Kw)) ? "reroute" : null
      }
      afterAttemptFailed(ww, dw) {
        let {
          joinFailure: xw
        } = dw;
        this.deps.enabled && void 0 !== xw && "refused" !== xw.at && (0, sw.k)(Mw(ww)) && this.deps.report("game_server_route", `direct_join_failed:${xw.at}`, xw.code)
      }
      async afterEarlySilence(ww, dw) {
        const xw = Mw(ww),
          Kw = this.stored();
        if ((0, sw.h)(xw) && "cloudflare" === (null === Kw || void 0 === Kw ? void 0 : Kw.route) && Kw.until - this.deps.now() <= mw && this.deps.storage.removeItem(Yw), !this.deps.enabled || !(0, sw.k)(xw)) return null;
        const ow = (0, sw.f)(xw),
          vw = this.probeHost(ow, 4e3);
        if (await this.deps.silenceSwitchOff()) return null;
        const {
          answer: Ow
        } = await vw;
        return "ours" !== Ow ? "none" === Ow ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", dw), tw(ww, ow))
      }
      afterCarried(ww) {
        this.deps.report("game_server_route", "early_silence_carried", ww), "cloudflare" !== this.heldRoute() && this.store({
          route: "cloudflare",
          until: this.deps.now() + mw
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
      async waitToRetry(ww) {
        const dw = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(dw, ww).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(ww) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", ww)
      }
      afterAutoRetryFailed(ww) {
        if (!this.deps.enabled) return;
        if (null === ww) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: dw
        } = ww;
        void 0 === dw ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === dw.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", dw.code) : this.deps.report("game_server_route", `cf_retry_failed:${dw.at}`, dw.code)
      }
      afterMatchmade(ww) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const dw = (0, sw.h)(Mw(ww));
        this.deps.report("game_server_route", dw ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(ww, dw, xw) {
        const sw = Mw(ww);
        if (!this.deps.enabled || !this.checksJoinsTo(sw) || !await this.deps.seatLegs.whenSlow(dw)) return null;
        const Kw = this.deps.seatLegs.answered,
          ow = await this.check(sw);
        return xw() ? this.settle(ow) ? "blocked" : "reported" : "blocked" !== ow.outcome || dw.aborted || this.deps.seatLegs.answered !== Kw ? null : (this.settle(ow), "blocked")
      }
      afterAliasJoinLeft(ww) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", ww)
      }
      afterJoined(ww) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const dw = Mw(ww),
          xw = (0, sw.h)(dw);
        if (!xw && !(0, sw.k)(dw)) return;
        xw && this.deps.report("game_server_route", "cf_join", 0);
        const Kw = xw || this.deps.random() < .01,
          ow = this.deps.sampledPage && !this.directRttTimed;
        if (!Kw && !ow) return;
        this.directRttTimed = !0;
        const vw = xw ? (0, sw.g)(dw) : dw;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(vw, "direct", "direct_failed"), Kw && await this.reportRtt((0, sw.f)(vw), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(ww, dw, xw) {
        var sw;
        let {
          gameServerUnreachable: Kw,
          joinFailure: ow
        } = dw;
        return void 0 === ow ? null : "refused" === ow.at ? (this.deps.report("game_server_route", "cf_join_refused", ow.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${ow.at}`, ow.code), null !== xw && this.deps.report("game_server_route", "cf_failed_since_route", xw), this.aliasFailedAt = this.deps.now(), void 0 === Kw ? null : "cloudflare" === (null === (sw = this.stored()) || void 0 === sw ? void 0 : sw.route) && "ours" === (await this.probeHost(ww)).answer ? "cloudflare" === this.heldRoute() && Dw.has(ow.at) ? "retry" : null : (this.deps.report("game_server_route", "cf_unreachable", 0), this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(ww) {
        return (0, sw.k)(ww) && "direct" !== this.heldRoute()
      }
      settle(ww) {
        let {
          outcome: dw,
          cfMs: xw
        } = ww;
        return this.deps.report("game_server_route", dw, xw), "blocked" === dw && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(ww) {
        const dw = this.probeHost((0, sw.f)(ww));
        if ("none" !== (await this.probeHost(ww)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: xw,
          ms: Kw
        } = await dw;
        return "ours" !== xw && "ipv6Refused" !== xw ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(ww)).answer ? {
          outcome: "direct_reachable",
          cfMs: Kw
        } : {
          outcome: "ipv6Refused" === xw ? "blocked_ipv6" : "blocked",
          cfMs: Kw
        }
      }
      async reportRtt(ww, dw, xw) {
        const sw = "ours" === (await this.probeHost(ww)).answer ? await this.probeHost(ww) : null;
        "ours" === (null === sw || void 0 === sw ? void 0 : sw.answer) ? this.deps.report("game_server_rtt", dw, sw.ms): this.deps.report("game_server_rtt", xw, 0)
      }
      probeHost(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8e3;
        return this.deps.probe(`https://${ww}/version`, dw)
      }
      stored() {
        return function(ww) {
          if ("object" !== typeof ww || null === ww) return null;
          const {
            route: dw,
            until: xw
          } = ww;
          return "cloudflare" !== dw && "direct" !== dw || "number" !== typeof xw ? null : {
            route: dw,
            until: xw
          }
        }(this.deps.storage.getItem(Yw))
      }
      heldRoute() {
        const ww = this.stored();
        return null !== ww && ww.until > this.deps.now() ? ww.route : null
      }
      store(ww) {
        this.deps.storage.setItem(Yw, ww)
      }
    }({
      storage: ow.k,
      silenceSwitchOff: () => (0, bw.c)(Kw.m, {
        maxAgeMs: 0,
        timeoutMs: 4e3
      }),
      probe: nw,
      report: Cw.P,
      sampledPage: Hw.b,
      enabled: !(0, vw.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: ww => new Promise((dw => {
        setTimeout(dw, ww)
      })),
      sleep: Ww.e,
      seatLegs: Sw.k
    })
  },
  42750: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => bw,
      e: () => Cw,
      i: () => mw,
      m: () => Hw
    });
    var sw = xw(161),
      Kw = xw(1164),
      ow = xw(1267),
      vw = xw(30);
    const Ow = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Ww = "playSessionGameNameWithVariation",
      Sw = "wasMatchmakePlayer";

    function Cw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vw.n;
      (0, ow.h)(ww, Ow)
    }

    function Hw() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vw.n).setItem(Sw, !0)
    }

    function bw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vw.n;
      return (0, ow.b)(ww, Ow)
    }

    function mw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vw.n;
      const xw = (0, ow.b)(dw, Ow),
        Cw = function(ww) {
          const dw = ww.getItem(Ww);
          return "string" !== typeof dw ? null : dw
        }(dw),
        Hw = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vw.n).getItem(Sw)
        }(dw);
      let bw;
      return bw = null !== xw && null !== Cw && (0, ow.d)(dw, Ow) && function(ww, dw, xw) {
          const Kw = (0, sw.Ib)(ww),
            ow = (0, sw.Ib)(dw),
            vw = (0, sw.Bb)(ww),
            Ow = (0, sw.Bb)(dw);
          return !(Kw !== ow || !xw) || Kw === ow && vw === Ow
        }(Cw, ww, Hw) ? xw : (0, Kw.f)(), (0, ow.k)(dw, Ow, bw), dw.setItem(Ww, ww),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vw.n).removeItem(Sw)
        }(dw), bw
    }
  },
  42745: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => pw,
      g: () => Tw
    });
    var sw = xw(156),
      Kw = xw(149),
      ow = xw(1079),
      vw = xw(3948),
      Ow = xw(483),
      Ww = xw(4742),
      Sw = xw(161),
      Cw = xw(499),
      Hw = xw(2675),
      bw = xw(1700),
      mw = xw(7608),
      Dw = xw(106),
      Yw = xw(879),
      tw = xw(2579),
      Mw = xw(836),
      nw = xw(42750),
      Vw = xw(30),
      Iw = xw(1263),
      Nw = xw(2322),
      Pw = xw(1083),
      yw = xw(42354),
      Ew = xw(1847),
      fw = xw(7172),
      Jw = xw(2410);

    function pw() {
      var ww, dw;
      return [...null !== (ww = navigator.languages) && void 0 !== ww ? ww : [null !== (dw = navigator.language) && void 0 !== dw ? dw : "none"], "En-Gb"]
    }

    function Tw(ww, dw, xw, Tw, Uw) {
      const iw = (0, sw.m)(dw) ? (0, sw.v)(dw) : null,
        aw = ww.isLoggedIn() && void 0 !== (0, Kw.e)(ow.q, Yw.siteUsed) ? (0, Pw.g)() : null,
        {
          review: Aw
        } = (0, Ew.e)(),
        jw = {
          cookies: (0, tw.getAllCookiesForGameNameWithVariation)(dw),
          isMobile: (0, Dw.isMobile)(),
          isUsingCustomGameTexturePack: null !== iw && Uw(iw),
          generalCookies: {
            joinDiscord: !!Vw.k.getItem("DiscordPressed"),
            newGo: mw.c,
            ...(0, Nw.f)(ww.getMetricsCookies()),
            trafficCode: Tw,
            compliance: Dw.compliance,
            [vw.b]: String(!(0, fw.e)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Dw.getBrowserName)(),
            version: (0, Dw.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Dw.getPlatformType)(),
            deviceType: (0, Mw.d)()
          },
          isLoggedIn: ww.isLoggedIn(),
          lobbyName: xw,
          languages: pw(),
          version: Ow.e,
          siteUsed: Yw.siteUsed,
          subsiteUsed: Yw.subsiteUsed,
          playSessionId: (0, nw.i)(dw),
          visitSessionId: (0, Iw.h)(),
          clientReason: Hw.p.reason,
          budgetBasis: (0, yw.g)(),
          utcOffsetMinutes: (0, Ww.i)(),
          inputClass: (0, Jw.b)(),
          ...null !== bw.n && {
            diagClaim: bw.n.claimId
          },
          ...null !== aw && {
            webGpuLoss: aw
          },
          ...null !== Aw && {
            review: Aw
          }
        };
      return null !== iw && (0, Sw.lc)(iw) ? (jw.lobbyName = (0, sw.j)(iw, (0, sw.s)(dw), xw), {
        roomName: `classic_${Cw.c}`,
        joinOptions: jw
      }) : {
        roomName: dw,
        joinOptions: jw
      }
    }
  },
  42775: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Kw
    });
    var sw = xw(1696);

    function Kw(ww) {
      const dw = Math.round(performance.now());
      if ("finish" === ww.step) {
        const {
          tookMs: xw,
          ...Kw
        } = ww;
        (0, sw.logClientMeasurement)("wasm_load_ahead", {
          ms: dw,
          took: Math.round(xw)
        }, Kw)
      } else(0, sw.logClientMeasurement)("wasm_load_ahead", {
        ms: dw
      }, ww)
    }
  },
  10241: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww,
      f: () => Kw,
      g: () => ow,
      h: () => vw,
      k: () => Ow
    });
    const sw = "cf-";

    function Kw(ww) {
      return `${sw}${ww}`
    }

    function ow(ww) {
      return ww.slice(sw.length)
    }

    function vw(ww) {
      return ww.startsWith(Kw("game-server-"))
    }

    function Ow(ww) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(ww)
    }
    const Ww = "ipv6_unsupported"
  },
  42759: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw
    });
    var sw = xw(125);

    function Kw(ww) {
      var dw, xw;
      return null !== (dw = null === (xw = (0, sw.k)(ww)) || void 0 === xw ? void 0 : xw.defaultListedVariation) && void 0 !== dw ? dw : ww
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);