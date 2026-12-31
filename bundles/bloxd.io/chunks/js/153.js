export const id = 153;
export const ids = [151, 153];
export const modules = {
  14022: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      d: () => sU,
      g: () => dU,
      k: () => DU,
      m: () => vU,
      p: () => nU,
      q: () => AU
    });
    var EU = aU(951),
      cU = aU(8806);

    function XU(UU) {
      return dU(UU) === EU.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function dU(UU) {
      return "object" === typeof UU && null !== UU ? UU.code : void 0
    }
    const HU = new Set([EU.c.failedConnectionArgs.code, EU.c.failedConnectionArgs2.code, EU.c.failedConnectionArgs4.code, EU.c.failedConnectionArgs5.code]);

    function sU(UU) {
      return "refused" === (null === UU || void 0 === UU ? void 0 : UU.at) && HU.has(UU.code)
    }
    let hU = 0;

    function DU() {
      return hU++, 1 === hU ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function vU(UU) {
      var pU;
      return null !== (pU = Object.keys(cU.e).find((pU => cU.e[pU] === UU))) && void 0 !== pU ? pU : null
    }

    function AU(UU) {
      return "notWhitelisted" === UU ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const nU = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  42850: (UU, pU, aU) => {
    function EU(UU) {
      return String(UU).replace(/\d/g, (UU => String.fromCharCode(97 + Number(UU))))
    }
    aU.d(pU, {
      c: () => EU
    })
  },
  42922: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      d: () => dU
    });
    var EU = aU(42912);
    const cU = ["boot", "core_ready", "joined"];
    class XU {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = UU, this.frames = pU, this.onOver = aU, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = UU, this.step = aU, this.stepAtMs = UU, pU || this.show(UU), !0)
      }
      reach(UU, pU) {
        !this.open || cU.indexOf(UU) <= cU.indexOf(this.step) || (this.step = UU, this.stepAtMs = pU, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(pU - this.visibleFromMs, 0), this.visibleFromMs = pU, this.gap.restart(pU)))
      }
      pageShown(UU) {
        this.open && null === this.visibleFromMs && this.show(UU)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(UU, pU) {
        var aU, EU, cU, XU;
        const dU = this.startMs;
        if (null === dU || this.over) return null;
        const HU = null === this.visibleFromMs ? 0 : Math.max(pU - this.visibleFromMs, 0);
        if (this.visibleMs + HU < 2e3) return "hidden" !== UU ? this.done() : null !== this.visibleFromMs && (this.hide(pU), this.hides++), null;
        const sU = null === this.visibleFromMs ? null : this.gap.seen(pU),
          hU = {
            end: UU,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + HU,
            visibleMs: this.visibleMs + HU,
            waitedMs: Math.max(pU - dU, 0),
            stepWaitedMs: Math.max(pU - this.stepAtMs, 0),
            hides: this.hides,
            page: null === sU ? "" : this.gap.words(!1, pU),
            seenMs: null !== (aU = null === sU || void 0 === sU ? void 0 : sU.spanMs) && void 0 !== aU ? aU : 0,
            rafs: null !== (EU = null === sU || void 0 === sU ? void 0 : sU.rafs) && void 0 !== EU ? EU : 0,
            timers: null !== (cU = null === sU || void 0 === sU ? void 0 : sU.timers) && void 0 !== cU ? cU : 0,
            timerGapMs: null !== (XU = null === sU || void 0 === sU ? void 0 : sU.longestGapMs) && void 0 !== XU ? XU : 0
          };
        return this.done(), hU
      }
      show(UU) {
        this.visibleFromMs = UU, this.gap.restart(UU), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(UU) {
        if (null === this.visibleFromMs) return;
        const pU = Math.max(UU - this.visibleFromMs, 0);
        this.visibleMs += pU, this.stepVisibleMs += pU, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function dU(UU, pU) {
      const aU = [
        ["", `boot unshown, ${UU.step}, ended ${UU.end}`], ...pU.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...pU.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === pU.videoAd ? [] : [
          [", ", `ad:${pU.videoAd}`]
        ],
        [", ", `step visible ${(0,EU.m)(UU.stepVisibleMs)}`],
        [", ", `visible ${(0,EU.m)(UU.visibleMs)}`], ...UU.page.split(" ").filter((UU => "" !== UU)).map(((UU, pU) => [0 === pU ? ", " : " ", UU])), [", ", `waited ${(0,EU.m)(UU.waitedMs)}`], ...UU.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, EU.h)(aU)
    }
  },
  42946: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      e: () => hU,
      g: () => HU,
      k: () => XU
    });
    var EU = aU(951),
      cU = aU(4275);

    function XU(UU) {
      const pU = UU.endsWith(EU.h);
      return {
        text: (pU ? UU.slice(0, -EU.h.length) : UU) || null,
        dropsCache: pU
      }
    }
    const dU = "Either your internet isn't working or this is a bug.";

    function HU(UU, pU) {
      const aU = hU(UU);
      return null !== aU.name && "" === EU.c[aU.name].text && null !== pU ? pU : aU.reason
    }
    const sU = "You were removed from the game.";

    function hU(UU) {
      var pU;
      let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const XU = null !== (pU = Object.keys(EU.c).find((pU => EU.c[pU].code === UU))) && void 0 !== pU ? pU : null;
      if (null === XU) return {
        code: UU,
        name: XU,
        reason: null !== aU && void 0 !== aU ? aU : `${dU}\nCode: ${UU}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: HU,
        canReconnect: hU = !1
      } = EU.c[XU], DU = UU === EU.c.outdatedVersion.code || UU === EU.c.loadRecaptchaError.code;
      return {
        code: UU,
        name: XU,
        reason: "" !== HU ? HU : null !== aU && void 0 !== aU ? aU : UU === EU.c.gameOrPluginKick.code ? sU : `Code: ${UU}`,
        canReconnect: hU,
        automaticallyReconnect: (0, cU.v)(UU),
        requiresRefresh: DU
      }
    }
  },
  43006: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => EU
    });
    const EU = {
      destroy_stage_0: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAK0lEQVQYlWP8//8/IwMewIRPknQFjIyM/wmaYGdn9w9FE7IjYSagiFHsCwCM7A/Ccc+NjAAAAABJRU5ErkJggg==",
      destroy_stage_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAQklEQVQYlYWPMQ4AIAgDOeO7+v9XWScMOGinpjmgYJt4aKQB/ASqKtwASeuGZxrbAEhyRJxe1JJ1debtRIZt6PfmBqYNG36KBWHbAAAAAElFTkSuQmCC",
      destroy_stage_2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAARUlEQVQYlYWPwQnAMAwDdaVr2ftPVfWVIBJC9DI6LMvYRpIAjzn1rMaq9wQAbwnd/SWUJNkmb1eVkx07zPK5PaLTu37xA3+wH3UI6vmHAAAAAElFTkSuQmCC",
      destroy_stage_3: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAASUlEQVQYlW2PwQ3AMAjEfFXXYv+x3A+pSNqT+IBPMlEDkEQ6awdwMaJGzYTfVJUL4GydUFW5AbM5j2o+DrMEcE+g5dKzf/FrDjw47TfQdOS/BAAAAABJRU5ErkJggg==",
      destroy_stage_4: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATklEQVQYlYWPsRHDQAzDQF/W4u8/lZEmn5PtwuwkETwqagCSyE97B3AwpEbNNH8A1lpn2wvwN824tqpp6yN2G+dRzaPDhLgPm56peXvzC7EqSTSAXQcxAAAAAElFTkSuQmCC",
      destroy_stage_5: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATElEQVQYlW2PwREAMQgCIX1p/1Xd3idmNBN/iotowJJkG+2q2WkARwRD2LUkKTO/m44I7mWVyxDrxIsEvCqg7ZOhAyNx0d3Vrzc7+AM+lEvjLYgPSwAAAABJRU5ErkJggg==",
      destroy_stage_6: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAT0lEQVQYlW2PyQ2AQAwDx9tXtv+qGD4ERQt+RY7lI2oAksiD5gBWH1WlGjUtTuIC2HtfHHi5qvJ0mRxt27nzqWZ1VhJnuU/Js8u77m/mFNyVEDqzHRw/iwAAAABJRU5ErkJggg==",
      destroy_stage_7: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAJklEQVQYlWNgQAK2trb/GXABXJIsuCThYsiSMDZBq7AqoEw3Pp0AAAYX+aJ4oVQAAAAASUVORK5CYII=",
      destroy_stage_8: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAUUlEQVQYlV2PwQ3AMAwCoepazvDJXr1+apWEl40BYQHWh6pCAcACDLiq6DlFtySNMZ4kt6RcOiW5LdI2eZxzXmpBurPLVqjda60/Ob84uwB+AVXlTrnZ3+XVAAAAAElFTkSuQmCC",
      destroy_stage_9: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAUElEQVQYlW2OyQ3AMAgEhyhtQfF2X9m8IKvIvBDMHkgKSQGQmcJGUtBAZsr3hm6Aqnr4zUBOt4vfJh8gIuTPtdZFK1ztXUbtcXvvz/nU3F1eyBpW2eqlL9QAAAAASUVORK5CYII="
    }
  },
  42828: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => MU,
      f: () => KU,
      i: () => AU,
      j: () => vU
    });
    const EU = 2e3,
      cU = "unavailable";
    let XU = () => Promise.resolve().then((() => aU(2531))),
      dU = null,
      HU = null,
      sU = hU();

    function hU() {
      let UU = () => {};
      return {
        promise: new Promise((pU => {
          UU = () => {
            pU(null)
          }
        })),
        resolve: UU
      }
    }

    function DU() {
      if (null === dU) {
        const UU = XU();
        dU = UU, UU.then((pU => {
          dU === UU && (HU = pU)
        }), (() => {
          dU === UU && (dU = null)
        }))
      }
      return dU
    }

    function vU() {
      DU().catch((() => {}))
    }

    function AU() {
      sU.resolve()
    }

    function nU(UU, pU, aU, EU) {
      if (null === UU) return {
        errorKind: pU,
        fingerprint: cU,
        dedupe: `${pU}|${EU}`
      };
      const {
        fingerprint: XU
      } = UU.clientErrorKey(pU, aU, EU);
      return {
        errorKind: pU,
        fingerprint: XU,
        dedupe: XU
      }
    }

    function MU(UU, pU, aU, EU) {
      return null === HU ? EU ? (vU(), nU(null, UU, pU, aU)) : null : nU(HU, UU, pU, aU)
    }
    async function KU(UU, pU, aU) {
      let cU;
      const XU = new Promise((UU => {
        cU = setTimeout((() => {
          UU(null)
        }), EU)
      }));
      try {
        return nU(await Promise.race([DU(), XU, sU.promise]), UU, pU, aU)
      } catch {
        return nU(null, UU, pU, aU)
      } finally {
        clearTimeout(cU)
      }
    }
  },
  42826: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      BUILT_IN_ANIMATIONS_SITE: () => jp,
      CAMERA_DIRECTOR_SITE: () => op,
      CORE_ERRORS_SITE: () => Zp,
      EVENT_OVERFLOW_SITE: () => ip,
      FIRST_VIEW_SITE: () => tp,
      GPU_DEVICE_SITE: () => kp,
      GraphicsLostError: () => DE,
      HIDDEN_KILL_RETRY_WORDS: () => Tc,
      HIDDEN_RESTORE_FALLBACK_WORDS: () => rc,
      JOIN_SITE: () => zp,
      LEAVE_SITE: () => Bp,
      MAIN_THREAD_SITE: () => Jp,
      MODEL_FEED_SITE: () => Yp,
      MODEL_POOL_SITE: () => Np,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => Op,
      NON_FATAL_REPORTS_PER_SESSION: () => Ta,
      PIXEL_N_CHANGE_MEASUREMENT: () => cc,
      PREVIEW_ANIMATIONS_SITE: () => Sp,
      QUALITY_STEPS_SITE: () => gp,
      RENDER_RELOAD_SITE: () => Gp,
      REQUEST_DEVICE_SITE: () => yp,
      TEXTURE_NAMES_SITE: () => Lp,
      TEXTURE_PACK_FEED_SITE: () => ep,
      TEXTURE_PACK_SWAP_SITE: () => Qp,
      TurnstilePageError: () => FE,
      WASM_LOAD_SITE: () => xp,
      countGlOpenBack: () => fE,
      countRenderLost: () => Rc,
      crashError: () => Pa,
      crashReportsSettled: () => ka,
      deviceLossFields: () => pE,
      deviceLossWords: () => bc,
      flushCrashReports: () => Ja,
      joinFailureCode: () => PE,
      loadRecoveryCode: () => KE,
      lokiTransport: () => aa,
      modelFailureCode: () => YE,
      noteGlOpenFailure: () => TE,
      readTrap: () => cE,
      renderLoss: () => lc,
      renderReloadMessage: () => fc,
      reportBootUnshown: () => pc,
      reportCameraDirectorFault: () => hc,
      reportCoreErrors: () => ma,
      reportCrash: () => Ia,
      reportDataLoadFailure: () => zc,
      reportDisconnect: () => BE,
      reportDroppedRequiredLimits: () => CE,
      reportEventOverflow: () => QE,
      reportFirstViewNoTerrain: () => OE,
      reportFirstViewUnshown: () => Uc,
      reportGlOpenReload: () => rE,
      reportGpuRefused: () => bE,
      reportHeldModel: () => LE,
      reportHiddenRestoreDrew: () => Vc,
      reportLightFault: () => oE,
      reportLoadRecovery: () => VE,
      reportLoadReload: () => lE,
      reportMainStall: () => ac,
      reportMemoryShed: () => mE,
      reportModelFailure: () => NE,
      reportModelPoolFailure: () => GE,
      reportModelsModuleRetry: () => SE,
      reportNoBackendRetry: () => nE,
      reportNoGraphicsScreen: () => Na,
      reportPageJoinFailure: () => ZE,
      reportPixelNChange: () => Xc,
      reportPrePictureStall: () => Ec,
      reportQualityStepsThrew: () => dc,
      reportReconnectGaveUp: () => uE,
      reportRenderRecovery: () => Ya,
      reportRenderReload: () => Ic,
      reportReplayFault: () => sc,
      reportStaleBuildReload: () => uc,
      reportStoppedCore: () => dE,
      reportTerrainTextureFailure: () => Zc,
      reportTexturePackFeedLoadFailure: () => jE,
      reportTexturePackKeptOut: () => eE,
      reportUnstreamedCoreLoad: () => RE,
      reportUnusedSeat: () => zE,
      reportWorkerLost: () => tE,
      reportWorkerStartTimeout: () => Hc,
      reportWorldgenGaveUp: () => gE,
      reportWorldgenLoadFailure: () => iE,
      reportWorldgenWorkerLost: () => JE,
      reportWorldgenWorkerTrapped: () => kE,
      resetCrashReports: () => oa,
      sendOffGameLoss: () => Sa,
      setCrashAdPreload: () => Aa,
      setCrashBackend: () => va,
      setCrashCoreRecycles: () => na,
      setCrashScreen: () => Ha,
      setCrashTransport: () => Xa,
      showCrash: () => XE,
      showJoinFailure: () => IE,
      showUnsupported: () => vE,
      unknownSkyWords: () => ga,
      unsupportedCrashScreen: () => AE,
      warmCrashCounts: () => Ba
    });
    var EU = aU(144),
      cU = aU(118),
      XU = aU(1846),
      dU = aU(1715),
      HU = aU(1718),
      sU = aU(2551),
      hU = aU(996),
      DU = aU(7764),
      vU = aU(2546),
      AU = aU(7508),
      nU = aU(42828),
      MU = aU(1297);
    const KU = "wasm client fatal panic",
      VU = 120,
      bU = 160,
      CU = new RegExp(`^(?:${["called `Option::unwrap\\(\\)` on a `None` value","index out of bounds: the len is \\d+ but the index is \\d+","range (?:start|end) index \\d+ out of range for slice of length \\d+","slice index starts at \\d+ but ends at \\d+","attempt to (?:add|subtract|multiply|divide|negate|shift left|shift right|calculate the remainder)[a-z ]*","(?:RefCell )?already (?:mutably )?borrowed","internal error: entered unreachable code","not (?:yet )?implemented","capacity overflow","explicit panic"].join("|")})`),
      rU = /^(called `Result::unwrap\(\)` on an `Err` value|a WebGPU call failed): JsValue\((.*)/,
      TU = /^\w{1,40}: (?:GPU\w+\.\w+: [A-Za-z ]+|Failed to execute '\w+' on 'GPU\w+')/,
      fU = /^TypeError: (?:(?:null|undefined) is not an object \(evaluating '[\w$.()[\], ]{1,80}'\)|Cannot read properties of (?:null|undefined) \(reading '\w{1,40}'\))/;

    function WU(UU) {
      var pU, aU, EU, cU, XU, dU;
      const [, HU, sU] = null !== (pU = rU.exec(UU)) && void 0 !== pU ? pU : [];
      var hU;
      if (void 0 === sU) return null === (hU = CU.exec(UU)) || void 0 === hU ? void 0 : hU[0];
      const DU = "a WebGPU call failed" === HU ? null === (aU = /^\w{1,40}(?=:)/.exec(sU)) || void 0 === aU ? void 0 : aU[0] : void 0;
      return null !== (EU = null !== (cU = null === (XU = TU.exec(sU)) || void 0 === XU ? void 0 : XU[0]) && void 0 !== cU ? cU : null === (dU = fU.exec(sU)) || void 0 === dU ? void 0 : dU[0]) && void 0 !== EU ? EU : DU && `${DU}: withheld`
    }

    function qU(UU) {
      var pU, aU;
      const [, EU, cU] = null !== (pU = /^panicked at (\S+?:\d+:\d+):?\s*(.*)/.exec(UU)) && void 0 !== pU ? pU : [];
      return void 0 === EU || void 0 === cU ? {
        at: "unknown",
        words: "withheld"
      } : {
        at: EU.slice(-VU),
        words: (null !== (aU = WU(cU)) && void 0 !== aU ? aU : "withheld").slice(0, bU)
      }
    }
    let lU = !1;

    function RU(UU, pU) {
      let {
        code: aU,
        backend: EU,
        clientVersion: cU
      } = pU;
      lU || (lU = !0, (0, HU.logClientLineFromEveryPage)(KU, {
        ...(0, MU.c)(),
        ...qU(UU),
        code: aU,
        backend: EU,
        clientVersion: cU
      }))
    }
    var FU = aU(8668),
      PU = aU(42833),
      IU = aU(42850),
      ZU = aU(42858),
      xU = aU(4275),
      zU = aU(2540);

    function BU() {
      var UU;
      return null !== (UU = (0, hU.A)()) && void 0 !== UU ? UU : "unknown"
    }

    function uU(UU, pU, aU, EU, cU) {
      const XU = null === pU ? "untimed" : `${Math.round(pU)} ms`;
      return (0, zU.w)(`${zU.f}${aU}, gpu ${(0,IU.c)(cU)}, blocking ${XU}, drawn ${Math.round(UU)} ms apart, timers ${EU.timers}, timer gap ${Math.round(EU.longestGapMs)} ms`)
    }

    function YU(UU, pU, aU) {
      return `frozen before the picture, ${pU}, gpu ${(0,IU.c)(aU)}, for ${Math.round(UU)} ms`
    }
    var NU = aU(7674),
      LU = aU(871),
      GU = aU(106),
      SU = aU(840),
      iU = aU(4278),
      jU = aU(10426),
      eU = aU(1182),
      QU = aU(1274),
      tU = aU(42865),
      JU = aU(42912),
      yU = aU(42922),
      kU = aU(7081),
      oU = aU(42927),
      gU = aU(42935),
      mU = aU(8673);
    const wU = new Map([
        [mU.G.SetCamDir, "set_cam_dir"],
        [mU.G.SetCameraZoom, "set_camera_zoom"],
        [mU.G.PlayerZoom, "player_zoom_option"],
        [mU.G.ForcedDirection, "forced_camera_direction_option"],
        [448, "third_person_for"],
        [mU.G.ScriptedPose, "scripted_pose"],
        [450, "freecam_move"],
        [451, "scripted_release"],
        [452, "set_zoom"],
        [453, "swap_zoom"],
        [454, "freecam"],
        [455, "second_centres"],
        [456, "set_camera_far"],
        [457, "highlight_cell"],
        [458, "camera_turn"],
        [459, "predict_follow_target"]
      ]),
      OU = new Map([
        [mU.H.Length, "length"],
        [mU.H.NotFinite, "not_finite"],
        [mU.H.ZeroDirection, "zero_direction"],
        [mU.H.OutOfRange, "out_of_range"],
        [mU.H.UnknownKind, "unknown_kind"]
      ]);

    function Up(UU, pU) {
      var aU, EU;
      if (UU !== FU.$.CameraCmdBad) return;
      const cU = 65535 & pU,
        XU = pU >>> 16;
      return {
        lastErrorDetail: `${null!==(aU=wU.get(cU))&&void 0!==aU?aU:`cmd_${cU}`}:${null!==(EU=OU.get(XU))&&void 0!==EU?EU:`kind_${XU}`}`
      }
    }
    var pp = aU(10439),
      ap = aU(42938),
      Ep = aU(42805),
      cp = aU(4231),
      Xp = aU(4233),
      dp = aU(42977);
    const Hp = 99999,
      sp = 999999,
      hp = 9999999,
      Dp = 999999999;

    function vp(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hp;
      return null === UU || void 0 === UU ? "none" : String(Math.min(pU, Math.max(0, Math.round(UU))))
    }

    function Ap(UU) {
      const {
        connection: pU,
        sinceServerMessageMs: aU,
        chunks: EU,
        worldgen: cU,
        worldgenWaiting: XU
      } = UU, {
        pingSentId: dU,
        pingIdAtJoin: HU,
        wsBufferedBytes: sU,
        netOutDropped: hU,
        bytesReceived: DU,
        sinceJoinMs: vU
      } = UU, AU = null !== UU.pingAnswered && UU.pingAnswered.id > HU ? UU.pingAnswered : null, nU = [pU, vp(aU, sp), vp(null === EU || void 0 === EU ? void 0 : EU.received), vp(null === EU || void 0 === EU ? void 0 : EU.Fp), vp(null === EU || void 0 === EU ? void 0 : EU.stored), cU, vp(XU), vp(null === EU || void 0 === EU ? void 0 : EU.generated)], MU = [vp(dU - HU), vp(null === AU ? null : AU.id - HU), vp(null === AU || void 0 === AU ? void 0 : AU.roundTripMs, sp), vp(sU, hp), vp(hU), vp(DU, Dp), vp(vU, sp), vp(null === EU || void 0 === EU ? void 0 : EU.requestsWaiting), vp(0 === (null === EU || void 0 === EU ? void 0 : EU.requestsWaiting) ? null : null === EU || void 0 === EU ? void 0 : EU.oldestRequestMs, sp)];
      return {
        loadState: nU.join(":"),
        loadLink: MU.join(":")
      }
    }
    var np = aU(42919),
      Mp = aU(43004),
      Kp = aU(43017);
    const Vp = 250,
      bp = 16;

    function Cp(UU, pU) {
      let aU = null;
      try {
        const EU = document.createElement("canvas");
        if (EU.width = bp, EU.height = bp, aU = EU.getContext(UU, pU), null === aU) return "none";
        if (aU.isContextLost()) return "lost";
        aU.clearColor(1, 0, 1, 1), aU.clear(aU.COLOR_BUFFER_BIT);
        const cU = new Uint8Array(4);
        return aU.readPixels(0, 0, 1, 1, aU.RGBA, aU.UNSIGNED_BYTE, cU), aU.isContextLost() ? "lost" : "255,0,255,255" === cU.join() ? "alive" : "wrong"
      } catch {
        return "threw"
      } finally {
        try {
          var EU, cU;
          null === (EU = aU) || void 0 === EU || null === (cU = EU.getExtension("WEBGL_lose_context")) || void 0 === cU || cU.loseContext()
        } catch {}
      }
    }

    function rp(UU, pU) {
      const aU = performance.now(),
        EU = (UU, pU) => performance.now() - aU < Vp ? Cp(UU, pU) : "skipped";
      return {
        game: EU(UU, {
          alpha: !0,
          premultipliedAlpha: !0,
          antialias: pU,
          depth: !0,
          stencil: !1,
          preserveDrawingBuffer: !1,
          powerPreference: SU.c
        }),
        plain: EU("webgl2", {
          antialias: !1
        }),
        webgl1: EU("webgl", {
          antialias: !1
        })
      }
    }
    var Tp = aU(43020),
      fp = aU(42739),
      Wp = aU(43023),
      qp = aU(7044),
      lp = aU(43027),
      Rp = aU(42730),
      Fp = aU(42517),
      Pp = aU(43036);
    const Ip = "[bloxd-wasm-client]",
      Zp = "coreErrors",
      xp = "wasmLoad",
      zp = "join",
      Bp = "leave",
      Yp = "modelFeed",
      Np = "modelWorkerPool",
      Lp = "textureNames",
      Gp = "renderReload",
      Sp = "previewAnimations",
      ip = "eventOverflow",
      jp = "builtInAnimations",
      ep = "texturePackFeed",
      Qp = "texturePackSwap",
      tp = "firstView",
      Jp = "mainThread",
      yp = "requestDevice",
      kp = "gpuDevice",
      op = "cameraDirector",
      gp = "qualitySteps",
      mp = 300,
      wp = 64,
      Op = 8;
    let Ua = 0;
    const pa = new Set,
      aa = (UU, pU) => {
        const aU = Ma[UU.kind],
          EU = {
            backend: sa,
            adPreload: ha,
            coreRecycles: Da
          };
        if (null === aU) return void Ea(UU, pU, EU, null);
        const cU = (0, nU.b)(aU, UU.message, UU.code, UU.fatal);
        null === cU ? ta("Loki", (async () => {
          Ea(UU, pU, EU, await (0, nU.f)(aU, UU.message, UU.code))
        })) : Ea(UU, pU, EU, cU)
      };

    function Ea(UU, pU, aU, EU) {
      let {
        backend: cU,
        adPreload: XU,
        coreRecycles: dU
      } = aU;
      const {
        kind: sU,
        code: hU,
        site: DU,
        fatal: AU,
        details: nU
      } = UU;
      if (!AU)
        if (null === EU || (0, vU.e)(EU.errorKind) || pa.has(EU.dedupe)) {
          if (Ua >= Op) return;
          Ua++
        } else pa.add(EU.dedupe);
      const MU = {
        ...nU,
        kind: sU,
        code: hU,
        site: DU,
        fatal: String(AU),
        backend: cU
      };
      XU && (MU.adPreload = "true"), dU > 0 && (MU.coreRecycles = String(dU)), null !== EU && (MU.errorKind = EU.errorKind, MU.fingerprint = EU.fingerprint), pU instanceof Error && "string" === typeof pU.stack && (MU.causeStack = pU.stack.slice(0, 2e3)), (0, HU.bC)(Pa(UU, pU), MU)
    }
    let ca = aa;

    function Xa(UU) {
      const pU = ca;
      return ca = UU, pU
    }
    let da = () => {};

    function Ha(UU) {
      const pU = da;
      return da = UU, pU
    }
    let sa = "unpicked",
      ha = !1,
      Da = 0;

    function va(UU) {
      sa = UU
    }

    function Aa(UU) {
      ha = UU
    }

    function na(UU) {
      Da = UU
    }
    const Ma = {
        crash: "wasm_load",
        unsupported: "wasm_load",
        model: "wasm_load",
        join: "matchmake_failed",
        pageJoin: null,
        coreError: null,
        meshHeap: null,
        recovered: null,
        unstreamedLoad: null,
        modelLate: null,
        worldgenLoad: null,
        texturePackLoad: null,
        texturePackKeptOut: null,
        terrainTexture: null,
        previewAnimations: null,
        builtInAnimations: null,
        seat: null,
        noTerrain: null,
        viewUnshown: null,
        bootUnshown: null,
        mainStall: null,
        prePictureStall: "wasm_load",
        staleBuild: "wasm_load",
        disconnect: "disconnect",
        linkCensus: "wasm_load",
        linksReadAfterView: "wasm_load",
        pixelNChange: "wasm_load",
        glOpenMeasure: "wasm_load",
        hiddenRestoreDrew: "wasm_load",
        gpuRefused: "wasm_load"
      },
      Ka = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      Va = new Set(["unstreamedLoad", "glOpenMeasure", "hiddenRestoreDrew", "gpuRefused"]),
      ba = new Set(["linkCensus", "linksReadAfterView", "pixelNChange", "glOpenMeasure", "prePictureStall", "hiddenRestoreDrew", "gpuRefused"]);

    function Ca(UU) {
      return ba.has(UU) || Va.has(UU)
    }
    let ra = !1;
    const Ta = 20,
      fa = new Map;
    let Wa = 0,
      qa = 0;
    const la = new Set;
    let Ra = null;
    const Fa = new Set;

    function Pa(UU, pU) {
      const aU = Object.assign(new Error(`${UU.code}: ${UU.message}`), {
        name: "WasmClientCrash",
        cause: null !== pU && void 0 !== pU ? pU : void 0
      });
      return pU instanceof Error && pU.stack && (aU.stack = pU.stack), aU
    }

    function Ia(UU) {
      var pU, aU;
      const {
        kind: EU,
        code: cU,
        site: XU,
        fatal: dU,
        message: HU,
        error: hU
      } = UU, DU = !1 !== UU.toTransport && !Va.has(EU), vU = !dU && DU && !ba.has(EU), AU = {
        kind: EU,
        code: cU,
        site: XU,
        fatal: dU,
        message: HU,
        details: null !== (pU = UU.details) && void 0 !== pU ? pU : {}
      };
      void 0 !== UU.countContext && (AU.countContext = UU.countContext);
      const nU = `${cU}@${XU}${void 0===UU.instance?"":`#${UU.instance}`}${dU?"!":""}`,
        MU = (null !== (aU = fa.get(nU)) && void 0 !== aU ? aU : 0) + 1;
      if (fa.set(nU, MU), 1 === MU && (Ca(EU) || Qa((() => {
          const pU = UU.countAs;
          void 0 === pU || la.has(pU.errorKind) ? (0, sU.n)(EU, cU, HU) : (0, sU.k)(pU.errorKind, pU.code, `${pU.error.name}: ${pU.error.message}`)
        }))), void 0 !== UU.countAs && 1 === MU && ua(UU.countAs), MU > 1 ? 0 === (MU & MU - 1) && Qa((() => {
          console.warn(`${Ip} ${cU} at ${XU} reported ${MU} times`)
        })) : vU && Wa >= Ta ? Qa((() => {
          console.warn(`${Ip} ${EU} ${cU} at ${XU}: ${HU} (not sent: the session's ${Ta} went)`, AU.details, null !== hU && void 0 !== hU ? hU : "")
        })) : (vU && Wa++, Za(AU, hU, DU, void 0 !== UU.countAs)), dU) {
        var KU;
        const pU = null !== (KU = UU.screen) && void 0 !== KU ? KU : {
          text: (0, Wp.g)(AU, !0),
          reload: !0,
          stillBlocked: null
        };
        Qa((() => {
          da(pU)
        }))
      }
      return AU
    }

    function Za(UU, pU, EU, cU) {
      var XU, dU;
      const {
        kind: HU,
        code: hU,
        site: DU,
        fatal: vU,
        message: AU,
        details: nU
      } = UU;
      Qa((() => {
        (vU ? console.error : console.warn)(`${Ip} ${HU} ${hU} at ${DU}: ${AU}`, nU, null !== pU && void 0 !== pU ? pU : "")
      }));
      const MU = Ka[HU],
        KU = null !== (XU = null !== (dU = Ma[HU]) && void 0 !== dU ? dU : MU) && void 0 !== XU ? XU : null;
      cU || null === KU || za((async () => {
        const {
          reportCappedWasmFailure: pU,
          reportUncappedWasmFailure: EU,
          reportWasmFailure: cU
        } = await aU.e(307).then((() => aU(42512))), XU = ba.has(HU) ? EU : void 0 === MU ? cU : pU, dU = xa(UU), DU = () => {
          void 0 === dU ? XU(KU, AU, hU) : XU(KU, AU, hU, dU)
        };
        Ca(HU) ? (0, sU.d)(DU) : DU()
      })), EU && Qa((() => {
        ca(UU, pU)
      }))
    }

    function xa(UU) {
      let {
        kind: pU,
        site: aU,
        fatal: EU,
        details: cU,
        countContext: XU
      } = UU;
      return "crash" !== pU ? XU : {
        ...cU,
        site: aU,
        fatal: String(EU)
      }
    }

    function za(UU) {
      ta("counts", (async () => {
        null !== (0, QU.x)() && (await UU(), ra = !0)
      }))
    }

    function Ba() {
      aU.e(307).then((() => aU(42512))).catch((UU => {
        console.warn(`${Ip} the counts' module didn't load ahead`, UU)
      }))
    }

    function ua(UU) {
      la.has(UU.errorKind) || (la.add(UU.errorKind), za((async () => {
        const {
          reportClientError: pU
        } = await Promise.resolve().then((() => aU(2526)));
        pU(UU.errorKind, UU.error, UU.code, !0, void 0, UU.fields)
      })))
    }

    function Ya(UU, pU) {
      ta("render_lost", (async () => {
        const [{
          reportClientError: EU
        }, {
          CAPPED_COUNTS_VISIT_CAP: cU
        }] = await Promise.all([Promise.resolve().then((() => aU(2526))), aU.e(307).then((() => aU(42512)))]);
        EU("render_lost", pU, UU, !0, cU)
      }))
    }

    function Na(UU, pU) {
      const {
        noGraphics: EU
      } = UU;
      if (void 0 === EU) return;
      const cU = null !== Ra;
      Ra = ja(UU), cU || za((async () => {
        const {
          reportAnalyticsClick: UU
        } = await Promise.resolve().then((() => aU(2038)));
        UU({
          id: "play.no_graphics_screen",
          value: `${EU}:${(0,GU.isMobileApp)()?"app":"web"}:${pU}`
        })
      }))
    }
    const La = 10;
    let Ga = [];

    function Sa(UU) {
      ta("counts", (async () => {
        null === (0, QU.x)() ? (0 === Ga.length && (0, QU.q)((() => {
          const UU = Ga;
          Ga = [], ta("counts", (() => ia(UU)))
        })), Ga.length < La && Ga.push({
          ...UU,
          idle: !0
        })) : await ia([UU])
      }))
    }
    async function ia(UU) {
      const {
        reportOffGameLoss: pU
      } = await aU.e(361).then((() => aU(46337)));
      for (const aU of UU) pU(aU);
      ra = !0
    }

    function ja(UU) {
      let {
        noGraphics: pU,
        help: aU
      } = UU;
      return void 0 === pU ? null : `${pU}:${aU.slice(aU.indexOf(":")+1)}`
    }

    function ea(UU, pU) {
      return null === pU ? UU : {
        ...UU,
        noGlScreen: pU
      }
    }

    function Qa(UU) {
      try {
        UU()
      } catch (pU) {
        try {
          console.warn(`${Ip} could not send a report`, pU)
        } catch {}
      }
    }

    function ta(UU, pU) {
      try {
        const aU = pU().catch((pU => {
          console.warn(`${Ip} could not send the report to ${UU}`, pU)
        })).finally((() => {
          Fa.delete(aU)
        }));
        Fa.add(aU)
      } catch (aU) {
        console.warn(`${Ip} could not send the report to ${UU}`, aU)
      }
    }
    async function Ja(UU) {
      let pU;
      (0, nU.i)();
      const aU = new Promise((aU => {
        pU = setTimeout(aU, UU)
      }));
      await Promise.race([ya(), aU]), clearTimeout(pU)
    }
    async function ya() {
      if (await Promise.allSettled([...Fa]), ra) try {
        const {
          flushClientAnalyticsEvents: UU
        } = await Promise.resolve().then((() => aU(2052)));
        await UU()
      } catch (UU) {
        console.warn(`${Ip} could not send the counts`, UU)
      }
    }
    async function ka() {
      for (; Fa.size > 0;) await Promise.allSettled([...Fa])
    }

    function oa() {
      fa.clear(), Ra = null, Wa = 0, ra = !1, Ua = 0, pa.clear(), qa = 0, la.clear(), Ga = [], lU = !1, (0, PU.T)()
    }

    function ga(UU) {
      const pU = "object" === typeof UU && null !== UU ? UU.type : UU;
      return "string" !== typeof pU ? "sky not named" : `sky ${JSON.stringify(Array.from(pU).slice(0,wp).join(""))}`
    }

    function ma(UU, pU, aU, EU, cU, XU) {
      qa += pU;
      for (const {
          code: vU,
          detail: AU
        }
        of UU) {
        var HU, sU, hU;
        const UU = (0, FU.Le)(vU),
          pU = (0, PU.s)(vU, AU),
          nU = pU || (0, PU.n)(vU, AU),
          MU = (0, PU.D)(vU, AU),
          KU = pU ? "CORE-RenderPreviewLinkPending" : nU ? "CORE-RenderLinkPending" : null !== MU ? (0, PU.B)(MU) : `CORE-${UU}`,
          VU = (0, PU.g)(vU, AU),
          bU = null === EU || void 0 === EU ? void 0 : EU(vU, AU),
          CU = void 0 !== (null === VU || void 0 === VU ? void 0 : VU.gpuDetails),
          rU = CU ? null === (HU = (0, SU.u)()) || void 0 === HU ? void 0 : HU.renderer : void 0,
          TU = CU ? ` ${(0,PU.J)()}` : "",
          fU = Array.from([rU && `gpu ${(0,IU.c)(rU)}`, bU].filter(Boolean).join("; ")).slice(0, mp).join(""),
          WU = `core error ${UU}${null!==(sU=null===VU||void 0===VU?void 0:VU.words)&&void 0!==sU?sU:""}${TU}${fU?`: ${fU}`:""}`,
          qU = vU === FU.$.RenderDeviceLost ? XU : void 0,
          lU = (0, gU.f)(vU, AU),
          RU = Up(vU, AU),
          xU = qU ? Oa({
            ...qU
          }) : null !== lU && void 0 !== lU ? lU : RU,
          zU = {
            errorCode: String(vU),
            detail: String(AU),
            droppedBefore: String(qa),
            wasmBuild: aU.wasm,
            clientVersion: aU.client,
            ...null === VU || void 0 === VU ? void 0 : VU.gpuDetails,
            ...pE(vU, AU),
            ...qU,
            ...lU,
            ...RU
          };
        if ((0, PU.x)(vU, AU) && (0, DU.h)(), (0, PU.w)(vU, AU)) {
          const UU = (0, PU.Y)(vU, AU, PU.b);
          null !== UU && (0, DU.d)(UU);
          const pU = (0, PU.Y)(vU, AU, PU.f);
          null !== pU && (0, DU.g)(pU), Qa((() => {
            console.info(`${Ip} coreError ${KU}: ${WU} (not sent: a session's underwater twins note, no failure)`, zU);
            const UU = (0, PU._)(vU, AU);
            null !== UU && (0, dU.cb)({
              path: UU,
              atMs: performance.now()
            })
          }))
        } else null !== VU && (0, PU.Q)(VU) ? Qa((() => {
          console.warn(`${Ip} coreError ${KU}: ${WU} (not sent: the session's render warnings of its kind went)`, zU)
        })) : UE(vU) ? Qa((() => {
          console.warn(`${Ip} coreError ${KU}: ${WU} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, zU)
        })) : Ia({
          kind: nU || "recovered" === MU ? "recovered" : EE(vU, AU),
          code: KU,
          site: Zp,
          fatal: !1,
          message: WU,
          details: zU,
          instance: vU === FU.$.PresentationStateFull ? (0, ZU.b)(AU) : null !== (hU = null === VU || void 0 === VU ? void 0 : VU.instance) && void 0 !== hU ? hU : aE(vU, AU, cU),
          countContext: null !== VU && void 0 !== VU && VU.countContext ? wa(VU.countContext, bU) : xU
        })
      }
    }

    function wa(UU, pU) {
      const aU = {
          ...UU
        },
        EU = "link_read" === UU.twinsCall ? (0, PU.X)(pU) : null;
      return null !== EU && (aU.twinsProgram = EU), Oa(aU)
    }

    function Oa(UU) {
      const pU = (0, hU.i)();
      return null !== pU && (UU.gpuFamily = pU), UU
    }

    function UE(UU) {
      if (UU !== FU.$.AudioUnknownSound && UU !== FU.$.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: pU,
        lobbyName: aU
      } = (0, XU.b)();
      return null !== pU && (!!(0, EU.i)(pU) || UU === FU.$.AudioUnknownSound && (0, cU.k)(pU, aU))
    }

    function pE(UU, pU) {
      if (UU !== FU.$.RenderDeviceLost) return;
      const aU = pU >>> FU.gb.LINKS_IN_FLIGHT_SHIFT & FU.gb.LINKS_IN_FLIGHT_MAX,
        EU = pU >>> FU.gb.OLDEST_LINK_SHIFT & FU.gb.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(aU),
        oldestLinkMs: String(EU * FU.gb.OLDEST_LINK_UNIT_MS)
      }
    }

    function aE(UU, pU, aU) {
      if (UU === FU.$.RenderDeviceLost) return null !== aU && void 0 !== aU ? aU : 0 !== (pU & FU.gb.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function EE(UU, pU) {
      return UU === FU.$.JobsHeapGaveUp ? "meshHeap" : (0, PU.q)(UU, pU) ? "linksReadAfterView" : (0, PU.k)(UU, pU) ? "linkCensus" : "coreError"
    }

    function cE(UU) {
      return (0, lp.l)(UU instanceof Rp.c ? UU.trap : UU, cp.x, cp.$)
    }

    function XE(UU, pU, aU) {
      return sE(UU, pU, aU, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function dE(UU, pU, aU) {
      return sE(UU, pU, aU, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function HE(UU) {
      let {
        kind: pU,
        panic: aU,
        refusedBytes: EU
      } = UU;
      const cU = {
        trapKind: pU
      };
      return null !== aU && (cU.panic = (0, lp.j)(aU)), EU > 0 && (cU.refusedAllocation = String(EU)), cU
    }

    function sE(UU, pU, aU, EU, cU) {
      let {
        memoryDetails: XU = {},
        memoryStep: dU
      } = EU;
      const {
        code: HU,
        details: sU,
        message: hU
      } = (0, tU.F)(UU, pU), DU = [];
      if (Object.assign(sU, (0, Fp.b)(UU.error)), null !== aU) {
        Object.assign(sU, HE(aU)), DU.push((0, lp.m)(aU.kind, aU.refusedBytes));
        const {
          panic: UU
        } = aU;
        cU && null !== UU && Qa((() => {
          RU(UU, {
            code: HU,
            backend: sa,
            clientVersion: pU.client
          })
        }))
      }
      void 0 !== dU && DU.push(`memory=${dU}`);
      const vU = UU.error instanceof DE;
      return Ia({
        kind: "crash",
        code: HU,
        site: UU.site,
        fatal: cU,
        message: [...DU, hU].join("; "),
        details: {
          ...sU,
          ...XU,
          ...void 0 === dU ? {} : {
            memoryStep: dU
          }
        },
        error: UU.error,
        screen: vU ? AE("graphicsLost") : void 0 !== dU ? AE("memory") : hE(UU.error, HU)
      })
    }

    function hE(UU, pU) {
      if (!(UU instanceof Rp.c) && (0, fp.f)(UU) && (0, GU.isMobileAndIOS)() && !(0, LU.isDiscordClient)()) return {
        text: (0, Wp.k)({
          code: pU
        }, (0, GU.isMobileApp)(), GU.featureFlags.useDiscord),
        reload: !0,
        stillBlocked: null
      }
    }
    class DE extends Error {}

    function vE(UU, pU, aU) {
      var EU;
      let {
        details: cU = {},
        stillNone: XU = !1,
        facts: dU
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const HU = AE(UU, XU);
      return Ia({
        kind: "unsupported",
        code: pU,
        site: xp,
        fatal: !0,
        message: aU,
        details: {
          ...cU,
          cause: UU,
          status: pU
        },
        screen: HU,
        countContext: dU && ea(dU, null !== (EU = ja(HU.text)) && void 0 !== EU ? EU : Ra)
      })
    }

    function AE(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const aU = (0, Tp.c)(),
        EU = (0, Wp.z)(UU, aU),
        cU = "noContext" === UU || "graphicsLost" === UU ? (0, Wp.q)(UU, aU) : null;
      return {
        text: pU && "noContext" === UU ? (0, Wp.q)(UU, aU) : EU,
        reload: "general:tryAgain" === EU.confirm,
        stillBlocked: cU
      }
    }

    function nE(UU, pU, aU, EU, cU) {
      return Ia({
        kind: "recovered",
        code: "reprobed" === UU ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: xp,
        fatal: !1,
        message: aU,
        details: {
          ...EU,
          decline: pU,
          step: UU
        },
        countContext: ea(cU, Ra)
      })
    }
    const ME = 9;

    function KE(UU) {
      const pU = "recovered" === UU.outcome ? "recovered" : "gave_up",
        aU = "load" === UU.step ? `wasm_load_${pU}${UU.oom?"_oom":""}` : `no_context_${pU}`;
      return "recovered" === UU.outcome ? `${aU}_t${Math.min(UU.tries,ME)}` : "load" === UU.step ? `${aU}_${UU.stage}` : aU
    }

    function VE(UU) {
      const {
        step: pU,
        outcome: aU,
        tries: EU,
        detail: cU,
        details: XU = {}
      } = UU, dU = "load" === UU.step ? {
        stage: UU.stage,
        ...UU.oom ? {
          oom: "true"
        } : {}
      } : {};
      return Ia({
        kind: "recovered",
        code: KE(UU),
        site: xp,
        fatal: !1,
        message: cU,
        details: {
          ...XU,
          step: pU,
          outcome: aU,
          tries: String(EU),
          ...dU
        },
        countContext: "noContext" === UU.step ? ea(UU.facts, Ra) : void 0
      })
    }

    function bE(UU, pU) {
      const aU = () => {
        Ia({
          kind: "gpuRefused",
          code: `WEBGPU-uncaught-${UU}`,
          site: kp,
          fatal: !1,
          message: `WebGPU error no scope caught, place ${pU}`,
          countContext: Oa({})
        })
      };
      null === (0, QU.x)() ? (0, QU.q)(aU) : aU()
    }

    function CE(UU) {
      return Ia({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: yp,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: UU.join(",")
        }
      })
    }

    function rE(UU) {
      return Ia({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: xp,
        fatal: !1,
        message: UU
      })
    }

    function TE(UU, pU) {
      if ((0, Kp.d)((0, QU.x)())) {
        const {
          game: aU,
          plain: EU,
          webgl1: cU
        } = rp(UU, pU);
        WE("gl_open_probe", `${"webgl"===UU?"first version ":""}game options ${aU}, plain ${EU}, first version ${cU}`)
      }
    }

    function fE() {
      const UU = (0, Kp.j)((0, QU.x)());
      null !== UU && WE("gl_open_back", `${UU.how}, ${UU.after}`)
    }

    function WE(UU, pU) {
      Ia({
        kind: "glOpenMeasure",
        code: UU,
        site: xp,
        fatal: !1,
        message: pU
      })
    }
    const qE = "reload=wasm";

    function lE(UU, pU, aU) {
      return Ia({
        kind: "unsupported",
        code: pU,
        site: xp,
        fatal: !1,
        message: [qE, aU].join("; "),
        details: {
          cause: UU,
          status: pU,
          fallback: "wasmReload"
        }
      })
    }

    function RE() {
      const {
        code: UU,
        message: pU
      } = qp.b;
      return Ia({
        kind: "unstreamedLoad",
        code: UU,
        site: xp,
        fatal: !1,
        message: pU
      })
    }
    class FE extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function PE(UU) {
      return UU instanceof pp.q ? 0 === UU.code ? "JOIN-matchmake" : `JOIN-${UU.code}` : UU instanceof pp.d ? 0 === UU.code ? `JOIN-${UU.stage}` : `JOIN-${UU.stage}-${UU.code}` : UU instanceof oU.d ? "JOIN-gameCode" : UU instanceof FE ? "JOIN-turnstilePage" : UU instanceof pp.z ? "JOIN-trafficCheck" : UU instanceof jU.D ? "JOIN-timeout" : "JOIN-network"
    }

    function IE(UU, pU) {
      const aU = (0, Fp.h)(UU),
        EU = {
          wasmBuild: pU.wasm,
          clientVersion: pU.client
        },
        cU = UU instanceof FE ? {
          text: (0, Wp.u)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        XU = (0, ap.f)(UU),
        dU = "expected" !== XU;
      return Ia({
        kind: "join",
        code: PE(UU),
        site: zp,
        fatal: !0,
        message: aU,
        details: EU,
        error: UU,
        screen: cU,
        toTransport: dU,
        instance: XU
      })
    }

    function ZE(UU, pU, aU) {
      var EU;
      const cU = (0, ap.f)(UU),
        XU = {
          cause: (UU instanceof pp.d || UU instanceof pp.q) && null !== (EU = UU.serverText) && void 0 !== EU ? EU : "",
          sinceJoinStart: (0, iU.d)(aU.sinceJoinStartMs),
          game: aU.game,
          ...(0, iU.k)(),
          wasmBuild: pU.wasm,
          clientVersion: pU.client
        };
      return Ia({
        kind: "pageJoin",
        code: PE(UU),
        site: zp,
        fatal: !1,
        message: (0, Fp.h)(UU),
        details: XU,
        error: UU,
        toTransport: "unrecognised" === cU,
        instance: cU
      })
    }
    const xE = {
      renewed: {
        code: "CORE-seatRenewed",
        message: "the early seat outlasted the room's hold, so the join reserved another"
      },
      lost: {
        code: "CORE-seatAbandoned",
        message: "the early seat's request failed before the join, so the join reserved another"
      },
      rematched: {
        code: "CORE-seatAbandoned",
        message: "the early seat was for a place matchmaking replaced"
      },
      abandoned: {
        code: "CORE-seatAbandoned",
        message: "the early seat was abandoned by a leave or a failed boot or join"
      }
    };

    function zE(UU, pU) {
      let {
        unused: aU,
        answered: EU,
        zC: cU
      } = UU;
      const {
        code: XU,
        message: dU
      } = xE[aU], HU = {
        unused: aU,
        answered: String(EU),
        zC: String(cU),
        wasmBuild: pU.wasm,
        clientVersion: pU.client
      };
      return Ia({
        kind: "seat",
        code: XU,
        site: zp,
        fatal: !1,
        message: dU,
        details: HU
      })
    }

    function BE(UU, pU, aU) {
      var EU;
      let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (EU = UU.name) && void 0 !== EU ? EU : String(UU.code);
      const XU = {
          closeCode: String(UU.code),
          recognised: String(null !== UU.name),
          closeReason: aU.closeReason,
          sinceJoined: (0, iU.d)(aU.sinceJoinedMs),
          game: aU.game,
          ...(0, iU.k)(),
          wasmBuild: pU.wasm,
          clientVersion: pU.client
        },
        dU = null === UU.name && !(0, iU.g)(UU.code);
      return Ia({
        kind: "disconnect",
        code: cU,
        site: Bp,
        fatal: !1,
        message: "Left room",
        details: XU,
        toTransport: dU
      })
    }

    function uE(UU, pU) {
      const aU = {
        ...(0, xU.z)(UU),
        wasmBuild: pU.wasm,
        clientVersion: pU.client
      };
      return Ia({
        kind: "disconnect",
        code: `reconnect-${(0,xU.x)(UU)}`,
        site: zp,
        fatal: !1,
        message: "Reconnect failed",
        details: aU
      })
    }

    function YE(UU) {
      return UU.error instanceof Xp.i ? `MODEL-${UU.error.status}` : UU.error instanceof dp.i ? "MODEL-ring" : "MODEL-network"
    }

    function NE(UU, pU) {
      const aU = YE(UU),
        EU = `model file ${UU.file} ${UU.startup?"(startup) ":""}could not load`,
        cU = {
          file: String(UU.file),
          url: UU.url,
          wasmBuild: pU.wasm,
          clientVersion: pU.client
        };
      return Ia({
        kind: UU.startup ? "model" : "modelLate",
        code: aU,
        site: Yp,
        fatal: UU.startup,
        message: EU,
        details: cU,
        error: UU.error
      })
    }

    function LE(UU, pU) {
      const aU = {
          file: String(UU.file),
          url: UU.url,
          failed: UU.kind,
          wasmBuild: pU.wasm,
          clientVersion: pU.client
        },
        [EU, cU] = UU.came ? ["MODEL-heldCame", "a model file that would not download came after all"] : ["MODEL-held", "a model file would not download: asking for it more rarely"];
      return Ia({
        kind: "recovered",
        code: EU,
        site: Yp,
        fatal: !1,
        message: cU,
        details: aU
      })
    }

    function GE(UU, pU) {
      const aU = {
        wasmBuild: pU.wasm,
        clientVersion: pU.client
      };
      return Ia({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: Np,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: aU,
        error: UU
      })
    }

    function SE(UU, pU, aU) {
      const EU = {
        delayMs: String(pU),
        wasmBuild: aU.wasm,
        clientVersion: aU.client
      };
      UU instanceof Xp.i && (EU.status = String(UU.status));
      return Ia({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: Np,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: EU,
        error: UU
      })
    }

    function iE(UU, pU) {
      const aU = {
        wasmBuild: pU.wasm,
        clientVersion: pU.client
      };
      return Ia({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: tU.A,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: aU,
        error: UU
      })
    }

    function jE(UU, pU) {
      const aU = {
        wasmBuild: pU.wasm,
        clientVersion: pU.client
      };
      return Ia({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: ep,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: aU,
        error: UU
      })
    }

    function eE(UU, pU, aU, EU) {
      const cU = {
        wasmBuild: EU.wasm,
        clientVersion: EU.client
      };
      return Ia({
        kind: "texturePackKeptOut",
        code: (0, AU.h)("wasm", UU, pU),
        site: Qp,
        fatal: !1,
        message: pU.detail,
        details: cU,
        error: aU
      })
    }

    function QE(UU, pU) {
      const {
        frames: aU,
        acks: EU,
        mask: cU,
        outcome: XU
      } = UU, dU = {
        frames: String(aU),
        acks: String(EU),
        mask: String(cU),
        outcome: null !== XU && void 0 !== XU ? XU : "resynced",
        wasmBuild: pU.wasm,
        clientVersion: pU.client
      };
      return Ia({
        kind: "recovered",
        code: "rejoined" === XU ? "CORE-eventOverflowRejoin" : "failed" === XU ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: ip,
        fatal: !1,
        message: `the event buffer refused records in ${aU} frames`,
        details: dU
      })
    }

    function tE(UU, pU, aU) {
      return Ia({
        kind: "recovered",
        code: "CORE-workerLost",
        site: UU,
        fatal: !1,
        message: `a ${UU} worker was lost`,
        details: {
          reason: pU,
          wasmBuild: aU.wasm,
          clientVersion: aU.client
        }
      })
    }

    function JE(UU, pU, aU, EU) {
      const cU = {
          reason: UU,
          pageBuild: EU.build,
          pageAgeMin: String(Math.floor(EU.ageMs / 6e4)),
          wasmBuild: aU.wasm,
          clientVersion: aU.client
        },
        XU = pU ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return Ia({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: tU.A,
        fatal: !1,
        message: XU,
        details: cU
      })
    }
    const yE = ["first", "second", "third", "fourth"];

    function kE(UU, pU, aU, EU) {
      var cU;
      const XU = (0, lp.m)(UU.kind, UU.refusedBytes),
        dU = {
          ...HE(UU),
          wasmMemoryMiB: String(Math.floor(UU.memoryBytes / 2 ** 20)),
          errorCount: String(pU)
        },
        HU = {
          ...dU,
          wasmBuild: EU.wasm,
          clientVersion: EU.client
        },
        sU = null !== (cU = yE[pU - 1]) && void 0 !== cU ? cU : "later";
      return Ia({
        kind: "recovered",
        code: "CORE-worldgenWorkerTrapped",
        site: tU.A,
        fatal: !1,
        message: `${XU}; a world-gen worker trapped, the page's ${sU}: ${aU?"restarted":"chunks come whole"}`,
        details: HU,
        instance: String(pU),
        countContext: dU
      })
    }

    function oE(UU, pU, aU) {
      const EU = {
        wasmBuild: aU.wasm,
        clientVersion: aU.client
      };
      return Ia({
        kind: "recovered",
        code: UU,
        site: tU.j,
        fatal: !1,
        message: pU,
        details: EU
      })
    }

    function gE(UU, pU) {
      const aU = {
        lastReason: UU,
        wasmBuild: pU.wasm,
        clientVersion: pU.client
      };
      return Ia({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: tU.A,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: aU
      })
    }

    function mE(UU, pU, aU) {
      return Ia({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: tU.i,
        fatal: !1,
        message: `${(0,Ep.q)(UU)}: the session shed load`,
        details: {
          cause: UU,
          ...pU,
          wasmBuild: aU.wasm,
          clientVersion: aU.client
        }
      })
    }

    function wE(UU, pU, aU, EU) {
      var cU, XU;
      return {
        game: UU,
        cause: pU,
        census: null === aU ? "none" : JSON.stringify(aU),
        gpu: null !== (cU = null === (XU = (0, SU.u)()) || void 0 === XU ? void 0 : XU.renderer) && void 0 !== cU ? cU : "",
        browser: (0, PU.J)(),
        wasmBuild: EU.wasm,
        clientVersion: EU.client
      }
    }

    function OE(UU, pU, aU, EU, cU) {
      const XU = (0, PU.M)(),
        dU = Oa(Ap(EU)),
        HU = {
          ...wE(UU, pU, aU, cU),
          renderWarned: String(XU),
          ...dU
        },
        sU = `first view drew no whole terrain in ${np.c/1e3} s, ${pU}${XU?", render warned":""}`;
      return Ia({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: tp,
        fatal: !1,
        message: sU,
        details: HU,
        countContext: dU
      })
    }

    function Uc(UU, pU, aU, EU, cU) {
      const XU = {
          ...wE(UU, aU.cause, EU, cU),
          waitedMs: String(Math.round(pU.waitedMs)),
          visibleMs: String(Math.round(pU.visibleMs)),
          drawnMs: String(Math.round(pU.drawnMs)),
          frames: String(pU.frames),
          renderPending: String(aU.renderPending),
          viewWait: null === aU.wait ? "none" : aU.wait.slice(0, 6).join(",")
        },
        dU = (0, JU.i)(pU, aU);
      return Ia({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: tp,
        fatal: !1,
        message: dU,
        details: XU
      })
    }

    function pc(UU, pU, aU, EU) {
      var cU, XU;
      const dU = {
          game: UU,
          step: pU.step,
          end: pU.end,
          matchmaking: String(aU.matchmaking),
          pack: String(aU.pack),
          videoAd: aU.videoAd,
          stepVisibleMs: String(Math.round(pU.stepVisibleMs)),
          visibleMs: String(Math.round(pU.visibleMs)),
          stepWaitedMs: String(Math.round(pU.stepWaitedMs)),
          waitedMs: String(Math.round(pU.waitedMs)),
          hides: String(pU.hides),
          seenMs: String(Math.round(pU.seenMs)),
          rafs: String(pU.rafs),
          timers: String(pU.timers),
          timerGapMs: String(Math.round(pU.timerGapMs)),
          gpu: null !== (cU = null === (XU = (0, SU.u)()) || void 0 === XU ? void 0 : XU.renderer) && void 0 !== cU ? cU : "",
          browser: (0, PU.J)(),
          wasmBuild: EU.wasm,
          clientVersion: EU.client
        },
        HU = (0, yU.d)(pU, aU);
      return Ia({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: tp,
        fatal: !1,
        message: HU,
        details: dU
      })
    }

    function ac(UU, pU, aU, EU, cU) {
      let XU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const dU = BU(),
        HU = uU(UU, pU, aU, EU, dU),
        sU = {
          gpuModel: dU,
          wasmBuild: cU.wasm,
          clientVersion: cU.client,
          ...(0, zU.m)(XU)
        };
      return Ia({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: Jp,
        fatal: !1,
        message: HU,
        details: sU
      })
    }

    function Ec(UU, pU, aU, EU) {
      const cU = BU(),
        XU = YU(UU, pU, cU),
        dU = {
          gpuModel: cU,
          wasmBuild: EU.wasm,
          clientVersion: EU.client,
          ...(0, zU.m)(aU),
          ...(0, zU.o)(aU)
        };
      return Ia({
        kind: "prePictureStall",
        code: "CORE-prePictureStall",
        site: Jp,
        fatal: !1,
        message: XU,
        details: dU
      })
    }
    const cc = "pixel_n_change";

    function Xc(UU, pU, aU, EU) {
      const cU = "CORE-pixelNChange";
      (0, HU.logClientMeasurement)(cc, EU, {
        ...aU,
        code: cU,
        message: pU
      });
      const XU = {
        ...aU,
        ...Object.fromEntries(Object.entries(EU).map((UU => {
          let [pU, aU] = UU;
          return [pU, String(aU)]
        })))
      };
      return Ia({
        kind: "pixelNChange",
        code: cU,
        site: gp,
        fatal: !1,
        message: pU,
        details: XU,
        instance: UU,
        toTransport: !1
      })
    }

    function dc(UU, pU) {
      const aU = `the quality steps threw at ${UU}: ${(0,Fp.h)(pU)}`;
      return Ia({
        kind: "recovered",
        code: "CORE-qualityStepsThrew",
        site: gp,
        fatal: !1,
        message: aU,
        details: {
          at: UU
        },
        error: pU
      })
    }

    function Hc(UU, pU, aU) {
      return Ia({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: UU,
        fatal: !1,
        message: `a ${UU} worker did not start`,
        details: {
          waitedMs: String(Math.round(pU)),
          wasmBuild: aU.wasm,
          clientVersion: aU.client
        }
      })
    }

    function sc(UU, pU, aU) {
      return Ia({
        kind: "recovered",
        code: "CORE-replayFault",
        site: UU,
        fatal: !1,
        message: `the replay's ${UU} failed`,
        details: {
          wasmBuild: aU.wasm,
          clientVersion: aU.client
        },
        error: pU
      })
    }

    function hc(UU, pU) {
      const aU = {
          wasmBuild: pU.wasm,
          clientVersion: pU.client
        },
        EU = UU instanceof Error ? UU.message : String(UU);
      return Ia({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: op,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: aU,
        instance: EU,
        error: UU
      })
    }
    const Dc = {
      lost: "render device was lost",
      frames_refused: "render device refused a call",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function vc(UU) {
      if (0 === UU) return "none";
      const pU = [60, 600, 3600].find((pU => UU < pU));
      return void 0 === pU ? "ge3600" : `lt${pU}`
    }

    function Ac(UU, pU) {
      return null === UU ? "unbound" : (0, NU.d)(pU - UU)
    }
    const nc = ["first", "second", "third"];

    function Mc(UU) {
      var pU;
      return `hidden restore ${null!==(pU=nc[UU-1])&&void 0!==pU?pU:(0,IU.c)(String(UU))}`
    }
    const Kc = {
      ground: "ground back",
      empty: "no ground in view",
      joining: "in a join"
    };

    function Vc(UU, pU) {
      let {
        firstFrameMs: aU,
        endMs: EU,
        view: cU
      } = pU;
      Ia({
        kind: "hiddenRestoreDrew",
        code: `CORE-hiddenRestoreDrew_s${Math.floor(EU/1e3)}`,
        site: Zp,
        instance: String(UU),
        fatal: !1,
        message: `${Mc(UU)}, ${Kc[cU]}, first frame ${(0,IU.c)(Math.floor(aU/1e3))}`
      })
    }

    function bc(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [arguments.length > 4 && void 0 !== arguments[4] && arguments[4] ? "light" : "", EU > 0 ? Mc(EU) : "", 0 !== (UU & FU.gb.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (UU & FU.gb.LINKS_RUNNING) ? "links running" : "", `frames ${(0,IU.c)(vc(UU&FU.gb.FRAMES))}`, `up ${(0,IU.c)(Ac(pU,aU))}`].filter(Boolean).join(", ") + (0, kU.b)() + (0, kU.m)()
    }

    function Cc(UU, pU, aU, EU) {
      return `: ${UU}, ${pU?"restore lost":"not restored"}, up ${(0,IU.c)(Ac(aU,EU))}`
    }
    const rc = ", hidden restore fell back: ",
      Tc = ", reloading on webgpu after a hidden gpu process kill";

    function fc(UU, pU, aU) {
      const EU = "lost" === pU && void 0 !== aU ? ` (${aU})` : "";
      return `the ${UU} ${Dc[pU]}${EU}`
    }
    const Wc = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function qc(UU, pU) {
      return null !== pU || UU > 0 ? ` hr-${null!==pU&&void 0!==pU?pU:"none"}` : ""
    }

    function lc(UU, pU, aU, EU) {
      var cU;
      let {
        restoreLost: XU = !1,
        adapterRemembered: dU = !1,
        hiddenKillRetry: HU = !1,
        hiddenRestores: sU = 0,
        hiddenRestoreFallback: hU = null
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, DU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const vU = null === aU || void 0 === aU ? void 0 : aU.message,
        AU = "pipeline_failed" === pU ? pU : aU instanceof eU.f ? "timeout" : (0, NU.k)("frames_refused" === pU, "string" === typeof vU ? vU : "", "destroyed" === Pc(aU)),
        nU = null === EU.boundAtMs ? "unbound" : `up${(0,NU.c)(DU-EU.boundAtMs)}`,
        MU = null === EU.adapter ? "no adapter" : (0, NU.g)(EU.adapter),
        KU = `${!0===EU.indirectHangs?" ih":""}${!0===EU.restoresSkipped?" nr":""}${XU?" rl":""}${dU?" ar":""}${HU?" hk":""}`,
        VU = `${AU} ${(0,eU.j)()?"hidden":"visible"} ${nU}${KU}`,
        bU = ` ${MU}${(0,kU.b)()}${(0,kU.m)()}`,
        CU = `${VU}${bU}`;
      if ("webgpu" !== UU || "lost" !== pU && "frames_refused" !== pU) return {
        detail: CU,
        count: void 0
      };
      return {
        detail: CU,
        count: {
          errorKind: "render_lost",
          error: new Error(`${VU}${qc(sU,hU)}${bU}`),
          code: (0, NU.u)(AU, null !== (cU = EU.boundAtMs) && void 0 !== cU ? cU : DU, DU).code,
          fields: {
            renderBackend: Pp.d.webgpu
          }
        }
      }
    }

    function Rc(UU, pU, aU) {
      const {
        count: EU
      } = lc("webgpu", UU, pU, aU);
      void 0 !== EU && ua(EU)
    }
    const Fc = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function Pc(UU) {
      var pU;
      return null !== (pU = UU instanceof Error ? UU.reason : void 0) && void 0 !== pU ? pU : ""
    }

    function Ic(UU, pU, EU) {
      var cU, XU, dU, HU, sU;
      let {
        from: DU,
        cause: vU = "lost",
        restoreLost: AU = !1,
        adapterRemembered: nU = !1,
        error: MU,
        context: KU = Wc,
        session: VU = Fc,
        hiddenRestores: bU = 0,
        hiddenKillRetry: CU = !1,
        hiddenRestoreFallback: rU = null
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, TU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: fU,
        count: WU
      } = lc(UU, vU, MU, KU, {
        restoreLost: AU,
        adapterRemembered: nU,
        hiddenKillRetry: CU,
        hiddenRestores: bU,
        hiddenRestoreFallback: rU
      }, TU), qU = {
        reloadFrom: null !== DU && void 0 !== DU ? DU : "",
        losses: String(pU),
        cause: vU,
        detail: fU,
        vendor: null !== (cU = null === (XU = KU.adapter) || void 0 === XU ? void 0 : XU.vendor) && void 0 !== cU ? cU : "",
        architecture: null !== (dU = null === (HU = KU.adapter) || void 0 === HU ? void 0 : HU.architecture) && void 0 !== dU ? dU : "",
        indirectHangs: String(KU.indirectHangs),
        restoresSkipped: String(KU.restoresSkipped),
        restoreLost: String(AU),
        adapterRemembered: String(nU),
        lossReason: Pc(MU),
        hiddenRestores: String(bU),
        hiddenKillRetry: String(CU),
        hiddenRestoreFallback: null !== rU && void 0 !== rU ? rU : "",
        samples: String(VU.samples),
        sunShadows: String(VU.sunShadows),
        renderDistance: String(VU.renderDistance),
        gpuFamily: null !== (sU = (0, hU.i)()) && void 0 !== sU ? sU : "",
        browser: (0, PU.J)(),
        siteUsed: LU.siteUsed,
        wasmBuild: EU.wasm,
        clientVersion: EU.client
      }, lU = "webgpu" !== UU && void 0 !== DU ? Cc(DU, AU, KU.boundAtMs, TU) : "", RU = CU ? Tc : "", FU = null === rU ? "" : `${rc}${rU.replaceAll("_"," ")}`, IU = `${fc(UU,vU)}${lU}${FU}${RU}${(0,kU.b)()}${(0,kU.m)()}`, ZU = Ia({
        kind: "recovered",
        code: "CORE-renderLost",
        site: Gp,
        fatal: !1,
        message: IU,
        details: qU,
        error: MU,
        countAs: WU
      });
      return ta("ga", (async () => {
        const {
          logError: pU
        } = await Promise.resolve().then((() => aU(6545))), EU = `${NU.b["webgpu"===UU?"WebGPU":"WebGL2"]}\n Error: ${fU}`;
        pU("warning", EU), pU("error", EU)
      })), ZU
    }

    function Zc(UU, pU) {
      var aU, EU;
      const cU = null === UU.name ? "TEXTURE-sources" : null === UU.url ? "TEXTURE-nourl" : UU.error instanceof Mp.e ? `TEXTURE-${UU.error.status}` : "TEXTURE-network",
        XU = null === UU.name ? "terrain textures could not load" : `terrain texture ${UU.name} could not load`,
        dU = {
          texture: null !== (aU = UU.name) && void 0 !== aU ? aU : "",
          url: null !== (EU = UU.url) && void 0 !== EU ? EU : "",
          wasmBuild: pU.wasm,
          clientVersion: pU.client
        };
      return Ia({
        kind: "terrainTexture",
        code: cU,
        site: tU.y,
        fatal: !1,
        message: XU,
        details: dU,
        error: UU.error
      })
    }
    const xc = {
      previewAnimations: {
        site: Sp,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: jp,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function zc(UU, pU, aU, EU) {
      const {
        site: cU,
        prefix: XU,
        name: dU
      } = xc[UU], {
        stage: HU,
        error: sU
      } = aU;
      return Ia({
        kind: UU,
        code: "decode" === HU ? null === sU ? `${XU}-decode` : `${XU}-trap` : sU instanceof Xp.i ? `${XU}-${sU.status}` : `${XU}-network`,
        site: cU,
        fatal: !1,
        message: "decode" === HU ? `${dU} did not decode` : `${dU} could not load`,
        details: {
          url: pU,
          wasmBuild: EU.wasm,
          clientVersion: EU.client
        },
        error: sU
      })
    }
    const Bc = "staleBuild";

    function uc(UU, pU, aU) {
      const EU = {
          failedSite: UU.site,
          url: UU.url,
          from: UU.from,
          sameBuild: String(UU.from === pU),
          reloadMs: String(Math.max(0, Date.now() - UU.at)),
          wasmBuild: aU.wasm,
          clientVersion: aU.client
        },
        cU = `reloaded into a newer build after ${UU.site} failed to load: ${UU.error}`;
      return Ia({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: Bc,
        fatal: !1,
        message: cU,
        details: EU
      })
    }
  },
  42982: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => sU,
      f: () => XU,
      j: () => HU
    });
    var EU = aU(42514);
    const cU = {
      horizontal: 2,
      vertical: 2
    };

    function XU(UU) {
      return UU()
    }

    function dU(UU, pU) {
      return UU.horizontal < pU.horizontal ? {
        horizontal: UU.horizontal + 1,
        vertical: UU.vertical
      } : UU.vertical < pU.vertical ? {
        horizontal: UU.horizontal,
        vertical: UU.vertical + 1
      } : null
    }

    function HU(UU, pU) {
      return null === pU ? UU : {
        horizontal: Math.min(UU.horizontal, pU.horizontal),
        vertical: Math.min(UU.vertical, pU.vertical)
      }
    }
    class sU {
      constructor(UU, pU, aU, EU) {
        let XU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = UU, this.signals = pU, this.clock = aU, this.onCeiling = EU, this.log = XU, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = UU => this.pacing() || this.held ? new Promise(((pU, aU) => {
          this.queue.push((() => {
            let EU;
            try {
              EU = UU()
            } catch (cU) {
              EU = Promise.reject(cU)
            }
            return EU.then(pU, aU)
          })), this.pump()
        })) : UU(), this.ceiling = UU ? {
          ...cU
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const UU = this.reachableTarget();
        this.setCeiling(null !== UU && hU(cU, UU) ? null : {
          ...cU
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (UU ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(UU) {
        this.target = {
          ...UU
        }
      }
      distanceCeiling() {
        return null === this.ceiling ? null : {
          ...this.ceiling
        }
      }
      pacing() {
        return null !== this.joinedAt && this.viewed && !this.loadsReleased
      }
      get waiting() {
        return this.queue.length
      }
      sessionStopped() {
        this.queue.length > 0 && this.log(`${this.queue.length} waiting loads dropped: the session stopped`), this.queue.length = 0, this.held = !1, this.generation++, this.running = 0, this.draining = !1, this.pressureSince = null, this.cancelPump(), null !== this.joinedAt && this.endPacing()
      }
      sessionPace() {
        const {
          generation: UU
        } = this;
        return pU => UU !== this.generation ? new Promise((() => {})) : this.pace(pU)
      }
      check() {
        if (null === this.joinedAt) return;
        const UU = this.clock.now(),
          pU = UU - this.joinedAt,
          aU = pU >= 36e4,
          EU = aU ? !this.gcHigh() : this.calm();
        pU >= 3e4 && this.signals.markBaseline(), UU - this.lastLogAt >= 3e4 && (this.lastLogAt = UU, this.logState(pU)), !this.loadsReleased && pU >= 18e4 && EU && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(pU/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: cU
        } = this, XU = this.reachableTarget(), HU = this.signals.sheds() > this.shedsAtJoin;
        if (HU && null !== cU && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(pU/1e3)} s after the join`)), null !== cU && null !== XU && !HU && EU && pU >= 9e4 && UU - this.lastStepAt >= 3e4) {
          var sU;
          const EU = dU(cU, XU);
          null === EU ? (this.lastStepAt = UU, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(pU/1e3)} s after the join`)) : (aU || (null !== (sU = this.signals.headroomBytes()) && void 0 !== sU ? sU : 1) > 0) && (this.lastStepAt = UU, this.rings++, this.setCeiling(hU(EU, XU) ? null : EU), this.log(`ring ${this.rings} up: render distance [${EU.horizontal}, ${EU.vertical}] of [${XU.horizontal}, ${XU.vertical}], ${Math.round(pU/1e3)} s after the join${aU?" (backstop)":""}`))
        }
        var DU;
        if (this.loadsReleased && (null === this.ceiling || HU)) return this.log(`done ${Math.round(pU/1e3)} s after the join: rings ${this.rings}`), null === (DU = this.stopCheck) || void 0 === DU || DU.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var UU;
        null === (UU = this.stopCheck) || void 0 === UU || UU.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(UU) {
        const pU = this.signals.gc(),
          aU = this.signals.headroomBytes(),
          cU = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(UU/1e3)} s: rings ${this.rings}, ceiling ${cU}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===pU?"-":pU.full30s}${!0===(null===pU||void 0===pU?void 0:pU.high)?" high":""}, headroom ` + (null === aU ? "-" : `${Math.round(aU/EU.e)} MiB`))
      }
      snapshot() {
        var UU, pU;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (UU = null === (pU = this.ceiling) || void 0 === pU ? void 0 : pU.horizontal) && void 0 !== UU ? UU : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const UU = this.signals.gc();
        return null === UU || UU.full30s <= 1 && !UU.high
      }
      gcHigh() {
        var UU;
        return !0 === (null === (UU = this.signals.gc()) || void 0 === UU ? void 0 : UU.high)
      }
      setCeiling(UU) {
        this.ceiling = UU, this.onCeiling(null === UU ? null : {
          ...UU
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var UU, pU, aU;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (UU = this.stopCheck) || void 0 === UU || UU.call(this), this.stopCheck = null, null !== this.ceiling && (pU = this.ceiling, aU = cU, pU.horizontal === aU.horizontal && pU.vertical === aU.vertical) || this.setCeiling({
          ...cU
        })
      }
      drainBacklog() {
        this.held = !1, this.draining = this.queue.length > 0, this.pump()
      }
      reachableTarget() {
        return null === this.target ? null : this.signals.reachable(this.target)
      }
      pump() {
        if (this.cancelPump(), this.held) return;
        const UU = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!UU || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const UU = this.clock.now();
            if (this.pressureSince ??= UU, UU - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const UU = this.queue.shift();
          if (void 0 === UU) return;
          this.start(UU)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var UU;
        null === (UU = this.stopPump) || void 0 === UU || UU.call(this), this.stopPump = null
      }
      start(UU) {
        this.running++;
        const {
          generation: pU
        } = this;
        let aU = !1,
          EU = null;
        const cU = () => {
          var UU;
          aU || (aU = !0, null === (UU = EU) || void 0 === UU || UU(), pU === this.generation && (this.running--, this.pump()))
        };
        EU = this.clock.after(1e4, cU), UU().finally(cU)
      }
    }

    function hU(UU, pU) {
      return pU.horizontal <= UU.horizontal && pU.vertical <= UU.vertical
    }
  },
  42919: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU,
      c: () => cU,
      f: () => dU,
      j: () => sU
    });
    var EU = aU(8673);
    const cU = 3e4,
      XU = 900;

    function dU(UU, pU) {
      const aU = null === UU ? 0 : pU - UU;
      return aU <= XU ? aU : 0
    }
    class HU {
      constructor(UU) {
        this.report = UU, this.waitedMs = 0, this.lastMs = null
      }
      frame(UU, pU) {
        return !!pU || (this.waitedMs += dU(this.lastMs, UU), this.lastMs = UU, !(this.waitedMs < cU) && (this.report(), !0))
      }
    }

    function sU(UU, pU) {
      return 0 === (UU & EU.Gb.ChunkRequested) ? "no_chunk_request" : 0 === (UU & EU.Gb.ChunkStored) ? "chunk_not_stored" : 0 === (UU & EU.Gb.MeshLanded) ? "not_meshed" : null === pU ? "no_frame_drawn" : 0 === pU.terrainParts ? "no_terrain_parts" : pU.terrainCompiling > 0 ? "terrain_compiling" : pU.terrainOpaque + pU.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  42912: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => sU,
      f: () => dU,
      h: () => vU,
      i: () => DU,
      m: () => hU
    });
    var EU = aU(945),
      cU = aU(42919);
    const XU = ["view", "startup", "skipped"];

    function dU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
      return 0 === UU.clientWidth || 0 === UU.clientHeight || 0 === pU.width || 0 === pU.height
    }

    function HU(UU) {
      if (null === UU) return "none";
      const [pU, aU, EU, cU] = UU, XU = [
        ["link", pU],
        ["terrain", aU],
        ["held", EU],
        ["other", cU]
      ];
      let dU = "none",
        HU = 0;
      for (const [sU, hU] of XU) hU > HU && (dU = sU, HU = hU);
      return dU
    }
    class sU {
      constructor(UU) {
        this.gap = UU, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(UU, pU) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = UU, pU || this.pageShown(UU))
      }
      pageShown(UU) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = UU, this.gap.restart(UU))
      }
      animationFrame(UU, pU, aU) {
        !this.open || null === this.visibleFromMs || UU <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === pU ? this.gap.paced() : "skipped" === pU ? this.undrawn.skipped++ : "none" === pU && this.undrawn[aU ? "startup" : "view"]++)
      }
      frame(UU) {
        this.open && (this.drawnMs += (0, cU.f)(this.lastFrameMs, UU), this.lastFrameMs = UU, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(UU, pU) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === UU) return this.gap.stop(), null;
        const aU = null === this.visibleFromMs ? null : this.gap.words(!1, pU);
        return this.gap.stop(), {
          end: UU,
          waitedMs: Math.max(pU - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(pU - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: aU
        }
      }
    }

    function hU(UU) {
      return UU < 5e3 ? "brief" : UU < 15e3 ? "short" : UU < 6e4 ? "long" : "very_long"
    }

    function DU(UU, pU) {
      var aU, EU;
      const cU = [...null === UU.page ? [] : UU.page.split(" "), ...XU.filter((pU => UU.undrawn[pU] > 0)).map((UU => `undrawn:${UU}`)), ...pU.canvasEmpty ? ["canvas:empty"] : []];
      return vU([
        ["", `first view unshown, ${pU.cause}, ended ${UU.end}`],
        [", ", 0 === UU.visibleMs ? "visible none" : `visible ${hU(UU.visibleMs)}`],
        [", ", 0 === UU.frames ? "no frames" : `drew ${hU(UU.drawnMs)}`], ...cU.map(((UU, pU) => [0 === pU ? ", " : " ", UU])), [", ", `waited ${hU(UU.waitedMs)}`],
        [", ", pU.bound ? "bound" : "unbound"], ...pU.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", pU.startupLoaded ? "startup in" : "startup out"],
        [", ", pU.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${HU(pU.wait)}${(null!==(aU=null===(EU=pU.wait)||void 0===EU?void 0:EU[4])&&void 0!==aU?aU:0)>0?" gapped":""}`]
      ])
    }

    function vU(UU) {
      let pU = "";
      for (const [aU, cU] of UU) {
        const UU = pU + aU + cU;
        if (UU.length > EU.Eb) break;
        pU = UU
      }
      return pU
    }
  },
  43017: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => DU,
      h: () => vU,
      j: () => AU
    });
    var EU = aU(2597),
      cU = aU(1729);
    const XU = "glOpenFailure",
      dU = "glOpenFailedVisit",
      HU = 6048e5,
      sU = " reloading",
      hU = [
        [12e4, "within two minutes"],
        [6e5, "within ten minutes"],
        [36e5, "within an hour"],
        [864e5, "within a day"]
      ];

    function DU(UU) {
      const pU = null !== UU && (0, cU.n)((0, cU.u)(), dU) !== UU;
      try {
        var aU, EU;
        if (null !== UU) null === (EU = (0, cU.u)()) || void 0 === EU || EU.setItem(dU, UU);
        null === (aU = (0, cU.i)()) || void 0 === aU || aU.setItem(XU, String(Date.now()))
      } catch {}
      return pU
    }

    function vU() {
      const UU = (0, cU.n)((0, cU.i)(), XU);
      try {
        var pU;
        if (null !== UU) null === (pU = (0, cU.i)()) || void 0 === pU || pU.setItem(XU, `${UU}${sU}`)
      } catch {}
    }

    function AU(UU) {
      var pU;
      const aU = (0, cU.n)((0, cU.i)(), XU);
      if (null === aU) return null;
      try {
        var DU;
        null === (DU = (0, cU.i)()) || void 0 === DU || DU.removeItem(XU)
      } catch {}
      const vU = Date.now() - parseInt(aU, 10);
      if (!(vU >= 0 && vU < HU)) return null;
      const AU = null !== UU && (0, cU.n)((0, cU.u)(), dU) === UU,
        nU = hU.find((UU => {
          let [pU] = UU;
          return vU < pU
        }));
      return {
        how: EU.r && aU.endsWith(sU) ? "after the reload" : AU ? "same visit" : "new visit",
        after: null !== (pU = null === nU || void 0 === nU ? void 0 : nU[1]) && void 0 !== pU ? pU : "within a week"
      }
    }
  },
  42739: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU,
      d: () => dU,
      f: () => cU,
      i: () => XU
    });
    const EU = 1e4;

    function cU(UU) {
      return UU instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(UU.message)
    }

    function XU(UU) {
      return UU instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(UU.message)
    }
    class dU {
      constructor(UU) {
        var pU, aU;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = UU => {
          var pU;
          UU.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (pU = this.wake) || void 0 === pU || pU.call(this)
        }, this.onRestored = () => {
          var UU;
          this.restoredSeen = !0, null === (UU = this.wake) || void 0 === UU || UU.call(this)
        };
        const EU = UU;
        this.target = "function" === typeof(null === EU || void 0 === EU ? void 0 : EU.addEventListener) && "function" === typeof EU.removeEventListener ? EU : null, null === (pU = this.target) || void 0 === pU || pU.addEventListener("webglcontextlost", this.onLost), null === (aU = this.target) || void 0 === aU || aU.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const UU = Date.now();
        return new Promise((pU => {
          let aU = null;
          const cU = UU => {
              this.wake = null, null !== aU && clearTimeout(aU), pU(UU)
            },
            XU = () => {
              if (this.restoredSeen) return void cU("restored");
              null !== aU && clearTimeout(aU);
              const pU = Date.now() - UU,
                dU = this.lossSeen ? EU : 1e3;
              pU >= dU ? cU(this.lossSeen ? "not_restored" : "no_loss_event") : aU = setTimeout(XU, dU - pU)
            };
          this.wake = XU, XU()
        }))
      }
      stop() {
        var UU, pU;
        this.wake = null, null === (UU = this.target) || void 0 === UU || UU.removeEventListener("webglcontextlost", this.onLost), null === (pU = this.target) || void 0 === pU || pU.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  43020: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU
    });
    var EU = aU(106),
      cU = aU(7583),
      XU = aU(871);

    function dU() {
      var UU;
      if ((0, EU.isMobileApp)()) return "app";
      if ("desktopMicrosoftStore" === XU.siteUsed || (0, XU.isDiscordClient)()) return "openBrowser";
      const pU = (0, EU.pageOperatingSystem)();
      if ("ios" === pU) return "iphone";
      if ("chrome_os" === pU) return "chromebook";
      if (null === pU) return "otherBrowser";
      const aU = (0, EU.getBrowserFamily)();
      return "windows" === pU || "linux" === pU || "macos" === pU && "other" !== aU ? "graphics" === (null === (UU = (0, cU.m)(aU, pU, !1)) || void 0 === UU ? void 0 : UU.settingName) ? "graphicsSetting" : "hardwareSetting" : "otherBrowser"
    }
  },
  42935: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU,
      f: () => DU
    });
    var EU = aU(8668);
    const cU = {
        Loaded: 0,
        Decode: 1,
        Fetch: 2,
        Size: 3,
        Stalled: 4,
        HttpRefused: 5,
        HttpServer: 6,
        DA: 7,
        NoUrl: 8,
        NoImage: 9,
        Offline: 10,
        Other: 11
      },
      XU = new Map([
        [cU.Decode, "decode"],
        [cU.Fetch, "network"],
        [cU.Size, "size"],
        [cU.Stalled, "stalled"],
        [cU.HttpRefused, "http_4xx"],
        [cU.HttpServer, "http_5xx"],
        [cU.DA, "chunk"],
        [cU.NoUrl, "no_url"],
        [cU.NoImage, "no_image"],
        [cU.Offline, "offline"]
      ]),
      dU = 128,
      HU = new Map([
        [235, "grey_armour"],
        [236, "block"],
        [237, "attachment"],
        [238, "item_particle"],
        [239, "particle"],
        [253, "cape"],
        [254, "mob"],
        [255, "armour"]
      ]),
      sU = 254,
      hU = 4294967295;

    function DU(UU, pU) {
      var aU;
      if (UU !== EU.$.PresentationImageFailed) return;
      if (pU >>> 0 === hU) return {
        image: "not_named"
      };
      const cU = pU >>> 24,
        HU = null !== (aU = XU.get(cU & ~dU)) && void 0 !== aU ? aU : "other";
      return {
        image: `${vU(pU>>>16&255,65535&pU)}:${HU}${0===(cU&dU)?"":":kept"}`
      }
    }

    function vU(UU, pU) {
      var aU;
      return UU === sU && 0 === pU ? "player_skin" : null !== (aU = HU.get(UU)) && void 0 !== aU ? aU : UU < 235 ? "model" : "mob_part"
    }
  },
  43009: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => DU,
      f: () => nU
    });
    var EU = aU(1572),
      cU = aU(42591),
      XU = aU(6692);
    const dU = 8192;

    function HU(UU) {
      const {
        width: pU,
        height: aU
      } = UU, EU = Math.max(1, Math.min(aU, dU)), XU = (0, cU.f)(pU, EU, {
        willReadFrequently: !0
      });
      if (!XU) throw new Error("no 2D context to read the texture back");
      XU.globalCompositeOperation = "copy";
      const HU = new Uint8Array(pU * aU * 4);
      for (let cU = 0; cU < aU; cU += EU) {
        const dU = Math.min(EU, aU - cU);
        XU.drawImage(UU, 0, cU, pU, dU, 0, 0, pU, dU), HU.set(XU.getImageData(0, 0, pU, dU).data, cU * pU * 4)
      }
      return {
        width: pU,
        height: aU,
        pixels: HU
      }
    }
    const sU = [50, 250],
      hU = 2e3;
    async function DU(UU) {
      const pU = AU(await UU());
      if (!(0, XU.o)() || !nU(pU.pixels)) return pU;
      for (const aU of sU) {
        await new Promise((UU => {
          setTimeout(UU, aU)
        }));
        const pU = await vU(UU);
        if (null !== pU && !nU(pU.pixels)) return pU
      }
      return pU
    }

    function vU(UU) {
      const pU = UU().then(AU).catch((() => null));
      return (0, EU.t)(pU, hU)
    }

    function AU(UU) {
      try {
        return HU(UU)
      } finally {
        UU.close()
      }
    }

    function nU(UU) {
      return UU.every((UU => 0 === UU))
    }
  },
  42938: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => VU,
      h: () => bU,
      f: () => KU
    });
    var EU = aU(1882),
      cU = aU(4278),
      XU = aU(14022),
      dU = aU(10426),
      HU = aU(42946);
    const sU = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      hU = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function DU(UU, pU) {
      if (UU instanceof dU.D) return {
        at: sU[pU],
        code: 0
      };
      const aU = (0, XU.g)(UU),
        EU = "number" === typeof aU ? aU : 0;
      return null !== (0, HU.e)(EU).name ? {
        at: "refused",
        code: EU
      } : {
        at: hU[pU],
        code: EU
      }
    }
    var vU = aU(10439),
      AU = aU(42954);
    const nU = "seat reservation expired.",
      MU = "early_leave";

    function KU(UU) {
      if (UU instanceof dU.D) return "expected";
      if (UU instanceof vU.w) return UU.networkLost ? "expected" : "unrecognised";
      if (UU instanceof vU.d) {
        if ("closed" === UU.stage && (0 === UU.code || (0, cU.g)(UU.code))) return "expected";
        if ("roomError" === UU.stage && (UU.serverText === nU || UU.serverText === MU)) return "expected"
      }
      return UU instanceof vU.d || UU instanceof vU.q ? null === (0, HU.e)(UU.code).name ? "unrecognised" : "known" : (0, EU.d)(UU) ? "expected" : UU instanceof vU.z || UU instanceof AU.d ? "known" : "unrecognised"
    }

    function VU(UU) {
      return UU instanceof dU.D ? "timedOut" : "expected" !== KU(UU) || (0, EU.d)(UU) || UU instanceof vU.d && 1001 === UU.code ? void 0 : "failed"
    }

    function bU(UU) {
      return UU instanceof vU.d && "attach" !== UU.stage ? DU(UU, "closed" !== UU.stage || UU.socketOpened ? "socket" : "socket_unopened") : UU instanceof vU.w ? {
        at: "seat_lost",
        code: UU.httpStatus
      } : UU instanceof vU.q || UU instanceof dU.D ? DU(UU, UU instanceof dU.D ? UU.leg : "seat") : void 0
    }
  },
  42963: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => DU,
      f: () => AU,
      h: () => vU
    });
    var EU = aU(43);
    const cU = "wasmJoinWarm",
      XU = 8,
      dU = 64;

    function HU(UU) {
      return "number" === typeof UU && Number.isInteger(UU) && UU >= 0 && UU <= 4294967295
    }

    function sU(UU) {
      if ("object" !== typeof UU || null === UU) return !1;
      const {
        game: pU,
        codes: aU
      } = UU;
      return "string" === typeof pU && "" !== pU && Array.isArray(aU) && aU.every(HU)
    }

    function hU(UU) {
      const pU = UU.getItem(cU);
      return Array.isArray(pU) ? pU.filter(sU).slice(0, XU) : []
    }

    function DU(UU) {
      var pU;
      const aU = hU(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EU.g),
        cU = null === UU ? aU[0] : aU.find((pU => pU.game === UU));
      return Uint32Array.from(null !== (pU = null === cU || void 0 === cU ? void 0 : cU.codes.slice(0, dU)) && void 0 !== pU ? pU : [])
    }

    function vU() {
      var UU, pU;
      return null !== (UU = null === (pU = hU(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EU.g)[0]) || void 0 === pU ? void 0 : pU.game) && void 0 !== UU ? UU : null
    }

    function AU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EU.g;
      const sU = Array.from(pU).filter(HU).slice(0, dU);
      if ("" === UU || 0 === sU.length) return;
      const DU = hU(aU).filter((pU => pU.game !== UU));
      aU.setItem(cU, [{
        game: UU,
        codes: sU
      }, ...DU].slice(0, XU))
    }
  },
  42977: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => CU,
      e: () => rU,
      g: () => qU,
      i: () => fU
    });
    var EU = aU(8668),
      cU = aU(42982),
      XU = aU(4233),
      dU = aU(1618),
      HU = aU(1182);
    const sU = [3e4, 6e4, 12e4],
      hU = [15e3, 12e4, 24e4, 48e4, 96e4];

    function DU(UU) {
      return (0, XU.V)(UU) ? "dropped" : UU instanceof XU.i ? "missing" : null
    }

    function vU(UU, pU) {
      return {
        waits: UU,
        goesOn: pU,
        files: new Map,
        turns: 0,
        timer: void 0,
        running: !1,
        again: !1,
        owed: !1
      }
    }

    function AU(UU) {
      return Array.from(UU.takers.values()).includes(!0)
    }

    function nU(UU) {
      return Array.from(UU.files.values()).some(AU)
    }
    const MU = new class {
      constructor() {
        this.dropped = vU(sU, (UU => "dropped" !== UU)), this.missing = vU(hU, (UU => "came" === UU)), this.wakeTimer = void 0, this.lastWake = -1 / 0, this.listening = !1, this.online = () => {
          this.wake()
        }, this.shown = () => {
          (0, HU.j)() || (this.wake(), this.missing.owed && (this.missing.owed = !1, this.turn(this.missing)))
        }
      }
      get size() {
        return this.dropped.files.size + this.missing.files.size
      }
      wait(UU, pU, aU, EU) {
        var cU, XU;
        const dU = null !== (cU = null !== (XU = this.dropped.files.get(UU)) && void 0 !== XU ? XU : this.missing.files.get(UU)) && void 0 !== cU ? cU : {
          url: UU,
          takers: new Map
        };
        dU.takers.set(EU, aU), this.place(dU, pU), this.settle()
      }
      cancel(UU, pU) {
        for (const {
            files: aU
          }
          of [this.dropped, this.missing]) {
          const EU = aU.get(UU);
          !0 === (null === EU || void 0 === EU ? void 0 : EU.takers.delete(pU)) && 0 === EU.takers.size && aU.delete(UU)
        }
        this.settle()
      }
      wake() {
        if (void 0 !== this.wakeTimer || 0 === this.dropped.files.size) return;
        const UU = Math.max(0, this.lastWake + 15e3 - performance.now());
        this.wakeTimer = setTimeout((() => {
          this.wakeTimer = void 0, this.lastWake = performance.now(), this.dropped.turns = 0, this.goNow(this.dropped)
        }), UU + 1e3 * Math.random())
      }
      waits(UU) {
        return this.dropped.files.get(UU.url) === UU || this.missing.files.get(UU.url) === UU
      }
      place(UU, pU) {
        this.dropped.files.delete(UU.url), this.missing.files.delete(UU.url), this[pU].files.set(UU.url, UU)
      }
      settle() {
        for (const pU of [this.dropped, this.missing])
          if (nU(pU)) {
            if (void 0 === pU.timer && !pU.running && !pU.owed) {
              const UU = pU.waits[Math.min(pU.turns, pU.waits.length - 1)];
              pU.timer = setTimeout((() => {
                pU.timer = void 0, this.turn(pU)
              }), UU * (.75 + .5 * Math.random()))
            }
          } else clearTimeout(pU.timer), pU.timer = void 0, pU.turns = 0, pU.owed = !1;
        0 === this.dropped.files.size && (clearTimeout(this.wakeTimer), this.wakeTimer = void 0);
        const UU = this.size > 0;
        UU !== this.listening && "undefined" !== typeof window && (this.listening = UU, UU ? (window.addEventListener("online", this.online), document.addEventListener("visibilitychange", this.shown)) : (window.removeEventListener("online", this.online), document.removeEventListener("visibilitychange", this.shown)))
      }
      goNow(UU) {
        UU.running ? UU.again = !0 : this.turn(UU, {
          woken: !0
        })
      }
      async turn(UU) {
        let {
          woken: pU = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if ((0, HU.j)()) return void(UU.owed = nU(UU));
        const aU = Array.from(UU.files.values()).find((UU => pU || AU(UU)));
        if (void 0 === aU) return void this.settle();
        clearTimeout(UU.timer), UU.timer = void 0, UU.owed = !1, UU.running = !0;
        const EU = await this.ask(UU, aU);
        UU.goesOn(EU) && await this.askRest(UU), UU.running = !1, UU.turns = UU.goesOn(EU) ? 0 : UU.turns + 1, UU === this.missing && "dropped" !== EU && this.goNow(this.dropped), UU.again && (UU.again = !1, this.turn(UU, {
          woken: !0
        })), this.settle()
      }
      async askRest(UU) {
        const pU = Array.from(UU.files.values());
        let aU = !1;
        await Promise.all(Array.from({
          length: 3
        }, (async () => {
          for (let EU = pU.shift(); void 0 !== EU && !aU && !(0, HU.j)(); EU = pU.shift()) UU.files.get(EU.url) !== EU || UU.goesOn(await this.ask(UU, EU)) || (aU = !0)
        })))
      }
      async ask(UU, pU) {
        let aU;
        try {
          aU = await (cU = pU.url, HU = UU === this.missing, (0, XU.J)((0, dU.i)(cU), {
            delays: [],
            ...HU && {
              cache: "no-cache"
            }
          }))
        } catch (sU) {
          var EU;
          const UU = null !== (EU = DU(sU)) && void 0 !== EU ? EU : "missing";
          return this.waits(pU) && this.place(pU, UU), UU
        }
        var cU, HU;
        if (this.waits(pU)) {
          this.dropped.files.delete(pU.url), this.missing.files.delete(pU.url);
          for (const UU of Array.from(pU.takers.keys())) UU(aU)
        }
        return "came"
      }
    };
    var KU = aU(42990),
      VU = aU(42998),
      bU = aU(42517);
    const CU = 395,
      rU = 2147483648,
      TU = new Uint8Array(0);
    class fU extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class WU extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class qU {
      constructor(UU, pU, aU) {
        var EU, XU, dU, HU, sU, hU, DU, vU, AU;
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = UU, this.onFailure = aU, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.broken = new Set, this.pA = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.coreRefused = new Set, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.late = void 0, this.onLateFile = void 0, this.coreRests = void 0, this.onHeld = void 0, this.firstHeld = null, this.lateWaits = new Map, this.playing = !0, this.stopped = !1, this.notDownloaded = new Map, this.refreshes = 0, this.nextSeq = 1;
        const VU = null !== (EU = nU.pace) && void 0 !== EU ? EU : cU.f,
          bU = null !== (XU = nU.fetchFile) && void 0 !== XU ? XU : UU => (0, KU.k)(UU);
        this.fetchFile = UU => VU((() => bU(UU))), this.build = (UU, aU) => VU((() => pU(UU, aU))), this.onWritten = null !== (dU = nU.onWritten) && void 0 !== dU ? dU : null, this.onTaken = null !== (HU = nU.onTaken) && void 0 !== HU ? HU : null, this.onPackFileFailed = null !== (sU = nU.onPackFileFailed) && void 0 !== sU ? sU : null, this.late = null !== (hU = nU.late) && void 0 !== hU ? hU : MU, this.onLateFile = null !== (DU = nU.onLateFile) && void 0 !== DU ? DU : null, this.coreRests = null !== (vU = nU.coreRests) && void 0 !== vU && vU, this.onHeld = null !== (AU = nU.onHeld) && void 0 !== AU ? AU : null, this.startupLeft = new Set(UU.startup);
        for (const cU of UU.startup) this.request(cU)
      }
      get startupDone() {
        return 0 === this.startupLeft.size
      }
      get waiting() {
        return this.ready.length
      }
      get asking() {
        return this.pending.size
      }
      get inFlight() {
        return this.pending.size - this.ready.length
      }
      get unanswered() {
        return this.written.size
      }
      get lacksModel() {
        return this.undrawn.size > 0 || this.broken.size > 0
      }
      get keptBytes() {
        return this.keptTotal
      }
      drawnUrl(UU) {
        return this.drawn.get(UU)
      }
      request(UU) {
        var pU;
        const aU = this.pending.get(UU);
        if (!0 === (null === aU || void 0 === aU ? void 0 : aU.ask) || !0 === (null === (pU = this.lateWaits.get(UU)) || void 0 === pU ? void 0 : pU.lateOnly)) return;
        const EU = this.nA(UU, !0);
        EU.recheck = void 0 !== aU;
        const cU = this.drawn.get(UU);
        if (void 0 !== cU) return EU.held = !0, EU.recheck = !0, void this.fetch(UU, EU, cU);
        this.fetchWanted(UU, EU)
      }
      async refresh() {
        const UU = ++this.refreshes,
          pU = new Set;
        for (const XU of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const UU of XU) 0 === (UU & KU.h) && pU.add(UU);
        const aU = [...pU];
        let EU;
        try {
          EU = await Promise.all(aU.map((UU => this.wanted(UU))))
        } catch {
          return null
        }
        if (UU !== this.refreshes) return null;
        const cU = {
          resent: 0,
          refetched: 0,
          delivered: aU.filter((UU => this.drawn.has(UU))).length
        };
        return aU.forEach(((UU, pU) => {
          const {
            url: aU,
            inPlaceOf: XU
          } = EU[pU], dU = this.pending.get(UU);
          if (void 0 !== dU) {
            if (dU.held || void 0 === dU.url) return void(dU.recheck = !0);
            if (dU.url === aU) return;
            cU.refetched++;
            const pU = this.nA(UU, dU.ask);
            return pU.recheck = dU.recheck, void this.fetch(UU, pU, aU, XU)
          }
          const HU = this.written.get(UU);
          void 0 === HU ? this.drawn.get(UU) !== (null !== aU && void 0 !== aU ? aU : void 0) && (cU.resent++, this.fetch(UU, this.nA(UU, !1), aU, XU)) : HU.url !== (null !== aU && void 0 !== aU ? aU : "") && (HU.attempt.recheck = !0)
        })), cU
      }
      taken(UU, pU) {
        const aU = new Set,
          EU = new Set;
        for (const cU of Array.from(pU)) 0 === (cU & rU) ? aU.add(cU) : EU.add((cU & ~rU) >>> 0);
        for (const [cU, XU] of this.written) XU.seq > UU || (this.written.delete(cU), aU.has(XU.seq) ? this.refusedFile(cU, XU) : this.takenFile(cU, XU, !XU.empty && !EU.has(XU.seq)))
      }
      takenFile(UU, pU, aU) {
        const {
          attempt: EU
        } = pU;
        if (aU) {
          var cU, XU;
          if (this.drawn.set(UU, pU.url), this.undrawn.delete(UU), this.notDownloaded.delete(UU), this.forgetLate(UU), pU.failed) this.broken.add(UU);
          else this.broken.delete(UU), (null === (XU = this.firstHeld) || void 0 === XU ? void 0 : XU.file) !== UU || this.firstHeld.url !== RU(pU.url) || this.firstHeld.came || this.tellHeld({
            ...this.firstHeld,
            came: !0
          });
          EU.held || this.coreRefused.delete(UU), void 0 !== EU.inPlaceOf ? this.refusedPack.set(UU, EU.inPlaceOf) : EU.held || this.refusedPack.delete(UU), null === (cU = this.onTaken) || void 0 === cU || cU.call(this, UU, !0);
          const aU = this.pending.get(UU);
          if (!0 === (null === aU || void 0 === aU ? void 0 : aU.held) && aU.url !== pU.url) {
            const aU = this.nA(UU, !0);
            aU.held = !0, aU.recheck = !0, this.fetch(UU, aU, pU.url)
          }
        } else {
          var dU;
          this.drawn.has(UU) || this.undrawn.add(UU), null === (dU = this.onTaken) || void 0 === dU || dU.call(this, UU, !1)
        }
        EU.recheck && this.resendIfChanged(UU)
      }
      refusedFile(UU, pU) {
        var aU, EU;
        if (null === (aU = this.onTaken) || void 0 === aU || aU.call(this, UU, !1), this.refusedPack.set(UU, pU.url), this.coreRefused.add(UU), this.notDownloaded.delete(UU), this.pending.has(UU)) return void(null === (EU = this.onPackFileFailed) || void 0 === EU || EU.call(this, UU, lU(pU.url)));
        const cU = this.nA(UU, pU.attempt.ask);
        cU.recheck = pU.attempt.recheck, this.afterRefusal(UU, cU, pU.url)
      }
      async afterRefusal(UU, pU, aU) {
        var EU;
        let cU;
        try {
          cU = await this.wanted(UU)
        } catch (XU) {
          return void(this.pending.get(UU) === pU && this.giveUp(UU, pU, aU, XU))
        }
        this.pending.get(UU) === pU && (cU.inPlaceOf !== aU ? pU.ask || (null !== (EU = cU.url) && void 0 !== EU ? EU : void 0) !== this.drawn.get(UU) ? this.fetch(UU, pU, cU.url, cU.inPlaceOf) : this.pending.delete(UU) : this.fallBack(UU, pU, aU, lU(aU)))
      }
      nA(UU, pU) {
        const aU = {
          url: void 0,
          ask: pU,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(UU, aU);
        for (let EU = this.ready.length - 1; EU >= 0; EU--) this.ready[EU].file === UU && this.ready.splice(EU, 1);
        return aU
      }
      async wanted(UU) {
        const pU = await this.files.url(UU);
        return null !== pU && this.refusedPack.get(UU) === pU ? {
          url: await this.files.shippedUrl(UU),
          inPlaceOf: pU
        } : {
          url: pU,
          inPlaceOf: void 0
        }
      }
      fetchWanted(UU, pU) {
        const aU = this.files.url(UU);
        aU instanceof Promise ? aU.then((aU => {
          this.fetchFound(UU, pU, aU)
        }), (aU => {
          this.pending.get(UU) === pU && this.giveUp(UU, pU, "", aU)
        })) : this.fetchFound(UU, pU, aU)
      }
      fetchFound(UU, pU, aU) {
        null !== aU && this.refusedPack.get(UU) === aU ? Promise.resolve(this.files.shippedUrl(UU)).then((EU => {
          this.fetch(UU, pU, EU, aU)
        }), (EU => {
          this.pending.get(UU) === pU && this.giveUp(UU, pU, aU, EU)
        })) : this.fetch(UU, pU, aU)
      }
      fetch(UU, pU, aU, EU) {
        this.pending.get(UU) === pU && (pU.url = aU, pU.inPlaceOf = EU, null !== aU ? this.load(UU, pU, aU) : this.buildFile(UU, pU, "", TU))
      }
      load(UU, pU, aU) {
        const EU = this.pA.get(UU);
        (null === EU || void 0 === EU ? void 0 : EU.url) !== aU ? this.fetchFile(aU).then((EU => {
          this.pending.get(UU) === pU && (this.keep(UU, aU, EU), this.buildFile(UU, pU, aU, EU))
        }), (EU => {
          this.pending.get(UU) === pU && this.fallBack(UU, pU, aU, EU)
        })) : this.buildFile(UU, pU, aU, EU.glb)
      }
      buildFile(UU, pU, aU, EU) {
        let cU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const XU = EU.byteLength > 0 && (0, KU.o)(aU) ? (UU | KU.d) >>> 0 : UU;
        this.queueRecord(UU, pU, aU, EU, this.build(XU, EU), cU)
      }
      queueRecord(UU, pU, aU, cU, XU, dU) {
        XU.then((XU => {
          if (this.pending.get(UU) !== pU) return;
          if (EU.I + (0, EU.$e)(XU.byteLength) > EU.id) return void this.ringRefused(UU, pU, aU, new fU(`${RU(aU)}'s record is ${XU.byteLength-VU.e} bytes, past the cmd ring's ${EU.id}`), dU);
          const HU = {
            file: UU,
            url: aU,
            payload: XU,
            glb: cU,
            attempt: pU
          };
          dU ? this.ready.unshift(HU) : this.ready.push(HU)
        }))
      }
      async fallBack(UU, pU, aU, EU) {
        var cU;
        let XU = null,
          dU = EU;
        try {
          XU = await this.files.shippedUrl(UU)
        } catch (HU) {
          dU = HU
        }
        this.pending.get(UU) === pU && (null !== XU && XU !== aU ? (null === (cU = this.onPackFileFailed) || void 0 === cU || cU.call(this, UU, EU), pU.ask || this.drawn.get(UU) !== XU ? (pU.url = XU, pU.inPlaceOf = aU, this.load(UU, pU, XU)) : this.pending.delete(UU)) : this.giveUp(UU, pU, aU, dU))
      }
      ringRefused(UU, pU, aU, EU) {
        let cU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, KU.o)(aU) ? this.fallBack(UU, pU, aU, EU): this.giveUp(UU, pU, aU, EU, cU)
      }
      giveUp(UU, pU, aU, EU) {
        let cU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.onFailure({
            file: UU,
            url: RU(aU),
            error: EU,
            startup: this.startupLeft.has(UU)
          }), !pU.ask && this.drawn.has(UU)) return void this.pending.delete(UU);
        const XU = DU(EU);
        if (null !== XU) {
          var dU;
          const HU = null !== (dU = this.notDownloaded.get(UU)) && void 0 !== dU ? dU : 0,
            sU = "missing" === XU || HU >= 8 || this.coreRefused.has(UU) && !this.drawn.has(UU);
          return this.waitLate(UU, {
            url: aU,
            kind: XU,
            lateOnly: sU,
            inPlaceOf: pU.inPlaceOf
          }), sU && null === this.firstHeld && !this.stopped && this.tellHeld({
            file: UU,
            url: RU(aU),
            kind: XU,
            came: !1
          }), HU >= 8 ? (this.pending.delete(UU), void(pU.recheck && this.resendIfChanged(UU))) : (this.notDownloaded.set(UU, HU + 1), void this.queueRecord(UU, pU, aU, TU, Promise.resolve((0, VU.p)(UU, (0, bU.h)(EU))), cU))
        }
        this.buildFile(UU, pU, aU, TU, cU)
      }
      waitLate(UU, pU) {
        const aU = this.lateWaits.get(UU);
        if (void 0 !== aU && aU.url !== pU.url && this.forgetLate(UU), this.stopped) return;
        const EU = (null === aU || void 0 === aU ? void 0 : aU.url) === pU.url ? aU.taker : aU => {
          this.lateCame(UU, pU.url, aU)
        };
        this.lateWaits.set(UU, {
          ...pU,
          taker: EU
        }), this.playing && this.late.wait(pU.url, pU.kind, this.takesTurns(pU), EU)
      }
      setPlaying(UU) {
        if (UU !== this.playing) {
          this.playing = UU;
          for (const pU of this.lateWaits.values()) UU ? this.late.wait(pU.url, pU.kind, this.takesTurns(pU), pU.taker) : this.late.cancel(pU.url, pU.taker);
          UU && this.lateWaits.size > 0 && this.late.wake()
        }
      }
      takesTurns(UU) {
        return UU.lateOnly || this.coreRests
      }
      tellHeld(UU) {
        var pU;
        this.firstHeld = UU, null === (pU = this.onHeld) || void 0 === pU || pU.call(this, UU)
      }
      forgetLate(UU) {
        const pU = this.lateWaits.get(UU);
        this.lateWaits.delete(UU), void 0 !== pU && this.late.cancel(pU.url, pU.taker)
      }
      lateCame(UU, pU, aU) {
        var EU, cU;
        const XU = this.pending.get(UU),
          dU = this.lateWaits.get(UU),
          HU = void 0 !== dU && this.takesTurns(dU);
        this.forgetLate(UU);
        const sU = this.drawn.get(UU) === pU,
          hU = this.written.get(UU);
        if ((null === hU || void 0 === hU ? void 0 : hU.url) === pU && !hU.empty || void 0 !== XU && XU.url !== pU || sU && !HU) return;
        this.keep(UU, pU, aU);
        const DU = this.nA(UU, null !== (EU = null === XU || void 0 === XU ? void 0 : XU.ask) && void 0 !== EU ? EU : HU);
        DU.url = pU, DU.held = sU, DU.inPlaceOf = null === dU || void 0 === dU ? void 0 : dU.inPlaceOf, DU.recheck = !0, this.buildFile(UU, DU, pU, aU), null === (cU = this.onLateFile) || void 0 === cU || cU.call(this)
      }
      stop() {
        this.stopped = !0;
        for (const UU of Array.from(this.lateWaits.keys())) this.forgetLate(UU)
      }
      keep(UU, pU, aU) {
        var EU, cU;
        this.keptTotal += aU.byteLength - (null !== (EU = null === (cU = this.pA.get(UU)) || void 0 === cU ? void 0 : cU.glb.byteLength) && void 0 !== EU ? EU : 0), this.pA.set(UU, {
          url: pU,
          glb: aU
        })
      }
      async resendIfChanged(UU) {
        var pU;
        if (0 !== (UU & KU.h)) return;
        let aU;
        try {
          aU = await this.wanted(UU)
        } catch {
          return
        }(null !== (pU = aU.url) && void 0 !== pU ? pU : void 0) === this.drawn.get(UU) || this.pending.has(UU) || this.written.has(UU) || this.fetch(UU, this.nA(UU, !1), aU.url, aU.inPlaceOf)
      }
      drain(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === UU) return;
        let aU = 0,
          EU = 0;
        for (; EU < this.ready.length && aU < 262144;) {
          const dU = this.ready[EU];
          if (this.written.has(dU.file)) {
            EU++;
            continue
          }
          const HU = this.nextSeq;
          new DataView(dU.payload.buffer, dU.payload.byteOffset, dU.payload.byteLength).setUint32(VU.f, HU, !0);
          const sU = dU.attempt.held && dU.glb.byteLength > 0 && this.drawn.get(dU.file) === dU.url;
          if (UU(CU, sU ? 1 : 0, dU.payload)) {
            if (this.nextSeq = HU >= rU - 1 ? 1 : HU + 1, this.ready.splice(EU, 1), aU += dU.payload.byteLength, this.pending.delete(dU.file), this.startupLeft.delete(dU.file), this.written.set(dU.file, {
                seq: HU,
                url: dU.url,
                empty: 0 === dU.glb.byteLength,
                failed: (0, VU.i)(dU.payload),
                attempt: dU.attempt
              }), dU.glb.byteLength > 0) try {
              var cU;
              null === (cU = this.onWritten) || void 0 === cU || cU.call(this, dU.file, dU.glb)
            } catch (XU) {
              console.warn("ModelFeed: reading the file's images failed", XU)
            }
          } else {
            if (null === pU || 0 === dU.glb.byteLength || pU(dU.payload.byteLength)) return;
            this.ready.splice(EU, 1);
            const UU = new fU(`${RU(dU.url)}'s record is ${dU.payload.byteLength-VU.e} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(dU.file, dU.attempt, dU.url, UU, !0)
          }
        }
      }
    }

    function lU(UU) {
      return new WU(`presentation refused ${RU(UU)}`)
    }

    function RU(UU) {
      return UU.startsWith("data:") ? `${UU.slice(0,Math.min(Math.max(UU.indexOf(","),5),64))},...` : UU
    }
  },
  42990: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU,
      h: () => dU,
      k: () => vU,
      o: () => sU,
      r: () => DU,
      v: () => hU
    });
    var EU = aU(4233),
      cU = aU(7013),
      XU = aU(1618);
    const dU = 2147483648,
      HU = 1073741824;

    function sU(UU) {
      return UU.startsWith("data:")
    }

    function hU(UU) {
      let {
        onTableFailed: pU,
        packUrl: aU
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      DU().catch((UU => {
        null === pU || void 0 === pU || pU(UU)
      }));
      const EU = async pU => (await DU()).fileUrl((pU & ~dU) >>> 0, UU);
      return {
        startup: [],
        url: async UU => {
          if (aU && 0 === (UU & dU)) {
            const pU = await DU(),
              EU = pU.filePackName(UU),
              cU = null === EU || "lifeform" === pU.fileSource(UU) ? null : aU(EU);
            if (null !== cU) return cU
          }
          return EU(UU)
        },
        shippedUrl: EU
      }
    }

    function DU() {
      return aU.e(60).then((() => aU(46359)))
    }
    async function vU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return UU.startsWith("data:") ? (0, cU.d)(UU.slice(UU.indexOf(",") + 1), pU) : (0, XU.j)(UU, (UU => (0, EU.J)(UU, {
        spare: pU
      })))
    }
  },
  42998: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => hU,
      f: () => DU,
      i: () => KU,
      l: () => VU,
      p: () => nU,
      r: () => AU,
      u: () => MU
    });
    const EU = 826427981,
      cU = 0,
      XU = 1,
      dU = 2,
      HU = 44,
      sU = 58,
      hU = 8,
      DU = 4;

    function vU(UU, pU, aU) {
      const cU = (new TextEncoder).encode(aU),
        XU = hU + 4 * (pU.length + 2),
        dU = new Uint8Array(XU + (cU.byteLength + 3 & -4)),
        HU = new DataView(dU.buffer);
      return HU.setUint32(0, UU, !0), HU.setUint32(hU, EU, !0), pU.forEach(((UU, pU) => {
        HU.setUint32(hU + 4 * (pU + 1), UU, !0)
      })), HU.setUint32(XU - 4, cU.byteLength, !0), dU.set(cU, XU), dU
    }

    function AU(UU, pU) {
      return vU(UU, [dU], pU)
    }

    function nU(UU, pU) {
      return vU(UU, [XU, sU], pU)
    }

    function MU(UU, pU) {
      return vU(UU, [XU, HU], pU)
    }

    function KU(UU) {
      const pU = hU;
      if (UU.byteLength < pU + 8) return !1;
      const aU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
      return aU.getUint32(pU, !0) === EU && aU.getUint32(pU + 4, !0) !== cU
    }

    function VU(UU) {
      const pU = hU;
      if (UU.byteLength < pU + 12) return !1;
      const aU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
      return aU.getUint32(pU, !0) === EU && aU.getUint32(pU + 4, !0) === XU && aU.getUint32(pU + 8, !0) === HU
    }
  },
  42730: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU,
      e: () => DU,
      i: () => dU,
      l: () => sU
    });
    var EU = aU(42517);
    class cU extends Error {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${UU}: the module trapped${aU?" in an earlier call":""}: ${String(pU)}`, {
          cause: pU
        }), this.site = UU, this.trap = pU, this.earlier = aU, this.name = "ModuleTrapError", pU instanceof Error && void 0 !== pU.stack && (this.stack = `${this.name}: ${this.message}\n${pU.stack}`)
      }
    }
    const XU = new WeakMap;

    function dU(UU) {
      return XU.has(UU)
    }

    function HU(UU, pU) {
      XU.has(UU) || XU.set(UU, pU)
    }

    function sU(UU, pU) {
      return !!(0, EU.f)(pU) && (HU(UU, pU), !0)
    }
    const hU = [
      ["error", UU => UU.error],
      ["unhandledrejection", UU => UU.reason]
    ];

    function DU(UU, pU, aU) {
      let dU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return XU.has(UU) ? Promise.reject(new cU(pU, XU.get(UU), !0)) : new Promise(((XU, sU) => {
        const DU = aU => {
            HU(UU, aU), nU(), sU(new cU(pU, aU))
          },
          vU = UU => {
            UU instanceof WebAssembly.RuntimeError ? DU(UU) : (nU(), sU(UU))
          },
          AU = hU.map((UU => {
            let [pU, aU] = UU;
            return [pU, UU => {
              const pU = aU(UU);
              (0, EU.f)(pU) && DU(pU)
            }]
          })),
          nU = () => {
            for (const [UU, pU] of AU) null === dU || void 0 === dU || dU.removeEventListener(UU, pU)
          };
        for (const [UU, pU] of AU) null === dU || void 0 === dU || dU.addEventListener(UU, pU);
        let MU;
        try {
          MU = aU()
        } catch (KU) {
          return void vU(KU)
        }
        MU.then((UU => {
          nU(), XU(UU)
        }), vU)
      }))
    }
  },
  42833: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => qU,
      D: () => fU,
      F: () => WU,
      J: () => OU,
      M: () => cp,
      Q: () => Ep,
      T: () => Xp,
      X: () => YU,
      Y: () => jU,
      _: () => BU,
      b: () => GU,
      f: () => SU,
      g: () => Up,
      k: () => oU,
      n: () => yU,
      q: () => JU,
      s: () => kU,
      w: () => QU,
      x: () => eU
    });
    var EU = aU(945),
      cU = aU(8673),
      XU = aU(42841),
      dU = aU(42850);
    const HU = 1,
      sU = 18,
      hU = 19,
      DU = 20,
      vU = 21,
      AU = 22,
      nU = 25,
      MU = 23,
      KU = 24,
      VU = {
        [HU]: "link",
        2: "draw",
        3: "draw base vertex",
        4: "draw no index buffer",
        7: "draw missing block",
        8: "draw small binding",
        9: "draw missing texture",
        10: "draw no texture storage",
        11: "draw missing sampler",
        12: "draw missing vertex buffer",
        13: "draw short constant",
        15: "draw no zero buffer",
        16: "draw feedback loop",
        17: "draw range past end",
        [sU]: "retry linked",
        [hU]: "fallback linked",
        [DU]: "fallback failed",
        [vU]: "link stalled",
        [AU]: "link left pending",
        [MU]: "moved to general",
        [KU]: "moved to unlit",
        [nU]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function bU(UU, pU, aU) {
      return UU === sU ? "program retry" : UU === HU ? "program link" : UU === vU ? "program link stall" : UU === AU ? "program link pending" : UU === nU ? "program preview link pending" : UU === hU || UU === DU || UU === MU || UU === KU ? `program ${pU} ${aU}` : "program"
    }
    const CU = 6,
      rU = 7,
      TU = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [CU]: "meshes pack retry recovered",
        [rU]: "meshes pack retry failed"
      };

    function fU(UU, pU) {
      return UU !== cU.M.RenderInternal ? null : pU === CU ? "recovered" : pU === rU ? "failed" : null
    }

    function WU(UU, pU) {
      return void 0 !== UU && null !== pU && UU.includes("model code") ? `${pU} pack: ${UU}` : UU
    }

    function qU(UU) {
      return "recovered" === UU ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const lU = {
        0: "transform",
        1: "object",
        2: "instance batch",
        3: "material",
        4: "terrain part",
        5: "particle system",
        6: "geometry",
        7: "texture",
        9: "shader pack",
        10: "text plane",
        11: "object chunk"
      },
      RU = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      FU = 13,
      PU = 14,
      IU = 15,
      ZU = {
        [FU]: "underwater twins path",
        [IU]: "underwater twins built"
      };

    function xU(UU) {
      return UU >>> 8 & 15
    }

    function zU(UU) {
      var pU;
      return null !== (pU = EU.tc[UU - 1]) && void 0 !== pU ? pU : null
    }

    function BU(UU, pU) {
      if (UU !== cU.M.RenderSerialLinks || (255 & pU) !== FU) return null;
      const aU = xU(pU);
      if (0 === aU) return "twins_on";
      const EU = zU(aU);
      return null === EU ? null : `twins_off_${EU}`
    }

    function uU(UU) {
      var pU;
      const aU = xU(UU),
        cU = {
          twinsTrip: null !== (pU = zU(aU)) && void 0 !== pU ? pU : String(aU)
        },
        XU = EU.sc[(UU >>> 12 & 15) - 1];
      return void 0 !== XU && (cU.twinsCall = XU, cU.twinsCallMs = String(UU >>> 16)), cU
    }

    function YU(UU) {
      var pU;
      const aU = null === (pU = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== UU && void 0 !== UU ? UU : "")) || void 0 === pU ? void 0 : pU[1];
      return null !== aU && void 0 !== aU ? aU : null
    }
    const NU = {
        11: "none read after view",
        12: "some read after view"
      },
      LU = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...NU,
        ...ZU,
        [PU]: "underwater twins tripped",
        18: "underwater waterline off slow build",
        19: "underwater waterline off slow read",
        20: "underwater waterline off early status",
        21: "underwater waterline off link stalled",
        22: "underwater waterline off program failed"
      },
      GU = 16,
      SU = 17,
      iU = 5;

    function jU(UU, pU, aU) {
      return UU === cU.M.RenderSerialLinks && (pU & (1 << iU) - 1) === aU ? pU >>> iU : null
    }

    function eU(UU, pU) {
      return UU === cU.M.RenderSerialLinks && (255 & pU) === PU
    }

    function QU(UU, pU) {
      return UU === cU.M.RenderSerialLinks && (void 0 !== ZU[255 & pU] || null !== jU(UU, pU, GU) || null !== jU(UU, pU, SU))
    }
    const tU = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function JU(UU, pU) {
      return UU === cU.M.RenderSerialLinks && void 0 !== NU[pU]
    }

    function yU(UU, pU) {
      return UU === cU.M.RenderInternal && (pU >>> 8 & 255) === AU
    }

    function kU(UU, pU) {
      return UU === cU.M.RenderInternal && (pU >>> 8 & 255) === nU
    }

    function oU(UU, pU) {
      return UU === cU.M.RenderSerialLinks && void 0 !== tU[15 & pU]
    }

    function gU(UU) {
      const pU = (pU, aU) => (0, dU.c)(UU >>> pU & (1 << aU) - 1),
        aU = UU >>> 30 & 1 ? " restored" : "";
      return `link census ${tU[15&UU]} linked ${pU(22,8)} failed ${pU(4,6)} retried ${pU(10,6)} fallback ${pU(16,6)}${aU}`
    }
    const mU = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function wU(UU, pU) {
      var aU;
      return null !== (aU = UU[pU]) && void 0 !== aU ? aU : (0, dU.c)(pU)
    }

    function OU() {
      return (0, dU.c)((0, XU.e)())
    }

    function Up(UU, pU) {
      switch (UU) {
        case cU.M.RenderSceneRowNotDrawn:
          return {
            words: ` ${wU(lU,pU)}`, instance: String(pU), group: String(UU)
          };
        case cU.M.RenderChunkMeshNotDrawn: {
          const aU = 0 === (128 & pU) ? "" : " shortage",
            EU = pU >>> 8;
          return {
            words: ` ${wU(RU,127&pU)}${aU}${0===EU?"":` kind ${(0,dU.c)(EU)}`}`,
            instance: String(pU),
            group: String(UU)
          }
        }
        case cU.M.RenderInternal: {
          const aU = wU(TU, 255 & pU),
            EU = pU >>> 8 & 255;
          if (0 === EU) {
            const EU = fU(UU, pU);
            return null !== EU ? {
              words: ` ${aU}`,
              instance: String(pU),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: EU
              }
            } : {
              words: ` ${aU}`,
              instance: String(pU),
              group: String(UU)
            }
          }
          const cU = wU(VU, EU),
            XU = pU >>> 16;
          return {
            words: ` ${aU} ${cU} program ${(0,dU.c)(XU)}`,
            instance: `${aU} ${cU} ${XU}`,
            group: bU(EU, cU, aU),
            gpuDetails: {
              programFailure: cU,
              program: String(XU)
            }
          }
        }
        case cU.M.RenderSerialLinks: {
          if (oU(UU, pU)) {
            const UU = gU(pU);
            return {
              words: ` ${UU}`,
              instance: String(15 & pU),
              group: "link census",
              gpuDetails: {
                linkCensus: UU
              }
            }
          }
          const aU = 255 & pU;
          if (aU === PU || void 0 !== ZU[aU]) {
            const EU = wU(LU, aU),
              cU = aU === PU ? uU(pU) : void 0;
            return {
              words: ` ${EU}`,
              instance: String(aU),
              group: String(UU),
              gpuDetails: {
                serialLinks: EU,
                ...cU
              },
              countContext: cU
            }
          }
          const EU = jU(UU, pU, GU),
            cU = jU(UU, pU, SU),
            XU = null !== EU ? `underwater twins ready ${EU} ms after view` : null !== cU ? `underwater twins slowest step ${cU} ms` : wU(LU, pU);
          return {
            words: ` ${XU}`,
            instance: String(pU),
            group: String(UU),
            gpuDetails: {
              serialLinks: XU
            }
          }
        }
        case cU.M.RenderGlErrorAfterRestore: {
          const aU = wU(mU, 65535 & pU),
            EU = pU >>> 16,
            cU = 65535 !== EU;
          return {
            words: ` ${aU}${cU?` program ${(0,dU.c)(EU)}`:""}`,
            instance: String(pU),
            group: String(UU),
            gpuDetails: cU ? {
              glError: aU,
              program: String(EU)
            } : {
              glError: aU
            }
          }
        }
        default:
          return null
      }
    }
    const pp = 2,
      ap = new Map;

    function Ep(UU) {
      let {
        group: pU,
        instance: aU
      } = UU, EU = ap.get(pU);
      return void 0 === EU && (EU = [], ap.set(pU, EU)), !EU.includes(aU) && (EU.length >= pp || (EU.push(aU), !1))
    }

    function cp() {
      return ap.size > 0
    }

    function Xp() {
      ap.clear()
    }
  },
  42954: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => IU,
      h: () => NU
    });
    var EU = aU(6630),
      cU = aU(6637),
      XU = aU(2437),
      dU = aU(31),
      HU = aU(7498),
      sU = aU(6562),
      hU = aU(996),
      DU = aU(43),
      vU = (aU(6598), aU(6612));

    function AU(UU) {
      return "adreno_6" === UU ? (0, vU.i)() ? .1 : 1 : "adreno_7" === UU ? .1 : void 0
    }
    const nU = "lowFullModelDraw";

    function MU() {
      const UU = (0, hU.x)(),
        pU = null === UU ? void 0 : AU(UU);
      return void 0 !== pU && KU() >= pU
    }

    function KU() {
      const UU = DU.g.getItem(nU);
      if ("number" === typeof UU && UU >= 0 && UU < 1) return UU;
      const pU = Math.random();
      return DU.g.setItem(nU, pU), pU
    }
    var VU = aU(8673),
      bU = aU(42963),
      CU = aU(42968),
      rU = aU(11246);

    function TU(UU, pU) {
      const aU = CU.n[pU.policy];
      if (void 0 !== pU.builtIn) return UU.setShaderPackPreset((0, EU.e)(pU.builtIn, pU.plantless), aU);
      const cU = (0, rU.b)(pU.variants);
      return UU.setShaderPack(cU.variantFlags, cU.hooks, cU.moduleCodes, (0, CU.J)(pU.layers), aU, pU.keepCircleShadows)
    }
    var fU = aU(42973);
    const WU = 0,
      qU = 1,
      lU = 2,
      RU = 3,
      FU = 4,
      PU = "shaderPack:failedToCompile";
    class IU extends Error {
      constructor(UU) {
        super(`the shader pack can't run in this game: ${UU}`), this.messageKey = UU, this.name = "ShaderPackJoinError"
      }
    }
    let ZU = !1;
    const xU = "strict";

    function zU(UU) {
      var pU;
      return null !== (pU = UU.harnessPolicy) && void 0 !== pU ? pU : xU
    }
    class BU {
      constructor(UU) {
        this.deps = UU, this.pagePack = void 0, this.loaded = null, this.policy = xU, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = UU.load().catch((pU => (UU.warn("the shader pack could not load: the game draws without it", pU), {
          status: "none"
        }))).then((async UU => (this.loaded = UU, "active" === UU.status && (this.handOverToPreviews(UU.pack, zU(UU)), this.policy = await this.homePolicy(UU), this.handOver()), UU)))
      }
      async join(UU) {
        this.leave();
        const pU = this.game,
          [aU, XU] = await Promise.all([this.pagePack, this.policyOf(UU)]);
        if (pU !== this.game || "none" === aU.status || ZU) return null;
        const dU = "active" === aU.status ? (0, EU.s)(aU.pack, XU) : (0, cU.p)(aU.variants, XU);
        if (dU && "active" === aU.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (dU) {
          const UU = this.cantRun(aU, XU);
          if (null !== UU) return UU
        } else if ("blocked" === aU.status || null === this.packCore()) return null;
        return this.policy = XU, this.handOver(), dU && this.refused ? PU : (this.joined = !0, this.offInThisGame = !dU, null)
      }
      async joinWithoutGame() {
        this.leave();
        const UU = await this.pagePack;
        if ("active" !== UU.status || ZU) return;
        const pU = zU(UU);
        pU !== this.policy && (this.policy = pU, this.handOver())
      }
      async replay(UU) {
        var pU;
        const aU = this.join(UU);
        this.replayGame = this.game;
        const EU = await aU;
        null === EU ? (await (null === (pU = this.deps.looks) || void 0 === pU ? void 0 : pU.ensure(this.joinedGlLook()).catch((UU => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", UU)
        }))), this.playable()) : this.deps.failInGame(EU, !1)
      }
      cantRun(UU, pU) {
        const {
          noWebGpu: aU
        } = this.deps, EU = this.packCore();
        if ("blocked" === UU.status) {
          return "shaderPack:failedUnchecked" === UU.messageKey && null === EU && aU.noAdapter ? aU.messageKey : UU.messageKey
        }
        return this.refused || this.failedPolicies.has(pU) ? PU : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !ZU
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const UU = this.codeInJoinedGame();
        return null === UU ? null : (0, fU.h)(UU, this.policy)
      }
      implInJoinedGame() {
        const UU = this.codeInJoinedGame();
        return null === UU ? null : (0, fU.d)(UU)
      }
      codeInJoinedGame() {
        var UU;
        return this.runsInJoinedGame() && "active" === (null === (UU = this.loaded) || void 0 === UU ? void 0 : UU.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(PU);
          else {
            null !== this.couldntRun ? this.notify(HU.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [UU, pU] of this.fallbackPolicies) pU.has(this.policy) && this.notifyFallback(UU)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(UU) {
        for (const {
            code: pU,
            detail: aU
          }
          of UU) {
          if (pU !== VU.M.RenderShaderPackNotRun) continue;
          const UU = 255 & aU;
          if (null === this.deps.looks || UU === RU) switch (UU) {
            case WU:
              this.refused = !0, this.failed();
              break;
            case qU:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case lU:
            case FU: {
              const pU = UU === FU ? "sky" : "model";
              let aU = this.fallbackPolicies.get(pU);
              aU || (aU = new Set, this.fallbackPolicies.set(pU, aU)), aU.add(this.policy), this.playing && this.notifyFallback(pU);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (ZU) return;
        ZU = !0, this.deps.droppedToClassic();
        const {
          looks: UU,
          core: pU,
          previews: aU
        } = this.deps, EU = () => {
          for (const UU of [pU, aU]) null !== UU && UU.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === UU) return void EU();
        (async () => {
          for (let aU = 1;; aU++) try {
            return void await UU.ensure("classic")
          } catch (pU) {
            if (3 === aU) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", pU);
            await (0, XU.b)(2e3)
          }
        })().finally(EU)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(PU) : this.failedWhileJoining = !0)
      }
      fail(UU) {
        const pU = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(UU, pU)
      }
      notifyFallback(UU) {
        this.notified.has(UU) || (this.notified.add(UU), this.notify(HU.h[UU].notice))
      }
      notify(UU, pU) {
        const aU = this.game;
        this.deps.notify(UU, (() => aU === this.game && this.joined), pU)
      }
      packCore() {
        const UU = this.loaded;
        return null === this.deps.looks || "active" === (null === UU || void 0 === UU ? void 0 : UU.status) && void 0 !== UU.pack.builtIn ? this.deps.core : null
      }
      handOver() {
        var UU;
        const pU = this.packCore();
        null !== pU && "active" === (null === (UU = this.loaded) || void 0 === UU ? void 0 : UU.status) && (TU(pU, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(UU, pU) {
        const {
          previews: aU
        } = this.deps;
        null === aU || null !== this.deps.looks && void 0 === UU.builtIn || TU(aU, {
          ...UU,
          policy: pU
        })
      }
      homePolicy(UU) {
        const pU = this.deps.likelyGame();
        return null !== UU.harnessPolicy || null === pU ? Promise.resolve(zU(UU)) : this.policyOf(pU)
      }
      policyOf(UU) {
        return this.deps.policyOf(UU).catch((UU => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", UU), xU)))
      }
    }
    const uU = "wasmShaderPackNotice";
    let YU = !1;

    function NU(UU, pU, EU, cU, XU) {
      let hU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const DU = "compatibility_mode" === (null === XU || void 0 === XU ? void 0 : XU.reason),
        vU = DU ? null : UU,
        AU = DU ? null : pU,
        nU = Promise.all([Promise.resolve().then((() => aU(6586))), Promise.resolve().then((() => aU(6617)))]).then((UU => {
          let [{
            noteShaderPackPresetRenderer: pU
          }, {
            noteShaderPackPresetV2Renderer: aU,
            presetV2RendererOf: EU
          }] = UU;
          pU((() => Promise.resolve(null !== vU && "webgpu" === (null === XU || void 0 === XU ? void 0 : XU.backend)))), aU(EU(null !== vU, XU))
        })).catch((UU => {
          cU("the shader pack preset test could not load", UU)
        }));
      return YU || (YU = !0, dU.n.subscribe(uU, (UU => {
        let {
          translationKey: pU,
          stillCurrent: aU,
          reasonKey: EU
        } = UU;
        aU() && dU.n.Ov("chat", (0, HU.j)(pU, EU))
      }))), new BU({
        load: async () => (await nU, LU(hU, cU)),
        policyOf: GU,
        likelyGame: bU.h,
        core: vU,
        previews: AU,
        noWebGpu: EU,
        notify: (UU, pU, aU) => {
          const EU = {
            translationKey: UU,
            stillCurrent: pU,
            reasonKey: aU
          };
          dU.n.Ov(uU, EU, !0)
        },
        failInGame: (UU, pU) => {
          pU && Promise.all([aU.e(166), aU.e(332)]).then((() => aU(45085))).then((UU => {
            let {
              reportShaderPackFailedInGame: pU
            } = UU;
            pU()
          })).catch((UU => {
            cU("the shader pack's failure could not be reported", UU)
          })), dU.n.Ov(HU.f, UU)
        },
        looks: hU,
        droppedToClassic: () => {
          (0, sU.d)(), Promise.all([aU.e(166), aU.e(332)]).then((() => aU(45085))).then((UU => {
            let {
              reportLowDroppedToClassic: pU
            } = UU;
            pU()
          })).catch((UU => {
            cU("the built-in Low's drop to the default look could not be reported", UU)
          }))
        },
        warn: cU
      })
    }
    async function LU(UU, pU) {
      const {
        shaderPackPage: cU,
        harnessShaderPackMode: XU
      } = await aU.e(166).then((() => aU(43220))), dU = await cU.load();
      if ("active" !== dU.status) return dU;
      const {
        pack: HU
      } = dU;
      if (void 0 !== HU.builtIn) {
        if (null !== UU) {
          if (ZU) return {
            status: "none"
          };
          try {
            await UU.ensure("low")
          } catch (hU) {
            return pU("WebGL2's built-in Low look did not load: the page draws the default's", hU), {
              status: "none"
            }
          }
        }
        const aU = (0, EU.m)(HU.builtIn) && (null !== UU || MU());
        return {
          status: "active",
          pack: {
            builtIn: HU.builtIn,
            plantless: aU
          },
          harnessPolicy: XU()
        }
      }
      const {
        shaderPackTextures: sU
      } = await aU.e(167).then((() => aU(11237)));
      return {
        status: "active",
        pack: {
          variants: HU.variants,
          layers: sU().layers,
          keepCircleShadows: HU.keepCircleShadows
        },
        harnessPolicy: XU()
      }
    }
    async function GU(UU) {
      var pU;
      const [{
        shaderPackPage: EU,
        harnessShaderPackMode: cU
      }, {
        getShaderPackPolicy: XU
      }] = await Promise.all([aU.e(166).then((() => aU(43220))), aU.e(333).then((() => aU(55292)))]);
      return await EU.load(), null !== (pU = cU()) && void 0 !== pU ? pU : XU(UU)
    }
  },
  42858: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      e: () => XU
    });
    var EU = aU(8668);
    const cU = new Map([
      [1, "entities"],
      [2, "particle bursts"],
      [3, "particle systems"],
      [4, "particle rings"],
      [5, "particle opts"],
      [6, "particle updates"],
      [7, "view model"],
      [8, "animations"],
      [9, "text"]
    ]);

    function XU(UU) {
      const pU = cU.get(UU >>> EU.Yd.STORE_SHIFT);
      return void 0 === pU ? "unnamed store full" : `${pU} full at ${UU&EU.Yd.ROWS}`
    }

    function dU(UU) {
      return "store " + (UU >>> EU.Yd.STORE_SHIFT)
    }
  },
  43004: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => hU,
      h: () => bU,
      j: () => DU,
      l: () => AU,
      n: () => nU
    });
    var EU = aU(6692),
      cU = aU(43006),
      XU = aU(43009);
    const dU = "atlas:",
      HU = 3e4;

    function sU(UU) {
      return UU.textures.reduce(((UU, pU) => UU + pU.byteLength), 0)
    }
    class hU extends Error {
      constructor(UU, pU) {
        super(`fetching ${UU} answered HTTP ${pU}`), this.url = UU, this.status = pU, this.name = "TerrainTextureFetchError"
      }
    }

    function DU(UU) {
      if (!UU.startsWith(dU)) return null;
      const pU = Number(UU.slice(dU.length));
      return Number.isInteger(pU) && pU >= 0 ? pU : null
    }

    function vU(UU, pU) {
      if (UU.startsWith(dU)) {
        var aU;
        const EU = DU(UU);
        return null === EU ? null : null !== (aU = pU.atlasSheets[EU]) && void 0 !== aU ? aU : null
      }
      return pU.texture(UU)
    }
    async function AU() {
      const UU = await aU.e(9).then((() => aU(40599)));
      return {
        atlasSheets: UU.blockAtlasUrls,
        texture: pU => {
          var aU, EU, XU;
          return null !== (aU = null !== (EU = null !== (XU = UU.animatedBlockTextures[pU]) && void 0 !== XU ? XU : UU.rotatedBlockTextures[pU]) && void 0 !== EU ? EU : cU.e[pU]) && void 0 !== aU ? aU : null
        }
      }
    }
    async function nU(UU) {
      const pU = new AbortController,
        aU = setTimeout((() => {
          pU.abort(new DOMException(`${UU} took over ${HU} ms`, "TimeoutError"))
        }), HU);
      let EU;
      try {
        const aU = await fetch(UU, {
          signal: pU.signal
        });
        if (!aU.ok) throw new hU(UU, aU.status);
        EU = await aU.blob()
      } finally {
        clearTimeout(aU)
      }
      return (0, XU.c)((() => createImageBitmap(EU, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      })))
    }
    async function MU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nU;
      const EU = [],
        cU = (await Promise.all(UU.map((async UU => {
          var cU, XU;
          const dU = null !== (cU = null === (XU = pU.decoded) || void 0 === XU ? void 0 : XU.call(pU, UU)) && void 0 !== cU ? cU : null,
            HU = null === dU ? vU(UU, pU) : null,
            sU = null !== dU && void 0 !== dU ? dU : null === HU ? null : aU(HU);
          if (null === sU) return EU.push({
            name: UU,
            url: HU,
            error: new Error(`no URL for terrain texture ${UU}`)
          }), null;
          try {
            const pU = await sU;
            if (pU.pixels.byteLength !== pU.width * pU.height * 4) throw new Error(`decoded ${pU.pixels.byteLength} bytes for ${pU.width}x${pU.height} texels`);
            return {
              name: UU,
              texture: pU
            }
          } catch (hU) {
            return EU.push({
              name: UU,
              url: HU,
              error: hU
            }), null
          }
        })))).filter((UU => null !== UU)),
        XU = new Uint32Array(2 * cU.length);
      cU.forEach(((UU, pU) => {
        let {
          texture: aU
        } = UU;
        XU[2 * pU] = aU.width, XU[2 * pU + 1] = aU.height
      }));
      return {
        handOver: {
          names: cU.map((UU => {
            let {
              name: pU
            } = UU;
            return pU
          })),
          textures: cU.map((UU => {
            let {
              texture: pU
            } = UU;
            return pU.pixels
          })),
          sizes: XU
        },
        failures: EU
      }
    }
    const KU = [2e3, 1e4, 3e4, 6e4, 12e4];

    function VU() {}
    class bU {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KU,
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = UU, this.retryMs = pU, this.keepBelow = aU, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AU,
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const EU = ++this.started,
          cU = {
            decode: aU.decode,
            wholeAtlas: aU.wholeAtlas
          };
        return this.loadAndHandOver(pU, cU, UU, (() => {
          var UU;
          return EU < this.landed || !1 === (null === (UU = aU.wanted) || void 0 === UU ? void 0 : UU.call(aU))
        }), {
          onTaken: (aU, XU) => {
            this.landed = EU, this.current = {
              mine: EU,
              sources: pU,
              load: cU,
              pA: aU,
              failed: XU
            }, this.refillIfBlank(this.current, UU)
          }
        })
      }
      restore(UU) {
        var pU;
        const aU = this.current;
        if (null === aU) return Promise.resolve(null);
        if ((null === (pU = this.restoring) || void 0 === pU ? void 0 : pU.mine) === aU.mine) return this.restoring.done;
        const EU = {
          mine: aU.mine,
          done: this.restoreLanded(aU, UU).finally((() => {
            this.restoring === EU && (this.restoring = null)
          }))
        };
        return this.restoring = EU, EU.done
      }
      get isRestoring() {
        return null !== this.restoring && this.restoring.mine === this.landed
      }
      async restoreLanded(UU, pU) {
        const aU = () => this.landed !== UU.mine,
          {
            pA: EU
          } = UU;
        if (null !== EU) return this.stopped() ? null : (this.refillIfBlank(UU, pU), this.core.setTerrainTextures(EU.names, EU.textures, EU.sizes));
        let cU = pU;
        for (let XU = 0;; XU++) {
          const pU = this.retryMs.at(XU),
            EU = {
              allOrNothingExcept: void 0 === pU ? void 0 : UU.failed
            },
            dU = await this.loadAndHandOver(UU.sources, UU.load, cU, aU, EU);
          if (!1 !== dU || void 0 === pU || this.stopped()) return dU;
          if (cU = VU, await new Promise((UU => {
              setTimeout(UU, pU)
            })), aU()) return null
        }
      }
      refillIfBlank(UU, pU) {
        if (null === UU.pA || !(0, EU.o)() || !rU(UU.pA)) return;
        this.loadAndHandOver(UU.sources, UU.load, pU, (() => this.landed !== UU.mine), {
          allOrNothingExcept: UU.failed,
          noBlankSheet: !0,
          onTaken: (pU, aU) => {
            this.current = {
              ...UU,
              pA: pU,
              failed: aU
            }
          }
        })
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(UU, pU, aU, EU) {
        let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const XU = this.core.terrainTextureNames();
        var dU;
        if (0 === XU.length) return null === (dU = cU.onTaken) || void 0 === dU || dU.call(cU, null, new Set), !0;
        let HU, hU;
        try {
          HU = await UU(), hU = await MU(XU, HU, pU.decode)
        } catch (bU) {
          return EU() ? null : (aU({
            name: null,
            url: null,
            error: bU
          }), !1)
        }
        if (EU() || this.stopped()) return null;
        for (const sU of hU.failures) aU(sU);
        const vU = cU.allOrNothingExcept;
        if (void 0 !== vU && hU.failures.some((UU => {
            let {
              name: pU
            } = UU;
            return null === pU || !vU.has(pU)
          })) || !0 === pU.wholeAtlas && hU.failures.some((UU => {
            let {
              name: pU
            } = UU;
            return null === pU || null !== DU(pU)
          }))) return !1;
        const {
          handOver: AU
        } = hU;
        if (!0 === cU.noBlankSheet && rU(AU)) return !1;
        const nU = sU(AU) < this.keepBelow,
          KU = this.core.setTerrainTextures(AU.names, AU.textures, AU.sizes, nU ? void 0 : () => {
            CU(AU.textures, HU.heldUntil)
          });
        if (KU) {
          var VU;
          const UU = new Set(hU.failures.flatMap((UU => {
            let {
              name: pU
            } = UU;
            return null === pU ? [] : [pU]
          })));
          null === (VU = cU.onTaken) || void 0 === VU || VU.call(cU, nU ? AU : null, UU)
        }
        return KU
      }
    }
    async function CU(UU, pU) {
      await pU;
      for (const {
          buffer: EU
        }
        of UU) {
        const UU = EU;
        var aU;
        if (!UU.detached) null === (aU = UU.transfer) || void 0 === aU || aU.call(UU, 0)
      }
    }

    function rU(UU) {
      let {
        names: pU,
        textures: aU
      } = UU;
      return pU.some(((UU, pU) => null !== DU(UU) && (0, XU.f)(aU[pU])))
    }
  },
  43023: (UU, pU, aU) => {
    function EU(UU) {
      return "fetch" === UU || "timeout" === UU || "integrity" === UU ? "download" : "browser"
    }
    aU.d(pU, {
      e: () => cU,
      g: () => AU,
      k: () => nU,
      m: () => KU,
      o: () => vU,
      q: () => DU,
      u: () => MU,
      v: () => EU,
      z: () => hU
    });
    const cU = "https://discord.gg/playbloxd",
      XU = {
        app: {
          first: "wasmUnsupported:noContextHelpApp",
          still: "wasmUnsupported:noContextStillHelpApp"
        },
        graphicsSetting: {
          first: "wasmUnsupported:noContextHelpGraphics",
          still: "wasmUnsupported:noContextStillHelpGraphics"
        },
        hardwareSetting: {
          first: "wasmUnsupported:noContextHelp",
          still: "wasmUnsupported:noContextStillHelp"
        },
        openBrowser: {
          first: "wasmUnsupported:noContextHelpOpenBrowser",
          still: "wasmUnsupported:noContextStillHelpOpenBrowser"
        },
        otherBrowser: {
          first: "wasmUnsupported:noContextHelpOtherBrowser",
          still: "wasmUnsupported:noContextStillHelpOtherBrowser"
        },
        iphone: {
          first: "wasmUnsupported:noContextHelpWait",
          still: "wasmUnsupported:noContextStillHelpWait"
        },
        chromebook: {
          first: "wasmUnsupported:noContextHelpWait",
          still: "wasmUnsupported:noContextStillHelpWait"
        }
      },
      dU = {
        first: "wasmUnsupported:graphicsLostHelpApp",
        still: "wasmUnsupported:stillBlockedHelpApp"
      },
      HU = {
        waiting: {
          closeBrowser: {
            first: "wasmUnsupported:graphicsLostHelpReload",
            still: "wasmUnsupported:graphicsLostStillHelpReload"
          },
          iphone: {
            first: "wasmUnsupported:graphicsLostHelpReloadDevice",
            still: "wasmUnsupported:graphicsLostStillHelpReloadIphone"
          },
          chromebook: {
            first: "wasmUnsupported:graphicsLostHelpReloadDevice",
            still: "wasmUnsupported:graphicsLostStillHelpReloadChromebook"
          }
        },
        framed: {
          closeBrowser: {
            first: "wasmUnsupported:graphicsLostHelp",
            still: "wasmUnsupported:graphicsLostStillHelp"
          },
          iphone: XU.iphone,
          chromebook: XU.chromebook
        },
        last: {
          closeBrowser: {
            first: "wasmUnsupported:graphicsLostHelpTryAgain",
            still: "wasmUnsupported:graphicsLostStillHelpTryAgain"
          },
          iphone: {
            first: "wasmUnsupported:graphicsLostHelpTryAgainDevice",
            still: "wasmUnsupported:graphicsLostStillHelpTryAgainIphone"
          },
          chromebook: {
            first: "wasmUnsupported:graphicsLostHelpTryAgainDevice",
            still: "wasmUnsupported:graphicsLostStillHelpTryAgainChromebook"
          }
        }
      };

    function sU(UU, pU, aU) {
      return "noContext" === UU || "openBrowser" === pU ? XU[pU] : "app" === pU ? dU : HU[aU]["iphone" === pU || "chromebook" === pU ? pU : "closeBrowser"]
    }

    function hU(UU, pU) {
      const aU = "app" === pU;
      return "download" === UU ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === UU || "noContext" === UU || "graphicsLost" === UU ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${UU}Title`,
        help: "memory" === UU ? "wasmUnsupported:memory" + (aU ? "HelpApp" : "Help") : sU(UU, pU, "last").first,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back",
        ..."memory" !== UU && {
          noGraphics: UU
        }
      } : {
        icon: "face-dizzy",
        title: aU ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: aU ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === UU ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function DU(UU, pU) {
      return {
        ...hU(UU, pU),
        help: sU(UU, pU, "last").still
      }
    }

    function vU(UU, pU, aU) {
      let {
        stillNone: EU,
        keepsTrying: cU,
        framed: XU
      } = aU;
      const dU = sU(UU, pU, XU ? "framed" : "waiting"),
        HU = {
          ...hU(UU, pU),
          help: EU ? dU.still : dU.first
        };
      return cU ? {
        ...HU,
        note: "wasmUnsupported:keepsTrying"
      } : HU
    }

    function AU(UU, pU) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: pU ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: UU.code
        },
        discordLink: pU,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function nU(UU, pU, aU) {
      const EU = pU ? "wasmScreens:glOpenLostHelpApp" : aU ? "wasmScreens:glOpenLostHelp" : "wasmScreens:glOpenLostHelpNoDiscord";
      return {
        ...AU(UU, aU),
        help: EU
      }
    }

    function MU() {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:turnstilePageTitle",
        help: "wasmScreens:turnstilePageHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function KU(UU, pU, aU) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: aU ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: UU.reason
        },
        discordLink: null === UU.name,
        confirm: pU ? "general:reconnect" : UU.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  42841: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => sU,
      h: () => hU
    });
    var EU = aU(106),
      cU = aU(7674);
    const XU = "webgpuPipeline";

    function dU(UU) {
      return UU.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let HU = null;

    function sU() {
      if (null === HU) try {
        UU = (0, EU.getBrowserName)(), pU = (0, EU.getBrowserVersion)(), aU = (0, EU.getOperatingSystem)(), cU = (0, EU.getOperatingSystemVersion)(), HU = `${UU.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===pU?"unknown":dU(pU)}-${aU}${void 0===cU?"":`_${dU(cU)}`}`
      } catch (XU) {
        console.warn("The user agent couldn't be read for its browser code", XU), HU = "unknown"
      }
      var UU, pU, aU, cU;
      return HU
    }

    function hU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const pU = `WGPU-${sU()}`,
        EU = (UU, EU) => {
          const {
            reason: dU,
            message: HU
          } = EU, sU = String(HU);
          if ((0, cU.r)(dU, sU)) return;
          const hU = {
            pipeline: null !== UU && void 0 !== UU ? UU : "",
            reason: String(dU),
            browserMessage: sU
          };
          Promise.resolve().then((() => aU(42826))).then((UU => {
            let {
              reportCrash: aU
            } = UU;
            aU({
              kind: "coreError",
              code: pU,
              site: XU,
              fatal: !1,
              message: `${hU.pipeline} ${hU.reason}: ${hU.browserMessage}`,
              details: hU,
              error: EU
            })
          })).catch((UU => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", UU)
          }))
        },
        dU = UU.createRenderPipelineAsync;
      UU.createRenderPipelineAsync = function(UU) {
        return dU.call(this, UU).catch((pU => {
          throw EU(UU.label, pU), pU
        }))
      };
      const HU = UU.createComputePipelineAsync;
      UU.createComputePipelineAsync = function(UU) {
        return HU.call(this, UU).catch((pU => {
          throw EU(UU.label, pU), pU
        }))
      }
    }
  },
  8806: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => KU,
      D: () => XU,
      F: () => HU,
      G: () => hU,
      e: () => dU,
      h: () => cU,
      i: () => vU,
      m: () => AU,
      p: () => VU,
      t: () => sU,
      w: () => EU,
      x: () => nU,
      z: () => MU
    });
    const EU = ["public", "unlisted", "private"],
      cU = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      XU = 20,
      dU = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      HU = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      sU = ["default", "customSchematic"],
      hU = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      DU = ["survival", "peaceful", "creative"],
      vU = ["default", "flat", "twoDimensions", "skyGrid"],
      AU = ["dayNight", "fallDamage", "survivalGuns"],
      nU = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function MU(UU) {
      return DU.includes(UU)
    }

    function KU(UU) {
      return vU.includes(UU)
    }
    const VU = ["global", "perLobby", "none"]
  },
  11246: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => IU,
      d: () => ZU,
      g: () => RU,
      h: () => lU
    });
    var EU = aU(6637);
    const cU = 8,
      XU = 3,
      dU = 1,
      HU = 2,
      sU = 4,
      hU = 8,
      DU = 16,
      vU = 32,
      AU = 64,
      nU = 128,
      MU = 256,
      KU = 512,
      VU = 1024,
      bU = 2048,
      CU = 4096,
      rU = 16384,
      TU = 32768,
      fU = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", EU.i, EU.g];

    function WU(UU) {
      if (!UU) return 0;
      const pU = fU.indexOf(UU);
      if (pU <= 0) throw new Error(`"${UU}" is not a shader pack hook function`);
      return pU
    }

    function qU(UU) {
      if (0 === UU) return null;
      const pU = fU[UU];
      if (void 0 === pU) throw new Error(`${UU} is not a shader pack hook function id`);
      return pU
    }

    function lU(UU) {
      const pU = EU.d.length;
      return {
        strict: UU >= pU,
        program: EU.d[UU % pU]
      }
    }

    function RU(UU) {
      return Number(UU.strict) * EU.d.length + EU.d.indexOf(UU.program)
    }

    function FU(UU) {
      return "" === UU ? [] : UU.split(" ")
    }

    function PU(UU) {
      if (null === UU) return 0;
      if (UU === EU.i) return MU;
      if (UU === EU.g) return KU;
      throw new Error(`"${UU}" is not what bloxdSky calls`)
    }

    function IU(UU) {
      const pU = {
        variantFlags: new Uint16Array(cU),
        hooks: new Uint8Array(cU * XU),
        moduleCodes: Array(cU).fill(""),
        reads: Array(2 * cU).fill("")
      };
      for (const aU of UU) {
        const UU = RU(aU.key),
          EU = (UU, pU) => null === aU.hooks.surface || aU.reads.fragment.includes(UU) ? 0 : pU;
        pU.variantFlags[UU] = (aU.sceneDepth ? dU : 0) | (aU.movesVertices ? HU : 0) | (aU.sunShadow ? sU : 0) | (aU.airShadow ? hU : 0) | (aU.discards ? DU : 0) | EU("localPosition", vU) | EU("enchantSpeed", AU) | EU("enchantTier", nU) | PU(aU.sky) | (aU.noise ? VU : 0) | (aU.stars ? bU : 0) | (aU.fogsLast ? CU : 0) | (aU.texel ? rU : 0) | (aU.skyCells ? TU : 0), pU.hooks[UU * XU] = WU(aU.hooks.vertex), pU.hooks[UU * XU + 1] = WU(aU.hooks.surface), pU.hooks[UU * XU + 2] = WU(aU.hooks.light), pU.moduleCodes[UU] = aU.moduleCode, pU.reads[2 * UU] = aU.reads.vertex.join(" "), pU.reads[2 * UU + 1] = aU.reads.fragment.join(" ")
      }
      if (UU.some((UU => void 0 !== UU.retryModuleCode))) {
        const aU = Array(cU).fill("");
        for (const pU of UU) aU[RU(pU.key)] = pU.retryModuleCode ?? "";
        pU.moduleCodes.push(...aU)
      }
      return pU
    }

    function ZU(UU) {
      const {
        hooks: pU,
        moduleCodes: aU,
        reads: vU
      } = UU;
      return Array.from(UU.variantFlags, ((UU, AU) => {
        const nU = AU * XU,
          fU = aU[cU + AU];
        return {
          key: lU(AU),
          hooks: {
            vertex: qU(pU[nU]),
            surface: qU(pU[nU + 1]),
            light: qU(pU[nU + 2])
          },
          moduleCode: aU[AU],
          sceneDepth: 0 !== (UU & dU),
          sunShadow: 0 !== (UU & sU),
          airShadow: 0 !== (UU & hU),
          movesVertices: 0 !== (UU & HU),
          discards: 0 !== (UU & DU),
          sky: 0 !== (UU & MU) ? EU.i : 0 !== (UU & KU) ? EU.g : null,
          noise: 0 !== (UU & VU),
          stars: 0 !== (UU & bU),
          fogsLast: 0 !== (UU & CU),
          texel: 0 !== (UU & rU),
          skyCells: 0 !== (UU & TU),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(aU[AU]),
          reads: {
            vertex: FU(vU[2 * AU]),
            fragment: FU(vU[2 * AU + 1])
          },
          ...fU ? {
            retryModuleCode: fU
          } : {}
        }
      }))
    }
  },
  42968: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => sU,
      F: () => dU,
      J: () => rU,
      M: () => VU,
      Q: () => bU,
      R: () => CU,
      e: () => cU,
      i: () => EU,
      j: () => KU,
      k: () => nU,
      n: () => TU,
      p: () => DU,
      q: () => vU,
      s: () => XU,
      w: () => hU,
      y: () => HU
    });
    const EU = 3,
      cU = 0,
      XU = 1,
      dU = 2,
      HU = {
        uniform: 3,
        cM: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      sU = 10,
      hU = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      DU = {
        texture: 14,
        sampler: 15
      },
      vU = 256,
      AU = "BloxdPackInputs",
      nU = "bloxdPackInputs",
      MU = [{
        name: "seconds",
        type: "f32",
        offset: 0
      }, {
        name: "lit",
        type: "u32",
        offset: 4
      }, {
        name: "renderOffset",
        type: "vec3i",
        offset: 16
      }, {
        name: "sunDirection",
        type: "vec3f",
        offset: 32
      }, {
        name: "eyePosition",
        type: "vec3f",
        offset: 48
      }, {
        name: "shadowDirection",
        type: "vec3f",
        offset: 64
      }],
      KU = 80;

    function VU() {
      const UU = MU.map((UU => {
          let {
            name: pU,
            type: aU
          } = UU;
          return `    ${pU}: ${aU},\n`
        })).join(""),
        pU = `@group(${EU})`,
        aU = DU;
      return `struct ${AU} {\n${UU}}\n${pU} @binding(${cU}) var<uniform> ${nU}: ${AU};\n${pU} @binding(${aU.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${pU} @binding(${aU.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function bU() {
      const UU = new Uint8Array(vU * vU * 4);
      for (let pU = 0; pU < UU.length; pU++) {
        let aU = pU ^ pU >>> 16;
        aU = Math.imul(aU, 2146121005), aU ^= aU >>> 15, aU = Math.imul(aU, 2221713035), UU[pU] = (aU ^ aU >>> 16) >>> 24
      }
      return UU
    }

    function CU(UU, pU) {
      const aU = new DataView(UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, KU),
        [EU, cU, XU, dU, HU, sU] = MU;
      aU.setFloat32(EU.offset, pU.seconds, !0), aU.setUint32(cU.offset, pU.lit ? 1 : 0, !0);
      for (let hU = 0; hU < 3; hU++) aU.setInt32(XU.offset + 4 * hU, pU.renderOffset[hU], !0), aU.setFloat32(dU.offset + 4 * hU, pU.sunDirection[hU], !0), aU.setFloat32(HU.offset + 4 * hU, pU.eyePosition[hU], !0), aU.setFloat32(sU.offset + 4 * hU, pU.shadowDirection[hU], !0)
    }

    function rU(UU) {
      const pU = new Uint32Array(Math.max(1, UU.length));
      return UU.forEach(((UU, aU) => {
        let {
          id: EU,
          rotation: cU
        } = UU;
        pU[aU] = 65535 & EU | (3 & cU) << 16
      })), pU
    }
    const TU = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  43027: (UU, pU, aU) => {
    function EU(UU) {
      return UU instanceof WebAssembly.RuntimeError ? /unreachable/i.test(UU.message) ? "unreachable" : /out of bounds/i.test(UU.message) ? "out_of_bounds" : "runtime_error" : (UU instanceof RangeError || UU instanceof Error && "InternalError" === UU.name) && /call stack|recursion/i.test(UU.message) ? "stack_overflow" : "js_error"
    }
    aU.d(pU, {
      e: () => cU,
      f: () => dU,
      j: () => hU,
      l: () => HU,
      m: () => XU
    });
    const cU = /^alloc_failed (\d+) bytes$/;

    function XU(UU, pU) {
      return dU(UU, pU) ? `trap=alloc_failed ${pU} bytes` : `trap=${UU}`
    }

    function dU(UU, pU) {
      return "unreachable" === UU && pU > 0
    }

    function HU(UU, pU, aU) {
      const cU = EU(UU);
      if ("unreachable" !== cU) return {
        kind: cU,
        panic: null,
        refusedBytes: 0
      };
      const XU = pU(),
        dU = aU();
      return {
        kind: cU,
        panic: dU > 0 ? null : XU,
        refusedBytes: dU
      }
    }
    const sU = 300;

    function hU(UU) {
      return UU.replace(/\s*\n\s*/g, " / ").slice(0, sU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);