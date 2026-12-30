export const id = 153;
export const ids = [151, 153];
export const modules = {
  13721: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      d: () => Ym,
      f: () => nm,
      h: () => Km,
      i: () => ym,
      j: () => Fm,
      n: () => em
    });
    var am = Qm(898),
      Xm = Qm(8682);

    function Om(mm) {
      return nm(mm) === am.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function nm(mm) {
      return "object" === typeof mm && null !== mm ? mm.code : void 0
    }
    const gm = new Set([am.c.failedConnectionArgs.code, am.c.failedConnectionArgs2.code, am.c.failedConnectionArgs4.code, am.c.failedConnectionArgs5.code]);

    function Ym(mm) {
      return "refused" === (null === mm || void 0 === mm ? void 0 : mm.at) && gm.has(mm.code)
    }
    let cm = 0;

    function Km() {
      return cm++, 1 === cm ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function ym(mm) {
      var xm;
      return null !== (xm = Object.keys(Xm.e).find((xm => Xm.e[xm] === mm))) && void 0 !== xm ? xm : null
    }

    function em(mm) {
      return "notWhitelisted" === mm ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Fm = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  42260: (mm, xm, Qm) => {
    function am(mm) {
      return String(mm).replace(/\d/g, (mm => String.fromCharCode(97 + Number(mm))))
    }
    Qm.d(xm, {
      e: () => am
    })
  },
  42303: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      h: () => nm
    });
    var am = Qm(42297);
    const Xm = ["boot", "core_ready", "joined"];
    class Om {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = mm, this.frames = xm, this.onOver = Qm, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = mm, this.step = Qm, this.stepAtMs = mm, xm || this.show(mm), !0)
      }
      reach(mm, xm) {
        !this.open || Xm.indexOf(mm) <= Xm.indexOf(this.step) || (this.step = mm, this.stepAtMs = xm, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(xm - this.visibleFromMs, 0), this.visibleFromMs = xm, this.gap.restart(xm)))
      }
      pageShown(mm) {
        this.open && null === this.visibleFromMs && this.show(mm)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(mm, xm) {
        var Qm, am, Xm, Om;
        const nm = this.startMs;
        if (null === nm || this.over) return null;
        const gm = null === this.visibleFromMs ? 0 : Math.max(xm - this.visibleFromMs, 0);
        if (this.visibleMs + gm < 2e3) return "hidden" !== mm ? this.done() : null !== this.visibleFromMs && (this.hide(xm), this.hides++), null;
        const Ym = null === this.visibleFromMs ? null : this.gap.seen(xm),
          cm = {
            end: mm,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + gm,
            visibleMs: this.visibleMs + gm,
            waitedMs: Math.max(xm - nm, 0),
            stepWaitedMs: Math.max(xm - this.stepAtMs, 0),
            hides: this.hides,
            page: null === Ym ? "" : this.gap.words(!1, xm),
            seenMs: null !== (Qm = null === Ym || void 0 === Ym ? void 0 : Ym.spanMs) && void 0 !== Qm ? Qm : 0,
            rafs: null !== (am = null === Ym || void 0 === Ym ? void 0 : Ym.rafs) && void 0 !== am ? am : 0,
            timers: null !== (Xm = null === Ym || void 0 === Ym ? void 0 : Ym.timers) && void 0 !== Xm ? Xm : 0,
            timerGapMs: null !== (Om = null === Ym || void 0 === Ym ? void 0 : Ym.longestGapMs) && void 0 !== Om ? Om : 0
          };
        return this.done(), cm
      }
      show(mm) {
        this.visibleFromMs = mm, this.gap.restart(mm), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(mm) {
        if (null === this.visibleFromMs) return;
        const xm = Math.max(mm - this.visibleFromMs, 0);
        this.visibleMs += xm, this.stepVisibleMs += xm, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function nm(mm, xm) {
      const Qm = [
        ["", `boot unshown, ${mm.step}, ended ${mm.end}`], ...xm.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...xm.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === xm.videoAd ? [] : [
          [", ", `ad:${xm.videoAd}`]
        ],
        [", ", `step visible ${(0,am.k)(mm.stepVisibleMs)}`],
        [", ", `visible ${(0,am.k)(mm.visibleMs)}`], ...mm.page.split(" ").filter((mm => "" !== mm)).map(((mm, xm) => [0 === xm ? ", " : " ", mm])), [", ", `waited ${(0,am.k)(mm.waitedMs)}`], ...mm.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, am.g)(Qm)
    }
  },
  42331: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm,
      d: () => cm,
      h: () => gm,
      l: () => Om
    });
    var am = Qm(898),
      Xm = Qm(4214);

    function Om(mm) {
      const xm = mm.endsWith(am.k);
      return {
        text: (xm ? mm.slice(0, -am.k.length) : mm) || null,
        dropsCache: xm
      }
    }
    const nm = "Either your internet isn't working or this is a bug.";

    function gm(mm, xm) {
      const Qm = cm(mm);
      return null !== Qm.name && "" === am.c[Qm.name].text && null !== xm ? xm : Qm.reason
    }
    const Ym = "You were removed from the game.";

    function cm(mm) {
      var xm;
      let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Om = null !== (xm = Object.keys(am.c).find((xm => am.c[xm].code === mm))) && void 0 !== xm ? xm : null;
      if (null === Om) return {
        code: mm,
        name: Om,
        reason: null !== Qm && void 0 !== Qm ? Qm : `${nm}\nCode: ${mm}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: gm,
        canReconnect: cm = !1
      } = am.c[Om], Km = mm === am.c.outdatedVersion.code || mm === am.c.loadRecaptchaError.code;
      return {
        code: mm,
        name: Om,
        reason: "" !== gm ? gm : null !== Qm && void 0 !== Qm ? Qm : mm === am.c.gameOrPluginKick.code ? Ym : `Code: ${mm}`,
        canReconnect: cm,
        automaticallyReconnect: (0, Xm.v)(mm),
        requiresRefresh: Km
      }
    }
  },
  42373: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am
    });
    const am = {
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
  42243: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => bm,
      g: () => Vm,
      j: () => em,
      l: () => ym
    });
    const am = 2e3,
      Xm = "unavailable";
    let Om = () => Promise.resolve().then((() => Qm(2477))),
      nm = null,
      gm = null,
      Ym = cm();

    function cm() {
      let mm = () => {};
      return {
        promise: new Promise((xm => {
          mm = () => {
            xm(null)
          }
        })),
        resolve: mm
      }
    }

    function Km() {
      if (null === nm) {
        const mm = Om();
        nm = mm, mm.then((xm => {
          nm === mm && (gm = xm)
        }), (() => {
          nm === mm && (nm = null)
        }))
      }
      return nm
    }

    function ym() {
      Km().catch((() => {}))
    }

    function em() {
      Ym.resolve()
    }

    function Fm(mm, xm, Qm, am) {
      if (null === mm) return {
        errorKind: xm,
        fingerprint: Xm,
        dedupe: `${xm}|${am}`
      };
      const {
        fingerprint: Om
      } = mm.clientErrorKey(xm, Qm, am);
      return {
        errorKind: xm,
        fingerprint: Om,
        dedupe: Om
      }
    }

    function bm(mm, xm, Qm, am) {
      return null === gm ? am ? (ym(), Fm(null, mm, xm, Qm)) : null : Fm(gm, mm, xm, Qm)
    }
    async function Vm(mm, xm, Qm) {
      let Xm;
      const Om = new Promise((mm => {
        Xm = setTimeout((() => {
          mm(null)
        }), am)
      }));
      try {
        return Fm(await Promise.race([Km(), Om, Ym.promise]), mm, xm, Qm)
      } catch {
        return Fm(null, mm, xm, Qm)
      } finally {
        clearTimeout(Xm)
      }
    }
  },
  42237: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      BUILT_IN_ANIMATIONS_SITE: () => Nx,
      CAMERA_DIRECTOR_SITE: () => Mx,
      CORE_ERRORS_SITE: () => ox,
      EVENT_OVERFLOW_SITE: () => Ux,
      FIRST_VIEW_SITE: () => Ex,
      GPU_DEVICE_SITE: () => lx,
      GraphicsLostError: () => aa,
      HIDDEN_KILL_RETRY_WORDS: () => yX,
      HIDDEN_RESTORE_FALLBACK_WORDS: () => KX,
      JOIN_SITE: () => Tx,
      LEAVE_SITE: () => rx,
      MAIN_THREAD_SITE: () => Bx,
      MODEL_FEED_SITE: () => dx,
      MODEL_POOL_SITE: () => sx,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => qx,
      NON_FATAL_REPORTS_PER_SESSION: () => bQ,
      PIXEL_N_CHANGE_MEASUREMENT: () => Ca,
      PREVIEW_ANIMATIONS_SITE: () => hx,
      QUALITY_STEPS_SITE: () => ix,
      RENDER_RELOAD_SITE: () => fx,
      REQUEST_DEVICE_SITE: () => px,
      TEXTURE_NAMES_SITE: () => Gx,
      TEXTURE_PACK_FEED_SITE: () => wx,
      TEXTURE_PACK_SWAP_SITE: () => Ix,
      TurnstilePageError: () => Pa,
      WASM_LOAD_SITE: () => Sx,
      countGlOpenBack: () => Fa,
      countRenderLost: () => DX,
      crashError: () => AQ,
      crashReportsSettled: () => BQ,
      deviceLossFields: () => qQ,
      deviceLossWords: () => cX,
      flushCrashReports: () => IQ,
      joinFailureCode: () => ta,
      loadRecoveryCode: () => Ya,
      lokiTransport: () => Cx,
      modelFailureCode: () => Ta,
      noteGlOpenFailure: () => ea,
      readTrap: () => CQ,
      renderLoss: () => VX,
      renderReloadMessage: () => eX,
      reportBootUnshown: () => qa,
      reportCameraDirectorFault: () => QX,
      reportCoreErrors: () => MQ,
      reportCrash: () => ZQ,
      reportDataLoadFailure: () => ZX,
      reportDisconnect: () => oa,
      reportDroppedRequiredLimits: () => Ka,
      reportEventOverflow: () => Na,
      reportFirstViewNoTerrain: () => Wa,
      reportFirstViewUnshown: () => ja,
      reportGlOpenReload: () => ya,
      reportGpuRefused: () => ca,
      reportHeldModel: () => da,
      reportHiddenRestoreDrew: () => vX,
      reportLightFault: () => pa,
      reportLoadRecovery: () => va,
      reportLoadReload: () => Da,
      reportMainStall: () => za,
      reportMemoryShed: () => Ma,
      reportModelFailure: () => ra,
      reportModelPoolFailure: () => sa,
      reportModelsModuleRetry: () => Ga,
      reportNoBackendRetry: () => na,
      reportNoGraphicsScreen: () => rQ,
      reportPageJoinFailure: () => Aa,
      reportPixelNChange: () => Ra,
      reportPrePictureStall: () => La,
      reportQualityStepsThrew: () => Ha,
      reportReconnectGaveUp: () => Sa,
      reportRenderRecovery: () => TQ,
      reportRenderReload: () => tX,
      reportReplayFault: () => xX,
      reportStaleBuildReload: () => oX,
      reportStoppedCore: () => HQ,
      reportTerrainTextureFailure: () => JX,
      reportTexturePackFeedLoadFailure: () => ha,
      reportTexturePackKeptOut: () => Ua,
      reportUnstreamedCoreLoad: () => ua,
      reportUnusedSeat: () => ka,
      reportWorkerLost: () => wa,
      reportWorkerStartTimeout: () => mX,
      reportWorldgenGaveUp: () => la,
      reportWorldgenLoadFailure: () => fa,
      reportWorldgenWorkerLost: () => Ia,
      reportWorldgenWorkerTrapped: () => Ba,
      resetCrashReports: () => pQ,
      sendOffGameLoss: () => GQ,
      setCrashAdPreload: () => gQ,
      setCrashBackend: () => nQ,
      setCrashCoreRecycles: () => YQ,
      setCrashScreen: () => QQ,
      setCrashTransport: () => mQ,
      showCrash: () => RQ,
      showJoinFailure: () => Ja,
      showUnsupported: () => Xa,
      unknownSkyWords: () => lQ,
      unsupportedCrashScreen: () => Oa,
      warmCrashCounts: () => oQ
    });
    var am = Qm(127),
      Xm = Qm(104),
      Om = Qm(1747),
      nm = Qm(1588),
      gm = Qm(1595),
      Ym = Qm(2501),
      cm = Qm(941),
      Km = Qm(7607),
      ym = Qm(2498),
      em = Qm(7361),
      Fm = Qm(42243),
      bm = Qm(1210);
    const Vm = "wasm client fatal panic",
      Dm = 120,
      um = 160,
      Pm = new RegExp(`^(?:${["called `Option::unwrap\\(\\)` on a `None` value","index out of bounds: the len is \\d+ but the index is \\d+","range (?:start|end) index \\d+ out of range for slice of length \\d+","slice index starts at \\d+ but ends at \\d+","attempt to (?:add|subtract|multiply|divide|negate|shift left|shift right|calculate the remainder)[a-z ]*","(?:RefCell )?already (?:mutably )?borrowed","internal error: entered unreachable code","not (?:yet )?implemented","capacity overflow","explicit panic"].join("|")})`),
      tm = /^(called `Result::unwrap\(\)` on an `Err` value|a WebGPU call failed): JsValue\((.*)/,
      Jm = /^\w{1,40}: (?:GPU\w+\.\w+: [A-Za-z ]+|Failed to execute '\w+' on 'GPU\w+')/,
      Am = /^TypeError: (?:(?:null|undefined) is not an object \(evaluating '[\w$.()[\], ]{1,80}'\)|Cannot read properties of (?:null|undefined) \(reading '\w{1,40}'\))/;

    function Zm(mm) {
      var xm, Qm, am, Xm, Om, nm;
      const [, gm, Ym] = null !== (xm = tm.exec(mm)) && void 0 !== xm ? xm : [];
      var cm;
      if (void 0 === Ym) return null === (cm = Pm.exec(mm)) || void 0 === cm ? void 0 : cm[0];
      const Km = "a WebGPU call failed" === gm ? null === (Qm = /^\w{1,40}(?=:)/.exec(Ym)) || void 0 === Qm ? void 0 : Qm[0] : void 0;
      return null !== (am = null !== (Xm = null === (Om = Jm.exec(Ym)) || void 0 === Om ? void 0 : Om[0]) && void 0 !== Xm ? Xm : null === (nm = Am.exec(Ym)) || void 0 === nm ? void 0 : nm[0]) && void 0 !== am ? am : Km && `${Km}: withheld`
    }

    function km(mm) {
      var xm, Qm;
      const [, am, Xm] = null !== (xm = /^panicked at (\S+?:\d+:\d+):?\s*(.*)/.exec(mm)) && void 0 !== xm ? xm : [];
      return void 0 === am || void 0 === Xm ? {
        at: "unknown",
        words: "withheld"
      } : {
        at: am.slice(-Dm),
        words: (null !== (Qm = Zm(Xm)) && void 0 !== Qm ? Qm : "withheld").slice(0, um)
      }
    }
    let om = !1;
    var Sm = Qm(8528),
      Tm = Qm(42251),
      rm = Qm(42260),
      dm = Qm(42268),
      sm = Qm(4214),
      Gm = Qm(2491);

    function fm() {
      var mm;
      return null !== (mm = (0, cm.C)()) && void 0 !== mm ? mm : "unknown"
    }
    var hm = Qm(7530),
      Um = Qm(822),
      Nm = Qm(89),
      wm = Qm(785),
      Im = Qm(4221),
      Em = Qm(10258),
      Bm = Qm(1123),
      pm = Qm(1189),
      lm = Qm(42273),
      Mm = Qm(42297),
      im = Qm(42303),
      Wm = Qm(6936),
      jm = Qm(42310),
      qm = Qm(42315),
      zm = Qm(8532);
    const Lm = new Map([
        [zm.x.SetCamDir, "set_cam_dir"],
        [zm.x.SetCameraZoom, "set_camera_zoom"],
        [zm.x.PlayerZoom, "player_zoom_option"],
        [zm.x.ForcedDirection, "forced_camera_direction_option"],
        [448, "third_person_for"],
        [zm.x.ScriptedPose, "scripted_pose"],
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
      Cm = new Map([
        [zm.B.Length, "length"],
        [zm.B.NotFinite, "not_finite"],
        [zm.B.ZeroDirection, "zero_direction"],
        [zm.B.OutOfRange, "out_of_range"],
        [zm.B.UnknownKind, "unknown_kind"]
      ]);

    function Rm(mm, xm) {
      var Qm, am;
      if (mm !== Sm.R.CameraCmdBad) return;
      const Xm = 65535 & xm,
        Om = xm >>> 16;
      return {
        lastErrorDetail: `${null!==(Qm=Lm.get(Xm))&&void 0!==Qm?Qm:`cmd_${Xm}`}:${null!==(am=Cm.get(Om))&&void 0!==am?am:`kind_${Om}`}`
      }
    }
    var Hm = Qm(42317),
      mx = Qm(42323),
      xx = Qm(42221),
      Qx = Qm(4168),
      ax = Qm(4176),
      Xx = Qm(42351);
    const Ox = 99999,
      nx = 999999,
      gx = 9999999,
      Yx = 999999999;

    function vx(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ox;
      return null === mm || void 0 === mm ? "none" : String(Math.min(xm, Math.max(0, Math.round(mm))))
    }
    var cx = Qm(42301),
      Kx = Qm(42371),
      yx = Qm(42378);
    const ex = 250,
      Fx = 16;

    function bx(mm, xm) {
      const Qm = performance.now(),
        am = (mm, xm) => performance.now() - Qm < ex ? function(mm, xm) {
          let Qm = null;
          try {
            const am = document.createElement("canvas");
            if (am.width = Fx, am.height = Fx, Qm = am.getContext(mm, xm), null === Qm) return "none";
            if (Qm.isContextLost()) return "lost";
            Qm.clearColor(1, 0, 1, 1), Qm.clear(Qm.COLOR_BUFFER_BIT);
            const Xm = new Uint8Array(4);
            return Qm.readPixels(0, 0, 1, 1, Qm.RGBA, Qm.UNSIGNED_BYTE, Xm), Qm.isContextLost() ? "lost" : "255,0,255,255" === Xm.join() ? "alive" : "wrong"
          } catch {
            return "threw"
          } finally {
            try {
              var am, Xm;
              null === (am = Qm) || void 0 === am || null === (Xm = am.getExtension("WEBGL_lose_context")) || void 0 === Xm || Xm.loseContext()
            } catch {}
          }
        }(mm, xm) : "skipped";
      return {
        game: am(mm, {
          alpha: !0,
          premultipliedAlpha: !0,
          antialias: xm,
          depth: !0,
          stencil: !1,
          preserveDrawingBuffer: !1,
          powerPreference: wm.b
        }),
        plain: am("webgl2", {
          antialias: !1
        }),
        webgl1: am("webgl", {
          antialias: !1
        })
      }
    }
    var Vx = Qm(42386),
      Dx = Qm(42153),
      ux = Qm(42389),
      Px = Qm(6905),
      tx = Qm(42393),
      Jx = Qm(42145),
      Ax = Qm(41938),
      Zx = Qm(42395);
    const kx = "[bloxd-wasm-client]",
      ox = "coreErrors",
      Sx = "wasmLoad",
      Tx = "join",
      rx = "leave",
      dx = "modelFeed",
      sx = "modelWorkerPool",
      Gx = "textureNames",
      fx = "renderReload",
      hx = "previewAnimations",
      Ux = "eventOverflow",
      Nx = "builtInAnimations",
      wx = "texturePackFeed",
      Ix = "texturePackSwap",
      Ex = "firstView",
      Bx = "mainThread",
      px = "requestDevice",
      lx = "gpuDevice",
      Mx = "cameraDirector",
      ix = "qualitySteps",
      Wx = 300,
      jx = 64,
      qx = 8;
    let zx = 0;
    const Lx = new Set,
      Cx = (mm, xm) => {
        const Qm = vQ[mm.kind],
          am = {
            backend: aQ,
            adPreload: XQ,
            coreRecycles: OQ
          };
        if (null === Qm) return void Rx(mm, xm, am, null);
        const Xm = (0, Fm.e)(Qm, mm.message, mm.code, mm.fatal);
        null === Xm ? wQ("Loki", (async () => {
          Rx(mm, xm, am, await (0, Fm.g)(Qm, mm.message, mm.code))
        })) : Rx(mm, xm, am, Xm)
      };

    function Rx(mm, xm, Qm, am) {
      let {
        backend: Xm,
        adPreload: Om,
        coreRecycles: nm
      } = Qm;
      const {
        kind: Ym,
        code: cm,
        site: Km,
        fatal: em,
        details: Fm
      } = mm;
      if (!em)
        if (null === am || (0, ym.b)(am.errorKind) || Lx.has(am.dedupe)) {
          if (zx >= qx) return;
          zx++
        } else Lx.add(am.dedupe);
      const bm = {
        ...Fm,
        kind: Ym,
        code: cm,
        site: Km,
        fatal: String(em),
        backend: Xm
      };
      Om && (bm.adPreload = "true"), nm > 0 && (bm.coreRecycles = String(nm)), null !== am && (bm.errorKind = am.errorKind, bm.fingerprint = am.fingerprint), xm instanceof Error && "string" === typeof xm.stack && (bm.causeStack = xm.stack.slice(0, 2e3)), (0, gm.zD)(AQ(mm, xm), bm)
    }
    let Hx = Cx;

    function mQ(mm) {
      const xm = Hx;
      return Hx = mm, xm
    }
    let xQ = () => {};

    function QQ(mm) {
      const xm = xQ;
      return xQ = mm, xm
    }
    let aQ = "unpicked",
      XQ = !1,
      OQ = 0;

    function nQ(mm) {
      aQ = mm
    }

    function gQ(mm) {
      XQ = mm
    }

    function YQ(mm) {
      OQ = mm
    }
    const vQ = {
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
      cQ = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      KQ = new Set(["unstreamedLoad", "glOpenMeasure", "hiddenRestoreDrew", "gpuRefused"]),
      yQ = new Set(["linkCensus", "linksReadAfterView", "pixelNChange", "glOpenMeasure", "prePictureStall", "hiddenRestoreDrew", "gpuRefused"]);

    function eQ(mm) {
      return yQ.has(mm) || KQ.has(mm)
    }
    let FQ = !1;
    const bQ = 20,
      VQ = new Map;
    let DQ = 0,
      uQ = 0;
    const PQ = new Set;
    let tQ = null;
    const JQ = new Set;

    function AQ(mm, xm) {
      const Qm = Object.assign(new Error(`${mm.code}: ${mm.message}`), {
        name: "WasmClientCrash",
        cause: null !== xm && void 0 !== xm ? xm : void 0
      });
      return xm instanceof Error && xm.stack && (Qm.stack = xm.stack), Qm
    }

    function ZQ(mm) {
      var xm, am;
      const {
        kind: Xm,
        code: Om,
        site: nm,
        fatal: gm,
        message: cm,
        error: Km
      } = mm, ym = !1 !== mm.toTransport && !KQ.has(Xm), em = !gm && ym && !yQ.has(Xm), Fm = {
        kind: Xm,
        code: Om,
        site: nm,
        fatal: gm,
        message: cm,
        details: null !== (xm = mm.details) && void 0 !== xm ? xm : {}
      };
      void 0 !== mm.countContext && (Fm.countContext = mm.countContext);
      const bm = `${Om}@${nm}${void 0===mm.instance?"":`#${mm.instance}`}${gm?"!":""}`,
        Vm = (null !== (am = VQ.get(bm)) && void 0 !== am ? am : 0) + 1;
      if (VQ.set(bm, Vm), 1 === Vm && (eQ(Xm) || NQ((() => {
          const xm = mm.countAs;
          void 0 === xm || PQ.has(xm.errorKind) ? (0, Ym.l)(Xm, Om, cm) : (0, Ym.j)(xm.errorKind, xm.code, `${xm.error.name}: ${xm.error.message}`)
        }))), void 0 !== mm.countAs && 1 === Vm && SQ(mm.countAs), Vm > 1 ? 0 === (Vm & Vm - 1) && NQ((() => {
          console.warn(`${kx} ${Om} at ${nm} reported ${Vm} times`)
        })) : em && DQ >= bQ ? NQ((() => {
          console.warn(`${kx} ${Xm} ${Om} at ${nm}: ${cm} (not sent: the session's ${bQ} went)`, Fm.details, null !== Km && void 0 !== Km ? Km : "")
        })) : (em && DQ++, function(mm, xm, am, Xm) {
          var Om, nm;
          const {
            kind: gm,
            code: cm,
            site: Km,
            fatal: ym,
            message: em,
            details: Fm
          } = mm;
          NQ((() => {
            (ym ? console.error : console.warn)(`${kx} ${gm} ${cm} at ${Km}: ${em}`, Fm, null !== xm && void 0 !== xm ? xm : "")
          }));
          const bm = cQ[gm],
            Vm = null !== (Om = null !== (nm = vQ[gm]) && void 0 !== nm ? nm : bm) && void 0 !== Om ? Om : null;
          Xm || null === Vm || kQ((async () => {
            const {
              reportCappedWasmFailure: xm,
              reportUncappedWasmFailure: am,
              reportWasmFailure: Xm
            } = await Qm.e(306).then((() => Qm(41923))), Om = yQ.has(gm) ? am : void 0 === bm ? Xm : xm, nm = function(mm) {
              let {
                kind: xm,
                site: Qm,
                fatal: am,
                details: Xm,
                countContext: Om
              } = mm;
              if ("crash" !== xm) return Om;
              return {
                ...Xm,
                site: Qm,
                fatal: String(am)
              }
            }(mm), Km = () => {
              void 0 === nm ? Om(Vm, em, cm) : Om(Vm, em, cm, nm)
            };
            eQ(gm) ? (0, Ym.e)(Km) : Km()
          }));
          am && NQ((() => {
            Hx(mm, xm)
          }))
        }(Fm, Km, ym, void 0 !== mm.countAs)), gm) {
        var Dm;
        const xm = null !== (Dm = mm.screen) && void 0 !== Dm ? Dm : {
          text: (0, ux.f)(Fm, !0),
          reload: !0,
          stillBlocked: null
        };
        NQ((() => {
          xQ(xm)
        }))
      }
      return Fm
    }

    function kQ(mm) {
      wQ("counts", (async () => {
        null !== (0, pm.s)() && (await mm(), FQ = !0)
      }))
    }

    function oQ() {
      Qm.e(306).then((() => Qm(41923))).catch((mm => {
        console.warn(`${kx} the counts' module didn't load ahead`, mm)
      }))
    }

    function SQ(mm) {
      PQ.has(mm.errorKind) || (PQ.add(mm.errorKind), kQ((async () => {
        const {
          reportClientError: xm
        } = await Promise.resolve().then((() => Qm(2469)));
        xm(mm.errorKind, mm.error, mm.code, !0, void 0, mm.fields)
      })))
    }

    function TQ(mm, xm) {
      wQ("render_lost", (async () => {
        const [{
          reportClientError: am
        }, {
          CAPPED_COUNTS_VISIT_CAP: Xm
        }] = await Promise.all([Promise.resolve().then((() => Qm(2469))), Qm.e(306).then((() => Qm(41923)))]);
        am("render_lost", xm, mm, !0, Xm)
      }))
    }

    function rQ(mm, xm) {
      const {
        noGraphics: am
      } = mm;
      if (void 0 === am) return;
      const Xm = null !== tQ;
      tQ = hQ(mm), Xm || kQ((async () => {
        const {
          reportAnalyticsClick: mm
        } = await Promise.resolve().then((() => Qm(1969)));
        mm({
          id: "play.no_graphics_screen",
          value: `${am}:${(0,Nm.isMobileApp)()?"app":"web"}:${xm}`
        })
      }))
    }
    const dQ = 10;
    let sQ = [];

    function GQ(mm) {
      wQ("counts", (async () => {
        null === (0, pm.s)() ? (0 === sQ.length && (0, pm.j)((() => {
          const mm = sQ;
          sQ = [], wQ("counts", (() => fQ(mm)))
        })), sQ.length < dQ && sQ.push({
          ...mm,
          idle: !0
        })) : await fQ([mm])
      }))
    }
    async function fQ(mm) {
      const {
        reportOffGameLoss: xm
      } = await Qm.e(359).then((() => Qm(45676)));
      for (const Qm of mm) xm(Qm);
      FQ = !0
    }

    function hQ(mm) {
      let {
        noGraphics: xm,
        help: Qm
      } = mm;
      return void 0 === xm ? null : `${xm}:${Qm.slice(Qm.indexOf(":")+1)}`
    }

    function UQ(mm, xm) {
      return null === xm ? mm : {
        ...mm,
        noGlScreen: xm
      }
    }

    function NQ(mm) {
      try {
        mm()
      } catch (xm) {
        try {
          console.warn(`${kx} could not send a report`, xm)
        } catch {}
      }
    }

    function wQ(mm, xm) {
      try {
        const Qm = xm().catch((xm => {
          console.warn(`${kx} could not send the report to ${mm}`, xm)
        })).finally((() => {
          JQ.delete(Qm)
        }));
        JQ.add(Qm)
      } catch (Qm) {
        console.warn(`${kx} could not send the report to ${mm}`, Qm)
      }
    }
    async function IQ(mm) {
      let xm;
      (0, Fm.j)();
      const Qm = new Promise((Qm => {
        xm = setTimeout(Qm, mm)
      }));
      await Promise.race([EQ(), Qm]), clearTimeout(xm)
    }
    async function EQ() {
      if (await Promise.allSettled([...JQ]), FQ) try {
        const {
          flushClientAnalyticsEvents: mm
        } = await Promise.resolve().then((() => Qm(1989)));
        await mm()
      } catch (mm) {
        console.warn(`${kx} could not send the counts`, mm)
      }
    }
    async function BQ() {
      for (; JQ.size > 0;) await Promise.allSettled([...JQ])
    }

    function pQ() {
      VQ.clear(), tQ = null, DQ = 0, FQ = !1, zx = 0, Lx.clear(), uQ = 0, PQ.clear(), sQ = [], om = !1, (0, Tm.R)()
    }

    function lQ(mm) {
      const xm = "object" === typeof mm && null !== mm ? mm.type : mm;
      return "string" !== typeof xm ? "sky not named" : `sky ${JSON.stringify(Array.from(xm).slice(0,jx).join(""))}`
    }

    function MQ(mm, xm, Qm, am, Xm, Om) {
      uQ += xm;
      for (const {
          code: ym,
          detail: em
        }
        of mm) {
        var gm, Ym, cm;
        const mm = (0, Sm.ne)(ym),
          xm = (0, Tm.t)(ym, em),
          Fm = xm || (0, Tm.o)(ym, em),
          bm = (0, Tm.E)(ym, em),
          Vm = xm ? "CORE-RenderPreviewLinkPending" : Fm ? "CORE-RenderLinkPending" : null !== bm ? (0, Tm.C)(bm) : `CORE-${mm}`,
          Dm = (0, Tm.h)(ym, em),
          um = null === am || void 0 === am ? void 0 : am(ym, em),
          Pm = void 0 !== (null === Dm || void 0 === Dm ? void 0 : Dm.gpuDetails),
          tm = Pm ? null === (gm = (0, wm.v)()) || void 0 === gm ? void 0 : gm.renderer : void 0,
          Jm = Pm ? ` ${(0,Tm.J)()}` : "",
          Am = Array.from([tm && `gpu ${(0,rm.e)(tm)}`, um].filter(Boolean).join("; ")).slice(0, Wx).join(""),
          Zm = `core error ${mm}${null!==(Ym=null===Dm||void 0===Dm?void 0:Dm.words)&&void 0!==Ym?Ym:""}${Jm}${Am?`: ${Am}`:""}`,
          km = ym === Sm.R.RenderDeviceLost ? Om : void 0,
          om = (0, qm.g)(ym, em),
          sm = Rm(ym, em),
          Gm = km ? WQ({
            ...km
          }) : null !== om && void 0 !== om ? om : sm,
          fm = {
            errorCode: String(ym),
            detail: String(em),
            droppedBefore: String(uQ),
            wasmBuild: Qm.wasm,
            clientVersion: Qm.client,
            ...null === Dm || void 0 === Dm ? void 0 : Dm.gpuDetails,
            ...qQ(ym, em),
            ...km,
            ...om,
            ...sm
          };
        if ((0, Tm.A)(ym, em) && (0, Km.l)(), (0, Tm.x)(ym, em)) {
          const mm = (0, Tm.V)(ym, em, Tm.b);
          null !== mm && (0, Km.e)(mm);
          const xm = (0, Tm.V)(ym, em, Tm.e);
          null !== xm && (0, Km.i)(xm), NQ((() => {
            console.info(`${kx} coreError ${Vm}: ${Zm} (not sent: a session's underwater twins note, no failure)`, fm);
            const mm = (0, Tm.W)(ym, em);
            null !== mm && (0, nm.X)({
              path: mm,
              atMs: performance.now()
            })
          }))
        } else null !== Dm && (0, Tm.N)(Dm) ? NQ((() => {
          console.warn(`${kx} coreError ${Vm}: ${Zm} (not sent: the session's render warnings of its kind went)`, fm)
        })) : jQ(ym) ? NQ((() => {
          console.warn(`${kx} coreError ${Vm}: ${Zm} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, fm)
        })) : ZQ({
          kind: Fm || "recovered" === bm ? "recovered" : LQ(ym, em),
          code: Vm,
          site: ox,
          fatal: !1,
          message: Zm,
          details: fm,
          instance: ym === Sm.R.PresentationStateFull ? (0, dm.e)(em) : null !== (cm = null === Dm || void 0 === Dm ? void 0 : Dm.instance) && void 0 !== cm ? cm : zQ(ym, em, Xm),
          countContext: null !== Dm && void 0 !== Dm && Dm.countContext ? iQ(Dm.countContext, um) : Gm
        })
      }
    }

    function iQ(mm, xm) {
      const Qm = {
          ...mm
        },
        am = "link_read" === mm.twinsCall ? (0, Tm.U)(xm) : null;
      return null !== am && (Qm.twinsProgram = am), WQ(Qm)
    }

    function WQ(mm) {
      const xm = (0, cm.f)();
      return null !== xm && (mm.gpuFamily = xm), mm
    }

    function jQ(mm) {
      if (mm !== Sm.R.AudioUnknownSound && mm !== Sm.R.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: xm,
        lobbyName: Qm
      } = (0, Om.e)();
      return null !== xm && (!!(0, am.g)(xm) || mm === Sm.R.AudioUnknownSound && (0, Xm.i)(xm, Qm))
    }

    function qQ(mm, xm) {
      if (mm !== Sm.R.RenderDeviceLost) return;
      const Qm = xm >>> Sm.Z.LINKS_IN_FLIGHT_SHIFT & Sm.Z.LINKS_IN_FLIGHT_MAX,
        am = xm >>> Sm.Z.OLDEST_LINK_SHIFT & Sm.Z.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(Qm),
        oldestLinkMs: String(am * Sm.Z.OLDEST_LINK_UNIT_MS)
      }
    }

    function zQ(mm, xm, Qm) {
      if (mm === Sm.R.RenderDeviceLost) return null !== Qm && void 0 !== Qm ? Qm : 0 !== (xm & Sm.Z.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function LQ(mm, xm) {
      return mm === Sm.R.JobsHeapGaveUp ? "meshHeap" : (0, Tm.r)(mm, xm) ? "linksReadAfterView" : (0, Tm.k)(mm, xm) ? "linkCensus" : "coreError"
    }

    function CQ(mm) {
      return (0, tx.h)(mm instanceof Jx.d ? mm.trap : mm, Qx.B, Qx.db)
    }

    function RQ(mm, xm, Qm) {
      return xa(mm, xm, Qm, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function HQ(mm, xm, Qm) {
      return xa(mm, xm, Qm, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function ma(mm) {
      let {
        kind: xm,
        panic: Qm,
        refusedBytes: am
      } = mm;
      const Xm = {
        trapKind: xm
      };
      return null !== Qm && (Xm.panic = (0, tx.f)(Qm)), am > 0 && (Xm.refusedAllocation = String(am)), Xm
    }

    function xa(mm, xm, Qm, am, Xm) {
      let {
        memoryDetails: Om = {},
        memoryStep: nm
      } = am;
      const {
        code: Ym,
        details: cm,
        message: Km
      } = (0, lm.L)(mm, xm), ym = [];
      if (Object.assign(cm, (0, Ax.b)(mm.error)), null !== Qm) {
        Object.assign(cm, ma(Qm)), ym.push((0, tx.l)(Qm.kind, Qm.refusedBytes));
        const {
          panic: mm
        } = Qm;
        Xm && null !== mm && NQ((() => {
          ! function(mm, xm) {
            let {
              code: Qm,
              backend: am,
              clientVersion: Xm
            } = xm;
            om || (om = !0, (0, gm.logClientLineFromEveryPage)(Vm, {
              ...(0, bm.b)(),
              ...km(mm),
              code: Qm,
              backend: am,
              clientVersion: Xm
            }))
          }(mm, {
            code: Ym,
            backend: aQ,
            clientVersion: xm.client
          })
        }))
      }
      void 0 !== nm && ym.push(`memory=${nm}`);
      const em = mm.error instanceof aa;
      return ZQ({
        kind: "crash",
        code: Ym,
        site: mm.site,
        fatal: Xm,
        message: [...ym, Km].join("; "),
        details: {
          ...cm,
          ...Om,
          ...void 0 === nm ? {} : {
            memoryStep: nm
          }
        },
        error: mm.error,
        screen: em ? Oa("graphicsLost") : void 0 !== nm ? Oa("memory") : Qa(mm.error, Ym)
      })
    }

    function Qa(mm, xm) {
      if (!(mm instanceof Jx.d) && (0, Dx.f)(mm) && (0, Nm.isMobileAndIOS)() && !(0, Um.isDiscordClient)()) return {
        text: (0, ux.g)({
          code: xm
        }, (0, Nm.isMobileApp)(), Nm.featureFlags.useDiscord),
        reload: !0,
        stillBlocked: null
      }
    }
    class aa extends Error {}

    function Xa(mm, xm, Qm) {
      var am;
      let {
        details: Xm = {},
        stillNone: Om = !1,
        facts: nm
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const gm = Oa(mm, Om);
      return ZQ({
        kind: "unsupported",
        code: xm,
        site: Sx,
        fatal: !0,
        message: Qm,
        details: {
          ...Xm,
          cause: mm,
          status: xm
        },
        screen: gm,
        countContext: nm && UQ(nm, null !== (am = hQ(gm.text)) && void 0 !== am ? am : tQ)
      })
    }

    function Oa(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Qm = (0, Vx.b)(),
        am = (0, ux.A)(mm, Qm),
        Xm = "noContext" === mm || "graphicsLost" === mm ? (0, ux.r)(mm, Qm) : null;
      return {
        text: xm && "noContext" === mm ? (0, ux.r)(mm, Qm) : am,
        reload: "general:tryAgain" === am.confirm,
        stillBlocked: Xm
      }
    }

    function na(mm, xm, Qm, am, Xm) {
      return ZQ({
        kind: "recovered",
        code: "reprobed" === mm ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: Sx,
        fatal: !1,
        message: Qm,
        details: {
          ...am,
          decline: xm,
          step: mm
        },
        countContext: UQ(Xm, tQ)
      })
    }
    const ga = 9;

    function Ya(mm) {
      const xm = "recovered" === mm.outcome ? "recovered" : "gave_up",
        Qm = "load" === mm.step ? `wasm_load_${xm}${mm.oom?"_oom":""}` : `no_context_${xm}`;
      return "recovered" === mm.outcome ? `${Qm}_t${Math.min(mm.tries,ga)}` : "load" === mm.step ? `${Qm}_${mm.stage}` : Qm
    }

    function va(mm) {
      const {
        step: xm,
        outcome: Qm,
        tries: am,
        detail: Xm,
        details: Om = {}
      } = mm, nm = "load" === mm.step ? {
        stage: mm.stage,
        ...mm.oom ? {
          oom: "true"
        } : {}
      } : {};
      return ZQ({
        kind: "recovered",
        code: Ya(mm),
        site: Sx,
        fatal: !1,
        message: Xm,
        details: {
          ...Om,
          step: xm,
          outcome: Qm,
          tries: String(am),
          ...nm
        },
        countContext: "noContext" === mm.step ? UQ(mm.facts, tQ) : void 0
      })
    }

    function ca(mm, xm) {
      const Qm = () => {
        ZQ({
          kind: "gpuRefused",
          code: `WEBGPU-uncaught-${mm}`,
          site: lx,
          fatal: !1,
          message: `WebGPU error no scope caught, place ${xm}`,
          countContext: WQ({})
        })
      };
      null === (0, pm.s)() ? (0, pm.j)(Qm) : Qm()
    }

    function Ka(mm) {
      return ZQ({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: px,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: mm.join(",")
        }
      })
    }

    function ya(mm) {
      return ZQ({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: Sx,
        fatal: !1,
        message: mm
      })
    }

    function ea(mm, xm) {
      if ((0, yx.e)((0, pm.s)())) {
        const {
          game: Qm,
          plain: am,
          webgl1: Xm
        } = bx(mm, xm);
        ba("gl_open_probe", `${"webgl"===mm?"first version ":""}game options ${Qm}, plain ${am}, first version ${Xm}`)
      }
    }

    function Fa() {
      const mm = (0, yx.k)((0, pm.s)());
      null !== mm && ba("gl_open_back", `${mm.how}, ${mm.after}`)
    }

    function ba(mm, xm) {
      ZQ({
        kind: "glOpenMeasure",
        code: mm,
        site: Sx,
        fatal: !1,
        message: xm
      })
    }
    const Va = "reload=wasm";

    function Da(mm, xm, Qm) {
      return ZQ({
        kind: "unsupported",
        code: xm,
        site: Sx,
        fatal: !1,
        message: [Va, Qm].join("; "),
        details: {
          cause: mm,
          status: xm,
          fallback: "wasmReload"
        }
      })
    }

    function ua() {
      const {
        code: mm,
        message: xm
      } = Px.c;
      return ZQ({
        kind: "unstreamedLoad",
        code: mm,
        site: Sx,
        fatal: !1,
        message: xm
      })
    }
    class Pa extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function ta(mm) {
      return mm instanceof Hm.m ? 0 === mm.code ? "JOIN-matchmake" : `JOIN-${mm.code}` : mm instanceof Hm.d ? 0 === mm.code ? `JOIN-${mm.stage}` : `JOIN-${mm.stage}-${mm.code}` : mm instanceof jm.b ? "JOIN-gameCode" : mm instanceof Pa ? "JOIN-turnstilePage" : mm instanceof Hm.y ? "JOIN-trafficCheck" : mm instanceof Em.h ? "JOIN-timeout" : "JOIN-network"
    }

    function Ja(mm, xm) {
      const Qm = (0, Ax.d)(mm),
        am = {
          wasmBuild: xm.wasm,
          clientVersion: xm.client
        },
        Xm = mm instanceof Pa ? {
          text: (0, ux.v)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        Om = (0, mx.f)(mm),
        nm = "expected" !== Om;
      return ZQ({
        kind: "join",
        code: ta(mm),
        site: Tx,
        fatal: !0,
        message: Qm,
        details: am,
        error: mm,
        screen: Xm,
        toTransport: nm,
        instance: Om
      })
    }

    function Aa(mm, xm, Qm) {
      var am;
      const Xm = (0, mx.f)(mm),
        Om = {
          cause: (mm instanceof Hm.d || mm instanceof Hm.m) && null !== (am = mm.serverText) && void 0 !== am ? am : "",
          sinceJoinStart: (0, Im.e)(Qm.sinceJoinStartMs),
          game: Qm.game,
          ...(0, Im.j)(),
          wasmBuild: xm.wasm,
          clientVersion: xm.client
        };
      return ZQ({
        kind: "pageJoin",
        code: ta(mm),
        site: Tx,
        fatal: !1,
        message: (0, Ax.d)(mm),
        details: Om,
        error: mm,
        toTransport: "unrecognised" === Xm,
        instance: Xm
      })
    }
    const Za = {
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

    function ka(mm, xm) {
      let {
        unused: Qm,
        answered: am,
        xJ: Xm
      } = mm;
      const {
        code: Om,
        message: nm
      } = Za[Qm], gm = {
        unused: Qm,
        answered: String(am),
        xJ: String(Xm),
        wasmBuild: xm.wasm,
        clientVersion: xm.client
      };
      return ZQ({
        kind: "seat",
        code: Om,
        site: Tx,
        fatal: !1,
        message: nm,
        details: gm
      })
    }

    function oa(mm, xm, Qm) {
      var am;
      let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (am = mm.name) && void 0 !== am ? am : String(mm.code);
      const Om = {
          closeCode: String(mm.code),
          recognised: String(null !== mm.name),
          closeReason: Qm.closeReason,
          sinceJoined: (0, Im.e)(Qm.sinceJoinedMs),
          game: Qm.game,
          ...(0, Im.j)(),
          wasmBuild: xm.wasm,
          clientVersion: xm.client
        },
        nm = null === mm.name && !(0, Im.h)(mm.code);
      return ZQ({
        kind: "disconnect",
        code: Xm,
        site: rx,
        fatal: !1,
        message: "Left room",
        details: Om,
        toTransport: nm
      })
    }

    function Sa(mm, xm) {
      const Qm = {
        ...(0, sm.C)(mm),
        wasmBuild: xm.wasm,
        clientVersion: xm.client
      };
      return ZQ({
        kind: "disconnect",
        code: `reconnect-${(0,sm.z)(mm)}`,
        site: Tx,
        fatal: !1,
        message: "Reconnect failed",
        details: Qm
      })
    }

    function Ta(mm) {
      return mm.error instanceof ax.e ? `MODEL-${mm.error.status}` : mm.error instanceof Xx.l ? "MODEL-ring" : "MODEL-network"
    }

    function ra(mm, xm) {
      const Qm = Ta(mm),
        am = `model file ${mm.file} ${mm.startup?"(startup) ":""}could not load`,
        Xm = {
          file: String(mm.file),
          url: mm.url,
          wasmBuild: xm.wasm,
          clientVersion: xm.client
        };
      return ZQ({
        kind: mm.startup ? "model" : "modelLate",
        code: Qm,
        site: dx,
        fatal: mm.startup,
        message: am,
        details: Xm,
        error: mm.error
      })
    }

    function da(mm, xm) {
      const Qm = {
          file: String(mm.file),
          url: mm.url,
          failed: mm.kind,
          wasmBuild: xm.wasm,
          clientVersion: xm.client
        },
        [am, Xm] = mm.came ? ["MODEL-heldCame", "a model file that would not download came after all"] : ["MODEL-held", "a model file would not download: asking for it more rarely"];
      return ZQ({
        kind: "recovered",
        code: am,
        site: dx,
        fatal: !1,
        message: Xm,
        details: Qm
      })
    }

    function sa(mm, xm) {
      const Qm = {
        wasmBuild: xm.wasm,
        clientVersion: xm.client
      };
      return ZQ({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: sx,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: Qm,
        error: mm
      })
    }

    function Ga(mm, xm, Qm) {
      const am = {
        delayMs: String(xm),
        wasmBuild: Qm.wasm,
        clientVersion: Qm.client
      };
      mm instanceof ax.e && (am.status = String(mm.status));
      return ZQ({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: sx,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: am,
        error: mm
      })
    }

    function fa(mm, xm) {
      const Qm = {
        wasmBuild: xm.wasm,
        clientVersion: xm.client
      };
      return ZQ({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: lm.H,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: Qm,
        error: mm
      })
    }

    function ha(mm, xm) {
      const Qm = {
        wasmBuild: xm.wasm,
        clientVersion: xm.client
      };
      return ZQ({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: wx,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: Qm,
        error: mm
      })
    }

    function Ua(mm, xm, Qm, am) {
      const Xm = {
        wasmBuild: am.wasm,
        clientVersion: am.client
      };
      return ZQ({
        kind: "texturePackKeptOut",
        code: (0, em.e)("wasm", mm, xm),
        site: Ix,
        fatal: !1,
        message: xm.detail,
        details: Xm,
        error: Qm
      })
    }

    function Na(mm, xm) {
      const {
        frames: Qm,
        acks: am,
        mask: Xm,
        outcome: Om
      } = mm, nm = {
        frames: String(Qm),
        acks: String(am),
        mask: String(Xm),
        outcome: null !== Om && void 0 !== Om ? Om : "resynced",
        wasmBuild: xm.wasm,
        clientVersion: xm.client
      };
      return ZQ({
        kind: "recovered",
        code: "rejoined" === Om ? "CORE-eventOverflowRejoin" : "failed" === Om ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: Ux,
        fatal: !1,
        message: `the event buffer refused records in ${Qm} frames`,
        details: nm
      })
    }

    function wa(mm, xm, Qm) {
      return ZQ({
        kind: "recovered",
        code: "CORE-workerLost",
        site: mm,
        fatal: !1,
        message: `a ${mm} worker was lost`,
        details: {
          reason: xm,
          wasmBuild: Qm.wasm,
          clientVersion: Qm.client
        }
      })
    }

    function Ia(mm, xm, Qm, am) {
      const Xm = {
          reason: mm,
          pageBuild: am.build,
          pageAgeMin: String(Math.floor(am.ageMs / 6e4)),
          wasmBuild: Qm.wasm,
          clientVersion: Qm.client
        },
        Om = xm ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return ZQ({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: lm.H,
        fatal: !1,
        message: Om,
        details: Xm
      })
    }
    const Ea = ["first", "second", "third", "fourth"];

    function Ba(mm, xm, Qm, am) {
      var Xm;
      const Om = (0, tx.l)(mm.kind, mm.refusedBytes),
        nm = {
          ...ma(mm),
          wasmMemoryMiB: String(Math.floor(mm.memoryBytes / 2 ** 20)),
          errorCount: String(xm)
        },
        gm = {
          ...nm,
          wasmBuild: am.wasm,
          clientVersion: am.client
        },
        Ym = null !== (Xm = Ea[xm - 1]) && void 0 !== Xm ? Xm : "later";
      return ZQ({
        kind: "recovered",
        code: "CORE-worldgenWorkerTrapped",
        site: lm.H,
        fatal: !1,
        message: `${Om}; a world-gen worker trapped, the page's ${Ym}: ${Qm?"restarted":"chunks come whole"}`,
        details: gm,
        instance: String(xm),
        countContext: nm
      })
    }

    function pa(mm, xm, Qm) {
      const am = {
        wasmBuild: Qm.wasm,
        clientVersion: Qm.client
      };
      return ZQ({
        kind: "recovered",
        code: mm,
        site: lm.n,
        fatal: !1,
        message: xm,
        details: am
      })
    }

    function la(mm, xm) {
      const Qm = {
        lastReason: mm,
        wasmBuild: xm.wasm,
        clientVersion: xm.client
      };
      return ZQ({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: lm.H,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: Qm
      })
    }

    function Ma(mm, xm, Qm) {
      return ZQ({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: lm.k,
        fatal: !1,
        message: `${(0,xx.l)(mm)}: the session shed load`,
        details: {
          cause: mm,
          ...xm,
          wasmBuild: Qm.wasm,
          clientVersion: Qm.client
        }
      })
    }

    function ia(mm, xm, Qm, am) {
      var Xm, Om;
      return {
        game: mm,
        cause: xm,
        census: null === Qm ? "none" : JSON.stringify(Qm),
        gpu: null !== (Xm = null === (Om = (0, wm.v)()) || void 0 === Om ? void 0 : Om.renderer) && void 0 !== Xm ? Xm : "",
        browser: (0, Tm.J)(),
        wasmBuild: am.wasm,
        clientVersion: am.client
      }
    }

    function Wa(mm, xm, Qm, am, Xm) {
      const Om = (0, Tm.L)(),
        nm = WQ(function(mm) {
          const {
            connection: xm,
            sinceServerMessageMs: Qm,
            chunks: am,
            worldgen: Xm,
            worldgenWaiting: Om
          } = mm, {
            pingSentId: nm,
            pingIdAtJoin: gm,
            wsBufferedBytes: Ym,
            netOutDropped: cm,
            bytesReceived: Km,
            sinceJoinMs: ym
          } = mm, em = null !== mm.pingAnswered && mm.pingAnswered.id > gm ? mm.pingAnswered : null, Fm = [xm, vx(Qm, nx), vx(null === am || void 0 === am ? void 0 : am.received), vx(null === am || void 0 === am ? void 0 : am.bQ), vx(null === am || void 0 === am ? void 0 : am.stored), Xm, vx(Om), vx(null === am || void 0 === am ? void 0 : am.generated)], bm = [vx(nm - gm), vx(null === em ? null : em.id - gm), vx(null === em || void 0 === em ? void 0 : em.roundTripMs, nx), vx(Ym, gx), vx(cm), vx(Km, Yx), vx(ym, nx), vx(null === am || void 0 === am ? void 0 : am.requestsWaiting), vx(0 === (null === am || void 0 === am ? void 0 : am.requestsWaiting) ? null : null === am || void 0 === am ? void 0 : am.oldestRequestMs, nx)];
          return {
            loadState: Fm.join(":"),
            loadLink: bm.join(":")
          }
        }(am)),
        gm = {
          ...ia(mm, xm, Qm, Xm),
          renderWarned: String(Om),
          ...nm
        },
        Ym = `first view drew no whole terrain in ${cx.g/1e3} s, ${xm}${Om?", render warned":""}`;
      return ZQ({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: Ex,
        fatal: !1,
        message: Ym,
        details: gm,
        countContext: nm
      })
    }

    function ja(mm, xm, Qm, am, Xm) {
      const Om = {
          ...ia(mm, Qm.cause, am, Xm),
          waitedMs: String(Math.round(xm.waitedMs)),
          visibleMs: String(Math.round(xm.visibleMs)),
          drawnMs: String(Math.round(xm.drawnMs)),
          frames: String(xm.frames),
          renderPending: String(Qm.renderPending),
          viewWait: null === Qm.wait ? "none" : Qm.wait.slice(0, 6).join(",")
        },
        nm = (0, Mm.h)(xm, Qm);
      return ZQ({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: Ex,
        fatal: !1,
        message: nm,
        details: Om
      })
    }

    function qa(mm, xm, Qm, am) {
      var Xm, Om;
      const nm = {
          game: mm,
          step: xm.step,
          end: xm.end,
          matchmaking: String(Qm.matchmaking),
          pack: String(Qm.pack),
          videoAd: Qm.videoAd,
          stepVisibleMs: String(Math.round(xm.stepVisibleMs)),
          visibleMs: String(Math.round(xm.visibleMs)),
          stepWaitedMs: String(Math.round(xm.stepWaitedMs)),
          waitedMs: String(Math.round(xm.waitedMs)),
          hides: String(xm.hides),
          seenMs: String(Math.round(xm.seenMs)),
          rafs: String(xm.rafs),
          timers: String(xm.timers),
          timerGapMs: String(Math.round(xm.timerGapMs)),
          gpu: null !== (Xm = null === (Om = (0, wm.v)()) || void 0 === Om ? void 0 : Om.renderer) && void 0 !== Xm ? Xm : "",
          browser: (0, Tm.J)(),
          wasmBuild: am.wasm,
          clientVersion: am.client
        },
        gm = (0, im.h)(xm, Qm);
      return ZQ({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: Ex,
        fatal: !1,
        message: gm,
        details: nm
      })
    }

    function za(mm, xm, Qm, am, Xm) {
      let Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const nm = fm(),
        gm = function(mm, xm, Qm, am, Xm) {
          const Om = null === xm ? "untimed" : `${Math.round(xm)} ms`;
          return (0, Gm.n)(`${Gm.f}${Qm}, gpu ${(0,rm.e)(Xm)}, blocking ${Om}, drawn ${Math.round(mm)} ms apart, timers ${am.timers}, timer gap ${Math.round(am.longestGapMs)} ms`)
        }(mm, xm, Qm, am, nm),
        Ym = {
          gpuModel: nm,
          wasmBuild: Xm.wasm,
          clientVersion: Xm.client,
          ...(0, Gm.j)(Om)
        };
      return ZQ({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: Bx,
        fatal: !1,
        message: gm,
        details: Ym
      })
    }

    function La(mm, xm, Qm, am) {
      const Xm = fm(),
        Om = function(mm, xm, Qm) {
          return `frozen before the picture, ${xm}, gpu ${(0,rm.e)(Qm)}, for ${Math.round(mm)} ms`
        }(mm, xm, Xm),
        nm = {
          gpuModel: Xm,
          wasmBuild: am.wasm,
          clientVersion: am.client,
          ...(0, Gm.j)(Qm)
        };
      return ZQ({
        kind: "prePictureStall",
        code: "CORE-prePictureStall",
        site: Bx,
        fatal: !1,
        message: Om,
        details: nm
      })
    }
    const Ca = "pixel_n_change";

    function Ra(mm, xm, Qm, am) {
      const Xm = "CORE-pixelNChange";
      (0, gm.logClientMeasurement)(Ca, am, {
        ...Qm,
        code: Xm,
        message: xm
      });
      const Om = {
        ...Qm,
        ...Object.fromEntries(Object.entries(am).map((mm => {
          let [xm, Qm] = mm;
          return [xm, String(Qm)]
        })))
      };
      return ZQ({
        kind: "pixelNChange",
        code: Xm,
        site: ix,
        fatal: !1,
        message: xm,
        details: Om,
        instance: mm,
        toTransport: !1
      })
    }

    function Ha(mm, xm) {
      const Qm = `the quality steps threw at ${mm}: ${(0,Ax.d)(xm)}`;
      return ZQ({
        kind: "recovered",
        code: "CORE-qualityStepsThrew",
        site: ix,
        fatal: !1,
        message: Qm,
        details: {
          at: mm
        },
        error: xm
      })
    }

    function mX(mm, xm, Qm) {
      return ZQ({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: mm,
        fatal: !1,
        message: `a ${mm} worker did not start`,
        details: {
          waitedMs: String(Math.round(xm)),
          wasmBuild: Qm.wasm,
          clientVersion: Qm.client
        }
      })
    }

    function xX(mm, xm, Qm) {
      return ZQ({
        kind: "recovered",
        code: "CORE-replayFault",
        site: mm,
        fatal: !1,
        message: `the replay's ${mm} failed`,
        details: {
          wasmBuild: Qm.wasm,
          clientVersion: Qm.client
        },
        error: xm
      })
    }

    function QX(mm, xm) {
      const Qm = {
          wasmBuild: xm.wasm,
          clientVersion: xm.client
        },
        am = mm instanceof Error ? mm.message : String(mm);
      return ZQ({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: Mx,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: Qm,
        instance: am,
        error: mm
      })
    }
    const aX = {
      lost: "render device was lost",
      frames_refused: "render device refused a call",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function XX(mm) {
      if (0 === mm) return "none";
      const xm = [60, 600, 3600].find((xm => mm < xm));
      return void 0 === xm ? "ge3600" : `lt${xm}`
    }

    function OX(mm, xm) {
      return null === mm ? "unbound" : (0, hm.i)(xm - mm)
    }
    const nX = ["first", "second", "third"];

    function gX(mm) {
      var xm;
      return `hidden restore ${null!==(xm=nX[mm-1])&&void 0!==xm?xm:(0,rm.e)(String(mm))}`
    }
    const YX = {
      ground: "ground back",
      empty: "no ground in view",
      joining: "in a join"
    };

    function vX(mm, xm) {
      let {
        firstFrameMs: Qm,
        endMs: am,
        view: Xm
      } = xm;
      ZQ({
        kind: "hiddenRestoreDrew",
        code: `CORE-hiddenRestoreDrew_s${Math.floor(am/1e3)}`,
        site: ox,
        instance: String(mm),
        fatal: !1,
        message: `${gX(mm)}, ${YX[Xm]}, first frame ${(0,rm.e)(Math.floor(Qm/1e3))}`
      })
    }

    function cX(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [arguments.length > 4 && void 0 !== arguments[4] && arguments[4] ? "light" : "", am > 0 ? gX(am) : "", 0 !== (mm & Sm.Z.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (mm & Sm.Z.LINKS_RUNNING) ? "links running" : "", `frames ${(0,rm.e)(XX(mm&Sm.Z.FRAMES))}`, `up ${(0,rm.e)(OX(xm,Qm))}`].filter(Boolean).join(", ") + (0, Wm.c)() + (0, Wm.k)()
    }
    const KX = ", hidden restore fell back: ",
      yX = ", reloading on webgpu after a hidden gpu process kill";

    function eX(mm, xm, Qm) {
      const am = "lost" === xm && void 0 !== Qm ? ` (${Qm})` : "";
      return `the ${mm} ${aX[xm]}${am}`
    }
    const FX = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function bX(mm, xm) {
      return null !== xm || mm > 0 ? ` hr-${null!==xm&&void 0!==xm?xm:"none"}` : ""
    }

    function VX(mm, xm, Qm, am) {
      var Xm;
      let {
        restoreLost: Om = !1,
        adapterRemembered: nm = !1,
        hiddenKillRetry: gm = !1,
        hiddenRestores: Ym = 0,
        hiddenRestoreFallback: cm = null
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, Km = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const ym = null === Qm || void 0 === Qm ? void 0 : Qm.message,
        em = "pipeline_failed" === xm ? xm : Qm instanceof Bm.i ? "timeout" : (0, hm.u)("frames_refused" === xm, "string" === typeof ym ? ym : "", "destroyed" === PX(Qm)),
        Fm = null === am.boundAtMs ? "unbound" : `up${(0,hm.f)(Km-am.boundAtMs)}`,
        bm = null === am.adapter ? "no adapter" : (0, hm.q)(am.adapter),
        Vm = `${!0===am.indirectHangs?" ih":""}${!0===am.restoresSkipped?" nr":""}${Om?" rl":""}${nm?" ar":""}${gm?" hk":""}`,
        Dm = `${em} ${(0,Bm.l)()?"hidden":"visible"} ${Fm}${Vm}`,
        um = ` ${bm}${(0,Wm.c)()}${(0,Wm.k)()}`,
        Pm = `${Dm}${um}`;
      if ("webgpu" !== mm || "lost" !== xm && "frames_refused" !== xm) return {
        detail: Pm,
        count: void 0
      };
      return {
        detail: Pm,
        count: {
          errorKind: "render_lost",
          error: new Error(`${Dm}${bX(Ym,cm)}${um}`),
          code: (0, hm.D)(em, null !== (Xm = am.boundAtMs) && void 0 !== Xm ? Xm : Km, Km).code,
          fields: {
            renderBackend: Zx.c.webgpu
          }
        }
      }
    }

    function DX(mm, xm, Qm) {
      const {
        count: am
      } = VX("webgpu", mm, xm, Qm);
      void 0 !== am && SQ(am)
    }
    const uX = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function PX(mm) {
      var xm;
      return null !== (xm = mm instanceof Error ? mm.reason : void 0) && void 0 !== xm ? xm : ""
    }

    function tX(mm, xm, am) {
      var Xm, Om, nm, gm, Ym;
      let {
        from: Km,
        cause: ym = "lost",
        restoreLost: em = !1,
        adapterRemembered: Fm = !1,
        error: bm,
        context: Vm = FX,
        session: Dm = uX,
        hiddenRestores: um = 0,
        hiddenKillRetry: Pm = !1,
        hiddenRestoreFallback: tm = null
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, Jm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: Am,
        count: Zm
      } = VX(mm, ym, bm, Vm, {
        restoreLost: em,
        adapterRemembered: Fm,
        hiddenKillRetry: Pm,
        hiddenRestores: um,
        hiddenRestoreFallback: tm
      }, Jm), km = {
        reloadFrom: null !== Km && void 0 !== Km ? Km : "",
        losses: String(xm),
        cause: ym,
        detail: Am,
        vendor: null !== (Xm = null === (Om = Vm.adapter) || void 0 === Om ? void 0 : Om.vendor) && void 0 !== Xm ? Xm : "",
        architecture: null !== (nm = null === (gm = Vm.adapter) || void 0 === gm ? void 0 : gm.architecture) && void 0 !== nm ? nm : "",
        indirectHangs: String(Vm.indirectHangs),
        restoresSkipped: String(Vm.restoresSkipped),
        restoreLost: String(em),
        adapterRemembered: String(Fm),
        lossReason: PX(bm),
        hiddenRestores: String(um),
        hiddenKillRetry: String(Pm),
        hiddenRestoreFallback: null !== tm && void 0 !== tm ? tm : "",
        samples: String(Dm.samples),
        sunShadows: String(Dm.sunShadows),
        renderDistance: String(Dm.renderDistance),
        gpuFamily: null !== (Ym = (0, cm.f)()) && void 0 !== Ym ? Ym : "",
        browser: (0, Tm.J)(),
        siteUsed: Um.siteUsed,
        wasmBuild: am.wasm,
        clientVersion: am.client
      }, om = "webgpu" !== mm && void 0 !== Km ? function(mm, xm, Qm, am) {
        return `: ${mm}, ${xm?"restore lost":"not restored"}, up ${(0,rm.e)(OX(Qm,am))}`
      }(Km, em, Vm.boundAtMs, Jm) : "", Sm = Pm ? yX : "", dm = null === tm ? "" : `${KX}${tm.replaceAll("_"," ")}`, sm = `${eX(mm,ym)}${om}${dm}${Sm}${(0,Wm.c)()}${(0,Wm.k)()}`, Gm = ZQ({
        kind: "recovered",
        code: "CORE-renderLost",
        site: fx,
        fatal: !1,
        message: sm,
        details: km,
        error: bm,
        countAs: Zm
      });
      return wQ("ga", (async () => {
        const {
          logError: xm
        } = await Promise.resolve().then((() => Qm(6423))), am = `${hm.e["webgpu"===mm?"WebGPU":"WebGL2"]}\n Error: ${Am}`;
        xm("warning", am), xm("error", am)
      })), Gm
    }

    function JX(mm, xm) {
      var Qm, am;
      const Xm = null === mm.name ? "TEXTURE-sources" : null === mm.url ? "TEXTURE-nourl" : mm.error instanceof Kx.c ? `TEXTURE-${mm.error.status}` : "TEXTURE-network",
        Om = null === mm.name ? "terrain textures could not load" : `terrain texture ${mm.name} could not load`,
        nm = {
          texture: null !== (Qm = mm.name) && void 0 !== Qm ? Qm : "",
          url: null !== (am = mm.url) && void 0 !== am ? am : "",
          wasmBuild: xm.wasm,
          clientVersion: xm.client
        };
      return ZQ({
        kind: "terrainTexture",
        code: Xm,
        site: lm.E,
        fatal: !1,
        message: Om,
        details: nm,
        error: mm.error
      })
    }
    const AX = {
      previewAnimations: {
        site: hx,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: Nx,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function ZX(mm, xm, Qm, am) {
      const {
        site: Xm,
        prefix: Om,
        name: nm
      } = AX[mm], {
        stage: gm,
        error: Ym
      } = Qm;
      return ZQ({
        kind: mm,
        code: "decode" === gm ? null === Ym ? `${Om}-decode` : `${Om}-trap` : Ym instanceof ax.e ? `${Om}-${Ym.status}` : `${Om}-network`,
        site: Xm,
        fatal: !1,
        message: "decode" === gm ? `${nm} did not decode` : `${nm} could not load`,
        details: {
          url: xm,
          wasmBuild: am.wasm,
          clientVersion: am.client
        },
        error: Ym
      })
    }
    const kX = "staleBuild";

    function oX(mm, xm, Qm) {
      const am = {
          failedSite: mm.site,
          url: mm.url,
          from: mm.from,
          sameBuild: String(mm.from === xm),
          reloadMs: String(Math.max(0, Date.now() - mm.at)),
          wasmBuild: Qm.wasm,
          clientVersion: Qm.client
        },
        Xm = `reloaded into a newer build after ${mm.site} failed to load: ${mm.error}`;
      return ZQ({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: kX,
        fatal: !1,
        message: Xm,
        details: am
      })
    }
  },
  42357: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm,
      c: () => Om,
      f: () => nm
    });
    var am = Qm(41929);
    const Xm = {
      horizontal: 2,
      vertical: 2
    };

    function Om(mm) {
      return mm()
    }

    function nm(mm, xm) {
      return null === xm ? mm : {
        horizontal: Math.min(mm.horizontal, xm.horizontal),
        vertical: Math.min(mm.vertical, xm.vertical)
      }
    }
    class gm {
      constructor(mm, xm, Qm, am) {
        let Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = mm, this.signals = xm, this.clock = Qm, this.onCeiling = am, this.log = Om, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = mm => this.pacing() || this.held ? new Promise(((xm, Qm) => {
          this.queue.push((() => {
            let am;
            try {
              am = mm()
            } catch (Xm) {
              am = Promise.reject(Xm)
            }
            return am.then(xm, Qm)
          })), this.pump()
        })) : mm(), this.ceiling = mm ? {
          ...Xm
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const mm = this.reachableTarget();
        this.setCeiling(null !== mm && Ym(Xm, mm) ? null : {
          ...Xm
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (mm ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(mm) {
        this.target = {
          ...mm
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
          generation: mm
        } = this;
        return xm => mm !== this.generation ? new Promise((() => {})) : this.pace(xm)
      }
      check() {
        if (null === this.joinedAt) return;
        const mm = this.clock.now(),
          xm = mm - this.joinedAt,
          Qm = xm >= 36e4,
          am = Qm ? !this.gcHigh() : this.calm();
        xm >= 3e4 && this.signals.markBaseline(), mm - this.lastLogAt >= 3e4 && (this.lastLogAt = mm, this.logState(xm)), !this.loadsReleased && xm >= 18e4 && am && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(xm/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: Xm
        } = this, Om = this.reachableTarget(), nm = this.signals.sheds() > this.shedsAtJoin;
        if (nm && null !== Xm && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(xm/1e3)} s after the join`)), null !== Xm && null !== Om && !nm && am && xm >= 9e4 && mm - this.lastStepAt >= 3e4) {
          var gm;
          const am = function(mm, xm) {
            return mm.horizontal < xm.horizontal ? {
              horizontal: mm.horizontal + 1,
              vertical: mm.vertical
            } : mm.vertical < xm.vertical ? {
              horizontal: mm.horizontal,
              vertical: mm.vertical + 1
            } : null
          }(Xm, Om);
          null === am ? (this.lastStepAt = mm, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(xm/1e3)} s after the join`)) : (Qm || (null !== (gm = this.signals.headroomBytes()) && void 0 !== gm ? gm : 1) > 0) && (this.lastStepAt = mm, this.rings++, this.setCeiling(Ym(am, Om) ? null : am), this.log(`ring ${this.rings} up: render distance [${am.horizontal}, ${am.vertical}] of [${Om.horizontal}, ${Om.vertical}], ${Math.round(xm/1e3)} s after the join${Qm?" (backstop)":""}`))
        }
        var cm;
        if (this.loadsReleased && (null === this.ceiling || nm)) return this.log(`done ${Math.round(xm/1e3)} s after the join: rings ${this.rings}`), null === (cm = this.stopCheck) || void 0 === cm || cm.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var mm;
        null === (mm = this.stopCheck) || void 0 === mm || mm.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(mm) {
        const xm = this.signals.gc(),
          Qm = this.signals.headroomBytes(),
          Xm = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(mm/1e3)} s: rings ${this.rings}, ceiling ${Xm}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===xm?"-":xm.full30s}${!0===(null===xm||void 0===xm?void 0:xm.high)?" high":""}, headroom ` + (null === Qm ? "-" : `${Math.round(Qm/am.h)} MiB`))
      }
      snapshot() {
        var mm, xm;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (mm = null === (xm = this.ceiling) || void 0 === xm ? void 0 : xm.horizontal) && void 0 !== mm ? mm : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const mm = this.signals.gc();
        return null === mm || mm.full30s <= 1 && !mm.high
      }
      gcHigh() {
        var mm;
        return !0 === (null === (mm = this.signals.gc()) || void 0 === mm ? void 0 : mm.high)
      }
      setCeiling(mm) {
        this.ceiling = mm, this.onCeiling(null === mm ? null : {
          ...mm
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var mm, xm, Qm;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (mm = this.stopCheck) || void 0 === mm || mm.call(this), this.stopCheck = null, null !== this.ceiling && (xm = this.ceiling, Qm = Xm, xm.horizontal === Qm.horizontal && xm.vertical === Qm.vertical) || this.setCeiling({
          ...Xm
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
        const mm = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!mm || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const mm = this.clock.now();
            if (this.pressureSince ??= mm, mm - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const mm = this.queue.shift();
          if (void 0 === mm) return;
          this.start(mm)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var mm;
        null === (mm = this.stopPump) || void 0 === mm || mm.call(this), this.stopPump = null
      }
      start(mm) {
        this.running++;
        const {
          generation: xm
        } = this;
        let Qm = !1,
          am = null;
        const Xm = () => {
          var mm;
          Qm || (Qm = !0, null === (mm = am) || void 0 === mm || mm(), xm === this.generation && (this.running--, this.pump()))
        };
        am = this.clock.after(1e4, Xm), mm().finally(Xm)
      }
    }

    function Ym(mm, xm) {
      return xm.horizontal <= mm.horizontal && xm.vertical <= mm.vertical
    }
  },
  42301: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm,
      g: () => Xm,
      j: () => nm,
      n: () => Ym
    });
    var am = Qm(8532);
    const Xm = 3e4,
      Om = 900;

    function nm(mm, xm) {
      const Qm = null === mm ? 0 : xm - mm;
      return Qm <= Om ? Qm : 0
    }
    class gm {
      constructor(mm) {
        this.report = mm, this.waitedMs = 0, this.lastMs = null
      }
      frame(mm, xm) {
        return !!xm || (this.waitedMs += nm(this.lastMs, mm), this.lastMs = mm, !(this.waitedMs < Xm) && (this.report(), !0))
      }
    }

    function Ym(mm, xm) {
      return 0 === (mm & am.wb.ChunkRequested) ? "no_chunk_request" : 0 === (mm & am.wb.ChunkStored) ? "chunk_not_stored" : 0 === (mm & am.wb.MeshLanded) ? "not_meshed" : null === xm ? "no_frame_drawn" : 0 === xm.terrainParts ? "no_terrain_parts" : xm.terrainCompiling > 0 ? "terrain_compiling" : xm.terrainOpaque + xm.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  42297: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Ym,
      f: () => nm,
      g: () => ym,
      h: () => Km,
      k: () => cm
    });
    var am = Qm(896),
      Xm = Qm(42301);
    const Om = ["view", "startup", "skipped"];

    function nm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
      return 0 === mm.clientWidth || 0 === mm.clientHeight || 0 === xm.width || 0 === xm.height
    }

    function gm(mm) {
      if (null === mm) return "none";
      const [xm, Qm, am, Xm] = mm, Om = [
        ["link", xm],
        ["terrain", Qm],
        ["held", am],
        ["other", Xm]
      ];
      let nm = "none",
        gm = 0;
      for (const [Ym, cm] of Om) cm > gm && (nm = Ym, gm = cm);
      return nm
    }
    class Ym {
      constructor(mm) {
        this.gap = mm, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(mm, xm) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = mm, xm || this.pageShown(mm))
      }
      pageShown(mm) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = mm, this.gap.restart(mm))
      }
      animationFrame(mm, xm, Qm) {
        !this.open || null === this.visibleFromMs || mm <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === xm ? this.gap.paced() : "skipped" === xm ? this.undrawn.skipped++ : "none" === xm && this.undrawn[Qm ? "startup" : "view"]++)
      }
      frame(mm) {
        this.open && (this.drawnMs += (0, Xm.j)(this.lastFrameMs, mm), this.lastFrameMs = mm, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(mm, xm) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === mm) return this.gap.stop(), null;
        const Qm = null === this.visibleFromMs ? null : this.gap.words(!1, xm);
        return this.gap.stop(), {
          end: mm,
          waitedMs: Math.max(xm - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(xm - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: Qm
        }
      }
    }

    function cm(mm) {
      return mm < 5e3 ? "brief" : mm < 15e3 ? "short" : mm < 6e4 ? "long" : "very_long"
    }

    function Km(mm, xm) {
      var Qm, am;
      const Xm = [...null === mm.page ? [] : mm.page.split(" "), ...Om.filter((xm => mm.undrawn[xm] > 0)).map((mm => `undrawn:${mm}`)), ...xm.canvasEmpty ? ["canvas:empty"] : []];
      return ym([
        ["", `first view unshown, ${xm.cause}, ended ${mm.end}`],
        [", ", 0 === mm.visibleMs ? "visible none" : `visible ${cm(mm.visibleMs)}`],
        [", ", 0 === mm.frames ? "no frames" : `drew ${cm(mm.drawnMs)}`], ...Xm.map(((mm, xm) => [0 === xm ? ", " : " ", mm])), [", ", `waited ${cm(mm.waitedMs)}`],
        [", ", xm.bound ? "bound" : "unbound"], ...xm.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", xm.startupLoaded ? "startup in" : "startup out"],
        [", ", xm.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${gm(xm.wait)}${(null!==(Qm=null===(am=xm.wait)||void 0===am?void 0:am[4])&&void 0!==Qm?Qm:0)>0?" gapped":""}`]
      ])
    }

    function ym(mm) {
      let xm = "";
      for (const [Qm, Xm] of mm) {
        const mm = xm + Qm + Xm;
        if (mm.length > am.Gb) break;
        xm = mm
      }
      return xm
    }
  },
  42378: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Km,
      i: () => ym,
      k: () => em
    });
    var am = Qm(2552),
      Xm = Qm(1610);
    const Om = "glOpenFailure",
      nm = "glOpenFailedVisit",
      gm = 6048e5,
      Ym = " reloading",
      cm = [
        [12e4, "within two minutes"],
        [6e5, "within ten minutes"],
        [36e5, "within an hour"],
        [864e5, "within a day"]
      ];

    function Km(mm) {
      const xm = null !== mm && (0, Xm.o)((0, Xm.u)(), nm) !== mm;
      try {
        var Qm, am;
        if (null !== mm) null === (am = (0, Xm.u)()) || void 0 === am || am.setItem(nm, mm);
        null === (Qm = (0, Xm.k)()) || void 0 === Qm || Qm.setItem(Om, String(Date.now()))
      } catch {}
      return xm
    }

    function ym() {
      const mm = (0, Xm.o)((0, Xm.k)(), Om);
      try {
        var xm;
        if (null !== mm) null === (xm = (0, Xm.k)()) || void 0 === xm || xm.setItem(Om, `${mm}${Ym}`)
      } catch {}
    }

    function em(mm) {
      var xm;
      const Qm = (0, Xm.o)((0, Xm.k)(), Om);
      if (null === Qm) return null;
      try {
        var Km;
        null === (Km = (0, Xm.k)()) || void 0 === Km || Km.removeItem(Om)
      } catch {}
      const ym = Date.now() - parseInt(Qm, 10);
      if (!(ym >= 0 && ym < gm)) return null;
      const em = null !== mm && (0, Xm.o)((0, Xm.u)(), nm) === mm,
        Fm = cm.find((mm => {
          let [xm] = mm;
          return ym < xm
        }));
      return {
        how: am.v && Qm.endsWith(Ym) ? "after the reload" : em ? "same visit" : "new visit",
        after: null !== (xm = null === Fm || void 0 === Fm ? void 0 : Fm[1]) && void 0 !== xm ? xm : "within a week"
      }
    }
  },
  42153: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am,
      e: () => nm,
      f: () => Xm,
      g: () => Om
    });
    const am = 1e4;

    function Xm(mm) {
      return mm instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(mm.message)
    }

    function Om(mm) {
      return mm instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(mm.message)
    }
    class nm {
      constructor(mm) {
        var xm, Qm;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = mm => {
          var xm;
          mm.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (xm = this.wake) || void 0 === xm || xm.call(this)
        }, this.onRestored = () => {
          var mm;
          this.restoredSeen = !0, null === (mm = this.wake) || void 0 === mm || mm.call(this)
        };
        const am = mm;
        this.target = "function" === typeof(null === am || void 0 === am ? void 0 : am.addEventListener) && "function" === typeof am.removeEventListener ? am : null, null === (xm = this.target) || void 0 === xm || xm.addEventListener("webglcontextlost", this.onLost), null === (Qm = this.target) || void 0 === Qm || Qm.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const mm = Date.now();
        return new Promise((xm => {
          let Qm = null;
          const Xm = mm => {
              this.wake = null, null !== Qm && clearTimeout(Qm), xm(mm)
            },
            Om = () => {
              if (this.restoredSeen) return void Xm("restored");
              null !== Qm && clearTimeout(Qm);
              const xm = Date.now() - mm,
                nm = this.lossSeen ? am : 1e3;
              xm >= nm ? Xm(this.lossSeen ? "not_restored" : "no_loss_event") : Qm = setTimeout(Om, nm - xm)
            };
          this.wake = Om, Om()
        }))
      }
      stop() {
        var mm, xm;
        this.wake = null, null === (mm = this.target) || void 0 === mm || mm.removeEventListener("webglcontextlost", this.onLost), null === (xm = this.target) || void 0 === xm || xm.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  42386: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm
    });
    var am = Qm(89),
      Xm = Qm(7437),
      Om = Qm(822);

    function nm() {
      var mm;
      if ((0, am.isMobileApp)()) return "app";
      if ("desktopMicrosoftStore" === Om.siteUsed || (0, Om.isDiscordClient)()) return "openBrowser";
      const xm = (0, am.pageOperatingSystem)();
      if ("ios" === xm) return "iphone";
      if ("chrome_os" === xm) return "chromebook";
      if (null === xm) return "otherBrowser";
      const Qm = (0, am.getBrowserFamily)();
      return "windows" === xm || "linux" === xm || "macos" === xm && "other" !== Qm ? "graphics" === (null === (mm = (0, Xm.h)(Qm, xm, !1)) || void 0 === mm ? void 0 : mm.settingName) ? "graphicsSetting" : "hardwareSetting" : "otherBrowser"
    }
  },
  42315: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Xm,
      g: () => Km
    });
    var am = Qm(8528);
    const Xm = {
        Loaded: 0,
        Decode: 1,
        Fetch: 2,
        Size: 3,
        Stalled: 4,
        HttpRefused: 5,
        HttpServer: 6,
        Yy: 7,
        NoUrl: 8,
        NoImage: 9,
        Offline: 10,
        Other: 11
      },
      Om = new Map([
        [Xm.Decode, "decode"],
        [Xm.Fetch, "network"],
        [Xm.Size, "size"],
        [Xm.Stalled, "stalled"],
        [Xm.HttpRefused, "http_4xx"],
        [Xm.HttpServer, "http_5xx"],
        [Xm.Yy, "chunk"],
        [Xm.NoUrl, "no_url"],
        [Xm.NoImage, "no_image"],
        [Xm.Offline, "offline"]
      ]),
      nm = 128,
      gm = new Map([
        [235, "grey_armour"],
        [236, "block"],
        [237, "attachment"],
        [238, "item_particle"],
        [239, "particle"],
        [253, "cape"],
        [254, "mob"],
        [255, "armour"]
      ]),
      Ym = 254,
      cm = 4294967295;

    function Km(mm, xm) {
      var Qm;
      if (mm !== am.R.PresentationImageFailed) return;
      if (xm >>> 0 === cm) return {
        image: "not_named"
      };
      const Xm = xm >>> 24,
        gm = null !== (Qm = Om.get(Xm & ~nm)) && void 0 !== Qm ? Qm : "other";
      return {
        image: `${ym(xm>>>16&255,65535&xm)}:${gm}${0===(Xm&nm)?"":":kept"}`
      }
    }

    function ym(mm, xm) {
      var Qm;
      return mm === Ym && 0 === xm ? "player_skin" : null !== (Qm = gm.get(mm)) && void 0 !== Qm ? Qm : mm < 235 ? "model" : "mob_part"
    }
  },
  42317: (mm, xm, Qm) => {
    Qm.d(xm, {
      B: () => gm,
      d: () => cm,
      e: () => Om,
      h: () => nm,
      k: () => Xm,
      m: () => Fm,
      q: () => Km,
      t: () => Ym,
      u: () => em,
      y: () => ym
    });
    var am = Qm(2567);
    const Xm = new Uint8Array([12]),
      Om = 2e3,
      nm = 257;

    function gm(mm) {
      const xm = new Uint8Array(4);
      return new DataView(xm.buffer).setUint32(0, mm, !0), xm
    }
    class Ym extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class cm extends Error {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(mm), this.stage = xm, this.code = Qm, this.serverText = am, this.socketOpened = Xm, this.name = "JoinError"
      }
    }
    class Km extends Error {
      constructor(mm) {
        super(mm), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class ym extends Error {
      constructor(mm) {
        super((0, am.e)(mm), {
          cause: mm
        }), this.name = "TrafficCheckError"
      }
    }
    class em extends Error {
      constructor(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(mm, {
          cause: Qm
        }), this.networkLost = xm, this.httpStatus = am, this.name = "SeatRequestError"
      }
    }
    class Fm extends Error {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(mm), this.code = xm, this.serverText = Qm, this.name = "MatchmakeError"
      }
    }
  },
  42323: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Dm,
      g: () => um,
      f: () => Vm
    });
    var am = Qm(1794),
      Xm = Qm(4221),
      Om = Qm(13721),
      nm = Qm(10258),
      gm = Qm(42331);
    const Ym = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      cm = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function Km(mm, xm) {
      if (mm instanceof nm.h) return {
        at: Ym[xm],
        code: 0
      };
      const Qm = (0, Om.f)(mm),
        am = "number" === typeof Qm ? Qm : 0;
      return null !== (0, gm.d)(am).name ? {
        at: "refused",
        code: am
      } : {
        at: cm[xm],
        code: am
      }
    }
    var ym = Qm(42317),
      em = Qm(42334);
    const Fm = "seat reservation expired.",
      bm = "early_leave";

    function Vm(mm) {
      if (mm instanceof nm.h) return "expected";
      if (mm instanceof ym.u) return mm.networkLost ? "expected" : "unrecognised";
      if (mm instanceof ym.d) {
        if ("closed" === mm.stage && (0 === mm.code || (0, Xm.h)(mm.code))) return "expected";
        if ("roomError" === mm.stage && (mm.serverText === Fm || mm.serverText === bm)) return "expected"
      }
      return mm instanceof ym.d || mm instanceof ym.m ? null === (0, gm.d)(mm.code).name ? "unrecognised" : "known" : (0, am.g)(mm) ? "expected" : mm instanceof ym.y || mm instanceof em.b ? "known" : "unrecognised"
    }

    function Dm(mm) {
      return mm instanceof nm.h ? "timedOut" : "expected" !== Vm(mm) || (0, am.g)(mm) || mm instanceof ym.d && 1001 === mm.code ? void 0 : "failed"
    }

    function um(mm) {
      return mm instanceof ym.d && "attach" !== mm.stage ? Km(mm, "closed" !== mm.stage || mm.socketOpened ? "socket" : "socket_unopened") : mm instanceof ym.u ? {
        at: "seat_lost",
        code: mm.httpStatus
      } : mm instanceof ym.m || mm instanceof nm.h ? Km(mm, mm instanceof nm.h ? mm.leg : "seat") : void 0
    }
  },
  42338: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Km,
      h: () => em,
      i: () => ym
    });
    var am = Qm(32);
    const Xm = "wasmJoinWarm",
      Om = 8,
      nm = 64;

    function gm(mm) {
      return "number" === typeof mm && Number.isInteger(mm) && mm >= 0 && mm <= 4294967295
    }

    function Ym(mm) {
      if ("object" !== typeof mm || null === mm) return !1;
      const {
        game: xm,
        codes: Qm
      } = mm;
      return "string" === typeof xm && "" !== xm && Array.isArray(Qm) && Qm.every(gm)
    }

    function cm(mm) {
      const xm = mm.getItem(Xm);
      return Array.isArray(xm) ? xm.filter(Ym).slice(0, Om) : []
    }

    function Km(mm) {
      var xm;
      const Qm = cm(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : am.f),
        Xm = null === mm ? Qm[0] : Qm.find((xm => xm.game === mm));
      return Uint32Array.from(null !== (xm = null === Xm || void 0 === Xm ? void 0 : Xm.codes.slice(0, nm)) && void 0 !== xm ? xm : [])
    }

    function ym() {
      var mm, xm;
      return null !== (mm = null === (xm = cm(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : am.f)[0]) || void 0 === xm ? void 0 : xm.game) && void 0 !== mm ? mm : null
    }

    function em(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : am.f;
      const Ym = Array.from(xm).filter(gm).slice(0, nm);
      if ("" === mm || 0 === Ym.length) return;
      const Km = cm(Qm).filter((xm => xm.game !== mm));
      Qm.setItem(Xm, [{
        game: mm,
        codes: Ym
      }, ...Km].slice(0, Om))
    }
  },
  42351: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => um,
      i: () => Pm,
      k: () => Zm,
      l: () => Jm
    });
    var am = Qm(8528),
      Xm = Qm(42357),
      Om = Qm(4176),
      nm = Qm(1123);
    const gm = [3e4, 6e4, 12e4],
      Ym = [15e3, 12e4, 24e4, 48e4, 96e4];

    function cm(mm) {
      return (0, Om.K)(mm) ? "dropped" : mm instanceof Om.e ? "missing" : null
    }

    function Km(mm, xm) {
      return {
        waits: mm,
        goesOn: xm,
        files: new Map,
        turns: 0,
        timer: void 0,
        running: !1,
        again: !1,
        owed: !1
      }
    }

    function ym(mm) {
      return Array.from(mm.takers.values()).includes(!0)
    }

    function em(mm) {
      return Array.from(mm.files.values()).some(ym)
    }
    const Fm = new class {
      constructor() {
        this.dropped = Km(gm, (mm => "dropped" !== mm)), this.missing = Km(Ym, (mm => "came" === mm)), this.wakeTimer = void 0, this.lastWake = -1 / 0, this.listening = !1, this.online = () => {
          this.wake()
        }, this.shown = () => {
          (0, nm.l)() || (this.wake(), this.missing.owed && (this.missing.owed = !1, this.turn(this.missing)))
        }
      }
      get size() {
        return this.dropped.files.size + this.missing.files.size
      }
      wait(mm, xm, Qm, am) {
        var Xm, Om;
        const nm = null !== (Xm = null !== (Om = this.dropped.files.get(mm)) && void 0 !== Om ? Om : this.missing.files.get(mm)) && void 0 !== Xm ? Xm : {
          url: mm,
          takers: new Map
        };
        nm.takers.set(am, Qm), this.place(nm, xm), this.settle()
      }
      cancel(mm, xm) {
        for (const {
            files: Qm
          }
          of [this.dropped, this.missing]) {
          const am = Qm.get(mm);
          !0 === (null === am || void 0 === am ? void 0 : am.takers.delete(xm)) && 0 === am.takers.size && Qm.delete(mm)
        }
        this.settle()
      }
      wake() {
        if (void 0 !== this.wakeTimer || 0 === this.dropped.files.size) return;
        const mm = Math.max(0, this.lastWake + 15e3 - performance.now());
        this.wakeTimer = setTimeout((() => {
          this.wakeTimer = void 0, this.lastWake = performance.now(), this.dropped.turns = 0, this.goNow(this.dropped)
        }), mm + 1e3 * Math.random())
      }
      waits(mm) {
        return this.dropped.files.get(mm.url) === mm || this.missing.files.get(mm.url) === mm
      }
      place(mm, xm) {
        this.dropped.files.delete(mm.url), this.missing.files.delete(mm.url), this[xm].files.set(mm.url, mm)
      }
      settle() {
        for (const xm of [this.dropped, this.missing])
          if (em(xm)) {
            if (void 0 === xm.timer && !xm.running && !xm.owed) {
              const mm = xm.waits[Math.min(xm.turns, xm.waits.length - 1)];
              xm.timer = setTimeout((() => {
                xm.timer = void 0, this.turn(xm)
              }), mm * (.75 + .5 * Math.random()))
            }
          } else clearTimeout(xm.timer), xm.timer = void 0, xm.turns = 0, xm.owed = !1;
        0 === this.dropped.files.size && (clearTimeout(this.wakeTimer), this.wakeTimer = void 0);
        const mm = this.size > 0;
        mm !== this.listening && "undefined" !== typeof window && (this.listening = mm, mm ? (window.addEventListener("online", this.online), document.addEventListener("visibilitychange", this.shown)) : (window.removeEventListener("online", this.online), document.removeEventListener("visibilitychange", this.shown)))
      }
      goNow(mm) {
        mm.running ? mm.again = !0 : this.turn(mm, {
          woken: !0
        })
      }
      async turn(mm) {
        let {
          woken: xm = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if ((0, nm.l)()) return void(mm.owed = em(mm));
        const Qm = Array.from(mm.files.values()).find((mm => xm || ym(mm)));
        if (void 0 === Qm) return void this.settle();
        clearTimeout(mm.timer), mm.timer = void 0, mm.owed = !1, mm.running = !0;
        const am = await this.ask(mm, Qm);
        mm.goesOn(am) && await this.askRest(mm), mm.running = !1, mm.turns = mm.goesOn(am) ? 0 : mm.turns + 1, mm === this.missing && "dropped" !== am && this.goNow(this.dropped), mm.again && (mm.again = !1, this.turn(mm, {
          woken: !0
        })), this.settle()
      }
      async askRest(mm) {
        const xm = Array.from(mm.files.values());
        let Qm = !1;
        await Promise.all(Array.from({
          length: 3
        }, (async () => {
          for (let am = xm.shift(); void 0 !== am && !Qm && !(0, nm.l)(); am = xm.shift()) mm.files.get(am.url) !== am || mm.goesOn(await this.ask(mm, am)) || (Qm = !0)
        })))
      }
      async ask(mm, xm) {
        let Qm;
        try {
          Qm = await (Xm = xm.url, nm = mm === this.missing, (0, Om.C)(Xm, {
            delays: [],
            ...nm && {
              cache: "no-cache"
            }
          }))
        } catch (gm) {
          var am;
          const mm = null !== (am = cm(gm)) && void 0 !== am ? am : "missing";
          return this.waits(xm) && this.place(xm, mm), mm
        }
        var Xm, nm;
        if (this.waits(xm)) {
          this.dropped.files.delete(xm.url), this.missing.files.delete(xm.url);
          for (const mm of Array.from(xm.takers.keys())) mm(Qm)
        }
        return "came"
      }
    };
    var bm = Qm(42361),
      Vm = Qm(42369),
      Dm = Qm(41938);
    const um = 395,
      Pm = 2147483648,
      tm = new Uint8Array(0);
    class Jm extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class Am extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class Zm {
      constructor(mm, xm, Qm) {
        var am, Om, nm, gm, Ym, cm, Km, ym, em;
        let Vm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = mm, this.onFailure = Qm, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.broken = new Set, this.RK = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.coreRefused = new Set, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.late = void 0, this.onLateFile = void 0, this.coreRests = void 0, this.onHeld = void 0, this.firstHeld = null, this.lateWaits = new Map, this.playing = !0, this.stopped = !1, this.notDownloaded = new Map, this.refreshes = 0, this.nextSeq = 1;
        const Dm = null !== (am = Vm.pace) && void 0 !== am ? am : Xm.c,
          um = null !== (Om = Vm.fetchFile) && void 0 !== Om ? Om : mm => (0, bm.k)(mm);
        this.fetchFile = mm => Dm((() => um(mm))), this.build = (mm, Qm) => Dm((() => xm(mm, Qm))), this.onWritten = null !== (nm = Vm.onWritten) && void 0 !== nm ? nm : null, this.onTaken = null !== (gm = Vm.onTaken) && void 0 !== gm ? gm : null, this.onPackFileFailed = null !== (Ym = Vm.onPackFileFailed) && void 0 !== Ym ? Ym : null, this.late = null !== (cm = Vm.late) && void 0 !== cm ? cm : Fm, this.onLateFile = null !== (Km = Vm.onLateFile) && void 0 !== Km ? Km : null, this.coreRests = null !== (ym = Vm.coreRests) && void 0 !== ym && ym, this.onHeld = null !== (em = Vm.onHeld) && void 0 !== em ? em : null, this.startupLeft = new Set(mm.startup);
        for (const Xm of mm.startup) this.request(Xm)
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
      drawnUrl(mm) {
        return this.drawn.get(mm)
      }
      request(mm) {
        var xm;
        const Qm = this.pending.get(mm);
        if (!0 === (null === Qm || void 0 === Qm ? void 0 : Qm.ask) || !0 === (null === (xm = this.lateWaits.get(mm)) || void 0 === xm ? void 0 : xm.lateOnly)) return;
        const am = this.yy(mm, !0);
        am.recheck = void 0 !== Qm;
        const Xm = this.drawn.get(mm);
        if (void 0 !== Xm) return am.held = !0, am.recheck = !0, void this.fetch(mm, am, Xm);
        this.fetchWanted(mm, am)
      }
      async refresh() {
        const mm = ++this.refreshes,
          xm = new Set;
        for (const Om of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const mm of Om) 0 === (mm & bm.h) && xm.add(mm);
        const Qm = [...xm];
        let am;
        try {
          am = await Promise.all(Qm.map((mm => this.wanted(mm))))
        } catch {
          return null
        }
        if (mm !== this.refreshes) return null;
        const Xm = {
          resent: 0,
          refetched: 0,
          delivered: Qm.filter((mm => this.drawn.has(mm))).length
        };
        return Qm.forEach(((mm, xm) => {
          const {
            url: Qm,
            inPlaceOf: Om
          } = am[xm], nm = this.pending.get(mm);
          if (void 0 !== nm) {
            if (nm.held || void 0 === nm.url) return void(nm.recheck = !0);
            if (nm.url === Qm) return;
            Xm.refetched++;
            const xm = this.yy(mm, nm.ask);
            return xm.recheck = nm.recheck, void this.fetch(mm, xm, Qm, Om)
          }
          const gm = this.written.get(mm);
          void 0 === gm ? this.drawn.get(mm) !== (null !== Qm && void 0 !== Qm ? Qm : void 0) && (Xm.resent++, this.fetch(mm, this.yy(mm, !1), Qm, Om)) : gm.url !== (null !== Qm && void 0 !== Qm ? Qm : "") && (gm.attempt.recheck = !0)
        })), Xm
      }
      taken(mm, xm) {
        const Qm = new Set,
          am = new Set;
        for (const Xm of Array.from(xm)) 0 === (Xm & Pm) ? Qm.add(Xm) : am.add((Xm & ~Pm) >>> 0);
        for (const [Xm, Om] of this.written) Om.seq > mm || (this.written.delete(Xm), Qm.has(Om.seq) ? this.refusedFile(Xm, Om) : this.takenFile(Xm, Om, !Om.empty && !am.has(Om.seq)))
      }
      takenFile(mm, xm, Qm) {
        const {
          attempt: am
        } = xm;
        if (Qm) {
          var Xm, Om;
          if (this.drawn.set(mm, xm.url), this.undrawn.delete(mm), this.notDownloaded.delete(mm), this.forgetLate(mm), xm.failed) this.broken.add(mm);
          else this.broken.delete(mm), (null === (Om = this.firstHeld) || void 0 === Om ? void 0 : Om.file) !== mm || this.firstHeld.url !== om(xm.url) || this.firstHeld.came || this.tellHeld({
            ...this.firstHeld,
            came: !0
          });
          am.held || this.coreRefused.delete(mm), void 0 !== am.inPlaceOf ? this.refusedPack.set(mm, am.inPlaceOf) : am.held || this.refusedPack.delete(mm), null === (Xm = this.onTaken) || void 0 === Xm || Xm.call(this, mm, !0);
          const Qm = this.pending.get(mm);
          if (!0 === (null === Qm || void 0 === Qm ? void 0 : Qm.held) && Qm.url !== xm.url) {
            const Qm = this.yy(mm, !0);
            Qm.held = !0, Qm.recheck = !0, this.fetch(mm, Qm, xm.url)
          }
        } else {
          var nm;
          this.drawn.has(mm) || this.undrawn.add(mm), null === (nm = this.onTaken) || void 0 === nm || nm.call(this, mm, !1)
        }
        am.recheck && this.resendIfChanged(mm)
      }
      refusedFile(mm, xm) {
        var Qm, am;
        if (null === (Qm = this.onTaken) || void 0 === Qm || Qm.call(this, mm, !1), this.refusedPack.set(mm, xm.url), this.coreRefused.add(mm), this.notDownloaded.delete(mm), this.pending.has(mm)) return void(null === (am = this.onPackFileFailed) || void 0 === am || am.call(this, mm, km(xm.url)));
        const Xm = this.yy(mm, xm.attempt.ask);
        Xm.recheck = xm.attempt.recheck, this.afterRefusal(mm, Xm, xm.url)
      }
      async afterRefusal(mm, xm, Qm) {
        var am;
        let Xm;
        try {
          Xm = await this.wanted(mm)
        } catch (Om) {
          return void(this.pending.get(mm) === xm && this.giveUp(mm, xm, Qm, Om))
        }
        this.pending.get(mm) === xm && (Xm.inPlaceOf !== Qm ? xm.ask || (null !== (am = Xm.url) && void 0 !== am ? am : void 0) !== this.drawn.get(mm) ? this.fetch(mm, xm, Xm.url, Xm.inPlaceOf) : this.pending.delete(mm) : this.fallBack(mm, xm, Qm, km(Qm)))
      }
      yy(mm, xm) {
        const Qm = {
          url: void 0,
          ask: xm,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(mm, Qm);
        for (let am = this.ready.length - 1; am >= 0; am--) this.ready[am].file === mm && this.ready.splice(am, 1);
        return Qm
      }
      async wanted(mm) {
        const xm = await this.files.url(mm);
        return null !== xm && this.refusedPack.get(mm) === xm ? {
          url: await this.files.shippedUrl(mm),
          inPlaceOf: xm
        } : {
          url: xm,
          inPlaceOf: void 0
        }
      }
      fetchWanted(mm, xm) {
        const Qm = this.files.url(mm);
        Qm instanceof Promise ? Qm.then((Qm => {
          this.fetchFound(mm, xm, Qm)
        }), (Qm => {
          this.pending.get(mm) === xm && this.giveUp(mm, xm, "", Qm)
        })) : this.fetchFound(mm, xm, Qm)
      }
      fetchFound(mm, xm, Qm) {
        null !== Qm && this.refusedPack.get(mm) === Qm ? Promise.resolve(this.files.shippedUrl(mm)).then((am => {
          this.fetch(mm, xm, am, Qm)
        }), (am => {
          this.pending.get(mm) === xm && this.giveUp(mm, xm, Qm, am)
        })) : this.fetch(mm, xm, Qm)
      }
      fetch(mm, xm, Qm, am) {
        this.pending.get(mm) === xm && (xm.url = Qm, xm.inPlaceOf = am, null !== Qm ? this.load(mm, xm, Qm) : this.buildFile(mm, xm, "", tm))
      }
      load(mm, xm, Qm) {
        const am = this.RK.get(mm);
        (null === am || void 0 === am ? void 0 : am.url) !== Qm ? this.fetchFile(Qm).then((am => {
          this.pending.get(mm) === xm && (this.keep(mm, Qm, am), this.buildFile(mm, xm, Qm, am))
        }), (am => {
          this.pending.get(mm) === xm && this.fallBack(mm, xm, Qm, am)
        })) : this.buildFile(mm, xm, Qm, am.glb)
      }
      buildFile(mm, xm, Qm, am) {
        let Xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Om = am.byteLength > 0 && (0, bm.m)(Qm) ? (mm | bm.e) >>> 0 : mm;
        this.queueRecord(mm, xm, Qm, am, this.build(Om, am), Xm)
      }
      queueRecord(mm, xm, Qm, Xm, Om, nm) {
        Om.then((Om => {
          if (this.pending.get(mm) !== xm) return;
          if (am.C + (0, am.He)(Om.byteLength) > am.Oc) return void this.ringRefused(mm, xm, Qm, new Jm(`${om(Qm)}'s record is ${Om.byteLength-Vm.b} bytes, past the cmd ring's ${am.Oc}`), nm);
          const gm = {
            file: mm,
            url: Qm,
            payload: Om,
            glb: Xm,
            attempt: xm
          };
          nm ? this.ready.unshift(gm) : this.ready.push(gm)
        }))
      }
      async fallBack(mm, xm, Qm, am) {
        var Xm;
        let Om = null,
          nm = am;
        try {
          Om = await this.files.shippedUrl(mm)
        } catch (gm) {
          nm = gm
        }
        this.pending.get(mm) === xm && (null !== Om && Om !== Qm ? (null === (Xm = this.onPackFileFailed) || void 0 === Xm || Xm.call(this, mm, am), xm.ask || this.drawn.get(mm) !== Om ? (xm.url = Om, xm.inPlaceOf = Qm, this.load(mm, xm, Om)) : this.pending.delete(mm)) : this.giveUp(mm, xm, Qm, nm))
      }
      ringRefused(mm, xm, Qm, am) {
        let Xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, bm.m)(Qm) ? this.fallBack(mm, xm, Qm, am): this.giveUp(mm, xm, Qm, am, Xm)
      }
      giveUp(mm, xm, Qm, am) {
        let Xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.onFailure({
            file: mm,
            url: om(Qm),
            error: am,
            startup: this.startupLeft.has(mm)
          }), !xm.ask && this.drawn.has(mm)) return void this.pending.delete(mm);
        const Om = cm(am);
        if (null !== Om) {
          var nm;
          const gm = null !== (nm = this.notDownloaded.get(mm)) && void 0 !== nm ? nm : 0,
            Ym = "missing" === Om || gm >= 8 || this.coreRefused.has(mm) && !this.drawn.has(mm);
          return this.waitLate(mm, {
            url: Qm,
            kind: Om,
            lateOnly: Ym,
            inPlaceOf: xm.inPlaceOf
          }), Ym && null === this.firstHeld && !this.stopped && this.tellHeld({
            file: mm,
            url: om(Qm),
            kind: Om,
            came: !1
          }), gm >= 8 ? (this.pending.delete(mm), void(xm.recheck && this.resendIfChanged(mm))) : (this.notDownloaded.set(mm, gm + 1), void this.queueRecord(mm, xm, Qm, tm, Promise.resolve((0, Vm.j)(mm, (0, Dm.d)(am))), Xm))
        }
        this.buildFile(mm, xm, Qm, tm, Xm)
      }
      waitLate(mm, xm) {
        const Qm = this.lateWaits.get(mm);
        if (void 0 !== Qm && Qm.url !== xm.url && this.forgetLate(mm), this.stopped) return;
        const am = (null === Qm || void 0 === Qm ? void 0 : Qm.url) === xm.url ? Qm.taker : Qm => {
          this.lateCame(mm, xm.url, Qm)
        };
        this.lateWaits.set(mm, {
          ...xm,
          taker: am
        }), this.playing && this.late.wait(xm.url, xm.kind, this.takesTurns(xm), am)
      }
      setPlaying(mm) {
        if (mm !== this.playing) {
          this.playing = mm;
          for (const xm of this.lateWaits.values()) mm ? this.late.wait(xm.url, xm.kind, this.takesTurns(xm), xm.taker) : this.late.cancel(xm.url, xm.taker);
          mm && this.lateWaits.size > 0 && this.late.wake()
        }
      }
      takesTurns(mm) {
        return mm.lateOnly || this.coreRests
      }
      tellHeld(mm) {
        var xm;
        this.firstHeld = mm, null === (xm = this.onHeld) || void 0 === xm || xm.call(this, mm)
      }
      forgetLate(mm) {
        const xm = this.lateWaits.get(mm);
        this.lateWaits.delete(mm), void 0 !== xm && this.late.cancel(xm.url, xm.taker)
      }
      lateCame(mm, xm, Qm) {
        var am, Xm;
        const Om = this.pending.get(mm),
          nm = this.lateWaits.get(mm),
          gm = void 0 !== nm && this.takesTurns(nm);
        this.forgetLate(mm);
        const Ym = this.drawn.get(mm) === xm,
          cm = this.written.get(mm);
        if ((null === cm || void 0 === cm ? void 0 : cm.url) === xm && !cm.empty || void 0 !== Om && Om.url !== xm || Ym && !gm) return;
        this.keep(mm, xm, Qm);
        const Km = this.yy(mm, null !== (am = null === Om || void 0 === Om ? void 0 : Om.ask) && void 0 !== am ? am : gm);
        Km.url = xm, Km.held = Ym, Km.inPlaceOf = null === nm || void 0 === nm ? void 0 : nm.inPlaceOf, Km.recheck = !0, this.buildFile(mm, Km, xm, Qm), null === (Xm = this.onLateFile) || void 0 === Xm || Xm.call(this)
      }
      stop() {
        this.stopped = !0;
        for (const mm of Array.from(this.lateWaits.keys())) this.forgetLate(mm)
      }
      keep(mm, xm, Qm) {
        var am, Xm;
        this.keptTotal += Qm.byteLength - (null !== (am = null === (Xm = this.RK.get(mm)) || void 0 === Xm ? void 0 : Xm.glb.byteLength) && void 0 !== am ? am : 0), this.RK.set(mm, {
          url: xm,
          glb: Qm
        })
      }
      async resendIfChanged(mm) {
        var xm;
        if (0 !== (mm & bm.h)) return;
        let Qm;
        try {
          Qm = await this.wanted(mm)
        } catch {
          return
        }(null !== (xm = Qm.url) && void 0 !== xm ? xm : void 0) === this.drawn.get(mm) || this.pending.has(mm) || this.written.has(mm) || this.fetch(mm, this.yy(mm, !1), Qm.url, Qm.inPlaceOf)
      }
      drain(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === mm) return;
        let Qm = 0,
          am = 0;
        for (; am < this.ready.length && Qm < 262144;) {
          const nm = this.ready[am];
          if (this.written.has(nm.file)) {
            am++;
            continue
          }
          const gm = this.nextSeq;
          new DataView(nm.payload.buffer, nm.payload.byteOffset, nm.payload.byteLength).setUint32(Vm.c, gm, !0);
          const Ym = nm.attempt.held && nm.glb.byteLength > 0 && this.drawn.get(nm.file) === nm.url;
          if (mm(um, Ym ? 1 : 0, nm.payload)) {
            if (this.nextSeq = gm >= Pm - 1 ? 1 : gm + 1, this.ready.splice(am, 1), Qm += nm.payload.byteLength, this.pending.delete(nm.file), this.startupLeft.delete(nm.file), this.written.set(nm.file, {
                seq: gm,
                url: nm.url,
                empty: 0 === nm.glb.byteLength,
                failed: (0, Vm.f)(nm.payload),
                attempt: nm.attempt
              }), nm.glb.byteLength > 0) try {
              var Xm;
              null === (Xm = this.onWritten) || void 0 === Xm || Xm.call(this, nm.file, nm.glb)
            } catch (Om) {
              console.warn("ModelFeed: reading the file's images failed", Om)
            }
          } else {
            if (null === xm || 0 === nm.glb.byteLength || xm(nm.payload.byteLength)) return;
            this.ready.splice(am, 1);
            const mm = new Jm(`${om(nm.url)}'s record is ${nm.payload.byteLength-Vm.b} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(nm.file, nm.attempt, nm.url, mm, !0)
          }
        }
      }
    }

    function km(mm) {
      return new Am(`presentation refused ${om(mm)}`)
    }

    function om(mm) {
      return mm.startsWith("data:") ? `${mm.slice(0,Math.min(Math.max(mm.indexOf(","),5),64))},...` : mm
    }
  },
  42361: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm,
      h: () => Om,
      k: () => Km,
      m: () => gm,
      q: () => cm,
      s: () => Ym
    });
    var am = Qm(4176),
      Xm = Qm(6875);
    const Om = 2147483648,
      nm = 1073741824;

    function gm(mm) {
      return mm.startsWith("data:")
    }

    function Ym(mm) {
      let {
        onTableFailed: xm,
        packUrl: Qm
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      cm().catch((mm => {
        null === xm || void 0 === xm || xm(mm)
      }));
      const am = async xm => (await cm()).fileUrl((xm & ~Om) >>> 0, mm);
      return {
        startup: [],
        url: async mm => {
          if (Qm && 0 === (mm & Om)) {
            const xm = await cm(),
              am = xm.filePackName(mm),
              Xm = null === am || "lifeform" === xm.fileSource(mm) ? null : Qm(am);
            if (null !== Xm) return Xm
          }
          return am(mm)
        },
        shippedUrl: am
      }
    }

    function cm() {
      return Qm.e(60).then((() => Qm(45712)))
    }
    async function Km(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return mm.startsWith("data:") ? (0, Xm.b)(mm.slice(mm.indexOf(",") + 1), xm) : (0, am.C)(mm, {
        spare: xm
      })
    }
  },
  42369: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => cm,
      c: () => Km,
      f: () => Vm,
      g: () => Dm,
      j: () => Fm,
      n: () => em,
      r: () => bm
    });
    const am = 826427981,
      Xm = 0,
      Om = 1,
      nm = 2,
      gm = 44,
      Ym = 58,
      cm = 8,
      Km = 4;

    function ym(mm, xm, Qm) {
      const Xm = (new TextEncoder).encode(Qm),
        Om = cm + 4 * (xm.length + 2),
        nm = new Uint8Array(Om + (Xm.byteLength + 3 & -4)),
        gm = new DataView(nm.buffer);
      return gm.setUint32(0, mm, !0), gm.setUint32(cm, am, !0), xm.forEach(((mm, xm) => {
        gm.setUint32(cm + 4 * (xm + 1), mm, !0)
      })), gm.setUint32(Om - 4, Xm.byteLength, !0), nm.set(Xm, Om), nm
    }

    function em(mm, xm) {
      return ym(mm, [nm], xm)
    }

    function Fm(mm, xm) {
      return ym(mm, [Om, Ym], xm)
    }

    function bm(mm, xm) {
      return ym(mm, [Om, gm], xm)
    }

    function Vm(mm) {
      const xm = cm;
      if (mm.byteLength < xm + 8) return !1;
      const Qm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
      return Qm.getUint32(xm, !0) === am && Qm.getUint32(xm + 4, !0) !== Xm
    }

    function Dm(mm) {
      const xm = cm;
      if (mm.byteLength < xm + 12) return !1;
      const Qm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
      return Qm.getUint32(xm, !0) === am && Qm.getUint32(xm + 4, !0) === Om && Qm.getUint32(xm + 8, !0) === gm
    }
  },
  42145: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm,
      h: () => Km,
      j: () => nm,
      l: () => Ym
    });
    var am = Qm(41938);
    class Xm extends Error {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${mm}: the module trapped${Qm?" in an earlier call":""}: ${String(xm)}`, {
          cause: xm
        }), this.site = mm, this.trap = xm, this.earlier = Qm, this.name = "ModuleTrapError", xm instanceof Error && void 0 !== xm.stack && (this.stack = `${this.name}: ${this.message}\n${xm.stack}`)
      }
    }
    const Om = new WeakMap;

    function nm(mm) {
      return Om.has(mm)
    }

    function gm(mm, xm) {
      Om.has(mm) || Om.set(mm, xm)
    }

    function Ym(mm, xm) {
      return !!(0, am.c)(xm) && (gm(mm, xm), !0)
    }
    const cm = [
      ["error", mm => mm.error],
      ["unhandledrejection", mm => mm.reason]
    ];

    function Km(mm, xm, Qm) {
      let nm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return Om.has(mm) ? Promise.reject(new Xm(xm, Om.get(mm), !0)) : new Promise(((Om, Ym) => {
        const Km = Qm => {
            gm(mm, Qm), Fm(), Ym(new Xm(xm, Qm))
          },
          ym = mm => {
            mm instanceof WebAssembly.RuntimeError ? Km(mm) : (Fm(), Ym(mm))
          },
          em = cm.map((mm => {
            let [xm, Qm] = mm;
            return [xm, mm => {
              const xm = Qm(mm);
              (0, am.c)(xm) && Km(xm)
            }]
          })),
          Fm = () => {
            for (const [mm, xm] of em) null === nm || void 0 === nm || nm.removeEventListener(mm, xm)
          };
        for (const [mm, xm] of em) null === nm || void 0 === nm || nm.addEventListener(mm, xm);
        let bm;
        try {
          bm = Qm()
        } catch (Vm) {
          return void ym(Vm)
        }
        bm.then((mm => {
          Fm(), Om(mm)
        }), ym)
      }))
    }
  },
  42251: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => lm,
      C: () => km,
      E: () => Am,
      F: () => Zm,
      J: () => Rm,
      L: () => ax,
      N: () => Qx,
      R: () => Xx,
      U: () => Um,
      V: () => pm,
      W: () => hm,
      b: () => Im,
      e: () => Em,
      h: () => Hm,
      k: () => zm,
      o: () => jm,
      r: () => Wm,
      t: () => qm,
      x: () => Mm
    });
    var am = Qm(896),
      Xm = Qm(8532),
      Om = Qm(42254),
      nm = Qm(42260);
    const gm = 1,
      Ym = 18,
      cm = 19,
      Km = 20,
      ym = 21,
      em = 22,
      Fm = 25,
      bm = 23,
      Vm = 24,
      Dm = {
        [gm]: "link",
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
        [Ym]: "retry linked",
        [cm]: "fallback linked",
        [Km]: "fallback failed",
        [ym]: "link stalled",
        [em]: "link left pending",
        [bm]: "moved to general",
        [Vm]: "moved to unlit",
        [Fm]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function um(mm, xm, Qm) {
      return mm === Ym ? "program retry" : mm === gm ? "program link" : mm === ym ? "program link stall" : mm === em ? "program link pending" : mm === Fm ? "program preview link pending" : mm === cm || mm === Km || mm === bm || mm === Vm ? `program ${xm} ${Qm}` : "program"
    }
    const Pm = 6,
      tm = 7,
      Jm = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [Pm]: "meshes pack retry recovered",
        [tm]: "meshes pack retry failed"
      };

    function Am(mm, xm) {
      return mm !== Xm.I.RenderInternal ? null : xm === Pm ? "recovered" : xm === tm ? "failed" : null
    }

    function Zm(mm, xm) {
      return void 0 !== mm && null !== xm && mm.includes("model code") ? `${xm} pack: ${mm}` : mm
    }

    function km(mm) {
      return "recovered" === mm ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const om = {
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
      Sm = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      Tm = 13,
      rm = 14,
      dm = 15,
      sm = {
        [Tm]: "underwater twins path",
        [dm]: "underwater twins built"
      };

    function Gm(mm) {
      return mm >>> 8 & 15
    }

    function fm(mm) {
      var xm;
      return null !== (xm = am.rc[mm - 1]) && void 0 !== xm ? xm : null
    }

    function hm(mm, xm) {
      if (mm !== Xm.I.RenderSerialLinks || (255 & xm) !== Tm) return null;
      const Qm = Gm(xm);
      if (0 === Qm) return "twins_on";
      const am = fm(Qm);
      return null === am ? null : `twins_off_${am}`
    }

    function Um(mm) {
      var xm;
      const Qm = null === (xm = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== mm && void 0 !== mm ? mm : "")) || void 0 === xm ? void 0 : xm[1];
      return null !== Qm && void 0 !== Qm ? Qm : null
    }
    const Nm = {
        11: "none read after view",
        12: "some read after view"
      },
      wm = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...Nm,
        ...sm,
        [rm]: "underwater twins tripped",
        18: "underwater waterline off slow build",
        19: "underwater waterline off slow read",
        20: "underwater waterline off early status",
        21: "underwater waterline off link stalled",
        22: "underwater waterline off program failed"
      },
      Im = 16,
      Em = 17,
      Bm = 5;

    function pm(mm, xm, Qm) {
      return mm === Xm.I.RenderSerialLinks && (xm & (1 << Bm) - 1) === Qm ? xm >>> Bm : null
    }

    function lm(mm, xm) {
      return mm === Xm.I.RenderSerialLinks && (255 & xm) === rm
    }

    function Mm(mm, xm) {
      return mm === Xm.I.RenderSerialLinks && (void 0 !== sm[255 & xm] || null !== pm(mm, xm, Im) || null !== pm(mm, xm, Em))
    }
    const im = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function Wm(mm, xm) {
      return mm === Xm.I.RenderSerialLinks && void 0 !== Nm[xm]
    }

    function jm(mm, xm) {
      return mm === Xm.I.RenderInternal && (xm >>> 8 & 255) === em
    }

    function qm(mm, xm) {
      return mm === Xm.I.RenderInternal && (xm >>> 8 & 255) === Fm
    }

    function zm(mm, xm) {
      return mm === Xm.I.RenderSerialLinks && void 0 !== im[15 & xm]
    }
    const Lm = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function Cm(mm, xm) {
      var Qm;
      return null !== (Qm = mm[xm]) && void 0 !== Qm ? Qm : (0, nm.e)(xm)
    }

    function Rm() {
      return (0, nm.e)((0, Om.b)())
    }

    function Hm(mm, xm) {
      switch (mm) {
        case Xm.I.RenderSceneRowNotDrawn:
          return {
            words: ` ${Cm(om,xm)}`, instance: String(xm), group: String(mm)
          };
        case Xm.I.RenderChunkMeshNotDrawn: {
          const Qm = 0 === (128 & xm) ? "" : " shortage",
            am = xm >>> 8;
          return {
            words: ` ${Cm(Sm,127&xm)}${Qm}${0===am?"":` kind ${(0,nm.e)(am)}`}`,
            instance: String(xm),
            group: String(mm)
          }
        }
        case Xm.I.RenderInternal: {
          const Qm = Cm(Jm, 255 & xm),
            am = xm >>> 8 & 255;
          if (0 === am) {
            const am = Am(mm, xm);
            return null !== am ? {
              words: ` ${Qm}`,
              instance: String(xm),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: am
              }
            } : {
              words: ` ${Qm}`,
              instance: String(xm),
              group: String(mm)
            }
          }
          const Xm = Cm(Dm, am),
            Om = xm >>> 16;
          return {
            words: ` ${Qm} ${Xm} program ${(0,nm.e)(Om)}`,
            instance: `${Qm} ${Xm} ${Om}`,
            group: um(am, Xm, Qm),
            gpuDetails: {
              programFailure: Xm,
              program: String(Om)
            }
          }
        }
        case Xm.I.RenderSerialLinks: {
          if (zm(mm, xm)) {
            const mm = function(mm) {
              const xm = (xm, Qm) => (0, nm.e)(mm >>> xm & (1 << Qm) - 1),
                Qm = mm >>> 30 & 1 ? " restored" : "";
              return `link census ${im[15&mm]} linked ${xm(22,8)} failed ${xm(4,6)} retried ${xm(10,6)} fallback ${xm(16,6)}${Qm}`
            }(xm);
            return {
              words: ` ${mm}`,
              instance: String(15 & xm),
              group: "link census",
              gpuDetails: {
                linkCensus: mm
              }
            }
          }
          const Qm = 255 & xm;
          if (Qm === rm || void 0 !== sm[Qm]) {
            const Xm = Cm(wm, Qm),
              Om = Qm === rm ? function(mm) {
                var xm;
                const Qm = Gm(mm),
                  Xm = {
                    twinsTrip: null !== (xm = fm(Qm)) && void 0 !== xm ? xm : String(Qm)
                  },
                  Om = am.qc[(mm >>> 12 & 15) - 1];
                return void 0 !== Om && (Xm.twinsCall = Om, Xm.twinsCallMs = String(mm >>> 16)), Xm
              }(xm) : void 0;
            return {
              words: ` ${Xm}`,
              instance: String(Qm),
              group: String(mm),
              gpuDetails: {
                serialLinks: Xm,
                ...Om
              },
              countContext: Om
            }
          }
          const Xm = pm(mm, xm, Im),
            Om = pm(mm, xm, Em),
            gm = null !== Xm ? `underwater twins ready ${Xm} ms after view` : null !== Om ? `underwater twins slowest step ${Om} ms` : Cm(wm, xm);
          return {
            words: ` ${gm}`,
            instance: String(xm),
            group: String(mm),
            gpuDetails: {
              serialLinks: gm
            }
          }
        }
        case Xm.I.RenderGlErrorAfterRestore: {
          const Qm = Cm(Lm, 65535 & xm),
            am = xm >>> 16,
            Xm = 65535 !== am;
          return {
            words: ` ${Qm}${Xm?` program ${(0,nm.e)(am)}`:""}`,
            instance: String(xm),
            group: String(mm),
            gpuDetails: Xm ? {
              glError: Qm,
              program: String(am)
            } : {
              glError: Qm
            }
          }
        }
        default:
          return null
      }
    }
    const mx = 2,
      xx = new Map;

    function Qx(mm) {
      let {
        group: xm,
        instance: Qm
      } = mm, am = xx.get(xm);
      return void 0 === am && (am = [], xx.set(xm, am)), !am.includes(Qm) && (am.length >= mx || (am.push(Qm), !1))
    }

    function ax() {
      return xx.size > 0
    }

    function Xx() {
      xx.clear()
    }
  },
  42334: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Tm,
      d: () => Um
    });
    var am = Qm(6531),
      Xm = Qm(6538),
      Om = Qm(2365),
      nm = Qm(23),
      gm = Qm(7347),
      Ym = Qm(6444),
      cm = Qm(941),
      Km = Qm(32),
      ym = (Qm(6485), Qm(6502));
    const em = "lowFullModelDraw";

    function Fm() {
      const mm = (0, cm.y)(),
        xm = null === mm ? void 0 : function(mm) {
          return "adreno_6" === mm ? (0, ym.f)() ? .1 : 1 : "adreno_7" === mm ? .1 : void 0
        }(mm);
      return void 0 !== xm && function() {
        const mm = Km.f.getItem(em);
        if ("number" === typeof mm && mm >= 0 && mm < 1) return mm;
        const xm = Math.random();
        return Km.f.setItem(em, xm), xm
      }() >= xm
    }
    var bm = Qm(8532),
      Vm = Qm(42338),
      Dm = Qm(42342),
      um = Qm(11078);

    function Pm(mm, xm) {
      const Qm = Dm.o[xm.policy];
      if (void 0 !== xm.builtIn) return mm.setShaderPackPreset((0, am.h)(xm.builtIn, xm.plantless), Qm);
      const Xm = (0, um.b)(xm.variants);
      return mm.setShaderPack(Xm.variantFlags, Xm.hooks, Xm.moduleCodes, (0, Dm.D)(xm.layers), Qm, xm.keepCircleShadows)
    }
    var tm = Qm(42346);
    const Jm = 0,
      Am = 1,
      Zm = 2,
      km = 3,
      om = 4,
      Sm = "shaderPack:failedToCompile";
    class Tm extends Error {
      constructor(mm) {
        super(`the shader pack can't run in this game: ${mm}`), this.messageKey = mm, this.name = "ShaderPackJoinError"
      }
    }
    let rm = !1;
    const dm = "strict";

    function sm(mm) {
      var xm;
      return null !== (xm = mm.harnessPolicy) && void 0 !== xm ? xm : dm
    }
    class Gm {
      constructor(mm) {
        this.deps = mm, this.pagePack = void 0, this.loaded = null, this.policy = dm, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = mm.load().catch((xm => (mm.warn("the shader pack could not load: the game draws without it", xm), {
          status: "none"
        }))).then((async mm => (this.loaded = mm, "active" === mm.status && (this.handOverToPreviews(mm.pack, sm(mm)), this.policy = await this.homePolicy(mm), this.handOver()), mm)))
      }
      async join(mm) {
        this.leave();
        const xm = this.game,
          [Qm, Om] = await Promise.all([this.pagePack, this.policyOf(mm)]);
        if (xm !== this.game || "none" === Qm.status || rm) return null;
        const nm = "active" === Qm.status ? (0, am.v)(Qm.pack, Om) : (0, Xm.p)(Qm.variants, Om);
        if (nm && "active" === Qm.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (nm) {
          const mm = this.cantRun(Qm, Om);
          if (null !== mm) return mm
        } else if ("blocked" === Qm.status || null === this.packCore()) return null;
        return this.policy = Om, this.handOver(), nm && this.refused ? Sm : (this.joined = !0, this.offInThisGame = !nm, null)
      }
      async joinWithoutGame() {
        this.leave();
        const mm = await this.pagePack;
        if ("active" !== mm.status || rm) return;
        const xm = sm(mm);
        xm !== this.policy && (this.policy = xm, this.handOver())
      }
      async replay(mm) {
        var xm;
        const Qm = this.join(mm);
        this.replayGame = this.game;
        const am = await Qm;
        null === am ? (await (null === (xm = this.deps.looks) || void 0 === xm ? void 0 : xm.ensure(this.joinedGlLook()).catch((mm => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", mm)
        }))), this.playable()) : this.deps.failInGame(am, !1)
      }
      cantRun(mm, xm) {
        const {
          noWebGpu: Qm
        } = this.deps, am = this.packCore();
        if ("blocked" === mm.status) {
          return "shaderPack:failedUnchecked" === mm.messageKey && null === am && Qm.noAdapter ? Qm.messageKey : mm.messageKey
        }
        return this.refused || this.failedPolicies.has(xm) ? Sm : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !rm
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const mm = this.codeInJoinedGame();
        return null === mm ? null : (0, tm.f)(mm, this.policy)
      }
      implInJoinedGame() {
        const mm = this.codeInJoinedGame();
        return null === mm ? null : (0, tm.e)(mm)
      }
      codeInJoinedGame() {
        var mm;
        return this.runsInJoinedGame() && "active" === (null === (mm = this.loaded) || void 0 === mm ? void 0 : mm.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(Sm);
          else {
            null !== this.couldntRun ? this.notify(gm.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [mm, xm] of this.fallbackPolicies) xm.has(this.policy) && this.notifyFallback(mm)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(mm) {
        for (const {
            code: xm,
            detail: Qm
          }
          of mm) {
          if (xm !== bm.I.RenderShaderPackNotRun) continue;
          const mm = 255 & Qm;
          if (null === this.deps.looks || mm === km) switch (mm) {
            case Jm:
              this.refused = !0, this.failed();
              break;
            case Am:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case Zm:
            case om: {
              const xm = mm === om ? "sky" : "model";
              let Qm = this.fallbackPolicies.get(xm);
              Qm || (Qm = new Set, this.fallbackPolicies.set(xm, Qm)), Qm.add(this.policy), this.playing && this.notifyFallback(xm);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (rm) return;
        rm = !0, this.deps.droppedToClassic();
        const {
          looks: mm,
          core: xm,
          previews: Qm
        } = this.deps, am = () => {
          for (const mm of [xm, Qm]) null !== mm && mm.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === mm) return void am();
        (async () => {
          for (let Qm = 1;; Qm++) try {
            return void await mm.ensure("classic")
          } catch (xm) {
            if (3 === Qm) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", xm);
            await (0, Om.d)(2e3)
          }
        })().finally(am)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(Sm) : this.failedWhileJoining = !0)
      }
      fail(mm) {
        const xm = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(mm, xm)
      }
      notifyFallback(mm) {
        this.notified.has(mm) || (this.notified.add(mm), this.notify(gm.e[mm].notice))
      }
      notify(mm, xm) {
        const Qm = this.game;
        this.deps.notify(mm, (() => Qm === this.game && this.joined), xm)
      }
      packCore() {
        const mm = this.loaded;
        return null === this.deps.looks || "active" === (null === mm || void 0 === mm ? void 0 : mm.status) && void 0 !== mm.pack.builtIn ? this.deps.core : null
      }
      handOver() {
        var mm;
        const xm = this.packCore();
        null !== xm && "active" === (null === (mm = this.loaded) || void 0 === mm ? void 0 : mm.status) && (Pm(xm, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(mm, xm) {
        const {
          previews: Qm
        } = this.deps;
        null === Qm || null !== this.deps.looks && void 0 === mm.builtIn || Pm(Qm, {
          ...mm,
          policy: xm
        })
      }
      homePolicy(mm) {
        const xm = this.deps.likelyGame();
        return null !== mm.harnessPolicy || null === xm ? Promise.resolve(sm(mm)) : this.policyOf(xm)
      }
      policyOf(mm) {
        return this.deps.policyOf(mm).catch((mm => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", mm), dm)))
      }
    }
    const fm = "wasmShaderPackNotice";
    let hm = !1;

    function Um(mm, xm, Xm, Om, cm) {
      let Km = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const ym = "compatibility_mode" === (null === cm || void 0 === cm ? void 0 : cm.reason),
        em = ym ? null : mm,
        bm = ym ? null : xm,
        Dm = Promise.all([Promise.resolve().then((() => Qm(6464))), Promise.resolve().then((() => Qm(6511)))]).then((mm => {
          let [{
            noteShaderPackPresetRenderer: xm
          }, {
            noteShaderPackPresetV2Renderer: Qm,
            presetV2RendererOf: am
          }] = mm;
          xm((() => Promise.resolve(null !== em && "webgpu" === (null === cm || void 0 === cm ? void 0 : cm.backend)))), Qm(am(null !== em, cm))
        })).catch((mm => {
          Om("the shader pack preset test could not load", mm)
        }));
      return hm || (hm = !0, nm.k.subscribe(fm, (mm => {
        let {
          translationKey: xm,
          stillCurrent: Qm,
          reasonKey: am
        } = mm;
        Qm() && nm.k.LK("chat", (0, gm.i)(xm, am))
      }))), new Gm({
        load: async () => (await Dm, async function(mm, xm) {
          const {
            shaderPackPage: Xm,
            harnessShaderPackMode: Om
          } = await Qm.e(167).then((() => Qm(42585))), nm = await Xm.load();
          if ("active" !== nm.status) return nm;
          const {
            pack: gm
          } = nm;
          if (void 0 !== gm.builtIn) {
            if (null !== mm) {
              if (rm) return {
                status: "none"
              };
              try {
                await mm.ensure("low")
              } catch (cm) {
                return xm("WebGL2's built-in Low look did not load: the page draws the default's", cm), {
                  status: "none"
                }
              }
            }
            const Qm = (0, am.n)(gm.builtIn) && (null !== mm || Fm());
            return {
              status: "active",
              pack: {
                builtIn: gm.builtIn,
                plantless: Qm
              },
              harnessPolicy: Om()
            }
          }
          const {
            shaderPackTextures: Ym
          } = await Qm.e(168).then((() => Qm(11074)));
          return {
            status: "active",
            pack: {
              variants: gm.variants,
              layers: Ym().layers,
              keepCircleShadows: gm.keepCircleShadows
            },
            harnessPolicy: Om()
          }
        }(Km, Om)),
        policyOf: Nm,
        likelyGame: Vm.i,
        core: em,
        previews: bm,
        noWebGpu: Xm,
        notify: (mm, xm, Qm) => {
          const am = {
            translationKey: mm,
            stillCurrent: xm,
            reasonKey: Qm
          };
          nm.k.LK(fm, am, !0)
        },
        failInGame: (mm, xm) => {
          xm && Promise.all([Qm.e(167), Qm.e(330)]).then((() => Qm(44522))).then((mm => {
            let {
              reportShaderPackFailedInGame: xm
            } = mm;
            xm()
          })).catch((mm => {
            Om("the shader pack's failure could not be reported", mm)
          })), nm.k.LK(gm.c, mm)
        },
        looks: Km,
        droppedToClassic: () => {
          (0, Ym.f)(), Promise.all([Qm.e(167), Qm.e(330)]).then((() => Qm(44522))).then((mm => {
            let {
              reportLowDroppedToClassic: xm
            } = mm;
            xm()
          })).catch((mm => {
            Om("the built-in Low's drop to the default look could not be reported", mm)
          }))
        },
        warn: Om
      })
    }
    async function Nm(mm) {
      var xm;
      const [{
        shaderPackPage: am,
        harnessShaderPackMode: Xm
      }, {
        getShaderPackPolicy: Om
      }] = await Promise.all([Qm.e(167).then((() => Qm(42585))), Qm.e(331).then((() => Qm(54674)))]);
      return await am.load(), null !== (xm = Xm()) && void 0 !== xm ? xm : Om(mm)
    }
  },
  42268: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm,
      f: () => Om
    });
    var am = Qm(8528);
    const Xm = new Map([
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

    function Om(mm) {
      const xm = Xm.get(mm >>> am.Hd.STORE_SHIFT);
      return void 0 === xm ? "unnamed store full" : `${xm} full at ${mm&am.Hd.ROWS}`
    }

    function nm(mm) {
      return "store " + (mm >>> am.Hd.STORE_SHIFT)
    }
  },
  42371: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm,
      e: () => Dm,
      f: () => Ym,
      h: () => cm,
      l: () => Km,
      m: () => em
    });
    var am = Qm(42e3),
      Xm = Qm(42373);
    const Om = "atlas:",
      nm = 3e4;
    class gm extends Error {
      constructor(mm, xm) {
        super(`fetching ${mm} answered HTTP ${xm}`), this.url = mm, this.status = xm, this.name = "TerrainTextureFetchError"
      }
    }

    function Ym(mm) {
      if (!mm.startsWith(Om)) return null;
      const xm = Number(mm.slice(Om.length));
      return Number.isInteger(xm) && xm >= 0 ? xm : null
    }
    async function cm() {
      const mm = await Qm.e(9).then((() => Qm(40004)));
      return {
        atlasSheets: mm.blockAtlasUrls,
        texture: xm => {
          var Qm, am, Om;
          return null !== (Qm = null !== (am = null !== (Om = mm.animatedBlockTextures[xm]) && void 0 !== Om ? Om : mm.rotatedBlockTextures[xm]) && void 0 !== am ? am : Xm.b[xm]) && void 0 !== Qm ? Qm : null
        }
      }
    }
    async function Km(mm) {
      const xm = new AbortController,
        Qm = setTimeout((() => {
          xm.abort(new DOMException(`${mm} took over ${nm} ms`, "TimeoutError"))
        }), nm);
      let am;
      try {
        const Qm = await fetch(mm, {
          signal: xm.signal
        });
        if (!Qm.ok) throw new gm(mm, Qm.status);
        am = await Qm.blob()
      } finally {
        clearTimeout(Qm)
      }
      const Xm = await createImageBitmap(am, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return em(Xm)
      } finally {
        Xm.close()
      }
    }
    const ym = 8192;

    function em(mm) {
      const {
        width: xm,
        height: Qm
      } = mm, Xm = Math.max(1, Math.min(Qm, ym)), Om = (0, am.h)(xm, Xm, {
        willReadFrequently: !0
      });
      if (!Om) throw new Error("no 2D context to read the texture back");
      Om.globalCompositeOperation = "copy";
      const nm = new Uint8Array(xm * Qm * 4);
      for (let am = 0; am < Qm; am += Xm) {
        const gm = Math.min(Xm, Qm - am);
        Om.drawImage(mm, 0, am, xm, gm, 0, 0, xm, gm), nm.set(Om.getImageData(0, 0, xm, gm).data, am * xm * 4)
      }
      return {
        width: xm,
        height: Qm,
        pixels: nm
      }
    }
    async function Fm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Km;
      const am = [],
        Xm = await Promise.all(mm.map((async mm => {
          var Xm, nm;
          const gm = null !== (Xm = null === (nm = xm.decoded) || void 0 === nm ? void 0 : nm.call(xm, mm)) && void 0 !== Xm ? Xm : null,
            cm = null === gm ? function(mm, xm) {
              if (mm.startsWith(Om)) {
                var Qm;
                const am = Ym(mm);
                return null === am ? null : null !== (Qm = xm.atlasSheets[am]) && void 0 !== Qm ? Qm : null
              }
              return xm.texture(mm)
            }(mm, xm) : null,
            Km = null !== gm && void 0 !== gm ? gm : null === cm ? null : Qm(cm);
          if (null === Km) return am.push({
            name: mm,
            url: cm,
            error: new Error(`no URL for terrain texture ${mm}`)
          }), null;
          try {
            const xm = await Km;
            if (xm.pixels.byteLength !== xm.width * xm.height * 4) throw new Error(`decoded ${xm.pixels.byteLength} bytes for ${xm.width}x${xm.height} texels`);
            return {
              name: mm,
              texture: xm
            }
          } catch (ym) {
            return am.push({
              name: mm,
              url: cm,
              error: ym
            }), null
          }
        }))),
        nm = Xm.filter((mm => null !== mm)),
        gm = new Uint32Array(2 * nm.length);
      nm.forEach(((mm, xm) => {
        let {
          texture: Qm
        } = mm;
        gm[2 * xm] = Qm.width, gm[2 * xm + 1] = Qm.height
      }));
      return {
        handOver: {
          names: nm.map((mm => {
            let {
              name: xm
            } = mm;
            return xm
          })),
          textures: nm.map((mm => {
            let {
              texture: xm
            } = mm;
            return xm.pixels
          })),
          sizes: gm
        },
        failures: am
      }
    }
    const bm = [2e3, 1e4, 3e4, 6e4, 12e4];

    function Vm() {}
    class Dm {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bm,
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = mm, this.retryMs = xm, this.keepBelow = Qm, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cm,
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const am = ++this.started,
          Xm = {
            decode: Qm.decode,
            wholeAtlas: Qm.wholeAtlas
          };
        return this.loadAndHandOver(xm, Xm, mm, (() => {
          var mm;
          return am < this.landed || !1 === (null === (mm = Qm.wanted) || void 0 === mm ? void 0 : mm.call(Qm))
        }), {
          onTaken: (mm, Qm) => {
            this.landed = am, this.current = {
              mine: am,
              sources: xm,
              load: Xm,
              RK: mm,
              failed: Qm
            }
          }
        })
      }
      restore(mm) {
        var xm;
        const Qm = this.current;
        if (null === Qm) return Promise.resolve(null);
        if ((null === (xm = this.restoring) || void 0 === xm ? void 0 : xm.mine) === Qm.mine) return this.restoring.done;
        const am = {
          mine: Qm.mine,
          done: this.restoreLanded(Qm, mm).finally((() => {
            this.restoring === am && (this.restoring = null)
          }))
        };
        return this.restoring = am, am.done
      }
      get isRestoring() {
        return null !== this.restoring && this.restoring.mine === this.landed
      }
      async restoreLanded(mm, xm) {
        const Qm = () => this.landed !== mm.mine,
          {
            RK: am
          } = mm;
        if (null !== am) return this.stopped() ? null : this.core.setTerrainTextures(am.names, am.textures, am.sizes);
        let Xm = xm;
        for (let Om = 0;; Om++) {
          const xm = this.retryMs.at(Om),
            am = {
              allOrNothingExcept: void 0 === xm ? void 0 : mm.failed
            },
            nm = await this.loadAndHandOver(mm.sources, mm.load, Xm, Qm, am);
          if (!1 !== nm || void 0 === xm || this.stopped()) return nm;
          if (Xm = Vm, await new Promise((mm => {
              setTimeout(mm, xm)
            })), Qm()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(mm, xm, Qm, am) {
        let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const Om = this.core.terrainTextureNames();
        var nm;
        if (0 === Om.length) return null === (nm = Xm.onTaken) || void 0 === nm || nm.call(Xm, null, new Set), !0;
        let gm, cm;
        try {
          gm = await mm(), cm = await Fm(Om, gm, xm.decode)
        } catch (Dm) {
          return am() ? null : (Qm({
            name: null,
            url: null,
            error: Dm
          }), !1)
        }
        if (am() || this.stopped()) return null;
        for (const Ym of cm.failures) Qm(Ym);
        const Km = Xm.allOrNothingExcept;
        if (void 0 !== Km && cm.failures.some((mm => {
            let {
              name: xm
            } = mm;
            return null === xm || !Km.has(xm)
          })) || !0 === xm.wholeAtlas && cm.failures.some((mm => {
            let {
              name: xm
            } = mm;
            return null === xm || null !== Ym(xm)
          }))) return !1;
        const {
          handOver: ym
        } = cm, em = function(mm) {
          return mm.textures.reduce(((mm, xm) => mm + xm.byteLength), 0)
        }(ym) < this.keepBelow, bm = this.core.setTerrainTextures(ym.names, ym.textures, ym.sizes, em ? void 0 : () => {
          !async function(mm, xm) {
            await xm;
            for (const {
                buffer: am
              }
              of mm) {
              const mm = am;
              var Qm;
              if (!mm.detached) null === (Qm = mm.transfer) || void 0 === Qm || Qm.call(mm, 0)
            }
          }(ym.textures, gm.heldUntil)
        });
        if (bm) {
          var Vm;
          const mm = new Set(cm.failures.flatMap((mm => {
            let {
              name: xm
            } = mm;
            return null === xm ? [] : [xm]
          })));
          null === (Vm = Xm.onTaken) || void 0 === Vm || Vm.call(Xm, em ? ym : null, mm)
        }
        return bm
      }
    }
  },
  42389: (mm, xm, Qm) => {
    function am(mm) {
      return "fetch" === mm || "timeout" === mm || "integrity" === mm ? "download" : "browser"
    }
    Qm.d(xm, {
      A: () => cm,
      d: () => Xm,
      f: () => em,
      g: () => Fm,
      j: () => Vm,
      n: () => ym,
      r: () => Km,
      v: () => bm,
      w: () => am
    });
    const Xm = "https://discord.gg/playbloxd",
      Om = {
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
      nm = {
        first: "wasmUnsupported:graphicsLostHelpApp",
        still: "wasmUnsupported:stillBlockedHelpApp"
      },
      gm = {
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
          iphone: Om.iphone,
          chromebook: Om.chromebook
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

    function Ym(mm, xm, Qm) {
      return "noContext" === mm || "openBrowser" === xm ? Om[xm] : "app" === xm ? nm : gm[Qm]["iphone" === xm || "chromebook" === xm ? xm : "closeBrowser"]
    }

    function cm(mm, xm) {
      const Qm = "app" === xm;
      return "download" === mm ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === mm || "noContext" === mm || "graphicsLost" === mm ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${mm}Title`,
        help: "memory" === mm ? "wasmUnsupported:memory" + (Qm ? "HelpApp" : "Help") : Ym(mm, xm, "last").first,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back",
        ..."memory" !== mm && {
          noGraphics: mm
        }
      } : {
        icon: "face-dizzy",
        title: Qm ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Qm ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === mm ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Km(mm, xm) {
      return {
        ...cm(mm, xm),
        help: Ym(mm, xm, "last").still
      }
    }

    function ym(mm, xm, Qm) {
      let {
        stillNone: am,
        keepsTrying: Xm,
        framed: Om
      } = Qm;
      const nm = Ym(mm, xm, Om ? "framed" : "waiting"),
        gm = {
          ...cm(mm, xm),
          help: am ? nm.still : nm.first
        };
      return Xm ? {
        ...gm,
        note: "wasmUnsupported:keepsTrying"
      } : gm
    }

    function em(mm, xm) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: xm ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: mm.code
        },
        discordLink: xm,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function Fm(mm, xm, Qm) {
      const am = xm ? "wasmScreens:glOpenLostHelpApp" : Qm ? "wasmScreens:glOpenLostHelp" : "wasmScreens:glOpenLostHelpNoDiscord";
      return {
        ...em(mm, Qm),
        help: am
      }
    }

    function bm() {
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

    function Vm(mm, xm, Qm) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: Qm ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: mm.reason
        },
        discordLink: null === mm.name,
        confirm: xm ? "general:reconnect" : mm.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  42254: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Ym,
      d: () => cm
    });
    var am = Qm(89),
      Xm = Qm(7530);
    const Om = "webgpuPipeline";

    function nm(mm) {
      return mm.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let gm = null;

    function Ym() {
      if (null === gm) try {
        mm = (0, am.getBrowserName)(), xm = (0, am.getBrowserVersion)(), Qm = (0, am.getOperatingSystem)(), Xm = (0, am.getOperatingSystemVersion)(), gm = `${mm.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===xm?"unknown":nm(xm)}-${Qm}${void 0===Xm?"":`_${nm(Xm)}`}`
      } catch (Om) {
        console.warn("The user agent couldn't be read for its browser code", Om), gm = "unknown"
      }
      var mm, xm, Qm, Xm;
      return gm
    }

    function cm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const xm = `WGPU-${Ym()}`,
        am = (mm, am) => {
          const {
            reason: nm,
            message: gm
          } = am, Ym = String(gm);
          if ((0, Xm.z)(nm, Ym)) return;
          const cm = {
            pipeline: null !== mm && void 0 !== mm ? mm : "",
            reason: String(nm),
            browserMessage: Ym
          };
          Promise.resolve().then((() => Qm(42237))).then((mm => {
            let {
              reportCrash: Qm
            } = mm;
            Qm({
              kind: "coreError",
              code: xm,
              site: Om,
              fatal: !1,
              message: `${cm.pipeline} ${cm.reason}: ${cm.browserMessage}`,
              details: cm,
              error: am
            })
          })).catch((mm => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", mm)
          }))
        },
        nm = mm.createRenderPipelineAsync;
      mm.createRenderPipelineAsync = function(mm) {
        return nm.call(this, mm).catch((xm => {
          throw am(mm.label, xm), xm
        }))
      };
      const gm = mm.createComputePipelineAsync;
      mm.createComputePipelineAsync = function(mm) {
        return gm.call(this, mm).catch((xm => {
          throw am(mm.label, xm), xm
        }))
      }
    }
  },
  8682: (mm, xm, Qm) => {
    Qm.d(xm, {
      C: () => Vm,
      E: () => Om,
      H: () => gm,
      L: () => cm,
      e: () => nm,
      f: () => Xm,
      j: () => ym,
      m: () => em,
      q: () => Dm,
      s: () => Ym,
      t: () => am,
      x: () => Fm,
      y: () => bm
    });
    const am = ["public", "unlisted", "private"],
      Xm = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      Om = 20,
      nm = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      gm = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Ym = ["default", "customSchematic"],
      cm = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Km = ["survival", "peaceful", "creative"],
      ym = ["default", "flat", "twoDimensions", "skyGrid"],
      em = ["dayNight", "fallDamage", "survivalGuns"],
      Fm = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function bm(mm) {
      return Km.includes(mm)
    }

    function Vm(mm) {
      return ym.includes(mm)
    }
    const Dm = ["global", "perLobby", "none"]
  },
  11078: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => dm,
      f: () => sm,
      i: () => Sm,
      j: () => om
    });
    var am = Qm(6538);
    const Xm = 8,
      Om = 3,
      nm = 1,
      gm = 2,
      Ym = 4,
      cm = 8,
      Km = 16,
      ym = 32,
      em = 64,
      Fm = 128,
      bm = 256,
      Vm = 512,
      Dm = 1024,
      um = 2048,
      Pm = 4096,
      tm = 16384,
      Jm = 32768,
      Am = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", am.i, am.h];

    function Zm(mm) {
      if (!mm) return 0;
      const xm = Am.indexOf(mm);
      if (xm <= 0) throw new Error(`"${mm}" is not a shader pack hook function`);
      return xm
    }

    function km(mm) {
      if (0 === mm) return null;
      const xm = Am[mm];
      if (void 0 === xm) throw new Error(`${mm} is not a shader pack hook function id`);
      return xm
    }

    function om(mm) {
      const xm = am.d.length;
      return {
        strict: mm >= xm,
        program: am.d[mm % xm]
      }
    }

    function Sm(mm) {
      return Number(mm.strict) * am.d.length + am.d.indexOf(mm.program)
    }

    function Tm(mm) {
      return "" === mm ? [] : mm.split(" ")
    }

    function rm(mm) {
      if (null === mm) return 0;
      if (mm === am.i) return bm;
      if (mm === am.h) return Vm;
      throw new Error(`"${mm}" is not what bloxdSky calls`)
    }

    function dm(mm) {
      const xm = {
        variantFlags: new Uint16Array(Xm),
        hooks: new Uint8Array(Xm * Om),
        moduleCodes: Array(Xm).fill(""),
        reads: Array(2 * Xm).fill("")
      };
      for (const Qm of mm) {
        const mm = Sm(Qm.key),
          am = (mm, xm) => null === Qm.hooks.surface || Qm.reads.fragment.includes(mm) ? 0 : xm;
        xm.variantFlags[mm] = (Qm.sceneDepth ? nm : 0) | (Qm.movesVertices ? gm : 0) | (Qm.sunShadow ? Ym : 0) | (Qm.airShadow ? cm : 0) | (Qm.discards ? Km : 0) | am("localPosition", ym) | am("enchantSpeed", em) | am("enchantTier", Fm) | rm(Qm.sky) | (Qm.noise ? Dm : 0) | (Qm.stars ? um : 0) | (Qm.fogsLast ? Pm : 0) | (Qm.texel ? tm : 0) | (Qm.skyCells ? Jm : 0), xm.hooks[mm * Om] = Zm(Qm.hooks.vertex), xm.hooks[mm * Om + 1] = Zm(Qm.hooks.surface), xm.hooks[mm * Om + 2] = Zm(Qm.hooks.light), xm.moduleCodes[mm] = Qm.moduleCode, xm.reads[2 * mm] = Qm.reads.vertex.join(" "), xm.reads[2 * mm + 1] = Qm.reads.fragment.join(" ")
      }
      if (mm.some((mm => void 0 !== mm.retryModuleCode))) {
        const Qm = Array(Xm).fill("");
        for (const xm of mm) Qm[Sm(xm.key)] = xm.retryModuleCode ?? "";
        xm.moduleCodes.push(...Qm)
      }
      return xm
    }

    function sm(mm) {
      const {
        hooks: xm,
        moduleCodes: Qm,
        reads: ym
      } = mm;
      return Array.from(mm.variantFlags, ((mm, em) => {
        const Fm = em * Om,
          Am = Qm[Xm + em];
        return {
          key: om(em),
          hooks: {
            vertex: km(xm[Fm]),
            surface: km(xm[Fm + 1]),
            light: km(xm[Fm + 2])
          },
          moduleCode: Qm[em],
          sceneDepth: 0 !== (mm & nm),
          sunShadow: 0 !== (mm & Ym),
          airShadow: 0 !== (mm & cm),
          movesVertices: 0 !== (mm & gm),
          discards: 0 !== (mm & Km),
          sky: 0 !== (mm & bm) ? am.i : 0 !== (mm & Vm) ? am.h : null,
          noise: 0 !== (mm & Dm),
          stars: 0 !== (mm & um),
          fogsLast: 0 !== (mm & Pm),
          texel: 0 !== (mm & tm),
          skyCells: 0 !== (mm & Jm),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Qm[em]),
          reads: {
            vertex: Tm(ym[2 * em]),
            fragment: Tm(ym[2 * em + 1])
          },
          ...Am ? {
            retryModuleCode: Am
          } : {}
        }
      }))
    }
  },
  42342: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => Ym,
      B: () => nm,
      D: () => tm,
      H: () => Dm,
      I: () => um,
      L: () => Pm,
      e: () => Xm,
      i: () => am,
      m: () => Vm,
      n: () => Fm,
      o: () => Jm,
      r: () => Km,
      s: () => ym,
      u: () => Om,
      v: () => cm,
      x: () => gm
    });
    const am = 3,
      Xm = 0,
      Om = 1,
      nm = 2,
      gm = {
        uniform: 3,
        xF: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Ym = 10,
      cm = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Km = {
        texture: 14,
        sampler: 15
      },
      ym = 256,
      em = "BloxdPackInputs",
      Fm = "bloxdPackInputs",
      bm = [{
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
      Vm = 80;

    function Dm() {
      const mm = bm.map((mm => {
          let {
            name: xm,
            type: Qm
          } = mm;
          return `    ${xm}: ${Qm},\n`
        })).join(""),
        xm = `@group(${am})`,
        Qm = Km;
      return `struct ${em} {\n${mm}}\n${xm} @binding(${Xm}) var<uniform> ${Fm}: ${em};\n${xm} @binding(${Qm.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${xm} @binding(${Qm.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function um() {
      const mm = new Uint8Array(ym * ym * 4);
      for (let xm = 0; xm < mm.length; xm++) {
        let Qm = xm ^ xm >>> 16;
        Qm = Math.imul(Qm, 2146121005), Qm ^= Qm >>> 15, Qm = Math.imul(Qm, 2221713035), mm[xm] = (Qm ^ Qm >>> 16) >>> 24
      }
      return mm
    }

    function Pm(mm, xm) {
      const Qm = new DataView(mm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Vm),
        [am, Xm, Om, nm, gm, Ym] = bm;
      Qm.setFloat32(am.offset, xm.seconds, !0), Qm.setUint32(Xm.offset, xm.lit ? 1 : 0, !0);
      for (let cm = 0; cm < 3; cm++) Qm.setInt32(Om.offset + 4 * cm, xm.renderOffset[cm], !0), Qm.setFloat32(nm.offset + 4 * cm, xm.sunDirection[cm], !0), Qm.setFloat32(gm.offset + 4 * cm, xm.eyePosition[cm], !0), Qm.setFloat32(Ym.offset + 4 * cm, xm.shadowDirection[cm], !0)
    }

    function tm(mm) {
      const xm = new Uint32Array(Math.max(1, mm.length));
      return mm.forEach(((mm, Qm) => {
        let {
          id: am,
          rotation: Xm
        } = mm;
        xm[Qm] = 65535 & am | (3 & Xm) << 16
      })), xm
    }
    const Jm = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  42393: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am,
      c: () => Om,
      f: () => Ym,
      h: () => nm,
      l: () => Xm
    });
    const am = /^alloc_failed (\d+) bytes$/;

    function Xm(mm, xm) {
      return Om(mm, xm) ? `trap=alloc_failed ${xm} bytes` : `trap=${mm}`
    }

    function Om(mm, xm) {
      return "unreachable" === mm && xm > 0
    }

    function nm(mm, xm, Qm) {
      const am = function(mm) {
        return mm instanceof WebAssembly.RuntimeError ? /unreachable/i.test(mm.message) ? "unreachable" : /out of bounds/i.test(mm.message) ? "out_of_bounds" : "runtime_error" : (mm instanceof RangeError || mm instanceof Error && "InternalError" === mm.name) && /call stack|recursion/i.test(mm.message) ? "stack_overflow" : "js_error"
      }(mm);
      if ("unreachable" !== am) return {
        kind: am,
        panic: null,
        refusedBytes: 0
      };
      const Xm = xm(),
        Om = Qm();
      return {
        kind: am,
        panic: Om > 0 ? null : Xm,
        refusedBytes: Om
      }
    }
    const gm = 300;

    function Ym(mm) {
      return mm.replace(/\s*\n\s*/g, " / ").slice(0, gm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);