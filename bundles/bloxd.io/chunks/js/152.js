export const id = 152;
export const ids = [150, 152];
export const modules = {
  13696: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      e: () => Zh,
      i: () => Oh,
      j: () => nh,
      m: () => oh,
      o: () => Th,
      p: () => Wh
    });
    var xh = Bh(889),
      Vh = Bh(8533);

    function kh(hh) {
      return Oh(hh) === xh.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function Oh(hh) {
      return "object" === typeof hh && null !== hh ? hh.code : void 0
    }
    const vh = new Set([xh.e.failedConnectionArgs.code, xh.e.failedConnectionArgs2.code, xh.e.failedConnectionArgs4.code, xh.e.failedConnectionArgs5.code]);

    function Zh(hh) {
      return "refused" === (null === hh || void 0 === hh ? void 0 : hh.at) && vh.has(hh.code)
    }
    let Rh = 0;

    function nh() {
      return Rh++, 1 === Rh ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function oh(hh) {
      var bh;
      return null !== (bh = Object.keys(Vh.b).find((bh => Vh.b[bh] === hh))) && void 0 !== bh ? bh : null
    }

    function Wh(hh) {
      return "notWhitelisted" === hh ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Th = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  42327: (hh, bh, Bh) => {
    function xh(hh) {
      return String(hh).replace(/\d/g, (hh => String.fromCharCode(97 + Number(hh))))
    }
    Bh.d(bh, {
      b: () => xh
    })
  },
  42383: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => kh,
      f: () => Oh
    });
    var xh = Bh(42379);
    const Vh = ["boot", "core_ready", "joined"];
    class kh {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = hh, this.frames = bh, this.onOver = Bh, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = hh, this.step = Bh, this.stepAtMs = hh, bh || this.show(hh), !0)
      }
      reach(hh, bh) {
        !this.open || Vh.indexOf(hh) <= Vh.indexOf(this.step) || (this.step = hh, this.stepAtMs = bh, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(bh - this.visibleFromMs, 0), this.visibleFromMs = bh, this.gap.restart(bh)))
      }
      pageShown(hh) {
        this.open && null === this.visibleFromMs && this.show(hh)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(hh, bh) {
        var Bh, xh, Vh, kh;
        const Oh = this.startMs;
        if (null === Oh || this.over) return null;
        const vh = null === this.visibleFromMs ? 0 : Math.max(bh - this.visibleFromMs, 0);
        if (this.visibleMs + vh < 2e3) return "hidden" !== hh ? this.done() : null !== this.visibleFromMs && (this.hide(bh), this.hides++), null;
        const Zh = null === this.visibleFromMs ? null : this.gap.seen(bh),
          Rh = {
            end: hh,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + vh,
            visibleMs: this.visibleMs + vh,
            waitedMs: Math.max(bh - Oh, 0),
            stepWaitedMs: Math.max(bh - this.stepAtMs, 0),
            hides: this.hides,
            page: null === Zh ? "" : this.gap.words(!1, bh),
            seenMs: null !== (Bh = null === Zh || void 0 === Zh ? void 0 : Zh.spanMs) && void 0 !== Bh ? Bh : 0,
            rafs: null !== (xh = null === Zh || void 0 === Zh ? void 0 : Zh.rafs) && void 0 !== xh ? xh : 0,
            timers: null !== (Vh = null === Zh || void 0 === Zh ? void 0 : Zh.timers) && void 0 !== Vh ? Vh : 0,
            timerGapMs: null !== (kh = null === Zh || void 0 === Zh ? void 0 : Zh.longestGapMs) && void 0 !== kh ? kh : 0
          };
        return this.done(), Rh
      }
      show(hh) {
        this.visibleFromMs = hh, this.gap.restart(hh), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(hh) {
        if (null === this.visibleFromMs) return;
        const bh = Math.max(hh - this.visibleFromMs, 0);
        this.visibleMs += bh, this.stepVisibleMs += bh, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function Oh(hh, bh) {
      const Bh = [
        ["", `boot unshown, ${hh.step}, ended ${hh.end}`], ...bh.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...bh.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === bh.videoAd ? [] : [
          [", ", `ad:${bh.videoAd}`]
        ],
        [", ", `step visible ${(0,xh.p)(hh.stepVisibleMs)}`],
        [", ", `visible ${(0,xh.p)(hh.visibleMs)}`], ...hh.page.split(" ").filter((hh => "" !== hh)).map(((hh, bh) => [0 === bh ? ", " : " ", hh])), [", ", `waited ${(0,xh.p)(hh.waitedMs)}`], ...hh.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, xh.k)(Bh)
    }
  },
  42407: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      g: () => Rh,
      j: () => vh,
      l: () => kh
    });
    var xh = Bh(889),
      Vh = Bh(4088);

    function kh(hh) {
      const bh = hh.endsWith(xh.o);
      return {
        text: (bh ? hh.slice(0, -xh.o.length) : hh) || null,
        dropsCache: bh
      }
    }
    const Oh = "Either your internet isn't working or this is a bug.";

    function vh(hh, bh) {
      const Bh = Rh(hh);
      return null !== Bh.name && "" === xh.e[Bh.name].text && null !== bh ? bh : Bh.reason
    }
    const Zh = "You were removed from the game.";

    function Rh(hh) {
      var bh;
      let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const kh = null !== (bh = Object.keys(xh.e).find((bh => xh.e[bh].code === hh))) && void 0 !== bh ? bh : null;
      if (null === kh) return {
        code: hh,
        name: kh,
        reason: null !== Bh && void 0 !== Bh ? Bh : `${Oh}\nCode: ${hh}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: vh,
        canReconnect: Rh = !1
      } = xh.e[kh], nh = hh === xh.e.outdatedVersion.code || hh === xh.e.loadRecaptchaError.code;
      return {
        code: hh,
        name: kh,
        reason: "" !== vh ? vh : null !== Bh && void 0 !== Bh ? Bh : hh === xh.e.gameOrPluginKick.code ? Zh : `Code: ${hh}`,
        canReconnect: Rh,
        automaticallyReconnect: (0, Vh.t)(hh),
        requiresRefresh: nh
      }
    }
  },
  42461: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xh
    });
    const xh = {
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
  42306: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Hh,
      h: () => th,
      i: () => Wh,
      m: () => oh
    });
    const xh = 2e3,
      Vh = "unavailable";
    let kh = () => Promise.resolve().then((() => Bh(2428))),
      Oh = null,
      vh = null,
      Zh = Rh();

    function Rh() {
      let hh = () => {};
      return {
        promise: new Promise((bh => {
          hh = () => {
            bh(null)
          }
        })),
        resolve: hh
      }
    }

    function nh() {
      if (null === Oh) {
        const hh = kh();
        Oh = hh, hh.then((bh => {
          Oh === hh && (vh = bh)
        }), (() => {
          Oh === hh && (Oh = null)
        }))
      }
      return Oh
    }

    function oh() {
      nh().catch((() => {}))
    }

    function Wh() {
      Zh.resolve()
    }

    function Th(hh, bh, Bh, xh) {
      if (null === hh) return {
        errorKind: bh,
        fingerprint: Vh,
        dedupe: `${bh}|${xh}`
      };
      const {
        fingerprint: kh
      } = hh.clientErrorKey(bh, Bh, xh);
      return {
        errorKind: bh,
        fingerprint: kh,
        dedupe: kh
      }
    }

    function Hh(hh, bh, Bh, xh) {
      return null === vh ? xh ? (oh(), Th(null, hh, bh, Bh)) : null : Th(vh, hh, bh, Bh)
    }
    async function th(hh, bh, Bh) {
      let Vh;
      const kh = new Promise((hh => {
        Vh = setTimeout((() => {
          hh(null)
        }), xh)
      }));
      try {
        return Th(await Promise.race([nh(), kh, Zh.promise]), hh, bh, Bh)
      } catch {
        return Th(null, hh, bh, Bh)
      } finally {
        clearTimeout(Vh)
      }
    }
  },
  42302: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      BUILT_IN_ANIMATIONS_SITE: () => ab,
      CAMERA_DIRECTOR_SITE: () => zb,
      CORE_ERRORS_SITE: () => Cb,
      EVENT_OVERFLOW_SITE: () => Sb,
      FIRST_VIEW_SITE: () => Fb,
      GraphicsLostError: () => uB,
      HIDDEN_KILL_RETRY_WORDS: () => BV,
      HIDDEN_RESTORE_FALLBACK_WORDS: () => bV,
      JOIN_SITE: () => Yb,
      LEAVE_SITE: () => Qb,
      MAIN_THREAD_SITE: () => sb,
      MODEL_FEED_SITE: () => Lb,
      MODEL_POOL_SITE: () => pb,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => eb,
      NON_FATAL_REPORTS_PER_SESSION: () => oB,
      PIXEL_N_CHANGE_MEASUREMENT: () => ex,
      PREVIEW_ANIMATIONS_SITE: () => Jb,
      QUALITY_STEPS_SITE: () => cb,
      RENDER_RELOAD_SITE: () => Ib,
      REQUEST_DEVICE_SITE: () => qb,
      TEXTURE_NAMES_SITE: () => db,
      TEXTURE_PACK_FEED_SITE: () => Nb,
      TEXTURE_PACK_SWAP_SITE: () => gb,
      TurnstilePageError: () => Hx,
      WASM_LOAD_SITE: () => ib,
      countGlOpenBack: () => Rx,
      countRenderLost: () => OV,
      crashError: () => KB,
      crashReportsSettled: () => FB,
      deviceLossFields: () => eB,
      deviceLossWords: () => hV,
      flushCrashReports: () => NB,
      joinFailureCode: () => tx,
      loadRecoveryCode: () => Vx,
      lokiTransport: () => Pb,
      modelFailureCode: () => Cx,
      noteGlOpenFailure: () => Zx,
      readTrap: () => PB,
      renderLoss: () => kV,
      renderReloadMessage: () => xV,
      reportBootUnshown: () => Dx,
      reportCameraDirectorFault: () => Ux,
      reportCoreErrors: () => zB,
      reportCrash: () => mB,
      reportDataLoadFailure: () => WV,
      reportDisconnect: () => wx,
      reportDroppedRequiredLimits: () => Ox,
      reportEventOverflow: () => Ix,
      reportFirstViewNoTerrain: () => zx,
      reportFirstViewUnshown: () => cx,
      reportGlOpenReload: () => vx,
      reportLightFault: () => gx,
      reportLoadRecovery: () => kx,
      reportLoadReload: () => Wx,
      reportMainStall: () => jx,
      reportMemoryShed: () => sx,
      reportModelFailure: () => ix,
      reportModelPoolFailure: () => Yx,
      reportModelsModuleRetry: () => Qx,
      reportNoBackendRetry: () => Bx,
      reportNoGraphicsScreen: () => YB,
      reportPageJoinFailure: () => Xx,
      reportPixelNChange: () => Gx,
      reportQualityStepsThrew: () => yx,
      reportReconnectGaveUp: () => lx,
      reportRenderRecovery: () => iB,
      reportRenderReload: () => RV,
      reportReplayFault: () => rx,
      reportStaleBuildReload: () => HV,
      reportStoppedCore: () => UB,
      reportTerrainTextureFailure: () => nV,
      reportTexturePackFeedLoadFailure: () => px,
      reportTexturePackKeptOut: () => dx,
      reportUnstreamedCoreLoad: () => Tx,
      reportUnusedSeat: () => mx,
      reportWorkerLost: () => Jx,
      reportWorkerStartTimeout: () => Px,
      reportWorldgenGaveUp: () => Fx,
      reportWorldgenLoadFailure: () => Lx,
      reportWorldgenWorkerLost: () => Sx,
      reportWorldgenWorkerTrapped: () => Nx,
      resetCrashReports: () => sB,
      sendOffGameLoss: () => pB,
      setCrashAdPreload: () => xB,
      setCrashBackend: () => BB,
      setCrashCoreRecycles: () => VB,
      setCrashScreen: () => Eb,
      setCrashTransport: () => Ab,
      showCrash: () => rB,
      showJoinFailure: () => fx,
      showUnsupported: () => hx,
      unknownSkyWords: () => qB,
      unsupportedCrashScreen: () => bx,
      warmCrashCounts: () => lB
    });
    var xh = Bh(128),
      Vh = Bh(101),
      kh = Bh(1748),
      Oh = Bh(1594),
      vh = Bh(1600),
      Zh = Bh(2450),
      Rh = Bh(933),
      nh = Bh(7453),
      oh = Bh(2442),
      Wh = Bh(7205),
      Th = Bh(42306),
      Hh = Bh(1204);
    const th = "wasm client fatal panic",
      fh = 120,
      Xh = 160,
      Kh = new RegExp(`^(?:${["called `Option::unwrap\\(\\)` on a `None` value","index out of bounds: the len is \\d+ but the index is \\d+","range (?:start|end) index \\d+ out of range for slice of length \\d+","slice index starts at \\d+ but ends at \\d+","attempt to (?:add|subtract|multiply|divide|negate|shift left|shift right|calculate the remainder)[a-z ]*","(?:RefCell )?already (?:mutably )?borrowed","internal error: entered unreachable code","not (?:yet )?implemented","capacity overflow","explicit panic"].join("|")})`),
      mh = /^(called `Result::unwrap\(\)` on an `Err` value|a WebGPU call failed): JsValue\((.*)/,
      wh = /^\w{1,40}: (?:GPU\w+\.\w+: [A-Za-z ]+|Failed to execute '\w+' on 'GPU\w+')/,
      lh = /^TypeError: (?:(?:null|undefined) is not an object \(evaluating '[\w$.()[\], ]{1,80}'\)|Cannot read properties of (?:null|undefined) \(reading '\w{1,40}'\))/;

    function Ch(hh) {
      var bh, Bh, xh, Vh, kh, Oh;
      const [, vh, Zh] = null !== (bh = mh.exec(hh)) && void 0 !== bh ? bh : [];
      var Rh;
      if (void 0 === Zh) return null === (Rh = Kh.exec(hh)) || void 0 === Rh ? void 0 : Rh[0];
      const nh = "a WebGPU call failed" === vh ? null === (Bh = /^\w{1,40}(?=:)/.exec(Zh)) || void 0 === Bh ? void 0 : Bh[0] : void 0;
      return null !== (xh = null !== (Vh = null === (kh = wh.exec(Zh)) || void 0 === kh ? void 0 : kh[0]) && void 0 !== Vh ? Vh : null === (Oh = lh.exec(Zh)) || void 0 === Oh ? void 0 : Oh[0]) && void 0 !== xh ? xh : nh && `${nh}: withheld`
    }

    function ih(hh) {
      var bh, Bh;
      const [, xh, Vh] = null !== (bh = /^panicked at (\S+?:\d+:\d+):?\s*(.*)/.exec(hh)) && void 0 !== bh ? bh : [];
      return void 0 === xh || void 0 === Vh ? {
        at: "unknown",
        words: "withheld"
      } : {
        at: xh.slice(-fh),
        words: (null !== (Bh = Ch(Vh)) && void 0 !== Bh ? Bh : "withheld").slice(0, Xh)
      }
    }
    let Yh = !1;
    var Qh = Bh(8389),
      Lh = Bh(42313),
      ph = Bh(42327),
      dh = Bh(42335),
      Ih = Bh(4088);
    var Jh = Bh(7361),
      Sh = Bh(810),
      ah = Bh(87),
      Nh = Bh(777),
      gh = Bh(4095),
      Fh = Bh(10149),
      sh = Bh(1093),
      qh = Bh(1189),
      zh = Bh(42337),
      ch = Bh(42379),
      Dh = Bh(42383),
      jh = Bh(6785),
      eh = Bh(42390),
      Gh = Bh(42394),
      yh = Bh(8393);
    const Ph = new Map([
        [yh.B.SetCamDir, "set_cam_dir"],
        [yh.B.SetCameraZoom, "set_camera_zoom"],
        [yh.B.PlayerZoom, "player_zoom_option"],
        [yh.B.ForcedDirection, "forced_camera_direction_option"],
        [448, "third_person_for"],
        [yh.B.ScriptedPose, "scripted_pose"],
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
      rh = new Map([
        [yh.D.Length, "length"],
        [yh.D.NotFinite, "not_finite"],
        [yh.D.ZeroDirection, "zero_direction"],
        [yh.D.OutOfRange, "out_of_range"],
        [yh.D.UnknownKind, "unknown_kind"]
      ]);

    function Uh(hh, bh) {
      var Bh, xh;
      if (hh !== Qh.X.CameraCmdBad) return;
      const Vh = 65535 & bh,
        kh = bh >>> 16;
      return {
        lastErrorDetail: `${null!==(Bh=Ph.get(Vh))&&void 0!==Bh?Bh:`cmd_${Vh}`}:${null!==(xh=rh.get(kh))&&void 0!==xh?xh:`kind_${kh}`}`
      }
    }
    var Ah = Bh(42398),
      Mh = Bh(42402),
      Eh = Bh(42285),
      uh = Bh(4033),
      hb = Bh(4039),
      bb = Bh(42435);
    const Bb = 99999,
      xb = 999999,
      Vb = 9999999,
      kb = 999999999;

    function Ob(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bb;
      return null === hh || void 0 === hh ? "none" : String(Math.min(bh, Math.max(0, Math.round(hh))))
    }
    var vb = Bh(42381),
      Zb = Bh(42454),
      Rb = Bh(42467);
    const nb = 250,
      ob = 16;

    function Wb(hh, bh) {
      const Bh = performance.now(),
        xh = (hh, bh) => performance.now() - Bh < nb ? function(hh, bh) {
          let Bh = null;
          try {
            const xh = document.createElement("canvas");
            if (xh.width = ob, xh.height = ob, Bh = xh.getContext(hh, bh), null === Bh) return "none";
            if (Bh.isContextLost()) return "lost";
            Bh.clearColor(1, 0, 1, 1), Bh.clear(Bh.COLOR_BUFFER_BIT);
            const Vh = new Uint8Array(4);
            return Bh.readPixels(0, 0, 1, 1, Bh.RGBA, Bh.UNSIGNED_BYTE, Vh), Bh.isContextLost() ? "lost" : "255,0,255,255" === Vh.join() ? "alive" : "wrong"
          } catch {
            return "threw"
          } finally {
            try {
              var xh, Vh;
              null === (xh = Bh) || void 0 === xh || null === (Vh = xh.getExtension("WEBGL_lose_context")) || void 0 === Vh || Vh.loseContext()
            } catch {}
          }
        }(hh, bh) : "skipped";
      return {
        game: xh(hh, {
          alpha: !0,
          premultipliedAlpha: !0,
          antialias: bh,
          depth: !0,
          stencil: !1,
          preserveDrawingBuffer: !1,
          powerPreference: Nh.e
        }),
        plain: xh("webgl2", {
          antialias: !1
        }),
        webgl1: xh("webgl", {
          antialias: !1
        })
      }
    }
    var Tb = Bh(42476),
      Hb = Bh(42224),
      tb = Bh(42485),
      fb = Bh(6751),
      Xb = Bh(42494),
      Kb = Bh(42221),
      mb = Bh(42001),
      wb = Bh(42500);
    const lb = "[bloxd-wasm-client]",
      Cb = "coreErrors",
      ib = "wasmLoad",
      Yb = "join",
      Qb = "leave",
      Lb = "modelFeed",
      pb = "modelWorkerPool",
      db = "textureNames",
      Ib = "renderReload",
      Jb = "previewAnimations",
      Sb = "eventOverflow",
      ab = "builtInAnimations",
      Nb = "texturePackFeed",
      gb = "texturePackSwap",
      Fb = "firstView",
      sb = "mainThread",
      qb = "requestDevice",
      zb = "cameraDirector",
      cb = "qualitySteps",
      Db = 300,
      jb = 64,
      eb = 8;
    let Gb = 0;
    const yb = new Set,
      Pb = (hh, bh) => {
        const Bh = kB[hh.kind],
          xh = {
            backend: ub,
            adPreload: hB,
            coreRecycles: bB
          };
        if (null === Bh) return void rb(hh, bh, xh, null);
        const Vh = (0, Th.d)(Bh, hh.message, hh.code, hh.fatal);
        null === Vh ? aB("Loki", (async () => {
          rb(hh, bh, xh, await (0, Th.h)(Bh, hh.message, hh.code))
        })) : rb(hh, bh, xh, Vh)
      };

    function rb(hh, bh, Bh, xh) {
      let {
        backend: Vh,
        adPreload: kh,
        coreRecycles: Oh
      } = Bh;
      const {
        kind: Zh,
        code: Rh,
        site: nh,
        fatal: Wh,
        details: Th
      } = hh;
      if (!Wh)
        if (null === xh || (0, oh.e)(xh.errorKind) || yb.has(xh.dedupe)) {
          if (Gb >= eb) return;
          Gb++
        } else yb.add(xh.dedupe);
      const Hh = {
        ...Th,
        kind: Zh,
        code: Rh,
        site: nh,
        fatal: String(Wh),
        backend: Vh
      };
      kh && (Hh.adPreload = "true"), Oh > 0 && (Hh.coreRecycles = String(Oh)), null !== xh && (Hh.errorKind = xh.errorKind, Hh.fingerprint = xh.fingerprint), bh instanceof Error && "string" === typeof bh.stack && (Hh.causeStack = bh.stack.slice(0, 2e3)), (0, vh.hC)(KB(hh, bh), Hh)
    }
    let Ub = Pb;

    function Ab(hh) {
      const bh = Ub;
      return Ub = hh, bh
    }
    let Mb = () => {};

    function Eb(hh) {
      const bh = Mb;
      return Mb = hh, bh
    }
    let ub = "unpicked",
      hB = !1,
      bB = 0;

    function BB(hh) {
      ub = hh
    }

    function xB(hh) {
      hB = hh
    }

    function VB(hh) {
      bB = hh
    }
    const kB = {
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
      OB = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      vB = new Set(["unstreamedLoad", "glOpenMeasure"]),
      ZB = new Set(["linkCensus", "linksReadAfterView", "pixelNChange", "glOpenMeasure"]);

    function RB(hh) {
      return ZB.has(hh) || vB.has(hh)
    }
    let nB = !1;
    const oB = 20,
      WB = new Map;
    let TB = 0,
      HB = 0;
    const tB = new Set;
    let fB = null;
    const XB = new Set;

    function KB(hh, bh) {
      const Bh = Object.assign(new Error(`${hh.code}: ${hh.message}`), {
        name: "WasmClientCrash",
        cause: null !== bh && void 0 !== bh ? bh : void 0
      });
      return bh instanceof Error && bh.stack && (Bh.stack = bh.stack), Bh
    }

    function mB(hh) {
      var bh, xh;
      const {
        kind: Vh,
        code: kh,
        site: Oh,
        fatal: vh,
        message: Rh,
        error: nh
      } = hh, oh = !1 !== hh.toTransport && !vB.has(Vh), Wh = !vh && oh && !ZB.has(Vh), Th = {
        kind: Vh,
        code: kh,
        site: Oh,
        fatal: vh,
        message: Rh,
        details: null !== (bh = hh.details) && void 0 !== bh ? bh : {}
      };
      void 0 !== hh.countContext && (Th.countContext = hh.countContext);
      const Hh = `${kh}@${Oh}${void 0===hh.instance?"":`#${hh.instance}`}${vh?"!":""}`,
        th = (null !== (xh = WB.get(Hh)) && void 0 !== xh ? xh : 0) + 1;
      if (WB.set(Hh, th), 1 === th && (RB(Vh) || SB((() => {
          const bh = hh.countAs;
          void 0 === bh || tB.has(bh.errorKind) ? (0, Zh.k)(Vh, kh, Rh) : (0, Zh.g)(bh.errorKind, bh.code, `${bh.error.name}: ${bh.error.message}`)
        }))), void 0 !== hh.countAs && 1 === th && CB(hh.countAs), th > 1 ? 0 === (th & th - 1) && SB((() => {
          console.warn(`${lb} ${kh} at ${Oh} reported ${th} times`)
        })) : Wh && TB >= oB ? SB((() => {
          console.warn(`${lb} ${Vh} ${kh} at ${Oh}: ${Rh} (not sent: the session's ${oB} went)`, Th.details, null !== nh && void 0 !== nh ? nh : "")
        })) : (Wh && TB++, function(hh, bh, xh, Vh) {
          var kh, Oh;
          const {
            kind: vh,
            code: Rh,
            site: nh,
            fatal: oh,
            message: Wh,
            details: Th
          } = hh;
          SB((() => {
            (oh ? console.error : console.warn)(`${lb} ${vh} ${Rh} at ${nh}: ${Wh}`, Th, null !== bh && void 0 !== bh ? bh : "")
          }));
          const Hh = OB[vh],
            th = null !== (kh = null !== (Oh = kB[vh]) && void 0 !== Oh ? Oh : Hh) && void 0 !== kh ? kh : null;
          Vh || null === th || wB((async () => {
            const {
              reportCappedWasmFailure: bh,
              reportUncappedWasmFailure: xh,
              reportWasmFailure: Vh
            } = await Bh.e(304).then((() => Bh(41994))), kh = ZB.has(vh) ? xh : void 0 === Hh ? Vh : bh, Oh = function(hh) {
              let {
                kind: bh,
                site: Bh,
                fatal: xh,
                details: Vh,
                countContext: kh
              } = hh;
              if ("crash" !== bh) return kh;
              return {
                ...Vh,
                site: Bh,
                fatal: String(xh)
              }
            }(hh), nh = () => {
              void 0 === Oh ? kh(th, Wh, Rh) : kh(th, Wh, Rh, Oh)
            };
            RB(vh) ? (0, Zh.d)(nh) : nh()
          }));
          xh && SB((() => {
            Ub(hh, bh)
          }))
        }(Th, nh, oh, void 0 !== hh.countAs)), vh) {
        var fh;
        const bh = null !== (fh = hh.screen) && void 0 !== fh ? fh : {
          text: (0, tb.d)(Th, !0),
          reload: !0,
          stillBlocked: null
        };
        SB((() => {
          Mb(bh)
        }))
      }
      return Th
    }

    function wB(hh) {
      aB("counts", (async () => {
        null !== (0, qh.B)() && (await hh(), nB = !0)
      }))
    }

    function lB() {
      Bh.e(304).then((() => Bh(41994))).catch((hh => {
        console.warn(`${lb} the counts' module didn't load ahead`, hh)
      }))
    }

    function CB(hh) {
      tB.has(hh.errorKind) || (tB.add(hh.errorKind), wB((async () => {
        const {
          reportClientError: bh
        } = await Promise.resolve().then((() => Bh(2419)));
        bh(hh.errorKind, hh.error, hh.code, !0, void 0, hh.fields)
      })))
    }

    function iB(hh, bh) {
      aB("render_lost", (async () => {
        const [{
          reportClientError: xh
        }, {
          CAPPED_COUNTS_VISIT_CAP: Vh
        }] = await Promise.all([Promise.resolve().then((() => Bh(2419))), Bh.e(304).then((() => Bh(41994)))]);
        xh("render_lost", bh, hh, !0, Vh)
      }))
    }

    function YB(hh, bh) {
      const {
        noGraphics: xh
      } = hh;
      if (void 0 === xh) return;
      const Vh = null !== fB;
      fB = IB(hh), Vh || wB((async () => {
        const {
          reportAnalyticsClick: hh
        } = await Promise.resolve().then((() => Bh(1950)));
        hh({
          id: "play.no_graphics_screen",
          value: `${xh}:${(0,ah.isMobileApp)()?"app":"web"}:${bh}`
        })
      }))
    }
    const QB = 10;
    let LB = [];

    function pB(hh) {
      aB("counts", (async () => {
        if (null === (0, qh.B)()) {
          if (0 === LB.length) {
            const hh = (0, qh.y)((() => {
              hh();
              const bh = LB;
              LB = [], aB("counts", (() => dB(bh)))
            }))
          }
          LB.length < QB && LB.push({
            ...hh,
            idle: !0
          })
        } else await dB([hh])
      }))
    }
    async function dB(hh) {
      const {
        reportOffGameLoss: bh
      } = await Bh.e(357).then((() => Bh(45762)));
      for (const Bh of hh) bh(Bh);
      nB = !0
    }

    function IB(hh) {
      let {
        noGraphics: bh,
        help: Bh
      } = hh;
      return void 0 === bh ? null : `${bh}:${Bh.slice(Bh.indexOf(":")+1)}`
    }

    function JB(hh, bh) {
      return null === bh ? hh : {
        ...hh,
        noGlScreen: bh
      }
    }

    function SB(hh) {
      try {
        hh()
      } catch (bh) {
        try {
          console.warn(`${lb} could not send a report`, bh)
        } catch {}
      }
    }

    function aB(hh, bh) {
      try {
        const Bh = bh().catch((bh => {
          console.warn(`${lb} could not send the report to ${hh}`, bh)
        })).finally((() => {
          XB.delete(Bh)
        }));
        XB.add(Bh)
      } catch (Bh) {
        console.warn(`${lb} could not send the report to ${hh}`, Bh)
      }
    }
    async function NB(hh) {
      let bh;
      (0, Th.i)();
      const Bh = new Promise((Bh => {
        bh = setTimeout(Bh, hh)
      }));
      await Promise.race([gB(), Bh]), clearTimeout(bh)
    }
    async function gB() {
      if (await Promise.allSettled([...XB]), nB) try {
        const {
          flushClientAnalyticsEvents: hh
        } = await Promise.resolve().then((() => Bh(1960)));
        await hh()
      } catch (hh) {
        console.warn(`${lb} could not send the counts`, hh)
      }
    }
    async function FB() {
      for (; XB.size > 0;) await Promise.allSettled([...XB])
    }

    function sB() {
      WB.clear(), fB = null, TB = 0, nB = !1, Gb = 0, yb.clear(), HB = 0, tB.clear(), LB = [], Yh = !1, (0, Lh.L)()
    }

    function qB(hh) {
      const bh = "object" === typeof hh && null !== hh ? hh.type : hh;
      return "string" !== typeof bh ? "sky not named" : `sky ${JSON.stringify(Array.from(bh).slice(0,jb).join(""))}`
    }

    function zB(hh, bh, Bh, xh, Vh, kh) {
      HB += bh;
      for (const {
          code: oh,
          detail: Wh
        }
        of hh) {
        var vh, Zh, Rh;
        const hh = (0, Qh.oe)(oh),
          bh = (0, Lh.q)(oh, Wh),
          Th = bh || (0, Lh.m)(oh, Wh),
          Hh = (0, Lh.A)(oh, Wh),
          th = bh ? "CORE-RenderPreviewLinkPending" : Th ? "CORE-RenderLinkPending" : null !== Hh ? (0, Lh.x)(Hh) : `CORE-${hh}`,
          fh = (0, Lh.g)(oh, Wh),
          Xh = null === xh || void 0 === xh ? void 0 : xh(oh, Wh),
          Kh = void 0 !== (null === fh || void 0 === fh ? void 0 : fh.gpuDetails),
          mh = Kh ? null === (vh = (0, Nh.C)()) || void 0 === vh ? void 0 : vh.renderer : void 0,
          wh = Kh ? ` ${(0,Lh.E)()}` : "",
          lh = Array.from([mh && `gpu ${(0,ph.b)(mh)}`, Xh].filter(Boolean).join("; ")).slice(0, Db).join(""),
          Ch = `core error ${hh}${null!==(Zh=null===fh||void 0===fh?void 0:fh.words)&&void 0!==Zh?Zh:""}${wh}${lh?`: ${lh}`:""}`,
          ih = oh === Qh.X.RenderDeviceLost ? kh : void 0,
          Yh = (0, Gh.i)(oh, Wh),
          Ih = Uh(oh, Wh),
          Jh = ih ? DB({
            ...ih
          }) : null !== Yh && void 0 !== Yh ? Yh : Ih,
          Sh = {
            errorCode: String(oh),
            detail: String(Wh),
            droppedBefore: String(HB),
            wasmBuild: Bh.wasm,
            clientVersion: Bh.client,
            ...null === fh || void 0 === fh ? void 0 : fh.gpuDetails,
            ...eB(oh, Wh),
            ...ih,
            ...Yh,
            ...Ih
          };
        if ((0, Lh.w)(oh, Wh) && (0, nh.j)(), (0, Lh.t)(oh, Wh)) {
          const hh = (0, Lh.R)(oh, Wh, Lh.b);
          null !== hh && (0, nh.d)(hh);
          const bh = (0, Lh.R)(oh, Wh, Lh.e);
          null !== bh && (0, nh.f)(bh), SB((() => {
            console.info(`${lb} coreError ${th}: ${Ch} (not sent: a session's underwater twins note, no failure)`, Sh);
            const hh = (0, Lh.S)(oh, Wh);
            null !== hh && (0, Oh.fb)({
              path: hh,
              atMs: performance.now()
            })
          }))
        } else null !== fh && (0, Lh.J)(fh) ? SB((() => {
          console.warn(`${lb} coreError ${th}: ${Ch} (not sent: the session's render warnings of its kind went)`, Sh)
        })) : jB(oh) ? SB((() => {
          console.warn(`${lb} coreError ${th}: ${Ch} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, Sh)
        })) : mB({
          kind: Th || "recovered" === Hh ? "recovered" : yB(oh, Wh),
          code: th,
          site: Cb,
          fatal: !1,
          message: Ch,
          details: Sh,
          instance: oh === Qh.X.PresentationStateFull ? (0, dh.b)(Wh) : null !== (Rh = null === fh || void 0 === fh ? void 0 : fh.instance) && void 0 !== Rh ? Rh : GB(oh, Wh, Vh),
          countContext: null !== fh && void 0 !== fh && fh.countContext ? cB(fh.countContext, Xh) : Jh
        })
      }
    }

    function cB(hh, bh) {
      const Bh = {
          ...hh
        },
        xh = "link_read" === hh.twinsCall ? (0, Lh.N)(bh) : null;
      return null !== xh && (Bh.twinsProgram = xh), DB(Bh)
    }

    function DB(hh) {
      const bh = (0, Rh.i)();
      return null !== bh && (hh.gpuFamily = bh), hh
    }

    function jB(hh) {
      if (hh !== Qh.X.AudioUnknownSound && hh !== Qh.X.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: bh,
        lobbyName: Bh
      } = (0, kh.c)();
      return null !== bh && (!!(0, xh.i)(bh) || hh === Qh.X.AudioUnknownSound && (0, Vh.i)(bh, Bh))
    }

    function eB(hh, bh) {
      if (hh !== Qh.X.RenderDeviceLost) return;
      const Bh = bh >>> Qh.bb.LINKS_IN_FLIGHT_SHIFT & Qh.bb.LINKS_IN_FLIGHT_MAX,
        xh = bh >>> Qh.bb.OLDEST_LINK_SHIFT & Qh.bb.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(Bh),
        oldestLinkMs: String(xh * Qh.bb.OLDEST_LINK_UNIT_MS)
      }
    }

    function GB(hh, bh, Bh) {
      if (hh === Qh.X.RenderDeviceLost) return null !== Bh && void 0 !== Bh ? Bh : 0 !== (bh & Qh.bb.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function yB(hh, bh) {
      return hh === Qh.X.JobsHeapGaveUp ? "meshHeap" : (0, Lh.n)(hh, bh) ? "linksReadAfterView" : (0, Lh.k)(hh, bh) ? "linkCensus" : "coreError"
    }

    function PB(hh) {
      return (0, Xb.f)(hh instanceof Kb.d ? hh.trap : hh, uh.w, uh.V)
    }

    function rB(hh, bh, Bh) {
      return MB(hh, bh, Bh, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function UB(hh, bh, Bh) {
      return MB(hh, bh, Bh, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function AB(hh) {
      let {
        kind: bh,
        panic: Bh,
        refusedBytes: xh
      } = hh;
      const Vh = {
        trapKind: bh
      };
      return null !== Bh && (Vh.panic = (0, Xb.e)(Bh)), xh > 0 && (Vh.refusedAllocation = String(xh)), Vh
    }

    function MB(hh, bh, Bh, xh, Vh) {
      let {
        memoryDetails: kh = {},
        memoryStep: Oh
      } = xh;
      const {
        code: Zh,
        details: Rh,
        message: nh
      } = (0, zh.I)(hh, bh), oh = [];
      if (Object.assign(Rh, (0, mb.b)(hh.error)), null !== Bh) {
        Object.assign(Rh, AB(Bh)), oh.push((0, Xb.j)(Bh.kind, Bh.refusedBytes));
        const {
          panic: hh
        } = Bh;
        Vh && null !== hh && SB((() => {
          ! function(hh, bh) {
            let {
              code: Bh,
              backend: xh,
              clientVersion: Vh
            } = bh;
            Yh || (Yh = !0, (0, vh.logClientLineFromEveryPage)(th, {
              ...(0, Hh.d)(),
              ...ih(hh),
              code: Bh,
              backend: xh,
              clientVersion: Vh
            }))
          }(hh, {
            code: Zh,
            backend: ub,
            clientVersion: bh.client
          })
        }))
      }
      void 0 !== Oh && oh.push(`memory=${Oh}`);
      const Wh = hh.error instanceof uB;
      return mB({
        kind: "crash",
        code: Zh,
        site: hh.site,
        fatal: Vh,
        message: [...oh, nh].join("; "),
        details: {
          ...Rh,
          ...kh,
          ...void 0 === Oh ? {} : {
            memoryStep: Oh
          }
        },
        error: hh.error,
        screen: Wh ? bx("graphicsLost") : void 0 !== Oh ? bx("memory") : EB(hh.error, Zh)
      })
    }

    function EB(hh, bh) {
      if (!(hh instanceof Kb.d) && (0, Hb.k)(hh) && (0, ah.isMobileAndIOS)() && !(0, Sh.isDiscordClient)()) return {
        text: (0, tb.g)({
          code: bh
        }, (0, ah.isMobileApp)(), ah.featureFlags.useDiscord),
        reload: !0,
        stillBlocked: null
      }
    }
    class uB extends Error {}

    function hx(hh, bh, Bh) {
      var xh;
      let {
        details: Vh = {},
        stillNone: kh = !1,
        facts: Oh
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const vh = bx(hh, kh);
      return mB({
        kind: "unsupported",
        code: bh,
        site: ib,
        fatal: !0,
        message: Bh,
        details: {
          ...Vh,
          cause: hh,
          status: bh
        },
        screen: vh,
        countContext: Oh && JB(Oh, null !== (xh = IB(vh.text)) && void 0 !== xh ? xh : fB)
      })
    }

    function bx(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Bh = (0, Tb.d)(),
        xh = (0, tb.p)(hh, Bh),
        Vh = "noContext" === hh || "graphicsLost" === hh ? (0, tb.k)(hh, Bh) : null;
      return {
        text: bh && "noContext" === hh ? (0, tb.k)(hh, Bh) : xh,
        reload: "general:tryAgain" === xh.confirm,
        stillBlocked: Vh
      }
    }

    function Bx(hh, bh, Bh, xh, Vh) {
      return mB({
        kind: "recovered",
        code: "reprobed" === hh ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: ib,
        fatal: !1,
        message: Bh,
        details: {
          ...xh,
          decline: bh,
          step: hh
        },
        countContext: JB(Vh, fB)
      })
    }
    const xx = 9;

    function Vx(hh) {
      const bh = "recovered" === hh.outcome ? "recovered" : "gave_up",
        Bh = "load" === hh.step ? `wasm_load_${bh}${hh.oom?"_oom":""}` : `no_context_${bh}`;
      return "recovered" === hh.outcome ? `${Bh}_t${Math.min(hh.tries,xx)}` : "load" === hh.step ? `${Bh}_${hh.stage}` : Bh
    }

    function kx(hh) {
      const {
        step: bh,
        outcome: Bh,
        tries: xh,
        detail: Vh,
        details: kh = {}
      } = hh, Oh = "load" === hh.step ? {
        stage: hh.stage,
        ...hh.oom ? {
          oom: "true"
        } : {}
      } : {};
      return mB({
        kind: "recovered",
        code: Vx(hh),
        site: ib,
        fatal: !1,
        message: Vh,
        details: {
          ...kh,
          step: bh,
          outcome: Bh,
          tries: String(xh),
          ...Oh
        },
        countContext: "noContext" === hh.step ? JB(hh.facts, fB) : void 0
      })
    }

    function Ox(hh) {
      return mB({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: qb,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: hh.join(",")
        }
      })
    }

    function vx(hh) {
      return mB({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: ib,
        fatal: !1,
        message: hh
      })
    }

    function Zx(hh, bh) {
      if ((0, Rb.e)((0, qh.B)())) {
        const {
          game: Bh,
          plain: xh,
          webgl1: Vh
        } = Wb(hh, bh);
        nx("gl_open_probe", `${"webgl"===hh?"first version ":""}game options ${Bh}, plain ${xh}, first version ${Vh}`)
      }
    }

    function Rx() {
      const hh = (0, Rb.j)((0, qh.B)());
      null !== hh && nx("gl_open_back", `${hh.how}, ${hh.after}`)
    }

    function nx(hh, bh) {
      mB({
        kind: "glOpenMeasure",
        code: hh,
        site: ib,
        fatal: !1,
        message: bh
      })
    }
    const ox = "reload=wasm";

    function Wx(hh, bh, Bh) {
      return mB({
        kind: "unsupported",
        code: bh,
        site: ib,
        fatal: !1,
        message: [ox, Bh].join("; "),
        details: {
          cause: hh,
          status: bh,
          fallback: "wasmReload"
        }
      })
    }

    function Tx() {
      const {
        code: hh,
        message: bh
      } = fb.d;
      return mB({
        kind: "unstreamedLoad",
        code: hh,
        site: ib,
        fatal: !1,
        message: bh
      })
    }
    class Hx extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function tx(hh) {
      return hh instanceof Ah.r ? 0 === hh.code ? "JOIN-matchmake" : `JOIN-${hh.code}` : hh instanceof Ah.d ? 0 === hh.code ? `JOIN-${hh.stage}` : `JOIN-${hh.stage}-${hh.code}` : hh instanceof eh.d ? "JOIN-gameCode" : hh instanceof Hx ? "JOIN-turnstilePage" : hh instanceof Ah.x ? "JOIN-trafficCheck" : hh instanceof Fh.d ? "JOIN-timeout" : "JOIN-network"
    }

    function fx(hh, bh) {
      const Bh = (0, mb.e)(hh),
        xh = {
          wasmBuild: bh.wasm,
          clientVersion: bh.client
        },
        Vh = hh instanceof Hx ? {
          text: (0, tb.l)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        kh = (0, Mh.d)(hh),
        Oh = "expected" !== kh;
      return mB({
        kind: "join",
        code: tx(hh),
        site: Yb,
        fatal: !0,
        message: Bh,
        details: xh,
        error: hh,
        screen: Vh,
        toTransport: Oh,
        instance: kh
      })
    }

    function Xx(hh, bh, Bh) {
      var xh;
      const Vh = (0, Mh.d)(hh),
        kh = {
          cause: (hh instanceof Ah.d || hh instanceof Ah.r) && null !== (xh = hh.serverText) && void 0 !== xh ? xh : "",
          sinceJoinStart: (0, gh.b)(Bh.sinceJoinStartMs),
          game: Bh.game,
          ...(0, gh.f)(),
          wasmBuild: bh.wasm,
          clientVersion: bh.client
        };
      return mB({
        kind: "pageJoin",
        code: tx(hh),
        site: Yb,
        fatal: !1,
        message: (0, mb.e)(hh),
        details: kh,
        error: hh,
        toTransport: "unrecognised" === Vh,
        instance: Vh
      })
    }
    const Kx = {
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

    function mx(hh, bh) {
      let {
        unused: Bh,
        answered: xh,
        fC: Vh
      } = hh;
      const {
        code: kh,
        message: Oh
      } = Kx[Bh], vh = {
        unused: Bh,
        answered: String(xh),
        fC: String(Vh),
        wasmBuild: bh.wasm,
        clientVersion: bh.client
      };
      return mB({
        kind: "seat",
        code: kh,
        site: Yb,
        fatal: !1,
        message: Oh,
        details: vh
      })
    }

    function wx(hh, bh, Bh) {
      var xh;
      let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (xh = hh.name) && void 0 !== xh ? xh : String(hh.code);
      const kh = {
          closeCode: String(hh.code),
          recognised: String(null !== hh.name),
          closeReason: Bh.closeReason,
          sinceJoined: (0, gh.b)(Bh.sinceJoinedMs),
          game: Bh.game,
          ...(0, gh.f)(),
          wasmBuild: bh.wasm,
          clientVersion: bh.client
        },
        Oh = null === hh.name && !(0, gh.d)(hh.code);
      return mB({
        kind: "disconnect",
        code: Vh,
        site: Qb,
        fatal: !1,
        message: "Left room",
        details: kh,
        toTransport: Oh
      })
    }

    function lx(hh, bh) {
      const Bh = {
        ...(0, Ih.z)(hh),
        wasmBuild: bh.wasm,
        clientVersion: bh.client
      };
      return mB({
        kind: "disconnect",
        code: `reconnect-${(0,Ih.v)(hh)}`,
        site: Yb,
        fatal: !1,
        message: "Reconnect failed",
        details: Bh
      })
    }

    function Cx(hh) {
      return hh.error instanceof hb.d ? `MODEL-${hh.error.status}` : hh.error instanceof bb.l ? "MODEL-ring" : "MODEL-network"
    }

    function ix(hh, bh) {
      const Bh = Cx(hh),
        xh = `model file ${hh.file} ${hh.startup?"(startup) ":""}could not load`,
        Vh = {
          file: String(hh.file),
          url: hh.url,
          wasmBuild: bh.wasm,
          clientVersion: bh.client
        };
      return mB({
        kind: hh.startup ? "model" : "modelLate",
        code: Bh,
        site: Lb,
        fatal: hh.startup,
        message: xh,
        details: Vh,
        error: hh.error
      })
    }

    function Yx(hh, bh) {
      const Bh = {
        wasmBuild: bh.wasm,
        clientVersion: bh.client
      };
      return mB({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: pb,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: Bh,
        error: hh
      })
    }

    function Qx(hh, bh, Bh) {
      const xh = {
        delayMs: String(bh),
        wasmBuild: Bh.wasm,
        clientVersion: Bh.client
      };
      hh instanceof hb.d && (xh.status = String(hh.status));
      return mB({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: pb,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: xh,
        error: hh
      })
    }

    function Lx(hh, bh) {
      const Bh = {
        wasmBuild: bh.wasm,
        clientVersion: bh.client
      };
      return mB({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: zh.D,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: Bh,
        error: hh
      })
    }

    function px(hh, bh) {
      const Bh = {
        wasmBuild: bh.wasm,
        clientVersion: bh.client
      };
      return mB({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: Nb,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: Bh,
        error: hh
      })
    }

    function dx(hh, bh, Bh, xh) {
      const Vh = {
        wasmBuild: xh.wasm,
        clientVersion: xh.client
      };
      return mB({
        kind: "texturePackKeptOut",
        code: (0, Wh.f)("wasm", hh, bh),
        site: gb,
        fatal: !1,
        message: bh.detail,
        details: Vh,
        error: Bh
      })
    }

    function Ix(hh, bh) {
      const {
        frames: Bh,
        acks: xh,
        mask: Vh,
        outcome: kh
      } = hh, Oh = {
        frames: String(Bh),
        acks: String(xh),
        mask: String(Vh),
        outcome: null !== kh && void 0 !== kh ? kh : "resynced",
        wasmBuild: bh.wasm,
        clientVersion: bh.client
      };
      return mB({
        kind: "recovered",
        code: "rejoined" === kh ? "CORE-eventOverflowRejoin" : "failed" === kh ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: Sb,
        fatal: !1,
        message: `the event buffer refused records in ${Bh} frames`,
        details: Oh
      })
    }

    function Jx(hh, bh, Bh) {
      return mB({
        kind: "recovered",
        code: "CORE-workerLost",
        site: hh,
        fatal: !1,
        message: `a ${hh} worker was lost`,
        details: {
          reason: bh,
          wasmBuild: Bh.wasm,
          clientVersion: Bh.client
        }
      })
    }

    function Sx(hh, bh, Bh, xh) {
      const Vh = {
          reason: hh,
          pageBuild: xh.build,
          pageAgeMin: String(Math.floor(xh.ageMs / 6e4)),
          wasmBuild: Bh.wasm,
          clientVersion: Bh.client
        },
        kh = bh ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return mB({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: zh.D,
        fatal: !1,
        message: kh,
        details: Vh
      })
    }
    const ax = ["first", "second", "third", "fourth"];

    function Nx(hh, bh, Bh, xh) {
      var Vh;
      const kh = (0, Xb.j)(hh.kind, hh.refusedBytes),
        Oh = {
          ...AB(hh),
          wasmMemoryMiB: String(Math.floor(hh.memoryBytes / 2 ** 20)),
          errorCount: String(bh)
        },
        vh = {
          ...Oh,
          wasmBuild: xh.wasm,
          clientVersion: xh.client
        },
        Zh = null !== (Vh = ax[bh - 1]) && void 0 !== Vh ? Vh : "later";
      return mB({
        kind: "recovered",
        code: "CORE-worldgenWorkerTrapped",
        site: zh.D,
        fatal: !1,
        message: `${kh}; a world-gen worker trapped, the page's ${Zh}: ${Bh?"restarted":"chunks come whole"}`,
        details: vh,
        instance: String(bh),
        countContext: Oh
      })
    }

    function gx(hh, bh, Bh) {
      const xh = {
        wasmBuild: Bh.wasm,
        clientVersion: Bh.client
      };
      return mB({
        kind: "recovered",
        code: hh,
        site: zh.p,
        fatal: !1,
        message: bh,
        details: xh
      })
    }

    function Fx(hh, bh) {
      const Bh = {
        lastReason: hh,
        wasmBuild: bh.wasm,
        clientVersion: bh.client
      };
      return mB({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: zh.D,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: Bh
      })
    }

    function sx(hh, bh, Bh) {
      return mB({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: zh.n,
        fatal: !1,
        message: `${(0,Eh.r)(hh)}: the session shed load`,
        details: {
          cause: hh,
          ...bh,
          wasmBuild: Bh.wasm,
          clientVersion: Bh.client
        }
      })
    }

    function qx(hh, bh, Bh, xh) {
      var Vh, kh;
      return {
        game: hh,
        cause: bh,
        census: null === Bh ? "none" : JSON.stringify(Bh),
        gpu: null !== (Vh = null === (kh = (0, Nh.C)()) || void 0 === kh ? void 0 : kh.renderer) && void 0 !== Vh ? Vh : "",
        browser: (0, Lh.E)(),
        wasmBuild: xh.wasm,
        clientVersion: xh.client
      }
    }

    function zx(hh, bh, Bh, xh, Vh) {
      const kh = (0, Lh.I)(),
        Oh = DB(function(hh) {
          const {
            connection: bh,
            sinceServerMessageMs: Bh,
            chunks: xh,
            worldgen: Vh,
            worldgenWaiting: kh
          } = hh, {
            pingSentId: Oh,
            pingIdAtJoin: vh,
            wsBufferedBytes: Zh,
            netOutDropped: Rh,
            bytesReceived: nh,
            sinceJoinMs: oh
          } = hh, Wh = null !== hh.pingAnswered && hh.pingAnswered.id > vh ? hh.pingAnswered : null, Th = [bh, Ob(Bh, xb), Ob(null === xh || void 0 === xh ? void 0 : xh.received), Ob(null === xh || void 0 === xh ? void 0 : xh.Zh), Ob(null === xh || void 0 === xh ? void 0 : xh.stored), Vh, Ob(kh), Ob(null === xh || void 0 === xh ? void 0 : xh.generated)], Hh = [Ob(Oh - vh), Ob(null === Wh ? null : Wh.id - vh), Ob(null === Wh || void 0 === Wh ? void 0 : Wh.roundTripMs, xb), Ob(Zh, Vb), Ob(Rh), Ob(nh, kb), Ob(oh, xb), Ob(null === xh || void 0 === xh ? void 0 : xh.requestsWaiting), Ob(0 === (null === xh || void 0 === xh ? void 0 : xh.requestsWaiting) ? null : null === xh || void 0 === xh ? void 0 : xh.oldestRequestMs, xb)];
          return {
            loadState: Th.join(":"),
            loadLink: Hh.join(":")
          }
        }(xh)),
        vh = {
          ...qx(hh, bh, Bh, Vh),
          renderWarned: String(kh),
          ...Oh
        },
        Zh = `first view drew no whole terrain in ${vb.d/1e3} s, ${bh}${kh?", render warned":""}`;
      return mB({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: Fb,
        fatal: !1,
        message: Zh,
        details: vh,
        countContext: Oh
      })
    }

    function cx(hh, bh, Bh, xh, Vh) {
      const kh = {
          ...qx(hh, Bh.cause, xh, Vh),
          waitedMs: String(Math.round(bh.waitedMs)),
          visibleMs: String(Math.round(bh.visibleMs)),
          drawnMs: String(Math.round(bh.drawnMs)),
          frames: String(bh.frames),
          renderPending: String(Bh.renderPending),
          viewWait: null === Bh.wait ? "none" : Bh.wait.slice(0, 6).join(",")
        },
        Oh = (0, ch.o)(bh, Bh);
      return mB({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: Fb,
        fatal: !1,
        message: Oh,
        details: kh
      })
    }

    function Dx(hh, bh, Bh, xh) {
      var Vh, kh;
      const Oh = {
          game: hh,
          step: bh.step,
          end: bh.end,
          matchmaking: String(Bh.matchmaking),
          pack: String(Bh.pack),
          videoAd: Bh.videoAd,
          stepVisibleMs: String(Math.round(bh.stepVisibleMs)),
          visibleMs: String(Math.round(bh.visibleMs)),
          stepWaitedMs: String(Math.round(bh.stepWaitedMs)),
          waitedMs: String(Math.round(bh.waitedMs)),
          hides: String(bh.hides),
          seenMs: String(Math.round(bh.seenMs)),
          rafs: String(bh.rafs),
          timers: String(bh.timers),
          timerGapMs: String(Math.round(bh.timerGapMs)),
          gpu: null !== (Vh = null === (kh = (0, Nh.C)()) || void 0 === kh ? void 0 : kh.renderer) && void 0 !== Vh ? Vh : "",
          browser: (0, Lh.E)(),
          wasmBuild: xh.wasm,
          clientVersion: xh.client
        },
        vh = (0, Dh.f)(bh, Bh);
      return mB({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: Fb,
        fatal: !1,
        message: vh,
        details: Oh
      })
    }

    function jx(hh, bh, Bh, xh, Vh) {
      const kh = function() {
          var hh;
          return null !== (hh = (0, Rh.y)()) && void 0 !== hh ? hh : "unknown"
        }(),
        Oh = function(hh, bh, Bh, xh, Vh) {
          const kh = null === bh ? "untimed" : `${Math.round(bh)} ms`;
          return `frames stalled, ${Bh}, gpu ${(0,ph.b)(Vh)}, blocking ${kh}, drawn ${Math.round(hh)} ms apart, timers ${xh.timers}, timer gap ${Math.round(xh.longestGapMs)} ms`
        }(hh, bh, Bh, xh, kh),
        vh = {
          gpuModel: kh,
          wasmBuild: Vh.wasm,
          clientVersion: Vh.client
        };
      return mB({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: sb,
        fatal: !1,
        message: Oh,
        details: vh
      })
    }
    const ex = "pixel_n_change";

    function Gx(hh, bh, Bh, xh) {
      const Vh = "CORE-pixelNChange";
      (0, vh.logClientMeasurement)(ex, xh, {
        ...Bh,
        code: Vh,
        message: bh
      });
      const kh = {
        ...Bh,
        ...Object.fromEntries(Object.entries(xh).map((hh => {
          let [bh, Bh] = hh;
          return [bh, String(Bh)]
        })))
      };
      return mB({
        kind: "pixelNChange",
        code: Vh,
        site: cb,
        fatal: !1,
        message: bh,
        details: kh,
        instance: hh,
        toTransport: !1
      })
    }

    function yx(hh, bh) {
      const Bh = `the quality steps threw at ${hh}: ${(0,mb.e)(bh)}`;
      return mB({
        kind: "recovered",
        code: "CORE-qualityStepsThrew",
        site: cb,
        fatal: !1,
        message: Bh,
        details: {
          at: hh
        },
        error: bh
      })
    }

    function Px(hh, bh, Bh) {
      return mB({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: hh,
        fatal: !1,
        message: `a ${hh} worker did not start`,
        details: {
          waitedMs: String(Math.round(bh)),
          wasmBuild: Bh.wasm,
          clientVersion: Bh.client
        }
      })
    }

    function rx(hh, bh, Bh) {
      return mB({
        kind: "recovered",
        code: "CORE-replayFault",
        site: hh,
        fatal: !1,
        message: `the replay's ${hh} failed`,
        details: {
          wasmBuild: Bh.wasm,
          clientVersion: Bh.client
        },
        error: bh
      })
    }

    function Ux(hh, bh) {
      const Bh = {
          wasmBuild: bh.wasm,
          clientVersion: bh.client
        },
        xh = hh instanceof Error ? hh.message : String(hh);
      return mB({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: zb,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: Bh,
        instance: xh,
        error: hh
      })
    }
    const Ax = {
      lost: "render device was lost",
      frames_refused: "render device refused a call",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function Mx(hh) {
      if (0 === hh) return "none";
      const bh = [60, 600, 3600].find((bh => hh < bh));
      return void 0 === bh ? "ge3600" : `lt${bh}`
    }

    function Ex(hh, bh) {
      return null === hh ? "unbound" : (0, Jh.g)(bh - hh)
    }
    const ux = ["first", "second", "third"];

    function hV(hh, bh) {
      var Bh;
      let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [arguments.length > 4 && void 0 !== arguments[4] && arguments[4] ? "light" : "", Vh > 0 ? `hidden restore ${null!==(Bh=ux[Vh-1])&&void 0!==Bh?Bh:(0,ph.b)(String(Vh))}` : "", 0 !== (hh & Qh.bb.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (hh & Qh.bb.LINKS_RUNNING) ? "links running" : "", `frames ${(0,ph.b)(Mx(hh&Qh.bb.FRAMES))}`, `up ${(0,ph.b)(Ex(bh,xh))}`].filter(Boolean).join(", ") + (0, jh.e)() + (0, jh.r)()
    }
    const bV = ", hidden restore fell back: ",
      BV = ", reloading on webgpu after a hidden gpu process kill";

    function xV(hh, bh, Bh) {
      const xh = "lost" === bh && void 0 !== Bh ? ` (${Bh})` : "";
      return `the ${hh} ${Ax[bh]}${xh}`
    }
    const VV = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function kV(hh, bh, Bh, xh) {
      var Vh;
      let {
        restoreLost: kh = !1,
        adapterRemembered: Oh = !1,
        hiddenKillRetry: vh = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, Zh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const Rh = null === Bh || void 0 === Bh ? void 0 : Bh.message,
        nh = "pipeline_failed" === bh ? bh : Bh instanceof sh.f ? "timeout" : (0, Jh.q)("frames_refused" === bh, "string" === typeof Rh ? Rh : "", "destroyed" === ZV(Bh)),
        oh = null === xh.boundAtMs ? "unbound" : `up${(0,Jh.c)(Zh-xh.boundAtMs)}`,
        Wh = null === xh.adapter ? "no adapter" : (0, Jh.o)(xh.adapter),
        Th = `${!0===xh.indirectHangs?" ih":""}${!0===xh.restoresSkipped?" nr":""}${kh?" rl":""}${Oh?" ar":""}${vh?" hk":""}`,
        Hh = `${nh} ${(0,sh.j)()?"hidden":"visible"} ${oh}${Th} ${Wh}${(0,jh.e)()}${(0,jh.r)()}`;
      if ("webgpu" !== hh || "lost" !== bh && "frames_refused" !== bh) return {
        detail: Hh,
        count: void 0
      };
      return {
        detail: Hh,
        count: {
          errorKind: "render_lost",
          error: new Error(Hh),
          code: (0, Jh.y)(nh, null !== (Vh = xh.boundAtMs) && void 0 !== Vh ? Vh : Zh, Zh).code,
          fields: {
            renderBackend: wb.e.webgpu
          }
        }
      }
    }

    function OV(hh, bh, Bh) {
      const {
        count: xh
      } = kV("webgpu", hh, bh, Bh);
      void 0 !== xh && CB(xh)
    }
    const vV = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function ZV(hh) {
      var bh;
      return null !== (bh = hh instanceof Error ? hh.reason : void 0) && void 0 !== bh ? bh : ""
    }

    function RV(hh, bh, xh) {
      var Vh, kh, Oh, vh, Zh;
      let {
        from: nh,
        cause: oh = "lost",
        restoreLost: Wh = !1,
        adapterRemembered: Th = !1,
        error: Hh,
        context: th = VV,
        session: fh = vV,
        hiddenRestores: Xh = 0,
        hiddenKillRetry: Kh = !1,
        hiddenRestoreFallback: mh = null
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, wh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: lh,
        count: Ch
      } = kV(hh, oh, Hh, th, {
        restoreLost: Wh,
        adapterRemembered: Th,
        hiddenKillRetry: Kh
      }, wh), ih = {
        reloadFrom: null !== nh && void 0 !== nh ? nh : "",
        losses: String(bh),
        cause: oh,
        detail: lh,
        vendor: null !== (Vh = null === (kh = th.adapter) || void 0 === kh ? void 0 : kh.vendor) && void 0 !== Vh ? Vh : "",
        architecture: null !== (Oh = null === (vh = th.adapter) || void 0 === vh ? void 0 : vh.architecture) && void 0 !== Oh ? Oh : "",
        indirectHangs: String(th.indirectHangs),
        restoresSkipped: String(th.restoresSkipped),
        restoreLost: String(Wh),
        adapterRemembered: String(Th),
        lossReason: ZV(Hh),
        hiddenRestores: String(Xh),
        hiddenKillRetry: String(Kh),
        hiddenRestoreFallback: null !== mh && void 0 !== mh ? mh : "",
        samples: String(fh.samples),
        sunShadows: String(fh.sunShadows),
        renderDistance: String(fh.renderDistance),
        gpuFamily: null !== (Zh = (0, Rh.i)()) && void 0 !== Zh ? Zh : "",
        browser: (0, Lh.E)(),
        siteUsed: Sh.siteUsed,
        wasmBuild: xh.wasm,
        clientVersion: xh.client
      }, Yh = "webgpu" !== hh && void 0 !== nh ? function(hh, bh, Bh, xh) {
        return `: ${hh}, ${bh?"restore lost":"not restored"}, up ${(0,ph.b)(Ex(Bh,xh))}`
      }(nh, Wh, th.boundAtMs, wh) : "", Qh = Kh ? BV : "", dh = null === mh ? "" : `${bV}${mh.replaceAll("_"," ")}`, Ih = `${xV(hh,oh)}${Yh}${dh}${Qh}${(0,jh.e)()}${(0,jh.r)()}`, ah = mB({
        kind: "recovered",
        code: "CORE-renderLost",
        site: Ib,
        fatal: !1,
        message: Ih,
        details: ih,
        error: Hh,
        countAs: Ch
      });
      return aB("ga", (async () => {
        const {
          logError: bh
        } = await Promise.resolve().then((() => Bh(6229))), xh = `${Jh.b["webgpu"===hh?"WebGPU":"WebGL2"]}\n Error: ${lh}`;
        bh("warning", xh), bh("error", xh)
      })), ah
    }

    function nV(hh, bh) {
      var Bh, xh;
      const Vh = null === hh.name ? "TEXTURE-sources" : null === hh.url ? "TEXTURE-nourl" : hh.error instanceof Zb.d ? `TEXTURE-${hh.error.status}` : "TEXTURE-network",
        kh = null === hh.name ? "terrain textures could not load" : `terrain texture ${hh.name} could not load`,
        Oh = {
          texture: null !== (Bh = hh.name) && void 0 !== Bh ? Bh : "",
          url: null !== (xh = hh.url) && void 0 !== xh ? xh : "",
          wasmBuild: bh.wasm,
          clientVersion: bh.client
        };
      return mB({
        kind: "terrainTexture",
        code: Vh,
        site: zh.A,
        fatal: !1,
        message: kh,
        details: Oh,
        error: hh.error
      })
    }
    const oV = {
      previewAnimations: {
        site: Jb,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: ab,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function WV(hh, bh, Bh, xh) {
      const {
        site: Vh,
        prefix: kh,
        name: Oh
      } = oV[hh], {
        stage: vh,
        error: Zh
      } = Bh;
      return mB({
        kind: hh,
        code: "decode" === vh ? null === Zh ? `${kh}-decode` : `${kh}-trap` : Zh instanceof hb.d ? `${kh}-${Zh.status}` : `${kh}-network`,
        site: Vh,
        fatal: !1,
        message: "decode" === vh ? `${Oh} did not decode` : `${Oh} could not load`,
        details: {
          url: bh,
          wasmBuild: xh.wasm,
          clientVersion: xh.client
        },
        error: Zh
      })
    }
    const TV = "staleBuild";

    function HV(hh, bh, Bh) {
      const xh = {
          failedSite: hh.site,
          url: hh.url,
          from: hh.from,
          sameBuild: String(hh.from === bh),
          reloadMs: String(Math.max(0, Date.now() - hh.at)),
          wasmBuild: Bh.wasm,
          clientVersion: Bh.client
        },
        Vh = `reloaded into a newer build after ${hh.site} failed to load: ${hh.error}`;
      return mB({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: TV,
        fatal: !1,
        message: Vh,
        details: xh
      })
    }
  },
  42437: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh,
      e: () => kh,
      f: () => Oh
    });
    var xh = Bh(41996);
    const Vh = {
      horizontal: 2,
      vertical: 2
    };

    function kh(hh) {
      return hh()
    }

    function Oh(hh, bh) {
      return null === bh ? hh : {
        horizontal: Math.min(hh.horizontal, bh.horizontal),
        vertical: Math.min(hh.vertical, bh.vertical)
      }
    }
    class vh {
      constructor(hh, bh, Bh, xh) {
        let kh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = hh, this.signals = bh, this.clock = Bh, this.onCeiling = xh, this.log = kh, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = hh => this.pacing() || this.held ? new Promise(((bh, Bh) => {
          this.queue.push((() => {
            let xh;
            try {
              xh = hh()
            } catch (Vh) {
              xh = Promise.reject(Vh)
            }
            return xh.then(bh, Bh)
          })), this.pump()
        })) : hh(), this.ceiling = hh ? {
          ...Vh
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const hh = this.reachableTarget();
        this.setCeiling(null !== hh && Zh(Vh, hh) ? null : {
          ...Vh
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (hh ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(hh) {
        this.target = {
          ...hh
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
          generation: hh
        } = this;
        return bh => hh !== this.generation ? new Promise((() => {})) : this.pace(bh)
      }
      check() {
        if (null === this.joinedAt) return;
        const hh = this.clock.now(),
          bh = hh - this.joinedAt,
          Bh = bh >= 36e4,
          xh = Bh ? !this.gcHigh() : this.calm();
        bh >= 3e4 && this.signals.markBaseline(), hh - this.lastLogAt >= 3e4 && (this.lastLogAt = hh, this.logState(bh)), !this.loadsReleased && bh >= 18e4 && xh && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(bh/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: Vh
        } = this, kh = this.reachableTarget(), Oh = this.signals.sheds() > this.shedsAtJoin;
        if (Oh && null !== Vh && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(bh/1e3)} s after the join`)), null !== Vh && null !== kh && !Oh && xh && bh >= 9e4 && hh - this.lastStepAt >= 3e4) {
          var vh;
          const xh = function(hh, bh) {
            return hh.horizontal < bh.horizontal ? {
              horizontal: hh.horizontal + 1,
              vertical: hh.vertical
            } : hh.vertical < bh.vertical ? {
              horizontal: hh.horizontal,
              vertical: hh.vertical + 1
            } : null
          }(Vh, kh);
          null === xh ? (this.lastStepAt = hh, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(bh/1e3)} s after the join`)) : (Bh || (null !== (vh = this.signals.headroomBytes()) && void 0 !== vh ? vh : 1) > 0) && (this.lastStepAt = hh, this.rings++, this.setCeiling(Zh(xh, kh) ? null : xh), this.log(`ring ${this.rings} up: render distance [${xh.horizontal}, ${xh.vertical}] of [${kh.horizontal}, ${kh.vertical}], ${Math.round(bh/1e3)} s after the join${Bh?" (backstop)":""}`))
        }
        var Rh;
        if (this.loadsReleased && (null === this.ceiling || Oh)) return this.log(`done ${Math.round(bh/1e3)} s after the join: rings ${this.rings}`), null === (Rh = this.stopCheck) || void 0 === Rh || Rh.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var hh;
        null === (hh = this.stopCheck) || void 0 === hh || hh.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(hh) {
        const bh = this.signals.gc(),
          Bh = this.signals.headroomBytes(),
          Vh = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(hh/1e3)} s: rings ${this.rings}, ceiling ${Vh}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===bh?"-":bh.full30s}${!0===(null===bh||void 0===bh?void 0:bh.high)?" high":""}, headroom ` + (null === Bh ? "-" : `${Math.round(Bh/xh.c)} MiB`))
      }
      snapshot() {
        var hh, bh;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (hh = null === (bh = this.ceiling) || void 0 === bh ? void 0 : bh.horizontal) && void 0 !== hh ? hh : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const hh = this.signals.gc();
        return null === hh || hh.full30s <= 1 && !hh.high
      }
      gcHigh() {
        var hh;
        return !0 === (null === (hh = this.signals.gc()) || void 0 === hh ? void 0 : hh.high)
      }
      setCeiling(hh) {
        this.ceiling = hh, this.onCeiling(null === hh ? null : {
          ...hh
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var hh, bh, Bh;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (hh = this.stopCheck) || void 0 === hh || hh.call(this), this.stopCheck = null, null !== this.ceiling && (bh = this.ceiling, Bh = Vh, bh.horizontal === Bh.horizontal && bh.vertical === Bh.vertical) || this.setCeiling({
          ...Vh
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
        const hh = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!hh || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const hh = this.clock.now();
            if (this.pressureSince ??= hh, hh - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const hh = this.queue.shift();
          if (void 0 === hh) return;
          this.start(hh)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var hh;
        null === (hh = this.stopPump) || void 0 === hh || hh.call(this), this.stopPump = null
      }
      start(hh) {
        this.running++;
        const {
          generation: bh
        } = this;
        let Bh = !1,
          xh = null;
        const Vh = () => {
          var hh;
          Bh || (Bh = !0, null === (hh = xh) || void 0 === hh || hh(), bh === this.generation && (this.running--, this.pump()))
        };
        xh = this.clock.after(1e4, Vh), hh().finally(Vh)
      }
    }

    function Zh(hh, bh) {
      return bh.horizontal <= hh.horizontal && bh.vertical <= hh.vertical
    }
  },
  42381: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      d: () => Vh,
      g: () => Oh,
      i: () => Zh
    });
    var xh = Bh(8393);
    const Vh = 3e4,
      kh = 900;

    function Oh(hh, bh) {
      const Bh = null === hh ? 0 : bh - hh;
      return Bh <= kh ? Bh : 0
    }
    class vh {
      constructor(hh) {
        this.report = hh, this.waitedMs = 0, this.lastMs = null
      }
      frame(hh, bh) {
        return !!bh || (this.waitedMs += Oh(this.lastMs, hh), this.lastMs = hh, !(this.waitedMs < Vh) && (this.report(), !0))
      }
    }

    function Zh(hh, bh) {
      return 0 === (hh & xh.jb.ChunkRequested) ? "no_chunk_request" : 0 === (hh & xh.jb.ChunkStored) ? "chunk_not_stored" : 0 === (hh & xh.jb.MeshLanded) ? "not_meshed" : null === bh ? "no_frame_drawn" : 0 === bh.terrainParts ? "no_terrain_parts" : bh.terrainCompiling > 0 ? "terrain_compiling" : bh.terrainOpaque + bh.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  42379: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh,
      i: () => Oh,
      k: () => oh,
      o: () => nh,
      p: () => Rh
    });
    var xh = Bh(886),
      Vh = Bh(42381);
    const kh = ["view", "startup", "skipped"];

    function Oh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh;
      return 0 === hh.clientWidth || 0 === hh.clientHeight || 0 === bh.width || 0 === bh.height
    }

    function vh(hh) {
      if (null === hh) return "none";
      const [bh, Bh, xh, Vh] = hh, kh = [
        ["link", bh],
        ["terrain", Bh],
        ["held", xh],
        ["other", Vh]
      ];
      let Oh = "none",
        vh = 0;
      for (const [Zh, Rh] of kh) Rh > vh && (Oh = Zh, vh = Rh);
      return Oh
    }
    class Zh {
      constructor(hh) {
        this.gap = hh, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(hh, bh) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = hh, bh || this.pageShown(hh))
      }
      pageShown(hh) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = hh, this.gap.restart(hh))
      }
      animationFrame(hh, bh, Bh) {
        !this.open || null === this.visibleFromMs || hh <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === bh ? this.gap.paced() : "skipped" === bh ? this.undrawn.skipped++ : "none" === bh && this.undrawn[Bh ? "startup" : "view"]++)
      }
      frame(hh) {
        this.open && (this.drawnMs += (0, Vh.g)(this.lastFrameMs, hh), this.lastFrameMs = hh, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(hh, bh) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === hh) return this.gap.stop(), null;
        const Bh = null === this.visibleFromMs ? null : this.gap.words(!1, bh);
        return this.gap.stop(), {
          end: hh,
          waitedMs: Math.max(bh - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(bh - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: Bh
        }
      }
    }

    function Rh(hh) {
      return hh < 5e3 ? "brief" : hh < 15e3 ? "short" : hh < 6e4 ? "long" : "very_long"
    }

    function nh(hh, bh) {
      var Bh, xh;
      const Vh = [...null === hh.page ? [] : hh.page.split(" "), ...kh.filter((bh => hh.undrawn[bh] > 0)).map((hh => `undrawn:${hh}`)), ...bh.canvasEmpty ? ["canvas:empty"] : []];
      return oh([
        ["", `first view unshown, ${bh.cause}, ended ${hh.end}`],
        [", ", 0 === hh.visibleMs ? "visible none" : `visible ${Rh(hh.visibleMs)}`],
        [", ", 0 === hh.frames ? "no frames" : `drew ${Rh(hh.drawnMs)}`], ...Vh.map(((hh, bh) => [0 === bh ? ", " : " ", hh])), [", ", `waited ${Rh(hh.waitedMs)}`],
        [", ", bh.bound ? "bound" : "unbound"], ...bh.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", bh.startupLoaded ? "startup in" : "startup out"],
        [", ", bh.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${vh(bh.wait)}${(null!==(Bh=null===(xh=bh.wait)||void 0===xh?void 0:xh[4])&&void 0!==Bh?Bh:0)>0?" gapped":""}`]
      ])
    }

    function oh(hh) {
      let bh = "";
      for (const [Bh, Vh] of hh) {
        const hh = bh + Bh + Vh;
        if (hh.length > xh.Kb) break;
        bh = hh
      }
      return bh
    }
  },
  42467: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => nh,
      i: () => oh,
      j: () => Wh
    });
    var xh = Bh(2510),
      Vh = Bh(1609);
    const kh = "glOpenFailure",
      Oh = "glOpenFailedVisit",
      vh = 6048e5,
      Zh = " reloading",
      Rh = [
        [12e4, "within two minutes"],
        [6e5, "within ten minutes"],
        [36e5, "within an hour"],
        [864e5, "within a day"]
      ];

    function nh(hh) {
      const bh = null !== hh && (0, Vh.p)((0, Vh.x)(), Oh) !== hh;
      try {
        var Bh, xh;
        if (null !== hh) null === (xh = (0, Vh.x)()) || void 0 === xh || xh.setItem(Oh, hh);
        null === (Bh = (0, Vh.l)()) || void 0 === Bh || Bh.setItem(kh, String(Date.now()))
      } catch {}
      return bh
    }

    function oh() {
      const hh = (0, Vh.p)((0, Vh.l)(), kh);
      try {
        var bh;
        if (null !== hh) null === (bh = (0, Vh.l)()) || void 0 === bh || bh.setItem(kh, `${hh}${Zh}`)
      } catch {}
    }

    function Wh(hh) {
      var bh;
      const Bh = (0, Vh.p)((0, Vh.l)(), kh);
      if (null === Bh) return null;
      try {
        var nh;
        null === (nh = (0, Vh.l)()) || void 0 === nh || nh.removeItem(kh)
      } catch {}
      const oh = Date.now() - parseInt(Bh, 10);
      if (!(oh >= 0 && oh < vh)) return null;
      const Wh = null !== hh && (0, Vh.p)((0, Vh.x)(), Oh) === hh,
        Th = Rh.find((hh => {
          let [bh] = hh;
          return oh < bh
        }));
      return {
        how: xh.r && Bh.endsWith(Zh) ? "after the reload" : Wh ? "same visit" : "new visit",
        after: null !== (bh = null === Th || void 0 === Th ? void 0 : Th[1]) && void 0 !== bh ? bh : "within a week"
      }
    }
  },
  42224: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh,
      h: () => Oh,
      k: () => Vh,
      o: () => kh
    });
    const xh = 1e4;

    function Vh(hh) {
      return hh instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(hh.message)
    }

    function kh(hh) {
      return hh instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(hh.message)
    }
    class Oh {
      constructor(hh) {
        var bh, Bh;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = hh => {
          var bh;
          hh.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (bh = this.wake) || void 0 === bh || bh.call(this)
        }, this.onRestored = () => {
          var hh;
          this.restoredSeen = !0, null === (hh = this.wake) || void 0 === hh || hh.call(this)
        };
        const xh = hh;
        this.target = "function" === typeof(null === xh || void 0 === xh ? void 0 : xh.addEventListener) && "function" === typeof xh.removeEventListener ? xh : null, null === (bh = this.target) || void 0 === bh || bh.addEventListener("webglcontextlost", this.onLost), null === (Bh = this.target) || void 0 === Bh || Bh.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const hh = Date.now();
        return new Promise((bh => {
          let Bh = null;
          const Vh = hh => {
              this.wake = null, null !== Bh && clearTimeout(Bh), bh(hh)
            },
            kh = () => {
              if (this.restoredSeen) return void Vh("restored");
              null !== Bh && clearTimeout(Bh);
              const bh = Date.now() - hh,
                Oh = this.lossSeen ? xh : 1e3;
              bh >= Oh ? Vh(this.lossSeen ? "not_restored" : "no_loss_event") : Bh = setTimeout(kh, Oh - bh)
            };
          this.wake = kh, kh()
        }))
      }
      stop() {
        var hh, bh;
        this.wake = null, null === (hh = this.target) || void 0 === hh || hh.removeEventListener("webglcontextlost", this.onLost), null === (bh = this.target) || void 0 === bh || bh.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  42476: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh
    });
    var xh = Bh(87),
      Vh = Bh(7268),
      kh = Bh(810);

    function Oh() {
      var hh;
      if ((0, xh.isMobileApp)()) return "app";
      if ("desktopMicrosoftStore" === kh.siteUsed || (0, kh.isDiscordClient)()) return "openBrowser";
      const bh = (0, xh.pageOperatingSystem)();
      if ("ios" === bh) return "iphone";
      if ("chrome_os" === bh) return "chromebook";
      if (null === bh) return "otherBrowser";
      const Bh = (0, xh.getBrowserFamily)();
      return "windows" === bh || "linux" === bh || "macos" === bh && "other" !== Bh ? "graphics" === (null === (hh = (0, Vh.g)(Bh, bh, !1)) || void 0 === hh ? void 0 : hh.settingName) ? "graphicsSetting" : "hardwareSetting" : "otherBrowser"
    }
  },
  42394: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh,
      i: () => nh
    });
    var xh = Bh(8389);
    const Vh = {
        Loaded: 0,
        Decode: 1,
        Fetch: 2,
        Size: 3,
        Stalled: 4,
        HttpRefused: 5,
        HttpServer: 6,
        XW: 7,
        NoUrl: 8,
        NoImage: 9,
        Offline: 10,
        Other: 11
      },
      kh = new Map([
        [Vh.Decode, "decode"],
        [Vh.Fetch, "network"],
        [Vh.Size, "size"],
        [Vh.Stalled, "stalled"],
        [Vh.HttpRefused, "http_4xx"],
        [Vh.HttpServer, "http_5xx"],
        [Vh.XW, "chunk"],
        [Vh.NoUrl, "no_url"],
        [Vh.NoImage, "no_image"],
        [Vh.Offline, "offline"]
      ]),
      Oh = 128,
      vh = new Map([
        [235, "grey_armour"],
        [236, "block"],
        [237, "attachment"],
        [238, "item_particle"],
        [239, "particle"],
        [253, "cape"],
        [254, "mob"],
        [255, "armour"]
      ]),
      Zh = 254,
      Rh = 4294967295;

    function nh(hh, bh) {
      var Bh;
      if (hh !== xh.X.PresentationImageFailed) return;
      if (bh >>> 0 === Rh) return {
        image: "not_named"
      };
      const Vh = bh >>> 24,
        vh = null !== (Bh = kh.get(Vh & ~Oh)) && void 0 !== Bh ? Bh : "other";
      return {
        image: `${oh(bh>>>16&255,65535&bh)}:${vh}${0===(Vh&Oh)?"":":kept"}`
      }
    }

    function oh(hh, bh) {
      var Bh;
      return hh === Zh && 0 === bh ? "player_skin" : null !== (Bh = vh.get(hh)) && void 0 !== Bh ? Bh : hh < 235 ? "model" : "mob_part"
    }
  },
  42398: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => vh,
      d: () => Rh,
      h: () => kh,
      k: () => Oh,
      n: () => Vh,
      r: () => Th,
      t: () => nh,
      u: () => Zh,
      v: () => Wh,
      x: () => oh
    });
    var xh = Bh(2527);
    const Vh = new Uint8Array([12]),
      kh = 2e3,
      Oh = 257;

    function vh(hh) {
      const bh = new Uint8Array(4);
      return new DataView(bh.buffer).setUint32(0, hh, !0), bh
    }
    class Zh extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class Rh extends Error {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Vh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(hh), this.stage = bh, this.code = Bh, this.serverText = xh, this.socketOpened = Vh, this.name = "JoinError"
      }
    }
    class nh extends Error {
      constructor(hh) {
        super(hh), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class oh extends Error {
      constructor(hh) {
        super((0, xh.d)(hh), {
          cause: hh
        }), this.name = "TrafficCheckError"
      }
    }
    class Wh extends Error {
      constructor(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(hh, {
          cause: Bh
        }), this.networkLost = bh, this.httpStatus = xh, this.name = "SeatRequestError"
      }
    }
    class Th extends Error {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(hh), this.code = bh, this.serverText = Bh, this.name = "MatchmakeError"
      }
    }
  },
  42402: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => fh,
      h: () => Xh,
      d: () => th
    });
    var xh = Bh(1787),
      Vh = Bh(4095),
      kh = Bh(13696),
      Oh = Bh(10149),
      vh = Bh(42407);
    const Zh = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Rh = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function nh(hh, bh) {
      if (hh instanceof Oh.d) return {
        at: Zh[bh],
        code: 0
      };
      const Bh = (0, kh.i)(hh),
        xh = "number" === typeof Bh ? Bh : 0;
      return null !== (0, vh.g)(xh).name ? {
        at: "refused",
        code: xh
      } : {
        at: Rh[bh],
        code: xh
      }
    }
    var oh = Bh(42398),
      Wh = Bh(42410);
    const Th = "seat reservation expired.",
      Hh = "early_leave";

    function th(hh) {
      if (hh instanceof Oh.d) return "expected";
      if (hh instanceof oh.v) return hh.networkLost ? "expected" : "unrecognised";
      if (hh instanceof oh.d) {
        if ("closed" === hh.stage && (0 === hh.code || (0, Vh.d)(hh.code))) return "expected";
        if ("roomError" === hh.stage && (hh.serverText === Th || hh.serverText === Hh)) return "expected"
      }
      return hh instanceof oh.d || hh instanceof oh.r ? null === (0, vh.g)(hh.code).name ? "unrecognised" : "known" : (0, xh.d)(hh) ? "expected" : hh instanceof oh.x || hh instanceof Wh.b ? "known" : "unrecognised"
    }

    function fh(hh) {
      return hh instanceof Oh.d ? "timedOut" : "expected" !== th(hh) || (0, xh.d)(hh) || hh instanceof oh.d && 1001 === hh.code ? void 0 : "failed"
    }

    function Xh(hh) {
      return hh instanceof oh.d && "attach" !== hh.stage ? nh(hh, "closed" !== hh.stage || hh.socketOpened ? "socket" : "socket_unopened") : hh instanceof oh.v ? {
        at: "seat_lost",
        code: hh.httpStatus
      } : hh instanceof oh.r || hh instanceof Oh.d ? nh(hh, hh instanceof Oh.d ? hh.leg : "seat") : void 0
    }
  },
  42419: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => nh,
      g: () => Wh,
      i: () => oh
    });
    var xh = Bh(34);
    const Vh = "wasmJoinWarm",
      kh = 8,
      Oh = 64;

    function vh(hh) {
      return "number" === typeof hh && Number.isInteger(hh) && hh >= 0 && hh <= 4294967295
    }

    function Zh(hh) {
      if ("object" !== typeof hh || null === hh) return !1;
      const {
        game: bh,
        codes: Bh
      } = hh;
      return "string" === typeof bh && "" !== bh && Array.isArray(Bh) && Bh.every(vh)
    }

    function Rh(hh) {
      const bh = hh.getItem(Vh);
      return Array.isArray(bh) ? bh.filter(Zh).slice(0, kh) : []
    }

    function nh(hh) {
      var bh;
      const Bh = Rh(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xh.e),
        Vh = null === hh ? Bh[0] : Bh.find((bh => bh.game === hh));
      return Uint32Array.from(null !== (bh = null === Vh || void 0 === Vh ? void 0 : Vh.codes.slice(0, Oh)) && void 0 !== bh ? bh : [])
    }

    function oh() {
      var hh, bh;
      return null !== (hh = null === (bh = Rh(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xh.e)[0]) || void 0 === bh ? void 0 : bh.game) && void 0 !== hh ? hh : null
    }

    function Wh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xh.e;
      const Zh = Array.from(bh).filter(vh).slice(0, Oh);
      if ("" === hh || 0 === Zh.length) return;
      const nh = Rh(Bh).filter((bh => bh.game !== hh));
      Bh.setItem(Vh, [{
        game: hh,
        codes: Zh
      }, ...nh].slice(0, kh))
    }
  },
  42435: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Rh,
      f: () => nh,
      i: () => Hh,
      l: () => Wh
    });
    var xh = Bh(4039),
      Vh = Bh(8389),
      kh = Bh(42437),
      Oh = Bh(42446),
      vh = Bh(42448),
      Zh = Bh(42001);
    const Rh = 395,
      nh = 2147483648,
      oh = new Uint8Array(0);
    class Wh extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class Th extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class Hh {
      constructor(hh, bh, Bh) {
        var xh, Vh, vh, Zh, Rh;
        let nh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = hh, this.onFailure = Bh, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.broken = new Set, this.ZW = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const oh = null !== (xh = nh.pace) && void 0 !== xh ? xh : kh.e,
          Wh = null !== (Vh = nh.fetchFile) && void 0 !== Vh ? Vh : hh => (0, Oh.h)(hh);
        this.fetchFile = hh => oh((() => Wh(hh))), this.build = (hh, Bh) => oh((() => bh(hh, Bh))), this.onWritten = null !== (vh = nh.onWritten) && void 0 !== vh ? vh : null, this.onTaken = null !== (Zh = nh.onTaken) && void 0 !== Zh ? Zh : null, this.onPackFileFailed = null !== (Rh = nh.onPackFileFailed) && void 0 !== Rh ? Rh : null, this.startupLeft = new Set(hh.startup);
        for (const kh of hh.startup) this.request(kh)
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
      drawnUrl(hh) {
        return this.drawn.get(hh)
      }
      request(hh) {
        const bh = this.pending.get(hh);
        if (!0 === (null === bh || void 0 === bh ? void 0 : bh.ask)) return;
        const Bh = this.wW(hh, !0);
        Bh.recheck = void 0 !== bh;
        const xh = this.drawn.get(hh);
        if (void 0 !== xh) return Bh.held = !0, Bh.recheck = !0, void this.fetch(hh, Bh, xh);
        this.fetchWanted(hh, Bh)
      }
      async refresh() {
        const hh = ++this.refreshes,
          bh = new Set;
        for (const kh of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const hh of kh) 0 === (hh & Oh.f) && bh.add(hh);
        const Bh = [...bh];
        let xh;
        try {
          xh = await Promise.all(Bh.map((hh => this.wanted(hh))))
        } catch {
          return null
        }
        if (hh !== this.refreshes) return null;
        const Vh = {
          resent: 0,
          refetched: 0,
          delivered: Bh.filter((hh => this.drawn.has(hh))).length
        };
        return Bh.forEach(((hh, bh) => {
          const {
            url: Bh,
            inPlaceOf: kh
          } = xh[bh], Oh = this.pending.get(hh);
          if (void 0 !== Oh) {
            if (Oh.held || void 0 === Oh.url) return void(Oh.recheck = !0);
            if (Oh.url === Bh) return;
            Vh.refetched++;
            const bh = this.wW(hh, Oh.ask);
            return bh.recheck = Oh.recheck, void this.fetch(hh, bh, Bh, kh)
          }
          const vh = this.written.get(hh);
          void 0 === vh ? this.drawn.get(hh) !== (null !== Bh && void 0 !== Bh ? Bh : void 0) && (Vh.resent++, this.fetch(hh, this.wW(hh, !1), Bh, kh)) : vh.url !== (null !== Bh && void 0 !== Bh ? Bh : "") && (vh.attempt.recheck = !0)
        })), Vh
      }
      taken(hh, bh) {
        const Bh = new Set,
          xh = new Set;
        for (const Vh of Array.from(bh)) 0 === (Vh & nh) ? Bh.add(Vh) : xh.add((Vh & ~nh) >>> 0);
        for (const [Vh, kh] of this.written) kh.seq > hh || (this.written.delete(Vh), Bh.has(kh.seq) ? this.refusedFile(Vh, kh) : this.takenFile(Vh, kh, !kh.empty && !xh.has(kh.seq)))
      }
      takenFile(hh, bh, Bh) {
        const {
          attempt: xh
        } = bh;
        if (Bh) {
          var Vh;
          this.drawn.set(hh, bh.url), this.undrawn.delete(hh), bh.failed ? this.broken.add(hh) : this.broken.delete(hh), void 0 !== xh.inPlaceOf ? this.refusedPack.set(hh, xh.inPlaceOf) : xh.held || this.refusedPack.delete(hh), null === (Vh = this.onTaken) || void 0 === Vh || Vh.call(this, hh, !0);
          const Bh = this.pending.get(hh);
          if (!0 === (null === Bh || void 0 === Bh ? void 0 : Bh.held) && Bh.url !== bh.url) {
            const Bh = this.wW(hh, !0);
            Bh.held = !0, Bh.recheck = !0, this.fetch(hh, Bh, bh.url)
          }
        } else {
          var kh;
          this.drawn.has(hh) || this.undrawn.add(hh), null === (kh = this.onTaken) || void 0 === kh || kh.call(this, hh, !1)
        }
        xh.recheck && this.resendIfChanged(hh)
      }
      refusedFile(hh, bh) {
        var Bh, xh;
        if (null === (Bh = this.onTaken) || void 0 === Bh || Bh.call(this, hh, !1), this.refusedPack.set(hh, bh.url), this.pending.has(hh)) return void(null === (xh = this.onPackFileFailed) || void 0 === xh || xh.call(this, hh, th(bh.url)));
        const Vh = this.wW(hh, bh.attempt.ask);
        Vh.recheck = bh.attempt.recheck, this.afterRefusal(hh, Vh, bh.url)
      }
      async afterRefusal(hh, bh, Bh) {
        var xh;
        let Vh;
        try {
          Vh = await this.wanted(hh)
        } catch (kh) {
          return void(this.pending.get(hh) === bh && this.giveUp(hh, bh, Bh, kh))
        }
        this.pending.get(hh) === bh && (Vh.inPlaceOf !== Bh ? bh.ask || (null !== (xh = Vh.url) && void 0 !== xh ? xh : void 0) !== this.drawn.get(hh) ? this.fetch(hh, bh, Vh.url, Vh.inPlaceOf) : this.pending.delete(hh) : this.fallBack(hh, bh, Bh, th(Bh)))
      }
      wW(hh, bh) {
        const Bh = {
          url: void 0,
          ask: bh,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(hh, Bh);
        for (let xh = this.ready.length - 1; xh >= 0; xh--) this.ready[xh].file === hh && this.ready.splice(xh, 1);
        return Bh
      }
      async wanted(hh) {
        const bh = await this.files.url(hh);
        return null !== bh && this.refusedPack.get(hh) === bh ? {
          url: await this.files.shippedUrl(hh),
          inPlaceOf: bh
        } : {
          url: bh,
          inPlaceOf: void 0
        }
      }
      fetchWanted(hh, bh) {
        const Bh = this.files.url(hh);
        Bh instanceof Promise ? Bh.then((Bh => {
          this.fetchFound(hh, bh, Bh)
        }), (Bh => {
          this.pending.get(hh) === bh && this.giveUp(hh, bh, "", Bh)
        })) : this.fetchFound(hh, bh, Bh)
      }
      fetchFound(hh, bh, Bh) {
        null !== Bh && this.refusedPack.get(hh) === Bh ? Promise.resolve(this.files.shippedUrl(hh)).then((xh => {
          this.fetch(hh, bh, xh, Bh)
        }), (xh => {
          this.pending.get(hh) === bh && this.giveUp(hh, bh, Bh, xh)
        })) : this.fetch(hh, bh, Bh)
      }
      fetch(hh, bh, Bh, xh) {
        this.pending.get(hh) === bh && (bh.url = Bh, bh.inPlaceOf = xh, null !== Bh ? this.load(hh, bh, Bh) : this.buildFile(hh, bh, "", oh))
      }
      load(hh, bh, Bh) {
        const xh = this.ZW.get(hh);
        (null === xh || void 0 === xh ? void 0 : xh.url) !== Bh ? this.fetchFile(Bh).then((xh => {
          var Vh, kh;
          this.pending.get(hh) === bh && (this.keptTotal += xh.byteLength - (null !== (Vh = null === (kh = this.ZW.get(hh)) || void 0 === kh ? void 0 : kh.glb.byteLength) && void 0 !== Vh ? Vh : 0), this.ZW.set(hh, {
            url: Bh,
            glb: xh
          }), this.buildFile(hh, bh, Bh, xh))
        }), (xh => {
          this.pending.get(hh) === bh && this.fallBack(hh, bh, Bh, xh)
        })) : this.buildFile(hh, bh, Bh, xh.glb)
      }
      buildFile(hh, bh, Bh, xh) {
        let Vh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const kh = xh.byteLength > 0 && (0, Oh.l)(Bh) ? (hh | Oh.c) >>> 0 : hh;
        this.queueRecord(hh, bh, Bh, xh, this.build(kh, xh), Vh)
      }
      queueRecord(hh, bh, Bh, xh, kh, Oh) {
        kh.then((kh => {
          if (this.pending.get(hh) !== bh) return;
          if (Vh.D + (0, Vh.Ce)(kh.byteLength) > Vh._c) return void this.ringRefused(hh, bh, Bh, new Wh(`${fh(Bh)}'s record is ${kh.byteLength-vh.d} bytes, past the cmd ring's ${Vh._c}`), Oh);
          const Zh = {
            file: hh,
            url: Bh,
            payload: kh,
            glb: xh,
            attempt: bh
          };
          Oh ? this.ready.unshift(Zh) : this.ready.push(Zh)
        }))
      }
      async fallBack(hh, bh, Bh, xh) {
        var Vh;
        let kh = null,
          Oh = xh;
        try {
          kh = await this.files.shippedUrl(hh)
        } catch (vh) {
          Oh = vh
        }
        this.pending.get(hh) === bh && (null !== kh && kh !== Bh ? (null === (Vh = this.onPackFileFailed) || void 0 === Vh || Vh.call(this, hh, xh), bh.ask || this.drawn.get(hh) !== kh ? (bh.url = kh, bh.inPlaceOf = Bh, this.load(hh, bh, kh)) : this.pending.delete(hh)) : this.giveUp(hh, bh, Bh, Oh))
      }
      ringRefused(hh, bh, Bh, xh) {
        let Vh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, Oh.l)(Bh) ? this.fallBack(hh, bh, Bh, xh): this.giveUp(hh, bh, Bh, xh, Vh)
      }
      giveUp(hh, bh, Bh, Vh) {
        let kh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: hh,
          url: fh(Bh),
          error: Vh,
          startup: this.startupLeft.has(hh)
        }), bh.ask || !this.drawn.has(hh) ? (0, xh.U)(Vh) ? this.queueRecord(hh, bh, Bh, oh, Promise.resolve((0, vh.m)(hh, (0, Zh.e)(Vh))), kh) : this.buildFile(hh, bh, Bh, oh, kh) : this.pending.delete(hh)
      }
      async resendIfChanged(hh) {
        var bh;
        if (0 !== (hh & Oh.f)) return;
        let Bh;
        try {
          Bh = await this.wanted(hh)
        } catch {
          return
        }(null !== (bh = Bh.url) && void 0 !== bh ? bh : void 0) === this.drawn.get(hh) || this.pending.has(hh) || this.written.has(hh) || this.fetch(hh, this.wW(hh, !1), Bh.url, Bh.inPlaceOf)
      }
      drain(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === hh) return;
        let Bh = 0,
          xh = 0;
        for (; xh < this.ready.length && Bh < 262144;) {
          const Oh = this.ready[xh];
          if (this.written.has(Oh.file)) {
            xh++;
            continue
          }
          const Zh = this.nextSeq;
          new DataView(Oh.payload.buffer, Oh.payload.byteOffset, Oh.payload.byteLength).setUint32(vh.e, Zh, !0);
          const oh = Oh.attempt.held && Oh.glb.byteLength > 0 && this.drawn.get(Oh.file) === Oh.url;
          if (hh(Rh, oh ? 1 : 0, Oh.payload)) {
            if (this.nextSeq = Zh >= nh - 1 ? 1 : Zh + 1, this.ready.splice(xh, 1), Bh += Oh.payload.byteLength, this.pending.delete(Oh.file), this.startupLeft.delete(Oh.file), this.written.set(Oh.file, {
                seq: Zh,
                url: Oh.url,
                empty: 0 === Oh.glb.byteLength,
                failed: (0, vh.f)(Oh.payload),
                attempt: Oh.attempt
              }), Oh.glb.byteLength > 0) try {
              var Vh;
              null === (Vh = this.onWritten) || void 0 === Vh || Vh.call(this, Oh.file, Oh.glb)
            } catch (kh) {
              console.warn("ModelFeed: reading the file's images failed", kh)
            }
          } else {
            if (null === bh || 0 === Oh.glb.byteLength || bh(Oh.payload.byteLength)) return;
            this.ready.splice(xh, 1);
            const hh = new Wh(`${fh(Oh.url)}'s record is ${Oh.payload.byteLength-vh.d} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(Oh.file, Oh.attempt, Oh.url, hh, !0)
          }
        }
      }
    }

    function th(hh) {
      return new Th(`presentation refused ${fh(hh)}`)
    }

    function fh(hh) {
      return hh.startsWith("data:") ? `${hh.slice(0,Math.min(Math.max(hh.indexOf(","),5),64))},...` : hh
    }
  },
  42446: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh,
      f: () => kh,
      h: () => nh,
      l: () => vh,
      o: () => Rh,
      s: () => Zh
    });
    var xh = Bh(4039),
      Vh = Bh(6715);
    const kh = 2147483648,
      Oh = 1073741824;

    function vh(hh) {
      return hh.startsWith("data:")
    }

    function Zh(hh) {
      let {
        onTableFailed: bh,
        packUrl: Bh
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Rh().catch((hh => {
        null === bh || void 0 === bh || bh(hh)
      }));
      const xh = async bh => (await Rh()).fileUrl((bh & ~kh) >>> 0, hh);
      return {
        startup: [],
        url: async hh => {
          if (Bh && 0 === (hh & kh)) {
            const bh = await Rh(),
              xh = bh.filePackName(hh),
              Vh = null === xh || "lifeform" === bh.fileSource(hh) ? null : Bh(xh);
            if (null !== Vh) return Vh
          }
          return xh(hh)
        },
        shippedUrl: xh
      }
    }

    function Rh() {
      return Bh.e(60).then((() => Bh(45798)))
    }
    async function nh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return hh.startsWith("data:") ? (0, Vh.c)(hh.slice(hh.indexOf(",") + 1), bh) : (0, xh.I)(hh, {
        spare: bh
      })
    }
  },
  42448: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Rh,
      e: () => nh,
      f: () => th,
      j: () => fh,
      m: () => Th,
      p: () => Wh,
      t: () => Hh
    });
    const xh = 826427981,
      Vh = 0,
      kh = 1,
      Oh = 2,
      vh = 44,
      Zh = 58,
      Rh = 8,
      nh = 4;

    function oh(hh, bh, Bh) {
      const Vh = (new TextEncoder).encode(Bh),
        kh = Rh + 4 * (bh.length + 2),
        Oh = new Uint8Array(kh + (Vh.byteLength + 3 & -4)),
        vh = new DataView(Oh.buffer);
      return vh.setUint32(0, hh, !0), vh.setUint32(Rh, xh, !0), bh.forEach(((hh, bh) => {
        vh.setUint32(Rh + 4 * (bh + 1), hh, !0)
      })), vh.setUint32(kh - 4, Vh.byteLength, !0), Oh.set(Vh, kh), Oh
    }

    function Wh(hh, bh) {
      return oh(hh, [Oh], bh)
    }

    function Th(hh, bh) {
      return oh(hh, [kh, Zh], bh)
    }

    function Hh(hh, bh) {
      return oh(hh, [kh, vh], bh)
    }

    function th(hh) {
      const bh = Rh;
      if (hh.byteLength < bh + 8) return !1;
      const Bh = new DataView(hh.buffer, hh.byteOffset, hh.byteLength);
      return Bh.getUint32(bh, !0) === xh && Bh.getUint32(bh + 4, !0) !== Vh
    }

    function fh(hh) {
      const bh = Rh;
      if (hh.byteLength < bh + 12) return !1;
      const Bh = new DataView(hh.buffer, hh.byteOffset, hh.byteLength);
      return Bh.getUint32(bh, !0) === xh && Bh.getUint32(bh + 4, !0) === kh && Bh.getUint32(bh + 8, !0) === vh
    }
  },
  42221: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh,
      f: () => nh,
      h: () => Oh,
      l: () => Zh
    });
    var xh = Bh(42001);
    class Vh extends Error {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${hh}: the module trapped${Bh?" in an earlier call":""}: ${String(bh)}`, {
          cause: bh
        }), this.site = hh, this.trap = bh, this.earlier = Bh, this.name = "ModuleTrapError", bh instanceof Error && void 0 !== bh.stack && (this.stack = `${this.name}: ${this.message}\n${bh.stack}`)
      }
    }
    const kh = new WeakMap;

    function Oh(hh) {
      return kh.has(hh)
    }

    function vh(hh, bh) {
      kh.has(hh) || kh.set(hh, bh)
    }

    function Zh(hh, bh) {
      return !!(0, xh.c)(bh) && (vh(hh, bh), !0)
    }
    const Rh = [
      ["error", hh => hh.error],
      ["unhandledrejection", hh => hh.reason]
    ];

    function nh(hh, bh, Bh) {
      let Oh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return kh.has(hh) ? Promise.reject(new Vh(bh, kh.get(hh), !0)) : new Promise(((kh, Zh) => {
        const nh = Bh => {
            vh(hh, Bh), Th(), Zh(new Vh(bh, Bh))
          },
          oh = hh => {
            hh instanceof WebAssembly.RuntimeError ? nh(hh) : (Th(), Zh(hh))
          },
          Wh = Rh.map((hh => {
            let [bh, Bh] = hh;
            return [bh, hh => {
              const bh = Bh(hh);
              (0, xh.c)(bh) && nh(bh)
            }]
          })),
          Th = () => {
            for (const [hh, bh] of Wh) null === Oh || void 0 === Oh || Oh.removeEventListener(hh, bh)
          };
        for (const [hh, bh] of Wh) null === Oh || void 0 === Oh || Oh.addEventListener(hh, bh);
        let Hh;
        try {
          Hh = Bh()
        } catch (th) {
          return void oh(th)
        }
        Hh.then((hh => {
          Th(), kh(hh)
        }), oh)
      }))
    }
  },
  42313: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => lh,
      D: () => Ch,
      E: () => Mh,
      I: () => Bb,
      J: () => bb,
      L: () => xb,
      N: () => Nh,
      R: () => ch,
      S: () => ah,
      b: () => sh,
      e: () => qh,
      g: () => Eh,
      k: () => rh,
      m: () => yh,
      n: () => Gh,
      q: () => Ph,
      t: () => jh,
      w: () => Dh,
      x: () => ih
    });
    var xh = Bh(886),
      Vh = Bh(8393),
      kh = Bh(42318),
      Oh = Bh(42327);
    const vh = 1,
      Zh = 18,
      Rh = 19,
      nh = 20,
      oh = 21,
      Wh = 22,
      Th = 25,
      Hh = 23,
      th = 24,
      fh = {
        [vh]: "link",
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
        [Zh]: "retry linked",
        [Rh]: "fallback linked",
        [nh]: "fallback failed",
        [oh]: "link stalled",
        [Wh]: "link left pending",
        [Hh]: "moved to general",
        [th]: "moved to unlit",
        [Th]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function Xh(hh, bh, Bh) {
      return hh === Zh ? "program retry" : hh === vh ? "program link" : hh === oh ? "program link stall" : hh === Wh ? "program link pending" : hh === Th ? "program preview link pending" : hh === Rh || hh === nh || hh === Hh || hh === th ? `program ${bh} ${Bh}` : "program"
    }
    const Kh = 6,
      mh = 7,
      wh = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [Kh]: "meshes pack retry recovered",
        [mh]: "meshes pack retry failed"
      };

    function lh(hh, bh) {
      return hh !== Vh.G.RenderInternal ? null : bh === Kh ? "recovered" : bh === mh ? "failed" : null
    }

    function Ch(hh, bh) {
      return void 0 !== hh && null !== bh && hh.includes("model code") ? `${bh} pack: ${hh}` : hh
    }

    function ih(hh) {
      return "recovered" === hh ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const Yh = {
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
      Qh = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      Lh = 13,
      ph = 14,
      dh = 15,
      Ih = {
        [Lh]: "underwater twins path",
        [dh]: "underwater twins built"
      };

    function Jh(hh) {
      return hh >>> 8 & 15
    }

    function Sh(hh) {
      var bh;
      return null !== (bh = xh.Bc[hh - 1]) && void 0 !== bh ? bh : null
    }

    function ah(hh, bh) {
      if (hh !== Vh.G.RenderSerialLinks || (255 & bh) !== Lh) return null;
      const Bh = Jh(bh);
      if (0 === Bh) return "twins_on";
      const xh = Sh(Bh);
      return null === xh ? null : `twins_off_${xh}`
    }

    function Nh(hh) {
      var bh;
      const Bh = null === (bh = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== hh && void 0 !== hh ? hh : "")) || void 0 === bh ? void 0 : bh[1];
      return null !== Bh && void 0 !== Bh ? Bh : null
    }
    const gh = {
        11: "none read after view",
        12: "some read after view"
      },
      Fh = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...gh,
        ...Ih,
        [ph]: "underwater twins tripped"
      },
      sh = 16,
      qh = 17,
      zh = 5;

    function ch(hh, bh, Bh) {
      return hh === Vh.G.RenderSerialLinks && (bh & (1 << zh) - 1) === Bh ? bh >>> zh : null
    }

    function Dh(hh, bh) {
      return hh === Vh.G.RenderSerialLinks && (255 & bh) === ph
    }

    function jh(hh, bh) {
      return hh === Vh.G.RenderSerialLinks && (void 0 !== Ih[255 & bh] || null !== ch(hh, bh, sh) || null !== ch(hh, bh, qh))
    }
    const eh = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function Gh(hh, bh) {
      return hh === Vh.G.RenderSerialLinks && void 0 !== gh[bh]
    }

    function yh(hh, bh) {
      return hh === Vh.G.RenderInternal && (bh >>> 8 & 255) === Wh
    }

    function Ph(hh, bh) {
      return hh === Vh.G.RenderInternal && (bh >>> 8 & 255) === Th
    }

    function rh(hh, bh) {
      return hh === Vh.G.RenderSerialLinks && void 0 !== eh[15 & bh]
    }
    const Uh = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function Ah(hh, bh) {
      var Bh;
      return null !== (Bh = hh[bh]) && void 0 !== Bh ? Bh : (0, Oh.b)(bh)
    }

    function Mh() {
      return (0, Oh.b)((0, kh.e)())
    }

    function Eh(hh, bh) {
      switch (hh) {
        case Vh.G.RenderSceneRowNotDrawn:
          return {
            words: ` ${Ah(Yh,bh)}`, instance: String(bh), group: String(hh)
          };
        case Vh.G.RenderChunkMeshNotDrawn: {
          const Bh = 0 === (128 & bh) ? "" : " shortage",
            xh = bh >>> 8;
          return {
            words: ` ${Ah(Qh,127&bh)}${Bh}${0===xh?"":` kind ${(0,Oh.b)(xh)}`}`,
            instance: String(bh),
            group: String(hh)
          }
        }
        case Vh.G.RenderInternal: {
          const Bh = Ah(wh, 255 & bh),
            xh = bh >>> 8 & 255;
          if (0 === xh) {
            const xh = lh(hh, bh);
            return null !== xh ? {
              words: ` ${Bh}`,
              instance: String(bh),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: xh
              }
            } : {
              words: ` ${Bh}`,
              instance: String(bh),
              group: String(hh)
            }
          }
          const Vh = Ah(fh, xh),
            kh = bh >>> 16;
          return {
            words: ` ${Bh} ${Vh} program ${(0,Oh.b)(kh)}`,
            instance: `${Bh} ${Vh} ${kh}`,
            group: Xh(xh, Vh, Bh),
            gpuDetails: {
              programFailure: Vh,
              program: String(kh)
            }
          }
        }
        case Vh.G.RenderSerialLinks: {
          if (rh(hh, bh)) {
            const hh = function(hh) {
              const bh = (bh, Bh) => (0, Oh.b)(hh >>> bh & (1 << Bh) - 1),
                Bh = hh >>> 30 & 1 ? " restored" : "";
              return `link census ${eh[15&hh]} linked ${bh(22,8)} failed ${bh(4,6)} retried ${bh(10,6)} fallback ${bh(16,6)}${Bh}`
            }(bh);
            return {
              words: ` ${hh}`,
              instance: String(15 & bh),
              group: "link census",
              gpuDetails: {
                linkCensus: hh
              }
            }
          }
          const Bh = 255 & bh;
          if (Bh === ph || void 0 !== Ih[Bh]) {
            const Vh = Ah(Fh, Bh),
              kh = Bh === ph ? function(hh) {
                var bh;
                const Bh = Jh(hh),
                  Vh = {
                    twinsTrip: null !== (bh = Sh(Bh)) && void 0 !== bh ? bh : String(Bh)
                  },
                  kh = xh.zc[(hh >>> 12 & 15) - 1];
                return void 0 !== kh && (Vh.twinsCall = kh, Vh.twinsCallMs = String(hh >>> 16)), Vh
              }(bh) : void 0;
            return {
              words: ` ${Vh}`,
              instance: String(Bh),
              group: String(hh),
              gpuDetails: {
                serialLinks: Vh,
                ...kh
              },
              countContext: kh
            }
          }
          const Vh = ch(hh, bh, sh),
            kh = ch(hh, bh, qh),
            vh = null !== Vh ? `underwater twins ready ${Vh} ms after view` : null !== kh ? `underwater twins slowest step ${kh} ms` : Ah(Fh, bh);
          return {
            words: ` ${vh}`,
            instance: String(bh),
            group: String(hh),
            gpuDetails: {
              serialLinks: vh
            }
          }
        }
        case Vh.G.RenderGlErrorAfterRestore: {
          const Bh = Ah(Uh, 65535 & bh),
            xh = bh >>> 16,
            Vh = 65535 !== xh;
          return {
            words: ` ${Bh}${Vh?` program ${(0,Oh.b)(xh)}`:""}`,
            instance: String(bh),
            group: String(hh),
            gpuDetails: Vh ? {
              glError: Bh,
              program: String(xh)
            } : {
              glError: Bh
            }
          }
        }
        default:
          return null
      }
    }
    const uh = 2,
      hb = new Map;

    function bb(hh) {
      let {
        group: bh,
        instance: Bh
      } = hh, xh = hb.get(bh);
      return void 0 === xh && (xh = [], hb.set(bh, xh)), !xh.includes(Bh) && (xh.length >= uh || (xh.push(Bh), !1))
    }

    function Bb() {
      return hb.size > 0
    }

    function xb() {
      hb.clear()
    }
  },
  42410: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Lh,
      f: () => Nh
    });
    var xh = Bh(6316),
      Vh = Bh(6322),
      kh = Bh(2329),
      Oh = Bh(23),
      vh = Bh(7197),
      Zh = Bh(6256),
      Rh = Bh(933),
      nh = Bh(34),
      oh = (Bh(6290), Bh(6298));
    const Wh = "lowFullModelDraw";

    function Th() {
      const hh = (0, Rh.x)(),
        bh = null === hh ? void 0 : function(hh) {
          return "adreno_6" === hh ? (0, oh.f)() ? .1 : 1 : "adreno_7" === hh ? .1 : void 0
        }(hh);
      return void 0 !== bh && function() {
        const hh = nh.e.getItem(Wh);
        if ("number" === typeof hh && hh >= 0 && hh < 1) return hh;
        const bh = Math.random();
        return nh.e.setItem(Wh, bh), bh
      }() >= bh
    }
    var Hh = Bh(8393),
      th = Bh(42419),
      fh = Bh(42427),
      Xh = Bh(10897);

    function Kh(hh, bh) {
      const Bh = fh.n[bh.policy];
      if (void 0 !== bh.builtIn) return hh.setShaderPackPreset((0, xh.f)(bh.builtIn, bh.plantless), Bh);
      const Vh = (0, Xh.e)(bh.variants);
      return hh.setShaderPack(Vh.variantFlags, Vh.hooks, Vh.moduleCodes, (0, fh.J)(bh.layers), Bh, bh.keepCircleShadows)
    }
    var mh = Bh(42433);
    const wh = 0,
      lh = 1,
      Ch = 2,
      ih = 3,
      Yh = 4,
      Qh = "shaderPack:failedToCompile";
    class Lh extends Error {
      constructor(hh) {
        super(`the shader pack can't run in this game: ${hh}`), this.messageKey = hh, this.name = "ShaderPackJoinError"
      }
    }
    let ph = !1;
    const dh = "strict";

    function Ih(hh) {
      var bh;
      return null !== (bh = hh.harnessPolicy) && void 0 !== bh ? bh : dh
    }
    class Jh {
      constructor(hh) {
        this.deps = hh, this.pagePack = void 0, this.loaded = null, this.policy = dh, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = hh.load().catch((bh => (hh.warn("the shader pack could not load: the game draws without it", bh), {
          status: "none"
        }))).then((async hh => (this.loaded = hh, "active" === hh.status && (this.handOverToPreviews(hh.pack, Ih(hh)), this.policy = await this.homePolicy(hh), this.handOver()), hh)))
      }
      async join(hh) {
        this.leave();
        const bh = this.game,
          [Bh, kh] = await Promise.all([this.pagePack, this.policyOf(hh)]);
        if (bh !== this.game || "none" === Bh.status || ph) return null;
        const Oh = "active" === Bh.status ? (0, xh.o)(Bh.pack, kh) : (0, Vh.p)(Bh.variants, kh);
        if (Oh && "active" === Bh.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (Oh) {
          const hh = this.cantRun(Bh, kh);
          if (null !== hh) return hh
        } else if ("blocked" === Bh.status || null === this.packCore()) return null;
        return this.policy = kh, this.handOver(), Oh && this.refused ? Qh : (this.joined = !0, this.offInThisGame = !Oh, null)
      }
      async joinWithoutGame() {
        this.leave();
        const hh = await this.pagePack;
        if ("active" !== hh.status || ph) return;
        const bh = Ih(hh);
        bh !== this.policy && (this.policy = bh, this.handOver())
      }
      async replay(hh) {
        var bh;
        const Bh = this.join(hh);
        this.replayGame = this.game;
        const xh = await Bh;
        null === xh ? (await (null === (bh = this.deps.looks) || void 0 === bh ? void 0 : bh.ensure(this.joinedGlLook()).catch((hh => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", hh)
        }))), this.playable()) : this.deps.failInGame(xh, !1)
      }
      cantRun(hh, bh) {
        const {
          noWebGpu: Bh
        } = this.deps, xh = this.packCore();
        if ("blocked" === hh.status) {
          return "shaderPack:failedUnchecked" === hh.messageKey && null === xh && Bh.noAdapter ? Bh.messageKey : hh.messageKey
        }
        return this.refused || this.failedPolicies.has(bh) ? Qh : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !ph
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const hh = this.codeInJoinedGame();
        return null === hh ? null : (0, mh.e)(hh, this.policy)
      }
      implInJoinedGame() {
        const hh = this.codeInJoinedGame();
        return null === hh ? null : (0, mh.b)(hh)
      }
      codeInJoinedGame() {
        var hh;
        return this.runsInJoinedGame() && "active" === (null === (hh = this.loaded) || void 0 === hh ? void 0 : hh.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(Qh);
          else {
            null !== this.couldntRun ? this.notify(vh.c, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [hh, bh] of this.fallbackPolicies) bh.has(this.policy) && this.notifyFallback(hh)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(hh) {
        for (const {
            code: bh,
            detail: Bh
          }
          of hh) {
          if (bh !== Hh.G.RenderShaderPackNotRun) continue;
          const hh = 255 & Bh;
          if (null === this.deps.looks || hh === ih) switch (hh) {
            case wh:
              this.refused = !0, this.failed();
              break;
            case lh:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case Ch:
            case Yh: {
              const bh = hh === Yh ? "sky" : "model";
              let Bh = this.fallbackPolicies.get(bh);
              Bh || (Bh = new Set, this.fallbackPolicies.set(bh, Bh)), Bh.add(this.policy), this.playing && this.notifyFallback(bh);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (ph) return;
        ph = !0, this.deps.droppedToClassic();
        const {
          looks: hh,
          core: bh,
          previews: Bh
        } = this.deps, xh = () => {
          for (const hh of [bh, Bh]) null !== hh && hh.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === hh) return void xh();
        (async () => {
          for (let Bh = 1;; Bh++) try {
            return void await hh.ensure("classic")
          } catch (bh) {
            if (3 === Bh) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", bh);
            await (0, kh.e)(2e3)
          }
        })().finally(xh)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(Qh) : this.failedWhileJoining = !0)
      }
      fail(hh) {
        const bh = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(hh, bh)
      }
      notifyFallback(hh) {
        this.notified.has(hh) || (this.notified.add(hh), this.notify(vh.i[hh].notice))
      }
      notify(hh, bh) {
        const Bh = this.game;
        this.deps.notify(hh, (() => Bh === this.game && this.joined), bh)
      }
      packCore() {
        const hh = this.loaded;
        return null === this.deps.looks || "active" === (null === hh || void 0 === hh ? void 0 : hh.status) && void 0 !== hh.pack.builtIn ? this.deps.core : null
      }
      handOver() {
        var hh;
        const bh = this.packCore();
        null !== bh && "active" === (null === (hh = this.loaded) || void 0 === hh ? void 0 : hh.status) && (Kh(bh, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(hh, bh) {
        const {
          previews: Bh
        } = this.deps;
        null === Bh || null !== this.deps.looks && void 0 === hh.builtIn || Kh(Bh, {
          ...hh,
          policy: bh
        })
      }
      homePolicy(hh) {
        const bh = this.deps.likelyGame();
        return null !== hh.harnessPolicy || null === bh ? Promise.resolve(Ih(hh)) : this.policyOf(bh)
      }
      policyOf(hh) {
        return this.deps.policyOf(hh).catch((hh => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", hh), dh)))
      }
    }
    const Sh = "wasmShaderPackNotice";
    let ah = !1;

    function Nh(hh, bh, Vh, kh, Rh) {
      let nh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const oh = "compatibility_mode" === (null === Rh || void 0 === Rh ? void 0 : Rh.reason),
        Wh = oh ? null : hh,
        Hh = oh ? null : bh,
        fh = Promise.all([Promise.resolve().then((() => Bh(6275))), Promise.resolve().then((() => Bh(6304)))]).then((hh => {
          let [{
            noteShaderPackPresetRenderer: bh
          }, {
            noteShaderPackPresetV2Renderer: Bh,
            presetV2RendererOf: xh
          }] = hh;
          bh((() => Promise.resolve(null !== Wh && "webgpu" === (null === Rh || void 0 === Rh ? void 0 : Rh.backend)))), Bh(xh(null !== Wh, Rh))
        })).catch((hh => {
          kh("the shader pack preset test could not load", hh)
        }));
      return ah || (ah = !0, Oh.i.subscribe(Sh, (hh => {
        let {
          translationKey: bh,
          stillCurrent: Bh,
          reasonKey: xh
        } = hh;
        Bh() && Oh.i.OW("chat", (0, vh.l)(bh, xh))
      }))), new Jh({
        load: async () => (await fh, async function(hh, bh) {
          const {
            shaderPackPage: Vh,
            harnessShaderPackMode: kh
          } = await Bh.e(166).then((() => Bh(42699))), Oh = await Vh.load();
          if ("active" !== Oh.status) return Oh;
          const {
            pack: vh
          } = Oh;
          if (void 0 !== vh.builtIn) {
            if (null !== hh) {
              if (ph) return {
                status: "none"
              };
              try {
                await hh.ensure("low")
              } catch (Rh) {
                return bh("WebGL2's built-in Low look did not load: the page draws the default's", Rh), {
                  status: "none"
                }
              }
            }
            const Bh = (0, xh.l)(vh.builtIn) && (null !== hh || Th());
            return {
              status: "active",
              pack: {
                builtIn: vh.builtIn,
                plantless: Bh
              },
              harnessPolicy: kh()
            }
          }
          const {
            shaderPackTextures: Zh
          } = await Bh.e(167).then((() => Bh(10894)));
          return {
            status: "active",
            pack: {
              variants: vh.variants,
              layers: Zh().layers,
              keepCircleShadows: vh.keepCircleShadows
            },
            harnessPolicy: kh()
          }
        }(nh, kh)),
        policyOf: gh,
        likelyGame: th.i,
        core: Wh,
        previews: Hh,
        noWebGpu: Vh,
        notify: (hh, bh, Bh) => {
          const xh = {
            translationKey: hh,
            stillCurrent: bh,
            reasonKey: Bh
          };
          Oh.i.OW(Sh, xh, !0)
        },
        failInGame: (hh, bh) => {
          bh && Promise.all([Bh.e(166), Bh.e(328)]).then((() => Bh(44544))).then((hh => {
            let {
              reportShaderPackFailedInGame: bh
            } = hh;
            bh()
          })).catch((hh => {
            kh("the shader pack's failure could not be reported", hh)
          })), Oh.i.OW(vh.f, hh)
        },
        looks: nh,
        droppedToClassic: () => {
          (0, Zh.e)(), Promise.all([Bh.e(166), Bh.e(328)]).then((() => Bh(44544))).then((hh => {
            let {
              reportLowDroppedToClassic: bh
            } = hh;
            bh()
          })).catch((hh => {
            kh("the built-in Low's drop to the default look could not be reported", hh)
          }))
        },
        warn: kh
      })
    }
    async function gh(hh) {
      var bh;
      const [{
        shaderPackPage: xh,
        harnessShaderPackMode: Vh
      }, {
        getShaderPackPolicy: kh
      }] = await Promise.all([Bh.e(166).then((() => Bh(42699))), Bh.e(329).then((() => Bh(54832)))]);
      return await xh.load(), null !== (bh = Vh()) && void 0 !== bh ? bh : kh(hh)
    }
  },
  42335: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh,
      e: () => kh
    });
    var xh = Bh(8389);
    const Vh = new Map([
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

    function kh(hh) {
      const bh = Vh.get(hh >>> xh.Fd.STORE_SHIFT);
      return void 0 === bh ? "unnamed store full" : `${bh} full at ${hh&xh.Fd.ROWS}`
    }

    function Oh(hh) {
      return "store " + (hh >>> xh.Fd.STORE_SHIFT)
    }
  },
  42454: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh,
      h: () => fh,
      l: () => Zh,
      n: () => Rh,
      r: () => nh,
      u: () => Wh
    });
    var xh = Bh(42076),
      Vh = Bh(42461);
    const kh = "atlas:",
      Oh = 3e4;
    class vh extends Error {
      constructor(hh, bh) {
        super(`fetching ${hh} answered HTTP ${bh}`), this.url = hh, this.status = bh, this.name = "TerrainTextureFetchError"
      }
    }

    function Zh(hh) {
      if (!hh.startsWith(kh)) return null;
      const bh = Number(hh.slice(kh.length));
      return Number.isInteger(bh) && bh >= 0 ? bh : null
    }
    async function Rh() {
      const hh = await Bh.e(9).then((() => Bh(40021)));
      return {
        atlasSheets: hh.blockAtlasUrls,
        texture: bh => {
          var Bh, xh, kh;
          return null !== (Bh = null !== (xh = null !== (kh = hh.animatedBlockTextures[bh]) && void 0 !== kh ? kh : hh.rotatedBlockTextures[bh]) && void 0 !== xh ? xh : Vh.b[bh]) && void 0 !== Bh ? Bh : null
        }
      }
    }
    async function nh(hh) {
      const bh = new AbortController,
        Bh = setTimeout((() => {
          bh.abort(new DOMException(`${hh} took over ${Oh} ms`, "TimeoutError"))
        }), Oh);
      let xh;
      try {
        const Bh = await fetch(hh, {
          signal: bh.signal
        });
        if (!Bh.ok) throw new vh(hh, Bh.status);
        xh = await Bh.blob()
      } finally {
        clearTimeout(Bh)
      }
      const Vh = await createImageBitmap(xh, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return Wh(Vh)
      } finally {
        Vh.close()
      }
    }
    const oh = 8192;

    function Wh(hh) {
      const {
        width: bh,
        height: Bh
      } = hh, Vh = Math.max(1, Math.min(Bh, oh)), kh = (0, xh.f)(bh, Vh, {
        willReadFrequently: !0
      });
      if (!kh) throw new Error("no 2D context to read the texture back");
      kh.globalCompositeOperation = "copy";
      const Oh = new Uint8Array(bh * Bh * 4);
      for (let xh = 0; xh < Bh; xh += Vh) {
        const vh = Math.min(Vh, Bh - xh);
        kh.drawImage(hh, 0, xh, bh, vh, 0, 0, bh, vh), Oh.set(kh.getImageData(0, 0, bh, vh).data, xh * bh * 4)
      }
      return {
        width: bh,
        height: Bh,
        pixels: Oh
      }
    }
    async function Th(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nh;
      const xh = [],
        Vh = await Promise.all(hh.map((async hh => {
          var Vh, Oh;
          const vh = null !== (Vh = null === (Oh = bh.decoded) || void 0 === Oh ? void 0 : Oh.call(bh, hh)) && void 0 !== Vh ? Vh : null,
            Rh = null === vh ? function(hh, bh) {
              if (hh.startsWith(kh)) {
                var Bh;
                const xh = Zh(hh);
                return null === xh ? null : null !== (Bh = bh.atlasSheets[xh]) && void 0 !== Bh ? Bh : null
              }
              return bh.texture(hh)
            }(hh, bh) : null,
            nh = null !== vh && void 0 !== vh ? vh : null === Rh ? null : Bh(Rh);
          if (null === nh) return xh.push({
            name: hh,
            url: Rh,
            error: new Error(`no URL for terrain texture ${hh}`)
          }), null;
          try {
            const bh = await nh;
            if (bh.pixels.byteLength !== bh.width * bh.height * 4) throw new Error(`decoded ${bh.pixels.byteLength} bytes for ${bh.width}x${bh.height} texels`);
            return {
              name: hh,
              texture: bh
            }
          } catch (oh) {
            return xh.push({
              name: hh,
              url: Rh,
              error: oh
            }), null
          }
        }))),
        Oh = Vh.filter((hh => null !== hh)),
        vh = new Uint32Array(2 * Oh.length);
      Oh.forEach(((hh, bh) => {
        let {
          texture: Bh
        } = hh;
        vh[2 * bh] = Bh.width, vh[2 * bh + 1] = Bh.height
      }));
      return {
        handOver: {
          names: Oh.map((hh => {
            let {
              name: bh
            } = hh;
            return bh
          })),
          textures: Oh.map((hh => {
            let {
              texture: bh
            } = hh;
            return bh.pixels
          })),
          sizes: vh
        },
        failures: xh
      }
    }
    const Hh = [2e3, 1e4, 3e4, 6e4, 12e4];

    function th() {}
    class fh {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hh,
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = hh, this.retryMs = bh, this.keepBelow = Bh, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rh,
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const xh = ++this.started,
          Vh = {
            decode: Bh.decode,
            wholeAtlas: Bh.wholeAtlas
          };
        return this.loadAndHandOver(bh, Vh, hh, (() => {
          var hh;
          return xh < this.landed || !1 === (null === (hh = Bh.wanted) || void 0 === hh ? void 0 : hh.call(Bh))
        }), {
          onTaken: (hh, Bh) => {
            this.landed = xh, this.current = {
              mine: xh,
              sources: bh,
              load: Vh,
              ZW: hh,
              failed: Bh
            }
          }
        })
      }
      restore(hh) {
        var bh;
        const Bh = this.current;
        if (null === Bh) return Promise.resolve(null);
        if ((null === (bh = this.restoring) || void 0 === bh ? void 0 : bh.mine) === Bh.mine) return this.restoring.done;
        const xh = {
          mine: Bh.mine,
          done: this.restoreLanded(Bh, hh).finally((() => {
            this.restoring === xh && (this.restoring = null)
          }))
        };
        return this.restoring = xh, xh.done
      }
      async restoreLanded(hh, bh) {
        const Bh = () => this.landed !== hh.mine,
          {
            ZW: xh
          } = hh;
        if (null !== xh) return this.stopped() ? null : this.core.setTerrainTextures(xh.names, xh.textures, xh.sizes);
        let Vh = bh;
        for (let kh = 0;; kh++) {
          const bh = this.retryMs.at(kh),
            xh = {
              allOrNothingExcept: void 0 === bh ? void 0 : hh.failed
            },
            Oh = await this.loadAndHandOver(hh.sources, hh.load, Vh, Bh, xh);
          if (!1 !== Oh || void 0 === bh || this.stopped()) return Oh;
          if (Vh = th, await new Promise((hh => {
              setTimeout(hh, bh)
            })), Bh()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(hh, bh, Bh, xh) {
        let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const kh = this.core.terrainTextureNames();
        var Oh;
        if (0 === kh.length) return null === (Oh = Vh.onTaken) || void 0 === Oh || Oh.call(Vh, null, new Set), !0;
        let vh, Rh;
        try {
          vh = await hh(), Rh = await Th(kh, vh, bh.decode)
        } catch (fh) {
          return xh() ? null : (Bh({
            name: null,
            url: null,
            error: fh
          }), !1)
        }
        if (xh() || this.stopped()) return null;
        for (const Zh of Rh.failures) Bh(Zh);
        const nh = Vh.allOrNothingExcept;
        if (void 0 !== nh && Rh.failures.some((hh => {
            let {
              name: bh
            } = hh;
            return null === bh || !nh.has(bh)
          })) || !0 === bh.wholeAtlas && Rh.failures.some((hh => {
            let {
              name: bh
            } = hh;
            return null === bh || null !== Zh(bh)
          }))) return !1;
        const {
          handOver: oh
        } = Rh, Wh = function(hh) {
          return hh.textures.reduce(((hh, bh) => hh + bh.byteLength), 0)
        }(oh) < this.keepBelow, Hh = this.core.setTerrainTextures(oh.names, oh.textures, oh.sizes, Wh ? void 0 : () => {
          !async function(hh, bh) {
            await bh;
            for (const {
                buffer: xh
              }
              of hh) {
              const hh = xh;
              var Bh;
              if (!hh.detached) null === (Bh = hh.transfer) || void 0 === Bh || Bh.call(hh, 0)
            }
          }(oh.textures, vh.heldUntil)
        });
        if (Hh) {
          var th;
          const hh = new Set(Rh.failures.flatMap((hh => {
            let {
              name: bh
            } = hh;
            return null === bh ? [] : [bh]
          })));
          null === (th = Vh.onTaken) || void 0 === th || th.call(Vh, Wh ? oh : null, hh)
        }
        return Hh
      }
    }
  },
  42485: (hh, bh, Bh) => {
    function xh(hh) {
      return "fetch" === hh || "timeout" === hh || "integrity" === hh ? "download" : "browser"
    }
    Bh.d(bh, {
      b: () => Vh,
      d: () => Wh,
      g: () => Th,
      h: () => th,
      i: () => oh,
      k: () => nh,
      l: () => Hh,
      m: () => xh,
      p: () => Rh
    });
    const Vh = "https://discord.gg/playbloxd",
      kh = {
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
      Oh = {
        first: "wasmUnsupported:graphicsLostHelpApp",
        still: "wasmUnsupported:stillBlockedHelpApp"
      },
      vh = {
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
          iphone: kh.iphone,
          chromebook: kh.chromebook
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

    function Zh(hh, bh, Bh) {
      return "noContext" === hh || "openBrowser" === bh ? kh[bh] : "app" === bh ? Oh : vh[Bh]["iphone" === bh || "chromebook" === bh ? bh : "closeBrowser"]
    }

    function Rh(hh, bh) {
      const Bh = "app" === bh;
      return "download" === hh ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === hh || "noContext" === hh || "graphicsLost" === hh ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${hh}Title`,
        help: "memory" === hh ? "wasmUnsupported:memory" + (Bh ? "HelpApp" : "Help") : Zh(hh, bh, "last").first,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back",
        ..."memory" !== hh && {
          noGraphics: hh
        }
      } : {
        icon: "face-dizzy",
        title: Bh ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Bh ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === hh ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function nh(hh, bh) {
      return {
        ...Rh(hh, bh),
        help: Zh(hh, bh, "last").still
      }
    }

    function oh(hh, bh, Bh) {
      let {
        stillNone: xh,
        keepsTrying: Vh,
        framed: kh
      } = Bh;
      const Oh = Zh(hh, bh, kh ? "framed" : "waiting"),
        vh = {
          ...Rh(hh, bh),
          help: xh ? Oh.still : Oh.first
        };
      return Vh ? {
        ...vh,
        note: "wasmUnsupported:keepsTrying"
      } : vh
    }

    function Wh(hh, bh) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: bh ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: hh.code
        },
        discordLink: bh,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function Th(hh, bh, Bh) {
      const xh = bh ? "wasmScreens:glOpenLostHelpApp" : Bh ? "wasmScreens:glOpenLostHelp" : "wasmScreens:glOpenLostHelpNoDiscord";
      return {
        ...Wh(hh, Bh),
        help: xh
      }
    }

    function Hh() {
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

    function th(hh, bh, Bh) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: Bh ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: hh.reason
        },
        discordLink: null === hh.name,
        confirm: bh ? "general:reconnect" : hh.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  42318: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh,
      g: () => Rh
    });
    var xh = Bh(87),
      Vh = Bh(7361);
    const kh = "webgpuPipeline";

    function Oh(hh) {
      return hh.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let vh = null;

    function Zh() {
      if (null === vh) try {
        hh = (0, xh.getBrowserName)(), bh = (0, xh.getBrowserVersion)(), Bh = (0, xh.getOperatingSystem)(), Vh = (0, xh.getOperatingSystemVersion)(), vh = `${hh.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===bh?"unknown":Oh(bh)}-${Bh}${void 0===Vh?"":`_${Oh(Vh)}`}`
      } catch (kh) {
        console.warn("The user agent couldn't be read for its browser code", kh), vh = "unknown"
      }
      var hh, bh, Bh, Vh;
      return vh
    }

    function Rh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const bh = `WGPU-${Zh()}`,
        xh = (hh, xh) => {
          const {
            reason: Oh,
            message: vh
          } = xh, Zh = String(vh);
          if ((0, Vh.u)(Oh, Zh)) return;
          const Rh = {
            pipeline: null !== hh && void 0 !== hh ? hh : "",
            reason: String(Oh),
            browserMessage: Zh
          };
          Promise.resolve().then((() => Bh(42302))).then((hh => {
            let {
              reportCrash: Bh
            } = hh;
            Bh({
              kind: "coreError",
              code: bh,
              site: kh,
              fatal: !1,
              message: `${Rh.pipeline} ${Rh.reason}: ${Rh.browserMessage}`,
              details: Rh,
              error: xh
            })
          })).catch((hh => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", hh)
          }))
        },
        Oh = hh.createRenderPipelineAsync;
      hh.createRenderPipelineAsync = function(hh) {
        return Oh.call(this, hh).catch((bh => {
          throw xh(hh.label, bh), bh
        }))
      };
      const vh = hh.createComputePipelineAsync;
      hh.createComputePipelineAsync = function(hh) {
        return vh.call(this, hh).catch((bh => {
          throw xh(hh.label, bh), bh
        }))
      }
    }
  },
  8533: (hh, bh, Bh) => {
    Bh.d(bh, {
      B: () => Hh,
      C: () => th,
      D: () => kh,
      E: () => vh,
      H: () => Rh,
      b: () => Oh,
      f: () => Vh,
      j: () => oh,
      l: () => Wh,
      p: () => fh,
      q: () => Zh,
      u: () => xh,
      y: () => Th
    });
    const xh = ["public", "unlisted", "private"],
      Vh = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      kh = 20,
      Oh = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      vh = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Zh = ["default", "customSchematic"],
      Rh = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      nh = ["survival", "peaceful", "creative"],
      oh = ["default", "flat", "twoDimensions", "skyGrid"],
      Wh = ["dayNight", "fallDamage", "survivalGuns"],
      Th = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function Hh(hh) {
      return nh.includes(hh)
    }

    function th(hh) {
      return oh.includes(hh)
    }
    const fh = ["global", "perLobby", "none"]
  },
  10897: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => dh,
      f: () => Ih,
      h: () => Qh,
      j: () => Yh
    });
    var xh = Bh(6322);
    const Vh = 8,
      kh = 3,
      Oh = 1,
      vh = 2,
      Zh = 4,
      Rh = 8,
      nh = 16,
      oh = 32,
      Wh = 64,
      Th = 128,
      Hh = 256,
      th = 512,
      fh = 1024,
      Xh = 2048,
      Kh = 4096,
      mh = 16384,
      wh = 32768,
      lh = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", xh.k, xh.g];

    function Ch(hh) {
      if (!hh) return 0;
      const bh = lh.indexOf(hh);
      if (bh <= 0) throw new Error(`"${hh}" is not a shader pack hook function`);
      return bh
    }

    function ih(hh) {
      if (0 === hh) return null;
      const bh = lh[hh];
      if (void 0 === bh) throw new Error(`${hh} is not a shader pack hook function id`);
      return bh
    }

    function Yh(hh) {
      const bh = xh.d.length;
      return {
        strict: hh >= bh,
        program: xh.d[hh % bh]
      }
    }

    function Qh(hh) {
      return Number(hh.strict) * xh.d.length + xh.d.indexOf(hh.program)
    }

    function Lh(hh) {
      return "" === hh ? [] : hh.split(" ")
    }

    function ph(hh) {
      if (null === hh) return 0;
      if (hh === xh.k) return Hh;
      if (hh === xh.g) return th;
      throw new Error(`"${hh}" is not what bloxdSky calls`)
    }

    function dh(hh) {
      const bh = {
        variantFlags: new Uint16Array(Vh),
        hooks: new Uint8Array(Vh * kh),
        moduleCodes: Array(Vh).fill(""),
        reads: Array(2 * Vh).fill("")
      };
      for (const Bh of hh) {
        const hh = Qh(Bh.key),
          xh = (hh, bh) => null === Bh.hooks.surface || Bh.reads.fragment.includes(hh) ? 0 : bh;
        bh.variantFlags[hh] = (Bh.sceneDepth ? Oh : 0) | (Bh.movesVertices ? vh : 0) | (Bh.sunShadow ? Zh : 0) | (Bh.airShadow ? Rh : 0) | (Bh.discards ? nh : 0) | xh("localPosition", oh) | xh("enchantSpeed", Wh) | xh("enchantTier", Th) | ph(Bh.sky) | (Bh.noise ? fh : 0) | (Bh.stars ? Xh : 0) | (Bh.fogsLast ? Kh : 0) | (Bh.texel ? mh : 0) | (Bh.skyCells ? wh : 0), bh.hooks[hh * kh] = Ch(Bh.hooks.vertex), bh.hooks[hh * kh + 1] = Ch(Bh.hooks.surface), bh.hooks[hh * kh + 2] = Ch(Bh.hooks.light), bh.moduleCodes[hh] = Bh.moduleCode, bh.reads[2 * hh] = Bh.reads.vertex.join(" "), bh.reads[2 * hh + 1] = Bh.reads.fragment.join(" ")
      }
      if (hh.some((hh => void 0 !== hh.retryModuleCode))) {
        const Bh = Array(Vh).fill("");
        for (const bh of hh) Bh[Qh(bh.key)] = bh.retryModuleCode ?? "";
        bh.moduleCodes.push(...Bh)
      }
      return bh
    }

    function Ih(hh) {
      const {
        hooks: bh,
        moduleCodes: Bh,
        reads: oh
      } = hh;
      return Array.from(hh.variantFlags, ((hh, Wh) => {
        const Th = Wh * kh,
          lh = Bh[Vh + Wh];
        return {
          key: Yh(Wh),
          hooks: {
            vertex: ih(bh[Th]),
            surface: ih(bh[Th + 1]),
            light: ih(bh[Th + 2])
          },
          moduleCode: Bh[Wh],
          sceneDepth: 0 !== (hh & Oh),
          sunShadow: 0 !== (hh & Zh),
          airShadow: 0 !== (hh & Rh),
          movesVertices: 0 !== (hh & vh),
          discards: 0 !== (hh & nh),
          sky: 0 !== (hh & Hh) ? xh.k : 0 !== (hh & th) ? xh.g : null,
          noise: 0 !== (hh & fh),
          stars: 0 !== (hh & Xh),
          fogsLast: 0 !== (hh & Kh),
          texel: 0 !== (hh & mh),
          skyCells: 0 !== (hh & wh),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Bh[Wh]),
          reads: {
            vertex: Lh(oh[2 * Wh]),
            fragment: Lh(oh[2 * Wh + 1])
          },
          ...lh ? {
            retryModuleCode: lh
          } : {}
        }
      }))
    }
  },
  42427: (hh, bh, Bh) => {
    Bh.d(bh, {
      C: () => vh,
      D: () => Zh,
      H: () => Oh,
      J: () => mh,
      L: () => fh,
      M: () => Xh,
      P: () => Kh,
      e: () => Vh,
      g: () => xh,
      j: () => th,
      k: () => Th,
      n: () => wh,
      r: () => nh,
      s: () => oh,
      v: () => kh,
      z: () => Rh
    });
    const xh = 3,
      Vh = 0,
      kh = 1,
      Oh = 2,
      vh = {
        uniform: 3,
        WH: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Zh = 10,
      Rh = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      nh = {
        texture: 14,
        sampler: 15
      },
      oh = 256,
      Wh = "BloxdPackInputs",
      Th = "bloxdPackInputs",
      Hh = [{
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
      th = 80;

    function fh() {
      const hh = Hh.map((hh => {
          let {
            name: bh,
            type: Bh
          } = hh;
          return `    ${bh}: ${Bh},\n`
        })).join(""),
        bh = `@group(${xh})`,
        Bh = nh;
      return `struct ${Wh} {\n${hh}}\n${bh} @binding(${Vh}) var<uniform> ${Th}: ${Wh};\n${bh} @binding(${Bh.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${bh} @binding(${Bh.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function Xh() {
      const hh = new Uint8Array(oh * oh * 4);
      for (let bh = 0; bh < hh.length; bh++) {
        let Bh = bh ^ bh >>> 16;
        Bh = Math.imul(Bh, 2146121005), Bh ^= Bh >>> 15, Bh = Math.imul(Bh, 2221713035), hh[bh] = (Bh ^ Bh >>> 16) >>> 24
      }
      return hh
    }

    function Kh(hh, bh) {
      const Bh = new DataView(hh, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, th),
        [xh, Vh, kh, Oh, vh, Zh] = Hh;
      Bh.setFloat32(xh.offset, bh.seconds, !0), Bh.setUint32(Vh.offset, bh.lit ? 1 : 0, !0);
      for (let Rh = 0; Rh < 3; Rh++) Bh.setInt32(kh.offset + 4 * Rh, bh.renderOffset[Rh], !0), Bh.setFloat32(Oh.offset + 4 * Rh, bh.sunDirection[Rh], !0), Bh.setFloat32(vh.offset + 4 * Rh, bh.eyePosition[Rh], !0), Bh.setFloat32(Zh.offset + 4 * Rh, bh.shadowDirection[Rh], !0)
    }

    function mh(hh) {
      const bh = new Uint32Array(Math.max(1, hh.length));
      return hh.forEach(((hh, Bh) => {
        let {
          id: xh,
          rotation: Vh
        } = hh;
        bh[Bh] = 65535 & xh | (3 & Vh) << 16
      })), bh
    }
    const wh = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  42494: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh,
      d: () => kh,
      e: () => Zh,
      f: () => Oh,
      j: () => Vh
    });
    const xh = /^alloc_failed (\d+) bytes$/;

    function Vh(hh, bh) {
      return kh(hh, bh) ? `trap=alloc_failed ${bh} bytes` : `trap=${hh}`
    }

    function kh(hh, bh) {
      return "unreachable" === hh && bh > 0
    }

    function Oh(hh, bh, Bh) {
      const xh = function(hh) {
        return hh instanceof WebAssembly.RuntimeError ? /unreachable/i.test(hh.message) ? "unreachable" : /out of bounds/i.test(hh.message) ? "out_of_bounds" : "runtime_error" : (hh instanceof RangeError || hh instanceof Error && "InternalError" === hh.name) && /call stack|recursion/i.test(hh.message) ? "stack_overflow" : "js_error"
      }(hh);
      if ("unreachable" !== xh) return {
        kind: xh,
        panic: null,
        refusedBytes: 0
      };
      const Vh = bh(),
        kh = Bh();
      return {
        kind: xh,
        panic: kh > 0 ? null : Vh,
        refusedBytes: kh
      }
    }
    const vh = 300;

    function Zh(hh) {
      return hh.replace(/\s*\n\s*/g, " / ").slice(0, vh)
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);