export const id = 152;
export const ids = [150, 152];
export const modules = {
  13707: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      e: () => Ww,
      i: () => vw,
      l: () => Cw,
      o: () => Hw,
      r: () => mw,
      v: () => bw
    });
    var sw = xw(952),
      Kw = xw(8669);

    function ow(ww) {
      return vw(ww) === sw.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function vw(ww) {
      return "object" === typeof ww && null !== ww ? ww.code : void 0
    }
    const Ow = new Set([sw.b.failedConnectionArgs.code, sw.b.failedConnectionArgs2.code, sw.b.failedConnectionArgs4.code, sw.b.failedConnectionArgs5.code]);

    function Ww(ww) {
      return "refused" === (null === ww || void 0 === ww ? void 0 : ww.at) && Ow.has(ww.code)
    }
    let Sw = 0;

    function Cw() {
      return Sw++, 1 === Sw ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Hw(ww) {
      var dw;
      return null !== (dw = Object.keys(Kw.b).find((dw => Kw.b[dw] === ww))) && void 0 !== dw ? dw : null
    }

    function bw(ww) {
      return "notWhitelisted" === ww ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const mw = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  42404: (ww, dw, xw) => {
    function sw(ww) {
      return String(ww).replace(/\d/g, (ww => String.fromCharCode(97 + Number(ww))))
    }
    xw.d(dw, {
      e: () => sw
    })
  },
  42464: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow,
      h: () => vw
    });
    var sw = xw(42453);
    const Kw = ["boot", "core_ready", "joined"];
    class ow {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = ww, this.frames = dw, this.onOver = xw, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = ww, this.step = xw, this.stepAtMs = ww, dw || this.show(ww), !0)
      }
      reach(ww, dw) {
        !this.open || Kw.indexOf(ww) <= Kw.indexOf(this.step) || (this.step = ww, this.stepAtMs = dw, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(dw - this.visibleFromMs, 0), this.visibleFromMs = dw, this.gap.restart(dw)))
      }
      pageShown(ww) {
        this.open && null === this.visibleFromMs && this.show(ww)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(ww, dw) {
        var xw, sw, Kw, ow;
        const vw = this.startMs;
        if (null === vw || this.over) return null;
        const Ow = null === this.visibleFromMs ? 0 : Math.max(dw - this.visibleFromMs, 0);
        if (this.visibleMs + Ow < 2e3) return "hidden" !== ww ? this.done() : null !== this.visibleFromMs && (this.hide(dw), this.hides++), null;
        const Ww = null === this.visibleFromMs ? null : this.gap.seen(dw),
          Sw = {
            end: ww,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + Ow,
            visibleMs: this.visibleMs + Ow,
            waitedMs: Math.max(dw - vw, 0),
            stepWaitedMs: Math.max(dw - this.stepAtMs, 0),
            hides: this.hides,
            page: null === Ww ? "" : this.gap.words(!1, dw),
            seenMs: null !== (xw = null === Ww || void 0 === Ww ? void 0 : Ww.spanMs) && void 0 !== xw ? xw : 0,
            rafs: null !== (sw = null === Ww || void 0 === Ww ? void 0 : Ww.rafs) && void 0 !== sw ? sw : 0,
            timers: null !== (Kw = null === Ww || void 0 === Ww ? void 0 : Ww.timers) && void 0 !== Kw ? Kw : 0,
            timerGapMs: null !== (ow = null === Ww || void 0 === Ww ? void 0 : Ww.longestGapMs) && void 0 !== ow ? ow : 0
          };
        return this.done(), Sw
      }
      show(ww) {
        this.visibleFromMs = ww, this.gap.restart(ww), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(ww) {
        if (null === this.visibleFromMs) return;
        const dw = Math.max(ww - this.visibleFromMs, 0);
        this.visibleMs += dw, this.stepVisibleMs += dw, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function vw(ww, dw) {
      const xw = [
        ["", `boot unshown, ${ww.step}, ended ${ww.end}`], ...dw.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...dw.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === dw.videoAd ? [] : [
          [", ", `ad:${dw.videoAd}`]
        ],
        [", ", `step visible ${(0,sw.m)(ww.stepVisibleMs)}`],
        [", ", `visible ${(0,sw.m)(ww.visibleMs)}`], ...ww.page.split(" ").filter((ww => "" !== ww)).map(((ww, dw) => [0 === dw ? ", " : " ", ww])), [", ", `waited ${(0,sw.m)(ww.waitedMs)}`], ...ww.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, sw.h)(xw)
    }
  },
  42489: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw,
      e: () => Sw,
      h: () => Ow,
      j: () => ow
    });
    var sw = xw(952),
      Kw = xw(4219);

    function ow(ww) {
      const dw = ww.endsWith(sw.l);
      return {
        text: (dw ? ww.slice(0, -sw.l.length) : ww) || null,
        dropsCache: dw
      }
    }
    const vw = "Either your internet isn't working or this is a bug.";

    function Ow(ww, dw) {
      const xw = Sw(ww);
      return null !== xw.name && "" === sw.b[xw.name].text && null !== dw ? dw : xw.reason
    }
    const Ww = "You were removed from the game.";

    function Sw(ww) {
      var dw;
      let xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const ow = null !== (dw = Object.keys(sw.b).find((dw => sw.b[dw].code === ww))) && void 0 !== dw ? dw : null;
      if (null === ow) return {
        code: ww,
        name: ow,
        reason: null !== xw && void 0 !== xw ? xw : `${vw}\nCode: ${ww}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Ow,
        canReconnect: Sw = !1
      } = sw.b[ow], Cw = ww === sw.b.outdatedVersion.code || ww === sw.b.loadRecaptchaError.code;
      return {
        code: ww,
        name: ow,
        reason: "" !== Ow ? Ow : null !== xw && void 0 !== xw ? xw : ww === sw.b.gameOrPluginKick.code ? Ww : `Code: ${ww}`,
        canReconnect: Sw,
        automaticallyReconnect: (0, Kw.x)(ww),
        requiresRefresh: Cw
      }
    }
  },
  42543: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => sw
    });
    const sw = {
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
  42389: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Dw,
      i: () => Yw,
      l: () => bw,
      p: () => Hw
    });
    const sw = 2e3,
      Kw = "unavailable";
    let ow = () => Promise.resolve().then((() => xw(2614))),
      vw = null,
      Ow = null,
      Ww = Sw();

    function Sw() {
      let ww = () => {};
      return {
        promise: new Promise((dw => {
          ww = () => {
            dw(null)
          }
        })),
        resolve: ww
      }
    }

    function Cw() {
      if (null === vw) {
        const ww = ow();
        vw = ww, ww.then((dw => {
          vw === ww && (Ow = dw)
        }), (() => {
          vw === ww && (vw = null)
        }))
      }
      return vw
    }

    function Hw() {
      Cw().catch((() => {}))
    }

    function bw() {
      Ww.resolve()
    }

    function mw(ww, dw, xw, sw) {
      if (null === ww) return {
        errorKind: dw,
        fingerprint: Kw,
        dedupe: `${dw}|${sw}`
      };
      const {
        fingerprint: ow
      } = ww.clientErrorKey(dw, xw, sw);
      return {
        errorKind: dw,
        fingerprint: ow,
        dedupe: ow
      }
    }

    function Dw(ww, dw, xw, sw) {
      return null === Ow ? sw ? (Hw(), mw(null, ww, dw, xw)) : null : mw(Ow, ww, dw, xw)
    }
    async function Yw(ww, dw, xw) {
      let Kw;
      const ow = new Promise((ww => {
        Kw = setTimeout((() => {
          ww(null)
        }), sw)
      }));
      try {
        return mw(await Promise.race([Cw(), ow, Ww.promise]), ww, dw, xw)
      } catch {
        return mw(null, ww, dw, xw)
      } finally {
        clearTimeout(Kw)
      }
    }
  },
  42380: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      BUILT_IN_ANIMATIONS_SITE: () => hd,
      CAMERA_DIRECTOR_SITE: () => Qd,
      CORE_ERRORS_SITE: () => Pd,
      EVENT_OVERFLOW_SITE: () => jd,
      FIRST_VIEW_SITE: () => rd,
      GraphicsLostError: () => xs,
      HIDDEN_KILL_RETRY_WORDS: () => WK,
      HIDDEN_RESTORE_FALLBACK_WORDS: () => OK,
      JOIN_SITE: () => Ed,
      LEAVE_SITE: () => fd,
      MAIN_THREAD_SITE: () => ld,
      MODEL_FEED_SITE: () => Jd,
      MODEL_POOL_SITE: () => pd,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => Gd,
      NON_FATAL_REPORTS_PER_SESSION: () => Dx,
      PIXEL_N_CHANGE_MEASUREMENT: () => Xs,
      PREVIEW_ANIMATIONS_SITE: () => Ad,
      QUALITY_STEPS_SITE: () => Rd,
      RENDER_RELOAD_SITE: () => Ud,
      REQUEST_DEVICE_SITE: () => kd,
      TEXTURE_NAMES_SITE: () => Td,
      TEXTURE_PACK_FEED_SITE: () => qd,
      TEXTURE_PACK_SWAP_SITE: () => ud,
      TurnstilePageError: () => cs,
      WASM_LOAD_SITE: () => yd,
      countGlOpenBack: () => bs,
      countRenderLost: () => bK,
      crashError: () => Ix,
      crashReportsSettled: () => rx,
      deviceLossFields: () => Gx,
      deviceLossWords: () => vK,
      flushCrashReports: () => qx,
      joinFailureCode: () => Ms,
      loadRecoveryCode: () => Os,
      lokiTransport: () => Xd,
      modelFailureCode: () => Es,
      noteGlOpenFailure: () => Hs,
      readTrap: () => Xx,
      renderLoss: () => HK,
      renderReloadMessage: () => SK,
      reportBootUnshown: () => Fs,
      reportCameraDirectorFault: () => dK,
      reportCoreErrors: () => Qx,
      reportCrash: () => Nx,
      reportDataLoadFailure: () => MK,
      reportDisconnect: () => Ps,
      reportDroppedRequiredLimits: () => Ss,
      reportEventOverflow: () => hs,
      reportFirstViewNoTerrain: () => es,
      reportFirstViewUnshown: () => Gs,
      reportGlOpenReload: () => Cs,
      reportLightFault: () => ks,
      reportLoadRecovery: () => Ws,
      reportLoadReload: () => Ys,
      reportMainStall: () => Zs,
      reportMemoryShed: () => Rs,
      reportModelFailure: () => fs,
      reportModelPoolFailure: () => ps,
      reportModelsModuleRetry: () => Ts,
      reportNoBackendRetry: () => os,
      reportNoGraphicsScreen: () => Jx,
      reportPageJoinFailure: () => Vs,
      reportPixelNChange: () => Bs,
      reportQualityStepsThrew: () => Ls,
      reportReconnectGaveUp: () => ys,
      reportRenderRecovery: () => fx,
      reportRenderReload: () => YK,
      reportReplayFault: () => wK,
      reportStaleBuildReload: () => VK,
      reportStoppedCore: () => Lx,
      reportTerrainTextureFailure: () => tK,
      reportTexturePackFeedLoadFailure: () => as,
      reportTexturePackKeptOut: () => As,
      reportUnstreamedCoreLoad: () => ts,
      reportUnusedSeat: () => Ns,
      reportWorkerLost: () => qs,
      reportWorkerStartTimeout: () => gs,
      reportWorldgenGaveUp: () => Qs,
      reportWorldgenLoadFailure: () => Us,
      reportWorldgenWorkerLost: () => us,
      reportWorldgenWorkerTrapped: () => ls,
      resetCrashReports: () => lx,
      sendOffGameLoss: () => Ux,
      setCrashAdPreload: () => vx,
      setCrashBackend: () => ox,
      setCrashCoreRecycles: () => Ox,
      setCrashScreen: () => dx,
      setCrashTransport: () => gd,
      showCrash: () => Bx,
      showJoinFailure: () => ns,
      showUnsupported: () => ss,
      unknownSkyWords: () => kx,
      unsupportedCrashScreen: () => Ks,
      warmCrashCounts: () => yx
    });
    var sw = xw(156),
      Kw = xw(122),
      ow = xw(1847),
      vw = xw(1693),
      Ow = xw(1696),
      Ww = xw(2629),
      Sw = xw(1005),
      Cw = xw(7580),
      Hw = xw(2621),
      bw = xw(7323),
      mw = xw(42389),
      Dw = xw(1279);
    const Yw = "wasm client fatal panic",
      tw = 120,
      Mw = 160,
      nw = new RegExp(`^(?:${["called `Option::unwrap\\(\\)` on a `None` value","index out of bounds: the len is \\d+ but the index is \\d+","range (?:start|end) index \\d+ out of range for slice of length \\d+","slice index starts at \\d+ but ends at \\d+","attempt to (?:add|subtract|multiply|divide|negate|shift left|shift right|calculate the remainder)[a-z ]*","(?:RefCell )?already (?:mutably )?borrowed","internal error: entered unreachable code","not (?:yet )?implemented","capacity overflow","explicit panic"].join("|")})`),
      Vw = /^(called `Result::unwrap\(\)` on an `Err` value|a WebGPU call failed): JsValue\((.*)/,
      Iw = /^\w{1,40}: (?:GPU\w+\.\w+: [A-Za-z ]+|Failed to execute '\w+' on 'GPU\w+')/,
      Nw = /^TypeError: (?:(?:null|undefined) is not an object \(evaluating '[\w$.()[\], ]{1,80}'\)|Cannot read properties of (?:null|undefined) \(reading '\w{1,40}'\))/;

    function Pw(ww) {
      var dw, xw, sw, Kw, ow, vw;
      const [, Ow, Ww] = null !== (dw = Vw.exec(ww)) && void 0 !== dw ? dw : [];
      var Sw;
      if (void 0 === Ww) return null === (Sw = nw.exec(ww)) || void 0 === Sw ? void 0 : Sw[0];
      const Cw = "a WebGPU call failed" === Ow ? null === (xw = /^\w{1,40}(?=:)/.exec(Ww)) || void 0 === xw ? void 0 : xw[0] : void 0;
      return null !== (sw = null !== (Kw = null === (ow = Iw.exec(Ww)) || void 0 === ow ? void 0 : ow[0]) && void 0 !== Kw ? Kw : null === (vw = Nw.exec(Ww)) || void 0 === vw ? void 0 : vw[0]) && void 0 !== sw ? sw : Cw && `${Cw}: withheld`
    }

    function yw(ww) {
      var dw, xw;
      const [, sw, Kw] = null !== (dw = /^panicked at (\S+?:\d+:\d+):?\s*(.*)/.exec(ww)) && void 0 !== dw ? dw : [];
      return void 0 === sw || void 0 === Kw ? {
        at: "unknown",
        words: "withheld"
      } : {
        at: sw.slice(-tw),
        words: (null !== (xw = Pw(Kw)) && void 0 !== xw ? xw : "withheld").slice(0, Mw)
      }
    }
    let Ew = !1;
    var fw = xw(8524),
      Jw = xw(42393),
      pw = xw(42404),
      Tw = xw(42408),
      Uw = xw(4219);
    var iw = xw(7494),
      aw = xw(879),
      Aw = xw(106),
      jw = xw(850),
      hw = xw(4228),
      qw = xw(10236),
      uw = xw(1173),
      rw = xw(1263),
      lw = xw(42415),
      kw = xw(42453),
      Qw = xw(42464),
      Rw = xw(6838),
      zw = xw(42468),
      ew = xw(42476),
      Gw = xw(8527);
    const Fw = new Map([
        [Gw.C.SetCamDir, "set_cam_dir"],
        [Gw.C.SetCameraZoom, "set_camera_zoom"],
        [Gw.C.PlayerZoom, "player_zoom_option"],
        [Gw.C.ForcedDirection, "forced_camera_direction_option"],
        [448, "third_person_for"],
        [Gw.C.ScriptedPose, "scripted_pose"],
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
      Zw = new Map([
        [Gw.E.Length, "length"],
        [Gw.E.NotFinite, "not_finite"],
        [Gw.E.ZeroDirection, "zero_direction"],
        [Gw.E.OutOfRange, "out_of_range"],
        [Gw.E.UnknownKind, "unknown_kind"]
      ]);

    function Xw(ww, dw) {
      var xw, sw;
      if (ww !== fw.Y.CameraCmdBad) return;
      const Kw = 65535 & dw,
        ow = dw >>> 16;
      return {
        lastErrorDetail: `${null!==(xw=Fw.get(Kw))&&void 0!==xw?xw:`cmd_${Kw}`}:${null!==(sw=Zw.get(ow))&&void 0!==sw?sw:`kind_${ow}`}`
      }
    }
    var Bw = xw(42479),
      Lw = xw(42485),
      gw = xw(42365),
      wd = xw(4179),
      dd = xw(4181),
      xd = xw(42515);
    const sd = 99999,
      Kd = 999999,
      od = 9999999,
      vd = 999999999;

    function Od(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sd;
      return null === ww || void 0 === ww ? "none" : String(Math.min(dw, Math.max(0, Math.round(ww))))
    }
    var Wd = xw(42455),
      Sd = xw(42541),
      Cd = xw(42549);
    const Hd = 250,
      bd = 16;

    function md(ww, dw) {
      const xw = performance.now(),
        sw = (ww, dw) => performance.now() - xw < Hd ? function(ww, dw) {
          let xw = null;
          try {
            const sw = document.createElement("canvas");
            if (sw.width = bd, sw.height = bd, xw = sw.getContext(ww, dw), null === xw) return "none";
            if (xw.isContextLost()) return "lost";
            xw.clearColor(1, 0, 1, 1), xw.clear(xw.COLOR_BUFFER_BIT);
            const Kw = new Uint8Array(4);
            return xw.readPixels(0, 0, 1, 1, xw.RGBA, xw.UNSIGNED_BYTE, Kw), xw.isContextLost() ? "lost" : "255,0,255,255" === Kw.join() ? "alive" : "wrong"
          } catch {
            return "threw"
          } finally {
            try {
              var sw, Kw;
              null === (sw = xw) || void 0 === sw || null === (Kw = sw.getExtension("WEBGL_lose_context")) || void 0 === Kw || Kw.loseContext()
            } catch {}
          }
        }(ww, dw) : "skipped";
      return {
        game: sw(ww, {
          alpha: !0,
          premultipliedAlpha: !0,
          antialias: dw,
          depth: !0,
          stencil: !1,
          preserveDrawingBuffer: !1,
          powerPreference: jw.d
        }),
        plain: sw("webgl2", {
          antialias: !1
        }),
        webgl1: sw("webgl", {
          antialias: !1
        })
      }
    }
    var Dd = xw(42551),
      Yd = xw(42312),
      td = xw(42558),
      cd = xw(6811),
      Md = xw(42560),
      nd = xw(42305),
      Vd = xw(42097),
      Id = xw(42569);
    const Nd = "[bloxd-wasm-client]",
      Pd = "coreErrors",
      yd = "wasmLoad",
      Ed = "join",
      fd = "leave",
      Jd = "modelFeed",
      pd = "modelWorkerPool",
      Td = "textureNames",
      Ud = "renderReload",
      Ad = "previewAnimations",
      jd = "eventOverflow",
      hd = "builtInAnimations",
      qd = "texturePackFeed",
      ud = "texturePackSwap",
      rd = "firstView",
      ld = "mainThread",
      kd = "requestDevice",
      Qd = "cameraDirector",
      Rd = "qualitySteps",
      zd = 300,
      ed = 64,
      Gd = 8;
    let Fd = 0;
    const Zd = new Set,
      Xd = (ww, dw) => {
        const xw = Wx[ww.kind],
          sw = {
            backend: xx,
            adPreload: sx,
            coreRecycles: Kx
          };
        if (null === xw) return void Bd(ww, dw, sw, null);
        const Kw = (0, mw.e)(xw, ww.message, ww.code, ww.fatal);
        null === Kw ? hx("Loki", (async () => {
          Bd(ww, dw, sw, await (0, mw.i)(xw, ww.message, ww.code))
        })) : Bd(ww, dw, sw, Kw)
      };

    function Bd(ww, dw, xw, sw) {
      let {
        backend: Kw,
        adPreload: ow,
        coreRecycles: vw
      } = xw;
      const {
        kind: Ww,
        code: Sw,
        site: Cw,
        fatal: bw,
        details: mw
      } = ww;
      if (!bw)
        if (null === sw || (0, Hw.d)(sw.errorKind) || Zd.has(sw.dedupe)) {
          if (Fd >= Gd) return;
          Fd++
        } else Zd.add(sw.dedupe);
      const Dw = {
        ...mw,
        kind: Ww,
        code: Sw,
        site: Cw,
        fatal: String(bw),
        backend: Kw
      };
      ow && (Dw.adPreload = "true"), vw > 0 && (Dw.coreRecycles = String(vw)), null !== sw && (Dw.errorKind = sw.errorKind, Dw.fingerprint = sw.fingerprint), dw instanceof Error && "string" === typeof dw.stack && (Dw.causeStack = dw.stack.slice(0, 2e3)), (0, Ow.jV)(Ix(ww, dw), Dw)
    }
    let Ld = Xd;

    function gd(ww) {
      const dw = Ld;
      return Ld = ww, dw
    }
    let wx = () => {};

    function dx(ww) {
      const dw = wx;
      return wx = ww, dw
    }
    let xx = "unpicked",
      sx = !1,
      Kx = 0;

    function ox(ww) {
      xx = ww
    }

    function vx(ww) {
      sx = ww
    }

    function Ox(ww) {
      Kx = ww
    }
    const Wx = {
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
      Sx = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      Cx = new Set(["unstreamedLoad", "glOpenMeasure"]),
      Hx = new Set(["linkCensus", "linksReadAfterView", "pixelNChange", "glOpenMeasure"]);

    function bx(ww) {
      return Hx.has(ww) || Cx.has(ww)
    }
    let mx = !1;
    const Dx = 20,
      Yx = new Map;
    let tx = 0,
      cx = 0;
    const Mx = new Set;
    let nx = null;
    const Vx = new Set;

    function Ix(ww, dw) {
      const xw = Object.assign(new Error(`${ww.code}: ${ww.message}`), {
        name: "WasmClientCrash",
        cause: null !== dw && void 0 !== dw ? dw : void 0
      });
      return dw instanceof Error && dw.stack && (xw.stack = dw.stack), xw
    }

    function Nx(ww) {
      var dw, sw;
      const {
        kind: Kw,
        code: ow,
        site: vw,
        fatal: Ow,
        message: Sw,
        error: Cw
      } = ww, Hw = !1 !== ww.toTransport && !Cx.has(Kw), bw = !Ow && Hw && !Hx.has(Kw), mw = {
        kind: Kw,
        code: ow,
        site: vw,
        fatal: Ow,
        message: Sw,
        details: null !== (dw = ww.details) && void 0 !== dw ? dw : {}
      };
      void 0 !== ww.countContext && (mw.countContext = ww.countContext);
      const Dw = `${ow}@${vw}${void 0===ww.instance?"":`#${ww.instance}`}${Ow?"!":""}`,
        Yw = (null !== (sw = Yx.get(Dw)) && void 0 !== sw ? sw : 0) + 1;
      if (Yx.set(Dw, Yw), 1 === Yw && (bx(Kw) || jx((() => {
          const dw = ww.countAs;
          void 0 === dw || Mx.has(dw.errorKind) ? (0, Ww.i)(Kw, ow, Sw) : (0, Ww.g)(dw.errorKind, dw.code, `${dw.error.name}: ${dw.error.message}`)
        }))), void 0 !== ww.countAs && 1 === Yw && Ex(ww.countAs), Yw > 1 ? 0 === (Yw & Yw - 1) && jx((() => {
          console.warn(`${Nd} ${ow} at ${vw} reported ${Yw} times`)
        })) : bw && tx >= Dx ? jx((() => {
          console.warn(`${Nd} ${Kw} ${ow} at ${vw}: ${Sw} (not sent: the session's ${Dx} went)`, mw.details, null !== Cw && void 0 !== Cw ? Cw : "")
        })) : (bw && tx++, function(ww, dw, sw, Kw) {
          var ow, vw;
          const {
            kind: Ow,
            code: Sw,
            site: Cw,
            fatal: Hw,
            message: bw,
            details: mw
          } = ww;
          jx((() => {
            (Hw ? console.error : console.warn)(`${Nd} ${Ow} ${Sw} at ${Cw}: ${bw}`, mw, null !== dw && void 0 !== dw ? dw : "")
          }));
          const Dw = Sx[Ow],
            Yw = null !== (ow = null !== (vw = Wx[Ow]) && void 0 !== vw ? vw : Dw) && void 0 !== ow ? ow : null;
          Kw || null === Yw || Px((async () => {
            const {
              reportCappedWasmFailure: dw,
              reportUncappedWasmFailure: sw,
              reportWasmFailure: Kw
            } = await xw.e(304).then((() => xw(42086))), ow = Hx.has(Ow) ? sw : void 0 === Dw ? Kw : dw, vw = function(ww) {
              let {
                kind: dw,
                site: xw,
                fatal: sw,
                details: Kw,
                countContext: ow
              } = ww;
              if ("crash" !== dw) return ow;
              return {
                ...Kw,
                site: xw,
                fatal: String(sw)
              }
            }(ww), Cw = () => {
              void 0 === vw ? ow(Yw, bw, Sw) : ow(Yw, bw, Sw, vw)
            };
            bx(Ow) ? (0, Ww.b)(Cw) : Cw()
          }));
          sw && jx((() => {
            Ld(ww, dw)
          }))
        }(mw, Cw, Hw, void 0 !== ww.countAs)), Ow) {
        var tw;
        const dw = null !== (tw = ww.screen) && void 0 !== tw ? tw : {
          text: (0, td.f)(mw, !0),
          reload: !0,
          stillBlocked: null
        };
        jx((() => {
          wx(dw)
        }))
      }
      return mw
    }

    function Px(ww) {
      hx("counts", (async () => {
        null !== (0, rw.v)() && (await ww(), mx = !0)
      }))
    }

    function yx() {
      xw.e(304).then((() => xw(42086))).catch((ww => {
        console.warn(`${Nd} the counts' module didn't load ahead`, ww)
      }))
    }

    function Ex(ww) {
      Mx.has(ww.errorKind) || (Mx.add(ww.errorKind), Px((async () => {
        const {
          reportClientError: dw
        } = await Promise.resolve().then((() => xw(2606)));
        dw(ww.errorKind, ww.error, ww.code, !0, void 0, ww.fields)
      })))
    }

    function fx(ww, dw) {
      hx("render_lost", (async () => {
        const [{
          reportClientError: sw
        }, {
          CAPPED_COUNTS_VISIT_CAP: Kw
        }] = await Promise.all([Promise.resolve().then((() => xw(2606))), xw.e(304).then((() => xw(42086)))]);
        sw("render_lost", dw, ww, !0, Kw)
      }))
    }

    function Jx(ww, dw) {
      const {
        noGraphics: sw
      } = ww;
      if (void 0 === sw) return;
      const Kw = null !== nx;
      nx = ax(ww), Kw || Px((async () => {
        const {
          reportAnalyticsClick: ww
        } = await Promise.resolve().then((() => xw(2073)));
        ww({
          id: "play.no_graphics_screen",
          value: `${sw}:${(0,Aw.isMobileApp)()?"app":"web"}:${dw}`
        })
      }))
    }
    const px = 10;
    let Tx = [];

    function Ux(ww) {
      hx("counts", (async () => {
        if (null === (0, rw.v)()) {
          if (0 === Tx.length) {
            const ww = (0, rw.r)((() => {
              ww();
              const dw = Tx;
              Tx = [], hx("counts", (() => ix(dw)))
            }))
          }
          Tx.length < px && Tx.push({
            ...ww,
            idle: !0
          })
        } else await ix([ww])
      }))
    }
    async function ix(ww) {
      const {
        reportOffGameLoss: dw
      } = await xw.e(357).then((() => xw(45821)));
      for (const xw of ww) dw(xw);
      mx = !0
    }

    function ax(ww) {
      let {
        noGraphics: dw,
        help: xw
      } = ww;
      return void 0 === dw ? null : `${dw}:${xw.slice(xw.indexOf(":")+1)}`
    }

    function Ax(ww, dw) {
      return null === dw ? ww : {
        ...ww,
        noGlScreen: dw
      }
    }

    function jx(ww) {
      try {
        ww()
      } catch (dw) {
        try {
          console.warn(`${Nd} could not send a report`, dw)
        } catch {}
      }
    }

    function hx(ww, dw) {
      try {
        const xw = dw().catch((dw => {
          console.warn(`${Nd} could not send the report to ${ww}`, dw)
        })).finally((() => {
          Vx.delete(xw)
        }));
        Vx.add(xw)
      } catch (xw) {
        console.warn(`${Nd} could not send the report to ${ww}`, xw)
      }
    }
    async function qx(ww) {
      let dw;
      (0, mw.l)();
      const xw = new Promise((xw => {
        dw = setTimeout(xw, ww)
      }));
      await Promise.race([ux(), xw]), clearTimeout(dw)
    }
    async function ux() {
      if (await Promise.allSettled([...Vx]), mx) try {
        const {
          flushClientAnalyticsEvents: ww
        } = await Promise.resolve().then((() => xw(2091)));
        await ww()
      } catch (ww) {
        console.warn(`${Nd} could not send the counts`, ww)
      }
    }
    async function rx() {
      for (; Vx.size > 0;) await Promise.allSettled([...Vx])
    }

    function lx() {
      Yx.clear(), nx = null, tx = 0, mx = !1, Fd = 0, Zd.clear(), cx = 0, Mx.clear(), Tx = [], Ew = !1, (0, Jw.R)()
    }

    function kx(ww) {
      const dw = "object" === typeof ww && null !== ww ? ww.type : ww;
      return "string" !== typeof dw ? "sky not named" : `sky ${JSON.stringify(Array.from(dw).slice(0,ed).join(""))}`
    }

    function Qx(ww, dw, xw, sw, Kw, ow) {
      cx += dw;
      for (const {
          code: Hw,
          detail: bw
        }
        of ww) {
        var Ow, Ww, Sw;
        const ww = (0, fw.Ie)(Hw),
          dw = (0, Jw.w)(Hw, bw),
          mw = dw || (0, Jw.p)(Hw, bw),
          Dw = (0, Jw.H)(Hw, bw),
          Yw = dw ? "CORE-RenderPreviewLinkPending" : mw ? "CORE-RenderLinkPending" : null !== Dw ? (0, Jw.F)(Dw) : `CORE-${ww}`,
          tw = (0, Jw.k)(Hw, bw),
          Mw = null === sw || void 0 === sw ? void 0 : sw(Hw, bw),
          nw = void 0 !== (null === tw || void 0 === tw ? void 0 : tw.gpuDetails),
          Vw = nw ? null === (Ow = (0, jw.t)()) || void 0 === Ow ? void 0 : Ow.renderer : void 0,
          Iw = nw ? ` ${(0,Jw.L)()}` : "",
          Nw = Array.from([Vw && `gpu ${(0,pw.e)(Vw)}`, Mw].filter(Boolean).join("; ")).slice(0, zd).join(""),
          Pw = `core error ${ww}${null!==(Ww=null===tw||void 0===tw?void 0:tw.words)&&void 0!==Ww?Ww:""}${Iw}${Nw?`: ${Nw}`:""}`,
          yw = Hw === fw.Y.RenderDeviceLost ? ow : void 0,
          Ew = (0, ew.e)(Hw, bw),
          Uw = Xw(Hw, bw),
          iw = yw ? zx({
            ...yw
          }) : null !== Ew && void 0 !== Ew ? Ew : Uw,
          aw = {
            errorCode: String(Hw),
            detail: String(bw),
            droppedBefore: String(cx),
            wasmBuild: xw.wasm,
            clientVersion: xw.client,
            ...null === tw || void 0 === tw ? void 0 : tw.gpuDetails,
            ...Gx(Hw, bw),
            ...yw,
            ...Ew,
            ...Uw
          };
        if ((0, Jw.B)(Hw, bw) && (0, Cw.j)(), (0, Jw.z)(Hw, bw)) {
          const ww = (0, Jw.Y)(Hw, bw, Jw.c);
          null !== ww && (0, Cw.e)(ww);
          const dw = (0, Jw.Y)(Hw, bw, Jw.g);
          null !== dw && (0, Cw.h)(dw), jx((() => {
            console.info(`${Nd} coreError ${Yw}: ${Pw} (not sent: a session's underwater twins note, no failure)`, aw);
            const ww = (0, Jw.$)(Hw, bw);
            null !== ww && (0, vw.Z)({
              path: ww,
              atMs: performance.now()
            })
          }))
        } else null !== tw && (0, Jw.P)(tw) ? jx((() => {
          console.warn(`${Nd} coreError ${Yw}: ${Pw} (not sent: the session's render warnings of its kind went)`, aw)
        })) : ex(Hw) ? jx((() => {
          console.warn(`${Nd} coreError ${Yw}: ${Pw} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, aw)
        })) : Nx({
          kind: mw || "recovered" === Dw ? "recovered" : Zx(Hw, bw),
          code: Yw,
          site: Pd,
          fatal: !1,
          message: Pw,
          details: aw,
          instance: Hw === fw.Y.PresentationStateFull ? (0, Tw.b)(bw) : null !== (Sw = null === tw || void 0 === tw ? void 0 : tw.instance) && void 0 !== Sw ? Sw : Fx(Hw, bw, Kw),
          countContext: null !== tw && void 0 !== tw && tw.countContext ? Rx(tw.countContext, Mw) : iw
        })
      }
    }

    function Rx(ww, dw) {
      const xw = {
          ...ww
        },
        sw = "link_read" === ww.twinsCall ? (0, Jw.U)(dw) : null;
      return null !== sw && (xw.twinsProgram = sw), zx(xw)
    }

    function zx(ww) {
      const dw = (0, Sw.i)();
      return null !== dw && (ww.gpuFamily = dw), ww
    }

    function ex(ww) {
      if (ww !== fw.Y.AudioUnknownSound && ww !== fw.Y.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: dw,
        lobbyName: xw
      } = (0, ow.e)();
      return null !== dw && (!!(0, sw.m)(dw) || ww === fw.Y.AudioUnknownSound && (0, Kw.k)(dw, xw))
    }

    function Gx(ww, dw) {
      if (ww !== fw.Y.RenderDeviceLost) return;
      const xw = dw >>> fw.db.LINKS_IN_FLIGHT_SHIFT & fw.db.LINKS_IN_FLIGHT_MAX,
        sw = dw >>> fw.db.OLDEST_LINK_SHIFT & fw.db.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(xw),
        oldestLinkMs: String(sw * fw.db.OLDEST_LINK_UNIT_MS)
      }
    }

    function Fx(ww, dw, xw) {
      if (ww === fw.Y.RenderDeviceLost) return null !== xw && void 0 !== xw ? xw : 0 !== (dw & fw.db.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function Zx(ww, dw) {
      return ww === fw.Y.JobsHeapGaveUp ? "meshHeap" : (0, Jw.s)(ww, dw) ? "linksReadAfterView" : (0, Jw.n)(ww, dw) ? "linkCensus" : "coreError"
    }

    function Xx(ww) {
      return (0, Md.i)(ww instanceof nd.e ? ww.trap : ww, wd.x, wd._)
    }

    function Bx(ww, dw, xw) {
      return ws(ww, dw, xw, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function Lx(ww, dw, xw) {
      return ws(ww, dw, xw, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function gx(ww) {
      let {
        kind: dw,
        panic: xw,
        refusedBytes: sw
      } = ww;
      const Kw = {
        trapKind: dw
      };
      return null !== xw && (Kw.panic = (0, Md.h)(xw)), sw > 0 && (Kw.refusedAllocation = String(sw)), Kw
    }

    function ws(ww, dw, xw, sw, Kw) {
      let {
        memoryDetails: ow = {},
        memoryStep: vw
      } = sw;
      const {
        code: Ww,
        details: Sw,
        message: Cw
      } = (0, lw.E)(ww, dw), Hw = [];
      if (Object.assign(Sw, (0, Vd.d)(ww.error)), null !== xw) {
        Object.assign(Sw, gx(xw)), Hw.push((0, Md.k)(xw.kind, xw.refusedBytes));
        const {
          panic: ww
        } = xw;
        Kw && null !== ww && jx((() => {
          ! function(ww, dw) {
            let {
              code: xw,
              backend: sw,
              clientVersion: Kw
            } = dw;
            Ew || (Ew = !0, (0, Ow.logClientLineFromEveryPage)(Yw, {
              ...(0, Dw.d)(),
              ...yw(ww),
              code: xw,
              backend: sw,
              clientVersion: Kw
            }))
          }(ww, {
            code: Ww,
            backend: xx,
            clientVersion: dw.client
          })
        }))
      }
      void 0 !== vw && Hw.push(`memory=${vw}`);
      const bw = ww.error instanceof xs;
      return Nx({
        kind: "crash",
        code: Ww,
        site: ww.site,
        fatal: Kw,
        message: [...Hw, Cw].join("; "),
        details: {
          ...Sw,
          ...ow,
          ...void 0 === vw ? {} : {
            memoryStep: vw
          }
        },
        error: ww.error,
        screen: bw ? Ks("graphicsLost") : void 0 !== vw ? Ks("memory") : ds(ww.error, Ww)
      })
    }

    function ds(ww, dw) {
      if (!(ww instanceof nd.e) && (0, Yd.h)(ww) && (0, Aw.isMobileAndIOS)() && !(0, aw.isDiscordClient)()) return {
        text: (0, td.h)({
          code: dw
        }, (0, Aw.isMobileApp)(), Aw.featureFlags.useDiscord),
        reload: !0,
        stillBlocked: null
      }
    }
    class xs extends Error {}

    function ss(ww, dw, xw) {
      var sw;
      let {
        details: Kw = {},
        stillNone: ow = !1,
        facts: vw
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Ow = Ks(ww, ow);
      return Nx({
        kind: "unsupported",
        code: dw,
        site: yd,
        fatal: !0,
        message: xw,
        details: {
          ...Kw,
          cause: ww,
          status: dw
        },
        screen: Ow,
        countContext: vw && Ax(vw, null !== (sw = ax(Ow.text)) && void 0 !== sw ? sw : nx)
      })
    }

    function Ks(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const xw = (0, Dd.c)(),
        sw = (0, td.y)(ww, xw),
        Kw = "noContext" === ww || "graphicsLost" === ww ? (0, td.s)(ww, xw) : null;
      return {
        text: dw && "noContext" === ww ? (0, td.s)(ww, xw) : sw,
        reload: "general:tryAgain" === sw.confirm,
        stillBlocked: Kw
      }
    }

    function os(ww, dw, xw, sw, Kw) {
      return Nx({
        kind: "recovered",
        code: "reprobed" === ww ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: yd,
        fatal: !1,
        message: xw,
        details: {
          ...sw,
          decline: dw,
          step: ww
        },
        countContext: Ax(Kw, nx)
      })
    }
    const vs = 9;

    function Os(ww) {
      const dw = "recovered" === ww.outcome ? "recovered" : "gave_up",
        xw = "load" === ww.step ? `wasm_load_${dw}${ww.oom?"_oom":""}` : `no_context_${dw}`;
      return "recovered" === ww.outcome ? `${xw}_t${Math.min(ww.tries,vs)}` : "load" === ww.step ? `${xw}_${ww.stage}` : xw
    }

    function Ws(ww) {
      const {
        step: dw,
        outcome: xw,
        tries: sw,
        detail: Kw,
        details: ow = {}
      } = ww, vw = "load" === ww.step ? {
        stage: ww.stage,
        ...ww.oom ? {
          oom: "true"
        } : {}
      } : {};
      return Nx({
        kind: "recovered",
        code: Os(ww),
        site: yd,
        fatal: !1,
        message: Kw,
        details: {
          ...ow,
          step: dw,
          outcome: xw,
          tries: String(sw),
          ...vw
        },
        countContext: "noContext" === ww.step ? Ax(ww.facts, nx) : void 0
      })
    }

    function Ss(ww) {
      return Nx({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: kd,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: ww.join(",")
        }
      })
    }

    function Cs(ww) {
      return Nx({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: yd,
        fatal: !1,
        message: ww
      })
    }

    function Hs(ww, dw) {
      if ((0, Cd.d)((0, rw.v)())) {
        const {
          game: xw,
          plain: sw,
          webgl1: Kw
        } = md(ww, dw);
        ms("gl_open_probe", `${"webgl"===ww?"first version ":""}game options ${xw}, plain ${sw}, first version ${Kw}`)
      }
    }

    function bs() {
      const ww = (0, Cd.j)((0, rw.v)());
      null !== ww && ms("gl_open_back", `${ww.how}, ${ww.after}`)
    }

    function ms(ww, dw) {
      Nx({
        kind: "glOpenMeasure",
        code: ww,
        site: yd,
        fatal: !1,
        message: dw
      })
    }
    const Ds = "reload=wasm";

    function Ys(ww, dw, xw) {
      return Nx({
        kind: "unsupported",
        code: dw,
        site: yd,
        fatal: !1,
        message: [Ds, xw].join("; "),
        details: {
          cause: ww,
          status: dw,
          fallback: "wasmReload"
        }
      })
    }

    function ts() {
      const {
        code: ww,
        message: dw
      } = cd.e;
      return Nx({
        kind: "unstreamedLoad",
        code: ww,
        site: yd,
        fatal: !1,
        message: dw
      })
    }
    class cs extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function Ms(ww) {
      return ww instanceof Bw.n ? 0 === ww.code ? "JOIN-matchmake" : `JOIN-${ww.code}` : ww instanceof Bw.d ? 0 === ww.code ? `JOIN-${ww.stage}` : `JOIN-${ww.stage}-${ww.code}` : ww instanceof zw.c ? "JOIN-gameCode" : ww instanceof cs ? "JOIN-turnstilePage" : ww instanceof Bw.u ? "JOIN-trafficCheck" : ww instanceof qw.h ? "JOIN-timeout" : "JOIN-network"
    }

    function ns(ww, dw) {
      const xw = (0, Vd.l)(ww),
        sw = {
          wasmBuild: dw.wasm,
          clientVersion: dw.client
        },
        Kw = ww instanceof cs ? {
          text: (0, td.v)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        ow = (0, Lw.f)(ww),
        vw = "expected" !== ow;
      return Nx({
        kind: "join",
        code: Ms(ww),
        site: Ed,
        fatal: !0,
        message: xw,
        details: sw,
        error: ww,
        screen: Kw,
        toTransport: vw,
        instance: ow
      })
    }

    function Vs(ww, dw, xw) {
      var sw;
      const Kw = (0, Lw.f)(ww),
        ow = {
          cause: (ww instanceof Bw.d || ww instanceof Bw.n) && null !== (sw = ww.serverText) && void 0 !== sw ? sw : "",
          sinceJoinStart: (0, hw.c)(xw.sinceJoinStartMs),
          game: xw.game,
          ...(0, hw.e)(),
          wasmBuild: dw.wasm,
          clientVersion: dw.client
        };
      return Nx({
        kind: "pageJoin",
        code: Ms(ww),
        site: Ed,
        fatal: !1,
        message: (0, Vd.l)(ww),
        details: ow,
        error: ww,
        toTransport: "unrecognised" === Kw,
        instance: Kw
      })
    }
    const Is = {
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

    function Ns(ww, dw) {
      let {
        unused: xw,
        answered: sw,
        mI: Kw
      } = ww;
      const {
        code: ow,
        message: vw
      } = Is[xw], Ow = {
        unused: xw,
        answered: String(sw),
        mI: String(Kw),
        wasmBuild: dw.wasm,
        clientVersion: dw.client
      };
      return Nx({
        kind: "seat",
        code: ow,
        site: Ed,
        fatal: !1,
        message: vw,
        details: Ow
      })
    }

    function Ps(ww, dw, xw) {
      var sw;
      let Kw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (sw = ww.name) && void 0 !== sw ? sw : String(ww.code);
      const ow = {
          closeCode: String(ww.code),
          recognised: String(null !== ww.name),
          closeReason: xw.closeReason,
          sinceJoined: (0, hw.c)(xw.sinceJoinedMs),
          game: xw.game,
          ...(0, hw.e)(),
          wasmBuild: dw.wasm,
          clientVersion: dw.client
        },
        vw = null === ww.name && !(0, hw.d)(ww.code);
      return Nx({
        kind: "disconnect",
        code: Kw,
        site: fd,
        fatal: !1,
        message: "Left room",
        details: ow,
        toTransport: vw
      })
    }

    function ys(ww, dw) {
      const xw = {
        ...(0, Uw.A)(ww),
        wasmBuild: dw.wasm,
        clientVersion: dw.client
      };
      return Nx({
        kind: "disconnect",
        code: `reconnect-${(0,Uw.y)(ww)}`,
        site: Ed,
        fatal: !1,
        message: "Reconnect failed",
        details: xw
      })
    }

    function Es(ww) {
      return ww.error instanceof dd.h ? `MODEL-${ww.error.status}` : ww.error instanceof xd.j ? "MODEL-ring" : "MODEL-network"
    }

    function fs(ww, dw) {
      const xw = Es(ww),
        sw = `model file ${ww.file} ${ww.startup?"(startup) ":""}could not load`,
        Kw = {
          file: String(ww.file),
          url: ww.url,
          wasmBuild: dw.wasm,
          clientVersion: dw.client
        };
      return Nx({
        kind: ww.startup ? "model" : "modelLate",
        code: xw,
        site: Jd,
        fatal: ww.startup,
        message: sw,
        details: Kw,
        error: ww.error
      })
    }

    function ps(ww, dw) {
      const xw = {
        wasmBuild: dw.wasm,
        clientVersion: dw.client
      };
      return Nx({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: pd,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: xw,
        error: ww
      })
    }

    function Ts(ww, dw, xw) {
      const sw = {
        delayMs: String(dw),
        wasmBuild: xw.wasm,
        clientVersion: xw.client
      };
      ww instanceof dd.h && (sw.status = String(ww.status));
      return Nx({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: pd,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: sw,
        error: ww
      })
    }

    function Us(ww, dw) {
      const xw = {
        wasmBuild: dw.wasm,
        clientVersion: dw.client
      };
      return Nx({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: lw.z,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: xw,
        error: ww
      })
    }

    function as(ww, dw) {
      const xw = {
        wasmBuild: dw.wasm,
        clientVersion: dw.client
      };
      return Nx({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: qd,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: xw,
        error: ww
      })
    }

    function As(ww, dw, xw, sw) {
      const Kw = {
        wasmBuild: sw.wasm,
        clientVersion: sw.client
      };
      return Nx({
        kind: "texturePackKeptOut",
        code: (0, bw.f)("wasm", ww, dw),
        site: ud,
        fatal: !1,
        message: dw.detail,
        details: Kw,
        error: xw
      })
    }

    function hs(ww, dw) {
      const {
        frames: xw,
        acks: sw,
        mask: Kw,
        outcome: ow
      } = ww, vw = {
        frames: String(xw),
        acks: String(sw),
        mask: String(Kw),
        outcome: null !== ow && void 0 !== ow ? ow : "resynced",
        wasmBuild: dw.wasm,
        clientVersion: dw.client
      };
      return Nx({
        kind: "recovered",
        code: "rejoined" === ow ? "CORE-eventOverflowRejoin" : "failed" === ow ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: jd,
        fatal: !1,
        message: `the event buffer refused records in ${xw} frames`,
        details: vw
      })
    }

    function qs(ww, dw, xw) {
      return Nx({
        kind: "recovered",
        code: "CORE-workerLost",
        site: ww,
        fatal: !1,
        message: `a ${ww} worker was lost`,
        details: {
          reason: dw,
          wasmBuild: xw.wasm,
          clientVersion: xw.client
        }
      })
    }

    function us(ww, dw, xw, sw) {
      const Kw = {
          reason: ww,
          pageBuild: sw.build,
          pageAgeMin: String(Math.floor(sw.ageMs / 6e4)),
          wasmBuild: xw.wasm,
          clientVersion: xw.client
        },
        ow = dw ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return Nx({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: lw.z,
        fatal: !1,
        message: ow,
        details: Kw
      })
    }
    const rs = ["first", "second", "third", "fourth"];

    function ls(ww, dw, xw, sw) {
      var Kw;
      const ow = (0, Md.k)(ww.kind, ww.refusedBytes),
        vw = {
          ...gx(ww),
          wasmMemoryMiB: String(Math.floor(ww.memoryBytes / 2 ** 20)),
          errorCount: String(dw)
        },
        Ow = {
          ...vw,
          wasmBuild: sw.wasm,
          clientVersion: sw.client
        },
        Ww = null !== (Kw = rs[dw - 1]) && void 0 !== Kw ? Kw : "later";
      return Nx({
        kind: "recovered",
        code: "CORE-worldgenWorkerTrapped",
        site: lw.z,
        fatal: !1,
        message: `${ow}; a world-gen worker trapped, the page's ${Ww}: ${xw?"restarted":"chunks come whole"}`,
        details: Ow,
        instance: String(dw),
        countContext: vw
      })
    }

    function ks(ww, dw, xw) {
      const sw = {
        wasmBuild: xw.wasm,
        clientVersion: xw.client
      };
      return Nx({
        kind: "recovered",
        code: ww,
        site: lw.m,
        fatal: !1,
        message: dw,
        details: sw
      })
    }

    function Qs(ww, dw) {
      const xw = {
        lastReason: ww,
        wasmBuild: dw.wasm,
        clientVersion: dw.client
      };
      return Nx({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: lw.z,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: xw
      })
    }

    function Rs(ww, dw, xw) {
      return Nx({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: lw.j,
        fatal: !1,
        message: `${(0,gw.n)(ww)}: the session shed load`,
        details: {
          cause: ww,
          ...dw,
          wasmBuild: xw.wasm,
          clientVersion: xw.client
        }
      })
    }

    function zs(ww, dw, xw, sw) {
      var Kw, ow;
      return {
        game: ww,
        cause: dw,
        census: null === xw ? "none" : JSON.stringify(xw),
        gpu: null !== (Kw = null === (ow = (0, jw.t)()) || void 0 === ow ? void 0 : ow.renderer) && void 0 !== Kw ? Kw : "",
        browser: (0, Jw.L)(),
        wasmBuild: sw.wasm,
        clientVersion: sw.client
      }
    }

    function es(ww, dw, xw, sw, Kw) {
      const ow = (0, Jw.M)(),
        vw = zx(function(ww) {
          const {
            connection: dw,
            sinceServerMessageMs: xw,
            chunks: sw,
            worldgen: Kw,
            worldgenWaiting: ow
          } = ww, {
            pingSentId: vw,
            pingIdAtJoin: Ow,
            wsBufferedBytes: Ww,
            netOutDropped: Sw,
            bytesReceived: Cw,
            sinceJoinMs: Hw
          } = ww, bw = null !== ww.pingAnswered && ww.pingAnswered.id > Ow ? ww.pingAnswered : null, mw = [dw, Od(xw, Kd), Od(null === sw || void 0 === sw ? void 0 : sw.received), Od(null === sw || void 0 === sw ? void 0 : sw.Sw), Od(null === sw || void 0 === sw ? void 0 : sw.stored), Kw, Od(ow), Od(null === sw || void 0 === sw ? void 0 : sw.generated)], Dw = [Od(vw - Ow), Od(null === bw ? null : bw.id - Ow), Od(null === bw || void 0 === bw ? void 0 : bw.roundTripMs, Kd), Od(Ww, od), Od(Sw), Od(Cw, vd), Od(Hw, Kd), Od(null === sw || void 0 === sw ? void 0 : sw.requestsWaiting), Od(0 === (null === sw || void 0 === sw ? void 0 : sw.requestsWaiting) ? null : null === sw || void 0 === sw ? void 0 : sw.oldestRequestMs, Kd)];
          return {
            loadState: mw.join(":"),
            loadLink: Dw.join(":")
          }
        }(sw)),
        Ow = {
          ...zs(ww, dw, xw, Kw),
          renderWarned: String(ow),
          ...vw
        },
        Ww = `first view drew no whole terrain in ${Wd.f/1e3} s, ${dw}${ow?", render warned":""}`;
      return Nx({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: rd,
        fatal: !1,
        message: Ww,
        details: Ow,
        countContext: vw
      })
    }

    function Gs(ww, dw, xw, sw, Kw) {
      const ow = {
          ...zs(ww, xw.cause, sw, Kw),
          waitedMs: String(Math.round(dw.waitedMs)),
          visibleMs: String(Math.round(dw.visibleMs)),
          drawnMs: String(Math.round(dw.drawnMs)),
          frames: String(dw.frames),
          renderPending: String(xw.renderPending),
          viewWait: null === xw.wait ? "none" : xw.wait.slice(0, 6).join(",")
        },
        vw = (0, kw.l)(dw, xw);
      return Nx({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: rd,
        fatal: !1,
        message: vw,
        details: ow
      })
    }

    function Fs(ww, dw, xw, sw) {
      var Kw, ow;
      const vw = {
          game: ww,
          step: dw.step,
          end: dw.end,
          matchmaking: String(xw.matchmaking),
          pack: String(xw.pack),
          videoAd: xw.videoAd,
          stepVisibleMs: String(Math.round(dw.stepVisibleMs)),
          visibleMs: String(Math.round(dw.visibleMs)),
          stepWaitedMs: String(Math.round(dw.stepWaitedMs)),
          waitedMs: String(Math.round(dw.waitedMs)),
          hides: String(dw.hides),
          seenMs: String(Math.round(dw.seenMs)),
          rafs: String(dw.rafs),
          timers: String(dw.timers),
          timerGapMs: String(Math.round(dw.timerGapMs)),
          gpu: null !== (Kw = null === (ow = (0, jw.t)()) || void 0 === ow ? void 0 : ow.renderer) && void 0 !== Kw ? Kw : "",
          browser: (0, Jw.L)(),
          wasmBuild: sw.wasm,
          clientVersion: sw.client
        },
        Ow = (0, Qw.h)(dw, xw);
      return Nx({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: rd,
        fatal: !1,
        message: Ow,
        details: vw
      })
    }

    function Zs(ww, dw, xw, sw, Kw) {
      const ow = function() {
          var ww;
          return null !== (ww = (0, Sw.B)()) && void 0 !== ww ? ww : "unknown"
        }(),
        vw = function(ww, dw, xw, sw, Kw) {
          const ow = null === dw ? "untimed" : `${Math.round(dw)} ms`;
          return `frames stalled, ${xw}, gpu ${(0,pw.e)(Kw)}, blocking ${ow}, drawn ${Math.round(ww)} ms apart, timers ${sw.timers}, timer gap ${Math.round(sw.longestGapMs)} ms`
        }(ww, dw, xw, sw, ow),
        Ow = {
          gpuModel: ow,
          wasmBuild: Kw.wasm,
          clientVersion: Kw.client
        };
      return Nx({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: ld,
        fatal: !1,
        message: vw,
        details: Ow
      })
    }
    const Xs = "pixel_n_change";

    function Bs(ww, dw, xw, sw) {
      const Kw = "CORE-pixelNChange";
      (0, Ow.logClientMeasurement)(Xs, sw, {
        ...xw,
        code: Kw,
        message: dw
      });
      const ow = {
        ...xw,
        ...Object.fromEntries(Object.entries(sw).map((ww => {
          let [dw, xw] = ww;
          return [dw, String(xw)]
        })))
      };
      return Nx({
        kind: "pixelNChange",
        code: Kw,
        site: Rd,
        fatal: !1,
        message: dw,
        details: ow,
        instance: ww,
        toTransport: !1
      })
    }

    function Ls(ww, dw) {
      const xw = `the quality steps threw at ${ww}: ${(0,Vd.l)(dw)}`;
      return Nx({
        kind: "recovered",
        code: "CORE-qualityStepsThrew",
        site: Rd,
        fatal: !1,
        message: xw,
        details: {
          at: ww
        },
        error: dw
      })
    }

    function gs(ww, dw, xw) {
      return Nx({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: ww,
        fatal: !1,
        message: `a ${ww} worker did not start`,
        details: {
          waitedMs: String(Math.round(dw)),
          wasmBuild: xw.wasm,
          clientVersion: xw.client
        }
      })
    }

    function wK(ww, dw, xw) {
      return Nx({
        kind: "recovered",
        code: "CORE-replayFault",
        site: ww,
        fatal: !1,
        message: `the replay's ${ww} failed`,
        details: {
          wasmBuild: xw.wasm,
          clientVersion: xw.client
        },
        error: dw
      })
    }

    function dK(ww, dw) {
      const xw = {
          wasmBuild: dw.wasm,
          clientVersion: dw.client
        },
        sw = ww instanceof Error ? ww.message : String(ww);
      return Nx({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: Qd,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: xw,
        instance: sw,
        error: ww
      })
    }
    const xK = {
      lost: "render device was lost",
      frames_refused: "render device refused a call",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function sK(ww) {
      if (0 === ww) return "none";
      const dw = [60, 600, 3600].find((dw => ww < dw));
      return void 0 === dw ? "ge3600" : `lt${dw}`
    }

    function KK(ww, dw) {
      return null === ww ? "unbound" : (0, iw.f)(dw - ww)
    }
    const oK = ["first", "second", "third"];

    function vK(ww, dw) {
      var xw;
      let sw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        Kw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [arguments.length > 4 && void 0 !== arguments[4] && arguments[4] ? "light" : "", Kw > 0 ? `hidden restore ${null!==(xw=oK[Kw-1])&&void 0!==xw?xw:(0,pw.e)(String(Kw))}` : "", 0 !== (ww & fw.db.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (ww & fw.db.LINKS_RUNNING) ? "links running" : "", `frames ${(0,pw.e)(sK(ww&fw.db.FRAMES))}`, `up ${(0,pw.e)(KK(dw,sw))}`].filter(Boolean).join(", ") + (0, Rw.b)() + (0, Rw.q)()
    }
    const OK = ", hidden restore fell back: ",
      WK = ", reloading on webgpu after a hidden gpu process kill";

    function SK(ww, dw, xw) {
      const sw = "lost" === dw && void 0 !== xw ? ` (${xw})` : "";
      return `the ${ww} ${xK[dw]}${sw}`
    }
    const CK = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function HK(ww, dw, xw, sw) {
      var Kw;
      let {
        restoreLost: ow = !1,
        adapterRemembered: vw = !1,
        hiddenKillRetry: Ow = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, Ww = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const Sw = null === xw || void 0 === xw ? void 0 : xw.message,
        Cw = "pipeline_failed" === dw ? dw : xw instanceof uw.h ? "timeout" : (0, iw.n)("frames_refused" === dw, "string" === typeof Sw ? Sw : "", "destroyed" === DK(xw)),
        Hw = null === sw.boundAtMs ? "unbound" : `up${(0,iw.e)(Ww-sw.boundAtMs)}`,
        bw = null === sw.adapter ? "no adapter" : (0, iw.l)(sw.adapter),
        mw = `${!0===sw.indirectHangs?" ih":""}${!0===sw.restoresSkipped?" nr":""}${ow?" rl":""}${vw?" ar":""}${Ow?" hk":""}`,
        Dw = `${Cw} ${(0,uw.l)()?"hidden":"visible"} ${Hw}${mw} ${bw}${(0,Rw.b)()}${(0,Rw.q)()}`;
      if ("webgpu" !== ww || "lost" !== dw && "frames_refused" !== dw) return {
        detail: Dw,
        count: void 0
      };
      return {
        detail: Dw,
        count: {
          errorKind: "render_lost",
          error: new Error(Dw),
          code: (0, iw.t)(Cw, null !== (Kw = sw.boundAtMs) && void 0 !== Kw ? Kw : Ww, Ww).code,
          fields: {
            renderBackend: Id.c.webgpu
          }
        }
      }
    }

    function bK(ww, dw, xw) {
      const {
        count: sw
      } = HK("webgpu", ww, dw, xw);
      void 0 !== sw && Ex(sw)
    }
    const mK = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function DK(ww) {
      var dw;
      return null !== (dw = ww instanceof Error ? ww.reason : void 0) && void 0 !== dw ? dw : ""
    }

    function YK(ww, dw, sw) {
      var Kw, ow, vw, Ow, Ww;
      let {
        from: Cw,
        cause: Hw = "lost",
        restoreLost: bw = !1,
        adapterRemembered: mw = !1,
        error: Dw,
        context: Yw = CK,
        session: tw = mK,
        hiddenRestores: Mw = 0,
        hiddenKillRetry: nw = !1,
        hiddenRestoreFallback: Vw = null
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, Iw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: Nw,
        count: Pw
      } = HK(ww, Hw, Dw, Yw, {
        restoreLost: bw,
        adapterRemembered: mw,
        hiddenKillRetry: nw
      }, Iw), yw = {
        reloadFrom: null !== Cw && void 0 !== Cw ? Cw : "",
        losses: String(dw),
        cause: Hw,
        detail: Nw,
        vendor: null !== (Kw = null === (ow = Yw.adapter) || void 0 === ow ? void 0 : ow.vendor) && void 0 !== Kw ? Kw : "",
        architecture: null !== (vw = null === (Ow = Yw.adapter) || void 0 === Ow ? void 0 : Ow.architecture) && void 0 !== vw ? vw : "",
        indirectHangs: String(Yw.indirectHangs),
        restoresSkipped: String(Yw.restoresSkipped),
        restoreLost: String(bw),
        adapterRemembered: String(mw),
        lossReason: DK(Dw),
        hiddenRestores: String(Mw),
        hiddenKillRetry: String(nw),
        hiddenRestoreFallback: null !== Vw && void 0 !== Vw ? Vw : "",
        samples: String(tw.samples),
        sunShadows: String(tw.sunShadows),
        renderDistance: String(tw.renderDistance),
        gpuFamily: null !== (Ww = (0, Sw.i)()) && void 0 !== Ww ? Ww : "",
        browser: (0, Jw.L)(),
        siteUsed: aw.siteUsed,
        wasmBuild: sw.wasm,
        clientVersion: sw.client
      }, Ew = "webgpu" !== ww && void 0 !== Cw ? function(ww, dw, xw, sw) {
        return `: ${ww}, ${dw?"restore lost":"not restored"}, up ${(0,pw.e)(KK(xw,sw))}`
      }(Cw, bw, Yw.boundAtMs, Iw) : "", fw = nw ? WK : "", Tw = null === Vw ? "" : `${OK}${Vw.replaceAll("_"," ")}`, Uw = `${SK(ww,Hw)}${Ew}${Tw}${fw}${(0,Rw.b)()}${(0,Rw.q)()}`, Aw = Nx({
        kind: "recovered",
        code: "CORE-renderLost",
        site: Ud,
        fatal: !1,
        message: Uw,
        details: yw,
        error: Dw,
        countAs: Pw
      });
      return hx("ga", (async () => {
        const {
          logError: dw
        } = await Promise.resolve().then((() => xw(6337))), sw = `${iw.d["webgpu"===ww?"WebGPU":"WebGL2"]}\n Error: ${Nw}`;
        dw("warning", sw), dw("error", sw)
      })), Aw
    }

    function tK(ww, dw) {
      var xw, sw;
      const Kw = null === ww.name ? "TEXTURE-sources" : null === ww.url ? "TEXTURE-nourl" : ww.error instanceof Sd.c ? `TEXTURE-${ww.error.status}` : "TEXTURE-network",
        ow = null === ww.name ? "terrain textures could not load" : `terrain texture ${ww.name} could not load`,
        vw = {
          texture: null !== (xw = ww.name) && void 0 !== xw ? xw : "",
          url: null !== (sw = ww.url) && void 0 !== sw ? sw : "",
          wasmBuild: dw.wasm,
          clientVersion: dw.client
        };
      return Nx({
        kind: "terrainTexture",
        code: Kw,
        site: lw.w,
        fatal: !1,
        message: ow,
        details: vw,
        error: ww.error
      })
    }
    const cK = {
      previewAnimations: {
        site: Ad,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: hd,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function MK(ww, dw, xw, sw) {
      const {
        site: Kw,
        prefix: ow,
        name: vw
      } = cK[ww], {
        stage: Ow,
        error: Ww
      } = xw;
      return Nx({
        kind: ww,
        code: "decode" === Ow ? null === Ww ? `${ow}-decode` : `${ow}-trap` : Ww instanceof dd.h ? `${ow}-${Ww.status}` : `${ow}-network`,
        site: Kw,
        fatal: !1,
        message: "decode" === Ow ? `${vw} did not decode` : `${vw} could not load`,
        details: {
          url: dw,
          wasmBuild: sw.wasm,
          clientVersion: sw.client
        },
        error: Ww
      })
    }
    const nK = "staleBuild";

    function VK(ww, dw, xw) {
      const sw = {
          failedSite: ww.site,
          url: ww.url,
          from: ww.from,
          sameBuild: String(ww.from === dw),
          reloadMs: String(Math.max(0, Date.now() - ww.at)),
          wasmBuild: xw.wasm,
          clientVersion: xw.client
        },
        Kw = `reloaded into a newer build after ${ww.site} failed to load: ${ww.error}`;
      return Nx({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: nK,
        fatal: !1,
        message: Kw,
        details: sw
      })
    }
  },
  42522: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow,
      e: () => ow,
      g: () => vw
    });
    var sw = xw(42094);
    const Kw = {
      horizontal: 2,
      vertical: 2
    };

    function ow(ww) {
      return ww()
    }

    function vw(ww, dw) {
      return null === dw ? ww : {
        horizontal: Math.min(ww.horizontal, dw.horizontal),
        vertical: Math.min(ww.vertical, dw.vertical)
      }
    }
    class Ow {
      constructor(ww, dw, xw, sw) {
        let ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = ww, this.signals = dw, this.clock = xw, this.onCeiling = sw, this.log = ow, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = ww => this.pacing() || this.held ? new Promise(((dw, xw) => {
          this.queue.push((() => {
            let sw;
            try {
              sw = ww()
            } catch (Kw) {
              sw = Promise.reject(Kw)
            }
            return sw.then(dw, xw)
          })), this.pump()
        })) : ww(), this.ceiling = ww ? {
          ...Kw
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const ww = this.reachableTarget();
        this.setCeiling(null !== ww && Ww(Kw, ww) ? null : {
          ...Kw
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (ww ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(ww) {
        this.target = {
          ...ww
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
          generation: ww
        } = this;
        return dw => ww !== this.generation ? new Promise((() => {})) : this.pace(dw)
      }
      check() {
        if (null === this.joinedAt) return;
        const ww = this.clock.now(),
          dw = ww - this.joinedAt,
          xw = dw >= 36e4,
          sw = xw ? !this.gcHigh() : this.calm();
        dw >= 3e4 && this.signals.markBaseline(), ww - this.lastLogAt >= 3e4 && (this.lastLogAt = ww, this.logState(dw)), !this.loadsReleased && dw >= 18e4 && sw && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(dw/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: Kw
        } = this, ow = this.reachableTarget(), vw = this.signals.sheds() > this.shedsAtJoin;
        if (vw && null !== Kw && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(dw/1e3)} s after the join`)), null !== Kw && null !== ow && !vw && sw && dw >= 9e4 && ww - this.lastStepAt >= 3e4) {
          var Ow;
          const sw = function(ww, dw) {
            return ww.horizontal < dw.horizontal ? {
              horizontal: ww.horizontal + 1,
              vertical: ww.vertical
            } : ww.vertical < dw.vertical ? {
              horizontal: ww.horizontal,
              vertical: ww.vertical + 1
            } : null
          }(Kw, ow);
          null === sw ? (this.lastStepAt = ww, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(dw/1e3)} s after the join`)) : (xw || (null !== (Ow = this.signals.headroomBytes()) && void 0 !== Ow ? Ow : 1) > 0) && (this.lastStepAt = ww, this.rings++, this.setCeiling(Ww(sw, ow) ? null : sw), this.log(`ring ${this.rings} up: render distance [${sw.horizontal}, ${sw.vertical}] of [${ow.horizontal}, ${ow.vertical}], ${Math.round(dw/1e3)} s after the join${xw?" (backstop)":""}`))
        }
        var Sw;
        if (this.loadsReleased && (null === this.ceiling || vw)) return this.log(`done ${Math.round(dw/1e3)} s after the join: rings ${this.rings}`), null === (Sw = this.stopCheck) || void 0 === Sw || Sw.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var ww;
        null === (ww = this.stopCheck) || void 0 === ww || ww.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(ww) {
        const dw = this.signals.gc(),
          xw = this.signals.headroomBytes(),
          Kw = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(ww/1e3)} s: rings ${this.rings}, ceiling ${Kw}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===dw?"-":dw.full30s}${!0===(null===dw||void 0===dw?void 0:dw.high)?" high":""}, headroom ` + (null === xw ? "-" : `${Math.round(xw/sw.e)} MiB`))
      }
      snapshot() {
        var ww, dw;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (ww = null === (dw = this.ceiling) || void 0 === dw ? void 0 : dw.horizontal) && void 0 !== ww ? ww : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const ww = this.signals.gc();
        return null === ww || ww.full30s <= 1 && !ww.high
      }
      gcHigh() {
        var ww;
        return !0 === (null === (ww = this.signals.gc()) || void 0 === ww ? void 0 : ww.high)
      }
      setCeiling(ww) {
        this.ceiling = ww, this.onCeiling(null === ww ? null : {
          ...ww
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var ww, dw, xw;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (ww = this.stopCheck) || void 0 === ww || ww.call(this), this.stopCheck = null, null !== this.ceiling && (dw = this.ceiling, xw = Kw, dw.horizontal === xw.horizontal && dw.vertical === xw.vertical) || this.setCeiling({
          ...Kw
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
        const ww = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!ww || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const ww = this.clock.now();
            if (this.pressureSince ??= ww, ww - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const ww = this.queue.shift();
          if (void 0 === ww) return;
          this.start(ww)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var ww;
        null === (ww = this.stopPump) || void 0 === ww || ww.call(this), this.stopPump = null
      }
      start(ww) {
        this.running++;
        const {
          generation: dw
        } = this;
        let xw = !1,
          sw = null;
        const Kw = () => {
          var ww;
          xw || (xw = !0, null === (ww = sw) || void 0 === ww || ww(), dw === this.generation && (this.running--, this.pump()))
        };
        sw = this.clock.after(1e4, Kw), ww().finally(Kw)
      }
    }

    function Ww(ww, dw) {
      return dw.horizontal <= ww.horizontal && dw.vertical <= ww.vertical
    }
  },
  42455: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow,
      f: () => Kw,
      j: () => vw,
      n: () => Ww
    });
    var sw = xw(8527);
    const Kw = 3e4,
      ow = 900;

    function vw(ww, dw) {
      const xw = null === ww ? 0 : dw - ww;
      return xw <= ow ? xw : 0
    }
    class Ow {
      constructor(ww) {
        this.report = ww, this.waitedMs = 0, this.lastMs = null
      }
      frame(ww, dw) {
        return !!dw || (this.waitedMs += vw(this.lastMs, ww), this.lastMs = ww, !(this.waitedMs < Kw) && (this.report(), !0))
      }
    }

    function Ww(ww, dw) {
      return 0 === (ww & sw.xb.ChunkRequested) ? "no_chunk_request" : 0 === (ww & sw.xb.ChunkStored) ? "chunk_not_stored" : 0 === (ww & sw.xb.MeshLanded) ? "not_meshed" : null === dw ? "no_frame_drawn" : 0 === dw.terrainParts ? "no_terrain_parts" : dw.terrainCompiling > 0 ? "terrain_compiling" : dw.terrainOpaque + dw.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  42453: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww,
      e: () => vw,
      h: () => Hw,
      l: () => Cw,
      m: () => Sw
    });
    var sw = xw(946),
      Kw = xw(42455);
    const ow = ["view", "startup", "skipped"];

    function vw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
      return 0 === ww.clientWidth || 0 === ww.clientHeight || 0 === dw.width || 0 === dw.height
    }

    function Ow(ww) {
      if (null === ww) return "none";
      const [dw, xw, sw, Kw] = ww, ow = [
        ["link", dw],
        ["terrain", xw],
        ["held", sw],
        ["other", Kw]
      ];
      let vw = "none",
        Ow = 0;
      for (const [Ww, Sw] of ow) Sw > Ow && (vw = Ww, Ow = Sw);
      return vw
    }
    class Ww {
      constructor(ww) {
        this.gap = ww, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(ww, dw) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = ww, dw || this.pageShown(ww))
      }
      pageShown(ww) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = ww, this.gap.restart(ww))
      }
      animationFrame(ww, dw, xw) {
        !this.open || null === this.visibleFromMs || ww <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === dw ? this.gap.paced() : "skipped" === dw ? this.undrawn.skipped++ : "none" === dw && this.undrawn[xw ? "startup" : "view"]++)
      }
      frame(ww) {
        this.open && (this.drawnMs += (0, Kw.j)(this.lastFrameMs, ww), this.lastFrameMs = ww, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(ww, dw) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === ww) return this.gap.stop(), null;
        const xw = null === this.visibleFromMs ? null : this.gap.words(!1, dw);
        return this.gap.stop(), {
          end: ww,
          waitedMs: Math.max(dw - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(dw - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: xw
        }
      }
    }

    function Sw(ww) {
      return ww < 5e3 ? "brief" : ww < 15e3 ? "short" : ww < 6e4 ? "long" : "very_long"
    }

    function Cw(ww, dw) {
      var xw, sw;
      const Kw = [...null === ww.page ? [] : ww.page.split(" "), ...ow.filter((dw => ww.undrawn[dw] > 0)).map((ww => `undrawn:${ww}`)), ...dw.canvasEmpty ? ["canvas:empty"] : []];
      return Hw([
        ["", `first view unshown, ${dw.cause}, ended ${ww.end}`],
        [", ", 0 === ww.visibleMs ? "visible none" : `visible ${Sw(ww.visibleMs)}`],
        [", ", 0 === ww.frames ? "no frames" : `drew ${Sw(ww.drawnMs)}`], ...Kw.map(((ww, dw) => [0 === dw ? ", " : " ", ww])), [", ", `waited ${Sw(ww.waitedMs)}`],
        [", ", dw.bound ? "bound" : "unbound"], ...dw.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", dw.startupLoaded ? "startup in" : "startup out"],
        [", ", dw.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${Ow(dw.wait)}${(null!==(xw=null===(sw=dw.wait)||void 0===sw?void 0:sw[4])&&void 0!==xw?xw:0)>0?" gapped":""}`]
      ])
    }

    function Hw(ww) {
      let dw = "";
      for (const [xw, Kw] of ww) {
        const ww = dw + xw + Kw;
        if (ww.length > sw.Lb) break;
        dw = ww
      }
      return dw
    }
  },
  42549: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Cw,
      f: () => Hw,
      j: () => bw
    });
    var sw = xw(2675),
      Kw = xw(1708);
    const ow = "glOpenFailure",
      vw = "glOpenFailedVisit",
      Ow = 6048e5,
      Ww = " reloading",
      Sw = [
        [12e4, "within two minutes"],
        [6e5, "within ten minutes"],
        [36e5, "within an hour"],
        [864e5, "within a day"]
      ];

    function Cw(ww) {
      const dw = null !== ww && (0, Kw.q)((0, Kw.A)(), vw) !== ww;
      try {
        var xw, sw;
        if (null !== ww) null === (sw = (0, Kw.A)()) || void 0 === sw || sw.setItem(vw, ww);
        null === (xw = (0, Kw.n)()) || void 0 === xw || xw.setItem(ow, String(Date.now()))
      } catch {}
      return dw
    }

    function Hw() {
      const ww = (0, Kw.q)((0, Kw.n)(), ow);
      try {
        var dw;
        if (null !== ww) null === (dw = (0, Kw.n)()) || void 0 === dw || dw.setItem(ow, `${ww}${Ww}`)
      } catch {}
    }

    function bw(ww) {
      var dw;
      const xw = (0, Kw.q)((0, Kw.n)(), ow);
      if (null === xw) return null;
      try {
        var Cw;
        null === (Cw = (0, Kw.n)()) || void 0 === Cw || Cw.removeItem(ow)
      } catch {}
      const Hw = Date.now() - parseInt(xw, 10);
      if (!(Hw >= 0 && Hw < Ow)) return null;
      const bw = null !== ww && (0, Kw.q)((0, Kw.A)(), vw) === ww,
        mw = Sw.find((ww => {
          let [dw] = ww;
          return Hw < dw
        }));
      return {
        how: sw.v && xw.endsWith(Ww) ? "after the reload" : bw ? "same visit" : "new visit",
        after: null !== (dw = null === mw || void 0 === mw ? void 0 : mw[1]) && void 0 !== dw ? dw : "within a week"
      }
    }
  },
  42312: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw,
      f: () => vw,
      h: () => Kw,
      l: () => ow
    });
    const sw = 1e4;

    function Kw(ww) {
      return ww instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(ww.message)
    }

    function ow(ww) {
      return ww instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(ww.message)
    }
    class vw {
      constructor(ww) {
        var dw, xw;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = ww => {
          var dw;
          ww.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (dw = this.wake) || void 0 === dw || dw.call(this)
        }, this.onRestored = () => {
          var ww;
          this.restoredSeen = !0, null === (ww = this.wake) || void 0 === ww || ww.call(this)
        };
        const sw = ww;
        this.target = "function" === typeof(null === sw || void 0 === sw ? void 0 : sw.addEventListener) && "function" === typeof sw.removeEventListener ? sw : null, null === (dw = this.target) || void 0 === dw || dw.addEventListener("webglcontextlost", this.onLost), null === (xw = this.target) || void 0 === xw || xw.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const ww = Date.now();
        return new Promise((dw => {
          let xw = null;
          const Kw = ww => {
              this.wake = null, null !== xw && clearTimeout(xw), dw(ww)
            },
            ow = () => {
              if (this.restoredSeen) return void Kw("restored");
              null !== xw && clearTimeout(xw);
              const dw = Date.now() - ww,
                vw = this.lossSeen ? sw : 1e3;
              dw >= vw ? Kw(this.lossSeen ? "not_restored" : "no_loss_event") : xw = setTimeout(ow, vw - dw)
            };
          this.wake = ow, ow()
        }))
      }
      stop() {
        var ww, dw;
        this.wake = null, null === (ww = this.target) || void 0 === ww || ww.removeEventListener("webglcontextlost", this.onLost), null === (dw = this.target) || void 0 === dw || dw.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  42551: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw
    });
    var sw = xw(106),
      Kw = xw(7393),
      ow = xw(879);

    function vw() {
      var ww;
      if ((0, sw.isMobileApp)()) return "app";
      if ("desktopMicrosoftStore" === ow.siteUsed || (0, ow.isDiscordClient)()) return "openBrowser";
      const dw = (0, sw.pageOperatingSystem)();
      if ("ios" === dw) return "iphone";
      if ("chrome_os" === dw) return "chromebook";
      if (null === dw) return "otherBrowser";
      const xw = (0, sw.getBrowserFamily)();
      return "windows" === dw || "linux" === dw || "macos" === dw && "other" !== xw ? "graphics" === (null === (ww = (0, Kw.k)(xw, dw, !1)) || void 0 === ww ? void 0 : ww.settingName) ? "graphicsSetting" : "hardwareSetting" : "otherBrowser"
    }
  },
  42476: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw,
      e: () => Cw
    });
    var sw = xw(8524);
    const Kw = {
        Loaded: 0,
        Decode: 1,
        Fetch: 2,
        Size: 3,
        Stalled: 4,
        HttpRefused: 5,
        HttpServer: 6,
        Tb: 7,
        NoUrl: 8,
        NoImage: 9,
        Offline: 10,
        Other: 11
      },
      ow = new Map([
        [Kw.Decode, "decode"],
        [Kw.Fetch, "network"],
        [Kw.Size, "size"],
        [Kw.Stalled, "stalled"],
        [Kw.HttpRefused, "http_4xx"],
        [Kw.HttpServer, "http_5xx"],
        [Kw.Tb, "chunk"],
        [Kw.NoUrl, "no_url"],
        [Kw.NoImage, "no_image"],
        [Kw.Offline, "offline"]
      ]),
      vw = 128,
      Ow = new Map([
        [235, "grey_armour"],
        [236, "block"],
        [237, "attachment"],
        [238, "item_particle"],
        [239, "particle"],
        [253, "cape"],
        [254, "mob"],
        [255, "armour"]
      ]),
      Ww = 254,
      Sw = 4294967295;

    function Cw(ww, dw) {
      var xw;
      if (ww !== sw.Y.PresentationImageFailed) return;
      if (dw >>> 0 === Sw) return {
        image: "not_named"
      };
      const Kw = dw >>> 24,
        Ow = null !== (xw = ow.get(Kw & ~vw)) && void 0 !== xw ? xw : "other";
      return {
        image: `${Hw(dw>>>16&255,65535&dw)}:${Ow}${0===(Kw&vw)?"":":kept"}`
      }
    }

    function Hw(ww, dw) {
      var xw;
      return ww === Ww && 0 === dw ? "player_skin" : null !== (xw = Ow.get(ww)) && void 0 !== xw ? xw : ww < 235 ? "model" : "mob_part"
    }
  },
  42479: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Sw,
      e: () => ow,
      h: () => vw,
      l: () => Kw,
      n: () => mw,
      o: () => Cw,
      r: () => Ww,
      t: () => bw,
      u: () => Hw,
      y: () => Ow
    });
    var sw = xw(2697);
    const Kw = new Uint8Array([12]),
      ow = 2e3,
      vw = 257;

    function Ow(ww) {
      const dw = new Uint8Array(4);
      return new DataView(dw.buffer).setUint32(0, ww, !0), dw
    }
    class Ww extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class Sw extends Error {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Kw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(ww), this.stage = dw, this.code = xw, this.serverText = sw, this.socketOpened = Kw, this.name = "JoinError"
      }
    }
    class Cw extends Error {
      constructor(ww) {
        super(ww), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class Hw extends Error {
      constructor(ww) {
        super((0, sw.h)(ww), {
          cause: ww
        }), this.name = "TrafficCheckError"
      }
    }
    class bw extends Error {
      constructor(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(ww, {
          cause: xw
        }), this.networkLost = dw, this.httpStatus = sw, this.name = "SeatRequestError"
      }
    }
    class mw extends Error {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ww), this.code = dw, this.serverText = xw, this.name = "MatchmakeError"
      }
    }
  },
  42485: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => tw,
      h: () => Mw,
      f: () => Yw
    });
    var sw = xw(1878),
      Kw = xw(4228),
      ow = xw(13707),
      vw = xw(10236),
      Ow = xw(42489);
    const Ww = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Sw = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function Cw(ww, dw) {
      if (ww instanceof vw.h) return {
        at: Ww[dw],
        code: 0
      };
      const xw = (0, ow.i)(ww),
        sw = "number" === typeof xw ? xw : 0;
      return null !== (0, Ow.e)(sw).name ? {
        at: "refused",
        code: sw
      } : {
        at: Sw[dw],
        code: sw
      }
    }
    var Hw = xw(42479),
      bw = xw(42491);
    const mw = "seat reservation expired.",
      Dw = "early_leave";

    function Yw(ww) {
      if (ww instanceof vw.h) return "expected";
      if (ww instanceof Hw.t) return ww.networkLost ? "expected" : "unrecognised";
      if (ww instanceof Hw.d) {
        if ("closed" === ww.stage && (0 === ww.code || (0, Kw.d)(ww.code))) return "expected";
        if ("roomError" === ww.stage && (ww.serverText === mw || ww.serverText === Dw)) return "expected"
      }
      return ww instanceof Hw.d || ww instanceof Hw.n ? null === (0, Ow.e)(ww.code).name ? "unrecognised" : "known" : (0, sw.f)(ww) ? "expected" : ww instanceof Hw.u || ww instanceof bw.d ? "known" : "unrecognised"
    }

    function tw(ww) {
      return ww instanceof vw.h ? "timedOut" : "expected" !== Yw(ww) || (0, sw.f)(ww) || ww instanceof Hw.d && 1001 === ww.code ? void 0 : "failed"
    }

    function Mw(ww) {
      return ww instanceof Hw.d && "attach" !== ww.stage ? Cw(ww, "closed" !== ww.stage || ww.socketOpened ? "socket" : "socket_unopened") : ww instanceof Hw.t ? {
        at: "seat_lost",
        code: ww.httpStatus
      } : ww instanceof Hw.n || ww instanceof vw.h ? Cw(ww, ww instanceof vw.h ? ww.leg : "seat") : void 0
    }
  },
  42496: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Cw,
      e: () => bw,
      h: () => Hw
    });
    var sw = xw(30);
    const Kw = "wasmJoinWarm",
      ow = 8,
      vw = 64;

    function Ow(ww) {
      return "number" === typeof ww && Number.isInteger(ww) && ww >= 0 && ww <= 4294967295
    }

    function Ww(ww) {
      if ("object" !== typeof ww || null === ww) return !1;
      const {
        game: dw,
        codes: xw
      } = ww;
      return "string" === typeof dw && "" !== dw && Array.isArray(xw) && xw.every(Ow)
    }

    function Sw(ww) {
      const dw = ww.getItem(Kw);
      return Array.isArray(dw) ? dw.filter(Ww).slice(0, ow) : []
    }

    function Cw(ww) {
      var dw;
      const xw = Sw(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sw.k),
        Kw = null === ww ? xw[0] : xw.find((dw => dw.game === ww));
      return Uint32Array.from(null !== (dw = null === Kw || void 0 === Kw ? void 0 : Kw.codes.slice(0, vw)) && void 0 !== dw ? dw : [])
    }

    function Hw() {
      var ww, dw;
      return null !== (ww = null === (dw = Sw(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sw.k)[0]) || void 0 === dw ? void 0 : dw.game) && void 0 !== ww ? ww : null
    }

    function bw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sw.k;
      const Ww = Array.from(dw).filter(Ow).slice(0, vw);
      if ("" === ww || 0 === Ww.length) return;
      const Cw = Sw(xw).filter((dw => dw.game !== ww));
      xw.setItem(Kw, [{
        game: ww,
        codes: Ww
      }, ...Cw].slice(0, ow))
    }
  },
  42515: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Sw,
      e: () => Cw,
      i: () => Dw,
      j: () => bw
    });
    var sw = xw(4181),
      Kw = xw(8524),
      ow = xw(42522),
      vw = xw(42528),
      Ow = xw(42537),
      Ww = xw(42097);
    const Sw = 395,
      Cw = 2147483648,
      Hw = new Uint8Array(0);
    class bw extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class mw extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class Dw {
      constructor(ww, dw, xw) {
        var sw, Kw, Ow, Ww, Sw;
        let Cw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = ww, this.onFailure = xw, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.broken = new Set, this.Vb = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const Hw = null !== (sw = Cw.pace) && void 0 !== sw ? sw : ow.e,
          bw = null !== (Kw = Cw.fetchFile) && void 0 !== Kw ? Kw : ww => (0, vw.j)(ww);
        this.fetchFile = ww => Hw((() => bw(ww))), this.build = (ww, xw) => Hw((() => dw(ww, xw))), this.onWritten = null !== (Ow = Cw.onWritten) && void 0 !== Ow ? Ow : null, this.onTaken = null !== (Ww = Cw.onTaken) && void 0 !== Ww ? Ww : null, this.onPackFileFailed = null !== (Sw = Cw.onPackFileFailed) && void 0 !== Sw ? Sw : null, this.startupLeft = new Set(ww.startup);
        for (const ow of ww.startup) this.request(ow)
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
      drawnUrl(ww) {
        return this.drawn.get(ww)
      }
      request(ww) {
        const dw = this.pending.get(ww);
        if (!0 === (null === dw || void 0 === dw ? void 0 : dw.ask)) return;
        const xw = this.ab(ww, !0);
        xw.recheck = void 0 !== dw;
        const sw = this.drawn.get(ww);
        if (void 0 !== sw) return xw.held = !0, xw.recheck = !0, void this.fetch(ww, xw, sw);
        this.fetchWanted(ww, xw)
      }
      async refresh() {
        const ww = ++this.refreshes,
          dw = new Set;
        for (const ow of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const ww of ow) 0 === (ww & vw.h) && dw.add(ww);
        const xw = [...dw];
        let sw;
        try {
          sw = await Promise.all(xw.map((ww => this.wanted(ww))))
        } catch {
          return null
        }
        if (ww !== this.refreshes) return null;
        const Kw = {
          resent: 0,
          refetched: 0,
          delivered: xw.filter((ww => this.drawn.has(ww))).length
        };
        return xw.forEach(((ww, dw) => {
          const {
            url: xw,
            inPlaceOf: ow
          } = sw[dw], vw = this.pending.get(ww);
          if (void 0 !== vw) {
            if (vw.held || void 0 === vw.url) return void(vw.recheck = !0);
            if (vw.url === xw) return;
            Kw.refetched++;
            const dw = this.ab(ww, vw.ask);
            return dw.recheck = vw.recheck, void this.fetch(ww, dw, xw, ow)
          }
          const Ow = this.written.get(ww);
          void 0 === Ow ? this.drawn.get(ww) !== (null !== xw && void 0 !== xw ? xw : void 0) && (Kw.resent++, this.fetch(ww, this.ab(ww, !1), xw, ow)) : Ow.url !== (null !== xw && void 0 !== xw ? xw : "") && (Ow.attempt.recheck = !0)
        })), Kw
      }
      taken(ww, dw) {
        const xw = new Set,
          sw = new Set;
        for (const Kw of Array.from(dw)) 0 === (Kw & Cw) ? xw.add(Kw) : sw.add((Kw & ~Cw) >>> 0);
        for (const [Kw, ow] of this.written) ow.seq > ww || (this.written.delete(Kw), xw.has(ow.seq) ? this.refusedFile(Kw, ow) : this.takenFile(Kw, ow, !ow.empty && !sw.has(ow.seq)))
      }
      takenFile(ww, dw, xw) {
        const {
          attempt: sw
        } = dw;
        if (xw) {
          var Kw;
          this.drawn.set(ww, dw.url), this.undrawn.delete(ww), dw.failed ? this.broken.add(ww) : this.broken.delete(ww), void 0 !== sw.inPlaceOf ? this.refusedPack.set(ww, sw.inPlaceOf) : sw.held || this.refusedPack.delete(ww), null === (Kw = this.onTaken) || void 0 === Kw || Kw.call(this, ww, !0);
          const xw = this.pending.get(ww);
          if (!0 === (null === xw || void 0 === xw ? void 0 : xw.held) && xw.url !== dw.url) {
            const xw = this.ab(ww, !0);
            xw.held = !0, xw.recheck = !0, this.fetch(ww, xw, dw.url)
          }
        } else {
          var ow;
          this.drawn.has(ww) || this.undrawn.add(ww), null === (ow = this.onTaken) || void 0 === ow || ow.call(this, ww, !1)
        }
        sw.recheck && this.resendIfChanged(ww)
      }
      refusedFile(ww, dw) {
        var xw, sw;
        if (null === (xw = this.onTaken) || void 0 === xw || xw.call(this, ww, !1), this.refusedPack.set(ww, dw.url), this.pending.has(ww)) return void(null === (sw = this.onPackFileFailed) || void 0 === sw || sw.call(this, ww, Yw(dw.url)));
        const Kw = this.ab(ww, dw.attempt.ask);
        Kw.recheck = dw.attempt.recheck, this.afterRefusal(ww, Kw, dw.url)
      }
      async afterRefusal(ww, dw, xw) {
        var sw;
        let Kw;
        try {
          Kw = await this.wanted(ww)
        } catch (ow) {
          return void(this.pending.get(ww) === dw && this.giveUp(ww, dw, xw, ow))
        }
        this.pending.get(ww) === dw && (Kw.inPlaceOf !== xw ? dw.ask || (null !== (sw = Kw.url) && void 0 !== sw ? sw : void 0) !== this.drawn.get(ww) ? this.fetch(ww, dw, Kw.url, Kw.inPlaceOf) : this.pending.delete(ww) : this.fallBack(ww, dw, xw, Yw(xw)))
      }
      ab(ww, dw) {
        const xw = {
          url: void 0,
          ask: dw,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(ww, xw);
        for (let sw = this.ready.length - 1; sw >= 0; sw--) this.ready[sw].file === ww && this.ready.splice(sw, 1);
        return xw
      }
      async wanted(ww) {
        const dw = await this.files.url(ww);
        return null !== dw && this.refusedPack.get(ww) === dw ? {
          url: await this.files.shippedUrl(ww),
          inPlaceOf: dw
        } : {
          url: dw,
          inPlaceOf: void 0
        }
      }
      fetchWanted(ww, dw) {
        const xw = this.files.url(ww);
        xw instanceof Promise ? xw.then((xw => {
          this.fetchFound(ww, dw, xw)
        }), (xw => {
          this.pending.get(ww) === dw && this.giveUp(ww, dw, "", xw)
        })) : this.fetchFound(ww, dw, xw)
      }
      fetchFound(ww, dw, xw) {
        null !== xw && this.refusedPack.get(ww) === xw ? Promise.resolve(this.files.shippedUrl(ww)).then((sw => {
          this.fetch(ww, dw, sw, xw)
        }), (sw => {
          this.pending.get(ww) === dw && this.giveUp(ww, dw, xw, sw)
        })) : this.fetch(ww, dw, xw)
      }
      fetch(ww, dw, xw, sw) {
        this.pending.get(ww) === dw && (dw.url = xw, dw.inPlaceOf = sw, null !== xw ? this.load(ww, dw, xw) : this.buildFile(ww, dw, "", Hw))
      }
      load(ww, dw, xw) {
        const sw = this.Vb.get(ww);
        (null === sw || void 0 === sw ? void 0 : sw.url) !== xw ? this.fetchFile(xw).then((sw => {
          var Kw, ow;
          this.pending.get(ww) === dw && (this.keptTotal += sw.byteLength - (null !== (Kw = null === (ow = this.Vb.get(ww)) || void 0 === ow ? void 0 : ow.glb.byteLength) && void 0 !== Kw ? Kw : 0), this.Vb.set(ww, {
            url: xw,
            glb: sw
          }), this.buildFile(ww, dw, xw, sw))
        }), (sw => {
          this.pending.get(ww) === dw && this.fallBack(ww, dw, xw, sw)
        })) : this.buildFile(ww, dw, xw, sw.glb)
      }
      buildFile(ww, dw, xw, sw) {
        let Kw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const ow = sw.byteLength > 0 && (0, vw.n)(xw) ? (ww | vw.d) >>> 0 : ww;
        this.queueRecord(ww, dw, xw, sw, this.build(ow, sw), Kw)
      }
      queueRecord(ww, dw, xw, sw, ow, vw) {
        ow.then((ow => {
          if (this.pending.get(ww) !== dw) return;
          if (Kw.I + (0, Kw._e)(ow.byteLength) > Kw.dd) return void this.ringRefused(ww, dw, xw, new bw(`${tw(xw)}'s record is ${ow.byteLength-Ow.d} bytes, past the cmd ring's ${Kw.dd}`), vw);
          const Ww = {
            file: ww,
            url: xw,
            payload: ow,
            glb: sw,
            attempt: dw
          };
          vw ? this.ready.unshift(Ww) : this.ready.push(Ww)
        }))
      }
      async fallBack(ww, dw, xw, sw) {
        var Kw;
        let ow = null,
          vw = sw;
        try {
          ow = await this.files.shippedUrl(ww)
        } catch (Ow) {
          vw = Ow
        }
        this.pending.get(ww) === dw && (null !== ow && ow !== xw ? (null === (Kw = this.onPackFileFailed) || void 0 === Kw || Kw.call(this, ww, sw), dw.ask || this.drawn.get(ww) !== ow ? (dw.url = ow, dw.inPlaceOf = xw, this.load(ww, dw, ow)) : this.pending.delete(ww)) : this.giveUp(ww, dw, xw, vw))
      }
      ringRefused(ww, dw, xw, sw) {
        let Kw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, vw.n)(xw) ? this.fallBack(ww, dw, xw, sw): this.giveUp(ww, dw, xw, sw, Kw)
      }
      giveUp(ww, dw, xw, Kw) {
        let ow = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: ww,
          url: tw(xw),
          error: Kw,
          startup: this.startupLeft.has(ww)
        }), dw.ask || !this.drawn.has(ww) ? (0, sw.L)(Kw) ? this.queueRecord(ww, dw, xw, Hw, Promise.resolve((0, Ow.j)(ww, (0, Ww.l)(Kw))), ow) : this.buildFile(ww, dw, xw, Hw, ow) : this.pending.delete(ww)
      }
      async resendIfChanged(ww) {
        var dw;
        if (0 !== (ww & vw.h)) return;
        let xw;
        try {
          xw = await this.wanted(ww)
        } catch {
          return
        }(null !== (dw = xw.url) && void 0 !== dw ? dw : void 0) === this.drawn.get(ww) || this.pending.has(ww) || this.written.has(ww) || this.fetch(ww, this.ab(ww, !1), xw.url, xw.inPlaceOf)
      }
      drain(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === ww) return;
        let xw = 0,
          sw = 0;
        for (; sw < this.ready.length && xw < 262144;) {
          const vw = this.ready[sw];
          if (this.written.has(vw.file)) {
            sw++;
            continue
          }
          const Ww = this.nextSeq;
          new DataView(vw.payload.buffer, vw.payload.byteOffset, vw.payload.byteLength).setUint32(Ow.f, Ww, !0);
          const Hw = vw.attempt.held && vw.glb.byteLength > 0 && this.drawn.get(vw.file) === vw.url;
          if (ww(Sw, Hw ? 1 : 0, vw.payload)) {
            if (this.nextSeq = Ww >= Cw - 1 ? 1 : Ww + 1, this.ready.splice(sw, 1), xw += vw.payload.byteLength, this.pending.delete(vw.file), this.startupLeft.delete(vw.file), this.written.set(vw.file, {
                seq: Ww,
                url: vw.url,
                empty: 0 === vw.glb.byteLength,
                failed: (0, Ow.h)(vw.payload),
                attempt: vw.attempt
              }), vw.glb.byteLength > 0) try {
              var Kw;
              null === (Kw = this.onWritten) || void 0 === Kw || Kw.call(this, vw.file, vw.glb)
            } catch (ow) {
              console.warn("ModelFeed: reading the file's images failed", ow)
            }
          } else {
            if (null === dw || 0 === vw.glb.byteLength || dw(vw.payload.byteLength)) return;
            this.ready.splice(sw, 1);
            const ww = new bw(`${tw(vw.url)}'s record is ${vw.payload.byteLength-Ow.d} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(vw.file, vw.attempt, vw.url, ww, !0)
          }
        }
      }
    }

    function Yw(ww) {
      return new mw(`presentation refused ${tw(ww)}`)
    }

    function tw(ww) {
      return ww.startsWith("data:") ? `${ww.slice(0,Math.min(Math.max(ww.indexOf(","),5),64))},...` : ww
    }
  },
  42528: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      h: () => ow,
      j: () => Cw,
      n: () => Ow,
      o: () => Sw,
      q: () => Ww
    });
    var sw = xw(4181),
      Kw = xw(6768);
    const ow = 2147483648,
      vw = 1073741824;

    function Ow(ww) {
      return ww.startsWith("data:")
    }

    function Ww(ww) {
      let {
        onTableFailed: dw,
        packUrl: xw
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Sw().catch((ww => {
        null === dw || void 0 === dw || dw(ww)
      }));
      const sw = async dw => (await Sw()).fileUrl((dw & ~ow) >>> 0, ww);
      return {
        startup: [],
        url: async ww => {
          if (xw && 0 === (ww & ow)) {
            const dw = await Sw(),
              sw = dw.filePackName(ww),
              Kw = null === sw || "lifeform" === dw.fileSource(ww) ? null : xw(sw);
            if (null !== Kw) return Kw
          }
          return sw(ww)
        },
        shippedUrl: sw
      }
    }

    function Sw() {
      return xw.e(60).then((() => xw(45845)))
    }
    async function Cw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return ww.startsWith("data:") ? (0, Kw.b)(ww.slice(ww.indexOf(",") + 1), dw) : (0, sw.C)(ww, {
        spare: dw
      })
    }
  },
  42537: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Sw,
      f: () => Cw,
      h: () => Yw,
      i: () => tw,
      j: () => mw,
      l: () => bw,
      p: () => Dw
    });
    const sw = 826427981,
      Kw = 0,
      ow = 1,
      vw = 2,
      Ow = 44,
      Ww = 58,
      Sw = 8,
      Cw = 4;

    function Hw(ww, dw, xw) {
      const Kw = (new TextEncoder).encode(xw),
        ow = Sw + 4 * (dw.length + 2),
        vw = new Uint8Array(ow + (Kw.byteLength + 3 & -4)),
        Ow = new DataView(vw.buffer);
      return Ow.setUint32(0, ww, !0), Ow.setUint32(Sw, sw, !0), dw.forEach(((ww, dw) => {
        Ow.setUint32(Sw + 4 * (dw + 1), ww, !0)
      })), Ow.setUint32(ow - 4, Kw.byteLength, !0), vw.set(Kw, ow), vw
    }

    function bw(ww, dw) {
      return Hw(ww, [vw], dw)
    }

    function mw(ww, dw) {
      return Hw(ww, [ow, Ww], dw)
    }

    function Dw(ww, dw) {
      return Hw(ww, [ow, Ow], dw)
    }

    function Yw(ww) {
      const dw = Sw;
      if (ww.byteLength < dw + 8) return !1;
      const xw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength);
      return xw.getUint32(dw, !0) === sw && xw.getUint32(dw + 4, !0) !== Kw
    }

    function tw(ww) {
      const dw = Sw;
      if (ww.byteLength < dw + 12) return !1;
      const xw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength);
      return xw.getUint32(dw, !0) === sw && xw.getUint32(dw + 4, !0) === ow && xw.getUint32(dw + 8, !0) === Ow
    }
  },
  42305: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Kw,
      i: () => Cw,
      k: () => vw,
      n: () => Ww
    });
    var sw = xw(42097);
    class Kw extends Error {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${ww}: the module trapped${xw?" in an earlier call":""}: ${String(dw)}`, {
          cause: dw
        }), this.site = ww, this.trap = dw, this.earlier = xw, this.name = "ModuleTrapError", dw instanceof Error && void 0 !== dw.stack && (this.stack = `${this.name}: ${this.message}\n${dw.stack}`)
      }
    }
    const ow = new WeakMap;

    function vw(ww) {
      return ow.has(ww)
    }

    function Ow(ww, dw) {
      ow.has(ww) || ow.set(ww, dw)
    }

    function Ww(ww, dw) {
      return !!(0, sw.h)(dw) && (Ow(ww, dw), !0)
    }
    const Sw = [
      ["error", ww => ww.error],
      ["unhandledrejection", ww => ww.reason]
    ];

    function Cw(ww, dw, xw) {
      let vw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return ow.has(ww) ? Promise.reject(new Kw(dw, ow.get(ww), !0)) : new Promise(((ow, Ww) => {
        const Cw = xw => {
            Ow(ww, xw), mw(), Ww(new Kw(dw, xw))
          },
          Hw = ww => {
            ww instanceof WebAssembly.RuntimeError ? Cw(ww) : (mw(), Ww(ww))
          },
          bw = Sw.map((ww => {
            let [dw, xw] = ww;
            return [dw, ww => {
              const dw = xw(ww);
              (0, sw.h)(dw) && Cw(dw)
            }]
          })),
          mw = () => {
            for (const [ww, dw] of bw) null === vw || void 0 === vw || vw.removeEventListener(ww, dw)
          };
        for (const [ww, dw] of bw) null === vw || void 0 === vw || vw.addEventListener(ww, dw);
        let Dw;
        try {
          Dw = xw()
        } catch (Yw) {
          return void Hw(Yw)
        }
        Dw.then((ww => {
          mw(), ow(ww)
        }), Hw)
      }))
    }
  },
  42393: (ww, dw, xw) => {
    xw.d(dw, {
      $: () => Aw,
      B: () => Qw,
      F: () => yw,
      H: () => Nw,
      I: () => Pw,
      L: () => Lw,
      M: () => sd,
      P: () => xd,
      R: () => Kd,
      U: () => jw,
      Y: () => kw,
      c: () => uw,
      g: () => rw,
      k: () => gw,
      n: () => Zw,
      p: () => Gw,
      s: () => ew,
      w: () => Fw,
      z: () => Rw
    });
    var sw = xw(946),
      Kw = xw(8527),
      ow = xw(42400),
      vw = xw(42404);
    const Ow = 1,
      Ww = 18,
      Sw = 19,
      Cw = 20,
      Hw = 21,
      bw = 22,
      mw = 25,
      Dw = 23,
      Yw = 24,
      tw = {
        [Ow]: "link",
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
        [Ww]: "retry linked",
        [Sw]: "fallback linked",
        [Cw]: "fallback failed",
        [Hw]: "link stalled",
        [bw]: "link left pending",
        [Dw]: "moved to general",
        [Yw]: "moved to unlit",
        [mw]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function Mw(ww, dw, xw) {
      return ww === Ww ? "program retry" : ww === Ow ? "program link" : ww === Hw ? "program link stall" : ww === bw ? "program link pending" : ww === mw ? "program preview link pending" : ww === Sw || ww === Cw || ww === Dw || ww === Yw ? `program ${dw} ${xw}` : "program"
    }
    const nw = 6,
      Vw = 7,
      Iw = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [nw]: "meshes pack retry recovered",
        [Vw]: "meshes pack retry failed"
      };

    function Nw(ww, dw) {
      return ww !== Kw.I.RenderInternal ? null : dw === nw ? "recovered" : dw === Vw ? "failed" : null
    }

    function Pw(ww, dw) {
      return void 0 !== ww && null !== dw && ww.includes("model code") ? `${dw} pack: ${ww}` : ww
    }

    function yw(ww) {
      return "recovered" === ww ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const Ew = {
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
      fw = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      Jw = 13,
      pw = 14,
      Tw = 15,
      Uw = {
        [Jw]: "underwater twins path",
        [Tw]: "underwater twins built"
      };

    function iw(ww) {
      return ww >>> 8 & 15
    }

    function aw(ww) {
      var dw;
      return null !== (dw = sw.Ec[ww - 1]) && void 0 !== dw ? dw : null
    }

    function Aw(ww, dw) {
      if (ww !== Kw.I.RenderSerialLinks || (255 & dw) !== Jw) return null;
      const xw = iw(dw);
      if (0 === xw) return "twins_on";
      const sw = aw(xw);
      return null === sw ? null : `twins_off_${sw}`
    }

    function jw(ww) {
      var dw;
      const xw = null === (dw = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== ww && void 0 !== ww ? ww : "")) || void 0 === dw ? void 0 : dw[1];
      return null !== xw && void 0 !== xw ? xw : null
    }
    const hw = {
        11: "none read after view",
        12: "some read after view"
      },
      qw = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...hw,
        ...Uw,
        [pw]: "underwater twins tripped"
      },
      uw = 16,
      rw = 17,
      lw = 5;

    function kw(ww, dw, xw) {
      return ww === Kw.I.RenderSerialLinks && (dw & (1 << lw) - 1) === xw ? dw >>> lw : null
    }

    function Qw(ww, dw) {
      return ww === Kw.I.RenderSerialLinks && (255 & dw) === pw
    }

    function Rw(ww, dw) {
      return ww === Kw.I.RenderSerialLinks && (void 0 !== Uw[255 & dw] || null !== kw(ww, dw, uw) || null !== kw(ww, dw, rw))
    }
    const zw = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function ew(ww, dw) {
      return ww === Kw.I.RenderSerialLinks && void 0 !== hw[dw]
    }

    function Gw(ww, dw) {
      return ww === Kw.I.RenderInternal && (dw >>> 8 & 255) === bw
    }

    function Fw(ww, dw) {
      return ww === Kw.I.RenderInternal && (dw >>> 8 & 255) === mw
    }

    function Zw(ww, dw) {
      return ww === Kw.I.RenderSerialLinks && void 0 !== zw[15 & dw]
    }
    const Xw = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function Bw(ww, dw) {
      var xw;
      return null !== (xw = ww[dw]) && void 0 !== xw ? xw : (0, vw.e)(dw)
    }

    function Lw() {
      return (0, vw.e)((0, ow.e)())
    }

    function gw(ww, dw) {
      switch (ww) {
        case Kw.I.RenderSceneRowNotDrawn:
          return {
            words: ` ${Bw(Ew,dw)}`, instance: String(dw), group: String(ww)
          };
        case Kw.I.RenderChunkMeshNotDrawn: {
          const xw = 0 === (128 & dw) ? "" : " shortage",
            sw = dw >>> 8;
          return {
            words: ` ${Bw(fw,127&dw)}${xw}${0===sw?"":` kind ${(0,vw.e)(sw)}`}`,
            instance: String(dw),
            group: String(ww)
          }
        }
        case Kw.I.RenderInternal: {
          const xw = Bw(Iw, 255 & dw),
            sw = dw >>> 8 & 255;
          if (0 === sw) {
            const sw = Nw(ww, dw);
            return null !== sw ? {
              words: ` ${xw}`,
              instance: String(dw),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: sw
              }
            } : {
              words: ` ${xw}`,
              instance: String(dw),
              group: String(ww)
            }
          }
          const Kw = Bw(tw, sw),
            ow = dw >>> 16;
          return {
            words: ` ${xw} ${Kw} program ${(0,vw.e)(ow)}`,
            instance: `${xw} ${Kw} ${ow}`,
            group: Mw(sw, Kw, xw),
            gpuDetails: {
              programFailure: Kw,
              program: String(ow)
            }
          }
        }
        case Kw.I.RenderSerialLinks: {
          if (Zw(ww, dw)) {
            const ww = function(ww) {
              const dw = (dw, xw) => (0, vw.e)(ww >>> dw & (1 << xw) - 1),
                xw = ww >>> 30 & 1 ? " restored" : "";
              return `link census ${zw[15&ww]} linked ${dw(22,8)} failed ${dw(4,6)} retried ${dw(10,6)} fallback ${dw(16,6)}${xw}`
            }(dw);
            return {
              words: ` ${ww}`,
              instance: String(15 & dw),
              group: "link census",
              gpuDetails: {
                linkCensus: ww
              }
            }
          }
          const xw = 255 & dw;
          if (xw === pw || void 0 !== Uw[xw]) {
            const Kw = Bw(qw, xw),
              ow = xw === pw ? function(ww) {
                var dw;
                const xw = iw(ww),
                  Kw = {
                    twinsTrip: null !== (dw = aw(xw)) && void 0 !== dw ? dw : String(xw)
                  },
                  ow = sw.Bc[(ww >>> 12 & 15) - 1];
                return void 0 !== ow && (Kw.twinsCall = ow, Kw.twinsCallMs = String(ww >>> 16)), Kw
              }(dw) : void 0;
            return {
              words: ` ${Kw}`,
              instance: String(xw),
              group: String(ww),
              gpuDetails: {
                serialLinks: Kw,
                ...ow
              },
              countContext: ow
            }
          }
          const Kw = kw(ww, dw, uw),
            ow = kw(ww, dw, rw),
            Ow = null !== Kw ? `underwater twins ready ${Kw} ms after view` : null !== ow ? `underwater twins slowest step ${ow} ms` : Bw(qw, dw);
          return {
            words: ` ${Ow}`,
            instance: String(dw),
            group: String(ww),
            gpuDetails: {
              serialLinks: Ow
            }
          }
        }
        case Kw.I.RenderGlErrorAfterRestore: {
          const xw = Bw(Xw, 65535 & dw),
            sw = dw >>> 16,
            Kw = 65535 !== sw;
          return {
            words: ` ${xw}${Kw?` program ${(0,vw.e)(sw)}`:""}`,
            instance: String(dw),
            group: String(ww),
            gpuDetails: Kw ? {
              glError: xw,
              program: String(sw)
            } : {
              glError: xw
            }
          }
        }
        default:
          return null
      }
    }
    const wd = 2,
      dd = new Map;

    function xd(ww) {
      let {
        group: dw,
        instance: xw
      } = ww, sw = dd.get(dw);
      return void 0 === sw && (sw = [], dd.set(dw, sw)), !sw.includes(xw) && (sw.length >= wd || (sw.push(xw), !1))
    }

    function sd() {
      return dd.size > 0
    }

    function Kd() {
      dd.clear()
    }
  },
  42491: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Jw,
      g: () => jw
    });
    var sw = xw(6430),
      Kw = xw(6436),
      ow = xw(2536),
      vw = xw(17),
      Ow = xw(7312),
      Ww = xw(6362),
      Sw = xw(1005),
      Cw = xw(30),
      Hw = (xw(6402), xw(6415));
    const bw = "lowFullModelDraw";

    function mw() {
      const ww = (0, Sw.y)(),
        dw = null === ww ? void 0 : function(ww) {
          return "adreno_6" === ww ? (0, Hw.h)() ? .1 : 1 : "adreno_7" === ww ? .1 : void 0
        }(ww);
      return void 0 !== dw && function() {
        const ww = Cw.k.getItem(bw);
        if ("number" === typeof ww && ww >= 0 && ww < 1) return ww;
        const dw = Math.random();
        return Cw.k.setItem(bw, dw), dw
      }() >= dw
    }
    var Dw = xw(8527),
      Yw = xw(42496),
      tw = xw(42504),
      Mw = xw(11002);

    function nw(ww, dw) {
      const xw = tw.m[dw.policy];
      if (void 0 !== dw.builtIn) return ww.setShaderPackPreset((0, sw.e)(dw.builtIn, dw.plantless), xw);
      const Kw = (0, Mw.b)(dw.variants);
      return ww.setShaderPack(Kw.variantFlags, Kw.hooks, Kw.moduleCodes, (0, tw.H)(dw.layers), xw, dw.keepCircleShadows)
    }
    var Vw = xw(42510);
    const Iw = 0,
      Nw = 1,
      Pw = 2,
      yw = 3,
      Ew = 4,
      fw = "shaderPack:failedToCompile";
    class Jw extends Error {
      constructor(ww) {
        super(`the shader pack can't run in this game: ${ww}`), this.messageKey = ww, this.name = "ShaderPackJoinError"
      }
    }
    let pw = !1;
    const Tw = "strict";

    function Uw(ww) {
      var dw;
      return null !== (dw = ww.harnessPolicy) && void 0 !== dw ? dw : Tw
    }
    class iw {
      constructor(ww) {
        this.deps = ww, this.pagePack = void 0, this.loaded = null, this.policy = Tw, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = ww.load().catch((dw => (ww.warn("the shader pack could not load: the game draws without it", dw), {
          status: "none"
        }))).then((async ww => (this.loaded = ww, "active" === ww.status && (this.handOverToPreviews(ww.pack, Uw(ww)), this.policy = await this.homePolicy(ww), this.handOver()), ww)))
      }
      async join(ww) {
        this.leave();
        const dw = this.game,
          [xw, ow] = await Promise.all([this.pagePack, this.policyOf(ww)]);
        if (dw !== this.game || "none" === xw.status || pw) return null;
        const vw = "active" === xw.status ? (0, sw.s)(xw.pack, ow) : (0, Kw.m)(xw.variants, ow);
        if (vw && "active" === xw.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (vw) {
          const ww = this.cantRun(xw, ow);
          if (null !== ww) return ww
        } else if ("blocked" === xw.status || null === this.packCore()) return null;
        return this.policy = ow, this.handOver(), vw && this.refused ? fw : (this.joined = !0, this.offInThisGame = !vw, null)
      }
      async joinWithoutGame() {
        this.leave();
        const ww = await this.pagePack;
        if ("active" !== ww.status || pw) return;
        const dw = Uw(ww);
        dw !== this.policy && (this.policy = dw, this.handOver())
      }
      async replay(ww) {
        var dw;
        const xw = this.join(ww);
        this.replayGame = this.game;
        const sw = await xw;
        null === sw ? (await (null === (dw = this.deps.looks) || void 0 === dw ? void 0 : dw.ensure(this.joinedGlLook()).catch((ww => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", ww)
        }))), this.playable()) : this.deps.failInGame(sw, !1)
      }
      cantRun(ww, dw) {
        const {
          noWebGpu: xw
        } = this.deps, sw = this.packCore();
        if ("blocked" === ww.status) {
          return "shaderPack:failedUnchecked" === ww.messageKey && null === sw && xw.noAdapter ? xw.messageKey : ww.messageKey
        }
        return this.refused || this.failedPolicies.has(dw) ? fw : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !pw
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const ww = this.codeInJoinedGame();
        return null === ww ? null : (0, Vw.f)(ww, this.policy)
      }
      implInJoinedGame() {
        const ww = this.codeInJoinedGame();
        return null === ww ? null : (0, Vw.c)(ww)
      }
      codeInJoinedGame() {
        var ww;
        return this.runsInJoinedGame() && "active" === (null === (ww = this.loaded) || void 0 === ww ? void 0 : ww.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(fw);
          else {
            null !== this.couldntRun ? this.notify(Ow.d, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [ww, dw] of this.fallbackPolicies) dw.has(this.policy) && this.notifyFallback(ww)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(ww) {
        for (const {
            code: dw,
            detail: xw
          }
          of ww) {
          if (dw !== Dw.I.RenderShaderPackNotRun) continue;
          const ww = 255 & xw;
          if (null === this.deps.looks || ww === yw) switch (ww) {
            case Iw:
              this.refused = !0, this.failed();
              break;
            case Nw:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case Pw:
            case Ew: {
              const dw = ww === Ew ? "sky" : "model";
              let xw = this.fallbackPolicies.get(dw);
              xw || (xw = new Set, this.fallbackPolicies.set(dw, xw)), xw.add(this.policy), this.playing && this.notifyFallback(dw);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (pw) return;
        pw = !0, this.deps.droppedToClassic();
        const {
          looks: ww,
          core: dw,
          previews: xw
        } = this.deps, sw = () => {
          for (const ww of [dw, xw]) null !== ww && ww.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === ww) return void sw();
        (async () => {
          for (let xw = 1;; xw++) try {
            return void await ww.ensure("classic")
          } catch (dw) {
            if (3 === xw) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", dw);
            await (0, ow.e)(2e3)
          }
        })().finally(sw)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(fw) : this.failedWhileJoining = !0)
      }
      fail(ww) {
        const dw = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(ww, dw)
      }
      notifyFallback(ww) {
        this.notified.has(ww) || (this.notified.add(ww), this.notify(Ow.l[ww].notice))
      }
      notify(ww, dw) {
        const xw = this.game;
        this.deps.notify(ww, (() => xw === this.game && this.joined), dw)
      }
      packCore() {
        const ww = this.loaded;
        return null === this.deps.looks || "active" === (null === ww || void 0 === ww ? void 0 : ww.status) && void 0 !== ww.pack.builtIn ? this.deps.core : null
      }
      handOver() {
        var ww;
        const dw = this.packCore();
        null !== dw && "active" === (null === (ww = this.loaded) || void 0 === ww ? void 0 : ww.status) && (nw(dw, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(ww, dw) {
        const {
          previews: xw
        } = this.deps;
        null === xw || null !== this.deps.looks && void 0 === ww.builtIn || nw(xw, {
          ...ww,
          policy: dw
        })
      }
      homePolicy(ww) {
        const dw = this.deps.likelyGame();
        return null !== ww.harnessPolicy || null === dw ? Promise.resolve(Uw(ww)) : this.policyOf(dw)
      }
      policyOf(ww) {
        return this.deps.policyOf(ww).catch((ww => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", ww), Tw)))
      }
    }
    const aw = "wasmShaderPackNotice";
    let Aw = !1;

    function jw(ww, dw, Kw, ow, Sw) {
      let Cw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const Hw = "compatibility_mode" === (null === Sw || void 0 === Sw ? void 0 : Sw.reason),
        bw = Hw ? null : ww,
        Dw = Hw ? null : dw,
        tw = Promise.all([Promise.resolve().then((() => xw(6384))), Promise.resolve().then((() => xw(6419)))]).then((ww => {
          let [{
            noteShaderPackPresetRenderer: dw
          }, {
            noteShaderPackPresetV2Renderer: xw,
            presetV2RendererOf: sw
          }] = ww;
          dw((() => Promise.resolve(null !== bw && "webgpu" === (null === Sw || void 0 === Sw ? void 0 : Sw.backend)))), xw(sw(null !== bw, Sw))
        })).catch((ww => {
          ow("the shader pack preset test could not load", ww)
        }));
      return Aw || (Aw = !0, vw.m.subscribe(aw, (ww => {
        let {
          translationKey: dw,
          stillCurrent: xw,
          reasonKey: sw
        } = ww;
        xw() && vw.m.Mb("chat", (0, Ow.m)(dw, sw))
      }))), new iw({
        load: async () => (await tw, async function(ww, dw) {
          const {
            shaderPackPage: Kw,
            harnessShaderPackMode: ow
          } = await xw.e(166).then((() => xw(42738))), vw = await Kw.load();
          if ("active" !== vw.status) return vw;
          const {
            pack: Ow
          } = vw;
          if (void 0 !== Ow.builtIn) {
            if (null !== ww) {
              if (pw) return {
                status: "none"
              };
              try {
                await ww.ensure("low")
              } catch (Sw) {
                return dw("WebGL2's built-in Low look did not load: the page draws the default's", Sw), {
                  status: "none"
                }
              }
            }
            const xw = (0, sw.m)(Ow.builtIn) && (null !== ww || mw());
            return {
              status: "active",
              pack: {
                builtIn: Ow.builtIn,
                plantless: xw
              },
              harnessPolicy: ow()
            }
          }
          const {
            shaderPackTextures: Ww
          } = await xw.e(167).then((() => xw(11e3)));
          return {
            status: "active",
            pack: {
              variants: Ow.variants,
              layers: Ww().layers,
              keepCircleShadows: Ow.keepCircleShadows
            },
            harnessPolicy: ow()
          }
        }(Cw, ow)),
        policyOf: hw,
        likelyGame: Yw.h,
        core: bw,
        previews: Dw,
        noWebGpu: Kw,
        notify: (ww, dw, xw) => {
          const sw = {
            translationKey: ww,
            stillCurrent: dw,
            reasonKey: xw
          };
          vw.m.Mb(aw, sw, !0)
        },
        failInGame: (ww, dw) => {
          dw && Promise.all([xw.e(166), xw.e(328)]).then((() => xw(44609))).then((ww => {
            let {
              reportShaderPackFailedInGame: dw
            } = ww;
            dw()
          })).catch((ww => {
            ow("the shader pack's failure could not be reported", ww)
          })), vw.m.Mb(Ow.h, ww)
        },
        looks: Cw,
        droppedToClassic: () => {
          (0, Ww.g)(), Promise.all([xw.e(166), xw.e(328)]).then((() => xw(44609))).then((ww => {
            let {
              reportLowDroppedToClassic: dw
            } = ww;
            dw()
          })).catch((ww => {
            ow("the built-in Low's drop to the default look could not be reported", ww)
          }))
        },
        warn: ow
      })
    }
    async function hw(ww) {
      var dw;
      const [{
        shaderPackPage: sw,
        harnessShaderPackMode: Kw
      }, {
        getShaderPackPolicy: ow
      }] = await Promise.all([xw.e(166).then((() => xw(42738))), xw.e(329).then((() => xw(54757)))]);
      return await sw.load(), null !== (dw = Kw()) && void 0 !== dw ? dw : ow(ww)
    }
  },
  42408: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw,
      c: () => ow
    });
    var sw = xw(8524);
    const Kw = new Map([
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

    function ow(ww) {
      const dw = Kw.get(ww >>> sw.Td.STORE_SHIFT);
      return void 0 === dw ? "unnamed store full" : `${dw} full at ${ww&sw.Td.ROWS}`
    }

    function vw(ww) {
      return "store " + (ww >>> sw.Td.STORE_SHIFT)
    }
  },
  42541: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow,
      f: () => tw,
      g: () => Ww,
      k: () => Sw,
      m: () => Cw,
      q: () => bw
    });
    var sw = xw(42165),
      Kw = xw(42543);
    const ow = "atlas:",
      vw = 3e4;
    class Ow extends Error {
      constructor(ww, dw) {
        super(`fetching ${ww} answered HTTP ${dw}`), this.url = ww, this.status = dw, this.name = "TerrainTextureFetchError"
      }
    }

    function Ww(ww) {
      if (!ww.startsWith(ow)) return null;
      const dw = Number(ww.slice(ow.length));
      return Number.isInteger(dw) && dw >= 0 ? dw : null
    }
    async function Sw() {
      const ww = await xw.e(9).then((() => xw(40154)));
      return {
        atlasSheets: ww.blockAtlasUrls,
        texture: dw => {
          var xw, sw, ow;
          return null !== (xw = null !== (sw = null !== (ow = ww.animatedBlockTextures[dw]) && void 0 !== ow ? ow : ww.rotatedBlockTextures[dw]) && void 0 !== sw ? sw : Kw.d[dw]) && void 0 !== xw ? xw : null
        }
      }
    }
    async function Cw(ww) {
      const dw = new AbortController,
        xw = setTimeout((() => {
          dw.abort(new DOMException(`${ww} took over ${vw} ms`, "TimeoutError"))
        }), vw);
      let sw;
      try {
        const xw = await fetch(ww, {
          signal: dw.signal
        });
        if (!xw.ok) throw new Ow(ww, xw.status);
        sw = await xw.blob()
      } finally {
        clearTimeout(xw)
      }
      const Kw = await createImageBitmap(sw, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return bw(Kw)
      } finally {
        Kw.close()
      }
    }
    const Hw = 8192;

    function bw(ww) {
      const {
        width: dw,
        height: xw
      } = ww, Kw = Math.max(1, Math.min(xw, Hw)), ow = (0, sw.h)(dw, Kw, {
        willReadFrequently: !0
      });
      if (!ow) throw new Error("no 2D context to read the texture back");
      ow.globalCompositeOperation = "copy";
      const vw = new Uint8Array(dw * xw * 4);
      for (let sw = 0; sw < xw; sw += Kw) {
        const Ow = Math.min(Kw, xw - sw);
        ow.drawImage(ww, 0, sw, dw, Ow, 0, 0, dw, Ow), vw.set(ow.getImageData(0, 0, dw, Ow).data, sw * dw * 4)
      }
      return {
        width: dw,
        height: xw,
        pixels: vw
      }
    }
    async function mw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Cw;
      const sw = [],
        Kw = await Promise.all(ww.map((async ww => {
          var Kw, vw;
          const Ow = null !== (Kw = null === (vw = dw.decoded) || void 0 === vw ? void 0 : vw.call(dw, ww)) && void 0 !== Kw ? Kw : null,
            Sw = null === Ow ? function(ww, dw) {
              if (ww.startsWith(ow)) {
                var xw;
                const sw = Ww(ww);
                return null === sw ? null : null !== (xw = dw.atlasSheets[sw]) && void 0 !== xw ? xw : null
              }
              return dw.texture(ww)
            }(ww, dw) : null,
            Cw = null !== Ow && void 0 !== Ow ? Ow : null === Sw ? null : xw(Sw);
          if (null === Cw) return sw.push({
            name: ww,
            url: Sw,
            error: new Error(`no URL for terrain texture ${ww}`)
          }), null;
          try {
            const dw = await Cw;
            if (dw.pixels.byteLength !== dw.width * dw.height * 4) throw new Error(`decoded ${dw.pixels.byteLength} bytes for ${dw.width}x${dw.height} texels`);
            return {
              name: ww,
              texture: dw
            }
          } catch (Hw) {
            return sw.push({
              name: ww,
              url: Sw,
              error: Hw
            }), null
          }
        }))),
        vw = Kw.filter((ww => null !== ww)),
        Ow = new Uint32Array(2 * vw.length);
      vw.forEach(((ww, dw) => {
        let {
          texture: xw
        } = ww;
        Ow[2 * dw] = xw.width, Ow[2 * dw + 1] = xw.height
      }));
      return {
        handOver: {
          names: vw.map((ww => {
            let {
              name: dw
            } = ww;
            return dw
          })),
          textures: vw.map((ww => {
            let {
              texture: dw
            } = ww;
            return dw.pixels
          })),
          sizes: Ow
        },
        failures: sw
      }
    }
    const Dw = [2e3, 1e4, 3e4, 6e4, 12e4];

    function Yw() {}
    class tw {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dw,
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = ww, this.retryMs = dw, this.keepBelow = xw, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sw,
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const sw = ++this.started,
          Kw = {
            decode: xw.decode,
            wholeAtlas: xw.wholeAtlas
          };
        return this.loadAndHandOver(dw, Kw, ww, (() => {
          var ww;
          return sw < this.landed || !1 === (null === (ww = xw.wanted) || void 0 === ww ? void 0 : ww.call(xw))
        }), {
          onTaken: (ww, xw) => {
            this.landed = sw, this.current = {
              mine: sw,
              sources: dw,
              load: Kw,
              Vb: ww,
              failed: xw
            }
          }
        })
      }
      restore(ww) {
        var dw;
        const xw = this.current;
        if (null === xw) return Promise.resolve(null);
        if ((null === (dw = this.restoring) || void 0 === dw ? void 0 : dw.mine) === xw.mine) return this.restoring.done;
        const sw = {
          mine: xw.mine,
          done: this.restoreLanded(xw, ww).finally((() => {
            this.restoring === sw && (this.restoring = null)
          }))
        };
        return this.restoring = sw, sw.done
      }
      async restoreLanded(ww, dw) {
        const xw = () => this.landed !== ww.mine,
          {
            Vb: sw
          } = ww;
        if (null !== sw) return this.stopped() ? null : this.core.setTerrainTextures(sw.names, sw.textures, sw.sizes);
        let Kw = dw;
        for (let ow = 0;; ow++) {
          const dw = this.retryMs.at(ow),
            sw = {
              allOrNothingExcept: void 0 === dw ? void 0 : ww.failed
            },
            vw = await this.loadAndHandOver(ww.sources, ww.load, Kw, xw, sw);
          if (!1 !== vw || void 0 === dw || this.stopped()) return vw;
          if (Kw = Yw, await new Promise((ww => {
              setTimeout(ww, dw)
            })), xw()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(ww, dw, xw, sw) {
        let Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const ow = this.core.terrainTextureNames();
        var vw;
        if (0 === ow.length) return null === (vw = Kw.onTaken) || void 0 === vw || vw.call(Kw, null, new Set), !0;
        let Ow, Sw;
        try {
          Ow = await ww(), Sw = await mw(ow, Ow, dw.decode)
        } catch (tw) {
          return sw() ? null : (xw({
            name: null,
            url: null,
            error: tw
          }), !1)
        }
        if (sw() || this.stopped()) return null;
        for (const Ww of Sw.failures) xw(Ww);
        const Cw = Kw.allOrNothingExcept;
        if (void 0 !== Cw && Sw.failures.some((ww => {
            let {
              name: dw
            } = ww;
            return null === dw || !Cw.has(dw)
          })) || !0 === dw.wholeAtlas && Sw.failures.some((ww => {
            let {
              name: dw
            } = ww;
            return null === dw || null !== Ww(dw)
          }))) return !1;
        const {
          handOver: Hw
        } = Sw, bw = function(ww) {
          return ww.textures.reduce(((ww, dw) => ww + dw.byteLength), 0)
        }(Hw) < this.keepBelow, Dw = this.core.setTerrainTextures(Hw.names, Hw.textures, Hw.sizes, bw ? void 0 : () => {
          !async function(ww, dw) {
            await dw;
            for (const {
                buffer: sw
              }
              of ww) {
              const ww = sw;
              var xw;
              if (!ww.detached) null === (xw = ww.transfer) || void 0 === xw || xw.call(ww, 0)
            }
          }(Hw.textures, Ow.heldUntil)
        });
        if (Dw) {
          var Yw;
          const ww = new Set(Sw.failures.flatMap((ww => {
            let {
              name: dw
            } = ww;
            return null === dw ? [] : [dw]
          })));
          null === (Yw = Kw.onTaken) || void 0 === Yw || Yw.call(Kw, bw ? Hw : null, ww)
        }
        return Dw
      }
    }
  },
  42558: (ww, dw, xw) => {
    function sw(ww) {
      return "fetch" === ww || "timeout" === ww || "integrity" === ww ? "download" : "browser"
    }
    xw.d(dw, {
      e: () => Kw,
      f: () => bw,
      h: () => mw,
      l: () => Yw,
      p: () => Hw,
      s: () => Cw,
      v: () => Dw,
      x: () => sw,
      y: () => Sw
    });
    const Kw = "https://discord.gg/playbloxd",
      ow = {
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
      vw = {
        first: "wasmUnsupported:graphicsLostHelpApp",
        still: "wasmUnsupported:stillBlockedHelpApp"
      },
      Ow = {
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
          iphone: ow.iphone,
          chromebook: ow.chromebook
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

    function Ww(ww, dw, xw) {
      return "noContext" === ww || "openBrowser" === dw ? ow[dw] : "app" === dw ? vw : Ow[xw]["iphone" === dw || "chromebook" === dw ? dw : "closeBrowser"]
    }

    function Sw(ww, dw) {
      const xw = "app" === dw;
      return "download" === ww ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === ww || "noContext" === ww || "graphicsLost" === ww ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${ww}Title`,
        help: "memory" === ww ? "wasmUnsupported:memory" + (xw ? "HelpApp" : "Help") : Ww(ww, dw, "last").first,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back",
        ..."memory" !== ww && {
          noGraphics: ww
        }
      } : {
        icon: "face-dizzy",
        title: xw ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: xw ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === ww ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Cw(ww, dw) {
      return {
        ...Sw(ww, dw),
        help: Ww(ww, dw, "last").still
      }
    }

    function Hw(ww, dw, xw) {
      let {
        stillNone: sw,
        keepsTrying: Kw,
        framed: ow
      } = xw;
      const vw = Ww(ww, dw, ow ? "framed" : "waiting"),
        Ow = {
          ...Sw(ww, dw),
          help: sw ? vw.still : vw.first
        };
      return Kw ? {
        ...Ow,
        note: "wasmUnsupported:keepsTrying"
      } : Ow
    }

    function bw(ww, dw) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: dw ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: ww.code
        },
        discordLink: dw,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function mw(ww, dw, xw) {
      const sw = dw ? "wasmScreens:glOpenLostHelpApp" : xw ? "wasmScreens:glOpenLostHelp" : "wasmScreens:glOpenLostHelpNoDiscord";
      return {
        ...bw(ww, xw),
        help: sw
      }
    }

    function Dw() {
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

    function Yw(ww, dw, xw) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: xw ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: ww.reason
        },
        discordLink: null === ww.name,
        confirm: dw ? "general:reconnect" : ww.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  42400: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ww,
      i: () => Sw
    });
    var sw = xw(106),
      Kw = xw(7494);
    const ow = "webgpuPipeline";

    function vw(ww) {
      return ww.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let Ow = null;

    function Ww() {
      if (null === Ow) try {
        ww = (0, sw.getBrowserName)(), dw = (0, sw.getBrowserVersion)(), xw = (0, sw.getOperatingSystem)(), Kw = (0, sw.getOperatingSystemVersion)(), Ow = `${ww.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===dw?"unknown":vw(dw)}-${xw}${void 0===Kw?"":`_${vw(Kw)}`}`
      } catch (ow) {
        console.warn("The user agent couldn't be read for its browser code", ow), Ow = "unknown"
      }
      var ww, dw, xw, Kw;
      return Ow
    }

    function Sw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const dw = `WGPU-${Ww()}`,
        sw = (ww, sw) => {
          const {
            reason: vw,
            message: Ow
          } = sw, Ww = String(Ow);
          if ((0, Kw.s)(vw, Ww)) return;
          const Sw = {
            pipeline: null !== ww && void 0 !== ww ? ww : "",
            reason: String(vw),
            browserMessage: Ww
          };
          Promise.resolve().then((() => xw(42380))).then((ww => {
            let {
              reportCrash: xw
            } = ww;
            xw({
              kind: "coreError",
              code: dw,
              site: ow,
              fatal: !1,
              message: `${Sw.pipeline} ${Sw.reason}: ${Sw.browserMessage}`,
              details: Sw,
              error: sw
            })
          })).catch((ww => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", ww)
          }))
        },
        vw = ww.createRenderPipelineAsync;
      ww.createRenderPipelineAsync = function(ww) {
        return vw.call(this, ww).catch((dw => {
          throw sw(ww.label, dw), dw
        }))
      };
      const Ow = ww.createComputePipelineAsync;
      ww.createComputePipelineAsync = function(ww) {
        return Ow.call(this, ww).catch((dw => {
          throw sw(ww.label, dw), dw
        }))
      }
    }
  },
  8669: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => ow,
      E: () => Ow,
      H: () => Sw,
      b: () => vw,
      f: () => Kw,
      j: () => Hw,
      l: () => bw,
      m: () => tw,
      q: () => Ww,
      r: () => sw,
      t: () => mw,
      x: () => Dw,
      z: () => Yw
    });
    const sw = ["public", "unlisted", "private"],
      Kw = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      ow = 20,
      vw = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      Ow = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Ww = ["default", "customSchematic"],
      Sw = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Cw = ["survival", "peaceful", "creative"],
      Hw = ["default", "flat", "twoDimensions", "skyGrid"],
      bw = ["dayNight", "fallDamage", "survivalGuns"],
      mw = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function Dw(ww) {
      return Cw.includes(ww)
    }

    function Yw(ww) {
      return Hw.includes(ww)
    }
    const tw = ["global", "perLobby", "none"]
  },
  11002: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Tw,
      f: () => Uw,
      j: () => fw,
      l: () => Ew
    });
    var sw = xw(6436);
    const Kw = 8,
      ow = 3,
      vw = 1,
      Ow = 2,
      Ww = 4,
      Sw = 8,
      Cw = 16,
      Hw = 32,
      bw = 64,
      mw = 128,
      Dw = 256,
      Yw = 512,
      tw = 1024,
      Mw = 2048,
      nw = 4096,
      Vw = 16384,
      Iw = 32768,
      Nw = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", sw.k, sw.i];

    function Pw(ww) {
      if (!ww) return 0;
      const dw = Nw.indexOf(ww);
      if (dw <= 0) throw new Error(`"${ww}" is not a shader pack hook function`);
      return dw
    }

    function yw(ww) {
      if (0 === ww) return null;
      const dw = Nw[ww];
      if (void 0 === dw) throw new Error(`${ww} is not a shader pack hook function id`);
      return dw
    }

    function Ew(ww) {
      const dw = sw.d.length;
      return {
        strict: ww >= dw,
        program: sw.d[ww % dw]
      }
    }

    function fw(ww) {
      return Number(ww.strict) * sw.d.length + sw.d.indexOf(ww.program)
    }

    function Jw(ww) {
      return "" === ww ? [] : ww.split(" ")
    }

    function pw(ww) {
      if (null === ww) return 0;
      if (ww === sw.k) return Dw;
      if (ww === sw.i) return Yw;
      throw new Error(`"${ww}" is not what bloxdSky calls`)
    }

    function Tw(ww) {
      const dw = {
        variantFlags: new Uint16Array(Kw),
        hooks: new Uint8Array(Kw * ow),
        moduleCodes: Array(Kw).fill(""),
        reads: Array(2 * Kw).fill("")
      };
      for (const xw of ww) {
        const ww = fw(xw.key),
          sw = (ww, dw) => null === xw.hooks.surface || xw.reads.fragment.includes(ww) ? 0 : dw;
        dw.variantFlags[ww] = (xw.sceneDepth ? vw : 0) | (xw.movesVertices ? Ow : 0) | (xw.sunShadow ? Ww : 0) | (xw.airShadow ? Sw : 0) | (xw.discards ? Cw : 0) | sw("localPosition", Hw) | sw("enchantSpeed", bw) | sw("enchantTier", mw) | pw(xw.sky) | (xw.noise ? tw : 0) | (xw.stars ? Mw : 0) | (xw.fogsLast ? nw : 0) | (xw.texel ? Vw : 0) | (xw.skyCells ? Iw : 0), dw.hooks[ww * ow] = Pw(xw.hooks.vertex), dw.hooks[ww * ow + 1] = Pw(xw.hooks.surface), dw.hooks[ww * ow + 2] = Pw(xw.hooks.light), dw.moduleCodes[ww] = xw.moduleCode, dw.reads[2 * ww] = xw.reads.vertex.join(" "), dw.reads[2 * ww + 1] = xw.reads.fragment.join(" ")
      }
      if (ww.some((ww => void 0 !== ww.retryModuleCode))) {
        const xw = Array(Kw).fill("");
        for (const dw of ww) xw[fw(dw.key)] = dw.retryModuleCode ?? "";
        dw.moduleCodes.push(...xw)
      }
      return dw
    }

    function Uw(ww) {
      const {
        hooks: dw,
        moduleCodes: xw,
        reads: Hw
      } = ww;
      return Array.from(ww.variantFlags, ((ww, bw) => {
        const mw = bw * ow,
          Nw = xw[Kw + bw];
        return {
          key: Ew(bw),
          hooks: {
            vertex: yw(dw[mw]),
            surface: yw(dw[mw + 1]),
            light: yw(dw[mw + 2])
          },
          moduleCode: xw[bw],
          sceneDepth: 0 !== (ww & vw),
          sunShadow: 0 !== (ww & Ww),
          airShadow: 0 !== (ww & Sw),
          movesVertices: 0 !== (ww & Ow),
          discards: 0 !== (ww & Cw),
          sky: 0 !== (ww & Dw) ? sw.k : 0 !== (ww & Yw) ? sw.i : null,
          noise: 0 !== (ww & tw),
          stars: 0 !== (ww & Mw),
          fogsLast: 0 !== (ww & nw),
          texel: 0 !== (ww & Vw),
          skyCells: 0 !== (ww & Iw),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(xw[bw]),
          reads: {
            vertex: Jw(Hw[2 * bw]),
            fragment: Jw(Hw[2 * bw + 1])
          },
          ...Nw ? {
            retryModuleCode: Nw
          } : {}
        }
      }))
    }
  },
  42504: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => Ww,
      F: () => vw,
      H: () => Vw,
      J: () => tw,
      K: () => Mw,
      M: () => nw,
      d: () => Kw,
      f: () => sw,
      g: () => Yw,
      k: () => mw,
      m: () => Iw,
      p: () => Cw,
      q: () => Hw,
      s: () => ow,
      v: () => Sw,
      x: () => Ow
    });
    const sw = 3,
      Kw = 0,
      ow = 1,
      vw = 2,
      Ow = {
        uniform: 3,
        oD: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Ww = 10,
      Sw = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Cw = {
        texture: 14,
        sampler: 15
      },
      Hw = 256,
      bw = "BloxdPackInputs",
      mw = "bloxdPackInputs",
      Dw = [{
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
      Yw = 80;

    function tw() {
      const ww = Dw.map((ww => {
          let {
            name: dw,
            type: xw
          } = ww;
          return `    ${dw}: ${xw},\n`
        })).join(""),
        dw = `@group(${sw})`,
        xw = Cw;
      return `struct ${bw} {\n${ww}}\n${dw} @binding(${Kw}) var<uniform> ${mw}: ${bw};\n${dw} @binding(${xw.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${dw} @binding(${xw.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function Mw() {
      const ww = new Uint8Array(Hw * Hw * 4);
      for (let dw = 0; dw < ww.length; dw++) {
        let xw = dw ^ dw >>> 16;
        xw = Math.imul(xw, 2146121005), xw ^= xw >>> 15, xw = Math.imul(xw, 2221713035), ww[dw] = (xw ^ xw >>> 16) >>> 24
      }
      return ww
    }

    function nw(ww, dw) {
      const xw = new DataView(ww, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Yw),
        [sw, Kw, ow, vw, Ow, Ww] = Dw;
      xw.setFloat32(sw.offset, dw.seconds, !0), xw.setUint32(Kw.offset, dw.lit ? 1 : 0, !0);
      for (let Sw = 0; Sw < 3; Sw++) xw.setInt32(ow.offset + 4 * Sw, dw.renderOffset[Sw], !0), xw.setFloat32(vw.offset + 4 * Sw, dw.sunDirection[Sw], !0), xw.setFloat32(Ow.offset + 4 * Sw, dw.eyePosition[Sw], !0), xw.setFloat32(Ww.offset + 4 * Sw, dw.shadowDirection[Sw], !0)
    }

    function Vw(ww) {
      const dw = new Uint32Array(Math.max(1, ww.length));
      return ww.forEach(((ww, xw) => {
        let {
          id: sw,
          rotation: Kw
        } = ww;
        dw[xw] = 65535 & sw | (3 & Kw) << 16
      })), dw
    }
    const Iw = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  42560: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw,
      d: () => ow,
      h: () => Ww,
      i: () => vw,
      k: () => Kw
    });
    const sw = /^alloc_failed (\d+) bytes$/;

    function Kw(ww, dw) {
      return ow(ww, dw) ? `trap=alloc_failed ${dw} bytes` : `trap=${ww}`
    }

    function ow(ww, dw) {
      return "unreachable" === ww && dw > 0
    }

    function vw(ww, dw, xw) {
      const sw = function(ww) {
        return ww instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ww.message) ? "unreachable" : /out of bounds/i.test(ww.message) ? "out_of_bounds" : "runtime_error" : (ww instanceof RangeError || ww instanceof Error && "InternalError" === ww.name) && /call stack|recursion/i.test(ww.message) ? "stack_overflow" : "js_error"
      }(ww);
      if ("unreachable" !== sw) return {
        kind: sw,
        panic: null,
        refusedBytes: 0
      };
      const Kw = dw(),
        ow = xw();
      return {
        kind: sw,
        panic: ow > 0 ? null : Kw,
        refusedBytes: ow
      }
    }
    const Ow = 300;

    function Ww(ww) {
      return ww.replace(/\s*\n\s*/g, " / ").slice(0, Ow)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);