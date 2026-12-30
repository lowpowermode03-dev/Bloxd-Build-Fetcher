export const id = 152;
export const ids = [150, 152];
export const modules = {
  13827: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      d: () => Pm,
      h: () => Dm,
      j: () => Fm,
      l: () => hm,
      m: () => am,
      q: () => bm
    });
    var dm = Um(911),
      xm = Um(8729);

    function Am(mm) {
      return Dm(mm) === dm.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function Dm(mm) {
      return "object" === typeof mm && null !== mm ? mm.code : void 0
    }
    const Bm = new Set([dm.d.failedConnectionArgs.code, dm.d.failedConnectionArgs2.code, dm.d.failedConnectionArgs4.code, dm.d.failedConnectionArgs5.code]);

    function Pm(mm) {
      return "refused" === (null === mm || void 0 === mm ? void 0 : mm.at) && Bm.has(mm.code)
    }
    let Lm = 0;

    function Fm() {
      return Lm++, 1 === Lm ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function hm(mm) {
      var Hm;
      return null !== (Hm = Object.keys(xm.d).find((Hm => xm.d[Hm] === mm))) && void 0 !== Hm ? Hm : null
    }

    function bm(mm) {
      return "notWhitelisted" === mm ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const am = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  42654: (mm, Hm, Um) => {
    function dm(mm) {
      return String(mm).replace(/\d/g, (mm => String.fromCharCode(97 + Number(mm))))
    }
    Um.d(Hm, {
      d: () => dm
    })
  },
  42717: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am,
      h: () => Dm
    });
    var dm = Um(42708);
    const xm = ["boot", "core_ready", "joined"];
    class Am {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = mm, this.frames = Hm, this.onOver = Um, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = mm, this.step = Um, this.stepAtMs = mm, Hm || this.show(mm), !0)
      }
      reach(mm, Hm) {
        !this.open || xm.indexOf(mm) <= xm.indexOf(this.step) || (this.step = mm, this.stepAtMs = Hm, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(Hm - this.visibleFromMs, 0), this.visibleFromMs = Hm, this.gap.restart(Hm)))
      }
      pageShown(mm) {
        this.open && null === this.visibleFromMs && this.show(mm)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(mm, Hm) {
        var Um, dm, xm, Am;
        const Dm = this.startMs;
        if (null === Dm || this.over) return null;
        const Bm = null === this.visibleFromMs ? 0 : Math.max(Hm - this.visibleFromMs, 0);
        if (this.visibleMs + Bm < 2e3) return "hidden" !== mm ? this.done() : null !== this.visibleFromMs && (this.hide(Hm), this.hides++), null;
        const Pm = null === this.visibleFromMs ? null : this.gap.seen(Hm),
          Lm = {
            end: mm,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + Bm,
            visibleMs: this.visibleMs + Bm,
            waitedMs: Math.max(Hm - Dm, 0),
            stepWaitedMs: Math.max(Hm - this.stepAtMs, 0),
            hides: this.hides,
            page: null === Pm ? "" : this.gap.words(!1, Hm),
            seenMs: null !== (Um = null === Pm || void 0 === Pm ? void 0 : Pm.spanMs) && void 0 !== Um ? Um : 0,
            rafs: null !== (dm = null === Pm || void 0 === Pm ? void 0 : Pm.rafs) && void 0 !== dm ? dm : 0,
            timers: null !== (xm = null === Pm || void 0 === Pm ? void 0 : Pm.timers) && void 0 !== xm ? xm : 0,
            timerGapMs: null !== (Am = null === Pm || void 0 === Pm ? void 0 : Pm.longestGapMs) && void 0 !== Am ? Am : 0
          };
        return this.done(), Lm
      }
      show(mm) {
        this.visibleFromMs = mm, this.gap.restart(mm), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(mm) {
        if (null === this.visibleFromMs) return;
        const Hm = Math.max(mm - this.visibleFromMs, 0);
        this.visibleMs += Hm, this.stepVisibleMs += Hm, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function Dm(mm, Hm) {
      const Um = [
        ["", `boot unshown, ${mm.step}, ended ${mm.end}`], ...Hm.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...Hm.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === Hm.videoAd ? [] : [
          [", ", `ad:${Hm.videoAd}`]
        ],
        [", ", `step visible ${(0,dm.p)(mm.stepVisibleMs)}`],
        [", ", `visible ${(0,dm.p)(mm.visibleMs)}`], ...mm.page.split(" ").filter((mm => "" !== mm)).map(((mm, Hm) => [0 === Hm ? ", " : " ", mm])), [", ", `waited ${(0,dm.p)(mm.waitedMs)}`], ...mm.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, dm.j)(Um)
    }
  },
  42741: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      h: () => Lm,
      l: () => Bm,
      p: () => Am
    });
    var dm = Um(911),
      xm = Um(4208);

    function Am(mm) {
      const Hm = mm.endsWith(dm.n);
      return {
        text: (Hm ? mm.slice(0, -dm.n.length) : mm) || null,
        dropsCache: Hm
      }
    }
    const Dm = "Either your internet isn't working or this is a bug.";

    function Bm(mm, Hm) {
      const Um = Lm(mm);
      return null !== Um.name && "" === dm.d[Um.name].text && null !== Hm ? Hm : Um.reason
    }
    const Pm = "You were removed from the game.";

    function Lm(mm) {
      var Hm;
      let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Am = null !== (Hm = Object.keys(dm.d).find((Hm => dm.d[Hm].code === mm))) && void 0 !== Hm ? Hm : null;
      if (null === Am) return {
        code: mm,
        name: Am,
        reason: null !== Um && void 0 !== Um ? Um : `${Dm}\nCode: ${mm}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Bm,
        canReconnect: Lm = !1
      } = dm.d[Am], Fm = mm === dm.d.outdatedVersion.code || mm === dm.d.loadRecaptchaError.code;
      return {
        code: mm,
        name: Am,
        reason: "" !== Bm ? Bm : null !== Um && void 0 !== Um ? Um : mm === dm.d.gameOrPluginKick.code ? Pm : `Code: ${mm}`,
        canReconnect: Lm,
        automaticallyReconnect: (0, xm.s)(mm),
        requiresRefresh: Fm
      }
    }
  },
  42798: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    const dm = {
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
  42638: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => km,
      h: () => Rm,
      i: () => bm,
      m: () => hm
    });
    const dm = 2e3,
      xm = "unavailable";
    let Am = () => Promise.resolve().then((() => Um(2487))),
      Dm = null,
      Bm = null,
      Pm = Lm();

    function Lm() {
      let mm = () => {};
      return {
        promise: new Promise((Hm => {
          mm = () => {
            Hm(null)
          }
        })),
        resolve: mm
      }
    }

    function Fm() {
      if (null === Dm) {
        const mm = Am();
        Dm = mm, mm.then((Hm => {
          Dm === mm && (Bm = Hm)
        }), (() => {
          Dm === mm && (Dm = null)
        }))
      }
      return Dm
    }

    function hm() {
      Fm().catch((() => {}))
    }

    function bm() {
      Pm.resolve()
    }

    function am(mm, Hm, Um, dm) {
      if (null === mm) return {
        errorKind: Hm,
        fingerprint: xm,
        dedupe: `${Hm}|${dm}`
      };
      const {
        fingerprint: Am
      } = mm.clientErrorKey(Hm, Um, dm);
      return {
        errorKind: Hm,
        fingerprint: Am,
        dedupe: Am
      }
    }

    function km(mm, Hm, Um, dm) {
      return null === Bm ? dm ? (hm(), am(null, mm, Hm, Um)) : null : am(Bm, mm, Hm, Um)
    }
    async function Rm(mm, Hm, Um) {
      let xm;
      const Am = new Promise((mm => {
        xm = setTimeout((() => {
          mm(null)
        }), dm)
      }));
      try {
        return am(await Promise.race([Fm(), Am, Pm.promise]), mm, Hm, Um)
      } catch {
        return am(null, mm, Hm, Um)
      } finally {
        clearTimeout(xm)
      }
    }
  },
  42636: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      BUILT_IN_ANIMATIONS_SITE: () => oH,
      CAMERA_DIRECTOR_SITE: () => SH,
      CORE_ERRORS_SITE: () => QH,
      EVENT_OVERFLOW_SITE: () => nH,
      FIRST_VIEW_SITE: () => uH,
      GraphicsLostError: () => md,
      HIDDEN_KILL_RETRY_WORDS: () => Ax,
      HIDDEN_RESTORE_FALLBACK_WORDS: () => xx,
      JOIN_SITE: () => cH,
      LEAVE_SITE: () => vH,
      MAIN_THREAD_SITE: () => TH,
      MODEL_FEED_SITE: () => XH,
      MODEL_POOL_SITE: () => tH,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => EH,
      NON_FATAL_REPORTS_PER_SESSION: () => bU,
      PIXEL_N_CHANGE_MEASUREMENT: () => Vd,
      PREVIEW_ANIMATIONS_SITE: () => CH,
      QUALITY_STEPS_SITE: () => rH,
      RENDER_RELOAD_SITE: () => ZH,
      REQUEST_DEVICE_SITE: () => eH,
      TEXTURE_NAMES_SITE: () => jH,
      TEXTURE_PACK_FEED_SITE: () => zH,
      TEXTURE_PACK_SWAP_SITE: () => JH,
      TurnstilePageError: () => ld,
      WASM_LOAD_SITE: () => qH,
      countGlOpenBack: () => Fd,
      countRenderLost: () => Lx,
      crashError: () => sU,
      crashReportsSettled: () => uU,
      deviceLossFields: () => EU,
      deviceLossWords: () => dx,
      flushCrashReports: () => zU,
      joinFailureCode: () => Id,
      loadRecoveryCode: () => Ad,
      lokiTransport: () => OH,
      modelFailureCode: () => qd,
      noteGlOpenFailure: () => Ld,
      readTrap: () => OU,
      renderLoss: () => Px,
      renderReloadMessage: () => Dx,
      reportBootUnshown: () => yd,
      reportCameraDirectorFault: () => wd,
      reportCoreErrors: () => SU,
      reportCrash: () => pU,
      reportDataLoadFailure: () => Rx,
      reportDisconnect: () => Kd,
      reportDroppedRequiredLimits: () => Bd,
      reportEventOverflow: () => Cd,
      reportFirstViewNoTerrain: () => rd,
      reportFirstViewUnshown: () => gd,
      reportGlOpenReload: () => Pd,
      reportLightFault: () => ud,
      reportLoadRecovery: () => Dd,
      reportLoadReload: () => kd,
      reportMainStall: () => Ed,
      reportMemoryShed: () => ed,
      reportModelFailure: () => cd,
      reportModelPoolFailure: () => vd,
      reportModelsModuleRetry: () => Xd,
      reportNoBackendRetry: () => dd,
      reportNoGraphicsScreen: () => cU,
      reportPageJoinFailure: () => sd,
      reportPixelNChange: () => Wd,
      reportQualityStepsThrew: () => Od,
      reportReconnectGaveUp: () => Qd,
      reportRenderRecovery: () => qU,
      reportRenderReload: () => bx,
      reportReplayFault: () => Gd,
      reportStaleBuildReload: () => Ix,
      reportStoppedCore: () => GU,
      reportTerrainTextureFailure: () => ax,
      reportTexturePackFeedLoadFailure: () => jd,
      reportTexturePackKeptOut: () => Zd,
      reportUnstreamedCoreLoad: () => Rd,
      reportUnusedSeat: () => Md,
      reportWorkerLost: () => nd,
      reportWorkerStartTimeout: () => fd,
      reportWorldgenGaveUp: () => Td,
      reportWorldgenLoadFailure: () => td,
      reportWorldgenWorkerLost: () => od,
      reportWorldgenWorkerTrapped: () => Jd,
      resetCrashReports: () => TU,
      sendOffGameLoss: () => tU,
      setCrashAdPreload: () => xU,
      setCrashBackend: () => dU,
      setCrashCoreRecycles: () => AU,
      setCrashScreen: () => iH,
      setCrashTransport: () => wH,
      showCrash: () => fU,
      showJoinFailure: () => Nd,
      showUnsupported: () => Hd,
      unknownSkyWords: () => eU,
      unsupportedCrashScreen: () => Ud,
      warmCrashCounts: () => KU
    });
    var dm = Um(144),
      xm = Um(115),
      Am = Um(1762),
      Dm = Um(1603),
      Bm = Um(1607),
      Pm = Um(2507),
      Lm = Um(936),
      Fm = Um(7599),
      hm = Um(2504),
      bm = Um(7329),
      am = Um(42638),
      km = Um(1207);
    const Rm = "wasm client fatal panic",
      lm = 120,
      Im = 160,
      Nm = new RegExp(`^(?:${["called `Option::unwrap\\(\\)` on a `None` value","index out of bounds: the len is \\d+ but the index is \\d+","range (?:start|end) index \\d+ out of range for slice of length \\d+","slice index starts at \\d+ but ends at \\d+","attempt to (?:add|subtract|multiply|divide|negate|shift left|shift right|calculate the remainder)[a-z ]*","(?:RefCell )?already (?:mutably )?borrowed","internal error: entered unreachable code","not (?:yet )?implemented","capacity overflow","explicit panic"].join("|")})`),
      sm = /^(called `Result::unwrap\(\)` on an `Err` value|a WebGPU call failed): JsValue\((.*)/,
      pm = /^\w{1,40}: (?:GPU\w+\.\w+: [A-Za-z ]+|Failed to execute '\w+' on 'GPU\w+')/,
      Mm = /^TypeError: (?:(?:null|undefined) is not an object \(evaluating '[\w$.()[\], ]{1,80}'\)|Cannot read properties of (?:null|undefined) \(reading '\w{1,40}'\))/;

    function Km(mm) {
      var Hm, Um, dm, xm, Am, Dm;
      const [, Bm, Pm] = null !== (Hm = sm.exec(mm)) && void 0 !== Hm ? Hm : [];
      var Lm;
      if (void 0 === Pm) return null === (Lm = Nm.exec(mm)) || void 0 === Lm ? void 0 : Lm[0];
      const Fm = "a WebGPU call failed" === Bm ? null === (Um = /^\w{1,40}(?=:)/.exec(Pm)) || void 0 === Um ? void 0 : Um[0] : void 0;
      return null !== (dm = null !== (xm = null === (Am = pm.exec(Pm)) || void 0 === Am ? void 0 : Am[0]) && void 0 !== xm ? xm : null === (Dm = Mm.exec(Pm)) || void 0 === Dm ? void 0 : Dm[0]) && void 0 !== dm ? dm : Fm && `${Fm}: withheld`
    }

    function Qm(mm) {
      var Hm, Um;
      const [, dm, xm] = null !== (Hm = /^panicked at (\S+?:\d+:\d+):?\s*(.*)/.exec(mm)) && void 0 !== Hm ? Hm : [];
      return void 0 === dm || void 0 === xm ? {
        at: "unknown",
        words: "withheld"
      } : {
        at: dm.slice(-lm),
        words: (null !== (Um = Km(xm)) && void 0 !== Um ? Um : "withheld").slice(0, Im)
      }
    }
    let qm = !1;
    var cm = Um(8570),
      Xm = Um(42644),
      tm = Um(42654),
      jm = Um(42662),
      Zm = Um(4208);
    var Cm = Um(7503),
      nm = Um(843),
      om = Um(92),
      zm = Um(812),
      Jm = Um(4212),
      um = Um(10306),
      Tm = Um(1120),
      em = Um(1197),
      Sm = Um(42671),
      rm = Um(42708),
      gm = Um(42717),
      ym = Um(6878),
      Em = Um(42722),
      Vm = Um(42727),
      Wm = Um(8576);
    const Om = new Map([
        [Wm.z.SetCamDir, "set_cam_dir"],
        [Wm.z.SetCameraZoom, "set_camera_zoom"],
        [Wm.z.PlayerZoom, "player_zoom_option"],
        [Wm.z.ForcedDirection, "forced_camera_direction_option"],
        [448, "third_person_for"],
        [Wm.z.ScriptedPose, "scripted_pose"],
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
      fm = new Map([
        [Wm.B.Length, "length"],
        [Wm.B.NotFinite, "not_finite"],
        [Wm.B.ZeroDirection, "zero_direction"],
        [Wm.B.OutOfRange, "out_of_range"],
        [Wm.B.UnknownKind, "unknown_kind"]
      ]);

    function Gm(mm, Hm) {
      var Um, dm;
      if (mm !== cm.Q.CameraCmdBad) return;
      const xm = 65535 & Hm,
        Am = Hm >>> 16;
      return {
        lastErrorDetail: `${null!==(Um=Om.get(xm))&&void 0!==Um?Um:`cmd_${xm}`}:${null!==(dm=fm.get(Am))&&void 0!==dm?dm:`kind_${Am}`}`
      }
    }
    var wm = Um(42729),
      Ym = Um(42736),
      im = Um(42611),
      mH = Um(4159),
      HH = Um(4164),
      UH = Um(42773);
    const dH = 99999,
      xH = 999999,
      AH = 9999999,
      DH = 999999999;

    function BH(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dH;
      return null === mm || void 0 === mm ? "none" : String(Math.min(Hm, Math.max(0, Math.round(mm))))
    }
    var PH = Um(42714),
      LH = Um(42796),
      FH = Um(42803);
    const hH = 250,
      bH = 16;

    function aH(mm, Hm) {
      const Um = performance.now(),
        dm = (mm, Hm) => performance.now() - Um < hH ? function(mm, Hm) {
          let Um = null;
          try {
            const dm = document.createElement("canvas");
            if (dm.width = bH, dm.height = bH, Um = dm.getContext(mm, Hm), null === Um) return "none";
            if (Um.isContextLost()) return "lost";
            Um.clearColor(1, 0, 1, 1), Um.clear(Um.COLOR_BUFFER_BIT);
            const xm = new Uint8Array(4);
            return Um.readPixels(0, 0, 1, 1, Um.RGBA, Um.UNSIGNED_BYTE, xm), Um.isContextLost() ? "lost" : "255,0,255,255" === xm.join() ? "alive" : "wrong"
          } catch {
            return "threw"
          } finally {
            try {
              var dm, xm;
              null === (dm = Um) || void 0 === dm || null === (xm = dm.getExtension("WEBGL_lose_context")) || void 0 === xm || xm.loseContext()
            } catch {}
          }
        }(mm, Hm) : "skipped";
      return {
        game: dm(mm, {
          alpha: !0,
          premultipliedAlpha: !0,
          antialias: Hm,
          depth: !0,
          stencil: !1,
          preserveDrawingBuffer: !1,
          powerPreference: zm.d
        }),
        plain: dm("webgl2", {
          antialias: !1
        }),
        webgl1: dm("webgl", {
          antialias: !1
        })
      }
    }
    var kH = Um(42810),
      RH = Um(42546),
      lH = Um(42812),
      IH = Um(6848),
      NH = Um(42820),
      sH = Um(42539),
      pH = Um(42338),
      MH = Um(42829);
    const KH = "[bloxd-wasm-client]",
      QH = "coreErrors",
      qH = "wasmLoad",
      cH = "join",
      vH = "leave",
      XH = "modelFeed",
      tH = "modelWorkerPool",
      jH = "textureNames",
      ZH = "renderReload",
      CH = "previewAnimations",
      nH = "eventOverflow",
      oH = "builtInAnimations",
      zH = "texturePackFeed",
      JH = "texturePackSwap",
      uH = "firstView",
      TH = "mainThread",
      eH = "requestDevice",
      SH = "cameraDirector",
      rH = "qualitySteps",
      gH = 300,
      yH = 64,
      EH = 8;
    let VH = 0;
    const WH = new Set,
      OH = (mm, Hm) => {
        const Um = DU[mm.kind],
          dm = {
            backend: mU,
            adPreload: HU,
            coreRecycles: UU
          };
        if (null === Um) return void fH(mm, Hm, dm, null);
        const xm = (0, am.d)(Um, mm.message, mm.code, mm.fatal);
        null === xm ? oU("Loki", (async () => {
          fH(mm, Hm, dm, await (0, am.h)(Um, mm.message, mm.code))
        })) : fH(mm, Hm, dm, xm)
      };

    function fH(mm, Hm, Um, dm) {
      let {
        backend: xm,
        adPreload: Am,
        coreRecycles: Dm
      } = Um;
      const {
        kind: Pm,
        code: Lm,
        site: Fm,
        fatal: bm,
        details: am
      } = mm;
      if (!bm)
        if (null === dm || (0, hm.d)(dm.errorKind) || WH.has(dm.dedupe)) {
          if (VH >= EH) return;
          VH++
        } else WH.add(dm.dedupe);
      const km = {
        ...am,
        kind: Pm,
        code: Lm,
        site: Fm,
        fatal: String(bm),
        backend: xm
      };
      Am && (km.adPreload = "true"), Dm > 0 && (km.coreRecycles = String(Dm)), null !== dm && (km.errorKind = dm.errorKind, km.fingerprint = dm.fingerprint), Hm instanceof Error && "string" === typeof Hm.stack && (km.causeStack = Hm.stack.slice(0, 2e3)), (0, Bm.lN)(sU(mm, Hm), km)
    }
    let GH = OH;

    function wH(mm) {
      const Hm = GH;
      return GH = mm, Hm
    }
    let YH = () => {};

    function iH(mm) {
      const Hm = YH;
      return YH = mm, Hm
    }
    let mU = "unpicked",
      HU = !1,
      UU = 0;

    function dU(mm) {
      mU = mm
    }

    function xU(mm) {
      HU = mm
    }

    function AU(mm) {
      UU = mm
    }
    const DU = {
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
      BU = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      PU = new Set(["unstreamedLoad", "glOpenMeasure"]),
      LU = new Set(["linkCensus", "linksReadAfterView", "pixelNChange", "glOpenMeasure"]);

    function FU(mm) {
      return LU.has(mm) || PU.has(mm)
    }
    let hU = !1;
    const bU = 20,
      aU = new Map;
    let kU = 0,
      RU = 0;
    const lU = new Set;
    let IU = null;
    const NU = new Set;

    function sU(mm, Hm) {
      const Um = Object.assign(new Error(`${mm.code}: ${mm.message}`), {
        name: "WasmClientCrash",
        cause: null !== Hm && void 0 !== Hm ? Hm : void 0
      });
      return Hm instanceof Error && Hm.stack && (Um.stack = Hm.stack), Um
    }

    function pU(mm) {
      var Hm, dm;
      const {
        kind: xm,
        code: Am,
        site: Dm,
        fatal: Bm,
        message: Lm,
        error: Fm
      } = mm, hm = !1 !== mm.toTransport && !PU.has(xm), bm = !Bm && hm && !LU.has(xm), am = {
        kind: xm,
        code: Am,
        site: Dm,
        fatal: Bm,
        message: Lm,
        details: null !== (Hm = mm.details) && void 0 !== Hm ? Hm : {}
      };
      void 0 !== mm.countContext && (am.countContext = mm.countContext);
      const km = `${Am}@${Dm}${void 0===mm.instance?"":`#${mm.instance}`}${Bm?"!":""}`,
        Rm = (null !== (dm = aU.get(km)) && void 0 !== dm ? dm : 0) + 1;
      if (aU.set(km, Rm), 1 === Rm && (FU(xm) || nU((() => {
          const Hm = mm.countAs;
          void 0 === Hm || lU.has(Hm.errorKind) ? (0, Pm.m)(xm, Am, Lm) : (0, Pm.i)(Hm.errorKind, Hm.code, `${Hm.error.name}: ${Hm.error.message}`)
        }))), void 0 !== mm.countAs && 1 === Rm && QU(mm.countAs), Rm > 1 ? 0 === (Rm & Rm - 1) && nU((() => {
          console.warn(`${KH} ${Am} at ${Dm} reported ${Rm} times`)
        })) : bm && kU >= bU ? nU((() => {
          console.warn(`${KH} ${xm} ${Am} at ${Dm}: ${Lm} (not sent: the session's ${bU} went)`, am.details, null !== Fm && void 0 !== Fm ? Fm : "")
        })) : (bm && kU++, function(mm, Hm, dm, xm) {
          var Am, Dm;
          const {
            kind: Bm,
            code: Lm,
            site: Fm,
            fatal: hm,
            message: bm,
            details: am
          } = mm;
          nU((() => {
            (hm ? console.error : console.warn)(`${KH} ${Bm} ${Lm} at ${Fm}: ${bm}`, am, null !== Hm && void 0 !== Hm ? Hm : "")
          }));
          const km = BU[Bm],
            Rm = null !== (Am = null !== (Dm = DU[Bm]) && void 0 !== Dm ? Dm : km) && void 0 !== Am ? Am : null;
          xm || null === Rm || MU((async () => {
            const {
              reportCappedWasmFailure: Hm,
              reportUncappedWasmFailure: dm,
              reportWasmFailure: xm
            } = await Um.e(304).then((() => Um(42327))), Am = LU.has(Bm) ? dm : void 0 === km ? xm : Hm, Dm = function(mm) {
              let {
                kind: Hm,
                site: Um,
                fatal: dm,
                details: xm,
                countContext: Am
              } = mm;
              if ("crash" !== Hm) return Am;
              return {
                ...xm,
                site: Um,
                fatal: String(dm)
              }
            }(mm), Fm = () => {
              void 0 === Dm ? Am(Rm, bm, Lm) : Am(Rm, bm, Lm, Dm)
            };
            FU(Bm) ? (0, Pm.e)(Fm) : Fm()
          }));
          dm && nU((() => {
            GH(mm, Hm)
          }))
        }(am, Fm, hm, void 0 !== mm.countAs)), Bm) {
        var lm;
        const Hm = null !== (lm = mm.screen) && void 0 !== lm ? lm : {
          text: (0, lH.g)(am, !0),
          reload: !0,
          stillBlocked: null
        };
        nU((() => {
          YH(Hm)
        }))
      }
      return am
    }

    function MU(mm) {
      oU("counts", (async () => {
        null !== (0, em.t)() && (await mm(), hU = !0)
      }))
    }

    function KU() {
      Um.e(304).then((() => Um(42327))).catch((mm => {
        console.warn(`${KH} the counts' module didn't load ahead`, mm)
      }))
    }

    function QU(mm) {
      lU.has(mm.errorKind) || (lU.add(mm.errorKind), MU((async () => {
        const {
          reportClientError: Hm
        } = await Promise.resolve().then((() => Um(2483)));
        Hm(mm.errorKind, mm.error, mm.code, !0, void 0, mm.fields)
      })))
    }

    function qU(mm, Hm) {
      oU("render_lost", (async () => {
        const [{
          reportClientError: dm
        }, {
          CAPPED_COUNTS_VISIT_CAP: xm
        }] = await Promise.all([Promise.resolve().then((() => Um(2483))), Um.e(304).then((() => Um(42327)))]);
        dm("render_lost", Hm, mm, !0, xm)
      }))
    }

    function cU(mm, Hm) {
      const {
        noGraphics: dm
      } = mm;
      if (void 0 === dm) return;
      const xm = null !== IU;
      IU = ZU(mm), xm || MU((async () => {
        const {
          reportAnalyticsClick: mm
        } = await Promise.resolve().then((() => Um(1972)));
        mm({
          id: "play.no_graphics_screen",
          value: `${dm}:${(0,om.isMobileApp)()?"app":"web"}:${Hm}`
        })
      }))
    }
    const vU = 10;
    let XU = [];

    function tU(mm) {
      oU("counts", (async () => {
        if (null === (0, em.t)()) {
          if (0 === XU.length) {
            const mm = (0, em.p)((() => {
              mm();
              const Hm = XU;
              XU = [], oU("counts", (() => jU(Hm)))
            }))
          }
          XU.length < vU && XU.push({
            ...mm,
            idle: !0
          })
        } else await jU([mm])
      }))
    }
    async function jU(mm) {
      const {
        reportOffGameLoss: Hm
      } = await Um.e(357).then((() => Um(46107)));
      for (const Um of mm) Hm(Um);
      hU = !0
    }

    function ZU(mm) {
      let {
        noGraphics: Hm,
        help: Um
      } = mm;
      return void 0 === Hm ? null : `${Hm}:${Um.slice(Um.indexOf(":")+1)}`
    }

    function CU(mm, Hm) {
      return null === Hm ? mm : {
        ...mm,
        noGlScreen: Hm
      }
    }

    function nU(mm) {
      try {
        mm()
      } catch (Hm) {
        try {
          console.warn(`${KH} could not send a report`, Hm)
        } catch {}
      }
    }

    function oU(mm, Hm) {
      try {
        const Um = Hm().catch((Hm => {
          console.warn(`${KH} could not send the report to ${mm}`, Hm)
        })).finally((() => {
          NU.delete(Um)
        }));
        NU.add(Um)
      } catch (Um) {
        console.warn(`${KH} could not send the report to ${mm}`, Um)
      }
    }
    async function zU(mm) {
      let Hm;
      (0, am.i)();
      const Um = new Promise((Um => {
        Hm = setTimeout(Um, mm)
      }));
      await Promise.race([JU(), Um]), clearTimeout(Hm)
    }
    async function JU() {
      if (await Promise.allSettled([...NU]), hU) try {
        const {
          flushClientAnalyticsEvents: mm
        } = await Promise.resolve().then((() => Um(1984)));
        await mm()
      } catch (mm) {
        console.warn(`${KH} could not send the counts`, mm)
      }
    }
    async function uU() {
      for (; NU.size > 0;) await Promise.allSettled([...NU])
    }

    function TU() {
      aU.clear(), IU = null, kU = 0, hU = !1, VH = 0, WH.clear(), RU = 0, lU.clear(), XU = [], qm = !1, (0, Xm.I)()
    }

    function eU(mm) {
      const Hm = "object" === typeof mm && null !== mm ? mm.type : mm;
      return "string" !== typeof Hm ? "sky not named" : `sky ${JSON.stringify(Array.from(Hm).slice(0,yH).join(""))}`
    }

    function SU(mm, Hm, Um, dm, xm, Am) {
      RU += Hm;
      for (const {
          code: hm,
          detail: bm
        }
        of mm) {
        var Bm, Pm, Lm;
        const mm = (0, cm.we)(hm),
          Hm = (0, Xm.o)(hm, bm),
          am = Hm || (0, Xm.k)(hm, bm),
          km = (0, Xm.y)(hm, bm),
          Rm = Hm ? "CORE-RenderPreviewLinkPending" : am ? "CORE-RenderLinkPending" : null !== km ? (0, Xm.v)(km) : `CORE-${mm}`,
          lm = (0, Xm.g)(hm, bm),
          Im = null === dm || void 0 === dm ? void 0 : dm(hm, bm),
          Nm = void 0 !== (null === lm || void 0 === lm ? void 0 : lm.gpuDetails),
          sm = Nm ? null === (Bm = (0, zm.B)()) || void 0 === Bm ? void 0 : Bm.renderer : void 0,
          pm = Nm ? ` ${(0,Xm.C)()}` : "",
          Mm = Array.from([sm && `gpu ${(0,tm.d)(sm)}`, Im].filter(Boolean).join("; ")).slice(0, gH).join(""),
          Km = `core error ${mm}${null!==(Pm=null===lm||void 0===lm?void 0:lm.words)&&void 0!==Pm?Pm:""}${pm}${Mm?`: ${Mm}`:""}`,
          Qm = hm === cm.Q.RenderDeviceLost ? Am : void 0,
          qm = (0, Vm.i)(hm, bm),
          Zm = Gm(hm, bm),
          Cm = Qm ? gU({
            ...Qm
          }) : null !== qm && void 0 !== qm ? qm : Zm,
          nm = {
            errorCode: String(hm),
            detail: String(bm),
            droppedBefore: String(RU),
            wasmBuild: Um.wasm,
            clientVersion: Um.client,
            ...null === lm || void 0 === lm ? void 0 : lm.gpuDetails,
            ...EU(hm, bm),
            ...Qm,
            ...qm,
            ...Zm
          };
        if ((0, Xm.t)(hm, bm) && (0, Fm.f)(), (0, Xm.p)(hm, bm)) {
          const mm = (0, Xm.M)(hm, bm, Xm.c);
          null !== mm && (0, Fm.d)(mm);
          const Hm = (0, Xm.M)(hm, bm, Xm.d);
          null !== Hm && (0, Fm.e)(Hm), nU((() => {
            console.info(`${KH} coreError ${Rm}: ${Km} (not sent: a session's underwater twins note, no failure)`, nm);
            const mm = (0, Xm.P)(hm, bm);
            null !== mm && (0, Dm.Z)({
              path: mm,
              atMs: performance.now()
            })
          }))
        } else null !== lm && (0, Xm.H)(lm) ? nU((() => {
          console.warn(`${KH} coreError ${Rm}: ${Km} (not sent: the session's render warnings of its kind went)`, nm)
        })) : yU(hm) ? nU((() => {
          console.warn(`${KH} coreError ${Rm}: ${Km} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, nm)
        })) : pU({
          kind: am || "recovered" === km ? "recovered" : WU(hm, bm),
          code: Rm,
          site: QH,
          fatal: !1,
          message: Km,
          details: nm,
          instance: hm === cm.Q.PresentationStateFull ? (0, jm.e)(bm) : null !== (Lm = null === lm || void 0 === lm ? void 0 : lm.instance) && void 0 !== Lm ? Lm : VU(hm, bm, xm),
          countContext: null !== lm && void 0 !== lm && lm.countContext ? rU(lm.countContext, Im) : Cm
        })
      }
    }

    function rU(mm, Hm) {
      const Um = {
          ...mm
        },
        dm = "link_read" === mm.twinsCall ? (0, Xm.L)(Hm) : null;
      return null !== dm && (Um.twinsProgram = dm), gU(Um)
    }

    function gU(mm) {
      const Hm = (0, Lm.g)();
      return null !== Hm && (mm.gpuFamily = Hm), mm
    }

    function yU(mm) {
      if (mm !== cm.Q.AudioUnknownSound && mm !== cm.Q.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: Hm,
        lobbyName: Um
      } = (0, Am.b)();
      return null !== Hm && (!!(0, dm.i)(Hm) || mm === cm.Q.AudioUnknownSound && (0, xm.h)(Hm, Um))
    }

    function EU(mm, Hm) {
      if (mm !== cm.Q.RenderDeviceLost) return;
      const Um = Hm >>> cm.Z.LINKS_IN_FLIGHT_SHIFT & cm.Z.LINKS_IN_FLIGHT_MAX,
        dm = Hm >>> cm.Z.OLDEST_LINK_SHIFT & cm.Z.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(Um),
        oldestLinkMs: String(dm * cm.Z.OLDEST_LINK_UNIT_MS)
      }
    }

    function VU(mm, Hm, Um) {
      if (mm === cm.Q.RenderDeviceLost) return null !== Um && void 0 !== Um ? Um : 0 !== (Hm & cm.Z.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function WU(mm, Hm) {
      return mm === cm.Q.JobsHeapGaveUp ? "meshHeap" : (0, Xm.m)(mm, Hm) ? "linksReadAfterView" : (0, Xm.h)(mm, Hm) ? "linkCensus" : "coreError"
    }

    function OU(mm) {
      return (0, NH.g)(mm instanceof sH.d ? mm.trap : mm, mH.H, mH.fb)
    }

    function fU(mm, Hm, Um) {
      return YU(mm, Hm, Um, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function GU(mm, Hm, Um) {
      return YU(mm, Hm, Um, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function wU(mm) {
      let {
        kind: Hm,
        panic: Um,
        refusedBytes: dm
      } = mm;
      const xm = {
        trapKind: Hm
      };
      return null !== Um && (xm.panic = (0, NH.e)(Um)), dm > 0 && (xm.refusedAllocation = String(dm)), xm
    }

    function YU(mm, Hm, Um, dm, xm) {
      let {
        memoryDetails: Am = {},
        memoryStep: Dm
      } = dm;
      const {
        code: Pm,
        details: Lm,
        message: Fm
      } = (0, Sm.J)(mm, Hm), hm = [];
      if (Object.assign(Lm, (0, pH.c)(mm.error)), null !== Um) {
        Object.assign(Lm, wU(Um)), hm.push((0, NH.j)(Um.kind, Um.refusedBytes));
        const {
          panic: mm
        } = Um;
        xm && null !== mm && nU((() => {
          ! function(mm, Hm) {
            let {
              code: Um,
              backend: dm,
              clientVersion: xm
            } = Hm;
            qm || (qm = !0, (0, Bm.logClientLineFromEveryPage)(Rm, {
              ...(0, km.d)(),
              ...Qm(mm),
              code: Um,
              backend: dm,
              clientVersion: xm
            }))
          }(mm, {
            code: Pm,
            backend: mU,
            clientVersion: Hm.client
          })
        }))
      }
      void 0 !== Dm && hm.push(`memory=${Dm}`);
      const bm = mm.error instanceof md;
      return pU({
        kind: "crash",
        code: Pm,
        site: mm.site,
        fatal: xm,
        message: [...hm, Fm].join("; "),
        details: {
          ...Lm,
          ...Am,
          ...void 0 === Dm ? {} : {
            memoryStep: Dm
          }
        },
        error: mm.error,
        screen: bm ? Ud("graphicsLost") : void 0 !== Dm ? Ud("memory") : iU(mm.error, Pm)
      })
    }

    function iU(mm, Hm) {
      if (!(mm instanceof sH.d) && (0, RH.j)(mm) && (0, om.isMobileAndIOS)() && !(0, nm.isDiscordClient)()) return {
        text: (0, lH.j)({
          code: Hm
        }, (0, om.isMobileApp)(), om.featureFlags.useDiscord),
        reload: !0,
        stillBlocked: null
      }
    }
    class md extends Error {}

    function Hd(mm, Hm, Um) {
      var dm;
      let {
        details: xm = {},
        stillNone: Am = !1,
        facts: Dm
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Bm = Ud(mm, Am);
      return pU({
        kind: "unsupported",
        code: Hm,
        site: qH,
        fatal: !0,
        message: Um,
        details: {
          ...xm,
          cause: mm,
          status: Hm
        },
        screen: Bm,
        countContext: Dm && CU(Dm, null !== (dm = ZU(Bm.text)) && void 0 !== dm ? dm : IU)
      })
    }

    function Ud(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Um = (0, kH.c)(),
        dm = (0, lH.u)(mm, Um),
        xm = "noContext" === mm || "graphicsLost" === mm ? (0, lH.n)(mm, Um) : null;
      return {
        text: Hm && "noContext" === mm ? (0, lH.n)(mm, Um) : dm,
        reload: "general:tryAgain" === dm.confirm,
        stillBlocked: xm
      }
    }

    function dd(mm, Hm, Um, dm, xm) {
      return pU({
        kind: "recovered",
        code: "reprobed" === mm ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: qH,
        fatal: !1,
        message: Um,
        details: {
          ...dm,
          decline: Hm,
          step: mm
        },
        countContext: CU(xm, IU)
      })
    }
    const xd = 9;

    function Ad(mm) {
      const Hm = "recovered" === mm.outcome ? "recovered" : "gave_up",
        Um = "load" === mm.step ? `wasm_load_${Hm}${mm.oom?"_oom":""}` : `no_context_${Hm}`;
      return "recovered" === mm.outcome ? `${Um}_t${Math.min(mm.tries,xd)}` : "load" === mm.step ? `${Um}_${mm.stage}` : Um
    }

    function Dd(mm) {
      const {
        step: Hm,
        outcome: Um,
        tries: dm,
        detail: xm,
        details: Am = {}
      } = mm, Dm = "load" === mm.step ? {
        stage: mm.stage,
        ...mm.oom ? {
          oom: "true"
        } : {}
      } : {};
      return pU({
        kind: "recovered",
        code: Ad(mm),
        site: qH,
        fatal: !1,
        message: xm,
        details: {
          ...Am,
          step: Hm,
          outcome: Um,
          tries: String(dm),
          ...Dm
        },
        countContext: "noContext" === mm.step ? CU(mm.facts, IU) : void 0
      })
    }

    function Bd(mm) {
      return pU({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: eH,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: mm.join(",")
        }
      })
    }

    function Pd(mm) {
      return pU({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: qH,
        fatal: !1,
        message: mm
      })
    }

    function Ld(mm, Hm) {
      if ((0, FH.e)((0, em.t)())) {
        const {
          game: Um,
          plain: dm,
          webgl1: xm
        } = aH(mm, Hm);
        hd("gl_open_probe", `${"webgl"===mm?"first version ":""}game options ${Um}, plain ${dm}, first version ${xm}`)
      }
    }

    function Fd() {
      const mm = (0, FH.j)((0, em.t)());
      null !== mm && hd("gl_open_back", `${mm.how}, ${mm.after}`)
    }

    function hd(mm, Hm) {
      pU({
        kind: "glOpenMeasure",
        code: mm,
        site: qH,
        fatal: !1,
        message: Hm
      })
    }
    const bd = "reload=wasm";

    function kd(mm, Hm, Um) {
      return pU({
        kind: "unsupported",
        code: Hm,
        site: qH,
        fatal: !1,
        message: [bd, Um].join("; "),
        details: {
          cause: mm,
          status: Hm,
          fallback: "wasmReload"
        }
      })
    }

    function Rd() {
      const {
        code: mm,
        message: Hm
      } = IH.d;
      return pU({
        kind: "unstreamedLoad",
        code: mm,
        site: qH,
        fatal: !1,
        message: Hm
      })
    }
    class ld extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function Id(mm) {
      return mm instanceof wm.l ? 0 === mm.code ? "JOIN-matchmake" : `JOIN-${mm.code}` : mm instanceof wm.c ? 0 === mm.code ? `JOIN-${mm.stage}` : `JOIN-${mm.stage}-${mm.code}` : mm instanceof Em.b ? "JOIN-gameCode" : mm instanceof ld ? "JOIN-turnstilePage" : mm instanceof wm.z ? "JOIN-trafficCheck" : mm instanceof um.d ? "JOIN-timeout" : "JOIN-network"
    }

    function Nd(mm, Hm) {
      const Um = (0, pH.g)(mm),
        dm = {
          wasmBuild: Hm.wasm,
          clientVersion: Hm.client
        },
        xm = mm instanceof ld ? {
          text: (0, lH.o)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        Am = (0, Ym.e)(mm),
        Dm = "expected" !== Am;
      return pU({
        kind: "join",
        code: Id(mm),
        site: cH,
        fatal: !0,
        message: Um,
        details: dm,
        error: mm,
        screen: xm,
        toTransport: Dm,
        instance: Am
      })
    }

    function sd(mm, Hm, Um) {
      var dm;
      const xm = (0, Ym.e)(mm),
        Am = {
          cause: (mm instanceof wm.c || mm instanceof wm.l) && null !== (dm = mm.serverText) && void 0 !== dm ? dm : "",
          sinceJoinStart: (0, Jm.d)(Um.sinceJoinStartMs),
          game: Um.game,
          ...(0, Jm.h)(),
          wasmBuild: Hm.wasm,
          clientVersion: Hm.client
        };
      return pU({
        kind: "pageJoin",
        code: Id(mm),
        site: cH,
        fatal: !1,
        message: (0, pH.g)(mm),
        details: Am,
        error: mm,
        toTransport: "unrecognised" === xm,
        instance: xm
      })
    }
    const pd = {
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

    function Md(mm, Hm) {
      let {
        unused: Um,
        answered: dm,
        vN: xm
      } = mm;
      const {
        code: Am,
        message: Dm
      } = pd[Um], Bm = {
        unused: Um,
        answered: String(dm),
        vN: String(xm),
        wasmBuild: Hm.wasm,
        clientVersion: Hm.client
      };
      return pU({
        kind: "seat",
        code: Am,
        site: cH,
        fatal: !1,
        message: Dm,
        details: Bm
      })
    }

    function Kd(mm, Hm, Um) {
      var dm;
      let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (dm = mm.name) && void 0 !== dm ? dm : String(mm.code);
      const Am = {
          closeCode: String(mm.code),
          recognised: String(null !== mm.name),
          closeReason: Um.closeReason,
          sinceJoined: (0, Jm.d)(Um.sinceJoinedMs),
          game: Um.game,
          ...(0, Jm.h)(),
          wasmBuild: Hm.wasm,
          clientVersion: Hm.client
        },
        Dm = null === mm.name && !(0, Jm.f)(mm.code);
      return pU({
        kind: "disconnect",
        code: xm,
        site: vH,
        fatal: !1,
        message: "Left room",
        details: Am,
        toTransport: Dm
      })
    }

    function Qd(mm, Hm) {
      const Um = {
        ...(0, Zm.w)(mm),
        wasmBuild: Hm.wasm,
        clientVersion: Hm.client
      };
      return pU({
        kind: "disconnect",
        code: `reconnect-${(0,Zm.t)(mm)}`,
        site: cH,
        fatal: !1,
        message: "Reconnect failed",
        details: Um
      })
    }

    function qd(mm) {
      return mm.error instanceof HH.i ? `MODEL-${mm.error.status}` : mm.error instanceof UH.m ? "MODEL-ring" : "MODEL-network"
    }

    function cd(mm, Hm) {
      const Um = qd(mm),
        dm = `model file ${mm.file} ${mm.startup?"(startup) ":""}could not load`,
        xm = {
          file: String(mm.file),
          url: mm.url,
          wasmBuild: Hm.wasm,
          clientVersion: Hm.client
        };
      return pU({
        kind: mm.startup ? "model" : "modelLate",
        code: Um,
        site: XH,
        fatal: mm.startup,
        message: dm,
        details: xm,
        error: mm.error
      })
    }

    function vd(mm, Hm) {
      const Um = {
        wasmBuild: Hm.wasm,
        clientVersion: Hm.client
      };
      return pU({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: tH,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: Um,
        error: mm
      })
    }

    function Xd(mm, Hm, Um) {
      const dm = {
        delayMs: String(Hm),
        wasmBuild: Um.wasm,
        clientVersion: Um.client
      };
      mm instanceof HH.i && (dm.status = String(mm.status));
      return pU({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: tH,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: dm,
        error: mm
      })
    }

    function td(mm, Hm) {
      const Um = {
        wasmBuild: Hm.wasm,
        clientVersion: Hm.client
      };
      return pU({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: Sm.D,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: Um,
        error: mm
      })
    }

    function jd(mm, Hm) {
      const Um = {
        wasmBuild: Hm.wasm,
        clientVersion: Hm.client
      };
      return pU({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: zH,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: Um,
        error: mm
      })
    }

    function Zd(mm, Hm, Um, dm) {
      const xm = {
        wasmBuild: dm.wasm,
        clientVersion: dm.client
      };
      return pU({
        kind: "texturePackKeptOut",
        code: (0, bm.d)("wasm", mm, Hm),
        site: JH,
        fatal: !1,
        message: Hm.detail,
        details: xm,
        error: Um
      })
    }

    function Cd(mm, Hm) {
      const {
        frames: Um,
        acks: dm,
        mask: xm,
        outcome: Am
      } = mm, Dm = {
        frames: String(Um),
        acks: String(dm),
        mask: String(xm),
        outcome: null !== Am && void 0 !== Am ? Am : "resynced",
        wasmBuild: Hm.wasm,
        clientVersion: Hm.client
      };
      return pU({
        kind: "recovered",
        code: "rejoined" === Am ? "CORE-eventOverflowRejoin" : "failed" === Am ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: nH,
        fatal: !1,
        message: `the event buffer refused records in ${Um} frames`,
        details: Dm
      })
    }

    function nd(mm, Hm, Um) {
      return pU({
        kind: "recovered",
        code: "CORE-workerLost",
        site: mm,
        fatal: !1,
        message: `a ${mm} worker was lost`,
        details: {
          reason: Hm,
          wasmBuild: Um.wasm,
          clientVersion: Um.client
        }
      })
    }

    function od(mm, Hm, Um, dm) {
      const xm = {
          reason: mm,
          pageBuild: dm.build,
          pageAgeMin: String(Math.floor(dm.ageMs / 6e4)),
          wasmBuild: Um.wasm,
          clientVersion: Um.client
        },
        Am = Hm ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return pU({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: Sm.D,
        fatal: !1,
        message: Am,
        details: xm
      })
    }
    const zd = ["first", "second", "third", "fourth"];

    function Jd(mm, Hm, Um, dm) {
      var xm;
      const Am = (0, NH.j)(mm.kind, mm.refusedBytes),
        Dm = {
          ...wU(mm),
          wasmMemoryMiB: String(Math.floor(mm.memoryBytes / 2 ** 20)),
          errorCount: String(Hm)
        },
        Bm = {
          ...Dm,
          wasmBuild: dm.wasm,
          clientVersion: dm.client
        },
        Pm = null !== (xm = zd[Hm - 1]) && void 0 !== xm ? xm : "later";
      return pU({
        kind: "recovered",
        code: "CORE-worldgenWorkerTrapped",
        site: Sm.D,
        fatal: !1,
        message: `${Am}; a world-gen worker trapped, the page's ${Pm}: ${Um?"restarted":"chunks come whole"}`,
        details: Bm,
        instance: String(Hm),
        countContext: Dm
      })
    }

    function ud(mm, Hm, Um) {
      const dm = {
        wasmBuild: Um.wasm,
        clientVersion: Um.client
      };
      return pU({
        kind: "recovered",
        code: mm,
        site: Sm.n,
        fatal: !1,
        message: Hm,
        details: dm
      })
    }

    function Td(mm, Hm) {
      const Um = {
        lastReason: mm,
        wasmBuild: Hm.wasm,
        clientVersion: Hm.client
      };
      return pU({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: Sm.D,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: Um
      })
    }

    function ed(mm, Hm, Um) {
      return pU({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: Sm.k,
        fatal: !1,
        message: `${(0,im.o)(mm)}: the session shed load`,
        details: {
          cause: mm,
          ...Hm,
          wasmBuild: Um.wasm,
          clientVersion: Um.client
        }
      })
    }

    function Sd(mm, Hm, Um, dm) {
      var xm, Am;
      return {
        game: mm,
        cause: Hm,
        census: null === Um ? "none" : JSON.stringify(Um),
        gpu: null !== (xm = null === (Am = (0, zm.B)()) || void 0 === Am ? void 0 : Am.renderer) && void 0 !== xm ? xm : "",
        browser: (0, Xm.C)(),
        wasmBuild: dm.wasm,
        clientVersion: dm.client
      }
    }

    function rd(mm, Hm, Um, dm, xm) {
      const Am = (0, Xm.D)(),
        Dm = gU(function(mm) {
          const {
            connection: Hm,
            sinceServerMessageMs: Um,
            chunks: dm,
            worldgen: xm,
            worldgenWaiting: Am
          } = mm, {
            pingSentId: Dm,
            pingIdAtJoin: Bm,
            wsBufferedBytes: Pm,
            netOutDropped: Lm,
            bytesReceived: Fm,
            sinceJoinMs: hm
          } = mm, bm = null !== mm.pingAnswered && mm.pingAnswered.id > Bm ? mm.pingAnswered : null, am = [Hm, BH(Um, xH), BH(null === dm || void 0 === dm ? void 0 : dm.received), BH(null === dm || void 0 === dm ? void 0 : dm.Pm), BH(null === dm || void 0 === dm ? void 0 : dm.stored), xm, BH(Am), BH(null === dm || void 0 === dm ? void 0 : dm.generated)], km = [BH(Dm - Bm), BH(null === bm ? null : bm.id - Bm), BH(null === bm || void 0 === bm ? void 0 : bm.roundTripMs, xH), BH(Pm, AH), BH(Lm), BH(Fm, DH), BH(hm, xH), BH(null === dm || void 0 === dm ? void 0 : dm.requestsWaiting), BH(0 === (null === dm || void 0 === dm ? void 0 : dm.requestsWaiting) ? null : null === dm || void 0 === dm ? void 0 : dm.oldestRequestMs, xH)];
          return {
            loadState: am.join(":"),
            loadLink: km.join(":")
          }
        }(dm)),
        Bm = {
          ...Sd(mm, Hm, Um, xm),
          renderWarned: String(Am),
          ...Dm
        },
        Pm = `first view drew no whole terrain in ${PH.g/1e3} s, ${Hm}${Am?", render warned":""}`;
      return pU({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: uH,
        fatal: !1,
        message: Pm,
        details: Bm,
        countContext: Dm
      })
    }

    function gd(mm, Hm, Um, dm, xm) {
      const Am = {
          ...Sd(mm, Um.cause, dm, xm),
          waitedMs: String(Math.round(Hm.waitedMs)),
          visibleMs: String(Math.round(Hm.visibleMs)),
          drawnMs: String(Math.round(Hm.drawnMs)),
          frames: String(Hm.frames),
          renderPending: String(Um.renderPending),
          viewWait: null === Um.wait ? "none" : Um.wait.slice(0, 6).join(",")
        },
        Dm = (0, rm.l)(Hm, Um);
      return pU({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: uH,
        fatal: !1,
        message: Dm,
        details: Am
      })
    }

    function yd(mm, Hm, Um, dm) {
      var xm, Am;
      const Dm = {
          game: mm,
          step: Hm.step,
          end: Hm.end,
          matchmaking: String(Um.matchmaking),
          pack: String(Um.pack),
          videoAd: Um.videoAd,
          stepVisibleMs: String(Math.round(Hm.stepVisibleMs)),
          visibleMs: String(Math.round(Hm.visibleMs)),
          stepWaitedMs: String(Math.round(Hm.stepWaitedMs)),
          waitedMs: String(Math.round(Hm.waitedMs)),
          hides: String(Hm.hides),
          seenMs: String(Math.round(Hm.seenMs)),
          rafs: String(Hm.rafs),
          timers: String(Hm.timers),
          timerGapMs: String(Math.round(Hm.timerGapMs)),
          gpu: null !== (xm = null === (Am = (0, zm.B)()) || void 0 === Am ? void 0 : Am.renderer) && void 0 !== xm ? xm : "",
          browser: (0, Xm.C)(),
          wasmBuild: dm.wasm,
          clientVersion: dm.client
        },
        Bm = (0, gm.h)(Hm, Um);
      return pU({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: uH,
        fatal: !1,
        message: Bm,
        details: Dm
      })
    }

    function Ed(mm, Hm, Um, dm, xm) {
      const Am = function() {
          var mm;
          return null !== (mm = (0, Lm.A)()) && void 0 !== mm ? mm : "unknown"
        }(),
        Dm = function(mm, Hm, Um, dm, xm) {
          const Am = null === Hm ? "untimed" : `${Math.round(Hm)} ms`;
          return `frames stalled, ${Um}, gpu ${(0,tm.d)(xm)}, blocking ${Am}, drawn ${Math.round(mm)} ms apart, timers ${dm.timers}, timer gap ${Math.round(dm.longestGapMs)} ms`
        }(mm, Hm, Um, dm, Am),
        Bm = {
          gpuModel: Am,
          wasmBuild: xm.wasm,
          clientVersion: xm.client
        };
      return pU({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: TH,
        fatal: !1,
        message: Dm,
        details: Bm
      })
    }
    const Vd = "pixel_n_change";

    function Wd(mm, Hm, Um, dm) {
      const xm = "CORE-pixelNChange";
      (0, Bm.logClientMeasurement)(Vd, dm, {
        ...Um,
        code: xm,
        message: Hm
      });
      const Am = {
        ...Um,
        ...Object.fromEntries(Object.entries(dm).map((mm => {
          let [Hm, Um] = mm;
          return [Hm, String(Um)]
        })))
      };
      return pU({
        kind: "pixelNChange",
        code: xm,
        site: rH,
        fatal: !1,
        message: Hm,
        details: Am,
        instance: mm,
        toTransport: !1
      })
    }

    function Od(mm, Hm) {
      const Um = `the quality steps threw at ${mm}: ${(0,pH.g)(Hm)}`;
      return pU({
        kind: "recovered",
        code: "CORE-qualityStepsThrew",
        site: rH,
        fatal: !1,
        message: Um,
        details: {
          at: mm
        },
        error: Hm
      })
    }

    function fd(mm, Hm, Um) {
      return pU({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: mm,
        fatal: !1,
        message: `a ${mm} worker did not start`,
        details: {
          waitedMs: String(Math.round(Hm)),
          wasmBuild: Um.wasm,
          clientVersion: Um.client
        }
      })
    }

    function Gd(mm, Hm, Um) {
      return pU({
        kind: "recovered",
        code: "CORE-replayFault",
        site: mm,
        fatal: !1,
        message: `the replay's ${mm} failed`,
        details: {
          wasmBuild: Um.wasm,
          clientVersion: Um.client
        },
        error: Hm
      })
    }

    function wd(mm, Hm) {
      const Um = {
          wasmBuild: Hm.wasm,
          clientVersion: Hm.client
        },
        dm = mm instanceof Error ? mm.message : String(mm);
      return pU({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: SH,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: Um,
        instance: dm,
        error: mm
      })
    }
    const Yd = {
      lost: "render device was lost",
      frames_refused: "render device refused a call",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function mx(mm) {
      if (0 === mm) return "none";
      const Hm = [60, 600, 3600].find((Hm => mm < Hm));
      return void 0 === Hm ? "ge3600" : `lt${Hm}`
    }

    function Hx(mm, Hm) {
      return null === mm ? "unbound" : (0, Cm.j)(Hm - mm)
    }
    const Ux = ["first", "second", "third"];

    function dx(mm, Hm) {
      var Um;
      let dm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [arguments.length > 4 && void 0 !== arguments[4] && arguments[4] ? "light" : "", xm > 0 ? `hidden restore ${null!==(Um=Ux[xm-1])&&void 0!==Um?Um:(0,tm.d)(String(xm))}` : "", 0 !== (mm & cm.Z.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (mm & cm.Z.LINKS_RUNNING) ? "links running" : "", `frames ${(0,tm.d)(mx(mm&cm.Z.FRAMES))}`, `up ${(0,tm.d)(Hx(Hm,dm))}`].filter(Boolean).join(", ") + (0, ym.d)() + (0, ym.o)()
    }
    const xx = ", hidden restore fell back: ",
      Ax = ", reloading on webgpu after a hidden gpu process kill";

    function Dx(mm, Hm, Um) {
      const dm = "lost" === Hm && void 0 !== Um ? ` (${Um})` : "";
      return `the ${mm} ${Yd[Hm]}${dm}`
    }
    const Bx = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function Px(mm, Hm, Um, dm) {
      var xm;
      let {
        restoreLost: Am = !1,
        adapterRemembered: Dm = !1,
        hiddenKillRetry: Bm = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, Pm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const Lm = null === Um || void 0 === Um ? void 0 : Um.message,
        Fm = "pipeline_failed" === Hm ? Hm : Um instanceof Tm.g ? "timeout" : (0, Cm.r)("frames_refused" === Hm, "string" === typeof Lm ? Lm : "", "destroyed" === hx(Um)),
        hm = null === dm.boundAtMs ? "unbound" : `up${(0,Cm.g)(Pm-dm.boundAtMs)}`,
        bm = null === dm.adapter ? "no adapter" : (0, Cm.o)(dm.adapter),
        am = `${!0===dm.indirectHangs?" ih":""}${!0===dm.restoresSkipped?" nr":""}${Am?" rl":""}${Dm?" ar":""}${Bm?" hk":""}`,
        km = `${Fm} ${(0,Tm.h)()?"hidden":"visible"} ${hm}${am} ${bm}${(0,ym.d)()}${(0,ym.o)()}`;
      if ("webgpu" !== mm || "lost" !== Hm && "frames_refused" !== Hm) return {
        detail: km,
        count: void 0
      };
      return {
        detail: km,
        count: {
          errorKind: "render_lost",
          error: new Error(km),
          code: (0, Cm.z)(Fm, null !== (xm = dm.boundAtMs) && void 0 !== xm ? xm : Pm, Pm).code,
          fields: {
            renderBackend: MH.c.webgpu
          }
        }
      }
    }

    function Lx(mm, Hm, Um) {
      const {
        count: dm
      } = Px("webgpu", mm, Hm, Um);
      void 0 !== dm && QU(dm)
    }
    const Fx = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function hx(mm) {
      var Hm;
      return null !== (Hm = mm instanceof Error ? mm.reason : void 0) && void 0 !== Hm ? Hm : ""
    }

    function bx(mm, Hm, dm) {
      var xm, Am, Dm, Bm, Pm;
      let {
        from: Fm,
        cause: hm = "lost",
        restoreLost: bm = !1,
        adapterRemembered: am = !1,
        error: km,
        context: Rm = Bx,
        session: lm = Fx,
        hiddenRestores: Im = 0,
        hiddenKillRetry: Nm = !1,
        hiddenRestoreFallback: sm = null
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, pm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: Mm,
        count: Km
      } = Px(mm, hm, km, Rm, {
        restoreLost: bm,
        adapterRemembered: am,
        hiddenKillRetry: Nm
      }, pm), Qm = {
        reloadFrom: null !== Fm && void 0 !== Fm ? Fm : "",
        losses: String(Hm),
        cause: hm,
        detail: Mm,
        vendor: null !== (xm = null === (Am = Rm.adapter) || void 0 === Am ? void 0 : Am.vendor) && void 0 !== xm ? xm : "",
        architecture: null !== (Dm = null === (Bm = Rm.adapter) || void 0 === Bm ? void 0 : Bm.architecture) && void 0 !== Dm ? Dm : "",
        indirectHangs: String(Rm.indirectHangs),
        restoresSkipped: String(Rm.restoresSkipped),
        restoreLost: String(bm),
        adapterRemembered: String(am),
        lossReason: hx(km),
        hiddenRestores: String(Im),
        hiddenKillRetry: String(Nm),
        hiddenRestoreFallback: null !== sm && void 0 !== sm ? sm : "",
        samples: String(lm.samples),
        sunShadows: String(lm.sunShadows),
        renderDistance: String(lm.renderDistance),
        gpuFamily: null !== (Pm = (0, Lm.g)()) && void 0 !== Pm ? Pm : "",
        browser: (0, Xm.C)(),
        siteUsed: nm.siteUsed,
        wasmBuild: dm.wasm,
        clientVersion: dm.client
      }, qm = "webgpu" !== mm && void 0 !== Fm ? function(mm, Hm, Um, dm) {
        return `: ${mm}, ${Hm?"restore lost":"not restored"}, up ${(0,tm.d)(Hx(Um,dm))}`
      }(Fm, bm, Rm.boundAtMs, pm) : "", cm = Nm ? Ax : "", jm = null === sm ? "" : `${xx}${sm.replaceAll("_"," ")}`, Zm = `${Dx(mm,hm)}${qm}${jm}${cm}${(0,ym.d)()}${(0,ym.o)()}`, om = pU({
        kind: "recovered",
        code: "CORE-renderLost",
        site: ZH,
        fatal: !1,
        message: Zm,
        details: Qm,
        error: km,
        countAs: Km
      });
      return oU("ga", (async () => {
        const {
          logError: Hm
        } = await Promise.resolve().then((() => Um(6337))), dm = `${Cm.c["webgpu"===mm?"WebGPU":"WebGL2"]}\n Error: ${Mm}`;
        Hm("warning", dm), Hm("error", dm)
      })), om
    }

    function ax(mm, Hm) {
      var Um, dm;
      const xm = null === mm.name ? "TEXTURE-sources" : null === mm.url ? "TEXTURE-nourl" : mm.error instanceof LH.b ? `TEXTURE-${mm.error.status}` : "TEXTURE-network",
        Am = null === mm.name ? "terrain textures could not load" : `terrain texture ${mm.name} could not load`,
        Dm = {
          texture: null !== (Um = mm.name) && void 0 !== Um ? Um : "",
          url: null !== (dm = mm.url) && void 0 !== dm ? dm : "",
          wasmBuild: Hm.wasm,
          clientVersion: Hm.client
        };
      return pU({
        kind: "terrainTexture",
        code: xm,
        site: Sm.B,
        fatal: !1,
        message: Am,
        details: Dm,
        error: mm.error
      })
    }
    const kx = {
      previewAnimations: {
        site: CH,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: oH,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function Rx(mm, Hm, Um, dm) {
      const {
        site: xm,
        prefix: Am,
        name: Dm
      } = kx[mm], {
        stage: Bm,
        error: Pm
      } = Um;
      return pU({
        kind: mm,
        code: "decode" === Bm ? null === Pm ? `${Am}-decode` : `${Am}-trap` : Pm instanceof HH.i ? `${Am}-${Pm.status}` : `${Am}-network`,
        site: xm,
        fatal: !1,
        message: "decode" === Bm ? `${Dm} did not decode` : `${Dm} could not load`,
        details: {
          url: Hm,
          wasmBuild: dm.wasm,
          clientVersion: dm.client
        },
        error: Pm
      })
    }
    const lx = "staleBuild";

    function Ix(mm, Hm, Um) {
      const dm = {
          failedSite: mm.site,
          url: mm.url,
          from: mm.from,
          sameBuild: String(mm.from === Hm),
          reloadMs: String(Math.max(0, Date.now() - mm.at)),
          wasmBuild: Um.wasm,
          clientVersion: Um.client
        },
        xm = `reloaded into a newer build after ${mm.site} failed to load: ${mm.error}`;
      return pU({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: lx,
        fatal: !1,
        message: xm,
        details: dm
      })
    }
  },
  42777: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm,
      f: () => Am,
      j: () => Dm
    });
    var dm = Um(42335);
    const xm = {
      horizontal: 2,
      vertical: 2
    };

    function Am(mm) {
      return mm()
    }

    function Dm(mm, Hm) {
      return null === Hm ? mm : {
        horizontal: Math.min(mm.horizontal, Hm.horizontal),
        vertical: Math.min(mm.vertical, Hm.vertical)
      }
    }
    class Bm {
      constructor(mm, Hm, Um, dm) {
        let Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = mm, this.signals = Hm, this.clock = Um, this.onCeiling = dm, this.log = Am, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = mm => this.pacing() || this.held ? new Promise(((Hm, Um) => {
          this.queue.push((() => {
            let dm;
            try {
              dm = mm()
            } catch (xm) {
              dm = Promise.reject(xm)
            }
            return dm.then(Hm, Um)
          })), this.pump()
        })) : mm(), this.ceiling = mm ? {
          ...xm
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const mm = this.reachableTarget();
        this.setCeiling(null !== mm && Pm(xm, mm) ? null : {
          ...xm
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
        return Hm => mm !== this.generation ? new Promise((() => {})) : this.pace(Hm)
      }
      check() {
        if (null === this.joinedAt) return;
        const mm = this.clock.now(),
          Hm = mm - this.joinedAt,
          Um = Hm >= 36e4,
          dm = Um ? !this.gcHigh() : this.calm();
        Hm >= 3e4 && this.signals.markBaseline(), mm - this.lastLogAt >= 3e4 && (this.lastLogAt = mm, this.logState(Hm)), !this.loadsReleased && Hm >= 18e4 && dm && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(Hm/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: xm
        } = this, Am = this.reachableTarget(), Dm = this.signals.sheds() > this.shedsAtJoin;
        if (Dm && null !== xm && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(Hm/1e3)} s after the join`)), null !== xm && null !== Am && !Dm && dm && Hm >= 9e4 && mm - this.lastStepAt >= 3e4) {
          var Bm;
          const dm = function(mm, Hm) {
            return mm.horizontal < Hm.horizontal ? {
              horizontal: mm.horizontal + 1,
              vertical: mm.vertical
            } : mm.vertical < Hm.vertical ? {
              horizontal: mm.horizontal,
              vertical: mm.vertical + 1
            } : null
          }(xm, Am);
          null === dm ? (this.lastStepAt = mm, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(Hm/1e3)} s after the join`)) : (Um || (null !== (Bm = this.signals.headroomBytes()) && void 0 !== Bm ? Bm : 1) > 0) && (this.lastStepAt = mm, this.rings++, this.setCeiling(Pm(dm, Am) ? null : dm), this.log(`ring ${this.rings} up: render distance [${dm.horizontal}, ${dm.vertical}] of [${Am.horizontal}, ${Am.vertical}], ${Math.round(Hm/1e3)} s after the join${Um?" (backstop)":""}`))
        }
        var Lm;
        if (this.loadsReleased && (null === this.ceiling || Dm)) return this.log(`done ${Math.round(Hm/1e3)} s after the join: rings ${this.rings}`), null === (Lm = this.stopCheck) || void 0 === Lm || Lm.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var mm;
        null === (mm = this.stopCheck) || void 0 === mm || mm.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(mm) {
        const Hm = this.signals.gc(),
          Um = this.signals.headroomBytes(),
          xm = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(mm/1e3)} s: rings ${this.rings}, ceiling ${xm}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===Hm?"-":Hm.full30s}${!0===(null===Hm||void 0===Hm?void 0:Hm.high)?" high":""}, headroom ` + (null === Um ? "-" : `${Math.round(Um/dm.e)} MiB`))
      }
      snapshot() {
        var mm, Hm;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (mm = null === (Hm = this.ceiling) || void 0 === Hm ? void 0 : Hm.horizontal) && void 0 !== mm ? mm : -1,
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
        var mm, Hm, Um;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (mm = this.stopCheck) || void 0 === mm || mm.call(this), this.stopCheck = null, null !== this.ceiling && (Hm = this.ceiling, Um = xm, Hm.horizontal === Um.horizontal && Hm.vertical === Um.vertical) || this.setCeiling({
          ...xm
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
          generation: Hm
        } = this;
        let Um = !1,
          dm = null;
        const xm = () => {
          var mm;
          Um || (Um = !0, null === (mm = dm) || void 0 === mm || mm(), Hm === this.generation && (this.running--, this.pump()))
        };
        dm = this.clock.after(1e4, xm), mm().finally(xm)
      }
    }

    function Pm(mm, Hm) {
      return Hm.horizontal <= mm.horizontal && Hm.vertical <= mm.vertical
    }
  },
  42714: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      g: () => xm,
      i: () => Dm,
      m: () => Pm
    });
    var dm = Um(8576);
    const xm = 3e4,
      Am = 900;

    function Dm(mm, Hm) {
      const Um = null === mm ? 0 : Hm - mm;
      return Um <= Am ? Um : 0
    }
    class Bm {
      constructor(mm) {
        this.report = mm, this.waitedMs = 0, this.lastMs = null
      }
      frame(mm, Hm) {
        return !!Hm || (this.waitedMs += Dm(this.lastMs, mm), this.lastMs = mm, !(this.waitedMs < xm) && (this.report(), !0))
      }
    }

    function Pm(mm, Hm) {
      return 0 === (mm & dm.vb.ChunkRequested) ? "no_chunk_request" : 0 === (mm & dm.vb.ChunkStored) ? "chunk_not_stored" : 0 === (mm & dm.vb.MeshLanded) ? "not_meshed" : null === Hm ? "no_frame_drawn" : 0 === Hm.terrainParts ? "no_terrain_parts" : Hm.terrainCompiling > 0 ? "terrain_compiling" : Hm.terrainOpaque + Hm.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  42708: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Pm,
      f: () => Dm,
      j: () => hm,
      l: () => Fm,
      p: () => Lm
    });
    var dm = Um(906),
      xm = Um(42714);
    const Am = ["view", "startup", "skipped"];

    function Dm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
      return 0 === mm.clientWidth || 0 === mm.clientHeight || 0 === Hm.width || 0 === Hm.height
    }

    function Bm(mm) {
      if (null === mm) return "none";
      const [Hm, Um, dm, xm] = mm, Am = [
        ["link", Hm],
        ["terrain", Um],
        ["held", dm],
        ["other", xm]
      ];
      let Dm = "none",
        Bm = 0;
      for (const [Pm, Lm] of Am) Lm > Bm && (Dm = Pm, Bm = Lm);
      return Dm
    }
    class Pm {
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
      playerChunk(mm, Hm) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = mm, Hm || this.pageShown(mm))
      }
      pageShown(mm) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = mm, this.gap.restart(mm))
      }
      animationFrame(mm, Hm, Um) {
        !this.open || null === this.visibleFromMs || mm <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === Hm ? this.gap.paced() : "skipped" === Hm ? this.undrawn.skipped++ : "none" === Hm && this.undrawn[Um ? "startup" : "view"]++)
      }
      frame(mm) {
        this.open && (this.drawnMs += (0, xm.i)(this.lastFrameMs, mm), this.lastFrameMs = mm, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(mm, Hm) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === mm) return this.gap.stop(), null;
        const Um = null === this.visibleFromMs ? null : this.gap.words(!1, Hm);
        return this.gap.stop(), {
          end: mm,
          waitedMs: Math.max(Hm - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(Hm - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: Um
        }
      }
    }

    function Lm(mm) {
      return mm < 5e3 ? "brief" : mm < 15e3 ? "short" : mm < 6e4 ? "long" : "very_long"
    }

    function Fm(mm, Hm) {
      var Um, dm;
      const xm = [...null === mm.page ? [] : mm.page.split(" "), ...Am.filter((Hm => mm.undrawn[Hm] > 0)).map((mm => `undrawn:${mm}`)), ...Hm.canvasEmpty ? ["canvas:empty"] : []];
      return hm([
        ["", `first view unshown, ${Hm.cause}, ended ${mm.end}`],
        [", ", 0 === mm.visibleMs ? "visible none" : `visible ${Lm(mm.visibleMs)}`],
        [", ", 0 === mm.frames ? "no frames" : `drew ${Lm(mm.drawnMs)}`], ...xm.map(((mm, Hm) => [0 === Hm ? ", " : " ", mm])), [", ", `waited ${Lm(mm.waitedMs)}`],
        [", ", Hm.bound ? "bound" : "unbound"], ...Hm.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", Hm.startupLoaded ? "startup in" : "startup out"],
        [", ", Hm.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${Bm(Hm.wait)}${(null!==(Um=null===(dm=Hm.wait)||void 0===dm?void 0:dm[4])&&void 0!==Um?Um:0)>0?" gapped":""}`]
      ])
    }

    function hm(mm) {
      let Hm = "";
      for (const [Um, xm] of mm) {
        const mm = Hm + Um + xm;
        if (mm.length > dm.Eb) break;
        Hm = mm
      }
      return Hm
    }
  },
  42803: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Fm,
      f: () => hm,
      j: () => bm
    });
    var dm = Um(2544),
      xm = Um(1616);
    const Am = "glOpenFailure",
      Dm = "glOpenFailedVisit",
      Bm = 6048e5,
      Pm = " reloading",
      Lm = [
        [12e4, "within two minutes"],
        [6e5, "within ten minutes"],
        [36e5, "within an hour"],
        [864e5, "within a day"]
      ];

    function Fm(mm) {
      const Hm = null !== mm && (0, xm.o)((0, xm.A)(), Dm) !== mm;
      try {
        var Um, dm;
        if (null !== mm) null === (dm = (0, xm.A)()) || void 0 === dm || dm.setItem(Dm, mm);
        null === (Um = (0, xm.i)()) || void 0 === Um || Um.setItem(Am, String(Date.now()))
      } catch {}
      return Hm
    }

    function hm() {
      const mm = (0, xm.o)((0, xm.i)(), Am);
      try {
        var Hm;
        if (null !== mm) null === (Hm = (0, xm.i)()) || void 0 === Hm || Hm.setItem(Am, `${mm}${Pm}`)
      } catch {}
    }

    function bm(mm) {
      var Hm;
      const Um = (0, xm.o)((0, xm.i)(), Am);
      if (null === Um) return null;
      try {
        var Fm;
        null === (Fm = (0, xm.i)()) || void 0 === Fm || Fm.removeItem(Am)
      } catch {}
      const hm = Date.now() - parseInt(Um, 10);
      if (!(hm >= 0 && hm < Bm)) return null;
      const bm = null !== mm && (0, xm.o)((0, xm.A)(), Dm) === mm,
        am = Lm.find((mm => {
          let [Hm] = mm;
          return hm < Hm
        }));
      return {
        how: dm.w && Um.endsWith(Pm) ? "after the reload" : bm ? "same visit" : "new visit",
        after: null !== (Hm = null === am || void 0 === am ? void 0 : am[1]) && void 0 !== Hm ? Hm : "within a week"
      }
    }
  },
  42546: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => dm,
      f: () => Dm,
      j: () => xm,
      k: () => Am
    });
    const dm = 1e4;

    function xm(mm) {
      return mm instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(mm.message)
    }

    function Am(mm) {
      return mm instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(mm.message)
    }
    class Dm {
      constructor(mm) {
        var Hm, Um;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = mm => {
          var Hm;
          mm.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (Hm = this.wake) || void 0 === Hm || Hm.call(this)
        }, this.onRestored = () => {
          var mm;
          this.restoredSeen = !0, null === (mm = this.wake) || void 0 === mm || mm.call(this)
        };
        const dm = mm;
        this.target = "function" === typeof(null === dm || void 0 === dm ? void 0 : dm.addEventListener) && "function" === typeof dm.removeEventListener ? dm : null, null === (Hm = this.target) || void 0 === Hm || Hm.addEventListener("webglcontextlost", this.onLost), null === (Um = this.target) || void 0 === Um || Um.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const mm = Date.now();
        return new Promise((Hm => {
          let Um = null;
          const xm = mm => {
              this.wake = null, null !== Um && clearTimeout(Um), Hm(mm)
            },
            Am = () => {
              if (this.restoredSeen) return void xm("restored");
              null !== Um && clearTimeout(Um);
              const Hm = Date.now() - mm,
                Dm = this.lossSeen ? dm : 1e3;
              Hm >= Dm ? xm(this.lossSeen ? "not_restored" : "no_loss_event") : Um = setTimeout(Am, Dm - Hm)
            };
          this.wake = Am, Am()
        }))
      }
      stop() {
        var mm, Hm;
        this.wake = null, null === (mm = this.target) || void 0 === mm || mm.removeEventListener("webglcontextlost", this.onLost), null === (Hm = this.target) || void 0 === Hm || Hm.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  42810: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm
    });
    var dm = Um(92),
      xm = Um(7404),
      Am = Um(843);

    function Dm() {
      var mm;
      if ((0, dm.isMobileApp)()) return "app";
      if ("desktopMicrosoftStore" === Am.siteUsed || (0, Am.isDiscordClient)()) return "openBrowser";
      const Hm = (0, dm.pageOperatingSystem)();
      if ("ios" === Hm) return "iphone";
      if ("chrome_os" === Hm) return "chromebook";
      if (null === Hm) return "otherBrowser";
      const Um = (0, dm.getBrowserFamily)();
      return "windows" === Hm || "linux" === Hm || "macos" === Hm && "other" !== Um ? "graphics" === (null === (mm = (0, xm.i)(Um, Hm, !1)) || void 0 === mm ? void 0 : mm.settingName) ? "graphicsSetting" : "hardwareSetting" : "otherBrowser"
    }
  },
  42727: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      i: () => Fm
    });
    var dm = Um(8570);
    const xm = {
        Loaded: 0,
        Decode: 1,
        Fetch: 2,
        Size: 3,
        Stalled: 4,
        HttpRefused: 5,
        HttpServer: 6,
        Db: 7,
        NoUrl: 8,
        NoImage: 9,
        Offline: 10,
        Other: 11
      },
      Am = new Map([
        [xm.Decode, "decode"],
        [xm.Fetch, "network"],
        [xm.Size, "size"],
        [xm.Stalled, "stalled"],
        [xm.HttpRefused, "http_4xx"],
        [xm.HttpServer, "http_5xx"],
        [xm.Db, "chunk"],
        [xm.NoUrl, "no_url"],
        [xm.NoImage, "no_image"],
        [xm.Offline, "offline"]
      ]),
      Dm = 128,
      Bm = new Map([
        [235, "grey_armour"],
        [236, "block"],
        [237, "attachment"],
        [238, "item_particle"],
        [239, "particle"],
        [253, "cape"],
        [254, "mob"],
        [255, "armour"]
      ]),
      Pm = 254,
      Lm = 4294967295;

    function Fm(mm, Hm) {
      var Um;
      if (mm !== dm.Q.PresentationImageFailed) return;
      if (Hm >>> 0 === Lm) return {
        image: "not_named"
      };
      const xm = Hm >>> 24,
        Bm = null !== (Um = Am.get(xm & ~Dm)) && void 0 !== Um ? Um : "other";
      return {
        image: `${hm(Hm>>>16&255,65535&Hm)}:${Bm}${0===(xm&Dm)?"":":kept"}`
      }
    }

    function hm(mm, Hm) {
      var Um;
      return mm === Pm && 0 === Hm ? "player_skin" : null !== (Um = Bm.get(mm)) && void 0 !== Um ? Um : mm < 235 ? "model" : "mob_part"
    }
  },
  42729: (mm, Hm, Um) => {
    Um.d(Hm, {
      C: () => Bm,
      c: () => Lm,
      f: () => Am,
      g: () => Dm,
      j: () => xm,
      l: () => am,
      p: () => Fm,
      t: () => Pm,
      x: () => bm,
      z: () => hm
    });
    var dm = Um(2569);
    const xm = new Uint8Array([12]),
      Am = 2e3,
      Dm = 257;

    function Bm(mm) {
      const Hm = new Uint8Array(4);
      return new DataView(Hm.buffer).setUint32(0, mm, !0), Hm
    }
    class Pm extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class Lm extends Error {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(mm), this.stage = Hm, this.code = Um, this.serverText = dm, this.socketOpened = xm, this.name = "JoinError"
      }
    }
    class Fm extends Error {
      constructor(mm) {
        super(mm), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class hm extends Error {
      constructor(mm) {
        super((0, dm.f)(mm), {
          cause: mm
        }), this.name = "TrafficCheckError"
      }
    }
    class bm extends Error {
      constructor(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(mm, {
          cause: Um
        }), this.networkLost = Hm, this.httpStatus = dm, this.name = "SeatRequestError"
      }
    }
    class am extends Error {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(mm), this.code = Hm, this.serverText = Um, this.name = "MatchmakeError"
      }
    }
  },
  42736: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => lm,
      f: () => Im,
      e: () => Rm
    });
    var dm = Um(1801),
      xm = Um(4212),
      Am = Um(13827),
      Dm = Um(10306),
      Bm = Um(42741);
    const Pm = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Lm = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function Fm(mm, Hm) {
      if (mm instanceof Dm.d) return {
        at: Pm[Hm],
        code: 0
      };
      const Um = (0, Am.h)(mm),
        dm = "number" === typeof Um ? Um : 0;
      return null !== (0, Bm.h)(dm).name ? {
        at: "refused",
        code: dm
      } : {
        at: Lm[Hm],
        code: dm
      }
    }
    var hm = Um(42729),
      bm = Um(42747);
    const am = "seat reservation expired.",
      km = "early_leave";

    function Rm(mm) {
      if (mm instanceof Dm.d) return "expected";
      if (mm instanceof hm.x) return mm.networkLost ? "expected" : "unrecognised";
      if (mm instanceof hm.c) {
        if ("closed" === mm.stage && (0 === mm.code || (0, xm.f)(mm.code))) return "expected";
        if ("roomError" === mm.stage && (mm.serverText === am || mm.serverText === km)) return "expected"
      }
      return mm instanceof hm.c || mm instanceof hm.l ? null === (0, Bm.h)(mm.code).name ? "unrecognised" : "known" : (0, dm.g)(mm) ? "expected" : mm instanceof hm.z || mm instanceof bm.c ? "known" : "unrecognised"
    }

    function lm(mm) {
      return mm instanceof Dm.d ? "timedOut" : "expected" !== Rm(mm) || (0, dm.g)(mm) || mm instanceof hm.c && 1001 === mm.code ? void 0 : "failed"
    }

    function Im(mm) {
      return mm instanceof hm.c && "attach" !== mm.stage ? Fm(mm, "closed" !== mm.stage || mm.socketOpened ? "socket" : "socket_unopened") : mm instanceof hm.x ? {
        at: "seat_lost",
        code: mm.httpStatus
      } : mm instanceof hm.l || mm instanceof Dm.d ? Fm(mm, mm instanceof Dm.d ? mm.leg : "seat") : void 0
    }
  },
  42755: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Fm,
      f: () => bm,
      i: () => hm
    });
    var dm = Um(25);
    const xm = "wasmJoinWarm",
      Am = 8,
      Dm = 64;

    function Bm(mm) {
      return "number" === typeof mm && Number.isInteger(mm) && mm >= 0 && mm <= 4294967295
    }

    function Pm(mm) {
      if ("object" !== typeof mm || null === mm) return !1;
      const {
        game: Hm,
        codes: Um
      } = mm;
      return "string" === typeof Hm && "" !== Hm && Array.isArray(Um) && Um.every(Bm)
    }

    function Lm(mm) {
      const Hm = mm.getItem(xm);
      return Array.isArray(Hm) ? Hm.filter(Pm).slice(0, Am) : []
    }

    function Fm(mm) {
      var Hm;
      const Um = Lm(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dm.f),
        xm = null === mm ? Um[0] : Um.find((Hm => Hm.game === mm));
      return Uint32Array.from(null !== (Hm = null === xm || void 0 === xm ? void 0 : xm.codes.slice(0, Dm)) && void 0 !== Hm ? Hm : [])
    }

    function hm() {
      var mm, Hm;
      return null !== (mm = null === (Hm = Lm(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dm.f)[0]) || void 0 === Hm ? void 0 : Hm.game) && void 0 !== mm ? mm : null
    }

    function bm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dm.f;
      const Pm = Array.from(Hm).filter(Bm).slice(0, Dm);
      if ("" === mm || 0 === Pm.length) return;
      const Fm = Lm(Um).filter((Hm => Hm.game !== mm));
      Um.setItem(xm, [{
        game: mm,
        codes: Pm
      }, ...Fm].slice(0, Am))
    }
  },
  42773: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Lm,
      g: () => Fm,
      i: () => km,
      m: () => bm
    });
    var dm = Um(4164),
      xm = Um(8570),
      Am = Um(42777),
      Dm = Um(42783),
      Bm = Um(42787),
      Pm = Um(42338);
    const Lm = 395,
      Fm = 2147483648,
      hm = new Uint8Array(0);
    class bm extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class am extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class km {
      constructor(mm, Hm, Um) {
        var dm, xm, Bm, Pm, Lm;
        let Fm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = mm, this.onFailure = Um, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.broken = new Set, this.Gh = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const hm = null !== (dm = Fm.pace) && void 0 !== dm ? dm : Am.f,
          bm = null !== (xm = Fm.fetchFile) && void 0 !== xm ? xm : mm => (0, Dm.j)(mm);
        this.fetchFile = mm => hm((() => bm(mm))), this.build = (mm, Um) => hm((() => Hm(mm, Um))), this.onWritten = null !== (Bm = Fm.onWritten) && void 0 !== Bm ? Bm : null, this.onTaken = null !== (Pm = Fm.onTaken) && void 0 !== Pm ? Pm : null, this.onPackFileFailed = null !== (Lm = Fm.onPackFileFailed) && void 0 !== Lm ? Lm : null, this.startupLeft = new Set(mm.startup);
        for (const Am of mm.startup) this.request(Am)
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
        const Hm = this.pending.get(mm);
        if (!0 === (null === Hm || void 0 === Hm ? void 0 : Hm.ask)) return;
        const Um = this.Lb(mm, !0);
        Um.recheck = void 0 !== Hm;
        const dm = this.drawn.get(mm);
        if (void 0 !== dm) return Um.held = !0, Um.recheck = !0, void this.fetch(mm, Um, dm);
        this.fetchWanted(mm, Um)
      }
      async refresh() {
        const mm = ++this.refreshes,
          Hm = new Set;
        for (const Am of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const mm of Am) 0 === (mm & Dm.f) && Hm.add(mm);
        const Um = [...Hm];
        let dm;
        try {
          dm = await Promise.all(Um.map((mm => this.wanted(mm))))
        } catch {
          return null
        }
        if (mm !== this.refreshes) return null;
        const xm = {
          resent: 0,
          refetched: 0,
          delivered: Um.filter((mm => this.drawn.has(mm))).length
        };
        return Um.forEach(((mm, Hm) => {
          const {
            url: Um,
            inPlaceOf: Am
          } = dm[Hm], Dm = this.pending.get(mm);
          if (void 0 !== Dm) {
            if (Dm.held || void 0 === Dm.url) return void(Dm.recheck = !0);
            if (Dm.url === Um) return;
            xm.refetched++;
            const Hm = this.Lb(mm, Dm.ask);
            return Hm.recheck = Dm.recheck, void this.fetch(mm, Hm, Um, Am)
          }
          const Bm = this.written.get(mm);
          void 0 === Bm ? this.drawn.get(mm) !== (null !== Um && void 0 !== Um ? Um : void 0) && (xm.resent++, this.fetch(mm, this.Lb(mm, !1), Um, Am)) : Bm.url !== (null !== Um && void 0 !== Um ? Um : "") && (Bm.attempt.recheck = !0)
        })), xm
      }
      taken(mm, Hm) {
        const Um = new Set,
          dm = new Set;
        for (const xm of Array.from(Hm)) 0 === (xm & Fm) ? Um.add(xm) : dm.add((xm & ~Fm) >>> 0);
        for (const [xm, Am] of this.written) Am.seq > mm || (this.written.delete(xm), Um.has(Am.seq) ? this.refusedFile(xm, Am) : this.takenFile(xm, Am, !Am.empty && !dm.has(Am.seq)))
      }
      takenFile(mm, Hm, Um) {
        const {
          attempt: dm
        } = Hm;
        if (Um) {
          var xm;
          this.drawn.set(mm, Hm.url), this.undrawn.delete(mm), Hm.failed ? this.broken.add(mm) : this.broken.delete(mm), void 0 !== dm.inPlaceOf ? this.refusedPack.set(mm, dm.inPlaceOf) : dm.held || this.refusedPack.delete(mm), null === (xm = this.onTaken) || void 0 === xm || xm.call(this, mm, !0);
          const Um = this.pending.get(mm);
          if (!0 === (null === Um || void 0 === Um ? void 0 : Um.held) && Um.url !== Hm.url) {
            const Um = this.Lb(mm, !0);
            Um.held = !0, Um.recheck = !0, this.fetch(mm, Um, Hm.url)
          }
        } else {
          var Am;
          this.drawn.has(mm) || this.undrawn.add(mm), null === (Am = this.onTaken) || void 0 === Am || Am.call(this, mm, !1)
        }
        dm.recheck && this.resendIfChanged(mm)
      }
      refusedFile(mm, Hm) {
        var Um, dm;
        if (null === (Um = this.onTaken) || void 0 === Um || Um.call(this, mm, !1), this.refusedPack.set(mm, Hm.url), this.pending.has(mm)) return void(null === (dm = this.onPackFileFailed) || void 0 === dm || dm.call(this, mm, Rm(Hm.url)));
        const xm = this.Lb(mm, Hm.attempt.ask);
        xm.recheck = Hm.attempt.recheck, this.afterRefusal(mm, xm, Hm.url)
      }
      async afterRefusal(mm, Hm, Um) {
        var dm;
        let xm;
        try {
          xm = await this.wanted(mm)
        } catch (Am) {
          return void(this.pending.get(mm) === Hm && this.giveUp(mm, Hm, Um, Am))
        }
        this.pending.get(mm) === Hm && (xm.inPlaceOf !== Um ? Hm.ask || (null !== (dm = xm.url) && void 0 !== dm ? dm : void 0) !== this.drawn.get(mm) ? this.fetch(mm, Hm, xm.url, xm.inPlaceOf) : this.pending.delete(mm) : this.fallBack(mm, Hm, Um, Rm(Um)))
      }
      Lb(mm, Hm) {
        const Um = {
          url: void 0,
          ask: Hm,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(mm, Um);
        for (let dm = this.ready.length - 1; dm >= 0; dm--) this.ready[dm].file === mm && this.ready.splice(dm, 1);
        return Um
      }
      async wanted(mm) {
        const Hm = await this.files.url(mm);
        return null !== Hm && this.refusedPack.get(mm) === Hm ? {
          url: await this.files.shippedUrl(mm),
          inPlaceOf: Hm
        } : {
          url: Hm,
          inPlaceOf: void 0
        }
      }
      fetchWanted(mm, Hm) {
        const Um = this.files.url(mm);
        Um instanceof Promise ? Um.then((Um => {
          this.fetchFound(mm, Hm, Um)
        }), (Um => {
          this.pending.get(mm) === Hm && this.giveUp(mm, Hm, "", Um)
        })) : this.fetchFound(mm, Hm, Um)
      }
      fetchFound(mm, Hm, Um) {
        null !== Um && this.refusedPack.get(mm) === Um ? Promise.resolve(this.files.shippedUrl(mm)).then((dm => {
          this.fetch(mm, Hm, dm, Um)
        }), (dm => {
          this.pending.get(mm) === Hm && this.giveUp(mm, Hm, Um, dm)
        })) : this.fetch(mm, Hm, Um)
      }
      fetch(mm, Hm, Um, dm) {
        this.pending.get(mm) === Hm && (Hm.url = Um, Hm.inPlaceOf = dm, null !== Um ? this.load(mm, Hm, Um) : this.buildFile(mm, Hm, "", hm))
      }
      load(mm, Hm, Um) {
        const dm = this.Gh.get(mm);
        (null === dm || void 0 === dm ? void 0 : dm.url) !== Um ? this.fetchFile(Um).then((dm => {
          var xm, Am;
          this.pending.get(mm) === Hm && (this.keptTotal += dm.byteLength - (null !== (xm = null === (Am = this.Gh.get(mm)) || void 0 === Am ? void 0 : Am.glb.byteLength) && void 0 !== xm ? xm : 0), this.Gh.set(mm, {
            url: Um,
            glb: dm
          }), this.buildFile(mm, Hm, Um, dm))
        }), (dm => {
          this.pending.get(mm) === Hm && this.fallBack(mm, Hm, Um, dm)
        })) : this.buildFile(mm, Hm, Um, dm.glb)
      }
      buildFile(mm, Hm, Um, dm) {
        let xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Am = dm.byteLength > 0 && (0, Dm.n)(Um) ? (mm | Dm.e) >>> 0 : mm;
        this.queueRecord(mm, Hm, Um, dm, this.build(Am, dm), xm)
      }
      queueRecord(mm, Hm, Um, dm, Am, Dm) {
        Am.then((Am => {
          if (this.pending.get(mm) !== Hm) return;
          if (xm.y + (0, xm.Pe)(Am.byteLength) > xm.ad) return void this.ringRefused(mm, Hm, Um, new bm(`${lm(Um)}'s record is ${Am.byteLength-Bm.d} bytes, past the cmd ring's ${xm.ad}`), Dm);
          const Pm = {
            file: mm,
            url: Um,
            payload: Am,
            glb: dm,
            attempt: Hm
          };
          Dm ? this.ready.unshift(Pm) : this.ready.push(Pm)
        }))
      }
      async fallBack(mm, Hm, Um, dm) {
        var xm;
        let Am = null,
          Dm = dm;
        try {
          Am = await this.files.shippedUrl(mm)
        } catch (Bm) {
          Dm = Bm
        }
        this.pending.get(mm) === Hm && (null !== Am && Am !== Um ? (null === (xm = this.onPackFileFailed) || void 0 === xm || xm.call(this, mm, dm), Hm.ask || this.drawn.get(mm) !== Am ? (Hm.url = Am, Hm.inPlaceOf = Um, this.load(mm, Hm, Am)) : this.pending.delete(mm)) : this.giveUp(mm, Hm, Um, Dm))
      }
      ringRefused(mm, Hm, Um, dm) {
        let xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, Dm.n)(Um) ? this.fallBack(mm, Hm, Um, dm): this.giveUp(mm, Hm, Um, dm, xm)
      }
      giveUp(mm, Hm, Um, xm) {
        let Am = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: mm,
          url: lm(Um),
          error: xm,
          startup: this.startupLeft.has(mm)
        }), Hm.ask || !this.drawn.has(mm) ? (0, dm.R)(xm) ? this.queueRecord(mm, Hm, Um, hm, Promise.resolve((0, Bm.n)(mm, (0, Pm.g)(xm))), Am) : this.buildFile(mm, Hm, Um, hm, Am) : this.pending.delete(mm)
      }
      async resendIfChanged(mm) {
        var Hm;
        if (0 !== (mm & Dm.f)) return;
        let Um;
        try {
          Um = await this.wanted(mm)
        } catch {
          return
        }(null !== (Hm = Um.url) && void 0 !== Hm ? Hm : void 0) === this.drawn.get(mm) || this.pending.has(mm) || this.written.has(mm) || this.fetch(mm, this.Lb(mm, !1), Um.url, Um.inPlaceOf)
      }
      drain(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === mm) return;
        let Um = 0,
          dm = 0;
        for (; dm < this.ready.length && Um < 262144;) {
          const Dm = this.ready[dm];
          if (this.written.has(Dm.file)) {
            dm++;
            continue
          }
          const Pm = this.nextSeq;
          new DataView(Dm.payload.buffer, Dm.payload.byteOffset, Dm.payload.byteLength).setUint32(Bm.g, Pm, !0);
          const hm = Dm.attempt.held && Dm.glb.byteLength > 0 && this.drawn.get(Dm.file) === Dm.url;
          if (mm(Lm, hm ? 1 : 0, Dm.payload)) {
            if (this.nextSeq = Pm >= Fm - 1 ? 1 : Pm + 1, this.ready.splice(dm, 1), Um += Dm.payload.byteLength, this.pending.delete(Dm.file), this.startupLeft.delete(Dm.file), this.written.set(Dm.file, {
                seq: Pm,
                url: Dm.url,
                empty: 0 === Dm.glb.byteLength,
                failed: (0, Bm.j)(Dm.payload),
                attempt: Dm.attempt
              }), Dm.glb.byteLength > 0) try {
              var xm;
              null === (xm = this.onWritten) || void 0 === xm || xm.call(this, Dm.file, Dm.glb)
            } catch (Am) {
              console.warn("ModelFeed: reading the file's images failed", Am)
            }
          } else {
            if (null === Hm || 0 === Dm.glb.byteLength || Hm(Dm.payload.byteLength)) return;
            this.ready.splice(dm, 1);
            const mm = new bm(`${lm(Dm.url)}'s record is ${Dm.payload.byteLength-Bm.d} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(Dm.file, Dm.attempt, Dm.url, mm, !0)
          }
        }
      }
    }

    function Rm(mm) {
      return new am(`presentation refused ${lm(mm)}`)
    }

    function lm(mm) {
      return mm.startsWith("data:") ? `${mm.slice(0,Math.min(Math.max(mm.indexOf(","),5),64))},...` : mm
    }
  },
  42783: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm,
      f: () => Am,
      j: () => Fm,
      n: () => Bm,
      o: () => Lm,
      q: () => Pm
    });
    var dm = Um(4164),
      xm = Um(6815);
    const Am = 2147483648,
      Dm = 1073741824;

    function Bm(mm) {
      return mm.startsWith("data:")
    }

    function Pm(mm) {
      let {
        onTableFailed: Hm,
        packUrl: Um
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Lm().catch((mm => {
        null === Hm || void 0 === Hm || Hm(mm)
      }));
      const dm = async Hm => (await Lm()).fileUrl((Hm & ~Am) >>> 0, mm);
      return {
        startup: [],
        url: async mm => {
          if (Um && 0 === (mm & Am)) {
            const Hm = await Lm(),
              dm = Hm.filePackName(mm),
              xm = null === dm || "lifeform" === Hm.fileSource(mm) ? null : Um(dm);
            if (null !== xm) return xm
          }
          return dm(mm)
        },
        shippedUrl: dm
      }
    }

    function Lm() {
      return Um.e(60).then((() => Um(46135)))
    }
    async function Fm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return mm.startsWith("data:") ? (0, xm.d)(mm.slice(mm.indexOf(",") + 1), Hm) : (0, dm.J)(mm, {
        spare: Hm
      })
    }
  },
  42787: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Lm,
      g: () => Fm,
      j: () => Rm,
      m: () => lm,
      n: () => am,
      r: () => bm,
      t: () => km
    });
    const dm = 826427981,
      xm = 0,
      Am = 1,
      Dm = 2,
      Bm = 44,
      Pm = 58,
      Lm = 8,
      Fm = 4;

    function hm(mm, Hm, Um) {
      const xm = (new TextEncoder).encode(Um),
        Am = Lm + 4 * (Hm.length + 2),
        Dm = new Uint8Array(Am + (xm.byteLength + 3 & -4)),
        Bm = new DataView(Dm.buffer);
      return Bm.setUint32(0, mm, !0), Bm.setUint32(Lm, dm, !0), Hm.forEach(((mm, Hm) => {
        Bm.setUint32(Lm + 4 * (Hm + 1), mm, !0)
      })), Bm.setUint32(Am - 4, xm.byteLength, !0), Dm.set(xm, Am), Dm
    }

    function bm(mm, Hm) {
      return hm(mm, [Dm], Hm)
    }

    function am(mm, Hm) {
      return hm(mm, [Am, Pm], Hm)
    }

    function km(mm, Hm) {
      return hm(mm, [Am, Bm], Hm)
    }

    function Rm(mm) {
      const Hm = Lm;
      if (mm.byteLength < Hm + 8) return !1;
      const Um = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
      return Um.getUint32(Hm, !0) === dm && Um.getUint32(Hm + 4, !0) !== xm
    }

    function lm(mm) {
      const Hm = Lm;
      if (mm.byteLength < Hm + 12) return !1;
      const Um = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
      return Um.getUint32(Hm, !0) === dm && Um.getUint32(Hm + 4, !0) === Am && Um.getUint32(Hm + 8, !0) === Bm
    }
  },
  42539: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm,
      h: () => Fm,
      i: () => Dm,
      j: () => Pm
    });
    var dm = Um(42338);
    class xm extends Error {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${mm}: the module trapped${Um?" in an earlier call":""}: ${String(Hm)}`, {
          cause: Hm
        }), this.site = mm, this.trap = Hm, this.earlier = Um, this.name = "ModuleTrapError", Hm instanceof Error && void 0 !== Hm.stack && (this.stack = `${this.name}: ${this.message}\n${Hm.stack}`)
      }
    }
    const Am = new WeakMap;

    function Dm(mm) {
      return Am.has(mm)
    }

    function Bm(mm, Hm) {
      Am.has(mm) || Am.set(mm, Hm)
    }

    function Pm(mm, Hm) {
      return !!(0, dm.e)(Hm) && (Bm(mm, Hm), !0)
    }
    const Lm = [
      ["error", mm => mm.error],
      ["unhandledrejection", mm => mm.reason]
    ];

    function Fm(mm, Hm, Um) {
      let Dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return Am.has(mm) ? Promise.reject(new xm(Hm, Am.get(mm), !0)) : new Promise(((Am, Pm) => {
        const Fm = Um => {
            Bm(mm, Um), am(), Pm(new xm(Hm, Um))
          },
          hm = mm => {
            mm instanceof WebAssembly.RuntimeError ? Fm(mm) : (am(), Pm(mm))
          },
          bm = Lm.map((mm => {
            let [Hm, Um] = mm;
            return [Hm, mm => {
              const Hm = Um(mm);
              (0, dm.e)(Hm) && Fm(Hm)
            }]
          })),
          am = () => {
            for (const [mm, Hm] of bm) null === Dm || void 0 === Dm || Dm.removeEventListener(mm, Hm)
          };
        for (const [mm, Hm] of bm) null === Dm || void 0 === Dm || Dm.addEventListener(mm, Hm);
        let km;
        try {
          km = Um()
        } catch (Rm) {
          return void hm(Rm)
        }
        km.then((mm => {
          am(), Am(mm)
        }), hm)
      }))
    }
  },
  42644: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Km,
      C: () => Ym,
      D: () => dH,
      H: () => UH,
      I: () => xH,
      L: () => zm,
      M: () => rm,
      P: () => om,
      c: () => Tm,
      d: () => em,
      g: () => im,
      h: () => fm,
      k: () => Wm,
      m: () => Vm,
      o: () => Om,
      p: () => ym,
      t: () => gm,
      v: () => Qm,
      y: () => Mm
    });
    var dm = Um(906),
      xm = Um(8576),
      Am = Um(42652),
      Dm = Um(42654);
    const Bm = 1,
      Pm = 18,
      Lm = 19,
      Fm = 20,
      hm = 21,
      bm = 22,
      am = 25,
      km = 23,
      Rm = 24,
      lm = {
        [Bm]: "link",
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
        [Pm]: "retry linked",
        [Lm]: "fallback linked",
        [Fm]: "fallback failed",
        [hm]: "link stalled",
        [bm]: "link left pending",
        [km]: "moved to general",
        [Rm]: "moved to unlit",
        [am]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function Im(mm, Hm, Um) {
      return mm === Pm ? "program retry" : mm === Bm ? "program link" : mm === hm ? "program link stall" : mm === bm ? "program link pending" : mm === am ? "program preview link pending" : mm === Lm || mm === Fm || mm === km || mm === Rm ? `program ${Hm} ${Um}` : "program"
    }
    const Nm = 6,
      sm = 7,
      pm = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [Nm]: "meshes pack retry recovered",
        [sm]: "meshes pack retry failed"
      };

    function Mm(mm, Hm) {
      return mm !== xm.I.RenderInternal ? null : Hm === Nm ? "recovered" : Hm === sm ? "failed" : null
    }

    function Km(mm, Hm) {
      return void 0 !== mm && null !== Hm && mm.includes("model code") ? `${Hm} pack: ${mm}` : mm
    }

    function Qm(mm) {
      return "recovered" === mm ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const qm = {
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
      cm = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      Xm = 13,
      tm = 14,
      jm = 15,
      Zm = {
        [Xm]: "underwater twins path",
        [jm]: "underwater twins built"
      };

    function Cm(mm) {
      return mm >>> 8 & 15
    }

    function nm(mm) {
      var Hm;
      return null !== (Hm = dm.nc[mm - 1]) && void 0 !== Hm ? Hm : null
    }

    function om(mm, Hm) {
      if (mm !== xm.I.RenderSerialLinks || (255 & Hm) !== Xm) return null;
      const Um = Cm(Hm);
      if (0 === Um) return "twins_on";
      const dm = nm(Um);
      return null === dm ? null : `twins_off_${dm}`
    }

    function zm(mm) {
      var Hm;
      const Um = null === (Hm = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== mm && void 0 !== mm ? mm : "")) || void 0 === Hm ? void 0 : Hm[1];
      return null !== Um && void 0 !== Um ? Um : null
    }
    const Jm = {
        11: "none read after view",
        12: "some read after view"
      },
      um = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...Jm,
        ...Zm,
        [tm]: "underwater twins tripped"
      },
      Tm = 16,
      em = 17,
      Sm = 5;

    function rm(mm, Hm, Um) {
      return mm === xm.I.RenderSerialLinks && (Hm & (1 << Sm) - 1) === Um ? Hm >>> Sm : null
    }

    function gm(mm, Hm) {
      return mm === xm.I.RenderSerialLinks && (255 & Hm) === tm
    }

    function ym(mm, Hm) {
      return mm === xm.I.RenderSerialLinks && (void 0 !== Zm[255 & Hm] || null !== rm(mm, Hm, Tm) || null !== rm(mm, Hm, em))
    }
    const Em = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function Vm(mm, Hm) {
      return mm === xm.I.RenderSerialLinks && void 0 !== Jm[Hm]
    }

    function Wm(mm, Hm) {
      return mm === xm.I.RenderInternal && (Hm >>> 8 & 255) === bm
    }

    function Om(mm, Hm) {
      return mm === xm.I.RenderInternal && (Hm >>> 8 & 255) === am
    }

    function fm(mm, Hm) {
      return mm === xm.I.RenderSerialLinks && void 0 !== Em[15 & Hm]
    }
    const Gm = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function wm(mm, Hm) {
      var Um;
      return null !== (Um = mm[Hm]) && void 0 !== Um ? Um : (0, Dm.d)(Hm)
    }

    function Ym() {
      return (0, Dm.d)((0, Am.e)())
    }

    function im(mm, Hm) {
      switch (mm) {
        case xm.I.RenderSceneRowNotDrawn:
          return {
            words: ` ${wm(qm,Hm)}`, instance: String(Hm), group: String(mm)
          };
        case xm.I.RenderChunkMeshNotDrawn: {
          const Um = 0 === (128 & Hm) ? "" : " shortage",
            dm = Hm >>> 8;
          return {
            words: ` ${wm(cm,127&Hm)}${Um}${0===dm?"":` kind ${(0,Dm.d)(dm)}`}`,
            instance: String(Hm),
            group: String(mm)
          }
        }
        case xm.I.RenderInternal: {
          const Um = wm(pm, 255 & Hm),
            dm = Hm >>> 8 & 255;
          if (0 === dm) {
            const dm = Mm(mm, Hm);
            return null !== dm ? {
              words: ` ${Um}`,
              instance: String(Hm),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: dm
              }
            } : {
              words: ` ${Um}`,
              instance: String(Hm),
              group: String(mm)
            }
          }
          const xm = wm(lm, dm),
            Am = Hm >>> 16;
          return {
            words: ` ${Um} ${xm} program ${(0,Dm.d)(Am)}`,
            instance: `${Um} ${xm} ${Am}`,
            group: Im(dm, xm, Um),
            gpuDetails: {
              programFailure: xm,
              program: String(Am)
            }
          }
        }
        case xm.I.RenderSerialLinks: {
          if (fm(mm, Hm)) {
            const mm = function(mm) {
              const Hm = (Hm, Um) => (0, Dm.d)(mm >>> Hm & (1 << Um) - 1),
                Um = mm >>> 30 & 1 ? " restored" : "";
              return `link census ${Em[15&mm]} linked ${Hm(22,8)} failed ${Hm(4,6)} retried ${Hm(10,6)} fallback ${Hm(16,6)}${Um}`
            }(Hm);
            return {
              words: ` ${mm}`,
              instance: String(15 & Hm),
              group: "link census",
              gpuDetails: {
                linkCensus: mm
              }
            }
          }
          const Um = 255 & Hm;
          if (Um === tm || void 0 !== Zm[Um]) {
            const xm = wm(um, Um),
              Am = Um === tm ? function(mm) {
                var Hm;
                const Um = Cm(mm),
                  xm = {
                    twinsTrip: null !== (Hm = nm(Um)) && void 0 !== Hm ? Hm : String(Um)
                  },
                  Am = dm.mc[(mm >>> 12 & 15) - 1];
                return void 0 !== Am && (xm.twinsCall = Am, xm.twinsCallMs = String(mm >>> 16)), xm
              }(Hm) : void 0;
            return {
              words: ` ${xm}`,
              instance: String(Um),
              group: String(mm),
              gpuDetails: {
                serialLinks: xm,
                ...Am
              },
              countContext: Am
            }
          }
          const xm = rm(mm, Hm, Tm),
            Am = rm(mm, Hm, em),
            Bm = null !== xm ? `underwater twins ready ${xm} ms after view` : null !== Am ? `underwater twins slowest step ${Am} ms` : wm(um, Hm);
          return {
            words: ` ${Bm}`,
            instance: String(Hm),
            group: String(mm),
            gpuDetails: {
              serialLinks: Bm
            }
          }
        }
        case xm.I.RenderGlErrorAfterRestore: {
          const Um = wm(Gm, 65535 & Hm),
            dm = Hm >>> 16,
            xm = 65535 !== dm;
          return {
            words: ` ${Um}${xm?` program ${(0,Dm.d)(dm)}`:""}`,
            instance: String(Hm),
            group: String(mm),
            gpuDetails: xm ? {
              glError: Um,
              program: String(dm)
            } : {
              glError: Um
            }
          }
        }
        default:
          return null
      }
    }
    const mH = 2,
      HH = new Map;

    function UH(mm) {
      let {
        group: Hm,
        instance: Um
      } = mm, dm = HH.get(Hm);
      return void 0 === dm && (dm = [], HH.set(Hm, dm)), !dm.includes(Um) && (dm.length >= mH || (dm.push(Um), !1))
    }

    function dH() {
      return HH.size > 0
    }

    function xH() {
      HH.clear()
    }
  },
  42747: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Xm,
      e: () => zm
    });
    var dm = Um(6447),
      xm = Um(6449),
      Am = Um(2400),
      Dm = Um(17),
      Bm = Um(7319),
      Pm = Um(6359),
      Lm = Um(936),
      Fm = Um(25),
      hm = (Um(6413), Um(6425));
    const bm = "lowFullModelDraw";

    function am() {
      const mm = (0, Lm.x)(),
        Hm = null === mm ? void 0 : function(mm) {
          return "adreno_6" === mm ? (0, hm.e)() ? .1 : 1 : "adreno_7" === mm ? .1 : void 0
        }(mm);
      return void 0 !== Hm && function() {
        const mm = Fm.f.getItem(bm);
        if ("number" === typeof mm && mm >= 0 && mm < 1) return mm;
        const Hm = Math.random();
        return Fm.f.setItem(bm, Hm), Hm
      }() >= Hm
    }
    var km = Um(8576),
      Rm = Um(42755),
      lm = Um(42758),
      Im = Um(11086);

    function Nm(mm, Hm) {
      const Um = lm.o[Hm.policy];
      if (void 0 !== Hm.builtIn) return mm.setShaderPackPreset((0, dm.f)(Hm.builtIn, Hm.plantless), Um);
      const xm = (0, Im.b)(Hm.variants);
      return mm.setShaderPack(xm.variantFlags, xm.hooks, xm.moduleCodes, (0, lm.L)(Hm.layers), Um, Hm.keepCircleShadows)
    }
    var sm = Um(42764);
    const pm = 0,
      Mm = 1,
      Km = 2,
      Qm = 3,
      qm = 4,
      cm = "shaderPack:failedToCompile";
    class Xm extends Error {
      constructor(mm) {
        super(`the shader pack can't run in this game: ${mm}`), this.messageKey = mm, this.name = "ShaderPackJoinError"
      }
    }
    let tm = !1;
    const jm = "strict";

    function Zm(mm) {
      var Hm;
      return null !== (Hm = mm.harnessPolicy) && void 0 !== Hm ? Hm : jm
    }
    class Cm {
      constructor(mm) {
        this.deps = mm, this.pagePack = void 0, this.loaded = null, this.policy = jm, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = mm.load().catch((Hm => (mm.warn("the shader pack could not load: the game draws without it", Hm), {
          status: "none"
        }))).then((async mm => (this.loaded = mm, "active" === mm.status && (this.handOverToPreviews(mm.pack, Zm(mm)), this.policy = await this.homePolicy(mm), this.handOver()), mm)))
      }
      async join(mm) {
        this.leave();
        const Hm = this.game,
          [Um, Am] = await Promise.all([this.pagePack, this.policyOf(mm)]);
        if (Hm !== this.game || "none" === Um.status || tm) return null;
        const Dm = "active" === Um.status ? (0, dm.q)(Um.pack, Am) : (0, xm.t)(Um.variants, Am);
        if (Dm && "active" === Um.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (Dm) {
          const mm = this.cantRun(Um, Am);
          if (null !== mm) return mm
        } else if ("blocked" === Um.status || null === this.packCore()) return null;
        return this.policy = Am, this.handOver(), Dm && this.refused ? cm : (this.joined = !0, this.offInThisGame = !Dm, null)
      }
      async joinWithoutGame() {
        this.leave();
        const mm = await this.pagePack;
        if ("active" !== mm.status || tm) return;
        const Hm = Zm(mm);
        Hm !== this.policy && (this.policy = Hm, this.handOver())
      }
      async replay(mm) {
        var Hm;
        const Um = this.join(mm);
        this.replayGame = this.game;
        const dm = await Um;
        null === dm ? (await (null === (Hm = this.deps.looks) || void 0 === Hm ? void 0 : Hm.ensure(this.joinedGlLook()).catch((mm => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", mm)
        }))), this.playable()) : this.deps.failInGame(dm, !1)
      }
      cantRun(mm, Hm) {
        const {
          noWebGpu: Um
        } = this.deps, dm = this.packCore();
        if ("blocked" === mm.status) {
          return "shaderPack:failedUnchecked" === mm.messageKey && null === dm && Um.noAdapter ? Um.messageKey : mm.messageKey
        }
        return this.refused || this.failedPolicies.has(Hm) ? cm : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !tm
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const mm = this.codeInJoinedGame();
        return null === mm ? null : (0, sm.g)(mm, this.policy)
      }
      implInJoinedGame() {
        const mm = this.codeInJoinedGame();
        return null === mm ? null : (0, sm.e)(mm)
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
          if (this.playing = !0, this.failedWhileJoining) this.fail(cm);
          else {
            null !== this.couldntRun ? this.notify(Bm.d, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [mm, Hm] of this.fallbackPolicies) Hm.has(this.policy) && this.notifyFallback(mm)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(mm) {
        for (const {
            code: Hm,
            detail: Um
          }
          of mm) {
          if (Hm !== km.I.RenderShaderPackNotRun) continue;
          const mm = 255 & Um;
          if (null === this.deps.looks || mm === Qm) switch (mm) {
            case pm:
              this.refused = !0, this.failed();
              break;
            case Mm:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case Km:
            case qm: {
              const Hm = mm === qm ? "sky" : "model";
              let Um = this.fallbackPolicies.get(Hm);
              Um || (Um = new Set, this.fallbackPolicies.set(Hm, Um)), Um.add(this.policy), this.playing && this.notifyFallback(Hm);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (tm) return;
        tm = !0, this.deps.droppedToClassic();
        const {
          looks: mm,
          core: Hm,
          previews: Um
        } = this.deps, dm = () => {
          for (const mm of [Hm, Um]) null !== mm && mm.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === mm) return void dm();
        (async () => {
          for (let Um = 1;; Um++) try {
            return void await mm.ensure("classic")
          } catch (Hm) {
            if (3 === Um) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", Hm);
            await (0, Am.c)(2e3)
          }
        })().finally(dm)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(cm) : this.failedWhileJoining = !0)
      }
      fail(mm) {
        const Hm = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(mm, Hm)
      }
      notifyFallback(mm) {
        this.notified.has(mm) || (this.notified.add(mm), this.notify(Bm.k[mm].notice))
      }
      notify(mm, Hm) {
        const Um = this.game;
        this.deps.notify(mm, (() => Um === this.game && this.joined), Hm)
      }
      packCore() {
        const mm = this.loaded;
        return null === this.deps.looks || "active" === (null === mm || void 0 === mm ? void 0 : mm.status) && void 0 !== mm.pack.builtIn ? this.deps.core : null
      }
      handOver() {
        var mm;
        const Hm = this.packCore();
        null !== Hm && "active" === (null === (mm = this.loaded) || void 0 === mm ? void 0 : mm.status) && (Nm(Hm, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(mm, Hm) {
        const {
          previews: Um
        } = this.deps;
        null === Um || null !== this.deps.looks && void 0 === mm.builtIn || Nm(Um, {
          ...mm,
          policy: Hm
        })
      }
      homePolicy(mm) {
        const Hm = this.deps.likelyGame();
        return null !== mm.harnessPolicy || null === Hm ? Promise.resolve(Zm(mm)) : this.policyOf(Hm)
      }
      policyOf(mm) {
        return this.deps.policyOf(mm).catch((mm => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", mm), jm)))
      }
    }
    const nm = "wasmShaderPackNotice";
    let om = !1;

    function zm(mm, Hm, xm, Am, Lm) {
      let Fm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const hm = "compatibility_mode" === (null === Lm || void 0 === Lm ? void 0 : Lm.reason),
        bm = hm ? null : mm,
        km = hm ? null : Hm,
        lm = Promise.all([Promise.resolve().then((() => Um(6392))), Promise.resolve().then((() => Um(6431)))]).then((mm => {
          let [{
            noteShaderPackPresetRenderer: Hm
          }, {
            noteShaderPackPresetV2Renderer: Um,
            presetV2RendererOf: dm
          }] = mm;
          Hm((() => Promise.resolve(null !== bm && "webgpu" === (null === Lm || void 0 === Lm ? void 0 : Lm.backend)))), Um(dm(null !== bm, Lm))
        })).catch((mm => {
          Am("the shader pack preset test could not load", mm)
        }));
      return om || (om = !0, Dm.l.subscribe(nm, (mm => {
        let {
          translationKey: Hm,
          stillCurrent: Um,
          reasonKey: dm
        } = mm;
        Um() && Dm.l.Oh("chat", (0, Bm.o)(Hm, dm))
      }))), new Cm({
        load: async () => (await lm, async function(mm, Hm) {
          const {
            shaderPackPage: xm,
            harnessShaderPackMode: Am
          } = await Um.e(166).then((() => Um(43023))), Dm = await xm.load();
          if ("active" !== Dm.status) return Dm;
          const {
            pack: Bm
          } = Dm;
          if (void 0 !== Bm.builtIn) {
            if (null !== mm) {
              if (tm) return {
                status: "none"
              };
              try {
                await mm.ensure("low")
              } catch (Lm) {
                return Hm("WebGL2's built-in Low look did not load: the page draws the default's", Lm), {
                  status: "none"
                }
              }
            }
            const Um = (0, dm.l)(Bm.builtIn) && (null !== mm || am());
            return {
              status: "active",
              pack: {
                builtIn: Bm.builtIn,
                plantless: Um
              },
              harnessPolicy: Am()
            }
          }
          const {
            shaderPackTextures: Pm
          } = await Um.e(167).then((() => Um(11078)));
          return {
            status: "active",
            pack: {
              variants: Bm.variants,
              layers: Pm().layers,
              keepCircleShadows: Bm.keepCircleShadows
            },
            harnessPolicy: Am()
          }
        }(Fm, Am)),
        policyOf: Jm,
        likelyGame: Rm.i,
        core: bm,
        previews: km,
        noWebGpu: xm,
        notify: (mm, Hm, Um) => {
          const dm = {
            translationKey: mm,
            stillCurrent: Hm,
            reasonKey: Um
          };
          Dm.l.Oh(nm, dm, !0)
        },
        failInGame: (mm, Hm) => {
          Hm && Promise.all([Um.e(166), Um.e(328)]).then((() => Um(44886))).then((mm => {
            let {
              reportShaderPackFailedInGame: Hm
            } = mm;
            Hm()
          })).catch((mm => {
            Am("the shader pack's failure could not be reported", mm)
          })), Dm.l.Oh(Bm.g, mm)
        },
        looks: Fm,
        droppedToClassic: () => {
          (0, Pm.g)(), Promise.all([Um.e(166), Um.e(328)]).then((() => Um(44886))).then((mm => {
            let {
              reportLowDroppedToClassic: Hm
            } = mm;
            Hm()
          })).catch((mm => {
            Am("the built-in Low's drop to the default look could not be reported", mm)
          }))
        },
        warn: Am
      })
    }
    async function Jm(mm) {
      var Hm;
      const [{
        shaderPackPage: dm,
        harnessShaderPackMode: xm
      }, {
        getShaderPackPolicy: Am
      }] = await Promise.all([Um.e(166).then((() => Um(43023))), Um.e(329).then((() => Um(54940)))]);
      return await dm.load(), null !== (Hm = xm()) && void 0 !== Hm ? Hm : Am(mm)
    }
  },
  42662: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm,
      f: () => Am
    });
    var dm = Um(8570);
    const xm = new Map([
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

    function Am(mm) {
      const Hm = xm.get(mm >>> dm.Kd.STORE_SHIFT);
      return void 0 === Hm ? "unnamed store full" : `${Hm} full at ${mm&dm.Kd.ROWS}`
    }

    function Dm(mm) {
      return "store " + (mm >>> dm.Kd.STORE_SHIFT)
    }
  },
  42796: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Bm,
      e: () => lm,
      g: () => Pm,
      j: () => Lm,
      k: () => Fm,
      n: () => bm
    });
    var dm = Um(42403),
      xm = Um(42798);
    const Am = "atlas:",
      Dm = 3e4;
    class Bm extends Error {
      constructor(mm, Hm) {
        super(`fetching ${mm} answered HTTP ${Hm}`), this.url = mm, this.status = Hm, this.name = "TerrainTextureFetchError"
      }
    }

    function Pm(mm) {
      if (!mm.startsWith(Am)) return null;
      const Hm = Number(mm.slice(Am.length));
      return Number.isInteger(Hm) && Hm >= 0 ? Hm : null
    }
    async function Lm() {
      const mm = await Um.e(9).then((() => Um(40298)));
      return {
        atlasSheets: mm.blockAtlasUrls,
        texture: Hm => {
          var Um, dm, Am;
          return null !== (Um = null !== (dm = null !== (Am = mm.animatedBlockTextures[Hm]) && void 0 !== Am ? Am : mm.rotatedBlockTextures[Hm]) && void 0 !== dm ? dm : xm.b[Hm]) && void 0 !== Um ? Um : null
        }
      }
    }
    async function Fm(mm) {
      const Hm = new AbortController,
        Um = setTimeout((() => {
          Hm.abort(new DOMException(`${mm} took over ${Dm} ms`, "TimeoutError"))
        }), Dm);
      let dm;
      try {
        const Um = await fetch(mm, {
          signal: Hm.signal
        });
        if (!Um.ok) throw new Bm(mm, Um.status);
        dm = await Um.blob()
      } finally {
        clearTimeout(Um)
      }
      const xm = await createImageBitmap(dm, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return bm(xm)
      } finally {
        xm.close()
      }
    }
    const hm = 8192;

    function bm(mm) {
      const {
        width: Hm,
        height: Um
      } = mm, xm = Math.max(1, Math.min(Um, hm)), Am = (0, dm.h)(Hm, xm, {
        willReadFrequently: !0
      });
      if (!Am) throw new Error("no 2D context to read the texture back");
      Am.globalCompositeOperation = "copy";
      const Dm = new Uint8Array(Hm * Um * 4);
      for (let dm = 0; dm < Um; dm += xm) {
        const Bm = Math.min(xm, Um - dm);
        Am.drawImage(mm, 0, dm, Hm, Bm, 0, 0, Hm, Bm), Dm.set(Am.getImageData(0, 0, Hm, Bm).data, dm * Hm * 4)
      }
      return {
        width: Hm,
        height: Um,
        pixels: Dm
      }
    }
    async function am(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fm;
      const dm = [],
        xm = await Promise.all(mm.map((async mm => {
          var xm, Dm;
          const Bm = null !== (xm = null === (Dm = Hm.decoded) || void 0 === Dm ? void 0 : Dm.call(Hm, mm)) && void 0 !== xm ? xm : null,
            Lm = null === Bm ? function(mm, Hm) {
              if (mm.startsWith(Am)) {
                var Um;
                const dm = Pm(mm);
                return null === dm ? null : null !== (Um = Hm.atlasSheets[dm]) && void 0 !== Um ? Um : null
              }
              return Hm.texture(mm)
            }(mm, Hm) : null,
            Fm = null !== Bm && void 0 !== Bm ? Bm : null === Lm ? null : Um(Lm);
          if (null === Fm) return dm.push({
            name: mm,
            url: Lm,
            error: new Error(`no URL for terrain texture ${mm}`)
          }), null;
          try {
            const Hm = await Fm;
            if (Hm.pixels.byteLength !== Hm.width * Hm.height * 4) throw new Error(`decoded ${Hm.pixels.byteLength} bytes for ${Hm.width}x${Hm.height} texels`);
            return {
              name: mm,
              texture: Hm
            }
          } catch (hm) {
            return dm.push({
              name: mm,
              url: Lm,
              error: hm
            }), null
          }
        }))),
        Dm = xm.filter((mm => null !== mm)),
        Bm = new Uint32Array(2 * Dm.length);
      Dm.forEach(((mm, Hm) => {
        let {
          texture: Um
        } = mm;
        Bm[2 * Hm] = Um.width, Bm[2 * Hm + 1] = Um.height
      }));
      return {
        handOver: {
          names: Dm.map((mm => {
            let {
              name: Hm
            } = mm;
            return Hm
          })),
          textures: Dm.map((mm => {
            let {
              texture: Hm
            } = mm;
            return Hm.pixels
          })),
          sizes: Bm
        },
        failures: dm
      }
    }
    const km = [2e3, 1e4, 3e4, 6e4, 12e4];

    function Rm() {}
    class lm {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : km,
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = mm, this.retryMs = Hm, this.keepBelow = Um, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lm,
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const dm = ++this.started,
          xm = {
            decode: Um.decode,
            wholeAtlas: Um.wholeAtlas
          };
        return this.loadAndHandOver(Hm, xm, mm, (() => {
          var mm;
          return dm < this.landed || !1 === (null === (mm = Um.wanted) || void 0 === mm ? void 0 : mm.call(Um))
        }), {
          onTaken: (mm, Um) => {
            this.landed = dm, this.current = {
              mine: dm,
              sources: Hm,
              load: xm,
              Gh: mm,
              failed: Um
            }
          }
        })
      }
      restore(mm) {
        var Hm;
        const Um = this.current;
        if (null === Um) return Promise.resolve(null);
        if ((null === (Hm = this.restoring) || void 0 === Hm ? void 0 : Hm.mine) === Um.mine) return this.restoring.done;
        const dm = {
          mine: Um.mine,
          done: this.restoreLanded(Um, mm).finally((() => {
            this.restoring === dm && (this.restoring = null)
          }))
        };
        return this.restoring = dm, dm.done
      }
      async restoreLanded(mm, Hm) {
        const Um = () => this.landed !== mm.mine,
          {
            Gh: dm
          } = mm;
        if (null !== dm) return this.stopped() ? null : this.core.setTerrainTextures(dm.names, dm.textures, dm.sizes);
        let xm = Hm;
        for (let Am = 0;; Am++) {
          const Hm = this.retryMs.at(Am),
            dm = {
              allOrNothingExcept: void 0 === Hm ? void 0 : mm.failed
            },
            Dm = await this.loadAndHandOver(mm.sources, mm.load, xm, Um, dm);
          if (!1 !== Dm || void 0 === Hm || this.stopped()) return Dm;
          if (xm = Rm, await new Promise((mm => {
              setTimeout(mm, Hm)
            })), Um()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(mm, Hm, Um, dm) {
        let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const Am = this.core.terrainTextureNames();
        var Dm;
        if (0 === Am.length) return null === (Dm = xm.onTaken) || void 0 === Dm || Dm.call(xm, null, new Set), !0;
        let Bm, Lm;
        try {
          Bm = await mm(), Lm = await am(Am, Bm, Hm.decode)
        } catch (lm) {
          return dm() ? null : (Um({
            name: null,
            url: null,
            error: lm
          }), !1)
        }
        if (dm() || this.stopped()) return null;
        for (const Pm of Lm.failures) Um(Pm);
        const Fm = xm.allOrNothingExcept;
        if (void 0 !== Fm && Lm.failures.some((mm => {
            let {
              name: Hm
            } = mm;
            return null === Hm || !Fm.has(Hm)
          })) || !0 === Hm.wholeAtlas && Lm.failures.some((mm => {
            let {
              name: Hm
            } = mm;
            return null === Hm || null !== Pm(Hm)
          }))) return !1;
        const {
          handOver: hm
        } = Lm, bm = function(mm) {
          return mm.textures.reduce(((mm, Hm) => mm + Hm.byteLength), 0)
        }(hm) < this.keepBelow, km = this.core.setTerrainTextures(hm.names, hm.textures, hm.sizes, bm ? void 0 : () => {
          !async function(mm, Hm) {
            await Hm;
            for (const {
                buffer: dm
              }
              of mm) {
              const mm = dm;
              var Um;
              if (!mm.detached) null === (Um = mm.transfer) || void 0 === Um || Um.call(mm, 0)
            }
          }(hm.textures, Bm.heldUntil)
        });
        if (km) {
          var Rm;
          const mm = new Set(Lm.failures.flatMap((mm => {
            let {
              name: Hm
            } = mm;
            return null === Hm ? [] : [Hm]
          })));
          null === (Rm = xm.onTaken) || void 0 === Rm || Rm.call(xm, bm ? hm : null, mm)
        }
        return km
      }
    }
  },
  42812: (mm, Hm, Um) => {
    function dm(mm) {
      return "fetch" === mm || "timeout" === mm || "integrity" === mm ? "download" : "browser"
    }
    Um.d(Hm, {
      c: () => xm,
      g: () => bm,
      j: () => am,
      l: () => Rm,
      m: () => hm,
      n: () => Fm,
      o: () => km,
      q: () => dm,
      u: () => Lm
    });
    const xm = "https://discord.gg/playbloxd",
      Am = {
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
      Dm = {
        first: "wasmUnsupported:graphicsLostHelpApp",
        still: "wasmUnsupported:stillBlockedHelpApp"
      },
      Bm = {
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
          iphone: Am.iphone,
          chromebook: Am.chromebook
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

    function Pm(mm, Hm, Um) {
      return "noContext" === mm || "openBrowser" === Hm ? Am[Hm] : "app" === Hm ? Dm : Bm[Um]["iphone" === Hm || "chromebook" === Hm ? Hm : "closeBrowser"]
    }

    function Lm(mm, Hm) {
      const Um = "app" === Hm;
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
        help: "memory" === mm ? "wasmUnsupported:memory" + (Um ? "HelpApp" : "Help") : Pm(mm, Hm, "last").first,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back",
        ..."memory" !== mm && {
          noGraphics: mm
        }
      } : {
        icon: "face-dizzy",
        title: Um ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Um ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === mm ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Fm(mm, Hm) {
      return {
        ...Lm(mm, Hm),
        help: Pm(mm, Hm, "last").still
      }
    }

    function hm(mm, Hm, Um) {
      let {
        stillNone: dm,
        keepsTrying: xm,
        framed: Am
      } = Um;
      const Dm = Pm(mm, Hm, Am ? "framed" : "waiting"),
        Bm = {
          ...Lm(mm, Hm),
          help: dm ? Dm.still : Dm.first
        };
      return xm ? {
        ...Bm,
        note: "wasmUnsupported:keepsTrying"
      } : Bm
    }

    function bm(mm, Hm) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: Hm ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: mm.code
        },
        discordLink: Hm,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function am(mm, Hm, Um) {
      const dm = Hm ? "wasmScreens:glOpenLostHelpApp" : Um ? "wasmScreens:glOpenLostHelp" : "wasmScreens:glOpenLostHelpNoDiscord";
      return {
        ...bm(mm, Um),
        help: dm
      }
    }

    function km() {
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

    function Rm(mm, Hm, Um) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: Um ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: mm.reason
        },
        discordLink: null === mm.name,
        confirm: Hm ? "general:reconnect" : mm.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  42652: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Pm,
      i: () => Lm
    });
    var dm = Um(92),
      xm = Um(7503);
    const Am = "webgpuPipeline";

    function Dm(mm) {
      return mm.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let Bm = null;

    function Pm() {
      if (null === Bm) try {
        mm = (0, dm.getBrowserName)(), Hm = (0, dm.getBrowserVersion)(), Um = (0, dm.getOperatingSystem)(), xm = (0, dm.getOperatingSystemVersion)(), Bm = `${mm.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===Hm?"unknown":Dm(Hm)}-${Um}${void 0===xm?"":`_${Dm(xm)}`}`
      } catch (Am) {
        console.warn("The user agent couldn't be read for its browser code", Am), Bm = "unknown"
      }
      var mm, Hm, Um, xm;
      return Bm
    }

    function Lm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const Hm = `WGPU-${Pm()}`,
        dm = (mm, dm) => {
          const {
            reason: Dm,
            message: Bm
          } = dm, Pm = String(Bm);
          if ((0, xm.v)(Dm, Pm)) return;
          const Lm = {
            pipeline: null !== mm && void 0 !== mm ? mm : "",
            reason: String(Dm),
            browserMessage: Pm
          };
          Promise.resolve().then((() => Um(42636))).then((mm => {
            let {
              reportCrash: Um
            } = mm;
            Um({
              kind: "coreError",
              code: Hm,
              site: Am,
              fatal: !1,
              message: `${Lm.pipeline} ${Lm.reason}: ${Lm.browserMessage}`,
              details: Lm,
              error: dm
            })
          })).catch((mm => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", mm)
          }))
        },
        Dm = mm.createRenderPipelineAsync;
      mm.createRenderPipelineAsync = function(mm) {
        return Dm.call(this, mm).catch((Hm => {
          throw dm(mm.label, Hm), Hm
        }))
      };
      const Bm = mm.createComputePipelineAsync;
      mm.createComputePipelineAsync = function(mm) {
        return Bm.call(this, mm).catch((Hm => {
          throw dm(mm.label, Hm), Hm
        }))
      }
    }
  },
  8729: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Rm,
      C: () => Am,
      D: () => Bm,
      G: () => Lm,
      d: () => Dm,
      e: () => xm,
      i: () => hm,
      k: () => bm,
      m: () => lm,
      q: () => Pm,
      s: () => dm,
      v: () => am,
      x: () => km
    });
    const dm = ["public", "unlisted", "private"],
      xm = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      Am = 20,
      Dm = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      Bm = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Pm = ["default", "customSchematic"],
      Lm = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Fm = ["survival", "peaceful", "creative"],
      hm = ["default", "flat", "twoDimensions", "skyGrid"],
      bm = ["dayNight", "fallDamage", "survivalGuns"],
      am = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function km(mm) {
      return Fm.includes(mm)
    }

    function Rm(mm) {
      return hm.includes(mm)
    }
    const lm = ["global", "perLobby", "none"]
  },
  11086: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => jm,
      e: () => Zm,
      h: () => cm,
      i: () => qm
    });
    var dm = Um(6449);
    const xm = 8,
      Am = 3,
      Dm = 1,
      Bm = 2,
      Pm = 4,
      Lm = 8,
      Fm = 16,
      hm = 32,
      bm = 64,
      am = 128,
      km = 256,
      Rm = 512,
      lm = 1024,
      Im = 2048,
      Nm = 4096,
      sm = 16384,
      pm = 32768,
      Mm = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", dm.l, dm.i];

    function Km(mm) {
      if (!mm) return 0;
      const Hm = Mm.indexOf(mm);
      if (Hm <= 0) throw new Error(`"${mm}" is not a shader pack hook function`);
      return Hm
    }

    function Qm(mm) {
      if (0 === mm) return null;
      const Hm = Mm[mm];
      if (void 0 === Hm) throw new Error(`${mm} is not a shader pack hook function id`);
      return Hm
    }

    function qm(mm) {
      const Hm = dm.b.length;
      return {
        strict: mm >= Hm,
        program: dm.b[mm % Hm]
      }
    }

    function cm(mm) {
      return Number(mm.strict) * dm.b.length + dm.b.indexOf(mm.program)
    }

    function Xm(mm) {
      return "" === mm ? [] : mm.split(" ")
    }

    function tm(mm) {
      if (null === mm) return 0;
      if (mm === dm.l) return km;
      if (mm === dm.i) return Rm;
      throw new Error(`"${mm}" is not what bloxdSky calls`)
    }

    function jm(mm) {
      const Hm = {
        variantFlags: new Uint16Array(xm),
        hooks: new Uint8Array(xm * Am),
        moduleCodes: Array(xm).fill(""),
        reads: Array(2 * xm).fill("")
      };
      for (const Um of mm) {
        const mm = cm(Um.key),
          dm = (mm, Hm) => null === Um.hooks.surface || Um.reads.fragment.includes(mm) ? 0 : Hm;
        Hm.variantFlags[mm] = (Um.sceneDepth ? Dm : 0) | (Um.movesVertices ? Bm : 0) | (Um.sunShadow ? Pm : 0) | (Um.airShadow ? Lm : 0) | (Um.discards ? Fm : 0) | dm("localPosition", hm) | dm("enchantSpeed", bm) | dm("enchantTier", am) | tm(Um.sky) | (Um.noise ? lm : 0) | (Um.stars ? Im : 0) | (Um.fogsLast ? Nm : 0) | (Um.texel ? sm : 0) | (Um.skyCells ? pm : 0), Hm.hooks[mm * Am] = Km(Um.hooks.vertex), Hm.hooks[mm * Am + 1] = Km(Um.hooks.surface), Hm.hooks[mm * Am + 2] = Km(Um.hooks.light), Hm.moduleCodes[mm] = Um.moduleCode, Hm.reads[2 * mm] = Um.reads.vertex.join(" "), Hm.reads[2 * mm + 1] = Um.reads.fragment.join(" ")
      }
      if (mm.some((mm => void 0 !== mm.retryModuleCode))) {
        const Um = Array(xm).fill("");
        for (const Hm of mm) Um[cm(Hm.key)] = Hm.retryModuleCode ?? "";
        Hm.moduleCodes.push(...Um)
      }
      return Hm
    }

    function Zm(mm) {
      const {
        hooks: Hm,
        moduleCodes: Um,
        reads: hm
      } = mm;
      return Array.from(mm.variantFlags, ((mm, bm) => {
        const am = bm * Am,
          Mm = Um[xm + bm];
        return {
          key: qm(bm),
          hooks: {
            vertex: Qm(Hm[am]),
            surface: Qm(Hm[am + 1]),
            light: Qm(Hm[am + 2])
          },
          moduleCode: Um[bm],
          sceneDepth: 0 !== (mm & Dm),
          sunShadow: 0 !== (mm & Pm),
          airShadow: 0 !== (mm & Lm),
          movesVertices: 0 !== (mm & Bm),
          discards: 0 !== (mm & Fm),
          sky: 0 !== (mm & km) ? dm.l : 0 !== (mm & Rm) ? dm.i : null,
          noise: 0 !== (mm & lm),
          stars: 0 !== (mm & Im),
          fogsLast: 0 !== (mm & Nm),
          texel: 0 !== (mm & sm),
          skyCells: 0 !== (mm & pm),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Um[bm]),
          reads: {
            vertex: Xm(hm[2 * bm]),
            fragment: Xm(hm[2 * bm + 1])
          },
          ...Mm ? {
            retryModuleCode: Mm
          } : {}
        }
      }))
    }
  },
  42758: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Lm,
      E: () => Bm,
      I: () => Pm,
      K: () => Dm,
      L: () => sm,
      N: () => lm,
      Q: () => Im,
      R: () => Nm,
      d: () => xm,
      h: () => dm,
      j: () => Rm,
      k: () => am,
      o: () => pm,
      r: () => Fm,
      v: () => hm,
      y: () => Am
    });
    const dm = 3,
      xm = 0,
      Am = 1,
      Dm = 2,
      Bm = {
        uniform: 3,
        Ea: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Pm = 10,
      Lm = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Fm = {
        texture: 14,
        sampler: 15
      },
      hm = 256,
      bm = "BloxdPackInputs",
      am = "bloxdPackInputs",
      km = [{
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
      Rm = 80;

    function lm() {
      const mm = km.map((mm => {
          let {
            name: Hm,
            type: Um
          } = mm;
          return `    ${Hm}: ${Um},\n`
        })).join(""),
        Hm = `@group(${dm})`,
        Um = Fm;
      return `struct ${bm} {\n${mm}}\n${Hm} @binding(${xm}) var<uniform> ${am}: ${bm};\n${Hm} @binding(${Um.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Hm} @binding(${Um.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function Im() {
      const mm = new Uint8Array(hm * hm * 4);
      for (let Hm = 0; Hm < mm.length; Hm++) {
        let Um = Hm ^ Hm >>> 16;
        Um = Math.imul(Um, 2146121005), Um ^= Um >>> 15, Um = Math.imul(Um, 2221713035), mm[Hm] = (Um ^ Um >>> 16) >>> 24
      }
      return mm
    }

    function Nm(mm, Hm) {
      const Um = new DataView(mm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Rm),
        [dm, xm, Am, Dm, Bm, Pm] = km;
      Um.setFloat32(dm.offset, Hm.seconds, !0), Um.setUint32(xm.offset, Hm.lit ? 1 : 0, !0);
      for (let Lm = 0; Lm < 3; Lm++) Um.setInt32(Am.offset + 4 * Lm, Hm.renderOffset[Lm], !0), Um.setFloat32(Dm.offset + 4 * Lm, Hm.sunDirection[Lm], !0), Um.setFloat32(Bm.offset + 4 * Lm, Hm.eyePosition[Lm], !0), Um.setFloat32(Pm.offset + 4 * Lm, Hm.shadowDirection[Lm], !0)
    }

    function sm(mm) {
      const Hm = new Uint32Array(Math.max(1, mm.length));
      return mm.forEach(((mm, Um) => {
        let {
          id: dm,
          rotation: xm
        } = mm;
        Hm[Um] = 65535 & dm | (3 & xm) << 16
      })), Hm
    }
    const pm = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  42820: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm,
      d: () => Am,
      e: () => Pm,
      g: () => Dm,
      j: () => xm
    });
    const dm = /^alloc_failed (\d+) bytes$/;

    function xm(mm, Hm) {
      return Am(mm, Hm) ? `trap=alloc_failed ${Hm} bytes` : `trap=${mm}`
    }

    function Am(mm, Hm) {
      return "unreachable" === mm && Hm > 0
    }

    function Dm(mm, Hm, Um) {
      const dm = function(mm) {
        return mm instanceof WebAssembly.RuntimeError ? /unreachable/i.test(mm.message) ? "unreachable" : /out of bounds/i.test(mm.message) ? "out_of_bounds" : "runtime_error" : (mm instanceof RangeError || mm instanceof Error && "InternalError" === mm.name) && /call stack|recursion/i.test(mm.message) ? "stack_overflow" : "js_error"
      }(mm);
      if ("unreachable" !== dm) return {
        kind: dm,
        panic: null,
        refusedBytes: 0
      };
      const xm = Hm(),
        Am = Um();
      return {
        kind: dm,
        panic: Am > 0 ? null : xm,
        refusedBytes: Am
      }
    }
    const Bm = 300;

    function Pm(mm) {
      return mm.replace(/\s*\n\s*/g, " / ").slice(0, Bm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);