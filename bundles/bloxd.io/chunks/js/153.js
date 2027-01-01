export const id = 153;
export const ids = [151, 153];
export const modules = {
  14036: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      e: () => kC,
      f: () => gC,
      i: () => vC,
      l: () => pC,
      n: () => MC,
      q: () => nC
    });
    var IC = zC(990),
      wC = zC(8861);

    function cC(CC) {
      return gC(CC) === IC.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function gC(CC) {
      return "object" === typeof CC && null !== CC ? CC.code : void 0
    }
    const yC = new Set([IC.d.failedConnectionArgs.code, IC.d.failedConnectionArgs2.code, IC.d.failedConnectionArgs4.code, IC.d.failedConnectionArgs5.code]);

    function kC(CC) {
      return "refused" === (null === CC || void 0 === CC ? void 0 : CC.at) && yC.has(CC.code)
    }
    let GC = 0;

    function vC() {
      return GC++, 1 === GC ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function pC(CC) {
      var FC;
      return null !== (FC = Object.keys(wC.b).find((FC => wC.b[FC] === CC))) && void 0 !== FC ? FC : null
    }

    function nC(CC) {
      return "notWhitelisted" === CC ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const MC = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  42591: (CC, FC, zC) => {
    function IC(CC) {
      return String(CC).replace(/\d/g, (CC => String.fromCharCode(97 + Number(CC))))
    }
    zC.d(FC, {
      c: () => IC
    })
  },
  42647: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC,
      e: () => gC
    });
    var IC = zC(42634);
    const wC = ["boot", "core_ready", "joined"];
    class cC {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = CC, this.frames = FC, this.onOver = zC, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = CC, this.step = zC, this.stepAtMs = CC, FC || this.show(CC), !0)
      }
      reach(CC, FC) {
        !this.open || wC.indexOf(CC) <= wC.indexOf(this.step) || (this.step = CC, this.stepAtMs = FC, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(FC - this.visibleFromMs, 0), this.visibleFromMs = FC, this.gap.restart(FC)))
      }
      pageShown(CC) {
        this.open && null === this.visibleFromMs && this.show(CC)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(CC, FC) {
        var zC, IC, wC, cC;
        const gC = this.startMs;
        if (null === gC || this.over) return null;
        const yC = null === this.visibleFromMs ? 0 : Math.max(FC - this.visibleFromMs, 0);
        if (this.visibleMs + yC < 2e3) return "hidden" !== CC ? this.done() : null !== this.visibleFromMs && (this.hide(FC), this.hides++), null;
        const kC = null === this.visibleFromMs ? null : this.gap.seen(FC),
          GC = {
            end: CC,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + yC,
            visibleMs: this.visibleMs + yC,
            waitedMs: Math.max(FC - gC, 0),
            stepWaitedMs: Math.max(FC - this.stepAtMs, 0),
            hides: this.hides,
            page: null === kC ? "" : this.gap.words(!1, FC),
            seenMs: null !== (zC = null === kC || void 0 === kC ? void 0 : kC.spanMs) && void 0 !== zC ? zC : 0,
            rafs: null !== (IC = null === kC || void 0 === kC ? void 0 : kC.rafs) && void 0 !== IC ? IC : 0,
            timers: null !== (wC = null === kC || void 0 === kC ? void 0 : kC.timers) && void 0 !== wC ? wC : 0,
            timerGapMs: null !== (cC = null === kC || void 0 === kC ? void 0 : kC.longestGapMs) && void 0 !== cC ? cC : 0
          };
        return this.done(), GC
      }
      show(CC) {
        this.visibleFromMs = CC, this.gap.restart(CC), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(CC) {
        if (null === this.visibleFromMs) return;
        const FC = Math.max(CC - this.visibleFromMs, 0);
        this.visibleMs += FC, this.stepVisibleMs += FC, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function gC(CC, FC) {
      const zC = [
        ["", `boot unshown, ${CC.step}, ended ${CC.end}`], ...FC.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...FC.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === FC.videoAd ? [] : [
          [", ", `ad:${FC.videoAd}`]
        ],
        [", ", `step visible ${(0,IC.h)(CC.stepVisibleMs)}`],
        [", ", `visible ${(0,IC.h)(CC.visibleMs)}`], ...CC.page.split(" ").filter((CC => "" !== CC)).map(((CC, FC) => [0 === FC ? ", " : " ", CC])), [", ", `waited ${(0,IC.h)(CC.waitedMs)}`], ...CC.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, IC.e)(zC)
    }
  },
  42680: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      d: () => GC,
      g: () => yC,
      j: () => cC
    });
    var IC = zC(990),
      wC = zC(4283);

    function cC(CC) {
      const FC = CC.endsWith(IC.o);
      return {
        text: (FC ? CC.slice(0, -IC.o.length) : CC) || null,
        dropsCache: FC
      }
    }
    const gC = "Either your internet isn't working or this is a bug.";

    function yC(CC, FC) {
      const zC = GC(CC);
      return null !== zC.name && "" === IC.d[zC.name].text && null !== FC ? FC : zC.reason
    }
    const kC = "You were removed from the game.";

    function GC(CC) {
      var FC;
      let zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const cC = null !== (FC = Object.keys(IC.d).find((FC => IC.d[FC].code === CC))) && void 0 !== FC ? FC : null;
      if (null === cC) return {
        code: CC,
        name: cC,
        reason: null !== zC && void 0 !== zC ? zC : `${gC}\nCode: ${CC}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: yC,
        canReconnect: GC = !1
      } = IC.d[cC], vC = CC === IC.d.outdatedVersion.code || CC === IC.d.loadRecaptchaError.code;
      return {
        code: CC,
        name: cC,
        reason: "" !== yC ? yC : null !== zC && void 0 !== zC ? zC : CC === IC.d.gameOrPluginKick.code ? kC : `Code: ${CC}`,
        canReconnect: GC,
        automaticallyReconnect: (0, wC.z)(CC),
        requiresRefresh: vC
      }
    }
  },
  42740: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC
    });
    const IC = {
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
  42575: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => NC,
      d: () => iC,
      e: () => nC,
      h: () => pC
    });
    const IC = 2e3,
      wC = "unavailable";
    let cC = () => Promise.resolve().then((() => zC(2517))),
      gC = null,
      yC = null,
      kC = GC();

    function GC() {
      let CC = () => {};
      return {
        promise: new Promise((FC => {
          CC = () => {
            FC(null)
          }
        })),
        resolve: CC
      }
    }

    function vC() {
      if (null === gC) {
        const CC = cC();
        gC = CC, CC.then((FC => {
          gC === CC && (yC = FC)
        }), (() => {
          gC === CC && (gC = null)
        }))
      }
      return gC
    }

    function pC() {
      vC().catch((() => {}))
    }

    function nC() {
      kC.resolve()
    }

    function MC(CC, FC, zC, IC) {
      if (null === CC) return {
        errorKind: FC,
        fingerprint: wC,
        dedupe: `${FC}|${IC}`
      };
      const {
        fingerprint: cC
      } = CC.clientErrorKey(FC, zC, IC);
      return {
        errorKind: FC,
        fingerprint: cC,
        dedupe: cC
      }
    }

    function NC(CC, FC, zC, IC) {
      return null === yC ? IC ? (pC(), MC(null, CC, FC, zC)) : null : MC(yC, CC, FC, zC)
    }
    async function iC(CC, FC, zC) {
      let wC;
      const cC = new Promise((CC => {
        wC = setTimeout((() => {
          CC(null)
        }), IC)
      }));
      try {
        return MC(await Promise.race([vC(), cC, kC.promise]), CC, FC, zC)
      } catch {
        return MC(null, CC, FC, zC)
      } finally {
        clearTimeout(wC)
      }
    }
  },
  42568: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      BUILT_IN_ANIMATIONS_SITE: () => BF,
      CAMERA_DIRECTOR_SITE: () => jF,
      CORE_ERRORS_SITE: () => xF,
      EVENT_OVERFLOW_SITE: () => TF,
      FIRST_VIEW_SITE: () => LF,
      GPU_DEVICE_SITE: () => sF,
      GraphicsLostError: () => GI,
      HIDDEN_KILL_RETRY_WORDS: () => Sw,
      HIDDEN_RESTORE_FALLBACK_WORDS: () => Uw,
      JOIN_SITE: () => EF,
      LEAVE_SITE: () => QF,
      MAIN_THREAD_SITE: () => lF,
      MODEL_FEED_SITE: () => DF,
      MODEL_POOL_SITE: () => uF,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => AF,
      NON_FATAL_REPORTS_PER_SESSION: () => Uz,
      PIXEL_N_CHANGE_MEASUREMENT: () => Iw,
      PREVIEW_ANIMATIONS_SITE: () => hF,
      QUALITY_STEPS_SITE: () => KF,
      RENDER_RELOAD_SITE: () => dF,
      REQUEST_DEVICE_SITE: () => eF,
      TEXTURE_NAMES_SITE: () => qF,
      TEXTURE_PACK_FEED_SITE: () => XF,
      TEXTURE_PACK_SWAP_SITE: () => mF,
      TurnstilePageError: () => HI,
      WASM_LOAD_SITE: () => ZF,
      countGlOpenBack: () => SI,
      countRenderLost: () => Hw,
      crashError: () => Rz,
      crashReportsSettled: () => sz,
      deviceLossFields: () => CI,
      deviceLossWords: () => Jw,
      flushCrashReports: () => lz,
      joinFailureCode: () => RI,
      loadRecoveryCode: () => NI,
      lokiTransport: () => Fz,
      modelFailureCode: () => DI,
      noteGlOpenFailure: () => UI,
      readTrap: () => II,
      renderLoss: () => aw,
      renderReloadMessage: () => Pw,
      reportBootUnshown: () => Cw,
      reportCameraDirectorFault: () => Gw,
      reportCoreErrors: () => Yz,
      reportCrash: () => Oz,
      reportDataLoadFailure: () => Ew,
      reportDisconnect: () => EI,
      reportDroppedRequiredLimits: () => JI,
      reportEventOverflow: () => mI,
      reportFirstViewNoTerrain: () => AI,
      reportFirstViewUnshown: () => oI,
      reportGlOpenReload: () => fI,
      reportGpuRefused: () => tI,
      reportHeldModel: () => qI,
      reportHiddenRestoreDrew: () => tw,
      reportLightFault: () => jI,
      reportLoadRecovery: () => iI,
      reportLoadReload: () => VI,
      reportMainStall: () => Fw,
      reportMemoryShed: () => YI,
      reportModelFailure: () => uI,
      reportModelPoolFailure: () => dI,
      reportModelsModuleRetry: () => hI,
      reportNoBackendRetry: () => nI,
      reportNoGraphicsScreen: () => uz,
      reportPageJoinFailure: () => bI,
      reportPixelNChange: () => ww,
      reportPrePictureStall: () => zw,
      reportQualityStepsThrew: () => gw,
      reportReconnectGaveUp: () => QI,
      reportRenderRecovery: () => Dz,
      reportRenderReload: () => bw,
      reportReplayFault: () => kw,
      reportStaleBuildReload: () => Dw,
      reportStoppedCore: () => cI,
      reportTerrainTextureFailure: () => xw,
      reportTexturePackFeedLoadFailure: () => BI,
      reportTexturePackKeptOut: () => XI,
      reportUnstreamedCoreLoad: () => aI,
      reportUnusedSeat: () => ZI,
      reportWorkerLost: () => LI,
      reportWorkerStartTimeout: () => yw,
      reportWorldgenGaveUp: () => KI,
      reportWorldgenLoadFailure: () => TI,
      reportWorldgenWorkerLost: () => lI,
      reportWorldgenWorkerTrapped: () => sI,
      resetCrashReports: () => jz,
      sendOffGameLoss: () => hz,
      setCrashAdPreload: () => pz,
      setCrashBackend: () => vz,
      setCrashCoreRecycles: () => nz,
      setCrashScreen: () => gz,
      setCrashTransport: () => wz,
      showCrash: () => wI,
      showJoinFailure: () => OI,
      showUnsupported: () => vI,
      unknownSkyWords: () => Kz,
      unsupportedCrashScreen: () => pI,
      warmCrashCounts: () => Ez
    });
    var IC = zC(162),
      wC = zC(134),
      cC = zC(1817),
      gC = zC(1701),
      yC = zC(1707),
      kC = zC(2541),
      GC = zC(1031),
      vC = zC(7796),
      pC = zC(2533),
      nC = zC(7516),
      MC = zC(42575),
      NC = zC(1324);
    const iC = "wasm client fatal panic",
      tC = 120,
      JC = 160,
      fC = new RegExp(`^(?:${["called `Option::unwrap\\(\\)` on a `None` value","index out of bounds: the len is \\d+ but the index is \\d+","range (?:start|end) index \\d+ out of range for slice of length \\d+","slice index starts at \\d+ but ends at \\d+","attempt to (?:add|subtract|multiply|divide|negate|shift left|shift right|calculate the remainder)[a-z ]*","(?:RefCell )?already (?:mutably )?borrowed","internal error: entered unreachable code","not (?:yet )?implemented","capacity overflow","explicit panic"].join("|")})`),
      UC = /^(called `Result::unwrap\(\)` on an `Err` value|a WebGPU call failed): JsValue\((.*)/,
      SC = /^\w{1,40}: (?:GPU\w+\.\w+: [A-Za-z ]+|Failed to execute '\w+' on 'GPU\w+')/,
      PC = /^TypeError: (?:(?:null|undefined) is not an object \(evaluating '[\w$.()[\], ]{1,80}'\)|Cannot read properties of (?:null|undefined) \(reading '\w{1,40}'\))/;

    function WC(CC) {
      var FC, zC, IC, wC, cC, gC;
      const [, yC, kC] = null !== (FC = UC.exec(CC)) && void 0 !== FC ? FC : [];
      var GC;
      if (void 0 === kC) return null === (GC = fC.exec(CC)) || void 0 === GC ? void 0 : GC[0];
      const vC = "a WebGPU call failed" === yC ? null === (zC = /^\w{1,40}(?=:)/.exec(kC)) || void 0 === zC ? void 0 : zC[0] : void 0;
      return null !== (IC = null !== (wC = null === (cC = SC.exec(kC)) || void 0 === cC ? void 0 : cC[0]) && void 0 !== wC ? wC : null === (gC = PC.exec(kC)) || void 0 === gC ? void 0 : gC[0]) && void 0 !== IC ? IC : vC && `${vC}: withheld`
    }

    function VC(CC) {
      var FC, zC;
      const [, IC, wC] = null !== (FC = /^panicked at (\S+?:\d+:\d+):?\s*(.*)/.exec(CC)) && void 0 !== FC ? FC : [];
      return void 0 === IC || void 0 === wC ? {
        at: "unknown",
        words: "withheld"
      } : {
        at: IC.slice(-tC),
        words: (null !== (zC = WC(wC)) && void 0 !== zC ? zC : "withheld").slice(0, JC)
      }
    }
    let aC = !1;

    function HC(CC, FC) {
      let {
        code: zC,
        backend: IC,
        clientVersion: wC
      } = FC;
      aC || (aC = !0, (0, yC.logClientLineFromEveryPage)(iC, {
        ...(0, NC.c)(),
        ...VC(CC),
        code: zC,
        backend: IC,
        clientVersion: wC
      }))
    }
    var RC = zC(8707),
      OC = zC(42582),
      bC = zC(42591),
      xC = zC(42595),
      ZC = zC(4283),
      EC = zC(2525);

    function QC() {
      var CC;
      return null !== (CC = (0, GC.z)()) && void 0 !== CC ? CC : "unknown"
    }

    function DC(CC, FC, zC, IC, wC) {
      const cC = null === FC ? "untimed" : `${Math.round(FC)} ms`;
      return (0, EC.q)(`${EC.e}${zC}, gpu ${(0,bC.c)(wC)}, blocking ${cC}, drawn ${Math.round(CC)} ms apart, timers ${IC.timers}, timer gap ${Math.round(IC.longestGapMs)} ms`)
    }

    function uC(CC, FC, zC) {
      return `frozen before the picture, ${FC}, gpu ${(0,bC.c)(zC)}, for ${Math.round(CC)} ms`
    }
    var qC = zC(7725),
      dC = zC(921),
      hC = zC(119),
      TC = zC(884),
      BC = zC(4285),
      XC = zC(10489),
      mC = zC(1229),
      LC = zC(1312),
      lC = zC(42600),
      eC = zC(42634),
      sC = zC(42647),
      jC = zC(7085),
      KC = zC(42653),
      YC = zC(42662),
      rC = zC(8710);
    const AC = new Map([
        [rC.B.SetCamDir, "set_cam_dir"],
        [rC.B.SetCameraZoom, "set_camera_zoom"],
        [rC.B.PlayerZoom, "player_zoom_option"],
        [rC.B.ForcedDirection, "forced_camera_direction_option"],
        [448, "third_person_for"],
        [rC.B.ScriptedPose, "scripted_pose"],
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
      oC = new Map([
        [rC.C.Length, "length"],
        [rC.C.NotFinite, "not_finite"],
        [rC.C.ZeroDirection, "zero_direction"],
        [rC.C.OutOfRange, "out_of_range"],
        [rC.C.UnknownKind, "unknown_kind"]
      ]);

    function CF(CC, FC) {
      var zC, IC;
      if (CC !== RC._.CameraCmdBad) return;
      const wC = 65535 & FC,
        cC = FC >>> 16;
      return {
        lastErrorDetail: `${null!==(zC=AC.get(wC))&&void 0!==zC?zC:`cmd_${wC}`}:${null!==(IC=oC.get(cC))&&void 0!==IC?IC:`kind_${cC}`}`
      }
    }
    var FF = zC(10505),
      zF = zC(42671),
      IF = zC(42551),
      wF = zC(4226),
      cF = zC(4229),
      gF = zC(42709);
    const yF = 99999,
      kF = 999999,
      GF = 9999999,
      vF = 999999999;

    function pF(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yF;
      return null === CC || void 0 === CC ? "none" : String(Math.min(FC, Math.max(0, Math.round(CC))))
    }

    function nF(CC) {
      const {
        connection: FC,
        sinceServerMessageMs: zC,
        chunks: IC,
        worldgen: wC,
        worldgenWaiting: cC
      } = CC, {
        pingSentId: gC,
        pingIdAtJoin: yC,
        wsBufferedBytes: kC,
        netOutDropped: GC,
        bytesReceived: vC,
        sinceJoinMs: pC
      } = CC, nC = null !== CC.pingAnswered && CC.pingAnswered.id > yC ? CC.pingAnswered : null, MC = [FC, pF(zC, kF), pF(null === IC || void 0 === IC ? void 0 : IC.received), pF(null === IC || void 0 === IC ? void 0 : IC.EF), pF(null === IC || void 0 === IC ? void 0 : IC.stored), wC, pF(cC), pF(null === IC || void 0 === IC ? void 0 : IC.generated)], NC = [pF(gC - yC), pF(null === nC ? null : nC.id - yC), pF(null === nC || void 0 === nC ? void 0 : nC.roundTripMs, kF), pF(kC, GF), pF(GC), pF(vC, vF), pF(pC, kF), pF(null === IC || void 0 === IC ? void 0 : IC.requestsWaiting), pF(0 === (null === IC || void 0 === IC ? void 0 : IC.requestsWaiting) ? null : null === IC || void 0 === IC ? void 0 : IC.oldestRequestMs, kF)];
      return {
        loadState: MC.join(":"),
        loadLink: NC.join(":")
      }
    }
    var MF = zC(42643),
      NF = zC(42737),
      iF = zC(42754);
    const tF = 250,
      JF = 16;

    function fF(CC, FC) {
      let zC = null;
      try {
        const IC = document.createElement("canvas");
        if (IC.width = JF, IC.height = JF, zC = IC.getContext(CC, FC), null === zC) return "none";
        if (zC.isContextLost()) return "lost";
        zC.clearColor(1, 0, 1, 1), zC.clear(zC.COLOR_BUFFER_BIT);
        const wC = new Uint8Array(4);
        return zC.readPixels(0, 0, 1, 1, zC.RGBA, zC.UNSIGNED_BYTE, wC), zC.isContextLost() ? "lost" : "255,0,255,255" === wC.join() ? "alive" : "wrong"
      } catch {
        return "threw"
      } finally {
        try {
          var IC, wC;
          null === (IC = zC) || void 0 === IC || null === (wC = IC.getExtension("WEBGL_lose_context")) || void 0 === wC || wC.loseContext()
        } catch {}
      }
    }

    function UF(CC, FC) {
      const zC = performance.now(),
        IC = (CC, FC) => performance.now() - zC < tF ? fF(CC, FC) : "skipped";
      return {
        game: IC(CC, {
          alpha: !0,
          premultipliedAlpha: !0,
          antialias: FC,
          depth: !0,
          stencil: !1,
          preserveDrawingBuffer: !1,
          powerPreference: TC.b
        }),
        plain: IC("webgl2", {
          antialias: !1
        }),
        webgl1: IC("webgl", {
          antialias: !1
        })
      }
    }
    var SF = zC(42759),
      PF = zC(42491),
      WF = zC(42768),
      VF = zC(7044),
      aF = zC(42772),
      HF = zC(42489),
      RF = zC(42282),
      OF = zC(42776);
    const bF = "[bloxd-wasm-client]",
      xF = "coreErrors",
      ZF = "wasmLoad",
      EF = "join",
      QF = "leave",
      DF = "modelFeed",
      uF = "modelWorkerPool",
      qF = "textureNames",
      dF = "renderReload",
      hF = "previewAnimations",
      TF = "eventOverflow",
      BF = "builtInAnimations",
      XF = "texturePackFeed",
      mF = "texturePackSwap",
      LF = "firstView",
      lF = "mainThread",
      eF = "requestDevice",
      sF = "gpuDevice",
      jF = "cameraDirector",
      KF = "qualitySteps",
      YF = 300,
      rF = 64,
      AF = 8;
    let oF = 0;
    const Cz = new Set,
      Fz = (CC, FC) => {
        const zC = Mz[CC.kind],
          IC = {
            backend: yz,
            adPreload: kz,
            coreRecycles: Gz
          };
        if (null === zC) return void zz(CC, FC, IC, null);
        const wC = (0, MC.b)(zC, CC.message, CC.code, CC.fatal);
        null === wC ? Lz("Loki", (async () => {
          zz(CC, FC, IC, await (0, MC.d)(zC, CC.message, CC.code))
        })) : zz(CC, FC, IC, wC)
      };

    function zz(CC, FC, zC, IC) {
      let {
        backend: wC,
        adPreload: cC,
        coreRecycles: gC
      } = zC;
      const {
        kind: kC,
        code: GC,
        site: vC,
        fatal: nC,
        details: MC
      } = CC;
      if (!nC)
        if (null === IC || (0, pC.b)(IC.errorKind) || Cz.has(IC.dedupe)) {
          if (oF >= AF) return;
          oF++
        } else Cz.add(IC.dedupe);
      const NC = {
        ...MC,
        kind: kC,
        code: GC,
        site: vC,
        fatal: String(nC),
        backend: wC
      };
      cC && (NC.adPreload = "true"), gC > 0 && (NC.coreRecycles = String(gC)), null !== IC && (NC.errorKind = IC.errorKind, NC.fingerprint = IC.fingerprint), FC instanceof Error && "string" === typeof FC.stack && (NC.causeStack = FC.stack.slice(0, 2e3)), (0, yC.bS)(Rz(CC, FC), NC)
    }
    let Iz = Fz;

    function wz(CC) {
      const FC = Iz;
      return Iz = CC, FC
    }
    let cz = () => {};

    function gz(CC) {
      const FC = cz;
      return cz = CC, FC
    }
    let yz = "unpicked",
      kz = !1,
      Gz = 0;

    function vz(CC) {
      yz = CC
    }

    function pz(CC) {
      kz = CC
    }

    function nz(CC) {
      Gz = CC
    }
    const Mz = {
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
      Nz = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      iz = new Set(["unstreamedLoad", "glOpenMeasure", "hiddenRestoreDrew", "gpuRefused"]),
      tz = new Set(["linkCensus", "linksReadAfterView", "pixelNChange", "glOpenMeasure", "prePictureStall", "hiddenRestoreDrew", "gpuRefused"]);

    function Jz(CC) {
      return tz.has(CC) || iz.has(CC)
    }
    let fz = !1;
    const Uz = 20,
      Sz = new Map;
    let Pz = 0,
      Wz = 0;
    const Vz = new Set;
    let az = null;
    const Hz = new Set;

    function Rz(CC, FC) {
      const zC = Object.assign(new Error(`${CC.code}: ${CC.message}`), {
        name: "WasmClientCrash",
        cause: null !== FC && void 0 !== FC ? FC : void 0
      });
      return FC instanceof Error && FC.stack && (zC.stack = FC.stack), zC
    }

    function Oz(CC) {
      var FC, zC;
      const {
        kind: IC,
        code: wC,
        site: cC,
        fatal: gC,
        message: yC,
        error: GC
      } = CC, vC = !1 !== CC.toTransport && !iz.has(IC), pC = !gC && vC && !tz.has(IC), nC = {
        kind: IC,
        code: wC,
        site: cC,
        fatal: gC,
        message: yC,
        details: null !== (FC = CC.details) && void 0 !== FC ? FC : {}
      };
      void 0 !== CC.countContext && (nC.countContext = CC.countContext);
      const MC = `${wC}@${cC}${void 0===CC.instance?"":`#${CC.instance}`}${gC?"!":""}`,
        NC = (null !== (zC = Sz.get(MC)) && void 0 !== zC ? zC : 0) + 1;
      if (Sz.set(MC, NC), 1 === NC && (Jz(IC) || mz((() => {
          const FC = CC.countAs;
          void 0 === FC || Vz.has(FC.errorKind) ? (0, kC.g)(IC, wC, yC) : (0, kC.e)(FC.errorKind, FC.code, `${FC.error.name}: ${FC.error.message}`)
        }))), void 0 !== CC.countAs && 1 === NC && Qz(CC.countAs), NC > 1 ? 0 === (NC & NC - 1) && mz((() => {
          console.warn(`${bF} ${wC} at ${cC} reported ${NC} times`)
        })) : pC && Pz >= Uz ? mz((() => {
          console.warn(`${bF} ${IC} ${wC} at ${cC}: ${yC} (not sent: the session's ${Uz} went)`, nC.details, null !== GC && void 0 !== GC ? GC : "")
        })) : (pC && Pz++, bz(nC, GC, vC, void 0 !== CC.countAs)), gC) {
        var iC;
        const FC = null !== (iC = CC.screen) && void 0 !== iC ? iC : {
          text: (0, WF.c)(nC, !0),
          reload: !0,
          stillBlocked: null
        };
        mz((() => {
          cz(FC)
        }))
      }
      return nC
    }

    function bz(CC, FC, IC, wC) {
      var cC, gC;
      const {
        kind: yC,
        code: GC,
        site: vC,
        fatal: pC,
        message: nC,
        details: MC
      } = CC;
      mz((() => {
        (pC ? console.error : console.warn)(`${bF} ${yC} ${GC} at ${vC}: ${nC}`, MC, null !== FC && void 0 !== FC ? FC : "")
      }));
      const NC = Nz[yC],
        iC = null !== (cC = null !== (gC = Mz[yC]) && void 0 !== gC ? gC : NC) && void 0 !== cC ? cC : null;
      wC || null === iC || Zz((async () => {
        const {
          reportCappedWasmFailure: FC,
          reportUncappedWasmFailure: IC,
          reportWasmFailure: wC
        } = await zC.e(307).then((() => zC(42275))), cC = tz.has(yC) ? IC : void 0 === NC ? wC : FC, gC = xz(CC), vC = () => {
          void 0 === gC ? cC(iC, nC, GC) : cC(iC, nC, GC, gC)
        };
        Jz(yC) ? (0, kC.c)(vC) : vC()
      })), IC && mz((() => {
        Iz(CC, FC)
      }))
    }

    function xz(CC) {
      let {
        kind: FC,
        site: zC,
        fatal: IC,
        details: wC,
        countContext: cC
      } = CC;
      return "crash" !== FC ? cC : {
        ...wC,
        site: zC,
        fatal: String(IC)
      }
    }

    function Zz(CC) {
      Lz("counts", (async () => {
        null !== (0, LC.t)() && (await CC(), fz = !0)
      }))
    }

    function Ez() {
      zC.e(307).then((() => zC(42275))).catch((CC => {
        console.warn(`${bF} the counts' module didn't load ahead`, CC)
      }))
    }

    function Qz(CC) {
      Vz.has(CC.errorKind) || (Vz.add(CC.errorKind), Zz((async () => {
        const {
          reportClientError: FC
        } = await Promise.resolve().then((() => zC(2511)));
        FC(CC.errorKind, CC.error, CC.code, !0, void 0, CC.fields)
      })))
    }

    function Dz(CC, FC) {
      Lz("render_lost", (async () => {
        const [{
          reportClientError: IC
        }, {
          CAPPED_COUNTS_VISIT_CAP: wC
        }] = await Promise.all([Promise.resolve().then((() => zC(2511))), zC.e(307).then((() => zC(42275)))]);
        IC("render_lost", FC, CC, !0, wC)
      }))
    }

    function uz(CC, FC) {
      const {
        noGraphics: IC
      } = CC;
      if (void 0 === IC) return;
      const wC = null !== az;
      az = Bz(CC), wC || Zz((async () => {
        const {
          reportAnalyticsClick: CC
        } = await Promise.resolve().then((() => zC(2028)));
        CC({
          id: "play.no_graphics_screen",
          value: `${IC}:${(0,hC.isMobileApp)()?"app":"web"}:${FC}`
        })
      }))
    }
    const qz = 10;
    let dz = [];

    function hz(CC) {
      Lz("counts", (async () => {
        null === (0, LC.t)() ? (0 === dz.length && (0, LC.n)((() => {
          const CC = dz;
          dz = [], Lz("counts", (() => Tz(CC)))
        })), dz.length < qz && dz.push({
          ...CC,
          idle: !0
        })) : await Tz([CC])
      }))
    }
    async function Tz(CC) {
      const {
        reportOffGameLoss: FC
      } = await zC.e(361).then((() => zC(46006)));
      for (const zC of CC) FC(zC);
      fz = !0
    }

    function Bz(CC) {
      let {
        noGraphics: FC,
        help: zC
      } = CC;
      return void 0 === FC ? null : `${FC}:${zC.slice(zC.indexOf(":")+1)}`
    }

    function Xz(CC, FC) {
      return null === FC ? CC : {
        ...CC,
        noGlScreen: FC
      }
    }

    function mz(CC) {
      try {
        CC()
      } catch (FC) {
        try {
          console.warn(`${bF} could not send a report`, FC)
        } catch {}
      }
    }

    function Lz(CC, FC) {
      try {
        const zC = FC().catch((FC => {
          console.warn(`${bF} could not send the report to ${CC}`, FC)
        })).finally((() => {
          Hz.delete(zC)
        }));
        Hz.add(zC)
      } catch (zC) {
        console.warn(`${bF} could not send the report to ${CC}`, zC)
      }
    }
    async function lz(CC) {
      let FC;
      (0, MC.e)();
      const zC = new Promise((zC => {
        FC = setTimeout(zC, CC)
      }));
      await Promise.race([ez(), zC]), clearTimeout(FC)
    }
    async function ez() {
      if (await Promise.allSettled([...Hz]), fz) try {
        const {
          flushClientAnalyticsEvents: CC
        } = await Promise.resolve().then((() => zC(2044)));
        await CC()
      } catch (CC) {
        console.warn(`${bF} could not send the counts`, CC)
      }
    }
    async function sz() {
      for (; Hz.size > 0;) await Promise.allSettled([...Hz])
    }

    function jz() {
      Sz.clear(), az = null, Pz = 0, fz = !1, oF = 0, Cz.clear(), Wz = 0, Vz.clear(), dz = [], aC = !1, (0, OC.O)()
    }

    function Kz(CC) {
      const FC = "object" === typeof CC && null !== CC ? CC.type : CC;
      return "string" !== typeof FC ? "sky not named" : `sky ${JSON.stringify(Array.from(FC).slice(0,rF).join(""))}`
    }

    function Yz(CC, FC, zC, IC, wC, cC) {
      Wz += FC;
      for (const {
          code: pC,
          detail: nC
        }
        of CC) {
        var yC, kC, GC;
        const CC = (0, RC.ne)(pC),
          FC = (0, OC.q)(pC, nC),
          MC = FC || (0, OC.m)(pC, nC),
          NC = (0, OC.y)(pC, nC),
          iC = FC ? "CORE-RenderPreviewLinkPending" : MC ? "CORE-RenderLinkPending" : null !== NC ? (0, OC.v)(NC) : `CORE-${CC}`,
          tC = (0, OC.h)(pC, nC),
          JC = null === IC || void 0 === IC ? void 0 : IC(pC, nC),
          fC = void 0 !== (null === tC || void 0 === tC ? void 0 : tC.gpuDetails),
          UC = fC ? null === (yC = (0, TC.x)()) || void 0 === yC ? void 0 : yC.renderer : void 0,
          SC = fC ? ` ${(0,OC.E)()}` : "",
          PC = Array.from([UC && `gpu ${(0,bC.c)(UC)}`, JC].filter(Boolean).join("; ")).slice(0, YF).join(""),
          WC = `core error ${CC}${null!==(kC=null===tC||void 0===tC?void 0:tC.words)&&void 0!==kC?kC:""}${SC}${PC?`: ${PC}`:""}`,
          VC = pC === RC._.RenderDeviceLost ? cC : void 0,
          aC = (0, YC.e)(pC, nC),
          HC = CF(pC, nC),
          ZC = VC ? Az({
            ...VC
          }) : null !== aC && void 0 !== aC ? aC : HC,
          EC = {
            errorCode: String(pC),
            detail: String(nC),
            droppedBefore: String(Wz),
            wasmBuild: zC.wasm,
            clientVersion: zC.client,
            ...null === tC || void 0 === tC ? void 0 : tC.gpuDetails,
            ...CI(pC, nC),
            ...VC,
            ...aC,
            ...HC
          };
        if ((0, OC.t)(pC, nC) && (0, vC.g)(), (0, OC.s)(pC, nC)) {
          const CC = (0, OC.T)(pC, nC, OC.c);
          null !== CC && (0, vC.c)(CC);
          const FC = (0, OC.T)(pC, nC, OC.g);
          null !== FC && (0, vC.f)(FC), mz((() => {
            console.info(`${bF} coreError ${iC}: ${WC} (not sent: a session's underwater twins note, no failure)`, EC);
            const CC = (0, OC.X)(pC, nC);
            null !== CC && (0, gC.db)({
              path: CC,
              atMs: performance.now()
            })
          }))
        } else null !== tC && (0, OC.L)(tC) ? mz((() => {
          console.warn(`${bF} coreError ${iC}: ${WC} (not sent: the session's render warnings of its kind went)`, EC)
        })) : oz(pC) ? mz((() => {
          console.warn(`${bF} coreError ${iC}: ${WC} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, EC)
        })) : Oz({
          kind: MC || "recovered" === NC ? "recovered" : zI(pC, nC),
          code: iC,
          site: xF,
          fatal: !1,
          message: WC,
          details: EC,
          instance: pC === RC._.PresentationStateFull ? (0, xC.c)(nC) : null !== (GC = null === tC || void 0 === tC ? void 0 : tC.instance) && void 0 !== GC ? GC : FI(pC, nC, wC),
          countContext: null !== tC && void 0 !== tC && tC.countContext ? rz(tC.countContext, JC) : ZC
        })
      }
    }

    function rz(CC, FC) {
      const zC = {
          ...CC
        },
        IC = "link_read" === CC.twinsCall ? (0, OC.P)(FC) : null;
      return null !== IC && (zC.twinsProgram = IC), Az(zC)
    }

    function Az(CC) {
      const FC = (0, GC.e)();
      return null !== FC && (CC.gpuFamily = FC), CC
    }

    function oz(CC) {
      if (CC !== RC._.AudioUnknownSound && CC !== RC._.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: FC,
        lobbyName: zC
      } = (0, cC.b)();
      return null !== FC && (!!(0, IC.k)(FC) || CC === RC._.AudioUnknownSound && (0, wC.h)(FC, zC))
    }

    function CI(CC, FC) {
      if (CC !== RC._.RenderDeviceLost) return;
      const zC = FC >>> RC.eb.LINKS_IN_FLIGHT_SHIFT & RC.eb.LINKS_IN_FLIGHT_MAX,
        IC = FC >>> RC.eb.OLDEST_LINK_SHIFT & RC.eb.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(zC),
        oldestLinkMs: String(IC * RC.eb.OLDEST_LINK_UNIT_MS)
      }
    }

    function FI(CC, FC, zC) {
      if (CC === RC._.RenderDeviceLost) return null !== zC && void 0 !== zC ? zC : 0 !== (FC & RC.eb.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function zI(CC, FC) {
      return CC === RC._.JobsHeapGaveUp ? "meshHeap" : (0, OC.n)(CC, FC) ? "linksReadAfterView" : (0, OC.j)(CC, FC) ? "linkCensus" : "coreError"
    }

    function II(CC) {
      return (0, aF.m)(CC instanceof HF.e ? CC.trap : CC, wF.z, wF.X)
    }

    function wI(CC, FC, zC) {
      return yI(CC, FC, zC, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function cI(CC, FC, zC) {
      return yI(CC, FC, zC, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function gI(CC) {
      let {
        kind: FC,
        panic: zC,
        refusedBytes: IC
      } = CC;
      const wC = {
        trapKind: FC
      };
      return null !== zC && (wC.panic = (0, aF.i)(zC)), IC > 0 && (wC.refusedAllocation = String(IC)), wC
    }

    function yI(CC, FC, zC, IC, wC) {
      let {
        memoryDetails: cC = {},
        memoryStep: gC
      } = IC;
      const {
        code: yC,
        details: kC,
        message: GC
      } = (0, lC.F)(CC, FC), vC = [];
      if (Object.assign(kC, (0, RF.d)(CC.error)), null !== zC) {
        Object.assign(kC, gI(zC)), vC.push((0, aF.o)(zC.kind, zC.refusedBytes));
        const {
          panic: CC
        } = zC;
        wC && null !== CC && mz((() => {
          HC(CC, {
            code: yC,
            backend: yz,
            clientVersion: FC.client
          })
        }))
      }
      void 0 !== gC && vC.push(`memory=${gC}`);
      const pC = CC.error instanceof GI;
      return Oz({
        kind: "crash",
        code: yC,
        site: CC.site,
        fatal: wC,
        message: [...vC, GC].join("; "),
        details: {
          ...kC,
          ...cC,
          ...void 0 === gC ? {} : {
            memoryStep: gC
          }
        },
        error: CC.error,
        screen: pC ? pI("graphicsLost") : void 0 !== gC ? pI("memory") : kI(CC.error, yC)
      })
    }

    function kI(CC, FC) {
      if (!(CC instanceof HF.e) && (0, PF.g)(CC) && (0, hC.isMobileAndIOS)() && !(0, dC.isDiscordClient)()) return {
        text: (0, WF.e)({
          code: FC
        }, (0, hC.isMobileApp)(), hC.featureFlags.useDiscord),
        reload: !0,
        stillBlocked: null
      }
    }
    class GI extends Error {}

    function vI(CC, FC, zC) {
      var IC;
      let {
        details: wC = {},
        stillNone: cC = !1,
        facts: gC
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const yC = pI(CC, cC);
      return Oz({
        kind: "unsupported",
        code: FC,
        site: ZF,
        fatal: !0,
        message: zC,
        details: {
          ...wC,
          cause: CC,
          status: FC
        },
        screen: yC,
        countContext: gC && Xz(gC, null !== (IC = Bz(yC.text)) && void 0 !== IC ? IC : az)
      })
    }

    function pI(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const zC = (0, SF.c)(),
        IC = (0, WF.t)(CC, zC),
        wC = "noContext" === CC || "graphicsLost" === CC ? (0, WF.n)(CC, zC) : null;
      return {
        text: FC && "noContext" === CC ? (0, WF.n)(CC, zC) : IC,
        reload: "general:tryAgain" === IC.confirm,
        stillBlocked: wC
      }
    }

    function nI(CC, FC, zC, IC, wC) {
      return Oz({
        kind: "recovered",
        code: "reprobed" === CC ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: ZF,
        fatal: !1,
        message: zC,
        details: {
          ...IC,
          decline: FC,
          step: CC
        },
        countContext: Xz(wC, az)
      })
    }
    const MI = 9;

    function NI(CC) {
      const FC = "recovered" === CC.outcome ? "recovered" : "gave_up",
        zC = "load" === CC.step ? `wasm_load_${FC}${CC.oom?"_oom":""}` : `no_context_${FC}`;
      return "recovered" === CC.outcome ? `${zC}_t${Math.min(CC.tries,MI)}` : "load" === CC.step ? `${zC}_${CC.stage}` : zC
    }

    function iI(CC) {
      const {
        step: FC,
        outcome: zC,
        tries: IC,
        detail: wC,
        details: cC = {}
      } = CC, gC = "load" === CC.step ? {
        stage: CC.stage,
        ...CC.oom ? {
          oom: "true"
        } : {}
      } : {};
      return Oz({
        kind: "recovered",
        code: NI(CC),
        site: ZF,
        fatal: !1,
        message: wC,
        details: {
          ...cC,
          step: FC,
          outcome: zC,
          tries: String(IC),
          ...gC
        },
        countContext: "noContext" === CC.step ? Xz(CC.facts, az) : void 0
      })
    }

    function tI(CC, FC) {
      const zC = () => {
        Oz({
          kind: "gpuRefused",
          code: `WEBGPU-uncaught-${CC}`,
          site: sF,
          fatal: !1,
          message: `WebGPU error no scope caught, place ${FC}`,
          countContext: Az({})
        })
      };
      null === (0, LC.t)() ? (0, LC.n)(zC) : zC()
    }

    function JI(CC) {
      return Oz({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: eF,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: CC.join(",")
        }
      })
    }

    function fI(CC) {
      return Oz({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: ZF,
        fatal: !1,
        message: CC
      })
    }

    function UI(CC, FC) {
      if ((0, iF.e)((0, LC.t)())) {
        const {
          game: zC,
          plain: IC,
          webgl1: wC
        } = UF(CC, FC);
        PI("gl_open_probe", `${"webgl"===CC?"first version ":""}game options ${zC}, plain ${IC}, first version ${wC}`)
      }
    }

    function SI() {
      const CC = (0, iF.i)((0, LC.t)());
      null !== CC && PI("gl_open_back", `${CC.how}, ${CC.after}`)
    }

    function PI(CC, FC) {
      Oz({
        kind: "glOpenMeasure",
        code: CC,
        site: ZF,
        fatal: !1,
        message: FC
      })
    }
    const WI = "reload=wasm";

    function VI(CC, FC, zC) {
      return Oz({
        kind: "unsupported",
        code: FC,
        site: ZF,
        fatal: !1,
        message: [WI, zC].join("; "),
        details: {
          cause: CC,
          status: FC,
          fallback: "wasmReload"
        }
      })
    }

    function aI() {
      const {
        code: CC,
        message: FC
      } = VF.c;
      return Oz({
        kind: "unstreamedLoad",
        code: CC,
        site: ZF,
        fatal: !1,
        message: FC
      })
    }
    class HI extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function RI(CC) {
      return CC instanceof FF.k ? 0 === CC.code ? "JOIN-matchmake" : `JOIN-${CC.code}` : CC instanceof FF.b ? 0 === CC.code ? `JOIN-${CC.stage}` : `JOIN-${CC.stage}-${CC.code}` : CC instanceof KC.e ? "JOIN-gameCode" : CC instanceof HI ? "JOIN-turnstilePage" : CC instanceof FF.v ? "JOIN-trafficCheck" : CC instanceof XC.B ? "JOIN-timeout" : "JOIN-network"
    }

    function OI(CC, FC) {
      const zC = (0, RF.j)(CC),
        IC = {
          wasmBuild: FC.wasm,
          clientVersion: FC.client
        },
        wC = CC instanceof HI ? {
          text: (0, WF.r)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        cC = (0, zF.e)(CC),
        gC = "expected" !== cC;
      return Oz({
        kind: "join",
        code: RI(CC),
        site: EF,
        fatal: !0,
        message: zC,
        details: IC,
        error: CC,
        screen: wC,
        toTransport: gC,
        instance: cC
      })
    }

    function bI(CC, FC, zC) {
      var IC;
      const wC = (0, zF.e)(CC),
        cC = {
          cause: (CC instanceof FF.b || CC instanceof FF.k) && null !== (IC = CC.serverText) && void 0 !== IC ? IC : "",
          sinceJoinStart: (0, BC.b)(zC.sinceJoinStartMs),
          game: zC.game,
          ...(0, BC.e)(),
          wasmBuild: FC.wasm,
          clientVersion: FC.client
        };
      return Oz({
        kind: "pageJoin",
        code: RI(CC),
        site: EF,
        fatal: !1,
        message: (0, RF.j)(CC),
        details: cC,
        error: CC,
        toTransport: "unrecognised" === wC,
        instance: wC
      })
    }
    const xI = {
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

    function ZI(CC, FC) {
      let {
        unused: zC,
        answered: IC,
        zW: wC
      } = CC;
      const {
        code: cC,
        message: gC
      } = xI[zC], yC = {
        unused: zC,
        answered: String(IC),
        zW: String(wC),
        wasmBuild: FC.wasm,
        clientVersion: FC.client
      };
      return Oz({
        kind: "seat",
        code: cC,
        site: EF,
        fatal: !1,
        message: gC,
        details: yC
      })
    }

    function EI(CC, FC, zC) {
      var IC;
      let wC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (IC = CC.name) && void 0 !== IC ? IC : String(CC.code);
      const cC = {
          closeCode: String(CC.code),
          recognised: String(null !== CC.name),
          closeReason: zC.closeReason,
          sinceJoined: (0, BC.b)(zC.sinceJoinedMs),
          game: zC.game,
          ...(0, BC.e)(),
          wasmBuild: FC.wasm,
          clientVersion: FC.client
        },
        gC = null === CC.name && !(0, BC.d)(CC.code);
      return Oz({
        kind: "disconnect",
        code: wC,
        site: QF,
        fatal: !1,
        message: "Left room",
        details: cC,
        toTransport: gC
      })
    }

    function QI(CC, FC) {
      const zC = {
        ...(0, ZC.D)(CC),
        wasmBuild: FC.wasm,
        clientVersion: FC.client
      };
      return Oz({
        kind: "disconnect",
        code: `reconnect-${(0,ZC.C)(CC)}`,
        site: EF,
        fatal: !1,
        message: "Reconnect failed",
        details: zC
      })
    }

    function DI(CC) {
      return CC.error instanceof cF.e ? `MODEL-${CC.error.status}` : CC.error instanceof gF.m ? "MODEL-ring" : "MODEL-network"
    }

    function uI(CC, FC) {
      const zC = DI(CC),
        IC = `model file ${CC.file} ${CC.startup?"(startup) ":""}could not load`,
        wC = {
          file: String(CC.file),
          url: CC.url,
          wasmBuild: FC.wasm,
          clientVersion: FC.client
        };
      return Oz({
        kind: CC.startup ? "model" : "modelLate",
        code: zC,
        site: DF,
        fatal: CC.startup,
        message: IC,
        details: wC,
        error: CC.error
      })
    }

    function qI(CC, FC) {
      const zC = {
          file: String(CC.file),
          url: CC.url,
          failed: CC.kind,
          wasmBuild: FC.wasm,
          clientVersion: FC.client
        },
        [IC, wC] = CC.came ? ["MODEL-heldCame", "a model file that would not download came after all"] : ["MODEL-held", "a model file would not download: asking for it more rarely"];
      return Oz({
        kind: "recovered",
        code: IC,
        site: DF,
        fatal: !1,
        message: wC,
        details: zC
      })
    }

    function dI(CC, FC) {
      const zC = {
        wasmBuild: FC.wasm,
        clientVersion: FC.client
      };
      return Oz({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: uF,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: zC,
        error: CC
      })
    }

    function hI(CC, FC, zC) {
      const IC = {
        delayMs: String(FC),
        wasmBuild: zC.wasm,
        clientVersion: zC.client
      };
      CC instanceof cF.e && (IC.status = String(CC.status));
      return Oz({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: uF,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: IC,
        error: CC
      })
    }

    function TI(CC, FC) {
      const zC = {
        wasmBuild: FC.wasm,
        clientVersion: FC.client
      };
      return Oz({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: lC.y,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: zC,
        error: CC
      })
    }

    function BI(CC, FC) {
      const zC = {
        wasmBuild: FC.wasm,
        clientVersion: FC.client
      };
      return Oz({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: XF,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: zC,
        error: CC
      })
    }

    function XI(CC, FC, zC, IC) {
      const wC = {
        wasmBuild: IC.wasm,
        clientVersion: IC.client
      };
      return Oz({
        kind: "texturePackKeptOut",
        code: (0, nC.h)("wasm", CC, FC),
        site: mF,
        fatal: !1,
        message: FC.detail,
        details: wC,
        error: zC
      })
    }

    function mI(CC, FC) {
      const {
        frames: zC,
        acks: IC,
        mask: wC,
        outcome: cC
      } = CC, gC = {
        frames: String(zC),
        acks: String(IC),
        mask: String(wC),
        outcome: null !== cC && void 0 !== cC ? cC : "resynced",
        wasmBuild: FC.wasm,
        clientVersion: FC.client
      };
      return Oz({
        kind: "recovered",
        code: "rejoined" === cC ? "CORE-eventOverflowRejoin" : "failed" === cC ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: TF,
        fatal: !1,
        message: `the event buffer refused records in ${zC} frames`,
        details: gC
      })
    }

    function LI(CC, FC, zC) {
      return Oz({
        kind: "recovered",
        code: "CORE-workerLost",
        site: CC,
        fatal: !1,
        message: `a ${CC} worker was lost`,
        details: {
          reason: FC,
          wasmBuild: zC.wasm,
          clientVersion: zC.client
        }
      })
    }

    function lI(CC, FC, zC, IC) {
      const wC = {
          reason: CC,
          pageBuild: IC.build,
          pageAgeMin: String(Math.floor(IC.ageMs / 6e4)),
          wasmBuild: zC.wasm,
          clientVersion: zC.client
        },
        cC = FC ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return Oz({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: lC.y,
        fatal: !1,
        message: cC,
        details: wC
      })
    }
    const eI = ["first", "second", "third", "fourth"];

    function sI(CC, FC, zC, IC) {
      var wC;
      const cC = (0, aF.o)(CC.kind, CC.refusedBytes),
        gC = {
          ...gI(CC),
          wasmMemoryMiB: String(Math.floor(CC.memoryBytes / 2 ** 20)),
          errorCount: String(FC)
        },
        yC = {
          ...gC,
          wasmBuild: IC.wasm,
          clientVersion: IC.client
        },
        kC = null !== (wC = eI[FC - 1]) && void 0 !== wC ? wC : "later";
      return Oz({
        kind: "recovered",
        code: "CORE-worldgenWorkerTrapped",
        site: lC.y,
        fatal: !1,
        message: `${cC}; a world-gen worker trapped, the page's ${kC}: ${zC?"restarted":"chunks come whole"}`,
        details: yC,
        instance: String(FC),
        countContext: gC
      })
    }

    function jI(CC, FC, zC) {
      const IC = {
        wasmBuild: zC.wasm,
        clientVersion: zC.client
      };
      return Oz({
        kind: "recovered",
        code: CC,
        site: lC.k,
        fatal: !1,
        message: FC,
        details: IC
      })
    }

    function KI(CC, FC) {
      const zC = {
        lastReason: CC,
        wasmBuild: FC.wasm,
        clientVersion: FC.client
      };
      return Oz({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: lC.y,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: zC
      })
    }

    function YI(CC, FC, zC) {
      return Oz({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: lC.h,
        fatal: !1,
        message: `${(0,IF.v)(CC)}: the session shed load`,
        details: {
          cause: CC,
          ...FC,
          wasmBuild: zC.wasm,
          clientVersion: zC.client
        }
      })
    }

    function rI(CC, FC, zC, IC) {
      var wC, cC;
      return {
        game: CC,
        cause: FC,
        census: null === zC ? "none" : JSON.stringify(zC),
        gpu: null !== (wC = null === (cC = (0, TC.x)()) || void 0 === cC ? void 0 : cC.renderer) && void 0 !== wC ? wC : "",
        browser: (0, OC.E)(),
        wasmBuild: IC.wasm,
        clientVersion: IC.client
      }
    }

    function AI(CC, FC, zC, IC, wC) {
      const cC = (0, OC.H)(),
        gC = Az(nF(IC)),
        yC = {
          ...rI(CC, FC, zC, wC),
          renderWarned: String(cC),
          ...gC
        },
        kC = `first view drew no whole terrain in ${MF.g/1e3} s, ${FC}${cC?", render warned":""}`;
      return Oz({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: LF,
        fatal: !1,
        message: kC,
        details: yC,
        countContext: gC
      })
    }

    function oI(CC, FC, zC, IC, wC) {
      const cC = {
          ...rI(CC, zC.cause, IC, wC),
          waitedMs: String(Math.round(FC.waitedMs)),
          visibleMs: String(Math.round(FC.visibleMs)),
          drawnMs: String(Math.round(FC.drawnMs)),
          frames: String(FC.frames),
          renderPending: String(zC.renderPending),
          viewWait: null === zC.wait ? "none" : zC.wait.slice(0, 6).join(",")
        },
        gC = (0, eC.f)(FC, zC);
      return Oz({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: LF,
        fatal: !1,
        message: gC,
        details: cC
      })
    }

    function Cw(CC, FC, zC, IC) {
      var wC, cC;
      const gC = {
          game: CC,
          step: FC.step,
          end: FC.end,
          matchmaking: String(zC.matchmaking),
          pack: String(zC.pack),
          videoAd: zC.videoAd,
          stepVisibleMs: String(Math.round(FC.stepVisibleMs)),
          visibleMs: String(Math.round(FC.visibleMs)),
          stepWaitedMs: String(Math.round(FC.stepWaitedMs)),
          waitedMs: String(Math.round(FC.waitedMs)),
          hides: String(FC.hides),
          seenMs: String(Math.round(FC.seenMs)),
          rafs: String(FC.rafs),
          timers: String(FC.timers),
          timerGapMs: String(Math.round(FC.timerGapMs)),
          gpu: null !== (wC = null === (cC = (0, TC.x)()) || void 0 === cC ? void 0 : cC.renderer) && void 0 !== wC ? wC : "",
          browser: (0, OC.E)(),
          wasmBuild: IC.wasm,
          clientVersion: IC.client
        },
        yC = (0, sC.e)(FC, zC);
      return Oz({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: LF,
        fatal: !1,
        message: yC,
        details: gC
      })
    }

    function Fw(CC, FC, zC, IC, wC) {
      let cC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const gC = QC(),
        yC = DC(CC, FC, zC, IC, gC),
        kC = {
          gpuModel: gC,
          wasmBuild: wC.wasm,
          clientVersion: wC.client,
          ...(0, EC.h)(cC)
        };
      return Oz({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: lF,
        fatal: !1,
        message: yC,
        details: kC
      })
    }

    function zw(CC, FC, zC, IC) {
      const wC = QC(),
        cC = uC(CC, FC, wC),
        gC = {
          gpuModel: wC,
          wasmBuild: IC.wasm,
          clientVersion: IC.client,
          ...(0, EC.h)(zC),
          ...(0, EC.i)(zC)
        };
      return Oz({
        kind: "prePictureStall",
        code: "CORE-prePictureStall",
        site: lF,
        fatal: !1,
        message: cC,
        details: gC
      })
    }
    const Iw = "pixel_n_change";

    function ww(CC, FC, zC, IC) {
      const wC = "CORE-pixelNChange";
      (0, yC.logClientMeasurement)(Iw, IC, {
        ...zC,
        code: wC,
        message: FC
      });
      const cC = {
        ...zC,
        ...Object.fromEntries(Object.entries(IC).map((CC => {
          let [FC, zC] = CC;
          return [FC, String(zC)]
        })))
      };
      return Oz({
        kind: "pixelNChange",
        code: wC,
        site: KF,
        fatal: !1,
        message: FC,
        details: cC,
        instance: CC,
        toTransport: !1
      })
    }

    function gw(CC, FC) {
      const zC = `the quality steps threw at ${CC}: ${(0,RF.j)(FC)}`;
      return Oz({
        kind: "recovered",
        code: "CORE-qualityStepsThrew",
        site: KF,
        fatal: !1,
        message: zC,
        details: {
          at: CC
        },
        error: FC
      })
    }

    function yw(CC, FC, zC) {
      return Oz({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: CC,
        fatal: !1,
        message: `a ${CC} worker did not start`,
        details: {
          waitedMs: String(Math.round(FC)),
          wasmBuild: zC.wasm,
          clientVersion: zC.client
        }
      })
    }

    function kw(CC, FC, zC) {
      return Oz({
        kind: "recovered",
        code: "CORE-replayFault",
        site: CC,
        fatal: !1,
        message: `the replay's ${CC} failed`,
        details: {
          wasmBuild: zC.wasm,
          clientVersion: zC.client
        },
        error: FC
      })
    }

    function Gw(CC, FC) {
      const zC = {
          wasmBuild: FC.wasm,
          clientVersion: FC.client
        },
        IC = CC instanceof Error ? CC.message : String(CC);
      return Oz({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: jF,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: zC,
        instance: IC,
        error: CC
      })
    }
    const vw = {
      lost: "render device was lost",
      frames_refused: "render device refused a call",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function pw(CC) {
      if (0 === CC) return "none";
      const FC = [60, 600, 3600].find((FC => CC < FC));
      return void 0 === FC ? "ge3600" : `lt${FC}`
    }

    function nw(CC, FC) {
      return null === CC ? "unbound" : (0, qC.g)(FC - CC)
    }
    const Mw = ["first", "second", "third"];

    function Nw(CC) {
      var FC;
      return `hidden restore ${null!==(FC=Mw[CC-1])&&void 0!==FC?FC:(0,bC.c)(String(CC))}`
    }
    const iw = {
      ground: "ground back",
      empty: "no ground in view",
      joining: "in a join"
    };

    function tw(CC, FC) {
      let {
        firstFrameMs: zC,
        endMs: IC,
        view: wC
      } = FC;
      Oz({
        kind: "hiddenRestoreDrew",
        code: `CORE-hiddenRestoreDrew_s${Math.floor(IC/1e3)}`,
        site: xF,
        instance: String(CC),
        fatal: !1,
        message: `${Nw(CC)}, ${iw[wC]}, first frame ${(0,bC.c)(Math.floor(zC/1e3))}`
      })
    }

    function Jw(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [arguments.length > 4 && void 0 !== arguments[4] && arguments[4] ? "light" : "", IC > 0 ? Nw(IC) : "", 0 !== (CC & RC.eb.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (CC & RC.eb.LINKS_RUNNING) ? "links running" : "", `frames ${(0,bC.c)(pw(CC&RC.eb.FRAMES))}`, `up ${(0,bC.c)(nw(FC,zC))}`].filter(Boolean).join(", ") + (0, jC.c)() + (0, jC.q)()
    }

    function fw(CC, FC, zC, IC) {
      return `: ${CC}, ${FC?"restore lost":"not restored"}, up ${(0,bC.c)(nw(zC,IC))}`
    }
    const Uw = ", hidden restore fell back: ",
      Sw = ", reloading on webgpu after a hidden gpu process kill";

    function Pw(CC, FC, zC) {
      const IC = "lost" === FC && void 0 !== zC ? ` (${zC})` : "";
      return `the ${CC} ${vw[FC]}${IC}`
    }
    const Ww = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function Vw(CC, FC) {
      return null !== FC || CC > 0 ? ` hr-${null!==FC&&void 0!==FC?FC:"none"}` : ""
    }

    function aw(CC, FC, zC, IC) {
      var wC;
      let {
        restoreLost: cC = !1,
        adapterRemembered: gC = !1,
        hiddenKillRetry: yC = !1,
        hiddenRestores: kC = 0,
        hiddenRestoreFallback: GC = null
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, vC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const pC = null === zC || void 0 === zC ? void 0 : zC.message,
        nC = "pipeline_failed" === FC ? FC : zC instanceof mC.i ? "timeout" : (0, qC.o)("frames_refused" === FC, "string" === typeof pC ? pC : "", "destroyed" === Ow(zC)),
        MC = null === IC.boundAtMs ? "unbound" : `up${(0,qC.d)(vC-IC.boundAtMs)}`,
        NC = null === IC.adapter ? "no adapter" : (0, qC.l)(IC.adapter),
        iC = `${!0===IC.indirectHangs?" ih":""}${!0===IC.restoresSkipped?" nr":""}${cC?" rl":""}${gC?" ar":""}${yC?" hk":""}`,
        tC = `${nC} ${(0,mC.k)()?"hidden":"visible"} ${MC}${iC}`,
        JC = ` ${NC}${(0,jC.c)()}${(0,jC.q)()}`,
        fC = `${tC}${JC}`;
      if ("webgpu" !== CC || "lost" !== FC && "frames_refused" !== FC) return {
        detail: fC,
        count: void 0
      };
      return {
        detail: fC,
        count: {
          errorKind: "render_lost",
          error: new Error(`${tC}${Vw(kC,GC)}${JC}`),
          code: (0, qC.t)(nC, null !== (wC = IC.boundAtMs) && void 0 !== wC ? wC : vC, vC).code,
          fields: {
            renderBackend: OF.e.webgpu
          }
        }
      }
    }

    function Hw(CC, FC, zC) {
      const {
        count: IC
      } = aw("webgpu", CC, FC, zC);
      void 0 !== IC && Qz(IC)
    }
    const Rw = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function Ow(CC) {
      var FC;
      return null !== (FC = CC instanceof Error ? CC.reason : void 0) && void 0 !== FC ? FC : ""
    }

    function bw(CC, FC, IC) {
      var wC, cC, gC, yC, kC;
      let {
        from: vC,
        cause: pC = "lost",
        restoreLost: nC = !1,
        adapterRemembered: MC = !1,
        error: NC,
        context: iC = Ww,
        session: tC = Rw,
        hiddenRestores: JC = 0,
        hiddenKillRetry: fC = !1,
        hiddenRestoreFallback: UC = null
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, SC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: PC,
        count: WC
      } = aw(CC, pC, NC, iC, {
        restoreLost: nC,
        adapterRemembered: MC,
        hiddenKillRetry: fC,
        hiddenRestores: JC,
        hiddenRestoreFallback: UC
      }, SC), VC = {
        reloadFrom: null !== vC && void 0 !== vC ? vC : "",
        losses: String(FC),
        cause: pC,
        detail: PC,
        vendor: null !== (wC = null === (cC = iC.adapter) || void 0 === cC ? void 0 : cC.vendor) && void 0 !== wC ? wC : "",
        architecture: null !== (gC = null === (yC = iC.adapter) || void 0 === yC ? void 0 : yC.architecture) && void 0 !== gC ? gC : "",
        indirectHangs: String(iC.indirectHangs),
        restoresSkipped: String(iC.restoresSkipped),
        restoreLost: String(nC),
        adapterRemembered: String(MC),
        lossReason: Ow(NC),
        hiddenRestores: String(JC),
        hiddenKillRetry: String(fC),
        hiddenRestoreFallback: null !== UC && void 0 !== UC ? UC : "",
        samples: String(tC.samples),
        sunShadows: String(tC.sunShadows),
        renderDistance: String(tC.renderDistance),
        gpuFamily: null !== (kC = (0, GC.e)()) && void 0 !== kC ? kC : "",
        browser: (0, OC.E)(),
        siteUsed: dC.siteUsed,
        wasmBuild: IC.wasm,
        clientVersion: IC.client
      }, aC = "webgpu" !== CC && void 0 !== vC ? fw(vC, nC, iC.boundAtMs, SC) : "", HC = fC ? Sw : "", RC = null === UC ? "" : `${Uw}${UC.replaceAll("_"," ")}`, bC = `${Pw(CC,pC)}${aC}${RC}${HC}${(0,jC.c)()}${(0,jC.q)()}`, xC = Oz({
        kind: "recovered",
        code: "CORE-renderLost",
        site: dF,
        fatal: !1,
        message: bC,
        details: VC,
        error: NC,
        countAs: WC
      });
      return Lz("ga", (async () => {
        const {
          logError: FC
        } = await Promise.resolve().then((() => zC(6526))), IC = `${qC.b["webgpu"===CC?"WebGPU":"WebGL2"]}\n Error: ${PC}`;
        FC("warning", IC), FC("error", IC)
      })), xC
    }

    function xw(CC, FC) {
      var zC, IC;
      const wC = null === CC.name ? "TEXTURE-sources" : null === CC.url ? "TEXTURE-nourl" : CC.error instanceof NF.d ? `TEXTURE-${CC.error.status}` : "TEXTURE-network",
        cC = null === CC.name ? "terrain textures could not load" : `terrain texture ${CC.name} could not load`,
        gC = {
          texture: null !== (zC = CC.name) && void 0 !== zC ? zC : "",
          url: null !== (IC = CC.url) && void 0 !== IC ? IC : "",
          wasmBuild: FC.wasm,
          clientVersion: FC.client
        };
      return Oz({
        kind: "terrainTexture",
        code: wC,
        site: lC.x,
        fatal: !1,
        message: cC,
        details: gC,
        error: CC.error
      })
    }
    const Zw = {
      previewAnimations: {
        site: hF,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: BF,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function Ew(CC, FC, zC, IC) {
      const {
        site: wC,
        prefix: cC,
        name: gC
      } = Zw[CC], {
        stage: yC,
        error: kC
      } = zC;
      return Oz({
        kind: CC,
        code: "decode" === yC ? null === kC ? `${cC}-decode` : `${cC}-trap` : kC instanceof cF.e ? `${cC}-${kC.status}` : `${cC}-network`,
        site: wC,
        fatal: !1,
        message: "decode" === yC ? `${gC} did not decode` : `${gC} could not load`,
        details: {
          url: FC,
          wasmBuild: IC.wasm,
          clientVersion: IC.client
        },
        error: kC
      })
    }
    const Qw = "staleBuild";

    function Dw(CC, FC, zC) {
      const IC = {
          failedSite: CC.site,
          url: CC.url,
          from: CC.from,
          sameBuild: String(CC.from === FC),
          reloadMs: String(Math.max(0, Date.now() - CC.at)),
          wasmBuild: zC.wasm,
          clientVersion: zC.client
        },
        wC = `reloaded into a newer build after ${CC.site} failed to load: ${CC.error}`;
      return Oz({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: Qw,
        fatal: !1,
        message: wC,
        details: IC
      })
    }
  },
  42715: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => kC,
      i: () => cC,
      j: () => yC
    });
    var IC = zC(42280);
    const wC = {
      horizontal: 2,
      vertical: 2
    };

    function cC(CC) {
      return CC()
    }

    function gC(CC, FC) {
      return CC.horizontal < FC.horizontal ? {
        horizontal: CC.horizontal + 1,
        vertical: CC.vertical
      } : CC.vertical < FC.vertical ? {
        horizontal: CC.horizontal,
        vertical: CC.vertical + 1
      } : null
    }

    function yC(CC, FC) {
      return null === FC ? CC : {
        horizontal: Math.min(CC.horizontal, FC.horizontal),
        vertical: Math.min(CC.vertical, FC.vertical)
      }
    }
    class kC {
      constructor(CC, FC, zC, IC) {
        let cC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = CC, this.signals = FC, this.clock = zC, this.onCeiling = IC, this.log = cC, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = CC => this.pacing() || this.held ? new Promise(((FC, zC) => {
          this.queue.push((() => {
            let IC;
            try {
              IC = CC()
            } catch (wC) {
              IC = Promise.reject(wC)
            }
            return IC.then(FC, zC)
          })), this.pump()
        })) : CC(), this.ceiling = CC ? {
          ...wC
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const CC = this.reachableTarget();
        this.setCeiling(null !== CC && GC(wC, CC) ? null : {
          ...wC
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (CC ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(CC) {
        this.target = {
          ...CC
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
          generation: CC
        } = this;
        return FC => CC !== this.generation ? new Promise((() => {})) : this.pace(FC)
      }
      check() {
        if (null === this.joinedAt) return;
        const CC = this.clock.now(),
          FC = CC - this.joinedAt,
          zC = FC >= 36e4,
          IC = zC ? !this.gcHigh() : this.calm();
        FC >= 3e4 && this.signals.markBaseline(), CC - this.lastLogAt >= 3e4 && (this.lastLogAt = CC, this.logState(FC)), !this.loadsReleased && FC >= 18e4 && IC && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(FC/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: wC
        } = this, cC = this.reachableTarget(), yC = this.signals.sheds() > this.shedsAtJoin;
        if (yC && null !== wC && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(FC/1e3)} s after the join`)), null !== wC && null !== cC && !yC && IC && FC >= 9e4 && CC - this.lastStepAt >= 3e4) {
          var kC;
          const IC = gC(wC, cC);
          null === IC ? (this.lastStepAt = CC, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(FC/1e3)} s after the join`)) : (zC || (null !== (kC = this.signals.headroomBytes()) && void 0 !== kC ? kC : 1) > 0) && (this.lastStepAt = CC, this.rings++, this.setCeiling(GC(IC, cC) ? null : IC), this.log(`ring ${this.rings} up: render distance [${IC.horizontal}, ${IC.vertical}] of [${cC.horizontal}, ${cC.vertical}], ${Math.round(FC/1e3)} s after the join${zC?" (backstop)":""}`))
        }
        var vC;
        if (this.loadsReleased && (null === this.ceiling || yC)) return this.log(`done ${Math.round(FC/1e3)} s after the join: rings ${this.rings}`), null === (vC = this.stopCheck) || void 0 === vC || vC.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var CC;
        null === (CC = this.stopCheck) || void 0 === CC || CC.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(CC) {
        const FC = this.signals.gc(),
          zC = this.signals.headroomBytes(),
          wC = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(CC/1e3)} s: rings ${this.rings}, ceiling ${wC}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===FC?"-":FC.full30s}${!0===(null===FC||void 0===FC?void 0:FC.high)?" high":""}, headroom ` + (null === zC ? "-" : `${Math.round(zC/IC.d)} MiB`))
      }
      snapshot() {
        var CC, FC;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (CC = null === (FC = this.ceiling) || void 0 === FC ? void 0 : FC.horizontal) && void 0 !== CC ? CC : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const CC = this.signals.gc();
        return null === CC || CC.full30s <= 1 && !CC.high
      }
      gcHigh() {
        var CC;
        return !0 === (null === (CC = this.signals.gc()) || void 0 === CC ? void 0 : CC.high)
      }
      setCeiling(CC) {
        this.ceiling = CC, this.onCeiling(null === CC ? null : {
          ...CC
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var CC, FC, zC;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (CC = this.stopCheck) || void 0 === CC || CC.call(this), this.stopCheck = null, null !== this.ceiling && (FC = this.ceiling, zC = wC, FC.horizontal === zC.horizontal && FC.vertical === zC.vertical) || this.setCeiling({
          ...wC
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
        const CC = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!CC || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const CC = this.clock.now();
            if (this.pressureSince ??= CC, CC - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const CC = this.queue.shift();
          if (void 0 === CC) return;
          this.start(CC)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var CC;
        null === (CC = this.stopPump) || void 0 === CC || CC.call(this), this.stopPump = null
      }
      start(CC) {
        this.running++;
        const {
          generation: FC
        } = this;
        let zC = !1,
          IC = null;
        const wC = () => {
          var CC;
          zC || (zC = !0, null === (CC = IC) || void 0 === CC || CC(), FC === this.generation && (this.running--, this.pump()))
        };
        IC = this.clock.after(1e4, wC), CC().finally(wC)
      }
    }

    function GC(CC, FC) {
      return FC.horizontal <= CC.horizontal && FC.vertical <= CC.vertical
    }
  },
  42643: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      g: () => wC,
      h: () => gC,
      j: () => kC
    });
    var IC = zC(8710);
    const wC = 3e4,
      cC = 900;

    function gC(CC, FC) {
      const zC = null === CC ? 0 : FC - CC;
      return zC <= cC ? zC : 0
    }
    class yC {
      constructor(CC) {
        this.report = CC, this.waitedMs = 0, this.lastMs = null
      }
      frame(CC, FC) {
        return !!FC || (this.waitedMs += gC(this.lastMs, CC), this.lastMs = CC, !(this.waitedMs < wC) && (this.report(), !0))
      }
    }

    function kC(CC, FC) {
      return 0 === (CC & IC.ob.ChunkRequested) ? "no_chunk_request" : 0 === (CC & IC.ob.ChunkStored) ? "chunk_not_stored" : 0 === (CC & IC.ob.MeshLanded) ? "not_meshed" : null === FC ? "no_frame_drawn" : 0 === FC.terrainParts ? "no_terrain_parts" : FC.terrainCompiling > 0 ? "terrain_compiling" : FC.terrainOpaque + FC.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  42634: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => kC,
      d: () => gC,
      e: () => pC,
      f: () => vC,
      h: () => GC
    });
    var IC = zC(984),
      wC = zC(42643);
    const cC = ["view", "startup", "skipped"];

    function gC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC;
      return 0 === CC.clientWidth || 0 === CC.clientHeight || 0 === FC.width || 0 === FC.height
    }

    function yC(CC) {
      if (null === CC) return "none";
      const [FC, zC, IC, wC] = CC, cC = [
        ["link", FC],
        ["terrain", zC],
        ["held", IC],
        ["other", wC]
      ];
      let gC = "none",
        yC = 0;
      for (const [kC, GC] of cC) GC > yC && (gC = kC, yC = GC);
      return gC
    }
    class kC {
      constructor(CC) {
        this.gap = CC, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(CC, FC) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = CC, FC || this.pageShown(CC))
      }
      pageShown(CC) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = CC, this.gap.restart(CC))
      }
      animationFrame(CC, FC, zC) {
        !this.open || null === this.visibleFromMs || CC <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === FC ? this.gap.paced() : "skipped" === FC ? this.undrawn.skipped++ : "none" === FC && this.undrawn[zC ? "startup" : "view"]++)
      }
      frame(CC) {
        this.open && (this.drawnMs += (0, wC.h)(this.lastFrameMs, CC), this.lastFrameMs = CC, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(CC, FC) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === CC) return this.gap.stop(), null;
        const zC = null === this.visibleFromMs ? null : this.gap.words(!1, FC);
        return this.gap.stop(), {
          end: CC,
          waitedMs: Math.max(FC - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(FC - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: zC
        }
      }
    }

    function GC(CC) {
      return CC < 5e3 ? "brief" : CC < 15e3 ? "short" : CC < 6e4 ? "long" : "very_long"
    }

    function vC(CC, FC) {
      var zC, IC;
      const wC = [...null === CC.page ? [] : CC.page.split(" "), ...cC.filter((FC => CC.undrawn[FC] > 0)).map((CC => `undrawn:${CC}`)), ...FC.canvasEmpty ? ["canvas:empty"] : []];
      return pC([
        ["", `first view unshown, ${FC.cause}, ended ${CC.end}`],
        [", ", 0 === CC.visibleMs ? "visible none" : `visible ${GC(CC.visibleMs)}`],
        [", ", 0 === CC.frames ? "no frames" : `drew ${GC(CC.drawnMs)}`], ...wC.map(((CC, FC) => [0 === FC ? ", " : " ", CC])), [", ", `waited ${GC(CC.waitedMs)}`],
        [", ", FC.bound ? "bound" : "unbound"], ...FC.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", FC.startupLoaded ? "startup in" : "startup out"],
        [", ", FC.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${yC(FC.wait)}${(null!==(zC=null===(IC=FC.wait)||void 0===IC?void 0:IC[4])&&void 0!==zC?zC:0)>0?" gapped":""}`]
      ])
    }

    function pC(CC) {
      let FC = "";
      for (const [zC, wC] of CC) {
        const CC = FC + zC + wC;
        if (CC.length > IC.Ab) break;
        FC = CC
      }
      return FC
    }
  },
  42754: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => vC,
      f: () => pC,
      i: () => nC
    });
    var IC = zC(2593),
      wC = zC(1719);
    const cC = "glOpenFailure",
      gC = "glOpenFailedVisit",
      yC = 6048e5,
      kC = " reloading",
      GC = [
        [12e4, "within two minutes"],
        [6e5, "within ten minutes"],
        [36e5, "within an hour"],
        [864e5, "within a day"]
      ];

    function vC(CC) {
      const FC = null !== CC && (0, wC.o)((0, wC.w)(), gC) !== CC;
      try {
        var zC, IC;
        if (null !== CC) null === (IC = (0, wC.w)()) || void 0 === IC || IC.setItem(gC, CC);
        null === (zC = (0, wC.k)()) || void 0 === zC || zC.setItem(cC, String(Date.now()))
      } catch {}
      return FC
    }

    function pC() {
      const CC = (0, wC.o)((0, wC.k)(), cC);
      try {
        var FC;
        if (null !== CC) null === (FC = (0, wC.k)()) || void 0 === FC || FC.setItem(cC, `${CC}${kC}`)
      } catch {}
    }

    function nC(CC) {
      var FC;
      const zC = (0, wC.o)((0, wC.k)(), cC);
      if (null === zC) return null;
      try {
        var vC;
        null === (vC = (0, wC.k)()) || void 0 === vC || vC.removeItem(cC)
      } catch {}
      const pC = Date.now() - parseInt(zC, 10);
      if (!(pC >= 0 && pC < yC)) return null;
      const nC = null !== CC && (0, wC.o)((0, wC.w)(), gC) === CC,
        MC = GC.find((CC => {
          let [FC] = CC;
          return pC < FC
        }));
      return {
        how: IC.s && zC.endsWith(kC) ? "after the reload" : nC ? "same visit" : "new visit",
        after: null !== (FC = null === MC || void 0 === MC ? void 0 : MC[1]) && void 0 !== FC ? FC : "within a week"
      }
    }
  },
  42491: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => IC,
      f: () => gC,
      g: () => wC,
      h: () => cC
    });
    const IC = 1e4;

    function wC(CC) {
      return CC instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(CC.message)
    }

    function cC(CC) {
      return CC instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(CC.message)
    }
    class gC {
      constructor(CC) {
        var FC, zC;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = CC => {
          var FC;
          CC.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (FC = this.wake) || void 0 === FC || FC.call(this)
        }, this.onRestored = () => {
          var CC;
          this.restoredSeen = !0, null === (CC = this.wake) || void 0 === CC || CC.call(this)
        };
        const IC = CC;
        this.target = "function" === typeof(null === IC || void 0 === IC ? void 0 : IC.addEventListener) && "function" === typeof IC.removeEventListener ? IC : null, null === (FC = this.target) || void 0 === FC || FC.addEventListener("webglcontextlost", this.onLost), null === (zC = this.target) || void 0 === zC || zC.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const CC = Date.now();
        return new Promise((FC => {
          let zC = null;
          const wC = CC => {
              this.wake = null, null !== zC && clearTimeout(zC), FC(CC)
            },
            cC = () => {
              if (this.restoredSeen) return void wC("restored");
              null !== zC && clearTimeout(zC);
              const FC = Date.now() - CC,
                gC = this.lossSeen ? IC : 1e3;
              FC >= gC ? wC(this.lossSeen ? "not_restored" : "no_loss_event") : zC = setTimeout(cC, gC - FC)
            };
          this.wake = cC, cC()
        }))
      }
      stop() {
        var CC, FC;
        this.wake = null, null === (CC = this.target) || void 0 === CC || CC.removeEventListener("webglcontextlost", this.onLost), null === (FC = this.target) || void 0 === FC || FC.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  42759: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC
    });
    var IC = zC(119),
      wC = zC(7606),
      cC = zC(921);

    function gC() {
      var CC;
      if ((0, IC.isMobileApp)()) return "app";
      if ("desktopMicrosoftStore" === cC.siteUsed || (0, cC.isDiscordClient)()) return "openBrowser";
      const FC = (0, IC.pageOperatingSystem)();
      if ("ios" === FC) return "iphone";
      if ("chrome_os" === FC) return "chromebook";
      if (null === FC) return "otherBrowser";
      const zC = (0, IC.getBrowserFamily)();
      return "windows" === FC || "linux" === FC || "macos" === FC && "other" !== zC ? "graphics" === (null === (CC = (0, wC.m)(zC, FC, !1)) || void 0 === CC ? void 0 : CC.settingName) ? "graphicsSetting" : "hardwareSetting" : "otherBrowser"
    }
  },
  42662: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => wC,
      e: () => vC
    });
    var IC = zC(8707);
    const wC = {
        Loaded: 0,
        Decode: 1,
        Fetch: 2,
        Size: 3,
        Stalled: 4,
        HttpRefused: 5,
        HttpServer: 6,
        gn: 7,
        NoUrl: 8,
        NoImage: 9,
        Offline: 10,
        Other: 11
      },
      cC = new Map([
        [wC.Decode, "decode"],
        [wC.Fetch, "network"],
        [wC.Size, "size"],
        [wC.Stalled, "stalled"],
        [wC.HttpRefused, "http_4xx"],
        [wC.HttpServer, "http_5xx"],
        [wC.gn, "chunk"],
        [wC.NoUrl, "no_url"],
        [wC.NoImage, "no_image"],
        [wC.Offline, "offline"]
      ]),
      gC = 128,
      yC = new Map([
        [235, "grey_armour"],
        [236, "block"],
        [237, "attachment"],
        [238, "item_particle"],
        [239, "particle"],
        [253, "cape"],
        [254, "mob"],
        [255, "armour"]
      ]),
      kC = 254,
      GC = 4294967295;

    function vC(CC, FC) {
      var zC;
      if (CC !== IC._.PresentationImageFailed) return;
      if (FC >>> 0 === GC) return {
        image: "not_named"
      };
      const wC = FC >>> 24,
        yC = null !== (zC = cC.get(wC & ~gC)) && void 0 !== zC ? zC : "other";
      return {
        image: `${pC(FC>>>16&255,65535&FC)}:${yC}${0===(wC&gC)?"":":kept"}`
      }
    }

    function pC(CC, FC) {
      var zC;
      return CC === kC && 0 === FC ? "player_skin" : null !== (zC = yC.get(CC)) && void 0 !== zC ? zC : CC < 235 ? "model" : "mob_part"
    }
  },
  42747: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => vC,
      f: () => MC
    });
    var IC = zC(1555),
      wC = zC(42361),
      cC = zC(6691);
    const gC = 8192;

    function yC(CC) {
      const {
        width: FC,
        height: zC
      } = CC, IC = Math.max(1, Math.min(zC, gC)), cC = (0, wC.h)(FC, IC, {
        willReadFrequently: !0
      });
      if (!cC) throw new Error("no 2D context to read the texture back");
      cC.globalCompositeOperation = "copy";
      const yC = new Uint8Array(FC * zC * 4);
      for (let wC = 0; wC < zC; wC += IC) {
        const gC = Math.min(IC, zC - wC);
        cC.drawImage(CC, 0, wC, FC, gC, 0, 0, FC, gC), yC.set(cC.getImageData(0, 0, FC, gC).data, wC * FC * 4)
      }
      return {
        width: FC,
        height: zC,
        pixels: yC
      }
    }
    const kC = [50, 250],
      GC = 2e3;
    async function vC(CC) {
      const FC = nC(await CC());
      if (!(0, cC.k)() || !MC(FC.pixels)) return FC;
      for (const zC of kC) {
        await new Promise((CC => {
          setTimeout(CC, zC)
        }));
        const FC = await pC(CC);
        if (null !== FC && !MC(FC.pixels)) return FC
      }
      return FC
    }

    function pC(CC) {
      const FC = CC().then(nC).catch((() => null));
      return (0, IC.l)(FC, GC)
    }

    function nC(CC) {
      try {
        return yC(CC)
      } finally {
        CC.close()
      }
    }

    function MC(CC) {
      return CC.every((CC => 0 === CC))
    }
  },
  42671: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => tC,
      f: () => JC,
      e: () => iC
    });
    var IC = zC(1858),
      wC = zC(4285),
      cC = zC(14036),
      gC = zC(10489),
      yC = zC(42680);
    const kC = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      GC = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function vC(CC, FC) {
      if (CC instanceof gC.B) return {
        at: kC[FC],
        code: 0
      };
      const zC = (0, cC.f)(CC),
        IC = "number" === typeof zC ? zC : 0;
      return null !== (0, yC.d)(IC).name ? {
        at: "refused",
        code: IC
      } : {
        at: GC[FC],
        code: IC
      }
    }
    var pC = zC(10505),
      nC = zC(42689);
    const MC = "seat reservation expired.",
      NC = "early_leave";

    function iC(CC) {
      if (CC instanceof gC.B) return "expected";
      if (CC instanceof pC.r) return CC.networkLost ? "expected" : "unrecognised";
      if (CC instanceof pC.b) {
        if ("closed" === CC.stage && (0 === CC.code || (0, wC.d)(CC.code))) return "expected";
        if ("roomError" === CC.stage && (CC.serverText === MC || CC.serverText === NC)) return "expected"
      }
      return CC instanceof pC.b || CC instanceof pC.k ? null === (0, yC.d)(CC.code).name ? "unrecognised" : "known" : (0, IC.f)(CC) ? "expected" : CC instanceof pC.v || CC instanceof nC.e ? "known" : "unrecognised"
    }

    function tC(CC) {
      return CC instanceof gC.B ? "timedOut" : "expected" !== iC(CC) || (0, IC.f)(CC) || CC instanceof pC.b && 1001 === CC.code ? void 0 : "failed"
    }

    function JC(CC) {
      return CC instanceof pC.b && "attach" !== CC.stage ? vC(CC, "closed" !== CC.stage || CC.socketOpened ? "socket" : "socket_unopened") : CC instanceof pC.r ? {
        at: "seat_lost",
        code: CC.httpStatus
      } : CC instanceof pC.k || CC instanceof gC.B ? vC(CC, CC instanceof gC.B ? CC.leg : "seat") : void 0
    }
  },
  42696: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => vC,
      i: () => nC,
      l: () => pC
    });
    var IC = zC(53);
    const wC = "wasmJoinWarm",
      cC = 8,
      gC = 64;

    function yC(CC) {
      return "number" === typeof CC && Number.isInteger(CC) && CC >= 0 && CC <= 4294967295
    }

    function kC(CC) {
      if ("object" !== typeof CC || null === CC) return !1;
      const {
        game: FC,
        codes: zC
      } = CC;
      return "string" === typeof FC && "" !== FC && Array.isArray(zC) && zC.every(yC)
    }

    function GC(CC) {
      const FC = CC.getItem(wC);
      return Array.isArray(FC) ? FC.filter(kC).slice(0, cC) : []
    }

    function vC(CC) {
      var FC;
      const zC = GC(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IC.k),
        wC = null === CC ? zC[0] : zC.find((FC => FC.game === CC));
      return Uint32Array.from(null !== (FC = null === wC || void 0 === wC ? void 0 : wC.codes.slice(0, gC)) && void 0 !== FC ? FC : [])
    }

    function pC() {
      var CC, FC;
      return null !== (CC = null === (FC = GC(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IC.k)[0]) || void 0 === FC ? void 0 : FC.game) && void 0 !== CC ? CC : null
    }

    function nC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IC.k;
      const kC = Array.from(FC).filter(yC).slice(0, gC);
      if ("" === CC || 0 === kC.length) return;
      const vC = GC(zC).filter((FC => FC.game !== CC));
      zC.setItem(wC, [{
        game: CC,
        codes: kC
      }, ...vC].slice(0, cC))
    }
  },
  42709: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => fC,
      e: () => UC,
      i: () => VC,
      m: () => PC
    });
    var IC = zC(8707),
      wC = zC(42715),
      cC = zC(4229),
      gC = zC(1612),
      yC = zC(1229);
    const kC = [3e4, 6e4, 12e4],
      GC = [15e3, 12e4, 24e4, 48e4, 96e4];

    function vC(CC) {
      return (0, cC.K)(CC) ? "dropped" : CC instanceof cC.e ? "missing" : null
    }

    function pC(CC, FC) {
      return {
        waits: CC,
        goesOn: FC,
        files: new Map,
        turns: 0,
        timer: void 0,
        running: !1,
        again: !1,
        owed: !1
      }
    }

    function nC(CC) {
      return Array.from(CC.takers.values()).includes(!0)
    }

    function MC(CC) {
      return Array.from(CC.files.values()).some(nC)
    }
    const NC = new class {
      constructor() {
        this.dropped = pC(kC, (CC => "dropped" !== CC)), this.missing = pC(GC, (CC => "came" === CC)), this.wakeTimer = void 0, this.lastWake = -1 / 0, this.listening = !1, this.online = () => {
          this.wake()
        }, this.shown = () => {
          (0, yC.k)() || (this.wake(), this.missing.owed && (this.missing.owed = !1, this.turn(this.missing)))
        }
      }
      get size() {
        return this.dropped.files.size + this.missing.files.size
      }
      wait(CC, FC, zC, IC) {
        var wC, cC;
        const gC = null !== (wC = null !== (cC = this.dropped.files.get(CC)) && void 0 !== cC ? cC : this.missing.files.get(CC)) && void 0 !== wC ? wC : {
          url: CC,
          takers: new Map
        };
        gC.takers.set(IC, zC), this.place(gC, FC), this.settle()
      }
      cancel(CC, FC) {
        for (const {
            files: zC
          }
          of [this.dropped, this.missing]) {
          const IC = zC.get(CC);
          !0 === (null === IC || void 0 === IC ? void 0 : IC.takers.delete(FC)) && 0 === IC.takers.size && zC.delete(CC)
        }
        this.settle()
      }
      wake() {
        if (void 0 !== this.wakeTimer || 0 === this.dropped.files.size) return;
        const CC = Math.max(0, this.lastWake + 15e3 - performance.now());
        this.wakeTimer = setTimeout((() => {
          this.wakeTimer = void 0, this.lastWake = performance.now(), this.dropped.turns = 0, this.goNow(this.dropped)
        }), CC + 1e3 * Math.random())
      }
      waits(CC) {
        return this.dropped.files.get(CC.url) === CC || this.missing.files.get(CC.url) === CC
      }
      place(CC, FC) {
        this.dropped.files.delete(CC.url), this.missing.files.delete(CC.url), this[FC].files.set(CC.url, CC)
      }
      settle() {
        for (const FC of [this.dropped, this.missing])
          if (MC(FC)) {
            if (void 0 === FC.timer && !FC.running && !FC.owed) {
              const CC = FC.waits[Math.min(FC.turns, FC.waits.length - 1)];
              FC.timer = setTimeout((() => {
                FC.timer = void 0, this.turn(FC)
              }), CC * (.75 + .5 * Math.random()))
            }
          } else clearTimeout(FC.timer), FC.timer = void 0, FC.turns = 0, FC.owed = !1;
        0 === this.dropped.files.size && (clearTimeout(this.wakeTimer), this.wakeTimer = void 0);
        const CC = this.size > 0;
        CC !== this.listening && "undefined" !== typeof window && (this.listening = CC, CC ? (window.addEventListener("online", this.online), document.addEventListener("visibilitychange", this.shown)) : (window.removeEventListener("online", this.online), document.removeEventListener("visibilitychange", this.shown)))
      }
      goNow(CC) {
        CC.running ? CC.again = !0 : this.turn(CC, {
          woken: !0
        })
      }
      async turn(CC) {
        let {
          woken: FC = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if ((0, yC.k)()) return void(CC.owed = MC(CC));
        const zC = Array.from(CC.files.values()).find((CC => FC || nC(CC)));
        if (void 0 === zC) return void this.settle();
        clearTimeout(CC.timer), CC.timer = void 0, CC.owed = !1, CC.running = !0;
        const IC = await this.ask(CC, zC);
        CC.goesOn(IC) && await this.askRest(CC), CC.running = !1, CC.turns = CC.goesOn(IC) ? 0 : CC.turns + 1, CC === this.missing && "dropped" !== IC && this.goNow(this.dropped), CC.again && (CC.again = !1, this.turn(CC, {
          woken: !0
        })), this.settle()
      }
      async askRest(CC) {
        const FC = Array.from(CC.files.values());
        let zC = !1;
        await Promise.all(Array.from({
          length: 3
        }, (async () => {
          for (let IC = FC.shift(); void 0 !== IC && !zC && !(0, yC.k)(); IC = FC.shift()) CC.files.get(IC.url) !== IC || CC.goesOn(await this.ask(CC, IC)) || (zC = !0)
        })))
      }
      async ask(CC, FC) {
        let zC;
        try {
          zC = await (wC = FC.url, yC = CC === this.missing, (0, cC.y)((0, gC.k)(wC), {
            delays: [],
            ...yC && {
              cache: "no-cache"
            }
          }))
        } catch (kC) {
          var IC;
          const CC = null !== (IC = vC(kC)) && void 0 !== IC ? IC : "missing";
          return this.waits(FC) && this.place(FC, CC), CC
        }
        var wC, yC;
        if (this.waits(FC)) {
          this.dropped.files.delete(FC.url), this.missing.files.delete(FC.url);
          for (const CC of Array.from(FC.takers.keys())) CC(zC)
        }
        return "came"
      }
    };
    var iC = zC(42720),
      tC = zC(42729),
      JC = zC(42282);
    const fC = 395,
      UC = 2147483648,
      SC = new Uint8Array(0);
    class PC extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class WC extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class VC {
      constructor(CC, FC, zC) {
        var IC, cC, gC, yC, kC, GC, vC, pC, nC;
        let MC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = CC, this.onFailure = zC, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.broken = new Set, this.Kp = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.coreRefused = new Set, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.late = void 0, this.onLateFile = void 0, this.coreRests = void 0, this.onHeld = void 0, this.firstHeld = null, this.lateWaits = new Map, this.playing = !0, this.stopped = !1, this.notDownloaded = new Map, this.refreshes = 0, this.nextSeq = 1;
        const tC = null !== (IC = MC.pace) && void 0 !== IC ? IC : wC.i,
          JC = null !== (cC = MC.fetchFile) && void 0 !== cC ? cC : CC => (0, iC.h)(CC);
        this.fetchFile = CC => tC((() => JC(CC))), this.build = (CC, zC) => tC((() => FC(CC, zC))), this.onWritten = null !== (gC = MC.onWritten) && void 0 !== gC ? gC : null, this.onTaken = null !== (yC = MC.onTaken) && void 0 !== yC ? yC : null, this.onPackFileFailed = null !== (kC = MC.onPackFileFailed) && void 0 !== kC ? kC : null, this.late = null !== (GC = MC.late) && void 0 !== GC ? GC : NC, this.onLateFile = null !== (vC = MC.onLateFile) && void 0 !== vC ? vC : null, this.coreRests = null !== (pC = MC.coreRests) && void 0 !== pC && pC, this.onHeld = null !== (nC = MC.onHeld) && void 0 !== nC ? nC : null, this.startupLeft = new Set(CC.startup);
        for (const wC of CC.startup) this.request(wC)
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
      drawnUrl(CC) {
        return this.drawn.get(CC)
      }
      request(CC) {
        var FC;
        const zC = this.pending.get(CC);
        if (!0 === (null === zC || void 0 === zC ? void 0 : zC.ask) || !0 === (null === (FC = this.lateWaits.get(CC)) || void 0 === FC ? void 0 : FC.lateOnly)) return;
        const IC = this.Gn(CC, !0);
        IC.recheck = void 0 !== zC;
        const wC = this.drawn.get(CC);
        if (void 0 !== wC) return IC.held = !0, IC.recheck = !0, void this.fetch(CC, IC, wC);
        this.fetchWanted(CC, IC)
      }
      async refresh() {
        const CC = ++this.refreshes,
          FC = new Set;
        for (const cC of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const CC of cC) 0 === (CC & iC.e) && FC.add(CC);
        const zC = [...FC];
        let IC;
        try {
          IC = await Promise.all(zC.map((CC => this.wanted(CC))))
        } catch {
          return null
        }
        if (CC !== this.refreshes) return null;
        const wC = {
          resent: 0,
          refetched: 0,
          delivered: zC.filter((CC => this.drawn.has(CC))).length
        };
        return zC.forEach(((CC, FC) => {
          const {
            url: zC,
            inPlaceOf: cC
          } = IC[FC], gC = this.pending.get(CC);
          if (void 0 !== gC) {
            if (gC.held || void 0 === gC.url) return void(gC.recheck = !0);
            if (gC.url === zC) return;
            wC.refetched++;
            const FC = this.Gn(CC, gC.ask);
            return FC.recheck = gC.recheck, void this.fetch(CC, FC, zC, cC)
          }
          const yC = this.written.get(CC);
          void 0 === yC ? this.drawn.get(CC) !== (null !== zC && void 0 !== zC ? zC : void 0) && (wC.resent++, this.fetch(CC, this.Gn(CC, !1), zC, cC)) : yC.url !== (null !== zC && void 0 !== zC ? zC : "") && (yC.attempt.recheck = !0)
        })), wC
      }
      taken(CC, FC) {
        const zC = new Set,
          IC = new Set;
        for (const wC of Array.from(FC)) 0 === (wC & UC) ? zC.add(wC) : IC.add((wC & ~UC) >>> 0);
        for (const [wC, cC] of this.written) cC.seq > CC || (this.written.delete(wC), zC.has(cC.seq) ? this.refusedFile(wC, cC) : this.takenFile(wC, cC, !cC.empty && !IC.has(cC.seq)))
      }
      takenFile(CC, FC, zC) {
        const {
          attempt: IC
        } = FC;
        if (zC) {
          var wC, cC;
          if (this.drawn.set(CC, FC.url), this.undrawn.delete(CC), this.notDownloaded.delete(CC), this.forgetLate(CC), FC.failed) this.broken.add(CC);
          else this.broken.delete(CC), (null === (cC = this.firstHeld) || void 0 === cC ? void 0 : cC.file) !== CC || this.firstHeld.url !== HC(FC.url) || this.firstHeld.came || this.tellHeld({
            ...this.firstHeld,
            came: !0
          });
          IC.held || this.coreRefused.delete(CC), void 0 !== IC.inPlaceOf ? this.refusedPack.set(CC, IC.inPlaceOf) : IC.held || this.refusedPack.delete(CC), null === (wC = this.onTaken) || void 0 === wC || wC.call(this, CC, !0);
          const zC = this.pending.get(CC);
          if (!0 === (null === zC || void 0 === zC ? void 0 : zC.held) && zC.url !== FC.url) {
            const zC = this.Gn(CC, !0);
            zC.held = !0, zC.recheck = !0, this.fetch(CC, zC, FC.url)
          }
        } else {
          var gC;
          this.drawn.has(CC) || this.undrawn.add(CC), null === (gC = this.onTaken) || void 0 === gC || gC.call(this, CC, !1)
        }
        IC.recheck && this.resendIfChanged(CC)
      }
      refusedFile(CC, FC) {
        var zC, IC;
        if (null === (zC = this.onTaken) || void 0 === zC || zC.call(this, CC, !1), this.refusedPack.set(CC, FC.url), this.coreRefused.add(CC), this.notDownloaded.delete(CC), this.pending.has(CC)) return void(null === (IC = this.onPackFileFailed) || void 0 === IC || IC.call(this, CC, aC(FC.url)));
        const wC = this.Gn(CC, FC.attempt.ask);
        wC.recheck = FC.attempt.recheck, this.afterRefusal(CC, wC, FC.url)
      }
      async afterRefusal(CC, FC, zC) {
        var IC;
        let wC;
        try {
          wC = await this.wanted(CC)
        } catch (cC) {
          return void(this.pending.get(CC) === FC && this.giveUp(CC, FC, zC, cC))
        }
        this.pending.get(CC) === FC && (wC.inPlaceOf !== zC ? FC.ask || (null !== (IC = wC.url) && void 0 !== IC ? IC : void 0) !== this.drawn.get(CC) ? this.fetch(CC, FC, wC.url, wC.inPlaceOf) : this.pending.delete(CC) : this.fallBack(CC, FC, zC, aC(zC)))
      }
      Gn(CC, FC) {
        const zC = {
          url: void 0,
          ask: FC,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(CC, zC);
        for (let IC = this.ready.length - 1; IC >= 0; IC--) this.ready[IC].file === CC && this.ready.splice(IC, 1);
        return zC
      }
      async wanted(CC) {
        const FC = await this.files.url(CC);
        return null !== FC && this.refusedPack.get(CC) === FC ? {
          url: await this.files.shippedUrl(CC),
          inPlaceOf: FC
        } : {
          url: FC,
          inPlaceOf: void 0
        }
      }
      fetchWanted(CC, FC) {
        const zC = this.files.url(CC);
        zC instanceof Promise ? zC.then((zC => {
          this.fetchFound(CC, FC, zC)
        }), (zC => {
          this.pending.get(CC) === FC && this.giveUp(CC, FC, "", zC)
        })) : this.fetchFound(CC, FC, zC)
      }
      fetchFound(CC, FC, zC) {
        null !== zC && this.refusedPack.get(CC) === zC ? Promise.resolve(this.files.shippedUrl(CC)).then((IC => {
          this.fetch(CC, FC, IC, zC)
        }), (IC => {
          this.pending.get(CC) === FC && this.giveUp(CC, FC, zC, IC)
        })) : this.fetch(CC, FC, zC)
      }
      fetch(CC, FC, zC, IC) {
        this.pending.get(CC) === FC && (FC.url = zC, FC.inPlaceOf = IC, null !== zC ? this.load(CC, FC, zC) : this.buildFile(CC, FC, "", SC))
      }
      load(CC, FC, zC) {
        const IC = this.Kp.get(CC);
        (null === IC || void 0 === IC ? void 0 : IC.url) !== zC ? this.fetchFile(zC).then((IC => {
          this.pending.get(CC) === FC && (this.keep(CC, zC, IC), this.buildFile(CC, FC, zC, IC))
        }), (IC => {
          this.pending.get(CC) === FC && this.fallBack(CC, FC, zC, IC)
        })) : this.buildFile(CC, FC, zC, IC.glb)
      }
      buildFile(CC, FC, zC, IC) {
        let wC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const cC = IC.byteLength > 0 && (0, iC.k)(zC) ? (CC | iC.c) >>> 0 : CC;
        this.queueRecord(CC, FC, zC, IC, this.build(cC, IC), wC)
      }
      queueRecord(CC, FC, zC, wC, cC, gC) {
        cC.then((cC => {
          if (this.pending.get(CC) !== FC) return;
          if (IC.L + (0, IC.Ae)(cC.byteLength) > IC.Yc) return void this.ringRefused(CC, FC, zC, new PC(`${HC(zC)}'s record is ${cC.byteLength-tC.e} bytes, past the cmd ring's ${IC.Yc}`), gC);
          const yC = {
            file: CC,
            url: zC,
            payload: cC,
            glb: wC,
            attempt: FC
          };
          gC ? this.ready.unshift(yC) : this.ready.push(yC)
        }))
      }
      async fallBack(CC, FC, zC, IC) {
        var wC;
        let cC = null,
          gC = IC;
        try {
          cC = await this.files.shippedUrl(CC)
        } catch (yC) {
          gC = yC
        }
        this.pending.get(CC) === FC && (null !== cC && cC !== zC ? (null === (wC = this.onPackFileFailed) || void 0 === wC || wC.call(this, CC, IC), FC.ask || this.drawn.get(CC) !== cC ? (FC.url = cC, FC.inPlaceOf = zC, this.load(CC, FC, cC)) : this.pending.delete(CC)) : this.giveUp(CC, FC, zC, gC))
      }
      ringRefused(CC, FC, zC, IC) {
        let wC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, iC.k)(zC) ? this.fallBack(CC, FC, zC, IC): this.giveUp(CC, FC, zC, IC, wC)
      }
      giveUp(CC, FC, zC, IC) {
        let wC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.onFailure({
            file: CC,
            url: HC(zC),
            error: IC,
            startup: this.startupLeft.has(CC)
          }), !FC.ask && this.drawn.has(CC)) return void this.pending.delete(CC);
        const cC = vC(IC);
        if (null !== cC) {
          var gC;
          const yC = null !== (gC = this.notDownloaded.get(CC)) && void 0 !== gC ? gC : 0,
            kC = "missing" === cC || yC >= 8 || this.coreRefused.has(CC) && !this.drawn.has(CC);
          return this.waitLate(CC, {
            url: zC,
            kind: cC,
            lateOnly: kC,
            inPlaceOf: FC.inPlaceOf
          }), kC && null === this.firstHeld && !this.stopped && this.tellHeld({
            file: CC,
            url: HC(zC),
            kind: cC,
            came: !1
          }), yC >= 8 ? (this.pending.delete(CC), void(FC.recheck && this.resendIfChanged(CC))) : (this.notDownloaded.set(CC, yC + 1), void this.queueRecord(CC, FC, zC, SC, Promise.resolve((0, tC.s)(CC, (0, JC.j)(IC))), wC))
        }
        this.buildFile(CC, FC, zC, SC, wC)
      }
      waitLate(CC, FC) {
        const zC = this.lateWaits.get(CC);
        if (void 0 !== zC && zC.url !== FC.url && this.forgetLate(CC), this.stopped) return;
        const IC = (null === zC || void 0 === zC ? void 0 : zC.url) === FC.url ? zC.taker : zC => {
          this.lateCame(CC, FC.url, zC)
        };
        this.lateWaits.set(CC, {
          ...FC,
          taker: IC
        }), this.playing && this.late.wait(FC.url, FC.kind, this.takesTurns(FC), IC)
      }
      setPlaying(CC) {
        if (CC !== this.playing) {
          this.playing = CC;
          for (const FC of this.lateWaits.values()) CC ? this.late.wait(FC.url, FC.kind, this.takesTurns(FC), FC.taker) : this.late.cancel(FC.url, FC.taker);
          CC && this.lateWaits.size > 0 && this.late.wake()
        }
      }
      takesTurns(CC) {
        return CC.lateOnly || this.coreRests
      }
      tellHeld(CC) {
        var FC;
        this.firstHeld = CC, null === (FC = this.onHeld) || void 0 === FC || FC.call(this, CC)
      }
      forgetLate(CC) {
        const FC = this.lateWaits.get(CC);
        this.lateWaits.delete(CC), void 0 !== FC && this.late.cancel(FC.url, FC.taker)
      }
      lateCame(CC, FC, zC) {
        var IC, wC;
        const cC = this.pending.get(CC),
          gC = this.lateWaits.get(CC),
          yC = void 0 !== gC && this.takesTurns(gC);
        this.forgetLate(CC);
        const kC = this.drawn.get(CC) === FC,
          GC = this.written.get(CC);
        if ((null === GC || void 0 === GC ? void 0 : GC.url) === FC && !GC.empty || void 0 !== cC && cC.url !== FC || kC && !yC) return;
        this.keep(CC, FC, zC);
        const vC = this.Gn(CC, null !== (IC = null === cC || void 0 === cC ? void 0 : cC.ask) && void 0 !== IC ? IC : yC);
        vC.url = FC, vC.held = kC, vC.inPlaceOf = null === gC || void 0 === gC ? void 0 : gC.inPlaceOf, vC.recheck = !0, this.buildFile(CC, vC, FC, zC), null === (wC = this.onLateFile) || void 0 === wC || wC.call(this)
      }
      stop() {
        this.stopped = !0;
        for (const CC of Array.from(this.lateWaits.keys())) this.forgetLate(CC)
      }
      keep(CC, FC, zC) {
        var IC, wC;
        this.keptTotal += zC.byteLength - (null !== (IC = null === (wC = this.Kp.get(CC)) || void 0 === wC ? void 0 : wC.glb.byteLength) && void 0 !== IC ? IC : 0), this.Kp.set(CC, {
          url: FC,
          glb: zC
        })
      }
      async resendIfChanged(CC) {
        var FC;
        if (0 !== (CC & iC.e)) return;
        let zC;
        try {
          zC = await this.wanted(CC)
        } catch {
          return
        }(null !== (FC = zC.url) && void 0 !== FC ? FC : void 0) === this.drawn.get(CC) || this.pending.has(CC) || this.written.has(CC) || this.fetch(CC, this.Gn(CC, !1), zC.url, zC.inPlaceOf)
      }
      drain(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === CC) return;
        let zC = 0,
          IC = 0;
        for (; IC < this.ready.length && zC < 262144;) {
          const gC = this.ready[IC];
          if (this.written.has(gC.file)) {
            IC++;
            continue
          }
          const yC = this.nextSeq;
          new DataView(gC.payload.buffer, gC.payload.byteOffset, gC.payload.byteLength).setUint32(tC.i, yC, !0);
          const kC = gC.attempt.held && gC.glb.byteLength > 0 && this.drawn.get(gC.file) === gC.url;
          if (CC(fC, kC ? 1 : 0, gC.payload)) {
            if (this.nextSeq = yC >= UC - 1 ? 1 : yC + 1, this.ready.splice(IC, 1), zC += gC.payload.byteLength, this.pending.delete(gC.file), this.startupLeft.delete(gC.file), this.written.set(gC.file, {
                seq: yC,
                url: gC.url,
                empty: 0 === gC.glb.byteLength,
                failed: (0, tC.m)(gC.payload),
                attempt: gC.attempt
              }), gC.glb.byteLength > 0) try {
              var wC;
              null === (wC = this.onWritten) || void 0 === wC || wC.call(this, gC.file, gC.glb)
            } catch (cC) {
              console.warn("ModelFeed: reading the file's images failed", cC)
            }
          } else {
            if (null === FC || 0 === gC.glb.byteLength || FC(gC.payload.byteLength)) return;
            this.ready.splice(IC, 1);
            const CC = new PC(`${HC(gC.url)}'s record is ${gC.payload.byteLength-tC.e} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(gC.file, gC.attempt, gC.url, CC, !0)
          }
        }
      }
    }

    function aC(CC) {
      return new WC(`presentation refused ${HC(CC)}`)
    }

    function HC(CC) {
      return CC.startsWith("data:") ? `${CC.slice(0,Math.min(Math.max(CC.indexOf(","),5),64))},...` : CC
    }
  },
  42720: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC,
      e: () => gC,
      h: () => pC,
      k: () => kC,
      l: () => vC,
      m: () => GC
    });
    var IC = zC(4229),
      wC = zC(7020),
      cC = zC(1612);
    const gC = 2147483648,
      yC = 1073741824;

    function kC(CC) {
      return CC.startsWith("data:")
    }

    function GC(CC) {
      let {
        onTableFailed: FC,
        packUrl: zC
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      vC().catch((CC => {
        null === FC || void 0 === FC || FC(CC)
      }));
      const IC = async FC => (await vC()).fileUrl((FC & ~gC) >>> 0, CC);
      return {
        startup: [],
        url: async CC => {
          if (zC && 0 === (CC & gC)) {
            const FC = await vC(),
              IC = FC.filePackName(CC),
              wC = null === IC || "lifeform" === FC.fileSource(CC) ? null : zC(IC);
            if (null !== wC) return wC
          }
          return IC(CC)
        },
        shippedUrl: IC
      }
    }

    function vC() {
      return zC.e(60).then((() => zC(46027)))
    }
    async function pC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return CC.startsWith("data:") ? (0, wC.e)(CC.slice(CC.indexOf(",") + 1), FC) : (0, cC.l)(CC, (CC => (0, IC.y)(CC, {
        spare: FC
      })))
    }
  },
  42729: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => GC,
      i: () => vC,
      m: () => iC,
      q: () => tC,
      s: () => MC,
      w: () => nC,
      z: () => NC
    });
    const IC = 826427981,
      wC = 0,
      cC = 1,
      gC = 2,
      yC = 44,
      kC = 58,
      GC = 8,
      vC = 4;

    function pC(CC, FC, zC) {
      const wC = (new TextEncoder).encode(zC),
        cC = GC + 4 * (FC.length + 2),
        gC = new Uint8Array(cC + (wC.byteLength + 3 & -4)),
        yC = new DataView(gC.buffer);
      return yC.setUint32(0, CC, !0), yC.setUint32(GC, IC, !0), FC.forEach(((CC, FC) => {
        yC.setUint32(GC + 4 * (FC + 1), CC, !0)
      })), yC.setUint32(cC - 4, wC.byteLength, !0), gC.set(wC, cC), gC
    }

    function nC(CC, FC) {
      return pC(CC, [gC], FC)
    }

    function MC(CC, FC) {
      return pC(CC, [cC, kC], FC)
    }

    function NC(CC, FC) {
      return pC(CC, [cC, yC], FC)
    }

    function iC(CC) {
      const FC = GC;
      if (CC.byteLength < FC + 8) return !1;
      const zC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
      return zC.getUint32(FC, !0) === IC && zC.getUint32(FC + 4, !0) !== wC
    }

    function tC(CC) {
      const FC = GC;
      if (CC.byteLength < FC + 12) return !1;
      const zC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
      return zC.getUint32(FC, !0) === IC && zC.getUint32(FC + 4, !0) === cC && zC.getUint32(FC + 8, !0) === yC
    }
  },
  42489: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => wC,
      f: () => vC,
      h: () => gC,
      l: () => kC
    });
    var IC = zC(42282);
    class wC extends Error {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${CC}: the module trapped${zC?" in an earlier call":""}: ${String(FC)}`, {
          cause: FC
        }), this.site = CC, this.trap = FC, this.earlier = zC, this.name = "ModuleTrapError", FC instanceof Error && void 0 !== FC.stack && (this.stack = `${this.name}: ${this.message}\n${FC.stack}`)
      }
    }
    const cC = new WeakMap;

    function gC(CC) {
      return cC.has(CC)
    }

    function yC(CC, FC) {
      cC.has(CC) || cC.set(CC, FC)
    }

    function kC(CC, FC) {
      return !!(0, IC.g)(FC) && (yC(CC, FC), !0)
    }
    const GC = [
      ["error", CC => CC.error],
      ["unhandledrejection", CC => CC.reason]
    ];

    function vC(CC, FC, zC) {
      let gC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return cC.has(CC) ? Promise.reject(new wC(FC, cC.get(CC), !0)) : new Promise(((cC, kC) => {
        const vC = zC => {
            yC(CC, zC), MC(), kC(new wC(FC, zC))
          },
          pC = CC => {
            CC instanceof WebAssembly.RuntimeError ? vC(CC) : (MC(), kC(CC))
          },
          nC = GC.map((CC => {
            let [FC, zC] = CC;
            return [FC, CC => {
              const FC = zC(CC);
              (0, IC.g)(FC) && vC(FC)
            }]
          })),
          MC = () => {
            for (const [CC, FC] of nC) null === gC || void 0 === gC || gC.removeEventListener(CC, FC)
          };
        for (const [CC, FC] of nC) null === gC || void 0 === gC || gC.addEventListener(CC, FC);
        let NC;
        try {
          NC = zC()
        } catch (iC) {
          return void pC(iC)
        }
        NC.then((CC => {
          MC(), cC(CC)
        }), pC)
      }))
    }
  },
  42582: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => WC,
      E: () => oC,
      H: () => wF,
      L: () => IF,
      O: () => cF,
      P: () => uC,
      T: () => XC,
      X: () => QC,
      c: () => hC,
      g: () => TC,
      h: () => CF,
      j: () => KC,
      m: () => sC,
      n: () => eC,
      q: () => jC,
      s: () => LC,
      t: () => mC,
      v: () => VC,
      y: () => PC
    });
    var IC = zC(984),
      wC = zC(8710),
      cC = zC(42588),
      gC = zC(42591);
    const yC = 1,
      kC = 18,
      GC = 19,
      vC = 20,
      pC = 21,
      nC = 22,
      MC = 25,
      NC = 23,
      iC = 24,
      tC = {
        [yC]: "link",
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
        [kC]: "retry linked",
        [GC]: "fallback linked",
        [vC]: "fallback failed",
        [pC]: "link stalled",
        [nC]: "link left pending",
        [NC]: "moved to general",
        [iC]: "moved to unlit",
        [MC]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function JC(CC, FC, zC) {
      return CC === kC ? "program retry" : CC === yC ? "program link" : CC === pC ? "program link stall" : CC === nC ? "program link pending" : CC === MC ? "program preview link pending" : CC === GC || CC === vC || CC === NC || CC === iC ? `program ${FC} ${zC}` : "program"
    }
    const fC = 6,
      UC = 7,
      SC = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [fC]: "meshes pack retry recovered",
        [UC]: "meshes pack retry failed"
      };

    function PC(CC, FC) {
      return CC !== wC.G.RenderInternal ? null : FC === fC ? "recovered" : FC === UC ? "failed" : null
    }

    function WC(CC, FC) {
      return void 0 !== CC && null !== FC && CC.includes("model code") ? `${FC} pack: ${CC}` : CC
    }

    function VC(CC) {
      return "recovered" === CC ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const aC = {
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
      HC = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      RC = 13,
      OC = 14,
      bC = 15,
      xC = {
        [RC]: "underwater twins path",
        [bC]: "underwater twins built"
      };

    function ZC(CC) {
      return CC >>> 8 & 15
    }

    function EC(CC) {
      var FC;
      return null !== (FC = IC.sc[CC - 1]) && void 0 !== FC ? FC : null
    }

    function QC(CC, FC) {
      if (CC !== wC.G.RenderSerialLinks || (255 & FC) !== RC) return null;
      const zC = ZC(FC);
      if (0 === zC) return "twins_on";
      const IC = EC(zC);
      return null === IC ? null : `twins_off_${IC}`
    }

    function DC(CC) {
      var FC;
      const zC = ZC(CC),
        wC = {
          twinsTrip: null !== (FC = EC(zC)) && void 0 !== FC ? FC : String(zC)
        },
        cC = IC.pc[(CC >>> 12 & 15) - 1];
      return void 0 !== cC && (wC.twinsCall = cC, wC.twinsCallMs = String(CC >>> 16)), wC
    }

    function uC(CC) {
      var FC;
      const zC = null === (FC = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== CC && void 0 !== CC ? CC : "")) || void 0 === FC ? void 0 : FC[1];
      return null !== zC && void 0 !== zC ? zC : null
    }
    const qC = {
        11: "none read after view",
        12: "some read after view"
      },
      dC = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...qC,
        ...xC,
        [OC]: "underwater twins tripped",
        18: "underwater waterline off slow build",
        19: "underwater waterline off slow read",
        20: "underwater waterline off early status",
        21: "underwater waterline off link stalled",
        22: "underwater waterline off program failed"
      },
      hC = 16,
      TC = 17,
      BC = 5;

    function XC(CC, FC, zC) {
      return CC === wC.G.RenderSerialLinks && (FC & (1 << BC) - 1) === zC ? FC >>> BC : null
    }

    function mC(CC, FC) {
      return CC === wC.G.RenderSerialLinks && (255 & FC) === OC
    }

    function LC(CC, FC) {
      return CC === wC.G.RenderSerialLinks && (void 0 !== xC[255 & FC] || null !== XC(CC, FC, hC) || null !== XC(CC, FC, TC))
    }
    const lC = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function eC(CC, FC) {
      return CC === wC.G.RenderSerialLinks && void 0 !== qC[FC]
    }

    function sC(CC, FC) {
      return CC === wC.G.RenderInternal && (FC >>> 8 & 255) === nC
    }

    function jC(CC, FC) {
      return CC === wC.G.RenderInternal && (FC >>> 8 & 255) === MC
    }

    function KC(CC, FC) {
      return CC === wC.G.RenderSerialLinks && void 0 !== lC[15 & FC]
    }

    function YC(CC) {
      const FC = (FC, zC) => (0, gC.c)(CC >>> FC & (1 << zC) - 1),
        zC = CC >>> 30 & 1 ? " restored" : "";
      return `link census ${lC[15&CC]} linked ${FC(22,8)} failed ${FC(4,6)} retried ${FC(10,6)} fallback ${FC(16,6)}${zC}`
    }
    const rC = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function AC(CC, FC) {
      var zC;
      return null !== (zC = CC[FC]) && void 0 !== zC ? zC : (0, gC.c)(FC)
    }

    function oC() {
      return (0, gC.c)((0, cC.b)())
    }

    function CF(CC, FC) {
      switch (CC) {
        case wC.G.RenderSceneRowNotDrawn:
          return {
            words: ` ${AC(aC,FC)}`, instance: String(FC), group: String(CC)
          };
        case wC.G.RenderChunkMeshNotDrawn: {
          const zC = 0 === (128 & FC) ? "" : " shortage",
            IC = FC >>> 8;
          return {
            words: ` ${AC(HC,127&FC)}${zC}${0===IC?"":` kind ${(0,gC.c)(IC)}`}`,
            instance: String(FC),
            group: String(CC)
          }
        }
        case wC.G.RenderInternal: {
          const zC = AC(SC, 255 & FC),
            IC = FC >>> 8 & 255;
          if (0 === IC) {
            const IC = PC(CC, FC);
            return null !== IC ? {
              words: ` ${zC}`,
              instance: String(FC),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: IC
              }
            } : {
              words: ` ${zC}`,
              instance: String(FC),
              group: String(CC)
            }
          }
          const wC = AC(tC, IC),
            cC = FC >>> 16;
          return {
            words: ` ${zC} ${wC} program ${(0,gC.c)(cC)}`,
            instance: `${zC} ${wC} ${cC}`,
            group: JC(IC, wC, zC),
            gpuDetails: {
              programFailure: wC,
              program: String(cC)
            }
          }
        }
        case wC.G.RenderSerialLinks: {
          if (KC(CC, FC)) {
            const CC = YC(FC);
            return {
              words: ` ${CC}`,
              instance: String(15 & FC),
              group: "link census",
              gpuDetails: {
                linkCensus: CC
              }
            }
          }
          const zC = 255 & FC;
          if (zC === OC || void 0 !== xC[zC]) {
            const IC = AC(dC, zC),
              wC = zC === OC ? DC(FC) : void 0;
            return {
              words: ` ${IC}`,
              instance: String(zC),
              group: String(CC),
              gpuDetails: {
                serialLinks: IC,
                ...wC
              },
              countContext: wC
            }
          }
          const IC = XC(CC, FC, hC),
            wC = XC(CC, FC, TC),
            cC = null !== IC ? `underwater twins ready ${IC} ms after view` : null !== wC ? `underwater twins slowest step ${wC} ms` : AC(dC, FC);
          return {
            words: ` ${cC}`,
            instance: String(FC),
            group: String(CC),
            gpuDetails: {
              serialLinks: cC
            }
          }
        }
        case wC.G.RenderGlErrorAfterRestore: {
          const zC = AC(rC, 65535 & FC),
            IC = FC >>> 16,
            wC = 65535 !== IC;
          return {
            words: ` ${zC}${wC?` program ${(0,gC.c)(IC)}`:""}`,
            instance: String(FC),
            group: String(CC),
            gpuDetails: wC ? {
              glError: zC,
              program: String(IC)
            } : {
              glError: zC
            }
          }
        }
        default:
          return null
      }
    }
    const FF = 2,
      zF = new Map;

    function IF(CC) {
      let {
        group: FC,
        instance: zC
      } = CC, IC = zF.get(FC);
      return void 0 === IC && (IC = [], zF.set(FC, IC)), !IC.includes(zC) && (IC.length >= FF || (IC.push(zC), !1))
    }

    function wF() {
      return zF.size > 0
    }

    function cF() {
      zF.clear()
    }
  },
  42689: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => bC,
      g: () => qC
    });
    var IC = zC(6634),
      wC = zC(6638),
      cC = zC(2418),
      gC = zC(37),
      yC = zC(7504),
      kC = zC(6556),
      GC = zC(1031),
      vC = zC(53),
      pC = (zC(6603), zC(6610));

    function nC(CC) {
      return "adreno_6" === CC ? (0, pC.e)() ? .1 : 1 : "adreno_7" === CC ? .1 : void 0
    }
    const MC = "lowFullModelDraw";

    function NC() {
      const CC = (0, GC.w)(),
        FC = null === CC ? void 0 : nC(CC);
      return void 0 !== FC && iC() >= FC
    }

    function iC() {
      const CC = vC.k.getItem(MC);
      if ("number" === typeof CC && CC >= 0 && CC < 1) return CC;
      const FC = Math.random();
      return vC.k.setItem(MC, FC), FC
    }
    var tC = zC(8710),
      JC = zC(42696),
      fC = zC(42701),
      UC = zC(11369);

    function SC(CC, FC) {
      const zC = fC.q[FC.policy];
      if (void 0 !== FC.builtIn) return CC.setShaderPackPreset((0, IC.d)(FC.builtIn, FC.plantless), zC);
      const wC = (0, UC.c)(FC.variants);
      return CC.setShaderPack(wC.variantFlags, wC.hooks, wC.moduleCodes, (0, fC.P)(FC.layers), zC, FC.keepCircleShadows)
    }
    var PC = zC(42703);
    const WC = 0,
      VC = 1,
      aC = 2,
      HC = 3,
      RC = 4,
      OC = "shaderPack:failedToCompile";
    class bC extends Error {
      constructor(CC) {
        super(`the shader pack can't run in this game: ${CC}`), this.messageKey = CC, this.name = "ShaderPackJoinError"
      }
    }
    let xC = !1;
    const ZC = "strict";

    function EC(CC) {
      var FC;
      return null !== (FC = CC.harnessPolicy) && void 0 !== FC ? FC : ZC
    }
    class QC {
      constructor(CC) {
        this.deps = CC, this.pagePack = void 0, this.loaded = null, this.policy = ZC, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = CC.load().catch((FC => (CC.warn("the shader pack could not load: the game draws without it", FC), {
          status: "none"
        }))).then((async CC => (this.loaded = CC, "active" === CC.status && (this.handOverToPreviews(CC.pack, EC(CC)), this.policy = await this.homePolicy(CC), this.handOver()), CC)))
      }
      async join(CC) {
        this.leave();
        const FC = this.game,
          [zC, cC] = await Promise.all([this.pagePack, this.policyOf(CC)]);
        if (FC !== this.game || "none" === zC.status || xC) return null;
        const gC = "active" === zC.status ? (0, IC.n)(zC.pack, cC) : (0, wC.p)(zC.variants, cC);
        if (gC && "active" === zC.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (gC) {
          const CC = this.cantRun(zC, cC);
          if (null !== CC) return CC
        } else if ("blocked" === zC.status || null === this.packCore()) return null;
        return this.policy = cC, this.handOver(), gC && this.refused ? OC : (this.joined = !0, this.offInThisGame = !gC, null)
      }
      async joinWithoutGame() {
        this.leave();
        const CC = await this.pagePack;
        if ("active" !== CC.status || xC) return;
        const FC = EC(CC);
        FC !== this.policy && (this.policy = FC, this.handOver())
      }
      async replay(CC) {
        var FC;
        const zC = this.join(CC);
        this.replayGame = this.game;
        const IC = await zC;
        null === IC ? (await (null === (FC = this.deps.looks) || void 0 === FC ? void 0 : FC.ensure(this.joinedGlLook()).catch((CC => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", CC)
        }))), this.playable()) : this.deps.failInGame(IC, !1)
      }
      cantRun(CC, FC) {
        const {
          noWebGpu: zC
        } = this.deps, IC = this.packCore();
        if ("blocked" === CC.status) {
          return "shaderPack:failedUnchecked" === CC.messageKey && null === IC && zC.noAdapter ? zC.messageKey : CC.messageKey
        }
        return this.refused || this.failedPolicies.has(FC) ? OC : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !xC
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const CC = this.codeInJoinedGame();
        return null === CC ? null : (0, PC.e)(CC, this.policy)
      }
      implInJoinedGame() {
        const CC = this.codeInJoinedGame();
        return null === CC ? null : (0, PC.b)(CC)
      }
      codeInJoinedGame() {
        var CC;
        return this.runsInJoinedGame() && "active" === (null === (CC = this.loaded) || void 0 === CC ? void 0 : CC.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(OC);
          else {
            null !== this.couldntRun ? this.notify(yC.d, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [CC, FC] of this.fallbackPolicies) FC.has(this.policy) && this.notifyFallback(CC)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(CC) {
        for (const {
            code: FC,
            detail: zC
          }
          of CC) {
          if (FC !== tC.G.RenderShaderPackNotRun) continue;
          const CC = 255 & zC;
          if (null === this.deps.looks || CC === HC) switch (CC) {
            case WC:
              this.refused = !0, this.failed();
              break;
            case VC:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case aC:
            case RC: {
              const FC = CC === RC ? "sky" : "model";
              let zC = this.fallbackPolicies.get(FC);
              zC || (zC = new Set, this.fallbackPolicies.set(FC, zC)), zC.add(this.policy), this.playing && this.notifyFallback(FC);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (xC) return;
        xC = !0, this.deps.droppedToClassic();
        const {
          looks: CC,
          core: FC,
          previews: zC
        } = this.deps, IC = () => {
          for (const CC of [FC, zC]) null !== CC && CC.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === CC) return void IC();
        (async () => {
          for (let zC = 1;; zC++) try {
            return void await CC.ensure("classic")
          } catch (FC) {
            if (3 === zC) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", FC);
            await (0, cC.e)(2e3)
          }
        })().finally(IC)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(OC) : this.failedWhileJoining = !0)
      }
      fail(CC) {
        const FC = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(CC, FC)
      }
      notifyFallback(CC) {
        this.notified.has(CC) || (this.notified.add(CC), this.notify(yC.g[CC].notice))
      }
      notify(CC, FC) {
        const zC = this.game;
        this.deps.notify(CC, (() => zC === this.game && this.joined), FC)
      }
      packCore() {
        const CC = this.loaded;
        return null === this.deps.looks || "active" === (null === CC || void 0 === CC ? void 0 : CC.status) && void 0 !== CC.pack.builtIn ? this.deps.core : null
      }
      handOver() {
        var CC;
        const FC = this.packCore();
        null !== FC && "active" === (null === (CC = this.loaded) || void 0 === CC ? void 0 : CC.status) && (SC(FC, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(CC, FC) {
        const {
          previews: zC
        } = this.deps;
        null === zC || null !== this.deps.looks && void 0 === CC.builtIn || SC(zC, {
          ...CC,
          policy: FC
        })
      }
      homePolicy(CC) {
        const FC = this.deps.likelyGame();
        return null !== CC.harnessPolicy || null === FC ? Promise.resolve(EC(CC)) : this.policyOf(FC)
      }
      policyOf(CC) {
        return this.deps.policyOf(CC).catch((CC => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", CC), ZC)))
      }
    }
    const DC = "wasmShaderPackNotice";
    let uC = !1;

    function qC(CC, FC, IC, wC, cC) {
      let GC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const vC = "compatibility_mode" === (null === cC || void 0 === cC ? void 0 : cC.reason),
        pC = vC ? null : CC,
        nC = vC ? null : FC,
        MC = Promise.all([Promise.resolve().then((() => zC(6584))), Promise.resolve().then((() => zC(6619)))]).then((CC => {
          let [{
            noteShaderPackPresetRenderer: FC
          }, {
            noteShaderPackPresetV2Renderer: zC,
            presetV2RendererOf: IC
          }] = CC;
          FC((() => Promise.resolve(null !== pC && "webgpu" === (null === cC || void 0 === cC ? void 0 : cC.backend)))), zC(IC(null !== pC, cC))
        })).catch((CC => {
          wC("the shader pack preset test could not load", CC)
        }));
      return uC || (uC = !0, gC.k.subscribe(DC, (CC => {
        let {
          translationKey: FC,
          stillCurrent: zC,
          reasonKey: IC
        } = CC;
        zC() && gC.k.sp("chat", (0, yC.j)(FC, IC))
      }))), new QC({
        load: async () => (await MC, dC(GC, wC)),
        policyOf: hC,
        likelyGame: JC.l,
        core: pC,
        previews: nC,
        noWebGpu: IC,
        notify: (CC, FC, zC) => {
          const IC = {
            translationKey: CC,
            stillCurrent: FC,
            reasonKey: zC
          };
          gC.k.sp(DC, IC, !0)
        },
        failInGame: (CC, FC) => {
          FC && Promise.all([zC.e(166), zC.e(332)]).then((() => zC(44834))).then((CC => {
            let {
              reportShaderPackFailedInGame: FC
            } = CC;
            FC()
          })).catch((CC => {
            wC("the shader pack's failure could not be reported", CC)
          })), gC.k.sp(yC.e, CC)
        },
        looks: GC,
        droppedToClassic: () => {
          (0, kC.d)(), Promise.all([zC.e(166), zC.e(332)]).then((() => zC(44834))).then((CC => {
            let {
              reportLowDroppedToClassic: FC
            } = CC;
            FC()
          })).catch((CC => {
            wC("the built-in Low's drop to the default look could not be reported", CC)
          }))
        },
        warn: wC
      })
    }
    async function dC(CC, FC) {
      const {
        shaderPackPage: wC,
        harnessShaderPackMode: cC
      } = await zC.e(166).then((() => zC(42955))), gC = await wC.load();
      if ("active" !== gC.status) return gC;
      const {
        pack: yC
      } = gC;
      if (void 0 !== yC.builtIn) {
        if (null !== CC) {
          if (xC) return {
            status: "none"
          };
          try {
            await CC.ensure("low")
          } catch (GC) {
            return FC("WebGL2's built-in Low look did not load: the page draws the default's", GC), {
              status: "none"
            }
          }
        }
        const zC = (0, IC.i)(yC.builtIn) && (null !== CC || NC());
        return {
          status: "active",
          pack: {
            builtIn: yC.builtIn,
            plantless: zC
          },
          harnessPolicy: cC()
        }
      }
      const {
        shaderPackTextures: kC
      } = await zC.e(167).then((() => zC(11363)));
      return {
        status: "active",
        pack: {
          variants: yC.variants,
          layers: kC().layers,
          keepCircleShadows: yC.keepCircleShadows
        },
        harnessPolicy: cC()
      }
    }
    async function hC(CC) {
      var FC;
      const [{
        shaderPackPage: IC,
        harnessShaderPackMode: wC
      }, {
        getShaderPackPolicy: cC
      }] = await Promise.all([zC.e(166).then((() => zC(42955))), zC.e(333).then((() => zC(54945)))]);
      return await IC.load(), null !== (FC = wC()) && void 0 !== FC ? FC : cC(CC)
    }
  },
  42595: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC,
      e: () => cC
    });
    var IC = zC(8707);
    const wC = new Map([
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

    function cC(CC) {
      const FC = wC.get(CC >>> IC.Hd.STORE_SHIFT);
      return void 0 === FC ? "unnamed store full" : `${FC} full at ${CC&IC.Hd.ROWS}`
    }

    function gC(CC) {
      return "store " + (CC >>> IC.Hd.STORE_SHIFT)
    }
  },
  42737: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => GC,
      h: () => JC,
      j: () => vC,
      k: () => nC,
      l: () => MC
    });
    var IC = zC(6691),
      wC = zC(42740),
      cC = zC(42747);
    const gC = "atlas:",
      yC = 3e4;

    function kC(CC) {
      return CC.textures.reduce(((CC, FC) => CC + FC.byteLength), 0)
    }
    class GC extends Error {
      constructor(CC, FC) {
        super(`fetching ${CC} answered HTTP ${FC}`), this.url = CC, this.status = FC, this.name = "TerrainTextureFetchError"
      }
    }

    function vC(CC) {
      if (!CC.startsWith(gC)) return null;
      const FC = Number(CC.slice(gC.length));
      return Number.isInteger(FC) && FC >= 0 ? FC : null
    }

    function pC(CC, FC) {
      if (CC.startsWith(gC)) {
        var zC;
        const IC = vC(CC);
        return null === IC ? null : null !== (zC = FC.atlasSheets[IC]) && void 0 !== zC ? zC : null
      }
      return FC.texture(CC)
    }
    async function nC() {
      const CC = await zC.e(9).then((() => zC(40297)));
      return {
        atlasSheets: CC.blockAtlasUrls,
        texture: FC => {
          var zC, IC, cC;
          return null !== (zC = null !== (IC = null !== (cC = CC.animatedBlockTextures[FC]) && void 0 !== cC ? cC : CC.rotatedBlockTextures[FC]) && void 0 !== IC ? IC : wC.b[FC]) && void 0 !== zC ? zC : null
        }
      }
    }
    async function MC(CC) {
      const FC = new AbortController,
        zC = setTimeout((() => {
          FC.abort(new DOMException(`${CC} took over ${yC} ms`, "TimeoutError"))
        }), yC);
      let IC;
      try {
        const zC = await fetch(CC, {
          signal: FC.signal
        });
        if (!zC.ok) throw new GC(CC, zC.status);
        IC = await zC.blob()
      } finally {
        clearTimeout(zC)
      }
      return (0, cC.e)((() => createImageBitmap(IC, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      })))
    }
    async function NC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : MC;
      const IC = [],
        wC = (await Promise.all(CC.map((async CC => {
          var wC, cC;
          const gC = null !== (wC = null === (cC = FC.decoded) || void 0 === cC ? void 0 : cC.call(FC, CC)) && void 0 !== wC ? wC : null,
            yC = null === gC ? pC(CC, FC) : null,
            kC = null !== gC && void 0 !== gC ? gC : null === yC ? null : zC(yC);
          if (null === kC) return IC.push({
            name: CC,
            url: yC,
            error: new Error(`no URL for terrain texture ${CC}`)
          }), null;
          try {
            const FC = await kC;
            if (FC.pixels.byteLength !== FC.width * FC.height * 4) throw new Error(`decoded ${FC.pixels.byteLength} bytes for ${FC.width}x${FC.height} texels`);
            return {
              name: CC,
              texture: FC
            }
          } catch (GC) {
            return IC.push({
              name: CC,
              url: yC,
              error: GC
            }), null
          }
        })))).filter((CC => null !== CC)),
        cC = new Uint32Array(2 * wC.length);
      wC.forEach(((CC, FC) => {
        let {
          texture: zC
        } = CC;
        cC[2 * FC] = zC.width, cC[2 * FC + 1] = zC.height
      }));
      return {
        handOver: {
          names: wC.map((CC => {
            let {
              name: FC
            } = CC;
            return FC
          })),
          textures: wC.map((CC => {
            let {
              texture: FC
            } = CC;
            return FC.pixels
          })),
          sizes: cC
        },
        failures: IC
      }
    }
    const iC = [2e3, 1e4, 3e4, 6e4, 12e4];

    function tC() {}
    class JC {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iC,
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = CC, this.retryMs = FC, this.keepBelow = zC, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nC,
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const IC = ++this.started,
          wC = {
            decode: zC.decode,
            wholeAtlas: zC.wholeAtlas
          };
        return this.loadAndHandOver(FC, wC, CC, (() => {
          var CC;
          return IC < this.landed || !1 === (null === (CC = zC.wanted) || void 0 === CC ? void 0 : CC.call(zC))
        }), {
          onTaken: (zC, cC) => {
            this.landed = IC, this.current = {
              mine: IC,
              sources: FC,
              load: wC,
              Kp: zC,
              failed: cC
            }, this.refillIfBlank(this.current, CC)
          }
        })
      }
      restore(CC) {
        var FC;
        const zC = this.current;
        if (null === zC) return Promise.resolve(null);
        if ((null === (FC = this.restoring) || void 0 === FC ? void 0 : FC.mine) === zC.mine) return this.restoring.done;
        const IC = {
          mine: zC.mine,
          done: this.restoreLanded(zC, CC).finally((() => {
            this.restoring === IC && (this.restoring = null)
          }))
        };
        return this.restoring = IC, IC.done
      }
      get isRestoring() {
        return null !== this.restoring && this.restoring.mine === this.landed
      }
      async restoreLanded(CC, FC) {
        const zC = () => this.landed !== CC.mine,
          {
            Kp: IC
          } = CC;
        if (null !== IC) return this.stopped() ? null : (this.refillIfBlank(CC, FC), this.core.setTerrainTextures(IC.names, IC.textures, IC.sizes));
        let wC = FC;
        for (let cC = 0;; cC++) {
          const FC = this.retryMs.at(cC),
            IC = {
              allOrNothingExcept: void 0 === FC ? void 0 : CC.failed
            },
            gC = await this.loadAndHandOver(CC.sources, CC.load, wC, zC, IC);
          if (!1 !== gC || void 0 === FC || this.stopped()) return gC;
          if (wC = tC, await new Promise((CC => {
              setTimeout(CC, FC)
            })), zC()) return null
        }
      }
      refillIfBlank(CC, FC) {
        if (null === CC.Kp || !(0, IC.k)() || !UC(CC.Kp)) return;
        this.loadAndHandOver(CC.sources, CC.load, FC, (() => this.landed !== CC.mine), {
          allOrNothingExcept: CC.failed,
          noBlankSheet: !0,
          onTaken: (FC, zC) => {
            this.current = {
              ...CC,
              Kp: FC,
              failed: zC
            }
          }
        })
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(CC, FC, zC, IC) {
        let wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const cC = this.core.terrainTextureNames();
        var gC;
        if (0 === cC.length) return null === (gC = wC.onTaken) || void 0 === gC || gC.call(wC, null, new Set), !0;
        let yC, GC;
        try {
          yC = await CC(), GC = await NC(cC, yC, FC.decode)
        } catch (JC) {
          return IC() ? null : (zC({
            name: null,
            url: null,
            error: JC
          }), !1)
        }
        if (IC() || this.stopped()) return null;
        for (const kC of GC.failures) zC(kC);
        const pC = wC.allOrNothingExcept;
        if (void 0 !== pC && GC.failures.some((CC => {
            let {
              name: FC
            } = CC;
            return null === FC || !pC.has(FC)
          })) || !0 === FC.wholeAtlas && GC.failures.some((CC => {
            let {
              name: FC
            } = CC;
            return null === FC || null !== vC(FC)
          }))) return !1;
        const {
          handOver: nC
        } = GC;
        if (!0 === wC.noBlankSheet && UC(nC)) return !1;
        const MC = kC(nC) < this.keepBelow,
          iC = this.core.setTerrainTextures(nC.names, nC.textures, nC.sizes, MC ? void 0 : () => {
            fC(nC.textures, yC.heldUntil)
          });
        if (iC) {
          var tC;
          const CC = new Set(GC.failures.flatMap((CC => {
            let {
              name: FC
            } = CC;
            return null === FC ? [] : [FC]
          })));
          null === (tC = wC.onTaken) || void 0 === tC || tC.call(wC, MC ? nC : null, CC)
        }
        return iC
      }
    }
    async function fC(CC, FC) {
      await FC;
      for (const {
          buffer: IC
        }
        of CC) {
        const CC = IC;
        var zC;
        if (!CC.detached) null === (zC = CC.transfer) || void 0 === zC || zC.call(CC, 0)
      }
    }

    function UC(CC) {
      let {
        names: FC,
        textures: zC
      } = CC;
      return FC.some(((CC, FC) => null !== vC(CC) && (0, cC.f)(zC[FC])))
    }
  },
  42768: (CC, FC, zC) => {
    function IC(CC) {
      return "fetch" === CC || "timeout" === CC || "integrity" === CC ? "download" : "browser"
    }
    zC.d(FC, {
      b: () => wC,
      c: () => nC,
      e: () => MC,
      i: () => iC,
      m: () => pC,
      n: () => vC,
      r: () => NC,
      s: () => IC,
      t: () => GC
    });
    const wC = "https://discord.gg/playbloxd",
      cC = {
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
      gC = {
        first: "wasmUnsupported:graphicsLostHelpApp",
        still: "wasmUnsupported:stillBlockedHelpApp"
      },
      yC = {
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
          iphone: cC.iphone,
          chromebook: cC.chromebook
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

    function kC(CC, FC, zC) {
      return "noContext" === CC || "openBrowser" === FC ? cC[FC] : "app" === FC ? gC : yC[zC]["iphone" === FC || "chromebook" === FC ? FC : "closeBrowser"]
    }

    function GC(CC, FC) {
      const zC = "app" === FC;
      return "download" === CC ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === CC || "noContext" === CC || "graphicsLost" === CC ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${CC}Title`,
        help: "memory" === CC ? "wasmUnsupported:memory" + (zC ? "HelpApp" : "Help") : kC(CC, FC, "last").first,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back",
        ..."memory" !== CC && {
          noGraphics: CC
        }
      } : {
        icon: "face-dizzy",
        title: zC ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: zC ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === CC ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function vC(CC, FC) {
      return {
        ...GC(CC, FC),
        help: kC(CC, FC, "last").still
      }
    }

    function pC(CC, FC, zC) {
      let {
        stillNone: IC,
        keepsTrying: wC,
        framed: cC
      } = zC;
      const gC = kC(CC, FC, cC ? "framed" : "waiting"),
        yC = {
          ...GC(CC, FC),
          help: IC ? gC.still : gC.first
        };
      return wC ? {
        ...yC,
        note: "wasmUnsupported:keepsTrying"
      } : yC
    }

    function nC(CC, FC) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: FC ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: CC.code
        },
        discordLink: FC,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function MC(CC, FC, zC) {
      const IC = FC ? "wasmScreens:glOpenLostHelpApp" : zC ? "wasmScreens:glOpenLostHelp" : "wasmScreens:glOpenLostHelpNoDiscord";
      return {
        ...nC(CC, zC),
        help: IC
      }
    }

    function NC() {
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

    function iC(CC, FC, zC) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: zC ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: CC.reason
        },
        discordLink: null === CC.name,
        confirm: FC ? "general:reconnect" : CC.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  42588: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => kC,
      e: () => GC
    });
    var IC = zC(119),
      wC = zC(7725);
    const cC = "webgpuPipeline";

    function gC(CC) {
      return CC.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let yC = null;

    function kC() {
      if (null === yC) try {
        CC = (0, IC.getBrowserName)(), FC = (0, IC.getBrowserVersion)(), zC = (0, IC.getOperatingSystem)(), wC = (0, IC.getOperatingSystemVersion)(), yC = `${CC.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===FC?"unknown":gC(FC)}-${zC}${void 0===wC?"":`_${gC(wC)}`}`
      } catch (cC) {
        console.warn("The user agent couldn't be read for its browser code", cC), yC = "unknown"
      }
      var CC, FC, zC, wC;
      return yC
    }

    function GC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const FC = `WGPU-${kC()}`,
        IC = (CC, IC) => {
          const {
            reason: gC,
            message: yC
          } = IC, kC = String(yC);
          if ((0, wC.r)(gC, kC)) return;
          const GC = {
            pipeline: null !== CC && void 0 !== CC ? CC : "",
            reason: String(gC),
            browserMessage: kC
          };
          Promise.resolve().then((() => zC(42568))).then((CC => {
            let {
              reportCrash: zC
            } = CC;
            zC({
              kind: "coreError",
              code: FC,
              site: cC,
              fatal: !1,
              message: `${GC.pipeline} ${GC.reason}: ${GC.browserMessage}`,
              details: GC,
              error: IC
            })
          })).catch((CC => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", CC)
          }))
        },
        gC = CC.createRenderPipelineAsync;
      CC.createRenderPipelineAsync = function(CC) {
        return gC.call(this, CC).catch((FC => {
          throw IC(CC.label, FC), FC
        }))
      };
      const yC = CC.createComputePipelineAsync;
      CC.createComputePipelineAsync = function(CC) {
        return yC.call(this, CC).catch((FC => {
          throw IC(CC.label, FC), FC
        }))
      }
    }
  },
  8861: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      c: () => wC,
      d: () => pC,
      h: () => nC,
      i: () => tC,
      j: () => kC,
      k: () => IC,
      m: () => MC,
      n: () => NC,
      o: () => iC,
      s: () => cC,
      t: () => yC,
      v: () => GC
    });
    const IC = ["public", "unlisted", "private"],
      wC = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      cC = 20,
      gC = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      yC = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      kC = ["default", "customSchematic"],
      GC = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      vC = ["survival", "peaceful", "creative"],
      pC = ["default", "flat", "twoDimensions", "skyGrid"],
      nC = ["dayNight", "fallDamage", "survivalGuns"],
      MC = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function NC(CC) {
      return vC.includes(CC)
    }

    function iC(CC) {
      return pC.includes(CC)
    }
    const tC = ["global", "perLobby", "none"]
  },
  11369: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => bC,
      g: () => xC,
      j: () => HC,
      m: () => aC
    });
    var IC = zC(6638);
    const wC = 8,
      cC = 3,
      gC = 1,
      yC = 2,
      kC = 4,
      GC = 8,
      vC = 16,
      pC = 32,
      nC = 64,
      MC = 128,
      NC = 256,
      iC = 512,
      tC = 1024,
      JC = 2048,
      fC = 4096,
      UC = 16384,
      SC = 32768,
      PC = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", IC.l, IC.j];

    function WC(CC) {
      if (!CC) return 0;
      const FC = PC.indexOf(CC);
      if (FC <= 0) throw new Error(`"${CC}" is not a shader pack hook function`);
      return FC
    }

    function VC(CC) {
      if (0 === CC) return null;
      const FC = PC[CC];
      if (void 0 === FC) throw new Error(`${CC} is not a shader pack hook function id`);
      return FC
    }

    function aC(CC) {
      const FC = IC.b.length;
      return {
        strict: CC >= FC,
        program: IC.b[CC % FC]
      }
    }

    function HC(CC) {
      return Number(CC.strict) * IC.b.length + IC.b.indexOf(CC.program)
    }

    function RC(CC) {
      return "" === CC ? [] : CC.split(" ")
    }

    function OC(CC) {
      if (null === CC) return 0;
      if (CC === IC.l) return NC;
      if (CC === IC.j) return iC;
      throw new Error(`"${CC}" is not what bloxdSky calls`)
    }

    function bC(CC) {
      const FC = {
        variantFlags: new Uint16Array(wC),
        hooks: new Uint8Array(wC * cC),
        moduleCodes: Array(wC).fill(""),
        reads: Array(2 * wC).fill("")
      };
      for (const zC of CC) {
        const CC = HC(zC.key),
          IC = (CC, FC) => null === zC.hooks.surface || zC.reads.fragment.includes(CC) ? 0 : FC;
        FC.variantFlags[CC] = (zC.sceneDepth ? gC : 0) | (zC.movesVertices ? yC : 0) | (zC.sunShadow ? kC : 0) | (zC.airShadow ? GC : 0) | (zC.discards ? vC : 0) | IC("localPosition", pC) | IC("enchantSpeed", nC) | IC("enchantTier", MC) | OC(zC.sky) | (zC.noise ? tC : 0) | (zC.stars ? JC : 0) | (zC.fogsLast ? fC : 0) | (zC.texel ? UC : 0) | (zC.skyCells ? SC : 0), FC.hooks[CC * cC] = WC(zC.hooks.vertex), FC.hooks[CC * cC + 1] = WC(zC.hooks.surface), FC.hooks[CC * cC + 2] = WC(zC.hooks.light), FC.moduleCodes[CC] = zC.moduleCode, FC.reads[2 * CC] = zC.reads.vertex.join(" "), FC.reads[2 * CC + 1] = zC.reads.fragment.join(" ")
      }
      if (CC.some((CC => void 0 !== CC.retryModuleCode))) {
        const zC = Array(wC).fill("");
        for (const FC of CC) zC[HC(FC.key)] = FC.retryModuleCode ?? "";
        FC.moduleCodes.push(...zC)
      }
      return FC
    }

    function xC(CC) {
      const {
        hooks: FC,
        moduleCodes: zC,
        reads: pC
      } = CC;
      return Array.from(CC.variantFlags, ((CC, nC) => {
        const MC = nC * cC,
          PC = zC[wC + nC];
        return {
          key: aC(nC),
          hooks: {
            vertex: VC(FC[MC]),
            surface: VC(FC[MC + 1]),
            light: VC(FC[MC + 2])
          },
          moduleCode: zC[nC],
          sceneDepth: 0 !== (CC & gC),
          sunShadow: 0 !== (CC & kC),
          airShadow: 0 !== (CC & GC),
          movesVertices: 0 !== (CC & yC),
          discards: 0 !== (CC & vC),
          sky: 0 !== (CC & NC) ? IC.l : 0 !== (CC & iC) ? IC.j : null,
          noise: 0 !== (CC & tC),
          stars: 0 !== (CC & JC),
          fogsLast: 0 !== (CC & fC),
          texel: 0 !== (CC & UC),
          skyCells: 0 !== (CC & SC),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(zC[nC]),
          reads: {
            vertex: RC(pC[2 * nC]),
            fragment: RC(pC[2 * nC + 1])
          },
          ...PC ? {
            retryModuleCode: PC
          } : {}
        }
      }))
    }
  },
  42701: (CC, FC, zC) => {
    zC.d(FC, {
      B: () => GC,
      F: () => yC,
      I: () => kC,
      L: () => gC,
      P: () => UC,
      R: () => tC,
      U: () => JC,
      X: () => fC,
      d: () => wC,
      h: () => IC,
      k: () => iC,
      m: () => MC,
      q: () => SC,
      s: () => vC,
      v: () => pC,
      z: () => cC
    });
    const IC = 3,
      wC = 0,
      cC = 1,
      gC = 2,
      yC = {
        uniform: 3,
        fN: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      kC = 10,
      GC = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      vC = {
        texture: 14,
        sampler: 15
      },
      pC = 256,
      nC = "BloxdPackInputs",
      MC = "bloxdPackInputs",
      NC = [{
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
      iC = 80;

    function tC() {
      const CC = NC.map((CC => {
          let {
            name: FC,
            type: zC
          } = CC;
          return `    ${FC}: ${zC},\n`
        })).join(""),
        FC = `@group(${IC})`,
        zC = vC;
      return `struct ${nC} {\n${CC}}\n${FC} @binding(${wC}) var<uniform> ${MC}: ${nC};\n${FC} @binding(${zC.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${FC} @binding(${zC.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function JC() {
      const CC = new Uint8Array(pC * pC * 4);
      for (let FC = 0; FC < CC.length; FC++) {
        let zC = FC ^ FC >>> 16;
        zC = Math.imul(zC, 2146121005), zC ^= zC >>> 15, zC = Math.imul(zC, 2221713035), CC[FC] = (zC ^ zC >>> 16) >>> 24
      }
      return CC
    }

    function fC(CC, FC) {
      const zC = new DataView(CC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, iC),
        [IC, wC, cC, gC, yC, kC] = NC;
      zC.setFloat32(IC.offset, FC.seconds, !0), zC.setUint32(wC.offset, FC.lit ? 1 : 0, !0);
      for (let GC = 0; GC < 3; GC++) zC.setInt32(cC.offset + 4 * GC, FC.renderOffset[GC], !0), zC.setFloat32(gC.offset + 4 * GC, FC.sunDirection[GC], !0), zC.setFloat32(yC.offset + 4 * GC, FC.eyePosition[GC], !0), zC.setFloat32(kC.offset + 4 * GC, FC.shadowDirection[GC], !0)
    }

    function UC(CC) {
      const FC = new Uint32Array(Math.max(1, CC.length));
      return CC.forEach(((CC, zC) => {
        let {
          id: IC,
          rotation: wC
        } = CC;
        FC[zC] = 65535 & IC | (3 & wC) << 16
      })), FC
    }
    const SC = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  42772: (CC, FC, zC) => {
    function IC(CC) {
      return CC instanceof WebAssembly.RuntimeError ? /unreachable/i.test(CC.message) ? "unreachable" : /out of bounds/i.test(CC.message) ? "out_of_bounds" : "runtime_error" : (CC instanceof RangeError || CC instanceof Error && "InternalError" === CC.name) && /call stack|recursion/i.test(CC.message) ? "stack_overflow" : "js_error"
    }
    zC.d(FC, {
      d: () => wC,
      h: () => gC,
      i: () => GC,
      m: () => yC,
      o: () => cC
    });
    const wC = /^alloc_failed (\d+) bytes$/;

    function cC(CC, FC) {
      return gC(CC, FC) ? `trap=alloc_failed ${FC} bytes` : `trap=${CC}`
    }

    function gC(CC, FC) {
      return "unreachable" === CC && FC > 0
    }

    function yC(CC, FC, zC) {
      const wC = IC(CC);
      if ("unreachable" !== wC) return {
        kind: wC,
        panic: null,
        refusedBytes: 0
      };
      const cC = FC(),
        gC = zC();
      return {
        kind: wC,
        panic: gC > 0 ? null : cC,
        refusedBytes: gC
      }
    }
    const kC = 300;

    function GC(CC) {
      return CC.replace(/\s*\n\s*/g, " / ").slice(0, kC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);