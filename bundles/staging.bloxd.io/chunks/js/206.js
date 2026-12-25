export const id = 206;
export const ids = [206];
export const modules = {
  13353: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      f: () => Yt,
      h: () => gt,
      l: () => dt,
      o: () => xt,
      q: () => Ut,
      t: () => nt
    });
    var kt = Bt(931),
      St = Bt(7251);

    function Nt(tt) {
      return gt(tt) === kt.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function gt(tt) {
      return "object" === typeof tt && null !== tt ? tt.code : void 0
    }
    const Lt = new Set([kt.e.failedConnectionArgs.code, kt.e.failedConnectionArgs2.code, kt.e.failedConnectionArgs4.code, kt.e.failedConnectionArgs5.code]);

    function Yt(tt) {
      return "refused" === (null === tt || void 0 === tt ? void 0 : tt.at) && Lt.has(tt.code)
    }
    let Dt = 0;

    function dt() {
      return Dt++, 1 === Dt ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function xt(tt) {
      var rt;
      return null !== (rt = Object.keys(St.e).find((rt => St.e[rt] === tt))) && void 0 !== rt ? rt : null
    }

    function nt(tt) {
      return "notWhitelisted" === tt ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Ut = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  41921: (tt, rt, Bt) => {
    function kt(tt) {
      return String(tt).replace(/\d/g, (tt => String.fromCharCode(97 + Number(tt))))
    }
    Bt.d(rt, {
      b: () => kt
    })
  },
  41964: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      g: () => gt
    });
    var kt = Bt(41953);
    const St = ["boot", "core_ready", "joined"];
    class Nt {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = tt, this.frames = rt, this.onOver = Bt, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = tt, this.step = Bt, this.stepAtMs = tt, rt || this.show(tt), !0)
      }
      reach(tt, rt) {
        !this.open || St.indexOf(tt) <= St.indexOf(this.step) || (this.step = tt, this.stepAtMs = rt, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(rt - this.visibleFromMs, 0), this.visibleFromMs = rt, this.gap.restart(rt)))
      }
      pageShown(tt) {
        this.open && null === this.visibleFromMs && this.show(tt)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(tt, rt) {
        var Bt, kt, St, Nt;
        const gt = this.startMs;
        if (null === gt || this.over) return null;
        const Lt = null === this.visibleFromMs ? 0 : Math.max(rt - this.visibleFromMs, 0);
        if (this.visibleMs + Lt < 2e3) return "hidden" !== tt ? this.done() : null !== this.visibleFromMs && (this.hide(rt), this.hides++), null;
        const Yt = null === this.visibleFromMs ? null : this.gap.seen(rt),
          Dt = {
            end: tt,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + Lt,
            visibleMs: this.visibleMs + Lt,
            waitedMs: Math.max(rt - gt, 0),
            stepWaitedMs: Math.max(rt - this.stepAtMs, 0),
            hides: this.hides,
            page: null === Yt ? "" : this.gap.words(!1, rt),
            seenMs: null !== (Bt = null === Yt || void 0 === Yt ? void 0 : Yt.spanMs) && void 0 !== Bt ? Bt : 0,
            rafs: null !== (kt = null === Yt || void 0 === Yt ? void 0 : Yt.rafs) && void 0 !== kt ? kt : 0,
            timers: null !== (St = null === Yt || void 0 === Yt ? void 0 : Yt.timers) && void 0 !== St ? St : 0,
            timerGapMs: null !== (Nt = null === Yt || void 0 === Yt ? void 0 : Yt.longestGapMs) && void 0 !== Nt ? Nt : 0
          };
        return this.done(), Dt
      }
      show(tt) {
        this.visibleFromMs = tt, this.gap.restart(tt), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(tt) {
        if (null === this.visibleFromMs) return;
        const rt = Math.max(tt - this.visibleFromMs, 0);
        this.visibleMs += rt, this.stepVisibleMs += rt, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function gt(tt, rt) {
      const Bt = [
        ["", `boot unshown, ${tt.step}, ended ${tt.end}`], ...rt.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...rt.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === rt.videoAd ? [] : [
          [", ", `ad:${rt.videoAd}`]
        ],
        [", ", `step visible ${(0,kt.o)(tt.stepVisibleMs)}`],
        [", ", `visible ${(0,kt.o)(tt.visibleMs)}`], ...tt.page.split(" ").filter((tt => "" !== tt)).map(((tt, rt) => [0 === rt ? ", " : " ", tt])), [", ", `waited ${(0,kt.o)(tt.waitedMs)}`], ...tt.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, kt.j)(Bt)
    }
  },
  41988: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt,
      g: () => Dt,
      k: () => Lt,
      l: () => Nt
    });
    var kt = Bt(931),
      St = Bt(3351);

    function Nt(tt) {
      const rt = tt.endsWith(kt.p);
      return {
        text: (rt ? tt.slice(0, -kt.p.length) : tt) || null,
        dropsCache: rt
      }
    }
    const gt = "Either your internet isn't working or this is a bug.";

    function Lt(tt, rt) {
      const Bt = Dt(tt);
      return null !== Bt.name && "" === kt.e[Bt.name].text && null !== rt ? rt : Bt.reason
    }
    const Yt = "You were removed from the game.";

    function Dt(tt) {
      var rt;
      let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Nt = null !== (rt = Object.keys(kt.e).find((rt => kt.e[rt].code === tt))) && void 0 !== rt ? rt : null;
      if (null === Nt) return {
        code: tt,
        name: Nt,
        reason: null !== Bt && void 0 !== Bt ? Bt : `${gt}\nCode: ${tt}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Lt,
        canReconnect: Dt = !1
      } = kt.e[Nt], dt = tt === kt.e.outdatedVersion.code || tt === kt.e.loadRecaptchaError.code;
      return {
        code: tt,
        name: Nt,
        reason: "" !== Lt ? Lt : null !== Bt && void 0 !== Bt ? Bt : tt === kt.e.gameOrPluginKick.code ? Yt : `Code: ${tt}`,
        canReconnect: Dt,
        automaticallyReconnect: (0, St.w)(tt),
        requiresRefresh: dt
      }
    }
  },
  41927: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt,
      d: () => dt,
      e: () => gt,
      i: () => St,
      j: () => Lt,
      m: () => Dt
    });
    class kt extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function St(tt) {
      return tt instanceof RangeError && /call stack/i.test(tt.message) || tt instanceof Error && "InternalError" === tt.name && /recursion/i.test(tt.message)
    }
    const Nt = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function gt(tt) {
      var rt;
      return tt instanceof WebAssembly.RuntimeError || tt instanceof kt || St(tt) && Nt.test(null !== (rt = tt.stack) && void 0 !== rt ? rt : "")
    }

    function Lt(tt, rt) {
      if (gt(tt)) throw tt;
      console.error(rt, tt)
    }

    function Yt(tt, rt, Bt, St, Nt) {
      if (rt % St !== 0 || rt + Bt > tt.byteLength) throw new kt(`${Nt}: ${Bt} bytes at ${rt}, ${St}-aligned, outside ${tt.byteLength} bytes of memory`)
    }

    function Dt(tt, rt, Bt, kt, St) {
      return 0 === Bt ? null : (Yt(rt, Bt, kt * tt.BYTES_PER_ELEMENT, tt.BYTES_PER_ELEMENT, St), new tt(rt, Bt, kt))
    }

    function dt(tt, rt, Bt, kt, St) {
      return 0 === rt ? null : (Yt(tt, rt, Bt, kt, St), new DataView(tt, rt, Bt))
    }
  },
  42055: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => kt
    });
    const kt = {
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
  41898: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Mt,
      e: () => it,
      h: () => nt,
      l: () => xt
    });
    const kt = 2e3,
      St = "unavailable";
    let Nt = () => Promise.resolve().then((() => Bt(2365))),
      gt = null,
      Lt = null,
      Yt = Dt();

    function Dt() {
      let tt = () => {};
      return {
        promise: new Promise((rt => {
          tt = () => {
            rt(null)
          }
        })),
        resolve: tt
      }
    }

    function dt() {
      if (null === gt) {
        const tt = Nt();
        gt = tt, tt.then((rt => {
          gt === tt && (Lt = rt)
        }), (() => {
          gt === tt && (gt = null)
        }))
      }
      return gt
    }

    function xt() {
      dt().catch((() => {}))
    }

    function nt() {
      Yt.resolve()
    }

    function Ut(tt, rt, Bt, kt) {
      if (null === tt) return {
        errorKind: rt,
        fingerprint: St,
        dedupe: `${rt}|${kt}`
      };
      const {
        fingerprint: Nt
      } = tt.clientErrorKey(rt, Bt, kt);
      return {
        errorKind: rt,
        fingerprint: Nt,
        dedupe: Nt
      }
    }

    function Mt(tt, rt, Bt, kt) {
      return null === Lt ? kt ? (xt(), Ut(null, tt, rt, Bt)) : null : Ut(Lt, tt, rt, Bt)
    }
    async function it(tt, rt, Bt) {
      let St;
      const Nt = new Promise((tt => {
        St = setTimeout((() => {
          tt(null)
        }), kt)
      }));
      try {
        return Ut(await Promise.race([dt(), Nt, Yt.promise]), tt, rt, Bt)
      } catch {
        return Ut(null, tt, rt, Bt)
      } finally {
        clearTimeout(St)
      }
    }
  },
  41893: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      BUILT_IN_ANIMATIONS_SITE: () => fr,
      CAMERA_DIRECTOR_SITE: () => hr,
      CORE_ERRORS_SITE: () => Lr,
      EVENT_OVERFLOW_SITE: () => Wr,
      FIRST_VIEW_SITE: () => Xr,
      GraphicsLostError: () => mB,
      HIDDEN_KILL_RETRY_WORDS: () => bk,
      HIDDEN_RESTORE_FALLBACK_WORDS: () => ck,
      JOIN_SITE: () => Dr,
      LEAVE_SITE: () => dr,
      MAIN_THREAD_SITE: () => Qr,
      MODEL_FEED_SITE: () => xr,
      MODEL_POOL_SITE: () => nr,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => cr,
      NON_FATAL_REPORTS_PER_SESSION: () => Ir,
      PIXEL_N_CHANGE_MEASUREMENT: () => fk,
      PREVIEW_ANIMATIONS_SITE: () => ir,
      QUALITY_STEPS_SITE: () => Or,
      RENDER_RELOAD_SITE: () => Mr,
      REQUEST_DEVICE_SITE: () => wr,
      TEXTURE_NAMES_SITE: () => Ur,
      TEXTURE_PACK_FEED_SITE: () => Kr,
      TEXTURE_PACK_SWAP_SITE: () => Zr,
      TurnstilePageError: () => qB,
      WASM_LOAD_SITE: () => Yr,
      countRenderLost: () => pk,
      crashError: () => kB,
      crashReportsSettled: () => MB,
      deviceLossFields: () => QB,
      deviceLossWords: () => Pk,
      flushCrashReports: () => nB,
      joinFailureCode: () => zB,
      loadRecoveryCode: () => sB,
      lokiTransport: () => yr,
      modelFailureCode: () => GB,
      readTrap: () => OB,
      renderLoss: () => Fk,
      renderReloadMessage: () => mk,
      reportBootUnshown: () => ik,
      reportCameraDirectorFault: () => Qk,
      reportCoreErrors: () => fB,
      reportCrash: () => SB,
      reportDataLoadFailure: () => uk,
      reportDisconnect: () => vB,
      reportDroppedRequiredLimits: () => VB,
      reportEventOverflow: () => Sk,
      reportFirstViewNoTerrain: () => Uk,
      reportFirstViewUnshown: () => Mk,
      reportGlOpenReload: () => TB,
      reportLightFault: () => Dk,
      reportLoadRecovery: () => CB,
      reportLoadReload: () => JB,
      reportMainStall: () => Wk,
      reportMemoryShed: () => xk,
      reportModelFailure: () => RB,
      reportModelPoolFailure: () => EB,
      reportModelsModuleRetry: () => tk,
      reportNoBackendRetry: () => pB,
      reportNoGraphicsScreen: () => DB,
      reportPageJoinFailure: () => oB,
      reportPixelNChange: () => Kk,
      reportReconnectGaveUp: () => IB,
      reportRenderRecovery: () => YB,
      reportRenderReload: () => Ck,
      reportReplayFault: () => Xk,
      reportStaleBuildReload: () => Ak,
      reportStoppedCore: () => PB,
      reportTerrainTextureFailure: () => Vk,
      reportTexturePackFeedLoadFailure: () => Bk,
      reportTexturePackKeptOut: () => kk,
      reportUnstreamedCoreLoad: () => AB,
      reportUnusedSeat: () => HB,
      reportWorkerLost: () => Nk,
      reportWorkerStartTimeout: () => Zk,
      reportWorldgenGaveUp: () => dk,
      reportWorldgenLoadFailure: () => rk,
      reportWorldgenWorkerLost: () => gk,
      reportWorldgenWorkerTrapped: () => Yk,
      resetCrashReports: () => iB,
      setCrashAdPreload: () => Ar,
      setCrashBackend: () => Jr,
      setCrashCoreRecycles: () => qr,
      setCrashScreen: () => Cr,
      setCrashTransport: () => ar,
      showCrash: () => jB,
      showJoinFailure: () => lB,
      showUnsupported: () => yB,
      unknownSkyWords: () => WB,
      unsupportedCrashScreen: () => FB,
      warmCrashCounts: () => gB
    });
    var kt = Bt(153),
      St = Bt(131),
      Nt = Bt(1759),
      gt = Bt(1590),
      Lt = Bt(1595),
      Yt = Bt(2382),
      Dt = Bt(969),
      dt = Bt(7080),
      xt = Bt(2374),
      nt = Bt(6818),
      Ut = Bt(41898),
      Mt = Bt(1203);
    const it = "wasm client fatal panic",
      Wt = 120,
      ft = 160,
      Kt = new RegExp(`^(?:${["called `Option::unwrap\\(\\)` on a `None` value","index out of bounds: the len is \\d+ but the index is \\d+","range (?:start|end) index \\d+ out of range for slice of length \\d+","slice index starts at \\d+ but ends at \\d+","attempt to (?:add|subtract|multiply|divide|negate|shift left|shift right|calculate the remainder)[a-z ]*","(?:RefCell )?already (?:mutably )?borrowed","internal error: entered unreachable code","not (?:yet )?implemented","capacity overflow","explicit panic"].join("|")})`),
      Zt = /^(?:called `Result::unwrap\(\)` on an `Err` value|a WebGPU call failed): JsValue\((\w{1,40}: (?:GPU\w+\.\w+: [A-Za-z ]+|Failed to execute '\w+' on 'GPU\w+'))/;

    function Xt(tt) {
      var rt, Bt, kt, St;
      const [, Nt, gt] = null !== (rt = /^panicked at (\S+?:\d+:\d+):?\s*(.*)/.exec(tt)) && void 0 !== rt ? rt : [];
      if (void 0 === Nt || void 0 === gt) return {
        at: "unknown",
        words: "withheld"
      };
      const Lt = null !== (Bt = null === (kt = Zt.exec(gt)) || void 0 === kt ? void 0 : kt[1]) && void 0 !== Bt ? Bt : null === (St = Kt.exec(gt)) || void 0 === St ? void 0 : St[0];
      return {
        at: Nt.slice(-Wt),
        words: (null !== Lt && void 0 !== Lt ? Lt : "withheld").slice(0, ft)
      }
    }
    let Qt = !1;
    var wt = Bt(8087),
      ht = Bt(41907),
      Ot = Bt(41921),
      jt = Bt(3351);
    var Pt = Bt(6983),
      ct = Bt(855),
      bt = Bt(112),
      mt = Bt(824),
      yt = Bt(3358),
      Ft = Bt(9859),
      pt = Bt(1110),
      st = Bt(41924),
      Ct = Bt(41953),
      Vt = Bt(41964),
      Tt = Bt(41968),
      ut = Bt(41976),
      Jt = Bt(8095);
    const At = new Map([
        [Jt.x.SetCamDir, "set_cam_dir"],
        [Jt.x.SetCameraZoom, "set_camera_zoom"],
        [Jt.x.PlayerZoom, "player_zoom_option"],
        [Jt.x.ForcedDirection, "forced_camera_direction_option"],
        [448, "third_person_for"],
        [Jt.x.ScriptedPose, "scripted_pose"],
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
      qt = new Map([
        [Jt.y.Length, "length"],
        [Jt.y.NotFinite, "not_finite"],
        [Jt.y.ZeroDirection, "zero_direction"],
        [Jt.y.OutOfRange, "out_of_range"],
        [Jt.y.UnknownKind, "unknown_kind"]
      ]);

    function zt(tt, rt) {
      var Bt, kt;
      if (tt !== wt.Q.CameraCmdBad) return;
      const St = 65535 & rt,
        Nt = rt >>> 16;
      return {
        lastErrorDetail: `${null!==(Bt=At.get(St))&&void 0!==Bt?Bt:`cmd_${St}`}:${null!==(kt=qt.get(Nt))&&void 0!==kt?kt:`kind_${Nt}`}`
      }
    }
    var lt = Bt(41982),
      ot = Bt(41985),
      et = Bt(41880),
      Ht = Bt(3299),
      vt = Bt(3304),
      It = Bt(42021),
      Gt = Bt(41957),
      Rt = Bt(42048),
      Et = Bt(42059),
      tr = Bt(42067),
      rr = Bt(6398),
      Br = Bt(42076),
      kr = Bt(41822),
      Sr = Bt(41614),
      Nr = Bt(42084);
    const gr = "[bloxd-wasm-client]",
      Lr = "coreErrors",
      Yr = "wasmLoad",
      Dr = "join",
      dr = "leave",
      xr = "modelFeed",
      nr = "modelWorkerPool",
      Ur = "textureNames",
      Mr = "renderReload",
      ir = "previewAnimations",
      Wr = "eventOverflow",
      fr = "builtInAnimations",
      Kr = "texturePackFeed",
      Zr = "texturePackSwap",
      Xr = "firstView",
      Qr = "mainThread",
      wr = "requestDevice",
      hr = "cameraDirector",
      Or = "qualitySteps",
      jr = 300,
      Pr = 64,
      cr = 8;
    let br = 0;
    const mr = new Set,
      yr = (tt, rt) => {
        const Bt = zr[tt.kind],
          kt = {
            backend: Vr,
            adPreload: Tr,
            coreRecycles: ur
          };
        if (null === Bt) return void Fr(tt, rt, kt, null);
        const St = (0, Ut.b)(Bt, tt.message, tt.code, tt.fatal);
        null === St ? xB("Loki", (async () => {
          Fr(tt, rt, kt, await (0, Ut.e)(Bt, tt.message, tt.code))
        })) : Fr(tt, rt, kt, St)
      };

    function Fr(tt, rt, Bt, kt) {
      let {
        backend: St,
        adPreload: Nt,
        coreRecycles: gt
      } = Bt;
      const {
        kind: Yt,
        code: Dt,
        site: dt,
        fatal: nt,
        details: Ut
      } = tt;
      if (!nt)
        if (null === kt || (0, xt.c)(kt.errorKind) || mr.has(kt.dedupe)) {
          if (br >= cr) return;
          br++
        } else mr.add(kt.dedupe);
      const Mt = {
        ...Ut,
        kind: Yt,
        code: Dt,
        site: dt,
        fatal: String(nt),
        backend: St
      };
      Nt && (Mt.adPreload = "true"), gt > 0 && (Mt.coreRecycles = String(gt)), null !== kt && (Mt.errorKind = kt.errorKind, Mt.fingerprint = kt.fingerprint), rt instanceof Error && "string" === typeof rt.stack && (Mt.causeStack = rt.stack.slice(0, 2e3)), (0, Lt.sK)(kB(tt, rt), Mt)
    }
    let pr = yr;

    function ar(tt) {
      const rt = pr;
      return pr = tt, rt
    }
    let sr = () => {};

    function Cr(tt) {
      const rt = sr;
      return sr = tt, rt
    }
    let Vr = "unpicked",
      Tr = !1,
      ur = 0;

    function Jr(tt) {
      Vr = tt
    }

    function Ar(tt) {
      Tr = tt
    }

    function qr(tt) {
      ur = tt
    }
    const zr = {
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
      lr = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      or = new Set(["unstreamedLoad"]),
      er = new Set(["linkCensus", "linksReadAfterView", "pixelNChange"]);

    function Hr(tt) {
      return er.has(tt) || or.has(tt)
    }
    let vr = !1;
    const Ir = 20,
      Gr = new Map;
    let Rr = 0,
      Er = 0;
    const tB = new Set;
    let rB = !1;
    const BB = new Set;

    function kB(tt, rt) {
      const Bt = Object.assign(new Error(`${tt.code}: ${tt.message}`), {
        name: "WasmClientCrash",
        cause: null !== rt && void 0 !== rt ? rt : void 0
      });
      return rt instanceof Error && rt.stack && (Bt.stack = rt.stack), Bt
    }

    function SB(tt) {
      var rt, kt;
      const {
        kind: St,
        code: Nt,
        site: gt,
        fatal: Lt,
        message: Dt,
        error: dt
      } = tt, xt = !1 !== tt.toTransport && !or.has(St), nt = !Lt && xt && !er.has(St), Ut = {
        kind: St,
        code: Nt,
        site: gt,
        fatal: Lt,
        message: Dt,
        details: null !== (rt = tt.details) && void 0 !== rt ? rt : {}
      };
      void 0 !== tt.countContext && (Ut.countContext = tt.countContext);
      const Mt = `${Nt}@${gt}${void 0===tt.instance?"":`#${tt.instance}`}${Lt?"!":""}`,
        it = (null !== (kt = Gr.get(Mt)) && void 0 !== kt ? kt : 0) + 1;
      if (Gr.set(Mt, it), 1 === it && (Hr(St) || dB((() => {
          const rt = tt.countAs;
          void 0 === rt || tB.has(rt.errorKind) ? (0, Yt.i)(St, Nt, Dt) : (0, Yt.h)(rt.errorKind, rt.code, `${rt.error.name}: ${rt.error.message}`)
        }))), void 0 !== tt.countAs && 1 === it && LB(tt.countAs), it > 1 ? 0 === (it & it - 1) && dB((() => {
          console.warn(`${gr} ${Nt} at ${gt} reported ${it} times`)
        })) : nt && Rr >= Ir ? dB((() => {
          console.warn(`${gr} ${St} ${Nt} at ${gt}: ${Dt} (not sent: the session's ${Ir} went)`, Ut.details, null !== dt && void 0 !== dt ? dt : "")
        })) : (nt && Rr++, function(tt, rt, kt, St) {
          var Nt, gt;
          const {
            kind: Lt,
            code: Dt,
            site: dt,
            fatal: xt,
            message: nt,
            details: Ut
          } = tt;
          dB((() => {
            (xt ? console.error : console.warn)(`${gr} ${Lt} ${Dt} at ${dt}: ${nt}`, Ut, null !== rt && void 0 !== rt ? rt : "")
          }));
          const Mt = lr[Lt],
            it = null !== (Nt = null !== (gt = zr[Lt]) && void 0 !== gt ? gt : Mt) && void 0 !== Nt ? Nt : null;
          St || null === it || NB((async () => {
            const {
              reportCappedWasmFailure: rt,
              reportUncappedWasmFailure: kt,
              reportWasmFailure: St
            } = await Bt.e(301).then((() => Bt(41603))), Nt = er.has(Lt) ? kt : void 0 === Mt ? St : rt, gt = function(tt) {
              let {
                kind: rt,
                site: Bt,
                fatal: kt,
                details: St,
                countContext: Nt
              } = tt;
              if ("crash" !== rt) return Nt;
              return {
                ...St,
                site: Bt,
                fatal: String(kt)
              }
            }(tt), dt = () => {
              void 0 === gt ? Nt(it, nt, Dt) : Nt(it, nt, Dt, gt)
            };
            Hr(Lt) ? (0, Yt.e)(dt) : dt()
          }));
          kt && dB((() => {
            pr(tt, rt)
          }))
        }(Ut, dt, xt, void 0 !== tt.countAs)), Lt) {
        var Wt;
        const rt = null !== (Wt = tt.screen) && void 0 !== Wt ? Wt : {
          text: (0, tr.d)(Ut, !0),
          reload: !0,
          stillBlocked: null
        };
        dB((() => {
          sr(rt)
        }))
      }
      return Ut
    }

    function NB(tt) {
      xB("counts", (async () => {
        const {
          peekVisitSessionId: rt
        } = await Promise.resolve().then((() => Bt(1187)));
        null !== rt() && (await tt(), vr = !0)
      }))
    }

    function gB() {
      Promise.all([Promise.resolve().then((() => Bt(1187))), Bt.e(301).then((() => Bt(41603)))]).catch((tt => {
        console.warn(`${gr} the counts' modules didn't load ahead`, tt)
      }))
    }

    function LB(tt) {
      tB.has(tt.errorKind) || (tB.add(tt.errorKind), NB((async () => {
        const {
          reportClientError: rt
        } = await Promise.resolve().then((() => Bt(2362)));
        rt(tt.errorKind, tt.error, tt.code, !0, void 0, tt.fields)
      })))
    }

    function YB(tt, rt) {
      xB("render_lost", (async () => {
        const [{
          reportClientError: kt
        }, {
          CAPPED_COUNTS_VISIT_CAP: St
        }] = await Promise.all([Promise.resolve().then((() => Bt(2362))), Bt.e(301).then((() => Bt(41603)))]);
        kt("render_lost", rt, tt, !0, St)
      }))
    }

    function DB(tt, rt) {
      let {
        noGraphics: kt
      } = tt;
      void 0 === kt || rB || (rB = !0, NB((async () => {
        const {
          reportAnalyticsClick: tt
        } = await Promise.resolve().then((() => Bt(1938)));
        tt({
          id: "play.no_graphics_screen",
          value: `${kt}:${(0,bt.isMobileApp)()?"app":"web"}:${rt}`
        })
      })))
    }

    function dB(tt) {
      try {
        tt()
      } catch (rt) {
        try {
          console.warn(`${gr} could not send a report`, rt)
        } catch {}
      }
    }

    function xB(tt, rt) {
      try {
        const Bt = rt().catch((rt => {
          console.warn(`${gr} could not send the report to ${tt}`, rt)
        })).finally((() => {
          BB.delete(Bt)
        }));
        BB.add(Bt)
      } catch (Bt) {
        console.warn(`${gr} could not send the report to ${tt}`, Bt)
      }
    }
    async function nB(tt) {
      let rt;
      (0, Ut.h)();
      const Bt = new Promise((Bt => {
        rt = setTimeout(Bt, tt)
      }));
      await Promise.race([UB(), Bt]), clearTimeout(rt)
    }
    async function UB() {
      if (await Promise.allSettled([...BB]), vr) try {
        const {
          flushClientAnalyticsEvents: tt
        } = await Promise.resolve().then((() => Bt(1957)));
        await tt()
      } catch (tt) {
        console.warn(`${gr} could not send the counts`, tt)
      }
    }
    async function MB() {
      for (; BB.size > 0;) await Promise.allSettled([...BB])
    }

    function iB() {
      Gr.clear(), rB = !1, Rr = 0, vr = !1, br = 0, mr.clear(), Er = 0, tB.clear(), Qt = !1, (0, ht.F)()
    }

    function WB(tt) {
      const rt = "object" === typeof tt && null !== tt ? tt.type : tt;
      return "string" !== typeof rt ? "sky not named" : `sky ${JSON.stringify(Array.from(rt).slice(0,Pr).join(""))}`
    }

    function fB(tt, rt, Bt, kt, St, Nt) {
      Er += rt;
      for (const {
          code: xt,
          detail: nt
        }
        of tt) {
        var Lt, Yt, Dt;
        const tt = (0, wt.me)(xt),
          rt = (0, ht.q)(xt, nt),
          Ut = rt || (0, ht.l)(xt, nt),
          Mt = (0, ht.y)(xt, nt),
          it = rt ? "CORE-RenderPreviewLinkPending" : Ut ? "CORE-RenderLinkPending" : null !== Mt ? (0, ht.x)(Mt) : `CORE-${tt}`,
          Wt = (0, ht.h)(xt, nt),
          ft = null === kt || void 0 === kt ? void 0 : kt(xt, nt),
          Kt = void 0 !== (null === Wt || void 0 === Wt ? void 0 : Wt.gpuDetails),
          Zt = Kt ? null === (Lt = (0, mt.A)()) || void 0 === Lt ? void 0 : Lt.renderer : void 0,
          Xt = Kt ? ` ${(0,ht.B)()}` : "",
          Qt = Array.from([Zt && `gpu ${(0,Ot.b)(Zt)}`, ft].filter(Boolean).join("; ")).slice(0, jr).join(""),
          jt = `core error ${tt}${null!==(Yt=null===Wt||void 0===Wt?void 0:Wt.words)&&void 0!==Yt?Yt:""}${Xt}${Qt?`: ${Qt}`:""}`,
          Pt = xt === wt.Q.RenderDeviceLost ? Nt : void 0,
          ct = (0, ut.e)(xt, nt),
          bt = zt(xt, nt),
          yt = Pt ? ZB({
            ...Pt
          }) : null !== ct && void 0 !== ct ? ct : bt,
          Ft = {
            errorCode: String(xt),
            detail: String(nt),
            droppedBefore: String(Er),
            wasmBuild: Bt.wasm,
            clientVersion: Bt.client,
            ...null === Wt || void 0 === Wt ? void 0 : Wt.gpuDetails,
            ...QB(xt, nt),
            ...Pt,
            ...ct,
            ...bt
          };
        if ((0, ht.t)(xt, nt) && (0, dt.f)(), (0, ht.s)(xt, nt)) {
          const tt = (0, ht.J)(xt, nt, ht.d);
          null !== tt && (0, dt.d)(tt);
          const rt = (0, ht.J)(xt, nt, ht.f);
          null !== rt && (0, dt.e)(rt), dB((() => {
            console.info(`${gr} coreError ${it}: ${jt} (not sent: a session's underwater twins note, no failure)`, Ft);
            const tt = (0, ht.L)(xt, nt);
            null !== tt && (0, gt.V)({
              path: tt,
              atMs: performance.now()
            })
          }))
        } else null !== Wt && (0, ht.E)(Wt) ? dB((() => {
          console.warn(`${gr} coreError ${it}: ${jt} (not sent: the session's render warnings of its kind went)`, Ft)
        })) : XB(xt) ? dB((() => {
          console.warn(`${gr} coreError ${it}: ${jt} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, Ft)
        })) : SB({
          kind: Ut || "recovered" === Mt ? "recovered" : hB(xt, nt),
          code: it,
          site: Lr,
          fatal: !1,
          message: jt,
          details: Ft,
          instance: null !== (Dt = null === Wt || void 0 === Wt ? void 0 : Wt.instance) && void 0 !== Dt ? Dt : wB(xt, nt, St),
          countContext: null !== Wt && void 0 !== Wt && Wt.countContext ? KB(Wt.countContext, ft) : yt
        })
      }
    }

    function KB(tt, rt) {
      const Bt = {
          ...tt
        },
        kt = "link_read" === tt.twinsCall ? (0, ht.G)(rt) : null;
      return null !== kt && (Bt.twinsProgram = kt), ZB(Bt)
    }

    function ZB(tt) {
      const rt = (0, Dt.c)();
      return null !== rt && (tt.gpuFamily = rt), tt
    }

    function XB(tt) {
      if (tt !== wt.Q.AudioUnknownSound && tt !== wt.Q.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: rt,
        lobbyName: Bt
      } = (0, Nt.b)();
      return null !== rt && (!!(0, kt.j)(rt) || tt === wt.Q.AudioUnknownSound && (0, St.i)(rt, Bt))
    }

    function QB(tt, rt) {
      if (tt !== wt.Q.RenderDeviceLost) return;
      const Bt = rt >>> wt.X.LINKS_IN_FLIGHT_SHIFT & wt.X.LINKS_IN_FLIGHT_MAX,
        kt = rt >>> wt.X.OLDEST_LINK_SHIFT & wt.X.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(Bt),
        oldestLinkMs: String(kt * wt.X.OLDEST_LINK_UNIT_MS)
      }
    }

    function wB(tt, rt, Bt) {
      if (tt === wt.Q.RenderDeviceLost) return null !== Bt && void 0 !== Bt ? Bt : 0 !== (rt & wt.X.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function hB(tt, rt) {
      return tt === wt.Q.JobsHeapGaveUp ? "meshHeap" : (0, ht.o)(tt, rt) ? "linksReadAfterView" : (0, ht.i)(tt, rt) ? "linkCensus" : "coreError"
    }

    function OB(tt) {
      return (0, Br.k)(tt instanceof kr.e ? tt.trap : tt, Ht.z, Ht.Y)
    }

    function jB(tt, rt, Bt) {
      return bB(tt, rt, Bt, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function PB(tt, rt, Bt) {
      return bB(tt, rt, Bt, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function cB(tt) {
      let {
        kind: rt,
        panic: Bt,
        refusedBytes: kt
      } = tt;
      const St = {
        trapKind: rt
      };
      return null !== Bt && (St.panic = (0, Br.i)(Bt)), kt > 0 && (St.refusedAllocation = String(kt)), St
    }

    function bB(tt, rt, Bt, kt, St) {
      let {
        memoryDetails: Nt = {},
        memoryStep: gt
      } = kt;
      const {
        code: Yt,
        details: Dt,
        message: dt
      } = (0, st.S)(tt, rt), xt = [];
      if (Object.assign(Dt, (0, Sr.d)(tt.error)), null !== Bt) {
        Object.assign(Dt, cB(Bt)), xt.push((0, Br.o)(Bt.kind, Bt.refusedBytes));
        const {
          panic: tt
        } = Bt;
        St && null !== tt && dB((() => {
          ! function(tt, rt) {
            let {
              code: Bt,
              backend: kt,
              clientVersion: St
            } = rt;
            Qt || (Qt = !0, (0, Lt.logClientLineFromEveryPage)(it, {
              ...(0, Mt.c)(),
              ...Xt(tt),
              code: Bt,
              backend: kt,
              clientVersion: St
            }))
          }(tt, {
            code: Yt,
            backend: Vr,
            clientVersion: rt.client
          })
        }))
      }
      void 0 !== gt && xt.push(`memory=${gt}`);
      const nt = tt.error instanceof mB;
      return SB({
        kind: "crash",
        code: Yt,
        site: tt.site,
        fatal: St,
        message: [...xt, dt].join("; "),
        details: {
          ...Dt,
          ...Nt,
          ...void 0 === gt ? {} : {
            memoryStep: gt
          }
        },
        error: tt.error,
        screen: nt ? FB("graphicsLost") : void 0 !== gt ? FB("memory") : void 0
      })
    }
    class mB extends Error {}

    function yB(tt, rt, Bt) {
      return SB({
        kind: "unsupported",
        code: rt,
        site: Yr,
        fatal: !0,
        message: Bt,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: tt,
          status: rt
        },
        screen: FB(tt, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }

    function FB(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Bt = (0, Et.d)(),
        kt = (0, tr.m)(tt, Bt),
        St = "noContext" === tt || "graphicsLost" === tt ? (0, tr.h)(tt, Bt) : null;
      return {
        text: rt && "noContext" === tt ? (0, tr.h)(tt, Bt) : kt,
        reload: "general:tryAgain" === kt.confirm,
        stillBlocked: St
      }
    }

    function pB(tt, rt, Bt) {
      return SB({
        kind: "recovered",
        code: "reprobed" === tt ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: Yr,
        fatal: !1,
        message: Bt,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: rt,
          step: tt
        }
      })
    }
    const aB = 9;

    function sB(tt) {
      const rt = "recovered" === tt.outcome ? "recovered" : "gave_up",
        Bt = "load" === tt.step ? `wasm_load_${rt}${tt.oom?"_oom":""}` : `no_context_${rt}`;
      return "recovered" === tt.outcome ? `${Bt}_t${Math.min(tt.tries,aB)}` : "load" === tt.step ? `${Bt}_${tt.stage}` : Bt
    }

    function CB(tt) {
      const {
        step: rt,
        outcome: Bt,
        tries: kt,
        detail: St,
        details: Nt = {}
      } = tt, gt = "load" === tt.step ? {
        stage: tt.stage,
        ...tt.oom ? {
          oom: "true"
        } : {}
      } : {};
      return SB({
        kind: "recovered",
        code: sB(tt),
        site: Yr,
        fatal: !1,
        message: St,
        details: {
          ...Nt,
          step: rt,
          outcome: Bt,
          tries: String(kt),
          ...gt
        }
      })
    }

    function VB(tt) {
      return SB({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: wr,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: tt.join(",")
        }
      })
    }

    function TB(tt) {
      return SB({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: Yr,
        fatal: !1,
        message: tt
      })
    }
    const uB = "reload=wasm";

    function JB(tt, rt, Bt) {
      return SB({
        kind: "unsupported",
        code: rt,
        site: Yr,
        fatal: !1,
        message: [uB, Bt].join("; "),
        details: {
          cause: tt,
          status: rt,
          fallback: "wasmReload"
        }
      })
    }

    function AB() {
      const {
        code: tt,
        message: rt
      } = rr.c;
      return SB({
        kind: "unstreamedLoad",
        code: tt,
        site: Yr,
        fatal: !1,
        message: rt
      })
    }
    class qB extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function zB(tt) {
      return tt instanceof lt.n ? 0 === tt.code ? "JOIN-matchmake" : `JOIN-${tt.code}` : tt instanceof lt.b ? 0 === tt.code ? `JOIN-${tt.stage}` : `JOIN-${tt.stage}-${tt.code}` : tt instanceof Tt.e ? "JOIN-gameCode" : tt instanceof qB ? "JOIN-turnstilePage" : tt instanceof lt.u ? "JOIN-trafficCheck" : tt instanceof Ft.f ? "JOIN-timeout" : "JOIN-network"
    }

    function lB(tt, rt) {
      const Bt = (0, Sr.h)(tt),
        kt = {
          wasmBuild: rt.wasm,
          clientVersion: rt.client
        },
        St = tt instanceof qB ? {
          text: (0, tr.i)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        Nt = (0, ot.d)(tt),
        gt = "expected" !== Nt;
      return SB({
        kind: "join",
        code: zB(tt),
        site: Dr,
        fatal: !0,
        message: Bt,
        details: kt,
        error: tt,
        screen: St,
        toTransport: gt,
        instance: Nt
      })
    }

    function oB(tt, rt, Bt) {
      var kt;
      const St = (0, ot.d)(tt),
        Nt = {
          cause: (tt instanceof lt.b || tt instanceof lt.n) && null !== (kt = tt.serverText) && void 0 !== kt ? kt : "",
          sinceJoinStart: (0, yt.d)(Bt.sinceJoinStartMs),
          game: Bt.game,
          ...(0, yt.g)(),
          wasmBuild: rt.wasm,
          clientVersion: rt.client
        };
      return SB({
        kind: "pageJoin",
        code: zB(tt),
        site: Dr,
        fatal: !1,
        message: (0, Sr.h)(tt),
        details: Nt,
        error: tt,
        toTransport: "unrecognised" === St,
        instance: St
      })
    }
    const eB = {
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

    function HB(tt, rt) {
      let {
        unused: Bt,
        answered: kt,
        GK: St
      } = tt;
      const {
        code: Nt,
        message: gt
      } = eB[Bt], Lt = {
        unused: Bt,
        answered: String(kt),
        GK: String(St),
        wasmBuild: rt.wasm,
        clientVersion: rt.client
      };
      return SB({
        kind: "seat",
        code: Nt,
        site: Dr,
        fatal: !1,
        message: gt,
        details: Lt
      })
    }

    function vB(tt, rt, Bt) {
      var kt;
      let St = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (kt = tt.name) && void 0 !== kt ? kt : String(tt.code);
      const Nt = {
          closeCode: String(tt.code),
          recognised: String(null !== tt.name),
          closeReason: Bt.closeReason,
          sinceJoined: (0, yt.d)(Bt.sinceJoinedMs),
          game: Bt.game,
          ...(0, yt.g)(),
          wasmBuild: rt.wasm,
          clientVersion: rt.client
        },
        gt = null === tt.name && !(0, yt.f)(tt.code);
      return SB({
        kind: "disconnect",
        code: St,
        site: dr,
        fatal: !1,
        message: "Left room",
        details: Nt,
        toTransport: gt
      })
    }

    function IB(tt, rt) {
      const Bt = {
        ...(0, jt.A)(tt),
        wasmBuild: rt.wasm,
        clientVersion: rt.client
      };
      return SB({
        kind: "disconnect",
        code: `reconnect-${(0,jt.y)(tt)}`,
        site: Dr,
        fatal: !1,
        message: "Reconnect failed",
        details: Bt
      })
    }

    function GB(tt) {
      return tt.error instanceof vt.f ? `MODEL-${tt.error.status}` : tt.error instanceof It.h ? "MODEL-ring" : "MODEL-network"
    }

    function RB(tt, rt) {
      const Bt = GB(tt),
        kt = `model file ${tt.file} ${tt.startup?"(startup) ":""}could not load`,
        St = {
          file: String(tt.file),
          url: tt.url,
          wasmBuild: rt.wasm,
          clientVersion: rt.client
        };
      return SB({
        kind: tt.startup ? "model" : "modelLate",
        code: Bt,
        site: xr,
        fatal: tt.startup,
        message: kt,
        details: St,
        error: tt.error
      })
    }

    function EB(tt, rt) {
      const Bt = {
        wasmBuild: rt.wasm,
        clientVersion: rt.client
      };
      return SB({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: nr,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: Bt,
        error: tt
      })
    }

    function tk(tt, rt, Bt) {
      const kt = {
        delayMs: String(rt),
        wasmBuild: Bt.wasm,
        clientVersion: Bt.client
      };
      tt instanceof vt.f && (kt.status = String(tt.status));
      return SB({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: nr,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: kt,
        error: tt
      })
    }

    function rk(tt, rt) {
      const Bt = {
        wasmBuild: rt.wasm,
        clientVersion: rt.client
      };
      return SB({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: st.M,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: Bt,
        error: tt
      })
    }

    function Bk(tt, rt) {
      const Bt = {
        wasmBuild: rt.wasm,
        clientVersion: rt.client
      };
      return SB({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: Kr,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: Bt,
        error: tt
      })
    }

    function kk(tt, rt, Bt, kt) {
      const St = {
        wasmBuild: kt.wasm,
        clientVersion: kt.client
      };
      return SB({
        kind: "texturePackKeptOut",
        code: (0, nt.h)("wasm", tt, rt),
        site: Zr,
        fatal: !1,
        message: rt.detail,
        details: St,
        error: Bt
      })
    }

    function Sk(tt, rt) {
      const {
        frames: Bt,
        acks: kt,
        mask: St,
        outcome: Nt
      } = tt, gt = {
        frames: String(Bt),
        acks: String(kt),
        mask: String(St),
        outcome: null !== Nt && void 0 !== Nt ? Nt : "resynced",
        wasmBuild: rt.wasm,
        clientVersion: rt.client
      };
      return SB({
        kind: "recovered",
        code: "rejoined" === Nt ? "CORE-eventOverflowRejoin" : "failed" === Nt ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: Wr,
        fatal: !1,
        message: `the event buffer refused records in ${Bt} frames`,
        details: gt
      })
    }

    function Nk(tt, rt, Bt) {
      return SB({
        kind: "recovered",
        code: "CORE-workerLost",
        site: tt,
        fatal: !1,
        message: `a ${tt} worker was lost`,
        details: {
          reason: rt,
          wasmBuild: Bt.wasm,
          clientVersion: Bt.client
        }
      })
    }

    function gk(tt, rt, Bt, kt) {
      const St = {
          reason: tt,
          pageBuild: kt.build,
          pageAgeMin: String(Math.floor(kt.ageMs / 6e4)),
          wasmBuild: Bt.wasm,
          clientVersion: Bt.client
        },
        Nt = rt ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return SB({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: st.M,
        fatal: !1,
        message: Nt,
        details: St
      })
    }
    const Lk = ["first", "second", "third", "fourth"];

    function Yk(tt, rt, Bt, kt) {
      var St;
      const Nt = (0, Br.o)(tt.kind, tt.refusedBytes),
        gt = {
          ...cB(tt),
          wasmMemoryMiB: String(Math.floor(tt.memoryBytes / 2 ** 20)),
          errorCount: String(rt)
        },
        Lt = {
          ...gt,
          wasmBuild: kt.wasm,
          clientVersion: kt.client
        },
        Yt = null !== (St = Lk[rt - 1]) && void 0 !== St ? St : "later";
      return SB({
        kind: "recovered",
        code: "CORE-worldgenWorkerTrapped",
        site: st.M,
        fatal: !1,
        message: `${Nt}; a world-gen worker trapped, the page's ${Yt}: ${Bt?"restarted":"chunks come whole"}`,
        details: Lt,
        instance: String(rt),
        countContext: gt
      })
    }

    function Dk(tt, rt, Bt) {
      const kt = {
        wasmBuild: Bt.wasm,
        clientVersion: Bt.client
      };
      return SB({
        kind: "recovered",
        code: tt,
        site: st.u,
        fatal: !1,
        message: rt,
        details: kt
      })
    }

    function dk(tt, rt) {
      const Bt = {
        lastReason: tt,
        wasmBuild: rt.wasm,
        clientVersion: rt.client
      };
      return SB({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: st.M,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: Bt
      })
    }

    function xk(tt, rt, Bt) {
      return SB({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: st.r,
        fatal: !1,
        message: `${(0,et.t)(tt)}: the session shed load`,
        details: {
          cause: tt,
          ...rt,
          wasmBuild: Bt.wasm,
          clientVersion: Bt.client
        }
      })
    }

    function nk(tt, rt, Bt, kt) {
      var St, Nt;
      return {
        game: tt,
        cause: rt,
        census: null === Bt ? "none" : JSON.stringify(Bt),
        gpu: null !== (St = null === (Nt = (0, mt.A)()) || void 0 === Nt ? void 0 : Nt.renderer) && void 0 !== St ? St : "",
        browser: (0, ht.B)(),
        wasmBuild: kt.wasm,
        clientVersion: kt.client
      }
    }

    function Uk(tt, rt, Bt, kt) {
      const St = (0, ht.C)(),
        Nt = {
          ...nk(tt, rt, Bt, kt),
          renderWarned: String(St)
        },
        gt = `first view drew no whole terrain in ${Gt.e/1e3} s, ${rt}${St?", render warned":""}`;
      return SB({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: Xr,
        fatal: !1,
        message: gt,
        details: Nt
      })
    }

    function Mk(tt, rt, Bt, kt, St) {
      const Nt = {
          ...nk(tt, Bt.cause, kt, St),
          waitedMs: String(Math.round(rt.waitedMs)),
          visibleMs: String(Math.round(rt.visibleMs)),
          drawnMs: String(Math.round(rt.drawnMs)),
          frames: String(rt.frames),
          renderPending: String(Bt.renderPending),
          viewWait: null === Bt.wait ? "none" : Bt.wait.slice(0, 6).join(",")
        },
        gt = (0, Ct.k)(rt, Bt);
      return SB({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: Xr,
        fatal: !1,
        message: gt,
        details: Nt
      })
    }

    function ik(tt, rt, Bt, kt) {
      var St, Nt;
      const gt = {
          game: tt,
          step: rt.step,
          end: rt.end,
          matchmaking: String(Bt.matchmaking),
          pack: String(Bt.pack),
          videoAd: Bt.videoAd,
          stepVisibleMs: String(Math.round(rt.stepVisibleMs)),
          visibleMs: String(Math.round(rt.visibleMs)),
          stepWaitedMs: String(Math.round(rt.stepWaitedMs)),
          waitedMs: String(Math.round(rt.waitedMs)),
          hides: String(rt.hides),
          seenMs: String(Math.round(rt.seenMs)),
          rafs: String(rt.rafs),
          timers: String(rt.timers),
          timerGapMs: String(Math.round(rt.timerGapMs)),
          gpu: null !== (St = null === (Nt = (0, mt.A)()) || void 0 === Nt ? void 0 : Nt.renderer) && void 0 !== St ? St : "",
          browser: (0, ht.B)(),
          wasmBuild: kt.wasm,
          clientVersion: kt.client
        },
        Lt = (0, Vt.g)(rt, Bt);
      return SB({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: Xr,
        fatal: !1,
        message: Lt,
        details: gt
      })
    }

    function Wk(tt, rt, Bt, kt, St) {
      const Nt = function() {
          var tt;
          return null !== (tt = (0, Dt.x)()) && void 0 !== tt ? tt : "unknown"
        }(),
        gt = function(tt, rt, Bt, kt, St) {
          const Nt = null === rt ? "untimed" : `${Math.round(rt)} ms`;
          return `frames stalled, ${Bt}, gpu ${(0,Ot.b)(St)}, blocking ${Nt}, drawn ${Math.round(tt)} ms apart, timers ${kt.timers}, timer gap ${Math.round(kt.longestGapMs)} ms`
        }(tt, rt, Bt, kt, Nt),
        Lt = {
          gpuModel: Nt,
          wasmBuild: St.wasm,
          clientVersion: St.client
        };
      return SB({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: Qr,
        fatal: !1,
        message: gt,
        details: Lt
      })
    }
    const fk = "pixel_n_change";

    function Kk(tt, rt, Bt, kt) {
      const St = "CORE-pixelNChange";
      (0, Lt.logClientMeasurement)(fk, kt, {
        ...Bt,
        code: St,
        message: rt
      });
      const Nt = {
        ...Bt,
        ...Object.fromEntries(Object.entries(kt).map((tt => {
          let [rt, Bt] = tt;
          return [rt, String(Bt)]
        })))
      };
      return SB({
        kind: "pixelNChange",
        code: St,
        site: Or,
        fatal: !1,
        message: rt,
        details: Nt,
        instance: tt,
        toTransport: !1
      })
    }

    function Zk(tt, rt, Bt) {
      return SB({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: tt,
        fatal: !1,
        message: `a ${tt} worker did not start`,
        details: {
          waitedMs: String(Math.round(rt)),
          wasmBuild: Bt.wasm,
          clientVersion: Bt.client
        }
      })
    }

    function Xk(tt, rt, Bt) {
      return SB({
        kind: "recovered",
        code: "CORE-replayFault",
        site: tt,
        fatal: !1,
        message: `the replay's ${tt} failed`,
        details: {
          wasmBuild: Bt.wasm,
          clientVersion: Bt.client
        },
        error: rt
      })
    }

    function Qk(tt, rt) {
      const Bt = {
          wasmBuild: rt.wasm,
          clientVersion: rt.client
        },
        kt = tt instanceof Error ? tt.message : String(tt);
      return SB({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: hr,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: Bt,
        instance: kt,
        error: tt
      })
    }
    const wk = {
      lost: "render device was lost",
      frames_refused: "render device refused a call",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function hk(tt) {
      if (0 === tt) return "none";
      const rt = [60, 600, 3600].find((rt => tt < rt));
      return void 0 === rt ? "ge3600" : `lt${rt}`
    }

    function Ok(tt, rt) {
      return null === tt ? "unbound" : (0, Pt.j)(rt - tt)
    }
    const jk = ["first", "second", "third"];

    function Pk(tt, rt) {
      var Bt;
      let kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        St = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [arguments.length > 4 && void 0 !== arguments[4] && arguments[4] ? "light" : "", St > 0 ? `hidden restore ${null!==(Bt=jk[St-1])&&void 0!==Bt?Bt:(0,Ot.b)(String(St))}` : "", 0 !== (tt & wt.X.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (tt & wt.X.LINKS_RUNNING) ? "links running" : "", `frames ${(0,Ot.b)(hk(tt&wt.X.FRAMES))}`, `up ${(0,Ot.b)(Ok(rt,kt))}`].filter(Boolean).join(", ")
    }
    const ck = ", hidden restore fell back: ",
      bk = ", reloading on webgpu after a hidden gpu process kill";

    function mk(tt, rt, Bt) {
      const kt = "lost" === rt && void 0 !== Bt ? ` (${Bt})` : "";
      return `the ${tt} ${wk[rt]}${kt}`
    }
    const yk = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function Fk(tt, rt, Bt, kt) {
      var St;
      let {
        restoreLost: Nt = !1,
        adapterRemembered: gt = !1,
        hiddenKillRetry: Lt = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, Yt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const Dt = null === Bt || void 0 === Bt ? void 0 : Bt.message,
        dt = "pipeline_failed" === rt ? rt : Bt instanceof pt.f ? "timeout" : (0, Pt.q)("frames_refused" === rt, "string" === typeof Dt ? Dt : "", "destroyed" === sk(Bt)),
        xt = null === kt.boundAtMs ? "unbound" : `up${(0,Pt.g)(Yt-kt.boundAtMs)}`,
        nt = null === kt.adapter ? "no adapter" : (0, Pt.o)(kt.adapter),
        Ut = `${!0===kt.indirectHangs?" ih":""}${!0===kt.restoresSkipped?" nr":""}${Nt?" rl":""}${gt?" ar":""}${Lt?" hk":""}`,
        Mt = `${dt} ${(0,pt.h)()?"hidden":"visible"} ${xt}${Ut} ${nt}`;
      if ("webgpu" !== tt || "lost" !== rt && "frames_refused" !== rt) return {
        detail: Mt,
        count: void 0
      };
      return {
        detail: Mt,
        count: {
          errorKind: "render_lost",
          error: new Error(Mt),
          code: (0, Pt.y)(dt, null !== (St = kt.boundAtMs) && void 0 !== St ? St : Yt, Yt).code,
          fields: {
            renderBackend: Nr.c.webgpu
          }
        }
      }
    }

    function pk(tt, rt, Bt) {
      const {
        count: kt
      } = Fk("webgpu", tt, rt, Bt);
      void 0 !== kt && LB(kt)
    }
    const ak = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function sk(tt) {
      var rt;
      return null !== (rt = tt instanceof Error ? tt.reason : void 0) && void 0 !== rt ? rt : ""
    }

    function Ck(tt, rt, kt) {
      var St, Nt, gt, Lt, Yt;
      let {
        from: dt,
        cause: xt = "lost",
        restoreLost: nt = !1,
        adapterRemembered: Ut = !1,
        error: Mt,
        context: it = yk,
        session: Wt = ak,
        hiddenRestores: ft = 0,
        hiddenKillRetry: Kt = !1,
        hiddenRestoreFallback: Zt = null
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, Xt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: Qt,
        count: wt
      } = Fk(tt, xt, Mt, it, {
        restoreLost: nt,
        adapterRemembered: Ut,
        hiddenKillRetry: Kt
      }, Xt), jt = {
        reloadFrom: null !== dt && void 0 !== dt ? dt : "",
        losses: String(rt),
        cause: xt,
        detail: Qt,
        vendor: null !== (St = null === (Nt = it.adapter) || void 0 === Nt ? void 0 : Nt.vendor) && void 0 !== St ? St : "",
        architecture: null !== (gt = null === (Lt = it.adapter) || void 0 === Lt ? void 0 : Lt.architecture) && void 0 !== gt ? gt : "",
        indirectHangs: String(it.indirectHangs),
        restoresSkipped: String(it.restoresSkipped),
        restoreLost: String(nt),
        adapterRemembered: String(Ut),
        lossReason: sk(Mt),
        hiddenRestores: String(ft),
        hiddenKillRetry: String(Kt),
        hiddenRestoreFallback: null !== Zt && void 0 !== Zt ? Zt : "",
        samples: String(Wt.samples),
        sunShadows: String(Wt.sunShadows),
        renderDistance: String(Wt.renderDistance),
        gpuFamily: null !== (Yt = (0, Dt.c)()) && void 0 !== Yt ? Yt : "",
        browser: (0, ht.B)(),
        siteUsed: ct.siteUsed,
        wasmBuild: kt.wasm,
        clientVersion: kt.client
      }, bt = "webgpu" !== tt && void 0 !== dt ? function(tt, rt, Bt, kt) {
        return `: ${tt}, ${rt?"restore lost":"not restored"}, up ${(0,Ot.b)(Ok(Bt,kt))}`
      }(dt, nt, it.boundAtMs, Xt) : "", mt = Kt ? bk : "", yt = null === Zt ? "" : `${ck}${Zt.replaceAll("_"," ")}`, Ft = `${mk(tt,xt)}${bt}${yt}${mt}`, pt = SB({
        kind: "recovered",
        code: "CORE-renderLost",
        site: Mr,
        fatal: !1,
        message: Ft,
        details: jt,
        error: Mt,
        countAs: wt
      });
      return xB("ga", (async () => {
        const {
          logError: rt
        } = await Promise.resolve().then((() => Bt(5939))), kt = `${Pt.d["webgpu"===tt?"WebGPU":"WebGL2"]}\n Error: ${Qt}`;
        rt("warning", kt), rt("error", kt)
      })), pt
    }

    function Vk(tt, rt) {
      var Bt, kt;
      const St = null === tt.name ? "TEXTURE-sources" : null === tt.url ? "TEXTURE-nourl" : tt.error instanceof Rt.b ? `TEXTURE-${tt.error.status}` : "TEXTURE-network",
        Nt = null === tt.name ? "terrain textures could not load" : `terrain texture ${tt.name} could not load`,
        gt = {
          texture: null !== (Bt = tt.name) && void 0 !== Bt ? Bt : "",
          url: null !== (kt = tt.url) && void 0 !== kt ? kt : "",
          wasmBuild: rt.wasm,
          clientVersion: rt.client
        };
      return SB({
        kind: "terrainTexture",
        code: St,
        site: st.K,
        fatal: !1,
        message: Nt,
        details: gt,
        error: tt.error
      })
    }
    const Tk = {
      previewAnimations: {
        site: ir,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: fr,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function uk(tt, rt, Bt, kt) {
      const {
        site: St,
        prefix: Nt,
        name: gt
      } = Tk[tt], {
        stage: Lt,
        error: Yt
      } = Bt;
      return SB({
        kind: tt,
        code: "decode" === Lt ? null === Yt ? `${Nt}-decode` : `${Nt}-trap` : Yt instanceof vt.f ? `${Nt}-${Yt.status}` : `${Nt}-network`,
        site: St,
        fatal: !1,
        message: "decode" === Lt ? `${gt} did not decode` : `${gt} could not load`,
        details: {
          url: rt,
          wasmBuild: kt.wasm,
          clientVersion: kt.client
        },
        error: Yt
      })
    }
    const Jk = "staleBuild";

    function Ak(tt, rt, Bt) {
      const kt = {
          failedSite: tt.site,
          url: tt.url,
          from: tt.from,
          sameBuild: String(tt.from === rt),
          reloadMs: String(Math.max(0, Date.now() - tt.at)),
          wasmBuild: Bt.wasm,
          clientVersion: Bt.client
        },
        St = `reloaded into a newer build after ${tt.site} failed to load: ${tt.error}`;
      return SB({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: Jk,
        fatal: !1,
        message: St,
        details: kt
      })
    }
  },
  42030: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      f: () => Nt,
      g: () => gt
    });
    var kt = Bt(41610);
    const St = {
      horizontal: 2,
      vertical: 2
    };

    function Nt(tt) {
      return tt()
    }

    function gt(tt, rt) {
      return null === rt ? tt : {
        horizontal: Math.min(tt.horizontal, rt.horizontal),
        vertical: Math.min(tt.vertical, rt.vertical)
      }
    }
    class Lt {
      constructor(tt, rt, Bt, kt) {
        let Nt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = tt, this.signals = rt, this.clock = Bt, this.onCeiling = kt, this.log = Nt, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = tt => this.pacing() || this.held ? new Promise(((rt, Bt) => {
          this.queue.push((() => {
            let kt;
            try {
              kt = tt()
            } catch (St) {
              kt = Promise.reject(St)
            }
            return kt.then(rt, Bt)
          })), this.pump()
        })) : tt(), this.ceiling = tt ? {
          ...St
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const tt = this.reachableTarget();
        this.setCeiling(null !== tt && Yt(St, tt) ? null : {
          ...St
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (tt ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(tt) {
        this.target = {
          ...tt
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
          generation: tt
        } = this;
        return rt => tt !== this.generation ? new Promise((() => {})) : this.pace(rt)
      }
      check() {
        if (null === this.joinedAt) return;
        const tt = this.clock.now(),
          rt = tt - this.joinedAt,
          Bt = rt >= 36e4,
          kt = Bt ? !this.gcHigh() : this.calm();
        rt >= 3e4 && this.signals.markBaseline(), tt - this.lastLogAt >= 3e4 && (this.lastLogAt = tt, this.logState(rt)), !this.loadsReleased && rt >= 18e4 && kt && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(rt/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: St
        } = this, Nt = this.reachableTarget(), gt = this.signals.sheds() > this.shedsAtJoin;
        if (gt && null !== St && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(rt/1e3)} s after the join`)), null !== St && null !== Nt && !gt && kt && rt >= 9e4 && tt - this.lastStepAt >= 3e4) {
          var Lt;
          const kt = function(tt, rt) {
            return tt.horizontal < rt.horizontal ? {
              horizontal: tt.horizontal + 1,
              vertical: tt.vertical
            } : tt.vertical < rt.vertical ? {
              horizontal: tt.horizontal,
              vertical: tt.vertical + 1
            } : null
          }(St, Nt);
          null === kt ? (this.lastStepAt = tt, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(rt/1e3)} s after the join`)) : (Bt || (null !== (Lt = this.signals.headroomBytes()) && void 0 !== Lt ? Lt : 1) > 0) && (this.lastStepAt = tt, this.rings++, this.setCeiling(Yt(kt, Nt) ? null : kt), this.log(`ring ${this.rings} up: render distance [${kt.horizontal}, ${kt.vertical}] of [${Nt.horizontal}, ${Nt.vertical}], ${Math.round(rt/1e3)} s after the join${Bt?" (backstop)":""}`))
        }
        var Dt;
        if (this.loadsReleased && (null === this.ceiling || gt)) return this.log(`done ${Math.round(rt/1e3)} s after the join: rings ${this.rings}`), null === (Dt = this.stopCheck) || void 0 === Dt || Dt.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var tt;
        null === (tt = this.stopCheck) || void 0 === tt || tt.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(tt) {
        const rt = this.signals.gc(),
          Bt = this.signals.headroomBytes(),
          St = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(tt/1e3)} s: rings ${this.rings}, ceiling ${St}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===rt?"-":rt.full30s}${!0===(null===rt||void 0===rt?void 0:rt.high)?" high":""}, headroom ` + (null === Bt ? "-" : `${Math.round(Bt/kt.f)} MiB`))
      }
      snapshot() {
        var tt, rt;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (tt = null === (rt = this.ceiling) || void 0 === rt ? void 0 : rt.horizontal) && void 0 !== tt ? tt : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const tt = this.signals.gc();
        return null === tt || tt.full30s <= 1 && !tt.high
      }
      gcHigh() {
        var tt;
        return !0 === (null === (tt = this.signals.gc()) || void 0 === tt ? void 0 : tt.high)
      }
      setCeiling(tt) {
        this.ceiling = tt, this.onCeiling(null === tt ? null : {
          ...tt
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var tt, rt, Bt;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (tt = this.stopCheck) || void 0 === tt || tt.call(this), this.stopCheck = null, null !== this.ceiling && (rt = this.ceiling, Bt = St, rt.horizontal === Bt.horizontal && rt.vertical === Bt.vertical) || this.setCeiling({
          ...St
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
        const tt = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!tt || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const tt = this.clock.now();
            if (this.pressureSince ??= tt, tt - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const tt = this.queue.shift();
          if (void 0 === tt) return;
          this.start(tt)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var tt;
        null === (tt = this.stopPump) || void 0 === tt || tt.call(this), this.stopPump = null
      }
      start(tt) {
        this.running++;
        const {
          generation: rt
        } = this;
        let Bt = !1,
          kt = null;
        const St = () => {
          var tt;
          Bt || (Bt = !0, null === (tt = kt) || void 0 === tt || tt(), rt === this.generation && (this.running--, this.pump()))
        };
        kt = this.clock.after(1e4, St), tt().finally(St)
      }
    }

    function Yt(tt, rt) {
      return rt.horizontal <= tt.horizontal && rt.vertical <= tt.vertical
    }
  },
  41957: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt,
      e: () => St,
      i: () => gt,
      k: () => Yt
    });
    var kt = Bt(8095);
    const St = 3e4,
      Nt = 900;

    function gt(tt, rt) {
      const Bt = null === tt ? 0 : rt - tt;
      return Bt <= Nt ? Bt : 0
    }
    class Lt {
      constructor(tt) {
        this.report = tt, this.waitedMs = 0, this.lastMs = null
      }
      frame(tt, rt) {
        return !!rt || (this.waitedMs += gt(this.lastMs, tt), this.lastMs = tt, !(this.waitedMs < St) && (this.report(), !0))
      }
    }

    function Yt(tt, rt) {
      return 0 === (tt & kt.pb.ChunkRequested) ? "no_chunk_request" : 0 === (tt & kt.pb.ChunkStored) ? "chunk_not_stored" : 0 === (tt & kt.pb.MeshLanded) ? "not_meshed" : null === rt ? "no_frame_drawn" : 0 === rt.terrainParts ? "no_terrain_parts" : rt.terrainCompiling > 0 ? "terrain_compiling" : rt.terrainOpaque + rt.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  41953: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Yt,
      g: () => gt,
      j: () => xt,
      k: () => dt,
      o: () => Dt
    });
    var kt = Bt(928),
      St = Bt(41957);
    const Nt = ["view", "startup", "skipped"];

    function gt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
      return 0 === tt.clientWidth || 0 === tt.clientHeight || 0 === rt.width || 0 === rt.height
    }

    function Lt(tt) {
      if (null === tt) return "none";
      const [rt, Bt, kt, St] = tt, Nt = [
        ["link", rt],
        ["terrain", Bt],
        ["held", kt],
        ["other", St]
      ];
      let gt = "none",
        Lt = 0;
      for (const [Yt, Dt] of Nt) Dt > Lt && (gt = Yt, Lt = Dt);
      return gt
    }
    class Yt {
      constructor(tt) {
        this.gap = tt, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(tt, rt) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = tt, rt || this.pageShown(tt))
      }
      pageShown(tt) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = tt, this.gap.restart(tt))
      }
      animationFrame(tt, rt, Bt) {
        !this.open || null === this.visibleFromMs || tt <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === rt ? this.gap.paced() : "skipped" === rt ? this.undrawn.skipped++ : "none" === rt && this.undrawn[Bt ? "startup" : "view"]++)
      }
      frame(tt) {
        this.open && (this.drawnMs += (0, St.i)(this.lastFrameMs, tt), this.lastFrameMs = tt, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(tt, rt) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === tt) return this.gap.stop(), null;
        const Bt = null === this.visibleFromMs ? null : this.gap.words(!1, rt);
        return this.gap.stop(), {
          end: tt,
          waitedMs: Math.max(rt - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(rt - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: Bt
        }
      }
    }

    function Dt(tt) {
      return tt < 5e3 ? "brief" : tt < 15e3 ? "short" : tt < 6e4 ? "long" : "very_long"
    }

    function dt(tt, rt) {
      var Bt, kt;
      const St = [...null === tt.page ? [] : tt.page.split(" "), ...Nt.filter((rt => tt.undrawn[rt] > 0)).map((tt => `undrawn:${tt}`)), ...rt.canvasEmpty ? ["canvas:empty"] : []];
      return xt([
        ["", `first view unshown, ${rt.cause}, ended ${tt.end}`],
        [", ", 0 === tt.visibleMs ? "visible none" : `visible ${Dt(tt.visibleMs)}`],
        [", ", 0 === tt.frames ? "no frames" : `drew ${Dt(tt.drawnMs)}`], ...St.map(((tt, rt) => [0 === rt ? ", " : " ", tt])), [", ", `waited ${Dt(tt.waitedMs)}`],
        [", ", rt.bound ? "bound" : "unbound"], ...rt.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", rt.startupLoaded ? "startup in" : "startup out"],
        [", ", rt.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${Lt(rt.wait)}${(null!==(Bt=null===(kt=rt.wait)||void 0===kt?void 0:kt[4])&&void 0!==Bt?Bt:0)>0?" gapped":""}`]
      ])
    }

    function xt(tt) {
      let rt = "";
      for (const [Bt, St] of tt) {
        const tt = rt + Bt + St;
        if (tt.length > kt.sb) break;
        rt = tt
      }
      return rt
    }
  },
  41968: (tt, rt, Bt) => {
    Bt.d(rt, {
      A: () => dt,
      D: () => xt,
      F: () => Mt,
      e: () => kt,
      h: () => ft,
      l: () => it,
      p: () => Wt,
      t: () => nt,
      x: () => Ut
    });
    class kt extends Error {
      constructor(tt) {
        super(`the join's code did not load: ${tt instanceof Error?tt.message:String(tt)}`, {
          cause: tt
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === tt || void 0 === tt ? void 0 : tt.request
      }
    }
    let St = null,
      Nt = null,
      gt = null;
    const Lt = [];
    let Yt = null;

    function Dt(tt, rt) {
      try {
        tt(rt)
      } catch (Bt) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Bt)
      }
    }

    function dt() {
      return Yt
    }

    function xt(tt) {
      null === Yt ? Lt.push(tt) : Dt(tt, Yt)
    }

    function nt(tt) {
      return St ??= Promise.all([Bt.e(101), Bt.e(138), Bt.e(224), Bt.e(105), Bt.e(262), Bt.e(166), Bt.e(303), Bt.e(288), Bt.e(136), Bt.e(344), Bt.e(345), Bt.e(307), Bt.e(110), Bt.e(112), Bt.e(287), Bt.e(170), Bt.e(266), Bt.e(59), Bt.e(126), Bt.e(346), Bt.e(332), Bt.e(302), Bt.e(347), Bt.e(81)]).then((() => Bt(45324))).then((rt => {
        rt.loadAudio(tt), Yt = rt;
        for (const tt of Lt.splice(0)) Dt(tt, rt);
        return rt
      })).catch((tt => {
        throw St = null, tt
      })), St
    }
    async function Ut(tt, rt) {
      try {
        const Bt = await nt(tt);
        await Bt.loadClientGame(rt)
      } catch (Bt) {
        throw new kt(Bt)
      }
    }

    function Mt(tt, rt) {
      Nt = {
        running: tt,
        shell: rt
      }
    }

    function it() {
      return gt
    }
    async function Wt(tt) {
      const rt = Nt;
      if ((null === rt || void 0 === rt ? void 0 : rt.running) !== tt) throw new Error("the core's session has ended");
      const Bt = await nt(rt.shell.audio).catch((tt => {
        throw new kt(tt)
      }));
      if (null !== gt) return gt;
      if (Nt !== rt || tt.isStopped) throw new Error("the core stopped while the game code loaded");
      if (gt = Bt.startGameHost(tt, rt.shell), null === gt) throw new Error("the core's shared tables didn't read, so the game can't start");
      return gt
    }

    function ft() {
      null !== gt && (null !== Yt ? Yt.endGameHost(gt) : gt.closeGame()), gt = null, Nt = null
    }
  },
  42059: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt
    });
    var kt = Bt(112),
      St = Bt(6897),
      Nt = Bt(855);

    function gt() {
      var tt;
      if ((0, kt.isMobileApp)()) return "app";
      if ("desktopMicrosoftStore" === Nt.siteUsed || (0, Nt.isDiscordClient)()) return "openBrowser";
      const rt = (0, kt.pageOperatingSystem)();
      if ("ios" === rt) return "restartDevice";
      if (null === rt) return "otherBrowser";
      const Bt = (0, kt.getBrowserFamily)();
      return "windows" === rt || "linux" === rt || "macos" === rt && "other" !== Bt ? "graphics" === (null === (tt = (0, St.i)(Bt, rt, !1)) || void 0 === tt ? void 0 : tt.settingName) ? "graphicsSetting" : "hardwareSetting" : "otherBrowser"
    }
  },
  41976: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St,
      e: () => dt
    });
    var kt = Bt(8087);
    const St = {
        Loaded: 0,
        Decode: 1,
        Fetch: 2,
        Size: 3,
        Stalled: 4,
        HttpRefused: 5,
        HttpServer: 6,
        Hx: 7,
        NoUrl: 8,
        NoImage: 9,
        Offline: 10,
        Other: 11
      },
      Nt = new Map([
        [St.Decode, "decode"],
        [St.Fetch, "network"],
        [St.Size, "size"],
        [St.Stalled, "stalled"],
        [St.HttpRefused, "http_4xx"],
        [St.HttpServer, "http_5xx"],
        [St.Hx, "chunk"],
        [St.NoUrl, "no_url"],
        [St.NoImage, "no_image"],
        [St.Offline, "offline"]
      ]),
      gt = 128,
      Lt = new Map([
        [235, "grey_armour"],
        [236, "block"],
        [237, "attachment"],
        [238, "item_particle"],
        [239, "particle"],
        [253, "cape"],
        [254, "mob"],
        [255, "armour"]
      ]),
      Yt = 254,
      Dt = 4294967295;

    function dt(tt, rt) {
      var Bt;
      if (tt !== kt.Q.PresentationImageFailed) return;
      if (rt >>> 0 === Dt) return {
        image: "not_named"
      };
      const St = rt >>> 24,
        Lt = null !== (Bt = Nt.get(St & ~gt)) && void 0 !== Bt ? Bt : "other";
      return {
        image: `${xt(rt>>>16&255,65535&rt)}:${Lt}${0===(St&gt)?"":":kept"}`
      }
    }

    function xt(tt, rt) {
      var Bt;
      return tt === Yt && 0 === rt ? "player_skin" : null !== (Bt = Lt.get(tt)) && void 0 !== Bt ? Bt : tt < 235 ? "model" : "mob_part"
    }
  },
  41982: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Dt,
      e: () => Nt,
      i: () => gt,
      k: () => St,
      n: () => Ut,
      o: () => dt,
      p: () => Yt,
      t: () => nt,
      u: () => xt,
      x: () => Lt
    });
    var kt = Bt(2431);
    const St = new Uint8Array([12]),
      Nt = 2e3,
      gt = 257;

    function Lt(tt) {
      const rt = new Uint8Array(4);
      return new DataView(rt.buffer).setUint32(0, tt, !0), rt
    }
    class Yt extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class Dt extends Error {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          St = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(tt), this.stage = rt, this.code = Bt, this.serverText = kt, this.socketOpened = St, this.name = "JoinError"
      }
    }
    class dt extends Error {
      constructor(tt) {
        super(tt), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class xt extends Error {
      constructor(tt) {
        super((0, kt.f)(tt), {
          cause: tt
        }), this.name = "TrafficCheckError"
      }
    }
    class nt extends Error {
      constructor(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(tt, {
          cause: Bt
        }), this.networkLost = rt, this.httpStatus = kt, this.name = "SeatRequestError"
      }
    }
    class Ut extends Error {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(tt), this.code = rt, this.serverText = Bt, this.name = "MatchmakeError"
      }
    }
  },
  41985: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Wt,
      g: () => ft,
      d: () => it
    });
    var kt = Bt(4694),
      St = Bt(3358),
      Nt = Bt(13353),
      gt = Bt(9859),
      Lt = Bt(41988);
    const Yt = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Dt = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function dt(tt, rt) {
      if (tt instanceof gt.f) return {
        at: Yt[rt],
        code: 0
      };
      const Bt = (0, Nt.h)(tt),
        kt = "number" === typeof Bt ? Bt : 0;
      return null !== (0, Lt.g)(kt).name ? {
        at: "refused",
        code: kt
      } : {
        at: Dt[rt],
        code: kt
      }
    }
    var xt = Bt(41982),
      nt = Bt(41991);
    const Ut = "seat reservation expired.",
      Mt = "early_leave";

    function it(tt) {
      if (tt instanceof gt.f) return "expected";
      if (tt instanceof xt.t) return tt.networkLost ? "expected" : "unrecognised";
      if (tt instanceof xt.b) {
        if ("closed" === tt.stage && (0 === tt.code || (0, St.f)(tt.code))) return "expected";
        if ("roomError" === tt.stage && (tt.serverText === Ut || tt.serverText === Mt)) return "expected"
      }
      return tt instanceof xt.b || tt instanceof xt.n ? null === (0, Lt.g)(tt.code).name ? "unrecognised" : "known" : (0, kt.d)(tt) ? "expected" : tt instanceof xt.u || tt instanceof nt.b ? "known" : "unrecognised"
    }

    function Wt(tt) {
      return tt instanceof gt.f ? "timedOut" : "expected" !== it(tt) || (0, kt.d)(tt) || tt instanceof xt.b && 1001 === tt.code ? void 0 : "failed"
    }

    function ft(tt) {
      return tt instanceof xt.b && "attach" !== tt.stage ? dt(tt, "closed" !== tt.stage || tt.socketOpened ? "socket" : "socket_unopened") : tt instanceof xt.t ? {
        at: "seat_lost",
        code: tt.httpStatus
      } : tt instanceof xt.n || tt instanceof gt.f ? dt(tt, tt instanceof gt.f ? tt.leg : "seat") : void 0
    }
  },
  41999: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => dt,
      i: () => nt,
      m: () => xt
    });
    var kt = Bt(31);
    const St = "wasmJoinWarm",
      Nt = 8,
      gt = 64;

    function Lt(tt) {
      return "number" === typeof tt && Number.isInteger(tt) && tt >= 0 && tt <= 4294967295
    }

    function Yt(tt) {
      if ("object" !== typeof tt || null === tt) return !1;
      const {
        game: rt,
        codes: Bt
      } = tt;
      return "string" === typeof rt && "" !== rt && Array.isArray(Bt) && Bt.every(Lt)
    }

    function Dt(tt) {
      const rt = tt.getItem(St);
      return Array.isArray(rt) ? rt.filter(Yt).slice(0, Nt) : []
    }

    function dt(tt) {
      var rt;
      const Bt = Dt(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kt.i),
        St = null === tt ? Bt[0] : Bt.find((rt => rt.game === tt));
      return Uint32Array.from(null !== (rt = null === St || void 0 === St ? void 0 : St.codes.slice(0, gt)) && void 0 !== rt ? rt : [])
    }

    function xt() {
      var tt, rt;
      return null !== (tt = null === (rt = Dt(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kt.i)[0]) || void 0 === rt ? void 0 : rt.game) && void 0 !== tt ? tt : null
    }

    function nt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kt.i;
      const Yt = Array.from(rt).filter(Lt).slice(0, gt);
      if ("" === tt || 0 === Yt.length) return;
      const dt = Dt(Bt).filter((rt => rt.game !== tt));
      Bt.setItem(St, [{
        game: tt,
        codes: Yt
      }, ...dt].slice(0, Nt))
    }
  },
  42021: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Dt,
      e: () => dt,
      g: () => Mt,
      h: () => nt
    });
    var kt = Bt(3304),
      St = Bt(8087),
      Nt = Bt(42030),
      gt = Bt(42033),
      Lt = Bt(42040),
      Yt = Bt(41614);
    const Dt = 395,
      dt = 2147483648,
      xt = new Uint8Array(0);
    class nt extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class Ut extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class Mt {
      constructor(tt, rt, Bt) {
        var kt, St, Lt, Yt, Dt;
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = tt, this.onFailure = Bt, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.Vx = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const xt = null !== (kt = dt.pace) && void 0 !== kt ? kt : Nt.f,
          nt = null !== (St = dt.fetchFile) && void 0 !== St ? St : tt => (0, gt.f)(tt);
        this.fetchFile = tt => xt((() => nt(tt))), this.build = (tt, Bt) => xt((() => rt(tt, Bt))), this.onWritten = null !== (Lt = dt.onWritten) && void 0 !== Lt ? Lt : null, this.onTaken = null !== (Yt = dt.onTaken) && void 0 !== Yt ? Yt : null, this.onPackFileFailed = null !== (Dt = dt.onPackFileFailed) && void 0 !== Dt ? Dt : null, this.startupLeft = new Set(tt.startup);
        for (const Nt of tt.startup) this.request(Nt)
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
      drawnUrl(tt) {
        return this.drawn.get(tt)
      }
      request(tt) {
        const rt = this.pending.get(tt);
        if (!0 === (null === rt || void 0 === rt ? void 0 : rt.ask)) return;
        const Bt = this.Gx(tt, !0);
        Bt.recheck = void 0 !== rt;
        const kt = this.drawn.get(tt);
        if (void 0 !== kt) return Bt.held = !0, Bt.recheck = !0, void this.fetch(tt, Bt, kt);
        this.fetchWanted(tt, Bt)
      }
      async refresh() {
        const tt = ++this.refreshes,
          rt = new Set;
        for (const Nt of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const tt of Nt) 0 === (tt & gt.c) && rt.add(tt);
        const Bt = [...rt];
        let kt;
        try {
          kt = await Promise.all(Bt.map((tt => this.wanted(tt))))
        } catch {
          return null
        }
        if (tt !== this.refreshes) return null;
        const St = {
          resent: 0,
          refetched: 0,
          delivered: Bt.filter((tt => this.drawn.has(tt))).length
        };
        return Bt.forEach(((tt, rt) => {
          const {
            url: Bt,
            inPlaceOf: Nt
          } = kt[rt], gt = this.pending.get(tt);
          if (void 0 !== gt) {
            if (gt.held || void 0 === gt.url) return void(gt.recheck = !0);
            if (gt.url === Bt) return;
            St.refetched++;
            const rt = this.Gx(tt, gt.ask);
            return rt.recheck = gt.recheck, void this.fetch(tt, rt, Bt, Nt)
          }
          const Lt = this.written.get(tt);
          void 0 === Lt ? this.drawn.get(tt) !== (null !== Bt && void 0 !== Bt ? Bt : void 0) && (St.resent++, this.fetch(tt, this.Gx(tt, !1), Bt, Nt)) : Lt.url !== (null !== Bt && void 0 !== Bt ? Bt : "") && (Lt.attempt.recheck = !0)
        })), St
      }
      taken(tt, rt) {
        const Bt = new Set,
          kt = new Set;
        for (const St of Array.from(rt)) 0 === (St & dt) ? Bt.add(St) : kt.add((St & ~dt) >>> 0);
        for (const [St, Nt] of this.written) Nt.seq > tt || (this.written.delete(St), Bt.has(Nt.seq) ? this.refusedFile(St, Nt) : this.takenFile(St, Nt, !Nt.empty && !kt.has(Nt.seq)))
      }
      takenFile(tt, rt, Bt) {
        const {
          attempt: kt
        } = rt;
        if (Bt) {
          var St;
          this.drawn.set(tt, rt.url), this.undrawn.delete(tt), void 0 !== kt.inPlaceOf ? this.refusedPack.set(tt, kt.inPlaceOf) : kt.held || this.refusedPack.delete(tt), null === (St = this.onTaken) || void 0 === St || St.call(this, tt, !0);
          const Bt = this.pending.get(tt);
          if (!0 === (null === Bt || void 0 === Bt ? void 0 : Bt.held) && Bt.url !== rt.url) {
            const Bt = this.Gx(tt, !0);
            Bt.held = !0, Bt.recheck = !0, this.fetch(tt, Bt, rt.url)
          }
        } else {
          var Nt;
          this.drawn.has(tt) || this.undrawn.add(tt), null === (Nt = this.onTaken) || void 0 === Nt || Nt.call(this, tt, !1)
        }
        kt.recheck && this.resendIfChanged(tt)
      }
      refusedFile(tt, rt) {
        var Bt, kt;
        if (null === (Bt = this.onTaken) || void 0 === Bt || Bt.call(this, tt, !1), this.refusedPack.set(tt, rt.url), this.pending.has(tt)) return void(null === (kt = this.onPackFileFailed) || void 0 === kt || kt.call(this, tt, it(rt.url)));
        const St = this.Gx(tt, rt.attempt.ask);
        St.recheck = rt.attempt.recheck, this.afterRefusal(tt, St, rt.url)
      }
      async afterRefusal(tt, rt, Bt) {
        var kt;
        let St;
        try {
          St = await this.wanted(tt)
        } catch (Nt) {
          return void(this.pending.get(tt) === rt && this.giveUp(tt, rt, Bt, Nt))
        }
        this.pending.get(tt) === rt && (St.inPlaceOf !== Bt ? rt.ask || (null !== (kt = St.url) && void 0 !== kt ? kt : void 0) !== this.drawn.get(tt) ? this.fetch(tt, rt, St.url, St.inPlaceOf) : this.pending.delete(tt) : this.fallBack(tt, rt, Bt, it(Bt)))
      }
      Gx(tt, rt) {
        const Bt = {
          url: void 0,
          ask: rt,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(tt, Bt);
        for (let kt = this.ready.length - 1; kt >= 0; kt--) this.ready[kt].file === tt && this.ready.splice(kt, 1);
        return Bt
      }
      async wanted(tt) {
        const rt = await this.files.url(tt);
        return null !== rt && this.refusedPack.get(tt) === rt ? {
          url: await this.files.shippedUrl(tt),
          inPlaceOf: rt
        } : {
          url: rt,
          inPlaceOf: void 0
        }
      }
      fetchWanted(tt, rt) {
        const Bt = this.files.url(tt);
        Bt instanceof Promise ? Bt.then((Bt => {
          this.fetchFound(tt, rt, Bt)
        }), (Bt => {
          this.pending.get(tt) === rt && this.giveUp(tt, rt, "", Bt)
        })) : this.fetchFound(tt, rt, Bt)
      }
      fetchFound(tt, rt, Bt) {
        null !== Bt && this.refusedPack.get(tt) === Bt ? Promise.resolve(this.files.shippedUrl(tt)).then((kt => {
          this.fetch(tt, rt, kt, Bt)
        }), (kt => {
          this.pending.get(tt) === rt && this.giveUp(tt, rt, Bt, kt)
        })) : this.fetch(tt, rt, Bt)
      }
      fetch(tt, rt, Bt, kt) {
        this.pending.get(tt) === rt && (rt.url = Bt, rt.inPlaceOf = kt, null !== Bt ? this.load(tt, rt, Bt) : this.buildFile(tt, rt, "", xt))
      }
      load(tt, rt, Bt) {
        const kt = this.Vx.get(tt);
        (null === kt || void 0 === kt ? void 0 : kt.url) !== Bt ? this.fetchFile(Bt).then((kt => {
          var St, Nt;
          this.pending.get(tt) === rt && (this.keptTotal += kt.byteLength - (null !== (St = null === (Nt = this.Vx.get(tt)) || void 0 === Nt ? void 0 : Nt.glb.byteLength) && void 0 !== St ? St : 0), this.Vx.set(tt, {
            url: Bt,
            glb: kt
          }), this.buildFile(tt, rt, Bt, kt))
        }), (kt => {
          this.pending.get(tt) === rt && this.fallBack(tt, rt, Bt, kt)
        })) : this.buildFile(tt, rt, Bt, kt.glb)
      }
      buildFile(tt, rt, Bt, kt) {
        let St = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Nt = kt.byteLength > 0 && (0, gt.i)(Bt) ? (tt | gt.b) >>> 0 : tt;
        this.queueRecord(tt, rt, Bt, kt, this.build(Nt, kt), St)
      }
      queueRecord(tt, rt, Bt, kt, Nt, gt) {
        Nt.then((Nt => {
          if (this.pending.get(tt) !== rt) return;
          if (St.C + (0, St.Le)(Nt.byteLength) > St.Oc) return void this.ringRefused(tt, rt, Bt, new nt(`${Wt(Bt)}'s record is ${Nt.byteLength-Lt.e} bytes, past the cmd ring's ${St.Oc}`), gt);
          const Yt = {
            file: tt,
            url: Bt,
            payload: Nt,
            glb: kt,
            attempt: rt
          };
          gt ? this.ready.unshift(Yt) : this.ready.push(Yt)
        }))
      }
      async fallBack(tt, rt, Bt, kt) {
        var St;
        let Nt = null,
          gt = kt;
        try {
          Nt = await this.files.shippedUrl(tt)
        } catch (Lt) {
          gt = Lt
        }
        this.pending.get(tt) === rt && (null !== Nt && Nt !== Bt ? (null === (St = this.onPackFileFailed) || void 0 === St || St.call(this, tt, kt), rt.ask || this.drawn.get(tt) !== Nt ? (rt.url = Nt, rt.inPlaceOf = Bt, this.load(tt, rt, Nt)) : this.pending.delete(tt)) : this.giveUp(tt, rt, Bt, gt))
      }
      ringRefused(tt, rt, Bt, kt) {
        let St = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, gt.i)(Bt) ? this.fallBack(tt, rt, Bt, kt): this.giveUp(tt, rt, Bt, kt, St)
      }
      giveUp(tt, rt, Bt, St) {
        let Nt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: tt,
          url: Wt(Bt),
          error: St,
          startup: this.startupLeft.has(tt)
        }), rt.ask || !this.drawn.has(tt) ? (0, kt.T)(St) ? this.queueRecord(tt, rt, Bt, xt, Promise.resolve((0, Lt.n)(tt, (0, Yt.h)(St))), Nt) : this.buildFile(tt, rt, Bt, xt, Nt) : this.pending.delete(tt)
      }
      async resendIfChanged(tt) {
        var rt;
        if (0 !== (tt & gt.c)) return;
        let Bt;
        try {
          Bt = await this.wanted(tt)
        } catch {
          return
        }(null !== (rt = Bt.url) && void 0 !== rt ? rt : void 0) === this.drawn.get(tt) || this.pending.has(tt) || this.written.has(tt) || this.fetch(tt, this.Gx(tt, !1), Bt.url, Bt.inPlaceOf)
      }
      drain(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === tt) return;
        let Bt = 0,
          kt = 0;
        for (; kt < this.ready.length && Bt < 262144;) {
          const gt = this.ready[kt];
          if (this.written.has(gt.file)) {
            kt++;
            continue
          }
          const Yt = this.nextSeq;
          new DataView(gt.payload.buffer, gt.payload.byteOffset, gt.payload.byteLength).setUint32(Lt.i, Yt, !0);
          const xt = gt.attempt.held && gt.glb.byteLength > 0 && this.drawn.get(gt.file) === gt.url;
          if (tt(Dt, xt ? 1 : 0, gt.payload)) {
            if (this.nextSeq = Yt >= dt - 1 ? 1 : Yt + 1, this.ready.splice(kt, 1), Bt += gt.payload.byteLength, this.pending.delete(gt.file), this.startupLeft.delete(gt.file), this.written.set(gt.file, {
                seq: Yt,
                url: gt.url,
                empty: 0 === gt.glb.byteLength,
                attempt: gt.attempt
              }), gt.glb.byteLength > 0) try {
              var St;
              null === (St = this.onWritten) || void 0 === St || St.call(this, gt.file, gt.glb)
            } catch (Nt) {
              console.warn("ModelFeed: reading the file's images failed", Nt)
            }
          } else {
            if (null === rt || 0 === gt.glb.byteLength || rt(gt.payload.byteLength)) return;
            this.ready.splice(kt, 1);
            const tt = new nt(`${Wt(gt.url)}'s record is ${gt.payload.byteLength-Lt.e} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(gt.file, gt.attempt, gt.url, tt, !0)
          }
        }
      }
    }

    function it(tt) {
      return new Ut(`presentation refused ${Wt(tt)}`)
    }

    function Wt(tt) {
      return tt.startsWith("data:") ? `${tt.slice(0,Math.min(Math.max(tt.indexOf(","),5),64))},...` : tt
    }
  },
  42033: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt,
      c: () => Nt,
      f: () => dt,
      i: () => Lt,
      l: () => Dt,
      o: () => Yt
    });
    var kt = Bt(3304),
      St = Bt(6360);
    const Nt = 2147483648,
      gt = 1073741824;

    function Lt(tt) {
      return tt.startsWith("data:")
    }

    function Yt(tt) {
      let {
        onTableFailed: rt,
        packUrl: Bt
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Dt().catch((tt => {
        null === rt || void 0 === rt || rt(tt)
      }));
      const kt = async rt => (await Dt()).fileUrl((rt & ~Nt) >>> 0, tt);
      return {
        startup: [],
        url: async tt => {
          if (Bt && 0 === (tt & Nt)) {
            const rt = await Dt(),
              kt = rt.filePackName(tt),
              St = null === kt || "lifeform" === rt.fileSource(tt) ? null : Bt(kt);
            if (null !== St) return St
          }
          return kt(tt)
        },
        shippedUrl: kt
      }
    }

    function Dt() {
      return Bt.e(59).then((() => Bt(45350)))
    }
    async function dt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return tt.startsWith("data:") ? (0, St.e)(tt.slice(tt.indexOf(",") + 1), rt) : (0, kt.I)(tt, {
        spare: rt
      })
    }
  },
  42040: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Yt,
      i: () => Dt,
      l: () => Mt,
      n: () => nt,
      q: () => xt,
      u: () => Ut
    });
    const kt = 826427981,
      St = 1,
      Nt = 2,
      gt = 44,
      Lt = 58,
      Yt = 8,
      Dt = 4;

    function dt(tt, rt, Bt) {
      const St = (new TextEncoder).encode(Bt),
        Nt = Yt + 4 * (rt.length + 2),
        gt = new Uint8Array(Nt + (St.byteLength + 3 & -4)),
        Lt = new DataView(gt.buffer);
      return Lt.setUint32(0, tt, !0), Lt.setUint32(Yt, kt, !0), rt.forEach(((tt, rt) => {
        Lt.setUint32(Yt + 4 * (rt + 1), tt, !0)
      })), Lt.setUint32(Nt - 4, St.byteLength, !0), gt.set(St, Nt), gt
    }

    function xt(tt, rt) {
      return dt(tt, [Nt], rt)
    }

    function nt(tt, rt) {
      return dt(tt, [St, Lt], rt)
    }

    function Ut(tt, rt) {
      return dt(tt, [St, gt], rt)
    }

    function Mt(tt) {
      const rt = Yt;
      if (tt.byteLength < rt + 12) return !1;
      const Bt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
      return Bt.getUint32(rt, !0) === kt && Bt.getUint32(rt + 4, !0) === St && Bt.getUint32(rt + 8, !0) === gt
    }
  },
  41822: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => St,
      g: () => dt,
      k: () => gt,
      o: () => Yt
    });
    var kt = Bt(41614);
    class St extends Error {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${tt}: the module trapped${Bt?" in an earlier call":""}: ${String(rt)}`, {
          cause: rt
        }), this.site = tt, this.trap = rt, this.earlier = Bt, this.name = "ModuleTrapError", rt instanceof Error && void 0 !== rt.stack && (this.stack = `${this.name}: ${this.message}\n${rt.stack}`)
      }
    }
    const Nt = new WeakMap;

    function gt(tt) {
      return Nt.has(tt)
    }

    function Lt(tt, rt) {
      Nt.has(tt) || Nt.set(tt, rt)
    }

    function Yt(tt, rt) {
      return !!(0, kt.g)(rt) && (Lt(tt, rt), !0)
    }
    const Dt = [
      ["error", tt => tt.error],
      ["unhandledrejection", tt => tt.reason]
    ];

    function dt(tt, rt, Bt) {
      let gt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return Nt.has(tt) ? Promise.reject(new St(rt, Nt.get(tt), !0)) : new Promise(((Nt, Yt) => {
        const dt = Bt => {
            Lt(tt, Bt), Ut(), Yt(new St(rt, Bt))
          },
          xt = tt => {
            tt instanceof WebAssembly.RuntimeError ? dt(tt) : (Ut(), Yt(tt))
          },
          nt = Dt.map((tt => {
            let [rt, Bt] = tt;
            return [rt, tt => {
              const rt = Bt(tt);
              (0, kt.g)(rt) && dt(rt)
            }]
          })),
          Ut = () => {
            for (const [tt, rt] of nt) null === gt || void 0 === gt || gt.removeEventListener(tt, rt)
          };
        for (const [tt, rt] of nt) null === gt || void 0 === gt || gt.addEventListener(tt, rt);
        let Mt;
        try {
          Mt = Bt()
        } catch (it) {
          return void xt(it)
        }
        Mt.then((tt => {
          Ut(), Nt(tt)
        }), xt)
      }))
    }
  },
  41907: (tt, rt, Bt) => {
    Bt.d(rt, {
      B: () => Rt,
      C: () => kr,
      E: () => Br,
      F: () => Sr,
      G: () => st,
      J: () => At,
      L: () => pt,
      d: () => Tt,
      f: () => ut,
      h: () => Et,
      i: () => vt,
      l: () => et,
      o: () => ot,
      q: () => Ht,
      s: () => zt,
      t: () => qt,
      x: () => ht,
      y: () => Qt,
      z: () => wt
    });
    var kt = Bt(928),
      St = Bt(8095),
      Nt = Bt(41916),
      gt = Bt(41921);
    const Lt = 1,
      Yt = 18,
      Dt = 19,
      dt = 20,
      xt = 21,
      nt = 22,
      Ut = 25,
      Mt = 23,
      it = 24,
      Wt = {
        [Lt]: "link",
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
        [Yt]: "retry linked",
        [Dt]: "fallback linked",
        [dt]: "fallback failed",
        [xt]: "link stalled",
        [nt]: "link left pending",
        [Mt]: "moved to general",
        [it]: "moved to unlit",
        [Ut]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function ft(tt, rt, Bt) {
      return tt === Yt ? "program retry" : tt === Lt ? "program link" : tt === xt ? "program link stall" : tt === nt ? "program link pending" : tt === Ut ? "program preview link pending" : tt === Dt || tt === dt || tt === Mt || tt === it ? `program ${rt} ${Bt}` : "program"
    }
    const Kt = 6,
      Zt = 7,
      Xt = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [Kt]: "meshes pack retry recovered",
        [Zt]: "meshes pack retry failed"
      };

    function Qt(tt, rt) {
      return tt !== St.D.RenderInternal ? null : rt === Kt ? "recovered" : rt === Zt ? "failed" : null
    }

    function wt(tt, rt) {
      return void 0 !== tt && null !== rt && tt.includes("model code") ? `${rt} pack: ${tt}` : tt
    }

    function ht(tt) {
      return "recovered" === tt ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const Ot = {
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
      jt = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      Pt = 13,
      ct = 14,
      bt = 15,
      mt = {
        [Pt]: "underwater twins path",
        [bt]: "underwater twins built"
      };

    function yt(tt) {
      return tt >>> 8 & 15
    }

    function Ft(tt) {
      var rt;
      return null !== (rt = kt.lc[tt - 1]) && void 0 !== rt ? rt : null
    }

    function pt(tt, rt) {
      if (tt !== St.D.RenderSerialLinks || (255 & rt) !== Pt) return null;
      const Bt = yt(rt);
      if (0 === Bt) return "twins_on";
      const kt = Ft(Bt);
      return null === kt ? null : `twins_off_${kt}`
    }

    function st(tt) {
      var rt;
      const Bt = null === (rt = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== tt && void 0 !== tt ? tt : "")) || void 0 === rt ? void 0 : rt[1];
      return null !== Bt && void 0 !== Bt ? Bt : null
    }
    const Ct = {
        11: "none read after view",
        12: "some read after view"
      },
      Vt = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...Ct,
        ...mt,
        [ct]: "underwater twins tripped"
      },
      Tt = 16,
      ut = 17,
      Jt = 5;

    function At(tt, rt, Bt) {
      return tt === St.D.RenderSerialLinks && (rt & (1 << Jt) - 1) === Bt ? rt >>> Jt : null
    }

    function qt(tt, rt) {
      return tt === St.D.RenderSerialLinks && (255 & rt) === ct
    }

    function zt(tt, rt) {
      return tt === St.D.RenderSerialLinks && (void 0 !== mt[255 & rt] || null !== At(tt, rt, Tt) || null !== At(tt, rt, ut))
    }
    const lt = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function ot(tt, rt) {
      return tt === St.D.RenderSerialLinks && void 0 !== Ct[rt]
    }

    function et(tt, rt) {
      return tt === St.D.RenderInternal && (rt >>> 8 & 255) === nt
    }

    function Ht(tt, rt) {
      return tt === St.D.RenderInternal && (rt >>> 8 & 255) === Ut
    }

    function vt(tt, rt) {
      return tt === St.D.RenderSerialLinks && void 0 !== lt[15 & rt]
    }
    const It = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function Gt(tt, rt) {
      var Bt;
      return null !== (Bt = tt[rt]) && void 0 !== Bt ? Bt : (0, gt.b)(rt)
    }

    function Rt() {
      return (0, gt.b)((0, Nt.c)())
    }

    function Et(tt, rt) {
      switch (tt) {
        case St.D.RenderSceneRowNotDrawn:
          return {
            words: ` ${Gt(Ot,rt)}`, instance: String(rt), group: String(tt)
          };
        case St.D.RenderChunkMeshNotDrawn: {
          const Bt = 0 === (128 & rt) ? "" : " shortage",
            kt = rt >>> 8;
          return {
            words: ` ${Gt(jt,127&rt)}${Bt}${0===kt?"":` kind ${(0,gt.b)(kt)}`}`,
            instance: String(rt),
            group: String(tt)
          }
        }
        case St.D.RenderInternal: {
          const Bt = Gt(Xt, 255 & rt),
            kt = rt >>> 8 & 255;
          if (0 === kt) {
            const kt = Qt(tt, rt);
            return null !== kt ? {
              words: ` ${Bt}`,
              instance: String(rt),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: kt
              }
            } : {
              words: ` ${Bt}`,
              instance: String(rt),
              group: String(tt)
            }
          }
          const St = Gt(Wt, kt),
            Nt = rt >>> 16;
          return {
            words: ` ${Bt} ${St} program ${(0,gt.b)(Nt)}`,
            instance: `${Bt} ${St} ${Nt}`,
            group: ft(kt, St, Bt),
            gpuDetails: {
              programFailure: St,
              program: String(Nt)
            }
          }
        }
        case St.D.RenderSerialLinks: {
          if (vt(tt, rt)) {
            const tt = function(tt) {
              const rt = (rt, Bt) => (0, gt.b)(tt >>> rt & (1 << Bt) - 1),
                Bt = tt >>> 30 & 1 ? " restored" : "";
              return `link census ${lt[15&tt]} linked ${rt(22,8)} failed ${rt(4,6)} retried ${rt(10,6)} fallback ${rt(16,6)}${Bt}`
            }(rt);
            return {
              words: ` ${tt}`,
              instance: String(15 & rt),
              group: "link census",
              gpuDetails: {
                linkCensus: tt
              }
            }
          }
          const Bt = 255 & rt;
          if (Bt === ct || void 0 !== mt[Bt]) {
            const St = Gt(Vt, Bt),
              Nt = Bt === ct ? function(tt) {
                var rt;
                const Bt = yt(tt),
                  St = {
                    twinsTrip: null !== (rt = Ft(Bt)) && void 0 !== rt ? rt : String(Bt)
                  },
                  Nt = kt.jc[(tt >>> 12 & 15) - 1];
                return void 0 !== Nt && (St.twinsCall = Nt, St.twinsCallMs = String(tt >>> 16)), St
              }(rt) : void 0;
            return {
              words: ` ${St}`,
              instance: String(Bt),
              group: String(tt),
              gpuDetails: {
                serialLinks: St,
                ...Nt
              },
              countContext: Nt
            }
          }
          const St = At(tt, rt, Tt),
            Nt = At(tt, rt, ut),
            Lt = null !== St ? `underwater twins ready ${St} ms after view` : null !== Nt ? `underwater twins slowest step ${Nt} ms` : Gt(Vt, rt);
          return {
            words: ` ${Lt}`,
            instance: String(rt),
            group: String(tt),
            gpuDetails: {
              serialLinks: Lt
            }
          }
        }
        case St.D.RenderGlErrorAfterRestore: {
          const Bt = Gt(It, 65535 & rt),
            kt = rt >>> 16,
            St = 65535 !== kt;
          return {
            words: ` ${Bt}${St?` program ${(0,gt.b)(kt)}`:""}`,
            instance: String(rt),
            group: String(tt),
            gpuDetails: St ? {
              glError: Bt,
              program: String(kt)
            } : {
              glError: Bt
            }
          }
        }
        default:
          return null
      }
    }
    const tr = 2,
      rr = new Map;

    function Br(tt) {
      let {
        group: rt,
        instance: Bt
      } = tt, kt = rr.get(rt);
      return void 0 === kt && (kt = [], rr.set(rt, kt)), !kt.includes(Bt) && (kt.length >= tr || (kt.push(Bt), !1))
    }

    function kr() {
      return rr.size > 0
    }

    function Sr() {
      rr.clear()
    }
  },
  41991: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Pt,
      d: () => st
    });
    var kt = Bt(6046),
      St = Bt(6052),
      Nt = Bt(2447),
      gt = Bt(19),
      Lt = Bt(6802),
      Yt = Bt(5964),
      Dt = Bt(969),
      dt = Bt(31),
      xt = (Bt(6008), Bt(6022));
    const nt = "lowFullModelDraw";

    function Ut() {
      const tt = (0, Dt.t)(),
        rt = null === tt ? void 0 : function(tt) {
          return "adreno_6" === tt ? (0, xt.i)() ? .1 : 1 : "adreno_7" === tt ? .1 : void 0
        }(tt);
      return void 0 !== rt && function() {
        const tt = dt.i.getItem(nt);
        if ("number" === typeof tt && tt >= 0 && tt < 1) return tt;
        const rt = Math.random();
        return dt.i.setItem(nt, rt), rt
      }() >= rt
    }
    var Mt = Bt(8095),
      it = Bt(41999),
      Wt = Bt(42008),
      ft = Bt(10644);

    function Kt(tt, rt) {
      const Bt = Wt.o[rt.policy];
      if (void 0 !== rt.builtIn) return tt.setShaderPackPreset((0, kt.e)(rt.builtIn, rt.plantless), Bt);
      const St = (0, ft.b)(rt.variants);
      return tt.setShaderPack(St.variantFlags, St.hooks, St.moduleCodes, (0, Wt.M)(rt.layers), Bt, rt.keepCircleShadows)
    }
    var Zt = Bt(42013);
    const Xt = 0,
      Qt = 1,
      wt = 2,
      ht = 3,
      Ot = 4,
      jt = "shaderPack:failedToCompile";
    class Pt extends Error {
      constructor(tt) {
        super(`the shader pack can't run in this game: ${tt}`), this.messageKey = tt, this.name = "ShaderPackJoinError"
      }
    }
    let ct = !1;
    const bt = "strict";

    function mt(tt) {
      var rt;
      return null !== (rt = tt.harnessPolicy) && void 0 !== rt ? rt : bt
    }
    class yt {
      constructor(tt) {
        this.deps = tt, this.pagePack = void 0, this.loaded = null, this.policy = bt, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = tt.load().catch((rt => (tt.warn("the shader pack could not load: the game draws without it", rt), {
          status: "none"
        }))).then((async tt => (this.loaded = tt, "active" === tt.status && (this.handOverToPreviews(tt.pack, mt(tt)), this.policy = await this.homePolicy(tt), this.handOver()), tt)))
      }
      async join(tt) {
        this.leave();
        const rt = this.game,
          [Bt, Nt] = await Promise.all([this.pagePack, this.policyOf(tt)]);
        if (rt !== this.game || "none" === Bt.status || ct) return null;
        const gt = "active" === Bt.status ? (0, kt.o)(Bt.pack, Nt) : (0, St.s)(Bt.variants, Nt);
        if (gt && "active" === Bt.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (gt) {
          const tt = this.cantRun(Bt, Nt);
          if (null !== tt) return tt
        } else if ("blocked" === Bt.status || null === this.packCore()) return null;
        return this.policy = Nt, this.handOver(), gt && this.refused ? jt : (this.joined = !0, this.offInThisGame = !gt, null)
      }
      async joinWithoutGame() {
        this.leave();
        const tt = await this.pagePack;
        if ("active" !== tt.status || ct) return;
        const rt = mt(tt);
        rt !== this.policy && (this.policy = rt, this.handOver())
      }
      async replay(tt) {
        var rt;
        const Bt = this.join(tt);
        this.replayGame = this.game;
        const kt = await Bt;
        null === kt ? (await (null === (rt = this.deps.looks) || void 0 === rt ? void 0 : rt.ensure(this.joinedGlLook()).catch((tt => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", tt)
        }))), this.playable()) : this.deps.failInGame(kt, !1)
      }
      cantRun(tt, rt) {
        const {
          noWebGpu: Bt
        } = this.deps, kt = this.packCore();
        if ("blocked" === tt.status) {
          return "shaderPack:failedUnchecked" === tt.messageKey && null === kt && Bt.noAdapter ? Bt.messageKey : tt.messageKey
        }
        return this.refused || this.failedPolicies.has(rt) ? jt : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !ct
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const tt = this.codeInJoinedGame();
        return null === tt ? null : (0, Zt.e)(tt, this.policy)
      }
      implInJoinedGame() {
        const tt = this.codeInJoinedGame();
        return null === tt ? null : (0, Zt.d)(tt)
      }
      codeInJoinedGame() {
        var tt;
        return this.runsInJoinedGame() && "active" === (null === (tt = this.loaded) || void 0 === tt ? void 0 : tt.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(jt);
          else {
            null !== this.couldntRun ? this.notify(Lt.c, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [tt, rt] of this.fallbackPolicies) rt.has(this.policy) && this.notifyFallback(tt)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(tt) {
        for (const {
            code: rt,
            detail: Bt
          }
          of tt) {
          if (rt !== Mt.D.RenderShaderPackNotRun) continue;
          const tt = 255 & Bt;
          if (null === this.deps.looks || tt === ht) switch (tt) {
            case Xt:
              this.refused = !0, this.failed();
              break;
            case Qt:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case wt:
            case Ot: {
              const rt = tt === Ot ? "sky" : "model";
              let Bt = this.fallbackPolicies.get(rt);
              Bt || (Bt = new Set, this.fallbackPolicies.set(rt, Bt)), Bt.add(this.policy), this.playing && this.notifyFallback(rt);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (ct) return;
        ct = !0, this.deps.droppedToClassic();
        const {
          looks: tt,
          core: rt,
          previews: Bt
        } = this.deps, kt = () => {
          for (const tt of [rt, Bt]) null !== tt && tt.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === tt) return void kt();
        (async () => {
          for (let Bt = 1;; Bt++) try {
            return void await tt.ensure("classic")
          } catch (rt) {
            if (3 === Bt) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", rt);
            await (0, Nt.d)(2e3)
          }
        })().finally(kt)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(jt) : this.failedWhileJoining = !0)
      }
      fail(tt) {
        const rt = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(tt, rt)
      }
      notifyFallback(tt) {
        this.notified.has(tt) || (this.notified.add(tt), this.notify(Lt.j[tt].notice))
      }
      notify(tt, rt) {
        const Bt = this.game;
        this.deps.notify(tt, (() => Bt === this.game && this.joined), rt)
      }
      packCore() {
        const tt = this.loaded;
        return null === this.deps.looks || "active" === (null === tt || void 0 === tt ? void 0 : tt.status) && void 0 !== tt.pack.builtIn ? this.deps.core : null
      }
      handOver() {
        var tt;
        const rt = this.packCore();
        null !== rt && "active" === (null === (tt = this.loaded) || void 0 === tt ? void 0 : tt.status) && (Kt(rt, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(tt, rt) {
        const {
          previews: Bt
        } = this.deps;
        null === Bt || null !== this.deps.looks && void 0 === tt.builtIn || Kt(Bt, {
          ...tt,
          policy: rt
        })
      }
      homePolicy(tt) {
        const rt = this.deps.likelyGame();
        return null !== tt.harnessPolicy || null === rt ? Promise.resolve(mt(tt)) : this.policyOf(rt)
      }
      policyOf(tt) {
        return this.deps.policyOf(tt).catch((tt => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", tt), bt)))
      }
    }
    const Ft = "wasmShaderPackNotice";
    let pt = !1;

    function st(tt, rt, St, Nt, Dt) {
      let dt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const xt = "compatibility_mode" === (null === Dt || void 0 === Dt ? void 0 : Dt.reason),
        nt = xt ? null : tt,
        Mt = xt ? null : rt,
        Wt = Promise.all([Promise.resolve().then((() => Bt(5990))), Promise.resolve().then((() => Bt(6027)))]).then((tt => {
          let [{
            noteShaderPackPresetRenderer: rt
          }, {
            noteShaderPackPresetV2Renderer: Bt,
            presetV2RendererOf: kt
          }] = tt;
          rt((() => Promise.resolve(null !== nt && "webgpu" === (null === Dt || void 0 === Dt ? void 0 : Dt.backend)))), Bt(kt(null !== nt, Dt))
        })).catch((tt => {
          Nt("the shader pack preset test could not load", tt)
        }));
      return pt || (pt = !0, gt.g.subscribe(Ft, (tt => {
        let {
          translationKey: rt,
          stillCurrent: Bt,
          reasonKey: kt
        } = tt;
        Bt() && gt.g.Fx("chat", (0, Lt.m)(rt, kt))
      }))), new yt({
        load: async () => (await Wt, async function(tt, rt) {
          const {
            shaderPackPage: St,
            harnessShaderPackMode: Nt
          } = await Bt.e(166).then((() => Bt(42281))), gt = await St.load();
          if ("active" !== gt.status) return gt;
          const {
            pack: Lt
          } = gt;
          if (void 0 !== Lt.builtIn) {
            if (null !== tt) {
              if (ct) return {
                status: "none"
              };
              try {
                await tt.ensure("low")
              } catch (Dt) {
                return rt("WebGL2's built-in Low look did not load: the page draws the default's", Dt), {
                  status: "none"
                }
              }
            }
            const Bt = (0, kt.l)(Lt.builtIn) && (null !== tt || Ut());
            return {
              status: "active",
              pack: {
                builtIn: Lt.builtIn,
                plantless: Bt
              },
              harnessPolicy: Nt()
            }
          }
          const {
            shaderPackTextures: Yt
          } = await Bt.e(167).then((() => Bt(10638)));
          return {
            status: "active",
            pack: {
              variants: Lt.variants,
              layers: Yt().layers,
              keepCircleShadows: Lt.keepCircleShadows
            },
            harnessPolicy: Nt()
          }
        }(dt, Nt)),
        policyOf: Ct,
        likelyGame: it.m,
        core: nt,
        previews: Mt,
        noWebGpu: St,
        notify: (tt, rt, Bt) => {
          const kt = {
            translationKey: tt,
            stillCurrent: rt,
            reasonKey: Bt
          };
          gt.g.Fx(Ft, kt, !0)
        },
        failInGame: (tt, rt) => {
          rt && Promise.all([Bt.e(166), Bt.e(324)]).then((() => Bt(44130))).then((tt => {
            let {
              reportShaderPackFailedInGame: rt
            } = tt;
            rt()
          })).catch((tt => {
            Nt("the shader pack's failure could not be reported", tt)
          })), gt.g.Fx(Lt.g, tt)
        },
        looks: dt,
        droppedToClassic: () => {
          (0, Yt.e)(), Promise.all([Bt.e(166), Bt.e(324)]).then((() => Bt(44130))).then((tt => {
            let {
              reportLowDroppedToClassic: rt
            } = tt;
            rt()
          })).catch((tt => {
            Nt("the built-in Low's drop to the default look could not be reported", tt)
          }))
        },
        warn: Nt
      })
    }
    async function Ct(tt) {
      var rt;
      const [{
        shaderPackPage: kt,
        harnessShaderPackMode: St
      }, {
        getShaderPackPolicy: Nt
      }] = await Promise.all([Bt.e(166).then((() => Bt(42281))), Bt.e(325).then((() => Bt(54189)))]);
      return await kt.load(), null !== (rt = St()) && void 0 !== rt ? rt : Nt(tt)
    }
  },
  42048: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt,
      f: () => Wt,
      j: () => Yt,
      l: () => Dt,
      o: () => dt,
      r: () => nt
    });
    var kt = Bt(41688),
      St = Bt(42055);
    const Nt = "atlas:",
      gt = 3e4;
    class Lt extends Error {
      constructor(tt, rt) {
        super(`fetching ${tt} answered HTTP ${rt}`), this.url = tt, this.status = rt, this.name = "TerrainTextureFetchError"
      }
    }

    function Yt(tt) {
      if (!tt.startsWith(Nt)) return null;
      const rt = Number(tt.slice(Nt.length));
      return Number.isInteger(rt) && rt >= 0 ? rt : null
    }
    async function Dt() {
      const tt = await Bt.e(9).then((() => Bt(39609)));
      return {
        atlasSheets: tt.blockAtlasUrls,
        texture: rt => {
          var Bt, kt, Nt;
          return null !== (Bt = null !== (kt = null !== (Nt = tt.animatedBlockTextures[rt]) && void 0 !== Nt ? Nt : tt.rotatedBlockTextures[rt]) && void 0 !== kt ? kt : St.c[rt]) && void 0 !== Bt ? Bt : null
        }
      }
    }
    async function dt(tt) {
      const rt = new AbortController,
        Bt = setTimeout((() => {
          rt.abort(new DOMException(`${tt} took over ${gt} ms`, "TimeoutError"))
        }), gt);
      let kt;
      try {
        const Bt = await fetch(tt, {
          signal: rt.signal
        });
        if (!Bt.ok) throw new Lt(tt, Bt.status);
        kt = await Bt.blob()
      } finally {
        clearTimeout(Bt)
      }
      const St = await createImageBitmap(kt, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return nt(St)
      } finally {
        St.close()
      }
    }
    const xt = 8192;

    function nt(tt) {
      const {
        width: rt,
        height: Bt
      } = tt, St = Math.max(1, Math.min(Bt, xt)), Nt = (0, kt.h)(rt, St, {
        willReadFrequently: !0
      });
      if (!Nt) throw new Error("no 2D context to read the texture back");
      Nt.globalCompositeOperation = "copy";
      const gt = new Uint8Array(rt * Bt * 4);
      for (let kt = 0; kt < Bt; kt += St) {
        const Lt = Math.min(St, Bt - kt);
        Nt.drawImage(tt, 0, kt, rt, Lt, 0, 0, rt, Lt), gt.set(Nt.getImageData(0, 0, rt, Lt).data, kt * rt * 4)
      }
      return {
        width: rt,
        height: Bt,
        pixels: gt
      }
    }
    async function Ut(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dt;
      const kt = [],
        St = await Promise.all(tt.map((async tt => {
          var St, gt;
          const Lt = null !== (St = null === (gt = rt.decoded) || void 0 === gt ? void 0 : gt.call(rt, tt)) && void 0 !== St ? St : null,
            Dt = null === Lt ? function(tt, rt) {
              if (tt.startsWith(Nt)) {
                var Bt;
                const kt = Yt(tt);
                return null === kt ? null : null !== (Bt = rt.atlasSheets[kt]) && void 0 !== Bt ? Bt : null
              }
              return rt.texture(tt)
            }(tt, rt) : null,
            dt = null !== Lt && void 0 !== Lt ? Lt : null === Dt ? null : Bt(Dt);
          if (null === dt) return kt.push({
            name: tt,
            url: Dt,
            error: new Error(`no URL for terrain texture ${tt}`)
          }), null;
          try {
            const rt = await dt;
            if (rt.pixels.byteLength !== rt.width * rt.height * 4) throw new Error(`decoded ${rt.pixels.byteLength} bytes for ${rt.width}x${rt.height} texels`);
            return {
              name: tt,
              texture: rt
            }
          } catch (xt) {
            return kt.push({
              name: tt,
              url: Dt,
              error: xt
            }), null
          }
        }))),
        gt = St.filter((tt => null !== tt)),
        Lt = new Uint32Array(2 * gt.length);
      gt.forEach(((tt, rt) => {
        let {
          texture: Bt
        } = tt;
        Lt[2 * rt] = Bt.width, Lt[2 * rt + 1] = Bt.height
      }));
      return {
        handOver: {
          names: gt.map((tt => {
            let {
              name: rt
            } = tt;
            return rt
          })),
          textures: gt.map((tt => {
            let {
              texture: rt
            } = tt;
            return rt.pixels
          })),
          sizes: Lt
        },
        failures: kt
      }
    }
    const Mt = [2e3, 1e4, 3e4, 6e4, 12e4];

    function it() {}
    class Wt {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mt,
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = tt, this.retryMs = rt, this.keepBelow = Bt, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dt,
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const kt = ++this.started,
          St = {
            decode: Bt.decode,
            wholeAtlas: Bt.wholeAtlas
          };
        return this.loadAndHandOver(rt, St, tt, (() => {
          var tt;
          return kt < this.landed || !1 === (null === (tt = Bt.wanted) || void 0 === tt ? void 0 : tt.call(Bt))
        }), {
          onTaken: (tt, Bt) => {
            this.landed = kt, this.current = {
              mine: kt,
              sources: rt,
              load: St,
              Vx: tt,
              failed: Bt
            }
          }
        })
      }
      restore(tt) {
        var rt;
        const Bt = this.current;
        if (null === Bt) return Promise.resolve(null);
        if ((null === (rt = this.restoring) || void 0 === rt ? void 0 : rt.mine) === Bt.mine) return this.restoring.done;
        const kt = {
          mine: Bt.mine,
          done: this.restoreLanded(Bt, tt).finally((() => {
            this.restoring === kt && (this.restoring = null)
          }))
        };
        return this.restoring = kt, kt.done
      }
      async restoreLanded(tt, rt) {
        const Bt = () => this.landed !== tt.mine,
          {
            Vx: kt
          } = tt;
        if (null !== kt) return this.stopped() ? null : this.core.setTerrainTextures(kt.names, kt.textures, kt.sizes);
        let St = rt;
        for (let Nt = 0;; Nt++) {
          const rt = this.retryMs.at(Nt),
            kt = {
              allOrNothingExcept: void 0 === rt ? void 0 : tt.failed
            },
            gt = await this.loadAndHandOver(tt.sources, tt.load, St, Bt, kt);
          if (!1 !== gt || void 0 === rt || this.stopped()) return gt;
          if (St = it, await new Promise((tt => {
              setTimeout(tt, rt)
            })), Bt()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(tt, rt, Bt, kt) {
        let St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const Nt = this.core.terrainTextureNames();
        var gt;
        if (0 === Nt.length) return null === (gt = St.onTaken) || void 0 === gt || gt.call(St, null, new Set), !0;
        let Lt, Dt;
        try {
          Lt = await tt(), Dt = await Ut(Nt, Lt, rt.decode)
        } catch (Wt) {
          return kt() ? null : (Bt({
            name: null,
            url: null,
            error: Wt
          }), !1)
        }
        if (kt() || this.stopped()) return null;
        for (const Yt of Dt.failures) Bt(Yt);
        const dt = St.allOrNothingExcept;
        if (void 0 !== dt && Dt.failures.some((tt => {
            let {
              name: rt
            } = tt;
            return null === rt || !dt.has(rt)
          })) || !0 === rt.wholeAtlas && Dt.failures.some((tt => {
            let {
              name: rt
            } = tt;
            return null === rt || null !== Yt(rt)
          }))) return !1;
        const {
          handOver: xt
        } = Dt, nt = function(tt) {
          return tt.textures.reduce(((tt, rt) => tt + rt.byteLength), 0)
        }(xt) < this.keepBelow, Mt = this.core.setTerrainTextures(xt.names, xt.textures, xt.sizes, nt ? void 0 : () => {
          !async function(tt, rt) {
            await rt;
            for (const {
                buffer: kt
              }
              of tt) {
              const tt = kt;
              var Bt;
              if (!tt.detached) null === (Bt = tt.transfer) || void 0 === Bt || Bt.call(tt, 0)
            }
          }(xt.textures, Lt.heldUntil)
        });
        if (Mt) {
          var it;
          const tt = new Set(Dt.failures.flatMap((tt => {
            let {
              name: rt
            } = tt;
            return null === rt ? [] : [rt]
          })));
          null === (it = St.onTaken) || void 0 === it || it.call(St, nt ? xt : null, tt)
        }
        return Mt
      }
    }
  },
  42067: (tt, rt, Bt) => {
    function kt(tt) {
      return "fetch" === tt || "timeout" === tt || "integrity" === tt ? "download" : "browser"
    }
    Bt.d(rt, {
      c: () => St,
      d: () => nt,
      e: () => Mt,
      f: () => xt,
      h: () => dt,
      i: () => Ut,
      l: () => kt,
      m: () => Dt
    });
    const St = "https://discord.gg/playbloxd",
      Nt = {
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
      gt = {
        first: "wasmUnsupported:graphicsLostHelpApp",
        still: "wasmUnsupported:stillBlockedHelpApp"
      },
      Lt = {
        first: "wasmUnsupported:graphicsLostHelp",
        still: "wasmUnsupported:graphicsLostStillHelp"
      };

    function Yt(tt, rt) {
      return "noContext" === tt || "openBrowser" === rt ? Nt[rt] : "app" === rt ? gt : Lt
    }

    function Dt(tt, rt) {
      const Bt = "app" === rt;
      return "download" === tt ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === tt || "noContext" === tt || "graphicsLost" === tt ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${tt}Title`,
        help: "memory" === tt ? "wasmUnsupported:memory" + (Bt ? "HelpApp" : "Help") : Yt(tt, rt).first,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back",
        ..."memory" !== tt && {
          noGraphics: tt
        }
      } : {
        icon: "face-dizzy",
        title: Bt ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Bt ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === tt ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function dt(tt, rt) {
      return {
        ...Dt(tt, rt),
        help: Yt(tt, rt).still
      }
    }

    function xt(tt, rt, Bt) {
      return Bt ? dt(tt, rt) : Dt(tt, rt)
    }

    function nt(tt, rt) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: rt ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: tt.code
        },
        discordLink: rt,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function Ut() {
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

    function Mt(tt, rt, Bt) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: Bt ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: tt.reason
        },
        discordLink: null === tt.name,
        confirm: rt ? "general:reconnect" : tt.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  41916: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Yt,
      f: () => Dt
    });
    var kt = Bt(112),
      St = Bt(6983);
    const Nt = "webgpuPipeline";

    function gt(tt) {
      return tt.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let Lt = null;

    function Yt() {
      if (null === Lt) try {
        tt = (0, kt.getBrowserName)(), rt = (0, kt.getBrowserVersion)(), Bt = (0, kt.getOperatingSystem)(), St = (0, kt.getOperatingSystemVersion)(), Lt = `${tt.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===rt?"unknown":gt(rt)}-${Bt}${void 0===St?"":`_${gt(St)}`}`
      } catch (Nt) {
        console.warn("The user agent couldn't be read for its browser code", Nt), Lt = "unknown"
      }
      var tt, rt, Bt, St;
      return Lt
    }

    function Dt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const rt = `WGPU-${Yt()}`,
        kt = (tt, kt) => {
          const {
            reason: gt,
            message: Lt
          } = kt, Yt = String(Lt);
          if ((0, St.x)(gt, Yt)) return;
          const Dt = {
            pipeline: null !== tt && void 0 !== tt ? tt : "",
            reason: String(gt),
            browserMessage: Yt
          };
          Promise.resolve().then((() => Bt(41893))).then((tt => {
            let {
              reportCrash: Bt
            } = tt;
            Bt({
              kind: "coreError",
              code: rt,
              site: Nt,
              fatal: !1,
              message: `${Dt.pipeline} ${Dt.reason}: ${Dt.browserMessage}`,
              details: Dt,
              error: kt
            })
          })).catch((tt => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", tt)
          }))
        },
        gt = tt.createRenderPipelineAsync;
      tt.createRenderPipelineAsync = function(tt) {
        return gt.call(this, tt).catch((rt => {
          throw kt(tt.label, rt), rt
        }))
      };
      const Lt = tt.createComputePipelineAsync;
      tt.createComputePipelineAsync = function(tt) {
        return Lt.call(this, tt).catch((rt => {
          throw kt(tt.label, rt), rt
        }))
      }
    }
  },
  10644: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => ct,
      f: () => bt,
      j: () => Ot,
      k: () => ht
    });
    var kt = Bt(6052);
    const St = 8,
      Nt = 3,
      gt = 1,
      Lt = 2,
      Yt = 4,
      Dt = 8,
      dt = 16,
      xt = 32,
      nt = 64,
      Ut = 128,
      Mt = 256,
      it = 512,
      Wt = 1024,
      ft = 2048,
      Kt = 16384,
      Zt = 32768,
      Xt = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", kt.l, kt.j];

    function Qt(tt) {
      if (!tt) return 0;
      const rt = Xt.indexOf(tt);
      if (rt <= 0) throw new Error(`"${tt}" is not a shader pack hook function`);
      return rt
    }

    function wt(tt) {
      if (0 === tt) return null;
      const rt = Xt[tt];
      if (void 0 === rt) throw new Error(`${tt} is not a shader pack hook function id`);
      return rt
    }

    function ht(tt) {
      const rt = kt.d.length;
      return {
        strict: tt >= rt,
        program: kt.d[tt % rt]
      }
    }

    function Ot(tt) {
      return Number(tt.strict) * kt.d.length + kt.d.indexOf(tt.program)
    }

    function jt(tt) {
      return "" === tt ? [] : tt.split(" ")
    }

    function Pt(tt) {
      if (null === tt) return 0;
      if (tt === kt.l) return Mt;
      if (tt === kt.j) return it;
      throw new Error(`"${tt}" is not what bloxdSky calls`)
    }

    function ct(tt) {
      const rt = {
        variantFlags: new Uint16Array(St),
        hooks: new Uint8Array(St * Nt),
        moduleCodes: Array(St).fill(""),
        reads: Array(2 * St).fill("")
      };
      for (const Bt of tt) {
        const tt = Ot(Bt.key),
          kt = (tt, rt) => null === Bt.hooks.surface || Bt.reads.fragment.includes(tt) ? 0 : rt;
        rt.variantFlags[tt] = (Bt.sceneDepth ? gt : 0) | (Bt.movesVertices ? Lt : 0) | (Bt.sunShadow ? Yt : 0) | (Bt.airShadow ? Dt : 0) | (Bt.discards ? dt : 0) | kt("localPosition", xt) | kt("enchantSpeed", nt) | kt("enchantTier", Ut) | Pt(Bt.sky) | (Bt.noise ? Wt : 0) | (Bt.stars ? ft : 0) | (Bt.texel ? Kt : 0) | (Bt.skyCells ? Zt : 0), rt.hooks[tt * Nt] = Qt(Bt.hooks.vertex), rt.hooks[tt * Nt + 1] = Qt(Bt.hooks.surface), rt.hooks[tt * Nt + 2] = Qt(Bt.hooks.light), rt.moduleCodes[tt] = Bt.moduleCode, rt.reads[2 * tt] = Bt.reads.vertex.join(" "), rt.reads[2 * tt + 1] = Bt.reads.fragment.join(" ")
      }
      if (tt.some((tt => void 0 !== tt.retryModuleCode))) {
        const Bt = Array(St).fill("");
        for (const rt of tt) Bt[Ot(rt.key)] = rt.retryModuleCode ?? "";
        rt.moduleCodes.push(...Bt)
      }
      return rt
    }

    function bt(tt) {
      const {
        hooks: rt,
        moduleCodes: Bt,
        reads: xt
      } = tt;
      return Array.from(tt.variantFlags, ((tt, nt) => {
        const Ut = nt * Nt,
          Xt = Bt[St + nt];
        return {
          key: ht(nt),
          hooks: {
            vertex: wt(rt[Ut]),
            surface: wt(rt[Ut + 1]),
            light: wt(rt[Ut + 2])
          },
          moduleCode: Bt[nt],
          sceneDepth: 0 !== (tt & gt),
          sunShadow: 0 !== (tt & Yt),
          airShadow: 0 !== (tt & Dt),
          movesVertices: 0 !== (tt & Lt),
          discards: 0 !== (tt & dt),
          sky: 0 !== (tt & Mt) ? kt.l : 0 !== (tt & it) ? kt.j : null,
          noise: 0 !== (tt & Wt),
          stars: 0 !== (tt & ft),
          texel: 0 !== (tt & Kt),
          skyCells: 0 !== (tt & Zt),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Bt[nt]),
          reads: {
            vertex: jt(xt[2 * nt]),
            fragment: jt(xt[2 * nt + 1])
          },
          ...Xt ? {
            retryModuleCode: Xt
          } : {}
        }
      }))
    }
  },
  42008: (tt, rt, Bt) => {
    Bt.d(rt, {
      D: () => Lt,
      H: () => Yt,
      K: () => gt,
      M: () => Zt,
      P: () => Wt,
      Q: () => ft,
      R: () => Kt,
      e: () => St,
      i: () => kt,
      k: () => it,
      n: () => Ut,
      o: () => Xt,
      q: () => dt,
      u: () => xt,
      w: () => Nt,
      z: () => Dt
    });
    const kt = 3,
      St = 0,
      Nt = 1,
      gt = 2,
      Lt = {
        uniform: 3,
        cU: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Yt = 10,
      Dt = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      dt = {
        texture: 14,
        sampler: 15
      },
      xt = 256,
      nt = "BloxdPackInputs",
      Ut = "bloxdPackInputs",
      Mt = [{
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
      it = 80;

    function Wt() {
      const tt = Mt.map((tt => {
          let {
            name: rt,
            type: Bt
          } = tt;
          return `    ${rt}: ${Bt},\n`
        })).join(""),
        rt = `@group(${kt})`,
        Bt = dt;
      return `struct ${nt} {\n${tt}}\n${rt} @binding(${St}) var<uniform> ${Ut}: ${nt};\n${rt} @binding(${Bt.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${rt} @binding(${Bt.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function ft() {
      const tt = new Uint8Array(xt * xt * 4);
      for (let rt = 0; rt < tt.length; rt++) {
        let Bt = rt ^ rt >>> 16;
        Bt = Math.imul(Bt, 2146121005), Bt ^= Bt >>> 15, Bt = Math.imul(Bt, 2221713035), tt[rt] = (Bt ^ Bt >>> 16) >>> 24
      }
      return tt
    }

    function Kt(tt, rt) {
      const Bt = new DataView(tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, it),
        [kt, St, Nt, gt, Lt, Yt] = Mt;
      Bt.setFloat32(kt.offset, rt.seconds, !0), Bt.setUint32(St.offset, rt.lit ? 1 : 0, !0);
      for (let Dt = 0; Dt < 3; Dt++) Bt.setInt32(Nt.offset + 4 * Dt, rt.renderOffset[Dt], !0), Bt.setFloat32(gt.offset + 4 * Dt, rt.sunDirection[Dt], !0), Bt.setFloat32(Lt.offset + 4 * Dt, rt.eyePosition[Dt], !0), Bt.setFloat32(Yt.offset + 4 * Dt, rt.shadowDirection[Dt], !0)
    }

    function Zt(tt) {
      const rt = new Uint32Array(Math.max(1, tt.length));
      return tt.forEach(((tt, Bt) => {
        let {
          id: kt,
          rotation: St
        } = tt;
        rt[Bt] = 65535 & kt | (3 & St) << 16
      })), rt
    }
    const Xt = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  42076: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt,
      g: () => Nt,
      i: () => Yt,
      k: () => gt,
      o: () => St
    });
    const kt = /^alloc_failed (\d+) bytes$/;

    function St(tt, rt) {
      return Nt(tt, rt) ? `trap=alloc_failed ${rt} bytes` : `trap=${tt}`
    }

    function Nt(tt, rt) {
      return "unreachable" === tt && rt > 0
    }

    function gt(tt, rt, Bt) {
      const kt = function(tt) {
        return tt instanceof WebAssembly.RuntimeError ? /unreachable/i.test(tt.message) ? "unreachable" : /out of bounds/i.test(tt.message) ? "out_of_bounds" : "runtime_error" : (tt instanceof RangeError || tt instanceof Error && "InternalError" === tt.name) && /call stack|recursion/i.test(tt.message) ? "stack_overflow" : "js_error"
      }(tt);
      if ("unreachable" !== kt) return {
        kind: kt,
        panic: null,
        refusedBytes: 0
      };
      const St = rt(),
        Nt = Bt();
      return {
        kind: kt,
        panic: Nt > 0 ? null : St,
        refusedBytes: Nt
      }
    }
    const Lt = 300;

    function Yt(tt) {
      return tt.replace(/\s*\n\s*/g, " / ").slice(0, Lt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);