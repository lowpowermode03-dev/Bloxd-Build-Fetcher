export const id = 153;
export const ids = [151, 153];
export const modules = {
  13855: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      f: () => nD,
      i: () => TD,
      j: () => ID,
      l: () => uD,
      m: () => SD,
      o: () => yD
    });
    var cD = aD(879),
      mD = aD(8726);

    function kD(DD) {
      return TD(DD) === cD.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function TD(DD) {
      return "object" === typeof DD && null !== DD ? DD.code : void 0
    }
    const vD = new Set([cD.b.failedConnectionArgs.code, cD.b.failedConnectionArgs2.code, cD.b.failedConnectionArgs4.code, cD.b.failedConnectionArgs5.code]);

    function nD(DD) {
      return "refused" === (null === DD || void 0 === DD ? void 0 : DD.at) && vD.has(DD.code)
    }
    let sD = 0;

    function ID() {
      return sD++, 1 === sD ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function uD(DD) {
      var ED;
      return null !== (ED = Object.keys(mD.c).find((ED => mD.c[ED] === DD))) && void 0 !== ED ? ED : null
    }

    function yD(DD) {
      return "notWhitelisted" === DD ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const SD = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  42623: (DD, ED, aD) => {
    function cD(DD) {
      return String(DD).replace(/\d/g, (DD => String.fromCharCode(97 + Number(DD))))
    }
    aD.d(ED, {
      d: () => cD
    })
  },
  42676: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      f: () => TD
    });
    var cD = aD(42664);
    const mD = ["boot", "core_ready", "joined"];
    class kD {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = DD, this.frames = ED, this.onOver = aD, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = DD, this.step = aD, this.stepAtMs = DD, ED || this.show(DD), !0)
      }
      reach(DD, ED) {
        !this.open || mD.indexOf(DD) <= mD.indexOf(this.step) || (this.step = DD, this.stepAtMs = ED, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(ED - this.visibleFromMs, 0), this.visibleFromMs = ED, this.gap.restart(ED)))
      }
      pageShown(DD) {
        this.open && null === this.visibleFromMs && this.show(DD)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(DD, ED) {
        var aD, cD, mD, kD;
        const TD = this.startMs;
        if (null === TD || this.over) return null;
        const vD = null === this.visibleFromMs ? 0 : Math.max(ED - this.visibleFromMs, 0);
        if (this.visibleMs + vD < 2e3) return "hidden" !== DD ? this.done() : null !== this.visibleFromMs && (this.hide(ED), this.hides++), null;
        const nD = null === this.visibleFromMs ? null : this.gap.seen(ED),
          sD = {
            end: DD,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + vD,
            visibleMs: this.visibleMs + vD,
            waitedMs: Math.max(ED - TD, 0),
            stepWaitedMs: Math.max(ED - this.stepAtMs, 0),
            hides: this.hides,
            page: null === nD ? "" : this.gap.words(!1, ED),
            seenMs: null !== (aD = null === nD || void 0 === nD ? void 0 : nD.spanMs) && void 0 !== aD ? aD : 0,
            rafs: null !== (cD = null === nD || void 0 === nD ? void 0 : nD.rafs) && void 0 !== cD ? cD : 0,
            timers: null !== (mD = null === nD || void 0 === nD ? void 0 : nD.timers) && void 0 !== mD ? mD : 0,
            timerGapMs: null !== (kD = null === nD || void 0 === nD ? void 0 : nD.longestGapMs) && void 0 !== kD ? kD : 0
          };
        return this.done(), sD
      }
      show(DD) {
        this.visibleFromMs = DD, this.gap.restart(DD), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(DD) {
        if (null === this.visibleFromMs) return;
        const ED = Math.max(DD - this.visibleFromMs, 0);
        this.visibleMs += ED, this.stepVisibleMs += ED, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function TD(DD, ED) {
      const aD = [
        ["", `boot unshown, ${DD.step}, ended ${DD.end}`], ...ED.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...ED.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === ED.videoAd ? [] : [
          [", ", `ad:${ED.videoAd}`]
        ],
        [", ", `step visible ${(0,cD.l)(DD.stepVisibleMs)}`],
        [", ", `visible ${(0,cD.l)(DD.visibleMs)}`], ...DD.page.split(" ").filter((DD => "" !== DD)).map(((DD, ED) => [0 === ED ? ", " : " ", DD])), [", ", `waited ${(0,cD.l)(DD.waitedMs)}`], ...DD.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, cD.h)(aD)
    }
  },
  42706: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD,
      g: () => sD,
      h: () => vD,
      l: () => kD
    });
    var cD = aD(879),
      mD = aD(4191);

    function kD(DD) {
      const ED = DD.endsWith(cD.i);
      return {
        text: (ED ? DD.slice(0, -cD.i.length) : DD) || null,
        dropsCache: ED
      }
    }
    const TD = "Either your internet isn't working or this is a bug.";

    function vD(DD, ED) {
      const aD = sD(DD);
      return null !== aD.name && "" === cD.b[aD.name].text && null !== ED ? ED : aD.reason
    }
    const nD = "You were removed from the game.";

    function sD(DD) {
      var ED;
      let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const kD = null !== (ED = Object.keys(cD.b).find((ED => cD.b[ED].code === DD))) && void 0 !== ED ? ED : null;
      if (null === kD) return {
        code: DD,
        name: kD,
        reason: null !== aD && void 0 !== aD ? aD : `${TD}\nCode: ${DD}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: vD,
        canReconnect: sD = !1
      } = cD.b[kD], ID = DD === cD.b.outdatedVersion.code || DD === cD.b.loadRecaptchaError.code;
      return {
        code: DD,
        name: kD,
        reason: "" !== vD ? vD : null !== aD && void 0 !== aD ? aD : DD === cD.b.gameOrPluginKick.code ? nD : `Code: ${DD}`,
        canReconnect: sD,
        automaticallyReconnect: (0, mD.u)(DD),
        requiresRefresh: ID
      }
    }
  },
  42765: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cD
    });
    const cD = {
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
  42600: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => CD,
      d: () => FD,
      e: () => yD,
      i: () => uD
    });
    const cD = 2e3,
      mD = "unavailable";
    let kD = () => Promise.resolve().then((() => aD(2543))),
      TD = null,
      vD = null,
      nD = sD();

    function sD() {
      let DD = () => {};
      return {
        promise: new Promise((ED => {
          DD = () => {
            ED(null)
          }
        })),
        resolve: DD
      }
    }

    function ID() {
      if (null === TD) {
        const DD = kD();
        TD = DD, DD.then((ED => {
          TD === DD && (vD = ED)
        }), (() => {
          TD === DD && (TD = null)
        }))
      }
      return TD
    }

    function uD() {
      ID().catch((() => {}))
    }

    function yD() {
      nD.resolve()
    }

    function SD(DD, ED, aD, cD) {
      if (null === DD) return {
        errorKind: ED,
        fingerprint: mD,
        dedupe: `${ED}|${cD}`
      };
      const {
        fingerprint: kD
      } = DD.clientErrorKey(ED, aD, cD);
      return {
        errorKind: ED,
        fingerprint: kD,
        dedupe: kD
      }
    }

    function CD(DD, ED, aD, cD) {
      return null === vD ? cD ? (uD(), SD(null, DD, ED, aD)) : null : SD(vD, DD, ED, aD)
    }
    async function FD(DD, ED, aD) {
      let mD;
      const kD = new Promise((DD => {
        mD = setTimeout((() => {
          DD(null)
        }), cD)
      }));
      try {
        return SD(await Promise.race([ID(), kD, nD.promise]), DD, ED, aD)
      } catch {
        return SD(null, DD, ED, aD)
      } finally {
        clearTimeout(mD)
      }
    }
  },
  42596: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      BUILT_IN_ANIMATIONS_SITE: () => JE,
      CAMERA_DIRECTOR_SITE: () => zE,
      CORE_ERRORS_SITE: () => PE,
      EVENT_OVERFLOW_SITE: () => BE,
      FIRST_VIEW_SITE: () => oE,
      GPU_DEVICE_SITE: () => iE,
      GraphicsLostError: () => ac,
      HIDDEN_KILL_RETRY_WORDS: () => ym,
      HIDDEN_RESTORE_FALLBACK_WORDS: () => um,
      JOIN_SITE: () => GE,
      LEAVE_SITE: () => tE,
      MAIN_THREAD_SITE: () => LE,
      MODEL_FEED_SITE: () => KE,
      MODEL_POOL_SITE: () => HE,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => YE,
      NON_FATAL_REPORTS_PER_SESSION: () => Ca,
      PIXEL_N_CHANGE_MEASUREMENT: () => gc,
      PREVIEW_ANIMATIONS_SITE: () => qE,
      QUALITY_STEPS_SITE: () => fE,
      RENDER_RELOAD_SITE: () => rE,
      REQUEST_DEVICE_SITE: () => xE,
      TEXTURE_NAMES_SITE: () => QE,
      TEXTURE_PACK_FEED_SITE: () => RE,
      TEXTURE_PACK_SWAP_SITE: () => XE,
      TurnstilePageError: () => ec,
      WASM_LOAD_SITE: () => NE,
      countGlOpenBack: () => Sc,
      countRenderLost: () => Vm,
      crashError: () => wa,
      crashReportsSettled: () => La,
      deviceLossFields: () => Ya,
      deviceLossWords: () => Im,
      flushCrashReports: () => Xa,
      joinFailureCode: () => bc,
      loadRecoveryCode: () => vc,
      lokiTransport: () => gE,
      modelFailureCode: () => Gc,
      noteGlOpenFailure: () => yc,
      readTrap: () => ga,
      renderLoss: () => jm,
      renderReloadMessage: () => Sm,
      reportBootUnshown: () => Yc,
      reportCameraDirectorFault: () => Em,
      reportCoreErrors: () => za,
      reportCrash: () => Ma,
      reportDataLoadFailure: () => Am,
      reportDisconnect: () => Pc,
      reportDroppedRequiredLimits: () => Ic,
      reportEventOverflow: () => Jc,
      reportFirstViewNoTerrain: () => lc,
      reportFirstViewUnshown: () => hc,
      reportGlOpenReload: () => uc,
      reportGpuRefused: () => sc,
      reportHeldModel: () => Kc,
      reportHiddenRestoreDrew: () => sm,
      reportLightFault: () => xc,
      reportLoadRecovery: () => nc,
      reportLoadReload: () => jc,
      reportMainStall: () => Uc,
      reportMemoryShed: () => zc,
      reportModelFailure: () => tc,
      reportModelPoolFailure: () => Hc,
      reportModelsModuleRetry: () => Qc,
      reportNoBackendRetry: () => kc,
      reportNoGraphicsScreen: () => ta,
      reportPageJoinFailure: () => wc,
      reportPixelNChange: () => Zc,
      reportPrePictureStall: () => pc,
      reportQualityStepsThrew: () => Oc,
      reportReconnectGaveUp: () => Nc,
      reportRenderRecovery: () => Ga,
      reportRenderReload: () => Wm,
      reportReplayFault: () => Dm,
      reportStaleBuildReload: () => Nm,
      reportStoppedCore: () => Oa,
      reportTerrainTextureFailure: () => wm,
      reportTexturePackFeedLoadFailure: () => qc,
      reportTexturePackKeptOut: () => Bc,
      reportUnstreamedCoreLoad: () => Vc,
      reportUnusedSeat: () => Ac,
      reportWorkerLost: () => Rc,
      reportWorkerStartTimeout: () => dc,
      reportWorldgenGaveUp: () => ic,
      reportWorldgenLoadFailure: () => rc,
      reportWorldgenWorkerLost: () => Xc,
      reportWorldgenWorkerTrapped: () => Lc,
      resetCrashReports: () => xa,
      sendOffGameLoss: () => Qa,
      setCrashAdPreload: () => Ta,
      setCrashBackend: () => ka,
      setCrashCoreRecycles: () => va,
      setCrashScreen: () => Ea,
      setCrashTransport: () => dE,
      showCrash: () => Za,
      showJoinFailure: () => Wc,
      showUnsupported: () => cc,
      unknownSkyWords: () => ia,
      unsupportedCrashScreen: () => mc,
      warmCrashCounts: () => Pa
    });
    var cD = aD(144),
      mD = aD(120),
      kD = aD(1815),
      TD = aD(1656),
      vD = aD(1665),
      nD = aD(2566),
      sD = aD(925),
      ID = aD(7656),
      uD = aD(2559),
      yD = aD(7436),
      SD = aD(42600),
      CD = aD(1276);
    const FD = "wasm client fatal panic",
      jD = 120,
      VD = 160,
      eD = new RegExp(`^(?:${["called `Option::unwrap\\(\\)` on a `None` value","index out of bounds: the len is \\d+ but the index is \\d+","range (?:start|end) index \\d+ out of range for slice of length \\d+","slice index starts at \\d+ but ends at \\d+","attempt to (?:add|subtract|multiply|divide|negate|shift left|shift right|calculate the remainder)[a-z ]*","(?:RefCell )?already (?:mutably )?borrowed","internal error: entered unreachable code","not (?:yet )?implemented","capacity overflow","explicit panic"].join("|")})`),
      bD = /^(called `Result::unwrap\(\)` on an `Err` value|a WebGPU call failed): JsValue\((.*)/,
      WD = /^\w{1,40}: (?:GPU\w+\.\w+: [A-Za-z ]+|Failed to execute '\w+' on 'GPU\w+')/,
      wD = /^TypeError: (?:(?:null|undefined) is not an object \(evaluating '[\w$.()[\], ]{1,80}'\)|Cannot read properties of (?:null|undefined) \(reading '\w{1,40}'\))/;

    function MD(DD) {
      var ED, aD, cD, mD, kD, TD;
      const [, vD, nD] = null !== (ED = bD.exec(DD)) && void 0 !== ED ? ED : [];
      var sD;
      if (void 0 === nD) return null === (sD = eD.exec(DD)) || void 0 === sD ? void 0 : sD[0];
      const ID = "a WebGPU call failed" === vD ? null === (aD = /^\w{1,40}(?=:)/.exec(nD)) || void 0 === aD ? void 0 : aD[0] : void 0;
      return null !== (cD = null !== (mD = null === (kD = WD.exec(nD)) || void 0 === kD ? void 0 : kD[0]) && void 0 !== mD ? mD : null === (TD = wD.exec(nD)) || void 0 === TD ? void 0 : TD[0]) && void 0 !== cD ? cD : ID && `${ID}: withheld`
    }

    function AD(DD) {
      var ED, aD;
      const [, cD, mD] = null !== (ED = /^panicked at (\S+?:\d+:\d+):?\s*(.*)/.exec(DD)) && void 0 !== ED ? ED : [];
      return void 0 === cD || void 0 === mD ? {
        at: "unknown",
        words: "withheld"
      } : {
        at: cD.slice(-jD),
        words: (null !== (aD = MD(mD)) && void 0 !== aD ? aD : "withheld").slice(0, VD)
      }
    }
    let PD = !1;
    var ND = aD(8576),
      GD = aD(42609),
      tD = aD(42623),
      KD = aD(42625),
      HD = aD(4191),
      QD = aD(2551);

    function rD() {
      var DD;
      return null !== (DD = (0, sD.w)()) && void 0 !== DD ? DD : "unknown"
    }
    var qD = aD(7602),
      BD = aD(806),
      JD = aD(104),
      RD = aD(771),
      XD = aD(4194),
      oD = aD(10341),
      LD = aD(1144),
      xD = aD(1254),
      iD = aD(42632),
      zD = aD(42664),
      fD = aD(42676),
      lD = aD(6959),
      hD = aD(42683),
      YD = aD(42692),
      UD = aD(8578);
    const pD = new Map([
        [UD.z.SetCamDir, "set_cam_dir"],
        [UD.z.SetCameraZoom, "set_camera_zoom"],
        [UD.z.PlayerZoom, "player_zoom_option"],
        [UD.z.ForcedDirection, "forced_camera_direction_option"],
        [448, "third_person_for"],
        [UD.z.ScriptedPose, "scripted_pose"],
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
      gD = new Map([
        [UD.B.Length, "length"],
        [UD.B.NotFinite, "not_finite"],
        [UD.B.ZeroDirection, "zero_direction"],
        [UD.B.OutOfRange, "out_of_range"],
        [UD.B.UnknownKind, "unknown_kind"]
      ]);

    function ZD(DD, ED) {
      var aD, cD;
      if (DD !== ND.Z.CameraCmdBad) return;
      const mD = 65535 & ED,
        kD = ED >>> 16;
      return {
        lastErrorDetail: `${null!==(aD=pD.get(mD))&&void 0!==aD?aD:`cmd_${mD}`}:${null!==(cD=gD.get(kD))&&void 0!==cD?cD:`kind_${kD}`}`
      }
    }
    var OD = aD(42694),
      dD = aD(42701),
      DE = aD(42580),
      EE = aD(4146),
      aE = aD(4148),
      cE = aD(42735);
    const mE = 99999,
      kE = 999999,
      TE = 9999999,
      vE = 999999999;

    function nE(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mE;
      return null === DD || void 0 === DD ? "none" : String(Math.min(ED, Math.max(0, Math.round(DD))))
    }
    var sE = aD(42673),
      IE = aD(42761),
      uE = aD(42770);
    const yE = 250,
      SE = 16;

    function CE(DD, ED) {
      const aD = performance.now(),
        cD = (DD, ED) => performance.now() - aD < yE ? function(DD, ED) {
          let aD = null;
          try {
            const cD = document.createElement("canvas");
            if (cD.width = SE, cD.height = SE, aD = cD.getContext(DD, ED), null === aD) return "none";
            if (aD.isContextLost()) return "lost";
            aD.clearColor(1, 0, 1, 1), aD.clear(aD.COLOR_BUFFER_BIT);
            const mD = new Uint8Array(4);
            return aD.readPixels(0, 0, 1, 1, aD.RGBA, aD.UNSIGNED_BYTE, mD), aD.isContextLost() ? "lost" : "255,0,255,255" === mD.join() ? "alive" : "wrong"
          } catch {
            return "threw"
          } finally {
            try {
              var cD, mD;
              null === (cD = aD) || void 0 === cD || null === (mD = cD.getExtension("WEBGL_lose_context")) || void 0 === mD || mD.loseContext()
            } catch {}
          }
        }(DD, ED) : "skipped";
      return {
        game: cD(DD, {
          alpha: !0,
          premultipliedAlpha: !0,
          antialias: ED,
          depth: !0,
          stencil: !1,
          preserveDrawingBuffer: !1,
          powerPreference: RD.b
        }),
        plain: cD("webgl2", {
          antialias: !1
        }),
        webgl1: cD("webgl", {
          antialias: !1
        })
      }
    }
    var FE = aD(42777),
      jE = aD(42524),
      VE = aD(42785),
      eE = aD(6922),
      bE = aD(42789),
      WE = aD(42519),
      wE = aD(42313),
      ME = aD(42796);
    const AE = "[bloxd-wasm-client]",
      PE = "coreErrors",
      NE = "wasmLoad",
      GE = "join",
      tE = "leave",
      KE = "modelFeed",
      HE = "modelWorkerPool",
      QE = "textureNames",
      rE = "renderReload",
      qE = "previewAnimations",
      BE = "eventOverflow",
      JE = "builtInAnimations",
      RE = "texturePackFeed",
      XE = "texturePackSwap",
      oE = "firstView",
      LE = "mainThread",
      xE = "requestDevice",
      iE = "gpuDevice",
      zE = "cameraDirector",
      fE = "qualitySteps",
      lE = 300,
      hE = 64,
      YE = 8;
    let UE = 0;
    const pE = new Set,
      gE = (DD, ED) => {
        const aD = na[DD.kind],
          cD = {
            backend: aa,
            adPreload: ca,
            coreRecycles: ma
          };
        if (null === aD) return void ZE(DD, ED, cD, null);
        const mD = (0, SD.b)(aD, DD.message, DD.code, DD.fatal);
        null === mD ? Ra("Loki", (async () => {
          ZE(DD, ED, cD, await (0, SD.d)(aD, DD.message, DD.code))
        })) : ZE(DD, ED, cD, mD)
      };

    function ZE(DD, ED, aD, cD) {
      let {
        backend: mD,
        adPreload: kD,
        coreRecycles: TD
      } = aD;
      const {
        kind: nD,
        code: sD,
        site: ID,
        fatal: yD,
        details: SD
      } = DD;
      if (!yD)
        if (null === cD || (0, uD.e)(cD.errorKind) || pE.has(cD.dedupe)) {
          if (UE >= YE) return;
          UE++
        } else pE.add(cD.dedupe);
      const CD = {
        ...SD,
        kind: nD,
        code: sD,
        site: ID,
        fatal: String(yD),
        backend: mD
      };
      kD && (CD.adPreload = "true"), TD > 0 && (CD.coreRecycles = String(TD)), null !== cD && (CD.errorKind = cD.errorKind, CD.fingerprint = cD.fingerprint), ED instanceof Error && "string" === typeof ED.stack && (CD.causeStack = ED.stack.slice(0, 2e3)), (0, vD.jW)(wa(DD, ED), CD)
    }
    let OE = gE;

    function dE(DD) {
      const ED = OE;
      return OE = DD, ED
    }
    let Da = () => {};

    function Ea(DD) {
      const ED = Da;
      return Da = DD, ED
    }
    let aa = "unpicked",
      ca = !1,
      ma = 0;

    function ka(DD) {
      aa = DD
    }

    function Ta(DD) {
      ca = DD
    }

    function va(DD) {
      ma = DD
    }
    const na = {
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
      sa = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      Ia = new Set(["unstreamedLoad", "glOpenMeasure", "hiddenRestoreDrew", "gpuRefused"]),
      ua = new Set(["linkCensus", "linksReadAfterView", "pixelNChange", "glOpenMeasure", "prePictureStall", "hiddenRestoreDrew", "gpuRefused"]);

    function ya(DD) {
      return ua.has(DD) || Ia.has(DD)
    }
    let Sa = !1;
    const Ca = 20,
      Fa = new Map;
    let ja = 0,
      Va = 0;
    const ea = new Set;
    let ba = null;
    const Wa = new Set;

    function wa(DD, ED) {
      const aD = Object.assign(new Error(`${DD.code}: ${DD.message}`), {
        name: "WasmClientCrash",
        cause: null !== ED && void 0 !== ED ? ED : void 0
      });
      return ED instanceof Error && ED.stack && (aD.stack = ED.stack), aD
    }

    function Ma(DD) {
      var ED, cD;
      const {
        kind: mD,
        code: kD,
        site: TD,
        fatal: vD,
        message: sD,
        error: ID
      } = DD, uD = !1 !== DD.toTransport && !Ia.has(mD), yD = !vD && uD && !ua.has(mD), SD = {
        kind: mD,
        code: kD,
        site: TD,
        fatal: vD,
        message: sD,
        details: null !== (ED = DD.details) && void 0 !== ED ? ED : {}
      };
      void 0 !== DD.countContext && (SD.countContext = DD.countContext);
      const CD = `${kD}@${TD}${void 0===DD.instance?"":`#${DD.instance}`}${vD?"!":""}`,
        FD = (null !== (cD = Fa.get(CD)) && void 0 !== cD ? cD : 0) + 1;
      if (Fa.set(CD, FD), 1 === FD && (ya(mD) || Ja((() => {
          const ED = DD.countAs;
          void 0 === ED || ea.has(ED.errorKind) ? (0, nD.k)(mD, kD, sD) : (0, nD.h)(ED.errorKind, ED.code, `${ED.error.name}: ${ED.error.message}`)
        }))), void 0 !== DD.countAs && 1 === FD && Na(DD.countAs), FD > 1 ? 0 === (FD & FD - 1) && Ja((() => {
          console.warn(`${AE} ${kD} at ${TD} reported ${FD} times`)
        })) : yD && ja >= Ca ? Ja((() => {
          console.warn(`${AE} ${mD} ${kD} at ${TD}: ${sD} (not sent: the session's ${Ca} went)`, SD.details, null !== ID && void 0 !== ID ? ID : "")
        })) : (yD && ja++, function(DD, ED, cD, mD) {
          var kD, TD;
          const {
            kind: vD,
            code: sD,
            site: ID,
            fatal: uD,
            message: yD,
            details: SD
          } = DD;
          Ja((() => {
            (uD ? console.error : console.warn)(`${AE} ${vD} ${sD} at ${ID}: ${yD}`, SD, null !== ED && void 0 !== ED ? ED : "")
          }));
          const CD = sa[vD],
            FD = null !== (kD = null !== (TD = na[vD]) && void 0 !== TD ? TD : CD) && void 0 !== kD ? kD : null;
          mD || null === FD || Aa((async () => {
            const {
              reportCappedWasmFailure: ED,
              reportUncappedWasmFailure: cD,
              reportWasmFailure: mD
            } = await aD.e(306).then((() => aD(42304))), kD = ua.has(vD) ? cD : void 0 === CD ? mD : ED, TD = function(DD) {
              let {
                kind: ED,
                site: aD,
                fatal: cD,
                details: mD,
                countContext: kD
              } = DD;
              if ("crash" !== ED) return kD;
              return {
                ...mD,
                site: aD,
                fatal: String(cD)
              }
            }(DD), ID = () => {
              void 0 === TD ? kD(FD, yD, sD) : kD(FD, yD, sD, TD)
            };
            ya(vD) ? (0, nD.c)(ID) : ID()
          }));
          cD && Ja((() => {
            OE(DD, ED)
          }))
        }(SD, ID, uD, void 0 !== DD.countAs)), vD) {
        var jD;
        const ED = null !== (jD = DD.screen) && void 0 !== jD ? jD : {
          text: (0, VE.e)(SD, !0),
          reload: !0,
          stillBlocked: null
        };
        Ja((() => {
          Da(ED)
        }))
      }
      return SD
    }

    function Aa(DD) {
      Ra("counts", (async () => {
        null !== (0, xD.v)() && (await DD(), Sa = !0)
      }))
    }

    function Pa() {
      aD.e(306).then((() => aD(42304))).catch((DD => {
        console.warn(`${AE} the counts' module didn't load ahead`, DD)
      }))
    }

    function Na(DD) {
      ea.has(DD.errorKind) || (ea.add(DD.errorKind), Aa((async () => {
        const {
          reportClientError: ED
        } = await Promise.resolve().then((() => aD(2536)));
        ED(DD.errorKind, DD.error, DD.code, !0, void 0, DD.fields)
      })))
    }

    function Ga(DD, ED) {
      Ra("render_lost", (async () => {
        const [{
          reportClientError: cD
        }, {
          CAPPED_COUNTS_VISIT_CAP: mD
        }] = await Promise.all([Promise.resolve().then((() => aD(2536))), aD.e(306).then((() => aD(42304)))]);
        cD("render_lost", ED, DD, !0, mD)
      }))
    }

    function ta(DD, ED) {
      const {
        noGraphics: cD
      } = DD;
      if (void 0 === cD) return;
      const mD = null !== ba;
      ba = qa(DD), mD || Aa((async () => {
        const {
          reportAnalyticsClick: DD
        } = await Promise.resolve().then((() => aD(2040)));
        DD({
          id: "play.no_graphics_screen",
          value: `${cD}:${(0,JD.isMobileApp)()?"app":"web"}:${ED}`
        })
      }))
    }
    const Ka = 10;
    let Ha = [];

    function Qa(DD) {
      Ra("counts", (async () => {
        null === (0, xD.v)() ? (0 === Ha.length && (0, xD.n)((() => {
          const DD = Ha;
          Ha = [], Ra("counts", (() => ra(DD)))
        })), Ha.length < Ka && Ha.push({
          ...DD,
          idle: !0
        })) : await ra([DD])
      }))
    }
    async function ra(DD) {
      const {
        reportOffGameLoss: ED
      } = await aD.e(359).then((() => aD(46150)));
      for (const aD of DD) ED(aD);
      Sa = !0
    }

    function qa(DD) {
      let {
        noGraphics: ED,
        help: aD
      } = DD;
      return void 0 === ED ? null : `${ED}:${aD.slice(aD.indexOf(":")+1)}`
    }

    function Ba(DD, ED) {
      return null === ED ? DD : {
        ...DD,
        noGlScreen: ED
      }
    }

    function Ja(DD) {
      try {
        DD()
      } catch (ED) {
        try {
          console.warn(`${AE} could not send a report`, ED)
        } catch {}
      }
    }

    function Ra(DD, ED) {
      try {
        const aD = ED().catch((ED => {
          console.warn(`${AE} could not send the report to ${DD}`, ED)
        })).finally((() => {
          Wa.delete(aD)
        }));
        Wa.add(aD)
      } catch (aD) {
        console.warn(`${AE} could not send the report to ${DD}`, aD)
      }
    }
    async function Xa(DD) {
      let ED;
      (0, SD.e)();
      const aD = new Promise((aD => {
        ED = setTimeout(aD, DD)
      }));
      await Promise.race([oa(), aD]), clearTimeout(ED)
    }
    async function oa() {
      if (await Promise.allSettled([...Wa]), Sa) try {
        const {
          flushClientAnalyticsEvents: DD
        } = await Promise.resolve().then((() => aD(2057)));
        await DD()
      } catch (DD) {
        console.warn(`${AE} could not send the counts`, DD)
      }
    }
    async function La() {
      for (; Wa.size > 0;) await Promise.allSettled([...Wa])
    }

    function xa() {
      Fa.clear(), ba = null, ja = 0, Sa = !1, UE = 0, pE.clear(), Va = 0, ea.clear(), Ha = [], PD = !1, (0, GD.H)()
    }

    function ia(DD) {
      const ED = "object" === typeof DD && null !== DD ? DD.type : DD;
      return "string" !== typeof ED ? "sky not named" : `sky ${JSON.stringify(Array.from(ED).slice(0,hE).join(""))}`
    }

    function za(DD, ED, aD, cD, mD, kD) {
      Va += ED;
      for (const {
          code: uD,
          detail: yD
        }
        of DD) {
        var vD, nD, sD;
        const DD = (0, ND.Ge)(uD),
          ED = (0, GD.s)(uD, yD),
          SD = ED || (0, GD.m)(uD, yD),
          CD = (0, GD.y)(uD, yD),
          FD = ED ? "CORE-RenderPreviewLinkPending" : SD ? "CORE-RenderLinkPending" : null !== CD ? (0, GD.x)(CD) : `CORE-${DD}`,
          jD = (0, GD.j)(uD, yD),
          VD = null === cD || void 0 === cD ? void 0 : cD(uD, yD),
          eD = void 0 !== (null === jD || void 0 === jD ? void 0 : jD.gpuDetails),
          bD = eD ? null === (vD = (0, RD.q)()) || void 0 === vD ? void 0 : vD.renderer : void 0,
          WD = eD ? ` ${(0,GD.B)()}` : "",
          wD = Array.from([bD && `gpu ${(0,tD.d)(bD)}`, VD].filter(Boolean).join("; ")).slice(0, lE).join(""),
          MD = `core error ${DD}${null!==(nD=null===jD||void 0===jD?void 0:jD.words)&&void 0!==nD?nD:""}${WD}${wD?`: ${wD}`:""}`,
          AD = uD === ND.Z.RenderDeviceLost ? kD : void 0,
          PD = (0, YD.h)(uD, yD),
          HD = ZD(uD, yD),
          QD = AD ? la({
            ...AD
          }) : null !== PD && void 0 !== PD ? PD : HD,
          rD = {
            errorCode: String(uD),
            detail: String(yD),
            droppedBefore: String(Va),
            wasmBuild: aD.wasm,
            clientVersion: aD.client,
            ...null === jD || void 0 === jD ? void 0 : jD.gpuDetails,
            ...Ya(uD, yD),
            ...AD,
            ...PD,
            ...HD
          };
        if ((0, GD.w)(uD, yD) && (0, ID.j)(), (0, GD.v)(uD, yD)) {
          const DD = (0, GD.L)(uD, yD, GD.e);
          null !== DD && (0, ID.d)(DD);
          const ED = (0, GD.L)(uD, yD, GD.i);
          null !== ED && (0, ID.h)(ED), Ja((() => {
            console.info(`${AE} coreError ${FD}: ${MD} (not sent: a session's underwater twins note, no failure)`, rD);
            const DD = (0, GD.O)(uD, yD);
            null !== DD && (0, TD._)({
              path: DD,
              atMs: performance.now()
            })
          }))
        } else null !== jD && (0, GD.E)(jD) ? Ja((() => {
          console.warn(`${AE} coreError ${FD}: ${MD} (not sent: the session's render warnings of its kind went)`, rD)
        })) : ha(uD) ? Ja((() => {
          console.warn(`${AE} coreError ${FD}: ${MD} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, rD)
        })) : Ma({
          kind: SD || "recovered" === CD ? "recovered" : pa(uD, yD),
          code: FD,
          site: PE,
          fatal: !1,
          message: MD,
          details: rD,
          instance: uD === ND.Z.PresentationStateFull ? (0, KD.e)(yD) : null !== (sD = null === jD || void 0 === jD ? void 0 : jD.instance) && void 0 !== sD ? sD : Ua(uD, yD, mD),
          countContext: null !== jD && void 0 !== jD && jD.countContext ? fa(jD.countContext, VD) : QD
        })
      }
    }

    function fa(DD, ED) {
      const aD = {
          ...DD
        },
        cD = "link_read" === DD.twinsCall ? (0, GD.J)(ED) : null;
      return null !== cD && (aD.twinsProgram = cD), la(aD)
    }

    function la(DD) {
      const ED = (0, sD.e)();
      return null !== ED && (DD.gpuFamily = ED), DD
    }

    function ha(DD) {
      if (DD !== ND.Z.AudioUnknownSound && DD !== ND.Z.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: ED,
        lobbyName: aD
      } = (0, kD.e)();
      return null !== ED && (!!(0, cD.k)(ED) || DD === ND.Z.AudioUnknownSound && (0, mD.i)(ED, aD))
    }

    function Ya(DD, ED) {
      if (DD !== ND.Z.RenderDeviceLost) return;
      const aD = ED >>> ND.db.LINKS_IN_FLIGHT_SHIFT & ND.db.LINKS_IN_FLIGHT_MAX,
        cD = ED >>> ND.db.OLDEST_LINK_SHIFT & ND.db.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(aD),
        oldestLinkMs: String(cD * ND.db.OLDEST_LINK_UNIT_MS)
      }
    }

    function Ua(DD, ED, aD) {
      if (DD === ND.Z.RenderDeviceLost) return null !== aD && void 0 !== aD ? aD : 0 !== (ED & ND.db.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function pa(DD, ED) {
      return DD === ND.Z.JobsHeapGaveUp ? "meshHeap" : (0, GD.q)(DD, ED) ? "linksReadAfterView" : (0, GD.k)(DD, ED) ? "linkCensus" : "coreError"
    }

    function ga(DD) {
      return (0, bE.i)(DD instanceof WE.b ? DD.trap : DD, EE.z, EE.ab)
    }

    function Za(DD, ED, aD) {
      return Dc(DD, ED, aD, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function Oa(DD, ED, aD) {
      return Dc(DD, ED, aD, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function da(DD) {
      let {
        kind: ED,
        panic: aD,
        refusedBytes: cD
      } = DD;
      const mD = {
        trapKind: ED
      };
      return null !== aD && (mD.panic = (0, bE.h)(aD)), cD > 0 && (mD.refusedAllocation = String(cD)), mD
    }

    function Dc(DD, ED, aD, cD, mD) {
      let {
        memoryDetails: kD = {},
        memoryStep: TD
      } = cD;
      const {
        code: nD,
        details: sD,
        message: ID
      } = (0, iD.B)(DD, ED), uD = [];
      if (Object.assign(sD, (0, wE.d)(DD.error)), null !== aD) {
        Object.assign(sD, da(aD)), uD.push((0, bE.k)(aD.kind, aD.refusedBytes));
        const {
          panic: DD
        } = aD;
        mD && null !== DD && Ja((() => {
          ! function(DD, ED) {
            let {
              code: aD,
              backend: cD,
              clientVersion: mD
            } = ED;
            PD || (PD = !0, (0, vD.logClientLineFromEveryPage)(FD, {
              ...(0, CD.c)(),
              ...AD(DD),
              code: aD,
              backend: cD,
              clientVersion: mD
            }))
          }(DD, {
            code: nD,
            backend: aa,
            clientVersion: ED.client
          })
        }))
      }
      void 0 !== TD && uD.push(`memory=${TD}`);
      const yD = DD.error instanceof ac;
      return Ma({
        kind: "crash",
        code: nD,
        site: DD.site,
        fatal: mD,
        message: [...uD, ID].join("; "),
        details: {
          ...sD,
          ...kD,
          ...void 0 === TD ? {} : {
            memoryStep: TD
          }
        },
        error: DD.error,
        screen: yD ? mc("graphicsLost") : void 0 !== TD ? mc("memory") : Ec(DD.error, nD)
      })
    }

    function Ec(DD, ED) {
      if (!(DD instanceof WE.b) && (0, jE.d)(DD) && (0, JD.isMobileAndIOS)() && !(0, BD.isDiscordClient)()) return {
        text: (0, VE.h)({
          code: ED
        }, (0, JD.isMobileApp)(), JD.featureFlags.useDiscord),
        reload: !0,
        stillBlocked: null
      }
    }
    class ac extends Error {}

    function cc(DD, ED, aD) {
      var cD;
      let {
        details: mD = {},
        stillNone: kD = !1,
        facts: TD
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const vD = mc(DD, kD);
      return Ma({
        kind: "unsupported",
        code: ED,
        site: NE,
        fatal: !0,
        message: aD,
        details: {
          ...mD,
          cause: DD,
          status: ED
        },
        screen: vD,
        countContext: TD && Ba(TD, null !== (cD = qa(vD.text)) && void 0 !== cD ? cD : ba)
      })
    }

    function mc(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const aD = (0, FE.d)(),
        cD = (0, VE.w)(DD, aD),
        mD = "noContext" === DD || "graphicsLost" === DD ? (0, VE.o)(DD, aD) : null;
      return {
        text: ED && "noContext" === DD ? (0, VE.o)(DD, aD) : cD,
        reload: "general:tryAgain" === cD.confirm,
        stillBlocked: mD
      }
    }

    function kc(DD, ED, aD, cD, mD) {
      return Ma({
        kind: "recovered",
        code: "reprobed" === DD ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: NE,
        fatal: !1,
        message: aD,
        details: {
          ...cD,
          decline: ED,
          step: DD
        },
        countContext: Ba(mD, ba)
      })
    }
    const Tc = 9;

    function vc(DD) {
      const ED = "recovered" === DD.outcome ? "recovered" : "gave_up",
        aD = "load" === DD.step ? `wasm_load_${ED}${DD.oom?"_oom":""}` : `no_context_${ED}`;
      return "recovered" === DD.outcome ? `${aD}_t${Math.min(DD.tries,Tc)}` : "load" === DD.step ? `${aD}_${DD.stage}` : aD
    }

    function nc(DD) {
      const {
        step: ED,
        outcome: aD,
        tries: cD,
        detail: mD,
        details: kD = {}
      } = DD, TD = "load" === DD.step ? {
        stage: DD.stage,
        ...DD.oom ? {
          oom: "true"
        } : {}
      } : {};
      return Ma({
        kind: "recovered",
        code: vc(DD),
        site: NE,
        fatal: !1,
        message: mD,
        details: {
          ...kD,
          step: ED,
          outcome: aD,
          tries: String(cD),
          ...TD
        },
        countContext: "noContext" === DD.step ? Ba(DD.facts, ba) : void 0
      })
    }

    function sc(DD, ED) {
      const aD = () => {
        Ma({
          kind: "gpuRefused",
          code: `WEBGPU-uncaught-${DD}`,
          site: iE,
          fatal: !1,
          message: `WebGPU error no scope caught, place ${ED}`,
          countContext: la({})
        })
      };
      null === (0, xD.v)() ? (0, xD.n)(aD) : aD()
    }

    function Ic(DD) {
      return Ma({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: xE,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: DD.join(",")
        }
      })
    }

    function uc(DD) {
      return Ma({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: NE,
        fatal: !1,
        message: DD
      })
    }

    function yc(DD, ED) {
      if ((0, uE.e)((0, xD.v)())) {
        const {
          game: aD,
          plain: cD,
          webgl1: mD
        } = CE(DD, ED);
        Cc("gl_open_probe", `${"webgl"===DD?"first version ":""}game options ${aD}, plain ${cD}, first version ${mD}`)
      }
    }

    function Sc() {
      const DD = (0, uE.i)((0, xD.v)());
      null !== DD && Cc("gl_open_back", `${DD.how}, ${DD.after}`)
    }

    function Cc(DD, ED) {
      Ma({
        kind: "glOpenMeasure",
        code: DD,
        site: NE,
        fatal: !1,
        message: ED
      })
    }
    const Fc = "reload=wasm";

    function jc(DD, ED, aD) {
      return Ma({
        kind: "unsupported",
        code: ED,
        site: NE,
        fatal: !1,
        message: [Fc, aD].join("; "),
        details: {
          cause: DD,
          status: ED,
          fallback: "wasmReload"
        }
      })
    }

    function Vc() {
      const {
        code: DD,
        message: ED
      } = eE.d;
      return Ma({
        kind: "unstreamedLoad",
        code: DD,
        site: NE,
        fatal: !1,
        message: ED
      })
    }
    class ec extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function bc(DD) {
      return DD instanceof OD.k ? 0 === DD.code ? "JOIN-matchmake" : `JOIN-${DD.code}` : DD instanceof OD.d ? 0 === DD.code ? `JOIN-${DD.stage}` : `JOIN-${DD.stage}-${DD.code}` : DD instanceof hD.c ? "JOIN-gameCode" : DD instanceof ec ? "JOIN-turnstilePage" : DD instanceof OD.v ? "JOIN-trafficCheck" : DD instanceof oD.g ? "JOIN-timeout" : "JOIN-network"
    }

    function Wc(DD, ED) {
      const aD = (0, wE.g)(DD),
        cD = {
          wasmBuild: ED.wasm,
          clientVersion: ED.client
        },
        mD = DD instanceof ec ? {
          text: (0, VE.r)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        kD = (0, dD.c)(DD),
        TD = "expected" !== kD;
      return Ma({
        kind: "join",
        code: bc(DD),
        site: GE,
        fatal: !0,
        message: aD,
        details: cD,
        error: DD,
        screen: mD,
        toTransport: TD,
        instance: kD
      })
    }

    function wc(DD, ED, aD) {
      var cD;
      const mD = (0, dD.c)(DD),
        kD = {
          cause: (DD instanceof OD.d || DD instanceof OD.k) && null !== (cD = DD.serverText) && void 0 !== cD ? cD : "",
          sinceJoinStart: (0, XD.b)(aD.sinceJoinStartMs),
          game: aD.game,
          ...(0, XD.i)(),
          wasmBuild: ED.wasm,
          clientVersion: ED.client
        };
      return Ma({
        kind: "pageJoin",
        code: bc(DD),
        site: GE,
        fatal: !1,
        message: (0, wE.g)(DD),
        details: kD,
        error: DD,
        toTransport: "unrecognised" === mD,
        instance: mD
      })
    }
    const Mc = {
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

    function Ac(DD, ED) {
      let {
        unused: aD,
        answered: cD,
        qW: mD
      } = DD;
      const {
        code: kD,
        message: TD
      } = Mc[aD], vD = {
        unused: aD,
        answered: String(cD),
        qW: String(mD),
        wasmBuild: ED.wasm,
        clientVersion: ED.client
      };
      return Ma({
        kind: "seat",
        code: kD,
        site: GE,
        fatal: !1,
        message: TD,
        details: vD
      })
    }

    function Pc(DD, ED, aD) {
      var cD;
      let mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (cD = DD.name) && void 0 !== cD ? cD : String(DD.code);
      const kD = {
          closeCode: String(DD.code),
          recognised: String(null !== DD.name),
          closeReason: aD.closeReason,
          sinceJoined: (0, XD.b)(aD.sinceJoinedMs),
          game: aD.game,
          ...(0, XD.i)(),
          wasmBuild: ED.wasm,
          clientVersion: ED.client
        },
        TD = null === DD.name && !(0, XD.f)(DD.code);
      return Ma({
        kind: "disconnect",
        code: mD,
        site: tE,
        fatal: !1,
        message: "Left room",
        details: kD,
        toTransport: TD
      })
    }

    function Nc(DD, ED) {
      const aD = {
        ...(0, HD.z)(DD),
        wasmBuild: ED.wasm,
        clientVersion: ED.client
      };
      return Ma({
        kind: "disconnect",
        code: `reconnect-${(0,HD.w)(DD)}`,
        site: GE,
        fatal: !1,
        message: "Reconnect failed",
        details: aD
      })
    }

    function Gc(DD) {
      return DD.error instanceof aE.f ? `MODEL-${DD.error.status}` : DD.error instanceof cE.h ? "MODEL-ring" : "MODEL-network"
    }

    function tc(DD, ED) {
      const aD = Gc(DD),
        cD = `model file ${DD.file} ${DD.startup?"(startup) ":""}could not load`,
        mD = {
          file: String(DD.file),
          url: DD.url,
          wasmBuild: ED.wasm,
          clientVersion: ED.client
        };
      return Ma({
        kind: DD.startup ? "model" : "modelLate",
        code: aD,
        site: KE,
        fatal: DD.startup,
        message: cD,
        details: mD,
        error: DD.error
      })
    }

    function Kc(DD, ED) {
      const aD = {
          file: String(DD.file),
          url: DD.url,
          failed: DD.kind,
          wasmBuild: ED.wasm,
          clientVersion: ED.client
        },
        [cD, mD] = DD.came ? ["MODEL-heldCame", "a model file that would not download came after all"] : ["MODEL-held", "a model file would not download: asking for it more rarely"];
      return Ma({
        kind: "recovered",
        code: cD,
        site: KE,
        fatal: !1,
        message: mD,
        details: aD
      })
    }

    function Hc(DD, ED) {
      const aD = {
        wasmBuild: ED.wasm,
        clientVersion: ED.client
      };
      return Ma({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: HE,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: aD,
        error: DD
      })
    }

    function Qc(DD, ED, aD) {
      const cD = {
        delayMs: String(ED),
        wasmBuild: aD.wasm,
        clientVersion: aD.client
      };
      DD instanceof aE.f && (cD.status = String(DD.status));
      return Ma({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: HE,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: cD,
        error: DD
      })
    }

    function rc(DD, ED) {
      const aD = {
        wasmBuild: ED.wasm,
        clientVersion: ED.client
      };
      return Ma({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: iD.x,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: aD,
        error: DD
      })
    }

    function qc(DD, ED) {
      const aD = {
        wasmBuild: ED.wasm,
        clientVersion: ED.client
      };
      return Ma({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: RE,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: aD,
        error: DD
      })
    }

    function Bc(DD, ED, aD, cD) {
      const mD = {
        wasmBuild: cD.wasm,
        clientVersion: cD.client
      };
      return Ma({
        kind: "texturePackKeptOut",
        code: (0, yD.f)("wasm", DD, ED),
        site: XE,
        fatal: !1,
        message: ED.detail,
        details: mD,
        error: aD
      })
    }

    function Jc(DD, ED) {
      const {
        frames: aD,
        acks: cD,
        mask: mD,
        outcome: kD
      } = DD, TD = {
        frames: String(aD),
        acks: String(cD),
        mask: String(mD),
        outcome: null !== kD && void 0 !== kD ? kD : "resynced",
        wasmBuild: ED.wasm,
        clientVersion: ED.client
      };
      return Ma({
        kind: "recovered",
        code: "rejoined" === kD ? "CORE-eventOverflowRejoin" : "failed" === kD ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: BE,
        fatal: !1,
        message: `the event buffer refused records in ${aD} frames`,
        details: TD
      })
    }

    function Rc(DD, ED, aD) {
      return Ma({
        kind: "recovered",
        code: "CORE-workerLost",
        site: DD,
        fatal: !1,
        message: `a ${DD} worker was lost`,
        details: {
          reason: ED,
          wasmBuild: aD.wasm,
          clientVersion: aD.client
        }
      })
    }

    function Xc(DD, ED, aD, cD) {
      const mD = {
          reason: DD,
          pageBuild: cD.build,
          pageAgeMin: String(Math.floor(cD.ageMs / 6e4)),
          wasmBuild: aD.wasm,
          clientVersion: aD.client
        },
        kD = ED ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return Ma({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: iD.x,
        fatal: !1,
        message: kD,
        details: mD
      })
    }
    const oc = ["first", "second", "third", "fourth"];

    function Lc(DD, ED, aD, cD) {
      var mD;
      const kD = (0, bE.k)(DD.kind, DD.refusedBytes),
        TD = {
          ...da(DD),
          wasmMemoryMiB: String(Math.floor(DD.memoryBytes / 2 ** 20)),
          errorCount: String(ED)
        },
        vD = {
          ...TD,
          wasmBuild: cD.wasm,
          clientVersion: cD.client
        },
        nD = null !== (mD = oc[ED - 1]) && void 0 !== mD ? mD : "later";
      return Ma({
        kind: "recovered",
        code: "CORE-worldgenWorkerTrapped",
        site: iD.x,
        fatal: !1,
        message: `${kD}; a world-gen worker trapped, the page's ${nD}: ${aD?"restarted":"chunks come whole"}`,
        details: vD,
        instance: String(ED),
        countContext: TD
      })
    }

    function xc(DD, ED, aD) {
      const cD = {
        wasmBuild: aD.wasm,
        clientVersion: aD.client
      };
      return Ma({
        kind: "recovered",
        code: DD,
        site: iD.k,
        fatal: !1,
        message: ED,
        details: cD
      })
    }

    function ic(DD, ED) {
      const aD = {
        lastReason: DD,
        wasmBuild: ED.wasm,
        clientVersion: ED.client
      };
      return Ma({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: iD.x,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: aD
      })
    }

    function zc(DD, ED, aD) {
      return Ma({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: iD.i,
        fatal: !1,
        message: `${(0,DE.p)(DD)}: the session shed load`,
        details: {
          cause: DD,
          ...ED,
          wasmBuild: aD.wasm,
          clientVersion: aD.client
        }
      })
    }

    function fc(DD, ED, aD, cD) {
      var mD, kD;
      return {
        game: DD,
        cause: ED,
        census: null === aD ? "none" : JSON.stringify(aD),
        gpu: null !== (mD = null === (kD = (0, RD.q)()) || void 0 === kD ? void 0 : kD.renderer) && void 0 !== mD ? mD : "",
        browser: (0, GD.B)(),
        wasmBuild: cD.wasm,
        clientVersion: cD.client
      }
    }

    function lc(DD, ED, aD, cD, mD) {
      const kD = (0, GD.D)(),
        TD = la(function(DD) {
          const {
            connection: ED,
            sinceServerMessageMs: aD,
            chunks: cD,
            worldgen: mD,
            worldgenWaiting: kD
          } = DD, {
            pingSentId: TD,
            pingIdAtJoin: vD,
            wsBufferedBytes: nD,
            netOutDropped: sD,
            bytesReceived: ID,
            sinceJoinMs: uD
          } = DD, yD = null !== DD.pingAnswered && DD.pingAnswered.id > vD ? DD.pingAnswered : null, SD = [ED, nE(aD, kE), nE(null === cD || void 0 === cD ? void 0 : cD.received), nE(null === cD || void 0 === cD ? void 0 : cD.ka), nE(null === cD || void 0 === cD ? void 0 : cD.stored), mD, nE(kD), nE(null === cD || void 0 === cD ? void 0 : cD.generated)], CD = [nE(TD - vD), nE(null === yD ? null : yD.id - vD), nE(null === yD || void 0 === yD ? void 0 : yD.roundTripMs, kE), nE(nD, TE), nE(sD), nE(ID, vE), nE(uD, kE), nE(null === cD || void 0 === cD ? void 0 : cD.requestsWaiting), nE(0 === (null === cD || void 0 === cD ? void 0 : cD.requestsWaiting) ? null : null === cD || void 0 === cD ? void 0 : cD.oldestRequestMs, kE)];
          return {
            loadState: SD.join(":"),
            loadLink: CD.join(":")
          }
        }(cD)),
        vD = {
          ...fc(DD, ED, aD, mD),
          renderWarned: String(kD),
          ...TD
        },
        nD = `first view drew no whole terrain in ${sE.c/1e3} s, ${ED}${kD?", render warned":""}`;
      return Ma({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: oE,
        fatal: !1,
        message: nD,
        details: vD,
        countContext: TD
      })
    }

    function hc(DD, ED, aD, cD, mD) {
      const kD = {
          ...fc(DD, aD.cause, cD, mD),
          waitedMs: String(Math.round(ED.waitedMs)),
          visibleMs: String(Math.round(ED.visibleMs)),
          drawnMs: String(Math.round(ED.drawnMs)),
          frames: String(ED.frames),
          renderPending: String(aD.renderPending),
          viewWait: null === aD.wait ? "none" : aD.wait.slice(0, 6).join(",")
        },
        TD = (0, zD.i)(ED, aD);
      return Ma({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: oE,
        fatal: !1,
        message: TD,
        details: kD
      })
    }

    function Yc(DD, ED, aD, cD) {
      var mD, kD;
      const TD = {
          game: DD,
          step: ED.step,
          end: ED.end,
          matchmaking: String(aD.matchmaking),
          pack: String(aD.pack),
          videoAd: aD.videoAd,
          stepVisibleMs: String(Math.round(ED.stepVisibleMs)),
          visibleMs: String(Math.round(ED.visibleMs)),
          stepWaitedMs: String(Math.round(ED.stepWaitedMs)),
          waitedMs: String(Math.round(ED.waitedMs)),
          hides: String(ED.hides),
          seenMs: String(Math.round(ED.seenMs)),
          rafs: String(ED.rafs),
          timers: String(ED.timers),
          timerGapMs: String(Math.round(ED.timerGapMs)),
          gpu: null !== (mD = null === (kD = (0, RD.q)()) || void 0 === kD ? void 0 : kD.renderer) && void 0 !== mD ? mD : "",
          browser: (0, GD.B)(),
          wasmBuild: cD.wasm,
          clientVersion: cD.client
        },
        vD = (0, fD.f)(ED, aD);
      return Ma({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: oE,
        fatal: !1,
        message: vD,
        details: TD
      })
    }

    function Uc(DD, ED, aD, cD, mD) {
      let kD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const TD = rD(),
        vD = function(DD, ED, aD, cD, mD) {
          const kD = null === ED ? "untimed" : `${Math.round(ED)} ms`;
          return (0, QD.n)(`${QD.f}${aD}, gpu ${(0,tD.d)(mD)}, blocking ${kD}, drawn ${Math.round(DD)} ms apart, timers ${cD.timers}, timer gap ${Math.round(cD.longestGapMs)} ms`)
        }(DD, ED, aD, cD, TD),
        nD = {
          gpuModel: TD,
          wasmBuild: mD.wasm,
          clientVersion: mD.client,
          ...(0, QD.i)(kD)
        };
      return Ma({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: LE,
        fatal: !1,
        message: vD,
        details: nD
      })
    }

    function pc(DD, ED, aD, cD) {
      const mD = rD(),
        kD = function(DD, ED, aD) {
          return `frozen before the picture, ${ED}, gpu ${(0,tD.d)(aD)}, for ${Math.round(DD)} ms`
        }(DD, ED, mD),
        TD = {
          gpuModel: mD,
          wasmBuild: cD.wasm,
          clientVersion: cD.client,
          ...(0, QD.i)(aD)
        };
      return Ma({
        kind: "prePictureStall",
        code: "CORE-prePictureStall",
        site: LE,
        fatal: !1,
        message: kD,
        details: TD
      })
    }
    const gc = "pixel_n_change";

    function Zc(DD, ED, aD, cD) {
      const mD = "CORE-pixelNChange";
      (0, vD.logClientMeasurement)(gc, cD, {
        ...aD,
        code: mD,
        message: ED
      });
      const kD = {
        ...aD,
        ...Object.fromEntries(Object.entries(cD).map((DD => {
          let [ED, aD] = DD;
          return [ED, String(aD)]
        })))
      };
      return Ma({
        kind: "pixelNChange",
        code: mD,
        site: fE,
        fatal: !1,
        message: ED,
        details: kD,
        instance: DD,
        toTransport: !1
      })
    }

    function Oc(DD, ED) {
      const aD = `the quality steps threw at ${DD}: ${(0,wE.g)(ED)}`;
      return Ma({
        kind: "recovered",
        code: "CORE-qualityStepsThrew",
        site: fE,
        fatal: !1,
        message: aD,
        details: {
          at: DD
        },
        error: ED
      })
    }

    function dc(DD, ED, aD) {
      return Ma({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: DD,
        fatal: !1,
        message: `a ${DD} worker did not start`,
        details: {
          waitedMs: String(Math.round(ED)),
          wasmBuild: aD.wasm,
          clientVersion: aD.client
        }
      })
    }

    function Dm(DD, ED, aD) {
      return Ma({
        kind: "recovered",
        code: "CORE-replayFault",
        site: DD,
        fatal: !1,
        message: `the replay's ${DD} failed`,
        details: {
          wasmBuild: aD.wasm,
          clientVersion: aD.client
        },
        error: ED
      })
    }

    function Em(DD, ED) {
      const aD = {
          wasmBuild: ED.wasm,
          clientVersion: ED.client
        },
        cD = DD instanceof Error ? DD.message : String(DD);
      return Ma({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: zE,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: aD,
        instance: cD,
        error: DD
      })
    }
    const am = {
      lost: "render device was lost",
      frames_refused: "render device refused a call",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function cm(DD) {
      if (0 === DD) return "none";
      const ED = [60, 600, 3600].find((ED => DD < ED));
      return void 0 === ED ? "ge3600" : `lt${ED}`
    }

    function mm(DD, ED) {
      return null === DD ? "unbound" : (0, qD.d)(ED - DD)
    }
    const km = ["first", "second", "third"];

    function Tm(DD) {
      var ED;
      return `hidden restore ${null!==(ED=km[DD-1])&&void 0!==ED?ED:(0,tD.d)(String(DD))}`
    }
    const nm = {
      ground: "ground back",
      empty: "no ground in view",
      joining: "in a join"
    };

    function sm(DD, ED) {
      let {
        firstFrameMs: aD,
        endMs: cD,
        view: mD
      } = ED;
      Ma({
        kind: "hiddenRestoreDrew",
        code: `CORE-hiddenRestoreDrew_s${Math.floor(cD/1e3)}`,
        site: PE,
        instance: String(DD),
        fatal: !1,
        message: `${Tm(DD)}, ${nm[mD]}, first frame ${(0,tD.d)(Math.floor(aD/1e3))}`
      })
    }

    function Im(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [arguments.length > 4 && void 0 !== arguments[4] && arguments[4] ? "light" : "", cD > 0 ? Tm(cD) : "", 0 !== (DD & ND.db.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (DD & ND.db.LINKS_RUNNING) ? "links running" : "", `frames ${(0,tD.d)(cm(DD&ND.db.FRAMES))}`, `up ${(0,tD.d)(mm(ED,aD))}`].filter(Boolean).join(", ") + (0, lD.c)() + (0, lD.p)()
    }
    const um = ", hidden restore fell back: ",
      ym = ", reloading on webgpu after a hidden gpu process kill";

    function Sm(DD, ED, aD) {
      const cD = "lost" === ED && void 0 !== aD ? ` (${aD})` : "";
      return `the ${DD} ${am[ED]}${cD}`
    }
    const Cm = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function Fm(DD, ED) {
      return null !== ED || DD > 0 ? ` hr-${null!==ED&&void 0!==ED?ED:"none"}` : ""
    }

    function jm(DD, ED, aD, cD) {
      var mD;
      let {
        restoreLost: kD = !1,
        adapterRemembered: TD = !1,
        hiddenKillRetry: vD = !1,
        hiddenRestores: nD = 0,
        hiddenRestoreFallback: sD = null
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, ID = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const uD = null === aD || void 0 === aD ? void 0 : aD.message,
        yD = "pipeline_failed" === ED ? ED : aD instanceof LD.f ? "timeout" : (0, qD.m)("frames_refused" === ED, "string" === typeof uD ? uD : "", "destroyed" === bm(aD)),
        SD = null === cD.boundAtMs ? "unbound" : `up${(0,qD.c)(ID-cD.boundAtMs)}`,
        CD = null === cD.adapter ? "no adapter" : (0, qD.l)(cD.adapter),
        FD = `${!0===cD.indirectHangs?" ih":""}${!0===cD.restoresSkipped?" nr":""}${kD?" rl":""}${TD?" ar":""}${vD?" hk":""}`,
        jD = `${yD} ${(0,LD.h)()?"hidden":"visible"} ${SD}${FD}`,
        VD = ` ${CD}${(0,lD.c)()}${(0,lD.p)()}`,
        eD = `${jD}${VD}`;
      if ("webgpu" !== DD || "lost" !== ED && "frames_refused" !== ED) return {
        detail: eD,
        count: void 0
      };
      return {
        detail: eD,
        count: {
          errorKind: "render_lost",
          error: new Error(`${jD}${Fm(nD,sD)}${VD}`),
          code: (0, qD.r)(yD, null !== (mD = cD.boundAtMs) && void 0 !== mD ? mD : ID, ID).code,
          fields: {
            renderBackend: ME.b.webgpu
          }
        }
      }
    }

    function Vm(DD, ED, aD) {
      const {
        count: cD
      } = jm("webgpu", DD, ED, aD);
      void 0 !== cD && Na(cD)
    }
    const em = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function bm(DD) {
      var ED;
      return null !== (ED = DD instanceof Error ? DD.reason : void 0) && void 0 !== ED ? ED : ""
    }

    function Wm(DD, ED, cD) {
      var mD, kD, TD, vD, nD;
      let {
        from: ID,
        cause: uD = "lost",
        restoreLost: yD = !1,
        adapterRemembered: SD = !1,
        error: CD,
        context: FD = Cm,
        session: jD = em,
        hiddenRestores: VD = 0,
        hiddenKillRetry: eD = !1,
        hiddenRestoreFallback: bD = null
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, WD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: wD,
        count: MD
      } = jm(DD, uD, CD, FD, {
        restoreLost: yD,
        adapterRemembered: SD,
        hiddenKillRetry: eD,
        hiddenRestores: VD,
        hiddenRestoreFallback: bD
      }, WD), AD = {
        reloadFrom: null !== ID && void 0 !== ID ? ID : "",
        losses: String(ED),
        cause: uD,
        detail: wD,
        vendor: null !== (mD = null === (kD = FD.adapter) || void 0 === kD ? void 0 : kD.vendor) && void 0 !== mD ? mD : "",
        architecture: null !== (TD = null === (vD = FD.adapter) || void 0 === vD ? void 0 : vD.architecture) && void 0 !== TD ? TD : "",
        indirectHangs: String(FD.indirectHangs),
        restoresSkipped: String(FD.restoresSkipped),
        restoreLost: String(yD),
        adapterRemembered: String(SD),
        lossReason: bm(CD),
        hiddenRestores: String(VD),
        hiddenKillRetry: String(eD),
        hiddenRestoreFallback: null !== bD && void 0 !== bD ? bD : "",
        samples: String(jD.samples),
        sunShadows: String(jD.sunShadows),
        renderDistance: String(jD.renderDistance),
        gpuFamily: null !== (nD = (0, sD.e)()) && void 0 !== nD ? nD : "",
        browser: (0, GD.B)(),
        siteUsed: BD.siteUsed,
        wasmBuild: cD.wasm,
        clientVersion: cD.client
      }, PD = "webgpu" !== DD && void 0 !== ID ? function(DD, ED, aD, cD) {
        return `: ${DD}, ${ED?"restore lost":"not restored"}, up ${(0,tD.d)(mm(aD,cD))}`
      }(ID, yD, FD.boundAtMs, WD) : "", ND = eD ? ym : "", KD = null === bD ? "" : `${um}${bD.replaceAll("_"," ")}`, HD = `${Sm(DD,uD)}${PD}${KD}${ND}${(0,lD.c)()}${(0,lD.p)()}`, QD = Ma({
        kind: "recovered",
        code: "CORE-renderLost",
        site: rE,
        fatal: !1,
        message: HD,
        details: AD,
        error: CD,
        countAs: MD
      });
      return Ra("ga", (async () => {
        const {
          logError: ED
        } = await Promise.resolve().then((() => aD(6422))), cD = `${qD.b["webgpu"===DD?"WebGPU":"WebGL2"]}\n Error: ${wD}`;
        ED("warning", cD), ED("error", cD)
      })), QD
    }

    function wm(DD, ED) {
      var aD, cD;
      const mD = null === DD.name ? "TEXTURE-sources" : null === DD.url ? "TEXTURE-nourl" : DD.error instanceof IE.d ? `TEXTURE-${DD.error.status}` : "TEXTURE-network",
        kD = null === DD.name ? "terrain textures could not load" : `terrain texture ${DD.name} could not load`,
        TD = {
          texture: null !== (aD = DD.name) && void 0 !== aD ? aD : "",
          url: null !== (cD = DD.url) && void 0 !== cD ? cD : "",
          wasmBuild: ED.wasm,
          clientVersion: ED.client
        };
      return Ma({
        kind: "terrainTexture",
        code: mD,
        site: iD.v,
        fatal: !1,
        message: kD,
        details: TD,
        error: DD.error
      })
    }
    const Mm = {
      previewAnimations: {
        site: qE,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: JE,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function Am(DD, ED, aD, cD) {
      const {
        site: mD,
        prefix: kD,
        name: TD
      } = Mm[DD], {
        stage: vD,
        error: nD
      } = aD;
      return Ma({
        kind: DD,
        code: "decode" === vD ? null === nD ? `${kD}-decode` : `${kD}-trap` : nD instanceof aE.f ? `${kD}-${nD.status}` : `${kD}-network`,
        site: mD,
        fatal: !1,
        message: "decode" === vD ? `${TD} did not decode` : `${TD} could not load`,
        details: {
          url: ED,
          wasmBuild: cD.wasm,
          clientVersion: cD.client
        },
        error: nD
      })
    }
    const Pm = "staleBuild";

    function Nm(DD, ED, aD) {
      const cD = {
          failedSite: DD.site,
          url: DD.url,
          from: DD.from,
          sameBuild: String(DD.from === ED),
          reloadMs: String(Math.max(0, Date.now() - DD.at)),
          wasmBuild: aD.wasm,
          clientVersion: aD.client
        },
        mD = `reloaded into a newer build after ${DD.site} failed to load: ${DD.error}`;
      return Ma({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: Pm,
        fatal: !1,
        message: mD,
        details: cD
      })
    }
  },
  42743: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD,
      g: () => kD,
      j: () => TD
    });
    var cD = aD(42308);
    const mD = {
      horizontal: 2,
      vertical: 2
    };

    function kD(DD) {
      return DD()
    }

    function TD(DD, ED) {
      return null === ED ? DD : {
        horizontal: Math.min(DD.horizontal, ED.horizontal),
        vertical: Math.min(DD.vertical, ED.vertical)
      }
    }
    class vD {
      constructor(DD, ED, aD, cD) {
        let kD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = DD, this.signals = ED, this.clock = aD, this.onCeiling = cD, this.log = kD, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = DD => this.pacing() || this.held ? new Promise(((ED, aD) => {
          this.queue.push((() => {
            let cD;
            try {
              cD = DD()
            } catch (mD) {
              cD = Promise.reject(mD)
            }
            return cD.then(ED, aD)
          })), this.pump()
        })) : DD(), this.ceiling = DD ? {
          ...mD
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const DD = this.reachableTarget();
        this.setCeiling(null !== DD && nD(mD, DD) ? null : {
          ...mD
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (DD ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(DD) {
        this.target = {
          ...DD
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
          generation: DD
        } = this;
        return ED => DD !== this.generation ? new Promise((() => {})) : this.pace(ED)
      }
      check() {
        if (null === this.joinedAt) return;
        const DD = this.clock.now(),
          ED = DD - this.joinedAt,
          aD = ED >= 36e4,
          cD = aD ? !this.gcHigh() : this.calm();
        ED >= 3e4 && this.signals.markBaseline(), DD - this.lastLogAt >= 3e4 && (this.lastLogAt = DD, this.logState(ED)), !this.loadsReleased && ED >= 18e4 && cD && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(ED/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: mD
        } = this, kD = this.reachableTarget(), TD = this.signals.sheds() > this.shedsAtJoin;
        if (TD && null !== mD && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(ED/1e3)} s after the join`)), null !== mD && null !== kD && !TD && cD && ED >= 9e4 && DD - this.lastStepAt >= 3e4) {
          var vD;
          const cD = function(DD, ED) {
            return DD.horizontal < ED.horizontal ? {
              horizontal: DD.horizontal + 1,
              vertical: DD.vertical
            } : DD.vertical < ED.vertical ? {
              horizontal: DD.horizontal,
              vertical: DD.vertical + 1
            } : null
          }(mD, kD);
          null === cD ? (this.lastStepAt = DD, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(ED/1e3)} s after the join`)) : (aD || (null !== (vD = this.signals.headroomBytes()) && void 0 !== vD ? vD : 1) > 0) && (this.lastStepAt = DD, this.rings++, this.setCeiling(nD(cD, kD) ? null : cD), this.log(`ring ${this.rings} up: render distance [${cD.horizontal}, ${cD.vertical}] of [${kD.horizontal}, ${kD.vertical}], ${Math.round(ED/1e3)} s after the join${aD?" (backstop)":""}`))
        }
        var sD;
        if (this.loadsReleased && (null === this.ceiling || TD)) return this.log(`done ${Math.round(ED/1e3)} s after the join: rings ${this.rings}`), null === (sD = this.stopCheck) || void 0 === sD || sD.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var DD;
        null === (DD = this.stopCheck) || void 0 === DD || DD.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(DD) {
        const ED = this.signals.gc(),
          aD = this.signals.headroomBytes(),
          mD = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(DD/1e3)} s: rings ${this.rings}, ceiling ${mD}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===ED?"-":ED.full30s}${!0===(null===ED||void 0===ED?void 0:ED.high)?" high":""}, headroom ` + (null === aD ? "-" : `${Math.round(aD/cD.e)} MiB`))
      }
      snapshot() {
        var DD, ED;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (DD = null === (ED = this.ceiling) || void 0 === ED ? void 0 : ED.horizontal) && void 0 !== DD ? DD : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const DD = this.signals.gc();
        return null === DD || DD.full30s <= 1 && !DD.high
      }
      gcHigh() {
        var DD;
        return !0 === (null === (DD = this.signals.gc()) || void 0 === DD ? void 0 : DD.high)
      }
      setCeiling(DD) {
        this.ceiling = DD, this.onCeiling(null === DD ? null : {
          ...DD
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var DD, ED, aD;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (DD = this.stopCheck) || void 0 === DD || DD.call(this), this.stopCheck = null, null !== this.ceiling && (ED = this.ceiling, aD = mD, ED.horizontal === aD.horizontal && ED.vertical === aD.vertical) || this.setCeiling({
          ...mD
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
        const DD = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!DD || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const DD = this.clock.now();
            if (this.pressureSince ??= DD, DD - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const DD = this.queue.shift();
          if (void 0 === DD) return;
          this.start(DD)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var DD;
        null === (DD = this.stopPump) || void 0 === DD || DD.call(this), this.stopPump = null
      }
      start(DD) {
        this.running++;
        const {
          generation: ED
        } = this;
        let aD = !1,
          cD = null;
        const mD = () => {
          var DD;
          aD || (aD = !0, null === (DD = cD) || void 0 === DD || DD(), ED === this.generation && (this.running--, this.pump()))
        };
        cD = this.clock.after(1e4, mD), DD().finally(mD)
      }
    }

    function nD(DD, ED) {
      return ED.horizontal <= DD.horizontal && ED.vertical <= DD.vertical
    }
  },
  42673: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD,
      c: () => mD,
      d: () => TD,
      h: () => nD
    });
    var cD = aD(8578);
    const mD = 3e4,
      kD = 900;

    function TD(DD, ED) {
      const aD = null === DD ? 0 : ED - DD;
      return aD <= kD ? aD : 0
    }
    class vD {
      constructor(DD) {
        this.report = DD, this.waitedMs = 0, this.lastMs = null
      }
      frame(DD, ED) {
        return !!ED || (this.waitedMs += TD(this.lastMs, DD), this.lastMs = DD, !(this.waitedMs < mD) && (this.report(), !0))
      }
    }

    function nD(DD, ED) {
      return 0 === (DD & cD.Cb.ChunkRequested) ? "no_chunk_request" : 0 === (DD & cD.Cb.ChunkStored) ? "chunk_not_stored" : 0 === (DD & cD.Cb.MeshLanded) ? "not_meshed" : null === ED ? "no_frame_drawn" : 0 === ED.terrainParts ? "no_terrain_parts" : ED.terrainCompiling > 0 ? "terrain_compiling" : ED.terrainOpaque + ED.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  42664: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD,
      d: () => TD,
      h: () => uD,
      i: () => ID,
      l: () => sD
    });
    var cD = aD(875),
      mD = aD(42673);
    const kD = ["view", "startup", "skipped"];

    function TD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
      return 0 === DD.clientWidth || 0 === DD.clientHeight || 0 === ED.width || 0 === ED.height
    }

    function vD(DD) {
      if (null === DD) return "none";
      const [ED, aD, cD, mD] = DD, kD = [
        ["link", ED],
        ["terrain", aD],
        ["held", cD],
        ["other", mD]
      ];
      let TD = "none",
        vD = 0;
      for (const [nD, sD] of kD) sD > vD && (TD = nD, vD = sD);
      return TD
    }
    class nD {
      constructor(DD) {
        this.gap = DD, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(DD, ED) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = DD, ED || this.pageShown(DD))
      }
      pageShown(DD) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = DD, this.gap.restart(DD))
      }
      animationFrame(DD, ED, aD) {
        !this.open || null === this.visibleFromMs || DD <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === ED ? this.gap.paced() : "skipped" === ED ? this.undrawn.skipped++ : "none" === ED && this.undrawn[aD ? "startup" : "view"]++)
      }
      frame(DD) {
        this.open && (this.drawnMs += (0, mD.d)(this.lastFrameMs, DD), this.lastFrameMs = DD, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(DD, ED) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === DD) return this.gap.stop(), null;
        const aD = null === this.visibleFromMs ? null : this.gap.words(!1, ED);
        return this.gap.stop(), {
          end: DD,
          waitedMs: Math.max(ED - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(ED - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: aD
        }
      }
    }

    function sD(DD) {
      return DD < 5e3 ? "brief" : DD < 15e3 ? "short" : DD < 6e4 ? "long" : "very_long"
    }

    function ID(DD, ED) {
      var aD, cD;
      const mD = [...null === DD.page ? [] : DD.page.split(" "), ...kD.filter((ED => DD.undrawn[ED] > 0)).map((DD => `undrawn:${DD}`)), ...ED.canvasEmpty ? ["canvas:empty"] : []];
      return uD([
        ["", `first view unshown, ${ED.cause}, ended ${DD.end}`],
        [", ", 0 === DD.visibleMs ? "visible none" : `visible ${sD(DD.visibleMs)}`],
        [", ", 0 === DD.frames ? "no frames" : `drew ${sD(DD.drawnMs)}`], ...mD.map(((DD, ED) => [0 === ED ? ", " : " ", DD])), [", ", `waited ${sD(DD.waitedMs)}`],
        [", ", ED.bound ? "bound" : "unbound"], ...ED.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", ED.startupLoaded ? "startup in" : "startup out"],
        [", ", ED.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${vD(ED.wait)}${(null!==(aD=null===(cD=ED.wait)||void 0===cD?void 0:cD[4])&&void 0!==aD?aD:0)>0?" gapped":""}`]
      ])
    }

    function uD(DD) {
      let ED = "";
      for (const [aD, mD] of DD) {
        const DD = ED + aD + mD;
        if (DD.length > cD.Ob) break;
        ED = DD
      }
      return ED
    }
  },
  42770: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => ID,
      h: () => uD,
      i: () => yD
    });
    var cD = aD(2606),
      mD = aD(1671);
    const kD = "glOpenFailure",
      TD = "glOpenFailedVisit",
      vD = 6048e5,
      nD = " reloading",
      sD = [
        [12e4, "within two minutes"],
        [6e5, "within ten minutes"],
        [36e5, "within an hour"],
        [864e5, "within a day"]
      ];

    function ID(DD) {
      const ED = null !== DD && (0, mD.t)((0, mD.w)(), TD) !== DD;
      try {
        var aD, cD;
        if (null !== DD) null === (cD = (0, mD.w)()) || void 0 === cD || cD.setItem(TD, DD);
        null === (aD = (0, mD.n)()) || void 0 === aD || aD.setItem(kD, String(Date.now()))
      } catch {}
      return ED
    }

    function uD() {
      const DD = (0, mD.t)((0, mD.n)(), kD);
      try {
        var ED;
        if (null !== DD) null === (ED = (0, mD.n)()) || void 0 === ED || ED.setItem(kD, `${DD}${nD}`)
      } catch {}
    }

    function yD(DD) {
      var ED;
      const aD = (0, mD.t)((0, mD.n)(), kD);
      if (null === aD) return null;
      try {
        var ID;
        null === (ID = (0, mD.n)()) || void 0 === ID || ID.removeItem(kD)
      } catch {}
      const uD = Date.now() - parseInt(aD, 10);
      if (!(uD >= 0 && uD < vD)) return null;
      const yD = null !== DD && (0, mD.t)((0, mD.w)(), TD) === DD,
        SD = sD.find((DD => {
          let [ED] = DD;
          return uD < ED
        }));
      return {
        how: cD.t && aD.endsWith(nD) ? "after the reload" : yD ? "same visit" : "new visit",
        after: null !== (ED = null === SD || void 0 === SD ? void 0 : SD[1]) && void 0 !== ED ? ED : "within a week"
      }
    }
  },
  42524: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD,
      c: () => TD,
      d: () => mD,
      f: () => kD
    });
    const cD = 1e4;

    function mD(DD) {
      return DD instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(DD.message)
    }

    function kD(DD) {
      return DD instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(DD.message)
    }
    class TD {
      constructor(DD) {
        var ED, aD;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = DD => {
          var ED;
          DD.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (ED = this.wake) || void 0 === ED || ED.call(this)
        }, this.onRestored = () => {
          var DD;
          this.restoredSeen = !0, null === (DD = this.wake) || void 0 === DD || DD.call(this)
        };
        const cD = DD;
        this.target = "function" === typeof(null === cD || void 0 === cD ? void 0 : cD.addEventListener) && "function" === typeof cD.removeEventListener ? cD : null, null === (ED = this.target) || void 0 === ED || ED.addEventListener("webglcontextlost", this.onLost), null === (aD = this.target) || void 0 === aD || aD.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const DD = Date.now();
        return new Promise((ED => {
          let aD = null;
          const mD = DD => {
              this.wake = null, null !== aD && clearTimeout(aD), ED(DD)
            },
            kD = () => {
              if (this.restoredSeen) return void mD("restored");
              null !== aD && clearTimeout(aD);
              const ED = Date.now() - DD,
                TD = this.lossSeen ? cD : 1e3;
              ED >= TD ? mD(this.lossSeen ? "not_restored" : "no_loss_event") : aD = setTimeout(kD, TD - ED)
            };
          this.wake = kD, kD()
        }))
      }
      stop() {
        var DD, ED;
        this.wake = null, null === (DD = this.target) || void 0 === DD || DD.removeEventListener("webglcontextlost", this.onLost), null === (ED = this.target) || void 0 === ED || ED.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  42777: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD
    });
    var cD = aD(104),
      mD = aD(7521),
      kD = aD(806);

    function TD() {
      var DD;
      if ((0, cD.isMobileApp)()) return "app";
      if ("desktopMicrosoftStore" === kD.siteUsed || (0, kD.isDiscordClient)()) return "openBrowser";
      const ED = (0, cD.pageOperatingSystem)();
      if ("ios" === ED) return "iphone";
      if ("chrome_os" === ED) return "chromebook";
      if (null === ED) return "otherBrowser";
      const aD = (0, cD.getBrowserFamily)();
      return "windows" === ED || "linux" === ED || "macos" === ED && "other" !== aD ? "graphics" === (null === (DD = (0, mD.l)(aD, ED, !1)) || void 0 === DD ? void 0 : DD.settingName) ? "graphicsSetting" : "hardwareSetting" : "otherBrowser"
    }
  },
  42692: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD,
      h: () => ID
    });
    var cD = aD(8576);
    const mD = {
        Loaded: 0,
        Decode: 1,
        Fetch: 2,
        Size: 3,
        Stalled: 4,
        HttpRefused: 5,
        HttpServer: 6,
        yy: 7,
        NoUrl: 8,
        NoImage: 9,
        Offline: 10,
        Other: 11
      },
      kD = new Map([
        [mD.Decode, "decode"],
        [mD.Fetch, "network"],
        [mD.Size, "size"],
        [mD.Stalled, "stalled"],
        [mD.HttpRefused, "http_4xx"],
        [mD.HttpServer, "http_5xx"],
        [mD.yy, "chunk"],
        [mD.NoUrl, "no_url"],
        [mD.NoImage, "no_image"],
        [mD.Offline, "offline"]
      ]),
      TD = 128,
      vD = new Map([
        [235, "grey_armour"],
        [236, "block"],
        [237, "attachment"],
        [238, "item_particle"],
        [239, "particle"],
        [253, "cape"],
        [254, "mob"],
        [255, "armour"]
      ]),
      nD = 254,
      sD = 4294967295;

    function ID(DD, ED) {
      var aD;
      if (DD !== cD.Z.PresentationImageFailed) return;
      if (ED >>> 0 === sD) return {
        image: "not_named"
      };
      const mD = ED >>> 24,
        vD = null !== (aD = kD.get(mD & ~TD)) && void 0 !== aD ? aD : "other";
      return {
        image: `${uD(ED>>>16&255,65535&ED)}:${vD}${0===(mD&TD)?"":":kept"}`
      }
    }

    function uD(DD, ED) {
      var aD;
      return DD === nD && 0 === ED ? "player_skin" : null !== (aD = vD.get(DD)) && void 0 !== aD ? aD : DD < 235 ? "model" : "mob_part"
    }
  },
  42694: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => sD,
      g: () => kD,
      h: () => TD,
      i: () => mD,
      k: () => SD,
      o: () => ID,
      s: () => nD,
      t: () => yD,
      v: () => uD,
      y: () => vD
    });
    var cD = aD(2629);
    const mD = new Uint8Array([12]),
      kD = 2e3,
      TD = 257;

    function vD(DD) {
      const ED = new Uint8Array(4);
      return new DataView(ED.buffer).setUint32(0, DD, !0), ED
    }
    class nD extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class sD extends Error {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          mD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(DD), this.stage = ED, this.code = aD, this.serverText = cD, this.socketOpened = mD, this.name = "JoinError"
      }
    }
    class ID extends Error {
      constructor(DD) {
        super(DD), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class uD extends Error {
      constructor(DD) {
        super((0, cD.g)(DD), {
          cause: DD
        }), this.name = "TrafficCheckError"
      }
    }
    class yD extends Error {
      constructor(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(DD, {
          cause: aD
        }), this.networkLost = ED, this.httpStatus = cD, this.name = "SeatRequestError"
      }
    }
    class SD extends Error {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(DD), this.code = ED, this.serverText = aD, this.name = "MatchmakeError"
      }
    }
  },
  42701: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => jD,
      f: () => VD,
      c: () => FD
    });
    var cD = aD(1854),
      mD = aD(4194),
      kD = aD(13855),
      TD = aD(10341),
      vD = aD(42706);
    const nD = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      sD = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function ID(DD, ED) {
      if (DD instanceof TD.g) return {
        at: nD[ED],
        code: 0
      };
      const aD = (0, kD.i)(DD),
        cD = "number" === typeof aD ? aD : 0;
      return null !== (0, vD.g)(cD).name ? {
        at: "refused",
        code: cD
      } : {
        at: sD[ED],
        code: cD
      }
    }
    var uD = aD(42694),
      yD = aD(42714);
    const SD = "seat reservation expired.",
      CD = "early_leave";

    function FD(DD) {
      if (DD instanceof TD.g) return "expected";
      if (DD instanceof uD.t) return DD.networkLost ? "expected" : "unrecognised";
      if (DD instanceof uD.d) {
        if ("closed" === DD.stage && (0 === DD.code || (0, mD.f)(DD.code))) return "expected";
        if ("roomError" === DD.stage && (DD.serverText === SD || DD.serverText === CD)) return "expected"
      }
      return DD instanceof uD.d || DD instanceof uD.k ? null === (0, vD.g)(DD.code).name ? "unrecognised" : "known" : (0, cD.f)(DD) ? "expected" : DD instanceof uD.v || DD instanceof yD.d ? "known" : "unrecognised"
    }

    function jD(DD) {
      return DD instanceof TD.g ? "timedOut" : "expected" !== FD(DD) || (0, cD.f)(DD) || DD instanceof uD.d && 1001 === DD.code ? void 0 : "failed"
    }

    function VD(DD) {
      return DD instanceof uD.d && "attach" !== DD.stage ? ID(DD, "closed" !== DD.stage || DD.socketOpened ? "socket" : "socket_unopened") : DD instanceof uD.t ? {
        at: "seat_lost",
        code: DD.httpStatus
      } : DD instanceof uD.k || DD instanceof TD.g ? ID(DD, DD instanceof TD.g ? DD.leg : "seat") : void 0
    }
  },
  42716: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => ID,
      g: () => yD,
      k: () => uD
    });
    var cD = aD(44);
    const mD = "wasmJoinWarm",
      kD = 8,
      TD = 64;

    function vD(DD) {
      return "number" === typeof DD && Number.isInteger(DD) && DD >= 0 && DD <= 4294967295
    }

    function nD(DD) {
      if ("object" !== typeof DD || null === DD) return !1;
      const {
        game: ED,
        codes: aD
      } = DD;
      return "string" === typeof ED && "" !== ED && Array.isArray(aD) && aD.every(vD)
    }

    function sD(DD) {
      const ED = DD.getItem(mD);
      return Array.isArray(ED) ? ED.filter(nD).slice(0, kD) : []
    }

    function ID(DD) {
      var ED;
      const aD = sD(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cD.h),
        mD = null === DD ? aD[0] : aD.find((ED => ED.game === DD));
      return Uint32Array.from(null !== (ED = null === mD || void 0 === mD ? void 0 : mD.codes.slice(0, TD)) && void 0 !== ED ? ED : [])
    }

    function uD() {
      var DD, ED;
      return null !== (DD = null === (ED = sD(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cD.h)[0]) || void 0 === ED ? void 0 : ED.game) && void 0 !== DD ? DD : null
    }

    function yD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cD.h;
      const nD = Array.from(ED).filter(vD).slice(0, TD);
      if ("" === DD || 0 === nD.length) return;
      const ID = sD(aD).filter((ED => ED.game !== DD));
      aD.setItem(mD, [{
        game: DD,
        codes: nD
      }, ...ID].slice(0, kD))
    }
  },
  42735: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => VD,
      d: () => eD,
      g: () => MD,
      h: () => WD
    });
    var cD = aD(8576),
      mD = aD(42743),
      kD = aD(4148),
      TD = aD(1144);
    const vD = [3e4, 6e4, 12e4],
      nD = [15e3, 12e4, 24e4, 48e4, 96e4];

    function sD(DD) {
      return (0, kD.P)(DD) ? "dropped" : DD instanceof kD.f ? "missing" : null
    }

    function ID(DD, ED) {
      return {
        waits: DD,
        goesOn: ED,
        files: new Map,
        turns: 0,
        timer: void 0,
        running: !1,
        again: !1,
        owed: !1
      }
    }

    function uD(DD) {
      return Array.from(DD.takers.values()).includes(!0)
    }

    function yD(DD) {
      return Array.from(DD.files.values()).some(uD)
    }
    const SD = new class {
      constructor() {
        this.dropped = ID(vD, (DD => "dropped" !== DD)), this.missing = ID(nD, (DD => "came" === DD)), this.wakeTimer = void 0, this.lastWake = -1 / 0, this.listening = !1, this.online = () => {
          this.wake()
        }, this.shown = () => {
          (0, TD.h)() || (this.wake(), this.missing.owed && (this.missing.owed = !1, this.turn(this.missing)))
        }
      }
      get size() {
        return this.dropped.files.size + this.missing.files.size
      }
      wait(DD, ED, aD, cD) {
        var mD, kD;
        const TD = null !== (mD = null !== (kD = this.dropped.files.get(DD)) && void 0 !== kD ? kD : this.missing.files.get(DD)) && void 0 !== mD ? mD : {
          url: DD,
          takers: new Map
        };
        TD.takers.set(cD, aD), this.place(TD, ED), this.settle()
      }
      cancel(DD, ED) {
        for (const {
            files: aD
          }
          of [this.dropped, this.missing]) {
          const cD = aD.get(DD);
          !0 === (null === cD || void 0 === cD ? void 0 : cD.takers.delete(ED)) && 0 === cD.takers.size && aD.delete(DD)
        }
        this.settle()
      }
      wake() {
        if (void 0 !== this.wakeTimer || 0 === this.dropped.files.size) return;
        const DD = Math.max(0, this.lastWake + 15e3 - performance.now());
        this.wakeTimer = setTimeout((() => {
          this.wakeTimer = void 0, this.lastWake = performance.now(), this.dropped.turns = 0, this.goNow(this.dropped)
        }), DD + 1e3 * Math.random())
      }
      waits(DD) {
        return this.dropped.files.get(DD.url) === DD || this.missing.files.get(DD.url) === DD
      }
      place(DD, ED) {
        this.dropped.files.delete(DD.url), this.missing.files.delete(DD.url), this[ED].files.set(DD.url, DD)
      }
      settle() {
        for (const ED of [this.dropped, this.missing])
          if (yD(ED)) {
            if (void 0 === ED.timer && !ED.running && !ED.owed) {
              const DD = ED.waits[Math.min(ED.turns, ED.waits.length - 1)];
              ED.timer = setTimeout((() => {
                ED.timer = void 0, this.turn(ED)
              }), DD * (.75 + .5 * Math.random()))
            }
          } else clearTimeout(ED.timer), ED.timer = void 0, ED.turns = 0, ED.owed = !1;
        0 === this.dropped.files.size && (clearTimeout(this.wakeTimer), this.wakeTimer = void 0);
        const DD = this.size > 0;
        DD !== this.listening && "undefined" !== typeof window && (this.listening = DD, DD ? (window.addEventListener("online", this.online), document.addEventListener("visibilitychange", this.shown)) : (window.removeEventListener("online", this.online), document.removeEventListener("visibilitychange", this.shown)))
      }
      goNow(DD) {
        DD.running ? DD.again = !0 : this.turn(DD, {
          woken: !0
        })
      }
      async turn(DD) {
        let {
          woken: ED = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if ((0, TD.h)()) return void(DD.owed = yD(DD));
        const aD = Array.from(DD.files.values()).find((DD => ED || uD(DD)));
        if (void 0 === aD) return void this.settle();
        clearTimeout(DD.timer), DD.timer = void 0, DD.owed = !1, DD.running = !0;
        const cD = await this.ask(DD, aD);
        DD.goesOn(cD) && await this.askRest(DD), DD.running = !1, DD.turns = DD.goesOn(cD) ? 0 : DD.turns + 1, DD === this.missing && "dropped" !== cD && this.goNow(this.dropped), DD.again && (DD.again = !1, this.turn(DD, {
          woken: !0
        })), this.settle()
      }
      async askRest(DD) {
        const ED = Array.from(DD.files.values());
        let aD = !1;
        await Promise.all(Array.from({
          length: 3
        }, (async () => {
          for (let cD = ED.shift(); void 0 !== cD && !aD && !(0, TD.h)(); cD = ED.shift()) DD.files.get(cD.url) !== cD || DD.goesOn(await this.ask(DD, cD)) || (aD = !0)
        })))
      }
      async ask(DD, ED) {
        let aD;
        try {
          aD = await (mD = ED.url, TD = DD === this.missing, (0, kD.E)(mD, {
            delays: [],
            ...TD && {
              cache: "no-cache"
            }
          }))
        } catch (vD) {
          var cD;
          const DD = null !== (cD = sD(vD)) && void 0 !== cD ? cD : "missing";
          return this.waits(ED) && this.place(ED, DD), DD
        }
        var mD, TD;
        if (this.waits(ED)) {
          this.dropped.files.delete(ED.url), this.missing.files.delete(ED.url);
          for (const DD of Array.from(ED.takers.keys())) DD(aD)
        }
        return "came"
      }
    };
    var CD = aD(42745),
      FD = aD(42752),
      jD = aD(42313);
    const VD = 395,
      eD = 2147483648,
      bD = new Uint8Array(0);
    class WD extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class wD extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class MD {
      constructor(DD, ED, aD) {
        var cD, kD, TD, vD, nD, sD, ID, uD, yD;
        let FD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = DD, this.onFailure = aD, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.broken = new Set, this.Dy = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.coreRefused = new Set, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.late = void 0, this.onLateFile = void 0, this.coreRests = void 0, this.onHeld = void 0, this.firstHeld = null, this.lateWaits = new Map, this.playing = !0, this.stopped = !1, this.notDownloaded = new Map, this.refreshes = 0, this.nextSeq = 1;
        const jD = null !== (cD = FD.pace) && void 0 !== cD ? cD : mD.g,
          VD = null !== (kD = FD.fetchFile) && void 0 !== kD ? kD : DD => (0, CD.i)(DD);
        this.fetchFile = DD => jD((() => VD(DD))), this.build = (DD, aD) => jD((() => ED(DD, aD))), this.onWritten = null !== (TD = FD.onWritten) && void 0 !== TD ? TD : null, this.onTaken = null !== (vD = FD.onTaken) && void 0 !== vD ? vD : null, this.onPackFileFailed = null !== (nD = FD.onPackFileFailed) && void 0 !== nD ? nD : null, this.late = null !== (sD = FD.late) && void 0 !== sD ? sD : SD, this.onLateFile = null !== (ID = FD.onLateFile) && void 0 !== ID ? ID : null, this.coreRests = null !== (uD = FD.coreRests) && void 0 !== uD && uD, this.onHeld = null !== (yD = FD.onHeld) && void 0 !== yD ? yD : null, this.startupLeft = new Set(DD.startup);
        for (const mD of DD.startup) this.request(mD)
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
      drawnUrl(DD) {
        return this.drawn.get(DD)
      }
      request(DD) {
        var ED;
        const aD = this.pending.get(DD);
        if (!0 === (null === aD || void 0 === aD ? void 0 : aD.ask) || !0 === (null === (ED = this.lateWaits.get(DD)) || void 0 === ED ? void 0 : ED.lateOnly)) return;
        const cD = this.Fy(DD, !0);
        cD.recheck = void 0 !== aD;
        const mD = this.drawn.get(DD);
        if (void 0 !== mD) return cD.held = !0, cD.recheck = !0, void this.fetch(DD, cD, mD);
        this.fetchWanted(DD, cD)
      }
      async refresh() {
        const DD = ++this.refreshes,
          ED = new Set;
        for (const kD of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const DD of kD) 0 === (DD & CD.h) && ED.add(DD);
        const aD = [...ED];
        let cD;
        try {
          cD = await Promise.all(aD.map((DD => this.wanted(DD))))
        } catch {
          return null
        }
        if (DD !== this.refreshes) return null;
        const mD = {
          resent: 0,
          refetched: 0,
          delivered: aD.filter((DD => this.drawn.has(DD))).length
        };
        return aD.forEach(((DD, ED) => {
          const {
            url: aD,
            inPlaceOf: kD
          } = cD[ED], TD = this.pending.get(DD);
          if (void 0 !== TD) {
            if (TD.held || void 0 === TD.url) return void(TD.recheck = !0);
            if (TD.url === aD) return;
            mD.refetched++;
            const ED = this.Fy(DD, TD.ask);
            return ED.recheck = TD.recheck, void this.fetch(DD, ED, aD, kD)
          }
          const vD = this.written.get(DD);
          void 0 === vD ? this.drawn.get(DD) !== (null !== aD && void 0 !== aD ? aD : void 0) && (mD.resent++, this.fetch(DD, this.Fy(DD, !1), aD, kD)) : vD.url !== (null !== aD && void 0 !== aD ? aD : "") && (vD.attempt.recheck = !0)
        })), mD
      }
      taken(DD, ED) {
        const aD = new Set,
          cD = new Set;
        for (const mD of Array.from(ED)) 0 === (mD & eD) ? aD.add(mD) : cD.add((mD & ~eD) >>> 0);
        for (const [mD, kD] of this.written) kD.seq > DD || (this.written.delete(mD), aD.has(kD.seq) ? this.refusedFile(mD, kD) : this.takenFile(mD, kD, !kD.empty && !cD.has(kD.seq)))
      }
      takenFile(DD, ED, aD) {
        const {
          attempt: cD
        } = ED;
        if (aD) {
          var mD, kD;
          if (this.drawn.set(DD, ED.url), this.undrawn.delete(DD), this.notDownloaded.delete(DD), this.forgetLate(DD), ED.failed) this.broken.add(DD);
          else this.broken.delete(DD), (null === (kD = this.firstHeld) || void 0 === kD ? void 0 : kD.file) !== DD || this.firstHeld.url !== PD(ED.url) || this.firstHeld.came || this.tellHeld({
            ...this.firstHeld,
            came: !0
          });
          cD.held || this.coreRefused.delete(DD), void 0 !== cD.inPlaceOf ? this.refusedPack.set(DD, cD.inPlaceOf) : cD.held || this.refusedPack.delete(DD), null === (mD = this.onTaken) || void 0 === mD || mD.call(this, DD, !0);
          const aD = this.pending.get(DD);
          if (!0 === (null === aD || void 0 === aD ? void 0 : aD.held) && aD.url !== ED.url) {
            const aD = this.Fy(DD, !0);
            aD.held = !0, aD.recheck = !0, this.fetch(DD, aD, ED.url)
          }
        } else {
          var TD;
          this.drawn.has(DD) || this.undrawn.add(DD), null === (TD = this.onTaken) || void 0 === TD || TD.call(this, DD, !1)
        }
        cD.recheck && this.resendIfChanged(DD)
      }
      refusedFile(DD, ED) {
        var aD, cD;
        if (null === (aD = this.onTaken) || void 0 === aD || aD.call(this, DD, !1), this.refusedPack.set(DD, ED.url), this.coreRefused.add(DD), this.notDownloaded.delete(DD), this.pending.has(DD)) return void(null === (cD = this.onPackFileFailed) || void 0 === cD || cD.call(this, DD, AD(ED.url)));
        const mD = this.Fy(DD, ED.attempt.ask);
        mD.recheck = ED.attempt.recheck, this.afterRefusal(DD, mD, ED.url)
      }
      async afterRefusal(DD, ED, aD) {
        var cD;
        let mD;
        try {
          mD = await this.wanted(DD)
        } catch (kD) {
          return void(this.pending.get(DD) === ED && this.giveUp(DD, ED, aD, kD))
        }
        this.pending.get(DD) === ED && (mD.inPlaceOf !== aD ? ED.ask || (null !== (cD = mD.url) && void 0 !== cD ? cD : void 0) !== this.drawn.get(DD) ? this.fetch(DD, ED, mD.url, mD.inPlaceOf) : this.pending.delete(DD) : this.fallBack(DD, ED, aD, AD(aD)))
      }
      Fy(DD, ED) {
        const aD = {
          url: void 0,
          ask: ED,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(DD, aD);
        for (let cD = this.ready.length - 1; cD >= 0; cD--) this.ready[cD].file === DD && this.ready.splice(cD, 1);
        return aD
      }
      async wanted(DD) {
        const ED = await this.files.url(DD);
        return null !== ED && this.refusedPack.get(DD) === ED ? {
          url: await this.files.shippedUrl(DD),
          inPlaceOf: ED
        } : {
          url: ED,
          inPlaceOf: void 0
        }
      }
      fetchWanted(DD, ED) {
        const aD = this.files.url(DD);
        aD instanceof Promise ? aD.then((aD => {
          this.fetchFound(DD, ED, aD)
        }), (aD => {
          this.pending.get(DD) === ED && this.giveUp(DD, ED, "", aD)
        })) : this.fetchFound(DD, ED, aD)
      }
      fetchFound(DD, ED, aD) {
        null !== aD && this.refusedPack.get(DD) === aD ? Promise.resolve(this.files.shippedUrl(DD)).then((cD => {
          this.fetch(DD, ED, cD, aD)
        }), (cD => {
          this.pending.get(DD) === ED && this.giveUp(DD, ED, aD, cD)
        })) : this.fetch(DD, ED, aD)
      }
      fetch(DD, ED, aD, cD) {
        this.pending.get(DD) === ED && (ED.url = aD, ED.inPlaceOf = cD, null !== aD ? this.load(DD, ED, aD) : this.buildFile(DD, ED, "", bD))
      }
      load(DD, ED, aD) {
        const cD = this.Dy.get(DD);
        (null === cD || void 0 === cD ? void 0 : cD.url) !== aD ? this.fetchFile(aD).then((cD => {
          this.pending.get(DD) === ED && (this.keep(DD, aD, cD), this.buildFile(DD, ED, aD, cD))
        }), (cD => {
          this.pending.get(DD) === ED && this.fallBack(DD, ED, aD, cD)
        })) : this.buildFile(DD, ED, aD, cD.glb)
      }
      buildFile(DD, ED, aD, cD) {
        let mD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const kD = cD.byteLength > 0 && (0, CD.l)(aD) ? (DD | CD.d) >>> 0 : DD;
        this.queueRecord(DD, ED, aD, cD, this.build(kD, cD), mD)
      }
      queueRecord(DD, ED, aD, mD, kD, TD) {
        kD.then((kD => {
          if (this.pending.get(DD) !== ED) return;
          if (cD.G + (0, cD._e)(kD.byteLength) > cD.gd) return void this.ringRefused(DD, ED, aD, new WD(`${PD(aD)}'s record is ${kD.byteLength-FD.e} bytes, past the cmd ring's ${cD.gd}`), TD);
          const vD = {
            file: DD,
            url: aD,
            payload: kD,
            glb: mD,
            attempt: ED
          };
          TD ? this.ready.unshift(vD) : this.ready.push(vD)
        }))
      }
      async fallBack(DD, ED, aD, cD) {
        var mD;
        let kD = null,
          TD = cD;
        try {
          kD = await this.files.shippedUrl(DD)
        } catch (vD) {
          TD = vD
        }
        this.pending.get(DD) === ED && (null !== kD && kD !== aD ? (null === (mD = this.onPackFileFailed) || void 0 === mD || mD.call(this, DD, cD), ED.ask || this.drawn.get(DD) !== kD ? (ED.url = kD, ED.inPlaceOf = aD, this.load(DD, ED, kD)) : this.pending.delete(DD)) : this.giveUp(DD, ED, aD, TD))
      }
      ringRefused(DD, ED, aD, cD) {
        let mD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, CD.l)(aD) ? this.fallBack(DD, ED, aD, cD): this.giveUp(DD, ED, aD, cD, mD)
      }
      giveUp(DD, ED, aD, cD) {
        let mD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.onFailure({
            file: DD,
            url: PD(aD),
            error: cD,
            startup: this.startupLeft.has(DD)
          }), !ED.ask && this.drawn.has(DD)) return void this.pending.delete(DD);
        const kD = sD(cD);
        if (null !== kD) {
          var TD;
          const vD = null !== (TD = this.notDownloaded.get(DD)) && void 0 !== TD ? TD : 0,
            nD = "missing" === kD || vD >= 8 || this.coreRefused.has(DD) && !this.drawn.has(DD);
          return this.waitLate(DD, {
            url: aD,
            kind: kD,
            lateOnly: nD,
            inPlaceOf: ED.inPlaceOf
          }), nD && null === this.firstHeld && !this.stopped && this.tellHeld({
            file: DD,
            url: PD(aD),
            kind: kD,
            came: !1
          }), vD >= 8 ? (this.pending.delete(DD), void(ED.recheck && this.resendIfChanged(DD))) : (this.notDownloaded.set(DD, vD + 1), void this.queueRecord(DD, ED, aD, bD, Promise.resolve((0, FD.n)(DD, (0, jD.g)(cD))), mD))
        }
        this.buildFile(DD, ED, aD, bD, mD)
      }
      waitLate(DD, ED) {
        const aD = this.lateWaits.get(DD);
        if (void 0 !== aD && aD.url !== ED.url && this.forgetLate(DD), this.stopped) return;
        const cD = (null === aD || void 0 === aD ? void 0 : aD.url) === ED.url ? aD.taker : aD => {
          this.lateCame(DD, ED.url, aD)
        };
        this.lateWaits.set(DD, {
          ...ED,
          taker: cD
        }), this.playing && this.late.wait(ED.url, ED.kind, this.takesTurns(ED), cD)
      }
      setPlaying(DD) {
        if (DD !== this.playing) {
          this.playing = DD;
          for (const ED of this.lateWaits.values()) DD ? this.late.wait(ED.url, ED.kind, this.takesTurns(ED), ED.taker) : this.late.cancel(ED.url, ED.taker);
          DD && this.lateWaits.size > 0 && this.late.wake()
        }
      }
      takesTurns(DD) {
        return DD.lateOnly || this.coreRests
      }
      tellHeld(DD) {
        var ED;
        this.firstHeld = DD, null === (ED = this.onHeld) || void 0 === ED || ED.call(this, DD)
      }
      forgetLate(DD) {
        const ED = this.lateWaits.get(DD);
        this.lateWaits.delete(DD), void 0 !== ED && this.late.cancel(ED.url, ED.taker)
      }
      lateCame(DD, ED, aD) {
        var cD, mD;
        const kD = this.pending.get(DD),
          TD = this.lateWaits.get(DD),
          vD = void 0 !== TD && this.takesTurns(TD);
        this.forgetLate(DD);
        const nD = this.drawn.get(DD) === ED,
          sD = this.written.get(DD);
        if ((null === sD || void 0 === sD ? void 0 : sD.url) === ED && !sD.empty || void 0 !== kD && kD.url !== ED || nD && !vD) return;
        this.keep(DD, ED, aD);
        const ID = this.Fy(DD, null !== (cD = null === kD || void 0 === kD ? void 0 : kD.ask) && void 0 !== cD ? cD : vD);
        ID.url = ED, ID.held = nD, ID.inPlaceOf = null === TD || void 0 === TD ? void 0 : TD.inPlaceOf, ID.recheck = !0, this.buildFile(DD, ID, ED, aD), null === (mD = this.onLateFile) || void 0 === mD || mD.call(this)
      }
      stop() {
        this.stopped = !0;
        for (const DD of Array.from(this.lateWaits.keys())) this.forgetLate(DD)
      }
      keep(DD, ED, aD) {
        var cD, mD;
        this.keptTotal += aD.byteLength - (null !== (cD = null === (mD = this.Dy.get(DD)) || void 0 === mD ? void 0 : mD.glb.byteLength) && void 0 !== cD ? cD : 0), this.Dy.set(DD, {
          url: ED,
          glb: aD
        })
      }
      async resendIfChanged(DD) {
        var ED;
        if (0 !== (DD & CD.h)) return;
        let aD;
        try {
          aD = await this.wanted(DD)
        } catch {
          return
        }(null !== (ED = aD.url) && void 0 !== ED ? ED : void 0) === this.drawn.get(DD) || this.pending.has(DD) || this.written.has(DD) || this.fetch(DD, this.Fy(DD, !1), aD.url, aD.inPlaceOf)
      }
      drain(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === DD) return;
        let aD = 0,
          cD = 0;
        for (; cD < this.ready.length && aD < 262144;) {
          const TD = this.ready[cD];
          if (this.written.has(TD.file)) {
            cD++;
            continue
          }
          const vD = this.nextSeq;
          new DataView(TD.payload.buffer, TD.payload.byteOffset, TD.payload.byteLength).setUint32(FD.g, vD, !0);
          const nD = TD.attempt.held && TD.glb.byteLength > 0 && this.drawn.get(TD.file) === TD.url;
          if (DD(VD, nD ? 1 : 0, TD.payload)) {
            if (this.nextSeq = vD >= eD - 1 ? 1 : vD + 1, this.ready.splice(cD, 1), aD += TD.payload.byteLength, this.pending.delete(TD.file), this.startupLeft.delete(TD.file), this.written.set(TD.file, {
                seq: vD,
                url: TD.url,
                empty: 0 === TD.glb.byteLength,
                failed: (0, FD.j)(TD.payload),
                attempt: TD.attempt
              }), TD.glb.byteLength > 0) try {
              var mD;
              null === (mD = this.onWritten) || void 0 === mD || mD.call(this, TD.file, TD.glb)
            } catch (kD) {
              console.warn("ModelFeed: reading the file's images failed", kD)
            }
          } else {
            if (null === ED || 0 === TD.glb.byteLength || ED(TD.payload.byteLength)) return;
            this.ready.splice(cD, 1);
            const DD = new WD(`${PD(TD.url)}'s record is ${TD.payload.byteLength-FD.e} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(TD.file, TD.attempt, TD.url, DD, !0)
          }
        }
      }
    }

    function AD(DD) {
      return new wD(`presentation refused ${PD(DD)}`)
    }

    function PD(DD) {
      return DD.startsWith("data:") ? `${DD.slice(0,Math.min(Math.max(DD.indexOf(","),5),64))},...` : DD
    }
  },
  42745: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD,
      h: () => kD,
      i: () => ID,
      l: () => vD,
      n: () => sD,
      r: () => nD
    });
    var cD = aD(4148),
      mD = aD(6888);
    const kD = 2147483648,
      TD = 1073741824;

    function vD(DD) {
      return DD.startsWith("data:")
    }

    function nD(DD) {
      let {
        onTableFailed: ED,
        packUrl: aD
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      sD().catch((DD => {
        null === ED || void 0 === ED || ED(DD)
      }));
      const cD = async ED => (await sD()).fileUrl((ED & ~kD) >>> 0, DD);
      return {
        startup: [],
        url: async DD => {
          if (aD && 0 === (DD & kD)) {
            const ED = await sD(),
              cD = ED.filePackName(DD),
              mD = null === cD || "lifeform" === ED.fileSource(DD) ? null : aD(cD);
            if (null !== mD) return mD
          }
          return cD(DD)
        },
        shippedUrl: cD
      }
    }

    function sD() {
      return aD.e(60).then((() => aD(46168)))
    }
    async function ID(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return DD.startsWith("data:") ? (0, mD.d)(DD.slice(DD.indexOf(",") + 1), ED) : (0, cD.E)(DD, {
        spare: ED
      })
    }
  },
  42752: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => sD,
      g: () => ID,
      j: () => FD,
      m: () => jD,
      n: () => SD,
      p: () => yD,
      q: () => CD
    });
    const cD = 826427981,
      mD = 0,
      kD = 1,
      TD = 2,
      vD = 44,
      nD = 58,
      sD = 8,
      ID = 4;

    function uD(DD, ED, aD) {
      const mD = (new TextEncoder).encode(aD),
        kD = sD + 4 * (ED.length + 2),
        TD = new Uint8Array(kD + (mD.byteLength + 3 & -4)),
        vD = new DataView(TD.buffer);
      return vD.setUint32(0, DD, !0), vD.setUint32(sD, cD, !0), ED.forEach(((DD, ED) => {
        vD.setUint32(sD + 4 * (ED + 1), DD, !0)
      })), vD.setUint32(kD - 4, mD.byteLength, !0), TD.set(mD, kD), TD
    }

    function yD(DD, ED) {
      return uD(DD, [TD], ED)
    }

    function SD(DD, ED) {
      return uD(DD, [kD, nD], ED)
    }

    function CD(DD, ED) {
      return uD(DD, [kD, vD], ED)
    }

    function FD(DD) {
      const ED = sD;
      if (DD.byteLength < ED + 8) return !1;
      const aD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
      return aD.getUint32(ED, !0) === cD && aD.getUint32(ED + 4, !0) !== mD
    }

    function jD(DD) {
      const ED = sD;
      if (DD.byteLength < ED + 12) return !1;
      const aD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
      return aD.getUint32(ED, !0) === cD && aD.getUint32(ED + 4, !0) === kD && aD.getUint32(ED + 8, !0) === vD
    }
  },
  42519: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      f: () => ID,
      h: () => TD,
      l: () => nD
    });
    var cD = aD(42313);
    class mD extends Error {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${DD}: the module trapped${aD?" in an earlier call":""}: ${String(ED)}`, {
          cause: ED
        }), this.site = DD, this.trap = ED, this.earlier = aD, this.name = "ModuleTrapError", ED instanceof Error && void 0 !== ED.stack && (this.stack = `${this.name}: ${this.message}\n${ED.stack}`)
      }
    }
    const kD = new WeakMap;

    function TD(DD) {
      return kD.has(DD)
    }

    function vD(DD, ED) {
      kD.has(DD) || kD.set(DD, ED)
    }

    function nD(DD, ED) {
      return !!(0, cD.e)(ED) && (vD(DD, ED), !0)
    }
    const sD = [
      ["error", DD => DD.error],
      ["unhandledrejection", DD => DD.reason]
    ];

    function ID(DD, ED, aD) {
      let TD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return kD.has(DD) ? Promise.reject(new mD(ED, kD.get(DD), !0)) : new Promise(((kD, nD) => {
        const ID = aD => {
            vD(DD, aD), SD(), nD(new mD(ED, aD))
          },
          uD = DD => {
            DD instanceof WebAssembly.RuntimeError ? ID(DD) : (SD(), nD(DD))
          },
          yD = sD.map((DD => {
            let [ED, aD] = DD;
            return [ED, DD => {
              const ED = aD(DD);
              (0, cD.e)(ED) && ID(ED)
            }]
          })),
          SD = () => {
            for (const [DD, ED] of yD) null === TD || void 0 === TD || TD.removeEventListener(DD, ED)
          };
        for (const [DD, ED] of yD) null === TD || void 0 === TD || TD.addEventListener(DD, ED);
        let CD;
        try {
          CD = aD()
        } catch (FD) {
          return void uD(FD)
        }
        CD.then((DD => {
          SD(), kD(DD)
        }), uD)
      }))
    }
  },
  42609: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => MD,
      B: () => ZD,
      D: () => aE,
      E: () => EE,
      H: () => cE,
      J: () => BD,
      L: () => xD,
      O: () => qD,
      e: () => XD,
      i: () => oD,
      j: () => OD,
      k: () => UD,
      m: () => hD,
      q: () => lD,
      s: () => YD,
      v: () => zD,
      w: () => iD,
      x: () => AD,
      y: () => wD
    });
    var cD = aD(875),
      mD = aD(8578),
      kD = aD(42614),
      TD = aD(42623);
    const vD = 1,
      nD = 18,
      sD = 19,
      ID = 20,
      uD = 21,
      yD = 22,
      SD = 25,
      CD = 23,
      FD = 24,
      jD = {
        [vD]: "link",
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
        [nD]: "retry linked",
        [sD]: "fallback linked",
        [ID]: "fallback failed",
        [uD]: "link stalled",
        [yD]: "link left pending",
        [CD]: "moved to general",
        [FD]: "moved to unlit",
        [SD]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function VD(DD, ED, aD) {
      return DD === nD ? "program retry" : DD === vD ? "program link" : DD === uD ? "program link stall" : DD === yD ? "program link pending" : DD === SD ? "program preview link pending" : DD === sD || DD === ID || DD === CD || DD === FD ? `program ${ED} ${aD}` : "program"
    }
    const eD = 6,
      bD = 7,
      WD = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [eD]: "meshes pack retry recovered",
        [bD]: "meshes pack retry failed"
      };

    function wD(DD, ED) {
      return DD !== mD.E.RenderInternal ? null : ED === eD ? "recovered" : ED === bD ? "failed" : null
    }

    function MD(DD, ED) {
      return void 0 !== DD && null !== ED && DD.includes("model code") ? `${ED} pack: ${DD}` : DD
    }

    function AD(DD) {
      return "recovered" === DD ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const PD = {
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
      ND = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      GD = 13,
      tD = 14,
      KD = 15,
      HD = {
        [GD]: "underwater twins path",
        [KD]: "underwater twins built"
      };

    function QD(DD) {
      return DD >>> 8 & 15
    }

    function rD(DD) {
      var ED;
      return null !== (ED = cD.Hc[DD - 1]) && void 0 !== ED ? ED : null
    }

    function qD(DD, ED) {
      if (DD !== mD.E.RenderSerialLinks || (255 & ED) !== GD) return null;
      const aD = QD(ED);
      if (0 === aD) return "twins_on";
      const cD = rD(aD);
      return null === cD ? null : `twins_off_${cD}`
    }

    function BD(DD) {
      var ED;
      const aD = null === (ED = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== DD && void 0 !== DD ? DD : "")) || void 0 === ED ? void 0 : ED[1];
      return null !== aD && void 0 !== aD ? aD : null
    }
    const JD = {
        11: "none read after view",
        12: "some read after view"
      },
      RD = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...JD,
        ...HD,
        [tD]: "underwater twins tripped",
        18: "underwater waterline off slow build",
        19: "underwater waterline off slow read",
        20: "underwater waterline off early status",
        21: "underwater waterline off link stalled",
        22: "underwater waterline off program failed"
      },
      XD = 16,
      oD = 17,
      LD = 5;

    function xD(DD, ED, aD) {
      return DD === mD.E.RenderSerialLinks && (ED & (1 << LD) - 1) === aD ? ED >>> LD : null
    }

    function iD(DD, ED) {
      return DD === mD.E.RenderSerialLinks && (255 & ED) === tD
    }

    function zD(DD, ED) {
      return DD === mD.E.RenderSerialLinks && (void 0 !== HD[255 & ED] || null !== xD(DD, ED, XD) || null !== xD(DD, ED, oD))
    }
    const fD = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function lD(DD, ED) {
      return DD === mD.E.RenderSerialLinks && void 0 !== JD[ED]
    }

    function hD(DD, ED) {
      return DD === mD.E.RenderInternal && (ED >>> 8 & 255) === yD
    }

    function YD(DD, ED) {
      return DD === mD.E.RenderInternal && (ED >>> 8 & 255) === SD
    }

    function UD(DD, ED) {
      return DD === mD.E.RenderSerialLinks && void 0 !== fD[15 & ED]
    }
    const pD = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function gD(DD, ED) {
      var aD;
      return null !== (aD = DD[ED]) && void 0 !== aD ? aD : (0, TD.d)(ED)
    }

    function ZD() {
      return (0, TD.d)((0, kD.b)())
    }

    function OD(DD, ED) {
      switch (DD) {
        case mD.E.RenderSceneRowNotDrawn:
          return {
            words: ` ${gD(PD,ED)}`, instance: String(ED), group: String(DD)
          };
        case mD.E.RenderChunkMeshNotDrawn: {
          const aD = 0 === (128 & ED) ? "" : " shortage",
            cD = ED >>> 8;
          return {
            words: ` ${gD(ND,127&ED)}${aD}${0===cD?"":` kind ${(0,TD.d)(cD)}`}`,
            instance: String(ED),
            group: String(DD)
          }
        }
        case mD.E.RenderInternal: {
          const aD = gD(WD, 255 & ED),
            cD = ED >>> 8 & 255;
          if (0 === cD) {
            const cD = wD(DD, ED);
            return null !== cD ? {
              words: ` ${aD}`,
              instance: String(ED),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: cD
              }
            } : {
              words: ` ${aD}`,
              instance: String(ED),
              group: String(DD)
            }
          }
          const mD = gD(jD, cD),
            kD = ED >>> 16;
          return {
            words: ` ${aD} ${mD} program ${(0,TD.d)(kD)}`,
            instance: `${aD} ${mD} ${kD}`,
            group: VD(cD, mD, aD),
            gpuDetails: {
              programFailure: mD,
              program: String(kD)
            }
          }
        }
        case mD.E.RenderSerialLinks: {
          if (UD(DD, ED)) {
            const DD = function(DD) {
              const ED = (ED, aD) => (0, TD.d)(DD >>> ED & (1 << aD) - 1),
                aD = DD >>> 30 & 1 ? " restored" : "";
              return `link census ${fD[15&DD]} linked ${ED(22,8)} failed ${ED(4,6)} retried ${ED(10,6)} fallback ${ED(16,6)}${aD}`
            }(ED);
            return {
              words: ` ${DD}`,
              instance: String(15 & ED),
              group: "link census",
              gpuDetails: {
                linkCensus: DD
              }
            }
          }
          const aD = 255 & ED;
          if (aD === tD || void 0 !== HD[aD]) {
            const mD = gD(RD, aD),
              kD = aD === tD ? function(DD) {
                var ED;
                const aD = QD(DD),
                  mD = {
                    twinsTrip: null !== (ED = rD(aD)) && void 0 !== ED ? ED : String(aD)
                  },
                  kD = cD.Dc[(DD >>> 12 & 15) - 1];
                return void 0 !== kD && (mD.twinsCall = kD, mD.twinsCallMs = String(DD >>> 16)), mD
              }(ED) : void 0;
            return {
              words: ` ${mD}`,
              instance: String(aD),
              group: String(DD),
              gpuDetails: {
                serialLinks: mD,
                ...kD
              },
              countContext: kD
            }
          }
          const mD = xD(DD, ED, XD),
            kD = xD(DD, ED, oD),
            vD = null !== mD ? `underwater twins ready ${mD} ms after view` : null !== kD ? `underwater twins slowest step ${kD} ms` : gD(RD, ED);
          return {
            words: ` ${vD}`,
            instance: String(ED),
            group: String(DD),
            gpuDetails: {
              serialLinks: vD
            }
          }
        }
        case mD.E.RenderGlErrorAfterRestore: {
          const aD = gD(pD, 65535 & ED),
            cD = ED >>> 16,
            mD = 65535 !== cD;
          return {
            words: ` ${aD}${mD?` program ${(0,TD.d)(cD)}`:""}`,
            instance: String(ED),
            group: String(DD),
            gpuDetails: mD ? {
              glError: aD,
              program: String(cD)
            } : {
              glError: aD
            }
          }
        }
        default:
          return null
      }
    }
    const dD = 2,
      DE = new Map;

    function EE(DD) {
      let {
        group: ED,
        instance: aD
      } = DD, cD = DE.get(ED);
      return void 0 === cD && (cD = [], DE.set(ED, cD)), !cD.includes(aD) && (cD.length >= dD || (cD.push(aD), !1))
    }

    function aE() {
      return DE.size > 0
    }

    function cE() {
      DE.clear()
    }
  },
  42714: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => GD,
      h: () => BD
    });
    var cD = aD(6513),
      mD = aD(6521),
      kD = aD(2438),
      TD = aD(28),
      vD = aD(7425),
      nD = aD(6450),
      sD = aD(925),
      ID = aD(44),
      uD = (aD(6484), aD(6497));
    const yD = "lowFullModelDraw";

    function SD() {
      const DD = (0, sD.t)(),
        ED = null === DD ? void 0 : function(DD) {
          return "adreno_6" === DD ? (0, uD.c)() ? .1 : 1 : "adreno_7" === DD ? .1 : void 0
        }(DD);
      return void 0 !== ED && function() {
        const DD = ID.h.getItem(yD);
        if ("number" === typeof DD && DD >= 0 && DD < 1) return DD;
        const ED = Math.random();
        return ID.h.setItem(yD, ED), ED
      }() >= ED
    }
    var CD = aD(8578),
      FD = aD(42716),
      jD = aD(42724),
      VD = aD(11106);

    function eD(DD, ED) {
      const aD = jD.q[ED.policy];
      if (void 0 !== ED.builtIn) return DD.setShaderPackPreset((0, cD.d)(ED.builtIn, ED.plantless), aD);
      const mD = (0, VD.d)(ED.variants);
      return DD.setShaderPack(mD.variantFlags, mD.hooks, mD.moduleCodes, (0, jD.K)(ED.layers), aD, ED.keepCircleShadows)
    }
    var bD = aD(42727);
    const WD = 0,
      wD = 1,
      MD = 2,
      AD = 3,
      PD = 4,
      ND = "shaderPack:failedToCompile";
    class GD extends Error {
      constructor(DD) {
        super(`the shader pack can't run in this game: ${DD}`), this.messageKey = DD, this.name = "ShaderPackJoinError"
      }
    }
    let tD = !1;
    const KD = "strict";

    function HD(DD) {
      var ED;
      return null !== (ED = DD.harnessPolicy) && void 0 !== ED ? ED : KD
    }
    class QD {
      constructor(DD) {
        this.deps = DD, this.pagePack = void 0, this.loaded = null, this.policy = KD, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = DD.load().catch((ED => (DD.warn("the shader pack could not load: the game draws without it", ED), {
          status: "none"
        }))).then((async DD => (this.loaded = DD, "active" === DD.status && (this.handOverToPreviews(DD.pack, HD(DD)), this.policy = await this.homePolicy(DD), this.handOver()), DD)))
      }
      async join(DD) {
        this.leave();
        const ED = this.game,
          [aD, kD] = await Promise.all([this.pagePack, this.policyOf(DD)]);
        if (ED !== this.game || "none" === aD.status || tD) return null;
        const TD = "active" === aD.status ? (0, cD.p)(aD.pack, kD) : (0, mD.q)(aD.variants, kD);
        if (TD && "active" === aD.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (TD) {
          const DD = this.cantRun(aD, kD);
          if (null !== DD) return DD
        } else if ("blocked" === aD.status || null === this.packCore()) return null;
        return this.policy = kD, this.handOver(), TD && this.refused ? ND : (this.joined = !0, this.offInThisGame = !TD, null)
      }
      async joinWithoutGame() {
        this.leave();
        const DD = await this.pagePack;
        if ("active" !== DD.status || tD) return;
        const ED = HD(DD);
        ED !== this.policy && (this.policy = ED, this.handOver())
      }
      async replay(DD) {
        var ED;
        const aD = this.join(DD);
        this.replayGame = this.game;
        const cD = await aD;
        null === cD ? (await (null === (ED = this.deps.looks) || void 0 === ED ? void 0 : ED.ensure(this.joinedGlLook()).catch((DD => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", DD)
        }))), this.playable()) : this.deps.failInGame(cD, !1)
      }
      cantRun(DD, ED) {
        const {
          noWebGpu: aD
        } = this.deps, cD = this.packCore();
        if ("blocked" === DD.status) {
          return "shaderPack:failedUnchecked" === DD.messageKey && null === cD && aD.noAdapter ? aD.messageKey : DD.messageKey
        }
        return this.refused || this.failedPolicies.has(ED) ? ND : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !tD
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const DD = this.codeInJoinedGame();
        return null === DD ? null : (0, bD.h)(DD, this.policy)
      }
      implInJoinedGame() {
        const DD = this.codeInJoinedGame();
        return null === DD ? null : (0, bD.d)(DD)
      }
      codeInJoinedGame() {
        var DD;
        return this.runsInJoinedGame() && "active" === (null === (DD = this.loaded) || void 0 === DD ? void 0 : DD.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(ND);
          else {
            null !== this.couldntRun ? this.notify(vD.e, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [DD, ED] of this.fallbackPolicies) ED.has(this.policy) && this.notifyFallback(DD)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(DD) {
        for (const {
            code: ED,
            detail: aD
          }
          of DD) {
          if (ED !== CD.E.RenderShaderPackNotRun) continue;
          const DD = 255 & aD;
          if (null === this.deps.looks || DD === AD) switch (DD) {
            case WD:
              this.refused = !0, this.failed();
              break;
            case wD:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case MD:
            case PD: {
              const ED = DD === PD ? "sky" : "model";
              let aD = this.fallbackPolicies.get(ED);
              aD || (aD = new Set, this.fallbackPolicies.set(ED, aD)), aD.add(this.policy), this.playing && this.notifyFallback(ED);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (tD) return;
        tD = !0, this.deps.droppedToClassic();
        const {
          looks: DD,
          core: ED,
          previews: aD
        } = this.deps, cD = () => {
          for (const DD of [ED, aD]) null !== DD && DD.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === DD) return void cD();
        (async () => {
          for (let aD = 1;; aD++) try {
            return void await DD.ensure("classic")
          } catch (ED) {
            if (3 === aD) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", ED);
            await (0, kD.e)(2e3)
          }
        })().finally(cD)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(ND) : this.failedWhileJoining = !0)
      }
      fail(DD) {
        const ED = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(DD, ED)
      }
      notifyFallback(DD) {
        this.notified.has(DD) || (this.notified.add(DD), this.notify(vD.h[DD].notice))
      }
      notify(DD, ED) {
        const aD = this.game;
        this.deps.notify(DD, (() => aD === this.game && this.joined), ED)
      }
      packCore() {
        const DD = this.loaded;
        return null === this.deps.looks || "active" === (null === DD || void 0 === DD ? void 0 : DD.status) && void 0 !== DD.pack.builtIn ? this.deps.core : null
      }
      handOver() {
        var DD;
        const ED = this.packCore();
        null !== ED && "active" === (null === (DD = this.loaded) || void 0 === DD ? void 0 : DD.status) && (eD(ED, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(DD, ED) {
        const {
          previews: aD
        } = this.deps;
        null === aD || null !== this.deps.looks && void 0 === DD.builtIn || eD(aD, {
          ...DD,
          policy: ED
        })
      }
      homePolicy(DD) {
        const ED = this.deps.likelyGame();
        return null !== DD.harnessPolicy || null === ED ? Promise.resolve(HD(DD)) : this.policyOf(ED)
      }
      policyOf(DD) {
        return this.deps.policyOf(DD).catch((DD => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", DD), KD)))
      }
    }
    const rD = "wasmShaderPackNotice";
    let qD = !1;

    function BD(DD, ED, mD, kD, sD) {
      let ID = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const uD = "compatibility_mode" === (null === sD || void 0 === sD ? void 0 : sD.reason),
        yD = uD ? null : DD,
        CD = uD ? null : ED,
        jD = Promise.all([Promise.resolve().then((() => aD(6470))), Promise.resolve().then((() => aD(6503)))]).then((DD => {
          let [{
            noteShaderPackPresetRenderer: ED
          }, {
            noteShaderPackPresetV2Renderer: aD,
            presetV2RendererOf: cD
          }] = DD;
          ED((() => Promise.resolve(null !== yD && "webgpu" === (null === sD || void 0 === sD ? void 0 : sD.backend)))), aD(cD(null !== yD, sD))
        })).catch((DD => {
          kD("the shader pack preset test could not load", DD)
        }));
      return qD || (qD = !0, TD.l.subscribe(rD, (DD => {
        let {
          translationKey: ED,
          stillCurrent: aD,
          reasonKey: cD
        } = DD;
        aD() && TD.l.Ou("chat", (0, vD.l)(ED, cD))
      }))), new QD({
        load: async () => (await jD, async function(DD, ED) {
          const {
            shaderPackPage: mD,
            harnessShaderPackMode: kD
          } = await aD.e(167).then((() => aD(42967))), TD = await mD.load();
          if ("active" !== TD.status) return TD;
          const {
            pack: vD
          } = TD;
          if (void 0 !== vD.builtIn) {
            if (null !== DD) {
              if (tD) return {
                status: "none"
              };
              try {
                await DD.ensure("low")
              } catch (sD) {
                return ED("WebGL2's built-in Low look did not load: the page draws the default's", sD), {
                  status: "none"
                }
              }
            }
            const aD = (0, cD.j)(vD.builtIn) && (null !== DD || SD());
            return {
              status: "active",
              pack: {
                builtIn: vD.builtIn,
                plantless: aD
              },
              harnessPolicy: kD()
            }
          }
          const {
            shaderPackTextures: nD
          } = await aD.e(168).then((() => aD(11104)));
          return {
            status: "active",
            pack: {
              variants: vD.variants,
              layers: nD().layers,
              keepCircleShadows: vD.keepCircleShadows
            },
            harnessPolicy: kD()
          }
        }(ID, kD)),
        policyOf: JD,
        likelyGame: FD.k,
        core: yD,
        previews: CD,
        noWebGpu: mD,
        notify: (DD, ED, aD) => {
          const cD = {
            translationKey: DD,
            stillCurrent: ED,
            reasonKey: aD
          };
          TD.l.Ou(rD, cD, !0)
        },
        failInGame: (DD, ED) => {
          ED && Promise.all([aD.e(167), aD.e(330)]).then((() => aD(44931))).then((DD => {
            let {
              reportShaderPackFailedInGame: ED
            } = DD;
            ED()
          })).catch((DD => {
            kD("the shader pack's failure could not be reported", DD)
          })), TD.l.Ou(vD.g, DD)
        },
        looks: ID,
        droppedToClassic: () => {
          (0, nD.e)(), Promise.all([aD.e(167), aD.e(330)]).then((() => aD(44931))).then((DD => {
            let {
              reportLowDroppedToClassic: ED
            } = DD;
            ED()
          })).catch((DD => {
            kD("the built-in Low's drop to the default look could not be reported", DD)
          }))
        },
        warn: kD
      })
    }
    async function JD(DD) {
      var ED;
      const [{
        shaderPackPage: cD,
        harnessShaderPackMode: mD
      }, {
        getShaderPackPolicy: kD
      }] = await Promise.all([aD.e(167).then((() => aD(42967))), aD.e(331).then((() => aD(55114)))]);
      return await cD.load(), null !== (ED = mD()) && void 0 !== ED ? ED : kD(DD)
    }
  },
  42625: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      f: () => kD
    });
    var cD = aD(8576);
    const mD = new Map([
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

    function kD(DD) {
      const ED = mD.get(DD >>> cD.Xd.STORE_SHIFT);
      return void 0 === ED ? "unnamed store full" : `${ED} full at ${DD&cD.Xd.ROWS}`
    }

    function TD(DD) {
      return "store " + (DD >>> cD.Xd.STORE_SHIFT)
    }
  },
  42761: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD,
      e: () => jD,
      i: () => nD,
      j: () => sD,
      n: () => ID,
      o: () => yD
    });
    var cD = aD(42388),
      mD = aD(42765);
    const kD = "atlas:",
      TD = 3e4;
    class vD extends Error {
      constructor(DD, ED) {
        super(`fetching ${DD} answered HTTP ${ED}`), this.url = DD, this.status = ED, this.name = "TerrainTextureFetchError"
      }
    }

    function nD(DD) {
      if (!DD.startsWith(kD)) return null;
      const ED = Number(DD.slice(kD.length));
      return Number.isInteger(ED) && ED >= 0 ? ED : null
    }
    async function sD() {
      const DD = await aD.e(9).then((() => aD(40331)));
      return {
        atlasSheets: DD.blockAtlasUrls,
        texture: ED => {
          var aD, cD, kD;
          return null !== (aD = null !== (cD = null !== (kD = DD.animatedBlockTextures[ED]) && void 0 !== kD ? kD : DD.rotatedBlockTextures[ED]) && void 0 !== cD ? cD : mD.c[ED]) && void 0 !== aD ? aD : null
        }
      }
    }
    async function ID(DD) {
      const ED = new AbortController,
        aD = setTimeout((() => {
          ED.abort(new DOMException(`${DD} took over ${TD} ms`, "TimeoutError"))
        }), TD);
      let cD;
      try {
        const aD = await fetch(DD, {
          signal: ED.signal
        });
        if (!aD.ok) throw new vD(DD, aD.status);
        cD = await aD.blob()
      } finally {
        clearTimeout(aD)
      }
      const mD = await createImageBitmap(cD, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return yD(mD)
      } finally {
        mD.close()
      }
    }
    const uD = 8192;

    function yD(DD) {
      const {
        width: ED,
        height: aD
      } = DD, mD = Math.max(1, Math.min(aD, uD)), kD = (0, cD.g)(ED, mD, {
        willReadFrequently: !0
      });
      if (!kD) throw new Error("no 2D context to read the texture back");
      kD.globalCompositeOperation = "copy";
      const TD = new Uint8Array(ED * aD * 4);
      for (let cD = 0; cD < aD; cD += mD) {
        const vD = Math.min(mD, aD - cD);
        kD.drawImage(DD, 0, cD, ED, vD, 0, 0, ED, vD), TD.set(kD.getImageData(0, 0, ED, vD).data, cD * ED * 4)
      }
      return {
        width: ED,
        height: aD,
        pixels: TD
      }
    }
    async function SD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ID;
      const cD = [],
        mD = await Promise.all(DD.map((async DD => {
          var mD, TD;
          const vD = null !== (mD = null === (TD = ED.decoded) || void 0 === TD ? void 0 : TD.call(ED, DD)) && void 0 !== mD ? mD : null,
            sD = null === vD ? function(DD, ED) {
              if (DD.startsWith(kD)) {
                var aD;
                const cD = nD(DD);
                return null === cD ? null : null !== (aD = ED.atlasSheets[cD]) && void 0 !== aD ? aD : null
              }
              return ED.texture(DD)
            }(DD, ED) : null,
            ID = null !== vD && void 0 !== vD ? vD : null === sD ? null : aD(sD);
          if (null === ID) return cD.push({
            name: DD,
            url: sD,
            error: new Error(`no URL for terrain texture ${DD}`)
          }), null;
          try {
            const ED = await ID;
            if (ED.pixels.byteLength !== ED.width * ED.height * 4) throw new Error(`decoded ${ED.pixels.byteLength} bytes for ${ED.width}x${ED.height} texels`);
            return {
              name: DD,
              texture: ED
            }
          } catch (uD) {
            return cD.push({
              name: DD,
              url: sD,
              error: uD
            }), null
          }
        }))),
        TD = mD.filter((DD => null !== DD)),
        vD = new Uint32Array(2 * TD.length);
      TD.forEach(((DD, ED) => {
        let {
          texture: aD
        } = DD;
        vD[2 * ED] = aD.width, vD[2 * ED + 1] = aD.height
      }));
      return {
        handOver: {
          names: TD.map((DD => {
            let {
              name: ED
            } = DD;
            return ED
          })),
          textures: TD.map((DD => {
            let {
              texture: ED
            } = DD;
            return ED.pixels
          })),
          sizes: vD
        },
        failures: cD
      }
    }
    const CD = [2e3, 1e4, 3e4, 6e4, 12e4];

    function FD() {}
    class jD {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CD,
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = DD, this.retryMs = ED, this.keepBelow = aD, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sD,
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const cD = ++this.started,
          mD = {
            decode: aD.decode,
            wholeAtlas: aD.wholeAtlas
          };
        return this.loadAndHandOver(ED, mD, DD, (() => {
          var DD;
          return cD < this.landed || !1 === (null === (DD = aD.wanted) || void 0 === DD ? void 0 : DD.call(aD))
        }), {
          onTaken: (DD, aD) => {
            this.landed = cD, this.current = {
              mine: cD,
              sources: ED,
              load: mD,
              Dy: DD,
              failed: aD
            }
          }
        })
      }
      restore(DD) {
        var ED;
        const aD = this.current;
        if (null === aD) return Promise.resolve(null);
        if ((null === (ED = this.restoring) || void 0 === ED ? void 0 : ED.mine) === aD.mine) return this.restoring.done;
        const cD = {
          mine: aD.mine,
          done: this.restoreLanded(aD, DD).finally((() => {
            this.restoring === cD && (this.restoring = null)
          }))
        };
        return this.restoring = cD, cD.done
      }
      get isRestoring() {
        return null !== this.restoring && this.restoring.mine === this.landed
      }
      async restoreLanded(DD, ED) {
        const aD = () => this.landed !== DD.mine,
          {
            Dy: cD
          } = DD;
        if (null !== cD) return this.stopped() ? null : this.core.setTerrainTextures(cD.names, cD.textures, cD.sizes);
        let mD = ED;
        for (let kD = 0;; kD++) {
          const ED = this.retryMs.at(kD),
            cD = {
              allOrNothingExcept: void 0 === ED ? void 0 : DD.failed
            },
            TD = await this.loadAndHandOver(DD.sources, DD.load, mD, aD, cD);
          if (!1 !== TD || void 0 === ED || this.stopped()) return TD;
          if (mD = FD, await new Promise((DD => {
              setTimeout(DD, ED)
            })), aD()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(DD, ED, aD, cD) {
        let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const kD = this.core.terrainTextureNames();
        var TD;
        if (0 === kD.length) return null === (TD = mD.onTaken) || void 0 === TD || TD.call(mD, null, new Set), !0;
        let vD, sD;
        try {
          vD = await DD(), sD = await SD(kD, vD, ED.decode)
        } catch (jD) {
          return cD() ? null : (aD({
            name: null,
            url: null,
            error: jD
          }), !1)
        }
        if (cD() || this.stopped()) return null;
        for (const nD of sD.failures) aD(nD);
        const ID = mD.allOrNothingExcept;
        if (void 0 !== ID && sD.failures.some((DD => {
            let {
              name: ED
            } = DD;
            return null === ED || !ID.has(ED)
          })) || !0 === ED.wholeAtlas && sD.failures.some((DD => {
            let {
              name: ED
            } = DD;
            return null === ED || null !== nD(ED)
          }))) return !1;
        const {
          handOver: uD
        } = sD, yD = function(DD) {
          return DD.textures.reduce(((DD, ED) => DD + ED.byteLength), 0)
        }(uD) < this.keepBelow, CD = this.core.setTerrainTextures(uD.names, uD.textures, uD.sizes, yD ? void 0 : () => {
          !async function(DD, ED) {
            await ED;
            for (const {
                buffer: cD
              }
              of DD) {
              const DD = cD;
              var aD;
              if (!DD.detached) null === (aD = DD.transfer) || void 0 === aD || aD.call(DD, 0)
            }
          }(uD.textures, vD.heldUntil)
        });
        if (CD) {
          var FD;
          const DD = new Set(sD.failures.flatMap((DD => {
            let {
              name: ED
            } = DD;
            return null === ED ? [] : [ED]
          })));
          null === (FD = mD.onTaken) || void 0 === FD || FD.call(mD, yD ? uD : null, DD)
        }
        return CD
      }
    }
  },
  42785: (DD, ED, aD) => {
    function cD(DD) {
      return "fetch" === DD || "timeout" === DD || "integrity" === DD ? "download" : "browser"
    }
    aD.d(ED, {
      d: () => mD,
      e: () => yD,
      h: () => SD,
      i: () => FD,
      m: () => uD,
      o: () => ID,
      r: () => CD,
      t: () => cD,
      w: () => sD
    });
    const mD = "https://discord.gg/playbloxd",
      kD = {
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
      TD = {
        first: "wasmUnsupported:graphicsLostHelpApp",
        still: "wasmUnsupported:stillBlockedHelpApp"
      },
      vD = {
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
          iphone: kD.iphone,
          chromebook: kD.chromebook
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

    function nD(DD, ED, aD) {
      return "noContext" === DD || "openBrowser" === ED ? kD[ED] : "app" === ED ? TD : vD[aD]["iphone" === ED || "chromebook" === ED ? ED : "closeBrowser"]
    }

    function sD(DD, ED) {
      const aD = "app" === ED;
      return "download" === DD ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === DD || "noContext" === DD || "graphicsLost" === DD ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${DD}Title`,
        help: "memory" === DD ? "wasmUnsupported:memory" + (aD ? "HelpApp" : "Help") : nD(DD, ED, "last").first,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back",
        ..."memory" !== DD && {
          noGraphics: DD
        }
      } : {
        icon: "face-dizzy",
        title: aD ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: aD ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === DD ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function ID(DD, ED) {
      return {
        ...sD(DD, ED),
        help: nD(DD, ED, "last").still
      }
    }

    function uD(DD, ED, aD) {
      let {
        stillNone: cD,
        keepsTrying: mD,
        framed: kD
      } = aD;
      const TD = nD(DD, ED, kD ? "framed" : "waiting"),
        vD = {
          ...sD(DD, ED),
          help: cD ? TD.still : TD.first
        };
      return mD ? {
        ...vD,
        note: "wasmUnsupported:keepsTrying"
      } : vD
    }

    function yD(DD, ED) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: ED ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: DD.code
        },
        discordLink: ED,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function SD(DD, ED, aD) {
      const cD = ED ? "wasmScreens:glOpenLostHelpApp" : aD ? "wasmScreens:glOpenLostHelp" : "wasmScreens:glOpenLostHelpNoDiscord";
      return {
        ...yD(DD, aD),
        help: cD
      }
    }

    function CD() {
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

    function FD(DD, ED, aD) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: aD ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: DD.reason
        },
        discordLink: null === DD.name,
        confirm: ED ? "general:reconnect" : DD.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  42614: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => nD,
      d: () => sD
    });
    var cD = aD(104),
      mD = aD(7602);
    const kD = "webgpuPipeline";

    function TD(DD) {
      return DD.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let vD = null;

    function nD() {
      if (null === vD) try {
        DD = (0, cD.getBrowserName)(), ED = (0, cD.getBrowserVersion)(), aD = (0, cD.getOperatingSystem)(), mD = (0, cD.getOperatingSystemVersion)(), vD = `${DD.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===ED?"unknown":TD(ED)}-${aD}${void 0===mD?"":`_${TD(mD)}`}`
      } catch (kD) {
        console.warn("The user agent couldn't be read for its browser code", kD), vD = "unknown"
      }
      var DD, ED, aD, mD;
      return vD
    }

    function sD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const ED = `WGPU-${nD()}`,
        cD = (DD, cD) => {
          const {
            reason: TD,
            message: vD
          } = cD, nD = String(vD);
          if ((0, mD.q)(TD, nD)) return;
          const sD = {
            pipeline: null !== DD && void 0 !== DD ? DD : "",
            reason: String(TD),
            browserMessage: nD
          };
          Promise.resolve().then((() => aD(42596))).then((DD => {
            let {
              reportCrash: aD
            } = DD;
            aD({
              kind: "coreError",
              code: ED,
              site: kD,
              fatal: !1,
              message: `${sD.pipeline} ${sD.reason}: ${sD.browserMessage}`,
              details: sD,
              error: cD
            })
          })).catch((DD => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", DD)
          }))
        },
        TD = DD.createRenderPipelineAsync;
      DD.createRenderPipelineAsync = function(DD) {
        return TD.call(this, DD).catch((ED => {
          throw cD(DD.label, ED), ED
        }))
      };
      const vD = DD.createComputePipelineAsync;
      DD.createComputePipelineAsync = function(DD) {
        return vD.call(this, DD).catch((ED => {
          throw cD(DD.label, ED), ED
        }))
      }
    }
  },
  8726: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => FD,
      D: () => kD,
      E: () => vD,
      H: () => sD,
      c: () => TD,
      g: () => mD,
      j: () => uD,
      m: () => yD,
      p: () => jD,
      q: () => nD,
      s: () => cD,
      v: () => SD,
      z: () => CD
    });
    const cD = ["public", "unlisted", "private"],
      mD = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      kD = 20,
      TD = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      vD = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      nD = ["default", "customSchematic"],
      sD = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      ID = ["survival", "peaceful", "creative"],
      uD = ["default", "flat", "twoDimensions", "skyGrid"],
      yD = ["dayNight", "fallDamage", "survivalGuns"],
      SD = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function CD(DD) {
      return ID.includes(DD)
    }

    function FD(DD) {
      return uD.includes(DD)
    }
    const jD = ["global", "perLobby", "none"]
  },
  11106: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => KD,
      g: () => HD,
      h: () => ND,
      k: () => PD
    });
    var cD = aD(6521);
    const mD = 8,
      kD = 3,
      TD = 1,
      vD = 2,
      nD = 4,
      sD = 8,
      ID = 16,
      uD = 32,
      yD = 64,
      SD = 128,
      CD = 256,
      FD = 512,
      jD = 1024,
      VD = 2048,
      eD = 4096,
      bD = 16384,
      WD = 32768,
      wD = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", cD.n, cD.j];

    function MD(DD) {
      if (!DD) return 0;
      const ED = wD.indexOf(DD);
      if (ED <= 0) throw new Error(`"${DD}" is not a shader pack hook function`);
      return ED
    }

    function AD(DD) {
      if (0 === DD) return null;
      const ED = wD[DD];
      if (void 0 === ED) throw new Error(`${DD} is not a shader pack hook function id`);
      return ED
    }

    function PD(DD) {
      const ED = cD.e.length;
      return {
        strict: DD >= ED,
        program: cD.e[DD % ED]
      }
    }

    function ND(DD) {
      return Number(DD.strict) * cD.e.length + cD.e.indexOf(DD.program)
    }

    function GD(DD) {
      return "" === DD ? [] : DD.split(" ")
    }

    function tD(DD) {
      if (null === DD) return 0;
      if (DD === cD.n) return CD;
      if (DD === cD.j) return FD;
      throw new Error(`"${DD}" is not what bloxdSky calls`)
    }

    function KD(DD) {
      const ED = {
        variantFlags: new Uint16Array(mD),
        hooks: new Uint8Array(mD * kD),
        moduleCodes: Array(mD).fill(""),
        reads: Array(2 * mD).fill("")
      };
      for (const aD of DD) {
        const DD = ND(aD.key),
          cD = (DD, ED) => null === aD.hooks.surface || aD.reads.fragment.includes(DD) ? 0 : ED;
        ED.variantFlags[DD] = (aD.sceneDepth ? TD : 0) | (aD.movesVertices ? vD : 0) | (aD.sunShadow ? nD : 0) | (aD.airShadow ? sD : 0) | (aD.discards ? ID : 0) | cD("localPosition", uD) | cD("enchantSpeed", yD) | cD("enchantTier", SD) | tD(aD.sky) | (aD.noise ? jD : 0) | (aD.stars ? VD : 0) | (aD.fogsLast ? eD : 0) | (aD.texel ? bD : 0) | (aD.skyCells ? WD : 0), ED.hooks[DD * kD] = MD(aD.hooks.vertex), ED.hooks[DD * kD + 1] = MD(aD.hooks.surface), ED.hooks[DD * kD + 2] = MD(aD.hooks.light), ED.moduleCodes[DD] = aD.moduleCode, ED.reads[2 * DD] = aD.reads.vertex.join(" "), ED.reads[2 * DD + 1] = aD.reads.fragment.join(" ")
      }
      if (DD.some((DD => void 0 !== DD.retryModuleCode))) {
        const aD = Array(mD).fill("");
        for (const ED of DD) aD[ND(ED.key)] = ED.retryModuleCode ?? "";
        ED.moduleCodes.push(...aD)
      }
      return ED
    }

    function HD(DD) {
      const {
        hooks: ED,
        moduleCodes: aD,
        reads: uD
      } = DD;
      return Array.from(DD.variantFlags, ((DD, yD) => {
        const SD = yD * kD,
          wD = aD[mD + yD];
        return {
          key: PD(yD),
          hooks: {
            vertex: AD(ED[SD]),
            surface: AD(ED[SD + 1]),
            light: AD(ED[SD + 2])
          },
          moduleCode: aD[yD],
          sceneDepth: 0 !== (DD & TD),
          sunShadow: 0 !== (DD & nD),
          airShadow: 0 !== (DD & sD),
          movesVertices: 0 !== (DD & vD),
          discards: 0 !== (DD & ID),
          sky: 0 !== (DD & CD) ? cD.n : 0 !== (DD & FD) ? cD.j : null,
          noise: 0 !== (DD & jD),
          stars: 0 !== (DD & VD),
          fogsLast: 0 !== (DD & eD),
          texel: 0 !== (DD & bD),
          skyCells: 0 !== (DD & WD),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(aD[yD]),
          reads: {
            vertex: GD(uD[2 * yD]),
            fragment: GD(uD[2 * yD + 1])
          },
          ...wD ? {
            retryModuleCode: wD
          } : {}
        }
      }))
    }
  },
  42724: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => vD,
      D: () => nD,
      H: () => TD,
      K: () => bD,
      L: () => jD,
      O: () => VD,
      R: () => eD,
      d: () => mD,
      g: () => cD,
      k: () => FD,
      o: () => SD,
      q: () => WD,
      s: () => ID,
      v: () => uD,
      x: () => kD,
      z: () => sD
    });
    const cD = 3,
      mD = 0,
      kD = 1,
      TD = 2,
      vD = {
        uniform: 3,
        FC: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      nD = 10,
      sD = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      ID = {
        texture: 14,
        sampler: 15
      },
      uD = 256,
      yD = "BloxdPackInputs",
      SD = "bloxdPackInputs",
      CD = [{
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
      FD = 80;

    function jD() {
      const DD = CD.map((DD => {
          let {
            name: ED,
            type: aD
          } = DD;
          return `    ${ED}: ${aD},\n`
        })).join(""),
        ED = `@group(${cD})`,
        aD = ID;
      return `struct ${yD} {\n${DD}}\n${ED} @binding(${mD}) var<uniform> ${SD}: ${yD};\n${ED} @binding(${aD.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${ED} @binding(${aD.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function VD() {
      const DD = new Uint8Array(uD * uD * 4);
      for (let ED = 0; ED < DD.length; ED++) {
        let aD = ED ^ ED >>> 16;
        aD = Math.imul(aD, 2146121005), aD ^= aD >>> 15, aD = Math.imul(aD, 2221713035), DD[ED] = (aD ^ aD >>> 16) >>> 24
      }
      return DD
    }

    function eD(DD, ED) {
      const aD = new DataView(DD, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, FD),
        [cD, mD, kD, TD, vD, nD] = CD;
      aD.setFloat32(cD.offset, ED.seconds, !0), aD.setUint32(mD.offset, ED.lit ? 1 : 0, !0);
      for (let sD = 0; sD < 3; sD++) aD.setInt32(kD.offset + 4 * sD, ED.renderOffset[sD], !0), aD.setFloat32(TD.offset + 4 * sD, ED.sunDirection[sD], !0), aD.setFloat32(vD.offset + 4 * sD, ED.eyePosition[sD], !0), aD.setFloat32(nD.offset + 4 * sD, ED.shadowDirection[sD], !0)
    }

    function bD(DD) {
      const ED = new Uint32Array(Math.max(1, DD.length));
      return DD.forEach(((DD, aD) => {
        let {
          id: cD,
          rotation: mD
        } = DD;
        ED[aD] = 65535 & cD | (3 & mD) << 16
      })), ED
    }
    const WD = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  42789: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cD,
      g: () => kD,
      h: () => nD,
      i: () => TD,
      k: () => mD
    });
    const cD = /^alloc_failed (\d+) bytes$/;

    function mD(DD, ED) {
      return kD(DD, ED) ? `trap=alloc_failed ${ED} bytes` : `trap=${DD}`
    }

    function kD(DD, ED) {
      return "unreachable" === DD && ED > 0
    }

    function TD(DD, ED, aD) {
      const cD = function(DD) {
        return DD instanceof WebAssembly.RuntimeError ? /unreachable/i.test(DD.message) ? "unreachable" : /out of bounds/i.test(DD.message) ? "out_of_bounds" : "runtime_error" : (DD instanceof RangeError || DD instanceof Error && "InternalError" === DD.name) && /call stack|recursion/i.test(DD.message) ? "stack_overflow" : "js_error"
      }(DD);
      if ("unreachable" !== cD) return {
        kind: cD,
        panic: null,
        refusedBytes: 0
      };
      const mD = ED(),
        kD = aD();
      return {
        kind: cD,
        panic: kD > 0 ? null : mD,
        refusedBytes: kD
      }
    }
    const vD = 300;

    function nD(DD) {
      return DD.replace(/\s*\n\s*/g, " / ").slice(0, vD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);