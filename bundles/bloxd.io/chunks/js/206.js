export const id = 206;
export const ids = [206];
export const modules = {
  13429: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi,
      h: () => Gi,
      k: () => mi,
      l: () => vi,
      m: () => Si,
      p: () => Di,
      r: () => Pi
    });
    var ei = Ui(914),
      Ri = Ui(7387);

    function Wi(ii) {
      return mi(ii) === ei.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function mi(ii) {
      return "object" === typeof ii && null !== ii ? ii.code : void 0
    }
    const li = new Set([ei.d.failedConnectionArgs.code, ei.d.failedConnectionArgs2.code, ei.d.failedConnectionArgs4.code, ei.d.failedConnectionArgs5.code]);

    function Gi(ii) {
      return "refused" === (null === ii || void 0 === ii ? void 0 : ii.at) && li.has(ii.code)
    }
    let Ii = 0;

    function vi() {
      return Ii++, 1 === Ii ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Si(ii) {
      var ui;
      return null !== (ui = Object.keys(Ri.c).find((ui => Ri.c[ui] === ii))) && void 0 !== ui ? ui : null
    }

    function Pi(ii) {
      return "notWhitelisted" === ii ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Di = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  41878: (ii, ui, Ui) => {
    function ei(ii) {
      return String(ii).replace(/\d/g, (ii => String.fromCharCode(97 + Number(ii))))
    }
    Ui.d(ui, {
      c: () => ei
    })
  },
  41911: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi,
      f: () => mi
    });
    var ei = Ui(41901);
    const Ri = ["boot", "core_ready", "joined"];
    class Wi {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = ii, this.frames = ui, this.onOver = Ui, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = ii, this.step = Ui, this.stepAtMs = ii, ui || this.show(ii), !0)
      }
      reach(ii, ui) {
        !this.open || Ri.indexOf(ii) <= Ri.indexOf(this.step) || (this.step = ii, this.stepAtMs = ui, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(ui - this.visibleFromMs, 0), this.visibleFromMs = ui, this.gap.restart(ui)))
      }
      pageShown(ii) {
        this.open && null === this.visibleFromMs && this.show(ii)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(ii, ui) {
        var Ui, ei, Ri, Wi;
        const mi = this.startMs;
        if (null === mi || this.over) return null;
        const li = null === this.visibleFromMs ? 0 : Math.max(ui - this.visibleFromMs, 0);
        if (this.visibleMs + li < 2e3) return "hidden" !== ii ? this.done() : null !== this.visibleFromMs && (this.hide(ui), this.hides++), null;
        const Gi = null === this.visibleFromMs ? null : this.gap.seen(ui),
          Ii = {
            end: ii,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + li,
            visibleMs: this.visibleMs + li,
            waitedMs: Math.max(ui - mi, 0),
            stepWaitedMs: Math.max(ui - this.stepAtMs, 0),
            hides: this.hides,
            page: null === Gi ? "" : this.gap.words(!1, ui),
            seenMs: null !== (Ui = null === Gi || void 0 === Gi ? void 0 : Gi.spanMs) && void 0 !== Ui ? Ui : 0,
            rafs: null !== (ei = null === Gi || void 0 === Gi ? void 0 : Gi.rafs) && void 0 !== ei ? ei : 0,
            timers: null !== (Ri = null === Gi || void 0 === Gi ? void 0 : Gi.timers) && void 0 !== Ri ? Ri : 0,
            timerGapMs: null !== (Wi = null === Gi || void 0 === Gi ? void 0 : Gi.longestGapMs) && void 0 !== Wi ? Wi : 0
          };
        return this.done(), Ii
      }
      show(ii) {
        this.visibleFromMs = ii, this.gap.restart(ii), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(ii) {
        if (null === this.visibleFromMs) return;
        const ui = Math.max(ii - this.visibleFromMs, 0);
        this.visibleMs += ui, this.stepVisibleMs += ui, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function mi(ii, ui) {
      const Ui = [
        ["", `boot unshown, ${ii.step}, ended ${ii.end}`], ...ui.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...ui.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === ui.videoAd ? [] : [
          [", ", `ad:${ui.videoAd}`]
        ],
        [", ", `step visible ${(0,ei.n)(ii.stepVisibleMs)}`],
        [", ", `visible ${(0,ei.n)(ii.visibleMs)}`], ...ii.page.split(" ").filter((ii => "" !== ii)).map(((ii, ui) => [0 === ui ? ", " : " ", ii])), [", ", `waited ${(0,ei.n)(ii.waitedMs)}`], ...ii.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, ei.h)(Ui)
    }
  },
  41934: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi,
      g: () => Ii,
      h: () => li,
      l: () => Wi
    });
    var ei = Ui(914),
      Ri = Ui(3450);

    function Wi(ii) {
      const ui = ii.endsWith(ei.j);
      return {
        text: (ui ? ii.slice(0, -ei.j.length) : ii) || null,
        dropsCache: ui
      }
    }
    const mi = "Either your internet isn't working or this is a bug.";

    function li(ii, ui) {
      const Ui = Ii(ii);
      return null !== Ui.name && "" === ei.d[Ui.name].text && null !== ui ? ui : Ui.reason
    }
    const Gi = "You were removed from the game.";

    function Ii(ii) {
      var ui;
      let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Wi = null !== (ui = Object.keys(ei.d).find((ui => ei.d[ui].code === ii))) && void 0 !== ui ? ui : null;
      if (null === Wi) return {
        code: ii,
        name: Wi,
        reason: null !== Ui && void 0 !== Ui ? Ui : `${mi}\nCode: ${ii}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: li,
        canReconnect: Ii = !1
      } = ei.d[Wi], vi = ii === ei.d.outdatedVersion.code || ii === ei.d.loadRecaptchaError.code;
      return {
        code: ii,
        name: Wi,
        reason: "" !== li ? li : null !== Ui && void 0 !== Ui ? Ui : ii === ei.d.gameOrPluginKick.code ? Gi : `Code: ${ii}`,
        canReconnect: Ii,
        automaticallyReconnect: (0, Ri.r)(ii),
        requiresRefresh: vi
      }
    }
  },
  41884: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei,
      f: () => vi,
      h: () => mi,
      i: () => Ri,
      l: () => li,
      m: () => Ii
    });
    class ei extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Ri(ii) {
      return ii instanceof RangeError && /call stack/i.test(ii.message) || ii instanceof Error && "InternalError" === ii.name && /recursion/i.test(ii.message)
    }
    const Wi = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function mi(ii) {
      var ui;
      return ii instanceof WebAssembly.RuntimeError || ii instanceof ei || Ri(ii) && Wi.test(null !== (ui = ii.stack) && void 0 !== ui ? ui : "")
    }

    function li(ii, ui) {
      if (mi(ii)) throw ii;
      console.error(ui, ii)
    }

    function Gi(ii, ui, Ui, Ri, Wi) {
      if (ui % Ri !== 0 || ui + Ui > ii.byteLength) throw new ei(`${Wi}: ${Ui} bytes at ${ui}, ${Ri}-aligned, outside ${ii.byteLength} bytes of memory`)
    }

    function Ii(ii, ui, Ui, ei, Ri) {
      return 0 === Ui ? null : (Gi(ui, Ui, ei * ii.BYTES_PER_ELEMENT, ii.BYTES_PER_ELEMENT, Ri), new ii(ui, Ui, ei))
    }

    function vi(ii, ui, Ui, ei, Ri) {
      return 0 === ui ? null : (Gi(ii, ui, Ui, ei, Ri), new DataView(ii, ui, Ui))
    }
  },
  41986: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei
    });
    const ei = {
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
  41862: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Zi,
      h: () => Xi,
      k: () => Pi,
      n: () => Si
    });
    const ei = 2e3,
      Ri = "unavailable";
    let Wi = () => Promise.resolve().then((() => Ui(2401))),
      mi = null,
      li = null,
      Gi = Ii();

    function Ii() {
      let ii = () => {};
      return {
        promise: new Promise((ui => {
          ii = () => {
            ui(null)
          }
        })),
        resolve: ii
      }
    }

    function vi() {
      if (null === mi) {
        const ii = Wi();
        mi = ii, ii.then((ui => {
          mi === ii && (li = ui)
        }), (() => {
          mi === ii && (mi = null)
        }))
      }
      return mi
    }

    function Si() {
      vi().catch((() => {}))
    }

    function Pi() {
      Gi.resolve()
    }

    function Di(ii, ui, Ui, ei) {
      if (null === ii) return {
        errorKind: ui,
        fingerprint: Ri,
        dedupe: `${ui}|${ei}`
      };
      const {
        fingerprint: Wi
      } = ii.clientErrorKey(ui, Ui, ei);
      return {
        errorKind: ui,
        fingerprint: Wi,
        dedupe: Wi
      }
    }

    function Zi(ii, ui, Ui, ei) {
      return null === li ? ei ? (Si(), Di(null, ii, ui, Ui)) : null : Di(li, ii, ui, Ui)
    }
    async function Xi(ii, ui, Ui) {
      let Ri;
      const Wi = new Promise((ii => {
        Ri = setTimeout((() => {
          ii(null)
        }), ei)
      }));
      try {
        return Di(await Promise.race([vi(), Wi, Gi.promise]), ii, ui, Ui)
      } catch {
        return Di(null, ii, ui, Ui)
      } finally {
        clearTimeout(Ri)
      }
    }
  },
  41858: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      BUILT_IN_ANIMATIONS_SITE: () => Yu,
      CAMERA_DIRECTOR_SITE: () => qu,
      CORE_ERRORS_SITE: () => Gu,
      EVENT_OVERFLOW_SITE: () => zu,
      FIRST_VIEW_SITE: () => Ou,
      GraphicsLostError: () => nU,
      HIDDEN_KILL_RETRY_WORDS: () => je,
      HIDDEN_RESTORE_FALLBACK_WORDS: () => ke,
      JOIN_SITE: () => vu,
      LEAVE_SITE: () => Su,
      MAIN_THREAD_SITE: () => tu,
      MODEL_FEED_SITE: () => Pu,
      MODEL_POOL_SITE: () => Du,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => ku,
      NON_FATAL_REPORTS_PER_SESSION: () => pu,
      PIXEL_N_CHANGE_MEASUREMENT: () => Ye,
      PREVIEW_ANIMATIONS_SITE: () => Qu,
      QUALITY_STEPS_SITE: () => hu,
      RENDER_RELOAD_SITE: () => Xu,
      REQUEST_DEVICE_SITE: () => Tu,
      TEXTURE_NAMES_SITE: () => Zu,
      TEXTURE_PACK_FEED_SITE: () => du,
      TEXTURE_PACK_SWAP_SITE: () => su,
      TurnstilePageError: () => aU,
      WASM_LOAD_SITE: () => Iu,
      countRenderLost: () => Ee,
      crashError: () => RU,
      crashReportsSettled: () => XU,
      deviceLossFields: () => tU,
      deviceLossWords: () => re,
      flushCrashReports: () => DU,
      joinFailureCode: () => AU,
      loadRecoveryCode: () => NU,
      lokiTransport: () => Vu,
      modelFailureCode: () => LU,
      readTrap: () => hU,
      renderLoss: () => He,
      renderReloadMessage: () => ne,
      reportBootUnshown: () => Qe,
      reportCameraDirectorFault: () => te,
      reportCoreErrors: () => YU,
      reportCrash: () => WU,
      reportDataLoadFailure: () => oe,
      reportDisconnect: () => BU,
      reportDroppedRequiredLimits: () => KU,
      reportEventOverflow: () => We,
      reportFirstViewNoTerrain: () => Ze,
      reportFirstViewUnshown: () => Xe,
      reportGlOpenReload: () => cU,
      reportLightFault: () => ve,
      reportLoadRecovery: () => yU,
      reportLoadReload: () => FU,
      reportMainStall: () => ze,
      reportMemoryShed: () => Pe,
      reportModelFailure: () => CU,
      reportModelPoolFailure: () => ie,
      reportModelsModuleRetry: () => ue,
      reportNoBackendRetry: () => EU,
      reportNoGraphicsScreen: () => vU,
      reportPageJoinFailure: () => bU,
      reportPixelNChange: () => de,
      reportReconnectGaveUp: () => pU,
      reportRenderRecovery: () => IU,
      reportRenderReload: () => ye,
      reportReplayFault: () => Oe,
      reportStaleBuildReload: () => xe,
      reportStoppedCore: () => rU,
      reportTerrainTextureFailure: () => Ke,
      reportTexturePackFeedLoadFailure: () => ee,
      reportTexturePackKeptOut: () => Re,
      reportUnstreamedCoreLoad: () => xU,
      reportUnusedSeat: () => wU,
      reportWorkerLost: () => me,
      reportWorkerStartTimeout: () => se,
      reportWorldgenGaveUp: () => Se,
      reportWorldgenLoadFailure: () => Ue,
      reportWorldgenWorkerLost: () => le,
      reportWorldgenWorkerTrapped: () => Ie,
      resetCrashReports: () => QU,
      setCrashAdPreload: () => xu,
      setCrashBackend: () => Fu,
      setCrashCoreRecycles: () => au,
      setCrashScreen: () => yu,
      setCrashTransport: () => fu,
      showCrash: () => gU,
      showJoinFailure: () => MU,
      showUnsupported: () => VU,
      unknownSkyWords: () => zU,
      unsupportedCrashScreen: () => HU,
      warmCrashCounts: () => lU
    });
    var ei = Ui(162),
      Ri = Ui(138),
      Wi = Ui(1771),
      mi = Ui(1609),
      li = Ui(1612),
      Gi = Ui(2421),
      Ii = Ui(966),
      vi = Ui(7251),
      Si = Ui(2412),
      Pi = Ui(6992),
      Di = Ui(41862),
      Zi = Ui(1208);
    const Xi = "wasm client fatal panic",
      Qi = 120,
      zi = 160,
      Yi = new RegExp(`^(?:${["called `Option::unwrap\\(\\)` on a `None` value","index out of bounds: the len is \\d+ but the index is \\d+","range (?:start|end) index \\d+ out of range for slice of length \\d+","slice index starts at \\d+ but ends at \\d+","attempt to (?:add|subtract|multiply|divide|negate|shift left|shift right|calculate the remainder)[a-z ]*","(?:RefCell )?already (?:mutably )?borrowed","internal error: entered unreachable code","not (?:yet )?implemented","capacity overflow","explicit panic"].join("|")})`),
      di = /^(?:called `Result::unwrap\(\)` on an `Err` value|a WebGPU call failed): JsValue\((\w{1,40}: (?:GPU\w+\.\w+: [A-Za-z ]+|Failed to execute '\w+' on 'GPU\w+'))/;

    function si(ii) {
      var ui, Ui, ei, Ri;
      const [, Wi, mi] = null !== (ui = /^panicked at (\S+?:\d+:\d+):?\s*(.*)/.exec(ii)) && void 0 !== ui ? ui : [];
      if (void 0 === Wi || void 0 === mi) return {
        at: "unknown",
        words: "withheld"
      };
      const li = null !== (Ui = null === (ei = di.exec(mi)) || void 0 === ei ? void 0 : ei[1]) && void 0 !== Ui ? Ui : null === (Ri = Yi.exec(mi)) || void 0 === Ri ? void 0 : Ri[0];
      return {
        at: Wi.slice(-Qi),
        words: (null !== li && void 0 !== li ? li : "withheld").slice(0, zi)
      }
    }
    let Oi = !1;
    var ti = Ui(8120),
      Ti = Ui(41867),
      qi = Ui(41878),
      gi = Ui(3450);
    var ri = Ui(7164),
      ki = Ui(829),
      ji = Ui(121),
      ni = Ui(806),
      Vi = Ui(3452),
      Hi = Ui(9859),
      Ei = Ui(1129),
      fi = Ui(41882),
      Ni = Ui(41901),
      yi = Ui(41911),
      Ki = Ui(41913),
      ci = Ui(41918),
      oi = Ui(8128);
    const Fi = new Map([
        [oi.t.SetCamDir, "set_cam_dir"],
        [oi.t.SetCameraZoom, "set_camera_zoom"],
        [oi.t.PlayerZoom, "player_zoom_option"],
        [oi.t.ForcedDirection, "forced_camera_direction_option"],
        [448, "third_person_for"],
        [oi.t.ScriptedPose, "scripted_pose"],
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
      xi = new Map([
        [oi.w.Length, "length"],
        [oi.w.NotFinite, "not_finite"],
        [oi.w.ZeroDirection, "zero_direction"],
        [oi.w.OutOfRange, "out_of_range"],
        [oi.w.UnknownKind, "unknown_kind"]
      ]);

    function ai(ii, ui) {
      var Ui, ei;
      if (ii !== ti.Z.CameraCmdBad) return;
      const Ri = 65535 & ui,
        Wi = ui >>> 16;
      return {
        lastErrorDetail: `${null!==(Ui=Fi.get(Ri))&&void 0!==Ui?Ui:`cmd_${Ri}`}:${null!==(ei=xi.get(Wi))&&void 0!==ei?ei:`kind_${Wi}`}`
      }
    }
    var Ai = Ui(41921),
      Mi = Ui(41929),
      bi = Ui(41840),
      Ji = Ui(3390),
      wi = Ui(3395),
      Bi = Ui(41962),
      Li = Ui(41903),
      Ci = Ui(41984),
      iu = Ui(41995),
      uu = Ui(42e3),
      Uu = Ui(6556),
      eu = Ui(42004),
      Ru = Ui(41776),
      Wu = Ui(41559),
      mu = Ui(42009);
    const lu = "[bloxd-wasm-client]",
      Gu = "coreErrors",
      Iu = "wasmLoad",
      vu = "join",
      Su = "leave",
      Pu = "modelFeed",
      Du = "modelWorkerPool",
      Zu = "textureNames",
      Xu = "renderReload",
      Qu = "previewAnimations",
      zu = "eventOverflow",
      Yu = "builtInAnimations",
      du = "texturePackFeed",
      su = "texturePackSwap",
      Ou = "firstView",
      tu = "mainThread",
      Tu = "requestDevice",
      qu = "cameraDirector",
      hu = "qualitySteps",
      gu = 300,
      ru = 64,
      ku = 8;
    let ju = 0;
    const nu = new Set,
      Vu = (ii, ui) => {
        const Ui = Au[ii.kind],
          ei = {
            backend: Ku,
            adPreload: cu,
            coreRecycles: ou
          };
        if (null === Ui) return void Hu(ii, ui, ei, null);
        const Ri = (0, Di.d)(Ui, ii.message, ii.code, ii.fatal);
        null === Ri ? PU("Loki", (async () => {
          Hu(ii, ui, ei, await (0, Di.h)(Ui, ii.message, ii.code))
        })) : Hu(ii, ui, ei, Ri)
      };

    function Hu(ii, ui, Ui, ei) {
      let {
        backend: Ri,
        adPreload: Wi,
        coreRecycles: mi
      } = Ui;
      const {
        kind: Gi,
        code: Ii,
        site: vi,
        fatal: Pi,
        details: Di
      } = ii;
      if (!Pi)
        if (null === ei || (0, Si.e)(ei.errorKind) || nu.has(ei.dedupe)) {
          if (ju >= ku) return;
          ju++
        } else nu.add(ei.dedupe);
      const Zi = {
        ...Di,
        kind: Gi,
        code: Ii,
        site: vi,
        fatal: String(Pi),
        backend: Ri
      };
      Wi && (Zi.adPreload = "true"), mi > 0 && (Zi.coreRecycles = String(mi)), null !== ei && (Zi.errorKind = ei.errorKind, Zi.fingerprint = ei.fingerprint), ui instanceof Error && "string" === typeof ui.stack && (Zi.causeStack = ui.stack.slice(0, 2e3)), (0, li.rY)(RU(ii, ui), Zi)
    }
    let Eu = Vu;

    function fu(ii) {
      const ui = Eu;
      return Eu = ii, ui
    }
    let Nu = () => {};

    function yu(ii) {
      const ui = Nu;
      return Nu = ii, ui
    }
    let Ku = "unpicked",
      cu = !1,
      ou = 0;

    function Fu(ii) {
      Ku = ii
    }

    function xu(ii) {
      cu = ii
    }

    function au(ii) {
      ou = ii
    }
    const Au = {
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
        pixelNChange: "wasm_load"
      },
      Mu = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      bu = new Set(["unstreamedLoad"]),
      Ju = new Set(["linkCensus", "linksReadAfterView", "pixelNChange"]);

    function wu(ii) {
      return Ju.has(ii) || bu.has(ii)
    }
    let Bu = !1;
    const pu = 20,
      Lu = new Map;
    let Cu = 0,
      iU = 0;
    const uU = new Set;
    let UU = !1;
    const eU = new Set;

    function RU(ii, ui) {
      const Ui = Object.assign(new Error(`${ii.code}: ${ii.message}`), {
        name: "WasmClientCrash",
        cause: null !== ui && void 0 !== ui ? ui : void 0
      });
      return ui instanceof Error && ui.stack && (Ui.stack = ui.stack), Ui
    }

    function WU(ii) {
      var ui, ei;
      const {
        kind: Ri,
        code: Wi,
        site: mi,
        fatal: li,
        message: Ii,
        error: vi
      } = ii, Si = !1 !== ii.toTransport && !bu.has(Ri), Pi = !li && Si && !Ju.has(Ri), Di = {
        kind: Ri,
        code: Wi,
        site: mi,
        fatal: li,
        message: Ii,
        details: null !== (ui = ii.details) && void 0 !== ui ? ui : {}
      };
      void 0 !== ii.countContext && (Di.countContext = ii.countContext);
      const Zi = `${Wi}@${mi}${void 0===ii.instance?"":`#${ii.instance}`}${li?"!":""}`,
        Xi = (null !== (ei = Lu.get(Zi)) && void 0 !== ei ? ei : 0) + 1;
      if (Lu.set(Zi, Xi), 1 === Xi && (wu(Ri) || SU((() => {
          const ui = ii.countAs;
          void 0 === ui || uU.has(ui.errorKind) ? (0, Gi.l)(Ri, Wi, Ii) : (0, Gi.k)(ui.errorKind, ui.code, `${ui.error.name}: ${ui.error.message}`)
        }))), void 0 !== ii.countAs && 1 === Xi && GU(ii.countAs), Xi > 1 ? 0 === (Xi & Xi - 1) && SU((() => {
          console.warn(`${lu} ${Wi} at ${mi} reported ${Xi} times`)
        })) : Pi && Cu >= pu ? SU((() => {
          console.warn(`${lu} ${Ri} ${Wi} at ${mi}: ${Ii} (not sent: the session's ${pu} went)`, Di.details, null !== vi && void 0 !== vi ? vi : "")
        })) : (Pi && Cu++, function(ii, ui, ei, Ri) {
          var Wi, mi;
          const {
            kind: li,
            code: Ii,
            site: vi,
            fatal: Si,
            message: Pi,
            details: Di
          } = ii;
          SU((() => {
            (Si ? console.error : console.warn)(`${lu} ${li} ${Ii} at ${vi}: ${Pi}`, Di, null !== ui && void 0 !== ui ? ui : "")
          }));
          const Zi = Mu[li],
            Xi = null !== (Wi = null !== (mi = Au[li]) && void 0 !== mi ? mi : Zi) && void 0 !== Wi ? Wi : null;
          Ri || null === Xi || mU((async () => {
            const {
              reportCappedWasmFailure: ui,
              reportUncappedWasmFailure: ei,
              reportWasmFailure: Ri
            } = await Ui.e(301).then((() => Ui(41544))), Wi = Ju.has(li) ? ei : void 0 === Zi ? Ri : ui, mi = function(ii) {
              let {
                kind: ui,
                site: Ui,
                fatal: ei,
                details: Ri,
                countContext: Wi
              } = ii;
              if ("crash" !== ui) return Wi;
              return {
                ...Ri,
                site: Ui,
                fatal: String(ei)
              }
            }(ii), vi = () => {
              void 0 === mi ? Wi(Xi, Pi, Ii) : Wi(Xi, Pi, Ii, mi)
            };
            wu(li) ? (0, Gi.e)(vi) : vi()
          }));
          ei && SU((() => {
            Eu(ii, ui)
          }))
        }(Di, vi, Si, void 0 !== ii.countAs)), li) {
        var Qi;
        const ui = null !== (Qi = ii.screen) && void 0 !== Qi ? Qi : {
          text: (0, uu.i)(Di, !0),
          reload: !0,
          stillBlocked: null
        };
        SU((() => {
          Nu(ui)
        }))
      }
      return Di
    }

    function mU(ii) {
      PU("counts", (async () => {
        const {
          peekVisitSessionId: ui
        } = await Promise.resolve().then((() => Ui(1198)));
        null !== ui() && (await ii(), Bu = !0)
      }))
    }

    function lU() {
      Promise.all([Promise.resolve().then((() => Ui(1198))), Ui.e(301).then((() => Ui(41544)))]).catch((ii => {
        console.warn(`${lu} the counts' modules didn't load ahead`, ii)
      }))
    }

    function GU(ii) {
      uU.has(ii.errorKind) || (uU.add(ii.errorKind), mU((async () => {
        const {
          reportClientError: ui
        } = await Promise.resolve().then((() => Ui(2396)));
        ui(ii.errorKind, ii.error, ii.code, !0, void 0, ii.fields)
      })))
    }

    function IU(ii, ui) {
      PU("render_lost", (async () => {
        const [{
          reportClientError: ei
        }, {
          CAPPED_COUNTS_VISIT_CAP: Ri
        }] = await Promise.all([Promise.resolve().then((() => Ui(2396))), Ui.e(301).then((() => Ui(41544)))]);
        ei("render_lost", ui, ii, !0, Ri)
      }))
    }

    function vU(ii, ui) {
      let {
        noGraphics: ei
      } = ii;
      void 0 === ei || UU || (UU = !0, mU((async () => {
        const {
          reportAnalyticsClick: ii
        } = await Promise.resolve().then((() => Ui(1970)));
        ii({
          id: "play.no_graphics_screen",
          value: `${ei}:${(0,ji.isMobileApp)()?"app":"web"}:${ui}`
        })
      })))
    }

    function SU(ii) {
      try {
        ii()
      } catch (ui) {
        try {
          console.warn(`${lu} could not send a report`, ui)
        } catch {}
      }
    }

    function PU(ii, ui) {
      try {
        const Ui = ui().catch((ui => {
          console.warn(`${lu} could not send the report to ${ii}`, ui)
        })).finally((() => {
          eU.delete(Ui)
        }));
        eU.add(Ui)
      } catch (Ui) {
        console.warn(`${lu} could not send the report to ${ii}`, Ui)
      }
    }
    async function DU(ii) {
      let ui;
      (0, Di.k)();
      const Ui = new Promise((Ui => {
        ui = setTimeout(Ui, ii)
      }));
      await Promise.race([ZU(), Ui]), clearTimeout(ui)
    }
    async function ZU() {
      if (await Promise.allSettled([...eU]), Bu) try {
        const {
          flushClientAnalyticsEvents: ii
        } = await Promise.resolve().then((() => Ui(1991)));
        await ii()
      } catch (ii) {
        console.warn(`${lu} could not send the counts`, ii)
      }
    }
    async function XU() {
      for (; eU.size > 0;) await Promise.allSettled([...eU])
    }

    function QU() {
      Lu.clear(), UU = !1, Cu = 0, Bu = !1, ju = 0, nu.clear(), iU = 0, uU.clear(), Oi = !1, (0, Ti.K)()
    }

    function zU(ii) {
      const ui = "object" === typeof ii && null !== ii ? ii.type : ii;
      return "string" !== typeof ui ? "sky not named" : `sky ${JSON.stringify(Array.from(ui).slice(0,ru).join(""))}`
    }

    function YU(ii, ui, Ui, ei, Ri, Wi) {
      iU += ui;
      for (const {
          code: Si,
          detail: Pi
        }
        of ii) {
        var li, Gi, Ii;
        const ii = (0, ti.Fe)(Si),
          ui = (0, Ti.u)(Si, Pi),
          Di = ui || (0, Ti.m)(Si, Pi),
          Zi = (0, Ti.B)(Si, Pi),
          Xi = ui ? "CORE-RenderPreviewLinkPending" : Di ? "CORE-RenderLinkPending" : null !== Zi ? (0, Ti.z)(Zi) : `CORE-${ii}`,
          Qi = (0, Ti.g)(Si, Pi),
          zi = null === ei || void 0 === ei ? void 0 : ei(Si, Pi),
          Yi = void 0 !== (null === Qi || void 0 === Qi ? void 0 : Qi.gpuDetails),
          di = Yi ? null === (li = (0, ni.t)()) || void 0 === li ? void 0 : li.renderer : void 0,
          si = Yi ? ` ${(0,Ti.E)()}` : "",
          Oi = Array.from([di && `gpu ${(0,qi.c)(di)}`, zi].filter(Boolean).join("; ")).slice(0, gu).join(""),
          gi = `core error ${ii}${null!==(Gi=null===Qi||void 0===Qi?void 0:Qi.words)&&void 0!==Gi?Gi:""}${si}${Oi?`: ${Oi}`:""}`,
          ri = Si === ti.Z.RenderDeviceLost ? Wi : void 0,
          ki = (0, ci.g)(Si, Pi),
          ji = ai(Si, Pi),
          Vi = ri ? sU({
            ...ri
          }) : null !== ki && void 0 !== ki ? ki : ji,
          Hi = {
            errorCode: String(Si),
            detail: String(Pi),
            droppedBefore: String(iU),
            wasmBuild: Ui.wasm,
            clientVersion: Ui.client,
            ...null === Qi || void 0 === Qi ? void 0 : Qi.gpuDetails,
            ...tU(Si, Pi),
            ...ri,
            ...ki,
            ...ji
          };
        if ((0, Ti.y)(Si, Pi) && (0, vi.g)(), (0, Ti.v)(Si, Pi)) {
          const ii = (0, Ti.Q)(Si, Pi, Ti.c);
          null !== ii && (0, vi.d)(ii);
          const ui = (0, Ti.Q)(Si, Pi, Ti.f);
          null !== ui && (0, vi.f)(ui), SU((() => {
            console.info(`${lu} coreError ${Xi}: ${gi} (not sent: a session's underwater twins note, no failure)`, Hi);
            const ii = (0, Ti.U)(Si, Pi);
            null !== ii && (0, mi.R)({
              path: ii,
              atMs: performance.now()
            })
          }))
        } else null !== Qi && (0, Ti.J)(Qi) ? SU((() => {
          console.warn(`${lu} coreError ${Xi}: ${gi} (not sent: the session's render warnings of its kind went)`, Hi)
        })) : OU(Si) ? SU((() => {
          console.warn(`${lu} coreError ${Xi}: ${gi} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, Hi)
        })) : WU({
          kind: Di || "recovered" === Zi ? "recovered" : qU(Si, Pi),
          code: Xi,
          site: Gu,
          fatal: !1,
          message: gi,
          details: Hi,
          instance: null !== (Ii = null === Qi || void 0 === Qi ? void 0 : Qi.instance) && void 0 !== Ii ? Ii : TU(Si, Pi, Ri),
          countContext: null !== Qi && void 0 !== Qi && Qi.countContext ? dU(Qi.countContext, zi) : Vi
        })
      }
    }

    function dU(ii, ui) {
      const Ui = {
          ...ii
        },
        ei = "link_read" === ii.twinsCall ? (0, Ti.M)(ui) : null;
      return null !== ei && (Ui.twinsProgram = ei), sU(Ui)
    }

    function sU(ii) {
      const ui = (0, Ii.e)();
      return null !== ui && (ii.gpuFamily = ui), ii
    }

    function OU(ii) {
      if (ii !== ti.Z.AudioUnknownSound && ii !== ti.Z.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: ui,
        lobbyName: Ui
      } = (0, Wi.b)();
      return null !== ui && (!!(0, ei.j)(ui) || ii === ti.Z.AudioUnknownSound && (0, Ri.i)(ui, Ui))
    }

    function tU(ii, ui) {
      if (ii !== ti.Z.RenderDeviceLost) return;
      const Ui = ui >>> ti.fb.LINKS_IN_FLIGHT_SHIFT & ti.fb.LINKS_IN_FLIGHT_MAX,
        ei = ui >>> ti.fb.OLDEST_LINK_SHIFT & ti.fb.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(Ui),
        oldestLinkMs: String(ei * ti.fb.OLDEST_LINK_UNIT_MS)
      }
    }

    function TU(ii, ui, Ui) {
      if (ii === ti.Z.RenderDeviceLost) return null !== Ui && void 0 !== Ui ? Ui : 0 !== (ui & ti.fb.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function qU(ii, ui) {
      return ii === ti.Z.JobsHeapGaveUp ? "meshHeap" : (0, Ti.q)(ii, ui) ? "linksReadAfterView" : (0, Ti.i)(ii, ui) ? "linkCensus" : "coreError"
    }

    function hU(ii) {
      return (0, eu.h)(ii instanceof Ru.c ? ii.trap : ii, Ji.C, Ji.bb)
    }

    function gU(ii, ui, Ui) {
      return jU(ii, ui, Ui, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function rU(ii, ui, Ui) {
      return jU(ii, ui, Ui, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function kU(ii) {
      let {
        kind: ui,
        panic: Ui,
        refusedBytes: ei
      } = ii;
      const Ri = {
        trapKind: ui
      };
      return null !== Ui && (Ri.panic = (0, eu.f)(Ui)), ei > 0 && (Ri.refusedAllocation = String(ei)), Ri
    }

    function jU(ii, ui, Ui, ei, Ri) {
      let {
        memoryDetails: Wi = {},
        memoryStep: mi
      } = ei;
      const {
        code: Gi,
        details: Ii,
        message: vi
      } = (0, fi.J)(ii, ui), Si = [];
      if (Object.assign(Ii, (0, Wu.c)(ii.error)), null !== Ui) {
        Object.assign(Ii, kU(Ui)), Si.push((0, eu.i)(Ui.kind, Ui.refusedBytes));
        const {
          panic: ii
        } = Ui;
        Ri && null !== ii && SU((() => {
          ! function(ii, ui) {
            let {
              code: Ui,
              backend: ei,
              clientVersion: Ri
            } = ui;
            Oi || (Oi = !0, (0, li.logClientLineFromEveryPage)(Xi, {
              ...(0, Zi.e)(),
              ...si(ii),
              code: Ui,
              backend: ei,
              clientVersion: Ri
            }))
          }(ii, {
            code: Gi,
            backend: Ku,
            clientVersion: ui.client
          })
        }))
      }
      void 0 !== mi && Si.push(`memory=${mi}`);
      const Pi = ii.error instanceof nU;
      return WU({
        kind: "crash",
        code: Gi,
        site: ii.site,
        fatal: Ri,
        message: [...Si, vi].join("; "),
        details: {
          ...Ii,
          ...Wi,
          ...void 0 === mi ? {} : {
            memoryStep: mi
          }
        },
        error: ii.error,
        screen: Pi ? HU("graphicsLost") : void 0 !== mi ? HU("memory") : void 0
      })
    }
    class nU extends Error {}

    function VU(ii, ui, Ui) {
      return WU({
        kind: "unsupported",
        code: ui,
        site: Iu,
        fatal: !0,
        message: Ui,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: ii,
          status: ui
        },
        screen: HU(ii, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }

    function HU(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Ui = (0, iu.b)(),
        ei = (0, uu.y)(ii, Ui),
        Ri = "noContext" === ii || "graphicsLost" === ii ? (0, uu.q)(ii, Ui) : null;
      return {
        text: ui && "noContext" === ii ? (0, uu.q)(ii, Ui) : ei,
        reload: "general:tryAgain" === ei.confirm,
        stillBlocked: Ri
      }
    }

    function EU(ii, ui, Ui) {
      return WU({
        kind: "recovered",
        code: "reprobed" === ii ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: Iu,
        fatal: !1,
        message: Ui,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: ui,
          step: ii
        }
      })
    }
    const fU = 9;

    function NU(ii) {
      const ui = "recovered" === ii.outcome ? "recovered" : "gave_up",
        Ui = "load" === ii.step ? `wasm_load_${ui}${ii.oom?"_oom":""}` : `no_context_${ui}`;
      return "recovered" === ii.outcome ? `${Ui}_t${Math.min(ii.tries,fU)}` : "load" === ii.step ? `${Ui}_${ii.stage}` : Ui
    }

    function yU(ii) {
      const {
        step: ui,
        outcome: Ui,
        tries: ei,
        detail: Ri,
        details: Wi = {}
      } = ii, mi = "load" === ii.step ? {
        stage: ii.stage,
        ...ii.oom ? {
          oom: "true"
        } : {}
      } : {};
      return WU({
        kind: "recovered",
        code: NU(ii),
        site: Iu,
        fatal: !1,
        message: Ri,
        details: {
          ...Wi,
          step: ui,
          outcome: Ui,
          tries: String(ei),
          ...mi
        }
      })
    }

    function KU(ii) {
      return WU({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: Tu,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: ii.join(",")
        }
      })
    }

    function cU(ii) {
      return WU({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: Iu,
        fatal: !1,
        message: ii
      })
    }
    const oU = "reload=wasm";

    function FU(ii, ui, Ui) {
      return WU({
        kind: "unsupported",
        code: ui,
        site: Iu,
        fatal: !1,
        message: [oU, Ui].join("; "),
        details: {
          cause: ii,
          status: ui,
          fallback: "wasmReload"
        }
      })
    }

    function xU() {
      const {
        code: ii,
        message: ui
      } = Uu.e;
      return WU({
        kind: "unstreamedLoad",
        code: ii,
        site: Iu,
        fatal: !1,
        message: ui
      })
    }
    class aU extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function AU(ii) {
      return ii instanceof Ai.n ? 0 === ii.code ? "JOIN-matchmake" : `JOIN-${ii.code}` : ii instanceof Ai.d ? 0 === ii.code ? `JOIN-${ii.stage}` : `JOIN-${ii.stage}-${ii.code}` : ii instanceof Ki.e ? "JOIN-gameCode" : ii instanceof aU ? "JOIN-turnstilePage" : ii instanceof Ai.v ? "JOIN-trafficCheck" : ii instanceof Hi.g ? "JOIN-timeout" : "JOIN-network"
    }

    function MU(ii, ui) {
      const Ui = (0, Wu.h)(ii),
        ei = {
          wasmBuild: ui.wasm,
          clientVersion: ui.client
        },
        Ri = ii instanceof aU ? {
          text: (0, uu.t)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        Wi = (0, Mi.d)(ii),
        mi = "expected" !== Wi;
      return WU({
        kind: "join",
        code: AU(ii),
        site: vu,
        fatal: !0,
        message: Ui,
        details: ei,
        error: ii,
        screen: Ri,
        toTransport: mi,
        instance: Wi
      })
    }

    function bU(ii, ui, Ui) {
      var ei;
      const Ri = (0, Mi.d)(ii),
        Wi = {
          cause: (ii instanceof Ai.d || ii instanceof Ai.n) && null !== (ei = ii.serverText) && void 0 !== ei ? ei : "",
          sinceJoinStart: (0, Vi.c)(Ui.sinceJoinStartMs),
          game: Ui.game,
          ...(0, Vi.f)(),
          wasmBuild: ui.wasm,
          clientVersion: ui.client
        };
      return WU({
        kind: "pageJoin",
        code: AU(ii),
        site: vu,
        fatal: !1,
        message: (0, Wu.h)(ii),
        details: Wi,
        error: ii,
        toTransport: "unrecognised" === Ri,
        instance: Ri
      })
    }
    const JU = {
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

    function wU(ii, ui) {
      let {
        unused: Ui,
        answered: ei,
        fY: Ri
      } = ii;
      const {
        code: Wi,
        message: mi
      } = JU[Ui], li = {
        unused: Ui,
        answered: String(ei),
        fY: String(Ri),
        wasmBuild: ui.wasm,
        clientVersion: ui.client
      };
      return WU({
        kind: "seat",
        code: Wi,
        site: vu,
        fatal: !1,
        message: mi,
        details: li
      })
    }

    function BU(ii, ui, Ui) {
      var ei;
      let Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (ei = ii.name) && void 0 !== ei ? ei : String(ii.code);
      const Wi = {
          closeCode: String(ii.code),
          recognised: String(null !== ii.name),
          closeReason: Ui.closeReason,
          sinceJoined: (0, Vi.c)(Ui.sinceJoinedMs),
          game: Ui.game,
          ...(0, Vi.f)(),
          wasmBuild: ui.wasm,
          clientVersion: ui.client
        },
        mi = null === ii.name && !(0, Vi.d)(ii.code);
      return WU({
        kind: "disconnect",
        code: Ri,
        site: Su,
        fatal: !1,
        message: "Left room",
        details: Wi,
        toTransport: mi
      })
    }

    function pU(ii, ui) {
      const Ui = {
        ...(0, gi.x)(ii),
        wasmBuild: ui.wasm,
        clientVersion: ui.client
      };
      return WU({
        kind: "disconnect",
        code: `reconnect-${(0,gi.u)(ii)}`,
        site: vu,
        fatal: !1,
        message: "Reconnect failed",
        details: Ui
      })
    }

    function LU(ii) {
      return ii.error instanceof wi.f ? `MODEL-${ii.error.status}` : ii.error instanceof Bi.k ? "MODEL-ring" : "MODEL-network"
    }

    function CU(ii, ui) {
      const Ui = LU(ii),
        ei = `model file ${ii.file} ${ii.startup?"(startup) ":""}could not load`,
        Ri = {
          file: String(ii.file),
          url: ii.url,
          wasmBuild: ui.wasm,
          clientVersion: ui.client
        };
      return WU({
        kind: ii.startup ? "model" : "modelLate",
        code: Ui,
        site: Pu,
        fatal: ii.startup,
        message: ei,
        details: Ri,
        error: ii.error
      })
    }

    function ie(ii, ui) {
      const Ui = {
        wasmBuild: ui.wasm,
        clientVersion: ui.client
      };
      return WU({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: Du,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: Ui,
        error: ii
      })
    }

    function ue(ii, ui, Ui) {
      const ei = {
        delayMs: String(ui),
        wasmBuild: Ui.wasm,
        clientVersion: Ui.client
      };
      ii instanceof wi.f && (ei.status = String(ii.status));
      return WU({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: Du,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: ei,
        error: ii
      })
    }

    function Ue(ii, ui) {
      const Ui = {
        wasmBuild: ui.wasm,
        clientVersion: ui.client
      };
      return WU({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: fi.G,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: Ui,
        error: ii
      })
    }

    function ee(ii, ui) {
      const Ui = {
        wasmBuild: ui.wasm,
        clientVersion: ui.client
      };
      return WU({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: du,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: Ui,
        error: ii
      })
    }

    function Re(ii, ui, Ui, ei) {
      const Ri = {
        wasmBuild: ei.wasm,
        clientVersion: ei.client
      };
      return WU({
        kind: "texturePackKeptOut",
        code: (0, Pi.g)("wasm", ii, ui),
        site: su,
        fatal: !1,
        message: ui.detail,
        details: Ri,
        error: Ui
      })
    }

    function We(ii, ui) {
      const {
        frames: Ui,
        acks: ei,
        mask: Ri,
        outcome: Wi
      } = ii, mi = {
        frames: String(Ui),
        acks: String(ei),
        mask: String(Ri),
        outcome: null !== Wi && void 0 !== Wi ? Wi : "resynced",
        wasmBuild: ui.wasm,
        clientVersion: ui.client
      };
      return WU({
        kind: "recovered",
        code: "rejoined" === Wi ? "CORE-eventOverflowRejoin" : "failed" === Wi ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: zu,
        fatal: !1,
        message: `the event buffer refused records in ${Ui} frames`,
        details: mi
      })
    }

    function me(ii, ui, Ui) {
      return WU({
        kind: "recovered",
        code: "CORE-workerLost",
        site: ii,
        fatal: !1,
        message: `a ${ii} worker was lost`,
        details: {
          reason: ui,
          wasmBuild: Ui.wasm,
          clientVersion: Ui.client
        }
      })
    }

    function le(ii, ui, Ui, ei) {
      const Ri = {
          reason: ii,
          pageBuild: ei.build,
          pageAgeMin: String(Math.floor(ei.ageMs / 6e4)),
          wasmBuild: Ui.wasm,
          clientVersion: Ui.client
        },
        Wi = ui ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return WU({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: fi.G,
        fatal: !1,
        message: Wi,
        details: Ri
      })
    }
    const Ge = ["first", "second", "third", "fourth"];

    function Ie(ii, ui, Ui, ei) {
      var Ri;
      const Wi = (0, eu.i)(ii.kind, ii.refusedBytes),
        mi = {
          ...kU(ii),
          wasmMemoryMiB: String(Math.floor(ii.memoryBytes / 2 ** 20)),
          errorCount: String(ui)
        },
        li = {
          ...mi,
          wasmBuild: ei.wasm,
          clientVersion: ei.client
        },
        Gi = null !== (Ri = Ge[ui - 1]) && void 0 !== Ri ? Ri : "later";
      return WU({
        kind: "recovered",
        code: "CORE-worldgenWorkerTrapped",
        site: fi.G,
        fatal: !1,
        message: `${Wi}; a world-gen worker trapped, the page's ${Gi}: ${Ui?"restarted":"chunks come whole"}`,
        details: li,
        instance: String(ui),
        countContext: mi
      })
    }

    function ve(ii, ui, Ui) {
      const ei = {
        wasmBuild: Ui.wasm,
        clientVersion: Ui.client
      };
      return WU({
        kind: "recovered",
        code: ii,
        site: fi.q,
        fatal: !1,
        message: ui,
        details: ei
      })
    }

    function Se(ii, ui) {
      const Ui = {
        lastReason: ii,
        wasmBuild: ui.wasm,
        clientVersion: ui.client
      };
      return WU({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: fi.G,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: Ui
      })
    }

    function Pe(ii, ui, Ui) {
      return WU({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: fi.p,
        fatal: !1,
        message: `${(0,bi.w)(ii)}: the session shed load`,
        details: {
          cause: ii,
          ...ui,
          wasmBuild: Ui.wasm,
          clientVersion: Ui.client
        }
      })
    }

    function De(ii, ui, Ui, ei) {
      var Ri, Wi;
      return {
        game: ii,
        cause: ui,
        census: null === Ui ? "none" : JSON.stringify(Ui),
        gpu: null !== (Ri = null === (Wi = (0, ni.t)()) || void 0 === Wi ? void 0 : Wi.renderer) && void 0 !== Ri ? Ri : "",
        browser: (0, Ti.E)(),
        wasmBuild: ei.wasm,
        clientVersion: ei.client
      }
    }

    function Ze(ii, ui, Ui, ei) {
      const Ri = (0, Ti.F)(),
        Wi = {
          ...De(ii, ui, Ui, ei),
          renderWarned: String(Ri)
        },
        mi = `first view drew no whole terrain in ${Li.d/1e3} s, ${ui}${Ri?", render warned":""}`;
      return WU({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: Ou,
        fatal: !1,
        message: mi,
        details: Wi
      })
    }

    function Xe(ii, ui, Ui, ei, Ri) {
      const Wi = {
          ...De(ii, Ui.cause, ei, Ri),
          waitedMs: String(Math.round(ui.waitedMs)),
          visibleMs: String(Math.round(ui.visibleMs)),
          drawnMs: String(Math.round(ui.drawnMs)),
          frames: String(ui.frames),
          renderPending: String(Ui.renderPending),
          viewWait: null === Ui.wait ? "none" : Ui.wait.slice(0, 6).join(",")
        },
        mi = (0, Ni.l)(ui, Ui);
      return WU({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: Ou,
        fatal: !1,
        message: mi,
        details: Wi
      })
    }

    function Qe(ii, ui, Ui, ei) {
      var Ri, Wi;
      const mi = {
          game: ii,
          step: ui.step,
          end: ui.end,
          matchmaking: String(Ui.matchmaking),
          pack: String(Ui.pack),
          videoAd: Ui.videoAd,
          stepVisibleMs: String(Math.round(ui.stepVisibleMs)),
          visibleMs: String(Math.round(ui.visibleMs)),
          stepWaitedMs: String(Math.round(ui.stepWaitedMs)),
          waitedMs: String(Math.round(ui.waitedMs)),
          hides: String(ui.hides),
          seenMs: String(Math.round(ui.seenMs)),
          rafs: String(ui.rafs),
          timers: String(ui.timers),
          timerGapMs: String(Math.round(ui.timerGapMs)),
          gpu: null !== (Ri = null === (Wi = (0, ni.t)()) || void 0 === Wi ? void 0 : Wi.renderer) && void 0 !== Ri ? Ri : "",
          browser: (0, Ti.E)(),
          wasmBuild: ei.wasm,
          clientVersion: ei.client
        },
        li = (0, yi.f)(ui, Ui);
      return WU({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: Ou,
        fatal: !1,
        message: li,
        details: mi
      })
    }

    function ze(ii, ui, Ui, ei, Ri) {
      const Wi = function() {
          var ii;
          return null !== (ii = (0, Ii.t)()) && void 0 !== ii ? ii : "unknown"
        }(),
        mi = function(ii, ui, Ui, ei, Ri) {
          const Wi = null === ui ? "untimed" : `${Math.round(ui)} ms`;
          return `frames stalled, ${Ui}, gpu ${(0,qi.c)(Ri)}, blocking ${Wi}, drawn ${Math.round(ii)} ms apart, timers ${ei.timers}, timer gap ${Math.round(ei.longestGapMs)} ms`
        }(ii, ui, Ui, ei, Wi),
        li = {
          gpuModel: Wi,
          wasmBuild: Ri.wasm,
          clientVersion: Ri.client
        };
      return WU({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: tu,
        fatal: !1,
        message: mi,
        details: li
      })
    }
    const Ye = "pixel_n_change";

    function de(ii, ui, Ui, ei) {
      const Ri = "CORE-pixelNChange";
      (0, li.logClientMeasurement)(Ye, ei, {
        ...Ui,
        code: Ri,
        message: ui
      });
      const Wi = {
        ...Ui,
        ...Object.fromEntries(Object.entries(ei).map((ii => {
          let [ui, Ui] = ii;
          return [ui, String(Ui)]
        })))
      };
      return WU({
        kind: "pixelNChange",
        code: Ri,
        site: hu,
        fatal: !1,
        message: ui,
        details: Wi,
        instance: ii,
        toTransport: !1
      })
    }

    function se(ii, ui, Ui) {
      return WU({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: ii,
        fatal: !1,
        message: `a ${ii} worker did not start`,
        details: {
          waitedMs: String(Math.round(ui)),
          wasmBuild: Ui.wasm,
          clientVersion: Ui.client
        }
      })
    }

    function Oe(ii, ui, Ui) {
      return WU({
        kind: "recovered",
        code: "CORE-replayFault",
        site: ii,
        fatal: !1,
        message: `the replay's ${ii} failed`,
        details: {
          wasmBuild: Ui.wasm,
          clientVersion: Ui.client
        },
        error: ui
      })
    }

    function te(ii, ui) {
      const Ui = {
          wasmBuild: ui.wasm,
          clientVersion: ui.client
        },
        ei = ii instanceof Error ? ii.message : String(ii);
      return WU({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: qu,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: Ui,
        instance: ei,
        error: ii
      })
    }
    const Te = {
      lost: "render device was lost",
      frames_refused: "render device refused a call",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function qe(ii) {
      if (0 === ii) return "none";
      const ui = [60, 600, 3600].find((ui => ii < ui));
      return void 0 === ui ? "ge3600" : `lt${ui}`
    }

    function he(ii, ui) {
      return null === ii ? "unbound" : (0, ri.f)(ui - ii)
    }
    const ge = ["first", "second", "third"];

    function re(ii, ui) {
      var Ui;
      let ei = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [arguments.length > 4 && void 0 !== arguments[4] && arguments[4] ? "light" : "", Ri > 0 ? `hidden restore ${null!==(Ui=ge[Ri-1])&&void 0!==Ui?Ui:(0,qi.c)(String(Ri))}` : "", 0 !== (ii & ti.fb.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (ii & ti.fb.LINKS_RUNNING) ? "links running" : "", `frames ${(0,qi.c)(qe(ii&ti.fb.FRAMES))}`, `up ${(0,qi.c)(he(ui,ei))}`].filter(Boolean).join(", ")
    }
    const ke = ", hidden restore fell back: ",
      je = ", reloading on webgpu after a hidden gpu process kill";

    function ne(ii, ui, Ui) {
      const ei = "lost" === ui && void 0 !== Ui ? ` (${Ui})` : "";
      return `the ${ii} ${Te[ui]}${ei}`
    }
    const Ve = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function He(ii, ui, Ui, ei) {
      var Ri;
      let {
        restoreLost: Wi = !1,
        adapterRemembered: mi = !1,
        hiddenKillRetry: li = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, Gi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const Ii = null === Ui || void 0 === Ui ? void 0 : Ui.message,
        vi = "pipeline_failed" === ui ? ui : Ui instanceof Ei.f ? "timeout" : (0, ri.m)("frames_refused" === ui, "string" === typeof Ii ? Ii : "", "destroyed" === Ne(Ui)),
        Si = null === ei.boundAtMs ? "unbound" : `up${(0,ri.e)(Gi-ei.boundAtMs)}`,
        Pi = null === ei.adapter ? "no adapter" : (0, ri.i)(ei.adapter),
        Di = `${!0===ei.indirectHangs?" ih":""}${!0===ei.restoresSkipped?" nr":""}${Wi?" rl":""}${mi?" ar":""}${li?" hk":""}`,
        Zi = `${vi} ${(0,Ei.j)()?"hidden":"visible"} ${Si}${Di} ${Pi}`;
      if ("webgpu" !== ii || "lost" !== ui && "frames_refused" !== ui) return {
        detail: Zi,
        count: void 0
      };
      return {
        detail: Zi,
        count: {
          errorKind: "render_lost",
          error: new Error(Zi),
          code: (0, ri.q)(vi, null !== (Ri = ei.boundAtMs) && void 0 !== Ri ? Ri : Gi, Gi).code,
          fields: {
            renderBackend: mu.b.webgpu
          }
        }
      }
    }

    function Ee(ii, ui, Ui) {
      const {
        count: ei
      } = He("webgpu", ii, ui, Ui);
      void 0 !== ei && GU(ei)
    }
    const fe = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function Ne(ii) {
      var ui;
      return null !== (ui = ii instanceof Error ? ii.reason : void 0) && void 0 !== ui ? ui : ""
    }

    function ye(ii, ui, ei) {
      var Ri, Wi, mi, li, Gi;
      let {
        from: vi,
        cause: Si = "lost",
        restoreLost: Pi = !1,
        adapterRemembered: Di = !1,
        error: Zi,
        context: Xi = Ve,
        session: Qi = fe,
        hiddenRestores: zi = 0,
        hiddenKillRetry: Yi = !1,
        hiddenRestoreFallback: di = null
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, si = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: Oi,
        count: ti
      } = He(ii, Si, Zi, Xi, {
        restoreLost: Pi,
        adapterRemembered: Di,
        hiddenKillRetry: Yi
      }, si), gi = {
        reloadFrom: null !== vi && void 0 !== vi ? vi : "",
        losses: String(ui),
        cause: Si,
        detail: Oi,
        vendor: null !== (Ri = null === (Wi = Xi.adapter) || void 0 === Wi ? void 0 : Wi.vendor) && void 0 !== Ri ? Ri : "",
        architecture: null !== (mi = null === (li = Xi.adapter) || void 0 === li ? void 0 : li.architecture) && void 0 !== mi ? mi : "",
        indirectHangs: String(Xi.indirectHangs),
        restoresSkipped: String(Xi.restoresSkipped),
        restoreLost: String(Pi),
        adapterRemembered: String(Di),
        lossReason: Ne(Zi),
        hiddenRestores: String(zi),
        hiddenKillRetry: String(Yi),
        hiddenRestoreFallback: null !== di && void 0 !== di ? di : "",
        samples: String(Qi.samples),
        sunShadows: String(Qi.sunShadows),
        renderDistance: String(Qi.renderDistance),
        gpuFamily: null !== (Gi = (0, Ii.e)()) && void 0 !== Gi ? Gi : "",
        browser: (0, Ti.E)(),
        siteUsed: ki.siteUsed,
        wasmBuild: ei.wasm,
        clientVersion: ei.client
      }, ji = "webgpu" !== ii && void 0 !== vi ? function(ii, ui, Ui, ei) {
        return `: ${ii}, ${ui?"restore lost":"not restored"}, up ${(0,qi.c)(he(Ui,ei))}`
      }(vi, Pi, Xi.boundAtMs, si) : "", ni = Yi ? je : "", Vi = null === di ? "" : `${ke}${di.replaceAll("_"," ")}`, Hi = `${ne(ii,Si)}${ji}${Vi}${ni}`, Ei = WU({
        kind: "recovered",
        code: "CORE-renderLost",
        site: Xu,
        fatal: !1,
        message: Hi,
        details: gi,
        error: Zi,
        countAs: ti
      });
      return PU("ga", (async () => {
        const {
          logError: ui
        } = await Promise.resolve().then((() => Ui(6083))), ei = `${ri.d["webgpu"===ii?"WebGPU":"WebGL2"]}\n Error: ${Oi}`;
        ui("warning", ei), ui("error", ei)
      })), Ei
    }

    function Ke(ii, ui) {
      var Ui, ei;
      const Ri = null === ii.name ? "TEXTURE-sources" : null === ii.url ? "TEXTURE-nourl" : ii.error instanceof Ci.b ? `TEXTURE-${ii.error.status}` : "TEXTURE-network",
        Wi = null === ii.name ? "terrain textures could not load" : `terrain texture ${ii.name} could not load`,
        mi = {
          texture: null !== (Ui = ii.name) && void 0 !== Ui ? Ui : "",
          url: null !== (ei = ii.url) && void 0 !== ei ? ei : "",
          wasmBuild: ui.wasm,
          clientVersion: ui.client
        };
      return WU({
        kind: "terrainTexture",
        code: Ri,
        site: fi.E,
        fatal: !1,
        message: Wi,
        details: mi,
        error: ii.error
      })
    }
    const ce = {
      previewAnimations: {
        site: Qu,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: Yu,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function oe(ii, ui, Ui, ei) {
      const {
        site: Ri,
        prefix: Wi,
        name: mi
      } = ce[ii], {
        stage: li,
        error: Gi
      } = Ui;
      return WU({
        kind: ii,
        code: "decode" === li ? null === Gi ? `${Wi}-decode` : `${Wi}-trap` : Gi instanceof wi.f ? `${Wi}-${Gi.status}` : `${Wi}-network`,
        site: Ri,
        fatal: !1,
        message: "decode" === li ? `${mi} did not decode` : `${mi} could not load`,
        details: {
          url: ui,
          wasmBuild: ei.wasm,
          clientVersion: ei.client
        },
        error: Gi
      })
    }
    const Fe = "staleBuild";

    function xe(ii, ui, Ui) {
      const ei = {
          failedSite: ii.site,
          url: ii.url,
          from: ii.from,
          sameBuild: String(ii.from === ui),
          reloadMs: String(Math.max(0, Date.now() - ii.at)),
          wasmBuild: Ui.wasm,
          clientVersion: Ui.client
        },
        Ri = `reloaded into a newer build after ${ii.site} failed to load: ${ii.error}`;
      return WU({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: Fe,
        fatal: !1,
        message: Ri,
        details: ei
      })
    }
  },
  41968: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      i: () => Wi,
      l: () => mi
    });
    var ei = Ui(41550);
    const Ri = {
      horizontal: 2,
      vertical: 2
    };

    function Wi(ii) {
      return ii()
    }

    function mi(ii, ui) {
      return null === ui ? ii : {
        horizontal: Math.min(ii.horizontal, ui.horizontal),
        vertical: Math.min(ii.vertical, ui.vertical)
      }
    }
    class li {
      constructor(ii, ui, Ui, ei) {
        let Wi = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = ii, this.signals = ui, this.clock = Ui, this.onCeiling = ei, this.log = Wi, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = ii => this.pacing() || this.held ? new Promise(((ui, Ui) => {
          this.queue.push((() => {
            let ei;
            try {
              ei = ii()
            } catch (Ri) {
              ei = Promise.reject(Ri)
            }
            return ei.then(ui, Ui)
          })), this.pump()
        })) : ii(), this.ceiling = ii ? {
          ...Ri
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const ii = this.reachableTarget();
        this.setCeiling(null !== ii && Gi(Ri, ii) ? null : {
          ...Ri
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (ii ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(ii) {
        this.target = {
          ...ii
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
          generation: ii
        } = this;
        return ui => ii !== this.generation ? new Promise((() => {})) : this.pace(ui)
      }
      check() {
        if (null === this.joinedAt) return;
        const ii = this.clock.now(),
          ui = ii - this.joinedAt,
          Ui = ui >= 36e4,
          ei = Ui ? !this.gcHigh() : this.calm();
        ui >= 3e4 && this.signals.markBaseline(), ii - this.lastLogAt >= 3e4 && (this.lastLogAt = ii, this.logState(ui)), !this.loadsReleased && ui >= 18e4 && ei && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(ui/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: Ri
        } = this, Wi = this.reachableTarget(), mi = this.signals.sheds() > this.shedsAtJoin;
        if (mi && null !== Ri && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(ui/1e3)} s after the join`)), null !== Ri && null !== Wi && !mi && ei && ui >= 9e4 && ii - this.lastStepAt >= 3e4) {
          var li;
          const ei = function(ii, ui) {
            return ii.horizontal < ui.horizontal ? {
              horizontal: ii.horizontal + 1,
              vertical: ii.vertical
            } : ii.vertical < ui.vertical ? {
              horizontal: ii.horizontal,
              vertical: ii.vertical + 1
            } : null
          }(Ri, Wi);
          null === ei ? (this.lastStepAt = ii, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(ui/1e3)} s after the join`)) : (Ui || (null !== (li = this.signals.headroomBytes()) && void 0 !== li ? li : 1) > 0) && (this.lastStepAt = ii, this.rings++, this.setCeiling(Gi(ei, Wi) ? null : ei), this.log(`ring ${this.rings} up: render distance [${ei.horizontal}, ${ei.vertical}] of [${Wi.horizontal}, ${Wi.vertical}], ${Math.round(ui/1e3)} s after the join${Ui?" (backstop)":""}`))
        }
        var Ii;
        if (this.loadsReleased && (null === this.ceiling || mi)) return this.log(`done ${Math.round(ui/1e3)} s after the join: rings ${this.rings}`), null === (Ii = this.stopCheck) || void 0 === Ii || Ii.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var ii;
        null === (ii = this.stopCheck) || void 0 === ii || ii.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(ii) {
        const ui = this.signals.gc(),
          Ui = this.signals.headroomBytes(),
          Ri = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(ii/1e3)} s: rings ${this.rings}, ceiling ${Ri}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===ui?"-":ui.full30s}${!0===(null===ui||void 0===ui?void 0:ui.high)?" high":""}, headroom ` + (null === Ui ? "-" : `${Math.round(Ui/ei.h)} MiB`))
      }
      snapshot() {
        var ii, ui;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (ii = null === (ui = this.ceiling) || void 0 === ui ? void 0 : ui.horizontal) && void 0 !== ii ? ii : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const ii = this.signals.gc();
        return null === ii || ii.full30s <= 1 && !ii.high
      }
      gcHigh() {
        var ii;
        return !0 === (null === (ii = this.signals.gc()) || void 0 === ii ? void 0 : ii.high)
      }
      setCeiling(ii) {
        this.ceiling = ii, this.onCeiling(null === ii ? null : {
          ...ii
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var ii, ui, Ui;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (ii = this.stopCheck) || void 0 === ii || ii.call(this), this.stopCheck = null, null !== this.ceiling && (ui = this.ceiling, Ui = Ri, ui.horizontal === Ui.horizontal && ui.vertical === Ui.vertical) || this.setCeiling({
          ...Ri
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
        const ii = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!ii || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const ii = this.clock.now();
            if (this.pressureSince ??= ii, ii - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const ii = this.queue.shift();
          if (void 0 === ii) return;
          this.start(ii)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var ii;
        null === (ii = this.stopPump) || void 0 === ii || ii.call(this), this.stopPump = null
      }
      start(ii) {
        this.running++;
        const {
          generation: ui
        } = this;
        let Ui = !1,
          ei = null;
        const Ri = () => {
          var ii;
          Ui || (Ui = !0, null === (ii = ei) || void 0 === ii || ii(), ui === this.generation && (this.running--, this.pump()))
        };
        ei = this.clock.after(1e4, Ri), ii().finally(Ri)
      }
    }

    function Gi(ii, ui) {
      return ui.horizontal <= ii.horizontal && ui.vertical <= ii.vertical
    }
  },
  41903: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => li,
      d: () => Ri,
      f: () => mi,
      i: () => Gi
    });
    var ei = Ui(8128);
    const Ri = 3e4,
      Wi = 900;

    function mi(ii, ui) {
      const Ui = null === ii ? 0 : ui - ii;
      return Ui <= Wi ? Ui : 0
    }
    class li {
      constructor(ii) {
        this.report = ii, this.waitedMs = 0, this.lastMs = null
      }
      frame(ii, ui) {
        return !!ui || (this.waitedMs += mi(this.lastMs, ii), this.lastMs = ii, !(this.waitedMs < Ri) && (this.report(), !0))
      }
    }

    function Gi(ii, ui) {
      return 0 === (ii & ei.mb.ChunkRequested) ? "no_chunk_request" : 0 === (ii & ei.mb.ChunkStored) ? "chunk_not_stored" : 0 === (ii & ei.mb.MeshLanded) ? "not_meshed" : null === ui ? "no_frame_drawn" : 0 === ui.terrainParts ? "no_terrain_parts" : ui.terrainCompiling > 0 ? "terrain_compiling" : ui.terrainOpaque + ui.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  41901: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Gi,
      e: () => mi,
      h: () => Si,
      l: () => vi,
      n: () => Ii
    });
    var ei = Ui(910),
      Ri = Ui(41903);
    const Wi = ["view", "startup", "skipped"];

    function mi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ii;
      return 0 === ii.clientWidth || 0 === ii.clientHeight || 0 === ui.width || 0 === ui.height
    }

    function li(ii) {
      if (null === ii) return "none";
      const [ui, Ui, ei, Ri] = ii, Wi = [
        ["link", ui],
        ["terrain", Ui],
        ["held", ei],
        ["other", Ri]
      ];
      let mi = "none",
        li = 0;
      for (const [Gi, Ii] of Wi) Ii > li && (mi = Gi, li = Ii);
      return mi
    }
    class Gi {
      constructor(ii) {
        this.gap = ii, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(ii, ui) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = ii, ui || this.pageShown(ii))
      }
      pageShown(ii) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = ii, this.gap.restart(ii))
      }
      animationFrame(ii, ui, Ui) {
        !this.open || null === this.visibleFromMs || ii <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === ui ? this.gap.paced() : "skipped" === ui ? this.undrawn.skipped++ : "none" === ui && this.undrawn[Ui ? "startup" : "view"]++)
      }
      frame(ii) {
        this.open && (this.drawnMs += (0, Ri.f)(this.lastFrameMs, ii), this.lastFrameMs = ii, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(ii, ui) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === ii) return this.gap.stop(), null;
        const Ui = null === this.visibleFromMs ? null : this.gap.words(!1, ui);
        return this.gap.stop(), {
          end: ii,
          waitedMs: Math.max(ui - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(ui - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: Ui
        }
      }
    }

    function Ii(ii) {
      return ii < 5e3 ? "brief" : ii < 15e3 ? "short" : ii < 6e4 ? "long" : "very_long"
    }

    function vi(ii, ui) {
      var Ui, ei;
      const Ri = [...null === ii.page ? [] : ii.page.split(" "), ...Wi.filter((ui => ii.undrawn[ui] > 0)).map((ii => `undrawn:${ii}`)), ...ui.canvasEmpty ? ["canvas:empty"] : []];
      return Si([
        ["", `first view unshown, ${ui.cause}, ended ${ii.end}`],
        [", ", 0 === ii.visibleMs ? "visible none" : `visible ${Ii(ii.visibleMs)}`],
        [", ", 0 === ii.frames ? "no frames" : `drew ${Ii(ii.drawnMs)}`], ...Ri.map(((ii, ui) => [0 === ui ? ", " : " ", ii])), [", ", `waited ${Ii(ii.waitedMs)}`],
        [", ", ui.bound ? "bound" : "unbound"], ...ui.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", ui.startupLoaded ? "startup in" : "startup out"],
        [", ", ui.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${li(ui.wait)}${(null!==(Ui=null===(ei=ui.wait)||void 0===ei?void 0:ei[4])&&void 0!==Ui?Ui:0)>0?" gapped":""}`]
      ])
    }

    function Si(ii) {
      let ui = "";
      for (const [Ui, Ri] of ii) {
        const ii = ui + Ui + Ri;
        if (ii.length > ei.yb) break;
        ui = ii
      }
      return ui
    }
  },
  41913: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei,
      h: () => zi,
      k: () => Xi,
      l: () => Qi,
      m: () => Pi,
      n: () => Di,
      p: () => vi,
      r: () => Si,
      u: () => Zi
    });
    class ei extends Error {
      constructor(ii) {
        super(`the join's code did not load: ${ii instanceof Error?ii.message:String(ii)}`, {
          cause: ii
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ii || void 0 === ii ? void 0 : ii.request
      }
    }
    let Ri = null,
      Wi = null,
      mi = null;
    const li = [];
    let Gi = null;

    function Ii(ii, ui) {
      try {
        ii(ui)
      } catch (Ui) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Ui)
      }
    }

    function vi() {
      return Gi
    }

    function Si(ii) {
      null === Gi ? li.push(ii) : Ii(ii, Gi)
    }

    function Pi(ii) {
      return Ri ??= Promise.all([Ui.e(101), Ui.e(138), Ui.e(224), Ui.e(105), Ui.e(262), Ui.e(166), Ui.e(303), Ui.e(288), Ui.e(136), Ui.e(344), Ui.e(345), Ui.e(307), Ui.e(110), Ui.e(112), Ui.e(287), Ui.e(170), Ui.e(266), Ui.e(59), Ui.e(126), Ui.e(346), Ui.e(332), Ui.e(302), Ui.e(347), Ui.e(81)]).then((() => Ui(45313))).then((ui => {
        ui.loadAudio(ii), Gi = ui;
        for (const ii of li.splice(0)) Ii(ii, ui);
        return ui
      })).catch((ii => {
        throw Ri = null, ii
      })), Ri
    }
    async function Di(ii, ui) {
      try {
        const Ui = await Pi(ii);
        await Ui.loadClientGame(ui)
      } catch (Ui) {
        throw new ei(Ui)
      }
    }

    function Zi(ii, ui) {
      Wi = {
        running: ii,
        shell: ui
      }
    }

    function Xi() {
      return mi
    }
    async function Qi(ii) {
      const ui = Wi;
      if ((null === ui || void 0 === ui ? void 0 : ui.running) !== ii) throw new Error("the core's session has ended");
      const Ui = await Pi(ui.shell.audio).catch((ii => {
        throw new ei(ii)
      }));
      if (null !== mi) return mi;
      if (Wi !== ui || ii.isStopped) throw new Error("the core stopped while the game code loaded");
      if (mi = Ui.startGameHost(ii, ui.shell), null === mi) throw new Error("the core's shared tables didn't read, so the game can't start");
      return mi
    }

    function zi() {
      null !== mi && (null !== Gi ? Gi.endGameHost(mi) : mi.closeGame()), mi = null, Wi = null
    }
  },
  41995: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi
    });
    var ei = Ui(121),
      Ri = Ui(7083),
      Wi = Ui(829);

    function mi() {
      var ii;
      if ((0, ei.isMobileApp)()) return "app";
      if ("desktopMicrosoftStore" === Wi.siteUsed || (0, Wi.isDiscordClient)()) return "openBrowser";
      const ui = (0, ei.pageOperatingSystem)();
      if ("ios" === ui) return "restartDevice";
      if (null === ui) return "otherBrowser";
      const Ui = (0, ei.getBrowserFamily)();
      return "windows" === ui || "linux" === ui || "macos" === ui && "other" !== Ui ? "graphics" === (null === (ii = (0, Ri.g)(Ui, ui, !1)) || void 0 === ii ? void 0 : ii.settingName) ? "graphicsSetting" : "hardwareSetting" : "otherBrowser"
    }
  },
  41918: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      g: () => vi
    });
    var ei = Ui(8120);
    const Ri = {
        Loaded: 0,
        Decode: 1,
        Fetch: 2,
        Size: 3,
        Stalled: 4,
        HttpRefused: 5,
        HttpServer: 6,
        VS: 7,
        NoUrl: 8,
        NoImage: 9,
        Offline: 10,
        Other: 11
      },
      Wi = new Map([
        [Ri.Decode, "decode"],
        [Ri.Fetch, "network"],
        [Ri.Size, "size"],
        [Ri.Stalled, "stalled"],
        [Ri.HttpRefused, "http_4xx"],
        [Ri.HttpServer, "http_5xx"],
        [Ri.VS, "chunk"],
        [Ri.NoUrl, "no_url"],
        [Ri.NoImage, "no_image"],
        [Ri.Offline, "offline"]
      ]),
      mi = 128,
      li = new Map([
        [235, "grey_armour"],
        [236, "block"],
        [237, "attachment"],
        [238, "item_particle"],
        [239, "particle"],
        [253, "cape"],
        [254, "mob"],
        [255, "armour"]
      ]),
      Gi = 254,
      Ii = 4294967295;

    function vi(ii, ui) {
      var Ui;
      if (ii !== ei.Z.PresentationImageFailed) return;
      if (ui >>> 0 === Ii) return {
        image: "not_named"
      };
      const Ri = ui >>> 24,
        li = null !== (Ui = Wi.get(Ri & ~mi)) && void 0 !== Ui ? Ui : "other";
      return {
        image: `${Si(ui>>>16&255,65535&ui)}:${li}${0===(Ri&mi)?"":":kept"}`
      }
    }

    function Si(ii, ui) {
      var Ui;
      return ii === Gi && 0 === ui ? "player_skin" : null !== (Ui = li.get(ii)) && void 0 !== Ui ? Ui : ii < 235 ? "model" : "mob_part"
    }
  },
  41921: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ii,
      f: () => Wi,
      j: () => mi,
      m: () => Ri,
      n: () => Di,
      r: () => vi,
      t: () => Gi,
      u: () => Pi,
      v: () => Si,
      z: () => li
    });
    var ei = Ui(2473);
    const Ri = new Uint8Array([12]),
      Wi = 2e3,
      mi = 257;

    function li(ii) {
      const ui = new Uint8Array(4);
      return new DataView(ui.buffer).setUint32(0, ii, !0), ui
    }
    class Gi extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class Ii extends Error {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Ri = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(ii), this.stage = ui, this.code = Ui, this.serverText = ei, this.socketOpened = Ri, this.name = "JoinError"
      }
    }
    class vi extends Error {
      constructor(ii) {
        super(ii), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class Si extends Error {
      constructor(ii) {
        super((0, ei.f)(ii), {
          cause: ii
        }), this.name = "TrafficCheckError"
      }
    }
    class Pi extends Error {
      constructor(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(ii, {
          cause: Ui
        }), this.networkLost = ui, this.httpStatus = ei, this.name = "SeatRequestError"
      }
    }
    class Di extends Error {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ii), this.code = ui, this.serverText = Ui, this.name = "MatchmakeError"
      }
    }
  },
  41929: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Qi,
      h: () => zi,
      d: () => Xi
    });
    var ei = Ui(4815),
      Ri = Ui(3452),
      Wi = Ui(13429),
      mi = Ui(9859),
      li = Ui(41934);
    const Gi = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Ii = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function vi(ii, ui) {
      if (ii instanceof mi.g) return {
        at: Gi[ui],
        code: 0
      };
      const Ui = (0, Wi.k)(ii),
        ei = "number" === typeof Ui ? Ui : 0;
      return null !== (0, li.g)(ei).name ? {
        at: "refused",
        code: ei
      } : {
        at: Ii[ui],
        code: ei
      }
    }
    var Si = Ui(41921),
      Pi = Ui(41943);
    const Di = "seat reservation expired.",
      Zi = "early_leave";

    function Xi(ii) {
      if (ii instanceof mi.g) return "expected";
      if (ii instanceof Si.u) return ii.networkLost ? "expected" : "unrecognised";
      if (ii instanceof Si.d) {
        if ("closed" === ii.stage && (0 === ii.code || (0, Ri.d)(ii.code))) return "expected";
        if ("roomError" === ii.stage && (ii.serverText === Di || ii.serverText === Zi)) return "expected"
      }
      return ii instanceof Si.d || ii instanceof Si.n ? null === (0, li.g)(ii.code).name ? "unrecognised" : "known" : (0, ei.g)(ii) ? "expected" : ii instanceof Si.v || ii instanceof Pi.b ? "known" : "unrecognised"
    }

    function Qi(ii) {
      return ii instanceof mi.g ? "timedOut" : "expected" !== Xi(ii) || (0, ei.g)(ii) || ii instanceof Si.d && 1001 === ii.code ? void 0 : "failed"
    }

    function zi(ii) {
      return ii instanceof Si.d && "attach" !== ii.stage ? vi(ii, "closed" !== ii.stage || ii.socketOpened ? "socket" : "socket_unopened") : ii instanceof Si.u ? {
        at: "seat_lost",
        code: ii.httpStatus
      } : ii instanceof Si.n || ii instanceof mi.g ? vi(ii, ii instanceof mi.g ? ii.leg : "seat") : void 0
    }
  },
  41946: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => vi,
      f: () => Pi,
      g: () => Si
    });
    var ei = Ui(45);
    const Ri = "wasmJoinWarm",
      Wi = 8,
      mi = 64;

    function li(ii) {
      return "number" === typeof ii && Number.isInteger(ii) && ii >= 0 && ii <= 4294967295
    }

    function Gi(ii) {
      if ("object" !== typeof ii || null === ii) return !1;
      const {
        game: ui,
        codes: Ui
      } = ii;
      return "string" === typeof ui && "" !== ui && Array.isArray(Ui) && Ui.every(li)
    }

    function Ii(ii) {
      const ui = ii.getItem(Ri);
      return Array.isArray(ui) ? ui.filter(Gi).slice(0, Wi) : []
    }

    function vi(ii) {
      var ui;
      const Ui = Ii(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ei.i),
        Ri = null === ii ? Ui[0] : Ui.find((ui => ui.game === ii));
      return Uint32Array.from(null !== (ui = null === Ri || void 0 === Ri ? void 0 : Ri.codes.slice(0, mi)) && void 0 !== ui ? ui : [])
    }

    function Si() {
      var ii, ui;
      return null !== (ii = null === (ui = Ii(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ei.i)[0]) || void 0 === ui ? void 0 : ui.game) && void 0 !== ii ? ii : null
    }

    function Pi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ei.i;
      const Gi = Array.from(ui).filter(li).slice(0, mi);
      if ("" === ii || 0 === Gi.length) return;
      const vi = Ii(Ui).filter((ui => ui.game !== ii));
      Ui.setItem(Ri, [{
        game: ii,
        codes: Gi
      }, ...vi].slice(0, Wi))
    }
  },
  41962: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ii,
      f: () => vi,
      i: () => Zi,
      k: () => Pi
    });
    var ei = Ui(3395),
      Ri = Ui(8120),
      Wi = Ui(41968),
      mi = Ui(41975),
      li = Ui(41982),
      Gi = Ui(41559);
    const Ii = 395,
      vi = 2147483648,
      Si = new Uint8Array(0);
    class Pi extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class Di extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class Zi {
      constructor(ii, ui, Ui) {
        var ei, Ri, li, Gi, Ii;
        let vi = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = ii, this.onFailure = Ui, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.OS = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const Si = null !== (ei = vi.pace) && void 0 !== ei ? ei : Wi.i,
          Pi = null !== (Ri = vi.fetchFile) && void 0 !== Ri ? Ri : ii => (0, mi.h)(ii);
        this.fetchFile = ii => Si((() => Pi(ii))), this.build = (ii, Ui) => Si((() => ui(ii, Ui))), this.onWritten = null !== (li = vi.onWritten) && void 0 !== li ? li : null, this.onTaken = null !== (Gi = vi.onTaken) && void 0 !== Gi ? Gi : null, this.onPackFileFailed = null !== (Ii = vi.onPackFileFailed) && void 0 !== Ii ? Ii : null, this.startupLeft = new Set(ii.startup);
        for (const Wi of ii.startup) this.request(Wi)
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
      get keptBytes() {
        return this.keptTotal
      }
      drawnUrl(ii) {
        return this.drawn.get(ii)
      }
      request(ii) {
        const ui = this.pending.get(ii);
        if (!0 === (null === ui || void 0 === ui ? void 0 : ui.ask)) return;
        const Ui = this.NS(ii, !0);
        Ui.recheck = void 0 !== ui;
        const ei = this.drawn.get(ii);
        if (void 0 !== ei) return Ui.held = !0, Ui.recheck = !0, void this.fetch(ii, Ui, ei);
        this.fetchWanted(ii, Ui)
      }
      async refresh() {
        const ii = ++this.refreshes,
          ui = new Set;
        for (const Wi of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const ii of Wi) 0 === (ii & mi.d) && ui.add(ii);
        const Ui = [...ui];
        let ei;
        try {
          ei = await Promise.all(Ui.map((ii => this.wanted(ii))))
        } catch {
          return null
        }
        if (ii !== this.refreshes) return null;
        const Ri = {
          resent: 0,
          refetched: 0,
          delivered: Ui.filter((ii => this.drawn.has(ii))).length
        };
        return Ui.forEach(((ii, ui) => {
          const {
            url: Ui,
            inPlaceOf: Wi
          } = ei[ui], mi = this.pending.get(ii);
          if (void 0 !== mi) {
            if (mi.held || void 0 === mi.url) return void(mi.recheck = !0);
            if (mi.url === Ui) return;
            Ri.refetched++;
            const ui = this.NS(ii, mi.ask);
            return ui.recheck = mi.recheck, void this.fetch(ii, ui, Ui, Wi)
          }
          const li = this.written.get(ii);
          void 0 === li ? this.drawn.get(ii) !== (null !== Ui && void 0 !== Ui ? Ui : void 0) && (Ri.resent++, this.fetch(ii, this.NS(ii, !1), Ui, Wi)) : li.url !== (null !== Ui && void 0 !== Ui ? Ui : "") && (li.attempt.recheck = !0)
        })), Ri
      }
      taken(ii, ui) {
        const Ui = new Set,
          ei = new Set;
        for (const Ri of Array.from(ui)) 0 === (Ri & vi) ? Ui.add(Ri) : ei.add((Ri & ~vi) >>> 0);
        for (const [Ri, Wi] of this.written) Wi.seq > ii || (this.written.delete(Ri), Ui.has(Wi.seq) ? this.refusedFile(Ri, Wi) : this.takenFile(Ri, Wi, !Wi.empty && !ei.has(Wi.seq)))
      }
      takenFile(ii, ui, Ui) {
        const {
          attempt: ei
        } = ui;
        if (Ui) {
          var Ri;
          this.drawn.set(ii, ui.url), this.undrawn.delete(ii), void 0 !== ei.inPlaceOf ? this.refusedPack.set(ii, ei.inPlaceOf) : ei.held || this.refusedPack.delete(ii), null === (Ri = this.onTaken) || void 0 === Ri || Ri.call(this, ii, !0);
          const Ui = this.pending.get(ii);
          if (!0 === (null === Ui || void 0 === Ui ? void 0 : Ui.held) && Ui.url !== ui.url) {
            const Ui = this.NS(ii, !0);
            Ui.held = !0, Ui.recheck = !0, this.fetch(ii, Ui, ui.url)
          }
        } else {
          var Wi;
          this.drawn.has(ii) || this.undrawn.add(ii), null === (Wi = this.onTaken) || void 0 === Wi || Wi.call(this, ii, !1)
        }
        ei.recheck && this.resendIfChanged(ii)
      }
      refusedFile(ii, ui) {
        var Ui, ei;
        if (null === (Ui = this.onTaken) || void 0 === Ui || Ui.call(this, ii, !1), this.refusedPack.set(ii, ui.url), this.pending.has(ii)) return void(null === (ei = this.onPackFileFailed) || void 0 === ei || ei.call(this, ii, Xi(ui.url)));
        const Ri = this.NS(ii, ui.attempt.ask);
        Ri.recheck = ui.attempt.recheck, this.afterRefusal(ii, Ri, ui.url)
      }
      async afterRefusal(ii, ui, Ui) {
        var ei;
        let Ri;
        try {
          Ri = await this.wanted(ii)
        } catch (Wi) {
          return void(this.pending.get(ii) === ui && this.giveUp(ii, ui, Ui, Wi))
        }
        this.pending.get(ii) === ui && (Ri.inPlaceOf !== Ui ? ui.ask || (null !== (ei = Ri.url) && void 0 !== ei ? ei : void 0) !== this.drawn.get(ii) ? this.fetch(ii, ui, Ri.url, Ri.inPlaceOf) : this.pending.delete(ii) : this.fallBack(ii, ui, Ui, Xi(Ui)))
      }
      NS(ii, ui) {
        const Ui = {
          url: void 0,
          ask: ui,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(ii, Ui);
        for (let ei = this.ready.length - 1; ei >= 0; ei--) this.ready[ei].file === ii && this.ready.splice(ei, 1);
        return Ui
      }
      async wanted(ii) {
        const ui = await this.files.url(ii);
        return null !== ui && this.refusedPack.get(ii) === ui ? {
          url: await this.files.shippedUrl(ii),
          inPlaceOf: ui
        } : {
          url: ui,
          inPlaceOf: void 0
        }
      }
      fetchWanted(ii, ui) {
        const Ui = this.files.url(ii);
        Ui instanceof Promise ? Ui.then((Ui => {
          this.fetchFound(ii, ui, Ui)
        }), (Ui => {
          this.pending.get(ii) === ui && this.giveUp(ii, ui, "", Ui)
        })) : this.fetchFound(ii, ui, Ui)
      }
      fetchFound(ii, ui, Ui) {
        null !== Ui && this.refusedPack.get(ii) === Ui ? Promise.resolve(this.files.shippedUrl(ii)).then((ei => {
          this.fetch(ii, ui, ei, Ui)
        }), (ei => {
          this.pending.get(ii) === ui && this.giveUp(ii, ui, Ui, ei)
        })) : this.fetch(ii, ui, Ui)
      }
      fetch(ii, ui, Ui, ei) {
        this.pending.get(ii) === ui && (ui.url = Ui, ui.inPlaceOf = ei, null !== Ui ? this.load(ii, ui, Ui) : this.buildFile(ii, ui, "", Si))
      }
      load(ii, ui, Ui) {
        const ei = this.OS.get(ii);
        (null === ei || void 0 === ei ? void 0 : ei.url) !== Ui ? this.fetchFile(Ui).then((ei => {
          var Ri, Wi;
          this.pending.get(ii) === ui && (this.keptTotal += ei.byteLength - (null !== (Ri = null === (Wi = this.OS.get(ii)) || void 0 === Wi ? void 0 : Wi.glb.byteLength) && void 0 !== Ri ? Ri : 0), this.OS.set(ii, {
            url: Ui,
            glb: ei
          }), this.buildFile(ii, ui, Ui, ei))
        }), (ei => {
          this.pending.get(ii) === ui && this.fallBack(ii, ui, Ui, ei)
        })) : this.buildFile(ii, ui, Ui, ei.glb)
      }
      buildFile(ii, ui, Ui, ei) {
        let Ri = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Wi = ei.byteLength > 0 && (0, mi.i)(Ui) ? (ii | mi.c) >>> 0 : ii;
        this.queueRecord(ii, ui, Ui, ei, this.build(Wi, ei), Ri)
      }
      queueRecord(ii, ui, Ui, ei, Wi, mi) {
        Wi.then((Wi => {
          if (this.pending.get(ii) !== ui) return;
          if (Ri.J + (0, Ri.Ve)(Wi.byteLength) > Ri.kd) return void this.ringRefused(ii, ui, Ui, new Pi(`${Qi(Ui)}'s record is ${Wi.byteLength-li.d} bytes, past the cmd ring's ${Ri.kd}`), mi);
          const Gi = {
            file: ii,
            url: Ui,
            payload: Wi,
            glb: ei,
            attempt: ui
          };
          mi ? this.ready.unshift(Gi) : this.ready.push(Gi)
        }))
      }
      async fallBack(ii, ui, Ui, ei) {
        var Ri;
        let Wi = null,
          mi = ei;
        try {
          Wi = await this.files.shippedUrl(ii)
        } catch (li) {
          mi = li
        }
        this.pending.get(ii) === ui && (null !== Wi && Wi !== Ui ? (null === (Ri = this.onPackFileFailed) || void 0 === Ri || Ri.call(this, ii, ei), ui.ask || this.drawn.get(ii) !== Wi ? (ui.url = Wi, ui.inPlaceOf = Ui, this.load(ii, ui, Wi)) : this.pending.delete(ii)) : this.giveUp(ii, ui, Ui, mi))
      }
      ringRefused(ii, ui, Ui, ei) {
        let Ri = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, mi.i)(Ui) ? this.fallBack(ii, ui, Ui, ei): this.giveUp(ii, ui, Ui, ei, Ri)
      }
      giveUp(ii, ui, Ui, Ri) {
        let Wi = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: ii,
          url: Qi(Ui),
          error: Ri,
          startup: this.startupLeft.has(ii)
        }), ui.ask || !this.drawn.has(ii) ? (0, ei.U)(Ri) ? this.queueRecord(ii, ui, Ui, Si, Promise.resolve((0, li.l)(ii, (0, Gi.h)(Ri))), Wi) : this.buildFile(ii, ui, Ui, Si, Wi) : this.pending.delete(ii)
      }
      async resendIfChanged(ii) {
        var ui;
        if (0 !== (ii & mi.d)) return;
        let Ui;
        try {
          Ui = await this.wanted(ii)
        } catch {
          return
        }(null !== (ui = Ui.url) && void 0 !== ui ? ui : void 0) === this.drawn.get(ii) || this.pending.has(ii) || this.written.has(ii) || this.fetch(ii, this.NS(ii, !1), Ui.url, Ui.inPlaceOf)
      }
      drain(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === ii) return;
        let Ui = 0,
          ei = 0;
        for (; ei < this.ready.length && Ui < 262144;) {
          const mi = this.ready[ei];
          if (this.written.has(mi.file)) {
            ei++;
            continue
          }
          const Gi = this.nextSeq;
          new DataView(mi.payload.buffer, mi.payload.byteOffset, mi.payload.byteLength).setUint32(li.g, Gi, !0);
          const Si = mi.attempt.held && mi.glb.byteLength > 0 && this.drawn.get(mi.file) === mi.url;
          if (ii(Ii, Si ? 1 : 0, mi.payload)) {
            if (this.nextSeq = Gi >= vi - 1 ? 1 : Gi + 1, this.ready.splice(ei, 1), Ui += mi.payload.byteLength, this.pending.delete(mi.file), this.startupLeft.delete(mi.file), this.written.set(mi.file, {
                seq: Gi,
                url: mi.url,
                empty: 0 === mi.glb.byteLength,
                attempt: mi.attempt
              }), mi.glb.byteLength > 0) try {
              var Ri;
              null === (Ri = this.onWritten) || void 0 === Ri || Ri.call(this, mi.file, mi.glb)
            } catch (Wi) {
              console.warn("ModelFeed: reading the file's images failed", Wi)
            }
          } else {
            if (null === ui || 0 === mi.glb.byteLength || ui(mi.payload.byteLength)) return;
            this.ready.splice(ei, 1);
            const ii = new Pi(`${Qi(mi.url)}'s record is ${mi.payload.byteLength-li.d} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(mi.file, mi.attempt, mi.url, ii, !0)
          }
        }
      }
    }

    function Xi(ii) {
      return new Di(`presentation refused ${Qi(ii)}`)
    }

    function Qi(ii) {
      return ii.startsWith("data:") ? `${ii.slice(0,Math.min(Math.max(ii.indexOf(","),5),64))},...` : ii
    }
  },
  41975: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi,
      d: () => Wi,
      h: () => vi,
      i: () => li,
      j: () => Ii,
      l: () => Gi
    });
    var ei = Ui(3395),
      Ri = Ui(6521);
    const Wi = 2147483648,
      mi = 1073741824;

    function li(ii) {
      return ii.startsWith("data:")
    }

    function Gi(ii) {
      let {
        onTableFailed: ui,
        packUrl: Ui
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Ii().catch((ii => {
        null === ui || void 0 === ui || ui(ii)
      }));
      const ei = async ui => (await Ii()).fileUrl((ui & ~Wi) >>> 0, ii);
      return {
        startup: [],
        url: async ii => {
          if (Ui && 0 === (ii & Wi)) {
            const ui = await Ii(),
              ei = ui.filePackName(ii),
              Ri = null === ei || "lifeform" === ui.fileSource(ii) ? null : Ui(ei);
            if (null !== Ri) return Ri
          }
          return ei(ii)
        },
        shippedUrl: ei
      }
    }

    function Ii() {
      return Ui.e(59).then((() => Ui(45334)))
    }
    async function vi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return ii.startsWith("data:") ? (0, Ri.c)(ii.slice(ii.indexOf(",") + 1), ui) : (0, ei.I)(ii, {
        spare: ui
      })
    }
  },
  41982: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Gi,
      g: () => Ii,
      k: () => Zi,
      l: () => Pi,
      n: () => Si,
      o: () => Di
    });
    const ei = 826427981,
      Ri = 1,
      Wi = 2,
      mi = 44,
      li = 58,
      Gi = 8,
      Ii = 4;

    function vi(ii, ui, Ui) {
      const Ri = (new TextEncoder).encode(Ui),
        Wi = Gi + 4 * (ui.length + 2),
        mi = new Uint8Array(Wi + (Ri.byteLength + 3 & -4)),
        li = new DataView(mi.buffer);
      return li.setUint32(0, ii, !0), li.setUint32(Gi, ei, !0), ui.forEach(((ii, ui) => {
        li.setUint32(Gi + 4 * (ui + 1), ii, !0)
      })), li.setUint32(Wi - 4, Ri.byteLength, !0), mi.set(Ri, Wi), mi
    }

    function Si(ii, ui) {
      return vi(ii, [Wi], ui)
    }

    function Pi(ii, ui) {
      return vi(ii, [Ri, li], ui)
    }

    function Di(ii, ui) {
      return vi(ii, [Ri, mi], ui)
    }

    function Zi(ii) {
      const ui = Gi;
      if (ii.byteLength < ui + 12) return !1;
      const Ui = new DataView(ii.buffer, ii.byteOffset, ii.byteLength);
      return Ui.getUint32(ui, !0) === ei && Ui.getUint32(ui + 4, !0) === Ri && Ui.getUint32(ui + 8, !0) === mi
    }
  },
  41776: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ri,
      d: () => vi,
      g: () => mi,
      j: () => Gi
    });
    var ei = Ui(41559);
    class Ri extends Error {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${ii}: the module trapped${Ui?" in an earlier call":""}: ${String(ui)}`, {
          cause: ui
        }), this.site = ii, this.trap = ui, this.earlier = Ui, this.name = "ModuleTrapError", ui instanceof Error && void 0 !== ui.stack && (this.stack = `${this.name}: ${this.message}\n${ui.stack}`)
      }
    }
    const Wi = new WeakMap;

    function mi(ii) {
      return Wi.has(ii)
    }

    function li(ii, ui) {
      Wi.has(ii) || Wi.set(ii, ui)
    }

    function Gi(ii, ui) {
      return !!(0, ei.d)(ui) && (li(ii, ui), !0)
    }
    const Ii = [
      ["error", ii => ii.error],
      ["unhandledrejection", ii => ii.reason]
    ];

    function vi(ii, ui, Ui) {
      let mi = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return Wi.has(ii) ? Promise.reject(new Ri(ui, Wi.get(ii), !0)) : new Promise(((Wi, Gi) => {
        const vi = Ui => {
            li(ii, Ui), Di(), Gi(new Ri(ui, Ui))
          },
          Si = ii => {
            ii instanceof WebAssembly.RuntimeError ? vi(ii) : (Di(), Gi(ii))
          },
          Pi = Ii.map((ii => {
            let [ui, Ui] = ii;
            return [ui, ii => {
              const ui = Ui(ii);
              (0, ei.d)(ui) && vi(ui)
            }]
          })),
          Di = () => {
            for (const [ii, ui] of Pi) null === mi || void 0 === mi || mi.removeEventListener(ii, ui)
          };
        for (const [ii, ui] of Pi) null === mi || void 0 === mi || mi.addEventListener(ii, ui);
        let Zi;
        try {
          Zi = Ui()
        } catch (Xi) {
          return void Si(Xi)
        }
        Zi.then((ii => {
          Di(), Wi(ii)
        }), Si)
      }))
    }
  },
  41867: (ii, ui, Ui) => {
    Ui.d(ui, {
      B: () => Oi,
      C: () => ti,
      E: () => Ci,
      F: () => Ru,
      J: () => eu,
      K: () => Wu,
      M: () => fi,
      Q: () => Fi,
      U: () => Ei,
      c: () => Ki,
      f: () => ci,
      g: () => iu,
      i: () => wi,
      m: () => bi,
      q: () => Mi,
      u: () => Ji,
      v: () => ai,
      y: () => xi,
      z: () => Ti
    });
    var ei = Ui(910),
      Ri = Ui(8128),
      Wi = Ui(41876),
      mi = Ui(41878);
    const li = 1,
      Gi = 18,
      Ii = 19,
      vi = 20,
      Si = 21,
      Pi = 22,
      Di = 25,
      Zi = 23,
      Xi = 24,
      Qi = {
        [li]: "link",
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
        [Gi]: "retry linked",
        [Ii]: "fallback linked",
        [vi]: "fallback failed",
        [Si]: "link stalled",
        [Pi]: "link left pending",
        [Zi]: "moved to general",
        [Xi]: "moved to unlit",
        [Di]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function zi(ii, ui, Ui) {
      return ii === Gi ? "program retry" : ii === li ? "program link" : ii === Si ? "program link stall" : ii === Pi ? "program link pending" : ii === Di ? "program preview link pending" : ii === Ii || ii === vi || ii === Zi || ii === Xi ? `program ${ui} ${Ui}` : "program"
    }
    const Yi = 6,
      di = 7,
      si = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [Yi]: "meshes pack retry recovered",
        [di]: "meshes pack retry failed"
      };

    function Oi(ii, ui) {
      return ii !== Ri.z.RenderInternal ? null : ui === Yi ? "recovered" : ui === di ? "failed" : null
    }

    function ti(ii, ui) {
      return void 0 !== ii && null !== ui && ii.includes("model code") ? `${ui} pack: ${ii}` : ii
    }

    function Ti(ii) {
      return "recovered" === ii ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const qi = {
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
      gi = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      ri = 13,
      ki = 14,
      ji = 15,
      ni = {
        [ri]: "underwater twins path",
        [ji]: "underwater twins built"
      };

    function Vi(ii) {
      return ii >>> 8 & 15
    }

    function Hi(ii) {
      var ui;
      return null !== (ui = ei.mc[ii - 1]) && void 0 !== ui ? ui : null
    }

    function Ei(ii, ui) {
      if (ii !== Ri.z.RenderSerialLinks || (255 & ui) !== ri) return null;
      const Ui = Vi(ui);
      if (0 === Ui) return "twins_on";
      const ei = Hi(Ui);
      return null === ei ? null : `twins_off_${ei}`
    }

    function fi(ii) {
      var ui;
      const Ui = null === (ui = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== ii && void 0 !== ii ? ii : "")) || void 0 === ui ? void 0 : ui[1];
      return null !== Ui && void 0 !== Ui ? Ui : null
    }
    const Ni = {
        11: "none read after view",
        12: "some read after view"
      },
      yi = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...Ni,
        ...ni,
        [ki]: "underwater twins tripped"
      },
      Ki = 16,
      ci = 17,
      oi = 5;

    function Fi(ii, ui, Ui) {
      return ii === Ri.z.RenderSerialLinks && (ui & (1 << oi) - 1) === Ui ? ui >>> oi : null
    }

    function xi(ii, ui) {
      return ii === Ri.z.RenderSerialLinks && (255 & ui) === ki
    }

    function ai(ii, ui) {
      return ii === Ri.z.RenderSerialLinks && (void 0 !== ni[255 & ui] || null !== Fi(ii, ui, Ki) || null !== Fi(ii, ui, ci))
    }
    const Ai = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function Mi(ii, ui) {
      return ii === Ri.z.RenderSerialLinks && void 0 !== Ni[ui]
    }

    function bi(ii, ui) {
      return ii === Ri.z.RenderInternal && (ui >>> 8 & 255) === Pi
    }

    function Ji(ii, ui) {
      return ii === Ri.z.RenderInternal && (ui >>> 8 & 255) === Di
    }

    function wi(ii, ui) {
      return ii === Ri.z.RenderSerialLinks && void 0 !== Ai[15 & ui]
    }
    const Bi = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function Li(ii, ui) {
      var Ui;
      return null !== (Ui = ii[ui]) && void 0 !== Ui ? Ui : (0, mi.c)(ui)
    }

    function Ci() {
      return (0, mi.c)((0, Wi.b)())
    }

    function iu(ii, ui) {
      switch (ii) {
        case Ri.z.RenderSceneRowNotDrawn:
          return {
            words: ` ${Li(qi,ui)}`, instance: String(ui), group: String(ii)
          };
        case Ri.z.RenderChunkMeshNotDrawn: {
          const Ui = 0 === (128 & ui) ? "" : " shortage",
            ei = ui >>> 8;
          return {
            words: ` ${Li(gi,127&ui)}${Ui}${0===ei?"":` kind ${(0,mi.c)(ei)}`}`,
            instance: String(ui),
            group: String(ii)
          }
        }
        case Ri.z.RenderInternal: {
          const Ui = Li(si, 255 & ui),
            ei = ui >>> 8 & 255;
          if (0 === ei) {
            const ei = Oi(ii, ui);
            return null !== ei ? {
              words: ` ${Ui}`,
              instance: String(ui),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: ei
              }
            } : {
              words: ` ${Ui}`,
              instance: String(ui),
              group: String(ii)
            }
          }
          const Ri = Li(Qi, ei),
            Wi = ui >>> 16;
          return {
            words: ` ${Ui} ${Ri} program ${(0,mi.c)(Wi)}`,
            instance: `${Ui} ${Ri} ${Wi}`,
            group: zi(ei, Ri, Ui),
            gpuDetails: {
              programFailure: Ri,
              program: String(Wi)
            }
          }
        }
        case Ri.z.RenderSerialLinks: {
          if (wi(ii, ui)) {
            const ii = function(ii) {
              const ui = (ui, Ui) => (0, mi.c)(ii >>> ui & (1 << Ui) - 1),
                Ui = ii >>> 30 & 1 ? " restored" : "";
              return `link census ${Ai[15&ii]} linked ${ui(22,8)} failed ${ui(4,6)} retried ${ui(10,6)} fallback ${ui(16,6)}${Ui}`
            }(ui);
            return {
              words: ` ${ii}`,
              instance: String(15 & ui),
              group: "link census",
              gpuDetails: {
                linkCensus: ii
              }
            }
          }
          const Ui = 255 & ui;
          if (Ui === ki || void 0 !== ni[Ui]) {
            const Ri = Li(yi, Ui),
              Wi = Ui === ki ? function(ii) {
                var ui;
                const Ui = Vi(ii),
                  Ri = {
                    twinsTrip: null !== (ui = Hi(Ui)) && void 0 !== ui ? ui : String(Ui)
                  },
                  Wi = ei.lc[(ii >>> 12 & 15) - 1];
                return void 0 !== Wi && (Ri.twinsCall = Wi, Ri.twinsCallMs = String(ii >>> 16)), Ri
              }(ui) : void 0;
            return {
              words: ` ${Ri}`,
              instance: String(Ui),
              group: String(ii),
              gpuDetails: {
                serialLinks: Ri,
                ...Wi
              },
              countContext: Wi
            }
          }
          const Ri = Fi(ii, ui, Ki),
            Wi = Fi(ii, ui, ci),
            li = null !== Ri ? `underwater twins ready ${Ri} ms after view` : null !== Wi ? `underwater twins slowest step ${Wi} ms` : Li(yi, ui);
          return {
            words: ` ${li}`,
            instance: String(ui),
            group: String(ii),
            gpuDetails: {
              serialLinks: li
            }
          }
        }
        case Ri.z.RenderGlErrorAfterRestore: {
          const Ui = Li(Bi, 65535 & ui),
            ei = ui >>> 16,
            Ri = 65535 !== ei;
          return {
            words: ` ${Ui}${Ri?` program ${(0,mi.c)(ei)}`:""}`,
            instance: String(ui),
            group: String(ii),
            gpuDetails: Ri ? {
              glError: Ui,
              program: String(ei)
            } : {
              glError: Ui
            }
          }
        }
        default:
          return null
      }
    }
    const uu = 2,
      Uu = new Map;

    function eu(ii) {
      let {
        group: ui,
        instance: Ui
      } = ii, ei = Uu.get(ui);
      return void 0 === ei && (ei = [], Uu.set(ui, ei)), !ei.includes(Ui) && (ei.length >= uu || (ei.push(Ui), !1))
    }

    function Ru() {
      return Uu.size > 0
    }

    function Wu() {
      Uu.clear()
    }
  },
  41943: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ri,
      d: () => fi
    });
    var ei = Ui(6183),
      Ri = Ui(6185),
      Wi = Ui(2487),
      mi = Ui(31),
      li = Ui(6980),
      Gi = Ui(6107),
      Ii = Ui(966),
      vi = Ui(45),
      Si = (Ui(6149), Ui(6161));
    const Pi = "lowFullModelDraw";

    function Di() {
      const ii = (0, Ii.p)(),
        ui = null === ii ? void 0 : function(ii) {
          return "adreno_6" === ii ? (0, Si.g)() ? .1 : 1 : "adreno_7" === ii ? .1 : void 0
        }(ii);
      return void 0 !== ui && function() {
        const ii = vi.i.getItem(Pi);
        if ("number" === typeof ii && ii >= 0 && ii < 1) return ii;
        const ui = Math.random();
        return vi.i.setItem(Pi, ui), ui
      }() >= ui
    }
    var Zi = Ui(8128),
      Xi = Ui(41946),
      Qi = Ui(41954),
      zi = Ui(10636);

    function Yi(ii, ui) {
      const Ui = Qi.l[ui.policy];
      if (void 0 !== ui.builtIn) return ii.setShaderPackPreset((0, ei.e)(ui.builtIn, ui.plantless), Ui);
      const Ri = (0, zi.d)(ui.variants);
      return ii.setShaderPack(Ri.variantFlags, Ri.hooks, Ri.moduleCodes, (0, Qi.H)(ui.layers), Ui, ui.keepCircleShadows)
    }
    var di = Ui(41956);
    const si = 0,
      Oi = 1,
      ti = 2,
      Ti = 3,
      qi = 4,
      gi = "shaderPack:failedToCompile";
    class ri extends Error {
      constructor(ii) {
        super(`the shader pack can't run in this game: ${ii}`), this.messageKey = ii, this.name = "ShaderPackJoinError"
      }
    }
    let ki = !1;
    const ji = "strict";

    function ni(ii) {
      var ui;
      return null !== (ui = ii.harnessPolicy) && void 0 !== ui ? ui : ji
    }
    class Vi {
      constructor(ii) {
        this.deps = ii, this.pagePack = void 0, this.loaded = null, this.policy = ji, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = ii.load().catch((ui => (ii.warn("the shader pack could not load: the game draws without it", ui), {
          status: "none"
        }))).then((async ii => (this.loaded = ii, "active" === ii.status && (this.handOverToPreviews(ii.pack, ni(ii)), this.policy = await this.homePolicy(ii), this.handOver()), ii)))
      }
      async join(ii) {
        this.leave();
        const ui = this.game,
          [Ui, Wi] = await Promise.all([this.pagePack, this.policyOf(ii)]);
        if (ui !== this.game || "none" === Ui.status || ki) return null;
        const mi = "active" === Ui.status ? (0, ei.r)(Ui.pack, Wi) : (0, Ri.u)(Ui.variants, Wi);
        if (mi && "active" === Ui.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (mi) {
          const ii = this.cantRun(Ui, Wi);
          if (null !== ii) return ii
        } else if ("blocked" === Ui.status || null === this.packCore()) return null;
        return this.policy = Wi, this.handOver(), mi && this.refused ? gi : (this.joined = !0, this.offInThisGame = !mi, null)
      }
      async joinWithoutGame() {
        this.leave();
        const ii = await this.pagePack;
        if ("active" !== ii.status || ki) return;
        const ui = ni(ii);
        ui !== this.policy && (this.policy = ui, this.handOver())
      }
      async replay(ii) {
        var ui;
        const Ui = this.join(ii);
        this.replayGame = this.game;
        const ei = await Ui;
        null === ei ? (await (null === (ui = this.deps.looks) || void 0 === ui ? void 0 : ui.ensure(this.joinedGlLook()).catch((ii => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", ii)
        }))), this.playable()) : this.deps.failInGame(ei, !1)
      }
      cantRun(ii, ui) {
        const {
          noWebGpu: Ui
        } = this.deps, ei = this.packCore();
        if ("blocked" === ii.status) {
          return "shaderPack:failedUnchecked" === ii.messageKey && null === ei && Ui.noAdapter ? Ui.messageKey : ii.messageKey
        }
        return this.refused || this.failedPolicies.has(ui) ? gi : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !ki
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const ii = this.codeInJoinedGame();
        return null === ii ? null : (0, di.g)(ii, this.policy)
      }
      implInJoinedGame() {
        const ii = this.codeInJoinedGame();
        return null === ii ? null : (0, di.c)(ii)
      }
      codeInJoinedGame() {
        var ii;
        return this.runsInJoinedGame() && "active" === (null === (ii = this.loaded) || void 0 === ii ? void 0 : ii.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(gi);
          else {
            null !== this.couldntRun ? this.notify(li.c, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [ii, ui] of this.fallbackPolicies) ui.has(this.policy) && this.notifyFallback(ii)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(ii) {
        for (const {
            code: ui,
            detail: Ui
          }
          of ii) {
          if (ui !== Zi.z.RenderShaderPackNotRun) continue;
          const ii = 255 & Ui;
          if (null === this.deps.looks || ii === Ti) switch (ii) {
            case si:
              this.refused = !0, this.failed();
              break;
            case Oi:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case ti:
            case qi: {
              const ui = ii === qi ? "sky" : "model";
              let Ui = this.fallbackPolicies.get(ui);
              Ui || (Ui = new Set, this.fallbackPolicies.set(ui, Ui)), Ui.add(this.policy), this.playing && this.notifyFallback(ui);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (ki) return;
        ki = !0, this.deps.droppedToClassic();
        const {
          looks: ii,
          core: ui,
          previews: Ui
        } = this.deps, ei = () => {
          for (const ii of [ui, Ui]) null !== ii && ii.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === ii) return void ei();
        (async () => {
          for (let Ui = 1;; Ui++) try {
            return void await ii.ensure("classic")
          } catch (ui) {
            if (3 === Ui) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", ui);
            await (0, Wi.c)(2e3)
          }
        })().finally(ei)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(gi) : this.failedWhileJoining = !0)
      }
      fail(ii) {
        const ui = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(ii, ui)
      }
      notifyFallback(ii) {
        this.notified.has(ii) || (this.notified.add(ii), this.notify(li.h[ii].notice))
      }
      notify(ii, ui) {
        const Ui = this.game;
        this.deps.notify(ii, (() => Ui === this.game && this.joined), ui)
      }
      packCore() {
        const ii = this.loaded;
        return null === this.deps.looks || "active" === (null === ii || void 0 === ii ? void 0 : ii.status) && void 0 !== ii.pack.builtIn ? this.deps.core : null
      }
      handOver() {
        var ii;
        const ui = this.packCore();
        null !== ui && "active" === (null === (ii = this.loaded) || void 0 === ii ? void 0 : ii.status) && (Yi(ui, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(ii, ui) {
        const {
          previews: Ui
        } = this.deps;
        null === Ui || null !== this.deps.looks && void 0 === ii.builtIn || Yi(Ui, {
          ...ii,
          policy: ui
        })
      }
      homePolicy(ii) {
        const ui = this.deps.likelyGame();
        return null !== ii.harnessPolicy || null === ui ? Promise.resolve(ni(ii)) : this.policyOf(ui)
      }
      policyOf(ii) {
        return this.deps.policyOf(ii).catch((ii => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", ii), ji)))
      }
    }
    const Hi = "wasmShaderPackNotice";
    let Ei = !1;

    function fi(ii, ui, Ri, Wi, Ii) {
      let vi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const Si = "compatibility_mode" === (null === Ii || void 0 === Ii ? void 0 : Ii.reason),
        Pi = Si ? null : ii,
        Zi = Si ? null : ui,
        Qi = Promise.all([Promise.resolve().then((() => Ui(6131))), Promise.resolve().then((() => Ui(6167)))]).then((ii => {
          let [{
            noteShaderPackPresetRenderer: ui
          }, {
            noteShaderPackPresetV2Renderer: Ui,
            presetV2RendererOf: ei
          }] = ii;
          ui((() => Promise.resolve(null !== Pi && "webgpu" === (null === Ii || void 0 === Ii ? void 0 : Ii.backend)))), Ui(ei(null !== Pi, Ii))
        })).catch((ii => {
          Wi("the shader pack preset test could not load", ii)
        }));
      return Ei || (Ei = !0, mi.h.subscribe(Hi, (ii => {
        let {
          translationKey: ui,
          stillCurrent: Ui,
          reasonKey: ei
        } = ii;
        Ui() && mi.h.dS("chat", (0, li.i)(ui, ei))
      }))), new Vi({
        load: async () => (await Qi, async function(ii, ui) {
          const {
            shaderPackPage: Ri,
            harnessShaderPackMode: Wi
          } = await Ui.e(166).then((() => Ui(42198))), mi = await Ri.load();
          if ("active" !== mi.status) return mi;
          const {
            pack: li
          } = mi;
          if (void 0 !== li.builtIn) {
            if (null !== ii) {
              if (ki) return {
                status: "none"
              };
              try {
                await ii.ensure("low")
              } catch (Ii) {
                return ui("WebGL2's built-in Low look did not load: the page draws the default's", Ii), {
                  status: "none"
                }
              }
            }
            const Ui = (0, ei.m)(li.builtIn) && (null !== ii || Di());
            return {
              status: "active",
              pack: {
                builtIn: li.builtIn,
                plantless: Ui
              },
              harnessPolicy: Wi()
            }
          }
          const {
            shaderPackTextures: Gi
          } = await Ui.e(167).then((() => Ui(10630)));
          return {
            status: "active",
            pack: {
              variants: li.variants,
              layers: Gi().layers,
              keepCircleShadows: li.keepCircleShadows
            },
            harnessPolicy: Wi()
          }
        }(vi, Wi)),
        policyOf: Ni,
        likelyGame: Xi.g,
        core: Pi,
        previews: Zi,
        noWebGpu: Ri,
        notify: (ii, ui, Ui) => {
          const ei = {
            translationKey: ii,
            stillCurrent: ui,
            reasonKey: Ui
          };
          mi.h.dS(Hi, ei, !0)
        },
        failInGame: (ii, ui) => {
          ui && Promise.all([Ui.e(166), Ui.e(324)]).then((() => Ui(44072))).then((ii => {
            let {
              reportShaderPackFailedInGame: ui
            } = ii;
            ui()
          })).catch((ii => {
            Wi("the shader pack's failure could not be reported", ii)
          })), mi.h.dS(li.d, ii)
        },
        looks: vi,
        droppedToClassic: () => {
          (0, Gi.c)(), Promise.all([Ui.e(166), Ui.e(324)]).then((() => Ui(44072))).then((ii => {
            let {
              reportLowDroppedToClassic: ui
            } = ii;
            ui()
          })).catch((ii => {
            Wi("the built-in Low's drop to the default look could not be reported", ii)
          }))
        },
        warn: Wi
      })
    }
    async function Ni(ii) {
      var ui;
      const [{
        shaderPackPage: ei,
        harnessShaderPackMode: Ri
      }, {
        getShaderPackPolicy: Wi
      }] = await Promise.all([Ui.e(166).then((() => Ui(42198))), Ui.e(325).then((() => Ui(54346)))]);
      return await ei.load(), null !== (ui = Ri()) && void 0 !== ui ? ui : Wi(ii)
    }
  },
  41984: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => li,
      d: () => Qi,
      h: () => Gi,
      i: () => Ii,
      m: () => vi,
      p: () => Pi
    });
    var ei = Ui(41638),
      Ri = Ui(41986);
    const Wi = "atlas:",
      mi = 3e4;
    class li extends Error {
      constructor(ii, ui) {
        super(`fetching ${ii} answered HTTP ${ui}`), this.url = ii, this.status = ui, this.name = "TerrainTextureFetchError"
      }
    }

    function Gi(ii) {
      if (!ii.startsWith(Wi)) return null;
      const ui = Number(ii.slice(Wi.length));
      return Number.isInteger(ui) && ui >= 0 ? ui : null
    }
    async function Ii() {
      const ii = await Ui.e(9).then((() => Ui(39557)));
      return {
        atlasSheets: ii.blockAtlasUrls,
        texture: ui => {
          var Ui, ei, Wi;
          return null !== (Ui = null !== (ei = null !== (Wi = ii.animatedBlockTextures[ui]) && void 0 !== Wi ? Wi : ii.rotatedBlockTextures[ui]) && void 0 !== ei ? ei : Ri.e[ui]) && void 0 !== Ui ? Ui : null
        }
      }
    }
    async function vi(ii) {
      const ui = new AbortController,
        Ui = setTimeout((() => {
          ui.abort(new DOMException(`${ii} took over ${mi} ms`, "TimeoutError"))
        }), mi);
      let ei;
      try {
        const Ui = await fetch(ii, {
          signal: ui.signal
        });
        if (!Ui.ok) throw new li(ii, Ui.status);
        ei = await Ui.blob()
      } finally {
        clearTimeout(Ui)
      }
      const Ri = await createImageBitmap(ei, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return Pi(Ri)
      } finally {
        Ri.close()
      }
    }
    const Si = 8192;

    function Pi(ii) {
      const {
        width: ui,
        height: Ui
      } = ii, Ri = Math.max(1, Math.min(Ui, Si)), Wi = (0, ei.h)(ui, Ri, {
        willReadFrequently: !0
      });
      if (!Wi) throw new Error("no 2D context to read the texture back");
      Wi.globalCompositeOperation = "copy";
      const mi = new Uint8Array(ui * Ui * 4);
      for (let ei = 0; ei < Ui; ei += Ri) {
        const li = Math.min(Ri, Ui - ei);
        Wi.drawImage(ii, 0, ei, ui, li, 0, 0, ui, li), mi.set(Wi.getImageData(0, 0, ui, li).data, ei * ui * 4)
      }
      return {
        width: ui,
        height: Ui,
        pixels: mi
      }
    }
    async function Di(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vi;
      const ei = [],
        Ri = await Promise.all(ii.map((async ii => {
          var Ri, mi;
          const li = null !== (Ri = null === (mi = ui.decoded) || void 0 === mi ? void 0 : mi.call(ui, ii)) && void 0 !== Ri ? Ri : null,
            Ii = null === li ? function(ii, ui) {
              if (ii.startsWith(Wi)) {
                var Ui;
                const ei = Gi(ii);
                return null === ei ? null : null !== (Ui = ui.atlasSheets[ei]) && void 0 !== Ui ? Ui : null
              }
              return ui.texture(ii)
            }(ii, ui) : null,
            vi = null !== li && void 0 !== li ? li : null === Ii ? null : Ui(Ii);
          if (null === vi) return ei.push({
            name: ii,
            url: Ii,
            error: new Error(`no URL for terrain texture ${ii}`)
          }), null;
          try {
            const ui = await vi;
            if (ui.pixels.byteLength !== ui.width * ui.height * 4) throw new Error(`decoded ${ui.pixels.byteLength} bytes for ${ui.width}x${ui.height} texels`);
            return {
              name: ii,
              texture: ui
            }
          } catch (Si) {
            return ei.push({
              name: ii,
              url: Ii,
              error: Si
            }), null
          }
        }))),
        mi = Ri.filter((ii => null !== ii)),
        li = new Uint32Array(2 * mi.length);
      mi.forEach(((ii, ui) => {
        let {
          texture: Ui
        } = ii;
        li[2 * ui] = Ui.width, li[2 * ui + 1] = Ui.height
      }));
      return {
        handOver: {
          names: mi.map((ii => {
            let {
              name: ui
            } = ii;
            return ui
          })),
          textures: mi.map((ii => {
            let {
              texture: ui
            } = ii;
            return ui.pixels
          })),
          sizes: li
        },
        failures: ei
      }
    }
    const Zi = [2e3, 1e4, 3e4, 6e4, 12e4];

    function Xi() {}
    class Qi {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zi,
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = ii, this.retryMs = ui, this.keepBelow = Ui, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ii,
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const ei = ++this.started,
          Ri = {
            decode: Ui.decode,
            wholeAtlas: Ui.wholeAtlas
          };
        return this.loadAndHandOver(ui, Ri, ii, (() => {
          var ii;
          return ei < this.landed || !1 === (null === (ii = Ui.wanted) || void 0 === ii ? void 0 : ii.call(Ui))
        }), {
          onTaken: (ii, Ui) => {
            this.landed = ei, this.current = {
              mine: ei,
              sources: ui,
              load: Ri,
              OS: ii,
              failed: Ui
            }
          }
        })
      }
      restore(ii) {
        var ui;
        const Ui = this.current;
        if (null === Ui) return Promise.resolve(null);
        if ((null === (ui = this.restoring) || void 0 === ui ? void 0 : ui.mine) === Ui.mine) return this.restoring.done;
        const ei = {
          mine: Ui.mine,
          done: this.restoreLanded(Ui, ii).finally((() => {
            this.restoring === ei && (this.restoring = null)
          }))
        };
        return this.restoring = ei, ei.done
      }
      async restoreLanded(ii, ui) {
        const Ui = () => this.landed !== ii.mine,
          {
            OS: ei
          } = ii;
        if (null !== ei) return this.stopped() ? null : this.core.setTerrainTextures(ei.names, ei.textures, ei.sizes);
        let Ri = ui;
        for (let Wi = 0;; Wi++) {
          const ui = this.retryMs.at(Wi),
            ei = {
              allOrNothingExcept: void 0 === ui ? void 0 : ii.failed
            },
            mi = await this.loadAndHandOver(ii.sources, ii.load, Ri, Ui, ei);
          if (!1 !== mi || void 0 === ui || this.stopped()) return mi;
          if (Ri = Xi, await new Promise((ii => {
              setTimeout(ii, ui)
            })), Ui()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(ii, ui, Ui, ei) {
        let Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const Wi = this.core.terrainTextureNames();
        var mi;
        if (0 === Wi.length) return null === (mi = Ri.onTaken) || void 0 === mi || mi.call(Ri, null, new Set), !0;
        let li, Ii;
        try {
          li = await ii(), Ii = await Di(Wi, li, ui.decode)
        } catch (Qi) {
          return ei() ? null : (Ui({
            name: null,
            url: null,
            error: Qi
          }), !1)
        }
        if (ei() || this.stopped()) return null;
        for (const Gi of Ii.failures) Ui(Gi);
        const vi = Ri.allOrNothingExcept;
        if (void 0 !== vi && Ii.failures.some((ii => {
            let {
              name: ui
            } = ii;
            return null === ui || !vi.has(ui)
          })) || !0 === ui.wholeAtlas && Ii.failures.some((ii => {
            let {
              name: ui
            } = ii;
            return null === ui || null !== Gi(ui)
          }))) return !1;
        const {
          handOver: Si
        } = Ii, Pi = function(ii) {
          return ii.textures.reduce(((ii, ui) => ii + ui.byteLength), 0)
        }(Si) < this.keepBelow, Zi = this.core.setTerrainTextures(Si.names, Si.textures, Si.sizes, Pi ? void 0 : () => {
          !async function(ii, ui) {
            await ui;
            for (const {
                buffer: ei
              }
              of ii) {
              const ii = ei;
              var Ui;
              if (!ii.detached) null === (Ui = ii.transfer) || void 0 === Ui || Ui.call(ii, 0)
            }
          }(Si.textures, li.heldUntil)
        });
        if (Zi) {
          var Xi;
          const ii = new Set(Ii.failures.flatMap((ii => {
            let {
              name: ui
            } = ii;
            return null === ui ? [] : [ui]
          })));
          null === (Xi = Ri.onTaken) || void 0 === Xi || Xi.call(Ri, Pi ? Si : null, ii)
        }
        return Zi
      }
    }
  },
  42e3: (ii, ui, Ui) => {
    function ei(ii) {
      return "fetch" === ii || "timeout" === ii || "integrity" === ii ? "download" : "browser"
    }
    Ui.d(ui, {
      e: () => Ri,
      i: () => Pi,
      l: () => Zi,
      m: () => Si,
      q: () => vi,
      t: () => Di,
      u: () => ei,
      y: () => Ii
    });
    const Ri = "https://discord.gg/playbloxd",
      Wi = {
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
        restartDevice: {
          first: "wasmUnsupported:noContextHelpWait",
          still: "wasmUnsupported:noContextStillHelpWait"
        }
      },
      mi = {
        first: "wasmUnsupported:graphicsLostHelpApp",
        still: "wasmUnsupported:stillBlockedHelpApp"
      },
      li = {
        first: "wasmUnsupported:graphicsLostHelp",
        still: "wasmUnsupported:graphicsLostStillHelp"
      };

    function Gi(ii, ui) {
      return "noContext" === ii || "openBrowser" === ui ? Wi[ui] : "app" === ui ? mi : li
    }

    function Ii(ii, ui) {
      const Ui = "app" === ui;
      return "download" === ii ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === ii || "noContext" === ii || "graphicsLost" === ii ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${ii}Title`,
        help: "memory" === ii ? "wasmUnsupported:memory" + (Ui ? "HelpApp" : "Help") : Gi(ii, ui).first,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back",
        ..."memory" !== ii && {
          noGraphics: ii
        }
      } : {
        icon: "face-dizzy",
        title: Ui ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Ui ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === ii ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function vi(ii, ui) {
      return {
        ...Ii(ii, ui),
        help: Gi(ii, ui).still
      }
    }

    function Si(ii, ui, Ui) {
      return Ui ? vi(ii, ui) : Ii(ii, ui)
    }

    function Pi(ii, ui) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: ui ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: ii.code
        },
        discordLink: ui,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function Di() {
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

    function Zi(ii, ui, Ui) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: Ui ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: ii.reason
        },
        discordLink: null === ii.name,
        confirm: ui ? "general:reconnect" : ii.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  41876: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi,
      d: () => Ii
    });
    var ei = Ui(121),
      Ri = Ui(7164);
    const Wi = "webgpuPipeline";

    function mi(ii) {
      return ii.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let li = null;

    function Gi() {
      if (null === li) try {
        ii = (0, ei.getBrowserName)(), ui = (0, ei.getBrowserVersion)(), Ui = (0, ei.getOperatingSystem)(), Ri = (0, ei.getOperatingSystemVersion)(), li = `${ii.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===ui?"unknown":mi(ui)}-${Ui}${void 0===Ri?"":`_${mi(Ri)}`}`
      } catch (Wi) {
        console.warn("The user agent couldn't be read for its browser code", Wi), li = "unknown"
      }
      var ii, ui, Ui, Ri;
      return li
    }

    function Ii() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const ui = `WGPU-${Gi()}`,
        ei = (ii, ei) => {
          const {
            reason: mi,
            message: li
          } = ei, Gi = String(li);
          if ((0, Ri.p)(mi, Gi)) return;
          const Ii = {
            pipeline: null !== ii && void 0 !== ii ? ii : "",
            reason: String(mi),
            browserMessage: Gi
          };
          Promise.resolve().then((() => Ui(41858))).then((ii => {
            let {
              reportCrash: Ui
            } = ii;
            Ui({
              kind: "coreError",
              code: ui,
              site: Wi,
              fatal: !1,
              message: `${Ii.pipeline} ${Ii.reason}: ${Ii.browserMessage}`,
              details: Ii,
              error: ei
            })
          })).catch((ii => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", ii)
          }))
        },
        mi = ii.createRenderPipelineAsync;
      ii.createRenderPipelineAsync = function(ii) {
        return mi.call(this, ii).catch((ui => {
          throw ei(ii.label, ui), ui
        }))
      };
      const li = ii.createComputePipelineAsync;
      ii.createComputePipelineAsync = function(ii) {
        return li.call(this, ii).catch((ui => {
          throw ei(ii.label, ui), ui
        }))
      }
    }
  },
  10636: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ki,
      e: () => ji,
      f: () => qi,
      h: () => Ti
    });
    var ei = Ui(6185);
    const Ri = 8,
      Wi = 3,
      mi = 1,
      li = 2,
      Gi = 4,
      Ii = 8,
      vi = 16,
      Si = 32,
      Pi = 64,
      Di = 128,
      Zi = 256,
      Xi = 512,
      Qi = 1024,
      zi = 2048,
      Yi = 16384,
      di = 32768,
      si = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", ei.o, ei.k];

    function Oi(ii) {
      if (!ii) return 0;
      const ui = si.indexOf(ii);
      if (ui <= 0) throw new Error(`"${ii}" is not a shader pack hook function`);
      return ui
    }

    function ti(ii) {
      if (0 === ii) return null;
      const ui = si[ii];
      if (void 0 === ui) throw new Error(`${ii} is not a shader pack hook function id`);
      return ui
    }

    function Ti(ii) {
      const ui = ei.e.length;
      return {
        strict: ii >= ui,
        program: ei.e[ii % ui]
      }
    }

    function qi(ii) {
      return Number(ii.strict) * ei.e.length + ei.e.indexOf(ii.program)
    }

    function gi(ii) {
      return "" === ii ? [] : ii.split(" ")
    }

    function ri(ii) {
      if (null === ii) return 0;
      if (ii === ei.o) return Zi;
      if (ii === ei.k) return Xi;
      throw new Error(`"${ii}" is not what bloxdSky calls`)
    }

    function ki(ii) {
      const ui = {
        variantFlags: new Uint16Array(Ri),
        hooks: new Uint8Array(Ri * Wi),
        moduleCodes: Array(Ri).fill(""),
        reads: Array(2 * Ri).fill("")
      };
      for (const Ui of ii) {
        const ii = qi(Ui.key),
          ei = (ii, ui) => null === Ui.hooks.surface || Ui.reads.fragment.includes(ii) ? 0 : ui;
        ui.variantFlags[ii] = (Ui.sceneDepth ? mi : 0) | (Ui.movesVertices ? li : 0) | (Ui.sunShadow ? Gi : 0) | (Ui.airShadow ? Ii : 0) | (Ui.discards ? vi : 0) | ei("localPosition", Si) | ei("enchantSpeed", Pi) | ei("enchantTier", Di) | ri(Ui.sky) | (Ui.noise ? Qi : 0) | (Ui.stars ? zi : 0) | (Ui.texel ? Yi : 0) | (Ui.skyCells ? di : 0), ui.hooks[ii * Wi] = Oi(Ui.hooks.vertex), ui.hooks[ii * Wi + 1] = Oi(Ui.hooks.surface), ui.hooks[ii * Wi + 2] = Oi(Ui.hooks.light), ui.moduleCodes[ii] = Ui.moduleCode, ui.reads[2 * ii] = Ui.reads.vertex.join(" "), ui.reads[2 * ii + 1] = Ui.reads.fragment.join(" ")
      }
      if (ii.some((ii => void 0 !== ii.retryModuleCode))) {
        const Ui = Array(Ri).fill("");
        for (const ui of ii) Ui[qi(ui.key)] = ui.retryModuleCode ?? "";
        ui.moduleCodes.push(...Ui)
      }
      return ui
    }

    function ji(ii) {
      const {
        hooks: ui,
        moduleCodes: Ui,
        reads: Si
      } = ii;
      return Array.from(ii.variantFlags, ((ii, Pi) => {
        const Di = Pi * Wi,
          si = Ui[Ri + Pi];
        return {
          key: Ti(Pi),
          hooks: {
            vertex: ti(ui[Di]),
            surface: ti(ui[Di + 1]),
            light: ti(ui[Di + 2])
          },
          moduleCode: Ui[Pi],
          sceneDepth: 0 !== (ii & mi),
          sunShadow: 0 !== (ii & Gi),
          airShadow: 0 !== (ii & Ii),
          movesVertices: 0 !== (ii & li),
          discards: 0 !== (ii & vi),
          sky: 0 !== (ii & Zi) ? ei.o : 0 !== (ii & Xi) ? ei.k : null,
          noise: 0 !== (ii & Qi),
          stars: 0 !== (ii & zi),
          texel: 0 !== (ii & Yi),
          skyCells: 0 !== (ii & di),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Ui[Pi]),
          reads: {
            vertex: gi(Si[2 * Pi]),
            fragment: gi(Si[2 * Pi + 1])
          },
          ...si ? {
            retryModuleCode: si
          } : {}
        }
      }))
    }
  },
  41954: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => li,
      E: () => Gi,
      F: () => mi,
      H: () => di,
      L: () => Qi,
      N: () => zi,
      Q: () => Yi,
      b: () => Ri,
      d: () => ei,
      e: () => Xi,
      h: () => Di,
      l: () => si,
      o: () => vi,
      s: () => Si,
      t: () => Wi,
      x: () => Ii
    });
    const ei = 3,
      Ri = 0,
      Wi = 1,
      mi = 2,
      li = {
        uniform: 3,
        XD: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Gi = 10,
      Ii = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      vi = {
        texture: 14,
        sampler: 15
      },
      Si = 256,
      Pi = "BloxdPackInputs",
      Di = "bloxdPackInputs",
      Zi = [{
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
      Xi = 80;

    function Qi() {
      const ii = Zi.map((ii => {
          let {
            name: ui,
            type: Ui
          } = ii;
          return `    ${ui}: ${Ui},\n`
        })).join(""),
        ui = `@group(${ei})`,
        Ui = vi;
      return `struct ${Pi} {\n${ii}}\n${ui} @binding(${Ri}) var<uniform> ${Di}: ${Pi};\n${ui} @binding(${Ui.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${ui} @binding(${Ui.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function zi() {
      const ii = new Uint8Array(Si * Si * 4);
      for (let ui = 0; ui < ii.length; ui++) {
        let Ui = ui ^ ui >>> 16;
        Ui = Math.imul(Ui, 2146121005), Ui ^= Ui >>> 15, Ui = Math.imul(Ui, 2221713035), ii[ui] = (Ui ^ Ui >>> 16) >>> 24
      }
      return ii
    }

    function Yi(ii, ui) {
      const Ui = new DataView(ii, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Xi),
        [ei, Ri, Wi, mi, li, Gi] = Zi;
      Ui.setFloat32(ei.offset, ui.seconds, !0), Ui.setUint32(Ri.offset, ui.lit ? 1 : 0, !0);
      for (let Ii = 0; Ii < 3; Ii++) Ui.setInt32(Wi.offset + 4 * Ii, ui.renderOffset[Ii], !0), Ui.setFloat32(mi.offset + 4 * Ii, ui.sunDirection[Ii], !0), Ui.setFloat32(li.offset + 4 * Ii, ui.eyePosition[Ii], !0), Ui.setFloat32(Gi.offset + 4 * Ii, ui.shadowDirection[Ii], !0)
    }

    function di(ii) {
      const ui = new Uint32Array(Math.max(1, ii.length));
      return ii.forEach(((ii, Ui) => {
        let {
          id: ei,
          rotation: Ri
        } = ii;
        ui[Ui] = 65535 & ei | (3 & Ri) << 16
      })), ui
    }
    const si = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  42004: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei,
      d: () => Wi,
      f: () => Gi,
      h: () => mi,
      i: () => Ri
    });
    const ei = /^alloc_failed (\d+) bytes$/;

    function Ri(ii, ui) {
      return Wi(ii, ui) ? `trap=alloc_failed ${ui} bytes` : `trap=${ii}`
    }

    function Wi(ii, ui) {
      return "unreachable" === ii && ui > 0
    }

    function mi(ii, ui, Ui) {
      const ei = function(ii) {
        return ii instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ii.message) ? "unreachable" : /out of bounds/i.test(ii.message) ? "out_of_bounds" : "runtime_error" : (ii instanceof RangeError || ii instanceof Error && "InternalError" === ii.name) && /call stack|recursion/i.test(ii.message) ? "stack_overflow" : "js_error"
      }(ii);
      if ("unreachable" !== ei) return {
        kind: ei,
        panic: null,
        refusedBytes: 0
      };
      const Ri = ui(),
        Wi = Ui();
      return {
        kind: ei,
        panic: Wi > 0 ? null : Ri,
        refusedBytes: Wi
      }
    }
    const li = 300;

    function Gi(ii) {
      return ii.replace(/\s*\n\s*/g, " / ").slice(0, li)
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);