export const id = 203;
export const ids = [203];
export const modules = {
  12913: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      d: () => fI,
      e: () => KI,
      g: () => uI,
      h: () => yI,
      i: () => HI,
      k: () => TI
    });
    var AI = eI(896),
      XI = eI(6925);

    function aI(II) {
      return KI(II) === AI.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function KI(II) {
      return "object" === typeof II && null !== II ? II.code : void 0
    }
    const SI = new Set([AI.e.failedConnectionArgs.code, AI.e.failedConnectionArgs2.code, AI.e.failedConnectionArgs4.code, AI.e.failedConnectionArgs5.code]);

    function fI(II) {
      return "refused" === (null === II || void 0 === II ? void 0 : II.at) && SI.has(II.code)
    }
    let GI = 0;

    function uI() {
      return GI++, 1 === GI ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function yI(II) {
      var LI;
      return null !== (LI = Object.keys(XI.b).find((LI => XI.b[LI] === II))) && void 0 !== LI ? LI : null
    }

    function TI(II) {
      return "notWhitelisted" === II ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const HI = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  41767: (II, LI, eI) => {
    function AI(II) {
      return String(II).replace(/\d/g, (II => String.fromCharCode(97 + Number(II))))
    }
    eI.d(LI, {
      e: () => AI
    })
  },
  41810: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      f: () => KI
    });
    var AI = eI(41793);
    const XI = ["boot", "core_ready", "joined"];
    class aI {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = II, this.frames = LI, this.onOver = eI, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = II, this.step = eI, this.stepAtMs = II, LI || this.show(II), !0)
      }
      reach(II, LI) {
        !this.open || XI.indexOf(II) <= XI.indexOf(this.step) || (this.step = II, this.stepAtMs = LI, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(LI - this.visibleFromMs, 0), this.visibleFromMs = LI, this.gap.restart(LI)))
      }
      pageShown(II) {
        this.open && null === this.visibleFromMs && this.show(II)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(II, LI) {
        var eI, AI, XI, aI;
        const KI = this.startMs;
        if (null === KI || this.over) return null;
        const SI = null === this.visibleFromMs ? 0 : Math.max(LI - this.visibleFromMs, 0);
        if (this.visibleMs + SI < 2e3) return "hidden" !== II ? this.done() : null !== this.visibleFromMs && (this.hide(LI), this.hides++), null;
        const fI = null === this.visibleFromMs ? null : this.gap.seen(LI),
          GI = {
            end: II,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + SI,
            visibleMs: this.visibleMs + SI,
            waitedMs: Math.max(LI - KI, 0),
            stepWaitedMs: Math.max(LI - this.stepAtMs, 0),
            hides: this.hides,
            page: null === fI ? "" : this.gap.words(!1, LI),
            seenMs: null !== (eI = null === fI || void 0 === fI ? void 0 : fI.spanMs) && void 0 !== eI ? eI : 0,
            rafs: null !== (AI = null === fI || void 0 === fI ? void 0 : fI.rafs) && void 0 !== AI ? AI : 0,
            timers: null !== (XI = null === fI || void 0 === fI ? void 0 : fI.timers) && void 0 !== XI ? XI : 0,
            timerGapMs: null !== (aI = null === fI || void 0 === fI ? void 0 : fI.longestGapMs) && void 0 !== aI ? aI : 0
          };
        return this.done(), GI
      }
      show(II) {
        this.visibleFromMs = II, this.gap.restart(II), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(II) {
        if (null === this.visibleFromMs) return;
        const LI = Math.max(II - this.visibleFromMs, 0);
        this.visibleMs += LI, this.stepVisibleMs += LI, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function KI(II, LI) {
      const eI = [
        ["", `boot unshown, ${II.step}, ended ${II.end}`], ...LI.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...LI.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === LI.videoAd ? [] : [
          [", ", `ad:${LI.videoAd}`]
        ],
        [", ", `step visible ${(0,AI.o)(II.stepVisibleMs)}`],
        [", ", `visible ${(0,AI.o)(II.visibleMs)}`], ...II.page.split(" ").filter((II => "" !== II)).map(((II, LI) => [0 === LI ? ", " : " ", II])), [", ", `waited ${(0,AI.o)(II.waitedMs)}`], ...II.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, AI.k)(eI)
    }
  },
  41838: (II, LI, eI) => {
    eI.d(LI, {
      c: () => KI,
      e: () => GI,
      g: () => SI,
      j: () => aI
    });
    var AI = eI(896),
      XI = eI(3310);

    function aI(II) {
      const LI = II.endsWith(AI.n);
      return {
        text: (LI ? II.slice(0, -AI.n.length) : II) || null,
        dropsCache: LI
      }
    }
    const KI = "Either your internet isn't working or this is a bug.";

    function SI(II, LI) {
      const eI = GI(II);
      return null !== eI.name && "" === AI.e[eI.name].text && null !== LI ? LI : eI.reason
    }
    const fI = "You were removed from the game.";

    function GI(II) {
      var LI;
      let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const aI = null !== (LI = Object.keys(AI.e).find((LI => AI.e[LI].code === II))) && void 0 !== LI ? LI : null;
      if (null === aI) return {
        code: II,
        name: aI,
        reason: null !== eI && void 0 !== eI ? eI : `${KI}\nCode: ${II}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: SI,
        canReconnect: GI = !1
      } = AI.e[aI], uI = II === AI.e.outdatedVersion.code || II === AI.e.loadRecaptchaError.code;
      return {
        code: II,
        name: aI,
        reason: "" !== SI ? SI : null !== eI && void 0 !== eI ? eI : II === AI.e.gameOrPluginKick.code ? fI : `Code: ${II}`,
        canReconnect: GI,
        automaticallyReconnect: (0, XI.s)(II),
        requiresRefresh: uI
      }
    }
  },
  41772: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI,
      e: () => uI,
      i: () => KI,
      j: () => XI,
      n: () => SI,
      r: () => GI
    });
    class AI extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function XI(II) {
      return II instanceof RangeError && /call stack/i.test(II.message) || II instanceof Error && "InternalError" === II.name && /recursion/i.test(II.message)
    }
    const aI = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function KI(II) {
      var LI;
      return II instanceof WebAssembly.RuntimeError || II instanceof AI || XI(II) && aI.test(null !== (LI = II.stack) && void 0 !== LI ? LI : "")
    }

    function SI(II, LI) {
      if (KI(II)) throw II;
      console.error(LI, II)
    }

    function fI(II, LI, eI, XI, aI) {
      if (LI % XI !== 0 || LI + eI > II.byteLength) throw new AI(`${aI}: ${eI} bytes at ${LI}, ${XI}-aligned, outside ${II.byteLength} bytes of memory`)
    }

    function GI(II, LI, eI, AI, XI) {
      return 0 === eI ? null : (fI(LI, eI, AI * II.BYTES_PER_ELEMENT, II.BYTES_PER_ELEMENT, XI), new II(LI, eI, AI))
    }

    function uI(II, LI, eI, AI, XI) {
      return 0 === LI ? null : (fI(II, LI, eI, AI, XI), new DataView(II, LI, eI))
    }
  },
  41884: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI
    });
    const AI = {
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
  41754: (II, LI, eI) => {
    eI.d(LI, {
      b: () => vI,
      d: () => cI,
      h: () => TI,
      k: () => yI
    });
    const AI = 2e3,
      XI = "unavailable";
    let aI = () => Promise.resolve().then((() => eI(2342))),
      KI = null,
      SI = null,
      fI = GI();

    function GI() {
      let II = () => {};
      return {
        promise: new Promise((LI => {
          II = () => {
            LI(null)
          }
        })),
        resolve: II
      }
    }

    function uI() {
      if (null === KI) {
        const II = aI();
        KI = II, II.then((LI => {
          KI === II && (SI = LI)
        }), (() => {
          KI === II && (KI = null)
        }))
      }
      return KI
    }

    function yI() {
      uI().catch((() => {}))
    }

    function TI() {
      fI.resolve()
    }

    function HI(II, LI, eI, AI) {
      if (null === II) return {
        errorKind: LI,
        fingerprint: XI,
        dedupe: `${LI}|${AI}`
      };
      const {
        fingerprint: aI
      } = II.clientErrorKey(LI, eI, AI);
      return {
        errorKind: LI,
        fingerprint: aI,
        dedupe: aI
      }
    }

    function vI(II, LI, eI, AI) {
      return null === SI ? AI ? (yI(), HI(null, II, LI, eI)) : null : HI(SI, II, LI, eI)
    }
    async function cI(II, LI, eI) {
      let XI;
      const aI = new Promise((II => {
        XI = setTimeout((() => {
          II(null)
        }), AI)
      }));
      try {
        return HI(await Promise.race([uI(), aI, fI.promise]), II, LI, eI)
      } catch {
        return HI(null, II, LI, eI)
      } finally {
        clearTimeout(XI)
      }
    }
  },
  41746: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      BUILT_IN_ANIMATIONS_SITE: () => eL,
      CAMERA_DIRECTOR_SITE: () => fL,
      CORE_ERRORS_SITE: () => RI,
      EVENT_OVERFLOW_SITE: () => LL,
      FIRST_VIEW_SITE: () => aL,
      GraphicsLostError: () => ye,
      HIDDEN_KILL_RETRY_WORDS: () => fA,
      HIDDEN_RESTORE_FALLBACK_WORDS: () => SA,
      JOIN_SITE: () => tI,
      LEAVE_SITE: () => gI,
      MAIN_THREAD_SITE: () => KL,
      MODEL_FEED_SITE: () => PI,
      MODEL_POOL_SITE: () => bI,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => TL,
      NON_FATAL_REPORTS_PER_SESSION: () => ML,
      PIXEL_N_CHANGE_MEASUREMENT: () => be,
      PREVIEW_ANIMATIONS_SITE: () => IL,
      QUALITY_STEPS_SITE: () => GL,
      RENDER_RELOAD_SITE: () => oI,
      REQUEST_DEVICE_SITE: () => SL,
      TEXTURE_NAMES_SITE: () => kI,
      TEXTURE_PACK_FEED_SITE: () => AL,
      TEXTURE_PACK_SWAP_SITE: () => XL,
      TurnstilePageError: () => we,
      WASM_LOAD_SITE: () => qI,
      countRenderLost: () => TA,
      crashError: () => VL,
      crashReportsSettled: () => bL,
      deviceLossFields: () => Xe,
      deviceLossWords: () => KA,
      flushCrashReports: () => gL,
      joinFailureCode: () => me,
      loadRecoveryCode: () => Je,
      lokiTransport: () => cL,
      modelFailureCode: () => De,
      readTrap: () => Se,
      renderLoss: () => yA,
      renderReloadMessage: () => GA,
      reportBootUnshown: () => ge,
      reportCameraDirectorFault: () => LA,
      reportCoreErrors: () => Ie,
      reportCrash: () => EL,
      reportDataLoadFailure: () => hA,
      reportDisconnect: () => le,
      reportDroppedRequiredLimits: () => he,
      reportEventOverflow: () => ie,
      reportFirstViewNoTerrain: () => qe,
      reportFirstViewUnshown: () => te,
      reportGlOpenReload: () => pe,
      reportLightFault: () => xe,
      reportLoadRecovery: () => Be,
      reportLoadReload: () => de,
      reportMainStall: () => Pe,
      reportMemoryShed: () => re,
      reportModelFailure: () => Oe,
      reportModelPoolFailure: () => Me,
      reportModelsModuleRetry: () => Ne,
      reportNoBackendRetry: () => ve,
      reportPageJoinFailure: () => se,
      reportPixelNChange: () => ke,
      reportReconnectGaveUp: () => ne,
      reportRenderRecovery: () => RL,
      reportRenderReload: () => cA,
      reportReplayFault: () => IA,
      reportStaleBuildReload: () => zA,
      reportStoppedCore: () => Ge,
      reportTerrainTextureFailure: () => JA,
      reportTexturePackFeedLoadFailure: () => je,
      reportTexturePackKeptOut: () => Qe,
      reportUnstreamedCoreLoad: () => Ce,
      reportUnusedSeat: () => Fe,
      reportWorkerLost: () => Ve,
      reportWorkerStartTimeout: () => oe,
      reportWorldgenGaveUp: () => Ye,
      reportWorldgenLoadFailure: () => Ze,
      reportWorldgenWorkerLost: () => Ee,
      resetCrashReports: () => kL,
      setCrashAdPreload: () => UL,
      setCrashBackend: () => mL,
      setCrashCoreRecycles: () => sL,
      setCrashScreen: () => zL,
      setCrashTransport: () => hL,
      showCrash: () => fe,
      showJoinFailure: () => Ue,
      showUnsupported: () => Te,
      unknownSkyWords: () => oL,
      unsupportedCrashScreen: () => He,
      warmCrashCounts: () => YL
    });
    var AI = eI(733),
      XI = eI(139),
      aI = eI(887),
      KI = eI(1713),
      SI = eI(1576),
      fI = eI(1584),
      GI = eI(2355),
      uI = eI(936),
      yI = eI(6783),
      TI = eI(2352),
      HI = eI(6524),
      vI = eI(41754),
      cI = eI(7670),
      JI = eI(41760),
      BI = eI(41767),
      hI = eI(3310);
    var pI = eI(6705),
      zI = eI(813),
      dI = eI(784),
      CI = eI(3319),
      wI = eI(9409),
      mI = eI(1097),
      UI = eI(41769),
      sI = eI(41793),
      WI = eI(41810),
      FI = eI(41814),
      lI = eI(41820),
      nI = eI(41829),
      DI = eI(41729),
      OI = eI(3261),
      MI = eI(3263),
      NI = eI(41857),
      ZI = eI(41802),
      jI = eI(41881),
      QI = eI(41893),
      iI = eI(6072),
      VI = eI(41899),
      EI = eI(41666),
      xI = eI(41447),
      YI = eI(41908);
    const rI = "[bloxd-wasm-client]",
      RI = "coreErrors",
      qI = "wasmLoad",
      tI = "join",
      gI = "leave",
      PI = "modelFeed",
      bI = "modelWorkerPool",
      kI = "textureNames",
      oI = "renderReload",
      IL = "previewAnimations",
      LL = "eventOverflow",
      eL = "builtInAnimations",
      AL = "texturePackFeed",
      XL = "texturePackSwap",
      aL = "firstView",
      KL = "mainThread",
      SL = "requestDevice",
      fL = "cameraDirector",
      GL = "qualitySteps",
      uL = 300,
      yL = 64,
      TL = 8;
    let HL = 0;
    const vL = new Set,
      cL = (II, LI) => {
        const eI = WL[II.kind],
          AI = {
            backend: dL,
            adPreload: CL,
            coreRecycles: wL
          };
        if (null === eI) return void JL(II, LI, AI, null);
        const XI = (0, vI.b)(eI, II.message, II.code, II.fatal);
        null === XI ? tL("Loki", (async () => {
          JL(II, LI, AI, await (0, vI.d)(eI, II.message, II.code))
        })) : JL(II, LI, AI, XI)
      };

    function JL(II, LI, eI, AI) {
      let {
        backend: XI,
        adPreload: aI,
        coreRecycles: KI
      } = eI;
      const {
        kind: SI,
        code: GI,
        site: uI,
        fatal: yI,
        details: HI
      } = II;
      if (!yI)
        if (null === AI || (0, TI.b)(AI.errorKind) || vL.has(AI.dedupe)) {
          if (HL >= TL) return;
          HL++
        } else vL.add(AI.dedupe);
      const vI = {
        ...HI,
        kind: SI,
        code: GI,
        site: uI,
        fatal: String(yI),
        backend: XI
      };
      aI && (vI.adPreload = "true"), KI > 0 && (vI.coreRecycles = String(KI)), null !== AI && (vI.errorKind = AI.errorKind, vI.fingerprint = AI.fingerprint), LI instanceof Error && "string" === typeof LI.stack && (vI.causeStack = LI.stack.slice(0, 2e3)), (0, fI.Qp)(VL(II, LI), vI)
    }
    let BL = cL;

    function hL(II) {
      const LI = BL;
      return BL = II, LI
    }
    let pL = () => {};

    function zL(II) {
      const LI = pL;
      return pL = II, LI
    }
    let dL = "unpicked",
      CL = !1,
      wL = 0;

    function mL(II) {
      dL = II
    }

    function UL(II) {
      CL = II
    }

    function sL(II) {
      wL = II
    }
    const WL = {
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
      FL = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      lL = new Set(["unstreamedLoad"]),
      nL = new Set(["linkCensus", "linksReadAfterView", "pixelNChange"]);

    function DL(II) {
      return nL.has(II) || lL.has(II)
    }
    let OL = !1;
    const ML = 20,
      NL = new Map;
    let ZL = 0,
      jL = 0;
    const QL = new Set,
      iL = new Set;

    function VL(II, LI) {
      const eI = Object.assign(new Error(`${II.code}: ${II.message}`), {
        name: "WasmClientCrash",
        cause: null !== LI && void 0 !== LI ? LI : void 0
      });
      return LI instanceof Error && LI.stack && (eI.stack = LI.stack), eI
    }

    function EL(II) {
      var LI, AI;
      const {
        kind: XI,
        code: aI,
        site: KI,
        fatal: SI,
        message: fI,
        error: uI
      } = II, yI = !1 !== II.toTransport && !lL.has(XI), TI = !SI && yI && !nL.has(XI), HI = {
        kind: XI,
        code: aI,
        site: KI,
        fatal: SI,
        message: fI,
        details: null !== (LI = II.details) && void 0 !== LI ? LI : {}
      };
      void 0 !== II.countContext && (HI.countContext = II.countContext);
      const vI = `${aI}@${KI}${void 0===II.instance?"":`#${II.instance}`}${SI?"!":""}`,
        cI = (null !== (AI = NL.get(vI)) && void 0 !== AI ? AI : 0) + 1;
      if (NL.set(vI, cI), 1 === cI && (DL(XI) || qL((() => {
          const LI = II.countAs;
          void 0 === LI || QL.has(LI.errorKind) ? (0, GI.i)(XI, aI, fI) : (0, GI.h)(LI.errorKind, LI.code, `${LI.error.name}: ${LI.error.message}`)
        }))), void 0 !== II.countAs && 1 === cI && rL(II.countAs), cI > 1 ? 0 === (cI & cI - 1) && qL((() => {
          console.warn(`${rI} ${aI} at ${KI} reported ${cI} times`)
        })) : TI && ZL >= ML ? qL((() => {
          console.warn(`${rI} ${XI} ${aI} at ${KI}: ${fI} (not sent: the session's ${ML} went)`, HI.details, null !== uI && void 0 !== uI ? uI : "")
        })) : (TI && ZL++, function(II, LI, AI, XI) {
          var aI, KI;
          const {
            kind: SI,
            code: fI,
            site: uI,
            fatal: yI,
            message: TI,
            details: HI
          } = II;
          qL((() => {
            (yI ? console.error : console.warn)(`${rI} ${SI} ${fI} at ${uI}: ${TI}`, HI, null !== LI && void 0 !== LI ? LI : "")
          }));
          const vI = FL[SI],
            cI = null !== (aI = null !== (KI = WL[SI]) && void 0 !== KI ? KI : vI) && void 0 !== aI ? aI : null;
          XI || null === cI || xL((async () => {
            const {
              reportCappedWasmFailure: LI,
              reportUncappedWasmFailure: AI,
              reportWasmFailure: XI
            } = await eI.e(301).then((() => eI(41434))), aI = nL.has(SI) ? AI : void 0 === vI ? XI : LI, KI = function(II) {
              let {
                kind: LI,
                site: eI,
                fatal: AI,
                details: XI,
                countContext: aI
              } = II;
              if ("crash" !== LI) return aI;
              return {
                ...XI,
                site: eI,
                fatal: String(AI)
              }
            }(II), uI = () => {
              void 0 === KI ? aI(cI, TI, fI) : aI(cI, TI, fI, KI)
            };
            DL(SI) ? (0, GI.d)(uI) : uI()
          }));
          AI && qL((() => {
            BL(II, LI)
          }))
        }(HI, uI, yI, void 0 !== II.countAs)), SI) {
        var JI;
        const LI = null !== (JI = II.screen) && void 0 !== JI ? JI : {
          text: (0, QI.e)(HI, !0),
          reload: !0,
          stillBlocked: null
        };
        qL((() => {
          pL(LI)
        }))
      }
      return HI
    }

    function xL(II) {
      tL("counts", (async () => {
        const {
          peekVisitSessionId: LI
        } = await Promise.resolve().then((() => eI(1187)));
        null !== LI() && (await II(), OL = !0)
      }))
    }

    function YL() {
      Promise.all([Promise.resolve().then((() => eI(1187))), eI.e(301).then((() => eI(41434)))]).catch((II => {
        console.warn(`${rI} the counts' modules didn't load ahead`, II)
      }))
    }

    function rL(II) {
      QL.has(II.errorKind) || (QL.add(II.errorKind), xL((async () => {
        const {
          reportClientError: LI
        } = await Promise.resolve().then((() => eI(2337)));
        LI(II.errorKind, II.error, II.code, !0, void 0, II.fields)
      })))
    }

    function RL(II, LI) {
      tL("render_lost", (async () => {
        const [{
          reportClientError: AI
        }, {
          CAPPED_COUNTS_VISIT_CAP: XI
        }] = await Promise.all([Promise.resolve().then((() => eI(2337))), eI.e(301).then((() => eI(41434)))]);
        AI("render_lost", LI, II, !0, XI)
      }))
    }

    function qL(II) {
      try {
        II()
      } catch (LI) {
        try {
          console.warn(`${rI} could not send a report`, LI)
        } catch {}
      }
    }

    function tL(II, LI) {
      try {
        const eI = LI().catch((LI => {
          console.warn(`${rI} could not send the report to ${II}`, LI)
        })).finally((() => {
          iL.delete(eI)
        }));
        iL.add(eI)
      } catch (eI) {
        console.warn(`${rI} could not send the report to ${II}`, eI)
      }
    }
    async function gL(II) {
      let LI;
      (0, vI.h)();
      const eI = new Promise((eI => {
        LI = setTimeout(eI, II)
      }));
      await Promise.race([PL(), eI]), clearTimeout(LI)
    }
    async function PL() {
      if (await Promise.allSettled([...iL]), OL) try {
        const {
          flushClientAnalyticsEvents: II
        } = await Promise.resolve().then((() => eI(1897)));
        await II()
      } catch (II) {
        console.warn(`${rI} could not send the counts`, II)
      }
    }
    async function bL() {
      for (; iL.size > 0;) await Promise.allSettled([...iL])
    }

    function kL() {
      NL.clear(), ZL = 0, OL = !1, HL = 0, vL.clear(), jL = 0, QL.clear(), (0, JI.Q)()
    }

    function oL(II) {
      const LI = "object" === typeof II && null !== II ? II.type : II;
      return "string" !== typeof LI ? "sky not named" : `sky ${JSON.stringify(Array.from(LI).slice(0,yL).join(""))}`
    }

    function Ie(II, LI, eI, AI, XI, aI) {
      jL += LI;
      for (const {
          code: uI,
          detail: TI
        }
        of II) {
        var KI, fI, GI;
        const II = (0, cI.$d)(uI),
          LI = (0, JI.s)(uI, TI),
          HI = LI || (0, JI.n)(uI, TI),
          vI = (0, JI.F)(uI, TI),
          hI = LI ? "CORE-RenderPreviewLinkPending" : HI ? "CORE-RenderLinkPending" : null !== vI ? (0, JI.B)(vI) : `CORE-${II}`,
          pI = (0, JI.i)(uI, TI),
          zI = null === AI || void 0 === AI ? void 0 : AI(uI, TI),
          CI = void 0 !== (null === pI || void 0 === pI ? void 0 : pI.gpuDetails),
          wI = CI ? null === (KI = (0, dI.A)()) || void 0 === KI ? void 0 : KI.renderer : void 0,
          mI = CI ? ` ${(0,JI.K)()}` : "",
          UI = Array.from([wI && `gpu ${(0,BI.e)(wI)}`, zI].filter(Boolean).join("; ")).slice(0, uL).join(""),
          sI = `core error ${II}${null!==(fI=null===pI||void 0===pI?void 0:pI.words)&&void 0!==fI?fI:""}${mI}${UI?`: ${UI}`:""}`,
          WI = uI === cI.W.RenderDeviceLost ? aI : void 0,
          FI = {
            errorCode: String(uI),
            detail: String(TI),
            droppedBefore: String(jL),
            wasmBuild: eI.wasm,
            clientVersion: eI.client,
            ...null === pI || void 0 === pI ? void 0 : pI.gpuDetails,
            ...Xe(uI, TI),
            ...WI
          };
        if ((0, JI.x)(uI, TI) && (0, yI.l)(), (0, JI.u)(uI, TI)) {
          const II = (0, JI.U)(uI, TI, JI.e);
          null !== II && (0, yI.d)(II);
          const LI = (0, JI.U)(uI, TI, JI.h);
          null !== LI && (0, yI.h)(LI), qL((() => {
            console.info(`${rI} coreError ${hI}: ${sI} (not sent: a session's underwater twins note, no failure)`, FI);
            const II = (0, JI.Y)(uI, TI);
            null !== II && (0, SI.O)({
              path: II,
              atMs: performance.now()
            })
          }))
        } else null !== pI && (0, JI.N)(pI) ? qL((() => {
          console.warn(`${rI} coreError ${hI}: ${sI} (not sent: the session's render warnings of its kind went)`, FI)
        })) : Ae(uI) ? qL((() => {
          console.warn(`${rI} coreError ${hI}: ${sI} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, FI)
        })) : EL({
          kind: HI || "recovered" === vI ? "recovered" : Ke(uI, TI),
          code: hI,
          site: RI,
          fatal: !1,
          message: sI,
          details: FI,
          instance: null !== (GI = null === pI || void 0 === pI ? void 0 : pI.instance) && void 0 !== GI ? GI : ae(uI, TI, XI),
          countContext: null !== pI && void 0 !== pI && pI.countContext ? Le(pI.countContext, zI) : WI && ee({
            ...WI
          })
        })
      }
    }

    function Le(II, LI) {
      const eI = {
          ...II
        },
        AI = "link_read" === II.twinsCall ? (0, JI.R)(LI) : null;
      return null !== AI && (eI.twinsProgram = AI), ee(eI)
    }

    function ee(II) {
      const LI = (0, uI.i)();
      return null !== LI && (II.gpuFamily = LI), II
    }

    function Ae(II) {
      if (II !== cI.W.AudioUnknownSound && II !== cI.W.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: LI,
        lobbyName: eI
      } = (0, KI.d)();
      return null !== LI && (!!(0, AI.l)(LI) || II === cI.W.AudioUnknownSound && (0, XI.i)(LI, eI))
    }

    function Xe(II, LI) {
      if (II !== cI.W.RenderDeviceLost) return;
      const eI = LI >>> cI.bb.LINKS_IN_FLIGHT_SHIFT & cI.bb.LINKS_IN_FLIGHT_MAX,
        AI = LI >>> cI.bb.OLDEST_LINK_SHIFT & cI.bb.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(eI),
        oldestLinkMs: String(AI * cI.bb.OLDEST_LINK_UNIT_MS)
      }
    }

    function ae(II, LI, eI) {
      if (II === cI.W.RenderDeviceLost) return null !== eI && void 0 !== eI ? eI : 0 !== (LI & cI.bb.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function Ke(II, LI) {
      return II === cI.W.JobsHeapGaveUp ? "meshHeap" : (0, JI.p)(II, LI) ? "linksReadAfterView" : (0, JI.j)(II, LI) ? "linkCensus" : "coreError"
    }

    function Se(II) {
      return (0, VI.p)(II instanceof EI.d ? II.trap : II, OI.v, OI.T)
    }

    function fe(II, LI, eI) {
      return ue(II, LI, eI, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function Ge(II, LI, eI) {
      return ue(II, LI, eI, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function ue(II, LI, eI, AI, XI) {
      let {
        memoryDetails: aI = {},
        memoryStep: KI
      } = AI;
      const {
        code: SI,
        details: fI,
        message: GI
      } = (0, UI.P)(II, LI), uI = [];
      Object.assign(fI, (0, xI.b)(II.error)), null !== eI && (fI.trapKind = eI.kind, null !== eI.panic && (fI.panic = (0, VI.l)(eI.panic)), eI.refusedBytes > 0 && (fI.refusedAllocation = String(eI.refusedBytes)), uI.push((0, VI.q)(eI.kind, eI.refusedBytes))), void 0 !== KI && uI.push(`memory=${KI}`);
      const yI = II.error instanceof ye;
      return EL({
        kind: "crash",
        code: SI,
        site: II.site,
        fatal: XI,
        message: [...uI, GI].join("; "),
        details: {
          ...fI,
          ...aI,
          ...void 0 === KI ? {} : {
            memoryStep: KI
          }
        },
        error: II.error,
        screen: yI ? He("graphicsLost") : void 0 !== KI ? He("memory") : void 0
      })
    }
    class ye extends Error {}

    function Te(II, LI, eI) {
      return EL({
        kind: "unsupported",
        code: LI,
        site: qI,
        fatal: !0,
        message: eI,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: II,
          status: LI
        },
        screen: He(II)
      })
    }

    function He(II) {
      const LI = (0, aI.v)(zI.siteUsed),
        eI = (0, QI.u)(II, LI),
        AI = "noContext" === II || "graphicsLost" === II ? (0, QI.o)(II, LI) : null;
      return {
        text: eI,
        reload: "general:tryAgain" === eI.confirm,
        stillBlocked: AI
      }
    }

    function ve(II, LI, eI) {
      return EL({
        kind: "recovered",
        code: "reprobed" === II ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: qI,
        fatal: !1,
        message: eI,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: LI,
          step: II
        }
      })
    }
    const ce = 9;

    function Je(II) {
      const LI = "recovered" === II.outcome ? "recovered" : "gave_up",
        eI = "load" === II.step ? `wasm_load_${LI}${II.oom?"_oom":""}` : `no_context_${LI}`;
      return "recovered" === II.outcome ? `${eI}_t${Math.min(II.tries,ce)}` : "load" === II.step ? `${eI}_${II.stage}` : eI
    }

    function Be(II) {
      const {
        step: LI,
        outcome: eI,
        tries: AI,
        detail: XI,
        details: aI = {}
      } = II, KI = "load" === II.step ? {
        stage: II.stage,
        ...II.oom ? {
          oom: "true"
        } : {}
      } : {};
      return EL({
        kind: "recovered",
        code: Je(II),
        site: qI,
        fatal: !1,
        message: XI,
        details: {
          ...aI,
          step: LI,
          outcome: eI,
          tries: String(AI),
          ...KI
        }
      })
    }

    function he(II) {
      return EL({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: SL,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: II.join(",")
        }
      })
    }

    function pe(II) {
      return EL({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: qI,
        fatal: !1,
        message: II
      })
    }
    const ze = "reload=wasm";

    function de(II, LI, eI) {
      return EL({
        kind: "unsupported",
        code: LI,
        site: qI,
        fatal: !1,
        message: [ze, eI].join("; "),
        details: {
          cause: II,
          status: LI,
          fallback: "wasmReload"
        }
      })
    }

    function Ce() {
      const {
        code: II,
        message: LI
      } = iI.d;
      return EL({
        kind: "unstreamedLoad",
        code: II,
        site: qI,
        fatal: !1,
        message: LI
      })
    }
    class we extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function me(II) {
      return II instanceof lI.n ? 0 === II.code ? "JOIN-matchmake" : `JOIN-${II.code}` : II instanceof lI.d ? 0 === II.code ? `JOIN-${II.stage}` : `JOIN-${II.stage}-${II.code}` : II instanceof FI.e ? "JOIN-gameCode" : II instanceof we ? "JOIN-turnstilePage" : II instanceof lI.z ? "JOIN-trafficCheck" : II instanceof wI.i ? "JOIN-timeout" : "JOIN-network"
    }

    function Ue(II, LI) {
      const eI = (0, xI.f)(II),
        AI = {
          wasmBuild: LI.wasm,
          clientVersion: LI.client
        },
        XI = II instanceof we ? {
          text: (0, QI.q)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        aI = (0, nI.d)(II),
        KI = "expected" !== aI;
      return EL({
        kind: "join",
        code: me(II),
        site: tI,
        fatal: !0,
        message: eI,
        details: AI,
        error: II,
        screen: XI,
        toTransport: KI,
        instance: aI
      })
    }

    function se(II, LI, eI) {
      var AI;
      const XI = (0, nI.d)(II),
        aI = {
          cause: (II instanceof lI.d || II instanceof lI.n) && null !== (AI = II.serverText) && void 0 !== AI ? AI : "",
          sinceJoinStart: (0, CI.c)(eI.sinceJoinStartMs),
          game: eI.game,
          ...(0, CI.h)(),
          wasmBuild: LI.wasm,
          clientVersion: LI.client
        };
      return EL({
        kind: "pageJoin",
        code: me(II),
        site: tI,
        fatal: !1,
        message: (0, xI.f)(II),
        details: aI,
        error: II,
        toTransport: "unrecognised" === XI,
        instance: XI
      })
    }
    const We = {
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

    function Fe(II, LI) {
      let {
        unused: eI,
        answered: AI,
        hN: XI
      } = II;
      const {
        code: aI,
        message: KI
      } = We[eI], SI = {
        unused: eI,
        answered: String(AI),
        hN: String(XI),
        wasmBuild: LI.wasm,
        clientVersion: LI.client
      };
      return EL({
        kind: "seat",
        code: aI,
        site: tI,
        fatal: !1,
        message: KI,
        details: SI
      })
    }

    function le(II, LI, eI) {
      var AI;
      let XI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (AI = II.name) && void 0 !== AI ? AI : String(II.code);
      const aI = {
          closeCode: String(II.code),
          recognised: String(null !== II.name),
          closeReason: eI.closeReason,
          sinceJoined: (0, CI.c)(eI.sinceJoinedMs),
          game: eI.game,
          ...(0, CI.h)(),
          wasmBuild: LI.wasm,
          clientVersion: LI.client
        },
        KI = null === II.name && !(0, CI.g)(II.code);
      return EL({
        kind: "disconnect",
        code: XI,
        site: gI,
        fatal: !1,
        message: "Left room",
        details: aI,
        toTransport: KI
      })
    }

    function ne(II, LI) {
      const eI = {
        ...(0, hI.x)(II),
        wasmBuild: LI.wasm,
        clientVersion: LI.client
      };
      return EL({
        kind: "disconnect",
        code: `reconnect-${(0,hI.w)(II)}`,
        site: tI,
        fatal: !1,
        message: "Reconnect failed",
        details: eI
      })
    }

    function De(II) {
      return II.error instanceof MI.f ? `MODEL-${II.error.status}` : II.error instanceof NI.m ? "MODEL-ring" : "MODEL-network"
    }

    function Oe(II, LI) {
      const eI = De(II),
        AI = `model file ${II.file} ${II.startup?"(startup) ":""}could not load`,
        XI = {
          file: String(II.file),
          url: II.url,
          wasmBuild: LI.wasm,
          clientVersion: LI.client
        };
      return EL({
        kind: II.startup ? "model" : "modelLate",
        code: eI,
        site: PI,
        fatal: II.startup,
        message: AI,
        details: XI,
        error: II.error
      })
    }

    function Me(II, LI) {
      const eI = {
        wasmBuild: LI.wasm,
        clientVersion: LI.client
      };
      return EL({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: bI,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: eI,
        error: II
      })
    }

    function Ne(II, LI, eI) {
      const AI = {
        delayMs: String(LI),
        wasmBuild: eI.wasm,
        clientVersion: eI.client
      };
      II instanceof MI.f && (AI.status = String(II.status));
      return EL({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: bI,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: AI,
        error: II
      })
    }

    function Ze(II, LI) {
      const eI = {
        wasmBuild: LI.wasm,
        clientVersion: LI.client
      };
      return EL({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: UI.L,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: eI,
        error: II
      })
    }

    function je(II, LI) {
      const eI = {
        wasmBuild: LI.wasm,
        clientVersion: LI.client
      };
      return EL({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: AL,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: eI,
        error: II
      })
    }

    function Qe(II, LI, eI, AI) {
      const XI = {
        wasmBuild: AI.wasm,
        clientVersion: AI.client
      };
      return EL({
        kind: "texturePackKeptOut",
        code: (0, HI.h)("wasm", II, LI),
        site: XL,
        fatal: !1,
        message: LI.detail,
        details: XI,
        error: eI
      })
    }

    function ie(II, LI) {
      const {
        frames: eI,
        acks: AI,
        mask: XI,
        outcome: aI
      } = II, KI = {
        frames: String(eI),
        acks: String(AI),
        mask: String(XI),
        outcome: null !== aI && void 0 !== aI ? aI : "resynced",
        wasmBuild: LI.wasm,
        clientVersion: LI.client
      };
      return EL({
        kind: "recovered",
        code: "rejoined" === aI ? "CORE-eventOverflowRejoin" : "failed" === aI ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: LL,
        fatal: !1,
        message: `the event buffer refused records in ${eI} frames`,
        details: KI
      })
    }

    function Ve(II, LI, eI) {
      return EL({
        kind: "recovered",
        code: "CORE-workerLost",
        site: II,
        fatal: !1,
        message: `a ${II} worker was lost`,
        details: {
          reason: LI,
          wasmBuild: eI.wasm,
          clientVersion: eI.client
        }
      })
    }

    function Ee(II, LI, eI, AI) {
      const XI = {
          reason: II,
          pageBuild: AI.build,
          pageAgeMin: String(Math.floor(AI.ageMs / 6e4)),
          wasmBuild: eI.wasm,
          clientVersion: eI.client
        },
        aI = LI ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return EL({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: UI.L,
        fatal: !1,
        message: aI,
        details: XI
      })
    }

    function xe(II, LI, eI) {
      const AI = {
        wasmBuild: eI.wasm,
        clientVersion: eI.client
      };
      return EL({
        kind: "recovered",
        code: II,
        site: UI.s,
        fatal: !1,
        message: LI,
        details: AI
      })
    }

    function Ye(II, LI) {
      const eI = {
        lastReason: II,
        wasmBuild: LI.wasm,
        clientVersion: LI.client
      };
      return EL({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: UI.L,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: eI
      })
    }

    function re(II, LI, eI) {
      return EL({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: UI.r,
        fatal: !1,
        message: `${(0,DI.x)(II)}: the session shed load`,
        details: {
          cause: II,
          ...LI,
          wasmBuild: eI.wasm,
          clientVersion: eI.client
        }
      })
    }

    function Re(II, LI, eI, AI) {
      var XI, aI;
      return {
        game: II,
        cause: LI,
        census: null === eI ? "none" : JSON.stringify(eI),
        gpu: null !== (XI = null === (aI = (0, dI.A)()) || void 0 === aI ? void 0 : aI.renderer) && void 0 !== XI ? XI : "",
        browser: (0, JI.K)(),
        wasmBuild: AI.wasm,
        clientVersion: AI.client
      }
    }

    function qe(II, LI, eI, AI) {
      const XI = (0, JI.M)(),
        aI = {
          ...Re(II, LI, eI, AI),
          renderWarned: String(XI)
        },
        KI = `first view drew no whole terrain in ${ZI.f/1e3} s, ${LI}${XI?", render warned":""}`;
      return EL({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: aL,
        fatal: !1,
        message: KI,
        details: aI
      })
    }

    function te(II, LI, eI, AI, XI) {
      const aI = {
          ...Re(II, eI.cause, AI, XI),
          waitedMs: String(Math.round(LI.waitedMs)),
          visibleMs: String(Math.round(LI.visibleMs)),
          drawnMs: String(Math.round(LI.drawnMs)),
          frames: String(LI.frames),
          renderPending: String(eI.renderPending),
          viewWait: null === eI.wait ? "none" : eI.wait.slice(0, 6).join(",")
        },
        KI = (0, sI.n)(LI, eI);
      return EL({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: aL,
        fatal: !1,
        message: KI,
        details: aI
      })
    }

    function ge(II, LI, eI, AI) {
      var XI, aI;
      const KI = {
          game: II,
          step: LI.step,
          end: LI.end,
          matchmaking: String(eI.matchmaking),
          pack: String(eI.pack),
          videoAd: eI.videoAd,
          stepVisibleMs: String(Math.round(LI.stepVisibleMs)),
          visibleMs: String(Math.round(LI.visibleMs)),
          stepWaitedMs: String(Math.round(LI.stepWaitedMs)),
          waitedMs: String(Math.round(LI.waitedMs)),
          hides: String(LI.hides),
          seenMs: String(Math.round(LI.seenMs)),
          rafs: String(LI.rafs),
          timers: String(LI.timers),
          timerGapMs: String(Math.round(LI.timerGapMs)),
          gpu: null !== (XI = null === (aI = (0, dI.A)()) || void 0 === aI ? void 0 : aI.renderer) && void 0 !== XI ? XI : "",
          browser: (0, JI.K)(),
          wasmBuild: AI.wasm,
          clientVersion: AI.client
        },
        SI = (0, WI.f)(LI, eI);
      return EL({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: aL,
        fatal: !1,
        message: SI,
        details: KI
      })
    }

    function Pe(II, LI, eI, AI, XI) {
      const aI = function() {
          var II;
          return null !== (II = (0, uI.B)()) && void 0 !== II ? II : "unknown"
        }(),
        KI = function(II, LI, eI, AI, XI) {
          const aI = null === LI ? "untimed" : `${Math.round(LI)} ms`;
          return `frames stalled, ${eI}, gpu ${(0,BI.e)(XI)}, blocking ${aI}, drawn ${Math.round(II)} ms apart, timers ${AI.timers}, timer gap ${Math.round(AI.longestGapMs)} ms`
        }(II, LI, eI, AI, aI),
        SI = {
          gpuModel: aI,
          wasmBuild: XI.wasm,
          clientVersion: XI.client
        };
      return EL({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: KL,
        fatal: !1,
        message: KI,
        details: SI
      })
    }
    const be = "pixel_n_change";

    function ke(II, LI, eI, AI) {
      const XI = "CORE-pixelNChange";
      (0, fI.logClientMeasurement)(be, AI, {
        ...eI,
        code: XI,
        message: LI
      });
      const aI = {
        ...eI,
        ...Object.fromEntries(Object.entries(AI).map((II => {
          let [LI, eI] = II;
          return [LI, String(eI)]
        })))
      };
      return EL({
        kind: "pixelNChange",
        code: XI,
        site: GL,
        fatal: !1,
        message: LI,
        details: aI,
        instance: II,
        toTransport: !1
      })
    }

    function oe(II, LI, eI) {
      return EL({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: II,
        fatal: !1,
        message: `a ${II} worker did not start`,
        details: {
          waitedMs: String(Math.round(LI)),
          wasmBuild: eI.wasm,
          clientVersion: eI.client
        }
      })
    }

    function IA(II, LI, eI) {
      return EL({
        kind: "recovered",
        code: "CORE-replayFault",
        site: II,
        fatal: !1,
        message: `the replay's ${II} failed`,
        details: {
          wasmBuild: eI.wasm,
          clientVersion: eI.client
        },
        error: LI
      })
    }

    function LA(II, LI) {
      const eI = {
          wasmBuild: LI.wasm,
          clientVersion: LI.client
        },
        AI = II instanceof Error ? II.message : String(II);
      return EL({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: fL,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: eI,
        instance: AI,
        error: II
      })
    }
    const eA = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function AA(II) {
      if (0 === II) return "none";
      const LI = [60, 600, 3600].find((LI => II < LI));
      return void 0 === LI ? "ge3600" : `lt${LI}`
    }

    function XA(II, LI) {
      return null === II ? "unbound" : (0, pI.f)(LI - II)
    }
    const aA = ["first", "second", "third"];

    function KA(II, LI) {
      var eI;
      let AI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        XI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [arguments.length > 4 && void 0 !== arguments[4] && arguments[4] ? "light" : "", XI > 0 ? `hidden restore ${null!==(eI=aA[XI-1])&&void 0!==eI?eI:(0,BI.e)(String(XI))}` : "", 0 !== (II & cI.bb.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (II & cI.bb.LINKS_RUNNING) ? "links running" : "", `frames ${(0,BI.e)(AA(II&cI.bb.FRAMES))}`, `up ${(0,BI.e)(XA(LI,AI))}`].filter(Boolean).join(", ")
    }
    const SA = ", hidden restore fell back: ",
      fA = ", reloading on webgpu after a hidden gpu process kill";

    function GA(II, LI, eI) {
      const AI = "lost" === LI && void 0 !== eI ? ` (${eI})` : "";
      return `the ${II} ${eA[LI]}${AI}`
    }
    const uA = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function yA(II, LI, eI, AI) {
      var XI;
      let {
        restoreLost: aI = !1,
        adapterRemembered: KI = !1,
        hiddenKillRetry: SI = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, fI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const GI = null === eI || void 0 === eI ? void 0 : eI.message,
        uI = "pipeline_failed" === LI ? LI : eI instanceof mI.d ? "timeout" : (0, pI.k)("frames_refused" === LI, "string" === typeof GI ? GI : "", "destroyed" === vA(eI)),
        yI = null === AI.boundAtMs ? "unbound" : `up${(0,pI.c)(fI-AI.boundAtMs)}`,
        TI = null === AI.adapter ? "no adapter" : (0, pI.i)(AI.adapter),
        HI = `${!0===AI.indirectHangs?" ih":""}${!0===AI.restoresSkipped?" nr":""}${aI?" rl":""}${KI?" ar":""}${SI?" hk":""}`,
        vI = `${uI} ${(0,mI.e)()?"hidden":"visible"} ${yI}${HI} ${TI}`;
      if ("webgpu" !== II || "lost" !== LI && "frames_refused" !== LI) return {
        detail: vI,
        count: void 0
      };
      return {
        detail: vI,
        count: {
          errorKind: "render_lost",
          error: new Error(vI),
          code: (0, pI.u)(uI, null !== (XI = AI.boundAtMs) && void 0 !== XI ? XI : fI, fI).code,
          fields: {
            renderBackend: YI.b.webgpu
          }
        }
      }
    }

    function TA(II, LI, eI) {
      const {
        count: AI
      } = yA("webgpu", II, LI, eI);
      void 0 !== AI && rL(AI)
    }
    const HA = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function vA(II) {
      var LI;
      return null !== (LI = II instanceof Error ? II.reason : void 0) && void 0 !== LI ? LI : ""
    }

    function cA(II, LI, AI) {
      var XI, aI, KI, SI, fI;
      let {
        from: GI,
        cause: yI = "lost",
        restoreLost: TI = !1,
        adapterRemembered: HI = !1,
        error: vI,
        context: cI = uA,
        session: hI = HA,
        hiddenRestores: dI = 0,
        hiddenKillRetry: CI = !1,
        hiddenRestoreFallback: wI = null
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, mI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: UI,
        count: sI
      } = yA(II, yI, vI, cI, {
        restoreLost: TI,
        adapterRemembered: HI,
        hiddenKillRetry: CI
      }, mI), WI = {
        reloadFrom: null !== GI && void 0 !== GI ? GI : "",
        losses: String(LI),
        cause: yI,
        detail: UI,
        vendor: null !== (XI = null === (aI = cI.adapter) || void 0 === aI ? void 0 : aI.vendor) && void 0 !== XI ? XI : "",
        architecture: null !== (KI = null === (SI = cI.adapter) || void 0 === SI ? void 0 : SI.architecture) && void 0 !== KI ? KI : "",
        indirectHangs: String(cI.indirectHangs),
        restoresSkipped: String(cI.restoresSkipped),
        restoreLost: String(TI),
        adapterRemembered: String(HI),
        lossReason: vA(vI),
        hiddenRestores: String(dI),
        hiddenKillRetry: String(CI),
        hiddenRestoreFallback: null !== wI && void 0 !== wI ? wI : "",
        samples: String(hI.samples),
        sunShadows: String(hI.sunShadows),
        renderDistance: String(hI.renderDistance),
        gpuFamily: null !== (fI = (0, uI.i)()) && void 0 !== fI ? fI : "",
        browser: (0, JI.K)(),
        siteUsed: zI.siteUsed,
        wasmBuild: AI.wasm,
        clientVersion: AI.client
      }, FI = "webgpu" !== II && void 0 !== GI ? function(II, LI, eI, AI) {
        return `: ${II}, ${LI?"restore lost":"not restored"}, up ${(0,BI.e)(XA(eI,AI))}`
      }(GI, TI, cI.boundAtMs, mI) : "", lI = CI ? fA : "", nI = null === wI ? "" : `${SA}${wI.replaceAll("_"," ")}`, DI = `${GA(II,yI)}${FI}${nI}${lI}`, OI = EL({
        kind: "recovered",
        code: "CORE-renderLost",
        site: oI,
        fatal: !1,
        message: DI,
        details: WI,
        error: vI,
        countAs: sI
      });
      return tL("ga", (async () => {
        const {
          logError: LI
        } = await Promise.resolve().then((() => eI(5639))), AI = `${pI.b["webgpu"===II?"WebGPU":"WebGL2"]}\n Error: ${UI}`;
        LI("warning", AI), LI("error", AI)
      })), OI
    }

    function JA(II, LI) {
      var eI, AI;
      const XI = null === II.name ? "TEXTURE-sources" : null === II.url ? "TEXTURE-nourl" : II.error instanceof jI.e ? `TEXTURE-${II.error.status}` : "TEXTURE-network",
        aI = null === II.name ? "terrain textures could not load" : `terrain texture ${II.name} could not load`,
        KI = {
          texture: null !== (eI = II.name) && void 0 !== eI ? eI : "",
          url: null !== (AI = II.url) && void 0 !== AI ? AI : "",
          wasmBuild: LI.wasm,
          clientVersion: LI.client
        };
      return EL({
        kind: "terrainTexture",
        code: XI,
        site: UI.J,
        fatal: !1,
        message: aI,
        details: KI,
        error: II.error
      })
    }
    const BA = {
      previewAnimations: {
        site: IL,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: eL,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function hA(II, LI, eI, AI) {
      const {
        site: XI,
        prefix: aI,
        name: KI
      } = BA[II], {
        stage: SI,
        error: fI
      } = eI;
      return EL({
        kind: II,
        code: "decode" === SI ? null === fI ? `${aI}-decode` : `${aI}-trap` : fI instanceof MI.f ? `${aI}-${fI.status}` : `${aI}-network`,
        site: XI,
        fatal: !1,
        message: "decode" === SI ? `${KI} did not decode` : `${KI} could not load`,
        details: {
          url: LI,
          wasmBuild: AI.wasm,
          clientVersion: AI.client
        },
        error: fI
      })
    }
    const pA = "staleBuild";

    function zA(II, LI, eI) {
      const AI = {
          failedSite: II.site,
          url: II.url,
          from: II.from,
          sameBuild: String(II.from === LI),
          reloadMs: String(Math.max(0, Date.now() - II.at)),
          wasmBuild: eI.wasm,
          clientVersion: eI.client
        },
        XI = `reloaded into a newer build after ${II.site} failed to load: ${II.error}`;
      return EL({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: pA,
        fatal: !1,
        message: XI,
        details: AI
      })
    }
  },
  41863: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI,
      c: () => aI,
      g: () => KI
    });
    var AI = eI(41442);
    const XI = {
      horizontal: 2,
      vertical: 2
    };

    function aI(II) {
      return II()
    }

    function KI(II, LI) {
      return null === LI ? II : {
        horizontal: Math.min(II.horizontal, LI.horizontal),
        vertical: Math.min(II.vertical, LI.vertical)
      }
    }
    class SI {
      constructor(II, LI, eI, AI) {
        let aI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = II, this.signals = LI, this.clock = eI, this.onCeiling = AI, this.log = aI, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = II => this.pacing() || this.held ? new Promise(((LI, eI) => {
          this.queue.push((() => {
            let AI;
            try {
              AI = II()
            } catch (XI) {
              AI = Promise.reject(XI)
            }
            return AI.then(LI, eI)
          })), this.pump()
        })) : II(), this.ceiling = II ? {
          ...XI
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const II = this.reachableTarget();
        this.setCeiling(null !== II && fI(XI, II) ? null : {
          ...XI
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (II ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(II) {
        this.target = {
          ...II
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
          generation: II
        } = this;
        return LI => II !== this.generation ? new Promise((() => {})) : this.pace(LI)
      }
      check() {
        if (null === this.joinedAt) return;
        const II = this.clock.now(),
          LI = II - this.joinedAt,
          eI = LI >= 36e4,
          AI = eI ? !this.gcHigh() : this.calm();
        LI >= 3e4 && this.signals.markBaseline(), II - this.lastLogAt >= 3e4 && (this.lastLogAt = II, this.logState(LI)), !this.loadsReleased && LI >= 18e4 && AI && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(LI/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: XI
        } = this, aI = this.reachableTarget(), KI = this.signals.sheds() > this.shedsAtJoin;
        if (KI && null !== XI && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(LI/1e3)} s after the join`)), null !== XI && null !== aI && !KI && AI && LI >= 9e4 && II - this.lastStepAt >= 3e4) {
          var SI;
          const AI = function(II, LI) {
            return II.horizontal < LI.horizontal ? {
              horizontal: II.horizontal + 1,
              vertical: II.vertical
            } : II.vertical < LI.vertical ? {
              horizontal: II.horizontal,
              vertical: II.vertical + 1
            } : null
          }(XI, aI);
          null === AI ? (this.lastStepAt = II, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(LI/1e3)} s after the join`)) : (eI || (null !== (SI = this.signals.headroomBytes()) && void 0 !== SI ? SI : 1) > 0) && (this.lastStepAt = II, this.rings++, this.setCeiling(fI(AI, aI) ? null : AI), this.log(`ring ${this.rings} up: render distance [${AI.horizontal}, ${AI.vertical}] of [${aI.horizontal}, ${aI.vertical}], ${Math.round(LI/1e3)} s after the join${eI?" (backstop)":""}`))
        }
        var GI;
        if (this.loadsReleased && (null === this.ceiling || KI)) return this.log(`done ${Math.round(LI/1e3)} s after the join: rings ${this.rings}`), null === (GI = this.stopCheck) || void 0 === GI || GI.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var II;
        null === (II = this.stopCheck) || void 0 === II || II.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(II) {
        const LI = this.signals.gc(),
          eI = this.signals.headroomBytes(),
          XI = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(II/1e3)} s: rings ${this.rings}, ceiling ${XI}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===LI?"-":LI.full30s}${!0===(null===LI||void 0===LI?void 0:LI.high)?" high":""}, headroom ` + (null === eI ? "-" : `${Math.round(eI/AI.g)} MiB`))
      }
      snapshot() {
        var II, LI;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (II = null === (LI = this.ceiling) || void 0 === LI ? void 0 : LI.horizontal) && void 0 !== II ? II : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const II = this.signals.gc();
        return null === II || II.full30s <= 1 && !II.high
      }
      gcHigh() {
        var II;
        return !0 === (null === (II = this.signals.gc()) || void 0 === II ? void 0 : II.high)
      }
      setCeiling(II) {
        this.ceiling = II, this.onCeiling(null === II ? null : {
          ...II
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var II, LI, eI;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (II = this.stopCheck) || void 0 === II || II.call(this), this.stopCheck = null, null !== this.ceiling && (LI = this.ceiling, eI = XI, LI.horizontal === eI.horizontal && LI.vertical === eI.vertical) || this.setCeiling({
          ...XI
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
        const II = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!II || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const II = this.clock.now();
            if (this.pressureSince ??= II, II - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const II = this.queue.shift();
          if (void 0 === II) return;
          this.start(II)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var II;
        null === (II = this.stopPump) || void 0 === II || II.call(this), this.stopPump = null
      }
      start(II) {
        this.running++;
        const {
          generation: LI
        } = this;
        let eI = !1,
          AI = null;
        const XI = () => {
          var II;
          eI || (eI = !0, null === (II = AI) || void 0 === II || II(), LI === this.generation && (this.running--, this.pump()))
        };
        AI = this.clock.after(1e4, XI), II().finally(XI)
      }
    }

    function fI(II, LI) {
      return LI.horizontal <= II.horizontal && LI.vertical <= II.vertical
    }
  },
  41802: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI,
      f: () => XI,
      h: () => KI,
      j: () => fI
    });
    var AI = eI(7679);
    const XI = 3e4,
      aI = 900;

    function KI(II, LI) {
      const eI = null === II ? 0 : LI - II;
      return eI <= aI ? eI : 0
    }
    class SI {
      constructor(II) {
        this.report = II, this.waitedMs = 0, this.lastMs = null
      }
      frame(II, LI) {
        return !!LI || (this.waitedMs += KI(this.lastMs, II), this.lastMs = II, !(this.waitedMs < XI) && (this.report(), !0))
      }
    }

    function fI(II, LI) {
      return 0 === (II & AI.bb.ChunkRequested) ? "no_chunk_request" : 0 === (II & AI.bb.ChunkStored) ? "chunk_not_stored" : 0 === (II & AI.bb.MeshLanded) ? "not_meshed" : null === LI ? "no_frame_drawn" : 0 === LI.terrainParts ? "no_terrain_parts" : LI.terrainCompiling > 0 ? "terrain_compiling" : LI.terrainOpaque + LI.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  41793: (II, LI, eI) => {
    eI.d(LI, {
      e: () => fI,
      i: () => KI,
      k: () => yI,
      n: () => uI,
      o: () => GI
    });
    var AI = eI(894),
      XI = eI(41802);
    const aI = ["view", "startup", "skipped"];

    function KI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
      return 0 === II.clientWidth || 0 === II.clientHeight || 0 === LI.width || 0 === LI.height
    }

    function SI(II) {
      if (null === II) return "none";
      const [LI, eI, AI, XI] = II, aI = [
        ["link", LI],
        ["terrain", eI],
        ["held", AI],
        ["other", XI]
      ];
      let KI = "none",
        SI = 0;
      for (const [fI, GI] of aI) GI > SI && (KI = fI, SI = GI);
      return KI
    }
    class fI {
      constructor(II) {
        this.gap = II, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(II, LI) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = II, LI || this.pageShown(II))
      }
      pageShown(II) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = II, this.gap.restart(II))
      }
      animationFrame(II, LI, eI) {
        !this.open || null === this.visibleFromMs || II <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === LI ? this.gap.paced() : "skipped" === LI ? this.undrawn.skipped++ : "none" === LI && this.undrawn[eI ? "startup" : "view"]++)
      }
      frame(II) {
        this.open && (this.drawnMs += (0, XI.h)(this.lastFrameMs, II), this.lastFrameMs = II, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(II, LI) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === II) return this.gap.stop(), null;
        const eI = null === this.visibleFromMs ? null : this.gap.words(!1, LI);
        return this.gap.stop(), {
          end: II,
          waitedMs: Math.max(LI - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(LI - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: eI
        }
      }
    }

    function GI(II) {
      return II < 5e3 ? "brief" : II < 15e3 ? "short" : II < 6e4 ? "long" : "very_long"
    }

    function uI(II, LI) {
      var eI, AI;
      const XI = [...null === II.page ? [] : II.page.split(" "), ...aI.filter((LI => II.undrawn[LI] > 0)).map((II => `undrawn:${II}`)), ...LI.canvasEmpty ? ["canvas:empty"] : []];
      return yI([
        ["", `first view unshown, ${LI.cause}, ended ${II.end}`],
        [", ", 0 === II.visibleMs ? "visible none" : `visible ${GI(II.visibleMs)}`],
        [", ", 0 === II.frames ? "no frames" : `drew ${GI(II.drawnMs)}`], ...XI.map(((II, LI) => [0 === LI ? ", " : " ", II])), [", ", `waited ${GI(II.waitedMs)}`],
        [", ", LI.bound ? "bound" : "unbound"], ...LI.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", LI.startupLoaded ? "startup in" : "startup out"],
        [", ", LI.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${SI(LI.wait)}${(null!==(eI=null===(AI=LI.wait)||void 0===AI?void 0:AI[4])&&void 0!==eI?eI:0)>0?" gapped":""}`]
      ])
    }

    function yI(II) {
      let LI = "";
      for (const [eI, XI] of II) {
        const II = LI + eI + XI;
        if (II.length > AI.ob) break;
        LI = II
      }
      return LI
    }
  },
  41814: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI,
      h: () => BI,
      l: () => cI,
      n: () => JI,
      r: () => TI,
      s: () => HI,
      u: () => uI,
      w: () => yI,
      z: () => vI
    });
    class AI extends Error {
      constructor(II) {
        super(`the join's code did not load: ${II instanceof Error?II.message:String(II)}`, {
          cause: II
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === II || void 0 === II ? void 0 : II.request
      }
    }
    let XI = null,
      aI = null,
      KI = null;
    const SI = [];
    let fI = null;

    function GI(II, LI) {
      try {
        II(LI)
      } catch (eI) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", eI)
      }
    }

    function uI() {
      return fI
    }

    function yI(II) {
      null === fI ? SI.push(II) : GI(II, fI)
    }

    function TI(II) {
      return XI ??= Promise.all([eI.e(100), eI.e(133), eI.e(221), eI.e(104), eI.e(259), eI.e(162), eI.e(303), eI.e(288), eI.e(131), eI.e(343), eI.e(344), eI.e(109), eI.e(110), eI.e(285), eI.e(166), eI.e(263), eI.e(58), eI.e(122), eI.e(345), eI.e(331), eI.e(302), eI.e(346), eI.e(80)]).then((() => eI(45205))).then((LI => {
        LI.loadAudio(II), fI = LI;
        for (const II of SI.splice(0)) GI(II, LI);
        return LI
      })).catch((II => {
        throw XI = null, II
      })), XI
    }
    async function HI(II, LI) {
      try {
        const eI = await TI(II);
        await eI.loadClientGame(LI)
      } catch (eI) {
        throw new AI(eI)
      }
    }

    function vI(II, LI) {
      aI = {
        running: II,
        shell: LI
      }
    }

    function cI() {
      return KI
    }
    async function JI(II) {
      const LI = aI;
      if ((null === LI || void 0 === LI ? void 0 : LI.running) !== II) throw new Error("the core's session has ended");
      const eI = await TI(LI.shell.audio).catch((II => {
        throw new AI(II)
      }));
      if (null !== KI) return KI;
      if (aI !== LI || II.isStopped) throw new Error("the core stopped while the game code loaded");
      if (KI = eI.startGameHost(II, LI.shell), null === KI) throw new Error("the core's shared tables didn't read, so the game can't start");
      return KI
    }

    function BI() {
      null !== KI && (null !== fI ? fI.endGameHost(KI) : KI.closeGame()), KI = null, aI = null
    }
  },
  41820: (II, LI, eI) => {
    eI.d(LI, {
      A: () => SI,
      d: () => GI,
      h: () => aI,
      k: () => KI,
      l: () => XI,
      n: () => HI,
      q: () => uI,
      s: () => fI,
      w: () => TI,
      z: () => yI
    });
    var AI = eI(2408);
    const XI = new Uint8Array([12]),
      aI = 2e3,
      KI = 257;

    function SI(II) {
      const LI = new Uint8Array(4);
      return new DataView(LI.buffer).setUint32(0, II, !0), LI
    }
    class fI extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class GI extends Error {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          XI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(II), this.stage = LI, this.code = eI, this.serverText = AI, this.socketOpened = XI, this.name = "JoinError"
      }
    }
    class uI extends Error {
      constructor(II) {
        super(II), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class yI extends Error {
      constructor(II) {
        super((0, AI.f)(II), {
          cause: II
        }), this.name = "TrafficCheckError"
      }
    }
    class TI extends Error {
      constructor(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(II, {
          cause: eI
        }), this.networkLost = LI, this.httpStatus = AI, this.name = "SeatRequestError"
      }
    }
    class HI extends Error {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(II), this.code = LI, this.serverText = eI, this.name = "MatchmakeError"
      }
    }
  },
  41829: (II, LI, eI) => {
    eI.d(LI, {
      b: () => JI,
      e: () => BI,
      d: () => cI
    });
    var AI = eI(4419),
      XI = eI(3319),
      aI = eI(12913),
      KI = eI(9409),
      SI = eI(41838);
    const fI = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      GI = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function uI(II, LI) {
      if (II instanceof KI.i) return {
        at: fI[LI],
        code: 0
      };
      const eI = (0, aI.e)(II),
        AI = "number" === typeof eI ? eI : 0;
      return null !== (0, SI.e)(AI).name ? {
        at: "refused",
        code: AI
      } : {
        at: GI[LI],
        code: AI
      }
    }
    var yI = eI(41820),
      TI = eI(41841);
    const HI = "seat reservation expired.",
      vI = "early_leave";

    function cI(II) {
      if (II instanceof KI.i) return "expected";
      if (II instanceof yI.w) return II.networkLost ? "expected" : "unrecognised";
      if (II instanceof yI.d) {
        if ("closed" === II.stage && (0 === II.code || (0, XI.g)(II.code))) return "expected";
        if ("roomError" === II.stage && (II.serverText === HI || II.serverText === vI)) return "expected"
      }
      return II instanceof yI.d || II instanceof yI.n ? null === (0, SI.e)(II.code).name ? "unrecognised" : "known" : (0, AI.f)(II) ? "expected" : II instanceof yI.z || II instanceof TI.d ? "known" : "unrecognised"
    }

    function JI(II) {
      return II instanceof KI.i ? "timedOut" : "expected" !== cI(II) || (0, AI.f)(II) || II instanceof yI.d && 1001 === II.code ? void 0 : "failed"
    }

    function BI(II) {
      return II instanceof yI.d && "attach" !== II.stage ? uI(II, "closed" !== II.stage || II.socketOpened ? "socket" : "socket_unopened") : II instanceof yI.w ? {
        at: "seat_lost",
        code: II.httpStatus
      } : II instanceof yI.n || II instanceof KI.i ? uI(II, II instanceof KI.i ? II.leg : "seat") : void 0
    }
  },
  41843: (II, LI, eI) => {
    eI.d(LI, {
      d: () => uI,
      f: () => TI,
      j: () => yI
    });
    var AI = eI(42);
    const XI = "wasmJoinWarm",
      aI = 8,
      KI = 64;

    function SI(II) {
      return "number" === typeof II && Number.isInteger(II) && II >= 0 && II <= 4294967295
    }

    function fI(II) {
      if ("object" !== typeof II || null === II) return !1;
      const {
        game: LI,
        codes: eI
      } = II;
      return "string" === typeof LI && "" !== LI && Array.isArray(eI) && eI.every(SI)
    }

    function GI(II) {
      const LI = II.getItem(XI);
      return Array.isArray(LI) ? LI.filter(fI).slice(0, aI) : []
    }

    function uI(II) {
      var LI;
      const eI = GI(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AI.g),
        XI = null === II ? eI[0] : eI.find((LI => LI.game === II));
      return Uint32Array.from(null !== (LI = null === XI || void 0 === XI ? void 0 : XI.codes.slice(0, KI)) && void 0 !== LI ? LI : [])
    }

    function yI() {
      var II, LI;
      return null !== (II = null === (LI = GI(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AI.g)[0]) || void 0 === LI ? void 0 : LI.game) && void 0 !== II ? II : null
    }

    function TI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AI.g;
      const fI = Array.from(LI).filter(SI).slice(0, KI);
      if ("" === II || 0 === fI.length) return;
      const uI = GI(eI).filter((LI => LI.game !== II));
      eI.setItem(XI, [{
        game: II,
        codes: fI
      }, ...uI].slice(0, aI))
    }
  },
  41857: (II, LI, eI) => {
    eI.d(LI, {
      e: () => GI,
      h: () => uI,
      j: () => vI,
      m: () => TI
    });
    var AI = eI(3263),
      XI = eI(7670),
      aI = eI(41863),
      KI = eI(41865),
      SI = eI(41873),
      fI = eI(41447);
    const GI = 395,
      uI = 2147483648,
      yI = new Uint8Array(0);
    class TI extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class HI extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class vI {
      constructor(II, LI, eI) {
        var AI, XI, SI, fI, GI;
        let uI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = II, this.onFailure = eI, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.my = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const yI = null !== (AI = uI.pace) && void 0 !== AI ? AI : aI.c,
          TI = null !== (XI = uI.fetchFile) && void 0 !== XI ? XI : II => (0, KI.f)(II);
        this.fetchFile = II => yI((() => TI(II))), this.build = (II, eI) => yI((() => LI(II, eI))), this.onWritten = null !== (SI = uI.onWritten) && void 0 !== SI ? SI : null, this.onTaken = null !== (fI = uI.onTaken) && void 0 !== fI ? fI : null, this.onPackFileFailed = null !== (GI = uI.onPackFileFailed) && void 0 !== GI ? GI : null, this.startupLeft = new Set(II.startup);
        for (const aI of II.startup) this.request(aI)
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
      drawnUrl(II) {
        return this.drawn.get(II)
      }
      request(II) {
        const LI = this.pending.get(II);
        if (!0 === (null === LI || void 0 === LI ? void 0 : LI.ask)) return;
        const eI = this.iy(II, !0);
        eI.recheck = void 0 !== LI;
        const AI = this.drawn.get(II);
        if (void 0 !== AI) return eI.held = !0, eI.recheck = !0, void this.fetch(II, eI, AI);
        this.fetchWanted(II, eI)
      }
      async refresh() {
        const II = ++this.refreshes,
          LI = new Set;
        for (const aI of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const II of aI) 0 === (II & KI.d) && LI.add(II);
        const eI = [...LI];
        let AI;
        try {
          AI = await Promise.all(eI.map((II => this.wanted(II))))
        } catch {
          return null
        }
        if (II !== this.refreshes) return null;
        const XI = {
          resent: 0,
          refetched: 0,
          delivered: eI.filter((II => this.drawn.has(II))).length
        };
        return eI.forEach(((II, LI) => {
          const {
            url: eI,
            inPlaceOf: aI
          } = AI[LI], KI = this.pending.get(II);
          if (void 0 !== KI) {
            if (KI.held || void 0 === KI.url) return void(KI.recheck = !0);
            if (KI.url === eI) return;
            XI.refetched++;
            const LI = this.iy(II, KI.ask);
            return LI.recheck = KI.recheck, void this.fetch(II, LI, eI, aI)
          }
          const SI = this.written.get(II);
          void 0 === SI ? this.drawn.get(II) !== (null !== eI && void 0 !== eI ? eI : void 0) && (XI.resent++, this.fetch(II, this.iy(II, !1), eI, aI)) : SI.url !== (null !== eI && void 0 !== eI ? eI : "") && (SI.attempt.recheck = !0)
        })), XI
      }
      taken(II, LI) {
        const eI = new Set,
          AI = new Set;
        for (const XI of Array.from(LI)) 0 === (XI & uI) ? eI.add(XI) : AI.add((XI & ~uI) >>> 0);
        for (const [XI, aI] of this.written) aI.seq > II || (this.written.delete(XI), eI.has(aI.seq) ? this.refusedFile(XI, aI) : this.takenFile(XI, aI, !aI.empty && !AI.has(aI.seq)))
      }
      takenFile(II, LI, eI) {
        const {
          attempt: AI
        } = LI;
        if (eI) {
          var XI;
          this.drawn.set(II, LI.url), this.undrawn.delete(II), void 0 !== AI.inPlaceOf ? this.refusedPack.set(II, AI.inPlaceOf) : AI.held || this.refusedPack.delete(II), null === (XI = this.onTaken) || void 0 === XI || XI.call(this, II, !0);
          const eI = this.pending.get(II);
          if (!0 === (null === eI || void 0 === eI ? void 0 : eI.held) && eI.url !== LI.url) {
            const eI = this.iy(II, !0);
            eI.held = !0, eI.recheck = !0, this.fetch(II, eI, LI.url)
          }
        } else {
          var aI;
          this.drawn.has(II) || this.undrawn.add(II), null === (aI = this.onTaken) || void 0 === aI || aI.call(this, II, !1)
        }
        AI.recheck && this.resendIfChanged(II)
      }
      refusedFile(II, LI) {
        var eI, AI;
        if (null === (eI = this.onTaken) || void 0 === eI || eI.call(this, II, !1), this.refusedPack.set(II, LI.url), this.pending.has(II)) return void(null === (AI = this.onPackFileFailed) || void 0 === AI || AI.call(this, II, cI(LI.url)));
        const XI = this.iy(II, LI.attempt.ask);
        XI.recheck = LI.attempt.recheck, this.afterRefusal(II, XI, LI.url)
      }
      async afterRefusal(II, LI, eI) {
        var AI;
        let XI;
        try {
          XI = await this.wanted(II)
        } catch (aI) {
          return void(this.pending.get(II) === LI && this.giveUp(II, LI, eI, aI))
        }
        this.pending.get(II) === LI && (XI.inPlaceOf !== eI ? LI.ask || (null !== (AI = XI.url) && void 0 !== AI ? AI : void 0) !== this.drawn.get(II) ? this.fetch(II, LI, XI.url, XI.inPlaceOf) : this.pending.delete(II) : this.fallBack(II, LI, eI, cI(eI)))
      }
      iy(II, LI) {
        const eI = {
          url: void 0,
          ask: LI,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(II, eI);
        for (let AI = this.ready.length - 1; AI >= 0; AI--) this.ready[AI].file === II && this.ready.splice(AI, 1);
        return eI
      }
      async wanted(II) {
        const LI = await this.files.url(II);
        return null !== LI && this.refusedPack.get(II) === LI ? {
          url: await this.files.shippedUrl(II),
          inPlaceOf: LI
        } : {
          url: LI,
          inPlaceOf: void 0
        }
      }
      fetchWanted(II, LI) {
        const eI = this.files.url(II);
        eI instanceof Promise ? eI.then((eI => {
          this.fetchFound(II, LI, eI)
        }), (eI => {
          this.pending.get(II) === LI && this.giveUp(II, LI, "", eI)
        })) : this.fetchFound(II, LI, eI)
      }
      fetchFound(II, LI, eI) {
        null !== eI && this.refusedPack.get(II) === eI ? Promise.resolve(this.files.shippedUrl(II)).then((AI => {
          this.fetch(II, LI, AI, eI)
        }), (AI => {
          this.pending.get(II) === LI && this.giveUp(II, LI, eI, AI)
        })) : this.fetch(II, LI, eI)
      }
      fetch(II, LI, eI, AI) {
        this.pending.get(II) === LI && (LI.url = eI, LI.inPlaceOf = AI, null !== eI ? this.load(II, LI, eI) : this.buildFile(II, LI, "", yI))
      }
      load(II, LI, eI) {
        const AI = this.my.get(II);
        (null === AI || void 0 === AI ? void 0 : AI.url) !== eI ? this.fetchFile(eI).then((AI => {
          var XI, aI;
          this.pending.get(II) === LI && (this.keptTotal += AI.byteLength - (null !== (XI = null === (aI = this.my.get(II)) || void 0 === aI ? void 0 : aI.glb.byteLength) && void 0 !== XI ? XI : 0), this.my.set(II, {
            url: eI,
            glb: AI
          }), this.buildFile(II, LI, eI, AI))
        }), (AI => {
          this.pending.get(II) === LI && this.fallBack(II, LI, eI, AI)
        })) : this.buildFile(II, LI, eI, AI.glb)
      }
      buildFile(II, LI, eI, AI) {
        let XI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const aI = AI.byteLength > 0 && (0, KI.g)(eI) ? (II | KI.b) >>> 0 : II;
        this.queueRecord(II, LI, eI, AI, this.build(aI, AI), XI)
      }
      queueRecord(II, LI, eI, AI, aI, KI) {
        aI.then((aI => {
          if (this.pending.get(II) !== LI) return;
          if (XI.F + (0, XI.qe)(aI.byteLength) > XI.Fc) return void this.ringRefused(II, LI, eI, new TI(`${JI(eI)}'s record is ${aI.byteLength-SI.c} bytes, past the cmd ring's ${XI.Fc}`), KI);
          const fI = {
            file: II,
            url: eI,
            payload: aI,
            glb: AI,
            attempt: LI
          };
          KI ? this.ready.unshift(fI) : this.ready.push(fI)
        }))
      }
      async fallBack(II, LI, eI, AI) {
        var XI;
        let aI = null,
          KI = AI;
        try {
          aI = await this.files.shippedUrl(II)
        } catch (SI) {
          KI = SI
        }
        this.pending.get(II) === LI && (null !== aI && aI !== eI ? (null === (XI = this.onPackFileFailed) || void 0 === XI || XI.call(this, II, AI), LI.ask || this.drawn.get(II) !== aI ? (LI.url = aI, LI.inPlaceOf = eI, this.load(II, LI, aI)) : this.pending.delete(II)) : this.giveUp(II, LI, eI, KI))
      }
      ringRefused(II, LI, eI, AI) {
        let XI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, KI.g)(eI) ? this.fallBack(II, LI, eI, AI): this.giveUp(II, LI, eI, AI, XI)
      }
      giveUp(II, LI, eI, XI) {
        let aI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: II,
          url: JI(eI),
          error: XI,
          startup: this.startupLeft.has(II)
        }), LI.ask || !this.drawn.has(II) ? (0, AI.K)(XI) ? this.queueRecord(II, LI, eI, yI, Promise.resolve((0, SI.l)(II, (0, fI.f)(XI))), aI) : this.buildFile(II, LI, eI, yI, aI) : this.pending.delete(II)
      }
      async resendIfChanged(II) {
        var LI;
        if (0 !== (II & KI.d)) return;
        let eI;
        try {
          eI = await this.wanted(II)
        } catch {
          return
        }(null !== (LI = eI.url) && void 0 !== LI ? LI : void 0) === this.drawn.get(II) || this.pending.has(II) || this.written.has(II) || this.fetch(II, this.iy(II, !1), eI.url, eI.inPlaceOf)
      }
      drain(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === II) return;
        let eI = 0,
          AI = 0;
        for (; AI < this.ready.length && eI < 262144;) {
          const KI = this.ready[AI];
          if (this.written.has(KI.file)) {
            AI++;
            continue
          }
          const fI = this.nextSeq;
          new DataView(KI.payload.buffer, KI.payload.byteOffset, KI.payload.byteLength).setUint32(SI.f, fI, !0);
          const yI = KI.attempt.held && KI.glb.byteLength > 0 && this.drawn.get(KI.file) === KI.url;
          if (II(GI, yI ? 1 : 0, KI.payload)) {
            if (this.nextSeq = fI >= uI - 1 ? 1 : fI + 1, this.ready.splice(AI, 1), eI += KI.payload.byteLength, this.pending.delete(KI.file), this.startupLeft.delete(KI.file), this.written.set(KI.file, {
                seq: fI,
                url: KI.url,
                empty: 0 === KI.glb.byteLength,
                attempt: KI.attempt
              }), KI.glb.byteLength > 0) try {
              var XI;
              null === (XI = this.onWritten) || void 0 === XI || XI.call(this, KI.file, KI.glb)
            } catch (aI) {
              console.warn("ModelFeed: reading the file's images failed", aI)
            }
          } else {
            if (null === LI || 0 === KI.glb.byteLength || LI(KI.payload.byteLength)) return;
            this.ready.splice(AI, 1);
            const II = new TI(`${JI(KI.url)}'s record is ${KI.payload.byteLength-SI.c} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(KI.file, KI.attempt, KI.url, II, !0)
          }
        }
      }
    }

    function cI(II) {
      return new HI(`presentation refused ${JI(II)}`)
    }

    function JI(II) {
      return II.startsWith("data:") ? `${II.slice(0,Math.min(Math.max(II.indexOf(","),5),64))},...` : II
    }
  },
  41865: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      d: () => aI,
      f: () => uI,
      g: () => SI,
      k: () => GI,
      n: () => fI
    });
    var AI = eI(3263),
      XI = eI(6043);
    const aI = 2147483648,
      KI = 1073741824;

    function SI(II) {
      return II.startsWith("data:")
    }

    function fI(II) {
      let {
        onTableFailed: LI,
        packUrl: eI
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const AI = GI();
      AI.catch((II => {
        null === LI || void 0 === LI || LI(II)
      }));
      const XI = async LI => (await AI).fileUrl((LI & ~aI) >>> 0, II);
      return {
        startup: [],
        url: async II => {
          if (eI && 0 === (II & aI)) {
            const LI = await AI,
              XI = LI.filePackName(II),
              aI = null === XI || "lifeform" === LI.fileSource(II) ? null : eI(XI);
            if (null !== aI) return aI
          }
          return XI(II)
        },
        shippedUrl: XI
      }
    }

    function GI() {
      return eI.e(58).then((() => eI(45220)))
    }
    async function uI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return II.startsWith("data:") ? (0, XI.d)(II.slice(II.indexOf(",") + 1), LI) : (0, AI.A)(II, {
        spare: LI
      })
    }
  },
  41873: (II, LI, eI) => {
    eI.d(LI, {
      c: () => fI,
      f: () => GI,
      h: () => vI,
      l: () => TI,
      o: () => yI,
      r: () => HI
    });
    const AI = 826427981,
      XI = 1,
      aI = 2,
      KI = 44,
      SI = 58,
      fI = 8,
      GI = 4;

    function uI(II, LI, eI) {
      const XI = (new TextEncoder).encode(eI),
        aI = fI + 4 * (LI.length + 2),
        KI = new Uint8Array(aI + (XI.byteLength + 3 & -4)),
        SI = new DataView(KI.buffer);
      return SI.setUint32(0, II, !0), SI.setUint32(fI, AI, !0), LI.forEach(((II, LI) => {
        SI.setUint32(fI + 4 * (LI + 1), II, !0)
      })), SI.setUint32(aI - 4, XI.byteLength, !0), KI.set(XI, aI), KI
    }

    function yI(II, LI) {
      return uI(II, [aI], LI)
    }

    function TI(II, LI) {
      return uI(II, [XI, SI], LI)
    }

    function HI(II, LI) {
      return uI(II, [XI, KI], LI)
    }

    function vI(II) {
      const LI = fI;
      if (II.byteLength < LI + 12) return !1;
      const eI = new DataView(II.buffer, II.byteOffset, II.byteLength);
      return eI.getUint32(LI, !0) === AI && eI.getUint32(LI + 4, !0) === XI && eI.getUint32(LI + 8, !0) === KI
    }
  },
  41666: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI,
      f: () => uI,
      i: () => KI,
      m: () => fI
    });
    var AI = eI(41447);
    class XI extends Error {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${II}: the module trapped${eI?" in an earlier call":""}: ${String(LI)}`, {
          cause: LI
        }), this.site = II, this.trap = LI, this.earlier = eI, this.name = "ModuleTrapError", LI instanceof Error && void 0 !== LI.stack && (this.stack = `${this.name}: ${this.message}\n${LI.stack}`)
      }
    }
    const aI = new WeakMap;

    function KI(II) {
      return aI.has(II)
    }

    function SI(II, LI) {
      aI.has(II) || aI.set(II, LI)
    }

    function fI(II, LI) {
      return !!(0, AI.c)(LI) && (SI(II, LI), !0)
    }
    const GI = [
      ["error", II => II.error],
      ["unhandledrejection", II => II.reason]
    ];

    function uI(II, LI, eI) {
      let KI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return aI.has(II) ? Promise.reject(new XI(LI, aI.get(II), !0)) : new Promise(((aI, fI) => {
        const uI = eI => {
            SI(II, eI), HI(), fI(new XI(LI, eI))
          },
          yI = II => {
            II instanceof WebAssembly.RuntimeError ? uI(II) : (HI(), fI(II))
          },
          TI = GI.map((II => {
            let [LI, eI] = II;
            return [LI, II => {
              const LI = eI(II);
              (0, AI.c)(LI) && uI(LI)
            }]
          })),
          HI = () => {
            for (const [II, LI] of TI) null === KI || void 0 === KI || KI.removeEventListener(II, LI)
          };
        for (const [II, LI] of TI) null === KI || void 0 === KI || KI.addEventListener(II, LI);
        let vI;
        try {
          vI = eI()
        } catch (cI) {
          return void yI(cI)
        }
        vI.then((II => {
          HI(), aI(II)
        }), yI)
      }))
    }
  },
  41760: (II, LI, eI) => {
    eI.d(LI, {
      B: () => wI,
      F: () => dI,
      H: () => CI,
      K: () => bI,
      M: () => eL,
      N: () => LL,
      Q: () => AL,
      R: () => MI,
      U: () => VI,
      Y: () => OI,
      e: () => jI,
      h: () => QI,
      i: () => kI,
      j: () => tI,
      n: () => RI,
      p: () => rI,
      s: () => qI,
      u: () => xI,
      x: () => EI
    });
    var AI = eI(894),
      XI = eI(7679),
      aI = eI(41763),
      KI = eI(41767);
    const SI = 1,
      fI = 18,
      GI = 19,
      uI = 20,
      yI = 21,
      TI = 22,
      HI = 25,
      vI = 23,
      cI = 24,
      JI = {
        [SI]: "link",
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
        [fI]: "retry linked",
        [GI]: "fallback linked",
        [uI]: "fallback failed",
        [yI]: "link stalled",
        [TI]: "link left pending",
        [vI]: "moved to general",
        [cI]: "moved to unlit",
        [HI]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function BI(II, LI, eI) {
      return II === fI ? "program retry" : II === SI ? "program link" : II === yI ? "program link stall" : II === TI ? "program link pending" : II === HI ? "program preview link pending" : II === GI || II === uI || II === vI || II === cI ? `program ${LI} ${eI}` : "program"
    }
    const hI = 6,
      pI = 7,
      zI = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [hI]: "meshes pack retry recovered",
        [pI]: "meshes pack retry failed"
      };

    function dI(II, LI) {
      return II !== XI.v.RenderInternal ? null : LI === hI ? "recovered" : LI === pI ? "failed" : null
    }

    function CI(II, LI) {
      return void 0 !== II && null !== LI && II.includes("model code") ? `${LI} pack: ${II}` : II
    }

    function wI(II) {
      return "recovered" === II ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const mI = {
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
      UI = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      sI = 13,
      WI = 14,
      FI = 15,
      lI = {
        [sI]: "underwater twins path",
        [FI]: "underwater twins built"
      };

    function nI(II) {
      return II >>> 8 & 15
    }

    function DI(II) {
      var LI;
      return null !== (LI = AI.Yb[II - 1]) && void 0 !== LI ? LI : null
    }

    function OI(II, LI) {
      if (II !== XI.v.RenderSerialLinks || (255 & LI) !== sI) return null;
      const eI = nI(LI);
      if (0 === eI) return "twins_on";
      const AI = DI(eI);
      return null === AI ? null : `twins_off_${AI}`
    }

    function MI(II) {
      var LI;
      const eI = null === (LI = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== II && void 0 !== II ? II : "")) || void 0 === LI ? void 0 : LI[1];
      return null !== eI && void 0 !== eI ? eI : null
    }
    const NI = {
        11: "none read after view",
        12: "some read after view"
      },
      ZI = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...NI,
        ...lI,
        [WI]: "underwater twins tripped"
      },
      jI = 16,
      QI = 17,
      iI = 5;

    function VI(II, LI, eI) {
      return II === XI.v.RenderSerialLinks && (LI & (1 << iI) - 1) === eI ? LI >>> iI : null
    }

    function EI(II, LI) {
      return II === XI.v.RenderSerialLinks && (255 & LI) === WI
    }

    function xI(II, LI) {
      return II === XI.v.RenderSerialLinks && (void 0 !== lI[255 & LI] || null !== VI(II, LI, jI) || null !== VI(II, LI, QI))
    }
    const YI = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function rI(II, LI) {
      return II === XI.v.RenderSerialLinks && void 0 !== NI[LI]
    }

    function RI(II, LI) {
      return II === XI.v.RenderInternal && (LI >>> 8 & 255) === TI
    }

    function qI(II, LI) {
      return II === XI.v.RenderInternal && (LI >>> 8 & 255) === HI
    }

    function tI(II, LI) {
      return II === XI.v.RenderSerialLinks && void 0 !== YI[15 & LI]
    }
    const gI = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function PI(II, LI) {
      var eI;
      return null !== (eI = II[LI]) && void 0 !== eI ? eI : (0, KI.e)(LI)
    }

    function bI() {
      return (0, KI.e)((0, aI.c)())
    }

    function kI(II, LI) {
      switch (II) {
        case XI.v.RenderSceneRowNotDrawn:
          return {
            words: ` ${PI(mI,LI)}`, instance: String(LI), group: String(II)
          };
        case XI.v.RenderChunkMeshNotDrawn: {
          const eI = 0 === (128 & LI) ? "" : " shortage",
            AI = LI >>> 8;
          return {
            words: ` ${PI(UI,127&LI)}${eI}${0===AI?"":` kind ${(0,KI.e)(AI)}`}`,
            instance: String(LI),
            group: String(II)
          }
        }
        case XI.v.RenderInternal: {
          const eI = PI(zI, 255 & LI),
            AI = LI >>> 8 & 255;
          if (0 === AI) {
            const AI = dI(II, LI);
            return null !== AI ? {
              words: ` ${eI}`,
              instance: String(LI),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: AI
              }
            } : {
              words: ` ${eI}`,
              instance: String(LI),
              group: String(II)
            }
          }
          const XI = PI(JI, AI),
            aI = LI >>> 16;
          return {
            words: ` ${eI} ${XI} program ${(0,KI.e)(aI)}`,
            instance: `${eI} ${XI} ${aI}`,
            group: BI(AI, XI, eI),
            gpuDetails: {
              programFailure: XI,
              program: String(aI)
            }
          }
        }
        case XI.v.RenderSerialLinks: {
          if (tI(II, LI)) {
            const II = function(II) {
              const LI = (LI, eI) => (0, KI.e)(II >>> LI & (1 << eI) - 1),
                eI = II >>> 30 & 1 ? " restored" : "";
              return `link census ${YI[15&II]} linked ${LI(22,8)} failed ${LI(4,6)} retried ${LI(10,6)} fallback ${LI(16,6)}${eI}`
            }(LI);
            return {
              words: ` ${II}`,
              instance: String(15 & LI),
              group: "link census",
              gpuDetails: {
                linkCensus: II
              }
            }
          }
          const eI = 255 & LI;
          if (eI === WI || void 0 !== lI[eI]) {
            const XI = PI(ZI, eI),
              aI = eI === WI ? function(II) {
                var LI;
                const eI = nI(II),
                  XI = {
                    twinsTrip: null !== (LI = DI(eI)) && void 0 !== LI ? LI : String(eI)
                  },
                  aI = AI.Wb[(II >>> 12 & 15) - 1];
                return void 0 !== aI && (XI.twinsCall = aI, XI.twinsCallMs = String(II >>> 16)), XI
              }(LI) : void 0;
            return {
              words: ` ${XI}`,
              instance: String(eI),
              group: String(II),
              gpuDetails: {
                serialLinks: XI,
                ...aI
              },
              countContext: aI
            }
          }
          const XI = VI(II, LI, jI),
            aI = VI(II, LI, QI),
            SI = null !== XI ? `underwater twins ready ${XI} ms after view` : null !== aI ? `underwater twins slowest step ${aI} ms` : PI(ZI, LI);
          return {
            words: ` ${SI}`,
            instance: String(LI),
            group: String(II),
            gpuDetails: {
              serialLinks: SI
            }
          }
        }
        case XI.v.RenderGlErrorAfterRestore: {
          const eI = PI(gI, 65535 & LI),
            AI = LI >>> 16,
            XI = 65535 !== AI;
          return {
            words: ` ${eI}${XI?` program ${(0,KI.e)(AI)}`:""}`,
            instance: String(LI),
            group: String(II),
            gpuDetails: XI ? {
              glError: eI,
              program: String(AI)
            } : {
              glError: eI
            }
          }
        }
        default:
          return null
      }
    }
    const oI = 2,
      IL = new Map;

    function LL(II) {
      let {
        group: LI,
        instance: eI
      } = II, AI = IL.get(LI);
      return void 0 === AI && (AI = [], IL.set(LI, AI)), !AI.includes(eI) && (AI.length >= oI || (AI.push(eI), !1))
    }

    function eL() {
      return IL.size > 0
    }

    function AL() {
      IL.clear()
    }
  },
  41841: (II, LI, eI) => {
    eI.d(LI, {
      d: () => sI,
      g: () => MI
    });
    var AI = eI(5730),
      XI = eI(5735),
      aI = eI(2416),
      KI = eI(29),
      SI = eI(6514),
      fI = eI(5666),
      GI = eI(936),
      uI = eI(42),
      yI = (eI(5700), eI(5710));
    const TI = "lowFullModelDraw";

    function HI() {
      const II = (0, GI.x)(),
        LI = null === II ? void 0 : function(II) {
          return "adreno_6" === II ? (0, yI.f)() ? .1 : 1 : "adreno_7" === II ? .1 : void 0
        }(II);
      return void 0 !== LI && function() {
        const II = uI.g.getItem(TI);
        if ("number" === typeof II && II >= 0 && II < 1) return II;
        const LI = Math.random();
        return uI.g.setItem(TI, LI), LI
      }() >= LI
    }
    var vI = eI(7679),
      cI = eI(41843),
      JI = eI(41846),
      BI = eI(10129);

    function hI(II, LI) {
      const eI = JI.p[LI.policy];
      if (void 0 !== LI.builtIn) return II.setShaderPackPreset((0, AI.g)(LI.builtIn, LI.plantless), eI);
      const XI = (0, BI.b)(LI.variants);
      return II.setShaderPack(XI.variantFlags, XI.hooks, XI.moduleCodes, (0, JI.F)(LI.layers), eI, LI.keepCircleShadows)
    }
    var pI = eI(41852);
    const zI = 0,
      dI = 1,
      CI = 2,
      wI = 3,
      mI = 4,
      UI = "shaderPack:failedToCompile";
    class sI extends Error {
      constructor(II) {
        super(`the shader pack can't run in this game: ${II}`), this.messageKey = II, this.name = "ShaderPackJoinError"
      }
    }
    let WI = !1;
    const FI = "strict";

    function lI(II) {
      var LI;
      return null !== (LI = II.harnessPolicy) && void 0 !== LI ? LI : FI
    }
    class nI {
      constructor(II) {
        this.deps = II, this.pagePack = void 0, this.loaded = null, this.policy = FI, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = II.load().catch((LI => (II.warn("the shader pack could not load: the game draws without it", LI), {
          status: "none"
        }))).then((async II => (this.loaded = II, "active" === II.status && (this.handOverToPreviews(II.pack, lI(II)), this.policy = await this.homePolicy(II), this.handOver()), II)))
      }
      async join(II) {
        this.leave();
        const LI = this.game,
          [eI, aI] = await Promise.all([this.pagePack, this.policyOf(II)]);
        if (LI !== this.game || "none" === eI.status || WI) return null;
        const KI = "active" === eI.status ? (0, AI.s)(eI.pack, aI) : (0, XI.p)(eI.variants, aI);
        if (KI && "active" === eI.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (KI) {
          const II = this.cantRun(eI, aI);
          if (null !== II) return II
        } else if ("blocked" === eI.status || null === this.packCore()) return null;
        return this.policy = aI, this.handOver(), KI && this.refused ? UI : (this.joined = !0, this.offInThisGame = !KI, null)
      }
      async joinWithoutGame() {
        this.leave();
        const II = await this.pagePack;
        if ("active" !== II.status || WI) return;
        const LI = lI(II);
        LI !== this.policy && (this.policy = LI, this.handOver())
      }
      async replay(II) {
        var LI;
        const eI = this.join(II);
        this.replayGame = this.game;
        const AI = await eI;
        null === AI ? (await (null === (LI = this.deps.looks) || void 0 === LI ? void 0 : LI.ensure(this.joinedGlLook()).catch((II => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", II)
        }))), this.playable()) : this.deps.failInGame(AI, !1)
      }
      cantRun(II, LI) {
        const {
          noWebGpu: eI
        } = this.deps, AI = this.packCore();
        if ("blocked" === II.status) {
          return "shaderPack:failedUnchecked" === II.messageKey && null === AI && eI.noAdapter ? eI.messageKey : II.messageKey
        }
        return this.refused || this.failedPolicies.has(LI) ? UI : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !WI
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const II = this.codeInJoinedGame();
        return null === II ? null : (0, pI.f)(II, this.policy)
      }
      implInJoinedGame() {
        const II = this.codeInJoinedGame();
        return null === II ? null : (0, pI.e)(II)
      }
      codeInJoinedGame() {
        var II;
        return this.runsInJoinedGame() && "active" === (null === (II = this.loaded) || void 0 === II ? void 0 : II.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(UI);
          else {
            null !== this.couldntRun ? this.notify(SI.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [II, LI] of this.fallbackPolicies) LI.has(this.policy) && this.notifyFallback(II)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(II) {
        for (const {
            code: LI,
            detail: eI
          }
          of II) {
          if (LI !== vI.v.RenderShaderPackNotRun) continue;
          const II = 255 & eI;
          if (null === this.deps.looks || II === wI) switch (II) {
            case zI:
              this.refused = !0, this.failed();
              break;
            case dI:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case CI:
            case mI: {
              const LI = II === mI ? "sky" : "model";
              let eI = this.fallbackPolicies.get(LI);
              eI || (eI = new Set, this.fallbackPolicies.set(LI, eI)), eI.add(this.policy), this.playing && this.notifyFallback(LI);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (WI) return;
        WI = !0, this.deps.droppedToClassic();
        const {
          looks: II,
          core: LI,
          previews: eI
        } = this.deps, AI = () => {
          for (const II of [LI, eI]) null !== II && II.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === II) return void AI();
        (async () => {
          for (let eI = 1;; eI++) try {
            return void await II.ensure("classic")
          } catch (LI) {
            if (3 === eI) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", LI);
            await (0, aI.e)(2e3)
          }
        })().finally(AI)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(UI) : this.failedWhileJoining = !0)
      }
      fail(II) {
        const LI = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(II, LI)
      }
      notifyFallback(II) {
        this.notified.has(II) || (this.notified.add(II), this.notify(SI.f[II].notice))
      }
      notify(II, LI) {
        const eI = this.game;
        this.deps.notify(II, (() => eI === this.game && this.joined), LI)
      }
      packCore() {
        const II = this.loaded;
        return null === this.deps.looks || "active" === (null === II || void 0 === II ? void 0 : II.status) && void 0 !== II.pack.builtIn ? this.deps.core : null
      }
      handOver() {
        var II;
        const LI = this.packCore();
        null !== LI && "active" === (null === (II = this.loaded) || void 0 === II ? void 0 : II.status) && (hI(LI, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(II, LI) {
        const {
          previews: eI
        } = this.deps;
        null === eI || null !== this.deps.looks && void 0 === II.builtIn || hI(eI, {
          ...II,
          policy: LI
        })
      }
      homePolicy(II) {
        const LI = this.deps.likelyGame();
        return null !== II.harnessPolicy || null === LI ? Promise.resolve(lI(II)) : this.policyOf(LI)
      }
      policyOf(II) {
        return this.deps.policyOf(II).catch((II => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", II), FI)))
      }
    }
    const DI = "wasmShaderPackNotice";
    let OI = !1;

    function MI(II, LI, XI, aI, GI) {
      let uI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const yI = Promise.all([Promise.resolve().then((() => eI(5681))), Promise.resolve().then((() => eI(5715)))]).then((LI => {
        let [{
          noteShaderPackPresetRenderer: eI
        }, {
          noteShaderPackPresetV2Renderer: AI,
          presetV2RendererOf: XI
        }] = LI;
        eI((() => Promise.resolve(null !== II && "webgpu" === (null === GI || void 0 === GI ? void 0 : GI.backend)))), AI(XI(null !== II, GI))
      })).catch((II => {
        aI("the shader pack preset test could not load", II)
      }));
      return OI || (OI = !0, KI.i.subscribe(DI, (II => {
        let {
          translationKey: LI,
          stillCurrent: eI,
          reasonKey: AI
        } = II;
        eI() && KI.i.zy("chat", (0, SI.j)(LI, AI))
      }))), new nI({
        load: async () => (await yI, async function(II, LI) {
          const {
            shaderPackPage: XI,
            harnessShaderPackMode: aI
          } = await eI.e(162).then((() => eI(42080))), KI = await XI.load();
          if ("active" !== KI.status) return KI;
          const {
            pack: SI
          } = KI;
          if (void 0 !== SI.builtIn) {
            if (null !== II) {
              if (WI) return {
                status: "none"
              };
              try {
                await II.ensure("low")
              } catch (GI) {
                return LI("WebGL2's built-in Low look did not load: the page draws the default's", GI), {
                  status: "none"
                }
              }
            }
            const eI = (0, AI.o)(SI.builtIn) && (null !== II || HI());
            return {
              status: "active",
              pack: {
                builtIn: SI.builtIn,
                plantless: eI
              },
              harnessPolicy: aI()
            }
          }
          const {
            shaderPackTextures: fI
          } = await eI.e(163).then((() => eI(10120)));
          return {
            status: "active",
            pack: {
              variants: SI.variants,
              layers: fI().layers,
              keepCircleShadows: SI.keepCircleShadows
            },
            harnessPolicy: aI()
          }
        }(uI, aI)),
        policyOf: NI,
        likelyGame: cI.j,
        core: II,
        previews: LI,
        noWebGpu: XI,
        notify: (II, LI, eI) => {
          const AI = {
            translationKey: II,
            stillCurrent: LI,
            reasonKey: eI
          };
          KI.i.zy(DI, AI, !0)
        },
        failInGame: (II, LI) => {
          LI && Promise.all([eI.e(162), eI.e(323)]).then((() => eI(44052))).then((II => {
            let {
              reportShaderPackFailedInGame: LI
            } = II;
            LI()
          })).catch((II => {
            aI("the shader pack's failure could not be reported", II)
          })), KI.i.zy(SI.c, II)
        },
        looks: uI,
        droppedToClassic: () => {
          (0, fI.h)(), Promise.all([eI.e(162), eI.e(323)]).then((() => eI(44052))).then((II => {
            let {
              reportLowDroppedToClassic: LI
            } = II;
            LI()
          })).catch((II => {
            aI("the built-in Low's drop to the default look could not be reported", II)
          }))
        },
        warn: aI
      })
    }
    async function NI(II) {
      var LI;
      const [{
        shaderPackPage: AI,
        harnessShaderPackMode: XI
      }, {
        getShaderPackPolicy: aI
      }] = await Promise.all([eI.e(162).then((() => eI(42080))), eI.e(324).then((() => eI(54275)))]);
      return await AI.load(), null !== (LI = XI()) && void 0 !== LI ? LI : aI(II)
    }
  },
  41881: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI,
      g: () => JI,
      h: () => fI,
      k: () => GI,
      n: () => uI,
      q: () => TI
    });
    var AI = eI(41517),
      XI = eI(41884);
    const aI = "atlas:",
      KI = 3e4;
    class SI extends Error {
      constructor(II, LI) {
        super(`fetching ${II} answered HTTP ${LI}`), this.url = II, this.status = LI, this.name = "TerrainTextureFetchError"
      }
    }

    function fI(II) {
      if (!II.startsWith(aI)) return null;
      const LI = Number(II.slice(aI.length));
      return Number.isInteger(LI) && LI >= 0 ? LI : null
    }
    async function GI() {
      const II = await eI.e(9).then((() => eI(39434)));
      return {
        atlasSheets: II.blockAtlasUrls,
        texture: LI => {
          var eI, AI, aI;
          return null !== (eI = null !== (AI = null !== (aI = II.animatedBlockTextures[LI]) && void 0 !== aI ? aI : II.rotatedBlockTextures[LI]) && void 0 !== AI ? AI : XI.e[LI]) && void 0 !== eI ? eI : null
        }
      }
    }
    async function uI(II) {
      const LI = new AbortController,
        eI = setTimeout((() => {
          LI.abort(new DOMException(`${II} took over ${KI} ms`, "TimeoutError"))
        }), KI);
      let AI;
      try {
        const eI = await fetch(II, {
          signal: LI.signal
        });
        if (!eI.ok) throw new SI(II, eI.status);
        AI = await eI.blob()
      } finally {
        clearTimeout(eI)
      }
      const XI = await createImageBitmap(AI, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return TI(XI)
      } finally {
        XI.close()
      }
    }
    const yI = 8192;

    function TI(II) {
      const {
        width: LI,
        height: eI
      } = II, XI = Math.max(1, Math.min(eI, yI)), aI = (0, AI.f)(LI, XI, {
        willReadFrequently: !0
      });
      if (!aI) throw new Error("no 2D context to read the texture back");
      aI.globalCompositeOperation = "copy";
      const KI = new Uint8Array(LI * eI * 4);
      for (let AI = 0; AI < eI; AI += XI) {
        const SI = Math.min(XI, eI - AI);
        aI.drawImage(II, 0, AI, LI, SI, 0, 0, LI, SI), KI.set(aI.getImageData(0, 0, LI, SI).data, AI * LI * 4)
      }
      return {
        width: LI,
        height: eI,
        pixels: KI
      }
    }
    async function HI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uI;
      const AI = [],
        XI = await Promise.all(II.map((async II => {
          var XI, KI;
          const SI = null !== (XI = null === (KI = LI.decoded) || void 0 === KI ? void 0 : KI.call(LI, II)) && void 0 !== XI ? XI : null,
            GI = null === SI ? function(II, LI) {
              if (II.startsWith(aI)) {
                var eI;
                const AI = fI(II);
                return null === AI ? null : null !== (eI = LI.atlasSheets[AI]) && void 0 !== eI ? eI : null
              }
              return LI.texture(II)
            }(II, LI) : null,
            uI = null !== SI && void 0 !== SI ? SI : null === GI ? null : eI(GI);
          if (null === uI) return AI.push({
            name: II,
            url: GI,
            error: new Error(`no URL for terrain texture ${II}`)
          }), null;
          try {
            const LI = await uI;
            if (LI.pixels.byteLength !== LI.width * LI.height * 4) throw new Error(`decoded ${LI.pixels.byteLength} bytes for ${LI.width}x${LI.height} texels`);
            return {
              name: II,
              texture: LI
            }
          } catch (yI) {
            return AI.push({
              name: II,
              url: GI,
              error: yI
            }), null
          }
        }))),
        KI = XI.filter((II => null !== II)),
        SI = new Uint32Array(2 * KI.length);
      KI.forEach(((II, LI) => {
        let {
          texture: eI
        } = II;
        SI[2 * LI] = eI.width, SI[2 * LI + 1] = eI.height
      }));
      return {
        handOver: {
          names: KI.map((II => {
            let {
              name: LI
            } = II;
            return LI
          })),
          textures: KI.map((II => {
            let {
              texture: LI
            } = II;
            return LI.pixels
          })),
          sizes: SI
        },
        failures: AI
      }
    }
    const vI = [2e3, 1e4, 3e4, 6e4, 12e4];

    function cI() {}
    class JI {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vI,
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = II, this.retryMs = LI, this.keepBelow = eI, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GI,
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const AI = ++this.started,
          XI = {
            decode: eI.decode,
            wholeAtlas: eI.wholeAtlas
          };
        return this.loadAndHandOver(LI, XI, II, (() => {
          var II;
          return AI < this.landed || !1 === (null === (II = eI.wanted) || void 0 === II ? void 0 : II.call(eI))
        }), {
          onTaken: (II, eI) => {
            this.landed = AI, this.current = {
              mine: AI,
              sources: LI,
              load: XI,
              my: II,
              failed: eI
            }
          }
        })
      }
      restore(II) {
        var LI;
        const eI = this.current;
        if (null === eI) return Promise.resolve(null);
        if ((null === (LI = this.restoring) || void 0 === LI ? void 0 : LI.mine) === eI.mine) return this.restoring.done;
        const AI = {
          mine: eI.mine,
          done: this.restoreLanded(eI, II).finally((() => {
            this.restoring === AI && (this.restoring = null)
          }))
        };
        return this.restoring = AI, AI.done
      }
      async restoreLanded(II, LI) {
        const eI = () => this.landed !== II.mine,
          {
            my: AI
          } = II;
        if (null !== AI) return this.stopped() ? null : this.core.setTerrainTextures(AI.names, AI.textures, AI.sizes);
        let XI = LI;
        for (let aI = 0;; aI++) {
          const LI = this.retryMs.at(aI),
            AI = {
              allOrNothingExcept: void 0 === LI ? void 0 : II.failed
            },
            KI = await this.loadAndHandOver(II.sources, II.load, XI, eI, AI);
          if (!1 !== KI || void 0 === LI || this.stopped()) return KI;
          if (XI = cI, await new Promise((II => {
              setTimeout(II, LI)
            })), eI()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(II, LI, eI, AI) {
        let XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const aI = this.core.terrainTextureNames();
        var KI;
        if (0 === aI.length) return null === (KI = XI.onTaken) || void 0 === KI || KI.call(XI, null, new Set), !0;
        let SI, GI;
        try {
          SI = await II(), GI = await HI(aI, SI, LI.decode)
        } catch (JI) {
          return AI() ? null : (eI({
            name: null,
            url: null,
            error: JI
          }), !1)
        }
        if (AI() || this.stopped()) return null;
        for (const fI of GI.failures) eI(fI);
        const uI = XI.allOrNothingExcept;
        if (void 0 !== uI && GI.failures.some((II => {
            let {
              name: LI
            } = II;
            return null === LI || !uI.has(LI)
          })) || !0 === LI.wholeAtlas && GI.failures.some((II => {
            let {
              name: LI
            } = II;
            return null === LI || null !== fI(LI)
          }))) return !1;
        const {
          handOver: yI
        } = GI, TI = function(II) {
          return II.textures.reduce(((II, LI) => II + LI.byteLength), 0)
        }(yI) < this.keepBelow, vI = this.core.setTerrainTextures(yI.names, yI.textures, yI.sizes, TI ? void 0 : () => {
          !async function(II, LI) {
            await LI;
            for (const {
                buffer: AI
              }
              of II) {
              const II = AI;
              var eI;
              if (!II.detached) null === (eI = II.transfer) || void 0 === eI || eI.call(II, 0)
            }
          }(yI.textures, SI.heldUntil)
        });
        if (vI) {
          var cI;
          const II = new Set(GI.failures.flatMap((II => {
            let {
              name: LI
            } = II;
            return null === LI ? [] : [LI]
          })));
          null === (cI = XI.onTaken) || void 0 === cI || cI.call(XI, TI ? yI : null, II)
        }
        return vI
      }
    }
  },
  41893: (II, LI, eI) => {
    function AI(II) {
      return "fetch" === II || "timeout" === II || "integrity" === II ? "download" : "browser"
    }
    eI.d(LI, {
      d: () => XI,
      e: () => fI,
      i: () => uI,
      l: () => SI,
      o: () => KI,
      q: () => GI,
      t: () => AI,
      u: () => aI
    });
    const XI = "https://discord.gg/playbloxd";

    function aI(II, LI) {
      return "download" === II ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === II || "noContext" === II || "graphicsLost" === II ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${II}Title`,
        help: `wasmUnsupported:${II}Help${LI?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: LI ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: LI ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === II ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function KI(II, LI) {
      return {
        ...aI(II, LI),
        help: LI ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${II}StillHelp`
      }
    }

    function SI(II) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${II}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function fI(II, LI) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: LI ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: II.code
        },
        discordLink: LI,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function GI() {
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

    function uI(II, LI, eI) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: eI ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: II.reason
        },
        discordLink: null === II.name,
        confirm: LI ? "general:reconnect" : II.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  41763: (II, LI, eI) => {
    eI.d(LI, {
      c: () => fI,
      d: () => GI
    });
    var AI = eI(121),
      XI = eI(6705);
    const aI = "webgpuPipeline";

    function KI(II) {
      return II.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let SI = null;

    function fI() {
      if (null === SI) try {
        II = (0, AI.getBrowserName)(), LI = (0, AI.getBrowserVersion)(), eI = (0, AI.getOperatingSystem)(), XI = (0, AI.getOperatingSystemVersion)(), SI = `${II.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===LI?"unknown":KI(LI)}-${eI}${void 0===XI?"":`_${KI(XI)}`}`
      } catch (aI) {
        console.warn("The user agent couldn't be read for its browser code", aI), SI = "unknown"
      }
      var II, LI, eI, XI;
      return SI
    }

    function GI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const LI = `WGPU-${fI()}`,
        AI = (II, AI) => {
          const {
            reason: KI,
            message: SI
          } = AI, fI = String(SI);
          if ((0, XI.q)(KI, fI)) return;
          const GI = {
            pipeline: null !== II && void 0 !== II ? II : "",
            reason: String(KI),
            browserMessage: fI
          };
          Promise.resolve().then((() => eI(41746))).then((II => {
            let {
              reportCrash: eI
            } = II;
            eI({
              kind: "coreError",
              code: LI,
              site: aI,
              fatal: !1,
              message: `${GI.pipeline} ${GI.reason}: ${GI.browserMessage}`,
              details: GI,
              error: AI
            })
          })).catch((II => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", II)
          }))
        },
        KI = II.createRenderPipelineAsync;
      II.createRenderPipelineAsync = function(II) {
        return KI.call(this, II).catch((LI => {
          throw AI(II.label, LI), LI
        }))
      };
      const SI = II.createComputePipelineAsync;
      II.createComputePipelineAsync = function(II) {
        return SI.call(this, II).catch((LI => {
          throw AI(II.label, LI), LI
        }))
      }
    }
  },
  10129: (II, LI, eI) => {
    eI.d(LI, {
      b: () => WI,
      f: () => FI,
      i: () => mI,
      j: () => wI
    });
    var AI = eI(5735);
    const XI = 8,
      aI = 3,
      KI = 1,
      SI = 2,
      fI = 4,
      GI = 8,
      uI = 16,
      yI = 32,
      TI = 64,
      HI = 128,
      vI = 256,
      cI = 512,
      JI = 1024,
      BI = 2048,
      hI = 16384,
      pI = 32768,
      zI = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", AI.k, AI.g];

    function dI(II) {
      if (!II) return 0;
      const LI = zI.indexOf(II);
      if (LI <= 0) throw new Error(`"${II}" is not a shader pack hook function`);
      return LI
    }

    function CI(II) {
      if (0 === II) return null;
      const LI = zI[II];
      if (void 0 === LI) throw new Error(`${II} is not a shader pack hook function id`);
      return LI
    }

    function wI(II) {
      const LI = AI.d.length;
      return {
        strict: II >= LI,
        program: AI.d[II % LI]
      }
    }

    function mI(II) {
      return Number(II.strict) * AI.d.length + AI.d.indexOf(II.program)
    }

    function UI(II) {
      return "" === II ? [] : II.split(" ")
    }

    function sI(II) {
      if (null === II) return 0;
      if (II === AI.k) return vI;
      if (II === AI.g) return cI;
      throw new Error(`"${II}" is not what bloxdSky calls`)
    }

    function WI(II) {
      const LI = {
        variantFlags: new Uint16Array(XI),
        hooks: new Uint8Array(XI * aI),
        moduleCodes: Array(XI).fill(""),
        reads: Array(2 * XI).fill("")
      };
      for (const eI of II) {
        const II = mI(eI.key),
          AI = (II, LI) => null === eI.hooks.surface || eI.reads.fragment.includes(II) ? 0 : LI;
        LI.variantFlags[II] = (eI.sceneDepth ? KI : 0) | (eI.movesVertices ? SI : 0) | (eI.sunShadow ? fI : 0) | (eI.airShadow ? GI : 0) | (eI.discards ? uI : 0) | AI("localPosition", yI) | AI("enchantSpeed", TI) | AI("enchantTier", HI) | sI(eI.sky) | (eI.noise ? JI : 0) | (eI.stars ? BI : 0) | (eI.texel ? hI : 0) | (eI.skyCells ? pI : 0), LI.hooks[II * aI] = dI(eI.hooks.vertex), LI.hooks[II * aI + 1] = dI(eI.hooks.surface), LI.hooks[II * aI + 2] = dI(eI.hooks.light), LI.moduleCodes[II] = eI.moduleCode, LI.reads[2 * II] = eI.reads.vertex.join(" "), LI.reads[2 * II + 1] = eI.reads.fragment.join(" ")
      }
      if (II.some((II => void 0 !== II.retryModuleCode))) {
        const eI = Array(XI).fill("");
        for (const LI of II) eI[mI(LI.key)] = LI.retryModuleCode ?? "";
        LI.moduleCodes.push(...eI)
      }
      return LI
    }

    function FI(II) {
      const {
        hooks: LI,
        moduleCodes: eI,
        reads: yI
      } = II;
      return Array.from(II.variantFlags, ((II, TI) => {
        const HI = TI * aI,
          zI = eI[XI + TI];
        return {
          key: wI(TI),
          hooks: {
            vertex: CI(LI[HI]),
            surface: CI(LI[HI + 1]),
            light: CI(LI[HI + 2])
          },
          moduleCode: eI[TI],
          sceneDepth: 0 !== (II & KI),
          sunShadow: 0 !== (II & fI),
          airShadow: 0 !== (II & GI),
          movesVertices: 0 !== (II & SI),
          discards: 0 !== (II & uI),
          sky: 0 !== (II & vI) ? AI.k : 0 !== (II & cI) ? AI.g : null,
          noise: 0 !== (II & JI),
          stars: 0 !== (II & BI),
          texel: 0 !== (II & hI),
          skyCells: 0 !== (II & pI),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(eI[TI]),
          reads: {
            vertex: UI(yI[2 * TI]),
            fragment: UI(yI[2 * TI + 1])
          },
          ...zI ? {
            retryModuleCode: zI
          } : {}
        }
      }))
    }
  },
  41846: (II, LI, eI) => {
    eI.d(LI, {
      C: () => fI,
      E: () => KI,
      F: () => pI,
      I: () => JI,
      K: () => BI,
      N: () => hI,
      d: () => XI,
      g: () => AI,
      j: () => cI,
      m: () => HI,
      p: () => zI,
      r: () => uI,
      t: () => yI,
      v: () => aI,
      x: () => GI,
      z: () => SI
    });
    const AI = 3,
      XI = 0,
      aI = 1,
      KI = 2,
      SI = {
        uniform: 3,
        wH: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      fI = 10,
      GI = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      uI = {
        texture: 14,
        sampler: 15
      },
      yI = 256,
      TI = "BloxdPackInputs",
      HI = "bloxdPackInputs",
      vI = [{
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
      cI = 80;

    function JI() {
      const II = vI.map((II => {
          let {
            name: LI,
            type: eI
          } = II;
          return `    ${LI}: ${eI},\n`
        })).join(""),
        LI = `@group(${AI})`,
        eI = uI;
      return `struct ${TI} {\n${II}}\n${LI} @binding(${XI}) var<uniform> ${HI}: ${TI};\n${LI} @binding(${eI.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${LI} @binding(${eI.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function BI() {
      const II = new Uint8Array(yI * yI * 4);
      for (let LI = 0; LI < II.length; LI++) {
        let eI = LI ^ LI >>> 16;
        eI = Math.imul(eI, 2146121005), eI ^= eI >>> 15, eI = Math.imul(eI, 2221713035), II[LI] = (eI ^ eI >>> 16) >>> 24
      }
      return II
    }

    function hI(II, LI) {
      const eI = new DataView(II, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, cI),
        [AI, XI, aI, KI, SI, fI] = vI;
      eI.setFloat32(AI.offset, LI.seconds, !0), eI.setUint32(XI.offset, LI.lit ? 1 : 0, !0);
      for (let GI = 0; GI < 3; GI++) eI.setInt32(aI.offset + 4 * GI, LI.renderOffset[GI], !0), eI.setFloat32(KI.offset + 4 * GI, LI.sunDirection[GI], !0), eI.setFloat32(SI.offset + 4 * GI, LI.eyePosition[GI], !0), eI.setFloat32(fI.offset + 4 * GI, LI.shadowDirection[GI], !0)
    }

    function pI(II) {
      const LI = new Uint32Array(Math.max(1, II.length));
      return II.forEach(((II, eI) => {
        let {
          id: AI,
          rotation: XI
        } = II;
        LI[eI] = 65535 & AI | (3 & XI) << 16
      })), LI
    }
    const zI = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  41899: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI,
      i: () => aI,
      l: () => fI,
      p: () => KI,
      q: () => XI
    });
    const AI = /^alloc_failed (\d+) bytes$/;

    function XI(II, LI) {
      return aI(II, LI) ? `trap=alloc_failed ${LI} bytes` : `trap=${II}`
    }

    function aI(II, LI) {
      return "unreachable" === II && LI > 0
    }

    function KI(II, LI, eI) {
      const AI = function(II) {
        return II instanceof WebAssembly.RuntimeError ? /unreachable/i.test(II.message) ? "unreachable" : /out of bounds/i.test(II.message) ? "out_of_bounds" : "runtime_error" : (II instanceof RangeError || II instanceof Error && "InternalError" === II.name) && /call stack|recursion/i.test(II.message) ? "stack_overflow" : "js_error"
      }(II);
      if ("unreachable" !== AI) return {
        kind: AI,
        panic: null,
        refusedBytes: 0
      };
      const XI = LI(),
        aI = eI();
      return {
        kind: AI,
        panic: aI > 0 ? null : XI,
        refusedBytes: aI
      }
    }
    const SI = 300;

    function fI(II) {
      return II.replace(/\s*\n\s*/g, " / ").slice(0, SI)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);