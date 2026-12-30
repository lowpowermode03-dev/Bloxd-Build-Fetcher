export const id = 152;
export const ids = [150, 152];
export const modules = {
  13942: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      g: () => rK,
      i: () => XK,
      m: () => WK,
      o: () => UK,
      r: () => sK,
      u: () => vK
    });
    var pK = iK(866),
      aK = iK(8773);

    function AK(KK) {
      return XK(KK) === pK.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function XK(KK) {
      return "object" === typeof KK && null !== KK ? KK.code : void 0
    }
    const VK = new Set([pK.e.failedConnectionArgs.code, pK.e.failedConnectionArgs2.code, pK.e.failedConnectionArgs4.code, pK.e.failedConnectionArgs5.code]);

    function rK(KK) {
      return "refused" === (null === KK || void 0 === KK ? void 0 : KK.at) && VK.has(KK.code)
    }
    let QK = 0;

    function WK() {
      return QK++, 1 === QK ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function UK(KK) {
      var wK;
      return null !== (wK = Object.keys(aK.d).find((wK => aK.d[wK] === KK))) && void 0 !== wK ? wK : null
    }

    function vK(KK) {
      return "notWhitelisted" === KK ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const sK = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  42319: (KK, wK, iK) => {
    function pK(KK) {
      return String(KK).replace(/\d/g, (KK => String.fromCharCode(97 + Number(KK))))
    }
    iK.d(wK, {
      b: () => pK
    })
  },
  42381: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK,
      h: () => XK
    });
    var pK = iK(42368);
    const aK = ["boot", "core_ready", "joined"];
    class AK {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = KK, this.frames = wK, this.onOver = iK, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = KK, this.step = iK, this.stepAtMs = KK, wK || this.show(KK), !0)
      }
      reach(KK, wK) {
        !this.open || aK.indexOf(KK) <= aK.indexOf(this.step) || (this.step = KK, this.stepAtMs = wK, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(wK - this.visibleFromMs, 0), this.visibleFromMs = wK, this.gap.restart(wK)))
      }
      pageShown(KK) {
        this.open && null === this.visibleFromMs && this.show(KK)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(KK, wK) {
        var iK, pK, aK, AK;
        const XK = this.startMs;
        if (null === XK || this.over) return null;
        const VK = null === this.visibleFromMs ? 0 : Math.max(wK - this.visibleFromMs, 0);
        if (this.visibleMs + VK < 2e3) return "hidden" !== KK ? this.done() : null !== this.visibleFromMs && (this.hide(wK), this.hides++), null;
        const rK = null === this.visibleFromMs ? null : this.gap.seen(wK),
          QK = {
            end: KK,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + VK,
            visibleMs: this.visibleMs + VK,
            waitedMs: Math.max(wK - XK, 0),
            stepWaitedMs: Math.max(wK - this.stepAtMs, 0),
            hides: this.hides,
            page: null === rK ? "" : this.gap.words(!1, wK),
            seenMs: null !== (iK = null === rK || void 0 === rK ? void 0 : rK.spanMs) && void 0 !== iK ? iK : 0,
            rafs: null !== (pK = null === rK || void 0 === rK ? void 0 : rK.rafs) && void 0 !== pK ? pK : 0,
            timers: null !== (aK = null === rK || void 0 === rK ? void 0 : rK.timers) && void 0 !== aK ? aK : 0,
            timerGapMs: null !== (AK = null === rK || void 0 === rK ? void 0 : rK.longestGapMs) && void 0 !== AK ? AK : 0
          };
        return this.done(), QK
      }
      show(KK) {
        this.visibleFromMs = KK, this.gap.restart(KK), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(KK) {
        if (null === this.visibleFromMs) return;
        const wK = Math.max(KK - this.visibleFromMs, 0);
        this.visibleMs += wK, this.stepVisibleMs += wK, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function XK(KK, wK) {
      const iK = [
        ["", `boot unshown, ${KK.step}, ended ${KK.end}`], ...wK.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...wK.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === wK.videoAd ? [] : [
          [", ", `ad:${wK.videoAd}`]
        ],
        [", ", `step visible ${(0,pK.n)(KK.stepVisibleMs)}`],
        [", ", `visible ${(0,pK.n)(KK.visibleMs)}`], ...KK.page.split(" ").filter((KK => "" !== KK)).map(((KK, wK) => [0 === wK ? ", " : " ", KK])), [", ", `waited ${(0,pK.n)(KK.waitedMs)}`], ...KK.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, pK.h)(iK)
    }
  },
  42407: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK,
      i: () => QK,
      j: () => VK,
      n: () => AK
    });
    var pK = iK(866),
      aK = iK(4197);

    function AK(KK) {
      const wK = KK.endsWith(pK.p);
      return {
        text: (wK ? KK.slice(0, -pK.p.length) : KK) || null,
        dropsCache: wK
      }
    }
    const XK = "Either your internet isn't working or this is a bug.";

    function VK(KK, wK) {
      const iK = QK(KK);
      return null !== iK.name && "" === pK.e[iK.name].text && null !== wK ? wK : iK.reason
    }
    const rK = "You were removed from the game.";

    function QK(KK) {
      var wK;
      let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const AK = null !== (wK = Object.keys(pK.e).find((wK => pK.e[wK].code === KK))) && void 0 !== wK ? wK : null;
      if (null === AK) return {
        code: KK,
        name: AK,
        reason: null !== iK && void 0 !== iK ? iK : `${XK}\nCode: ${KK}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: VK,
        canReconnect: QK = !1
      } = pK.e[AK], WK = KK === pK.e.outdatedVersion.code || KK === pK.e.loadRecaptchaError.code;
      return {
        code: KK,
        name: AK,
        reason: "" !== VK ? VK : null !== iK && void 0 !== iK ? iK : KK === pK.e.gameOrPluginKick.code ? rK : `Code: ${KK}`,
        canReconnect: QK,
        automaticallyReconnect: (0, aK.v)(KK),
        requiresRefresh: WK
      }
    }
  },
  42461: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => pK
    });
    const pK = {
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
  42297: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => jK,
      g: () => tK,
      i: () => vK,
      l: () => UK
    });
    const pK = 2e3,
      aK = "unavailable";
    let AK = () => Promise.resolve().then((() => iK(2520))),
      XK = null,
      VK = null,
      rK = QK();

    function QK() {
      let KK = () => {};
      return {
        promise: new Promise((wK => {
          KK = () => {
            wK(null)
          }
        })),
        resolve: KK
      }
    }

    function WK() {
      if (null === XK) {
        const KK = AK();
        XK = KK, KK.then((wK => {
          XK === KK && (VK = wK)
        }), (() => {
          XK === KK && (XK = null)
        }))
      }
      return XK
    }

    function UK() {
      WK().catch((() => {}))
    }

    function vK() {
      rK.resolve()
    }

    function sK(KK, wK, iK, pK) {
      if (null === KK) return {
        errorKind: wK,
        fingerprint: aK,
        dedupe: `${wK}|${pK}`
      };
      const {
        fingerprint: AK
      } = KK.clientErrorKey(wK, iK, pK);
      return {
        errorKind: wK,
        fingerprint: AK,
        dedupe: AK
      }
    }

    function jK(KK, wK, iK, pK) {
      return null === VK ? pK ? (UK(), sK(null, KK, wK, iK)) : null : sK(VK, KK, wK, iK)
    }
    async function tK(KK, wK, iK) {
      let aK;
      const AK = new Promise((KK => {
        aK = setTimeout((() => {
          KK(null)
        }), pK)
      }));
      try {
        return sK(await Promise.race([WK(), AK, rK.promise]), KK, wK, iK)
      } catch {
        return sK(null, KK, wK, iK)
      } finally {
        clearTimeout(aK)
      }
    }
  },
  42292: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      BUILT_IN_ANIMATIONS_SITE: () => Ow,
      CAMERA_DIRECTOR_SITE: () => Zw,
      CORE_ERRORS_SITE: () => Iw,
      EVENT_OVERFLOW_SITE: () => Mw,
      FIRST_VIEW_SITE: () => ew,
      GraphicsLostError: () => ip,
      HIDDEN_KILL_RETRY_WORDS: () => Xa,
      HIDDEN_RESTORE_FALLBACK_WORDS: () => Aa,
      JOIN_SITE: () => Hw,
      LEAVE_SITE: () => hw,
      MAIN_THREAD_SITE: () => ow,
      MODEL_FEED_SITE: () => Nw,
      MODEL_POOL_SITE: () => bw,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => Sw,
      NON_FATAL_REPORTS_PER_SESSION: () => si,
      PIXEL_N_CHANGE_MEASUREMENT: () => Gp,
      PREVIEW_ANIMATIONS_SITE: () => Jw,
      QUALITY_STEPS_SITE: () => xw,
      RENDER_RELOAD_SITE: () => Dw,
      REQUEST_DEVICE_SITE: () => Fw,
      TEXTURE_NAMES_SITE: () => Cw,
      TEXTURE_PACK_FEED_SITE: () => dw,
      TEXTURE_PACK_SWAP_SITE: () => fw,
      TurnstilePageError: () => cp,
      WASM_LOAD_SITE: () => Lw,
      countGlOpenBack: () => vp,
      countRenderLost: () => Wa,
      crashError: () => Yi,
      crashReportsSettled: () => Fi,
      deviceLossFields: () => Ti,
      deviceLossWords: () => aa,
      flushCrashReports: () => ei,
      joinFailureCode: () => Pp,
      loadRecoveryCode: () => Vp,
      lokiTransport: () => Gw,
      modelFailureCode: () => hp,
      noteGlOpenFailure: () => Up,
      readTrap: () => ki,
      renderLoss: () => Qa,
      renderReloadMessage: () => Va,
      reportBootUnshown: () => mp,
      reportCameraDirectorFault: () => Bp,
      reportCoreErrors: () => yi,
      reportCrash: () => qi,
      reportDataLoadFailure: () => Ra,
      reportDisconnect: () => Lp,
      reportDroppedRequiredLimits: () => Qp,
      reportEventOverflow: () => Op,
      reportFirstViewNoTerrain: () => zp,
      reportFirstViewUnshown: () => Sp,
      reportGlOpenReload: () => Wp,
      reportLightFault: () => Fp,
      reportLoadRecovery: () => rp,
      reportLoadReload: () => tp,
      reportMainStall: () => Tp,
      reportMemoryShed: () => xp,
      reportModelFailure: () => Np,
      reportModelPoolFailure: () => bp,
      reportModelsModuleRetry: () => Cp,
      reportNoBackendRetry: () => Ap,
      reportNoGraphicsScreen: () => Ni,
      reportPageJoinFailure: () => qp,
      reportPixelNChange: () => Ep,
      reportQualityStepsThrew: () => kp,
      reportReconnectGaveUp: () => Hp,
      reportRenderRecovery: () => Hi,
      reportRenderReload: () => sa,
      reportReplayFault: () => np,
      reportStaleBuildReload: () => Pa,
      reportStoppedCore: () => ni,
      reportTerrainTextureFailure: () => ja,
      reportTexturePackFeedLoadFailure: () => Jp,
      reportTexturePackKeptOut: () => Mp,
      reportUnstreamedCoreLoad: () => Rp,
      reportUnusedSeat: () => Ip,
      reportWorkerLost: () => dp,
      reportWorkerStartTimeout: () => lp,
      reportWorldgenGaveUp: () => Zp,
      reportWorldgenLoadFailure: () => Dp,
      reportWorldgenWorkerLost: () => fp,
      reportWorldgenWorkerTrapped: () => op,
      resetCrashReports: () => Zi,
      sendOffGameLoss: () => Di,
      setCrashAdPreload: () => Ai,
      setCrashBackend: () => ai,
      setCrashCoreRecycles: () => Xi,
      setCrashScreen: () => Bw,
      setCrashTransport: () => lw,
      showCrash: () => li,
      showJoinFailure: () => Yp,
      showUnsupported: () => pp,
      unknownSkyWords: () => xi,
      unsupportedCrashScreen: () => ap,
      warmCrashCounts: () => Ii
    });
    var pK = iK(140),
      aK = iK(110),
      AK = iK(1787),
      XK = iK(1616),
      VK = iK(1625),
      rK = iK(2541),
      QK = iK(905),
      WK = iK(7647),
      UK = iK(2534),
      vK = iK(7375),
      sK = iK(42297),
      jK = iK(1208);
    const tK = "wasm client fatal panic",
      RK = 120,
      cK = 160,
      PK = new RegExp(`^(?:${["called `Option::unwrap\\(\\)` on a `None` value","index out of bounds: the len is \\d+ but the index is \\d+","range (?:start|end) index \\d+ out of range for slice of length \\d+","slice index starts at \\d+ but ends at \\d+","attempt to (?:add|subtract|multiply|divide|negate|shift left|shift right|calculate the remainder)[a-z ]*","(?:RefCell )?already (?:mutably )?borrowed","internal error: entered unreachable code","not (?:yet )?implemented","capacity overflow","explicit panic"].join("|")})`),
      uK = /^(called `Result::unwrap\(\)` on an `Err` value|a WebGPU call failed): JsValue\((.*)/,
      YK = /^\w{1,40}: (?:GPU\w+\.\w+: [A-Za-z ]+|Failed to execute '\w+' on 'GPU\w+')/,
      qK = /^TypeError: (?:(?:null|undefined) is not an object \(evaluating '[\w$.()[\], ]{1,80}'\)|Cannot read properties of (?:null|undefined) \(reading '\w{1,40}'\))/;

    function gK(KK) {
      var wK, iK, pK, aK, AK, XK;
      const [, VK, rK] = null !== (wK = uK.exec(KK)) && void 0 !== wK ? wK : [];
      var QK;
      if (void 0 === rK) return null === (QK = PK.exec(KK)) || void 0 === QK ? void 0 : QK[0];
      const WK = "a WebGPU call failed" === VK ? null === (iK = /^\w{1,40}(?=:)/.exec(rK)) || void 0 === iK ? void 0 : iK[0] : void 0;
      return null !== (pK = null !== (aK = null === (AK = YK.exec(rK)) || void 0 === AK ? void 0 : AK[0]) && void 0 !== aK ? aK : null === (XK = qK.exec(rK)) || void 0 === XK ? void 0 : XK[0]) && void 0 !== pK ? pK : WK && `${WK}: withheld`
    }

    function IK(KK) {
      var wK, iK;
      const [, pK, aK] = null !== (wK = /^panicked at (\S+?:\d+:\d+):?\s*(.*)/.exec(KK)) && void 0 !== wK ? wK : [];
      return void 0 === pK || void 0 === aK ? {
        at: "unknown",
        words: "withheld"
      } : {
        at: pK.slice(-RK),
        words: (null !== (iK = gK(aK)) && void 0 !== iK ? iK : "withheld").slice(0, cK)
      }
    }
    let LK = !1;
    var HK = iK(8638),
      hK = iK(42303),
      NK = iK(42319),
      bK = iK(42327),
      CK = iK(4197);
    var DK = iK(7557),
      JK = iK(775),
      MK = iK(96),
      OK = iK(746),
      dK = iK(4201),
      fK = iK(10413),
      eK = iK(1116),
      oK = iK(1193),
      FK = iK(42334),
      ZK = iK(42368),
      xK = iK(42381),
      yK = iK(6901),
      zK = iK(42387),
      SK = iK(42392),
      mK = iK(8645);
    const TK = new Map([
        [mK.A.SetCamDir, "set_cam_dir"],
        [mK.A.SetCameraZoom, "set_camera_zoom"],
        [mK.A.PlayerZoom, "player_zoom_option"],
        [mK.A.ForcedDirection, "forced_camera_direction_option"],
        [448, "third_person_for"],
        [mK.A.ScriptedPose, "scripted_pose"],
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
      GK = new Map([
        [mK.D.Length, "length"],
        [mK.D.NotFinite, "not_finite"],
        [mK.D.ZeroDirection, "zero_direction"],
        [mK.D.OutOfRange, "out_of_range"],
        [mK.D.UnknownKind, "unknown_kind"]
      ]);

    function EK(KK, wK) {
      var iK, pK;
      if (KK !== HK.S.CameraCmdBad) return;
      const aK = 65535 & wK,
        AK = wK >>> 16;
      return {
        lastErrorDetail: `${null!==(iK=TK.get(aK))&&void 0!==iK?iK:`cmd_${aK}`}:${null!==(pK=GK.get(AK))&&void 0!==pK?pK:`kind_${AK}`}`
      }
    }
    var kK = iK(42395),
      lK = iK(42398),
      nK = iK(42279),
      BK = iK(4146),
      Kw = iK(4155),
      ww = iK(42437);
    const iw = 99999,
      pw = 999999,
      aw = 9999999,
      Aw = 999999999;

    function Xw(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iw;
      return null === KK || void 0 === KK ? "none" : String(Math.min(wK, Math.max(0, Math.round(KK))))
    }
    var Vw = iK(42377),
      rw = iK(42459),
      Qw = iK(42463);
    const Ww = 250,
      Uw = 16;

    function vw(KK, wK) {
      const iK = performance.now(),
        pK = (KK, wK) => performance.now() - iK < Ww ? function(KK, wK) {
          let iK = null;
          try {
            const pK = document.createElement("canvas");
            if (pK.width = Uw, pK.height = Uw, iK = pK.getContext(KK, wK), null === iK) return "none";
            if (iK.isContextLost()) return "lost";
            iK.clearColor(1, 0, 1, 1), iK.clear(iK.COLOR_BUFFER_BIT);
            const aK = new Uint8Array(4);
            return iK.readPixels(0, 0, 1, 1, iK.RGBA, iK.UNSIGNED_BYTE, aK), iK.isContextLost() ? "lost" : "255,0,255,255" === aK.join() ? "alive" : "wrong"
          } catch {
            return "threw"
          } finally {
            try {
              var pK, aK;
              null === (pK = iK) || void 0 === pK || null === (aK = pK.getExtension("WEBGL_lose_context")) || void 0 === aK || aK.loseContext()
            } catch {}
          }
        }(KK, wK) : "skipped";
      return {
        game: pK(KK, {
          alpha: !0,
          premultipliedAlpha: !0,
          antialias: wK,
          depth: !0,
          stencil: !1,
          preserveDrawingBuffer: !1,
          powerPreference: OK.b
        }),
        plain: pK("webgl2", {
          antialias: !1
        }),
        webgl1: pK("webgl", {
          antialias: !1
        })
      }
    }
    var sw = iK(42467),
      jw = iK(42226),
      tw = iK(42469),
      Rw = iK(6870),
      Pw = iK(42475),
      uw = iK(42220),
      Yw = iK(42030),
      qw = iK(42481);
    const gw = "[bloxd-wasm-client]",
      Iw = "coreErrors",
      Lw = "wasmLoad",
      Hw = "join",
      hw = "leave",
      Nw = "modelFeed",
      bw = "modelWorkerPool",
      Cw = "textureNames",
      Dw = "renderReload",
      Jw = "previewAnimations",
      Mw = "eventOverflow",
      Ow = "builtInAnimations",
      dw = "texturePackFeed",
      fw = "texturePackSwap",
      ew = "firstView",
      ow = "mainThread",
      Fw = "requestDevice",
      Zw = "cameraDirector",
      xw = "qualitySteps",
      yw = 300,
      zw = 64,
      Sw = 8;
    let mw = 0;
    const Tw = new Set,
      Gw = (KK, wK) => {
        const iK = Vi[KK.kind],
          pK = {
            backend: Ki,
            adPreload: wi,
            coreRecycles: ii
          };
        if (null === iK) return void Ew(KK, wK, pK, null);
        const aK = (0, sK.e)(iK, KK.message, KK.code, KK.fatal);
        null === aK ? fi("Loki", (async () => {
          Ew(KK, wK, pK, await (0, sK.g)(iK, KK.message, KK.code))
        })) : Ew(KK, wK, pK, aK)
      };

    function Ew(KK, wK, iK, pK) {
      let {
        backend: aK,
        adPreload: AK,
        coreRecycles: XK
      } = iK;
      const {
        kind: rK,
        code: QK,
        site: WK,
        fatal: vK,
        details: sK
      } = KK;
      if (!vK)
        if (null === pK || (0, UK.e)(pK.errorKind) || Tw.has(pK.dedupe)) {
          if (mw >= Sw) return;
          mw++
        } else Tw.add(pK.dedupe);
      const jK = {
        ...sK,
        kind: rK,
        code: QK,
        site: WK,
        fatal: String(vK),
        backend: aK
      };
      AK && (jK.adPreload = "true"), XK > 0 && (jK.coreRecycles = String(XK)), null !== pK && (jK.errorKind = pK.errorKind, jK.fingerprint = pK.fingerprint), wK instanceof Error && "string" === typeof wK.stack && (jK.causeStack = wK.stack.slice(0, 2e3)), (0, VK.Zq)(Yi(KK, wK), jK)
    }
    let kw = Gw;

    function lw(KK) {
      const wK = kw;
      return kw = KK, wK
    }
    let nw = () => {};

    function Bw(KK) {
      const wK = nw;
      return nw = KK, wK
    }
    let Ki = "unpicked",
      wi = !1,
      ii = 0;

    function ai(KK) {
      Ki = KK
    }

    function Ai(KK) {
      wi = KK
    }

    function Xi(KK) {
      ii = KK
    }
    const Vi = {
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
        staleBuild: "wasm_load",
        disconnect: "disconnect",
        linkCensus: "wasm_load",
        linksReadAfterView: "wasm_load",
        pixelNChange: "wasm_load",
        glOpenMeasure: "wasm_load"
      },
      ri = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      Qi = new Set(["unstreamedLoad", "glOpenMeasure"]),
      Wi = new Set(["linkCensus", "linksReadAfterView", "pixelNChange", "glOpenMeasure"]);

    function Ui(KK) {
      return Wi.has(KK) || Qi.has(KK)
    }
    let vi = !1;
    const si = 20,
      ji = new Map;
    let ti = 0,
      Ri = 0;
    const ci = new Set;
    let Pi = null;
    const ui = new Set;

    function Yi(KK, wK) {
      const iK = Object.assign(new Error(`${KK.code}: ${KK.message}`), {
        name: "WasmClientCrash",
        cause: null !== wK && void 0 !== wK ? wK : void 0
      });
      return wK instanceof Error && wK.stack && (iK.stack = wK.stack), iK
    }

    function qi(KK) {
      var wK, pK;
      const {
        kind: aK,
        code: AK,
        site: XK,
        fatal: VK,
        message: QK,
        error: WK
      } = KK, UK = !1 !== KK.toTransport && !Qi.has(aK), vK = !VK && UK && !Wi.has(aK), sK = {
        kind: aK,
        code: AK,
        site: XK,
        fatal: VK,
        message: QK,
        details: null !== (wK = KK.details) && void 0 !== wK ? wK : {}
      };
      void 0 !== KK.countContext && (sK.countContext = KK.countContext);
      const jK = `${AK}@${XK}${void 0===KK.instance?"":`#${KK.instance}`}${VK?"!":""}`,
        tK = (null !== (pK = ji.get(jK)) && void 0 !== pK ? pK : 0) + 1;
      if (ji.set(jK, tK), 1 === tK && (Ui(aK) || di((() => {
          const wK = KK.countAs;
          void 0 === wK || ci.has(wK.errorKind) ? (0, rK.l)(aK, AK, QK) : (0, rK.i)(wK.errorKind, wK.code, `${wK.error.name}: ${wK.error.message}`)
        }))), void 0 !== KK.countAs && 1 === tK && Li(KK.countAs), tK > 1 ? 0 === (tK & tK - 1) && di((() => {
          console.warn(`${gw} ${AK} at ${XK} reported ${tK} times`)
        })) : vK && ti >= si ? di((() => {
          console.warn(`${gw} ${aK} ${AK} at ${XK}: ${QK} (not sent: the session's ${si} went)`, sK.details, null !== WK && void 0 !== WK ? WK : "")
        })) : (vK && ti++, function(KK, wK, pK, aK) {
          var AK, XK;
          const {
            kind: VK,
            code: QK,
            site: WK,
            fatal: UK,
            message: vK,
            details: sK
          } = KK;
          di((() => {
            (UK ? console.error : console.warn)(`${gw} ${VK} ${QK} at ${WK}: ${vK}`, sK, null !== wK && void 0 !== wK ? wK : "")
          }));
          const jK = ri[VK],
            tK = null !== (AK = null !== (XK = Vi[VK]) && void 0 !== XK ? XK : jK) && void 0 !== AK ? AK : null;
          aK || null === tK || gi((async () => {
            const {
              reportCappedWasmFailure: wK,
              reportUncappedWasmFailure: pK,
              reportWasmFailure: aK
            } = await iK.e(304).then((() => iK(42018))), AK = Wi.has(VK) ? pK : void 0 === jK ? aK : wK, XK = function(KK) {
              let {
                kind: wK,
                site: iK,
                fatal: pK,
                details: aK,
                countContext: AK
              } = KK;
              if ("crash" !== wK) return AK;
              return {
                ...aK,
                site: iK,
                fatal: String(pK)
              }
            }(KK), WK = () => {
              void 0 === XK ? AK(tK, vK, QK) : AK(tK, vK, QK, XK)
            };
            Ui(VK) ? (0, rK.d)(WK) : WK()
          }));
          pK && di((() => {
            kw(KK, wK)
          }))
        }(sK, WK, UK, void 0 !== KK.countAs)), VK) {
        var RK;
        const wK = null !== (RK = KK.screen) && void 0 !== RK ? RK : {
          text: (0, tw.f)(sK, !0),
          reload: !0,
          stillBlocked: null
        };
        di((() => {
          nw(wK)
        }))
      }
      return sK
    }

    function gi(KK) {
      fi("counts", (async () => {
        null !== (0, oK.v)() && (await KK(), vi = !0)
      }))
    }

    function Ii() {
      iK.e(304).then((() => iK(42018))).catch((KK => {
        console.warn(`${gw} the counts' module didn't load ahead`, KK)
      }))
    }

    function Li(KK) {
      ci.has(KK.errorKind) || (ci.add(KK.errorKind), gi((async () => {
        const {
          reportClientError: wK
        } = await Promise.resolve().then((() => iK(2512)));
        wK(KK.errorKind, KK.error, KK.code, !0, void 0, KK.fields)
      })))
    }

    function Hi(KK, wK) {
      fi("render_lost", (async () => {
        const [{
          reportClientError: pK
        }, {
          CAPPED_COUNTS_VISIT_CAP: aK
        }] = await Promise.all([Promise.resolve().then((() => iK(2512))), iK.e(304).then((() => iK(42018)))]);
        pK("render_lost", wK, KK, !0, aK)
      }))
    }

    function Ni(KK, wK) {
      const {
        noGraphics: pK
      } = KK;
      if (void 0 === pK) return;
      const aK = null !== Pi;
      Pi = Mi(KK), aK || gi((async () => {
        const {
          reportAnalyticsClick: KK
        } = await Promise.resolve().then((() => iK(2004)));
        KK({
          id: "play.no_graphics_screen",
          value: `${pK}:${(0,MK.isMobileApp)()?"app":"web"}:${wK}`
        })
      }))
    }
    const bi = 10;
    let Ci = [];

    function Di(KK) {
      fi("counts", (async () => {
        if (null === (0, oK.v)()) {
          if (0 === Ci.length) {
            const KK = (0, oK.u)((() => {
              KK();
              const wK = Ci;
              Ci = [], fi("counts", (() => Ji(wK)))
            }))
          }
          Ci.length < bi && Ci.push({
            ...KK,
            idle: !0
          })
        } else await Ji([KK])
      }))
    }
    async function Ji(KK) {
      const {
        reportOffGameLoss: wK
      } = await iK.e(357).then((() => iK(45781)));
      for (const iK of KK) wK(iK);
      vi = !0
    }

    function Mi(KK) {
      let {
        noGraphics: wK,
        help: iK
      } = KK;
      return void 0 === wK ? null : `${wK}:${iK.slice(iK.indexOf(":")+1)}`
    }

    function Oi(KK, wK) {
      return null === wK ? KK : {
        ...KK,
        noGlScreen: wK
      }
    }

    function di(KK) {
      try {
        KK()
      } catch (wK) {
        try {
          console.warn(`${gw} could not send a report`, wK)
        } catch {}
      }
    }

    function fi(KK, wK) {
      try {
        const iK = wK().catch((wK => {
          console.warn(`${gw} could not send the report to ${KK}`, wK)
        })).finally((() => {
          ui.delete(iK)
        }));
        ui.add(iK)
      } catch (iK) {
        console.warn(`${gw} could not send the report to ${KK}`, iK)
      }
    }
    async function ei(KK) {
      let wK;
      (0, sK.i)();
      const iK = new Promise((iK => {
        wK = setTimeout(iK, KK)
      }));
      await Promise.race([oi(), iK]), clearTimeout(wK)
    }
    async function oi() {
      if (await Promise.allSettled([...ui]), vi) try {
        const {
          flushClientAnalyticsEvents: KK
        } = await Promise.resolve().then((() => iK(2014)));
        await KK()
      } catch (KK) {
        console.warn(`${gw} could not send the counts`, KK)
      }
    }
    async function Fi() {
      for (; ui.size > 0;) await Promise.allSettled([...ui])
    }

    function Zi() {
      ji.clear(), Pi = null, ti = 0, vi = !1, mw = 0, Tw.clear(), Ri = 0, ci.clear(), Ci = [], LK = !1, (0, hK.P)()
    }

    function xi(KK) {
      const wK = "object" === typeof KK && null !== KK ? KK.type : KK;
      return "string" !== typeof wK ? "sky not named" : `sky ${JSON.stringify(Array.from(wK).slice(0,zw).join(""))}`
    }

    function yi(KK, wK, iK, pK, aK, AK) {
      Ri += wK;
      for (const {
          code: UK,
          detail: vK
        }
        of KK) {
        var VK, rK, QK;
        const KK = (0, HK.ze)(UK),
          wK = (0, hK.r)(UK, vK),
          sK = wK || (0, hK.m)(UK, vK),
          jK = (0, hK.C)(UK, vK),
          tK = wK ? "CORE-RenderPreviewLinkPending" : sK ? "CORE-RenderLinkPending" : null !== jK ? (0, hK.z)(jK) : `CORE-${KK}`,
          RK = (0, hK.k)(UK, vK),
          cK = null === pK || void 0 === pK ? void 0 : pK(UK, vK),
          PK = void 0 !== (null === RK || void 0 === RK ? void 0 : RK.gpuDetails),
          uK = PK ? null === (VK = (0, OK.p)()) || void 0 === VK ? void 0 : VK.renderer : void 0,
          YK = PK ? ` ${(0,hK.H)()}` : "",
          qK = Array.from([uK && `gpu ${(0,NK.b)(uK)}`, cK].filter(Boolean).join("; ")).slice(0, yw).join(""),
          gK = `core error ${KK}${null!==(rK=null===RK||void 0===RK?void 0:RK.words)&&void 0!==rK?rK:""}${YK}${qK?`: ${qK}`:""}`,
          IK = UK === HK.S.RenderDeviceLost ? AK : void 0,
          LK = (0, SK.g)(UK, vK),
          CK = EK(UK, vK),
          DK = IK ? Si({
            ...IK
          }) : null !== LK && void 0 !== LK ? LK : CK,
          JK = {
            errorCode: String(UK),
            detail: String(vK),
            droppedBefore: String(Ri),
            wasmBuild: iK.wasm,
            clientVersion: iK.client,
            ...null === RK || void 0 === RK ? void 0 : RK.gpuDetails,
            ...Ti(UK, vK),
            ...IK,
            ...LK,
            ...CK
          };
        if ((0, hK.v)(UK, vK) && (0, WK.k)(), (0, hK.s)(UK, vK)) {
          const KK = (0, hK.W)(UK, vK, hK.e);
          null !== KK && (0, WK.e)(KK);
          const wK = (0, hK.W)(UK, vK, hK.h);
          null !== wK && (0, WK.g)(wK), di((() => {
            console.info(`${gw} coreError ${tK}: ${gK} (not sent: a session's underwater twins note, no failure)`, JK);
            const KK = (0, hK.Z)(UK, vK);
            null !== KK && (0, XK.U)({
              path: KK,
              atMs: performance.now()
            })
          }))
        } else null !== RK && (0, hK.N)(RK) ? di((() => {
          console.warn(`${gw} coreError ${tK}: ${gK} (not sent: the session's render warnings of its kind went)`, JK)
        })) : mi(UK) ? di((() => {
          console.warn(`${gw} coreError ${tK}: ${gK} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, JK)
        })) : qi({
          kind: sK || "recovered" === jK ? "recovered" : Ei(UK, vK),
          code: tK,
          site: Iw,
          fatal: !1,
          message: gK,
          details: JK,
          instance: UK === HK.S.PresentationStateFull ? (0, bK.b)(vK) : null !== (QK = null === RK || void 0 === RK ? void 0 : RK.instance) && void 0 !== QK ? QK : Gi(UK, vK, aK),
          countContext: null !== RK && void 0 !== RK && RK.countContext ? zi(RK.countContext, cK) : DK
        })
      }
    }

    function zi(KK, wK) {
      const iK = {
          ...KK
        },
        pK = "link_read" === KK.twinsCall ? (0, hK.T)(wK) : null;
      return null !== pK && (iK.twinsProgram = pK), Si(iK)
    }

    function Si(KK) {
      const wK = (0, QK.d)();
      return null !== wK && (KK.gpuFamily = wK), KK
    }

    function mi(KK) {
      if (KK !== HK.S.AudioUnknownSound && KK !== HK.S.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: wK,
        lobbyName: iK
      } = (0, AK.b)();
      return null !== wK && (!!(0, pK.l)(wK) || KK === HK.S.AudioUnknownSound && (0, aK.i)(wK, iK))
    }

    function Ti(KK, wK) {
      if (KK !== HK.S.RenderDeviceLost) return;
      const iK = wK >>> HK.$.LINKS_IN_FLIGHT_SHIFT & HK.$.LINKS_IN_FLIGHT_MAX,
        pK = wK >>> HK.$.OLDEST_LINK_SHIFT & HK.$.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(iK),
        oldestLinkMs: String(pK * HK.$.OLDEST_LINK_UNIT_MS)
      }
    }

    function Gi(KK, wK, iK) {
      if (KK === HK.S.RenderDeviceLost) return null !== iK && void 0 !== iK ? iK : 0 !== (wK & HK.$.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function Ei(KK, wK) {
      return KK === HK.S.JobsHeapGaveUp ? "meshHeap" : (0, hK.q)(KK, wK) ? "linksReadAfterView" : (0, hK.l)(KK, wK) ? "linkCensus" : "coreError"
    }

    function ki(KK) {
      return (0, Pw.h)(KK instanceof uw.b ? KK.trap : KK, BK.z, BK.U)
    }

    function li(KK, wK, iK) {
      return Kp(KK, wK, iK, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function ni(KK, wK, iK) {
      return Kp(KK, wK, iK, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function Bi(KK) {
      let {
        kind: wK,
        panic: iK,
        refusedBytes: pK
      } = KK;
      const aK = {
        trapKind: wK
      };
      return null !== iK && (aK.panic = (0, Pw.g)(iK)), pK > 0 && (aK.refusedAllocation = String(pK)), aK
    }

    function Kp(KK, wK, iK, pK, aK) {
      let {
        memoryDetails: AK = {},
        memoryStep: XK
      } = pK;
      const {
        code: rK,
        details: QK,
        message: WK
      } = (0, FK.K)(KK, wK), UK = [];
      if (Object.assign(QK, (0, Yw.e)(KK.error)), null !== iK) {
        Object.assign(QK, Bi(iK)), UK.push((0, Pw.l)(iK.kind, iK.refusedBytes));
        const {
          panic: KK
        } = iK;
        aK && null !== KK && di((() => {
          ! function(KK, wK) {
            let {
              code: iK,
              backend: pK,
              clientVersion: aK
            } = wK;
            LK || (LK = !0, (0, VK.logClientLineFromEveryPage)(tK, {
              ...(0, jK.e)(),
              ...IK(KK),
              code: iK,
              backend: pK,
              clientVersion: aK
            }))
          }(KK, {
            code: rK,
            backend: Ki,
            clientVersion: wK.client
          })
        }))
      }
      void 0 !== XK && UK.push(`memory=${XK}`);
      const vK = KK.error instanceof ip;
      return qi({
        kind: "crash",
        code: rK,
        site: KK.site,
        fatal: aK,
        message: [...UK, WK].join("; "),
        details: {
          ...QK,
          ...AK,
          ...void 0 === XK ? {} : {
            memoryStep: XK
          }
        },
        error: KK.error,
        screen: vK ? ap("graphicsLost") : void 0 !== XK ? ap("memory") : wp(KK.error, rK)
      })
    }

    function wp(KK, wK) {
      if (!(KK instanceof uw.b) && (0, jw.h)(KK) && (0, MK.isMobileAndIOS)() && !(0, JK.isDiscordClient)()) return {
        text: (0, tw.j)({
          code: wK
        }, (0, MK.isMobileApp)(), MK.featureFlags.useDiscord),
        reload: !0,
        stillBlocked: null
      }
    }
    class ip extends Error {}

    function pp(KK, wK, iK) {
      var pK;
      let {
        details: aK = {},
        stillNone: AK = !1,
        facts: XK
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const VK = ap(KK, AK);
      return qi({
        kind: "unsupported",
        code: wK,
        site: Lw,
        fatal: !0,
        message: iK,
        details: {
          ...aK,
          cause: KK,
          status: wK
        },
        screen: VK,
        countContext: XK && Oi(XK, null !== (pK = Mi(VK.text)) && void 0 !== pK ? pK : Pi)
      })
    }

    function ap(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const iK = (0, sw.e)(),
        pK = (0, tw.y)(KK, iK),
        aK = "noContext" === KK || "graphicsLost" === KK ? (0, tw.q)(KK, iK) : null;
      return {
        text: wK && "noContext" === KK ? (0, tw.q)(KK, iK) : pK,
        reload: "general:tryAgain" === pK.confirm,
        stillBlocked: aK
      }
    }

    function Ap(KK, wK, iK, pK, aK) {
      return qi({
        kind: "recovered",
        code: "reprobed" === KK ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: Lw,
        fatal: !1,
        message: iK,
        details: {
          ...pK,
          decline: wK,
          step: KK
        },
        countContext: Oi(aK, Pi)
      })
    }
    const Xp = 9;

    function Vp(KK) {
      const wK = "recovered" === KK.outcome ? "recovered" : "gave_up",
        iK = "load" === KK.step ? `wasm_load_${wK}${KK.oom?"_oom":""}` : `no_context_${wK}`;
      return "recovered" === KK.outcome ? `${iK}_t${Math.min(KK.tries,Xp)}` : "load" === KK.step ? `${iK}_${KK.stage}` : iK
    }

    function rp(KK) {
      const {
        step: wK,
        outcome: iK,
        tries: pK,
        detail: aK,
        details: AK = {}
      } = KK, XK = "load" === KK.step ? {
        stage: KK.stage,
        ...KK.oom ? {
          oom: "true"
        } : {}
      } : {};
      return qi({
        kind: "recovered",
        code: Vp(KK),
        site: Lw,
        fatal: !1,
        message: aK,
        details: {
          ...AK,
          step: wK,
          outcome: iK,
          tries: String(pK),
          ...XK
        },
        countContext: "noContext" === KK.step ? Oi(KK.facts, Pi) : void 0
      })
    }

    function Qp(KK) {
      return qi({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: Fw,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: KK.join(",")
        }
      })
    }

    function Wp(KK) {
      return qi({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: Lw,
        fatal: !1,
        message: KK
      })
    }

    function Up(KK, wK) {
      if ((0, Qw.b)((0, oK.v)())) {
        const {
          game: iK,
          plain: pK,
          webgl1: aK
        } = vw(KK, wK);
        sp("gl_open_probe", `${"webgl"===KK?"first version ":""}game options ${iK}, plain ${pK}, first version ${aK}`)
      }
    }

    function vp() {
      const KK = (0, Qw.h)((0, oK.v)());
      null !== KK && sp("gl_open_back", `${KK.how}, ${KK.after}`)
    }

    function sp(KK, wK) {
      qi({
        kind: "glOpenMeasure",
        code: KK,
        site: Lw,
        fatal: !1,
        message: wK
      })
    }
    const jp = "reload=wasm";

    function tp(KK, wK, iK) {
      return qi({
        kind: "unsupported",
        code: wK,
        site: Lw,
        fatal: !1,
        message: [jp, iK].join("; "),
        details: {
          cause: KK,
          status: wK,
          fallback: "wasmReload"
        }
      })
    }

    function Rp() {
      const {
        code: KK,
        message: wK
      } = Rw.d;
      return qi({
        kind: "unstreamedLoad",
        code: KK,
        site: Lw,
        fatal: !1,
        message: wK
      })
    }
    class cp extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function Pp(KK) {
      return KK instanceof kK.r ? 0 === KK.code ? "JOIN-matchmake" : `JOIN-${KK.code}` : KK instanceof kK.e ? 0 === KK.code ? `JOIN-${KK.stage}` : `JOIN-${KK.stage}-${KK.code}` : KK instanceof zK.d ? "JOIN-gameCode" : KK instanceof cp ? "JOIN-turnstilePage" : KK instanceof kK.E ? "JOIN-trafficCheck" : KK instanceof fK.c ? "JOIN-timeout" : "JOIN-network"
    }

    function Yp(KK, wK) {
      const iK = (0, Yw.k)(KK),
        pK = {
          wasmBuild: wK.wasm,
          clientVersion: wK.client
        },
        aK = KK instanceof cp ? {
          text: (0, tw.t)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        AK = (0, lK.f)(KK),
        XK = "expected" !== AK;
      return qi({
        kind: "join",
        code: Pp(KK),
        site: Hw,
        fatal: !0,
        message: iK,
        details: pK,
        error: KK,
        screen: aK,
        toTransport: XK,
        instance: AK
      })
    }

    function qp(KK, wK, iK) {
      var pK;
      const aK = (0, lK.f)(KK),
        AK = {
          cause: (KK instanceof kK.e || KK instanceof kK.r) && null !== (pK = KK.serverText) && void 0 !== pK ? pK : "",
          sinceJoinStart: (0, dK.c)(iK.sinceJoinStartMs),
          game: iK.game,
          ...(0, dK.g)(),
          wasmBuild: wK.wasm,
          clientVersion: wK.client
        };
      return qi({
        kind: "pageJoin",
        code: Pp(KK),
        site: Hw,
        fatal: !1,
        message: (0, Yw.k)(KK),
        details: AK,
        error: KK,
        toTransport: "unrecognised" === aK,
        instance: aK
      })
    }
    const gp = {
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

    function Ip(KK, wK) {
      let {
        unused: iK,
        answered: pK,
        gI: aK
      } = KK;
      const {
        code: AK,
        message: XK
      } = gp[iK], VK = {
        unused: iK,
        answered: String(pK),
        gI: String(aK),
        wasmBuild: wK.wasm,
        clientVersion: wK.client
      };
      return qi({
        kind: "seat",
        code: AK,
        site: Hw,
        fatal: !1,
        message: XK,
        details: VK
      })
    }

    function Lp(KK, wK, iK) {
      var pK;
      let aK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (pK = KK.name) && void 0 !== pK ? pK : String(KK.code);
      const AK = {
          closeCode: String(KK.code),
          recognised: String(null !== KK.name),
          closeReason: iK.closeReason,
          sinceJoined: (0, dK.c)(iK.sinceJoinedMs),
          game: iK.game,
          ...(0, dK.g)(),
          wasmBuild: wK.wasm,
          clientVersion: wK.client
        },
        XK = null === KK.name && !(0, dK.d)(KK.code);
      return qi({
        kind: "disconnect",
        code: aK,
        site: hw,
        fatal: !1,
        message: "Left room",
        details: AK,
        toTransport: XK
      })
    }

    function Hp(KK, wK) {
      const iK = {
        ...(0, CK.D)(KK),
        wasmBuild: wK.wasm,
        clientVersion: wK.client
      };
      return qi({
        kind: "disconnect",
        code: `reconnect-${(0,CK.z)(KK)}`,
        site: Hw,
        fatal: !1,
        message: "Reconnect failed",
        details: iK
      })
    }

    function hp(KK) {
      return KK.error instanceof Kw.d ? `MODEL-${KK.error.status}` : KK.error instanceof ww.h ? "MODEL-ring" : "MODEL-network"
    }

    function Np(KK, wK) {
      const iK = hp(KK),
        pK = `model file ${KK.file} ${KK.startup?"(startup) ":""}could not load`,
        aK = {
          file: String(KK.file),
          url: KK.url,
          wasmBuild: wK.wasm,
          clientVersion: wK.client
        };
      return qi({
        kind: KK.startup ? "model" : "modelLate",
        code: iK,
        site: Nw,
        fatal: KK.startup,
        message: pK,
        details: aK,
        error: KK.error
      })
    }

    function bp(KK, wK) {
      const iK = {
        wasmBuild: wK.wasm,
        clientVersion: wK.client
      };
      return qi({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: bw,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: iK,
        error: KK
      })
    }

    function Cp(KK, wK, iK) {
      const pK = {
        delayMs: String(wK),
        wasmBuild: iK.wasm,
        clientVersion: iK.client
      };
      KK instanceof Kw.d && (pK.status = String(KK.status));
      return qi({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: bw,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: pK,
        error: KK
      })
    }

    function Dp(KK, wK) {
      const iK = {
        wasmBuild: wK.wasm,
        clientVersion: wK.client
      };
      return qi({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: FK.F,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: iK,
        error: KK
      })
    }

    function Jp(KK, wK) {
      const iK = {
        wasmBuild: wK.wasm,
        clientVersion: wK.client
      };
      return qi({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: dw,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: iK,
        error: KK
      })
    }

    function Mp(KK, wK, iK, pK) {
      const aK = {
        wasmBuild: pK.wasm,
        clientVersion: pK.client
      };
      return qi({
        kind: "texturePackKeptOut",
        code: (0, vK.g)("wasm", KK, wK),
        site: fw,
        fatal: !1,
        message: wK.detail,
        details: aK,
        error: iK
      })
    }

    function Op(KK, wK) {
      const {
        frames: iK,
        acks: pK,
        mask: aK,
        outcome: AK
      } = KK, XK = {
        frames: String(iK),
        acks: String(pK),
        mask: String(aK),
        outcome: null !== AK && void 0 !== AK ? AK : "resynced",
        wasmBuild: wK.wasm,
        clientVersion: wK.client
      };
      return qi({
        kind: "recovered",
        code: "rejoined" === AK ? "CORE-eventOverflowRejoin" : "failed" === AK ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: Mw,
        fatal: !1,
        message: `the event buffer refused records in ${iK} frames`,
        details: XK
      })
    }

    function dp(KK, wK, iK) {
      return qi({
        kind: "recovered",
        code: "CORE-workerLost",
        site: KK,
        fatal: !1,
        message: `a ${KK} worker was lost`,
        details: {
          reason: wK,
          wasmBuild: iK.wasm,
          clientVersion: iK.client
        }
      })
    }

    function fp(KK, wK, iK, pK) {
      const aK = {
          reason: KK,
          pageBuild: pK.build,
          pageAgeMin: String(Math.floor(pK.ageMs / 6e4)),
          wasmBuild: iK.wasm,
          clientVersion: iK.client
        },
        AK = wK ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return qi({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: FK.F,
        fatal: !1,
        message: AK,
        details: aK
      })
    }
    const ep = ["first", "second", "third", "fourth"];

    function op(KK, wK, iK, pK) {
      var aK;
      const AK = (0, Pw.l)(KK.kind, KK.refusedBytes),
        XK = {
          ...Bi(KK),
          wasmMemoryMiB: String(Math.floor(KK.memoryBytes / 2 ** 20)),
          errorCount: String(wK)
        },
        VK = {
          ...XK,
          wasmBuild: pK.wasm,
          clientVersion: pK.client
        },
        rK = null !== (aK = ep[wK - 1]) && void 0 !== aK ? aK : "later";
      return qi({
        kind: "recovered",
        code: "CORE-worldgenWorkerTrapped",
        site: FK.F,
        fatal: !1,
        message: `${AK}; a world-gen worker trapped, the page's ${rK}: ${iK?"restarted":"chunks come whole"}`,
        details: VK,
        instance: String(wK),
        countContext: XK
      })
    }

    function Fp(KK, wK, iK) {
      const pK = {
        wasmBuild: iK.wasm,
        clientVersion: iK.client
      };
      return qi({
        kind: "recovered",
        code: KK,
        site: FK.q,
        fatal: !1,
        message: wK,
        details: pK
      })
    }

    function Zp(KK, wK) {
      const iK = {
        lastReason: KK,
        wasmBuild: wK.wasm,
        clientVersion: wK.client
      };
      return qi({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: FK.F,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: iK
      })
    }

    function xp(KK, wK, iK) {
      return qi({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: FK.n,
        fatal: !1,
        message: `${(0,nK.m)(KK)}: the session shed load`,
        details: {
          cause: KK,
          ...wK,
          wasmBuild: iK.wasm,
          clientVersion: iK.client
        }
      })
    }

    function yp(KK, wK, iK, pK) {
      var aK, AK;
      return {
        game: KK,
        cause: wK,
        census: null === iK ? "none" : JSON.stringify(iK),
        gpu: null !== (aK = null === (AK = (0, OK.p)()) || void 0 === AK ? void 0 : AK.renderer) && void 0 !== aK ? aK : "",
        browser: (0, hK.H)(),
        wasmBuild: pK.wasm,
        clientVersion: pK.client
      }
    }

    function zp(KK, wK, iK, pK, aK) {
      const AK = (0, hK.J)(),
        XK = Si(function(KK) {
          const {
            connection: wK,
            sinceServerMessageMs: iK,
            chunks: pK,
            worldgen: aK,
            worldgenWaiting: AK
          } = KK, {
            pingSentId: XK,
            pingIdAtJoin: VK,
            wsBufferedBytes: rK,
            netOutDropped: QK,
            bytesReceived: WK,
            sinceJoinMs: UK
          } = KK, vK = null !== KK.pingAnswered && KK.pingAnswered.id > VK ? KK.pingAnswered : null, sK = [wK, Xw(iK, pw), Xw(null === pK || void 0 === pK ? void 0 : pK.received), Xw(null === pK || void 0 === pK ? void 0 : pK.VK), Xw(null === pK || void 0 === pK ? void 0 : pK.stored), aK, Xw(AK), Xw(null === pK || void 0 === pK ? void 0 : pK.generated)], jK = [Xw(XK - VK), Xw(null === vK ? null : vK.id - VK), Xw(null === vK || void 0 === vK ? void 0 : vK.roundTripMs, pw), Xw(rK, aw), Xw(QK), Xw(WK, Aw), Xw(UK, pw), Xw(null === pK || void 0 === pK ? void 0 : pK.requestsWaiting), Xw(0 === (null === pK || void 0 === pK ? void 0 : pK.requestsWaiting) ? null : null === pK || void 0 === pK ? void 0 : pK.oldestRequestMs, pw)];
          return {
            loadState: sK.join(":"),
            loadLink: jK.join(":")
          }
        }(pK)),
        VK = {
          ...yp(KK, wK, iK, aK),
          renderWarned: String(AK),
          ...XK
        },
        rK = `first view drew no whole terrain in ${Vw.e/1e3} s, ${wK}${AK?", render warned":""}`;
      return qi({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: ew,
        fatal: !1,
        message: rK,
        details: VK,
        countContext: XK
      })
    }

    function Sp(KK, wK, iK, pK, aK) {
      const AK = {
          ...yp(KK, iK.cause, pK, aK),
          waitedMs: String(Math.round(wK.waitedMs)),
          visibleMs: String(Math.round(wK.visibleMs)),
          drawnMs: String(Math.round(wK.drawnMs)),
          frames: String(wK.frames),
          renderPending: String(iK.renderPending),
          viewWait: null === iK.wait ? "none" : iK.wait.slice(0, 6).join(",")
        },
        XK = (0, ZK.k)(wK, iK);
      return qi({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: ew,
        fatal: !1,
        message: XK,
        details: AK
      })
    }

    function mp(KK, wK, iK, pK) {
      var aK, AK;
      const XK = {
          game: KK,
          step: wK.step,
          end: wK.end,
          matchmaking: String(iK.matchmaking),
          pack: String(iK.pack),
          videoAd: iK.videoAd,
          stepVisibleMs: String(Math.round(wK.stepVisibleMs)),
          visibleMs: String(Math.round(wK.visibleMs)),
          stepWaitedMs: String(Math.round(wK.stepWaitedMs)),
          waitedMs: String(Math.round(wK.waitedMs)),
          hides: String(wK.hides),
          seenMs: String(Math.round(wK.seenMs)),
          rafs: String(wK.rafs),
          timers: String(wK.timers),
          timerGapMs: String(Math.round(wK.timerGapMs)),
          gpu: null !== (aK = null === (AK = (0, OK.p)()) || void 0 === AK ? void 0 : AK.renderer) && void 0 !== aK ? aK : "",
          browser: (0, hK.H)(),
          wasmBuild: pK.wasm,
          clientVersion: pK.client
        },
        VK = (0, xK.h)(wK, iK);
      return qi({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: ew,
        fatal: !1,
        message: VK,
        details: XK
      })
    }

    function Tp(KK, wK, iK, pK, aK) {
      const AK = function() {
          var KK;
          return null !== (KK = (0, QK.x)()) && void 0 !== KK ? KK : "unknown"
        }(),
        XK = function(KK, wK, iK, pK, aK) {
          const AK = null === wK ? "untimed" : `${Math.round(wK)} ms`;
          return `frames stalled, ${iK}, gpu ${(0,NK.b)(aK)}, blocking ${AK}, drawn ${Math.round(KK)} ms apart, timers ${pK.timers}, timer gap ${Math.round(pK.longestGapMs)} ms`
        }(KK, wK, iK, pK, AK),
        VK = {
          gpuModel: AK,
          wasmBuild: aK.wasm,
          clientVersion: aK.client
        };
      return qi({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: ow,
        fatal: !1,
        message: XK,
        details: VK
      })
    }
    const Gp = "pixel_n_change";

    function Ep(KK, wK, iK, pK) {
      const aK = "CORE-pixelNChange";
      (0, VK.logClientMeasurement)(Gp, pK, {
        ...iK,
        code: aK,
        message: wK
      });
      const AK = {
        ...iK,
        ...Object.fromEntries(Object.entries(pK).map((KK => {
          let [wK, iK] = KK;
          return [wK, String(iK)]
        })))
      };
      return qi({
        kind: "pixelNChange",
        code: aK,
        site: xw,
        fatal: !1,
        message: wK,
        details: AK,
        instance: KK,
        toTransport: !1
      })
    }

    function kp(KK, wK) {
      const iK = `the quality steps threw at ${KK}: ${(0,Yw.k)(wK)}`;
      return qi({
        kind: "recovered",
        code: "CORE-qualityStepsThrew",
        site: xw,
        fatal: !1,
        message: iK,
        details: {
          at: KK
        },
        error: wK
      })
    }

    function lp(KK, wK, iK) {
      return qi({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: KK,
        fatal: !1,
        message: `a ${KK} worker did not start`,
        details: {
          waitedMs: String(Math.round(wK)),
          wasmBuild: iK.wasm,
          clientVersion: iK.client
        }
      })
    }

    function np(KK, wK, iK) {
      return qi({
        kind: "recovered",
        code: "CORE-replayFault",
        site: KK,
        fatal: !1,
        message: `the replay's ${KK} failed`,
        details: {
          wasmBuild: iK.wasm,
          clientVersion: iK.client
        },
        error: wK
      })
    }

    function Bp(KK, wK) {
      const iK = {
          wasmBuild: wK.wasm,
          clientVersion: wK.client
        },
        pK = KK instanceof Error ? KK.message : String(KK);
      return qi({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: Zw,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: iK,
        instance: pK,
        error: KK
      })
    }
    const Ka = {
      lost: "render device was lost",
      frames_refused: "render device refused a call",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function wa(KK) {
      if (0 === KK) return "none";
      const wK = [60, 600, 3600].find((wK => KK < wK));
      return void 0 === wK ? "ge3600" : `lt${wK}`
    }

    function ia(KK, wK) {
      return null === KK ? "unbound" : (0, DK.g)(wK - KK)
    }
    const pa = ["first", "second", "third"];

    function aa(KK, wK) {
      var iK;
      let pK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        aK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [arguments.length > 4 && void 0 !== arguments[4] && arguments[4] ? "light" : "", aK > 0 ? `hidden restore ${null!==(iK=pa[aK-1])&&void 0!==iK?iK:(0,NK.b)(String(aK))}` : "", 0 !== (KK & HK.$.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (KK & HK.$.LINKS_RUNNING) ? "links running" : "", `frames ${(0,NK.b)(wa(KK&HK.$.FRAMES))}`, `up ${(0,NK.b)(ia(wK,pK))}`].filter(Boolean).join(", ") + (0, yK.d)() + (0, yK.l)()
    }
    const Aa = ", hidden restore fell back: ",
      Xa = ", reloading on webgpu after a hidden gpu process kill";

    function Va(KK, wK, iK) {
      const pK = "lost" === wK && void 0 !== iK ? ` (${iK})` : "";
      return `the ${KK} ${Ka[wK]}${pK}`
    }
    const ra = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function Qa(KK, wK, iK, pK) {
      var aK;
      let {
        restoreLost: AK = !1,
        adapterRemembered: XK = !1,
        hiddenKillRetry: VK = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, rK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const QK = null === iK || void 0 === iK ? void 0 : iK.message,
        WK = "pipeline_failed" === wK ? wK : iK instanceof eK.g ? "timeout" : (0, DK.n)("frames_refused" === wK, "string" === typeof QK ? QK : "", "destroyed" === va(iK)),
        UK = null === pK.boundAtMs ? "unbound" : `up${(0,DK.f)(rK-pK.boundAtMs)}`,
        vK = null === pK.adapter ? "no adapter" : (0, DK.l)(pK.adapter),
        sK = `${!0===pK.indirectHangs?" ih":""}${!0===pK.restoresSkipped?" nr":""}${AK?" rl":""}${XK?" ar":""}${VK?" hk":""}`,
        jK = `${WK} ${(0,eK.i)()?"hidden":"visible"} ${UK}${sK} ${vK}${(0,yK.d)()}${(0,yK.l)()}`;
      if ("webgpu" !== KK || "lost" !== wK && "frames_refused" !== wK) return {
        detail: jK,
        count: void 0
      };
      return {
        detail: jK,
        count: {
          errorKind: "render_lost",
          error: new Error(jK),
          code: (0, DK.u)(WK, null !== (aK = pK.boundAtMs) && void 0 !== aK ? aK : rK, rK).code,
          fields: {
            renderBackend: qw.b.webgpu
          }
        }
      }
    }

    function Wa(KK, wK, iK) {
      const {
        count: pK
      } = Qa("webgpu", KK, wK, iK);
      void 0 !== pK && Li(pK)
    }
    const Ua = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function va(KK) {
      var wK;
      return null !== (wK = KK instanceof Error ? KK.reason : void 0) && void 0 !== wK ? wK : ""
    }

    function sa(KK, wK, pK) {
      var aK, AK, XK, VK, rK;
      let {
        from: WK,
        cause: UK = "lost",
        restoreLost: vK = !1,
        adapterRemembered: sK = !1,
        error: jK,
        context: tK = ra,
        session: RK = Ua,
        hiddenRestores: cK = 0,
        hiddenKillRetry: PK = !1,
        hiddenRestoreFallback: uK = null
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, YK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: qK,
        count: gK
      } = Qa(KK, UK, jK, tK, {
        restoreLost: vK,
        adapterRemembered: sK,
        hiddenKillRetry: PK
      }, YK), IK = {
        reloadFrom: null !== WK && void 0 !== WK ? WK : "",
        losses: String(wK),
        cause: UK,
        detail: qK,
        vendor: null !== (aK = null === (AK = tK.adapter) || void 0 === AK ? void 0 : AK.vendor) && void 0 !== aK ? aK : "",
        architecture: null !== (XK = null === (VK = tK.adapter) || void 0 === VK ? void 0 : VK.architecture) && void 0 !== XK ? XK : "",
        indirectHangs: String(tK.indirectHangs),
        restoresSkipped: String(tK.restoresSkipped),
        restoreLost: String(vK),
        adapterRemembered: String(sK),
        lossReason: va(jK),
        hiddenRestores: String(cK),
        hiddenKillRetry: String(PK),
        hiddenRestoreFallback: null !== uK && void 0 !== uK ? uK : "",
        samples: String(RK.samples),
        sunShadows: String(RK.sunShadows),
        renderDistance: String(RK.renderDistance),
        gpuFamily: null !== (rK = (0, QK.d)()) && void 0 !== rK ? rK : "",
        browser: (0, hK.H)(),
        siteUsed: JK.siteUsed,
        wasmBuild: pK.wasm,
        clientVersion: pK.client
      }, LK = "webgpu" !== KK && void 0 !== WK ? function(KK, wK, iK, pK) {
        return `: ${KK}, ${wK?"restore lost":"not restored"}, up ${(0,NK.b)(ia(iK,pK))}`
      }(WK, vK, tK.boundAtMs, YK) : "", HK = PK ? Xa : "", bK = null === uK ? "" : `${Aa}${uK.replaceAll("_"," ")}`, CK = `${Va(KK,UK)}${LK}${bK}${HK}${(0,yK.d)()}${(0,yK.l)()}`, MK = qi({
        kind: "recovered",
        code: "CORE-renderLost",
        site: Dw,
        fatal: !1,
        message: CK,
        details: IK,
        error: jK,
        countAs: gK
      });
      return fi("ga", (async () => {
        const {
          logError: wK
        } = await Promise.resolve().then((() => iK(6393))), pK = `${DK.e["webgpu"===KK?"WebGPU":"WebGL2"]}\n Error: ${qK}`;
        wK("warning", pK), wK("error", pK)
      })), MK
    }

    function ja(KK, wK) {
      var iK, pK;
      const aK = null === KK.name ? "TEXTURE-sources" : null === KK.url ? "TEXTURE-nourl" : KK.error instanceof rw.b ? `TEXTURE-${KK.error.status}` : "TEXTURE-network",
        AK = null === KK.name ? "terrain textures could not load" : `terrain texture ${KK.name} could not load`,
        XK = {
          texture: null !== (iK = KK.name) && void 0 !== iK ? iK : "",
          url: null !== (pK = KK.url) && void 0 !== pK ? pK : "",
          wasmBuild: wK.wasm,
          clientVersion: wK.client
        };
      return qi({
        kind: "terrainTexture",
        code: aK,
        site: FK.C,
        fatal: !1,
        message: AK,
        details: XK,
        error: KK.error
      })
    }
    const ta = {
      previewAnimations: {
        site: Jw,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: Ow,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function Ra(KK, wK, iK, pK) {
      const {
        site: aK,
        prefix: AK,
        name: XK
      } = ta[KK], {
        stage: VK,
        error: rK
      } = iK;
      return qi({
        kind: KK,
        code: "decode" === VK ? null === rK ? `${AK}-decode` : `${AK}-trap` : rK instanceof Kw.d ? `${AK}-${rK.status}` : `${AK}-network`,
        site: aK,
        fatal: !1,
        message: "decode" === VK ? `${XK} did not decode` : `${XK} could not load`,
        details: {
          url: wK,
          wasmBuild: pK.wasm,
          clientVersion: pK.client
        },
        error: rK
      })
    }
    const ca = "staleBuild";

    function Pa(KK, wK, iK) {
      const pK = {
          failedSite: KK.site,
          url: KK.url,
          from: KK.from,
          sameBuild: String(KK.from === wK),
          reloadMs: String(Math.max(0, Date.now() - KK.at)),
          wasmBuild: iK.wasm,
          clientVersion: iK.client
        },
        aK = `reloaded into a newer build after ${KK.site} failed to load: ${KK.error}`;
      return qi({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: ca,
        fatal: !1,
        message: aK,
        details: pK
      })
    }
  },
  42444: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK,
      h: () => AK,
      i: () => XK
    });
    var pK = iK(42027);
    const aK = {
      horizontal: 2,
      vertical: 2
    };

    function AK(KK) {
      return KK()
    }

    function XK(KK, wK) {
      return null === wK ? KK : {
        horizontal: Math.min(KK.horizontal, wK.horizontal),
        vertical: Math.min(KK.vertical, wK.vertical)
      }
    }
    class VK {
      constructor(KK, wK, iK, pK) {
        let AK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = KK, this.signals = wK, this.clock = iK, this.onCeiling = pK, this.log = AK, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = KK => this.pacing() || this.held ? new Promise(((wK, iK) => {
          this.queue.push((() => {
            let pK;
            try {
              pK = KK()
            } catch (aK) {
              pK = Promise.reject(aK)
            }
            return pK.then(wK, iK)
          })), this.pump()
        })) : KK(), this.ceiling = KK ? {
          ...aK
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const KK = this.reachableTarget();
        this.setCeiling(null !== KK && rK(aK, KK) ? null : {
          ...aK
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (KK ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(KK) {
        this.target = {
          ...KK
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
          generation: KK
        } = this;
        return wK => KK !== this.generation ? new Promise((() => {})) : this.pace(wK)
      }
      check() {
        if (null === this.joinedAt) return;
        const KK = this.clock.now(),
          wK = KK - this.joinedAt,
          iK = wK >= 36e4,
          pK = iK ? !this.gcHigh() : this.calm();
        wK >= 3e4 && this.signals.markBaseline(), KK - this.lastLogAt >= 3e4 && (this.lastLogAt = KK, this.logState(wK)), !this.loadsReleased && wK >= 18e4 && pK && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(wK/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: aK
        } = this, AK = this.reachableTarget(), XK = this.signals.sheds() > this.shedsAtJoin;
        if (XK && null !== aK && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(wK/1e3)} s after the join`)), null !== aK && null !== AK && !XK && pK && wK >= 9e4 && KK - this.lastStepAt >= 3e4) {
          var VK;
          const pK = function(KK, wK) {
            return KK.horizontal < wK.horizontal ? {
              horizontal: KK.horizontal + 1,
              vertical: KK.vertical
            } : KK.vertical < wK.vertical ? {
              horizontal: KK.horizontal,
              vertical: KK.vertical + 1
            } : null
          }(aK, AK);
          null === pK ? (this.lastStepAt = KK, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(wK/1e3)} s after the join`)) : (iK || (null !== (VK = this.signals.headroomBytes()) && void 0 !== VK ? VK : 1) > 0) && (this.lastStepAt = KK, this.rings++, this.setCeiling(rK(pK, AK) ? null : pK), this.log(`ring ${this.rings} up: render distance [${pK.horizontal}, ${pK.vertical}] of [${AK.horizontal}, ${AK.vertical}], ${Math.round(wK/1e3)} s after the join${iK?" (backstop)":""}`))
        }
        var QK;
        if (this.loadsReleased && (null === this.ceiling || XK)) return this.log(`done ${Math.round(wK/1e3)} s after the join: rings ${this.rings}`), null === (QK = this.stopCheck) || void 0 === QK || QK.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var KK;
        null === (KK = this.stopCheck) || void 0 === KK || KK.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(KK) {
        const wK = this.signals.gc(),
          iK = this.signals.headroomBytes(),
          aK = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(KK/1e3)} s: rings ${this.rings}, ceiling ${aK}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===wK?"-":wK.full30s}${!0===(null===wK||void 0===wK?void 0:wK.high)?" high":""}, headroom ` + (null === iK ? "-" : `${Math.round(iK/pK.e)} MiB`))
      }
      snapshot() {
        var KK, wK;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (KK = null === (wK = this.ceiling) || void 0 === wK ? void 0 : wK.horizontal) && void 0 !== KK ? KK : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const KK = this.signals.gc();
        return null === KK || KK.full30s <= 1 && !KK.high
      }
      gcHigh() {
        var KK;
        return !0 === (null === (KK = this.signals.gc()) || void 0 === KK ? void 0 : KK.high)
      }
      setCeiling(KK) {
        this.ceiling = KK, this.onCeiling(null === KK ? null : {
          ...KK
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var KK, wK, iK;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (KK = this.stopCheck) || void 0 === KK || KK.call(this), this.stopCheck = null, null !== this.ceiling && (wK = this.ceiling, iK = aK, wK.horizontal === iK.horizontal && wK.vertical === iK.vertical) || this.setCeiling({
          ...aK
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
        const KK = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!KK || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const KK = this.clock.now();
            if (this.pressureSince ??= KK, KK - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const KK = this.queue.shift();
          if (void 0 === KK) return;
          this.start(KK)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var KK;
        null === (KK = this.stopPump) || void 0 === KK || KK.call(this), this.stopPump = null
      }
      start(KK) {
        this.running++;
        const {
          generation: wK
        } = this;
        let iK = !1,
          pK = null;
        const aK = () => {
          var KK;
          iK || (iK = !0, null === (KK = pK) || void 0 === KK || KK(), wK === this.generation && (this.running--, this.pump()))
        };
        pK = this.clock.after(1e4, aK), KK().finally(aK)
      }
    }

    function rK(KK, wK) {
      return wK.horizontal <= KK.horizontal && wK.vertical <= KK.vertical
    }
  },
  42377: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK,
      e: () => aK,
      f: () => XK,
      g: () => rK
    });
    var pK = iK(8645);
    const aK = 3e4,
      AK = 900;

    function XK(KK, wK) {
      const iK = null === KK ? 0 : wK - KK;
      return iK <= AK ? iK : 0
    }
    class VK {
      constructor(KK) {
        this.report = KK, this.waitedMs = 0, this.lastMs = null
      }
      frame(KK, wK) {
        return !!wK || (this.waitedMs += XK(this.lastMs, KK), this.lastMs = KK, !(this.waitedMs < aK) && (this.report(), !0))
      }
    }

    function rK(KK, wK) {
      return 0 === (KK & pK.xb.ChunkRequested) ? "no_chunk_request" : 0 === (KK & pK.xb.ChunkStored) ? "chunk_not_stored" : 0 === (KK & pK.xb.MeshLanded) ? "not_meshed" : null === wK ? "no_frame_drawn" : 0 === wK.terrainParts ? "no_terrain_parts" : wK.terrainCompiling > 0 ? "terrain_compiling" : wK.terrainOpaque + wK.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  42368: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => rK,
      f: () => XK,
      h: () => UK,
      k: () => WK,
      n: () => QK
    });
    var pK = iK(857),
      aK = iK(42377);
    const AK = ["view", "startup", "skipped"];

    function XK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK;
      return 0 === KK.clientWidth || 0 === KK.clientHeight || 0 === wK.width || 0 === wK.height
    }

    function VK(KK) {
      if (null === KK) return "none";
      const [wK, iK, pK, aK] = KK, AK = [
        ["link", wK],
        ["terrain", iK],
        ["held", pK],
        ["other", aK]
      ];
      let XK = "none",
        VK = 0;
      for (const [rK, QK] of AK) QK > VK && (XK = rK, VK = QK);
      return XK
    }
    class rK {
      constructor(KK) {
        this.gap = KK, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(KK, wK) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = KK, wK || this.pageShown(KK))
      }
      pageShown(KK) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = KK, this.gap.restart(KK))
      }
      animationFrame(KK, wK, iK) {
        !this.open || null === this.visibleFromMs || KK <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === wK ? this.gap.paced() : "skipped" === wK ? this.undrawn.skipped++ : "none" === wK && this.undrawn[iK ? "startup" : "view"]++)
      }
      frame(KK) {
        this.open && (this.drawnMs += (0, aK.f)(this.lastFrameMs, KK), this.lastFrameMs = KK, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(KK, wK) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === KK) return this.gap.stop(), null;
        const iK = null === this.visibleFromMs ? null : this.gap.words(!1, wK);
        return this.gap.stop(), {
          end: KK,
          waitedMs: Math.max(wK - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(wK - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: iK
        }
      }
    }

    function QK(KK) {
      return KK < 5e3 ? "brief" : KK < 15e3 ? "short" : KK < 6e4 ? "long" : "very_long"
    }

    function WK(KK, wK) {
      var iK, pK;
      const aK = [...null === KK.page ? [] : KK.page.split(" "), ...AK.filter((wK => KK.undrawn[wK] > 0)).map((KK => `undrawn:${KK}`)), ...wK.canvasEmpty ? ["canvas:empty"] : []];
      return UK([
        ["", `first view unshown, ${wK.cause}, ended ${KK.end}`],
        [", ", 0 === KK.visibleMs ? "visible none" : `visible ${QK(KK.visibleMs)}`],
        [", ", 0 === KK.frames ? "no frames" : `drew ${QK(KK.drawnMs)}`], ...aK.map(((KK, wK) => [0 === wK ? ", " : " ", KK])), [", ", `waited ${QK(KK.waitedMs)}`],
        [", ", wK.bound ? "bound" : "unbound"], ...wK.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", wK.startupLoaded ? "startup in" : "startup out"],
        [", ", wK.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${VK(wK.wait)}${(null!==(iK=null===(pK=wK.wait)||void 0===pK?void 0:pK[4])&&void 0!==iK?iK:0)>0?" gapped":""}`]
      ])
    }

    function UK(KK) {
      let wK = "";
      for (const [iK, aK] of KK) {
        const KK = wK + iK + aK;
        if (KK.length > pK.Hb) break;
        wK = KK
      }
      return wK
    }
  },
  42463: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => WK,
      e: () => UK,
      h: () => vK
    });
    var pK = iK(2578),
      aK = iK(1635);
    const AK = "glOpenFailure",
      XK = "glOpenFailedVisit",
      VK = 6048e5,
      rK = " reloading",
      QK = [
        [12e4, "within two minutes"],
        [6e5, "within ten minutes"],
        [36e5, "within an hour"],
        [864e5, "within a day"]
      ];

    function WK(KK) {
      const wK = null !== KK && (0, aK.m)((0, aK.w)(), XK) !== KK;
      try {
        var iK, pK;
        if (null !== KK) null === (pK = (0, aK.w)()) || void 0 === pK || pK.setItem(XK, KK);
        null === (iK = (0, aK.i)()) || void 0 === iK || iK.setItem(AK, String(Date.now()))
      } catch {}
      return wK
    }

    function UK() {
      const KK = (0, aK.m)((0, aK.i)(), AK);
      try {
        var wK;
        if (null !== KK) null === (wK = (0, aK.i)()) || void 0 === wK || wK.setItem(AK, `${KK}${rK}`)
      } catch {}
    }

    function vK(KK) {
      var wK;
      const iK = (0, aK.m)((0, aK.i)(), AK);
      if (null === iK) return null;
      try {
        var WK;
        null === (WK = (0, aK.i)()) || void 0 === WK || WK.removeItem(AK)
      } catch {}
      const UK = Date.now() - parseInt(iK, 10);
      if (!(UK >= 0 && UK < VK)) return null;
      const vK = null !== KK && (0, aK.m)((0, aK.w)(), XK) === KK,
        sK = QK.find((KK => {
          let [wK] = KK;
          return UK < wK
        }));
      return {
        how: pK.w && iK.endsWith(rK) ? "after the reload" : vK ? "same visit" : "new visit",
        after: null !== (wK = null === sK || void 0 === sK ? void 0 : sK[1]) && void 0 !== wK ? wK : "within a week"
      }
    }
  },
  42226: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK,
      f: () => XK,
      h: () => aK,
      k: () => AK
    });
    const pK = 1e4;

    function aK(KK) {
      return KK instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(KK.message)
    }

    function AK(KK) {
      return KK instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(KK.message)
    }
    class XK {
      constructor(KK) {
        var wK, iK;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = KK => {
          var wK;
          KK.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (wK = this.wake) || void 0 === wK || wK.call(this)
        }, this.onRestored = () => {
          var KK;
          this.restoredSeen = !0, null === (KK = this.wake) || void 0 === KK || KK.call(this)
        };
        const pK = KK;
        this.target = "function" === typeof(null === pK || void 0 === pK ? void 0 : pK.addEventListener) && "function" === typeof pK.removeEventListener ? pK : null, null === (wK = this.target) || void 0 === wK || wK.addEventListener("webglcontextlost", this.onLost), null === (iK = this.target) || void 0 === iK || iK.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const KK = Date.now();
        return new Promise((wK => {
          let iK = null;
          const aK = KK => {
              this.wake = null, null !== iK && clearTimeout(iK), wK(KK)
            },
            AK = () => {
              if (this.restoredSeen) return void aK("restored");
              null !== iK && clearTimeout(iK);
              const wK = Date.now() - KK,
                XK = this.lossSeen ? pK : 1e3;
              wK >= XK ? aK(this.lossSeen ? "not_restored" : "no_loss_event") : iK = setTimeout(AK, XK - wK)
            };
          this.wake = AK, AK()
        }))
      }
      stop() {
        var KK, wK;
        this.wake = null, null === (KK = this.target) || void 0 === KK || KK.removeEventListener("webglcontextlost", this.onLost), null === (wK = this.target) || void 0 === wK || wK.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  42467: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK
    });
    var pK = iK(96),
      aK = iK(7459),
      AK = iK(775);

    function XK() {
      var KK;
      if ((0, pK.isMobileApp)()) return "app";
      if ("desktopMicrosoftStore" === AK.siteUsed || (0, AK.isDiscordClient)()) return "openBrowser";
      const wK = (0, pK.pageOperatingSystem)();
      if ("ios" === wK) return "iphone";
      if ("chrome_os" === wK) return "chromebook";
      if (null === wK) return "otherBrowser";
      const iK = (0, pK.getBrowserFamily)();
      return "windows" === wK || "linux" === wK || "macos" === wK && "other" !== iK ? "graphics" === (null === (KK = (0, aK.i)(iK, wK, !1)) || void 0 === KK ? void 0 : KK.settingName) ? "graphicsSetting" : "hardwareSetting" : "otherBrowser"
    }
  },
  42392: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK,
      g: () => WK
    });
    var pK = iK(8638);
    const aK = {
        Loaded: 0,
        Decode: 1,
        Fetch: 2,
        Size: 3,
        Stalled: 4,
        HttpRefused: 5,
        HttpServer: 6,
        mU: 7,
        NoUrl: 8,
        NoImage: 9,
        Offline: 10,
        Other: 11
      },
      AK = new Map([
        [aK.Decode, "decode"],
        [aK.Fetch, "network"],
        [aK.Size, "size"],
        [aK.Stalled, "stalled"],
        [aK.HttpRefused, "http_4xx"],
        [aK.HttpServer, "http_5xx"],
        [aK.mU, "chunk"],
        [aK.NoUrl, "no_url"],
        [aK.NoImage, "no_image"],
        [aK.Offline, "offline"]
      ]),
      XK = 128,
      VK = new Map([
        [235, "grey_armour"],
        [236, "block"],
        [237, "attachment"],
        [238, "item_particle"],
        [239, "particle"],
        [253, "cape"],
        [254, "mob"],
        [255, "armour"]
      ]),
      rK = 254,
      QK = 4294967295;

    function WK(KK, wK) {
      var iK;
      if (KK !== pK.S.PresentationImageFailed) return;
      if (wK >>> 0 === QK) return {
        image: "not_named"
      };
      const aK = wK >>> 24,
        VK = null !== (iK = AK.get(aK & ~XK)) && void 0 !== iK ? iK : "other";
      return {
        image: `${UK(wK>>>16&255,65535&wK)}:${VK}${0===(aK&XK)?"":":kept"}`
      }
    }

    function UK(KK, wK) {
      var iK;
      return KK === rK && 0 === wK ? "player_skin" : null !== (iK = VK.get(KK)) && void 0 !== iK ? iK : KK < 235 ? "model" : "mob_part"
    }
  },
  42395: (KK, wK, iK) => {
    iK.d(wK, {
      B: () => vK,
      E: () => UK,
      G: () => VK,
      e: () => QK,
      i: () => AK,
      m: () => XK,
      n: () => aK,
      r: () => sK,
      u: () => WK,
      y: () => rK
    });
    var pK = iK(2610);
    const aK = new Uint8Array([12]),
      AK = 2e3,
      XK = 257;

    function VK(KK) {
      const wK = new Uint8Array(4);
      return new DataView(wK.buffer).setUint32(0, KK, !0), wK
    }
    class rK extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class QK extends Error {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          aK = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(KK), this.stage = wK, this.code = iK, this.serverText = pK, this.socketOpened = aK, this.name = "JoinError"
      }
    }
    class WK extends Error {
      constructor(KK) {
        super(KK), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class UK extends Error {
      constructor(KK) {
        super((0, pK.h)(KK), {
          cause: KK
        }), this.name = "TrafficCheckError"
      }
    }
    class vK extends Error {
      constructor(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(KK, {
          cause: iK
        }), this.networkLost = wK, this.httpStatus = pK, this.name = "SeatRequestError"
      }
    }
    class sK extends Error {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(KK), this.code = wK, this.serverText = iK, this.name = "MatchmakeError"
      }
    }
  },
  42398: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => RK,
      j: () => cK,
      f: () => tK
    });
    var pK = iK(1838),
      aK = iK(4201),
      AK = iK(13942),
      XK = iK(10413),
      VK = iK(42407);
    const rK = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      QK = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function WK(KK, wK) {
      if (KK instanceof XK.c) return {
        at: rK[wK],
        code: 0
      };
      const iK = (0, AK.i)(KK),
        pK = "number" === typeof iK ? iK : 0;
      return null !== (0, VK.i)(pK).name ? {
        at: "refused",
        code: pK
      } : {
        at: QK[wK],
        code: pK
      }
    }
    var UK = iK(42395),
      vK = iK(42416);
    const sK = "seat reservation expired.",
      jK = "early_leave";

    function tK(KK) {
      if (KK instanceof XK.c) return "expected";
      if (KK instanceof UK.B) return KK.networkLost ? "expected" : "unrecognised";
      if (KK instanceof UK.e) {
        if ("closed" === KK.stage && (0 === KK.code || (0, aK.d)(KK.code))) return "expected";
        if ("roomError" === KK.stage && (KK.serverText === sK || KK.serverText === jK)) return "expected"
      }
      return KK instanceof UK.e || KK instanceof UK.r ? null === (0, VK.i)(KK.code).name ? "unrecognised" : "known" : (0, pK.f)(KK) ? "expected" : KK instanceof UK.E || KK instanceof vK.d ? "known" : "unrecognised"
    }

    function RK(KK) {
      return KK instanceof XK.c ? "timedOut" : "expected" !== tK(KK) || (0, pK.f)(KK) || KK instanceof UK.e && 1001 === KK.code ? void 0 : "failed"
    }

    function cK(KK) {
      return KK instanceof UK.e && "attach" !== KK.stage ? WK(KK, "closed" !== KK.stage || KK.socketOpened ? "socket" : "socket_unopened") : KK instanceof UK.B ? {
        at: "seat_lost",
        code: KK.httpStatus
      } : KK instanceof UK.r || KK instanceof XK.c ? WK(KK, KK instanceof XK.c ? KK.leg : "seat") : void 0
    }
  },
  42421: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK,
      e: () => vK,
      i: () => UK
    });
    var pK = iK(36);
    const aK = "wasmJoinWarm",
      AK = 8,
      XK = 64;

    function VK(KK) {
      return "number" === typeof KK && Number.isInteger(KK) && KK >= 0 && KK <= 4294967295
    }

    function rK(KK) {
      if ("object" !== typeof KK || null === KK) return !1;
      const {
        game: wK,
        codes: iK
      } = KK;
      return "string" === typeof wK && "" !== wK && Array.isArray(iK) && iK.every(VK)
    }

    function QK(KK) {
      const wK = KK.getItem(aK);
      return Array.isArray(wK) ? wK.filter(rK).slice(0, AK) : []
    }

    function WK(KK) {
      var wK;
      const iK = QK(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pK.f),
        aK = null === KK ? iK[0] : iK.find((wK => wK.game === KK));
      return Uint32Array.from(null !== (wK = null === aK || void 0 === aK ? void 0 : aK.codes.slice(0, XK)) && void 0 !== wK ? wK : [])
    }

    function UK() {
      var KK, wK;
      return null !== (KK = null === (wK = QK(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pK.f)[0]) || void 0 === wK ? void 0 : wK.game) && void 0 !== KK ? KK : null
    }

    function vK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pK.f;
      const rK = Array.from(wK).filter(VK).slice(0, XK);
      if ("" === KK || 0 === rK.length) return;
      const WK = QK(iK).filter((wK => wK.game !== KK));
      iK.setItem(aK, [{
        game: KK,
        codes: rK
      }, ...WK].slice(0, AK))
    }
  },
  42437: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => QK,
      d: () => WK,
      f: () => jK,
      h: () => vK
    });
    var pK = iK(4155),
      aK = iK(8638),
      AK = iK(42444),
      XK = iK(42450),
      VK = iK(42455),
      rK = iK(42030);
    const QK = 395,
      WK = 2147483648,
      UK = new Uint8Array(0);
    class vK extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class sK extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class jK {
      constructor(KK, wK, iK) {
        var pK, aK, VK, rK, QK;
        let WK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = KK, this.onFailure = iK, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.broken = new Set, this.fU = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const UK = null !== (pK = WK.pace) && void 0 !== pK ? pK : AK.h,
          vK = null !== (aK = WK.fetchFile) && void 0 !== aK ? aK : KK => (0, XK.i)(KK);
        this.fetchFile = KK => UK((() => vK(KK))), this.build = (KK, iK) => UK((() => wK(KK, iK))), this.onWritten = null !== (VK = WK.onWritten) && void 0 !== VK ? VK : null, this.onTaken = null !== (rK = WK.onTaken) && void 0 !== rK ? rK : null, this.onPackFileFailed = null !== (QK = WK.onPackFileFailed) && void 0 !== QK ? QK : null, this.startupLeft = new Set(KK.startup);
        for (const AK of KK.startup) this.request(AK)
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
      drawnUrl(KK) {
        return this.drawn.get(KK)
      }
      request(KK) {
        const wK = this.pending.get(KK);
        if (!0 === (null === wK || void 0 === wK ? void 0 : wK.ask)) return;
        const iK = this.EU(KK, !0);
        iK.recheck = void 0 !== wK;
        const pK = this.drawn.get(KK);
        if (void 0 !== pK) return iK.held = !0, iK.recheck = !0, void this.fetch(KK, iK, pK);
        this.fetchWanted(KK, iK)
      }
      async refresh() {
        const KK = ++this.refreshes,
          wK = new Set;
        for (const AK of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const KK of AK) 0 === (KK & XK.f) && wK.add(KK);
        const iK = [...wK];
        let pK;
        try {
          pK = await Promise.all(iK.map((KK => this.wanted(KK))))
        } catch {
          return null
        }
        if (KK !== this.refreshes) return null;
        const aK = {
          resent: 0,
          refetched: 0,
          delivered: iK.filter((KK => this.drawn.has(KK))).length
        };
        return iK.forEach(((KK, wK) => {
          const {
            url: iK,
            inPlaceOf: AK
          } = pK[wK], XK = this.pending.get(KK);
          if (void 0 !== XK) {
            if (XK.held || void 0 === XK.url) return void(XK.recheck = !0);
            if (XK.url === iK) return;
            aK.refetched++;
            const wK = this.EU(KK, XK.ask);
            return wK.recheck = XK.recheck, void this.fetch(KK, wK, iK, AK)
          }
          const VK = this.written.get(KK);
          void 0 === VK ? this.drawn.get(KK) !== (null !== iK && void 0 !== iK ? iK : void 0) && (aK.resent++, this.fetch(KK, this.EU(KK, !1), iK, AK)) : VK.url !== (null !== iK && void 0 !== iK ? iK : "") && (VK.attempt.recheck = !0)
        })), aK
      }
      taken(KK, wK) {
        const iK = new Set,
          pK = new Set;
        for (const aK of Array.from(wK)) 0 === (aK & WK) ? iK.add(aK) : pK.add((aK & ~WK) >>> 0);
        for (const [aK, AK] of this.written) AK.seq > KK || (this.written.delete(aK), iK.has(AK.seq) ? this.refusedFile(aK, AK) : this.takenFile(aK, AK, !AK.empty && !pK.has(AK.seq)))
      }
      takenFile(KK, wK, iK) {
        const {
          attempt: pK
        } = wK;
        if (iK) {
          var aK;
          this.drawn.set(KK, wK.url), this.undrawn.delete(KK), wK.failed ? this.broken.add(KK) : this.broken.delete(KK), void 0 !== pK.inPlaceOf ? this.refusedPack.set(KK, pK.inPlaceOf) : pK.held || this.refusedPack.delete(KK), null === (aK = this.onTaken) || void 0 === aK || aK.call(this, KK, !0);
          const iK = this.pending.get(KK);
          if (!0 === (null === iK || void 0 === iK ? void 0 : iK.held) && iK.url !== wK.url) {
            const iK = this.EU(KK, !0);
            iK.held = !0, iK.recheck = !0, this.fetch(KK, iK, wK.url)
          }
        } else {
          var AK;
          this.drawn.has(KK) || this.undrawn.add(KK), null === (AK = this.onTaken) || void 0 === AK || AK.call(this, KK, !1)
        }
        pK.recheck && this.resendIfChanged(KK)
      }
      refusedFile(KK, wK) {
        var iK, pK;
        if (null === (iK = this.onTaken) || void 0 === iK || iK.call(this, KK, !1), this.refusedPack.set(KK, wK.url), this.pending.has(KK)) return void(null === (pK = this.onPackFileFailed) || void 0 === pK || pK.call(this, KK, tK(wK.url)));
        const aK = this.EU(KK, wK.attempt.ask);
        aK.recheck = wK.attempt.recheck, this.afterRefusal(KK, aK, wK.url)
      }
      async afterRefusal(KK, wK, iK) {
        var pK;
        let aK;
        try {
          aK = await this.wanted(KK)
        } catch (AK) {
          return void(this.pending.get(KK) === wK && this.giveUp(KK, wK, iK, AK))
        }
        this.pending.get(KK) === wK && (aK.inPlaceOf !== iK ? wK.ask || (null !== (pK = aK.url) && void 0 !== pK ? pK : void 0) !== this.drawn.get(KK) ? this.fetch(KK, wK, aK.url, aK.inPlaceOf) : this.pending.delete(KK) : this.fallBack(KK, wK, iK, tK(iK)))
      }
      EU(KK, wK) {
        const iK = {
          url: void 0,
          ask: wK,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(KK, iK);
        for (let pK = this.ready.length - 1; pK >= 0; pK--) this.ready[pK].file === KK && this.ready.splice(pK, 1);
        return iK
      }
      async wanted(KK) {
        const wK = await this.files.url(KK);
        return null !== wK && this.refusedPack.get(KK) === wK ? {
          url: await this.files.shippedUrl(KK),
          inPlaceOf: wK
        } : {
          url: wK,
          inPlaceOf: void 0
        }
      }
      fetchWanted(KK, wK) {
        const iK = this.files.url(KK);
        iK instanceof Promise ? iK.then((iK => {
          this.fetchFound(KK, wK, iK)
        }), (iK => {
          this.pending.get(KK) === wK && this.giveUp(KK, wK, "", iK)
        })) : this.fetchFound(KK, wK, iK)
      }
      fetchFound(KK, wK, iK) {
        null !== iK && this.refusedPack.get(KK) === iK ? Promise.resolve(this.files.shippedUrl(KK)).then((pK => {
          this.fetch(KK, wK, pK, iK)
        }), (pK => {
          this.pending.get(KK) === wK && this.giveUp(KK, wK, iK, pK)
        })) : this.fetch(KK, wK, iK)
      }
      fetch(KK, wK, iK, pK) {
        this.pending.get(KK) === wK && (wK.url = iK, wK.inPlaceOf = pK, null !== iK ? this.load(KK, wK, iK) : this.buildFile(KK, wK, "", UK))
      }
      load(KK, wK, iK) {
        const pK = this.fU.get(KK);
        (null === pK || void 0 === pK ? void 0 : pK.url) !== iK ? this.fetchFile(iK).then((pK => {
          var aK, AK;
          this.pending.get(KK) === wK && (this.keptTotal += pK.byteLength - (null !== (aK = null === (AK = this.fU.get(KK)) || void 0 === AK ? void 0 : AK.glb.byteLength) && void 0 !== aK ? aK : 0), this.fU.set(KK, {
            url: iK,
            glb: pK
          }), this.buildFile(KK, wK, iK, pK))
        }), (pK => {
          this.pending.get(KK) === wK && this.fallBack(KK, wK, iK, pK)
        })) : this.buildFile(KK, wK, iK, pK.glb)
      }
      buildFile(KK, wK, iK, pK) {
        let aK = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const AK = pK.byteLength > 0 && (0, XK.l)(iK) ? (KK | XK.b) >>> 0 : KK;
        this.queueRecord(KK, wK, iK, pK, this.build(AK, pK), aK)
      }
      queueRecord(KK, wK, iK, pK, AK, XK) {
        AK.then((AK => {
          if (this.pending.get(KK) !== wK) return;
          if (aK.z + (0, aK.Qe)(AK.byteLength) > aK.fd) return void this.ringRefused(KK, wK, iK, new vK(`${RK(iK)}'s record is ${AK.byteLength-VK.e} bytes, past the cmd ring's ${aK.fd}`), XK);
          const rK = {
            file: KK,
            url: iK,
            payload: AK,
            glb: pK,
            attempt: wK
          };
          XK ? this.ready.unshift(rK) : this.ready.push(rK)
        }))
      }
      async fallBack(KK, wK, iK, pK) {
        var aK;
        let AK = null,
          XK = pK;
        try {
          AK = await this.files.shippedUrl(KK)
        } catch (VK) {
          XK = VK
        }
        this.pending.get(KK) === wK && (null !== AK && AK !== iK ? (null === (aK = this.onPackFileFailed) || void 0 === aK || aK.call(this, KK, pK), wK.ask || this.drawn.get(KK) !== AK ? (wK.url = AK, wK.inPlaceOf = iK, this.load(KK, wK, AK)) : this.pending.delete(KK)) : this.giveUp(KK, wK, iK, XK))
      }
      ringRefused(KK, wK, iK, pK) {
        let aK = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, XK.l)(iK) ? this.fallBack(KK, wK, iK, pK): this.giveUp(KK, wK, iK, pK, aK)
      }
      giveUp(KK, wK, iK, aK) {
        let AK = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: KK,
          url: RK(iK),
          error: aK,
          startup: this.startupLeft.has(KK)
        }), wK.ask || !this.drawn.has(KK) ? (0, pK.N)(aK) ? this.queueRecord(KK, wK, iK, UK, Promise.resolve((0, VK.r)(KK, (0, rK.k)(aK))), AK) : this.buildFile(KK, wK, iK, UK, AK) : this.pending.delete(KK)
      }
      async resendIfChanged(KK) {
        var wK;
        if (0 !== (KK & XK.f)) return;
        let iK;
        try {
          iK = await this.wanted(KK)
        } catch {
          return
        }(null !== (wK = iK.url) && void 0 !== wK ? wK : void 0) === this.drawn.get(KK) || this.pending.has(KK) || this.written.has(KK) || this.fetch(KK, this.EU(KK, !1), iK.url, iK.inPlaceOf)
      }
      drain(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === KK) return;
        let iK = 0,
          pK = 0;
        for (; pK < this.ready.length && iK < 262144;) {
          const XK = this.ready[pK];
          if (this.written.has(XK.file)) {
            pK++;
            continue
          }
          const rK = this.nextSeq;
          new DataView(XK.payload.buffer, XK.payload.byteOffset, XK.payload.byteLength).setUint32(VK.i, rK, !0);
          const UK = XK.attempt.held && XK.glb.byteLength > 0 && this.drawn.get(XK.file) === XK.url;
          if (KK(QK, UK ? 1 : 0, XK.payload)) {
            if (this.nextSeq = rK >= WK - 1 ? 1 : rK + 1, this.ready.splice(pK, 1), iK += XK.payload.byteLength, this.pending.delete(XK.file), this.startupLeft.delete(XK.file), this.written.set(XK.file, {
                seq: rK,
                url: XK.url,
                empty: 0 === XK.glb.byteLength,
                failed: (0, VK.m)(XK.payload),
                attempt: XK.attempt
              }), XK.glb.byteLength > 0) try {
              var aK;
              null === (aK = this.onWritten) || void 0 === aK || aK.call(this, XK.file, XK.glb)
            } catch (AK) {
              console.warn("ModelFeed: reading the file's images failed", AK)
            }
          } else {
            if (null === wK || 0 === XK.glb.byteLength || wK(XK.payload.byteLength)) return;
            this.ready.splice(pK, 1);
            const KK = new vK(`${RK(XK.url)}'s record is ${XK.payload.byteLength-VK.e} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(XK.file, XK.attempt, XK.url, KK, !0)
          }
        }
      }
    }

    function tK(KK) {
      return new sK(`presentation refused ${RK(KK)}`)
    }

    function RK(KK) {
      return KK.startsWith("data:") ? `${KK.slice(0,Math.min(Math.max(KK.indexOf(","),5),64))},...` : KK
    }
  },
  42450: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      f: () => AK,
      i: () => WK,
      l: () => VK,
      p: () => QK,
      s: () => rK
    });
    var pK = iK(4155),
      aK = iK(6843);
    const AK = 2147483648,
      XK = 1073741824;

    function VK(KK) {
      return KK.startsWith("data:")
    }

    function rK(KK) {
      let {
        onTableFailed: wK,
        packUrl: iK
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      QK().catch((KK => {
        null === wK || void 0 === wK || wK(KK)
      }));
      const pK = async wK => (await QK()).fileUrl((wK & ~AK) >>> 0, KK);
      return {
        startup: [],
        url: async KK => {
          if (iK && 0 === (KK & AK)) {
            const wK = await QK(),
              pK = wK.filePackName(KK),
              aK = null === pK || "lifeform" === wK.fileSource(KK) ? null : iK(pK);
            if (null !== aK) return aK
          }
          return pK(KK)
        },
        shippedUrl: pK
      }
    }

    function QK() {
      return iK.e(60).then((() => iK(45808)))
    }
    async function WK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return KK.startsWith("data:") ? (0, aK.d)(KK.slice(KK.indexOf(",") + 1), wK) : (0, pK.G)(KK, {
        spare: wK
      })
    }
  },
  42455: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => QK,
      i: () => WK,
      m: () => tK,
      q: () => RK,
      r: () => sK,
      u: () => vK,
      w: () => jK
    });
    const pK = 826427981,
      aK = 0,
      AK = 1,
      XK = 2,
      VK = 44,
      rK = 58,
      QK = 8,
      WK = 4;

    function UK(KK, wK, iK) {
      const aK = (new TextEncoder).encode(iK),
        AK = QK + 4 * (wK.length + 2),
        XK = new Uint8Array(AK + (aK.byteLength + 3 & -4)),
        VK = new DataView(XK.buffer);
      return VK.setUint32(0, KK, !0), VK.setUint32(QK, pK, !0), wK.forEach(((KK, wK) => {
        VK.setUint32(QK + 4 * (wK + 1), KK, !0)
      })), VK.setUint32(AK - 4, aK.byteLength, !0), XK.set(aK, AK), XK
    }

    function vK(KK, wK) {
      return UK(KK, [XK], wK)
    }

    function sK(KK, wK) {
      return UK(KK, [AK, rK], wK)
    }

    function jK(KK, wK) {
      return UK(KK, [AK, VK], wK)
    }

    function tK(KK) {
      const wK = QK;
      if (KK.byteLength < wK + 8) return !1;
      const iK = new DataView(KK.buffer, KK.byteOffset, KK.byteLength);
      return iK.getUint32(wK, !0) === pK && iK.getUint32(wK + 4, !0) !== aK
    }

    function RK(KK) {
      const wK = QK;
      if (KK.byteLength < wK + 12) return !1;
      const iK = new DataView(KK.buffer, KK.byteOffset, KK.byteLength);
      return iK.getUint32(wK, !0) === pK && iK.getUint32(wK + 4, !0) === AK && iK.getUint32(wK + 8, !0) === VK
    }
  },
  42220: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      c: () => WK,
      d: () => XK,
      h: () => rK
    });
    var pK = iK(42030);
    class aK extends Error {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${KK}: the module trapped${iK?" in an earlier call":""}: ${String(wK)}`, {
          cause: wK
        }), this.site = KK, this.trap = wK, this.earlier = iK, this.name = "ModuleTrapError", wK instanceof Error && void 0 !== wK.stack && (this.stack = `${this.name}: ${this.message}\n${wK.stack}`)
      }
    }
    const AK = new WeakMap;

    function XK(KK) {
      return AK.has(KK)
    }

    function VK(KK, wK) {
      AK.has(KK) || AK.set(KK, wK)
    }

    function rK(KK, wK) {
      return !!(0, pK.i)(wK) && (VK(KK, wK), !0)
    }
    const QK = [
      ["error", KK => KK.error],
      ["unhandledrejection", KK => KK.reason]
    ];

    function WK(KK, wK, iK) {
      let XK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return AK.has(KK) ? Promise.reject(new aK(wK, AK.get(KK), !0)) : new Promise(((AK, rK) => {
        const WK = iK => {
            VK(KK, iK), sK(), rK(new aK(wK, iK))
          },
          UK = KK => {
            KK instanceof WebAssembly.RuntimeError ? WK(KK) : (sK(), rK(KK))
          },
          vK = QK.map((KK => {
            let [wK, iK] = KK;
            return [wK, KK => {
              const wK = iK(KK);
              (0, pK.i)(wK) && WK(wK)
            }]
          })),
          sK = () => {
            for (const [KK, wK] of vK) null === XK || void 0 === XK || XK.removeEventListener(KK, wK)
          };
        for (const [KK, wK] of vK) null === XK || void 0 === XK || XK.addEventListener(KK, wK);
        let jK;
        try {
          jK = iK()
        } catch (tK) {
          return void UK(tK)
        }
        jK.then((KK => {
          sK(), AK(KK)
        }), UK)
      }))
    }
  },
  42303: (KK, wK, iK) => {
    iK.d(wK, {
      C: () => qK,
      D: () => gK,
      H: () => lK,
      J: () => iw,
      N: () => ww,
      P: () => pw,
      T: () => OK,
      W: () => ZK,
      Z: () => MK,
      e: () => eK,
      h: () => oK,
      k: () => nK,
      l: () => GK,
      m: () => mK,
      q: () => SK,
      r: () => TK,
      s: () => yK,
      v: () => xK,
      z: () => IK
    });
    var pK = iK(857),
      aK = iK(8645),
      AK = iK(42310),
      XK = iK(42319);
    const VK = 1,
      rK = 18,
      QK = 19,
      WK = 20,
      UK = 21,
      vK = 22,
      sK = 25,
      jK = 23,
      tK = 24,
      RK = {
        [VK]: "link",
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
        [rK]: "retry linked",
        [QK]: "fallback linked",
        [WK]: "fallback failed",
        [UK]: "link stalled",
        [vK]: "link left pending",
        [jK]: "moved to general",
        [tK]: "moved to unlit",
        [sK]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function cK(KK, wK, iK) {
      return KK === rK ? "program retry" : KK === VK ? "program link" : KK === UK ? "program link stall" : KK === vK ? "program link pending" : KK === sK ? "program preview link pending" : KK === QK || KK === WK || KK === jK || KK === tK ? `program ${wK} ${iK}` : "program"
    }
    const PK = 6,
      uK = 7,
      YK = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [PK]: "meshes pack retry recovered",
        [uK]: "meshes pack retry failed"
      };

    function qK(KK, wK) {
      return KK !== aK.J.RenderInternal ? null : wK === PK ? "recovered" : wK === uK ? "failed" : null
    }

    function gK(KK, wK) {
      return void 0 !== KK && null !== wK && KK.includes("model code") ? `${wK} pack: ${KK}` : KK
    }

    function IK(KK) {
      return "recovered" === KK ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const LK = {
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
      HK = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      hK = 13,
      NK = 14,
      bK = 15,
      CK = {
        [hK]: "underwater twins path",
        [bK]: "underwater twins built"
      };

    function DK(KK) {
      return KK >>> 8 & 15
    }

    function JK(KK) {
      var wK;
      return null !== (wK = pK.Ac[KK - 1]) && void 0 !== wK ? wK : null
    }

    function MK(KK, wK) {
      if (KK !== aK.J.RenderSerialLinks || (255 & wK) !== hK) return null;
      const iK = DK(wK);
      if (0 === iK) return "twins_on";
      const pK = JK(iK);
      return null === pK ? null : `twins_off_${pK}`
    }

    function OK(KK) {
      var wK;
      const iK = null === (wK = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== KK && void 0 !== KK ? KK : "")) || void 0 === wK ? void 0 : wK[1];
      return null !== iK && void 0 !== iK ? iK : null
    }
    const dK = {
        11: "none read after view",
        12: "some read after view"
      },
      fK = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...dK,
        ...CK,
        [NK]: "underwater twins tripped"
      },
      eK = 16,
      oK = 17,
      FK = 5;

    function ZK(KK, wK, iK) {
      return KK === aK.J.RenderSerialLinks && (wK & (1 << FK) - 1) === iK ? wK >>> FK : null
    }

    function xK(KK, wK) {
      return KK === aK.J.RenderSerialLinks && (255 & wK) === NK
    }

    function yK(KK, wK) {
      return KK === aK.J.RenderSerialLinks && (void 0 !== CK[255 & wK] || null !== ZK(KK, wK, eK) || null !== ZK(KK, wK, oK))
    }
    const zK = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function SK(KK, wK) {
      return KK === aK.J.RenderSerialLinks && void 0 !== dK[wK]
    }

    function mK(KK, wK) {
      return KK === aK.J.RenderInternal && (wK >>> 8 & 255) === vK
    }

    function TK(KK, wK) {
      return KK === aK.J.RenderInternal && (wK >>> 8 & 255) === sK
    }

    function GK(KK, wK) {
      return KK === aK.J.RenderSerialLinks && void 0 !== zK[15 & wK]
    }
    const EK = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function kK(KK, wK) {
      var iK;
      return null !== (iK = KK[wK]) && void 0 !== iK ? iK : (0, XK.b)(wK)
    }

    function lK() {
      return (0, XK.b)((0, AK.c)())
    }

    function nK(KK, wK) {
      switch (KK) {
        case aK.J.RenderSceneRowNotDrawn:
          return {
            words: ` ${kK(LK,wK)}`, instance: String(wK), group: String(KK)
          };
        case aK.J.RenderChunkMeshNotDrawn: {
          const iK = 0 === (128 & wK) ? "" : " shortage",
            pK = wK >>> 8;
          return {
            words: ` ${kK(HK,127&wK)}${iK}${0===pK?"":` kind ${(0,XK.b)(pK)}`}`,
            instance: String(wK),
            group: String(KK)
          }
        }
        case aK.J.RenderInternal: {
          const iK = kK(YK, 255 & wK),
            pK = wK >>> 8 & 255;
          if (0 === pK) {
            const pK = qK(KK, wK);
            return null !== pK ? {
              words: ` ${iK}`,
              instance: String(wK),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: pK
              }
            } : {
              words: ` ${iK}`,
              instance: String(wK),
              group: String(KK)
            }
          }
          const aK = kK(RK, pK),
            AK = wK >>> 16;
          return {
            words: ` ${iK} ${aK} program ${(0,XK.b)(AK)}`,
            instance: `${iK} ${aK} ${AK}`,
            group: cK(pK, aK, iK),
            gpuDetails: {
              programFailure: aK,
              program: String(AK)
            }
          }
        }
        case aK.J.RenderSerialLinks: {
          if (GK(KK, wK)) {
            const KK = function(KK) {
              const wK = (wK, iK) => (0, XK.b)(KK >>> wK & (1 << iK) - 1),
                iK = KK >>> 30 & 1 ? " restored" : "";
              return `link census ${zK[15&KK]} linked ${wK(22,8)} failed ${wK(4,6)} retried ${wK(10,6)} fallback ${wK(16,6)}${iK}`
            }(wK);
            return {
              words: ` ${KK}`,
              instance: String(15 & wK),
              group: "link census",
              gpuDetails: {
                linkCensus: KK
              }
            }
          }
          const iK = 255 & wK;
          if (iK === NK || void 0 !== CK[iK]) {
            const aK = kK(fK, iK),
              AK = iK === NK ? function(KK) {
                var wK;
                const iK = DK(KK),
                  aK = {
                    twinsTrip: null !== (wK = JK(iK)) && void 0 !== wK ? wK : String(iK)
                  },
                  AK = pK.yc[(KK >>> 12 & 15) - 1];
                return void 0 !== AK && (aK.twinsCall = AK, aK.twinsCallMs = String(KK >>> 16)), aK
              }(wK) : void 0;
            return {
              words: ` ${aK}`,
              instance: String(iK),
              group: String(KK),
              gpuDetails: {
                serialLinks: aK,
                ...AK
              },
              countContext: AK
            }
          }
          const aK = ZK(KK, wK, eK),
            AK = ZK(KK, wK, oK),
            VK = null !== aK ? `underwater twins ready ${aK} ms after view` : null !== AK ? `underwater twins slowest step ${AK} ms` : kK(fK, wK);
          return {
            words: ` ${VK}`,
            instance: String(wK),
            group: String(KK),
            gpuDetails: {
              serialLinks: VK
            }
          }
        }
        case aK.J.RenderGlErrorAfterRestore: {
          const iK = kK(EK, 65535 & wK),
            pK = wK >>> 16,
            aK = 65535 !== pK;
          return {
            words: ` ${iK}${aK?` program ${(0,XK.b)(pK)}`:""}`,
            instance: String(wK),
            group: String(KK),
            gpuDetails: aK ? {
              glError: iK,
              program: String(pK)
            } : {
              glError: iK
            }
          }
        }
        default:
          return null
      }
    }
    const BK = 2,
      Kw = new Map;

    function ww(KK) {
      let {
        group: wK,
        instance: iK
      } = KK, pK = Kw.get(wK);
      return void 0 === pK && (pK = [], Kw.set(wK, pK)), !pK.includes(iK) && (pK.length >= BK || (pK.push(iK), !1))
    }

    function iw() {
      return Kw.size > 0
    }

    function pw() {
      Kw.clear()
    }
  },
  42416: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => hK,
      f: () => OK
    });
    var pK = iK(6484),
      aK = iK(6489),
      AK = iK(2434),
      XK = iK(29),
      VK = iK(7371),
      rK = iK(6417),
      QK = iK(905),
      WK = iK(36),
      UK = (iK(6456), iK(6468));
    const vK = "lowFullModelDraw";

    function sK() {
      const KK = (0, QK.t)(),
        wK = null === KK ? void 0 : function(KK) {
          return "adreno_6" === KK ? (0, UK.i)() ? .1 : 1 : "adreno_7" === KK ? .1 : void 0
        }(KK);
      return void 0 !== wK && function() {
        const KK = WK.f.getItem(vK);
        if ("number" === typeof KK && KK >= 0 && KK < 1) return KK;
        const wK = Math.random();
        return WK.f.setItem(vK, wK), wK
      }() >= wK
    }
    var jK = iK(8645),
      tK = iK(42421),
      RK = iK(42426),
      cK = iK(11221);

    function PK(KK, wK) {
      const iK = RK.o[wK.policy];
      if (void 0 !== wK.builtIn) return KK.setShaderPackPreset((0, pK.e)(wK.builtIn, wK.plantless), iK);
      const aK = (0, cK.c)(wK.variants);
      return KK.setShaderPack(aK.variantFlags, aK.hooks, aK.moduleCodes, (0, RK.C)(wK.layers), iK, wK.keepCircleShadows)
    }
    var uK = iK(42432);
    const YK = 0,
      qK = 1,
      gK = 2,
      IK = 3,
      LK = 4,
      HK = "shaderPack:failedToCompile";
    class hK extends Error {
      constructor(KK) {
        super(`the shader pack can't run in this game: ${KK}`), this.messageKey = KK, this.name = "ShaderPackJoinError"
      }
    }
    let NK = !1;
    const bK = "strict";

    function CK(KK) {
      var wK;
      return null !== (wK = KK.harnessPolicy) && void 0 !== wK ? wK : bK
    }
    class DK {
      constructor(KK) {
        this.deps = KK, this.pagePack = void 0, this.loaded = null, this.policy = bK, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = KK.load().catch((wK => (KK.warn("the shader pack could not load: the game draws without it", wK), {
          status: "none"
        }))).then((async KK => (this.loaded = KK, "active" === KK.status && (this.handOverToPreviews(KK.pack, CK(KK)), this.policy = await this.homePolicy(KK), this.handOver()), KK)))
      }
      async join(KK) {
        this.leave();
        const wK = this.game,
          [iK, AK] = await Promise.all([this.pagePack, this.policyOf(KK)]);
        if (wK !== this.game || "none" === iK.status || NK) return null;
        const XK = "active" === iK.status ? (0, pK.q)(iK.pack, AK) : (0, aK.l)(iK.variants, AK);
        if (XK && "active" === iK.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (XK) {
          const KK = this.cantRun(iK, AK);
          if (null !== KK) return KK
        } else if ("blocked" === iK.status || null === this.packCore()) return null;
        return this.policy = AK, this.handOver(), XK && this.refused ? HK : (this.joined = !0, this.offInThisGame = !XK, null)
      }
      async joinWithoutGame() {
        this.leave();
        const KK = await this.pagePack;
        if ("active" !== KK.status || NK) return;
        const wK = CK(KK);
        wK !== this.policy && (this.policy = wK, this.handOver())
      }
      async replay(KK) {
        var wK;
        const iK = this.join(KK);
        this.replayGame = this.game;
        const pK = await iK;
        null === pK ? (await (null === (wK = this.deps.looks) || void 0 === wK ? void 0 : wK.ensure(this.joinedGlLook()).catch((KK => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", KK)
        }))), this.playable()) : this.deps.failInGame(pK, !1)
      }
      cantRun(KK, wK) {
        const {
          noWebGpu: iK
        } = this.deps, pK = this.packCore();
        if ("blocked" === KK.status) {
          return "shaderPack:failedUnchecked" === KK.messageKey && null === pK && iK.noAdapter ? iK.messageKey : KK.messageKey
        }
        return this.refused || this.failedPolicies.has(wK) ? HK : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !NK
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const KK = this.codeInJoinedGame();
        return null === KK ? null : (0, uK.f)(KK, this.policy)
      }
      implInJoinedGame() {
        const KK = this.codeInJoinedGame();
        return null === KK ? null : (0, uK.d)(KK)
      }
      codeInJoinedGame() {
        var KK;
        return this.runsInJoinedGame() && "active" === (null === (KK = this.loaded) || void 0 === KK ? void 0 : KK.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(HK);
          else {
            null !== this.couldntRun ? this.notify(VK.e, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [KK, wK] of this.fallbackPolicies) wK.has(this.policy) && this.notifyFallback(KK)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(KK) {
        for (const {
            code: wK,
            detail: iK
          }
          of KK) {
          if (wK !== jK.J.RenderShaderPackNotRun) continue;
          const KK = 255 & iK;
          if (null === this.deps.looks || KK === IK) switch (KK) {
            case YK:
              this.refused = !0, this.failed();
              break;
            case qK:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case gK:
            case LK: {
              const wK = KK === LK ? "sky" : "model";
              let iK = this.fallbackPolicies.get(wK);
              iK || (iK = new Set, this.fallbackPolicies.set(wK, iK)), iK.add(this.policy), this.playing && this.notifyFallback(wK);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (NK) return;
        NK = !0, this.deps.droppedToClassic();
        const {
          looks: KK,
          core: wK,
          previews: iK
        } = this.deps, pK = () => {
          for (const KK of [wK, iK]) null !== KK && KK.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === KK) return void pK();
        (async () => {
          for (let iK = 1;; iK++) try {
            return void await KK.ensure("classic")
          } catch (wK) {
            if (3 === iK) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", wK);
            await (0, AK.e)(2e3)
          }
        })().finally(pK)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(HK) : this.failedWhileJoining = !0)
      }
      fail(KK) {
        const wK = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(KK, wK)
      }
      notifyFallback(KK) {
        this.notified.has(KK) || (this.notified.add(KK), this.notify(VK.k[KK].notice))
      }
      notify(KK, wK) {
        const iK = this.game;
        this.deps.notify(KK, (() => iK === this.game && this.joined), wK)
      }
      packCore() {
        const KK = this.loaded;
        return null === this.deps.looks || "active" === (null === KK || void 0 === KK ? void 0 : KK.status) && void 0 !== KK.pack.builtIn ? this.deps.core : null
      }
      handOver() {
        var KK;
        const wK = this.packCore();
        null !== wK && "active" === (null === (KK = this.loaded) || void 0 === KK ? void 0 : KK.status) && (PK(wK, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(KK, wK) {
        const {
          previews: iK
        } = this.deps;
        null === iK || null !== this.deps.looks && void 0 === KK.builtIn || PK(iK, {
          ...KK,
          policy: wK
        })
      }
      homePolicy(KK) {
        const wK = this.deps.likelyGame();
        return null !== KK.harnessPolicy || null === wK ? Promise.resolve(CK(KK)) : this.policyOf(wK)
      }
      policyOf(KK) {
        return this.deps.policyOf(KK).catch((KK => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", KK), bK)))
      }
    }
    const JK = "wasmShaderPackNotice";
    let MK = !1;

    function OK(KK, wK, aK, AK, QK) {
      let WK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const UK = "compatibility_mode" === (null === QK || void 0 === QK ? void 0 : QK.reason),
        vK = UK ? null : KK,
        jK = UK ? null : wK,
        RK = Promise.all([Promise.resolve().then((() => iK(6438))), Promise.resolve().then((() => iK(6471)))]).then((KK => {
          let [{
            noteShaderPackPresetRenderer: wK
          }, {
            noteShaderPackPresetV2Renderer: iK,
            presetV2RendererOf: pK
          }] = KK;
          wK((() => Promise.resolve(null !== vK && "webgpu" === (null === QK || void 0 === QK ? void 0 : QK.backend)))), iK(pK(null !== vK, QK))
        })).catch((KK => {
          AK("the shader pack preset test could not load", KK)
        }));
      return MK || (MK = !0, XK.m.subscribe(JK, (KK => {
        let {
          translationKey: wK,
          stillCurrent: iK,
          reasonKey: pK
        } = KK;
        iK() && XK.m.OU("chat", (0, VK.o)(wK, pK))
      }))), new DK({
        load: async () => (await RK, async function(KK, wK) {
          const {
            shaderPackPage: aK,
            harnessShaderPackMode: AK
          } = await iK.e(166).then((() => iK(42657))), XK = await aK.load();
          if ("active" !== XK.status) return XK;
          const {
            pack: VK
          } = XK;
          if (void 0 !== VK.builtIn) {
            if (null !== KK) {
              if (NK) return {
                status: "none"
              };
              try {
                await KK.ensure("low")
              } catch (QK) {
                return wK("WebGL2's built-in Low look did not load: the page draws the default's", QK), {
                  status: "none"
                }
              }
            }
            const iK = (0, pK.j)(VK.builtIn) && (null !== KK || sK());
            return {
              status: "active",
              pack: {
                builtIn: VK.builtIn,
                plantless: iK
              },
              harnessPolicy: AK()
            }
          }
          const {
            shaderPackTextures: rK
          } = await iK.e(167).then((() => iK(11216)));
          return {
            status: "active",
            pack: {
              variants: VK.variants,
              layers: rK().layers,
              keepCircleShadows: VK.keepCircleShadows
            },
            harnessPolicy: AK()
          }
        }(WK, AK)),
        policyOf: dK,
        likelyGame: tK.i,
        core: vK,
        previews: jK,
        noWebGpu: aK,
        notify: (KK, wK, iK) => {
          const pK = {
            translationKey: KK,
            stillCurrent: wK,
            reasonKey: iK
          };
          XK.m.OU(JK, pK, !0)
        },
        failInGame: (KK, wK) => {
          wK && Promise.all([iK.e(166), iK.e(328)]).then((() => iK(44576))).then((KK => {
            let {
              reportShaderPackFailedInGame: wK
            } = KK;
            wK()
          })).catch((KK => {
            AK("the shader pack's failure could not be reported", KK)
          })), XK.m.OU(VK.i, KK)
        },
        looks: WK,
        droppedToClassic: () => {
          (0, rK.h)(), Promise.all([iK.e(166), iK.e(328)]).then((() => iK(44576))).then((KK => {
            let {
              reportLowDroppedToClassic: wK
            } = KK;
            wK()
          })).catch((KK => {
            AK("the built-in Low's drop to the default look could not be reported", KK)
          }))
        },
        warn: AK
      })
    }
    async function dK(KK) {
      var wK;
      const [{
        shaderPackPage: pK,
        harnessShaderPackMode: aK
      }, {
        getShaderPackPolicy: AK
      }] = await Promise.all([iK.e(166).then((() => iK(42657))), iK.e(329).then((() => iK(54871)))]);
      return await pK.load(), null !== (wK = aK()) && void 0 !== wK ? wK : AK(KK)
    }
  },
  42327: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      c: () => AK
    });
    var pK = iK(8638);
    const aK = new Map([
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

    function AK(KK) {
      const wK = aK.get(KK >>> pK.Rd.STORE_SHIFT);
      return void 0 === wK ? "unnamed store full" : `${wK} full at ${KK&pK.Rd.ROWS}`
    }

    function XK(KK) {
      return "store " + (KK >>> pK.Rd.STORE_SHIFT)
    }
  },
  42459: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK,
      d: () => RK,
      f: () => rK,
      g: () => QK,
      k: () => WK,
      o: () => vK
    });
    var pK = iK(42090),
      aK = iK(42461);
    const AK = "atlas:",
      XK = 3e4;
    class VK extends Error {
      constructor(KK, wK) {
        super(`fetching ${KK} answered HTTP ${wK}`), this.url = KK, this.status = wK, this.name = "TerrainTextureFetchError"
      }
    }

    function rK(KK) {
      if (!KK.startsWith(AK)) return null;
      const wK = Number(KK.slice(AK.length));
      return Number.isInteger(wK) && wK >= 0 ? wK : null
    }
    async function QK() {
      const KK = await iK.e(9).then((() => iK(40069)));
      return {
        atlasSheets: KK.blockAtlasUrls,
        texture: wK => {
          var iK, pK, AK;
          return null !== (iK = null !== (pK = null !== (AK = KK.animatedBlockTextures[wK]) && void 0 !== AK ? AK : KK.rotatedBlockTextures[wK]) && void 0 !== pK ? pK : aK.b[wK]) && void 0 !== iK ? iK : null
        }
      }
    }
    async function WK(KK) {
      const wK = new AbortController,
        iK = setTimeout((() => {
          wK.abort(new DOMException(`${KK} took over ${XK} ms`, "TimeoutError"))
        }), XK);
      let pK;
      try {
        const iK = await fetch(KK, {
          signal: wK.signal
        });
        if (!iK.ok) throw new VK(KK, iK.status);
        pK = await iK.blob()
      } finally {
        clearTimeout(iK)
      }
      const aK = await createImageBitmap(pK, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return vK(aK)
      } finally {
        aK.close()
      }
    }
    const UK = 8192;

    function vK(KK) {
      const {
        width: wK,
        height: iK
      } = KK, aK = Math.max(1, Math.min(iK, UK)), AK = (0, pK.g)(wK, aK, {
        willReadFrequently: !0
      });
      if (!AK) throw new Error("no 2D context to read the texture back");
      AK.globalCompositeOperation = "copy";
      const XK = new Uint8Array(wK * iK * 4);
      for (let pK = 0; pK < iK; pK += aK) {
        const VK = Math.min(aK, iK - pK);
        AK.drawImage(KK, 0, pK, wK, VK, 0, 0, wK, VK), XK.set(AK.getImageData(0, 0, wK, VK).data, pK * wK * 4)
      }
      return {
        width: wK,
        height: iK,
        pixels: XK
      }
    }
    async function sK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : WK;
      const pK = [],
        aK = await Promise.all(KK.map((async KK => {
          var aK, XK;
          const VK = null !== (aK = null === (XK = wK.decoded) || void 0 === XK ? void 0 : XK.call(wK, KK)) && void 0 !== aK ? aK : null,
            QK = null === VK ? function(KK, wK) {
              if (KK.startsWith(AK)) {
                var iK;
                const pK = rK(KK);
                return null === pK ? null : null !== (iK = wK.atlasSheets[pK]) && void 0 !== iK ? iK : null
              }
              return wK.texture(KK)
            }(KK, wK) : null,
            WK = null !== VK && void 0 !== VK ? VK : null === QK ? null : iK(QK);
          if (null === WK) return pK.push({
            name: KK,
            url: QK,
            error: new Error(`no URL for terrain texture ${KK}`)
          }), null;
          try {
            const wK = await WK;
            if (wK.pixels.byteLength !== wK.width * wK.height * 4) throw new Error(`decoded ${wK.pixels.byteLength} bytes for ${wK.width}x${wK.height} texels`);
            return {
              name: KK,
              texture: wK
            }
          } catch (UK) {
            return pK.push({
              name: KK,
              url: QK,
              error: UK
            }), null
          }
        }))),
        XK = aK.filter((KK => null !== KK)),
        VK = new Uint32Array(2 * XK.length);
      XK.forEach(((KK, wK) => {
        let {
          texture: iK
        } = KK;
        VK[2 * wK] = iK.width, VK[2 * wK + 1] = iK.height
      }));
      return {
        handOver: {
          names: XK.map((KK => {
            let {
              name: wK
            } = KK;
            return wK
          })),
          textures: XK.map((KK => {
            let {
              texture: wK
            } = KK;
            return wK.pixels
          })),
          sizes: VK
        },
        failures: pK
      }
    }
    const jK = [2e3, 1e4, 3e4, 6e4, 12e4];

    function tK() {}
    class RK {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jK,
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = KK, this.retryMs = wK, this.keepBelow = iK, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QK,
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const pK = ++this.started,
          aK = {
            decode: iK.decode,
            wholeAtlas: iK.wholeAtlas
          };
        return this.loadAndHandOver(wK, aK, KK, (() => {
          var KK;
          return pK < this.landed || !1 === (null === (KK = iK.wanted) || void 0 === KK ? void 0 : KK.call(iK))
        }), {
          onTaken: (KK, iK) => {
            this.landed = pK, this.current = {
              mine: pK,
              sources: wK,
              load: aK,
              fU: KK,
              failed: iK
            }
          }
        })
      }
      restore(KK) {
        var wK;
        const iK = this.current;
        if (null === iK) return Promise.resolve(null);
        if ((null === (wK = this.restoring) || void 0 === wK ? void 0 : wK.mine) === iK.mine) return this.restoring.done;
        const pK = {
          mine: iK.mine,
          done: this.restoreLanded(iK, KK).finally((() => {
            this.restoring === pK && (this.restoring = null)
          }))
        };
        return this.restoring = pK, pK.done
      }
      async restoreLanded(KK, wK) {
        const iK = () => this.landed !== KK.mine,
          {
            fU: pK
          } = KK;
        if (null !== pK) return this.stopped() ? null : this.core.setTerrainTextures(pK.names, pK.textures, pK.sizes);
        let aK = wK;
        for (let AK = 0;; AK++) {
          const wK = this.retryMs.at(AK),
            pK = {
              allOrNothingExcept: void 0 === wK ? void 0 : KK.failed
            },
            XK = await this.loadAndHandOver(KK.sources, KK.load, aK, iK, pK);
          if (!1 !== XK || void 0 === wK || this.stopped()) return XK;
          if (aK = tK, await new Promise((KK => {
              setTimeout(KK, wK)
            })), iK()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(KK, wK, iK, pK) {
        let aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const AK = this.core.terrainTextureNames();
        var XK;
        if (0 === AK.length) return null === (XK = aK.onTaken) || void 0 === XK || XK.call(aK, null, new Set), !0;
        let VK, QK;
        try {
          VK = await KK(), QK = await sK(AK, VK, wK.decode)
        } catch (RK) {
          return pK() ? null : (iK({
            name: null,
            url: null,
            error: RK
          }), !1)
        }
        if (pK() || this.stopped()) return null;
        for (const rK of QK.failures) iK(rK);
        const WK = aK.allOrNothingExcept;
        if (void 0 !== WK && QK.failures.some((KK => {
            let {
              name: wK
            } = KK;
            return null === wK || !WK.has(wK)
          })) || !0 === wK.wholeAtlas && QK.failures.some((KK => {
            let {
              name: wK
            } = KK;
            return null === wK || null !== rK(wK)
          }))) return !1;
        const {
          handOver: UK
        } = QK, vK = function(KK) {
          return KK.textures.reduce(((KK, wK) => KK + wK.byteLength), 0)
        }(UK) < this.keepBelow, jK = this.core.setTerrainTextures(UK.names, UK.textures, UK.sizes, vK ? void 0 : () => {
          !async function(KK, wK) {
            await wK;
            for (const {
                buffer: pK
              }
              of KK) {
              const KK = pK;
              var iK;
              if (!KK.detached) null === (iK = KK.transfer) || void 0 === iK || iK.call(KK, 0)
            }
          }(UK.textures, VK.heldUntil)
        });
        if (jK) {
          var tK;
          const KK = new Set(QK.failures.flatMap((KK => {
            let {
              name: wK
            } = KK;
            return null === wK ? [] : [wK]
          })));
          null === (tK = aK.onTaken) || void 0 === tK || tK.call(aK, vK ? UK : null, KK)
        }
        return jK
      }
    }
  },
  42469: (KK, wK, iK) => {
    function pK(KK) {
      return "fetch" === KK || "timeout" === KK || "integrity" === KK ? "download" : "browser"
    }
    iK.d(wK, {
      e: () => aK,
      f: () => vK,
      j: () => sK,
      n: () => tK,
      p: () => UK,
      q: () => WK,
      t: () => jK,
      w: () => pK,
      y: () => QK
    });
    const aK = "https://discord.gg/playbloxd",
      AK = {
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
      XK = {
        first: "wasmUnsupported:graphicsLostHelpApp",
        still: "wasmUnsupported:stillBlockedHelpApp"
      },
      VK = {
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
          iphone: AK.iphone,
          chromebook: AK.chromebook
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

    function rK(KK, wK, iK) {
      return "noContext" === KK || "openBrowser" === wK ? AK[wK] : "app" === wK ? XK : VK[iK]["iphone" === wK || "chromebook" === wK ? wK : "closeBrowser"]
    }

    function QK(KK, wK) {
      const iK = "app" === wK;
      return "download" === KK ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === KK || "noContext" === KK || "graphicsLost" === KK ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${KK}Title`,
        help: "memory" === KK ? "wasmUnsupported:memory" + (iK ? "HelpApp" : "Help") : rK(KK, wK, "last").first,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back",
        ..."memory" !== KK && {
          noGraphics: KK
        }
      } : {
        icon: "face-dizzy",
        title: iK ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: iK ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === KK ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function WK(KK, wK) {
      return {
        ...QK(KK, wK),
        help: rK(KK, wK, "last").still
      }
    }

    function UK(KK, wK, iK) {
      let {
        stillNone: pK,
        keepsTrying: aK,
        framed: AK
      } = iK;
      const XK = rK(KK, wK, AK ? "framed" : "waiting"),
        VK = {
          ...QK(KK, wK),
          help: pK ? XK.still : XK.first
        };
      return aK ? {
        ...VK,
        note: "wasmUnsupported:keepsTrying"
      } : VK
    }

    function vK(KK, wK) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: wK ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: KK.code
        },
        discordLink: wK,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function sK(KK, wK, iK) {
      const pK = wK ? "wasmScreens:glOpenLostHelpApp" : iK ? "wasmScreens:glOpenLostHelp" : "wasmScreens:glOpenLostHelpNoDiscord";
      return {
        ...vK(KK, iK),
        help: pK
      }
    }

    function jK() {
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

    function tK(KK, wK, iK) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: iK ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: KK.reason
        },
        discordLink: null === KK.name,
        confirm: wK ? "general:reconnect" : KK.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  42310: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => rK,
      e: () => QK
    });
    var pK = iK(96),
      aK = iK(7557);
    const AK = "webgpuPipeline";

    function XK(KK) {
      return KK.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let VK = null;

    function rK() {
      if (null === VK) try {
        KK = (0, pK.getBrowserName)(), wK = (0, pK.getBrowserVersion)(), iK = (0, pK.getOperatingSystem)(), aK = (0, pK.getOperatingSystemVersion)(), VK = `${KK.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===wK?"unknown":XK(wK)}-${iK}${void 0===aK?"":`_${XK(aK)}`}`
      } catch (AK) {
        console.warn("The user agent couldn't be read for its browser code", AK), VK = "unknown"
      }
      var KK, wK, iK, aK;
      return VK
    }

    function QK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const wK = `WGPU-${rK()}`,
        pK = (KK, pK) => {
          const {
            reason: XK,
            message: VK
          } = pK, rK = String(VK);
          if ((0, aK.q)(XK, rK)) return;
          const QK = {
            pipeline: null !== KK && void 0 !== KK ? KK : "",
            reason: String(XK),
            browserMessage: rK
          };
          Promise.resolve().then((() => iK(42292))).then((KK => {
            let {
              reportCrash: iK
            } = KK;
            iK({
              kind: "coreError",
              code: wK,
              site: AK,
              fatal: !1,
              message: `${QK.pipeline} ${QK.reason}: ${QK.browserMessage}`,
              details: QK,
              error: pK
            })
          })).catch((KK => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", KK)
          }))
        },
        XK = KK.createRenderPipelineAsync;
      KK.createRenderPipelineAsync = function(KK) {
        return XK.call(this, KK).catch((wK => {
          throw pK(KK.label, wK), wK
        }))
      };
      const VK = KK.createComputePipelineAsync;
      KK.createComputePipelineAsync = function(KK) {
        return VK.call(this, KK).catch((wK => {
          throw pK(KK.label, wK), wK
        }))
      }
    }
  },
  8773: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => jK,
      E: () => tK,
      I: () => AK,
      L: () => VK,
      P: () => QK,
      d: () => XK,
      g: () => aK,
      i: () => UK,
      m: () => vK,
      q: () => RK,
      s: () => rK,
      t: () => pK,
      x: () => sK
    });
    const pK = ["public", "unlisted", "private"],
      aK = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      AK = 20,
      XK = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      VK = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      rK = ["default", "customSchematic"],
      QK = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      WK = ["survival", "peaceful", "creative"],
      UK = ["default", "flat", "twoDimensions", "skyGrid"],
      vK = ["dayNight", "fallDamage", "survivalGuns"],
      sK = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function jK(KK) {
      return WK.includes(KK)
    }

    function tK(KK) {
      return UK.includes(KK)
    }
    const RK = ["global", "perLobby", "none"]
  },
  11221: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => bK,
      e: () => CK,
      h: () => HK,
      l: () => LK
    });
    var pK = iK(6489);
    const aK = 8,
      AK = 3,
      XK = 1,
      VK = 2,
      rK = 4,
      QK = 8,
      WK = 16,
      UK = 32,
      vK = 64,
      sK = 128,
      jK = 256,
      tK = 512,
      RK = 1024,
      cK = 2048,
      PK = 4096,
      uK = 16384,
      YK = 32768,
      qK = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", pK.i, pK.e];

    function gK(KK) {
      if (!KK) return 0;
      const wK = qK.indexOf(KK);
      if (wK <= 0) throw new Error(`"${KK}" is not a shader pack hook function`);
      return wK
    }

    function IK(KK) {
      if (0 === KK) return null;
      const wK = qK[KK];
      if (void 0 === wK) throw new Error(`${KK} is not a shader pack hook function id`);
      return wK
    }

    function LK(KK) {
      const wK = pK.b.length;
      return {
        strict: KK >= wK,
        program: pK.b[KK % wK]
      }
    }

    function HK(KK) {
      return Number(KK.strict) * pK.b.length + pK.b.indexOf(KK.program)
    }

    function hK(KK) {
      return "" === KK ? [] : KK.split(" ")
    }

    function NK(KK) {
      if (null === KK) return 0;
      if (KK === pK.i) return jK;
      if (KK === pK.e) return tK;
      throw new Error(`"${KK}" is not what bloxdSky calls`)
    }

    function bK(KK) {
      const wK = {
        variantFlags: new Uint16Array(aK),
        hooks: new Uint8Array(aK * AK),
        moduleCodes: Array(aK).fill(""),
        reads: Array(2 * aK).fill("")
      };
      for (const iK of KK) {
        const KK = HK(iK.key),
          pK = (KK, wK) => null === iK.hooks.surface || iK.reads.fragment.includes(KK) ? 0 : wK;
        wK.variantFlags[KK] = (iK.sceneDepth ? XK : 0) | (iK.movesVertices ? VK : 0) | (iK.sunShadow ? rK : 0) | (iK.airShadow ? QK : 0) | (iK.discards ? WK : 0) | pK("localPosition", UK) | pK("enchantSpeed", vK) | pK("enchantTier", sK) | NK(iK.sky) | (iK.noise ? RK : 0) | (iK.stars ? cK : 0) | (iK.fogsLast ? PK : 0) | (iK.texel ? uK : 0) | (iK.skyCells ? YK : 0), wK.hooks[KK * AK] = gK(iK.hooks.vertex), wK.hooks[KK * AK + 1] = gK(iK.hooks.surface), wK.hooks[KK * AK + 2] = gK(iK.hooks.light), wK.moduleCodes[KK] = iK.moduleCode, wK.reads[2 * KK] = iK.reads.vertex.join(" "), wK.reads[2 * KK + 1] = iK.reads.fragment.join(" ")
      }
      if (KK.some((KK => void 0 !== KK.retryModuleCode))) {
        const iK = Array(aK).fill("");
        for (const wK of KK) iK[HK(wK.key)] = wK.retryModuleCode ?? "";
        wK.moduleCodes.push(...iK)
      }
      return wK
    }

    function CK(KK) {
      const {
        hooks: wK,
        moduleCodes: iK,
        reads: UK
      } = KK;
      return Array.from(KK.variantFlags, ((KK, vK) => {
        const sK = vK * AK,
          qK = iK[aK + vK];
        return {
          key: LK(vK),
          hooks: {
            vertex: IK(wK[sK]),
            surface: IK(wK[sK + 1]),
            light: IK(wK[sK + 2])
          },
          moduleCode: iK[vK],
          sceneDepth: 0 !== (KK & XK),
          sunShadow: 0 !== (KK & rK),
          airShadow: 0 !== (KK & QK),
          movesVertices: 0 !== (KK & VK),
          discards: 0 !== (KK & WK),
          sky: 0 !== (KK & jK) ? pK.i : 0 !== (KK & tK) ? pK.e : null,
          noise: 0 !== (KK & RK),
          stars: 0 !== (KK & cK),
          fogsLast: 0 !== (KK & PK),
          texel: 0 !== (KK & uK),
          skyCells: 0 !== (KK & YK),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(iK[vK]),
          reads: {
            vertex: hK(UK[2 * vK]),
            fragment: hK(UK[2 * vK + 1])
          },
          ...qK ? {
            retryModuleCode: qK
          } : {}
        }
      }))
    }
  },
  42426: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => rK,
      B: () => XK,
      C: () => uK,
      D: () => RK,
      H: () => cK,
      K: () => PK,
      e: () => aK,
      g: () => pK,
      i: () => tK,
      m: () => sK,
      o: () => YK,
      s: () => WK,
      t: () => UK,
      u: () => AK,
      v: () => QK,
      w: () => VK
    });
    const pK = 3,
      aK = 0,
      AK = 1,
      XK = 2,
      VK = {
        uniform: 3,
        Gs: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      rK = 10,
      QK = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      WK = {
        texture: 14,
        sampler: 15
      },
      UK = 256,
      vK = "BloxdPackInputs",
      sK = "bloxdPackInputs",
      jK = [{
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
      tK = 80;

    function RK() {
      const KK = jK.map((KK => {
          let {
            name: wK,
            type: iK
          } = KK;
          return `    ${wK}: ${iK},\n`
        })).join(""),
        wK = `@group(${pK})`,
        iK = WK;
      return `struct ${vK} {\n${KK}}\n${wK} @binding(${aK}) var<uniform> ${sK}: ${vK};\n${wK} @binding(${iK.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${wK} @binding(${iK.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function cK() {
      const KK = new Uint8Array(UK * UK * 4);
      for (let wK = 0; wK < KK.length; wK++) {
        let iK = wK ^ wK >>> 16;
        iK = Math.imul(iK, 2146121005), iK ^= iK >>> 15, iK = Math.imul(iK, 2221713035), KK[wK] = (iK ^ iK >>> 16) >>> 24
      }
      return KK
    }

    function PK(KK, wK) {
      const iK = new DataView(KK, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, tK),
        [pK, aK, AK, XK, VK, rK] = jK;
      iK.setFloat32(pK.offset, wK.seconds, !0), iK.setUint32(aK.offset, wK.lit ? 1 : 0, !0);
      for (let QK = 0; QK < 3; QK++) iK.setInt32(AK.offset + 4 * QK, wK.renderOffset[QK], !0), iK.setFloat32(XK.offset + 4 * QK, wK.sunDirection[QK], !0), iK.setFloat32(VK.offset + 4 * QK, wK.eyePosition[QK], !0), iK.setFloat32(rK.offset + 4 * QK, wK.shadowDirection[QK], !0)
    }

    function uK(KK) {
      const wK = new Uint32Array(Math.max(1, KK.length));
      return KK.forEach(((KK, iK) => {
        let {
          id: pK,
          rotation: aK
        } = KK;
        wK[iK] = 65535 & pK | (3 & aK) << 16
      })), wK
    }
    const YK = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  42475: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => pK,
      c: () => AK,
      g: () => rK,
      h: () => XK,
      l: () => aK
    });
    const pK = /^alloc_failed (\d+) bytes$/;

    function aK(KK, wK) {
      return AK(KK, wK) ? `trap=alloc_failed ${wK} bytes` : `trap=${KK}`
    }

    function AK(KK, wK) {
      return "unreachable" === KK && wK > 0
    }

    function XK(KK, wK, iK) {
      const pK = function(KK) {
        return KK instanceof WebAssembly.RuntimeError ? /unreachable/i.test(KK.message) ? "unreachable" : /out of bounds/i.test(KK.message) ? "out_of_bounds" : "runtime_error" : (KK instanceof RangeError || KK instanceof Error && "InternalError" === KK.name) && /call stack|recursion/i.test(KK.message) ? "stack_overflow" : "js_error"
      }(KK);
      if ("unreachable" !== pK) return {
        kind: pK,
        panic: null,
        refusedBytes: 0
      };
      const aK = wK(),
        AK = iK();
      return {
        kind: pK,
        panic: AK > 0 ? null : aK,
        refusedBytes: AK
      }
    }
    const VK = 300;

    function rK(KK) {
      return KK.replace(/\s*\n\s*/g, " / ").slice(0, VK)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);