export const id = 170;
export const ids = [170];
export const modules = {
  11001: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      f: () => yZ
    });
    var aZ = QZ(116);
    const sZ = "AW-16469618203",
      GZ = !(0, aZ.isMobileApp)();

    function pZ() {
      GZ && window.gtag("config", sZ)
    }

    function yZ() {
      GZ && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${sZ}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  42760: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ,
      h: () => pZ,
      k: () => yZ
    });
    let aZ = !1;
    const sZ = [];

    function GZ() {
      return aZ
    }

    function pZ(ZZ) {
      if (aZ === ZZ) return !1;
      aZ = ZZ;
      for (const fZ of sZ) fZ();
      return !0
    }

    function yZ(ZZ) {
      sZ.push(ZZ)
    }
  },
  42747: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ,
      h: () => pZ,
      j: () => rZ
    });
    var aZ = QZ(42749);
    let sZ = 0;
    const GZ = new Set;

    function pZ(ZZ) {
      sZ++;
      const fZ = (0, aZ.h)(),
        QZ = () => {
          if (fZ(), sZ--, 0 === sZ)
            for (const ZZ of [...GZ]) ZZ()
        };
      return ZZ.then(QZ, QZ), ZZ
    }

    function yZ() {
      return sZ > 0
    }

    function rZ(ZZ) {
      return new Promise((fZ => {
        let QZ = !1;
        const aZ = () => {
            QZ || (QZ = !0, clearTimeout(pZ), GZ.delete(aZ), setTimeout(fZ, 0))
          },
          pZ = setTimeout(aZ, ZZ);
        0 !== sZ ? GZ.add(aZ) : aZ()
      }))
    }
  },
  42720: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => pZ,
      f: () => GZ
    });
    const aZ = 2;

    function sZ(ZZ) {
      var fZ;
      return !0 !== (null === ZZ || void 0 === ZZ ? void 0 : ZZ.saveData) && !/2g$/.test(null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.effectiveType) && void 0 !== fZ ? fZ : "")
    }

    function GZ() {
      return sZ(navigator.connection)
    }

    function pZ(ZZ) {
      return function(ZZ, fZ, QZ) {
        return void 0 !== ZZ && sZ(ZZ) && "cellular" !== ZZ.type && (QZ || void 0 !== fZ && fZ > 0 && fZ <= aZ)
      }(navigator.connection, navigator.hardwareConcurrency, ZZ)
    }
  },
  42718: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      loadCharacterCustomisationUI: () => Df,
      loadCharacterPreview: () => Yf,
      loadGameAheadOfCode: () => Vf,
      matchmakeAndPlay: () => Rf,
      matchmakeForAhead: () => pf,
      setUpGame: () => Of
    });
    var aZ = QZ(1552),
      sZ = QZ(459),
      GZ = QZ(20),
      pZ = QZ(7665),
      yZ = QZ(42720),
      rZ = QZ(1003),
      NZ = QZ(2112),
      gZ = QZ(6251),
      IZ = QZ(6240),
      CZ = QZ(42725),
      KZ = QZ(6233),
      vZ = QZ(6261);
    var uZ = QZ(116),
      qZ = QZ(34),
      zZ = QZ(10897);
    const hZ = "shaderPackListingCheckedAt",
      oZ = 36e5;
    var nZ = QZ(472),
      JZ = QZ(754),
      cZ = QZ(10133),
      bZ = QZ(746),
      AZ = QZ(42753),
      WZ = QZ(23),
      SZ = QZ(1532),
      LZ = QZ(2418),
      eZ = QZ(2206),
      MZ = QZ(2495),
      XZ = QZ(6446),
      dZ = QZ(1743),
      EZ = QZ(1756),
      tZ = QZ(1957),
      iZ = QZ(1514),
      HZ = QZ(42734),
      PZ = QZ(10125),
      UZ = QZ(2319),
      kZ = QZ(11001),
      VZ = QZ(6896),
      DZ = QZ(13604),
      YZ = QZ(42747),
      OZ = QZ(13607),
      FZ = QZ(913),
      TZ = QZ(1736),
      RZ = QZ(13601),
      mZ = QZ(1698),
      lZ = QZ(2374);
    const xZ = {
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
      wZ = new Set([...PZ.c, "seat_timeout"]);

    function jZ(ZZ, fZ) {
      if (!ZZ.isError() || fZ.direct || fZ.review) return null;
      const {
        code: QZ,
        debugResult: aZ
      } = ZZ.asError(), {
        GZ: GZ,
        gameRefused: pZ,
        rematch: yZ,
        gameServerUnreachable: rZ,
        joinFailure: NZ,
        error: gZ
      } = aZ;
      return !0 === GZ || !0 === pZ || !0 === yZ ? null : QZ === sZ.n.REQUEST_TO_MATCHMAKING ? (0, lZ.b)(gZ) && !fZ.updateRejoin && !0 !== aZ.serverWaitEnded ? "matchmake" : null : QZ !== sZ.n.CONNECT_TO_GAME_SERVER || void 0 === NZ ? null : "refused" === NZ.at ? NZ.code === FZ.d.lobbyIsFull.code && fZ.quickPlay ? "place_gone" : null : void 0 !== rZ && wZ.has(NZ.at) ? "timedOut" === rZ ? "timeout" : "network" : null
    }
    const BZ = {
      readFlag: () => (0, mZ.q)(TZ.g, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: PZ.g,
      reportFailure: RZ.d,
      reportOutcome: LZ.u,
      now: () => performance.now()
    };
    async function Zf(ZZ, fZ, QZ) {
      var aZ;
      let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : BZ;
      const GZ = await ZZ(!1),
        pZ = jZ(GZ, fZ);
      if (null === pZ || !0 === (null === (aZ = fZ.matchmadeAgain) || void 0 === aZ ? void 0 : aZ.call(fZ))) return GZ;
      sZ.reportFailure(GZ);
      const yZ = sZ.now();
      if (!await async function(ZZ, fZ, QZ, aZ) {
          const {
            route: sZ
          } = QZ;
          if (fZ.aborted || QZ.pageHidden() || sZ.holdsAlias() || sZ.aliasFailurePending() || !sZ.hasAutoRetry()) return !1;
          let GZ = await QZ.readFlag();
          if (!1 === GZ || fZ.aborted) return !1;
          if (!await sZ.waitToRetry(fZ) || QZ.pageHidden()) return !1;
          if (null === GZ) {
            if (GZ = await QZ.readFlag(), fZ.aborted) return !1;
            null === GZ && QZ.reportOutcome(xZ[ZZ].unreadable, QZ.now() - aZ)
          }
          return !0 === GZ && !QZ.pageHidden() && sZ.takeAutoRetry()
        }(pZ, QZ, sZ, yZ)) return GZ;
      console.log(`Joining again after a ${pZ} failure`);
      const rZ = await ZZ(!0);
      return QZ.aborted ? rZ.isError() ? GZ : rZ : rZ.isError() && !(0, RZ.b)(rZ.asError().debugResult) ? rZ : (sZ.reportOutcome(rZ.isError() ? xZ[pZ].failed : xZ[pZ].ok, sZ.now() - yZ), rZ.isError() && function(ZZ, fZ) {
        return null !== jZ(ZZ, {
          ...fZ,
          updateRejoin: !1
        }) || !0 === ZZ.asError().debugResult.rematch
      }(rZ, fZ) ? GZ : rZ)
    }

    function ff(ZZ) {
      null !== ZZ && PZ.g.afterAliasJoinLeft(performance.now() - ZZ)
    }

    function Qf() {
      return aZ.d.errorWithCode("Left the game while it loaded", sZ.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        GZ: !0
      })
    }

    function af(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = sf(ZZ);
      !(0, nZ.I)(GZ) && (0, VZ.j)() && tZ.c.getLobbyKnownPlayers(QZ, fZ, GZ).then((ZZ => {
        !0 !== (null === aZ || void 0 === aZ ? void 0 : aZ.aborted) && (0, VZ.m)(ZZ.knownPlayers, sZ)
      })).catch((ZZ => {
        console.warn("Couldn't read the lobby's friends and network players", ZZ), !0 !== (null === aZ || void 0 === aZ ? void 0 : aZ.aborted) && (0, VZ.m)([], sZ)
      }))
    }

    function sf(ZZ) {
      return ZZ instanceof JZ.d ? ZZ.getLobbyName() : ZZ
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const Gf = 1e4;

    function pf(ZZ, fZ, QZ, GZ) {
      let pZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        yZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : pZ,
        rZ = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        NZ = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, eZ.j)();
      const gZ = performance.now();
      return (0, YZ.h)(async function(ZZ, fZ, QZ, GZ) {
        let pZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          yZ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          rZ = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          NZ = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, nZ.I)(ZZ) && !(ZZ instanceof JZ.d) && ZZ.length > bZ.K) return console.error("Invalid lobby ID:", ZZ), aZ.d.errorWithCode("This lobby link's name is too long. Ask for a new link.", sZ.n.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let gZ = (0, VZ.e)(pZ);
        const IZ = () => {
          (0, VZ.f)(gZ) && (0, VZ.e)(yZ)
        };
        rZ && af(ZZ, fZ, QZ, GZ, gZ);
        return await tZ.c.matchmakePlayer(QZ, ZZ, fZ, (0, HZ.d)(), NZ, (0, EZ.i)()).then((sZ => {
          if (!1 === sZ.succeeded) return IZ(), (0, OZ.g)(sZ.failReason, sZ.retryAfterMs);
          const {
            gameServerHost: pZ,
            lobbyName: yZ,
            gameNameWithVariation: NZ
          } = sZ, CZ = sf(ZZ);
          if (void 0 !== sZ.knownPlayers || (0, nZ.I)(CZ)) {
            var KZ;
            (0, VZ.m)(null !== (KZ = sZ.knownPlayers) && void 0 !== KZ ? KZ : [], gZ)
          } else {
            ((0, bZ.ib)(CZ) !== (0, bZ.ib)(yZ) || !(0, bZ.A)(yZ) && (0, AZ.b)(NZ) !== (0, AZ.b)(fZ)) && !0 !== (null === GZ || void 0 === GZ ? void 0 : GZ.aborted) && (0, VZ.f)(gZ) ? (gZ = (0, VZ.e)(), af(yZ, NZ, QZ, GZ, gZ)) : !rZ && !0 !== (null === GZ || void 0 === GZ ? void 0 : GZ.aborted) && (0, VZ.f)(gZ) && af(ZZ, fZ, QZ, GZ, gZ)
          }
          const vZ = yf(PZ.g.hostFor(pZ));
          return vZ.isError() ? (IZ(), vZ.asError().forward()) : aZ.d.value({
            endpoint: vZ.getValue(),
            gameNameWithVariation: NZ,
            lobbyName: yZ
          })
        })).catch((ZZ => (console.error("Bad response from the matchmaking server:", ZZ), IZ(), (0, OZ.i)(ZZ))))
      }(ZZ, fZ, QZ, GZ, yZ, pZ, rZ, NZ).then((ZZ => ({
        result: ZZ,
        at: performance.now(),
        askedAt: gZ
      }))))
    }

    function yf(ZZ) {
      const fZ = iZ.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(ZZ);
      return fZ.isError() ? aZ.d.errorWithCode(fZ.asError().message, sZ.n.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : aZ.d.value(fZ.getValue())
    }
    window.leaveGame = () => {
      (0, EZ.l)("/")
    };
    var rf = QZ(2671),
      Nf = QZ(2237),
      gf = QZ(5680);

    function If(ZZ) {
      const fZ = document.activeElement;
      "click" === ZZ.type && 0 === ZZ.detail || (0, Nf.n)(ZZ) || "inGame" !== GZ.e.get("gameState") || fZ instanceof HTMLElement && fZ.matches("button, [role=button], [role=switch], [role=checkbox]") && !fZ.matches("[aria-haspopup], [role=dialog] *, .GenericPopup *, .CodeEditorBg *") && setTimeout((() => {
        var ZZ;
        if (document.activeElement !== fZ) return;
        const QZ = fZ.closest(".GameBackgroundScreen");
        if (null === QZ) return void fZ.blur();
        const aZ = null !== (ZZ = (0, gf.e)(fZ, "y", QZ)) && void 0 !== ZZ ? ZZ : QZ,
          sZ = aZ.hasAttribute("tabindex");
        sZ || (aZ.tabIndex = -1), aZ.style.outline = "none";
        const GZ = ZZ => {
          " " === ZZ.key && ZZ.target === aZ && ZZ.preventDefault()
        };
        aZ.addEventListener("keydown", GZ), aZ.focus({
          preventScroll: !0
        });
        document.addEventListener("mousedown", (() => {
          sZ || aZ.removeAttribute("tabindex"), aZ.style.outline = "", aZ.removeEventListener("keydown", GZ)
        }), {
          capture: !0,
          once: !0
        })
      }), 0)
    }
    var Cf = QZ(481),
      Kf = QZ(42760),
      vf = QZ(7364),
      uf = QZ(2126),
      qf = QZ(2611);

    function zf() {
      return !1 !== rf.c.get("canCustomiseChar")
    }
    let hf = !1;
    var of = QZ(7671), nf = QZ(1559), Jf = QZ(944), bf = QZ(42766), Af = QZ(1660), Wf = QZ(6950), Sf = QZ(13584);
    let Lf = !1;

    function ef() {
      return {
        joinStarted: pZ.d,
        language: nf.f.get().getCurrentLanguageCode()
      }
    }

    function Mf() {
      return new Promise((ZZ => {
        (0, of.p)(ZZ)
      }))
    }

    function Xf() {
      (0, pZ.d)() || (0, Sf.loadWasmPlayAhead)().catch((ZZ => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", ZZ)
      }))
    }

    function df(ZZ) {
      (0, Wf.e)(), Lf || (0, bf.d)({
        step: "skip",
        reason: ZZ
      })
    }

    function Ef() {
      (0, pZ.d)() ? df("join_first"): (0, Sf.importClientLoad)().then((async ZZ => {
        if ((0, pZ.d)()) return void df("join_first");
        Lf = !0, (0, Af.g)("prefetch");
        const fZ = ZZ.startLoadAheadOfJoin(ef());
        (0, Jf.i)((() => {
          (0, pZ.d)() || ZZ.probeWebgl2AheadOfJoin()
        })), await fZ, (0, Wf.e)(), (0, Jf.i)(Xf)
      }), (ZZ => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", ZZ), df("chunk_failed")
      }))
    }
    var tf = QZ(1173),
      Hf = QZ(1267),
      Pf = QZ(1428);

    function Uf() {
      Pf.userContextManager.getCurrentUserContext().then((ZZ => {
        ZZ.markTrafficCodeWanted()
      }), (() => {}))
    }
    let kf = null;

    function Vf(ZZ, fZ) {
      (kf ??= (0, mZ.q)(TZ.H).then((ZZ => !0 === ZZ), (() => !1)), kf).then((async QZ => {
        if (!QZ || !fZ()) return;
        const aZ = await (0, Sf.loadWasmPlay)();
        fZ() && aZ.loadGameAheadOfCode(ZZ, fZ)
      })).catch((() => {}))
    }

    function Df() {
      return Promise.all([QZ.e(272), QZ.e(277)]).then((() => QZ(55017)))
    }

    function Yf() {
      return QZ.e(272).then((() => QZ(55023)))
    }
    async function Of() {
      return await async function() {
        if ((0, of.f)()) {
          if ((0, yZ.f)()) try {
            await (0, of.n)("wasm loads ahead");
            const ZZ = await (0, Sf.importClientLoad)();
            Lf = !0, (0, Af.g)("prefetch"), await Promise.race([ZZ.startLoadAheadOfJoin(ef()), Mf()]), await (0, of.n)("wasm previews");
            const {
              pagePreviews: fZ
            } = await Promise.all([QZ.e(225), QZ.e(105), QZ.e(121), QZ.e(304), QZ.e(151), QZ.e(289), QZ.e(122), QZ.e(312), QZ.e(308), QZ.e(112), QZ.e(288), QZ.e(59), QZ.e(204), QZ.e(346), QZ.e(307), QZ.e(84)]).then((() => QZ(55056)));
            fZ().prefetch((0, of.f)() ? of.n : void 0)
          } catch (ZZ) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", ZZ)
          }
          await Mf()
        }
      }(), (0, Sf.loadWasmPreviews)()
    }
    hf || (hf = !0, document.addEventListener("keydown", (ZZ => {
      ! function(ZZ, fZ) {
        if (!GZ.e.get("isKeydownEnabled") || ZZ.repeat || (0, vf.c)(ZZ)) return;
        if ("Escape" !== ZZ.key && (0, vf.g)(ZZ.target)) return;
        const QZ = ZZ.code;
        "Escape" === ZZ.key ? (0, uf.j)(ZZ) : qf.s.OpenSettingsPage.includes(QZ) ? (0, uf.H)(ZZ, Cf.s.SETTINGS) : qf.s.OpenSettings.includes(QZ) ? (0, uf.D)(ZZ) : qf.s.OpenCharacterCustomization.includes(QZ) ? (0, Kf.d)() || (0, uf.H)(ZZ, Cf.s.CUSTOMISATION, fZ()) : qf.s.ShowDebugOverlay.includes(QZ) && GZ.e.set({
          showDebugOverlay: !GZ.e.get("showDebugOverlay")
        })
      }(ZZ, zf)
    })), document.addEventListener("pointerup", If, !0), document.addEventListener("click", If, !0)), (0, yZ.f)() ? (0, NZ.e)(Ef) : df("save_data");
    const Ff = GZ.e.get("router");
    null === Ff ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function ZZ(fZ) {
        if ((0, Hf.e)(fZ.state.location.pathname)) return Uf(), void(0, Sf.loadWasmPlay)().catch((() => {}));
        const QZ = fZ.subscribe((aZ => {
          (0, Hf.e)(aZ.location.pathname) && (QZ(), Uf(), (0, tf.c)().then((() => {
            ZZ(fZ)
          })))
        }))
      }(Ff),
      function() {
        const {
          canUseShaderPacks: ZZ
        } = uZ.featureFlags.settings;
        var fZ, aZ;
        (0, IZ.i)(ZZ) && !(0, IZ.g)(ZZ) && (fZ = qZ.j.getItem(hZ), aZ = Date.now(), "number" !== typeof fZ || aZ < fZ || aZ - fZ >= oZ) && (0, NZ.e)((() => {
          (async function() {
            if ("landingPage" !== GZ.e.get("gameState")) return;
            const ZZ = await (0, zZ.c)();
            if (void 0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.listing)) return;
            qZ.j.setItem(hZ, Date.now());
            const {
              followListingUpdates: fZ
            } = await Promise.all([QZ.e(105), QZ.e(201), QZ.e(202), QZ.e(199)]).then((() => QZ(55050)));
            await fZ(ZZ, ZZ.listing) || qZ.j.removeItem(hZ)
          })().catch((ZZ => {
            console.error("Failed to check the shader pack listing for an update", ZZ)
          }))
        }))
      }(), CZ.shaderPackPage.prefetchHint() && (0, yZ.f)() && (0, NZ.e)((() => {
        (0, pZ.d)() || (0, gZ.e)() || (0, KZ.shaderPackPresetTestUndecided)() || (0, vZ.shaderPackPresetV2Undecided)() || (0, KZ.shaderPackPresetTestLeftHere)() || (0, rZ.b)() || ((0, IZ.b)(!0), CZ.shaderPackPage.loadAhead().finally((() => {
          (0, IZ.b)(!1)
        })))
      }));
    const Tf = function(ZZ) {
      const fZ = function(ZZ) {
        return async function(fZ, QZ, GZ, pZ, yZ, rZ, NZ) {
          let {
            retrying: gZ,
            state: IZ
          } = fZ;
          const CZ = gZ ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let KZ, vZ = performance.now();
          rZ.addEventListener("abort", (() => {
            (0, VZ.e)()
          }), {
            once: !0
          });
          const {
            serverWait: uZ
          } = IZ, qZ = function() {
            let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return pf(QZ, GZ, yZ, rZ, ZZ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZZ, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, nZ.I)(pZ)) {
            if (rZ.aborted) return Qf();
            const ZZ = QZ instanceof JZ.d || gZ ? null : (0, DZ.o)((0, DZ.f)(QZ, GZ));
            let fZ = await (null !== ZZ && void 0 !== ZZ ? ZZ : qZ(!1, gZ)),
              aZ = null === ZZ ? fZ : null;
            if (null !== ZZ && performance.now() - fZ.at > Gf && !rZ.aborted) {
              const ZZ = await qZ(!0);
              aZ = ZZ, ZZ.result.isError() && !fZ.result.isError() || (fZ = ZZ)
            }
            const sZ = await (0, OZ.p)(fZ, (ZZ => qZ(!1, !1, !0, ZZ)), uZ);
            if (null === sZ) return Qf();
            sZ !== fZ && (aZ = sZ), null !== aZ && (null === CZ || void 0 === CZ || CZ.markAnswer("own", aZ)), fZ = sZ;
            const pZ = fZ.result;
            if (vZ = fZ.at, rZ.aborted || XZ.g.matchmakingEnded(pZ.isError() ? null : fZ.at), pZ.isError()) {
              const ZZ = pZ.asError();
              return console.log("Join room did not succeed, reason:", ZZ.message), ZZ.forward()
            }
            KZ = pZ.getValue(), PZ.g.afterMatchmade(KZ.endpoint)
          } else {
            XZ.g.skipPlayWait(), af(QZ, GZ, yZ, rZ, (0, VZ.e)());
            const ZZ = yf(pZ.replace("https://", "").replace("http://", ""));
            if (ZZ.isError()) return ZZ.asError().forward();
            KZ = {
              endpoint: ZZ.getValue(),
              gameNameWithVariation: GZ,
              lobbyName: QZ instanceof JZ.d ? QZ.getLobbyName() : QZ
            }
          }
          if (rZ.aborted) return Qf();
          console.log(`Connecting to ${KZ.gameNameWithVariation} in lobby ${KZ.lobbyName} on game server ${KZ.endpoint}`), WZ.l.jI("matchmakeAndPlayStepCompleted", {
            step: sZ.n.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, LZ.h)((0, nZ.I)(pZ) ? CZ : null), IZ.loadStartMarked || (MZ.b.markGameLoadStart((0, UZ.f)()), IZ.loadStartMarked = !0), (0, EZ.s)({
            websocketUrl: KZ.endpoint,
            gameNameWithVariation: KZ.gameNameWithVariation,
            lobbyName: KZ.lobbyName
          }), WZ.l.jI("loadingScreenState", "loadingPage:loadingGame");
          const zZ = async () => {
            const ZZ = await async function(ZZ, fZ, QZ) {
              const aZ = await (0, OZ.p)(await ZZ(!1, !1), (fZ => ZZ(!0, fZ)), QZ);
              if (null === aZ) return Qf();
              const sZ = aZ.result;
              if (!sZ.isError() && !fZ.aborted) {
                const {
                  endpoint: ZZ,
                  gameNameWithVariation: fZ,
                  lobbyName: QZ
                } = sZ.getValue();
                (0, EZ.s)({
                  websocketUrl: ZZ,
                  gameNameWithVariation: fZ,
                  lobbyName: QZ
                })
              }
              return sZ
            }(((ZZ, fZ) => qZ(!1, !0, ZZ, fZ)), rZ, uZ);
            return ZZ.isError() || (KZ = ZZ.getValue(), vZ = performance.now()), ZZ
          }, hZ = !(0, nZ.I)(pZ), oZ = fZ => ZZ({
            place: KZ,
            userContext: yZ,
            direct: hZ,
            matchedAt: vZ,
            rematch: zZ
          }, fZ), bZ = () => (0, cZ.o)(new URL(KZ.endpoint).hostname), AZ = bZ() ? performance.now() : null, eZ = hZ ? {
            result: await oZ(rZ),
            blockedAt: null,
            failureChecked: !1
          } : await async function(ZZ, fZ, QZ) {
            const aZ = new SZ.e(QZ),
              sZ = new AbortController;
            let GZ = null,
              pZ = !1,
              yZ = null;
            const rZ = PZ.g.checkStalledJoin(ZZ, sZ.signal, (() => pZ)).then((ZZ => {
              yZ = ZZ, "blocked" === ZZ && (GZ = performance.now(), aZ.controller.abort())
            }));
            try {
              const ZZ = await fZ(aZ.signal);
              return pZ = ZZ.isError() && void 0 !== ZZ.asError().debugResult.gameServerUnreachable, sZ.abort(), pZ && await rZ, {
                result: ZZ,
                blockedAt: GZ,
                failureChecked: "reported" === yZ
              }
            } finally {
              sZ.abort(), aZ.unfollow()
            }
          }(KZ.endpoint, oZ, rZ);
          let tZ = null !== AZ && void 0 !== AZ ? AZ : eZ.blockedAt,
            iZ = eZ.result;
          const HZ = () => null === tZ ? null : performance.now() - tZ,
            YZ = iZ.isError() && !0 === iZ.asError().debugResult.rematch,
            FZ = YZ && !gZ;
          let TZ = null;
          if (!iZ.isError() || hZ || rZ.aborted || YZ || null !== eZ.blockedAt || eZ.failureChecked || (TZ = await PZ.g.afterJoinFailed(KZ.endpoint, iZ.asError().debugResult, HZ())), iZ.isError() && !hZ && ("reroute" === TZ || !rZ.aborted && (FZ || null !== eZ.blockedAt))) {
            if (YZ || (tZ ??= performance.now(), WZ.l.jI("gameServerRouteSwitched")), rZ.aborted) return ff(tZ), Qf();
            console.log("Matchmaking again"), IZ.matchmadeAgain = !0;
            const ZZ = await zZ();
            if (ZZ.isError()) return ZZ.asError().forward();
            if (rZ.aborted) return ff(tZ), Qf();
            iZ = await oZ(rZ), TZ = null, !iZ.isError() || rZ.aborted || YZ && !bZ() || (TZ = await PZ.g.afterJoinFailed(KZ.endpoint, iZ.asError().debugResult, HZ()))
          }
          if (iZ.isError() && "retry" === TZ && !rZ.aborted && PZ.g.takeAutoRetry()) {
            if (!await PZ.g.waitToRetry(rZ)) return Qf();
            console.log("Joining through Cloudflare again"), IZ.matchmadeAgain = !0;
            const ZZ = await zZ();
            if (rZ.aborted) return Qf();
            if (ZZ.isError()) return PZ.g.afterAutoRetryFailed(null), iZ.asError().forward();
            if (iZ = await oZ(rZ), iZ.isError() && !rZ.aborted) {
              const ZZ = iZ.asError().debugResult;
              await PZ.g.afterJoinFailed(KZ.endpoint, ZZ, null), PZ.g.afterAutoRetryFailed(ZZ)
            } else if (!iZ.isError()) {
              var RZ;
              PZ.g.afterAutoRetryJoined(null !== (RZ = HZ()) && void 0 !== RZ ? RZ : 0)
            }
          }
          return iZ.isError() ? (!0 === iZ.asError().debugResult.GZ && rZ.aborted && ff(tZ), iZ.asError().forward()) : (PZ.g.afterJoined(KZ.endpoint), WZ.l.jI("joinedGame", {
            gameNameWithVariation: KZ.gameNameWithVariation,
            lobbyName: KZ.lobbyName
          }), (0, dZ.U)(), (0, kZ.f)(), aZ.d.value({
            gameNameWithVariation: KZ.gameNameWithVariation,
            lobbyName: KZ.lobbyName
          }))
        }
      }(ZZ);
      return function() {
        for (var ZZ = arguments.length, QZ = new Array(ZZ), aZ = 0; aZ < ZZ; aZ++) QZ[aZ] = arguments[aZ];
        const [sZ, , GZ, , pZ, yZ] = QZ, rZ = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new OZ.d(pZ, (ZZ => {
            WZ.l.jI("waitingForServer", ZZ)
          }))
        };
        return Zf((ZZ => fZ({
          retrying: ZZ,
          state: rZ
        }, ...QZ)), {
          direct: !(0, nZ.I)(GZ),
          quickPlay: (0, nZ.I)(sZ),
          updateRejoin: yZ,
          review: (0, EZ.i)(),
          matchmadeAgain: () => rZ.matchmadeAgain
        }, pZ)
      }
    }((async function(ZZ, fZ) {
      let {
        place: QZ,
        userContext: GZ,
        direct: pZ,
        matchedAt: yZ,
        rematch: rZ
      } = ZZ;
      const NZ = pZ ? 1 / 0 : yZ;
      let gZ;
      try {
        gZ = await (0, Sf.loadWasmPlay)()
      } catch (IZ) {
        return console.error("The wasm client did not load:", IZ), (0, EZ.s)({
          websocketUrl: null
        }), aZ.d.errorWithCode(String(IZ), sZ.n.CONNECT_TO_GAME_SERVER, {
          error: IZ,
          severity: fZ.aborted ? "low" : "medium",
          GZ: fZ.aborted
        })
      }
      return gZ.playWasmGame({
        userContext: GZ,
        place: QZ,
        matchedAt: NZ,
        rematch: rZ
      }, fZ)
    }));

    function Rf() {
      return (0, Sf.loadWasmPlay)().catch((() => {})), Tf(...arguments)
    }
  },
  10125: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => gZ,
      g: () => KZ
    });
    var aZ = QZ(10133),
      sZ = QZ(34),
      GZ = QZ(826),
      pZ = QZ(1532),
      yZ = QZ(2505),
      rZ = QZ(10131),
      NZ = QZ(2418);
    const gZ = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      IZ = "gameServerRoute";
    async function CZ(ZZ) {
      if (!ZZ.ok) {
        const fZ = await ZZ.text().catch((() => ""));
        return 403 === ZZ.status && fZ === aZ.e ? "ipv6Refused" : "other"
      }
      const fZ = await ZZ.json().catch((() => null));
      return "object" === typeof fZ && null !== fZ && Number.isFinite(fZ.version) ? "ours" : "other"
    }
    const KZ = new class {
      constructor(ZZ) {
        this.deps = ZZ, this.autoRetriesLeft = 1, this.aliasFailedAt = null
      }
      hostFor(ZZ) {
        return (0, aZ.p)(ZZ) && this.holdsAlias() ? (0, aZ.i)(ZZ) : ZZ
      }
      async afterJoinFailed(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const sZ = new URL(ZZ).hostname;
        return (0, aZ.o)(sZ) ? await this.afterAliasJoinFailed(sZ, fZ, QZ) : void 0 !== fZ.gameServerUnreachable && this.checksJoinsTo(sZ) && this.settle(await this.check(sZ)) ? "reroute" : null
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
      async waitToRetry(ZZ) {
        const fZ = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(fZ, ZZ).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(ZZ) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", ZZ)
      }
      afterAutoRetryFailed(ZZ) {
        if (!this.deps.enabled) return;
        if (null === ZZ) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: fZ
        } = ZZ;
        void 0 === fZ ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === fZ.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", fZ.code) : this.deps.report("game_server_route", `cf_retry_failed:${fZ.at}`, fZ.code)
      }
      afterMatchmade(ZZ) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const fZ = (0, aZ.o)(new URL(ZZ).hostname);
        this.deps.report("game_server_route", fZ ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(ZZ, fZ, QZ) {
        const aZ = new URL(ZZ).hostname;
        if (!this.deps.enabled || !this.checksJoinsTo(aZ) || !await this.deps.seatLegs.whenSlow(fZ)) return null;
        const sZ = this.deps.seatLegs.answered,
          GZ = await this.check(aZ);
        return QZ() ? this.settle(GZ) ? "blocked" : "reported" : "blocked" !== GZ.outcome || fZ.aborted || this.deps.seatLegs.answered !== sZ ? null : (this.settle(GZ), "blocked")
      }
      afterAliasJoinLeft(ZZ) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", ZZ)
      }
      afterJoined(ZZ) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const fZ = new URL(ZZ).hostname,
          QZ = (0, aZ.o)(fZ);
        if (QZ) this.deps.report("game_server_route", "cf_join", 0);
        else if (!(0, aZ.p)(fZ) || this.deps.random() >= .01) return;
        const sZ = QZ ? (0, aZ.l)(fZ) : fZ;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(sZ, "direct", "direct_failed"), await this.reportRtt((0, aZ.i)(sZ), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(ZZ, fZ, QZ) {
        var aZ;
        let {
          gameServerUnreachable: sZ,
          joinFailure: GZ
        } = fZ;
        return void 0 === GZ ? null : "refused" === GZ.at ? (this.deps.report("game_server_route", "cf_join_refused", GZ.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${GZ.at}`, GZ.code), null !== QZ && this.deps.report("game_server_route", "cf_failed_since_route", QZ), this.aliasFailedAt = this.deps.now(), void 0 === sZ ? null : "cloudflare" === (null === (aZ = this.stored()) || void 0 === aZ ? void 0 : aZ.route) && "ours" === (await this.probeHost(ZZ)).answer ? "cloudflare" === this.heldRoute() && gZ.has(GZ.at) ? "retry" : null : (this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(ZZ) {
        return (0, aZ.p)(ZZ) && "direct" !== this.heldRoute()
      }
      settle(ZZ) {
        let {
          outcome: fZ,
          cfMs: QZ
        } = ZZ;
        return this.deps.report("game_server_route", fZ, QZ), "blocked" === fZ && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(ZZ) {
        const fZ = this.probeHost((0, aZ.i)(ZZ));
        if ("none" !== (await this.probeHost(ZZ)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: QZ,
          ms: sZ
        } = await fZ;
        return "ours" !== QZ && "ipv6Refused" !== QZ ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(ZZ)).answer ? {
          outcome: "direct_reachable",
          cfMs: sZ
        } : {
          outcome: "ipv6Refused" === QZ ? "blocked_ipv6" : "blocked",
          cfMs: sZ
        }
      }
      async reportRtt(ZZ, fZ, QZ) {
        const aZ = "ours" === (await this.probeHost(ZZ)).answer ? await this.probeHost(ZZ) : null;
        "ours" === (null === aZ || void 0 === aZ ? void 0 : aZ.answer) ? this.deps.report("game_server_rtt", fZ, aZ.ms): this.deps.report("game_server_rtt", QZ, 0)
      }
      probeHost(ZZ) {
        return this.deps.probe(`https://${ZZ}/version`, 8e3)
      }
      stored() {
        return function(ZZ) {
          if ("object" !== typeof ZZ || null === ZZ) return null;
          const {
            route: fZ,
            until: QZ
          } = ZZ;
          return "cloudflare" !== fZ && "direct" !== fZ || "number" !== typeof QZ ? null : {
            route: fZ,
            until: QZ
          }
        }(this.deps.storage.getItem(IZ))
      }
      heldRoute() {
        const ZZ = this.stored();
        return null !== ZZ && ZZ.until > this.deps.now() ? ZZ.route : null
      }
      store(ZZ) {
        this.deps.storage.setItem(IZ, ZZ)
      }
    }({
      storage: sZ.j,
      probe: async function(ZZ, fZ) {
        const QZ = performance.now(),
          aZ = await (0, pZ.q)(ZZ, {
            cache: "no-store"
          }, fZ, (async ZZ => {
            const fZ = Math.round(performance.now() - QZ);
            return {
              answer: await CZ(ZZ),
              ms: fZ
            }
          }));
        return null !== aZ && void 0 !== aZ ? aZ : {
          answer: "none",
          ms: 0
        }
      },
      report: NZ.L,
      enabled: !(0, GZ.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: ZZ => new Promise((fZ => {
        setTimeout(fZ, ZZ)
      })),
      sleep: yZ.d,
      seatLegs: rZ.g
    })
  },
  42741: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => CZ,
      h: () => gZ,
      l: () => KZ,
      m: () => IZ
    });
    var aZ = QZ(167),
      sZ = QZ(1144),
      GZ = QZ(1235),
      pZ = QZ(34);
    const yZ = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      rZ = "playSessionGameNameWithVariation",
      NZ = "wasMatchmakePlayer";

    function gZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m;
      (0, GZ.e)(ZZ, yZ)
    }

    function IZ() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m).setItem(NZ, !0)
    }

    function CZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m;
      return (0, GZ.b)(ZZ, yZ)
    }

    function KZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pZ.m;
      const QZ = (0, GZ.b)(fZ, yZ),
        gZ = function(ZZ) {
          const fZ = ZZ.getItem(rZ);
          return "string" !== typeof fZ ? null : fZ
        }(fZ),
        IZ = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m).getItem(NZ)
        }(fZ);
      let CZ;
      return CZ = null !== QZ && null !== gZ && (0, GZ.c)(fZ, yZ) && function(ZZ, fZ, QZ) {
          const sZ = (0, aZ.Lb)(ZZ),
            GZ = (0, aZ.Lb)(fZ),
            pZ = (0, aZ.Fb)(ZZ),
            yZ = (0, aZ.Fb)(fZ);
          return !(sZ !== GZ || !QZ) || sZ === GZ && pZ === yZ
        }(gZ, ZZ, IZ) ? QZ : (0, sZ.d)(), (0, GZ.h)(fZ, yZ, CZ), fZ.setItem(rZ, ZZ),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m).removeItem(NZ)
        }(fZ), CZ
    }
  },
  42734: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => LZ,
      e: () => eZ
    });
    var aZ = QZ(164),
      sZ = QZ(155),
      GZ = QZ(1030),
      pZ = QZ(6058),
      yZ = QZ(475),
      rZ = QZ(3966),
      NZ = QZ(167),
      gZ = QZ(493),
      IZ = QZ(2464),
      CZ = QZ(1626),
      KZ = QZ(7440),
      vZ = QZ(116),
      uZ = QZ(826),
      qZ = QZ(2333),
      zZ = QZ(774),
      hZ = QZ(42741),
      oZ = QZ(34),
      nZ = QZ(1230),
      JZ = QZ(2150),
      cZ = QZ(1035),
      bZ = QZ(42321),
      AZ = QZ(1756),
      WZ = QZ(39699),
      SZ = QZ(2214);

    function LZ() {
      var ZZ, fZ;
      return [...null !== (ZZ = navigator.languages) && void 0 !== ZZ ? ZZ : [null !== (fZ = navigator.language) && void 0 !== fZ ? fZ : "none"], "En-GB"]
    }

    function eZ(ZZ, fZ, QZ, eZ, MZ) {
      const XZ = (0, aZ.l)(fZ) ? (0, aZ.v)(fZ) : null,
        dZ = ZZ.isLoggedIn() && void 0 !== (0, sZ.e)(GZ.n, uZ.siteUsed) ? (0, cZ.e)() : null,
        {
          review: EZ
        } = (0, AZ.e)(),
        tZ = {
          cookies: (0, qZ.getAllCookiesForGameNameWithVariation)(fZ),
          isMobile: (0, vZ.isMobile)(),
          isUsingCustomGameTexturePack: null !== XZ && MZ(XZ),
          generalCookies: {
            joinDiscord: !!oZ.j.getItem("DiscordPressed"),
            newGo: KZ.b,
            ...(0, JZ.e)(ZZ.getMetricsCookies()),
            trafficCode: eZ,
            compliance: vZ.compliance,
            [pZ.c]: String(!(0, WZ.b)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, vZ.getBrowserName)(),
            version: (0, vZ.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, vZ.getPlatformType)(),
            deviceType: (0, zZ.c)()
          },
          isLoggedIn: ZZ.isLoggedIn(),
          lobbyName: QZ,
          languages: LZ(),
          version: yZ.d,
          siteUsed: uZ.siteUsed,
          subsiteUsed: uZ.subsiteUsed,
          playSessionId: (0, hZ.l)(fZ),
          visitSessionId: (0, nZ.getVisitSessionId)(),
          clientReason: IZ.q.reason,
          budgetBasis: (0, bZ.i)(),
          utcOffsetMinutes: (0, rZ.f)(),
          inputClass: (0, SZ.d)(),
          ...null !== CZ.m && {
            diagClaim: CZ.m.claimId
          },
          ...null !== dZ && {
            webGpuLoss: dZ
          },
          ...null !== EZ && {
            review: EZ
          }
        };
      return null !== XZ && (0, NZ.yc)(XZ) ? (tZ.lobbyName = (0, aZ.i)(XZ, (0, aZ.t)(fZ), QZ), {
        roomName: `classic_${gZ.h}`,
        joinOptions: tZ
      }) : {
        roomName: fZ,
        joinOptions: tZ
      }
    }
  },
  42766: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ
    });
    var aZ = QZ(1621);

    function sZ(ZZ) {
      const fZ = Math.round(performance.now());
      if ("finish" === ZZ.step) {
        const {
          tookMs: QZ,
          ...sZ
        } = ZZ;
        (0, aZ.logClientMeasurement)("wasm_load_ahead", {
          ms: fZ,
          took: Math.round(QZ)
        }, sZ)
      } else(0, aZ.logClientMeasurement)("wasm_load_ahead", {
        ms: fZ
      }, ZZ)
    }
  },
  10133: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => rZ,
      i: () => sZ,
      l: () => GZ,
      o: () => pZ,
      p: () => yZ
    });
    const aZ = "cf-";

    function sZ(ZZ) {
      return `${aZ}${ZZ}`
    }

    function GZ(ZZ) {
      return ZZ.slice(aZ.length)
    }

    function pZ(ZZ) {
      return ZZ.startsWith(sZ("game-server-"))
    }

    function yZ(ZZ) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(ZZ)
    }
    const rZ = "ipv6_unsupported"
  },
  42753: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ
    });
    var aZ = QZ(143);

    function sZ(ZZ) {
      var fZ, QZ;
      return null !== (fZ = null === (QZ = (0, aZ.r)(ZZ)) || void 0 === QZ ? void 0 : QZ.defaultListedVariation) && void 0 !== fZ ? fZ : ZZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);