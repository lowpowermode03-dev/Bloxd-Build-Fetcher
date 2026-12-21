export const id = 189;
export const ids = [189];
export const modules = {
  38522: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => lE,
      c: () => pE
    });
    var uE = XE(981),
      OE = XE(38527);

    function pE() {
      var EE;
      return null !== (EE = (0, uE.z)()) && void 0 !== EE ? EE : "unknown"
    }

    function lE(EE, mE, XE, uE, pE) {
      const lE = null === mE ? "untimed" : `${Math.round(mE)} ms`;
      return `frames stalled, ${XE}, gpu ${(0,OE.d)(pE)}, blocking ${lE}, drawn ${Math.round(EE)} ms apart, timers ${uE.timers}, timer gap ${Math.round(uE.longestGapMs)} ms`
    }
  },
  12858: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE,
      e: () => DE,
      h: () => lE,
      k: () => CE,
      m: () => IE,
      o: () => LE,
      p: () => cE
    });
    var uE = XE(939),
      OE = XE(7094);

    function pE(EE) {
      return lE(EE) === uE.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function lE(EE) {
      return "object" === typeof EE && null !== EE ? EE.code : void 0
    }
    const UE = new Set([uE.e.failedConnectionArgs.code, uE.e.failedConnectionArgs2.code, uE.e.failedConnectionArgs4.code, uE.e.failedConnectionArgs5.code]);

    function DE(EE) {
      return "refused" === (null === EE || void 0 === EE ? void 0 : EE.at) && UE.has(EE.code)
    }
    let qE = 0;

    function CE() {
      return qE++, 1 === qE ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function IE(EE) {
      var mE;
      return null !== (mE = Object.keys(OE.c).find((mE => OE.c[mE] === EE))) && void 0 !== mE ? mE : null
    }

    function cE(EE) {
      return "notWhitelisted" === EE ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const LE = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  38527: (EE, mE, XE) => {
    function uE(EE) {
      return String(EE).replace(/\d/g, (EE => String.fromCharCode(97 + Number(EE))))
    }
    XE.d(mE, {
      d: () => uE
    })
  },
  41424: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE,
      c: () => lE
    });
    var uE = XE(41411);
    const OE = ["boot", "core_ready", "joined"];
    class pE {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = EE, this.frames = mE, this.onOver = XE, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = EE, this.step = XE, this.stepAtMs = EE, mE || this.show(EE), !0)
      }
      reach(EE, mE) {
        !this.open || OE.indexOf(EE) <= OE.indexOf(this.step) || (this.step = EE, this.stepAtMs = mE, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(mE - this.visibleFromMs, 0), this.visibleFromMs = mE, this.gap.restart(mE)))
      }
      pageShown(EE) {
        this.open && null === this.visibleFromMs && this.show(EE)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(EE, mE) {
        var XE, uE, OE, pE;
        const lE = this.startMs;
        if (null === lE || this.over) return null;
        const UE = null === this.visibleFromMs ? 0 : Math.max(mE - this.visibleFromMs, 0);
        if (this.visibleMs + UE < 2e3) return "hidden" !== EE ? this.done() : null !== this.visibleFromMs && (this.hide(mE), this.hides++), null;
        const DE = null === this.visibleFromMs ? null : this.gap.seen(mE),
          qE = {
            end: EE,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + UE,
            visibleMs: this.visibleMs + UE,
            waitedMs: Math.max(mE - lE, 0),
            stepWaitedMs: Math.max(mE - this.stepAtMs, 0),
            hides: this.hides,
            page: null === DE ? "" : this.gap.words(!1, mE),
            seenMs: null !== (XE = null === DE || void 0 === DE ? void 0 : DE.spanMs) && void 0 !== XE ? XE : 0,
            rafs: null !== (uE = null === DE || void 0 === DE ? void 0 : DE.rafs) && void 0 !== uE ? uE : 0,
            timers: null !== (OE = null === DE || void 0 === DE ? void 0 : DE.timers) && void 0 !== OE ? OE : 0,
            timerGapMs: null !== (pE = null === DE || void 0 === DE ? void 0 : DE.longestGapMs) && void 0 !== pE ? pE : 0
          };
        return this.done(), qE
      }
      show(EE) {
        this.visibleFromMs = EE, this.gap.restart(EE), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(EE) {
        if (null === this.visibleFromMs) return;
        const mE = Math.max(EE - this.visibleFromMs, 0);
        this.visibleMs += mE, this.stepVisibleMs += mE, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function lE(EE, mE) {
      const XE = [
        ["", `boot unshown, ${EE.step}, ended ${EE.end}`], ...mE.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...mE.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === mE.videoAd ? [] : [
          [", ", `ad:${mE.videoAd}`]
        ],
        [", ", `step visible ${(0,uE.j)(EE.stepVisibleMs)}`],
        [", ", `visible ${(0,uE.j)(EE.visibleMs)}`], ...EE.page.split(" ").filter((EE => "" !== EE)).map(((EE, mE) => [0 === mE ? ", " : " ", EE])), [", ", `waited ${(0,uE.j)(EE.waitedMs)}`], ...EE.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, uE.g)(XE)
    }
  },
  41436: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => lE,
      d: () => qE,
      h: () => UE,
      i: () => pE
    });
    var uE = XE(939),
      OE = XE(3431);

    function pE(EE) {
      const mE = EE.endsWith(uE.k);
      return {
        text: (mE ? EE.slice(0, -uE.k.length) : EE) || null,
        dropsCache: mE
      }
    }
    const lE = "Either your internet isn't working or this is a bug.";

    function UE(EE, mE) {
      const XE = qE(EE);
      return null !== XE.name && "" === uE.e[XE.name].text && null !== mE ? mE : XE.reason
    }
    const DE = "You were removed from the game.";

    function qE(EE) {
      var mE;
      let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const pE = null !== (mE = Object.keys(uE.e).find((mE => uE.e[mE].code === EE))) && void 0 !== mE ? mE : null;
      if (null === pE) return {
        code: EE,
        name: pE,
        reason: null !== XE && void 0 !== XE ? XE : `${lE}\nCode: ${EE}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: UE,
        canReconnect: qE = !1
      } = uE.e[pE], CE = EE === uE.e.outdatedVersion.code || EE === uE.e.loadRecaptchaError.code;
      return {
        code: EE,
        name: pE,
        reason: "" !== UE ? UE : null !== XE && void 0 !== XE ? XE : EE === uE.e.gameOrPluginKick.code ? DE : `Code: ${EE}`,
        canReconnect: qE,
        automaticallyReconnect: (0, OE.t)(EE),
        requiresRefresh: CE
      }
    }
  },
  41392: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE,
      d: () => CE,
      h: () => lE,
      i: () => OE,
      l: () => UE,
      m: () => qE
    });
    class uE extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function OE(EE) {
      return EE instanceof RangeError && /call stack/i.test(EE.message) || EE instanceof Error && "InternalError" === EE.name && /recursion/i.test(EE.message)
    }
    const pE = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function lE(EE) {
      var mE;
      return EE instanceof WebAssembly.RuntimeError || EE instanceof uE || OE(EE) && pE.test(null !== (mE = EE.stack) && void 0 !== mE ? mE : "")
    }

    function UE(EE, mE) {
      if (lE(EE)) throw EE;
      console.error(mE, EE)
    }

    function DE(EE, mE, XE, OE, pE) {
      if (mE % OE !== 0 || mE + XE > EE.byteLength) throw new uE(`${pE}: ${XE} bytes at ${mE}, ${OE}-aligned, outside ${EE.byteLength} bytes of memory`)
    }

    function qE(EE, mE, XE, uE, OE) {
      return 0 === XE ? null : (DE(mE, XE, uE * EE.BYTES_PER_ELEMENT, EE.BYTES_PER_ELEMENT, OE), new EE(mE, XE, uE))
    }

    function CE(EE, mE, XE, uE, OE) {
      return 0 === mE ? null : (DE(EE, mE, XE, uE, OE), new DataView(EE, mE, XE))
    }
  },
  41495: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE
    });
    const uE = {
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
  41362: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => ME,
      d: () => eE,
      e: () => cE,
      g: () => IE
    });
    const uE = 2e3,
      OE = "unavailable";
    let pE = () => Promise.resolve().then((() => XE(2440))),
      lE = null,
      UE = null,
      DE = qE();

    function qE() {
      let EE = () => {};
      return {
        promise: new Promise((mE => {
          EE = () => {
            mE(null)
          }
        })),
        resolve: EE
      }
    }

    function CE() {
      if (null === lE) {
        const EE = pE();
        lE = EE, EE.then((mE => {
          lE === EE && (UE = mE)
        }), (() => {
          lE === EE && (lE = null)
        }))
      }
      return lE
    }

    function IE() {
      CE().catch((() => {}))
    }

    function cE() {
      DE.resolve()
    }

    function LE(EE, mE, XE, uE) {
      if (null === EE) return {
        errorKind: mE,
        fingerprint: OE,
        dedupe: `${mE}|${uE}`
      };
      const {
        fingerprint: pE
      } = EE.clientErrorKey(mE, XE, uE);
      return {
        errorKind: mE,
        fingerprint: pE,
        dedupe: pE
      }
    }

    function ME(EE, mE, XE, uE) {
      return null === UE ? uE ? (IE(), LE(null, EE, mE, XE)) : null : LE(UE, EE, mE, XE)
    }
    async function eE(EE, mE, XE) {
      let OE;
      const pE = new Promise((EE => {
        OE = setTimeout((() => {
          EE(null)
        }), uE)
      }));
      try {
        return LE(await Promise.race([CE(), pE, DE.promise]), EE, mE, XE)
      } catch {
        return LE(null, EE, mE, XE)
      } finally {
        clearTimeout(OE)
      }
    }
  },
  41354: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      BUILT_IN_ANIMATIONS_SITE: () => um,
      CAMERA_DIRECTOR_SITE: () => qm,
      CORE_ERRORS_SITE: () => YE,
      EVENT_OVERFLOW_SITE: () => Xm,
      FIRST_VIEW_SITE: () => lm,
      GraphicsLostError: () => LX,
      HIDDEN_KILL_RETRY_WORDS: () => Cu,
      HIDDEN_RESTORE_FALLBACK_WORDS: () => qu,
      JOIN_SITE: () => rE,
      LEAVE_SITE: () => ZE,
      MAIN_THREAD_SITE: () => Um,
      MODEL_FEED_SITE: () => dE,
      MODEL_POOL_SITE: () => aE,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => Lm,
      NON_FATAL_REPORTS_PER_SESSION: () => Km,
      PIXEL_N_CHANGE_MEASUREMENT: () => tX,
      PREVIEW_ANIMATIONS_SITE: () => mm,
      QUALITY_STEPS_SITE: () => Cm,
      RENDER_RELOAD_SITE: () => Em,
      REQUEST_DEVICE_SITE: () => Dm,
      TEXTURE_NAMES_SITE: () => tE,
      TEXTURE_PACK_FEED_SITE: () => Om,
      TEXTURE_PACK_SWAP_SITE: () => pm,
      TurnstilePageError: () => jX,
      WASM_LOAD_SITE: () => kE,
      countRenderLost: () => Mu,
      crashError: () => wm,
      crashReportsSettled: () => tm,
      deviceLossFields: () => lX,
      deviceLossWords: () => Du,
      flushCrashReports: () => dm,
      joinFailureCode: () => zX,
      loadRecoveryCode: () => oX,
      lokiTransport: () => Am,
      modelFailureCode: () => fX,
      readTrap: () => qX,
      renderLoss: () => Lu,
      renderReloadMessage: () => Iu,
      reportBootUnshown: () => dX,
      reportCameraDirectorFault: () => uu,
      reportCoreErrors: () => XX,
      reportCrash: () => Gm,
      reportDataLoadFailure: () => Tu,
      reportDisconnect: () => RX,
      reportDroppedRequiredLimits: () => TX,
      reportEventOverflow: () => wX,
      reportFirstViewNoTerrain: () => rX,
      reportFirstViewUnshown: () => ZX,
      reportGlOpenReload: () => yX,
      reportLightFault: () => nX,
      reportLoadRecovery: () => JX,
      reportLoadReload: () => HX,
      reportMainStall: () => aX,
      reportMemoryShed: () => YX,
      reportModelFailure: () => KX,
      reportModelPoolFailure: () => gX,
      reportModelsModuleRetry: () => WX,
      reportNoBackendRetry: () => AX,
      reportPageJoinFailure: () => SX,
      reportPixelNChange: () => Eu,
      reportReconnectGaveUp: () => BX,
      reportRenderRecovery: () => km,
      reportRenderReload: () => Pu,
      reportReplayFault: () => Xu,
      reportStaleBuildReload: () => bu,
      reportStoppedCore: () => IX,
      reportTerrainTextureFailure: () => ou,
      reportTexturePackFeedLoadFailure: () => NX,
      reportTexturePackKeptOut: () => FX,
      reportUnstreamedCoreLoad: () => hX,
      reportUnusedSeat: () => sX,
      reportWorkerLost: () => GX,
      reportWorkerStartTimeout: () => mu,
      reportWorldgenGaveUp: () => VX,
      reportWorldgenLoadFailure: () => xX,
      reportWorldgenWorkerLost: () => vX,
      resetCrashReports: () => EX,
      setCrashAdPreload: () => zm,
      setCrashBackend: () => jm,
      setCrashCoreRecycles: () => Qm,
      setCrashScreen: () => ym,
      setCrashTransport: () => Jm,
      showCrash: () => CX,
      showJoinFailure: () => QX,
      showUnsupported: () => MX,
      unknownSkyWords: () => mX,
      unsupportedCrashScreen: () => eX,
      warmCrashCounts: () => Vm
    });
    var uE = XE(769),
      OE = XE(146),
      pE = XE(930),
      lE = XE(1817),
      UE = XE(1661),
      DE = XE(1663),
      qE = XE(2458),
      CE = XE(981),
      IE = XE(6976),
      cE = XE(2451),
      LE = XE(6720),
      ME = XE(41362),
      eE = XE(7843),
      AE = XE(41371),
      PE = XE(38527),
      oE = XE(3431),
      JE = XE(38522),
      TE = XE(6894),
      yE = XE(848),
      bE = XE(817),
      HE = XE(3436),
      hE = XE(9602),
      jE = XE(1168),
      zE = XE(41383),
      QE = XE(41411),
      SE = XE(41424),
      iE = XE(41428),
      sE = XE(41430),
      RE = XE(41432),
      BE = XE(41340),
      fE = XE(3369),
      KE = XE(3375),
      gE = XE(41459),
      WE = XE(41416),
      xE = XE(41487),
      NE = XE(41500),
      FE = XE(6297),
      wE = XE(41509),
      GE = XE(41281),
      vE = XE(41095),
      nE = XE(41515);
    const VE = "[bloxd-wasm-client]",
      YE = "coreErrors",
      kE = "wasmLoad",
      rE = "join",
      ZE = "leave",
      dE = "modelFeed",
      aE = "modelWorkerPool",
      tE = "textureNames",
      Em = "renderReload",
      mm = "previewAnimations",
      Xm = "eventOverflow",
      um = "builtInAnimations",
      Om = "texturePackFeed",
      pm = "texturePackSwap",
      lm = "firstView",
      Um = "mainThread",
      Dm = "requestDevice",
      qm = "cameraDirector",
      Cm = "qualitySteps",
      Im = 300,
      cm = 64,
      Lm = 8;
    let Mm = 0;
    const em = new Set,
      Am = (EE, mE) => {
        const XE = Sm[EE.kind],
          uE = {
            backend: bm,
            adPreload: Hm,
            coreRecycles: hm
          };
        if (null === XE) return void Pm(EE, mE, uE, null);
        const OE = (0, ME.b)(XE, EE.message, EE.code, EE.fatal);
        null === OE ? Zm("Loki", (async () => {
          Pm(EE, mE, uE, await (0, ME.d)(XE, EE.message, EE.code))
        })) : Pm(EE, mE, uE, OE)
      };

    function Pm(EE, mE, XE, uE) {
      let {
        backend: OE,
        adPreload: pE,
        coreRecycles: lE
      } = XE;
      const {
        kind: UE,
        code: qE,
        site: CE,
        fatal: IE,
        details: LE
      } = EE;
      if (!IE)
        if (null === uE || (0, cE.e)(uE.errorKind) || em.has(uE.dedupe)) {
          if (Mm >= Lm) return;
          Mm++
        } else em.add(uE.dedupe);
      const ME = {
        ...LE,
        kind: UE,
        code: qE,
        site: CE,
        fatal: String(IE),
        backend: OE
      };
      pE && (ME.adPreload = "true"), lE > 0 && (ME.coreRecycles = String(lE)), null !== uE && (ME.errorKind = uE.errorKind, ME.fingerprint = uE.fingerprint), mE instanceof Error && "string" === typeof mE.stack && (ME.causeStack = mE.stack.slice(0, 2e3)), (0, DE.Qy)(wm(EE, mE), ME)
    }
    let om = Am;

    function Jm(EE) {
      const mE = om;
      return om = EE, mE
    }
    let Tm = () => {};

    function ym(EE) {
      const mE = Tm;
      return Tm = EE, mE
    }
    let bm = "unpicked",
      Hm = !1,
      hm = 0;

    function jm(EE) {
      bm = EE
    }

    function zm(EE) {
      Hm = EE
    }

    function Qm(EE) {
      hm = EE
    }
    const Sm = {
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
      im = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      sm = new Set(["unstreamedLoad"]),
      Rm = new Set(["linkCensus", "linksReadAfterView", "pixelNChange"]);

    function Bm(EE) {
      return Rm.has(EE) || sm.has(EE)
    }
    let fm = !1;
    const Km = 20,
      gm = new Map;
    let Wm = 0,
      xm = 0;
    const Nm = new Set,
      Fm = new Set;

    function wm(EE, mE) {
      const XE = Object.assign(new Error(`${EE.code}: ${EE.message}`), {
        name: "WasmClientCrash",
        cause: null !== mE && void 0 !== mE ? mE : void 0
      });
      return mE instanceof Error && mE.stack && (XE.stack = mE.stack), XE
    }

    function Gm(EE) {
      var mE, uE;
      const {
        kind: OE,
        code: pE,
        site: lE,
        fatal: UE,
        message: DE,
        error: CE
      } = EE, IE = !1 !== EE.toTransport && !sm.has(OE), cE = !UE && IE && !Rm.has(OE), LE = {
        kind: OE,
        code: pE,
        site: lE,
        fatal: UE,
        message: DE,
        details: null !== (mE = EE.details) && void 0 !== mE ? mE : {}
      };
      void 0 !== EE.countContext && (LE.countContext = EE.countContext);
      const ME = `${pE}@${lE}${void 0===EE.instance?"":`#${EE.instance}`}${UE?"!":""}`,
        eE = (null !== (uE = gm.get(ME)) && void 0 !== uE ? uE : 0) + 1;
      if (gm.set(ME, eE), 1 === eE && (Bm(OE) || rm((() => {
          const mE = EE.countAs;
          void 0 === mE || Nm.has(mE.errorKind) ? (0, qE.h)(OE, pE, DE) : (0, qE.e)(mE.errorKind, mE.code, `${mE.error.name}: ${mE.error.message}`)
        }))), void 0 !== EE.countAs && 1 === eE && Ym(EE.countAs), eE > 1 ? 0 === (eE & eE - 1) && rm((() => {
          console.warn(`${VE} ${pE} at ${lE} reported ${eE} times`)
        })) : cE && Wm >= Km ? rm((() => {
          console.warn(`${VE} ${OE} ${pE} at ${lE}: ${DE} (not sent: the session's ${Km} went)`, LE.details, null !== CE && void 0 !== CE ? CE : "")
        })) : (cE && Wm++, function(EE, mE, uE, OE) {
          var pE, lE;
          const {
            kind: UE,
            code: DE,
            site: CE,
            fatal: IE,
            message: cE,
            details: LE
          } = EE;
          rm((() => {
            (IE ? console.error : console.warn)(`${VE} ${UE} ${DE} at ${CE}: ${cE}`, LE, null !== mE && void 0 !== mE ? mE : "")
          }));
          const ME = im[UE],
            eE = null !== (pE = null !== (lE = Sm[UE]) && void 0 !== lE ? lE : ME) && void 0 !== pE ? pE : null;
          OE || null === eE || nm((async () => {
            const {
              reportCappedWasmFailure: mE,
              reportUncappedWasmFailure: uE,
              reportWasmFailure: OE
            } = await XE.e(274).then((() => XE(38517))), pE = Rm.has(UE) ? uE : void 0 === ME ? OE : mE, lE = function(EE) {
              let {
                kind: mE,
                site: XE,
                fatal: uE,
                details: OE,
                countContext: pE
              } = EE;
              if ("crash" !== mE) return pE;
              return {
                ...OE,
                site: XE,
                fatal: String(uE)
              }
            }(EE), CE = () => {
              void 0 === lE ? pE(eE, cE, DE) : pE(eE, cE, DE, lE)
            };
            Bm(UE) ? (0, qE.b)(CE) : CE()
          }));
          uE && rm((() => {
            om(EE, mE)
          }))
        }(LE, CE, IE, void 0 !== EE.countAs)), UE) {
        var AE;
        const mE = null !== (AE = EE.screen) && void 0 !== AE ? AE : {
          text: (0, NE.f)(LE, !0),
          reload: !0,
          stillBlocked: null
        };
        rm((() => {
          Tm(mE)
        }))
      }
      return LE
    }

    function nm(EE) {
      Zm("counts", (async () => {
        const {
          peekVisitSessionId: mE
        } = await Promise.resolve().then((() => XE(1246)));
        null !== mE() && (await EE(), fm = !0)
      }))
    }

    function Vm() {
      Promise.all([Promise.resolve().then((() => XE(1246))), XE.e(274).then((() => XE(38517)))]).catch((EE => {
        console.warn(`${VE} the counts' modules didn't load ahead`, EE)
      }))
    }

    function Ym(EE) {
      Nm.has(EE.errorKind) || (Nm.add(EE.errorKind), nm((async () => {
        const {
          reportClientError: mE
        } = await Promise.resolve().then((() => XE(2433)));
        mE(EE.errorKind, EE.error, EE.code, !0, void 0, EE.fields)
      })))
    }

    function km(EE, mE) {
      Zm("render_lost", (async () => {
        const [{
          reportClientError: uE
        }, {
          CAPPED_COUNTS_VISIT_CAP: OE
        }] = await Promise.all([Promise.resolve().then((() => XE(2433))), XE.e(274).then((() => XE(38517)))]);
        uE("render_lost", mE, EE, !0, OE)
      }))
    }

    function rm(EE) {
      try {
        EE()
      } catch (mE) {
        try {
          console.warn(`${VE} could not send a report`, mE)
        } catch {}
      }
    }

    function Zm(EE, mE) {
      try {
        const XE = mE().catch((mE => {
          console.warn(`${VE} could not send the report to ${EE}`, mE)
        })).finally((() => {
          Fm.delete(XE)
        }));
        Fm.add(XE)
      } catch (XE) {
        console.warn(`${VE} could not send the report to ${EE}`, XE)
      }
    }
    async function dm(EE) {
      let mE;
      (0, ME.e)();
      const XE = new Promise((XE => {
        mE = setTimeout(XE, EE)
      }));
      await Promise.race([am(), XE]), clearTimeout(mE)
    }
    async function am() {
      if (await Promise.allSettled([...Fm]), fm) try {
        const {
          flushClientAnalyticsEvents: EE
        } = await Promise.resolve().then((() => XE(2030)));
        await EE()
      } catch (EE) {
        console.warn(`${VE} could not send the counts`, EE)
      }
    }
    async function tm() {
      for (; Fm.size > 0;) await Promise.allSettled([...Fm])
    }

    function EX() {
      gm.clear(), Wm = 0, fm = !1, Mm = 0, em.clear(), xm = 0, Nm.clear(), (0, AE.R)()
    }

    function mX(EE) {
      const mE = "object" === typeof EE && null !== EE ? EE.type : EE;
      return "string" !== typeof mE ? "sky not named" : `sky ${JSON.stringify(Array.from(mE).slice(0,cm).join(""))}`
    }

    function XX(EE, mE, XE, uE, OE, pE) {
      xm += mE;
      for (const {
          code: CE,
          detail: cE
        }
        of EE) {
        var lE, DE, qE;
        const EE = (0, eE.oe)(CE),
          mE = (0, AE.v)(CE, cE),
          LE = mE || (0, AE.o)(CE, cE),
          ME = (0, AE.G)(CE, cE),
          oE = mE ? "CORE-RenderPreviewLinkPending" : LE ? "CORE-RenderLinkPending" : null !== ME ? (0, AE.F)(ME) : `CORE-${EE}`,
          JE = (0, AE.k)(CE, cE),
          TE = null === uE || void 0 === uE ? void 0 : uE(CE, cE),
          yE = void 0 !== (null === JE || void 0 === JE ? void 0 : JE.gpuDetails),
          HE = yE ? null === (lE = (0, bE.q)()) || void 0 === lE ? void 0 : lE.renderer : void 0,
          hE = yE ? ` ${(0,AE.L)()}` : "",
          jE = Array.from([HE && `gpu ${(0,PE.d)(HE)}`, TE].filter(Boolean).join("; ")).slice(0, Im).join(""),
          zE = `core error ${EE}${null!==(DE=null===JE||void 0===JE?void 0:JE.words)&&void 0!==DE?DE:""}${hE}${jE?`: ${jE}`:""}`,
          QE = CE === eE.W.RenderDeviceLost ? pE : void 0,
          SE = {
            errorCode: String(CE),
            detail: String(cE),
            droppedBefore: String(xm),
            wasmBuild: XE.wasm,
            clientVersion: XE.client,
            ...null === JE || void 0 === JE ? void 0 : JE.gpuDetails,
            ...lX(CE, cE),
            ...QE
          };
        if ((0, AE.C)(CE, cE) && (0, IE.h)(), (0, AE.y)(CE, cE)) {
          const EE = (0, AE.T)(CE, cE, AE.c);
          null !== EE && (0, IE.c)(EE);
          const mE = (0, AE.T)(CE, cE, AE.g);
          null !== mE && (0, IE.f)(mE), rm((() => {
            console.info(`${VE} coreError ${oE}: ${zE} (not sent: a session's underwater twins note, no failure)`, SE);
            const EE = (0, AE.V)(CE, cE);
            null !== EE && (0, UE.I)({
              path: EE,
              atMs: performance.now()
            })
          }))
        } else null !== JE && (0, AE.Q)(JE) ? rm((() => {
          console.warn(`${VE} coreError ${oE}: ${zE} (not sent: the session's render warnings of its kind went)`, SE)
        })) : pX(CE) ? rm((() => {
          console.warn(`${VE} coreError ${oE}: ${zE} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, SE)
        })) : Gm({
          kind: LE || "recovered" === ME ? "recovered" : DX(CE, cE),
          code: oE,
          site: YE,
          fatal: !1,
          message: zE,
          details: SE,
          instance: null !== (qE = null === JE || void 0 === JE ? void 0 : JE.instance) && void 0 !== qE ? qE : UX(CE, cE, OE),
          countContext: null !== JE && void 0 !== JE && JE.countContext ? uX(JE.countContext, TE) : QE && OX({
            ...QE
          })
        })
      }
    }

    function uX(EE, mE) {
      const XE = {
          ...EE
        },
        uE = "link_read" === EE.twinsCall ? (0, AE.S)(mE) : null;
      return null !== uE && (XE.twinsProgram = uE), OX(XE)
    }

    function OX(EE) {
      const mE = (0, CE.f)();
      return null !== mE && (EE.gpuFamily = mE), EE
    }

    function pX(EE) {
      if (EE !== eE.W.AudioUnknownSound && EE !== eE.W.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: mE,
        lobbyName: XE
      } = (0, lE.d)();
      return null !== mE && (!!(0, uE.k)(mE) || EE === eE.W.AudioUnknownSound && (0, OE.g)(mE, XE))
    }

    function lX(EE, mE) {
      if (EE !== eE.W.RenderDeviceLost) return;
      const XE = mE >>> eE.ab.LINKS_IN_FLIGHT_SHIFT & eE.ab.LINKS_IN_FLIGHT_MAX,
        uE = mE >>> eE.ab.OLDEST_LINK_SHIFT & eE.ab.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(XE),
        oldestLinkMs: String(uE * eE.ab.OLDEST_LINK_UNIT_MS)
      }
    }

    function UX(EE, mE, XE) {
      if (EE === eE.W.RenderDeviceLost) return null !== XE && void 0 !== XE ? XE : 0 !== (mE & eE.ab.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function DX(EE, mE) {
      return EE === eE.W.JobsHeapGaveUp ? "meshHeap" : (0, AE.r)(EE, mE) ? "linksReadAfterView" : (0, AE.m)(EE, mE) ? "linkCensus" : "coreError"
    }

    function qX(EE) {
      return (0, wE.n)(EE instanceof GE.c ? EE.trap : EE, fE.E, fE._)
    }

    function CX(EE, mE, XE) {
      return cX(EE, mE, XE, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function IX(EE, mE, XE) {
      return cX(EE, mE, XE, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function cX(EE, mE, XE, uE, OE) {
      let {
        memoryDetails: pE = {},
        memoryStep: lE
      } = uE;
      const {
        code: UE,
        details: DE,
        message: qE
      } = (0, zE.G)(EE, mE), CE = [];
      Object.assign(DE, (0, vE.c)(EE.error)), null !== XE && (DE.trapKind = XE.kind, null !== XE.panic && (DE.panic = (0, wE.j)(XE.panic)), XE.refusedBytes > 0 && (DE.refusedAllocation = String(XE.refusedBytes)), CE.push((0, wE.p)(XE.kind, XE.refusedBytes))), void 0 !== lE && CE.push(`memory=${lE}`);
      const IE = EE.error instanceof LX;
      return Gm({
        kind: "crash",
        code: UE,
        site: EE.site,
        fatal: OE,
        message: [...CE, qE].join("; "),
        details: {
          ...DE,
          ...pE,
          ...void 0 === lE ? {} : {
            memoryStep: lE
          }
        },
        error: EE.error,
        screen: IE ? eX("graphicsLost") : void 0 !== lE ? eX("memory") : void 0
      })
    }
    class LX extends Error {}

    function MX(EE, mE, XE) {
      return Gm({
        kind: "unsupported",
        code: mE,
        site: kE,
        fatal: !0,
        message: XE,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: EE,
          status: mE
        },
        screen: eX(EE)
      })
    }

    function eX(EE) {
      const mE = (0, pE.A)(yE.siteUsed),
        XE = (0, NE.q)(EE, mE),
        uE = "noContext" === EE || "graphicsLost" === EE ? (0, NE.n)(EE, mE) : null;
      return {
        text: XE,
        reload: "general:tryAgain" === XE.confirm,
        stillBlocked: uE
      }
    }

    function AX(EE, mE, XE) {
      return Gm({
        kind: "recovered",
        code: "reprobed" === EE ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: kE,
        fatal: !1,
        message: XE,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: mE,
          step: EE
        }
      })
    }
    const PX = 9;

    function oX(EE) {
      const mE = "recovered" === EE.outcome ? "recovered" : "gave_up",
        XE = "load" === EE.step ? `wasm_load_${mE}${EE.oom?"_oom":""}` : `no_context_${mE}`;
      return "recovered" === EE.outcome ? `${XE}_t${Math.min(EE.tries,PX)}` : "load" === EE.step ? `${XE}_${EE.stage}` : XE
    }

    function JX(EE) {
      const {
        step: mE,
        outcome: XE,
        tries: uE,
        detail: OE,
        details: pE = {}
      } = EE, lE = "load" === EE.step ? {
        stage: EE.stage,
        ...EE.oom ? {
          oom: "true"
        } : {}
      } : {};
      return Gm({
        kind: "recovered",
        code: oX(EE),
        site: kE,
        fatal: !1,
        message: OE,
        details: {
          ...pE,
          step: mE,
          outcome: XE,
          tries: String(uE),
          ...lE
        }
      })
    }

    function TX(EE) {
      return Gm({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: Dm,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: EE.join(",")
        }
      })
    }

    function yX(EE) {
      return Gm({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: kE,
        fatal: !1,
        message: EE
      })
    }
    const bX = "reload=wasm";

    function HX(EE, mE, XE) {
      return Gm({
        kind: "unsupported",
        code: mE,
        site: kE,
        fatal: !1,
        message: [bX, XE].join("; "),
        details: {
          cause: EE,
          status: mE,
          fallback: "wasmReload"
        }
      })
    }

    function hX() {
      const {
        code: EE,
        message: mE
      } = FE.b;
      return Gm({
        kind: "unstreamedLoad",
        code: EE,
        site: kE,
        fatal: !1,
        message: mE
      })
    }
    class jX extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function zX(EE) {
      return EE instanceof sE.n ? 0 === EE.code ? "JOIN-matchmake" : `JOIN-${EE.code}` : EE instanceof sE.e ? 0 === EE.code ? `JOIN-${EE.stage}` : `JOIN-${EE.stage}-${EE.code}` : EE instanceof iE.b ? "JOIN-gameCode" : EE instanceof jX ? "JOIN-turnstilePage" : EE instanceof sE.v ? "JOIN-trafficCheck" : EE instanceof hE.d ? "JOIN-timeout" : "JOIN-network"
    }

    function QX(EE, mE) {
      const XE = (0, vE.k)(EE),
        uE = {
          wasmBuild: mE.wasm,
          clientVersion: mE.client
        },
        OE = EE instanceof jX ? {
          text: (0, NE.o)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        pE = (0, RE.h)(EE),
        lE = "expected" !== pE;
      return Gm({
        kind: "join",
        code: zX(EE),
        site: rE,
        fatal: !0,
        message: XE,
        details: uE,
        error: EE,
        screen: OE,
        toTransport: lE,
        instance: pE
      })
    }

    function SX(EE, mE, XE) {
      var uE;
      const OE = (0, RE.h)(EE),
        pE = {
          cause: (EE instanceof sE.e || EE instanceof sE.n) && null !== (uE = EE.serverText) && void 0 !== uE ? uE : "",
          sinceJoinStart: (0, HE.b)(XE.sinceJoinStartMs),
          game: XE.game,
          ...(0, HE.i)(),
          wasmBuild: mE.wasm,
          clientVersion: mE.client
        };
      return Gm({
        kind: "pageJoin",
        code: zX(EE),
        site: rE,
        fatal: !1,
        message: (0, vE.k)(EE),
        details: pE,
        error: EE,
        toTransport: "unrecognised" === OE,
        instance: OE
      })
    }
    const iX = {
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

    function sX(EE, mE) {
      let {
        unused: XE,
        answered: uE,
        uG: OE
      } = EE;
      const {
        code: pE,
        message: lE
      } = iX[XE], UE = {
        unused: XE,
        answered: String(uE),
        uG: String(OE),
        wasmBuild: mE.wasm,
        clientVersion: mE.client
      };
      return Gm({
        kind: "seat",
        code: pE,
        site: rE,
        fatal: !1,
        message: lE,
        details: UE
      })
    }

    function RX(EE, mE, XE) {
      var uE;
      let OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (uE = EE.name) && void 0 !== uE ? uE : String(EE.code);
      const pE = {
          closeCode: String(EE.code),
          recognised: String(null !== EE.name),
          closeReason: XE.closeReason,
          sinceJoined: (0, HE.b)(XE.sinceJoinedMs),
          game: XE.game,
          ...(0, HE.i)(),
          wasmBuild: mE.wasm,
          clientVersion: mE.client
        },
        lE = null === EE.name && !(0, HE.f)(EE.code);
      return Gm({
        kind: "disconnect",
        code: OE,
        site: ZE,
        fatal: !1,
        message: "Left room",
        details: pE,
        toTransport: lE
      })
    }

    function BX(EE, mE) {
      const XE = {
        ...(0, oE.y)(EE),
        wasmBuild: mE.wasm,
        clientVersion: mE.client
      };
      return Gm({
        kind: "disconnect",
        code: `reconnect-${(0,oE.w)(EE)}`,
        site: rE,
        fatal: !1,
        message: "Reconnect failed",
        details: XE
      })
    }

    function fX(EE) {
      return EE.error instanceof KE.f ? `MODEL-${EE.error.status}` : EE.error instanceof gE.i ? "MODEL-ring" : "MODEL-network"
    }

    function KX(EE, mE) {
      const XE = fX(EE),
        uE = `model file ${EE.file} ${EE.startup?"(startup) ":""}could not load`,
        OE = {
          file: String(EE.file),
          url: EE.url,
          wasmBuild: mE.wasm,
          clientVersion: mE.client
        };
      return Gm({
        kind: EE.startup ? "model" : "modelLate",
        code: XE,
        site: dE,
        fatal: EE.startup,
        message: uE,
        details: OE,
        error: EE.error
      })
    }

    function gX(EE, mE) {
      const XE = {
        wasmBuild: mE.wasm,
        clientVersion: mE.client
      };
      return Gm({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: aE,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: XE,
        error: EE
      })
    }

    function WX(EE, mE, XE) {
      const uE = {
        delayMs: String(mE),
        wasmBuild: XE.wasm,
        clientVersion: XE.client
      };
      EE instanceof KE.f && (uE.status = String(EE.status));
      return Gm({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: aE,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: uE,
        error: EE
      })
    }

    function xX(EE, mE) {
      const XE = {
        wasmBuild: mE.wasm,
        clientVersion: mE.client
      };
      return Gm({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: zE.z,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: XE,
        error: EE
      })
    }

    function NX(EE, mE) {
      const XE = {
        wasmBuild: mE.wasm,
        clientVersion: mE.client
      };
      return Gm({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: Om,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: XE,
        error: EE
      })
    }

    function FX(EE, mE, XE, uE) {
      const OE = {
        wasmBuild: uE.wasm,
        clientVersion: uE.client
      };
      return Gm({
        kind: "texturePackKeptOut",
        code: (0, LE.e)("wasm", EE, mE),
        site: pm,
        fatal: !1,
        message: mE.detail,
        details: OE,
        error: XE
      })
    }

    function wX(EE, mE) {
      const {
        frames: XE,
        acks: uE,
        mask: OE,
        outcome: pE
      } = EE, lE = {
        frames: String(XE),
        acks: String(uE),
        mask: String(OE),
        outcome: null !== pE && void 0 !== pE ? pE : "resynced",
        wasmBuild: mE.wasm,
        clientVersion: mE.client
      };
      return Gm({
        kind: "recovered",
        code: "rejoined" === pE ? "CORE-eventOverflowRejoin" : "failed" === pE ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: Xm,
        fatal: !1,
        message: `the event buffer refused records in ${XE} frames`,
        details: lE
      })
    }

    function GX(EE, mE, XE) {
      return Gm({
        kind: "recovered",
        code: "CORE-workerLost",
        site: EE,
        fatal: !1,
        message: `a ${EE} worker was lost`,
        details: {
          reason: mE,
          wasmBuild: XE.wasm,
          clientVersion: XE.client
        }
      })
    }

    function vX(EE, mE, XE, uE) {
      const OE = {
          reason: EE,
          pageBuild: uE.build,
          pageAgeMin: String(Math.floor(uE.ageMs / 6e4)),
          wasmBuild: XE.wasm,
          clientVersion: XE.client
        },
        pE = mE ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return Gm({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: zE.z,
        fatal: !1,
        message: pE,
        details: OE
      })
    }

    function nX(EE, mE, XE) {
      const uE = {
        wasmBuild: XE.wasm,
        clientVersion: XE.client
      };
      return Gm({
        kind: "recovered",
        code: EE,
        site: zE.n,
        fatal: !1,
        message: mE,
        details: uE
      })
    }

    function VX(EE, mE) {
      const XE = {
        lastReason: EE,
        wasmBuild: mE.wasm,
        clientVersion: mE.client
      };
      return Gm({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: zE.z,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: XE
      })
    }

    function YX(EE, mE, XE) {
      return Gm({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: zE.k,
        fatal: !1,
        message: `${(0,BE.r)(EE)}: the session shed load`,
        details: {
          cause: EE,
          ...mE,
          wasmBuild: XE.wasm,
          clientVersion: XE.client
        }
      })
    }

    function kX(EE, mE, XE, uE) {
      var OE, pE;
      return {
        game: EE,
        cause: mE,
        census: null === XE ? "none" : JSON.stringify(XE),
        gpu: null !== (OE = null === (pE = (0, bE.q)()) || void 0 === pE ? void 0 : pE.renderer) && void 0 !== OE ? OE : "",
        browser: (0, AE.L)(),
        wasmBuild: uE.wasm,
        clientVersion: uE.client
      }
    }

    function rX(EE, mE, XE, uE) {
      const OE = (0, AE.N)(),
        pE = {
          ...kX(EE, mE, XE, uE),
          renderWarned: String(OE)
        },
        lE = `first view drew no whole terrain in ${WE.g/1e3} s, ${mE}${OE?", render warned":""}`;
      return Gm({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: lm,
        fatal: !1,
        message: lE,
        details: pE
      })
    }

    function ZX(EE, mE, XE, uE, OE) {
      const pE = {
          ...kX(EE, XE.cause, uE, OE),
          waitedMs: String(Math.round(mE.waitedMs)),
          visibleMs: String(Math.round(mE.visibleMs)),
          drawnMs: String(Math.round(mE.drawnMs)),
          frames: String(mE.frames),
          renderPending: String(XE.renderPending),
          viewWait: null === XE.wait ? "none" : XE.wait.slice(0, 6).join(",")
        },
        lE = (0, QE.i)(mE, XE);
      return Gm({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: lm,
        fatal: !1,
        message: lE,
        details: pE
      })
    }

    function dX(EE, mE, XE, uE) {
      var OE, pE;
      const lE = {
          game: EE,
          step: mE.step,
          end: mE.end,
          matchmaking: String(XE.matchmaking),
          pack: String(XE.pack),
          videoAd: XE.videoAd,
          stepVisibleMs: String(Math.round(mE.stepVisibleMs)),
          visibleMs: String(Math.round(mE.visibleMs)),
          stepWaitedMs: String(Math.round(mE.stepWaitedMs)),
          waitedMs: String(Math.round(mE.waitedMs)),
          hides: String(mE.hides),
          seenMs: String(Math.round(mE.seenMs)),
          rafs: String(mE.rafs),
          timers: String(mE.timers),
          timerGapMs: String(Math.round(mE.timerGapMs)),
          gpu: null !== (OE = null === (pE = (0, bE.q)()) || void 0 === pE ? void 0 : pE.renderer) && void 0 !== OE ? OE : "",
          browser: (0, AE.L)(),
          wasmBuild: uE.wasm,
          clientVersion: uE.client
        },
        UE = (0, SE.c)(mE, XE);
      return Gm({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: lm,
        fatal: !1,
        message: UE,
        details: lE
      })
    }

    function aX(EE, mE, XE, uE, OE) {
      const pE = (0, JE.c)(),
        lE = (0, JE.b)(EE, mE, XE, uE, pE),
        UE = {
          gpuModel: pE,
          wasmBuild: OE.wasm,
          clientVersion: OE.client
        };
      return Gm({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: Um,
        fatal: !1,
        message: lE,
        details: UE
      })
    }
    const tX = "pixel_n_change";

    function Eu(EE, mE, XE, uE) {
      const OE = "CORE-pixelNChange";
      (0, DE.logClientMeasurement)(tX, uE, {
        ...XE,
        code: OE,
        message: mE
      });
      const pE = {
        ...XE,
        ...Object.fromEntries(Object.entries(uE).map((EE => {
          let [mE, XE] = EE;
          return [mE, String(XE)]
        })))
      };
      return Gm({
        kind: "pixelNChange",
        code: OE,
        site: Cm,
        fatal: !1,
        message: mE,
        details: pE,
        instance: EE,
        toTransport: !1
      })
    }

    function mu(EE, mE, XE) {
      return Gm({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: EE,
        fatal: !1,
        message: `a ${EE} worker did not start`,
        details: {
          waitedMs: String(Math.round(mE)),
          wasmBuild: XE.wasm,
          clientVersion: XE.client
        }
      })
    }

    function Xu(EE, mE, XE) {
      return Gm({
        kind: "recovered",
        code: "CORE-replayFault",
        site: EE,
        fatal: !1,
        message: `the replay's ${EE} failed`,
        details: {
          wasmBuild: XE.wasm,
          clientVersion: XE.client
        },
        error: mE
      })
    }

    function uu(EE, mE) {
      const XE = {
          wasmBuild: mE.wasm,
          clientVersion: mE.client
        },
        uE = EE instanceof Error ? EE.message : String(EE);
      return Gm({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: qm,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: XE,
        instance: uE,
        error: EE
      })
    }
    const Ou = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function pu(EE) {
      if (0 === EE) return "none";
      const mE = [60, 600, 3600].find((mE => EE < mE));
      return void 0 === mE ? "ge3600" : `lt${mE}`
    }

    function lu(EE, mE) {
      return null === EE ? "unbound" : (0, TE.h)(mE - EE)
    }
    const Uu = ["first", "second", "third"];

    function Du(EE, mE) {
      var XE;
      let uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [arguments.length > 4 && void 0 !== arguments[4] && arguments[4] ? "light" : "", OE > 0 ? `hidden restore ${null!==(XE=Uu[OE-1])&&void 0!==XE?XE:(0,PE.d)(String(OE))}` : "", 0 !== (EE & eE.ab.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (EE & eE.ab.LINKS_RUNNING) ? "links running" : "", `frames ${(0,PE.d)(pu(EE&eE.ab.FRAMES))}`, `up ${(0,PE.d)(lu(mE,uE))}`].filter(Boolean).join(", ")
    }
    const qu = ", hidden restore fell back: ",
      Cu = ", reloading on webgpu after a hidden gpu process kill";

    function Iu(EE, mE, XE) {
      const uE = "lost" === mE && void 0 !== XE ? ` (${XE})` : "";
      return `the ${EE} ${Ou[mE]}${uE}`
    }
    const cu = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function Lu(EE, mE, XE, uE) {
      var OE;
      let {
        restoreLost: pE = !1,
        adapterRemembered: lE = !1,
        hiddenKillRetry: UE = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, DE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const qE = null === XE || void 0 === XE ? void 0 : XE.message,
        CE = "pipeline_failed" === mE ? mE : XE instanceof jE.f ? "timeout" : (0, TE.q)("frames_refused" === mE, "string" === typeof qE ? qE : "", "destroyed" === Au(XE)),
        IE = null === uE.boundAtMs ? "unbound" : `up${(0,TE.e)(DE-uE.boundAtMs)}`,
        cE = null === uE.adapter ? "no adapter" : (0, TE.o)(uE.adapter),
        LE = `${!0===uE.indirectHangs?" ih":""}${!0===uE.restoresSkipped?" nr":""}${pE?" rl":""}${lE?" ar":""}${UE?" hk":""}`,
        ME = `${CE} ${(0,jE.g)()?"hidden":"visible"} ${IE}${LE} ${cE}`;
      if ("webgpu" !== EE || "lost" !== mE && "frames_refused" !== mE) return {
        detail: ME,
        count: void 0
      };
      return {
        detail: ME,
        count: {
          errorKind: "render_lost",
          error: new Error(ME),
          code: (0, TE.w)(CE, null !== (OE = uE.boundAtMs) && void 0 !== OE ? OE : DE, DE).code,
          fields: {
            renderBackend: nE.e.webgpu
          }
        }
      }
    }

    function Mu(EE, mE, XE) {
      const {
        count: uE
      } = Lu("webgpu", EE, mE, XE);
      void 0 !== uE && Ym(uE)
    }
    const eu = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function Au(EE) {
      var mE;
      return null !== (mE = EE instanceof Error ? EE.reason : void 0) && void 0 !== mE ? mE : ""
    }

    function Pu(EE, mE, uE) {
      var OE, pE, lE, UE, DE;
      let {
        from: qE,
        cause: IE = "lost",
        restoreLost: cE = !1,
        adapterRemembered: LE = !1,
        error: ME,
        context: eE = cu,
        session: oE = eu,
        hiddenRestores: JE = 0,
        hiddenKillRetry: bE = !1,
        hiddenRestoreFallback: HE = null
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, hE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: jE,
        count: zE
      } = Lu(EE, IE, ME, eE, {
        restoreLost: cE,
        adapterRemembered: LE,
        hiddenKillRetry: bE
      }, hE), QE = {
        reloadFrom: null !== qE && void 0 !== qE ? qE : "",
        losses: String(mE),
        cause: IE,
        detail: jE,
        vendor: null !== (OE = null === (pE = eE.adapter) || void 0 === pE ? void 0 : pE.vendor) && void 0 !== OE ? OE : "",
        architecture: null !== (lE = null === (UE = eE.adapter) || void 0 === UE ? void 0 : UE.architecture) && void 0 !== lE ? lE : "",
        indirectHangs: String(eE.indirectHangs),
        restoresSkipped: String(eE.restoresSkipped),
        restoreLost: String(cE),
        adapterRemembered: String(LE),
        lossReason: Au(ME),
        hiddenRestores: String(JE),
        hiddenKillRetry: String(bE),
        hiddenRestoreFallback: null !== HE && void 0 !== HE ? HE : "",
        samples: String(oE.samples),
        sunShadows: String(oE.sunShadows),
        renderDistance: String(oE.renderDistance),
        gpuFamily: null !== (DE = (0, CE.f)()) && void 0 !== DE ? DE : "",
        browser: (0, AE.L)(),
        siteUsed: yE.siteUsed,
        wasmBuild: uE.wasm,
        clientVersion: uE.client
      }, SE = "webgpu" !== EE && void 0 !== qE ? function(EE, mE, XE, uE) {
        return `: ${EE}, ${mE?"restore lost":"not restored"}, up ${(0,PE.d)(lu(XE,uE))}`
      }(qE, cE, eE.boundAtMs, hE) : "", iE = bE ? Cu : "", sE = null === HE ? "" : `${qu}${HE.replaceAll("_"," ")}`, RE = `${Iu(EE,IE)}${SE}${sE}${iE}`, BE = Gm({
        kind: "recovered",
        code: "CORE-renderLost",
        site: Em,
        fatal: !1,
        message: RE,
        details: QE,
        error: ME,
        countAs: zE
      });
      return Zm("ga", (async () => {
        const {
          logError: mE
        } = await Promise.resolve().then((() => XE(5875))), uE = `${TE.c["webgpu"===EE?"WebGPU":"WebGL2"]}\n Error: ${jE}`;
        mE("warning", uE), mE("error", uE)
      })), BE
    }

    function ou(EE, mE) {
      var XE, uE;
      const OE = null === EE.name ? "TEXTURE-sources" : null === EE.url ? "TEXTURE-nourl" : EE.error instanceof xE.e ? `TEXTURE-${EE.error.status}` : "TEXTURE-network",
        pE = null === EE.name ? "terrain textures could not load" : `terrain texture ${EE.name} could not load`,
        lE = {
          texture: null !== (XE = EE.name) && void 0 !== XE ? XE : "",
          url: null !== (uE = EE.url) && void 0 !== uE ? uE : "",
          wasmBuild: mE.wasm,
          clientVersion: mE.client
        };
      return Gm({
        kind: "terrainTexture",
        code: OE,
        site: zE.w,
        fatal: !1,
        message: pE,
        details: lE,
        error: EE.error
      })
    }
    const Ju = {
      previewAnimations: {
        site: mm,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: um,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function Tu(EE, mE, XE, uE) {
      const {
        site: OE,
        prefix: pE,
        name: lE
      } = Ju[EE], {
        stage: UE,
        error: DE
      } = XE;
      return Gm({
        kind: EE,
        code: "decode" === UE ? null === DE ? `${pE}-decode` : `${pE}-trap` : DE instanceof KE.f ? `${pE}-${DE.status}` : `${pE}-network`,
        site: OE,
        fatal: !1,
        message: "decode" === UE ? `${lE} did not decode` : `${lE} could not load`,
        details: {
          url: mE,
          wasmBuild: uE.wasm,
          clientVersion: uE.client
        },
        error: DE
      })
    }
    const yu = "staleBuild";

    function bu(EE, mE, XE) {
      const uE = {
          failedSite: EE.site,
          url: EE.url,
          from: EE.from,
          sameBuild: String(EE.from === mE),
          reloadMs: String(Math.max(0, Date.now() - EE.at)),
          wasmBuild: XE.wasm,
          clientVersion: XE.client
        },
        OE = `reloaded into a newer build after ${EE.site} failed to load: ${EE.error}`;
      return Gm({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: yu,
        fatal: !1,
        message: OE,
        details: uE
      })
    }
  },
  41467: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE,
      c: () => pE,
      e: () => lE
    });
    var uE = XE(41090);
    const OE = {
      horizontal: 2,
      vertical: 2
    };

    function pE(EE) {
      return EE()
    }

    function lE(EE, mE) {
      return null === mE ? EE : {
        horizontal: Math.min(EE.horizontal, mE.horizontal),
        vertical: Math.min(EE.vertical, mE.vertical)
      }
    }
    class UE {
      constructor(EE, mE, XE, uE) {
        let pE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = EE, this.signals = mE, this.clock = XE, this.onCeiling = uE, this.log = pE, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = EE => this.pacing() || this.held ? new Promise(((mE, XE) => {
          this.queue.push((() => {
            let uE;
            try {
              uE = EE()
            } catch (OE) {
              uE = Promise.reject(OE)
            }
            return uE.then(mE, XE)
          })), this.pump()
        })) : EE(), this.ceiling = EE ? {
          ...OE
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const EE = this.reachableTarget();
        this.setCeiling(null !== EE && DE(OE, EE) ? null : {
          ...OE
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (EE ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(EE) {
        this.target = {
          ...EE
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
          generation: EE
        } = this;
        return mE => EE !== this.generation ? new Promise((() => {})) : this.pace(mE)
      }
      check() {
        if (null === this.joinedAt) return;
        const EE = this.clock.now(),
          mE = EE - this.joinedAt,
          XE = mE >= 36e4,
          uE = XE ? !this.gcHigh() : this.calm();
        mE >= 3e4 && this.signals.markBaseline(), EE - this.lastLogAt >= 3e4 && (this.lastLogAt = EE, this.logState(mE)), !this.loadsReleased && mE >= 18e4 && uE && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(mE/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: OE
        } = this, pE = this.reachableTarget(), lE = this.signals.sheds() > this.shedsAtJoin;
        if (lE && null !== OE && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(mE/1e3)} s after the join`)), null !== OE && null !== pE && !lE && uE && mE >= 9e4 && EE - this.lastStepAt >= 3e4) {
          var UE;
          const uE = function(EE, mE) {
            return EE.horizontal < mE.horizontal ? {
              horizontal: EE.horizontal + 1,
              vertical: EE.vertical
            } : EE.vertical < mE.vertical ? {
              horizontal: EE.horizontal,
              vertical: EE.vertical + 1
            } : null
          }(OE, pE);
          null === uE ? (this.lastStepAt = EE, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(mE/1e3)} s after the join`)) : (XE || (null !== (UE = this.signals.headroomBytes()) && void 0 !== UE ? UE : 1) > 0) && (this.lastStepAt = EE, this.rings++, this.setCeiling(DE(uE, pE) ? null : uE), this.log(`ring ${this.rings} up: render distance [${uE.horizontal}, ${uE.vertical}] of [${pE.horizontal}, ${pE.vertical}], ${Math.round(mE/1e3)} s after the join${XE?" (backstop)":""}`))
        }
        var qE;
        if (this.loadsReleased && (null === this.ceiling || lE)) return this.log(`done ${Math.round(mE/1e3)} s after the join: rings ${this.rings}`), null === (qE = this.stopCheck) || void 0 === qE || qE.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var EE;
        null === (EE = this.stopCheck) || void 0 === EE || EE.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(EE) {
        const mE = this.signals.gc(),
          XE = this.signals.headroomBytes(),
          OE = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(EE/1e3)} s: rings ${this.rings}, ceiling ${OE}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===mE?"-":mE.full30s}${!0===(null===mE||void 0===mE?void 0:mE.high)?" high":""}, headroom ` + (null === XE ? "-" : `${Math.round(XE/uE.f)} MiB`))
      }
      snapshot() {
        var EE, mE;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (EE = null === (mE = this.ceiling) || void 0 === mE ? void 0 : mE.horizontal) && void 0 !== EE ? EE : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const EE = this.signals.gc();
        return null === EE || EE.full30s <= 1 && !EE.high
      }
      gcHigh() {
        var EE;
        return !0 === (null === (EE = this.signals.gc()) || void 0 === EE ? void 0 : EE.high)
      }
      setCeiling(EE) {
        this.ceiling = EE, this.onCeiling(null === EE ? null : {
          ...EE
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var EE, mE, XE;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (EE = this.stopCheck) || void 0 === EE || EE.call(this), this.stopCheck = null, null !== this.ceiling && (mE = this.ceiling, XE = OE, mE.horizontal === XE.horizontal && mE.vertical === XE.vertical) || this.setCeiling({
          ...OE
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
        const EE = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!EE || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const EE = this.clock.now();
            if (this.pressureSince ??= EE, EE - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const EE = this.queue.shift();
          if (void 0 === EE) return;
          this.start(EE)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var EE;
        null === (EE = this.stopPump) || void 0 === EE || EE.call(this), this.stopPump = null
      }
      start(EE) {
        this.running++;
        const {
          generation: mE
        } = this;
        let XE = !1,
          uE = null;
        const OE = () => {
          var EE;
          XE || (XE = !0, null === (EE = uE) || void 0 === EE || EE(), mE === this.generation && (this.running--, this.pump()))
        };
        uE = this.clock.after(1e4, OE), EE().finally(OE)
      }
    }

    function DE(EE, mE) {
      return mE.horizontal <= EE.horizontal && mE.vertical <= EE.vertical
    }
  },
  41416: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE,
      g: () => OE,
      k: () => lE,
      m: () => DE
    });
    var uE = XE(7849);
    const OE = 3e4,
      pE = 900;

    function lE(EE, mE) {
      const XE = null === EE ? 0 : mE - EE;
      return XE <= pE ? XE : 0
    }
    class UE {
      constructor(EE) {
        this.AI = EE, this.waitedMs = 0, this.lastMs = null
      }
      frame(EE, mE) {
        return !!mE || (this.waitedMs += lE(this.lastMs, EE), this.lastMs = EE, !(this.waitedMs < OE) && (this.AI(), !0))
      }
    }

    function DE(EE, mE) {
      return 0 === (EE & uE.fb.ChunkRequested) ? "no_chunk_request" : 0 === (EE & uE.fb.ChunkStored) ? "chunk_not_stored" : 0 === (EE & uE.fb.MeshLanded) ? "not_meshed" : null === mE ? "no_frame_drawn" : 0 === mE.terrainParts ? "no_terrain_parts" : mE.terrainCompiling > 0 ? "terrain_compiling" : mE.terrainOpaque + mE.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  41411: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE,
      d: () => lE,
      g: () => IE,
      i: () => CE,
      j: () => qE
    });
    var uE = XE(937),
      OE = XE(41416);
    const pE = ["view", "startup", "skipped"];

    function lE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE;
      return 0 === EE.clientWidth || 0 === EE.clientHeight || 0 === mE.width || 0 === mE.height
    }

    function UE(EE) {
      if (null === EE) return "none";
      const [mE, XE, uE, OE] = EE, pE = [
        ["link", mE],
        ["terrain", XE],
        ["held", uE],
        ["other", OE]
      ];
      let lE = "none",
        UE = 0;
      for (const [DE, qE] of pE) qE > UE && (lE = DE, UE = qE);
      return lE
    }
    class DE {
      constructor(EE) {
        this.gap = EE, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(EE, mE) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = EE, mE || this.pageShown(EE))
      }
      pageShown(EE) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = EE, this.gap.restart(EE))
      }
      animationFrame(EE, mE, XE) {
        !this.open || null === this.visibleFromMs || EE <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === mE ? this.gap.paced() : "skipped" === mE ? this.undrawn.skipped++ : "none" === mE && this.undrawn[XE ? "startup" : "view"]++)
      }
      frame(EE) {
        this.open && (this.drawnMs += (0, OE.k)(this.lastFrameMs, EE), this.lastFrameMs = EE, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(EE, mE) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === EE) return this.gap.stop(), null;
        const XE = null === this.visibleFromMs ? null : this.gap.words(!1, mE);
        return this.gap.stop(), {
          end: EE,
          waitedMs: Math.max(mE - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(mE - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: XE
        }
      }
    }

    function qE(EE) {
      return EE < 5e3 ? "brief" : EE < 15e3 ? "short" : EE < 6e4 ? "long" : "very_long"
    }

    function CE(EE, mE) {
      var XE, uE;
      const OE = [...null === EE.page ? [] : EE.page.split(" "), ...pE.filter((mE => EE.undrawn[mE] > 0)).map((EE => `undrawn:${EE}`)), ...mE.canvasEmpty ? ["canvas:empty"] : []];
      return IE([
        ["", `first view unshown, ${mE.cause}, ended ${EE.end}`],
        [", ", 0 === EE.visibleMs ? "visible none" : `visible ${qE(EE.visibleMs)}`],
        [", ", 0 === EE.frames ? "no frames" : `drew ${qE(EE.drawnMs)}`], ...OE.map(((EE, mE) => [0 === mE ? ", " : " ", EE])), [", ", `waited ${qE(EE.waitedMs)}`],
        [", ", mE.bound ? "bound" : "unbound"], ...mE.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", mE.startupLoaded ? "startup in" : "startup out"],
        [", ", mE.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${UE(mE.wait)}${(null!==(XE=null===(uE=mE.wait)||void 0===uE?void 0:uE[4])&&void 0!==XE?XE:0)>0?" gapped":""}`]
      ])
    }

    function IE(EE) {
      let mE = "";
      for (const [XE, OE] of EE) {
        const EE = mE + XE + OE;
        if (EE.length > uE.pb) break;
        mE = EE
      }
      return mE
    }
  },
  41428: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE,
      d: () => PE,
      f: () => eE,
      h: () => AE,
      l: () => cE,
      m: () => LE,
      q: () => CE,
      r: () => IE,
      u: () => ME
    });
    class uE extends Error {
      constructor(EE) {
        super(`the join's code did not load: ${EE instanceof Error?EE.message:String(EE)}`, {
          cause: EE
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === EE || void 0 === EE ? void 0 : EE.request
      }
    }
    let OE = null,
      pE = null,
      lE = null;
    const UE = [];
    let DE = null;

    function qE(EE, mE) {
      try {
        EE(mE)
      } catch (XE) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", XE)
      }
    }

    function CE() {
      return DE
    }

    function IE(EE) {
      null === DE ? UE.push(EE) : qE(EE, DE)
    }

    function cE(EE) {
      return OE ??= Promise.all([XE.e(100), XE.e(131), XE.e(208), XE.e(104), XE.e(249), XE.e(296), XE.e(281), XE.e(129), XE.e(337), XE.e(338), XE.e(109), XE.e(110), XE.e(279), XE.e(253), XE.e(58), XE.e(121), XE.e(340), XE.e(325), XE.e(160), XE.e(295), XE.e(341), XE.e(80)]).then((() => XE(44816))).then((mE => {
        mE.loadAudio(EE), DE = mE;
        for (const EE of UE.splice(0)) qE(EE, mE);
        return mE
      })).catch((EE => {
        throw OE = null, EE
      })), OE
    }
    async function LE(EE, mE) {
      try {
        const XE = await cE(EE);
        await XE.loadClientGame(mE)
      } catch (XE) {
        throw new uE(XE)
      }
    }

    function ME(EE, mE) {
      pE = {
        running: EE,
        shell: mE
      }
    }

    function eE() {
      return lE
    }
    async function AE(EE) {
      const mE = pE;
      if ((null === mE || void 0 === mE ? void 0 : mE.running) !== EE) throw new Error("the core's session has ended");
      const XE = await cE(mE.shell.audio).catch((EE => {
        throw new uE(EE)
      }));
      if (null !== lE) return lE;
      if (pE !== mE || EE.isStopped) throw new Error("the core stopped while the game code loaded");
      if (lE = XE.startGameHost(EE, mE.shell), null === lE) throw new Error("the core's shared tables didn't read, so the game can't start");
      return lE
    }

    function PE() {
      null !== lE && (null !== DE ? DE.endGameHost(lE) : lE.closeGame()), lE = null, pE = null
    }
  },
  41430: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => qE,
      g: () => pE,
      h: () => lE,
      l: () => OE,
      n: () => LE,
      p: () => CE,
      s: () => DE,
      u: () => cE,
      v: () => IE,
      z: () => UE
    });
    var uE = XE(2512);
    const OE = new Uint8Array([12]),
      pE = 2e3,
      lE = 257;

    function UE(EE) {
      const mE = new Uint8Array(4);
      return new DataView(mE.buffer).setUint32(0, EE, !0), mE
    }
    class DE extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class qE extends Error {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          OE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(EE), this.stage = mE, this.code = XE, this.serverText = uE, this.socketOpened = OE, this.name = "JoinError"
      }
    }
    class CE extends Error {
      constructor(EE) {
        super(EE), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class IE extends Error {
      constructor(EE) {
        super((0, uE.e)(EE), {
          cause: EE
        }), this.name = "TrafficCheckError"
      }
    }
    class cE extends Error {
      constructor(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(EE, {
          cause: XE
        }), this.networkLost = mE, this.httpStatus = uE, this.name = "SeatRequestError"
      }
    }
    class LE extends Error {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(EE), this.code = mE, this.serverText = XE, this.name = "MatchmakeError"
      }
    }
  },
  41432: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => AE,
      j: () => PE,
      h: () => eE
    });
    var uE = XE(4518),
      OE = XE(3436),
      pE = XE(12858),
      lE = XE(9602),
      UE = XE(41436);
    const DE = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      qE = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function CE(EE, mE) {
      if (EE instanceof lE.d) return {
        at: DE[mE],
        code: 0
      };
      const XE = (0, pE.h)(EE),
        uE = "number" === typeof XE ? XE : 0;
      return null !== (0, UE.d)(uE).name ? {
        at: "refused",
        code: uE
      } : {
        at: qE[mE],
        code: uE
      }
    }
    var IE = XE(41430),
      cE = XE(41439);
    const LE = "seat reservation expired.",
      ME = "early_leave";

    function eE(EE) {
      if (EE instanceof lE.d) return "expected";
      if (EE instanceof IE.u) return EE.networkLost ? "expected" : "unrecognised";
      if (EE instanceof IE.e) {
        if ("closed" === EE.stage && (0 === EE.code || (0, OE.f)(EE.code))) return "expected";
        if ("roomError" === EE.stage && (EE.serverText === LE || EE.serverText === ME)) return "expected"
      }
      return EE instanceof IE.e || EE instanceof IE.n ? null === (0, UE.d)(EE.code).name ? "unrecognised" : "known" : (0, uE.d)(EE) ? "expected" : EE instanceof IE.v || EE instanceof cE.b ? "known" : "unrecognised"
    }

    function AE(EE) {
      return EE instanceof lE.d ? "timedOut" : "expected" !== eE(EE) || (0, uE.d)(EE) || EE instanceof IE.e && 1001 === EE.code ? void 0 : "failed"
    }

    function PE(EE) {
      return EE instanceof IE.e && "attach" !== EE.stage ? CE(EE, "closed" !== EE.stage || EE.socketOpened ? "socket" : "socket_unopened") : EE instanceof IE.u ? {
        at: "seat_lost",
        code: EE.httpStatus
      } : EE instanceof IE.n || EE instanceof lE.d ? CE(EE, EE instanceof lE.d ? EE.leg : "seat") : void 0
    }
  },
  41444: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => CE,
      f: () => cE,
      h: () => IE
    });
    var uE = XE(51);
    const OE = "wasmJoinWarm",
      pE = 8,
      lE = 64;

    function UE(EE) {
      return "number" === typeof EE && Number.isInteger(EE) && EE >= 0 && EE <= 4294967295
    }

    function DE(EE) {
      if ("object" !== typeof EE || null === EE) return !1;
      const {
        game: mE,
        codes: XE
      } = EE;
      return "string" === typeof mE && "" !== mE && Array.isArray(XE) && XE.every(UE)
    }

    function qE(EE) {
      const mE = EE.getItem(OE);
      return Array.isArray(mE) ? mE.filter(DE).slice(0, pE) : []
    }

    function CE(EE) {
      var mE;
      const XE = qE(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uE.f),
        OE = null === EE ? XE[0] : XE.find((mE => mE.game === EE));
      return Uint32Array.from(null !== (mE = null === OE || void 0 === OE ? void 0 : OE.codes.slice(0, lE)) && void 0 !== mE ? mE : [])
    }

    function IE() {
      var EE, mE;
      return null !== (EE = null === (mE = qE(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uE.f)[0]) || void 0 === mE ? void 0 : mE.game) && void 0 !== EE ? EE : null
    }

    function cE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uE.f;
      const DE = Array.from(mE).filter(UE).slice(0, lE);
      if ("" === EE || 0 === DE.length) return;
      const CE = qE(XE).filter((mE => mE.game !== EE));
      XE.setItem(OE, [{
        game: EE,
        codes: DE
      }, ...CE].slice(0, pE))
    }
  },
  41459: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => qE,
      e: () => CE,
      g: () => ME,
      i: () => cE
    });
    var uE = XE(3375),
      OE = XE(7843),
      pE = XE(41467),
      lE = XE(41474),
      UE = XE(41478),
      DE = XE(41095);
    const qE = 395,
      CE = 2147483648,
      IE = new Uint8Array(0);
    class cE extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class LE extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class ME {
      constructor(EE, mE, XE) {
        var uE, OE, UE, DE, qE;
        let CE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = EE, this.onFailure = XE, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.II = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const IE = null !== (uE = CE.pace) && void 0 !== uE ? uE : pE.c,
          cE = null !== (OE = CE.fetchFile) && void 0 !== OE ? OE : EE => (0, lE.j)(EE);
        this.fetchFile = EE => IE((() => cE(EE))), this.build = (EE, XE) => IE((() => mE(EE, XE))), this.onWritten = null !== (UE = CE.onWritten) && void 0 !== UE ? UE : null, this.onTaken = null !== (DE = CE.onTaken) && void 0 !== DE ? DE : null, this.onPackFileFailed = null !== (qE = CE.onPackFileFailed) && void 0 !== qE ? qE : null, this.startupLeft = new Set(EE.startup);
        for (const pE of EE.startup) this.request(pE)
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
      drawnUrl(EE) {
        return this.drawn.get(EE)
      }
      request(EE) {
        const mE = this.pending.get(EE);
        if (!0 === (null === mE || void 0 === mE ? void 0 : mE.ask)) return;
        const XE = this.zI(EE, !0);
        XE.recheck = void 0 !== mE;
        const uE = this.drawn.get(EE);
        if (void 0 !== uE) return XE.held = !0, XE.recheck = !0, void this.fetch(EE, XE, uE);
        this.fetchWanted(EE, XE)
      }
      async refresh() {
        const EE = ++this.refreshes,
          mE = new Set;
        for (const pE of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const EE of pE) 0 === (EE & lE.f) && mE.add(EE);
        const XE = [...mE];
        let uE;
        try {
          uE = await Promise.all(XE.map((EE => this.wanted(EE))))
        } catch {
          return null
        }
        if (EE !== this.refreshes) return null;
        const OE = {
          resent: 0,
          refetched: 0,
          delivered: XE.filter((EE => this.drawn.has(EE))).length
        };
        return XE.forEach(((EE, mE) => {
          const {
            url: XE,
            inPlaceOf: pE
          } = uE[mE], lE = this.pending.get(EE);
          if (void 0 !== lE) {
            if (lE.held || void 0 === lE.url) return void(lE.recheck = !0);
            if (lE.url === XE) return;
            OE.refetched++;
            const mE = this.zI(EE, lE.ask);
            return mE.recheck = lE.recheck, void this.fetch(EE, mE, XE, pE)
          }
          const UE = this.written.get(EE);
          void 0 === UE ? this.drawn.get(EE) !== (null !== XE && void 0 !== XE ? XE : void 0) && (OE.resent++, this.fetch(EE, this.zI(EE, !1), XE, pE)) : UE.url !== (null !== XE && void 0 !== XE ? XE : "") && (UE.attempt.recheck = !0)
        })), OE
      }
      taken(EE, mE) {
        const XE = new Set,
          uE = new Set;
        for (const OE of Array.from(mE)) 0 === (OE & CE) ? XE.add(OE) : uE.add((OE & ~CE) >>> 0);
        for (const [OE, pE] of this.written) pE.seq > EE || (this.written.delete(OE), XE.has(pE.seq) ? this.refusedFile(OE, pE) : this.takenFile(OE, pE, !pE.empty && !uE.has(pE.seq)))
      }
      takenFile(EE, mE, XE) {
        const {
          attempt: uE
        } = mE;
        if (XE) {
          var OE;
          this.drawn.set(EE, mE.url), this.undrawn.delete(EE), void 0 !== uE.inPlaceOf ? this.refusedPack.set(EE, uE.inPlaceOf) : uE.held || this.refusedPack.delete(EE), null === (OE = this.onTaken) || void 0 === OE || OE.call(this, EE, !0);
          const XE = this.pending.get(EE);
          if (!0 === (null === XE || void 0 === XE ? void 0 : XE.held) && XE.url !== mE.url) {
            const XE = this.zI(EE, !0);
            XE.held = !0, XE.recheck = !0, this.fetch(EE, XE, mE.url)
          }
        } else {
          var pE;
          this.drawn.has(EE) || this.undrawn.add(EE), null === (pE = this.onTaken) || void 0 === pE || pE.call(this, EE, !1)
        }
        uE.recheck && this.resendIfChanged(EE)
      }
      refusedFile(EE, mE) {
        var XE, uE;
        if (null === (XE = this.onTaken) || void 0 === XE || XE.call(this, EE, !1), this.refusedPack.set(EE, mE.url), this.pending.has(EE)) return void(null === (uE = this.onPackFileFailed) || void 0 === uE || uE.call(this, EE, eE(mE.url)));
        const OE = this.zI(EE, mE.attempt.ask);
        OE.recheck = mE.attempt.recheck, this.afterRefusal(EE, OE, mE.url)
      }
      async afterRefusal(EE, mE, XE) {
        var uE;
        let OE;
        try {
          OE = await this.wanted(EE)
        } catch (pE) {
          return void(this.pending.get(EE) === mE && this.giveUp(EE, mE, XE, pE))
        }
        this.pending.get(EE) === mE && (OE.inPlaceOf !== XE ? mE.ask || (null !== (uE = OE.url) && void 0 !== uE ? uE : void 0) !== this.drawn.get(EE) ? this.fetch(EE, mE, OE.url, OE.inPlaceOf) : this.pending.delete(EE) : this.fallBack(EE, mE, XE, eE(XE)))
      }
      zI(EE, mE) {
        const XE = {
          url: void 0,
          ask: mE,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(EE, XE);
        for (let uE = this.ready.length - 1; uE >= 0; uE--) this.ready[uE].file === EE && this.ready.splice(uE, 1);
        return XE
      }
      async wanted(EE) {
        const mE = await this.files.url(EE);
        return null !== mE && this.refusedPack.get(EE) === mE ? {
          url: await this.files.shippedUrl(EE),
          inPlaceOf: mE
        } : {
          url: mE,
          inPlaceOf: void 0
        }
      }
      fetchWanted(EE, mE) {
        const XE = this.files.url(EE);
        XE instanceof Promise ? XE.then((XE => {
          this.fetchFound(EE, mE, XE)
        }), (XE => {
          this.pending.get(EE) === mE && this.giveUp(EE, mE, "", XE)
        })) : this.fetchFound(EE, mE, XE)
      }
      fetchFound(EE, mE, XE) {
        null !== XE && this.refusedPack.get(EE) === XE ? Promise.resolve(this.files.shippedUrl(EE)).then((uE => {
          this.fetch(EE, mE, uE, XE)
        }), (uE => {
          this.pending.get(EE) === mE && this.giveUp(EE, mE, XE, uE)
        })) : this.fetch(EE, mE, XE)
      }
      fetch(EE, mE, XE, uE) {
        this.pending.get(EE) === mE && (mE.url = XE, mE.inPlaceOf = uE, null !== XE ? this.load(EE, mE, XE) : this.buildFile(EE, mE, "", IE))
      }
      load(EE, mE, XE) {
        const uE = this.II.get(EE);
        (null === uE || void 0 === uE ? void 0 : uE.url) !== XE ? this.fetchFile(XE).then((uE => {
          var OE, pE;
          this.pending.get(EE) === mE && (this.keptTotal += uE.byteLength - (null !== (OE = null === (pE = this.II.get(EE)) || void 0 === pE ? void 0 : pE.glb.byteLength) && void 0 !== OE ? OE : 0), this.II.set(EE, {
            url: XE,
            glb: uE
          }), this.buildFile(EE, mE, XE, uE))
        }), (uE => {
          this.pending.get(EE) === mE && this.fallBack(EE, mE, XE, uE)
        })) : this.buildFile(EE, mE, XE, uE.glb)
      }
      buildFile(EE, mE, XE, uE) {
        let OE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const pE = uE.byteLength > 0 && (0, lE.l)(XE) ? (EE | lE.d) >>> 0 : EE;
        this.queueRecord(EE, mE, XE, uE, this.build(pE, uE), OE)
      }
      queueRecord(EE, mE, XE, uE, pE, lE) {
        pE.then((pE => {
          if (this.pending.get(EE) !== mE) return;
          if (OE.D + (0, OE.Ce)(pE.byteLength) > OE.Rc) return void this.ringRefused(EE, mE, XE, new cE(`${AE(XE)}'s record is ${pE.byteLength-UE.d} bytes, past the cmd ring's ${OE.Rc}`), lE);
          const DE = {
            file: EE,
            url: XE,
            payload: pE,
            glb: uE,
            attempt: mE
          };
          lE ? this.ready.unshift(DE) : this.ready.push(DE)
        }))
      }
      async fallBack(EE, mE, XE, uE) {
        var OE;
        let pE = null,
          lE = uE;
        try {
          pE = await this.files.shippedUrl(EE)
        } catch (UE) {
          lE = UE
        }
        this.pending.get(EE) === mE && (null !== pE && pE !== XE ? (null === (OE = this.onPackFileFailed) || void 0 === OE || OE.call(this, EE, uE), mE.ask || this.drawn.get(EE) !== pE ? (mE.url = pE, mE.inPlaceOf = XE, this.load(EE, mE, pE)) : this.pending.delete(EE)) : this.giveUp(EE, mE, XE, lE))
      }
      ringRefused(EE, mE, XE, uE) {
        let OE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, lE.l)(XE) ? this.fallBack(EE, mE, XE, uE): this.giveUp(EE, mE, XE, uE, OE)
      }
      giveUp(EE, mE, XE, OE) {
        let pE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: EE,
          url: AE(XE),
          error: OE,
          startup: this.startupLeft.has(EE)
        }), mE.ask || !this.drawn.has(EE) ? (0, uE.Q)(OE) ? this.queueRecord(EE, mE, XE, IE, Promise.resolve((0, UE.m)(EE, (0, DE.k)(OE))), pE) : this.buildFile(EE, mE, XE, IE, pE) : this.pending.delete(EE)
      }
      async resendIfChanged(EE) {
        var mE;
        if (0 !== (EE & lE.f)) return;
        let XE;
        try {
          XE = await this.wanted(EE)
        } catch {
          return
        }(null !== (mE = XE.url) && void 0 !== mE ? mE : void 0) === this.drawn.get(EE) || this.pending.has(EE) || this.written.has(EE) || this.fetch(EE, this.zI(EE, !1), XE.url, XE.inPlaceOf)
      }
      drain(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === EE) return;
        let XE = 0,
          uE = 0;
        for (; uE < this.ready.length && XE < 262144;) {
          const lE = this.ready[uE];
          if (this.written.has(lE.file)) {
            uE++;
            continue
          }
          const DE = this.nextSeq;
          new DataView(lE.payload.buffer, lE.payload.byteOffset, lE.payload.byteLength).setUint32(UE.h, DE, !0);
          const IE = lE.attempt.held && lE.glb.byteLength > 0 && this.drawn.get(lE.file) === lE.url;
          if (EE(qE, IE ? 1 : 0, lE.payload)) {
            if (this.nextSeq = DE >= CE - 1 ? 1 : DE + 1, this.ready.splice(uE, 1), XE += lE.payload.byteLength, this.pending.delete(lE.file), this.startupLeft.delete(lE.file), this.written.set(lE.file, {
                seq: DE,
                url: lE.url,
                empty: 0 === lE.glb.byteLength,
                attempt: lE.attempt
              }), lE.glb.byteLength > 0) try {
              var OE;
              null === (OE = this.onWritten) || void 0 === OE || OE.call(this, lE.file, lE.glb)
            } catch (pE) {
              console.warn("ModelFeed: reading the file's images failed", pE)
            }
          } else {
            if (null === mE || 0 === lE.glb.byteLength || mE(lE.payload.byteLength)) return;
            this.ready.splice(uE, 1);
            const EE = new cE(`${AE(lE.url)}'s record is ${lE.payload.byteLength-UE.d} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(lE.file, lE.attempt, lE.url, EE, !0)
          }
        }
      }
    }

    function eE(EE) {
      return new LE(`presentation refused ${AE(EE)}`)
    }

    function AE(EE) {
      return EE.startsWith("data:") ? `${EE.slice(0,Math.min(Math.max(EE.indexOf(","),5),64))},...` : EE
    }
  },
  41474: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE,
      f: () => pE,
      j: () => CE,
      l: () => UE,
      m: () => qE,
      o: () => DE
    });
    var uE = XE(3375),
      OE = XE(6256);
    const pE = 2147483648,
      lE = 1073741824;

    function UE(EE) {
      return EE.startsWith("data:")
    }

    function DE(EE) {
      let {
        onTableFailed: mE,
        packUrl: XE
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const uE = qE();
      uE.catch((EE => {
        null === mE || void 0 === mE || mE(EE)
      }));
      const OE = async mE => (await uE).fileUrl((mE & ~pE) >>> 0, EE);
      return {
        startup: [],
        url: async EE => {
          if (XE && 0 === (EE & pE)) {
            const mE = await uE,
              OE = mE.filePackName(EE),
              pE = null === OE || "lifeform" === mE.fileSource(EE) ? null : XE(OE);
            if (null !== pE) return pE
          }
          return OE(EE)
        },
        shippedUrl: OE
      }
    }

    function qE() {
      return XE.e(58).then((() => XE(44838)))
    }
    async function CE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return EE.startsWith("data:") ? (0, OE.b)(EE.slice(EE.indexOf(",") + 1), mE) : (0, uE.F)(EE, {
        spare: mE
      })
    }
  },
  41478: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => DE,
      h: () => qE,
      l: () => ME,
      m: () => cE,
      q: () => IE,
      u: () => LE
    });
    const uE = 826427981,
      OE = 1,
      pE = 2,
      lE = 44,
      UE = 58,
      DE = 8,
      qE = 4;

    function CE(EE, mE, XE) {
      const OE = (new TextEncoder).encode(XE),
        pE = DE + 4 * (mE.length + 2),
        lE = new Uint8Array(pE + (OE.byteLength + 3 & -4)),
        UE = new DataView(lE.buffer);
      return UE.setUint32(0, EE, !0), UE.setUint32(DE, uE, !0), mE.forEach(((EE, mE) => {
        UE.setUint32(DE + 4 * (mE + 1), EE, !0)
      })), UE.setUint32(pE - 4, OE.byteLength, !0), lE.set(OE, pE), lE
    }

    function IE(EE, mE) {
      return CE(EE, [pE], mE)
    }

    function cE(EE, mE) {
      return CE(EE, [OE, UE], mE)
    }

    function LE(EE, mE) {
      return CE(EE, [OE, lE], mE)
    }

    function ME(EE) {
      const mE = DE;
      if (EE.byteLength < mE + 12) return !1;
      const XE = new DataView(EE.buffer, EE.byteOffset, EE.byteLength);
      return XE.getUint32(mE, !0) === uE && XE.getUint32(mE + 4, !0) === OE && XE.getUint32(mE + 8, !0) === lE
    }
  },
  41281: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE,
      f: () => CE,
      j: () => lE,
      l: () => DE
    });
    var uE = XE(41095);
    class OE extends Error {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${EE}: the module trapped${XE?" in an earlier call":""}: ${String(mE)}`, {
          cause: mE
        }), this.site = EE, this.trap = mE, this.earlier = XE, this.name = "ModuleTrapError", mE instanceof Error && void 0 !== mE.stack && (this.stack = `${this.name}: ${this.message}\n${mE.stack}`)
      }
    }
    const pE = new WeakMap;

    function lE(EE) {
      return pE.has(EE)
    }

    function UE(EE, mE) {
      pE.has(EE) || pE.set(EE, mE)
    }

    function DE(EE, mE) {
      return !!(0, uE.g)(mE) && (UE(EE, mE), !0)
    }
    const qE = [
      ["error", EE => EE.error],
      ["unhandledrejection", EE => EE.reason]
    ];

    function CE(EE, mE, XE) {
      let lE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return pE.has(EE) ? Promise.reject(new OE(mE, pE.get(EE), !0)) : new Promise(((pE, DE) => {
        const CE = XE => {
            UE(EE, XE), LE(), DE(new OE(mE, XE))
          },
          IE = EE => {
            EE instanceof WebAssembly.RuntimeError ? CE(EE) : (LE(), DE(EE))
          },
          cE = qE.map((EE => {
            let [mE, XE] = EE;
            return [mE, EE => {
              const mE = XE(EE);
              (0, uE.g)(mE) && CE(mE)
            }]
          })),
          LE = () => {
            for (const [EE, mE] of cE) null === lE || void 0 === lE || lE.removeEventListener(EE, mE)
          };
        for (const [EE, mE] of cE) null === lE || void 0 === lE || lE.addEventListener(EE, mE);
        let ME;
        try {
          ME = XE()
        } catch (eE) {
          return void IE(eE)
        }
        ME.then((EE => {
          LE(), pE(EE)
        }), IE)
      }))
    }
  },
  41371: (EE, mE, XE) => {
    XE.d(mE, {
      C: () => wE,
      F: () => HE,
      G: () => yE,
      H: () => bE,
      L: () => dE,
      N: () => Xm,
      Q: () => mm,
      R: () => um,
      S: () => fE,
      T: () => FE,
      V: () => BE,
      c: () => WE,
      g: () => xE,
      k: () => aE,
      m: () => kE,
      o: () => VE,
      r: () => nE,
      v: () => YE,
      y: () => GE
    });
    var uE = XE(937),
      OE = XE(7849),
      pE = XE(41378),
      lE = XE(38527);
    const UE = 1,
      DE = 18,
      qE = 19,
      CE = 20,
      IE = 21,
      cE = 22,
      LE = 25,
      ME = 23,
      eE = 24,
      AE = {
        [UE]: "link",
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
        [DE]: "retry linked",
        [qE]: "fallback linked",
        [CE]: "fallback failed",
        [IE]: "link stalled",
        [cE]: "link left pending",
        [ME]: "moved to general",
        [eE]: "moved to unlit",
        [LE]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function PE(EE, mE, XE) {
      return EE === DE ? "program retry" : EE === UE ? "program link" : EE === IE ? "program link stall" : EE === cE ? "program link pending" : EE === LE ? "program preview link pending" : EE === qE || EE === CE || EE === ME || EE === eE ? `program ${mE} ${XE}` : "program"
    }
    const oE = 6,
      JE = 7,
      TE = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [oE]: "meshes pack retry recovered",
        [JE]: "meshes pack retry failed"
      };

    function yE(EE, mE) {
      return EE !== OE.E.RenderInternal ? null : mE === oE ? "recovered" : mE === JE ? "failed" : null
    }

    function bE(EE, mE) {
      return void 0 !== EE && null !== mE && EE.includes("model code") ? `${mE} pack: ${EE}` : EE
    }

    function HE(EE) {
      return "recovered" === EE ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const hE = {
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
      jE = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      zE = 13,
      QE = 14,
      SE = 15,
      iE = {
        [zE]: "underwater twins path",
        [SE]: "underwater twins built"
      };

    function sE(EE) {
      return EE >>> 8 & 15
    }

    function RE(EE) {
      var mE;
      return null !== (mE = uE.Xb[EE - 1]) && void 0 !== mE ? mE : null
    }

    function BE(EE, mE) {
      if (EE !== OE.E.RenderSerialLinks || (255 & mE) !== zE) return null;
      const XE = sE(mE);
      if (0 === XE) return "twins_on";
      const uE = RE(XE);
      return null === uE ? null : `twins_off_${uE}`
    }

    function fE(EE) {
      var mE;
      const XE = null === (mE = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== EE && void 0 !== EE ? EE : "")) || void 0 === mE ? void 0 : mE[1];
      return null !== XE && void 0 !== XE ? XE : null
    }
    const KE = {
        11: "none read after view",
        12: "some read after view"
      },
      gE = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...KE,
        ...iE,
        [QE]: "underwater twins tripped"
      },
      WE = 16,
      xE = 17,
      NE = 5;

    function FE(EE, mE, XE) {
      return EE === OE.E.RenderSerialLinks && (mE & (1 << NE) - 1) === XE ? mE >>> NE : null
    }

    function wE(EE, mE) {
      return EE === OE.E.RenderSerialLinks && (255 & mE) === QE
    }

    function GE(EE, mE) {
      return EE === OE.E.RenderSerialLinks && (void 0 !== iE[255 & mE] || null !== FE(EE, mE, WE) || null !== FE(EE, mE, xE))
    }
    const vE = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function nE(EE, mE) {
      return EE === OE.E.RenderSerialLinks && void 0 !== KE[mE]
    }

    function VE(EE, mE) {
      return EE === OE.E.RenderInternal && (mE >>> 8 & 255) === cE
    }

    function YE(EE, mE) {
      return EE === OE.E.RenderInternal && (mE >>> 8 & 255) === LE
    }

    function kE(EE, mE) {
      return EE === OE.E.RenderSerialLinks && void 0 !== vE[15 & mE]
    }
    const rE = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function ZE(EE, mE) {
      var XE;
      return null !== (XE = EE[mE]) && void 0 !== XE ? XE : (0, lE.d)(mE)
    }

    function dE() {
      return (0, lE.d)((0, pE.d)())
    }

    function aE(EE, mE) {
      switch (EE) {
        case OE.E.RenderSceneRowNotDrawn:
          return {
            words: ` ${ZE(hE,mE)}`, instance: String(mE), group: String(EE)
          };
        case OE.E.RenderChunkMeshNotDrawn: {
          const XE = 0 === (128 & mE) ? "" : " shortage",
            uE = mE >>> 8;
          return {
            words: ` ${ZE(jE,127&mE)}${XE}${0===uE?"":` kind ${(0,lE.d)(uE)}`}`,
            instance: String(mE),
            group: String(EE)
          }
        }
        case OE.E.RenderInternal: {
          const XE = ZE(TE, 255 & mE),
            uE = mE >>> 8 & 255;
          if (0 === uE) {
            const uE = yE(EE, mE);
            return null !== uE ? {
              words: ` ${XE}`,
              instance: String(mE),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: uE
              }
            } : {
              words: ` ${XE}`,
              instance: String(mE),
              group: String(EE)
            }
          }
          const OE = ZE(AE, uE),
            pE = mE >>> 16;
          return {
            words: ` ${XE} ${OE} program ${(0,lE.d)(pE)}`,
            instance: `${XE} ${OE} ${pE}`,
            group: PE(uE, OE, XE),
            gpuDetails: {
              programFailure: OE,
              program: String(pE)
            }
          }
        }
        case OE.E.RenderSerialLinks: {
          if (kE(EE, mE)) {
            const EE = function(EE) {
              const mE = (mE, XE) => (0, lE.d)(EE >>> mE & (1 << XE) - 1),
                XE = EE >>> 30 & 1 ? " restored" : "";
              return `link census ${vE[15&EE]} linked ${mE(22,8)} failed ${mE(4,6)} retried ${mE(10,6)} fallback ${mE(16,6)}${XE}`
            }(mE);
            return {
              words: ` ${EE}`,
              instance: String(15 & mE),
              group: "link census",
              gpuDetails: {
                linkCensus: EE
              }
            }
          }
          const XE = 255 & mE;
          if (XE === QE || void 0 !== iE[XE]) {
            const OE = ZE(gE, XE),
              pE = XE === QE ? function(EE) {
                var mE;
                const XE = sE(EE),
                  OE = {
                    twinsTrip: null !== (mE = RE(XE)) && void 0 !== mE ? mE : String(XE)
                  },
                  pE = uE.Vb[(EE >>> 12 & 15) - 1];
                return void 0 !== pE && (OE.twinsCall = pE, OE.twinsCallMs = String(EE >>> 16)), OE
              }(mE) : void 0;
            return {
              words: ` ${OE}`,
              instance: String(XE),
              group: String(EE),
              gpuDetails: {
                serialLinks: OE,
                ...pE
              },
              countContext: pE
            }
          }
          const OE = FE(EE, mE, WE),
            pE = FE(EE, mE, xE),
            UE = null !== OE ? `underwater twins ready ${OE} ms after view` : null !== pE ? `underwater twins slowest step ${pE} ms` : ZE(gE, mE);
          return {
            words: ` ${UE}`,
            instance: String(mE),
            group: String(EE),
            gpuDetails: {
              serialLinks: UE
            }
          }
        }
        case OE.E.RenderGlErrorAfterRestore: {
          const XE = ZE(rE, 65535 & mE),
            uE = mE >>> 16,
            OE = 65535 !== uE;
          return {
            words: ` ${XE}${OE?` program ${(0,lE.d)(uE)}`:""}`,
            instance: String(mE),
            group: String(EE),
            gpuDetails: OE ? {
              glError: XE,
              program: String(uE)
            } : {
              glError: XE
            }
          }
        }
        default:
          return null
      }
    }
    const tE = 2,
      Em = new Map;

    function mm(EE) {
      let {
        group: mE,
        instance: XE
      } = EE, uE = Em.get(mE);
      return void 0 === uE && (uE = [], Em.set(mE, uE)), !uE.includes(XE) && (uE.length >= tE || (uE.push(XE), !1))
    }

    function Xm() {
      return Em.size > 0
    }

    function um() {
      Em.clear()
    }
  },
  41439: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => zE,
      d: () => fE
    });
    var uE = XE(5752),
      OE = XE(5755),
      pE = XE(2530),
      lE = XE(33),
      UE = XE(6706),
      DE = XE(5893),
      qE = XE(981),
      CE = XE(51),
      IE = (XE(5735), XE(5792));
    const cE = "lowFullModelDraw";

    function LE() {
      const EE = (0, qE.w)(),
        mE = null === EE ? void 0 : function(EE) {
          return "adreno_6" === EE ? (0, IE.c)() ? .1 : 1 : "adreno_7" === EE ? .1 : void 0
        }(EE);
      return void 0 !== mE && function() {
        const EE = CE.f.getItem(cE);
        if ("number" === typeof EE && EE >= 0 && EE < 1) return EE;
        const mE = Math.random();
        return CE.f.setItem(cE, mE), mE
      }() >= mE
    }
    var ME = XE(7849),
      eE = XE(41444),
      AE = XE(41448),
      PE = XE(10112);

    function oE(EE, mE) {
      const XE = AE.l[mE.policy];
      if (void 0 !== mE.builtIn) return EE.setShaderPackPreset((0, uE.e)(mE.builtIn, mE.plantless), XE);
      const OE = (0, PE.c)(mE.variants);
      return EE.setShaderPack(OE.variantFlags, OE.hooks, OE.moduleCodes, (0, AE.B)(mE.layers), XE, mE.keepCircleShadows)
    }
    var JE = XE(41450);
    const TE = 0,
      yE = 1,
      bE = 2,
      HE = 3,
      hE = 4,
      jE = "shaderPack:failedToCompile";
    class zE extends Error {
      constructor(EE) {
        super(`the shader pack can't run in this game: ${EE}`), this.messageKey = EE, this.name = "ShaderPackJoinError"
      }
    }
    let QE = !1;
    const SE = "strict";

    function iE(EE) {
      var mE;
      return null !== (mE = EE.harnessPolicy) && void 0 !== mE ? mE : SE
    }
    class sE {
      constructor(EE) {
        this.deps = EE, this.pagePack = void 0, this.loaded = null, this.policy = SE, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = EE.load().catch((mE => (EE.warn("the shader pack could not load: the game draws without it", mE), {
          status: "none"
        }))).then((async EE => (this.loaded = EE, "active" === EE.status && (this.handOverToPreviews(EE.pack, iE(EE)), this.policy = await this.homePolicy(EE), this.handOver()), EE)))
      }
      async join(EE) {
        this.leave();
        const mE = this.game,
          [XE, pE] = await Promise.all([this.pagePack, this.policyOf(EE)]);
        if (mE !== this.game || "none" === XE.status || QE) return null;
        const lE = "active" === XE.status ? (0, uE.w)(XE.pack, pE) : (0, OE.h)(XE.variants, pE);
        if (lE && "active" === XE.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (lE) {
          const EE = this.cantRun(XE, pE);
          if (null !== EE) return EE
        } else if ("blocked" === XE.status || null === this.packCore()) return null;
        return this.policy = pE, this.handOver(), lE && this.refused ? jE : (this.joined = !0, this.offInThisGame = !lE, null)
      }
      async joinWithoutGame() {
        this.leave();
        const EE = await this.pagePack;
        if ("active" !== EE.status || QE) return;
        const mE = iE(EE);
        mE !== this.policy && (this.policy = mE, this.handOver())
      }
      async replay(EE) {
        var mE;
        const XE = this.join(EE);
        this.replayGame = this.game;
        const uE = await XE;
        null === uE ? (await (null === (mE = this.deps.looks) || void 0 === mE ? void 0 : mE.ensure(this.joinedGlLook()).catch((EE => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", EE)
        }))), this.playable()) : this.deps.failInGame(uE, !1)
      }
      cantRun(EE, mE) {
        const {
          noWebGpu: XE
        } = this.deps, uE = this.packCore();
        if ("blocked" === EE.status) {
          return "shaderPack:failedUnchecked" === EE.messageKey && null === uE && XE.noAdapter ? XE.messageKey : EE.messageKey
        }
        return this.refused || this.failedPolicies.has(mE) ? jE : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !QE
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const EE = this.codeInJoinedGame();
        return null === EE ? null : (0, JE.f)(EE, this.policy)
      }
      implInJoinedGame() {
        const EE = this.codeInJoinedGame();
        return null === EE ? null : (0, JE.c)(EE)
      }
      codeInJoinedGame() {
        var EE;
        return this.runsInJoinedGame() && "active" === (null === (EE = this.loaded) || void 0 === EE ? void 0 : EE.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(jE);
          else {
            null !== this.couldntRun ? this.notify(UE.d, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [EE, mE] of this.fallbackPolicies) mE.has(this.policy) && this.notifyFallback(EE)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(EE) {
        for (const {
            code: mE,
            detail: XE
          }
          of EE) {
          if (mE !== ME.E.RenderShaderPackNotRun) continue;
          const EE = 255 & XE;
          if (null === this.deps.looks || EE === HE) switch (EE) {
            case TE:
              this.refused = !0, this.failed();
              break;
            case yE:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case bE:
            case hE: {
              const mE = EE === hE ? "sky" : "model";
              let XE = this.fallbackPolicies.get(mE);
              XE || (XE = new Set, this.fallbackPolicies.set(mE, XE)), XE.add(this.policy), this.playing && this.notifyFallback(mE);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (QE) return;
        QE = !0, this.deps.droppedToClassic();
        const {
          looks: EE,
          core: mE,
          previews: XE
        } = this.deps, uE = () => {
          for (const EE of [mE, XE]) null !== EE && EE.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === EE) return void uE();
        (async () => {
          for (let XE = 1;; XE++) try {
            return void await EE.ensure("classic")
          } catch (mE) {
            if (3 === XE) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", mE);
            await (0, pE.b)(2e3)
          }
        })().finally(uE)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(jE) : this.failedWhileJoining = !0)
      }
      fail(EE) {
        const mE = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(EE, mE)
      }
      notifyFallback(EE) {
        this.notified.has(EE) || (this.notified.add(EE), this.notify(UE.f[EE].notice))
      }
      notify(EE, mE) {
        const XE = this.game;
        this.deps.notify(EE, (() => XE === this.game && this.joined), mE)
      }
      packCore() {
        const EE = this.loaded;
        return null === this.deps.looks || "active" === (null === EE || void 0 === EE ? void 0 : EE.status) && void 0 !== EE.pack.builtIn ? this.deps.core : null
      }
      handOver() {
        var EE;
        const mE = this.packCore();
        null !== mE && "active" === (null === (EE = this.loaded) || void 0 === EE ? void 0 : EE.status) && (oE(mE, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(EE, mE) {
        const {
          previews: XE
        } = this.deps;
        null === XE || null !== this.deps.looks && void 0 === EE.builtIn || oE(XE, {
          ...EE,
          policy: mE
        })
      }
      homePolicy(EE) {
        const mE = this.deps.likelyGame();
        return null !== EE.harnessPolicy || null === mE ? Promise.resolve(iE(EE)) : this.policyOf(mE)
      }
      policyOf(EE) {
        return this.deps.policyOf(EE).catch((EE => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", EE), SE)))
      }
    }
    const RE = "wasmShaderPackNotice";
    let BE = !1;

    function fE(EE, mE, OE, pE, qE) {
      let CE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const IE = Promise.all([Promise.resolve().then((() => XE(5782))), Promise.resolve().then((() => XE(5801)))]).then((mE => {
        let [{
          noteShaderPackPresetRenderer: XE
        }, {
          noteShaderPackPresetV2Renderer: uE,
          presetV2RendererOf: OE
        }] = mE;
        XE((() => Promise.resolve(null !== EE && "webgpu" === (null === qE || void 0 === qE ? void 0 : qE.backend)))), uE(OE(null !== EE, qE))
      })).catch((EE => {
        pE("the shader pack preset test could not load", EE)
      }));
      return BE || (BE = !0, lE.n.subscribe(RE, (EE => {
        let {
          translationKey: mE,
          stillCurrent: XE,
          reasonKey: uE
        } = EE;
        XE() && lE.n.DI("chat", (0, UE.i)(mE, uE))
      }))), new sE({
        load: async () => (await IE, async function(EE, mE) {
          const {
            shaderPackPage: OE,
            harnessShaderPackMode: pE
          } = await Promise.resolve().then((() => XE(5726))), lE = await OE.load();
          if ("active" !== lE.status) return lE;
          const {
            pack: UE
          } = lE;
          if (void 0 !== UE.builtIn) {
            if (null !== EE) {
              if (QE) return {
                status: "none"
              };
              try {
                await EE.ensure("low")
              } catch (qE) {
                return mE("WebGL2's built-in Low look did not load: the page draws the default's", qE), {
                  status: "none"
                }
              }
            }
            const XE = (0, uE.p)(UE.builtIn) && (null !== EE || LE());
            return {
              status: "active",
              pack: {
                builtIn: UE.builtIn,
                plantless: XE
              },
              harnessPolicy: pE()
            }
          }
          const {
            shaderPackTextures: DE
          } = await Promise.resolve().then((() => XE(5810)));
          return {
            status: "active",
            pack: {
              variants: UE.variants,
              layers: DE().layers,
              keepCircleShadows: UE.keepCircleShadows
            },
            harnessPolicy: pE()
          }
        }(CE, pE)),
        policyOf: KE,
        likelyGame: eE.h,
        core: EE,
        previews: mE,
        noWebGpu: OE,
        notify: (EE, mE, XE) => {
          const uE = {
            translationKey: EE,
            stillCurrent: mE,
            reasonKey: XE
          };
          lE.n.DI(RE, uE, !0)
        },
        failInGame: (EE, mE) => {
          mE && XE.e(316).then((() => XE(43686))).then((EE => {
            let {
              reportShaderPackFailedInGame: mE
            } = EE;
            mE()
          })).catch((EE => {
            pE("the shader pack's failure could not be reported", EE)
          })), lE.n.DI(UE.e, EE)
        },
        looks: CE,
        droppedToClassic: () => {
          (0, DE.f)(), XE.e(316).then((() => XE(43686))).then((EE => {
            let {
              reportLowDroppedToClassic: mE
            } = EE;
            mE()
          })).catch((EE => {
            pE("the built-in Low's drop to the default look could not be reported", EE)
          }))
        },
        warn: pE
      })
    }
    async function KE(EE) {
      var mE;
      const [{
        shaderPackPage: uE,
        harnessShaderPackMode: OE
      }, {
        getShaderPackPolicy: pE
      }] = await Promise.all([Promise.resolve().then((() => XE(5726))), XE.e(317).then((() => XE(53619)))]);
      return await uE.load(), null !== (mE = OE()) && void 0 !== mE ? mE : pE(EE)
    }
  },
  41487: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => UE,
      h: () => AE,
      j: () => DE,
      l: () => qE,
      p: () => CE,
      r: () => cE
    });
    var uE = XE(41155),
      OE = XE(41495);
    const pE = "atlas:",
      lE = 3e4;
    class UE extends Error {
      constructor(EE, mE) {
        super(`fetching ${EE} answered HTTP ${mE}`), this.url = EE, this.status = mE, this.name = "TerrainTextureFetchError"
      }
    }

    function DE(EE) {
      if (!EE.startsWith(pE)) return null;
      const mE = Number(EE.slice(pE.length));
      return Number.isInteger(mE) && mE >= 0 ? mE : null
    }
    async function qE() {
      const EE = await XE.e(9).then((() => XE(39106)));
      return {
        atlasSheets: EE.blockAtlasUrls,
        texture: mE => {
          var XE, uE, pE;
          return null !== (XE = null !== (uE = null !== (pE = EE.animatedBlockTextures[mE]) && void 0 !== pE ? pE : EE.rotatedBlockTextures[mE]) && void 0 !== uE ? uE : OE.b[mE]) && void 0 !== XE ? XE : null
        }
      }
    }
    async function CE(EE) {
      const mE = new AbortController,
        XE = setTimeout((() => {
          mE.abort(new DOMException(`${EE} took over ${lE} ms`, "TimeoutError"))
        }), lE);
      let uE;
      try {
        const XE = await fetch(EE, {
          signal: mE.signal
        });
        if (!XE.ok) throw new UE(EE, XE.status);
        uE = await XE.blob()
      } finally {
        clearTimeout(XE)
      }
      const OE = await createImageBitmap(uE, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return cE(OE)
      } finally {
        OE.close()
      }
    }
    const IE = 8192;

    function cE(EE) {
      const {
        width: mE,
        height: XE
      } = EE, OE = Math.max(1, Math.min(XE, IE)), pE = (0, uE.h)(mE, OE, {
        willReadFrequently: !0
      });
      if (!pE) throw new Error("no 2D context to read the texture back");
      pE.globalCompositeOperation = "copy";
      const lE = new Uint8Array(mE * XE * 4);
      for (let uE = 0; uE < XE; uE += OE) {
        const UE = Math.min(OE, XE - uE);
        pE.drawImage(EE, 0, uE, mE, UE, 0, 0, mE, UE), lE.set(pE.getImageData(0, 0, mE, UE).data, uE * mE * 4)
      }
      return {
        width: mE,
        height: XE,
        pixels: lE
      }
    }
    async function LE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CE;
      const uE = [],
        OE = await Promise.all(EE.map((async EE => {
          var OE, lE;
          const UE = null !== (OE = null === (lE = mE.decoded) || void 0 === lE ? void 0 : lE.call(mE, EE)) && void 0 !== OE ? OE : null,
            qE = null === UE ? function(EE, mE) {
              if (EE.startsWith(pE)) {
                var XE;
                const uE = DE(EE);
                return null === uE ? null : null !== (XE = mE.atlasSheets[uE]) && void 0 !== XE ? XE : null
              }
              return mE.texture(EE)
            }(EE, mE) : null,
            CE = null !== UE && void 0 !== UE ? UE : null === qE ? null : XE(qE);
          if (null === CE) return uE.push({
            name: EE,
            url: qE,
            error: new Error(`no URL for terrain texture ${EE}`)
          }), null;
          try {
            const mE = await CE;
            if (mE.pixels.byteLength !== mE.width * mE.height * 4) throw new Error(`decoded ${mE.pixels.byteLength} bytes for ${mE.width}x${mE.height} texels`);
            return {
              name: EE,
              texture: mE
            }
          } catch (IE) {
            return uE.push({
              name: EE,
              url: qE,
              error: IE
            }), null
          }
        }))),
        lE = OE.filter((EE => null !== EE)),
        UE = new Uint32Array(2 * lE.length);
      lE.forEach(((EE, mE) => {
        let {
          texture: XE
        } = EE;
        UE[2 * mE] = XE.width, UE[2 * mE + 1] = XE.height
      }));
      return {
        handOver: {
          names: lE.map((EE => {
            let {
              name: mE
            } = EE;
            return mE
          })),
          textures: lE.map((EE => {
            let {
              texture: mE
            } = EE;
            return mE.pixels
          })),
          sizes: UE
        },
        failures: uE
      }
    }
    const ME = [2e3, 1e4, 3e4, 6e4, 12e4];

    function eE() {}
    class AE {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ME,
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = EE, this.retryMs = mE, this.keepBelow = XE, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qE,
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const uE = ++this.started,
          OE = {
            decode: XE.decode,
            wholeAtlas: XE.wholeAtlas
          };
        return this.loadAndHandOver(mE, OE, EE, (() => {
          var EE;
          return uE < this.landed || !1 === (null === (EE = XE.wanted) || void 0 === EE ? void 0 : EE.call(XE))
        }), {
          onTaken: (EE, XE) => {
            this.landed = uE, this.current = {
              mine: uE,
              sources: mE,
              load: OE,
              II: EE,
              failed: XE
            }
          }
        })
      }
      restore(EE) {
        var mE;
        const XE = this.current;
        if (null === XE) return Promise.resolve(null);
        if ((null === (mE = this.restoring) || void 0 === mE ? void 0 : mE.mine) === XE.mine) return this.restoring.done;
        const uE = {
          mine: XE.mine,
          done: this.restoreLanded(XE, EE).finally((() => {
            this.restoring === uE && (this.restoring = null)
          }))
        };
        return this.restoring = uE, uE.done
      }
      async restoreLanded(EE, mE) {
        const XE = () => this.landed !== EE.mine,
          {
            II: uE
          } = EE;
        if (null !== uE) return this.stopped() ? null : this.core.setTerrainTextures(uE.names, uE.textures, uE.sizes);
        let OE = mE;
        for (let pE = 0;; pE++) {
          const mE = this.retryMs.at(pE),
            uE = {
              allOrNothingExcept: void 0 === mE ? void 0 : EE.failed
            },
            lE = await this.loadAndHandOver(EE.sources, EE.load, OE, XE, uE);
          if (!1 !== lE || void 0 === mE || this.stopped()) return lE;
          if (OE = eE, await new Promise((EE => {
              setTimeout(EE, mE)
            })), XE()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(EE, mE, XE, uE) {
        let OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const pE = this.core.terrainTextureNames();
        var lE;
        if (0 === pE.length) return null === (lE = OE.onTaken) || void 0 === lE || lE.call(OE, null, new Set), !0;
        let UE, qE;
        try {
          UE = await EE(), qE = await LE(pE, UE, mE.decode)
        } catch (AE) {
          return uE() ? null : (XE({
            name: null,
            url: null,
            error: AE
          }), !1)
        }
        if (uE() || this.stopped()) return null;
        for (const DE of qE.failures) XE(DE);
        const CE = OE.allOrNothingExcept;
        if (void 0 !== CE && qE.failures.some((EE => {
            let {
              name: mE
            } = EE;
            return null === mE || !CE.has(mE)
          })) || !0 === mE.wholeAtlas && qE.failures.some((EE => {
            let {
              name: mE
            } = EE;
            return null === mE || null !== DE(mE)
          }))) return !1;
        const {
          handOver: IE
        } = qE, cE = function(EE) {
          return EE.textures.reduce(((EE, mE) => EE + mE.byteLength), 0)
        }(IE) < this.keepBelow, ME = this.core.setTerrainTextures(IE.names, IE.textures, IE.sizes, cE ? void 0 : () => {
          !async function(EE, mE) {
            await mE;
            for (const {
                buffer: uE
              }
              of EE) {
              const EE = uE;
              var XE;
              if (!EE.detached) null === (XE = EE.transfer) || void 0 === XE || XE.call(EE, 0)
            }
          }(IE.textures, UE.heldUntil)
        });
        if (ME) {
          var eE;
          const EE = new Set(qE.failures.flatMap((EE => {
            let {
              name: mE
            } = EE;
            return null === mE ? [] : [mE]
          })));
          null === (eE = OE.onTaken) || void 0 === eE || eE.call(OE, cE ? IE : null, EE)
        }
        return ME
      }
    }
  },
  41500: (EE, mE, XE) => {
    function uE(EE) {
      return "fetch" === EE || "timeout" === EE || "integrity" === EE ? "download" : "browser"
    }
    XE.d(mE, {
      d: () => OE,
      f: () => DE,
      j: () => CE,
      m: () => UE,
      n: () => lE,
      o: () => qE,
      p: () => uE,
      q: () => pE
    });
    const OE = "https://discord.gg/playbloxd";

    function pE(EE, mE) {
      return "download" === EE ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === EE || "noContext" === EE || "graphicsLost" === EE ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${EE}Title`,
        help: `wasmUnsupported:${EE}Help${mE?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: mE ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: mE ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === EE ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function lE(EE, mE) {
      return {
        ...pE(EE, mE),
        help: mE ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${EE}StillHelp`
      }
    }

    function UE(EE) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${EE}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function DE(EE, mE) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: mE ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: EE.code
        },
        discordLink: mE,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function qE() {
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

    function CE(EE, mE, XE) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: XE ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: EE.reason
        },
        discordLink: null === EE.name,
        confirm: mE ? "general:reconnect" : EE.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  41378: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => DE,
      e: () => qE
    });
    var uE = XE(129),
      OE = XE(6894);
    const pE = "webgpuPipeline";

    function lE(EE) {
      return EE.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let UE = null;

    function DE() {
      if (null === UE) try {
        EE = (0, uE.getBrowserName)(), mE = (0, uE.getBrowserVersion)(), XE = (0, uE.getOperatingSystem)(), OE = (0, uE.getOperatingSystemVersion)(), UE = `${EE.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===mE?"unknown":lE(mE)}-${XE}${void 0===OE?"":`_${lE(OE)}`}`
      } catch (pE) {
        console.warn("The user agent couldn't be read for its browser code", pE), UE = "unknown"
      }
      var EE, mE, XE, OE;
      return UE
    }

    function qE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const mE = `WGPU-${DE()}`,
        uE = (EE, uE) => {
          const {
            reason: lE,
            message: UE
          } = uE, DE = String(UE);
          if ((0, OE.v)(lE, DE)) return;
          const qE = {
            pipeline: null !== EE && void 0 !== EE ? EE : "",
            reason: String(lE),
            browserMessage: DE
          };
          Promise.resolve().then((() => XE(41354))).then((EE => {
            let {
              reportCrash: XE
            } = EE;
            XE({
              kind: "coreError",
              code: mE,
              site: pE,
              fatal: !1,
              message: `${qE.pipeline} ${qE.reason}: ${qE.browserMessage}`,
              details: qE,
              error: uE
            })
          })).catch((EE => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", EE)
          }))
        },
        lE = EE.createRenderPipelineAsync;
      EE.createRenderPipelineAsync = function(EE) {
        return lE.call(this, EE).catch((mE => {
          throw uE(EE.label, mE), mE
        }))
      };
      const UE = EE.createComputePipelineAsync;
      EE.createComputePipelineAsync = function(EE) {
        return UE.call(this, EE).catch((mE => {
          throw uE(EE.label, mE), mE
        }))
      }
    }
  },
  10112: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => QE,
      d: () => SE,
      h: () => hE,
      i: () => HE
    });
    var uE = XE(5755);
    const OE = 8,
      pE = 3,
      lE = 1,
      UE = 2,
      DE = 4,
      qE = 8,
      CE = 16,
      IE = 32,
      cE = 64,
      LE = 128,
      ME = 256,
      eE = 512,
      AE = 1024,
      PE = 2048,
      oE = 16384,
      JE = 32768,
      TE = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", uE.e, uE.d];

    function yE(EE) {
      if (!EE) return 0;
      const mE = TE.indexOf(EE);
      if (mE <= 0) throw new Error(`"${EE}" is not a shader pack hook function`);
      return mE
    }

    function bE(EE) {
      if (0 === EE) return null;
      const mE = TE[EE];
      if (void 0 === mE) throw new Error(`${EE} is not a shader pack hook function id`);
      return mE
    }

    function HE(EE) {
      const mE = uE.b.length;
      return {
        strict: EE >= mE,
        program: uE.b[EE % mE]
      }
    }

    function hE(EE) {
      return Number(EE.strict) * uE.b.length + uE.b.indexOf(EE.program)
    }

    function jE(EE) {
      return "" === EE ? [] : EE.split(" ")
    }

    function zE(EE) {
      if (null === EE) return 0;
      if (EE === uE.e) return ME;
      if (EE === uE.d) return eE;
      throw new Error(`"${EE}" is not what bloxdSky calls`)
    }

    function QE(EE) {
      const mE = {
        variantFlags: new Uint16Array(OE),
        hooks: new Uint8Array(OE * pE),
        moduleCodes: Array(OE).fill(""),
        reads: Array(2 * OE).fill("")
      };
      for (const XE of EE) {
        const EE = hE(XE.key),
          uE = (EE, mE) => null === XE.hooks.surface || XE.reads.fragment.includes(EE) ? 0 : mE;
        mE.variantFlags[EE] = (XE.sceneDepth ? lE : 0) | (XE.movesVertices ? UE : 0) | (XE.sunShadow ? DE : 0) | (XE.airShadow ? qE : 0) | (XE.discards ? CE : 0) | uE("localPosition", IE) | uE("enchantSpeed", cE) | uE("enchantTier", LE) | zE(XE.sky) | (XE.noise ? AE : 0) | (XE.stars ? PE : 0) | (XE.texel ? oE : 0) | (XE.skyCells ? JE : 0), mE.hooks[EE * pE] = yE(XE.hooks.vertex), mE.hooks[EE * pE + 1] = yE(XE.hooks.surface), mE.hooks[EE * pE + 2] = yE(XE.hooks.light), mE.moduleCodes[EE] = XE.moduleCode, mE.reads[2 * EE] = XE.reads.vertex.join(" "), mE.reads[2 * EE + 1] = XE.reads.fragment.join(" ")
      }
      if (EE.some((EE => void 0 !== EE.retryModuleCode))) {
        const XE = Array(OE).fill("");
        for (const mE of EE) XE[hE(mE.key)] = mE.retryModuleCode ?? "";
        mE.moduleCodes.push(...XE)
      }
      return mE
    }

    function SE(EE) {
      const {
        hooks: mE,
        moduleCodes: XE,
        reads: IE
      } = EE;
      return Array.from(EE.variantFlags, ((EE, cE) => {
        const LE = cE * pE,
          TE = XE[OE + cE];
        return {
          key: HE(cE),
          hooks: {
            vertex: bE(mE[LE]),
            surface: bE(mE[LE + 1]),
            light: bE(mE[LE + 2])
          },
          moduleCode: XE[cE],
          sceneDepth: 0 !== (EE & lE),
          sunShadow: 0 !== (EE & DE),
          airShadow: 0 !== (EE & qE),
          movesVertices: 0 !== (EE & UE),
          discards: 0 !== (EE & CE),
          sky: 0 !== (EE & ME) ? uE.e : 0 !== (EE & eE) ? uE.d : null,
          noise: 0 !== (EE & AE),
          stars: 0 !== (EE & PE),
          texel: 0 !== (EE & oE),
          skyCells: 0 !== (EE & JE),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(XE[cE]),
          reads: {
            vertex: jE(IE[2 * cE]),
            fragment: jE(IE[2 * cE + 1])
          },
          ...TE ? {
            retryModuleCode: TE
          } : {}
        }
      }))
    }
  },
  41448: (EE, mE, XE) => {
    XE.d(mE, {
      B: () => JE,
      C: () => AE,
      E: () => PE,
      H: () => oE,
      d: () => OE,
      e: () => uE,
      g: () => eE,
      i: () => LE,
      l: () => TE,
      p: () => CE,
      q: () => IE,
      t: () => pE,
      u: () => qE,
      v: () => UE,
      y: () => DE,
      z: () => lE
    });
    const uE = 3,
      OE = 0,
      pE = 1,
      lE = 2,
      UE = {
        uniform: 3,
        dc: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      DE = 10,
      qE = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      CE = {
        texture: 14,
        sampler: 15
      },
      IE = 256,
      cE = "BloxdPackInputs",
      LE = "bloxdPackInputs",
      ME = [{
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
      eE = 80;

    function AE() {
      const EE = ME.map((EE => {
          let {
            name: mE,
            type: XE
          } = EE;
          return `    ${mE}: ${XE},\n`
        })).join(""),
        mE = `@group(${uE})`,
        XE = CE;
      return `struct ${cE} {\n${EE}}\n${mE} @binding(${OE}) var<uniform> ${LE}: ${cE};\n${mE} @binding(${XE.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${mE} @binding(${XE.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function PE() {
      const EE = new Uint8Array(IE * IE * 4);
      for (let mE = 0; mE < EE.length; mE++) {
        let XE = mE ^ mE >>> 16;
        XE = Math.imul(XE, 2146121005), XE ^= XE >>> 15, XE = Math.imul(XE, 2221713035), EE[mE] = (XE ^ XE >>> 16) >>> 24
      }
      return EE
    }

    function oE(EE, mE) {
      const XE = new DataView(EE, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, eE),
        [uE, OE, pE, lE, UE, DE] = ME;
      XE.setFloat32(uE.offset, mE.seconds, !0), XE.setUint32(OE.offset, mE.lit ? 1 : 0, !0);
      for (let qE = 0; qE < 3; qE++) XE.setInt32(pE.offset + 4 * qE, mE.renderOffset[qE], !0), XE.setFloat32(lE.offset + 4 * qE, mE.sunDirection[qE], !0), XE.setFloat32(UE.offset + 4 * qE, mE.eyePosition[qE], !0), XE.setFloat32(DE.offset + 4 * qE, mE.shadowDirection[qE], !0)
    }

    function JE(EE) {
      const mE = new Uint32Array(Math.max(1, EE.length));
      return EE.forEach(((EE, XE) => {
        let {
          id: uE,
          rotation: OE
        } = EE;
        mE[XE] = 65535 & uE | (3 & OE) << 16
      })), mE
    }
    const TE = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  41509: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE,
      h: () => pE,
      j: () => DE,
      n: () => lE,
      p: () => OE
    });
    const uE = /^alloc_failed (\d+) bytes$/;

    function OE(EE, mE) {
      return pE(EE, mE) ? `trap=alloc_failed ${mE} bytes` : `trap=${EE}`
    }

    function pE(EE, mE) {
      return "unreachable" === EE && mE > 0
    }

    function lE(EE, mE, XE) {
      const uE = function(EE) {
        return EE instanceof WebAssembly.RuntimeError ? /unreachable/i.test(EE.message) ? "unreachable" : /out of bounds/i.test(EE.message) ? "out_of_bounds" : "runtime_error" : (EE instanceof RangeError || EE instanceof Error && "InternalError" === EE.name) && /call stack|recursion/i.test(EE.message) ? "stack_overflow" : "js_error"
      }(EE);
      if ("unreachable" !== uE) return {
        kind: uE,
        panic: null,
        refusedBytes: 0
      };
      const OE = mE(),
        pE = XE();
      return {
        kind: uE,
        panic: pE > 0 ? null : OE,
        refusedBytes: pE
      }
    }
    const UE = 300;

    function DE(EE) {
      return EE.replace(/\s*\n\s*/g, " / ").slice(0, UE)
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);