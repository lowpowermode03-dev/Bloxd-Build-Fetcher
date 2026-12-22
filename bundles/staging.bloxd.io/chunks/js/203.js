export const id = 203;
export const ids = [203];
export const modules = {
  13076: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF,
      e: () => uF,
      i: () => ZF,
      m: () => NF,
      p: () => rF,
      t: () => CF,
      v: () => AF
    });
    var EF = yF(870),
      VF = yF(7080);

    function UF(FF) {
      return ZF(FF) === EF.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function ZF(FF) {
      return "object" === typeof FF && null !== FF ? FF.code : void 0
    }
    const pF = new Set([EF.e.failedConnectionArgs.code, EF.e.failedConnectionArgs2.code, EF.e.failedConnectionArgs4.code, EF.e.failedConnectionArgs5.code]);

    function uF(FF) {
      return "refused" === (null === FF || void 0 === FF ? void 0 : FF.at) && pF.has(FF.code)
    }
    let HF = 0;

    function NF() {
      return HF++, 1 === HF ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function rF(FF) {
      var LF;
      return null !== (LF = Object.keys(VF.b).find((LF => VF.b[LF] === FF))) && void 0 !== LF ? LF : null
    }

    function AF(FF) {
      return "notWhitelisted" === FF ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const CF = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  41868: (FF, LF, yF) => {
    function EF(FF) {
      return String(FF).replace(/\d/g, (FF => String.fromCharCode(97 + Number(FF))))
    }
    yF.d(LF, {
      d: () => EF
    })
  },
  41913: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF,
      c: () => ZF
    });
    var EF = yF(41900);
    const VF = ["boot", "core_ready", "joined"];
    class UF {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = FF, this.frames = LF, this.onOver = yF, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = FF, this.step = yF, this.stepAtMs = FF, LF || this.show(FF), !0)
      }
      reach(FF, LF) {
        !this.open || VF.indexOf(FF) <= VF.indexOf(this.step) || (this.step = FF, this.stepAtMs = LF, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(LF - this.visibleFromMs, 0), this.visibleFromMs = LF, this.gap.restart(LF)))
      }
      pageShown(FF) {
        this.open && null === this.visibleFromMs && this.show(FF)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(FF, LF) {
        var yF, EF, VF, UF;
        const ZF = this.startMs;
        if (null === ZF || this.over) return null;
        const pF = null === this.visibleFromMs ? 0 : Math.max(LF - this.visibleFromMs, 0);
        if (this.visibleMs + pF < 2e3) return "hidden" !== FF ? this.done() : null !== this.visibleFromMs && (this.hide(LF), this.hides++), null;
        const uF = null === this.visibleFromMs ? null : this.gap.seen(LF),
          HF = {
            end: FF,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + pF,
            visibleMs: this.visibleMs + pF,
            waitedMs: Math.max(LF - ZF, 0),
            stepWaitedMs: Math.max(LF - this.stepAtMs, 0),
            hides: this.hides,
            page: null === uF ? "" : this.gap.words(!1, LF),
            seenMs: null !== (yF = null === uF || void 0 === uF ? void 0 : uF.spanMs) && void 0 !== yF ? yF : 0,
            rafs: null !== (EF = null === uF || void 0 === uF ? void 0 : uF.rafs) && void 0 !== EF ? EF : 0,
            timers: null !== (VF = null === uF || void 0 === uF ? void 0 : uF.timers) && void 0 !== VF ? VF : 0,
            timerGapMs: null !== (UF = null === uF || void 0 === uF ? void 0 : uF.longestGapMs) && void 0 !== UF ? UF : 0
          };
        return this.done(), HF
      }
      show(FF) {
        this.visibleFromMs = FF, this.gap.restart(FF), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(FF) {
        if (null === this.visibleFromMs) return;
        const LF = Math.max(FF - this.visibleFromMs, 0);
        this.visibleMs += LF, this.stepVisibleMs += LF, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function ZF(FF, LF) {
      const yF = [
        ["", `boot unshown, ${FF.step}, ended ${FF.end}`], ...LF.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...LF.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === LF.videoAd ? [] : [
          [", ", `ad:${LF.videoAd}`]
        ],
        [", ", `step visible ${(0,EF.m)(FF.stepVisibleMs)}`],
        [", ", `visible ${(0,EF.m)(FF.visibleMs)}`], ...FF.page.split(" ").filter((FF => "" !== FF)).map(((FF, LF) => [0 === LF ? ", " : " ", FF])), [", ", `waited ${(0,EF.m)(FF.waitedMs)}`], ...FF.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, EF.h)(yF)
    }
  },
  41939: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => ZF,
      h: () => HF,
      i: () => pF,
      k: () => UF
    });
    var EF = yF(870),
      VF = yF(3416);

    function UF(FF) {
      const LF = FF.endsWith(EF.n);
      return {
        text: (LF ? FF.slice(0, -EF.n.length) : FF) || null,
        dropsCache: LF
      }
    }
    const ZF = "Either your internet isn't working or this is a bug.";

    function pF(FF, LF) {
      const yF = HF(FF);
      return null !== yF.name && "" === EF.e[yF.name].text && null !== LF ? LF : yF.reason
    }
    const uF = "You were removed from the game.";

    function HF(FF) {
      var LF;
      let yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const UF = null !== (LF = Object.keys(EF.e).find((LF => EF.e[LF].code === FF))) && void 0 !== LF ? LF : null;
      if (null === UF) return {
        code: FF,
        name: UF,
        reason: null !== yF && void 0 !== yF ? yF : `${ZF}\nCode: ${FF}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: pF,
        canReconnect: HF = !1
      } = EF.e[UF], NF = FF === EF.e.outdatedVersion.code || FF === EF.e.loadRecaptchaError.code;
      return {
        code: FF,
        name: UF,
        reason: "" !== pF ? pF : null !== yF && void 0 !== yF ? yF : FF === EF.e.gameOrPluginKick.code ? uF : `Code: ${FF}`,
        canReconnect: HF,
        automaticallyReconnect: (0, VF.u)(FF),
        requiresRefresh: NF
      }
    }
  },
  41883: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF,
      f: () => NF,
      i: () => ZF,
      m: () => VF,
      p: () => pF,
      q: () => HF
    });
    class EF extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function VF(FF) {
      return FF instanceof RangeError && /call stack/i.test(FF.message) || FF instanceof Error && "InternalError" === FF.name && /recursion/i.test(FF.message)
    }
    const UF = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function ZF(FF) {
      var LF;
      return FF instanceof WebAssembly.RuntimeError || FF instanceof EF || VF(FF) && UF.test(null !== (LF = FF.stack) && void 0 !== LF ? LF : "")
    }

    function pF(FF, LF) {
      if (ZF(FF)) throw FF;
      console.error(LF, FF)
    }

    function uF(FF, LF, yF, VF, UF) {
      if (LF % VF !== 0 || LF + yF > FF.byteLength) throw new EF(`${UF}: ${yF} bytes at ${LF}, ${VF}-aligned, outside ${FF.byteLength} bytes of memory`)
    }

    function HF(FF, LF, yF, EF, VF) {
      return 0 === yF ? null : (uF(LF, yF, EF * FF.BYTES_PER_ELEMENT, FF.BYTES_PER_ELEMENT, VF), new FF(LF, yF, EF))
    }

    function NF(FF, LF, yF, EF, VF) {
      return 0 === LF ? null : (uF(FF, LF, yF, EF, VF), new DataView(FF, LF, yF))
    }
  },
  41999: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF
    });
    const EF = {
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
  41851: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => JF,
      g: () => GF,
      i: () => AF,
      m: () => rF
    });
    const EF = 2e3,
      VF = "unavailable";
    let UF = () => Promise.resolve().then((() => yF(2432))),
      ZF = null,
      pF = null,
      uF = HF();

    function HF() {
      let FF = () => {};
      return {
        promise: new Promise((LF => {
          FF = () => {
            LF(null)
          }
        })),
        resolve: FF
      }
    }

    function NF() {
      if (null === ZF) {
        const FF = UF();
        ZF = FF, FF.then((LF => {
          ZF === FF && (pF = LF)
        }), (() => {
          ZF === FF && (ZF = null)
        }))
      }
      return ZF
    }

    function rF() {
      NF().catch((() => {}))
    }

    function AF() {
      uF.resolve()
    }

    function CF(FF, LF, yF, EF) {
      if (null === FF) return {
        errorKind: LF,
        fingerprint: VF,
        dedupe: `${LF}|${EF}`
      };
      const {
        fingerprint: UF
      } = FF.clientErrorKey(LF, yF, EF);
      return {
        errorKind: LF,
        fingerprint: UF,
        dedupe: UF
      }
    }

    function JF(FF, LF, yF, EF) {
      return null === pF ? EF ? (rF(), CF(null, FF, LF, yF)) : null : CF(pF, FF, LF, yF)
    }
    async function GF(FF, LF, yF) {
      let VF;
      const UF = new Promise((FF => {
        VF = setTimeout((() => {
          FF(null)
        }), EF)
      }));
      try {
        return CF(await Promise.race([NF(), UF, uF.promise]), FF, LF, yF)
      } catch {
        return CF(null, FF, LF, yF)
      } finally {
        clearTimeout(VF)
      }
    }
  },
  41842: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      BUILT_IN_ANIMATIONS_SITE: () => yL,
      CAMERA_DIRECTOR_SITE: () => uL,
      CORE_ERRORS_SITE: () => lF,
      EVENT_OVERFLOW_SITE: () => LL,
      FIRST_VIEW_SITE: () => UL,
      GraphicsLostError: () => ry,
      HIDDEN_KILL_RETRY_WORDS: () => uE,
      HIDDEN_RESTORE_FALLBACK_WORDS: () => pE,
      JOIN_SITE: () => jF,
      LEAVE_SITE: () => YF,
      MAIN_THREAD_SITE: () => ZL,
      MODEL_FEED_SITE: () => xF,
      MODEL_POOL_SITE: () => TF,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => AL,
      NON_FATAL_REPORTS_PER_SESSION: () => DL,
      PIXEL_N_CHANGE_MEASUREMENT: () => Ty,
      PREVIEW_ANIMATIONS_SITE: () => FL,
      QUALITY_STEPS_SITE: () => HL,
      RENDER_RELOAD_SITE: () => dF,
      REQUEST_DEVICE_SITE: () => pL,
      TEXTURE_NAMES_SITE: () => iF,
      TEXTURE_PACK_FEED_SITE: () => EL,
      TEXTURE_PACK_SWAP_SITE: () => VL,
      TurnstilePageError: () => Ry,
      WASM_LOAD_SITE: () => OF,
      countRenderLost: () => AE,
      crashError: () => zL,
      crashReportsSettled: () => TL,
      deviceLossFields: () => Vy,
      deviceLossWords: () => ZE,
      flushCrashReports: () => YL,
      joinFailureCode: () => qy,
      loadRecoveryCode: () => ey,
      lokiTransport: () => GL,
      modelFailureCode: () => ny,
      readTrap: () => py,
      renderLoss: () => rE,
      renderReloadMessage: () => HE,
      reportBootUnshown: () => Yy,
      reportCameraDirectorFault: () => LE,
      reportCoreErrors: () => Fy,
      reportCrash: () => BL,
      reportDataLoadFailure: () => vE,
      reportDisconnect: () => ky,
      reportDroppedRequiredLimits: () => vy,
      reportEventOverflow: () => hy,
      reportFirstViewNoTerrain: () => Oy,
      reportFirstViewUnshown: () => jy,
      reportGlOpenReload: () => Qy,
      reportLightFault: () => oy,
      reportLoadRecovery: () => by,
      reportLoadReload: () => wy,
      reportMainStall: () => xy,
      reportMemoryShed: () => Sy,
      reportModelFailure: () => Iy,
      reportModelPoolFailure: () => Dy,
      reportModelsModuleRetry: () => Wy,
      reportNoBackendRetry: () => Jy,
      reportPageJoinFailure: () => fy,
      reportPixelNChange: () => iy,
      reportReconnectGaveUp: () => Py,
      reportRenderRecovery: () => lL,
      reportRenderReload: () => GE,
      reportReplayFault: () => FE,
      reportStaleBuildReload: () => ME,
      reportStoppedCore: () => Hy,
      reportTerrainTextureFailure: () => eE,
      reportTexturePackFeedLoadFailure: () => cy,
      reportTexturePackKeptOut: () => my,
      reportUnstreamedCoreLoad: () => ay,
      reportUnusedSeat: () => Xy,
      reportWorkerLost: () => zy,
      reportWorkerStartTimeout: () => dy,
      reportWorldgenGaveUp: () => sy,
      reportWorldgenLoadFailure: () => Ky,
      reportWorldgenWorkerLost: () => By,
      resetCrashReports: () => iL,
      setCrashAdPreload: () => gL,
      setCrashBackend: () => qL,
      setCrashCoreRecycles: () => fL,
      setCrashScreen: () => ML,
      setCrashTransport: () => vL,
      showCrash: () => uy,
      showJoinFailure: () => gy,
      showUnsupported: () => Ay,
      unknownSkyWords: () => dL,
      unsupportedCrashScreen: () => Cy,
      warmCrashCounts: () => sL
    });
    var EF = yF(713),
      VF = yF(120),
      UF = yF(861),
      ZF = yF(1765),
      pF = yF(1609),
      uF = yF(1616),
      HF = yF(2452),
      NF = yF(909),
      rF = yF(6929),
      AF = yF(2446),
      CF = yF(6657),
      JF = yF(41851),
      GF = yF(7751),
      eF = yF(41859),
      bF = yF(41868),
      vF = yF(3416);
    var QF = yF(6838),
      MF = yF(784),
      wF = yF(747),
      aF = yF(3420),
      RF = yF(9539),
      qF = yF(1059),
      gF = yF(41876),
      fF = yF(41900),
      tF = yF(41913),
      XF = yF(41917),
      kF = yF(41926),
      PF = yF(41931),
      nF = yF(41823),
      IF = yF(3363),
      DF = yF(3371),
      WF = yF(41968),
      KF = yF(41906),
      cF = yF(41990),
      mF = yF(42002),
      hF = yF(6248),
      zF = yF(42007),
      BF = yF(41762),
      oF = yF(41559),
      sF = yF(42013);
    const SF = "[bloxd-wasm-client]",
      lF = "coreErrors",
      OF = "wasmLoad",
      jF = "join",
      YF = "leave",
      xF = "modelFeed",
      TF = "modelWorkerPool",
      iF = "textureNames",
      dF = "renderReload",
      FL = "previewAnimations",
      LL = "eventOverflow",
      yL = "builtInAnimations",
      EL = "texturePackFeed",
      VL = "texturePackSwap",
      UL = "firstView",
      ZL = "mainThread",
      pL = "requestDevice",
      uL = "cameraDirector",
      HL = "qualitySteps",
      NL = 300,
      rL = 64,
      AL = 8;
    let CL = 0;
    const JL = new Set,
      GL = (FF, LF) => {
        const yF = tL[FF.kind],
          EF = {
            backend: wL,
            adPreload: aL,
            coreRecycles: RL
          };
        if (null === yF) return void eL(FF, LF, EF, null);
        const VF = (0, JF.c)(yF, FF.message, FF.code, FF.fatal);
        null === VF ? jL("Loki", (async () => {
          eL(FF, LF, EF, await (0, JF.g)(yF, FF.message, FF.code))
        })) : eL(FF, LF, EF, VF)
      };

    function eL(FF, LF, yF, EF) {
      let {
        backend: VF,
        adPreload: UF,
        coreRecycles: ZF
      } = yF;
      const {
        kind: pF,
        code: HF,
        site: NF,
        fatal: rF,
        details: CF
      } = FF;
      if (!rF)
        if (null === EF || (0, AF.b)(EF.errorKind) || JL.has(EF.dedupe)) {
          if (CL >= AL) return;
          CL++
        } else JL.add(EF.dedupe);
      const JF = {
        ...CF,
        kind: pF,
        code: HF,
        site: NF,
        fatal: String(rF),
        backend: VF
      };
      UF && (JF.adPreload = "true"), ZF > 0 && (JF.coreRecycles = String(ZF)), null !== EF && (JF.errorKind = EF.errorKind, JF.fingerprint = EF.fingerprint), LF instanceof Error && "string" === typeof LF.stack && (JF.causeStack = LF.stack.slice(0, 2e3)), (0, uF.JQ)(zL(FF, LF), JF)
    }
    let bL = GL;

    function vL(FF) {
      const LF = bL;
      return bL = FF, LF
    }
    let QL = () => {};

    function ML(FF) {
      const LF = QL;
      return QL = FF, LF
    }
    let wL = "unpicked",
      aL = !1,
      RL = 0;

    function qL(FF) {
      wL = FF
    }

    function gL(FF) {
      aL = FF
    }

    function fL(FF) {
      RL = FF
    }
    const tL = {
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
      XL = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      kL = new Set(["unstreamedLoad"]),
      PL = new Set(["linkCensus", "linksReadAfterView", "pixelNChange"]);

    function nL(FF) {
      return PL.has(FF) || kL.has(FF)
    }
    let IL = !1;
    const DL = 20,
      WL = new Map;
    let KL = 0,
      cL = 0;
    const mL = new Set,
      hL = new Set;

    function zL(FF, LF) {
      const yF = Object.assign(new Error(`${FF.code}: ${FF.message}`), {
        name: "WasmClientCrash",
        cause: null !== LF && void 0 !== LF ? LF : void 0
      });
      return LF instanceof Error && LF.stack && (yF.stack = LF.stack), yF
    }

    function BL(FF) {
      var LF, EF;
      const {
        kind: VF,
        code: UF,
        site: ZF,
        fatal: pF,
        message: uF,
        error: NF
      } = FF, rF = !1 !== FF.toTransport && !kL.has(VF), AF = !pF && rF && !PL.has(VF), CF = {
        kind: VF,
        code: UF,
        site: ZF,
        fatal: pF,
        message: uF,
        details: null !== (LF = FF.details) && void 0 !== LF ? LF : {}
      };
      void 0 !== FF.countContext && (CF.countContext = FF.countContext);
      const JF = `${UF}@${ZF}${void 0===FF.instance?"":`#${FF.instance}`}${pF?"!":""}`,
        GF = (null !== (EF = WL.get(JF)) && void 0 !== EF ? EF : 0) + 1;
      if (WL.set(JF, GF), 1 === GF && (nL(VF) || OL((() => {
          const LF = FF.countAs;
          void 0 === LF || mL.has(LF.errorKind) ? (0, HF.j)(VF, UF, uF) : (0, HF.f)(LF.errorKind, LF.code, `${LF.error.name}: ${LF.error.message}`)
        }))), void 0 !== FF.countAs && 1 === GF && SL(FF.countAs), GF > 1 ? 0 === (GF & GF - 1) && OL((() => {
          console.warn(`${SF} ${UF} at ${ZF} reported ${GF} times`)
        })) : AF && KL >= DL ? OL((() => {
          console.warn(`${SF} ${VF} ${UF} at ${ZF}: ${uF} (not sent: the session's ${DL} went)`, CF.details, null !== NF && void 0 !== NF ? NF : "")
        })) : (AF && KL++, function(FF, LF, EF, VF) {
          var UF, ZF;
          const {
            kind: pF,
            code: uF,
            site: NF,
            fatal: rF,
            message: AF,
            details: CF
          } = FF;
          OL((() => {
            (rF ? console.error : console.warn)(`${SF} ${pF} ${uF} at ${NF}: ${AF}`, CF, null !== LF && void 0 !== LF ? LF : "")
          }));
          const JF = XL[pF],
            GF = null !== (UF = null !== (ZF = tL[pF]) && void 0 !== ZF ? ZF : JF) && void 0 !== UF ? UF : null;
          VF || null === GF || oL((async () => {
            const {
              reportCappedWasmFailure: LF,
              reportUncappedWasmFailure: EF,
              reportWasmFailure: VF
            } = await yF.e(301).then((() => yF(41551))), UF = PL.has(pF) ? EF : void 0 === JF ? VF : LF, ZF = function(FF) {
              let {
                kind: LF,
                site: yF,
                fatal: EF,
                details: VF,
                countContext: UF
              } = FF;
              if ("crash" !== LF) return UF;
              return {
                ...VF,
                site: yF,
                fatal: String(EF)
              }
            }(FF), NF = () => {
              void 0 === ZF ? UF(GF, AF, uF) : UF(GF, AF, uF, ZF)
            };
            nL(pF) ? (0, HF.d)(NF) : NF()
          }));
          EF && OL((() => {
            bL(FF, LF)
          }))
        }(CF, NF, rF, void 0 !== FF.countAs)), pF) {
        var eF;
        const LF = null !== (eF = FF.screen) && void 0 !== eF ? eF : {
          text: (0, mF.f)(CF, !0),
          reload: !0,
          stillBlocked: null
        };
        OL((() => {
          QL(LF)
        }))
      }
      return CF
    }

    function oL(FF) {
      jL("counts", (async () => {
        const {
          peekVisitSessionId: LF
        } = await Promise.resolve().then((() => yF(1153)));
        null !== LF() && (await FF(), IL = !0)
      }))
    }

    function sL() {
      Promise.all([Promise.resolve().then((() => yF(1153))), yF.e(301).then((() => yF(41551)))]).catch((FF => {
        console.warn(`${SF} the counts' modules didn't load ahead`, FF)
      }))
    }

    function SL(FF) {
      mL.has(FF.errorKind) || (mL.add(FF.errorKind), oL((async () => {
        const {
          reportClientError: LF
        } = await Promise.resolve().then((() => yF(2426)));
        LF(FF.errorKind, FF.error, FF.code, !0, void 0, FF.fields)
      })))
    }

    function lL(FF, LF) {
      jL("render_lost", (async () => {
        const [{
          reportClientError: EF
        }, {
          CAPPED_COUNTS_VISIT_CAP: VF
        }] = await Promise.all([Promise.resolve().then((() => yF(2426))), yF.e(301).then((() => yF(41551)))]);
        EF("render_lost", LF, FF, !0, VF)
      }))
    }

    function OL(FF) {
      try {
        FF()
      } catch (LF) {
        try {
          console.warn(`${SF} could not send a report`, LF)
        } catch {}
      }
    }

    function jL(FF, LF) {
      try {
        const yF = LF().catch((LF => {
          console.warn(`${SF} could not send the report to ${FF}`, LF)
        })).finally((() => {
          hL.delete(yF)
        }));
        hL.add(yF)
      } catch (yF) {
        console.warn(`${SF} could not send the report to ${FF}`, yF)
      }
    }
    async function YL(FF) {
      let LF;
      (0, JF.i)();
      const yF = new Promise((yF => {
        LF = setTimeout(yF, FF)
      }));
      await Promise.race([xL(), yF]), clearTimeout(LF)
    }
    async function xL() {
      if (await Promise.allSettled([...hL]), IL) try {
        const {
          flushClientAnalyticsEvents: FF
        } = await Promise.resolve().then((() => yF(1980)));
        await FF()
      } catch (FF) {
        console.warn(`${SF} could not send the counts`, FF)
      }
    }
    async function TL() {
      for (; hL.size > 0;) await Promise.allSettled([...hL])
    }

    function iL() {
      WL.clear(), KL = 0, IL = !1, CL = 0, JL.clear(), cL = 0, mL.clear(), (0, eF.O)()
    }

    function dL(FF) {
      const LF = "object" === typeof FF && null !== FF ? FF.type : FF;
      return "string" !== typeof LF ? "sky not named" : `sky ${JSON.stringify(Array.from(LF).slice(0,rL).join(""))}`
    }

    function Fy(FF, LF, yF, EF, VF, UF) {
      cL += LF;
      for (const {
          code: NF,
          detail: AF
        }
        of FF) {
        var ZF, uF, HF;
        const FF = (0, GF.xe)(NF),
          LF = (0, eF.q)(NF, AF),
          CF = LF || (0, eF.m)(NF, AF),
          JF = (0, eF.A)(NF, AF),
          vF = LF ? "CORE-RenderPreviewLinkPending" : CF ? "CORE-RenderLinkPending" : null !== JF ? (0, eF.z)(JF) : `CORE-${FF}`,
          QF = (0, eF.h)(NF, AF),
          MF = null === EF || void 0 === EF ? void 0 : EF(NF, AF),
          aF = void 0 !== (null === QF || void 0 === QF ? void 0 : QF.gpuDetails),
          RF = aF ? null === (ZF = (0, wF.t)()) || void 0 === ZF ? void 0 : ZF.renderer : void 0,
          qF = aF ? ` ${(0,eF.F)()}` : "",
          gF = Array.from([RF && `gpu ${(0,bF.d)(RF)}`, MF].filter(Boolean).join("; ")).slice(0, NL).join(""),
          fF = `core error ${FF}${null!==(uF=null===QF||void 0===QF?void 0:QF.words)&&void 0!==uF?uF:""}${qF}${gF?`: ${gF}`:""}`,
          tF = NF === GF.Y.RenderDeviceLost ? UF : void 0,
          XF = {
            errorCode: String(NF),
            detail: String(AF),
            droppedBefore: String(cL),
            wasmBuild: yF.wasm,
            clientVersion: yF.client,
            ...null === QF || void 0 === QF ? void 0 : QF.gpuDetails,
            ...Vy(NF, AF),
            ...tF
          };
        if ((0, eF.w)(NF, AF) && (0, rF.h)(), (0, eF.u)(NF, AF)) {
          const FF = (0, eF.U)(NF, AF, eF.e);
          null !== FF && (0, rF.b)(FF);
          const LF = (0, eF.U)(NF, AF, eF.f);
          null !== LF && (0, rF.f)(LF), OL((() => {
            console.info(`${SF} coreError ${vF}: ${fF} (not sent: a session's underwater twins note, no failure)`, XF);
            const FF = (0, eF.Y)(NF, AF);
            null !== FF && (0, pF.N)({
              path: FF,
              atMs: performance.now()
            })
          }))
        } else null !== QF && (0, eF.M)(QF) ? OL((() => {
          console.warn(`${SF} coreError ${vF}: ${fF} (not sent: the session's render warnings of its kind went)`, XF)
        })) : Ey(NF) ? OL((() => {
          console.warn(`${SF} coreError ${vF}: ${fF} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, XF)
        })) : BL({
          kind: CF || "recovered" === JF ? "recovered" : Zy(NF, AF),
          code: vF,
          site: lF,
          fatal: !1,
          message: fF,
          details: XF,
          instance: null !== (HF = null === QF || void 0 === QF ? void 0 : QF.instance) && void 0 !== HF ? HF : Uy(NF, AF, VF),
          countContext: null !== QF && void 0 !== QF && QF.countContext ? Ly(QF.countContext, MF) : tF && yy({
            ...tF
          })
        })
      }
    }

    function Ly(FF, LF) {
      const yF = {
          ...FF
        },
        EF = "link_read" === FF.twinsCall ? (0, eF.R)(LF) : null;
      return null !== EF && (yF.twinsProgram = EF), yy(yF)
    }

    function yy(FF) {
      const LF = (0, NF.i)();
      return null !== LF && (FF.gpuFamily = LF), FF
    }

    function Ey(FF) {
      if (FF !== GF.Y.AudioUnknownSound && FF !== GF.Y.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: LF,
        lobbyName: yF
      } = (0, ZF.b)();
      return null !== LF && (!!(0, EF.e)(LF) || FF === GF.Y.AudioUnknownSound && (0, VF.i)(LF, yF))
    }

    function Vy(FF, LF) {
      if (FF !== GF.Y.RenderDeviceLost) return;
      const yF = LF >>> GF.db.LINKS_IN_FLIGHT_SHIFT & GF.db.LINKS_IN_FLIGHT_MAX,
        EF = LF >>> GF.db.OLDEST_LINK_SHIFT & GF.db.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(yF),
        oldestLinkMs: String(EF * GF.db.OLDEST_LINK_UNIT_MS)
      }
    }

    function Uy(FF, LF, yF) {
      if (FF === GF.Y.RenderDeviceLost) return null !== yF && void 0 !== yF ? yF : 0 !== (LF & GF.db.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function Zy(FF, LF) {
      return FF === GF.Y.JobsHeapGaveUp ? "meshHeap" : (0, eF.o)(FF, LF) ? "linksReadAfterView" : (0, eF.i)(FF, LF) ? "linkCensus" : "coreError"
    }

    function py(FF) {
      return (0, zF.j)(FF instanceof BF.c ? FF.trap : FF, IF.A, IF.cb)
    }

    function uy(FF, LF, yF) {
      return Ny(FF, LF, yF, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function Hy(FF, LF, yF) {
      return Ny(FF, LF, yF, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function Ny(FF, LF, yF, EF, VF) {
      let {
        memoryDetails: UF = {},
        memoryStep: ZF
      } = EF;
      const {
        code: pF,
        details: uF,
        message: HF
      } = (0, gF.M)(FF, LF), NF = [];
      Object.assign(uF, (0, oF.d)(FF.error)), null !== yF && (uF.trapKind = yF.kind, null !== yF.panic && (uF.panic = (0, zF.i)(yF.panic)), yF.refusedBytes > 0 && (uF.refusedAllocation = String(yF.refusedBytes)), NF.push((0, zF.n)(yF.kind, yF.refusedBytes))), void 0 !== ZF && NF.push(`memory=${ZF}`);
      const rF = FF.error instanceof ry;
      return BL({
        kind: "crash",
        code: pF,
        site: FF.site,
        fatal: VF,
        message: [...NF, HF].join("; "),
        details: {
          ...uF,
          ...UF,
          ...void 0 === ZF ? {} : {
            memoryStep: ZF
          }
        },
        error: FF.error,
        screen: rF ? Cy("graphicsLost") : void 0 !== ZF ? Cy("memory") : void 0
      })
    }
    class ry extends Error {}

    function Ay(FF, LF, yF) {
      return BL({
        kind: "unsupported",
        code: LF,
        site: OF,
        fatal: !0,
        message: yF,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: FF,
          status: LF
        },
        screen: Cy(FF)
      })
    }

    function Cy(FF) {
      const LF = (0, UF.E)(MF.siteUsed),
        yF = (0, mF.s)(FF, LF),
        EF = "noContext" === FF || "graphicsLost" === FF ? (0, mF.o)(FF, LF) : null;
      return {
        text: yF,
        reload: "general:tryAgain" === yF.confirm,
        stillBlocked: EF
      }
    }

    function Jy(FF, LF, yF) {
      return BL({
        kind: "recovered",
        code: "reprobed" === FF ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: OF,
        fatal: !1,
        message: yF,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: LF,
          step: FF
        }
      })
    }
    const Gy = 9;

    function ey(FF) {
      const LF = "recovered" === FF.outcome ? "recovered" : "gave_up",
        yF = "load" === FF.step ? `wasm_load_${LF}${FF.oom?"_oom":""}` : `no_context_${LF}`;
      return "recovered" === FF.outcome ? `${yF}_t${Math.min(FF.tries,Gy)}` : "load" === FF.step ? `${yF}_${FF.stage}` : yF
    }

    function by(FF) {
      const {
        step: LF,
        outcome: yF,
        tries: EF,
        detail: VF,
        details: UF = {}
      } = FF, ZF = "load" === FF.step ? {
        stage: FF.stage,
        ...FF.oom ? {
          oom: "true"
        } : {}
      } : {};
      return BL({
        kind: "recovered",
        code: ey(FF),
        site: OF,
        fatal: !1,
        message: VF,
        details: {
          ...UF,
          step: LF,
          outcome: yF,
          tries: String(EF),
          ...ZF
        }
      })
    }

    function vy(FF) {
      return BL({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: pL,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: FF.join(",")
        }
      })
    }

    function Qy(FF) {
      return BL({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: OF,
        fatal: !1,
        message: FF
      })
    }
    const My = "reload=wasm";

    function wy(FF, LF, yF) {
      return BL({
        kind: "unsupported",
        code: LF,
        site: OF,
        fatal: !1,
        message: [My, yF].join("; "),
        details: {
          cause: FF,
          status: LF,
          fallback: "wasmReload"
        }
      })
    }

    function ay() {
      const {
        code: FF,
        message: LF
      } = hF.b;
      return BL({
        kind: "unstreamedLoad",
        code: FF,
        site: OF,
        fatal: !1,
        message: LF
      })
    }
    class Ry extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function qy(FF) {
      return FF instanceof kF.n ? 0 === FF.code ? "JOIN-matchmake" : `JOIN-${FF.code}` : FF instanceof kF.e ? 0 === FF.code ? `JOIN-${FF.stage}` : `JOIN-${FF.stage}-${FF.code}` : FF instanceof XF.d ? "JOIN-gameCode" : FF instanceof Ry ? "JOIN-turnstilePage" : FF instanceof kF.y ? "JOIN-trafficCheck" : FF instanceof RF.g ? "JOIN-timeout" : "JOIN-network"
    }

    function gy(FF, LF) {
      const yF = (0, oF.i)(FF),
        EF = {
          wasmBuild: LF.wasm,
          clientVersion: LF.client
        },
        VF = FF instanceof Ry ? {
          text: (0, mF.p)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        UF = (0, PF.g)(FF),
        ZF = "expected" !== UF;
      return BL({
        kind: "join",
        code: qy(FF),
        site: jF,
        fatal: !0,
        message: yF,
        details: EF,
        error: FF,
        screen: VF,
        toTransport: ZF,
        instance: UF
      })
    }

    function fy(FF, LF, yF) {
      var EF;
      const VF = (0, PF.g)(FF),
        UF = {
          cause: (FF instanceof kF.e || FF instanceof kF.n) && null !== (EF = FF.serverText) && void 0 !== EF ? EF : "",
          sinceJoinStart: (0, aF.b)(yF.sinceJoinStartMs),
          game: yF.game,
          ...(0, aF.e)(),
          wasmBuild: LF.wasm,
          clientVersion: LF.client
        };
      return BL({
        kind: "pageJoin",
        code: qy(FF),
        site: jF,
        fatal: !1,
        message: (0, oF.i)(FF),
        details: UF,
        error: FF,
        toTransport: "unrecognised" === VF,
        instance: VF
      })
    }
    const ty = {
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

    function Xy(FF, LF) {
      let {
        unused: yF,
        answered: EF,
        bK: VF
      } = FF;
      const {
        code: UF,
        message: ZF
      } = ty[yF], pF = {
        unused: yF,
        answered: String(EF),
        bK: String(VF),
        wasmBuild: LF.wasm,
        clientVersion: LF.client
      };
      return BL({
        kind: "seat",
        code: UF,
        site: jF,
        fatal: !1,
        message: ZF,
        details: pF
      })
    }

    function ky(FF, LF, yF) {
      var EF;
      let VF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (EF = FF.name) && void 0 !== EF ? EF : String(FF.code);
      const UF = {
          closeCode: String(FF.code),
          recognised: String(null !== FF.name),
          closeReason: yF.closeReason,
          sinceJoined: (0, aF.b)(yF.sinceJoinedMs),
          game: yF.game,
          ...(0, aF.e)(),
          wasmBuild: LF.wasm,
          clientVersion: LF.client
        },
        ZF = null === FF.name && !(0, aF.d)(FF.code);
      return BL({
        kind: "disconnect",
        code: VF,
        site: YF,
        fatal: !1,
        message: "Left room",
        details: UF,
        toTransport: ZF
      })
    }

    function Py(FF, LF) {
      const yF = {
        ...(0, vF.C)(FF),
        wasmBuild: LF.wasm,
        clientVersion: LF.client
      };
      return BL({
        kind: "disconnect",
        code: `reconnect-${(0,vF.y)(FF)}`,
        site: jF,
        fatal: !1,
        message: "Reconnect failed",
        details: yF
      })
    }

    function ny(FF) {
      return FF.error instanceof DF.e ? `MODEL-${FF.error.status}` : FF.error instanceof WF.g ? "MODEL-ring" : "MODEL-network"
    }

    function Iy(FF, LF) {
      const yF = ny(FF),
        EF = `model file ${FF.file} ${FF.startup?"(startup) ":""}could not load`,
        VF = {
          file: String(FF.file),
          url: FF.url,
          wasmBuild: LF.wasm,
          clientVersion: LF.client
        };
      return BL({
        kind: FF.startup ? "model" : "modelLate",
        code: yF,
        site: xF,
        fatal: FF.startup,
        message: EF,
        details: VF,
        error: FF.error
      })
    }

    function Dy(FF, LF) {
      const yF = {
        wasmBuild: LF.wasm,
        clientVersion: LF.client
      };
      return BL({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: TF,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: yF,
        error: FF
      })
    }

    function Wy(FF, LF, yF) {
      const EF = {
        delayMs: String(LF),
        wasmBuild: yF.wasm,
        clientVersion: yF.client
      };
      FF instanceof DF.e && (EF.status = String(FF.status));
      return BL({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: TF,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: EF,
        error: FF
      })
    }

    function Ky(FF, LF) {
      const yF = {
        wasmBuild: LF.wasm,
        clientVersion: LF.client
      };
      return BL({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: gF.I,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: yF,
        error: FF
      })
    }

    function cy(FF, LF) {
      const yF = {
        wasmBuild: LF.wasm,
        clientVersion: LF.client
      };
      return BL({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: EL,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: yF,
        error: FF
      })
    }

    function my(FF, LF, yF, EF) {
      const VF = {
        wasmBuild: EF.wasm,
        clientVersion: EF.client
      };
      return BL({
        kind: "texturePackKeptOut",
        code: (0, CF.e)("wasm", FF, LF),
        site: VL,
        fatal: !1,
        message: LF.detail,
        details: VF,
        error: yF
      })
    }

    function hy(FF, LF) {
      const {
        frames: yF,
        acks: EF,
        mask: VF,
        outcome: UF
      } = FF, ZF = {
        frames: String(yF),
        acks: String(EF),
        mask: String(VF),
        outcome: null !== UF && void 0 !== UF ? UF : "resynced",
        wasmBuild: LF.wasm,
        clientVersion: LF.client
      };
      return BL({
        kind: "recovered",
        code: "rejoined" === UF ? "CORE-eventOverflowRejoin" : "failed" === UF ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: LL,
        fatal: !1,
        message: `the event buffer refused records in ${yF} frames`,
        details: ZF
      })
    }

    function zy(FF, LF, yF) {
      return BL({
        kind: "recovered",
        code: "CORE-workerLost",
        site: FF,
        fatal: !1,
        message: `a ${FF} worker was lost`,
        details: {
          reason: LF,
          wasmBuild: yF.wasm,
          clientVersion: yF.client
        }
      })
    }

    function By(FF, LF, yF, EF) {
      const VF = {
          reason: FF,
          pageBuild: EF.build,
          pageAgeMin: String(Math.floor(EF.ageMs / 6e4)),
          wasmBuild: yF.wasm,
          clientVersion: yF.client
        },
        UF = LF ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return BL({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: gF.I,
        fatal: !1,
        message: UF,
        details: VF
      })
    }

    function oy(FF, LF, yF) {
      const EF = {
        wasmBuild: yF.wasm,
        clientVersion: yF.client
      };
      return BL({
        kind: "recovered",
        code: FF,
        site: gF.t,
        fatal: !1,
        message: LF,
        details: EF
      })
    }

    function sy(FF, LF) {
      const yF = {
        lastReason: FF,
        wasmBuild: LF.wasm,
        clientVersion: LF.client
      };
      return BL({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: gF.I,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: yF
      })
    }

    function Sy(FF, LF, yF) {
      return BL({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: gF.p,
        fatal: !1,
        message: `${(0,nF.v)(FF)}: the session shed load`,
        details: {
          cause: FF,
          ...LF,
          wasmBuild: yF.wasm,
          clientVersion: yF.client
        }
      })
    }

    function ly(FF, LF, yF, EF) {
      var VF, UF;
      return {
        game: FF,
        cause: LF,
        census: null === yF ? "none" : JSON.stringify(yF),
        gpu: null !== (VF = null === (UF = (0, wF.t)()) || void 0 === UF ? void 0 : UF.renderer) && void 0 !== VF ? VF : "",
        browser: (0, eF.F)(),
        wasmBuild: EF.wasm,
        clientVersion: EF.client
      }
    }

    function Oy(FF, LF, yF, EF) {
      const VF = (0, eF.I)(),
        UF = {
          ...ly(FF, LF, yF, EF),
          renderWarned: String(VF)
        },
        ZF = `first view drew no whole terrain in ${KF.e/1e3} s, ${LF}${VF?", render warned":""}`;
      return BL({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: UL,
        fatal: !1,
        message: ZF,
        details: UF
      })
    }

    function jy(FF, LF, yF, EF, VF) {
      const UF = {
          ...ly(FF, yF.cause, EF, VF),
          waitedMs: String(Math.round(LF.waitedMs)),
          visibleMs: String(Math.round(LF.visibleMs)),
          drawnMs: String(Math.round(LF.drawnMs)),
          frames: String(LF.frames),
          renderPending: String(yF.renderPending),
          viewWait: null === yF.wait ? "none" : yF.wait.slice(0, 6).join(",")
        },
        ZF = (0, fF.i)(LF, yF);
      return BL({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: UL,
        fatal: !1,
        message: ZF,
        details: UF
      })
    }

    function Yy(FF, LF, yF, EF) {
      var VF, UF;
      const ZF = {
          game: FF,
          step: LF.step,
          end: LF.end,
          matchmaking: String(yF.matchmaking),
          pack: String(yF.pack),
          videoAd: yF.videoAd,
          stepVisibleMs: String(Math.round(LF.stepVisibleMs)),
          visibleMs: String(Math.round(LF.visibleMs)),
          stepWaitedMs: String(Math.round(LF.stepWaitedMs)),
          waitedMs: String(Math.round(LF.waitedMs)),
          hides: String(LF.hides),
          seenMs: String(Math.round(LF.seenMs)),
          rafs: String(LF.rafs),
          timers: String(LF.timers),
          timerGapMs: String(Math.round(LF.timerGapMs)),
          gpu: null !== (VF = null === (UF = (0, wF.t)()) || void 0 === UF ? void 0 : UF.renderer) && void 0 !== VF ? VF : "",
          browser: (0, eF.F)(),
          wasmBuild: EF.wasm,
          clientVersion: EF.client
        },
        pF = (0, tF.c)(LF, yF);
      return BL({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: UL,
        fatal: !1,
        message: pF,
        details: ZF
      })
    }

    function xy(FF, LF, yF, EF, VF) {
      const UF = function() {
          var FF;
          return null !== (FF = (0, NF.C)()) && void 0 !== FF ? FF : "unknown"
        }(),
        ZF = function(FF, LF, yF, EF, VF) {
          const UF = null === LF ? "untimed" : `${Math.round(LF)} ms`;
          return `frames stalled, ${yF}, gpu ${(0,bF.d)(VF)}, blocking ${UF}, drawn ${Math.round(FF)} ms apart, timers ${EF.timers}, timer gap ${Math.round(EF.longestGapMs)} ms`
        }(FF, LF, yF, EF, UF),
        pF = {
          gpuModel: UF,
          wasmBuild: VF.wasm,
          clientVersion: VF.client
        };
      return BL({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: ZL,
        fatal: !1,
        message: ZF,
        details: pF
      })
    }
    const Ty = "pixel_n_change";

    function iy(FF, LF, yF, EF) {
      const VF = "CORE-pixelNChange";
      (0, uF.logClientMeasurement)(Ty, EF, {
        ...yF,
        code: VF,
        message: LF
      });
      const UF = {
        ...yF,
        ...Object.fromEntries(Object.entries(EF).map((FF => {
          let [LF, yF] = FF;
          return [LF, String(yF)]
        })))
      };
      return BL({
        kind: "pixelNChange",
        code: VF,
        site: HL,
        fatal: !1,
        message: LF,
        details: UF,
        instance: FF,
        toTransport: !1
      })
    }

    function dy(FF, LF, yF) {
      return BL({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: FF,
        fatal: !1,
        message: `a ${FF} worker did not start`,
        details: {
          waitedMs: String(Math.round(LF)),
          wasmBuild: yF.wasm,
          clientVersion: yF.client
        }
      })
    }

    function FE(FF, LF, yF) {
      return BL({
        kind: "recovered",
        code: "CORE-replayFault",
        site: FF,
        fatal: !1,
        message: `the replay's ${FF} failed`,
        details: {
          wasmBuild: yF.wasm,
          clientVersion: yF.client
        },
        error: LF
      })
    }

    function LE(FF, LF) {
      const yF = {
          wasmBuild: LF.wasm,
          clientVersion: LF.client
        },
        EF = FF instanceof Error ? FF.message : String(FF);
      return BL({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: uL,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: yF,
        instance: EF,
        error: FF
      })
    }
    const yE = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function EE(FF) {
      if (0 === FF) return "none";
      const LF = [60, 600, 3600].find((LF => FF < LF));
      return void 0 === LF ? "ge3600" : `lt${LF}`
    }

    function VE(FF, LF) {
      return null === FF ? "unbound" : (0, QF.h)(LF - FF)
    }
    const UE = ["first", "second", "third"];

    function ZE(FF, LF) {
      var yF;
      let EF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        VF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [arguments.length > 4 && void 0 !== arguments[4] && arguments[4] ? "light" : "", VF > 0 ? `hidden restore ${null!==(yF=UE[VF-1])&&void 0!==yF?yF:(0,bF.d)(String(VF))}` : "", 0 !== (FF & GF.db.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (FF & GF.db.LINKS_RUNNING) ? "links running" : "", `frames ${(0,bF.d)(EE(FF&GF.db.FRAMES))}`, `up ${(0,bF.d)(VE(LF,EF))}`].filter(Boolean).join(", ")
    }
    const pE = ", hidden restore fell back: ",
      uE = ", reloading on webgpu after a hidden gpu process kill";

    function HE(FF, LF, yF) {
      const EF = "lost" === LF && void 0 !== yF ? ` (${yF})` : "";
      return `the ${FF} ${yE[LF]}${EF}`
    }
    const NE = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function rE(FF, LF, yF, EF) {
      var VF;
      let {
        restoreLost: UF = !1,
        adapterRemembered: ZF = !1,
        hiddenKillRetry: pF = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, uF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const HF = null === yF || void 0 === yF ? void 0 : yF.message,
        NF = "pipeline_failed" === LF ? LF : yF instanceof qF.d ? "timeout" : (0, QF.p)("frames_refused" === LF, "string" === typeof HF ? HF : "", "destroyed" === JE(yF)),
        rF = null === EF.boundAtMs ? "unbound" : `up${(0,QF.e)(uF-EF.boundAtMs)}`,
        AF = null === EF.adapter ? "no adapter" : (0, QF.o)(EF.adapter),
        CF = `${!0===EF.indirectHangs?" ih":""}${!0===EF.restoresSkipped?" nr":""}${UF?" rl":""}${ZF?" ar":""}${pF?" hk":""}`,
        JF = `${NF} ${(0,qF.e)()?"hidden":"visible"} ${rF}${CF} ${AF}`;
      if ("webgpu" !== FF || "lost" !== LF && "frames_refused" !== LF) return {
        detail: JF,
        count: void 0
      };
      return {
        detail: JF,
        count: {
          errorKind: "render_lost",
          error: new Error(JF),
          code: (0, QF.y)(NF, null !== (VF = EF.boundAtMs) && void 0 !== VF ? VF : uF, uF).code,
          fields: {
            renderBackend: sF.b.webgpu
          }
        }
      }
    }

    function AE(FF, LF, yF) {
      const {
        count: EF
      } = rE("webgpu", FF, LF, yF);
      void 0 !== EF && SL(EF)
    }
    const CE = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function JE(FF) {
      var LF;
      return null !== (LF = FF instanceof Error ? FF.reason : void 0) && void 0 !== LF ? LF : ""
    }

    function GE(FF, LF, EF) {
      var VF, UF, ZF, pF, uF;
      let {
        from: HF,
        cause: rF = "lost",
        restoreLost: AF = !1,
        adapterRemembered: CF = !1,
        error: JF,
        context: GF = NE,
        session: vF = CE,
        hiddenRestores: wF = 0,
        hiddenKillRetry: aF = !1,
        hiddenRestoreFallback: RF = null
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, qF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: gF,
        count: fF
      } = rE(FF, rF, JF, GF, {
        restoreLost: AF,
        adapterRemembered: CF,
        hiddenKillRetry: aF
      }, qF), tF = {
        reloadFrom: null !== HF && void 0 !== HF ? HF : "",
        losses: String(LF),
        cause: rF,
        detail: gF,
        vendor: null !== (VF = null === (UF = GF.adapter) || void 0 === UF ? void 0 : UF.vendor) && void 0 !== VF ? VF : "",
        architecture: null !== (ZF = null === (pF = GF.adapter) || void 0 === pF ? void 0 : pF.architecture) && void 0 !== ZF ? ZF : "",
        indirectHangs: String(GF.indirectHangs),
        restoresSkipped: String(GF.restoresSkipped),
        restoreLost: String(AF),
        adapterRemembered: String(CF),
        lossReason: JE(JF),
        hiddenRestores: String(wF),
        hiddenKillRetry: String(aF),
        hiddenRestoreFallback: null !== RF && void 0 !== RF ? RF : "",
        samples: String(vF.samples),
        sunShadows: String(vF.sunShadows),
        renderDistance: String(vF.renderDistance),
        gpuFamily: null !== (uF = (0, NF.i)()) && void 0 !== uF ? uF : "",
        browser: (0, eF.F)(),
        siteUsed: MF.siteUsed,
        wasmBuild: EF.wasm,
        clientVersion: EF.client
      }, XF = "webgpu" !== FF && void 0 !== HF ? function(FF, LF, yF, EF) {
        return `: ${FF}, ${LF?"restore lost":"not restored"}, up ${(0,bF.d)(VE(yF,EF))}`
      }(HF, AF, GF.boundAtMs, qF) : "", kF = aF ? uE : "", PF = null === RF ? "" : `${pE}${RF.replaceAll("_"," ")}`, nF = `${HE(FF,rF)}${XF}${PF}${kF}`, IF = BL({
        kind: "recovered",
        code: "CORE-renderLost",
        site: dF,
        fatal: !1,
        message: nF,
        details: tF,
        error: JF,
        countAs: fF
      });
      return jL("ga", (async () => {
        const {
          logError: LF
        } = await Promise.resolve().then((() => yF(5763))), EF = `${QF.d["webgpu"===FF?"WebGPU":"WebGL2"]}\n Error: ${gF}`;
        LF("warning", EF), LF("error", EF)
      })), IF
    }

    function eE(FF, LF) {
      var yF, EF;
      const VF = null === FF.name ? "TEXTURE-sources" : null === FF.url ? "TEXTURE-nourl" : FF.error instanceof cF.c ? `TEXTURE-${FF.error.status}` : "TEXTURE-network",
        UF = null === FF.name ? "terrain textures could not load" : `terrain texture ${FF.name} could not load`,
        ZF = {
          texture: null !== (yF = FF.name) && void 0 !== yF ? yF : "",
          url: null !== (EF = FF.url) && void 0 !== EF ? EF : "",
          wasmBuild: LF.wasm,
          clientVersion: LF.client
        };
      return BL({
        kind: "terrainTexture",
        code: VF,
        site: gF.H,
        fatal: !1,
        message: UF,
        details: ZF,
        error: FF.error
      })
    }
    const bE = {
      previewAnimations: {
        site: FL,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: yL,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function vE(FF, LF, yF, EF) {
      const {
        site: VF,
        prefix: UF,
        name: ZF
      } = bE[FF], {
        stage: pF,
        error: uF
      } = yF;
      return BL({
        kind: FF,
        code: "decode" === pF ? null === uF ? `${UF}-decode` : `${UF}-trap` : uF instanceof DF.e ? `${UF}-${uF.status}` : `${UF}-network`,
        site: VF,
        fatal: !1,
        message: "decode" === pF ? `${ZF} did not decode` : `${ZF} could not load`,
        details: {
          url: LF,
          wasmBuild: EF.wasm,
          clientVersion: EF.client
        },
        error: uF
      })
    }
    const QE = "staleBuild";

    function ME(FF, LF, yF) {
      const EF = {
          failedSite: FF.site,
          url: FF.url,
          from: FF.from,
          sameBuild: String(FF.from === LF),
          reloadMs: String(Math.max(0, Date.now() - FF.at)),
          wasmBuild: yF.wasm,
          clientVersion: yF.client
        },
        VF = `reloaded into a newer build after ${FF.site} failed to load: ${FF.error}`;
      return BL({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: QE,
        fatal: !1,
        message: VF,
        details: EF
      })
    }
  },
  41970: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => pF,
      g: () => UF,
      j: () => ZF
    });
    var EF = yF(41556);
    const VF = {
      horizontal: 2,
      vertical: 2
    };

    function UF(FF) {
      return FF()
    }

    function ZF(FF, LF) {
      return null === LF ? FF : {
        horizontal: Math.min(FF.horizontal, LF.horizontal),
        vertical: Math.min(FF.vertical, LF.vertical)
      }
    }
    class pF {
      constructor(FF, LF, yF, EF) {
        let UF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = FF, this.signals = LF, this.clock = yF, this.onCeiling = EF, this.log = UF, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = FF => this.pacing() || this.held ? new Promise(((LF, yF) => {
          this.queue.push((() => {
            let EF;
            try {
              EF = FF()
            } catch (VF) {
              EF = Promise.reject(VF)
            }
            return EF.then(LF, yF)
          })), this.pump()
        })) : FF(), this.ceiling = FF ? {
          ...VF
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const FF = this.reachableTarget();
        this.setCeiling(null !== FF && uF(VF, FF) ? null : {
          ...VF
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (FF ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(FF) {
        this.target = {
          ...FF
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
          generation: FF
        } = this;
        return LF => FF !== this.generation ? new Promise((() => {})) : this.pace(LF)
      }
      check() {
        if (null === this.joinedAt) return;
        const FF = this.clock.now(),
          LF = FF - this.joinedAt,
          yF = LF >= 36e4,
          EF = yF ? !this.gcHigh() : this.calm();
        LF >= 3e4 && this.signals.markBaseline(), FF - this.lastLogAt >= 3e4 && (this.lastLogAt = FF, this.logState(LF)), !this.loadsReleased && LF >= 18e4 && EF && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(LF/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: VF
        } = this, UF = this.reachableTarget(), ZF = this.signals.sheds() > this.shedsAtJoin;
        if (ZF && null !== VF && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(LF/1e3)} s after the join`)), null !== VF && null !== UF && !ZF && EF && LF >= 9e4 && FF - this.lastStepAt >= 3e4) {
          var pF;
          const EF = function(FF, LF) {
            return FF.horizontal < LF.horizontal ? {
              horizontal: FF.horizontal + 1,
              vertical: FF.vertical
            } : FF.vertical < LF.vertical ? {
              horizontal: FF.horizontal,
              vertical: FF.vertical + 1
            } : null
          }(VF, UF);
          null === EF ? (this.lastStepAt = FF, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(LF/1e3)} s after the join`)) : (yF || (null !== (pF = this.signals.headroomBytes()) && void 0 !== pF ? pF : 1) > 0) && (this.lastStepAt = FF, this.rings++, this.setCeiling(uF(EF, UF) ? null : EF), this.log(`ring ${this.rings} up: render distance [${EF.horizontal}, ${EF.vertical}] of [${UF.horizontal}, ${UF.vertical}], ${Math.round(LF/1e3)} s after the join${yF?" (backstop)":""}`))
        }
        var HF;
        if (this.loadsReleased && (null === this.ceiling || ZF)) return this.log(`done ${Math.round(LF/1e3)} s after the join: rings ${this.rings}`), null === (HF = this.stopCheck) || void 0 === HF || HF.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var FF;
        null === (FF = this.stopCheck) || void 0 === FF || FF.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(FF) {
        const LF = this.signals.gc(),
          yF = this.signals.headroomBytes(),
          VF = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(FF/1e3)} s: rings ${this.rings}, ceiling ${VF}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===LF?"-":LF.full30s}${!0===(null===LF||void 0===LF?void 0:LF.high)?" high":""}, headroom ` + (null === yF ? "-" : `${Math.round(yF/EF.c)} MiB`))
      }
      snapshot() {
        var FF, LF;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (FF = null === (LF = this.ceiling) || void 0 === LF ? void 0 : LF.horizontal) && void 0 !== FF ? FF : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const FF = this.signals.gc();
        return null === FF || FF.full30s <= 1 && !FF.high
      }
      gcHigh() {
        var FF;
        return !0 === (null === (FF = this.signals.gc()) || void 0 === FF ? void 0 : FF.high)
      }
      setCeiling(FF) {
        this.ceiling = FF, this.onCeiling(null === FF ? null : {
          ...FF
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var FF, LF, yF;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (FF = this.stopCheck) || void 0 === FF || FF.call(this), this.stopCheck = null, null !== this.ceiling && (LF = this.ceiling, yF = VF, LF.horizontal === yF.horizontal && LF.vertical === yF.vertical) || this.setCeiling({
          ...VF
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
        const FF = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!FF || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const FF = this.clock.now();
            if (this.pressureSince ??= FF, FF - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const FF = this.queue.shift();
          if (void 0 === FF) return;
          this.start(FF)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var FF;
        null === (FF = this.stopPump) || void 0 === FF || FF.call(this), this.stopPump = null
      }
      start(FF) {
        this.running++;
        const {
          generation: LF
        } = this;
        let yF = !1,
          EF = null;
        const VF = () => {
          var FF;
          yF || (yF = !0, null === (FF = EF) || void 0 === FF || FF(), LF === this.generation && (this.running--, this.pump()))
        };
        EF = this.clock.after(1e4, VF), FF().finally(VF)
      }
    }

    function uF(FF, LF) {
      return LF.horizontal <= FF.horizontal && LF.vertical <= FF.vertical
    }
  },
  41906: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      e: () => VF,
      i: () => ZF,
      m: () => uF
    });
    var EF = yF(7760);
    const VF = 3e4,
      UF = 900;

    function ZF(FF, LF) {
      const yF = null === FF ? 0 : LF - FF;
      return yF <= UF ? yF : 0
    }
    class pF {
      constructor(FF) {
        this.br = FF, this.waitedMs = 0, this.lastMs = null
      }
      frame(FF, LF) {
        return !!LF || (this.waitedMs += ZF(this.lastMs, FF), this.lastMs = FF, !(this.waitedMs < VF) && (this.br(), !0))
      }
    }

    function uF(FF, LF) {
      return 0 === (FF & EF.V.ChunkRequested) ? "no_chunk_request" : 0 === (FF & EF.V.ChunkStored) ? "chunk_not_stored" : 0 === (FF & EF.V.MeshLanded) ? "not_meshed" : null === LF ? "no_frame_drawn" : 0 === LF.terrainParts ? "no_terrain_parts" : LF.terrainCompiling > 0 ? "terrain_compiling" : LF.terrainOpaque + LF.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  41900: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF,
      d: () => ZF,
      h: () => rF,
      i: () => NF,
      m: () => HF
    });
    var EF = yF(865),
      VF = yF(41906);
    const UF = ["view", "startup", "skipped"];

    function ZF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
      return 0 === FF.clientWidth || 0 === FF.clientHeight || 0 === LF.width || 0 === LF.height
    }

    function pF(FF) {
      if (null === FF) return "none";
      const [LF, yF, EF, VF] = FF, UF = [
        ["link", LF],
        ["terrain", yF],
        ["held", EF],
        ["other", VF]
      ];
      let ZF = "none",
        pF = 0;
      for (const [uF, HF] of UF) HF > pF && (ZF = uF, pF = HF);
      return ZF
    }
    class uF {
      constructor(FF) {
        this.gap = FF, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(FF, LF) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = FF, LF || this.pageShown(FF))
      }
      pageShown(FF) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = FF, this.gap.restart(FF))
      }
      animationFrame(FF, LF, yF) {
        !this.open || null === this.visibleFromMs || FF <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === LF ? this.gap.paced() : "skipped" === LF ? this.undrawn.skipped++ : "none" === LF && this.undrawn[yF ? "startup" : "view"]++)
      }
      frame(FF) {
        this.open && (this.drawnMs += (0, VF.i)(this.lastFrameMs, FF), this.lastFrameMs = FF, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(FF, LF) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === FF) return this.gap.stop(), null;
        const yF = null === this.visibleFromMs ? null : this.gap.words(!1, LF);
        return this.gap.stop(), {
          end: FF,
          waitedMs: Math.max(LF - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(LF - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: yF
        }
      }
    }

    function HF(FF) {
      return FF < 5e3 ? "brief" : FF < 15e3 ? "short" : FF < 6e4 ? "long" : "very_long"
    }

    function NF(FF, LF) {
      var yF, EF;
      const VF = [...null === FF.page ? [] : FF.page.split(" "), ...UF.filter((LF => FF.undrawn[LF] > 0)).map((FF => `undrawn:${FF}`)), ...LF.canvasEmpty ? ["canvas:empty"] : []];
      return rF([
        ["", `first view unshown, ${LF.cause}, ended ${FF.end}`],
        [", ", 0 === FF.visibleMs ? "visible none" : `visible ${HF(FF.visibleMs)}`],
        [", ", 0 === FF.frames ? "no frames" : `drew ${HF(FF.drawnMs)}`], ...VF.map(((FF, LF) => [0 === LF ? ", " : " ", FF])), [", ", `waited ${HF(FF.waitedMs)}`],
        [", ", LF.bound ? "bound" : "unbound"], ...LF.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", LF.startupLoaded ? "startup in" : "startup out"],
        [", ", LF.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${pF(LF.wait)}${(null!==(yF=null===(EF=LF.wait)||void 0===EF?void 0:EF[4])&&void 0!==yF?yF:0)>0?" gapped":""}`]
      ])
    }

    function rF(FF) {
      let LF = "";
      for (const [yF, VF] of FF) {
        const FF = LF + yF + VF;
        if (FF.length > EF.nb) break;
        LF = FF
      }
      return LF
    }
  },
  41917: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => rF,
      D: () => JF,
      d: () => EF,
      f: () => bF,
      h: () => GF,
      l: () => eF,
      p: () => AF,
      t: () => CF,
      x: () => NF
    });
    class EF extends Error {
      constructor(FF) {
        super(`the join's code did not load: ${FF instanceof Error?FF.message:String(FF)}`, {
          cause: FF
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === FF || void 0 === FF ? void 0 : FF.request
      }
    }
    let VF = null,
      UF = null,
      ZF = null;
    const pF = [];
    let uF = null;

    function HF(FF, LF) {
      try {
        FF(LF)
      } catch (yF) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", yF)
      }
    }

    function NF() {
      return uF
    }

    function rF(FF) {
      null === uF ? pF.push(FF) : HF(FF, uF)
    }

    function AF(FF) {
      return VF ??= Promise.all([yF.e(100), yF.e(133), yF.e(221), yF.e(104), yF.e(259), yF.e(162), yF.e(303), yF.e(288), yF.e(131), yF.e(343), yF.e(344), yF.e(109), yF.e(110), yF.e(285), yF.e(166), yF.e(263), yF.e(58), yF.e(122), yF.e(345), yF.e(331), yF.e(302), yF.e(346), yF.e(80)]).then((() => yF(45379))).then((LF => {
        LF.loadAudio(FF), uF = LF;
        for (const FF of pF.splice(0)) HF(FF, LF);
        return LF
      })).catch((FF => {
        throw VF = null, FF
      })), VF
    }
    async function CF(FF, LF) {
      try {
        const yF = await AF(FF);
        await yF.loadClientGame(LF)
      } catch (yF) {
        throw new EF(yF)
      }
    }

    function JF(FF, LF) {
      UF = {
        running: FF,
        shell: LF
      }
    }

    function GF() {
      return ZF
    }
    async function eF(FF) {
      const LF = UF;
      if ((null === LF || void 0 === LF ? void 0 : LF.running) !== FF) throw new Error("the core's session has ended");
      const yF = await AF(LF.shell.audio).catch((FF => {
        throw new EF(FF)
      }));
      if (null !== ZF) return ZF;
      if (UF !== LF || FF.isStopped) throw new Error("the core stopped while the game code loaded");
      if (ZF = yF.startGameHost(FF, LF.shell), null === ZF) throw new Error("the core's shared tables didn't read, so the game can't start");
      return ZF
    }

    function bF() {
      null !== ZF && (null !== uF ? uF.endGameHost(ZF) : ZF.closeGame()), ZF = null, UF = null
    }
  },
  41926: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => pF,
      e: () => HF,
      f: () => UF,
      i: () => ZF,
      m: () => VF,
      n: () => CF,
      p: () => NF,
      t: () => uF,
      x: () => AF,
      y: () => rF
    });
    var EF = yF(2493);
    const VF = new Uint8Array([12]),
      UF = 2e3,
      ZF = 257;

    function pF(FF) {
      const LF = new Uint8Array(4);
      return new DataView(LF.buffer).setUint32(0, FF, !0), LF
    }
    class uF extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class HF extends Error {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          VF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(FF), this.stage = LF, this.code = yF, this.serverText = EF, this.socketOpened = VF, this.name = "JoinError"
      }
    }
    class NF extends Error {
      constructor(FF) {
        super(FF), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class rF extends Error {
      constructor(FF) {
        super((0, EF.g)(FF), {
          cause: FF
        }), this.name = "TrafficCheckError"
      }
    }
    class AF extends Error {
      constructor(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(FF, {
          cause: yF
        }), this.networkLost = LF, this.httpStatus = EF, this.name = "SeatRequestError"
      }
    }
    class CF extends Error {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(FF), this.code = LF, this.serverText = yF, this.name = "MatchmakeError"
      }
    }
  },
  41931: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => eF,
      h: () => bF,
      g: () => GF
    });
    var EF = yF(4504),
      VF = yF(3420),
      UF = yF(13076),
      ZF = yF(9539),
      pF = yF(41939);
    const uF = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      HF = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function NF(FF, LF) {
      if (FF instanceof ZF.g) return {
        at: uF[LF],
        code: 0
      };
      const yF = (0, UF.i)(FF),
        EF = "number" === typeof yF ? yF : 0;
      return null !== (0, pF.h)(EF).name ? {
        at: "refused",
        code: EF
      } : {
        at: HF[LF],
        code: EF
      }
    }
    var rF = yF(41926),
      AF = yF(41943);
    const CF = "seat reservation expired.",
      JF = "early_leave";

    function GF(FF) {
      if (FF instanceof ZF.g) return "expected";
      if (FF instanceof rF.x) return FF.networkLost ? "expected" : "unrecognised";
      if (FF instanceof rF.e) {
        if ("closed" === FF.stage && (0 === FF.code || (0, VF.d)(FF.code))) return "expected";
        if ("roomError" === FF.stage && (FF.serverText === CF || FF.serverText === JF)) return "expected"
      }
      return FF instanceof rF.e || FF instanceof rF.n ? null === (0, pF.h)(FF.code).name ? "unrecognised" : "known" : (0, EF.c)(FF) ? "expected" : FF instanceof rF.y || FF instanceof AF.d ? "known" : "unrecognised"
    }

    function eF(FF) {
      return FF instanceof ZF.g ? "timedOut" : "expected" !== GF(FF) || (0, EF.c)(FF) || FF instanceof rF.e && 1001 === FF.code ? void 0 : "failed"
    }

    function bF(FF) {
      return FF instanceof rF.e && "attach" !== FF.stage ? NF(FF, "closed" !== FF.stage || FF.socketOpened ? "socket" : "socket_unopened") : FF instanceof rF.x ? {
        at: "seat_lost",
        code: FF.httpStatus
      } : FF instanceof rF.n || FF instanceof ZF.g ? NF(FF, FF instanceof ZF.g ? FF.leg : "seat") : void 0
    }
  },
  41948: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => NF,
      d: () => AF,
      g: () => rF
    });
    var EF = yF(36);
    const VF = "wasmJoinWarm",
      UF = 8,
      ZF = 64;

    function pF(FF) {
      return "number" === typeof FF && Number.isInteger(FF) && FF >= 0 && FF <= 4294967295
    }

    function uF(FF) {
      if ("object" !== typeof FF || null === FF) return !1;
      const {
        game: LF,
        codes: yF
      } = FF;
      return "string" === typeof LF && "" !== LF && Array.isArray(yF) && yF.every(pF)
    }

    function HF(FF) {
      const LF = FF.getItem(VF);
      return Array.isArray(LF) ? LF.filter(uF).slice(0, UF) : []
    }

    function NF(FF) {
      var LF;
      const yF = HF(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EF.g),
        VF = null === FF ? yF[0] : yF.find((LF => LF.game === FF));
      return Uint32Array.from(null !== (LF = null === VF || void 0 === VF ? void 0 : VF.codes.slice(0, ZF)) && void 0 !== LF ? LF : [])
    }

    function rF() {
      var FF, LF;
      return null !== (FF = null === (LF = HF(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EF.g)[0]) || void 0 === LF ? void 0 : LF.game) && void 0 !== FF ? FF : null
    }

    function AF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EF.g;
      const uF = Array.from(LF).filter(pF).slice(0, ZF);
      if ("" === FF || 0 === uF.length) return;
      const NF = HF(yF).filter((LF => LF.game !== FF));
      yF.setItem(VF, [{
        game: FF,
        codes: uF
      }, ...NF].slice(0, UF))
    }
  },
  41968: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => HF,
      e: () => NF,
      f: () => JF,
      g: () => AF
    });
    var EF = yF(3371),
      VF = yF(7751),
      UF = yF(41970),
      ZF = yF(41974),
      pF = yF(41982),
      uF = yF(41559);
    const HF = 395,
      NF = 2147483648,
      rF = new Uint8Array(0);
    class AF extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class CF extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class JF {
      constructor(FF, LF, yF) {
        var EF, VF, pF, uF, HF;
        let NF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = FF, this.onFailure = yF, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.Ar = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const rF = null !== (EF = NF.pace) && void 0 !== EF ? EF : UF.g,
          AF = null !== (VF = NF.fetchFile) && void 0 !== VF ? VF : FF => (0, ZF.h)(FF);
        this.fetchFile = FF => rF((() => AF(FF))), this.build = (FF, yF) => rF((() => LF(FF, yF))), this.onWritten = null !== (pF = NF.onWritten) && void 0 !== pF ? pF : null, this.onTaken = null !== (uF = NF.onTaken) && void 0 !== uF ? uF : null, this.onPackFileFailed = null !== (HF = NF.onPackFileFailed) && void 0 !== HF ? HF : null, this.startupLeft = new Set(FF.startup);
        for (const UF of FF.startup) this.request(UF)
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
      drawnUrl(FF) {
        return this.drawn.get(FF)
      }
      request(FF) {
        const LF = this.pending.get(FF);
        if (!0 === (null === LF || void 0 === LF ? void 0 : LF.ask)) return;
        const yF = this.tr(FF, !0);
        yF.recheck = void 0 !== LF;
        const EF = this.drawn.get(FF);
        if (void 0 !== EF) return yF.held = !0, yF.recheck = !0, void this.fetch(FF, yF, EF);
        this.fetchWanted(FF, yF)
      }
      async refresh() {
        const FF = ++this.refreshes,
          LF = new Set;
        for (const UF of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const FF of UF) 0 === (FF & ZF.e) && LF.add(FF);
        const yF = [...LF];
        let EF;
        try {
          EF = await Promise.all(yF.map((FF => this.wanted(FF))))
        } catch {
          return null
        }
        if (FF !== this.refreshes) return null;
        const VF = {
          resent: 0,
          refetched: 0,
          delivered: yF.filter((FF => this.drawn.has(FF))).length
        };
        return yF.forEach(((FF, LF) => {
          const {
            url: yF,
            inPlaceOf: UF
          } = EF[LF], ZF = this.pending.get(FF);
          if (void 0 !== ZF) {
            if (ZF.held || void 0 === ZF.url) return void(ZF.recheck = !0);
            if (ZF.url === yF) return;
            VF.refetched++;
            const LF = this.tr(FF, ZF.ask);
            return LF.recheck = ZF.recheck, void this.fetch(FF, LF, yF, UF)
          }
          const pF = this.written.get(FF);
          void 0 === pF ? this.drawn.get(FF) !== (null !== yF && void 0 !== yF ? yF : void 0) && (VF.resent++, this.fetch(FF, this.tr(FF, !1), yF, UF)) : pF.url !== (null !== yF && void 0 !== yF ? yF : "") && (pF.attempt.recheck = !0)
        })), VF
      }
      taken(FF, LF) {
        const yF = new Set,
          EF = new Set;
        for (const VF of Array.from(LF)) 0 === (VF & NF) ? yF.add(VF) : EF.add((VF & ~NF) >>> 0);
        for (const [VF, UF] of this.written) UF.seq > FF || (this.written.delete(VF), yF.has(UF.seq) ? this.refusedFile(VF, UF) : this.takenFile(VF, UF, !UF.empty && !EF.has(UF.seq)))
      }
      takenFile(FF, LF, yF) {
        const {
          attempt: EF
        } = LF;
        if (yF) {
          var VF;
          this.drawn.set(FF, LF.url), this.undrawn.delete(FF), void 0 !== EF.inPlaceOf ? this.refusedPack.set(FF, EF.inPlaceOf) : EF.held || this.refusedPack.delete(FF), null === (VF = this.onTaken) || void 0 === VF || VF.call(this, FF, !0);
          const yF = this.pending.get(FF);
          if (!0 === (null === yF || void 0 === yF ? void 0 : yF.held) && yF.url !== LF.url) {
            const yF = this.tr(FF, !0);
            yF.held = !0, yF.recheck = !0, this.fetch(FF, yF, LF.url)
          }
        } else {
          var UF;
          this.drawn.has(FF) || this.undrawn.add(FF), null === (UF = this.onTaken) || void 0 === UF || UF.call(this, FF, !1)
        }
        EF.recheck && this.resendIfChanged(FF)
      }
      refusedFile(FF, LF) {
        var yF, EF;
        if (null === (yF = this.onTaken) || void 0 === yF || yF.call(this, FF, !1), this.refusedPack.set(FF, LF.url), this.pending.has(FF)) return void(null === (EF = this.onPackFileFailed) || void 0 === EF || EF.call(this, FF, GF(LF.url)));
        const VF = this.tr(FF, LF.attempt.ask);
        VF.recheck = LF.attempt.recheck, this.afterRefusal(FF, VF, LF.url)
      }
      async afterRefusal(FF, LF, yF) {
        var EF;
        let VF;
        try {
          VF = await this.wanted(FF)
        } catch (UF) {
          return void(this.pending.get(FF) === LF && this.giveUp(FF, LF, yF, UF))
        }
        this.pending.get(FF) === LF && (VF.inPlaceOf !== yF ? LF.ask || (null !== (EF = VF.url) && void 0 !== EF ? EF : void 0) !== this.drawn.get(FF) ? this.fetch(FF, LF, VF.url, VF.inPlaceOf) : this.pending.delete(FF) : this.fallBack(FF, LF, yF, GF(yF)))
      }
      tr(FF, LF) {
        const yF = {
          url: void 0,
          ask: LF,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(FF, yF);
        for (let EF = this.ready.length - 1; EF >= 0; EF--) this.ready[EF].file === FF && this.ready.splice(EF, 1);
        return yF
      }
      async wanted(FF) {
        const LF = await this.files.url(FF);
        return null !== LF && this.refusedPack.get(FF) === LF ? {
          url: await this.files.shippedUrl(FF),
          inPlaceOf: LF
        } : {
          url: LF,
          inPlaceOf: void 0
        }
      }
      fetchWanted(FF, LF) {
        const yF = this.files.url(FF);
        yF instanceof Promise ? yF.then((yF => {
          this.fetchFound(FF, LF, yF)
        }), (yF => {
          this.pending.get(FF) === LF && this.giveUp(FF, LF, "", yF)
        })) : this.fetchFound(FF, LF, yF)
      }
      fetchFound(FF, LF, yF) {
        null !== yF && this.refusedPack.get(FF) === yF ? Promise.resolve(this.files.shippedUrl(FF)).then((EF => {
          this.fetch(FF, LF, EF, yF)
        }), (EF => {
          this.pending.get(FF) === LF && this.giveUp(FF, LF, yF, EF)
        })) : this.fetch(FF, LF, yF)
      }
      fetch(FF, LF, yF, EF) {
        this.pending.get(FF) === LF && (LF.url = yF, LF.inPlaceOf = EF, null !== yF ? this.load(FF, LF, yF) : this.buildFile(FF, LF, "", rF))
      }
      load(FF, LF, yF) {
        const EF = this.Ar.get(FF);
        (null === EF || void 0 === EF ? void 0 : EF.url) !== yF ? this.fetchFile(yF).then((EF => {
          var VF, UF;
          this.pending.get(FF) === LF && (this.keptTotal += EF.byteLength - (null !== (VF = null === (UF = this.Ar.get(FF)) || void 0 === UF ? void 0 : UF.glb.byteLength) && void 0 !== VF ? VF : 0), this.Ar.set(FF, {
            url: yF,
            glb: EF
          }), this.buildFile(FF, LF, yF, EF))
        }), (EF => {
          this.pending.get(FF) === LF && this.fallBack(FF, LF, yF, EF)
        })) : this.buildFile(FF, LF, yF, EF.glb)
      }
      buildFile(FF, LF, yF, EF) {
        let VF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const UF = EF.byteLength > 0 && (0, ZF.j)(yF) ? (FF | ZF.c) >>> 0 : FF;
        this.queueRecord(FF, LF, yF, EF, this.build(UF, EF), VF)
      }
      queueRecord(FF, LF, yF, EF, UF, ZF) {
        UF.then((UF => {
          if (this.pending.get(FF) !== LF) return;
          if (VF.F + (0, VF.Qe)(UF.byteLength) > VF.kd) return void this.ringRefused(FF, LF, yF, new AF(`${eF(yF)}'s record is ${UF.byteLength-pF.b} bytes, past the cmd ring's ${VF.kd}`), ZF);
          const uF = {
            file: FF,
            url: yF,
            payload: UF,
            glb: EF,
            attempt: LF
          };
          ZF ? this.ready.unshift(uF) : this.ready.push(uF)
        }))
      }
      async fallBack(FF, LF, yF, EF) {
        var VF;
        let UF = null,
          ZF = EF;
        try {
          UF = await this.files.shippedUrl(FF)
        } catch (pF) {
          ZF = pF
        }
        this.pending.get(FF) === LF && (null !== UF && UF !== yF ? (null === (VF = this.onPackFileFailed) || void 0 === VF || VF.call(this, FF, EF), LF.ask || this.drawn.get(FF) !== UF ? (LF.url = UF, LF.inPlaceOf = yF, this.load(FF, LF, UF)) : this.pending.delete(FF)) : this.giveUp(FF, LF, yF, ZF))
      }
      ringRefused(FF, LF, yF, EF) {
        let VF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, ZF.j)(yF) ? this.fallBack(FF, LF, yF, EF): this.giveUp(FF, LF, yF, EF, VF)
      }
      giveUp(FF, LF, yF, VF) {
        let UF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: FF,
          url: eF(yF),
          error: VF,
          startup: this.startupLeft.has(FF)
        }), LF.ask || !this.drawn.has(FF) ? (0, EF.K)(VF) ? this.queueRecord(FF, LF, yF, rF, Promise.resolve((0, pF.k)(FF, (0, uF.i)(VF))), UF) : this.buildFile(FF, LF, yF, rF, UF) : this.pending.delete(FF)
      }
      async resendIfChanged(FF) {
        var LF;
        if (0 !== (FF & ZF.e)) return;
        let yF;
        try {
          yF = await this.wanted(FF)
        } catch {
          return
        }(null !== (LF = yF.url) && void 0 !== LF ? LF : void 0) === this.drawn.get(FF) || this.pending.has(FF) || this.written.has(FF) || this.fetch(FF, this.tr(FF, !1), yF.url, yF.inPlaceOf)
      }
      drain(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === FF) return;
        let yF = 0,
          EF = 0;
        for (; EF < this.ready.length && yF < 262144;) {
          const ZF = this.ready[EF];
          if (this.written.has(ZF.file)) {
            EF++;
            continue
          }
          const uF = this.nextSeq;
          new DataView(ZF.payload.buffer, ZF.payload.byteOffset, ZF.payload.byteLength).setUint32(pF.f, uF, !0);
          const rF = ZF.attempt.held && ZF.glb.byteLength > 0 && this.drawn.get(ZF.file) === ZF.url;
          if (FF(HF, rF ? 1 : 0, ZF.payload)) {
            if (this.nextSeq = uF >= NF - 1 ? 1 : uF + 1, this.ready.splice(EF, 1), yF += ZF.payload.byteLength, this.pending.delete(ZF.file), this.startupLeft.delete(ZF.file), this.written.set(ZF.file, {
                seq: uF,
                url: ZF.url,
                empty: 0 === ZF.glb.byteLength,
                attempt: ZF.attempt
              }), ZF.glb.byteLength > 0) try {
              var VF;
              null === (VF = this.onWritten) || void 0 === VF || VF.call(this, ZF.file, ZF.glb)
            } catch (UF) {
              console.warn("ModelFeed: reading the file's images failed", UF)
            }
          } else {
            if (null === LF || 0 === ZF.glb.byteLength || LF(ZF.payload.byteLength)) return;
            this.ready.splice(EF, 1);
            const FF = new AF(`${eF(ZF.url)}'s record is ${ZF.payload.byteLength-pF.b} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(ZF.file, ZF.attempt, ZF.url, FF, !0)
          }
        }
      }
    }

    function GF(FF) {
      return new CF(`presentation refused ${eF(FF)}`)
    }

    function eF(FF) {
      return FF.startsWith("data:") ? `${FF.slice(0,Math.min(Math.max(FF.indexOf(","),5),64))},...` : FF
    }
  },
  41974: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF,
      e: () => UF,
      h: () => NF,
      j: () => pF,
      m: () => HF,
      p: () => uF
    });
    var EF = yF(3371),
      VF = yF(6214);
    const UF = 2147483648,
      ZF = 1073741824;

    function pF(FF) {
      return FF.startsWith("data:")
    }

    function uF(FF) {
      let {
        onTableFailed: LF,
        packUrl: yF
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const EF = HF();
      EF.catch((FF => {
        null === LF || void 0 === LF || LF(FF)
      }));
      const VF = async LF => (await EF).fileUrl((LF & ~UF) >>> 0, FF);
      return {
        startup: [],
        url: async FF => {
          if (yF && 0 === (FF & UF)) {
            const LF = await EF,
              VF = LF.filePackName(FF),
              UF = null === VF || "lifeform" === LF.fileSource(FF) ? null : yF(VF);
            if (null !== UF) return UF
          }
          return VF(FF)
        },
        shippedUrl: VF
      }
    }

    function HF() {
      return yF.e(58).then((() => yF(45398)))
    }
    async function NF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return FF.startsWith("data:") ? (0, VF.d)(FF.slice(FF.indexOf(",") + 1), LF) : (0, EF.A)(FF, {
        spare: LF
      })
    }
  },
  41982: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF,
      f: () => HF,
      j: () => JF,
      k: () => AF,
      o: () => rF,
      q: () => CF
    });
    const EF = 826427981,
      VF = 1,
      UF = 2,
      ZF = 44,
      pF = 58,
      uF = 8,
      HF = 4;

    function NF(FF, LF, yF) {
      const VF = (new TextEncoder).encode(yF),
        UF = uF + 4 * (LF.length + 2),
        ZF = new Uint8Array(UF + (VF.byteLength + 3 & -4)),
        pF = new DataView(ZF.buffer);
      return pF.setUint32(0, FF, !0), pF.setUint32(uF, EF, !0), LF.forEach(((FF, LF) => {
        pF.setUint32(uF + 4 * (LF + 1), FF, !0)
      })), pF.setUint32(UF - 4, VF.byteLength, !0), ZF.set(VF, UF), ZF
    }

    function rF(FF, LF) {
      return NF(FF, [UF], LF)
    }

    function AF(FF, LF) {
      return NF(FF, [VF, pF], LF)
    }

    function CF(FF, LF) {
      return NF(FF, [VF, ZF], LF)
    }

    function JF(FF) {
      const LF = uF;
      if (FF.byteLength < LF + 12) return !1;
      const yF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
      return yF.getUint32(LF, !0) === EF && yF.getUint32(LF + 4, !0) === VF && yF.getUint32(LF + 8, !0) === ZF
    }
  },
  41762: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF,
      g: () => NF,
      k: () => ZF,
      o: () => uF
    });
    var EF = yF(41559);
    class VF extends Error {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${FF}: the module trapped${yF?" in an earlier call":""}: ${String(LF)}`, {
          cause: LF
        }), this.site = FF, this.trap = LF, this.earlier = yF, this.name = "ModuleTrapError", LF instanceof Error && void 0 !== LF.stack && (this.stack = `${this.name}: ${this.message}\n${LF.stack}`)
      }
    }
    const UF = new WeakMap;

    function ZF(FF) {
      return UF.has(FF)
    }

    function pF(FF, LF) {
      UF.has(FF) || UF.set(FF, LF)
    }

    function uF(FF, LF) {
      return !!(0, EF.e)(LF) && (pF(FF, LF), !0)
    }
    const HF = [
      ["error", FF => FF.error],
      ["unhandledrejection", FF => FF.reason]
    ];

    function NF(FF, LF, yF) {
      let ZF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return UF.has(FF) ? Promise.reject(new VF(LF, UF.get(FF), !0)) : new Promise(((UF, uF) => {
        const NF = yF => {
            pF(FF, yF), CF(), uF(new VF(LF, yF))
          },
          rF = FF => {
            FF instanceof WebAssembly.RuntimeError ? NF(FF) : (CF(), uF(FF))
          },
          AF = HF.map((FF => {
            let [LF, yF] = FF;
            return [LF, FF => {
              const LF = yF(FF);
              (0, EF.e)(LF) && NF(LF)
            }]
          })),
          CF = () => {
            for (const [FF, LF] of AF) null === ZF || void 0 === ZF || ZF.removeEventListener(FF, LF)
          };
        for (const [FF, LF] of AF) null === ZF || void 0 === ZF || ZF.addEventListener(FF, LF);
        let JF;
        try {
          JF = yF()
        } catch (GF) {
          return void rF(GF)
        }
        JF.then((FF => {
          CF(), UF(FF)
        }), rF)
      }))
    }
  },
  41859: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => wF,
      B: () => aF,
      F: () => TF,
      I: () => yL,
      M: () => LL,
      O: () => EL,
      R: () => DF,
      U: () => zF,
      Y: () => IF,
      e: () => cF,
      f: () => mF,
      h: () => iF,
      i: () => jF,
      m: () => lF,
      o: () => SF,
      q: () => OF,
      u: () => oF,
      w: () => BF,
      z: () => RF
    });
    var EF = yF(865),
      VF = yF(7760),
      UF = yF(41865),
      ZF = yF(41868);
    const pF = 1,
      uF = 18,
      HF = 19,
      NF = 20,
      rF = 21,
      AF = 22,
      CF = 25,
      JF = 23,
      GF = 24,
      eF = {
        [pF]: "link",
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
        [uF]: "retry linked",
        [HF]: "fallback linked",
        [NF]: "fallback failed",
        [rF]: "link stalled",
        [AF]: "link left pending",
        [JF]: "moved to general",
        [GF]: "moved to unlit",
        [CF]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function bF(FF, LF, yF) {
      return FF === uF ? "program retry" : FF === pF ? "program link" : FF === rF ? "program link stall" : FF === AF ? "program link pending" : FF === CF ? "program preview link pending" : FF === HF || FF === NF || FF === JF || FF === GF ? `program ${LF} ${yF}` : "program"
    }
    const vF = 6,
      QF = 7,
      MF = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [vF]: "meshes pack retry recovered",
        [QF]: "meshes pack retry failed"
      };

    function wF(FF, LF) {
      return FF !== VF.w.RenderInternal ? null : LF === vF ? "recovered" : LF === QF ? "failed" : null
    }

    function aF(FF, LF) {
      return void 0 !== FF && null !== LF && FF.includes("model code") ? `${LF} pack: ${FF}` : FF
    }

    function RF(FF) {
      return "recovered" === FF ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const qF = {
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
      gF = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      fF = 13,
      tF = 14,
      XF = 15,
      kF = {
        [fF]: "underwater twins path",
        [XF]: "underwater twins built"
      };

    function PF(FF) {
      return FF >>> 8 & 15
    }

    function nF(FF) {
      var LF;
      return null !== (LF = EF.$b[FF - 1]) && void 0 !== LF ? LF : null
    }

    function IF(FF, LF) {
      if (FF !== VF.w.RenderSerialLinks || (255 & LF) !== fF) return null;
      const yF = PF(LF);
      if (0 === yF) return "twins_on";
      const EF = nF(yF);
      return null === EF ? null : `twins_off_${EF}`
    }

    function DF(FF) {
      var LF;
      const yF = null === (LF = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== FF && void 0 !== FF ? FF : "")) || void 0 === LF ? void 0 : LF[1];
      return null !== yF && void 0 !== yF ? yF : null
    }
    const WF = {
        11: "none read after view",
        12: "some read after view"
      },
      KF = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...WF,
        ...kF,
        [tF]: "underwater twins tripped"
      },
      cF = 16,
      mF = 17,
      hF = 5;

    function zF(FF, LF, yF) {
      return FF === VF.w.RenderSerialLinks && (LF & (1 << hF) - 1) === yF ? LF >>> hF : null
    }

    function BF(FF, LF) {
      return FF === VF.w.RenderSerialLinks && (255 & LF) === tF
    }

    function oF(FF, LF) {
      return FF === VF.w.RenderSerialLinks && (void 0 !== kF[255 & LF] || null !== zF(FF, LF, cF) || null !== zF(FF, LF, mF))
    }
    const sF = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function SF(FF, LF) {
      return FF === VF.w.RenderSerialLinks && void 0 !== WF[LF]
    }

    function lF(FF, LF) {
      return FF === VF.w.RenderInternal && (LF >>> 8 & 255) === AF
    }

    function OF(FF, LF) {
      return FF === VF.w.RenderInternal && (LF >>> 8 & 255) === CF
    }

    function jF(FF, LF) {
      return FF === VF.w.RenderSerialLinks && void 0 !== sF[15 & LF]
    }
    const YF = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function xF(FF, LF) {
      var yF;
      return null !== (yF = FF[LF]) && void 0 !== yF ? yF : (0, ZF.d)(LF)
    }

    function TF() {
      return (0, ZF.d)((0, UF.d)())
    }

    function iF(FF, LF) {
      switch (FF) {
        case VF.w.RenderSceneRowNotDrawn:
          return {
            words: ` ${xF(qF,LF)}`, instance: String(LF), group: String(FF)
          };
        case VF.w.RenderChunkMeshNotDrawn: {
          const yF = 0 === (128 & LF) ? "" : " shortage",
            EF = LF >>> 8;
          return {
            words: ` ${xF(gF,127&LF)}${yF}${0===EF?"":` kind ${(0,ZF.d)(EF)}`}`,
            instance: String(LF),
            group: String(FF)
          }
        }
        case VF.w.RenderInternal: {
          const yF = xF(MF, 255 & LF),
            EF = LF >>> 8 & 255;
          if (0 === EF) {
            const EF = wF(FF, LF);
            return null !== EF ? {
              words: ` ${yF}`,
              instance: String(LF),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: EF
              }
            } : {
              words: ` ${yF}`,
              instance: String(LF),
              group: String(FF)
            }
          }
          const VF = xF(eF, EF),
            UF = LF >>> 16;
          return {
            words: ` ${yF} ${VF} program ${(0,ZF.d)(UF)}`,
            instance: `${yF} ${VF} ${UF}`,
            group: bF(EF, VF, yF),
            gpuDetails: {
              programFailure: VF,
              program: String(UF)
            }
          }
        }
        case VF.w.RenderSerialLinks: {
          if (jF(FF, LF)) {
            const FF = function(FF) {
              const LF = (LF, yF) => (0, ZF.d)(FF >>> LF & (1 << yF) - 1),
                yF = FF >>> 30 & 1 ? " restored" : "";
              return `link census ${sF[15&FF]} linked ${LF(22,8)} failed ${LF(4,6)} retried ${LF(10,6)} fallback ${LF(16,6)}${yF}`
            }(LF);
            return {
              words: ` ${FF}`,
              instance: String(15 & LF),
              group: "link census",
              gpuDetails: {
                linkCensus: FF
              }
            }
          }
          const yF = 255 & LF;
          if (yF === tF || void 0 !== kF[yF]) {
            const VF = xF(KF, yF),
              UF = yF === tF ? function(FF) {
                var LF;
                const yF = PF(FF),
                  VF = {
                    twinsTrip: null !== (LF = nF(yF)) && void 0 !== LF ? LF : String(yF)
                  },
                  UF = EF._b[(FF >>> 12 & 15) - 1];
                return void 0 !== UF && (VF.twinsCall = UF, VF.twinsCallMs = String(FF >>> 16)), VF
              }(LF) : void 0;
            return {
              words: ` ${VF}`,
              instance: String(yF),
              group: String(FF),
              gpuDetails: {
                serialLinks: VF,
                ...UF
              },
              countContext: UF
            }
          }
          const VF = zF(FF, LF, cF),
            UF = zF(FF, LF, mF),
            pF = null !== VF ? `underwater twins ready ${VF} ms after view` : null !== UF ? `underwater twins slowest step ${UF} ms` : xF(KF, LF);
          return {
            words: ` ${pF}`,
            instance: String(LF),
            group: String(FF),
            gpuDetails: {
              serialLinks: pF
            }
          }
        }
        case VF.w.RenderGlErrorAfterRestore: {
          const yF = xF(YF, 65535 & LF),
            EF = LF >>> 16,
            VF = 65535 !== EF;
          return {
            words: ` ${yF}${VF?` program ${(0,ZF.d)(EF)}`:""}`,
            instance: String(LF),
            group: String(FF),
            gpuDetails: VF ? {
              glError: yF,
              program: String(EF)
            } : {
              glError: yF
            }
          }
        }
        default:
          return null
      }
    }
    const dF = 2,
      FL = new Map;

    function LL(FF) {
      let {
        group: LF,
        instance: yF
      } = FF, EF = FL.get(LF);
      return void 0 === EF && (EF = [], FL.set(LF, EF)), !EF.includes(yF) && (EF.length >= dF || (EF.push(yF), !1))
    }

    function yL() {
      return FL.size > 0
    }

    function EL() {
      FL.clear()
    }
  },
  41943: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => fF,
      g: () => DF
    });
    var EF = yF(5866),
      VF = yF(5871),
      UF = yF(2509),
      ZF = yF(22),
      pF = yF(6646),
      uF = yF(5788),
      HF = yF(909),
      NF = yF(36),
      rF = (yF(5826), yF(5842));
    const AF = "lowFullModelDraw";

    function CF() {
      const FF = (0, HF.y)(),
        LF = null === FF ? void 0 : function(FF) {
          return "adreno_6" === FF ? (0, rF.i)() ? .1 : 1 : "adreno_7" === FF ? .1 : void 0
        }(FF);
      return void 0 !== LF && function() {
        const FF = NF.g.getItem(AF);
        if ("number" === typeof FF && FF >= 0 && FF < 1) return FF;
        const LF = Math.random();
        return NF.g.setItem(AF, LF), LF
      }() >= LF
    }
    var JF = yF(7760),
      GF = yF(41948),
      eF = yF(41952),
      bF = yF(10318);

    function vF(FF, LF) {
      const yF = eF.p[LF.policy];
      if (void 0 !== LF.builtIn) return FF.setShaderPackPreset((0, EF.f)(LF.builtIn, LF.plantless), yF);
      const VF = (0, bF.c)(LF.variants);
      return FF.setShaderPack(VF.variantFlags, VF.hooks, VF.moduleCodes, (0, eF.P)(LF.layers), yF, LF.keepCircleShadows)
    }
    var QF = yF(41960);
    const MF = 0,
      wF = 1,
      aF = 2,
      RF = 3,
      qF = 4,
      gF = "shaderPack:failedToCompile";
    class fF extends Error {
      constructor(FF) {
        super(`the shader pack can't run in this game: ${FF}`), this.messageKey = FF, this.name = "ShaderPackJoinError"
      }
    }
    let tF = !1;
    const XF = "strict";

    function kF(FF) {
      var LF;
      return null !== (LF = FF.harnessPolicy) && void 0 !== LF ? LF : XF
    }
    class PF {
      constructor(FF) {
        this.deps = FF, this.pagePack = void 0, this.loaded = null, this.policy = XF, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = FF.load().catch((LF => (FF.warn("the shader pack could not load: the game draws without it", LF), {
          status: "none"
        }))).then((async FF => (this.loaded = FF, "active" === FF.status && (this.handOverToPreviews(FF.pack, kF(FF)), this.policy = await this.homePolicy(FF), this.handOver()), FF)))
      }
      async join(FF) {
        this.leave();
        const LF = this.game,
          [yF, UF] = await Promise.all([this.pagePack, this.policyOf(FF)]);
        if (LF !== this.game || "none" === yF.status || tF) return null;
        const ZF = "active" === yF.status ? (0, EF.p)(yF.pack, UF) : (0, VF.q)(yF.variants, UF);
        if (ZF && "active" === yF.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (ZF) {
          const FF = this.cantRun(yF, UF);
          if (null !== FF) return FF
        } else if ("blocked" === yF.status || null === this.packCore()) return null;
        return this.policy = UF, this.handOver(), ZF && this.refused ? gF : (this.joined = !0, this.offInThisGame = !ZF, null)
      }
      async joinWithoutGame() {
        this.leave();
        const FF = await this.pagePack;
        if ("active" !== FF.status || tF) return;
        const LF = kF(FF);
        LF !== this.policy && (this.policy = LF, this.handOver())
      }
      async replay(FF) {
        var LF;
        const yF = this.join(FF);
        this.replayGame = this.game;
        const EF = await yF;
        null === EF ? (await (null === (LF = this.deps.looks) || void 0 === LF ? void 0 : LF.ensure(this.joinedGlLook()).catch((FF => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", FF)
        }))), this.playable()) : this.deps.failInGame(EF, !1)
      }
      cantRun(FF, LF) {
        const {
          noWebGpu: yF
        } = this.deps, EF = this.packCore();
        if ("blocked" === FF.status) {
          return "shaderPack:failedUnchecked" === FF.messageKey && null === EF && yF.noAdapter ? yF.messageKey : FF.messageKey
        }
        return this.refused || this.failedPolicies.has(LF) ? gF : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !tF
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const FF = this.codeInJoinedGame();
        return null === FF ? null : (0, QF.c)(FF, this.policy)
      }
      implInJoinedGame() {
        const FF = this.codeInJoinedGame();
        return null === FF ? null : (0, QF.b)(FF)
      }
      codeInJoinedGame() {
        var FF;
        return this.runsInJoinedGame() && "active" === (null === (FF = this.loaded) || void 0 === FF ? void 0 : FF.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(gF);
          else {
            null !== this.couldntRun ? this.notify(pF.d, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [FF, LF] of this.fallbackPolicies) LF.has(this.policy) && this.notifyFallback(FF)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(FF) {
        for (const {
            code: LF,
            detail: yF
          }
          of FF) {
          if (LF !== JF.w.RenderShaderPackNotRun) continue;
          const FF = 255 & yF;
          if (null === this.deps.looks || FF === RF) switch (FF) {
            case MF:
              this.refused = !0, this.failed();
              break;
            case wF:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case aF:
            case qF: {
              const LF = FF === qF ? "sky" : "model";
              let yF = this.fallbackPolicies.get(LF);
              yF || (yF = new Set, this.fallbackPolicies.set(LF, yF)), yF.add(this.policy), this.playing && this.notifyFallback(LF);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (tF) return;
        tF = !0, this.deps.droppedToClassic();
        const {
          looks: FF,
          core: LF,
          previews: yF
        } = this.deps, EF = () => {
          for (const FF of [LF, yF]) null !== FF && FF.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === FF) return void EF();
        (async () => {
          for (let yF = 1;; yF++) try {
            return void await FF.ensure("classic")
          } catch (LF) {
            if (3 === yF) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", LF);
            await (0, UF.b)(2e3)
          }
        })().finally(EF)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(gF) : this.failedWhileJoining = !0)
      }
      fail(FF) {
        const LF = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(FF, LF)
      }
      notifyFallback(FF) {
        this.notified.has(FF) || (this.notified.add(FF), this.notify(pF.i[FF].notice))
      }
      notify(FF, LF) {
        const yF = this.game;
        this.deps.notify(FF, (() => yF === this.game && this.joined), LF)
      }
      packCore() {
        const FF = this.loaded;
        return null === this.deps.looks || "active" === (null === FF || void 0 === FF ? void 0 : FF.status) && void 0 !== FF.pack.builtIn ? this.deps.core : null
      }
      handOver() {
        var FF;
        const LF = this.packCore();
        null !== LF && "active" === (null === (FF = this.loaded) || void 0 === FF ? void 0 : FF.status) && (vF(LF, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(FF, LF) {
        const {
          previews: yF
        } = this.deps;
        null === yF || null !== this.deps.looks && void 0 === FF.builtIn || vF(yF, {
          ...FF,
          policy: LF
        })
      }
      homePolicy(FF) {
        const LF = this.deps.likelyGame();
        return null !== FF.harnessPolicy || null === LF ? Promise.resolve(kF(FF)) : this.policyOf(LF)
      }
      policyOf(FF) {
        return this.deps.policyOf(FF).catch((FF => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", FF), XF)))
      }
    }
    const nF = "wasmShaderPackNotice";
    let IF = !1;

    function DF(FF, LF, VF, UF, HF) {
      let NF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const rF = Promise.all([Promise.resolve().then((() => yF(5813))), Promise.resolve().then((() => yF(5848)))]).then((LF => {
        let [{
          noteShaderPackPresetRenderer: yF
        }, {
          noteShaderPackPresetV2Renderer: EF,
          presetV2RendererOf: VF
        }] = LF;
        yF((() => Promise.resolve(null !== FF && "webgpu" === (null === HF || void 0 === HF ? void 0 : HF.backend)))), EF(VF(null !== FF, HF))
      })).catch((FF => {
        UF("the shader pack preset test could not load", FF)
      }));
      return IF || (IF = !0, ZF.j.subscribe(nF, (FF => {
        let {
          translationKey: LF,
          stillCurrent: yF,
          reasonKey: EF
        } = FF;
        yF() && ZF.j.Hr("chat", (0, pF.k)(LF, EF))
      }))), new PF({
        load: async () => (await rF, async function(FF, LF) {
          const {
            shaderPackPage: VF,
            harnessShaderPackMode: UF
          } = await yF.e(162).then((() => yF(42202))), ZF = await VF.load();
          if ("active" !== ZF.status) return ZF;
          const {
            pack: pF
          } = ZF;
          if (void 0 !== pF.builtIn) {
            if (null !== FF) {
              if (tF) return {
                status: "none"
              };
              try {
                await FF.ensure("low")
              } catch (HF) {
                return LF("WebGL2's built-in Low look did not load: the page draws the default's", HF), {
                  status: "none"
                }
              }
            }
            const yF = (0, EF.l)(pF.builtIn) && (null !== FF || CF());
            return {
              status: "active",
              pack: {
                builtIn: pF.builtIn,
                plantless: yF
              },
              harnessPolicy: UF()
            }
          }
          const {
            shaderPackTextures: uF
          } = await yF.e(163).then((() => yF(10313)));
          return {
            status: "active",
            pack: {
              variants: pF.variants,
              layers: uF().layers,
              keepCircleShadows: pF.keepCircleShadows
            },
            harnessPolicy: UF()
          }
        }(NF, UF)),
        policyOf: WF,
        likelyGame: GF.g,
        core: FF,
        previews: LF,
        noWebGpu: VF,
        notify: (FF, LF, yF) => {
          const EF = {
            translationKey: FF,
            stillCurrent: LF,
            reasonKey: yF
          };
          ZF.j.Hr(nF, EF, !0)
        },
        failInGame: (FF, LF) => {
          LF && Promise.all([yF.e(162), yF.e(323)]).then((() => yF(44196))).then((FF => {
            let {
              reportShaderPackFailedInGame: LF
            } = FF;
            LF()
          })).catch((FF => {
            UF("the shader pack's failure could not be reported", FF)
          })), ZF.j.Hr(pF.g, FF)
        },
        looks: NF,
        droppedToClassic: () => {
          (0, uF.g)(), Promise.all([yF.e(162), yF.e(323)]).then((() => yF(44196))).then((FF => {
            let {
              reportLowDroppedToClassic: LF
            } = FF;
            LF()
          })).catch((FF => {
            UF("the built-in Low's drop to the default look could not be reported", FF)
          }))
        },
        warn: UF
      })
    }
    async function WF(FF) {
      var LF;
      const [{
        shaderPackPage: EF,
        harnessShaderPackMode: VF
      }, {
        getShaderPackPolicy: UF
      }] = await Promise.all([yF.e(162).then((() => yF(42202))), yF.e(324).then((() => yF(54251)))]);
      return await EF.load(), null !== (LF = VF()) && void 0 !== LF ? LF : UF(FF)
    }
  },
  41990: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      f: () => eF,
      h: () => uF,
      j: () => HF,
      n: () => NF,
      q: () => AF
    });
    var EF = yF(41643),
      VF = yF(41999);
    const UF = "atlas:",
      ZF = 3e4;
    class pF extends Error {
      constructor(FF, LF) {
        super(`fetching ${FF} answered HTTP ${LF}`), this.url = FF, this.status = LF, this.name = "TerrainTextureFetchError"
      }
    }

    function uF(FF) {
      if (!FF.startsWith(UF)) return null;
      const LF = Number(FF.slice(UF.length));
      return Number.isInteger(LF) && LF >= 0 ? LF : null
    }
    async function HF() {
      const FF = await yF.e(9).then((() => yF(39554)));
      return {
        atlasSheets: FF.blockAtlasUrls,
        texture: LF => {
          var yF, EF, UF;
          return null !== (yF = null !== (EF = null !== (UF = FF.animatedBlockTextures[LF]) && void 0 !== UF ? UF : FF.rotatedBlockTextures[LF]) && void 0 !== EF ? EF : VF.d[LF]) && void 0 !== yF ? yF : null
        }
      }
    }
    async function NF(FF) {
      const LF = new AbortController,
        yF = setTimeout((() => {
          LF.abort(new DOMException(`${FF} took over ${ZF} ms`, "TimeoutError"))
        }), ZF);
      let EF;
      try {
        const yF = await fetch(FF, {
          signal: LF.signal
        });
        if (!yF.ok) throw new pF(FF, yF.status);
        EF = await yF.blob()
      } finally {
        clearTimeout(yF)
      }
      const VF = await createImageBitmap(EF, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return AF(VF)
      } finally {
        VF.close()
      }
    }
    const rF = 8192;

    function AF(FF) {
      const {
        width: LF,
        height: yF
      } = FF, VF = Math.max(1, Math.min(yF, rF)), UF = (0, EF.e)(LF, VF, {
        willReadFrequently: !0
      });
      if (!UF) throw new Error("no 2D context to read the texture back");
      UF.globalCompositeOperation = "copy";
      const ZF = new Uint8Array(LF * yF * 4);
      for (let EF = 0; EF < yF; EF += VF) {
        const pF = Math.min(VF, yF - EF);
        UF.drawImage(FF, 0, EF, LF, pF, 0, 0, LF, pF), ZF.set(UF.getImageData(0, 0, LF, pF).data, EF * LF * 4)
      }
      return {
        width: LF,
        height: yF,
        pixels: ZF
      }
    }
    async function CF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NF;
      const EF = [],
        VF = await Promise.all(FF.map((async FF => {
          var VF, ZF;
          const pF = null !== (VF = null === (ZF = LF.decoded) || void 0 === ZF ? void 0 : ZF.call(LF, FF)) && void 0 !== VF ? VF : null,
            HF = null === pF ? function(FF, LF) {
              if (FF.startsWith(UF)) {
                var yF;
                const EF = uF(FF);
                return null === EF ? null : null !== (yF = LF.atlasSheets[EF]) && void 0 !== yF ? yF : null
              }
              return LF.texture(FF)
            }(FF, LF) : null,
            NF = null !== pF && void 0 !== pF ? pF : null === HF ? null : yF(HF);
          if (null === NF) return EF.push({
            name: FF,
            url: HF,
            error: new Error(`no URL for terrain texture ${FF}`)
          }), null;
          try {
            const LF = await NF;
            if (LF.pixels.byteLength !== LF.width * LF.height * 4) throw new Error(`decoded ${LF.pixels.byteLength} bytes for ${LF.width}x${LF.height} texels`);
            return {
              name: FF,
              texture: LF
            }
          } catch (rF) {
            return EF.push({
              name: FF,
              url: HF,
              error: rF
            }), null
          }
        }))),
        ZF = VF.filter((FF => null !== FF)),
        pF = new Uint32Array(2 * ZF.length);
      ZF.forEach(((FF, LF) => {
        let {
          texture: yF
        } = FF;
        pF[2 * LF] = yF.width, pF[2 * LF + 1] = yF.height
      }));
      return {
        handOver: {
          names: ZF.map((FF => {
            let {
              name: LF
            } = FF;
            return LF
          })),
          textures: ZF.map((FF => {
            let {
              texture: LF
            } = FF;
            return LF.pixels
          })),
          sizes: pF
        },
        failures: EF
      }
    }
    const JF = [2e3, 1e4, 3e4, 6e4, 12e4];

    function GF() {}
    class eF {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JF,
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = FF, this.retryMs = LF, this.keepBelow = yF, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HF,
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const EF = ++this.started,
          VF = {
            decode: yF.decode,
            wholeAtlas: yF.wholeAtlas
          };
        return this.loadAndHandOver(LF, VF, FF, (() => {
          var FF;
          return EF < this.landed || !1 === (null === (FF = yF.wanted) || void 0 === FF ? void 0 : FF.call(yF))
        }), {
          onTaken: (FF, yF) => {
            this.landed = EF, this.current = {
              mine: EF,
              sources: LF,
              load: VF,
              Ar: FF,
              failed: yF
            }
          }
        })
      }
      restore(FF) {
        var LF;
        const yF = this.current;
        if (null === yF) return Promise.resolve(null);
        if ((null === (LF = this.restoring) || void 0 === LF ? void 0 : LF.mine) === yF.mine) return this.restoring.done;
        const EF = {
          mine: yF.mine,
          done: this.restoreLanded(yF, FF).finally((() => {
            this.restoring === EF && (this.restoring = null)
          }))
        };
        return this.restoring = EF, EF.done
      }
      async restoreLanded(FF, LF) {
        const yF = () => this.landed !== FF.mine,
          {
            Ar: EF
          } = FF;
        if (null !== EF) return this.stopped() ? null : this.core.setTerrainTextures(EF.names, EF.textures, EF.sizes);
        let VF = LF;
        for (let UF = 0;; UF++) {
          const LF = this.retryMs.at(UF),
            EF = {
              allOrNothingExcept: void 0 === LF ? void 0 : FF.failed
            },
            ZF = await this.loadAndHandOver(FF.sources, FF.load, VF, yF, EF);
          if (!1 !== ZF || void 0 === LF || this.stopped()) return ZF;
          if (VF = GF, await new Promise((FF => {
              setTimeout(FF, LF)
            })), yF()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(FF, LF, yF, EF) {
        let VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const UF = this.core.terrainTextureNames();
        var ZF;
        if (0 === UF.length) return null === (ZF = VF.onTaken) || void 0 === ZF || ZF.call(VF, null, new Set), !0;
        let pF, HF;
        try {
          pF = await FF(), HF = await CF(UF, pF, LF.decode)
        } catch (eF) {
          return EF() ? null : (yF({
            name: null,
            url: null,
            error: eF
          }), !1)
        }
        if (EF() || this.stopped()) return null;
        for (const uF of HF.failures) yF(uF);
        const NF = VF.allOrNothingExcept;
        if (void 0 !== NF && HF.failures.some((FF => {
            let {
              name: LF
            } = FF;
            return null === LF || !NF.has(LF)
          })) || !0 === LF.wholeAtlas && HF.failures.some((FF => {
            let {
              name: LF
            } = FF;
            return null === LF || null !== uF(LF)
          }))) return !1;
        const {
          handOver: rF
        } = HF, AF = function(FF) {
          return FF.textures.reduce(((FF, LF) => FF + LF.byteLength), 0)
        }(rF) < this.keepBelow, JF = this.core.setTerrainTextures(rF.names, rF.textures, rF.sizes, AF ? void 0 : () => {
          !async function(FF, LF) {
            await LF;
            for (const {
                buffer: EF
              }
              of FF) {
              const FF = EF;
              var yF;
              if (!FF.detached) null === (yF = FF.transfer) || void 0 === yF || yF.call(FF, 0)
            }
          }(rF.textures, pF.heldUntil)
        });
        if (JF) {
          var GF;
          const FF = new Set(HF.failures.flatMap((FF => {
            let {
              name: LF
            } = FF;
            return null === LF ? [] : [LF]
          })));
          null === (GF = VF.onTaken) || void 0 === GF || GF.call(VF, AF ? rF : null, FF)
        }
        return JF
      }
    }
  },
  42002: (FF, LF, yF) => {
    function EF(FF) {
      return "fetch" === FF || "timeout" === FF || "integrity" === FF ? "download" : "browser"
    }
    yF.d(LF, {
      b: () => VF,
      f: () => uF,
      j: () => NF,
      k: () => pF,
      o: () => ZF,
      p: () => HF,
      r: () => EF,
      s: () => UF
    });
    const VF = "https://discord.gg/playbloxd";

    function UF(FF, LF) {
      return "download" === FF ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === FF || "noContext" === FF || "graphicsLost" === FF ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${FF}Title`,
        help: `wasmUnsupported:${FF}Help${LF?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: LF ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: LF ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === FF ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function ZF(FF, LF) {
      return {
        ...UF(FF, LF),
        help: LF ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${FF}StillHelp`
      }
    }

    function pF(FF) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${FF}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function uF(FF, LF) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: LF ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: FF.code
        },
        discordLink: LF,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function HF() {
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

    function NF(FF, LF, yF) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: yF ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: FF.reason
        },
        discordLink: null === FF.name,
        confirm: LF ? "general:reconnect" : FF.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  41865: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => uF,
      e: () => HF
    });
    var EF = yF(104),
      VF = yF(6838);
    const UF = "webgpuPipeline";

    function ZF(FF) {
      return FF.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let pF = null;

    function uF() {
      if (null === pF) try {
        FF = (0, EF.getBrowserName)(), LF = (0, EF.getBrowserVersion)(), yF = (0, EF.getOperatingSystem)(), VF = (0, EF.getOperatingSystemVersion)(), pF = `${FF.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===LF?"unknown":ZF(LF)}-${yF}${void 0===VF?"":`_${ZF(VF)}`}`
      } catch (UF) {
        console.warn("The user agent couldn't be read for its browser code", UF), pF = "unknown"
      }
      var FF, LF, yF, VF;
      return pF
    }

    function HF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const LF = `WGPU-${uF()}`,
        EF = (FF, EF) => {
          const {
            reason: ZF,
            message: pF
          } = EF, uF = String(pF);
          if ((0, VF.v)(ZF, uF)) return;
          const HF = {
            pipeline: null !== FF && void 0 !== FF ? FF : "",
            reason: String(ZF),
            browserMessage: uF
          };
          Promise.resolve().then((() => yF(41842))).then((FF => {
            let {
              reportCrash: yF
            } = FF;
            yF({
              kind: "coreError",
              code: LF,
              site: UF,
              fatal: !1,
              message: `${HF.pipeline} ${HF.reason}: ${HF.browserMessage}`,
              details: HF,
              error: EF
            })
          })).catch((FF => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", FF)
          }))
        },
        ZF = FF.createRenderPipelineAsync;
      FF.createRenderPipelineAsync = function(FF) {
        return ZF.call(this, FF).catch((LF => {
          throw EF(FF.label, LF), LF
        }))
      };
      const pF = FF.createComputePipelineAsync;
      FF.createComputePipelineAsync = function(FF) {
        return pF.call(this, FF).catch((LF => {
          throw EF(FF.label, LF), LF
        }))
      }
    }
  },
  10318: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => tF,
      f: () => XF,
      j: () => qF,
      m: () => RF
    });
    var EF = yF(5871);
    const VF = 8,
      UF = 3,
      ZF = 1,
      pF = 2,
      uF = 4,
      HF = 8,
      NF = 16,
      rF = 32,
      AF = 64,
      CF = 128,
      JF = 256,
      GF = 512,
      eF = 1024,
      bF = 2048,
      vF = 16384,
      QF = 32768,
      MF = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", EF.n, EF.k];

    function wF(FF) {
      if (!FF) return 0;
      const LF = MF.indexOf(FF);
      if (LF <= 0) throw new Error(`"${FF}" is not a shader pack hook function`);
      return LF
    }

    function aF(FF) {
      if (0 === FF) return null;
      const LF = MF[FF];
      if (void 0 === LF) throw new Error(`${FF} is not a shader pack hook function id`);
      return LF
    }

    function RF(FF) {
      const LF = EF.d.length;
      return {
        strict: FF >= LF,
        program: EF.d[FF % LF]
      }
    }

    function qF(FF) {
      return Number(FF.strict) * EF.d.length + EF.d.indexOf(FF.program)
    }

    function gF(FF) {
      return "" === FF ? [] : FF.split(" ")
    }

    function fF(FF) {
      if (null === FF) return 0;
      if (FF === EF.n) return JF;
      if (FF === EF.k) return GF;
      throw new Error(`"${FF}" is not what bloxdSky calls`)
    }

    function tF(FF) {
      const LF = {
        variantFlags: new Uint16Array(VF),
        hooks: new Uint8Array(VF * UF),
        moduleCodes: Array(VF).fill(""),
        reads: Array(2 * VF).fill("")
      };
      for (const yF of FF) {
        const FF = qF(yF.key),
          EF = (FF, LF) => null === yF.hooks.surface || yF.reads.fragment.includes(FF) ? 0 : LF;
        LF.variantFlags[FF] = (yF.sceneDepth ? ZF : 0) | (yF.movesVertices ? pF : 0) | (yF.sunShadow ? uF : 0) | (yF.airShadow ? HF : 0) | (yF.discards ? NF : 0) | EF("localPosition", rF) | EF("enchantSpeed", AF) | EF("enchantTier", CF) | fF(yF.sky) | (yF.noise ? eF : 0) | (yF.stars ? bF : 0) | (yF.texel ? vF : 0) | (yF.skyCells ? QF : 0), LF.hooks[FF * UF] = wF(yF.hooks.vertex), LF.hooks[FF * UF + 1] = wF(yF.hooks.surface), LF.hooks[FF * UF + 2] = wF(yF.hooks.light), LF.moduleCodes[FF] = yF.moduleCode, LF.reads[2 * FF] = yF.reads.vertex.join(" "), LF.reads[2 * FF + 1] = yF.reads.fragment.join(" ")
      }
      if (FF.some((FF => void 0 !== FF.retryModuleCode))) {
        const yF = Array(VF).fill("");
        for (const LF of FF) yF[qF(LF.key)] = LF.retryModuleCode ?? "";
        LF.moduleCodes.push(...yF)
      }
      return LF
    }

    function XF(FF) {
      const {
        hooks: LF,
        moduleCodes: yF,
        reads: rF
      } = FF;
      return Array.from(FF.variantFlags, ((FF, AF) => {
        const CF = AF * UF,
          MF = yF[VF + AF];
        return {
          key: RF(AF),
          hooks: {
            vertex: aF(LF[CF]),
            surface: aF(LF[CF + 1]),
            light: aF(LF[CF + 2])
          },
          moduleCode: yF[AF],
          sceneDepth: 0 !== (FF & ZF),
          sunShadow: 0 !== (FF & uF),
          airShadow: 0 !== (FF & HF),
          movesVertices: 0 !== (FF & pF),
          discards: 0 !== (FF & NF),
          sky: 0 !== (FF & JF) ? EF.n : 0 !== (FF & GF) ? EF.k : null,
          noise: 0 !== (FF & eF),
          stars: 0 !== (FF & bF),
          texel: 0 !== (FF & vF),
          skyCells: 0 !== (FF & QF),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(yF[AF]),
          reads: {
            vertex: gF(rF[2 * AF]),
            fragment: gF(rF[2 * AF + 1])
          },
          ...MF ? {
            retryModuleCode: MF
          } : {}
        }
      }))
    }
  },
  41952: (FF, LF, yF) => {
    yF.d(LF, {
      C: () => HF,
      F: () => pF,
      I: () => uF,
      L: () => ZF,
      P: () => QF,
      T: () => eF,
      U: () => bF,
      W: () => vF,
      c: () => VF,
      g: () => EF,
      j: () => GF,
      m: () => CF,
      p: () => MF,
      r: () => NF,
      v: () => rF,
      y: () => UF
    });
    const EF = 3,
      VF = 0,
      UF = 1,
      ZF = 2,
      pF = {
        uniform: 3,
        aC: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      uF = 10,
      HF = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      NF = {
        texture: 14,
        sampler: 15
      },
      rF = 256,
      AF = "BloxdPackInputs",
      CF = "bloxdPackInputs",
      JF = [{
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
      GF = 80;

    function eF() {
      const FF = JF.map((FF => {
          let {
            name: LF,
            type: yF
          } = FF;
          return `    ${LF}: ${yF},\n`
        })).join(""),
        LF = `@group(${EF})`,
        yF = NF;
      return `struct ${AF} {\n${FF}}\n${LF} @binding(${VF}) var<uniform> ${CF}: ${AF};\n${LF} @binding(${yF.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${LF} @binding(${yF.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function bF() {
      const FF = new Uint8Array(rF * rF * 4);
      for (let LF = 0; LF < FF.length; LF++) {
        let yF = LF ^ LF >>> 16;
        yF = Math.imul(yF, 2146121005), yF ^= yF >>> 15, yF = Math.imul(yF, 2221713035), FF[LF] = (yF ^ yF >>> 16) >>> 24
      }
      return FF
    }

    function vF(FF, LF) {
      const yF = new DataView(FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, GF),
        [EF, VF, UF, ZF, pF, uF] = JF;
      yF.setFloat32(EF.offset, LF.seconds, !0), yF.setUint32(VF.offset, LF.lit ? 1 : 0, !0);
      for (let HF = 0; HF < 3; HF++) yF.setInt32(UF.offset + 4 * HF, LF.renderOffset[HF], !0), yF.setFloat32(ZF.offset + 4 * HF, LF.sunDirection[HF], !0), yF.setFloat32(pF.offset + 4 * HF, LF.eyePosition[HF], !0), yF.setFloat32(uF.offset + 4 * HF, LF.shadowDirection[HF], !0)
    }

    function QF(FF) {
      const LF = new Uint32Array(Math.max(1, FF.length));
      return FF.forEach(((FF, yF) => {
        let {
          id: EF,
          rotation: VF
        } = FF;
        LF[yF] = 65535 & EF | (3 & VF) << 16
      })), LF
    }
    const MF = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  42007: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF,
      e: () => UF,
      i: () => uF,
      j: () => ZF,
      n: () => VF
    });
    const EF = /^alloc_failed (\d+) bytes$/;

    function VF(FF, LF) {
      return UF(FF, LF) ? `trap=alloc_failed ${LF} bytes` : `trap=${FF}`
    }

    function UF(FF, LF) {
      return "unreachable" === FF && LF > 0
    }

    function ZF(FF, LF, yF) {
      const EF = function(FF) {
        return FF instanceof WebAssembly.RuntimeError ? /unreachable/i.test(FF.message) ? "unreachable" : /out of bounds/i.test(FF.message) ? "out_of_bounds" : "runtime_error" : (FF instanceof RangeError || FF instanceof Error && "InternalError" === FF.name) && /call stack|recursion/i.test(FF.message) ? "stack_overflow" : "js_error"
      }(FF);
      if ("unreachable" !== EF) return {
        kind: EF,
        panic: null,
        refusedBytes: 0
      };
      const VF = LF(),
        UF = yF();
      return {
        kind: EF,
        panic: UF > 0 ? null : VF,
        refusedBytes: UF
      }
    }
    const pF = 300;

    function uF(FF) {
      return FF.replace(/\s*\n\s*/g, " / ").slice(0, pF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);