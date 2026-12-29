export const id = 171;
export const ids = [171];
export const modules = {
  11026: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh,
      i: () => Zh
    });
    var xh = Bh(1772),
      Vh = Bh(87);
    const kh = "AW-16469618203",
      Oh = !(0, Vh.isMobileApp)() && !xh.c;

    function vh() {
      Oh && window.gtag("config", kh)
    }

    function Zh() {
      Oh && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${kh}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  42727: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      e: () => Oh,
      g: () => vh
    });
    let xh = !1;
    const Vh = [];

    function kh() {
      return xh
    }

    function Oh(hh) {
      if (xh === hh) return !1;
      xh = hh;
      for (const bh of Vh) bh();
      return !0
    }

    function vh(hh) {
      Vh.push(hh)
    }
  },
  42707: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh,
      e: () => kh
    });
    var xh = Bh(42716);
    let Vh = 0;

    function kh(hh) {
      Vh++;
      const bh = (0, xh.d)(),
        Bh = () => {
          bh(), Vh--
        };
      return hh.then(Bh, Bh), hh
    }

    function Oh() {
      return Vh > 0
    }
  },
  42691: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh,
      d: () => kh
    });
    const xh = 2;

    function Vh(hh) {
      var bh;
      return !0 !== (null === hh || void 0 === hh ? void 0 : hh.saveData) && !/2g$/.test(null !== (bh = null === hh || void 0 === hh ? void 0 : hh.effectiveType) && void 0 !== bh ? bh : "")
    }

    function kh() {
      return Vh(navigator.connection)
    }

    function Oh(hh) {
      return function(hh, bh, Bh) {
        return void 0 !== hh && Vh(hh) && "cellular" !== hh.type && (Bh || void 0 !== bh && bh > 0 && bh <= xh)
      }(navigator.connection, navigator.hardwareConcurrency, hh)
    }
  },
  42689: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      loadCharacterCustomisationUI: () => zb,
      loadCharacterPreview: () => cb,
      loadGameAheadOfCode: () => qb,
      matchmakeAndPlay: () => Gb,
      matchmakeForAhead: () => Ob,
      setUpGame: () => Db
    });
    var xh = Bh(1508),
      Vh = Bh(395),
      kh = Bh(19),
      Oh = Bh(7696),
      vh = Bh(42691),
      Zh = Bh(974),
      Rh = Bh(2111),
      nh = Bh(6292),
      oh = Bh(6288),
      Wh = Bh(42699),
      Th = Bh(6275),
      Hh = Bh(6304);
    var th = Bh(87),
      fh = Bh(34),
      Xh = Bh(10922);
    const Kh = "shaderPackListingCheckedAt",
      mh = 36e5;
    var wh = Bh(419),
      lh = Bh(741),
      Ch = Bh(10152),
      ih = Bh(734),
      Yh = Bh(42718),
      Qh = Bh(23),
      Lh = Bh(1493),
      ph = Bh(2458),
      dh = Bh(2208),
      Ih = Bh(2533),
      Jh = Bh(6537),
      Sh = Bh(1738),
      ah = Bh(1748),
      Nh = Bh(1965),
      gh = Bh(1473),
      Fh = Bh(42701),
      sh = Bh(10143),
      qh = Bh(2333),
      zh = Bh(11026),
      ch = Bh(6961),
      Dh = Bh(13734),
      jh = Bh(42707),
      eh = Bh(13743),
      Gh = Bh(889),
      yh = Bh(1736),
      Ph = Bh(13725),
      rh = Bh(1710),
      Uh = Bh(2410);
    const Ah = {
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
      Mh = new Set([...sh.e, "seat_timeout"]);

    function Eh(hh, bh) {
      if (!hh.isError() || bh.direct || bh.review) return null;
      const {
        code: Bh,
        debugResult: xh
      } = hh.asError(), {
        Zh: kh,
        gameRefused: Oh,
        rematch: vh,
        gameServerUnreachable: Zh,
        joinFailure: Rh,
        error: nh
      } = xh;
      return !0 === kh || !0 === Oh || !0 === vh ? null : Bh === Vh.j.REQUEST_TO_MATCHMAKING ? (0, Uh.e)(nh) && !bh.updateRejoin && !0 !== xh.serverWaitEnded ? "matchmake" : null : Bh !== Vh.j.CONNECT_TO_GAME_SERVER || void 0 === Rh ? null : "refused" === Rh.at ? Rh.code === Gh.e.lobbyIsFull.code && bh.quickPlay ? "place_gone" : null : void 0 !== Zh && Mh.has(Rh.at) ? "timedOut" === Zh ? "timeout" : "network" : null
    }
    const uh = {
      readFlag: () => (0, rh.p)(yh.j, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: sh.h,
      reportFailure: Ph.c,
      reportOutcome: ph.u,
      now: () => performance.now()
    };
    async function hb(hh, bh, Bh) {
      var xh;
      let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : uh;
      const kh = await hh(!1),
        Oh = Eh(kh, bh);
      if (null === Oh || !0 === (null === (xh = bh.matchmadeAgain) || void 0 === xh ? void 0 : xh.call(bh))) return kh;
      Vh.reportFailure(kh);
      const vh = Vh.now();
      if (!await async function(hh, bh, Bh, xh) {
          const {
            route: Vh
          } = Bh;
          if (bh.aborted || Bh.pageHidden() || Vh.holdsAlias() || Vh.aliasFailurePending() || !Vh.hasAutoRetry()) return !1;
          let kh = await Bh.readFlag();
          if (!1 === kh || bh.aborted) return !1;
          if (!await Vh.waitToRetry(bh) || Bh.pageHidden()) return !1;
          if (null === kh) {
            if (kh = await Bh.readFlag(), bh.aborted) return !1;
            null === kh && Bh.reportOutcome(Ah[hh].unreadable, Bh.now() - xh)
          }
          return !0 === kh && !Bh.pageHidden() && Vh.takeAutoRetry()
        }(Oh, Bh, Vh, vh)) return kh;
      console.log(`Joining again after a ${Oh} failure`);
      const Zh = await hh(!0);
      return Bh.aborted ? Zh.isError() ? kh : Zh : Zh.isError() && !(0, Ph.b)(Zh.asError().debugResult) ? Zh : (Vh.reportOutcome(Zh.isError() ? Ah[Oh].failed : Ah[Oh].ok, Vh.now() - vh), Zh.isError() && function(hh, bh) {
        return null !== Eh(hh, {
          ...bh,
          updateRejoin: !1
        }) || !0 === hh.asError().debugResult.rematch
      }(Zh, bh) ? kh : Zh)
    }

    function bb(hh) {
      null !== hh && sh.h.afterAliasJoinLeft(performance.now() - hh)
    }

    function Bb() {
      return xh.c.errorWithCode("Left the game while it loaded", Vh.j.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        Zh: !0
      })
    }

    function xb(hh, bh, Bh, xh, Vh) {
      const kh = Vb(hh);
      !(0, wh.K)(kh) && (0, ch.g)() && Nh.c.getLobbyKnownPlayers(Bh, bh, kh).then((hh => {
        !0 !== (null === xh || void 0 === xh ? void 0 : xh.aborted) && (0, ch.h)(hh.knownPlayers, Vh)
      })).catch((hh => {
        console.warn("Couldn't read the lobby's friends and network players", hh), !0 !== (null === xh || void 0 === xh ? void 0 : xh.aborted) && (0, ch.h)([], Vh)
      }))
    }

    function Vb(hh) {
      return hh instanceof lh.i ? hh.getLobbyName() : hh
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const kb = 1e4;

    function Ob(hh, bh, Bh, kh) {
      let Oh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        vh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Oh,
        Zh = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Rh = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, dh.i)();
      const nh = performance.now();
      return (0, jh.e)(async function(hh, bh, Bh, kh) {
        let Oh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          vh = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Zh = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Rh = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, wh.K)(hh) && !(hh instanceof lh.i) && hh.length > ih.z) return console.error("Invalid lobby ID:", hh), xh.c.errorWithCode("This lobby link's name is too long. Ask for a new link.", Vh.j.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let nh = (0, ch.b)(Oh);
        const oh = () => {
          (0, ch.f)(nh) && (0, ch.b)(vh)
        };
        Zh && xb(hh, bh, Bh, kh, nh);
        return await Nh.c.matchmakePlayer(Bh, hh, bh, (0, Fh.e)(), Rh, (0, ah.i)()).then((Vh => {
          if (!1 === Vh.succeeded) return oh(), (0, eh.g)(Vh.failReason, Vh.retryAfterMs);
          const {
            gameServerHost: Oh,
            lobbyName: vh,
            gameNameWithVariation: Rh
          } = Vh, Wh = Vb(hh);
          if (void 0 !== Vh.knownPlayers || (0, wh.K)(Wh)) {
            var Th;
            (0, ch.h)(null !== (Th = Vh.knownPlayers) && void 0 !== Th ? Th : [], nh)
          } else {
            ((0, ih._)(Wh) !== (0, ih._)(vh) || !(0, ih.o)(vh) && (0, Yh.d)(Rh) !== (0, Yh.d)(bh)) && !0 !== (null === kh || void 0 === kh ? void 0 : kh.aborted) && (0, ch.f)(nh) ? (nh = (0, ch.b)(), xb(vh, Rh, Bh, kh, nh)) : !Zh && !0 !== (null === kh || void 0 === kh ? void 0 : kh.aborted) && (0, ch.f)(nh) && xb(hh, bh, Bh, kh, nh)
          }
          const Hh = vb(sh.h.hostFor(Oh));
          return Hh.isError() ? (oh(), Hh.asError().forward()) : xh.c.value({
            endpoint: Hh.getValue(),
            gameNameWithVariation: Rh,
            lobbyName: vh
          })
        })).catch((hh => (console.error("Bad response from the matchmaking server:", hh), oh(), (0, eh.j)(hh))))
      }(hh, bh, Bh, kh, vh, Oh, Zh, Rh).then((hh => ({
        result: hh,
        at: performance.now(),
        askedAt: nh
      }))))
    }

    function vb(hh) {
      const bh = gh.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(hh);
      return bh.isError() ? xh.c.errorWithCode(bh.asError().message, Vh.j.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : xh.c.value(bh.getValue())
    }
    window.leaveGame = () => {
      (0, ah.k)("/")
    };
    var Zb = Bh(2678),
      Rb = Bh(2226),
      nb = Bh(5840);

    function ob(hh) {
      const bh = document.activeElement;
      "click" === hh.type && 0 === hh.detail || (0, Rb.o)(hh) || "inGame" !== kh.d.get("gameState") || bh instanceof HTMLElement && bh.matches("button, [role=button], [role=switch], [role=checkbox]") && !bh.matches("[aria-haspopup], [role=dialog] *, .GenericPopup *, .CodeEditorBg *") && setTimeout((() => {
        var hh;
        if (document.activeElement !== bh) return;
        const Bh = bh.closest(".GameBackgroundScreen");
        if (null === Bh) return void bh.blur();
        const xh = null !== (hh = (0, nb.i)(bh, "y", Bh)) && void 0 !== hh ? hh : Bh,
          Vh = xh.hasAttribute("tabindex");
        Vh || (xh.tabIndex = -1), xh.style.outline = "none";
        const kh = hh => {
          " " === hh.key && hh.target === xh && hh.preventDefault()
        };
        xh.addEventListener("keydown", kh), xh.focus({
          preventScroll: !0
        });
        document.addEventListener("mousedown", (() => {
          Vh || xh.removeAttribute("tabindex"), xh.style.outline = "", xh.removeEventListener("keydown", kh)
        }), {
          capture: !0,
          once: !0
        })
      }), 0)
    }
    var Wb = Bh(429),
      Tb = Bh(42727),
      Hb = Bh(7411),
      tb = Bh(2129),
      fb = Bh(2610);

    function Xb() {
      return !1 !== Zb.c.get("canCustomiseChar")
    }
    let Kb = !1;
    var mb = Bh(7701),
      wb = Bh(1514),
      lb = Bh(913),
      Cb = Bh(42730),
      ib = Bh(1645),
      Yb = Bh(7018),
      Qb = Bh(13710);
    let Lb = !1;

    function pb() {
      return {
        joinStarted: Oh.e,
        language: wb.f.get().getCurrentLanguageCode()
      }
    }

    function db() {
      return new Promise((hh => {
        (0, mb.o)(hh)
      }))
    }

    function Ib() {
      (0, Oh.e)() || (0, Qb.loadWasmPlayAhead)().catch((hh => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", hh)
      }))
    }

    function Jb(hh) {
      (0, Yb.e)(), Lb || (0, Cb.d)({
        step: "skip",
        reason: hh
      })
    }

    function Sb() {
      (0, Oh.e)() ? Jb("join_first"): (0, Qb.importClientLoad)().then((async hh => {
        if ((0, Oh.e)()) return void Jb("join_first");
        Lb = !0, (0, ib.g)("prefetch");
        const bh = hh.startLoadAheadOfJoin(pb());
        (0, lb.h)((() => {
          (0, Oh.e)() || hh.probeWebgl2AheadOfJoin()
        })), await bh, (0, Yb.e)(), (0, lb.h)(Ib)
      }), (hh => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", hh), Jb("chunk_failed")
      }))
    }
    var ab = Bh(1123),
      Nb = Bh(1238),
      gb = Bh(1391);

    function Fb() {
      gb.userContextManager.getCurrentUserContext().then((hh => {
        hh.markTrafficCodeWanted()
      }), (() => {}))
    }
    let sb = null;

    function qb(hh, bh) {
      (sb ??= (0, rh.p)(yh.L).then((hh => !0 === hh), (() => !1)), sb).then((async Bh => {
        if (!Bh || !bh()) return;
        const xh = await (0, Qb.loadWasmPlay)();
        bh() && xh.loadGameAheadOfCode(hh, bh)
      })).catch((() => {}))
    }

    function zb() {
      return Promise.all([Bh.e(273), Bh.e(279)]).then((() => Bh(55151)))
    }

    function cb() {
      return Bh.e(273).then((() => Bh(55154)))
    }
    async function Db() {
      return await async function() {
        if ((0, mb.g)()) {
          if ((0, vh.d)()) try {
            await (0, mb.n)("wasm loads ahead");
            const hh = await (0, Qb.importClientLoad)();
            Lb = !0, (0, ib.g)("prefetch"), await Promise.race([hh.startLoadAheadOfJoin(pb()), db()]), await (0, mb.n)("wasm previews");
            const {
              pagePreviews: bh
            } = await Promise.all([Bh.e(227), Bh.e(106), Bh.e(122), Bh.e(308), Bh.e(152), Bh.e(291), Bh.e(123), Bh.e(316), Bh.e(312), Bh.e(113), Bh.e(290), Bh.e(60), Bh.e(205), Bh.e(349), Bh.e(311), Bh.e(85)]).then((() => Bh(55200)));
            bh().prefetch((0, mb.g)() ? mb.n : void 0)
          } catch (hh) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", hh)
          }
          await db()
        }
      }(), (0, Qb.loadWasmPreviews)()
    }
    Kb || (Kb = !0, document.addEventListener("keydown", (hh => {
      ! function(hh, bh) {
        if (!kh.d.get("isKeydownEnabled") || hh.repeat || (0, Hb.e)(hh)) return;
        if ("Escape" !== hh.key && (0, Hb.i)(hh.target)) return;
        const Bh = hh.code;
        "Escape" === hh.key ? (0, tb.o)(hh) : fb.A.OpenSettingsPage.includes(Bh) ? (0, tb.R)(hh, Wb.o.SETTINGS) : fb.A.OpenSettings.includes(Bh) ? (0, tb.N)(hh) : fb.A.OpenCharacterCustomization.includes(Bh) ? (0, Tb.c)() || (0, tb.R)(hh, Wb.o.CUSTOMISATION, bh()) : fb.A.ShowDebugOverlay.includes(Bh) && kh.d.set({
          showDebugOverlay: !kh.d.get("showDebugOverlay")
        })
      }(hh, Xb)
    })), document.addEventListener("pointerup", ob, !0), document.addEventListener("click", ob, !0)), (0, vh.d)() ? (0, Rh.d)(Sb) : Jb("save_data");
    const jb = kh.d.get("router");
    null === jb ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function hh(bh) {
        if ((0, Nb.d)(bh.state.location.pathname)) return Fb(), void(0, Qb.loadWasmPlay)().catch((() => {}));
        const Bh = bh.subscribe((xh => {
          (0, Nb.d)(xh.location.pathname) && (Bh(), Fb(), (0, ab.g)().then((() => {
            hh(bh)
          })))
        }))
      }(jb),
      function() {
        const {
          canUseShaderPacks: hh
        } = th.featureFlags.settings;
        var bh, xh;
        (0, oh.n)(hh) && !(0, oh.k)(hh) && (bh = fh.e.getItem(Kh), xh = Date.now(), "number" !== typeof bh || xh < bh || xh - bh >= mh) && (0, Rh.d)((() => {
          (async function() {
            if ("landingPage" !== kh.d.get("gameState")) return;
            const hh = await (0, Xh.e)();
            if (void 0 === (null === hh || void 0 === hh ? void 0 : hh.listing)) return;
            fh.e.setItem(Kh, Date.now());
            const {
              followListingUpdates: bh
            } = await Promise.all([Bh.e(106), Bh.e(202), Bh.e(203), Bh.e(200)]).then((() => Bh(55191)));
            await bh(hh, hh.listing) || fh.e.removeItem(Kh)
          })().catch((hh => {
            console.error("Failed to check the shader pack listing for an update", hh)
          }))
        }))
      }(), Wh.shaderPackPage.prefetchHint() && (0, vh.d)() && (0, Rh.d)((() => {
        (0, Oh.e)() || (0, nh.c)() || (0, Th.shaderPackPresetTestUndecided)() || (0, Hh.shaderPackPresetV2Undecided)() || (0, Th.shaderPackPresetTestLeftHere)() || (0, Zh.c)() || ((0, oh.e)(!0), Wh.shaderPackPage.loadAhead().finally((() => {
          (0, oh.e)(!1)
        })))
      }));
    const eb = function(hh) {
      const bh = function(hh) {
        return async function(bh, Bh, kh, Oh, vh, Zh, Rh) {
          let {
            retrying: nh,
            state: oh
          } = bh;
          const Wh = nh ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let Th, Hh = performance.now();
          Zh.addEventListener("abort", (() => {
            (0, ch.b)()
          }), {
            once: !0
          });
          const {
            serverWait: th
          } = oh, fh = function() {
            let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return Ob(Bh, kh, vh, Zh, hh, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, wh.K)(Oh)) {
            if (Zh.aborted) return Bb();
            const hh = Bh instanceof lh.i || nh ? null : (0, Dh.k)((0, Dh.c)(Bh, kh));
            let bh = await (null !== hh && void 0 !== hh ? hh : fh(!1, nh)),
              xh = null === hh ? bh : null;
            if (null !== hh && performance.now() - bh.at > kb && !Zh.aborted) {
              const hh = await fh(!0);
              xh = hh, hh.result.isError() && !bh.result.isError() || (bh = hh)
            }
            const Vh = await (0, eh.l)(bh, (hh => fh(!1, !1, !0, hh)), th);
            if (null === Vh) return Bb();
            Vh !== bh && (xh = Vh), null !== xh && (null === Wh || void 0 === Wh || Wh.markAnswer("own", xh)), bh = Vh;
            const Oh = bh.result;
            if (Hh = bh.at, Zh.aborted || Jh.f.matchmakingEnded(Oh.isError() ? null : bh.at), Oh.isError()) {
              const hh = Oh.asError();
              return console.log("Join room did not succeed, reason:", hh.message), hh.forward()
            }
            Th = Oh.getValue(), sh.h.afterMatchmade(Th.endpoint)
          } else {
            Jh.f.skipPlayWait(), xb(Bh, kh, vh, Zh, (0, ch.b)());
            const hh = vb(Oh.replace("https://", "").replace("http://", ""));
            if (hh.isError()) return hh.asError().forward();
            Th = {
              endpoint: hh.getValue(),
              gameNameWithVariation: kh,
              lobbyName: Bh instanceof lh.i ? Bh.getLobbyName() : Bh
            }
          }
          if (Zh.aborted) return Bb();
          console.log(`Connecting to ${Th.gameNameWithVariation} in lobby ${Th.lobbyName} on game server ${Th.endpoint}`), Qh.i.OW("matchmakeAndPlayStepCompleted", {
            step: Vh.j.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, ph.k)((0, wh.K)(Oh) ? Wh : null), oh.loadStartMarked || (Ih.c.markGameLoadStart((0, qh.f)()), oh.loadStartMarked = !0), (0, ah.p)({
            websocketUrl: Th.endpoint,
            gameNameWithVariation: Th.gameNameWithVariation,
            lobbyName: Th.lobbyName
          }), Qh.i.OW("loadingScreenState", "loadingPage:loadingGame");
          const Xh = async () => {
            const hh = await async function(hh, bh, Bh) {
              const xh = await (0, eh.l)(await hh(!1, !1), (bh => hh(!0, bh)), Bh);
              if (null === xh) return Bb();
              const Vh = xh.result;
              if (!Vh.isError() && !bh.aborted) {
                const {
                  endpoint: hh,
                  gameNameWithVariation: bh,
                  lobbyName: Bh
                } = Vh.getValue();
                (0, ah.p)({
                  websocketUrl: hh,
                  gameNameWithVariation: bh,
                  lobbyName: Bh
                })
              }
              return Vh
            }(((hh, bh) => fh(!1, !0, hh, bh)), Zh, th);
            return hh.isError() || (Th = hh.getValue(), Hh = performance.now()), hh
          }, Kh = !(0, wh.K)(Oh), mh = async bh => {
            const Bh = await hh({
              place: Th,
              userContext: vh,
              direct: Kh,
              matchedAt: Hh,
              rematch: Xh
            }, bh);
            return Bh.isError() && !bh.aborted && sh.h.afterAttemptFailed(Th.endpoint, Bh.asError().debugResult), Bh
          }, ih = () => (0, Ch.k)(new URL(Th.endpoint).hostname), Yh = ih() ? performance.now() : null, dh = Kh ? {
            result: await mh(Zh),
            blockedAt: null,
            failureChecked: !1
          } : await async function(hh, bh, Bh) {
            const xh = new Lh.e(Bh),
              Vh = new AbortController;
            let kh = null,
              Oh = !1,
              vh = null;
            const Zh = sh.h.checkStalledJoin(hh, Vh.signal, (() => Oh)).then((hh => {
              vh = hh, "blocked" === hh && (kh = performance.now(), xh.controller.abort())
            }));
            try {
              const hh = await bh(xh.signal);
              return Oh = hh.isError() && void 0 !== hh.asError().debugResult.gameServerUnreachable, Vh.abort(), Oh && await Zh, {
                result: hh,
                blockedAt: kh,
                failureChecked: "reported" === vh
              }
            } finally {
              Vh.abort(), xh.unfollow()
            }
          }(Th.endpoint, mh, Zh);
          let Nh = null !== Yh && void 0 !== Yh ? Yh : dh.blockedAt,
            gh = dh.result;
          const Fh = () => null === Nh ? null : performance.now() - Nh,
            jh = gh.isError() && !0 === gh.asError().debugResult.rematch,
            Gh = jh && !nh;
          let yh = null;
          if (!gh.isError() || Kh || Zh.aborted || jh || null !== dh.blockedAt || dh.failureChecked || (yh = await sh.h.afterJoinFailed(Th.endpoint, gh.asError().debugResult, Fh())), gh.isError() && !Kh && ("reroute" === yh || !Zh.aborted && (Gh || null !== dh.blockedAt))) {
            if (jh || (Nh ??= performance.now(), Qh.i.OW("gameServerRouteSwitched")), Zh.aborted) return bb(Nh), Bb();
            console.log("Matchmaking again"), oh.matchmadeAgain = !0;
            const hh = await Xh();
            if (hh.isError()) return hh.asError().forward();
            if (Zh.aborted) return bb(Nh), Bb();
            gh = await mh(Zh), yh = null, !gh.isError() || Zh.aborted || jh && !ih() || (yh = await sh.h.afterJoinFailed(Th.endpoint, gh.asError().debugResult, Fh()))
          }
          if (gh.isError() && "retry" === yh && !Zh.aborted && sh.h.takeAutoRetry()) {
            if (!await sh.h.waitToRetry(Zh)) return Bb();
            console.log("Joining through Cloudflare again"), oh.matchmadeAgain = !0;
            const hh = await Xh();
            if (Zh.aborted) return Bb();
            if (hh.isError()) return sh.h.afterAutoRetryFailed(null), gh.asError().forward();
            if (gh = await mh(Zh), gh.isError() && !Zh.aborted) {
              const hh = gh.asError().debugResult;
              await sh.h.afterJoinFailed(Th.endpoint, hh, null), sh.h.afterAutoRetryFailed(hh)
            } else if (!gh.isError()) {
              var Ph;
              sh.h.afterAutoRetryJoined(null !== (Ph = Fh()) && void 0 !== Ph ? Ph : 0)
            }
          }
          return gh.isError() ? (!0 === gh.asError().debugResult.Zh && Zh.aborted && bb(Nh), gh.asError().forward()) : (sh.h.afterJoined(Th.endpoint), Qh.i.OW("joinedGame", {
            gameNameWithVariation: Th.gameNameWithVariation,
            lobbyName: Th.lobbyName
          }), (0, Sh.Q)(), (0, zh.i)(), xh.c.value({
            gameNameWithVariation: Th.gameNameWithVariation,
            lobbyName: Th.lobbyName
          }))
        }
      }(hh);
      return function() {
        for (var hh = arguments.length, Bh = new Array(hh), xh = 0; xh < hh; xh++) Bh[xh] = arguments[xh];
        const [Vh, , kh, , Oh, vh] = Bh, Zh = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new eh.c(Oh, (hh => {
            Qh.i.OW("waitingForServer", hh)
          }))
        };
        return hb((hh => bh({
          retrying: hh,
          state: Zh
        }, ...Bh)), {
          direct: !(0, wh.K)(kh),
          quickPlay: (0, wh.K)(Vh),
          updateRejoin: vh,
          review: (0, ah.i)(),
          matchmadeAgain: () => Zh.matchmadeAgain
        }, Oh)
      }
    }((async function(hh, bh) {
      let {
        place: Bh,
        userContext: kh,
        direct: Oh,
        matchedAt: vh,
        rematch: Zh
      } = hh;
      const Rh = Oh ? 1 / 0 : vh;
      let nh;
      try {
        nh = await (0, Qb.loadWasmPlay)()
      } catch (oh) {
        return console.error("The wasm client did not load:", oh), (0, ah.p)({
          websocketUrl: null
        }), xh.c.errorWithCode(String(oh), Vh.j.CONNECT_TO_GAME_SERVER, {
          error: oh,
          severity: bh.aborted ? "low" : "medium",
          Zh: bh.aborted
        })
      }
      return nh.playWasmGame({
        userContext: kh,
        place: Bh,
        matchedAt: Rh,
        rematch: Zh
      }, bh)
    }));

    function Gb() {
      return (0, Qb.loadWasmPlay)().catch((() => {})), eb(...arguments)
    }
  },
  10143: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Hh,
      h: () => wh,
      l: () => Xh,
      m: () => Kh,
      n: () => fh
    });
    var xh = Bh(10152),
      Vh = Bh(1736),
      kh = Bh(34),
      Oh = Bh(810),
      vh = Bh(1493),
      Zh = Bh(2329),
      Rh = Bh(10149),
      nh = Bh(2458),
      oh = Bh(1729),
      Wh = Bh(1710);
    const Th = 216e5,
      Hh = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      th = "gameServerRoute";

    function fh(hh, bh) {
      return hh.replace(/\/\/[^/:?]+/, `//${bh}`)
    }

    function Xh(hh) {
      return new URL(hh).hostname
    }
    async function Kh(hh, bh) {
      const Bh = performance.now(),
        xh = await (0, vh.q)(hh, {
          cache: "no-store"
        }, bh, (async hh => {
          const bh = Math.round(performance.now() - Bh);
          return {
            answer: await mh(hh),
            ms: bh
          }
        }));
      return null !== xh && void 0 !== xh ? xh : {
        answer: "none",
        ms: 0
      }
    }
    async function mh(hh) {
      if (!hh.ok) {
        const bh = await hh.text().catch((() => ""));
        return 403 === hh.status && bh === xh.e ? "ipv6Refused" : "other"
      }
      const bh = await hh.json().catch((() => null));
      return "object" === typeof bh && null !== bh && Number.isFinite(bh.version) ? "ours" : "other"
    }
    const wh = new class {
      constructor(hh) {
        this.deps = hh, this.autoRetriesLeft = 1, this.aliasFailedAt = null, this.directRttTimed = !1
      }
      hostFor(hh) {
        return (0, xh.o)(hh) && this.holdsAlias() ? (0, xh.f)(hh) : hh
      }
      async afterJoinFailed(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const Vh = Xh(hh);
        return (0, xh.k)(Vh) ? await this.afterAliasJoinFailed(Vh, bh, Bh) : void 0 !== bh.gameServerUnreachable && this.checksJoinsTo(Vh) && this.settle(await this.check(Vh)) ? "reroute" : null
      }
      afterAttemptFailed(hh, bh) {
        let {
          joinFailure: Bh
        } = bh;
        this.deps.enabled && void 0 !== Bh && "refused" !== Bh.at && (0, xh.o)(Xh(hh)) && this.deps.report("game_server_route", `direct_join_failed:${Bh.at}`, Bh.code)
      }
      async afterEarlySilence(hh, bh) {
        const Bh = Xh(hh),
          Vh = this.stored();
        if ((0, xh.k)(Bh) && "cloudflare" === (null === Vh || void 0 === Vh ? void 0 : Vh.route) && Vh.until - this.deps.now() <= Th && this.deps.storage.removeItem(th), !this.deps.enabled || !(0, xh.o)(Bh)) return null;
        const kh = (0, xh.f)(Bh),
          Oh = this.probeHost(kh, 4e3);
        if (await this.deps.silenceSwitchOff()) return null;
        const {
          answer: vh
        } = await Oh;
        return "ours" !== vh ? "none" === vh ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", bh), fh(hh, kh))
      }
      afterCarried(hh) {
        this.deps.report("game_server_route", "early_silence_carried", hh), "cloudflare" !== this.heldRoute() && this.store({
          route: "cloudflare",
          until: this.deps.now() + Th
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
      async waitToRetry(hh) {
        const bh = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(bh, hh).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(hh) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", hh)
      }
      afterAutoRetryFailed(hh) {
        if (!this.deps.enabled) return;
        if (null === hh) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: bh
        } = hh;
        void 0 === bh ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === bh.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", bh.code) : this.deps.report("game_server_route", `cf_retry_failed:${bh.at}`, bh.code)
      }
      afterMatchmade(hh) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const bh = (0, xh.k)(Xh(hh));
        this.deps.report("game_server_route", bh ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(hh, bh, Bh) {
        const xh = Xh(hh);
        if (!this.deps.enabled || !this.checksJoinsTo(xh) || !await this.deps.seatLegs.whenSlow(bh)) return null;
        const Vh = this.deps.seatLegs.answered,
          kh = await this.check(xh);
        return Bh() ? this.settle(kh) ? "blocked" : "reported" : "blocked" !== kh.outcome || bh.aborted || this.deps.seatLegs.answered !== Vh ? null : (this.settle(kh), "blocked")
      }
      afterAliasJoinLeft(hh) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", hh)
      }
      afterJoined(hh) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const bh = Xh(hh),
          Bh = (0, xh.k)(bh);
        if (!Bh && !(0, xh.o)(bh)) return;
        Bh && this.deps.report("game_server_route", "cf_join", 0);
        const Vh = Bh || this.deps.random() < .01,
          kh = this.deps.sampledPage && !this.directRttTimed;
        if (!Vh && !kh) return;
        this.directRttTimed = !0;
        const Oh = Bh ? (0, xh.i)(bh) : bh;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(Oh, "direct", "direct_failed"), Vh && await this.reportRtt((0, xh.f)(Oh), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(hh, bh, Bh) {
        var xh;
        let {
          gameServerUnreachable: Vh,
          joinFailure: kh
        } = bh;
        return void 0 === kh ? null : "refused" === kh.at ? (this.deps.report("game_server_route", "cf_join_refused", kh.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${kh.at}`, kh.code), null !== Bh && this.deps.report("game_server_route", "cf_failed_since_route", Bh), this.aliasFailedAt = this.deps.now(), void 0 === Vh ? null : "cloudflare" === (null === (xh = this.stored()) || void 0 === xh ? void 0 : xh.route) && "ours" === (await this.probeHost(hh)).answer ? "cloudflare" === this.heldRoute() && Hh.has(kh.at) ? "retry" : null : (this.deps.report("game_server_route", "cf_unreachable", 0), this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(hh) {
        return (0, xh.o)(hh) && "direct" !== this.heldRoute()
      }
      settle(hh) {
        let {
          outcome: bh,
          cfMs: Bh
        } = hh;
        return this.deps.report("game_server_route", bh, Bh), "blocked" === bh && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(hh) {
        const bh = this.probeHost((0, xh.f)(hh));
        if ("none" !== (await this.probeHost(hh)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: Bh,
          ms: Vh
        } = await bh;
        return "ours" !== Bh && "ipv6Refused" !== Bh ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(hh)).answer ? {
          outcome: "direct_reachable",
          cfMs: Vh
        } : {
          outcome: "ipv6Refused" === Bh ? "blocked_ipv6" : "blocked",
          cfMs: Vh
        }
      }
      async reportRtt(hh, bh, Bh) {
        const xh = "ours" === (await this.probeHost(hh)).answer ? await this.probeHost(hh) : null;
        "ours" === (null === xh || void 0 === xh ? void 0 : xh.answer) ? this.deps.report("game_server_rtt", bh, xh.ms): this.deps.report("game_server_rtt", Bh, 0)
      }
      probeHost(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8e3;
        return this.deps.probe(`https://${hh}/version`, bh)
      }
      stored() {
        return function(hh) {
          if ("object" !== typeof hh || null === hh) return null;
          const {
            route: bh,
            until: Bh
          } = hh;
          return "cloudflare" !== bh && "direct" !== bh || "number" !== typeof Bh ? null : {
            route: bh,
            until: Bh
          }
        }(this.deps.storage.getItem(th))
      }
      heldRoute() {
        const hh = this.stored();
        return null !== hh && hh.until > this.deps.now() ? hh.route : null
      }
      store(hh) {
        this.deps.storage.setItem(th, hh)
      }
    }({
      storage: kh.e,
      silenceSwitchOff: () => (0, Wh.c)(Vh.k, {
        maxAgeMs: 0,
        timeoutMs: 4e3
      }),
      probe: Kh,
      report: nh.U,
      sampledPage: oh.d,
      enabled: !(0, Oh.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: hh => new Promise((bh => {
        setTimeout(bh, hh)
      })),
      sleep: Zh.e,
      seatLegs: Rh.g
    })
  },
  42704: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Wh,
      d: () => nh,
      f: () => Th,
      i: () => oh
    });
    var xh = Bh(133),
      Vh = Bh(1088),
      kh = Bh(1194),
      Oh = Bh(34);
    const vh = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Zh = "playSessionGameNameWithVariation",
      Rh = "wasMatchmakePlayer";

    function nh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g;
      (0, kh.i)(hh, vh)
    }

    function oh() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g).setItem(Rh, !0)
    }

    function Wh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g;
      return (0, kh.d)(hh, vh)
    }

    function Th(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Oh.g;
      const Bh = (0, kh.d)(bh, vh),
        nh = function(hh) {
          const bh = hh.getItem(Zh);
          return "string" !== typeof bh ? null : bh
        }(bh),
        oh = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g).getItem(Rh)
        }(bh);
      let Wh;
      return Wh = null !== Bh && null !== nh && (0, kh.e)(bh, vh) && function(hh, bh, Bh) {
          const Vh = (0, xh.wb)(hh),
            kh = (0, xh.wb)(bh),
            Oh = (0, xh.ob)(hh),
            vh = (0, xh.ob)(bh);
          return !(Vh !== kh || !Bh) || Vh === kh && Oh === vh
        }(nh, hh, oh) ? Bh : (0, Vh.g)(), (0, kh.k)(bh, vh, Wh), bh.setItem(Zh, hh),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g).removeItem(Rh)
        }(bh), Wh
    }
  },
  42701: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => ph,
      i: () => dh
    });
    var xh = Bh(128),
      Vh = Bh(119),
      kh = Bh(995),
      Oh = Bh(3808),
      vh = Bh(423),
      Zh = Bh(4593),
      Rh = Bh(133),
      nh = Bh(437),
      oh = Bh(2510),
      Wh = Bh(1604),
      Th = Bh(7480),
      Hh = Bh(87),
      th = Bh(810),
      fh = Bh(2374),
      Xh = Bh(757),
      Kh = Bh(42704),
      mh = Bh(34),
      wh = Bh(1189),
      lh = Bh(2141),
      Ch = Bh(1001),
      ih = Bh(42262),
      Yh = Bh(1748),
      Qh = Bh(7055),
      Lh = Bh(2211);

    function ph() {
      var hh, bh;
      return [...null !== (hh = navigator.languages) && void 0 !== hh ? hh : [null !== (bh = navigator.language) && void 0 !== bh ? bh : "none"], "En-Gb"]
    }

    function dh(hh, bh, Bh, dh, Ih) {
      const Jh = (0, xh.i)(bh) ? (0, xh.s)(bh) : null,
        Sh = hh.isLoggedIn() && void 0 !== (0, Vh.c)(kh.s, th.siteUsed) ? (0, Ch.g)() : null,
        {
          review: ah
        } = (0, Yh.c)(),
        Nh = {
          cookies: (0, fh.getAllCookiesForGameNameWithVariation)(bh),
          isMobile: (0, Hh.isMobile)(),
          isUsingCustomGameTexturePack: null !== Jh && Ih(Jh),
          generalCookies: {
            joinDiscord: !!mh.e.getItem("DiscordPressed"),
            newGo: Th.c,
            ...(0, lh.f)(hh.getMetricsCookies()),
            trafficCode: dh,
            compliance: Hh.compliance,
            [Oh.c]: String(!(0, Qh.d)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Hh.getBrowserName)(),
            version: (0, Hh.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Hh.getPlatformType)(),
            deviceType: (0, Xh.b)()
          },
          isLoggedIn: hh.isLoggedIn(),
          lobbyName: Bh,
          languages: ph(),
          version: vh.c,
          siteUsed: th.siteUsed,
          subsiteUsed: th.subsiteUsed,
          playSessionId: (0, Kh.f)(bh),
          visitSessionId: (0, wh.m)(),
          clientReason: oh.m.reason,
          budgetBasis: (0, ih.h)(),
          utcOffsetMinutes: (0, Zh.j)(),
          inputClass: (0, Lh.b)(),
          ...null !== Wh.n && {
            diagClaim: Wh.n.claimId
          },
          ...null !== Sh && {
            webGpuLoss: Sh
          },
          ...null !== ah && {
            review: ah
          }
        };
      return null !== Jh && (0, Rh.ec)(Jh) ? (Nh.lobbyName = (0, xh.h)(Jh, (0, xh.r)(bh), Bh), {
        roomName: `classic_${nh.e}`,
        joinOptions: Nh
      }) : {
        roomName: bh,
        joinOptions: Nh
      }
    }
  },
  42730: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh
    });
    var xh = Bh(1600);

    function Vh(hh) {
      const bh = Math.round(performance.now());
      if ("finish" === hh.step) {
        const {
          tookMs: Bh,
          ...Vh
        } = hh;
        (0, xh.logClientMeasurement)("wasm_load_ahead", {
          ms: bh,
          took: Math.round(Bh)
        }, Vh)
      } else(0, xh.logClientMeasurement)("wasm_load_ahead", {
        ms: bh
      }, hh)
    }
  },
  10152: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh,
      f: () => Vh,
      i: () => kh,
      k: () => Oh,
      o: () => vh
    });
    const xh = "cf-";

    function Vh(hh) {
      return `${xh}${hh}`
    }

    function kh(hh) {
      return hh.slice(xh.length)
    }

    function Oh(hh) {
      return hh.startsWith(Vh("game-server-"))
    }

    function vh(hh) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(hh)
    }
    const Zh = "ipv6_unsupported"
  },
  42718: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh
    });
    var xh = Bh(104);

    function Vh(hh) {
      var bh, Bh;
      return null !== (bh = null === (Bh = (0, xh.q)(hh)) || void 0 === Bh ? void 0 : Bh.defaultListedVariation) && void 0 !== bh ? bh : hh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);