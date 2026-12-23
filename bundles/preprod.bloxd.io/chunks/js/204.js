export const id = 204;
export const ids = [204];
export const modules = {
  13126: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV,
      f: () => yV,
      i: () => fV,
      m: () => dV,
      p: () => XV,
      t: () => LV,
      v: () => MV
    });
    var kV = FV(948),
      iV = FV(7126);

    function lV(VV) {
      return fV(VV) === kV.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function fV(VV) {
      return "object" === typeof VV && null !== VV ? VV.code : void 0
    }
    const KV = new Set([kV.e.failedConnectionArgs.code, kV.e.failedConnectionArgs2.code, kV.e.failedConnectionArgs4.code, kV.e.failedConnectionArgs5.code]);

    function yV(VV) {
      return "refused" === (null === VV || void 0 === VV ? void 0 : VV.at) && KV.has(VV.code)
    }
    let IV = 0;

    function dV() {
      return IV++, 1 === IV ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function XV(VV) {
      var GV;
      return null !== (GV = Object.keys(iV.b).find((GV => iV.b[GV] === VV))) && void 0 !== GV ? GV : null
    }

    function MV(VV) {
      return "notWhitelisted" === VV ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const LV = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  41767: (VV, GV, FV) => {
    function kV(VV) {
      return String(VV).replace(/\d/g, (VV => String.fromCharCode(97 + Number(VV))))
    }
    FV.d(GV, {
      b: () => kV
    })
  },
  41821: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV,
      c: () => fV
    });
    var kV = FV(41811);
    const iV = ["boot", "core_ready", "joined"];
    class lV {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = VV, this.frames = GV, this.onOver = FV, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = VV, this.step = FV, this.stepAtMs = VV, GV || this.show(VV), !0)
      }
      reach(VV, GV) {
        !this.open || iV.indexOf(VV) <= iV.indexOf(this.step) || (this.step = VV, this.stepAtMs = GV, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(GV - this.visibleFromMs, 0), this.visibleFromMs = GV, this.gap.restart(GV)))
      }
      pageShown(VV) {
        this.open && null === this.visibleFromMs && this.show(VV)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(VV, GV) {
        var FV, kV, iV, lV;
        const fV = this.startMs;
        if (null === fV || this.over) return null;
        const KV = null === this.visibleFromMs ? 0 : Math.max(GV - this.visibleFromMs, 0);
        if (this.visibleMs + KV < 2e3) return "hidden" !== VV ? this.done() : null !== this.visibleFromMs && (this.hide(GV), this.hides++), null;
        const yV = null === this.visibleFromMs ? null : this.gap.seen(GV),
          IV = {
            end: VV,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + KV,
            visibleMs: this.visibleMs + KV,
            waitedMs: Math.max(GV - fV, 0),
            stepWaitedMs: Math.max(GV - this.stepAtMs, 0),
            hides: this.hides,
            page: null === yV ? "" : this.gap.words(!1, GV),
            seenMs: null !== (FV = null === yV || void 0 === yV ? void 0 : yV.spanMs) && void 0 !== FV ? FV : 0,
            rafs: null !== (kV = null === yV || void 0 === yV ? void 0 : yV.rafs) && void 0 !== kV ? kV : 0,
            timers: null !== (iV = null === yV || void 0 === yV ? void 0 : yV.timers) && void 0 !== iV ? iV : 0,
            timerGapMs: null !== (lV = null === yV || void 0 === yV ? void 0 : yV.longestGapMs) && void 0 !== lV ? lV : 0
          };
        return this.done(), IV
      }
      show(VV) {
        this.visibleFromMs = VV, this.gap.restart(VV), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(VV) {
        if (null === this.visibleFromMs) return;
        const GV = Math.max(VV - this.visibleFromMs, 0);
        this.visibleMs += GV, this.stepVisibleMs += GV, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function fV(VV, GV) {
      const FV = [
        ["", `boot unshown, ${VV.step}, ended ${VV.end}`], ...GV.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...GV.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === GV.videoAd ? [] : [
          [", ", `ad:${GV.videoAd}`]
        ],
        [", ", `step visible ${(0,kV.n)(VV.stepVisibleMs)}`],
        [", ", `visible ${(0,kV.n)(VV.visibleMs)}`], ...VV.page.split(" ").filter((VV => "" !== VV)).map(((VV, GV) => [0 === GV ? ", " : " ", VV])), [", ", `waited ${(0,kV.n)(VV.waitedMs)}`], ...VV.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, kV.g)(FV)
    }
  },
  41840: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      f: () => IV,
      g: () => KV,
      i: () => lV
    });
    var kV = FV(948),
      iV = FV(3428);

    function lV(VV) {
      const GV = VV.endsWith(kV.m);
      return {
        text: (GV ? VV.slice(0, -kV.m.length) : VV) || null,
        dropsCache: GV
      }
    }
    const fV = "Either your internet isn't working or this is a bug.";

    function KV(VV, GV) {
      const FV = IV(VV);
      return null !== FV.name && "" === kV.e[FV.name].text && null !== GV ? GV : FV.reason
    }
    const yV = "You were removed from the game.";

    function IV(VV) {
      var GV;
      let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const lV = null !== (GV = Object.keys(kV.e).find((GV => kV.e[GV].code === VV))) && void 0 !== GV ? GV : null;
      if (null === lV) return {
        code: VV,
        name: lV,
        reason: null !== FV && void 0 !== FV ? FV : `${fV}\nCode: ${VV}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: KV,
        canReconnect: IV = !1
      } = kV.e[lV], dV = VV === kV.e.outdatedVersion.code || VV === kV.e.loadRecaptchaError.code;
      return {
        code: VV,
        name: lV,
        reason: "" !== KV ? KV : null !== FV && void 0 !== FV ? FV : VV === kV.e.gameOrPluginKick.code ? yV : `Code: ${VV}`,
        canReconnect: IV,
        automaticallyReconnect: (0, iV.r)(VV),
        requiresRefresh: dV
      }
    }
  },
  41782: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV,
      h: () => dV,
      i: () => fV,
      m: () => iV,
      p: () => KV,
      r: () => IV
    });
    class kV extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function iV(VV) {
      return VV instanceof RangeError && /call stack/i.test(VV.message) || VV instanceof Error && "InternalError" === VV.name && /recursion/i.test(VV.message)
    }
    const lV = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function fV(VV) {
      var GV;
      return VV instanceof WebAssembly.RuntimeError || VV instanceof kV || iV(VV) && lV.test(null !== (GV = VV.stack) && void 0 !== GV ? GV : "")
    }

    function KV(VV, GV) {
      if (fV(VV)) throw VV;
      console.error(GV, VV)
    }

    function yV(VV, GV, FV, iV, lV) {
      if (GV % iV !== 0 || GV + FV > VV.byteLength) throw new kV(`${lV}: ${FV} bytes at ${GV}, ${iV}-aligned, outside ${VV.byteLength} bytes of memory`)
    }

    function IV(VV, GV, FV, kV, iV) {
      return 0 === FV ? null : (yV(GV, FV, kV * VV.BYTES_PER_ELEMENT, VV.BYTES_PER_ELEMENT, iV), new VV(GV, FV, kV))
    }

    function dV(VV, GV, FV, kV, iV) {
      return 0 === GV ? null : (yV(VV, GV, FV, kV, iV), new DataView(VV, GV, FV))
    }
  },
  41898: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV
    });
    const kV = {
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
  41753: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => jV,
      f: () => RV,
      g: () => MV,
      k: () => XV
    });
    const kV = 2e3,
      iV = "unavailable";
    let lV = () => Promise.resolve().then((() => FV(2464))),
      fV = null,
      KV = null,
      yV = IV();

    function IV() {
      let VV = () => {};
      return {
        promise: new Promise((GV => {
          VV = () => {
            GV(null)
          }
        })),
        resolve: VV
      }
    }

    function dV() {
      if (null === fV) {
        const VV = lV();
        fV = VV, VV.then((GV => {
          fV === VV && (KV = GV)
        }), (() => {
          fV === VV && (fV = null)
        }))
      }
      return fV
    }

    function XV() {
      dV().catch((() => {}))
    }

    function MV() {
      yV.resolve()
    }

    function LV(VV, GV, FV, kV) {
      if (null === VV) return {
        errorKind: GV,
        fingerprint: iV,
        dedupe: `${GV}|${kV}`
      };
      const {
        fingerprint: lV
      } = VV.clientErrorKey(GV, FV, kV);
      return {
        errorKind: GV,
        fingerprint: lV,
        dedupe: lV
      }
    }

    function jV(VV, GV, FV, kV) {
      return null === KV ? kV ? (XV(), LV(null, VV, GV, FV)) : null : LV(KV, VV, GV, FV)
    }
    async function RV(VV, GV, FV) {
      let iV;
      const lV = new Promise((VV => {
        iV = setTimeout((() => {
          VV(null)
        }), kV)
      }));
      try {
        return LV(await Promise.race([dV(), lV, yV.promise]), VV, GV, FV)
      } catch {
        return LV(null, VV, GV, FV)
      } finally {
        clearTimeout(iV)
      }
    }
  },
  41744: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      BUILT_IN_ANIMATIONS_SITE: () => kG,
      CAMERA_DIRECTOR_SITE: () => IG,
      CORE_ERRORS_SITE: () => xV,
      EVENT_OVERFLOW_SITE: () => FG,
      FIRST_VIEW_SITE: () => fG,
      GraphicsLostError: () => LF,
      HIDDEN_KILL_RETRY_WORDS: () => Mk,
      HIDDEN_RESTORE_FALLBACK_WORDS: () => Xk,
      JOIN_SITE: () => NV,
      LEAVE_SITE: () => zV,
      MAIN_THREAD_SITE: () => KG,
      MODEL_FEED_SITE: () => bV,
      MODEL_POOL_SITE: () => hV,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => LG,
      NON_FATAL_REPORTS_PER_SESSION: () => JG,
      PIXEL_N_CHANGE_MEASUREMENT: () => Gk,
      PREVIEW_ANIMATIONS_SITE: () => GG,
      QUALITY_STEPS_SITE: () => dG,
      RENDER_RELOAD_SITE: () => VG,
      REQUEST_DEVICE_SITE: () => yG,
      TEXTURE_NAMES_SITE: () => QV,
      TEXTURE_PACK_FEED_SITE: () => iG,
      TEXTURE_PACK_SWAP_SITE: () => lG,
      TurnstilePageError: () => TF,
      WASM_LOAD_SITE: () => sV,
      countRenderLost: () => ek,
      crashError: () => vG,
      crashReportsSettled: () => hG,
      deviceLossFields: () => lF,
      deviceLossWords: () => dk,
      flushCrashReports: () => zG,
      joinFailureCode: () => cF,
      loadRecoveryCode: () => YF,
      lokiTransport: () => eG,
      modelFailureCode: () => UF,
      readTrap: () => yF,
      renderLoss: () => Rk,
      renderReloadMessage: () => Lk,
      reportBootUnshown: () => QF,
      reportCameraDirectorFault: () => lk,
      reportCoreErrors: () => GF,
      reportCrash: () => SG,
      reportDataLoadFailure: () => qk,
      reportDisconnect: () => DF,
      reportDroppedRequiredLimits: () => oF,
      reportEventOverflow: () => vF,
      reportFirstViewNoTerrain: () => bF,
      reportFirstViewUnshown: () => hF,
      reportGlOpenReload: () => OF,
      reportLightFault: () => xF,
      reportLoadRecovery: () => wF,
      reportLoadReload: () => qF,
      reportMainStall: () => Vk,
      reportMemoryShed: () => NF,
      reportModelFailure: () => JF,
      reportModelPoolFailure: () => EF,
      reportModelsModuleRetry: () => uF,
      reportNoBackendRetry: () => eF,
      reportPageJoinFailure: () => aF,
      reportPixelNChange: () => Fk,
      reportReconnectGaveUp: () => CF,
      reportRenderRecovery: () => xG,
      reportRenderReload: () => wk,
      reportReplayFault: () => ik,
      reportStaleBuildReload: () => Tk,
      reportStoppedCore: () => dF,
      reportTerrainTextureFailure: () => Ok,
      reportTexturePackFeedLoadFailure: () => ZF,
      reportTexturePackKeptOut: () => WF,
      reportUnstreamedCoreLoad: () => AF,
      reportUnusedSeat: () => mF,
      reportWorkerLost: () => SF,
      reportWorkerStartTimeout: () => kk,
      reportWorldgenGaveUp: () => sF,
      reportWorldgenLoadFailure: () => rF,
      reportWorldgenWorkerLost: () => PF,
      reportWorldgenWorkerTrapped: () => nF,
      resetCrashReports: () => QG,
      setCrashAdPreload: () => cG,
      setCrashBackend: () => TG,
      setCrashCoreRecycles: () => pG,
      setCrashScreen: () => OG,
      setCrashTransport: () => wG,
      showCrash: () => IF,
      showJoinFailure: () => pF,
      showUnsupported: () => jF,
      unknownSkyWords: () => VF,
      unsupportedCrashScreen: () => RF,
      warmCrashCounts: () => HG
    });
    var kV = FV(167),
      iV = FV(138),
      lV = FV(931),
      fV = FV(1837),
      KV = FV(1695),
      yV = FV(1699),
      IV = FV(2484),
      dV = FV(989),
      XV = FV(6978),
      MV = FV(2475),
      LV = FV(6708),
      jV = FV(41753),
      RV = FV(7861),
      eV = FV(41760),
      gV = FV(41767),
      YV = FV(3428);
    var wV = FV(6889),
      oV = FV(862),
      OV = FV(829),
      tV = FV(3434),
      qV = FV(9662),
      AV = FV(1173),
      TV = FV(41773),
      cV = FV(41811),
      pV = FV(41821),
      aV = FV(41823),
      BV = FV(41826),
      mV = FV(41835),
      DV = FV(41838),
      CV = FV(41724),
      UV = FV(3374),
      JV = FV(3376),
      EV = FV(41872),
      uV = FV(41817),
      rV = FV(41894),
      ZV = FV(41904),
      WV = FV(6262),
      vV = FV(41913),
      SV = FV(41665),
      PV = FV(41463),
      HV = FV(41919);
    const nV = "[bloxd-wasm-client]",
      xV = "coreErrors",
      sV = "wasmLoad",
      NV = "join",
      zV = "leave",
      bV = "modelFeed",
      hV = "modelWorkerPool",
      QV = "textureNames",
      VG = "renderReload",
      GG = "previewAnimations",
      FG = "eventOverflow",
      kG = "builtInAnimations",
      iG = "texturePackFeed",
      lG = "texturePackSwap",
      fG = "firstView",
      KG = "mainThread",
      yG = "requestDevice",
      IG = "cameraDirector",
      dG = "qualitySteps",
      XG = 300,
      MG = 64,
      LG = 8;
    let jG = 0;
    const RG = new Set,
      eG = (VV, GV) => {
        const FV = aG[VV.kind],
          kV = {
            backend: tG,
            adPreload: qG,
            coreRecycles: AG
          };
        if (null === FV) return void gG(VV, GV, kV, null);
        const iV = (0, jV.c)(FV, VV.message, VV.code, VV.fatal);
        null === iV ? NG("Loki", (async () => {
          gG(VV, GV, kV, await (0, jV.f)(FV, VV.message, VV.code))
        })) : gG(VV, GV, kV, iV)
      };

    function gG(VV, GV, FV, kV) {
      let {
        backend: iV,
        adPreload: lV,
        coreRecycles: fV
      } = FV;
      const {
        kind: KV,
        code: IV,
        site: dV,
        fatal: XV,
        details: LV
      } = VV;
      if (!XV)
        if (null === kV || (0, MV.e)(kV.errorKind) || RG.has(kV.dedupe)) {
          if (jG >= LG) return;
          jG++
        } else RG.add(kV.dedupe);
      const jV = {
        ...LV,
        kind: KV,
        code: IV,
        site: dV,
        fatal: String(XV),
        backend: iV
      };
      lV && (jV.adPreload = "true"), fV > 0 && (jV.coreRecycles = String(fV)), null !== kV && (jV.errorKind = kV.errorKind, jV.fingerprint = kV.fingerprint), GV instanceof Error && "string" === typeof GV.stack && (jV.causeStack = GV.stack.slice(0, 2e3)), (0, yV.Mw)(vG(VV, GV), jV)
    }
    let YG = eG;

    function wG(VV) {
      const GV = YG;
      return YG = VV, GV
    }
    let oG = () => {};

    function OG(VV) {
      const GV = oG;
      return oG = VV, GV
    }
    let tG = "unpicked",
      qG = !1,
      AG = 0;

    function TG(VV) {
      tG = VV
    }

    function cG(VV) {
      qG = VV
    }

    function pG(VV) {
      AG = VV
    }
    const aG = {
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
      BG = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      mG = new Set(["unstreamedLoad"]),
      DG = new Set(["linkCensus", "linksReadAfterView", "pixelNChange"]);

    function CG(VV) {
      return DG.has(VV) || mG.has(VV)
    }
    let UG = !1;
    const JG = 20,
      EG = new Map;
    let uG = 0,
      rG = 0;
    const ZG = new Set,
      WG = new Set;

    function vG(VV, GV) {
      const FV = Object.assign(new Error(`${VV.code}: ${VV.message}`), {
        name: "WasmClientCrash",
        cause: null !== GV && void 0 !== GV ? GV : void 0
      });
      return GV instanceof Error && GV.stack && (FV.stack = GV.stack), FV
    }

    function SG(VV) {
      var GV, kV;
      const {
        kind: iV,
        code: lV,
        site: fV,
        fatal: KV,
        message: yV,
        error: dV
      } = VV, XV = !1 !== VV.toTransport && !mG.has(iV), MV = !KV && XV && !DG.has(iV), LV = {
        kind: iV,
        code: lV,
        site: fV,
        fatal: KV,
        message: yV,
        details: null !== (GV = VV.details) && void 0 !== GV ? GV : {}
      };
      void 0 !== VV.countContext && (LV.countContext = VV.countContext);
      const jV = `${lV}@${fV}${void 0===VV.instance?"":`#${VV.instance}`}${KV?"!":""}`,
        RV = (null !== (kV = EG.get(jV)) && void 0 !== kV ? kV : 0) + 1;
      if (EG.set(jV, RV), 1 === RV && (CG(iV) || sG((() => {
          const GV = VV.countAs;
          void 0 === GV || ZG.has(GV.errorKind) ? (0, IV.k)(iV, lV, yV) : (0, IV.h)(GV.errorKind, GV.code, `${GV.error.name}: ${GV.error.message}`)
        }))), void 0 !== VV.countAs && 1 === RV && nG(VV.countAs), RV > 1 ? 0 === (RV & RV - 1) && sG((() => {
          console.warn(`${nV} ${lV} at ${fV} reported ${RV} times`)
        })) : MV && uG >= JG ? sG((() => {
          console.warn(`${nV} ${iV} ${lV} at ${fV}: ${yV} (not sent: the session's ${JG} went)`, LV.details, null !== dV && void 0 !== dV ? dV : "")
        })) : (MV && uG++, function(VV, GV, kV, iV) {
          var lV, fV;
          const {
            kind: KV,
            code: yV,
            site: dV,
            fatal: XV,
            message: MV,
            details: LV
          } = VV;
          sG((() => {
            (XV ? console.error : console.warn)(`${nV} ${KV} ${yV} at ${dV}: ${MV}`, LV, null !== GV && void 0 !== GV ? GV : "")
          }));
          const jV = BG[KV],
            RV = null !== (lV = null !== (fV = aG[KV]) && void 0 !== fV ? fV : jV) && void 0 !== lV ? lV : null;
          iV || null === RV || PG((async () => {
            const {
              reportCappedWasmFailure: GV,
              reportUncappedWasmFailure: kV,
              reportWasmFailure: iV
            } = await FV.e(300).then((() => FV(41451))), lV = DG.has(KV) ? kV : void 0 === jV ? iV : GV, fV = function(VV) {
              let {
                kind: GV,
                site: FV,
                fatal: kV,
                details: iV,
                countContext: lV
              } = VV;
              if ("crash" !== GV) return lV;
              return {
                ...iV,
                site: FV,
                fatal: String(kV)
              }
            }(VV), dV = () => {
              void 0 === fV ? lV(RV, MV, yV) : lV(RV, MV, yV, fV)
            };
            CG(KV) ? (0, IV.b)(dV) : dV()
          }));
          kV && sG((() => {
            YG(VV, GV)
          }))
        }(LV, dV, XV, void 0 !== VV.countAs)), KV) {
        var eV;
        const GV = null !== (eV = VV.screen) && void 0 !== eV ? eV : {
          text: (0, ZV.d)(LV, !0),
          reload: !0,
          stillBlocked: null
        };
        sG((() => {
          oG(GV)
        }))
      }
      return LV
    }

    function PG(VV) {
      NG("counts", (async () => {
        const {
          peekVisitSessionId: GV
        } = await Promise.resolve().then((() => FV(1257)));
        null !== GV() && (await VV(), UG = !0)
      }))
    }

    function HG() {
      Promise.all([Promise.resolve().then((() => FV(1257))), FV.e(300).then((() => FV(41451)))]).catch((VV => {
        console.warn(`${nV} the counts' modules didn't load ahead`, VV)
      }))
    }

    function nG(VV) {
      ZG.has(VV.errorKind) || (ZG.add(VV.errorKind), PG((async () => {
        const {
          reportClientError: GV
        } = await Promise.resolve().then((() => FV(2461)));
        GV(VV.errorKind, VV.error, VV.code, !0, void 0, VV.fields)
      })))
    }

    function xG(VV, GV) {
      NG("render_lost", (async () => {
        const [{
          reportClientError: kV
        }, {
          CAPPED_COUNTS_VISIT_CAP: iV
        }] = await Promise.all([Promise.resolve().then((() => FV(2461))), FV.e(300).then((() => FV(41451)))]);
        kV("render_lost", GV, VV, !0, iV)
      }))
    }

    function sG(VV) {
      try {
        VV()
      } catch (GV) {
        try {
          console.warn(`${nV} could not send a report`, GV)
        } catch {}
      }
    }

    function NG(VV, GV) {
      try {
        const FV = GV().catch((GV => {
          console.warn(`${nV} could not send the report to ${VV}`, GV)
        })).finally((() => {
          WG.delete(FV)
        }));
        WG.add(FV)
      } catch (FV) {
        console.warn(`${nV} could not send the report to ${VV}`, FV)
      }
    }
    async function zG(VV) {
      let GV;
      (0, jV.g)();
      const FV = new Promise((FV => {
        GV = setTimeout(FV, VV)
      }));
      await Promise.race([bG(), FV]), clearTimeout(GV)
    }
    async function bG() {
      if (await Promise.allSettled([...WG]), UG) try {
        const {
          flushClientAnalyticsEvents: VV
        } = await Promise.resolve().then((() => FV(2013)));
        await VV()
      } catch (VV) {
        console.warn(`${nV} could not send the counts`, VV)
      }
    }
    async function hG() {
      for (; WG.size > 0;) await Promise.allSettled([...WG])
    }

    function QG() {
      EG.clear(), uG = 0, UG = !1, jG = 0, RG.clear(), rG = 0, ZG.clear(), (0, eV.V)()
    }

    function VF(VV) {
      const GV = "object" === typeof VV && null !== VV ? VV.type : VV;
      return "string" !== typeof GV ? "sky not named" : `sky ${JSON.stringify(Array.from(GV).slice(0,MG).join(""))}`
    }

    function GF(VV, GV, FV, kV, iV, lV) {
      rG += GV;
      for (const {
          code: dV,
          detail: MV
        }
        of VV) {
        var fV, yV, IV;
        const VV = (0, RV.pe)(dV),
          GV = (0, eV.w)(dV, MV),
          LV = GV || (0, eV.q)(dV, MV),
          jV = (0, eV.I)(dV, MV),
          YV = GV ? "CORE-RenderPreviewLinkPending" : LV ? "CORE-RenderLinkPending" : null !== jV ? (0, eV.F)(jV) : `CORE-${VV}`,
          wV = (0, eV.l)(dV, MV),
          oV = null === kV || void 0 === kV ? void 0 : kV(dV, MV),
          tV = void 0 !== (null === wV || void 0 === wV ? void 0 : wV.gpuDetails),
          qV = tV ? null === (fV = (0, OV.B)()) || void 0 === fV ? void 0 : fV.renderer : void 0,
          AV = tV ? ` ${(0,eV.M)()}` : "",
          TV = Array.from([qV && `gpu ${(0,gV.b)(qV)}`, oV].filter(Boolean).join("; ")).slice(0, XG).join(""),
          cV = `core error ${VV}${null!==(yV=null===wV||void 0===wV?void 0:wV.words)&&void 0!==yV?yV:""}${AV}${TV?`: ${TV}`:""}`,
          pV = dV === RV.W.RenderDeviceLost ? lV : void 0,
          aV = (0, BV.e)(dV, MV),
          mV = pV ? kF({
            ...pV
          }) : aV,
          DV = {
            errorCode: String(dV),
            detail: String(MV),
            droppedBefore: String(rG),
            wasmBuild: FV.wasm,
            clientVersion: FV.client,
            ...null === wV || void 0 === wV ? void 0 : wV.gpuDetails,
            ...lF(dV, MV),
            ...pV,
            ...aV
          };
        if ((0, eV.C)(dV, MV) && (0, XV.h)(), (0, eV.z)(dV, MV)) {
          const VV = (0, eV._)(dV, MV, eV.e);
          null !== VV && (0, XV.c)(VV);
          const GV = (0, eV._)(dV, MV, eV.i);
          null !== GV && (0, XV.d)(GV), sG((() => {
            console.info(`${nV} coreError ${YV}: ${cV} (not sent: a session's underwater twins note, no failure)`, DV);
            const VV = (0, eV.cb)(dV, MV);
            null !== VV && (0, KV.T)({
              path: VV,
              atMs: performance.now()
            })
          }))
        } else null !== wV && (0, eV.R)(wV) ? sG((() => {
          console.warn(`${nV} coreError ${YV}: ${cV} (not sent: the session's render warnings of its kind went)`, DV)
        })) : iF(dV) ? sG((() => {
          console.warn(`${nV} coreError ${YV}: ${cV} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, DV)
        })) : SG({
          kind: LV || "recovered" === jV ? "recovered" : KF(dV, MV),
          code: YV,
          site: xV,
          fatal: !1,
          message: cV,
          details: DV,
          instance: null !== (IV = null === wV || void 0 === wV ? void 0 : wV.instance) && void 0 !== IV ? IV : fF(dV, MV, iV),
          countContext: null !== wV && void 0 !== wV && wV.countContext ? FF(wV.countContext, oV) : mV
        })
      }
    }

    function FF(VV, GV) {
      const FV = {
          ...VV
        },
        kV = "link_read" === VV.twinsCall ? (0, eV.W)(GV) : null;
      return null !== kV && (FV.twinsProgram = kV), kF(FV)
    }

    function kF(VV) {
      const GV = (0, dV.h)();
      return null !== GV && (VV.gpuFamily = GV), VV
    }

    function iF(VV) {
      if (VV !== RV.W.AudioUnknownSound && VV !== RV.W.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: GV,
        lobbyName: FV
      } = (0, fV.b)();
      return null !== GV && (!!(0, kV.j)(GV) || VV === RV.W.AudioUnknownSound && (0, iV.h)(GV, FV))
    }

    function lF(VV, GV) {
      if (VV !== RV.W.RenderDeviceLost) return;
      const FV = GV >>> RV.cb.LINKS_IN_FLIGHT_SHIFT & RV.cb.LINKS_IN_FLIGHT_MAX,
        kV = GV >>> RV.cb.OLDEST_LINK_SHIFT & RV.cb.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(FV),
        oldestLinkMs: String(kV * RV.cb.OLDEST_LINK_UNIT_MS)
      }
    }

    function fF(VV, GV, FV) {
      if (VV === RV.W.RenderDeviceLost) return null !== FV && void 0 !== FV ? FV : 0 !== (GV & RV.cb.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function KF(VV, GV) {
      return VV === RV.W.JobsHeapGaveUp ? "meshHeap" : (0, eV.u)(VV, GV) ? "linksReadAfterView" : (0, eV.n)(VV, GV) ? "linkCensus" : "coreError"
    }

    function yF(VV) {
      return (0, vV.i)(VV instanceof SV.e ? VV.trap : VV, UV.F, UV.eb)
    }

    function IF(VV, GV, FV) {
      return MF(VV, GV, FV, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function dF(VV, GV, FV) {
      return MF(VV, GV, FV, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function XF(VV) {
      let {
        kind: GV,
        panic: FV,
        refusedBytes: kV
      } = VV;
      const iV = {
        trapKind: GV
      };
      return null !== FV && (iV.panic = (0, vV.h)(FV)), kV > 0 && (iV.refusedAllocation = String(kV)), iV
    }

    function MF(VV, GV, FV, kV, iV) {
      let {
        memoryDetails: lV = {},
        memoryStep: fV
      } = kV;
      const {
        code: KV,
        details: yV,
        message: IV
      } = (0, TV.K)(VV, GV), dV = [];
      Object.assign(yV, (0, PV.c)(VV.error)), null !== FV && (Object.assign(yV, XF(FV)), dV.push((0, vV.l)(FV.kind, FV.refusedBytes))), void 0 !== fV && dV.push(`memory=${fV}`);
      const XV = VV.error instanceof LF;
      return SG({
        kind: "crash",
        code: KV,
        site: VV.site,
        fatal: iV,
        message: [...dV, IV].join("; "),
        details: {
          ...yV,
          ...lV,
          ...void 0 === fV ? {} : {
            memoryStep: fV
          }
        },
        error: VV.error,
        screen: XV ? RF("graphicsLost") : void 0 !== fV ? RF("memory") : void 0
      })
    }
    class LF extends Error {}

    function jF(VV, GV, FV) {
      return SG({
        kind: "unsupported",
        code: GV,
        site: sV,
        fatal: !0,
        message: FV,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: VV,
          status: GV
        },
        screen: RF(VV)
      })
    }

    function RF(VV) {
      const GV = (0, lV.x)(oV.siteUsed),
        FV = (0, ZV.p)(VV, GV),
        kV = "noContext" === VV || "graphicsLost" === VV ? (0, ZV.k)(VV, GV) : null;
      return {
        text: FV,
        reload: "general:tryAgain" === FV.confirm,
        stillBlocked: kV
      }
    }

    function eF(VV, GV, FV) {
      return SG({
        kind: "recovered",
        code: "reprobed" === VV ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: sV,
        fatal: !1,
        message: FV,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: GV,
          step: VV
        }
      })
    }
    const gF = 9;

    function YF(VV) {
      const GV = "recovered" === VV.outcome ? "recovered" : "gave_up",
        FV = "load" === VV.step ? `wasm_load_${GV}${VV.oom?"_oom":""}` : `no_context_${GV}`;
      return "recovered" === VV.outcome ? `${FV}_t${Math.min(VV.tries,gF)}` : "load" === VV.step ? `${FV}_${VV.stage}` : FV
    }

    function wF(VV) {
      const {
        step: GV,
        outcome: FV,
        tries: kV,
        detail: iV,
        details: lV = {}
      } = VV, fV = "load" === VV.step ? {
        stage: VV.stage,
        ...VV.oom ? {
          oom: "true"
        } : {}
      } : {};
      return SG({
        kind: "recovered",
        code: YF(VV),
        site: sV,
        fatal: !1,
        message: iV,
        details: {
          ...lV,
          step: GV,
          outcome: FV,
          tries: String(kV),
          ...fV
        }
      })
    }

    function oF(VV) {
      return SG({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: yG,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: VV.join(",")
        }
      })
    }

    function OF(VV) {
      return SG({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: sV,
        fatal: !1,
        message: VV
      })
    }
    const tF = "reload=wasm";

    function qF(VV, GV, FV) {
      return SG({
        kind: "unsupported",
        code: GV,
        site: sV,
        fatal: !1,
        message: [tF, FV].join("; "),
        details: {
          cause: VV,
          status: GV,
          fallback: "wasmReload"
        }
      })
    }

    function AF() {
      const {
        code: VV,
        message: GV
      } = WV.d;
      return SG({
        kind: "unstreamedLoad",
        code: VV,
        site: sV,
        fatal: !1,
        message: GV
      })
    }
    class TF extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function cF(VV) {
      return VV instanceof mV.k ? 0 === VV.code ? "JOIN-matchmake" : `JOIN-${VV.code}` : VV instanceof mV.c ? 0 === VV.code ? `JOIN-${VV.stage}` : `JOIN-${VV.stage}-${VV.code}` : VV instanceof aV.d ? "JOIN-gameCode" : VV instanceof TF ? "JOIN-turnstilePage" : VV instanceof mV.t ? "JOIN-trafficCheck" : VV instanceof qV.f ? "JOIN-timeout" : "JOIN-network"
    }

    function pF(VV, GV) {
      const FV = (0, PV.f)(VV),
        kV = {
          wasmBuild: GV.wasm,
          clientVersion: GV.client
        },
        iV = VV instanceof TF ? {
          text: (0, ZV.l)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        lV = (0, DV.h)(VV),
        fV = "expected" !== lV;
      return SG({
        kind: "join",
        code: cF(VV),
        site: NV,
        fatal: !0,
        message: FV,
        details: kV,
        error: VV,
        screen: iV,
        toTransport: fV,
        instance: lV
      })
    }

    function aF(VV, GV, FV) {
      var kV;
      const iV = (0, DV.h)(VV),
        lV = {
          cause: (VV instanceof mV.c || VV instanceof mV.k) && null !== (kV = VV.serverText) && void 0 !== kV ? kV : "",
          sinceJoinStart: (0, tV.d)(FV.sinceJoinStartMs),
          game: FV.game,
          ...(0, tV.i)(),
          wasmBuild: GV.wasm,
          clientVersion: GV.client
        };
      return SG({
        kind: "pageJoin",
        code: cF(VV),
        site: NV,
        fatal: !1,
        message: (0, PV.f)(VV),
        details: lV,
        error: VV,
        toTransport: "unrecognised" === iV,
        instance: iV
      })
    }
    const BF = {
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

    function mF(VV, GV) {
      let {
        unused: FV,
        answered: kV,
        KJ: iV
      } = VV;
      const {
        code: lV,
        message: fV
      } = BF[FV], KV = {
        unused: FV,
        answered: String(kV),
        KJ: String(iV),
        wasmBuild: GV.wasm,
        clientVersion: GV.client
      };
      return SG({
        kind: "seat",
        code: lV,
        site: NV,
        fatal: !1,
        message: fV,
        details: KV
      })
    }

    function DF(VV, GV, FV) {
      var kV;
      let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (kV = VV.name) && void 0 !== kV ? kV : String(VV.code);
      const lV = {
          closeCode: String(VV.code),
          recognised: String(null !== VV.name),
          closeReason: FV.closeReason,
          sinceJoined: (0, tV.d)(FV.sinceJoinedMs),
          game: FV.game,
          ...(0, tV.i)(),
          wasmBuild: GV.wasm,
          clientVersion: GV.client
        },
        fV = null === VV.name && !(0, tV.g)(VV.code);
      return SG({
        kind: "disconnect",
        code: iV,
        site: zV,
        fatal: !1,
        message: "Left room",
        details: lV,
        toTransport: fV
      })
    }

    function CF(VV, GV) {
      const FV = {
        ...(0, YV.u)(VV),
        wasmBuild: GV.wasm,
        clientVersion: GV.client
      };
      return SG({
        kind: "disconnect",
        code: `reconnect-${(0,YV.s)(VV)}`,
        site: NV,
        fatal: !1,
        message: "Reconnect failed",
        details: FV
      })
    }

    function UF(VV) {
      return VV.error instanceof JV.h ? `MODEL-${VV.error.status}` : VV.error instanceof EV.l ? "MODEL-ring" : "MODEL-network"
    }

    function JF(VV, GV) {
      const FV = UF(VV),
        kV = `model file ${VV.file} ${VV.startup?"(startup) ":""}could not load`,
        iV = {
          file: String(VV.file),
          url: VV.url,
          wasmBuild: GV.wasm,
          clientVersion: GV.client
        };
      return SG({
        kind: VV.startup ? "model" : "modelLate",
        code: FV,
        site: bV,
        fatal: VV.startup,
        message: kV,
        details: iV,
        error: VV.error
      })
    }

    function EF(VV, GV) {
      const FV = {
        wasmBuild: GV.wasm,
        clientVersion: GV.client
      };
      return SG({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: hV,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: FV,
        error: VV
      })
    }

    function uF(VV, GV, FV) {
      const kV = {
        delayMs: String(GV),
        wasmBuild: FV.wasm,
        clientVersion: FV.client
      };
      VV instanceof JV.h && (kV.status = String(VV.status));
      return SG({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: hV,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: kV,
        error: VV
      })
    }

    function rF(VV, GV) {
      const FV = {
        wasmBuild: GV.wasm,
        clientVersion: GV.client
      };
      return SG({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: TV.G,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: FV,
        error: VV
      })
    }

    function ZF(VV, GV) {
      const FV = {
        wasmBuild: GV.wasm,
        clientVersion: GV.client
      };
      return SG({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: iG,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: FV,
        error: VV
      })
    }

    function WF(VV, GV, FV, kV) {
      const iV = {
        wasmBuild: kV.wasm,
        clientVersion: kV.client
      };
      return SG({
        kind: "texturePackKeptOut",
        code: (0, LV.h)("wasm", VV, GV),
        site: lG,
        fatal: !1,
        message: GV.detail,
        details: iV,
        error: FV
      })
    }

    function vF(VV, GV) {
      const {
        frames: FV,
        acks: kV,
        mask: iV,
        outcome: lV
      } = VV, fV = {
        frames: String(FV),
        acks: String(kV),
        mask: String(iV),
        outcome: null !== lV && void 0 !== lV ? lV : "resynced",
        wasmBuild: GV.wasm,
        clientVersion: GV.client
      };
      return SG({
        kind: "recovered",
        code: "rejoined" === lV ? "CORE-eventOverflowRejoin" : "failed" === lV ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: FG,
        fatal: !1,
        message: `the event buffer refused records in ${FV} frames`,
        details: fV
      })
    }

    function SF(VV, GV, FV) {
      return SG({
        kind: "recovered",
        code: "CORE-workerLost",
        site: VV,
        fatal: !1,
        message: `a ${VV} worker was lost`,
        details: {
          reason: GV,
          wasmBuild: FV.wasm,
          clientVersion: FV.client
        }
      })
    }

    function PF(VV, GV, FV, kV) {
      const iV = {
          reason: VV,
          pageBuild: kV.build,
          pageAgeMin: String(Math.floor(kV.ageMs / 6e4)),
          wasmBuild: FV.wasm,
          clientVersion: FV.client
        },
        lV = GV ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return SG({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: TV.G,
        fatal: !1,
        message: lV,
        details: iV
      })
    }
    const HF = ["first", "second", "third", "fourth"];

    function nF(VV, GV, FV, kV) {
      var iV;
      const lV = (0, vV.l)(VV.kind, VV.refusedBytes),
        fV = {
          ...XF(VV),
          wasmMemoryMiB: String(Math.floor(VV.memoryBytes / 2 ** 20)),
          errorCount: String(GV)
        },
        KV = {
          ...fV,
          wasmBuild: kV.wasm,
          clientVersion: kV.client
        },
        yV = null !== (iV = HF[GV - 1]) && void 0 !== iV ? iV : "later";
      return SG({
        kind: "recovered",
        code: "CORE-worldgenWorkerTrapped",
        site: TV.G,
        fatal: !1,
        message: `${lV}; a world-gen worker trapped, the page's ${yV}: ${FV?"restarted":"chunks come whole"}`,
        details: KV,
        instance: String(GV),
        countContext: fV
      })
    }

    function xF(VV, GV, FV) {
      const kV = {
        wasmBuild: FV.wasm,
        clientVersion: FV.client
      };
      return SG({
        kind: "recovered",
        code: VV,
        site: TV.r,
        fatal: !1,
        message: GV,
        details: kV
      })
    }

    function sF(VV, GV) {
      const FV = {
        lastReason: VV,
        wasmBuild: GV.wasm,
        clientVersion: GV.client
      };
      return SG({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: TV.G,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: FV
      })
    }

    function NF(VV, GV, FV) {
      return SG({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: TV.q,
        fatal: !1,
        message: `${(0,CV.v)(VV)}: the session shed load`,
        details: {
          cause: VV,
          ...GV,
          wasmBuild: FV.wasm,
          clientVersion: FV.client
        }
      })
    }

    function zF(VV, GV, FV, kV) {
      var iV, lV;
      return {
        game: VV,
        cause: GV,
        census: null === FV ? "none" : JSON.stringify(FV),
        gpu: null !== (iV = null === (lV = (0, OV.B)()) || void 0 === lV ? void 0 : lV.renderer) && void 0 !== iV ? iV : "",
        browser: (0, eV.M)(),
        wasmBuild: kV.wasm,
        clientVersion: kV.client
      }
    }

    function bF(VV, GV, FV, kV) {
      const iV = (0, eV.P)(),
        lV = {
          ...zF(VV, GV, FV, kV),
          renderWarned: String(iV)
        },
        fV = `first view drew no whole terrain in ${uV.i/1e3} s, ${GV}${iV?", render warned":""}`;
      return SG({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: fG,
        fatal: !1,
        message: fV,
        details: lV
      })
    }

    function hF(VV, GV, FV, kV, iV) {
      const lV = {
          ...zF(VV, FV.cause, kV, iV),
          waitedMs: String(Math.round(GV.waitedMs)),
          visibleMs: String(Math.round(GV.visibleMs)),
          drawnMs: String(Math.round(GV.drawnMs)),
          frames: String(GV.frames),
          renderPending: String(FV.renderPending),
          viewWait: null === FV.wait ? "none" : FV.wait.slice(0, 6).join(",")
        },
        fV = (0, cV.j)(GV, FV);
      return SG({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: fG,
        fatal: !1,
        message: fV,
        details: lV
      })
    }

    function QF(VV, GV, FV, kV) {
      var iV, lV;
      const fV = {
          game: VV,
          step: GV.step,
          end: GV.end,
          matchmaking: String(FV.matchmaking),
          pack: String(FV.pack),
          videoAd: FV.videoAd,
          stepVisibleMs: String(Math.round(GV.stepVisibleMs)),
          visibleMs: String(Math.round(GV.visibleMs)),
          stepWaitedMs: String(Math.round(GV.stepWaitedMs)),
          waitedMs: String(Math.round(GV.waitedMs)),
          hides: String(GV.hides),
          seenMs: String(Math.round(GV.seenMs)),
          rafs: String(GV.rafs),
          timers: String(GV.timers),
          timerGapMs: String(Math.round(GV.timerGapMs)),
          gpu: null !== (iV = null === (lV = (0, OV.B)()) || void 0 === lV ? void 0 : lV.renderer) && void 0 !== iV ? iV : "",
          browser: (0, eV.M)(),
          wasmBuild: kV.wasm,
          clientVersion: kV.client
        },
        KV = (0, pV.c)(GV, FV);
      return SG({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: fG,
        fatal: !1,
        message: KV,
        details: fV
      })
    }

    function Vk(VV, GV, FV, kV, iV) {
      const lV = function() {
          var VV;
          return null !== (VV = (0, dV.v)()) && void 0 !== VV ? VV : "unknown"
        }(),
        fV = function(VV, GV, FV, kV, iV) {
          const lV = null === GV ? "untimed" : `${Math.round(GV)} ms`;
          return `frames stalled, ${FV}, gpu ${(0,gV.b)(iV)}, blocking ${lV}, drawn ${Math.round(VV)} ms apart, timers ${kV.timers}, timer gap ${Math.round(kV.longestGapMs)} ms`
        }(VV, GV, FV, kV, lV),
        KV = {
          gpuModel: lV,
          wasmBuild: iV.wasm,
          clientVersion: iV.client
        };
      return SG({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: KG,
        fatal: !1,
        message: fV,
        details: KV
      })
    }
    const Gk = "pixel_n_change";

    function Fk(VV, GV, FV, kV) {
      const iV = "CORE-pixelNChange";
      (0, yV.logClientMeasurement)(Gk, kV, {
        ...FV,
        code: iV,
        message: GV
      });
      const lV = {
        ...FV,
        ...Object.fromEntries(Object.entries(kV).map((VV => {
          let [GV, FV] = VV;
          return [GV, String(FV)]
        })))
      };
      return SG({
        kind: "pixelNChange",
        code: iV,
        site: dG,
        fatal: !1,
        message: GV,
        details: lV,
        instance: VV,
        toTransport: !1
      })
    }

    function kk(VV, GV, FV) {
      return SG({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: VV,
        fatal: !1,
        message: `a ${VV} worker did not start`,
        details: {
          waitedMs: String(Math.round(GV)),
          wasmBuild: FV.wasm,
          clientVersion: FV.client
        }
      })
    }

    function ik(VV, GV, FV) {
      return SG({
        kind: "recovered",
        code: "CORE-replayFault",
        site: VV,
        fatal: !1,
        message: `the replay's ${VV} failed`,
        details: {
          wasmBuild: FV.wasm,
          clientVersion: FV.client
        },
        error: GV
      })
    }

    function lk(VV, GV) {
      const FV = {
          wasmBuild: GV.wasm,
          clientVersion: GV.client
        },
        kV = VV instanceof Error ? VV.message : String(VV);
      return SG({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: IG,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: FV,
        instance: kV,
        error: VV
      })
    }
    const fk = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function Kk(VV) {
      if (0 === VV) return "none";
      const GV = [60, 600, 3600].find((GV => VV < GV));
      return void 0 === GV ? "ge3600" : `lt${GV}`
    }

    function yk(VV, GV) {
      return null === VV ? "unbound" : (0, wV.j)(GV - VV)
    }
    const Ik = ["first", "second", "third"];

    function dk(VV, GV) {
      var FV;
      let kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [arguments.length > 4 && void 0 !== arguments[4] && arguments[4] ? "light" : "", iV > 0 ? `hidden restore ${null!==(FV=Ik[iV-1])&&void 0!==FV?FV:(0,gV.b)(String(iV))}` : "", 0 !== (VV & RV.cb.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (VV & RV.cb.LINKS_RUNNING) ? "links running" : "", `frames ${(0,gV.b)(Kk(VV&RV.cb.FRAMES))}`, `up ${(0,gV.b)(yk(GV,kV))}`].filter(Boolean).join(", ")
    }
    const Xk = ", hidden restore fell back: ",
      Mk = ", reloading on webgpu after a hidden gpu process kill";

    function Lk(VV, GV, FV) {
      const kV = "lost" === GV && void 0 !== FV ? ` (${FV})` : "";
      return `the ${VV} ${fk[GV]}${kV}`
    }
    const jk = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function Rk(VV, GV, FV, kV) {
      var iV;
      let {
        restoreLost: lV = !1,
        adapterRemembered: fV = !1,
        hiddenKillRetry: KV = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, yV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const IV = null === FV || void 0 === FV ? void 0 : FV.message,
        dV = "pipeline_failed" === GV ? GV : FV instanceof AV.f ? "timeout" : (0, wV.n)("frames_refused" === GV, "string" === typeof IV ? IV : "", "destroyed" === Yk(FV)),
        XV = null === kV.boundAtMs ? "unbound" : `up${(0,wV.h)(yV-kV.boundAtMs)}`,
        MV = null === kV.adapter ? "no adapter" : (0, wV.m)(kV.adapter),
        LV = `${!0===kV.indirectHangs?" ih":""}${!0===kV.restoresSkipped?" nr":""}${lV?" rl":""}${fV?" ar":""}${KV?" hk":""}`,
        jV = `${dV} ${(0,AV.j)()?"hidden":"visible"} ${XV}${LV} ${MV}`;
      if ("webgpu" !== VV || "lost" !== GV && "frames_refused" !== GV) return {
        detail: jV,
        count: void 0
      };
      return {
        detail: jV,
        count: {
          errorKind: "render_lost",
          error: new Error(jV),
          code: (0, wV.y)(dV, null !== (iV = kV.boundAtMs) && void 0 !== iV ? iV : yV, yV).code,
          fields: {
            renderBackend: HV.b.webgpu
          }
        }
      }
    }

    function ek(VV, GV, FV) {
      const {
        count: kV
      } = Rk("webgpu", VV, GV, FV);
      void 0 !== kV && nG(kV)
    }
    const gk = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function Yk(VV) {
      var GV;
      return null !== (GV = VV instanceof Error ? VV.reason : void 0) && void 0 !== GV ? GV : ""
    }

    function wk(VV, GV, kV) {
      var iV, lV, fV, KV, yV;
      let {
        from: IV,
        cause: XV = "lost",
        restoreLost: MV = !1,
        adapterRemembered: LV = !1,
        error: jV,
        context: RV = jk,
        session: YV = gk,
        hiddenRestores: OV = 0,
        hiddenKillRetry: tV = !1,
        hiddenRestoreFallback: qV = null
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, AV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: TV,
        count: cV
      } = Rk(VV, XV, jV, RV, {
        restoreLost: MV,
        adapterRemembered: LV,
        hiddenKillRetry: tV
      }, AV), pV = {
        reloadFrom: null !== IV && void 0 !== IV ? IV : "",
        losses: String(GV),
        cause: XV,
        detail: TV,
        vendor: null !== (iV = null === (lV = RV.adapter) || void 0 === lV ? void 0 : lV.vendor) && void 0 !== iV ? iV : "",
        architecture: null !== (fV = null === (KV = RV.adapter) || void 0 === KV ? void 0 : KV.architecture) && void 0 !== fV ? fV : "",
        indirectHangs: String(RV.indirectHangs),
        restoresSkipped: String(RV.restoresSkipped),
        restoreLost: String(MV),
        adapterRemembered: String(LV),
        lossReason: Yk(jV),
        hiddenRestores: String(OV),
        hiddenKillRetry: String(tV),
        hiddenRestoreFallback: null !== qV && void 0 !== qV ? qV : "",
        samples: String(YV.samples),
        sunShadows: String(YV.sunShadows),
        renderDistance: String(YV.renderDistance),
        gpuFamily: null !== (yV = (0, dV.h)()) && void 0 !== yV ? yV : "",
        browser: (0, eV.M)(),
        siteUsed: oV.siteUsed,
        wasmBuild: kV.wasm,
        clientVersion: kV.client
      }, aV = "webgpu" !== VV && void 0 !== IV ? function(VV, GV, FV, kV) {
        return `: ${VV}, ${GV?"restore lost":"not restored"}, up ${(0,gV.b)(yk(FV,kV))}`
      }(IV, MV, RV.boundAtMs, AV) : "", BV = tV ? Mk : "", mV = null === qV ? "" : `${Xk}${qV.replaceAll("_"," ")}`, DV = `${Lk(VV,XV)}${aV}${mV}${BV}`, CV = SG({
        kind: "recovered",
        code: "CORE-renderLost",
        site: VG,
        fatal: !1,
        message: DV,
        details: pV,
        error: jV,
        countAs: cV
      });
      return NG("ga", (async () => {
        const {
          logError: GV
        } = await Promise.resolve().then((() => FV(5778))), kV = `${wV.d["webgpu"===VV?"WebGPU":"WebGL2"]}\n Error: ${TV}`;
        GV("warning", kV), GV("error", kV)
      })), CV
    }

    function Ok(VV, GV) {
      var FV, kV;
      const iV = null === VV.name ? "TEXTURE-sources" : null === VV.url ? "TEXTURE-nourl" : VV.error instanceof rV.b ? `TEXTURE-${VV.error.status}` : "TEXTURE-network",
        lV = null === VV.name ? "terrain textures could not load" : `terrain texture ${VV.name} could not load`,
        fV = {
          texture: null !== (FV = VV.name) && void 0 !== FV ? FV : "",
          url: null !== (kV = VV.url) && void 0 !== kV ? kV : "",
          wasmBuild: GV.wasm,
          clientVersion: GV.client
        };
      return SG({
        kind: "terrainTexture",
        code: iV,
        site: TV.D,
        fatal: !1,
        message: lV,
        details: fV,
        error: VV.error
      })
    }
    const tk = {
      previewAnimations: {
        site: GG,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: kG,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function qk(VV, GV, FV, kV) {
      const {
        site: iV,
        prefix: lV,
        name: fV
      } = tk[VV], {
        stage: KV,
        error: yV
      } = FV;
      return SG({
        kind: VV,
        code: "decode" === KV ? null === yV ? `${lV}-decode` : `${lV}-trap` : yV instanceof JV.h ? `${lV}-${yV.status}` : `${lV}-network`,
        site: iV,
        fatal: !1,
        message: "decode" === KV ? `${fV} did not decode` : `${fV} could not load`,
        details: {
          url: GV,
          wasmBuild: kV.wasm,
          clientVersion: kV.client
        },
        error: yV
      })
    }
    const Ak = "staleBuild";

    function Tk(VV, GV, FV) {
      const kV = {
          failedSite: VV.site,
          url: VV.url,
          from: VV.from,
          sameBuild: String(VV.from === GV),
          reloadMs: String(Math.max(0, Date.now() - VV.at)),
          wasmBuild: FV.wasm,
          clientVersion: FV.client
        },
        iV = `reloaded into a newer build after ${VV.site} failed to load: ${VV.error}`;
      return SG({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: Ak,
        fatal: !1,
        message: iV,
        details: kV
      })
    }
  },
  41875: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV,
      g: () => lV,
      k: () => fV
    });
    var kV = FV(41457);
    const iV = {
      horizontal: 2,
      vertical: 2
    };

    function lV(VV) {
      return VV()
    }

    function fV(VV, GV) {
      return null === GV ? VV : {
        horizontal: Math.min(VV.horizontal, GV.horizontal),
        vertical: Math.min(VV.vertical, GV.vertical)
      }
    }
    class KV {
      constructor(VV, GV, FV, kV) {
        let lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = VV, this.signals = GV, this.clock = FV, this.onCeiling = kV, this.log = lV, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = VV => this.pacing() || this.held ? new Promise(((GV, FV) => {
          this.queue.push((() => {
            let kV;
            try {
              kV = VV()
            } catch (iV) {
              kV = Promise.reject(iV)
            }
            return kV.then(GV, FV)
          })), this.pump()
        })) : VV(), this.ceiling = VV ? {
          ...iV
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const VV = this.reachableTarget();
        this.setCeiling(null !== VV && yV(iV, VV) ? null : {
          ...iV
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (VV ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(VV) {
        this.target = {
          ...VV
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
          generation: VV
        } = this;
        return GV => VV !== this.generation ? new Promise((() => {})) : this.pace(GV)
      }
      check() {
        if (null === this.joinedAt) return;
        const VV = this.clock.now(),
          GV = VV - this.joinedAt,
          FV = GV >= 36e4,
          kV = FV ? !this.gcHigh() : this.calm();
        GV >= 3e4 && this.signals.markBaseline(), VV - this.lastLogAt >= 3e4 && (this.lastLogAt = VV, this.logState(GV)), !this.loadsReleased && GV >= 18e4 && kV && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(GV/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: iV
        } = this, lV = this.reachableTarget(), fV = this.signals.sheds() > this.shedsAtJoin;
        if (fV && null !== iV && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(GV/1e3)} s after the join`)), null !== iV && null !== lV && !fV && kV && GV >= 9e4 && VV - this.lastStepAt >= 3e4) {
          var KV;
          const kV = function(VV, GV) {
            return VV.horizontal < GV.horizontal ? {
              horizontal: VV.horizontal + 1,
              vertical: VV.vertical
            } : VV.vertical < GV.vertical ? {
              horizontal: VV.horizontal,
              vertical: VV.vertical + 1
            } : null
          }(iV, lV);
          null === kV ? (this.lastStepAt = VV, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(GV/1e3)} s after the join`)) : (FV || (null !== (KV = this.signals.headroomBytes()) && void 0 !== KV ? KV : 1) > 0) && (this.lastStepAt = VV, this.rings++, this.setCeiling(yV(kV, lV) ? null : kV), this.log(`ring ${this.rings} up: render distance [${kV.horizontal}, ${kV.vertical}] of [${lV.horizontal}, ${lV.vertical}], ${Math.round(GV/1e3)} s after the join${FV?" (backstop)":""}`))
        }
        var IV;
        if (this.loadsReleased && (null === this.ceiling || fV)) return this.log(`done ${Math.round(GV/1e3)} s after the join: rings ${this.rings}`), null === (IV = this.stopCheck) || void 0 === IV || IV.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var VV;
        null === (VV = this.stopCheck) || void 0 === VV || VV.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(VV) {
        const GV = this.signals.gc(),
          FV = this.signals.headroomBytes(),
          iV = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(VV/1e3)} s: rings ${this.rings}, ceiling ${iV}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===GV?"-":GV.full30s}${!0===(null===GV||void 0===GV?void 0:GV.high)?" high":""}, headroom ` + (null === FV ? "-" : `${Math.round(FV/kV.c)} MiB`))
      }
      snapshot() {
        var VV, GV;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (VV = null === (GV = this.ceiling) || void 0 === GV ? void 0 : GV.horizontal) && void 0 !== VV ? VV : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const VV = this.signals.gc();
        return null === VV || VV.full30s <= 1 && !VV.high
      }
      gcHigh() {
        var VV;
        return !0 === (null === (VV = this.signals.gc()) || void 0 === VV ? void 0 : VV.high)
      }
      setCeiling(VV) {
        this.ceiling = VV, this.onCeiling(null === VV ? null : {
          ...VV
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var VV, GV, FV;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (VV = this.stopCheck) || void 0 === VV || VV.call(this), this.stopCheck = null, null !== this.ceiling && (GV = this.ceiling, FV = iV, GV.horizontal === FV.horizontal && GV.vertical === FV.vertical) || this.setCeiling({
          ...iV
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
        const VV = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!VV || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const VV = this.clock.now();
            if (this.pressureSince ??= VV, VV - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const VV = this.queue.shift();
          if (void 0 === VV) return;
          this.start(VV)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var VV;
        null === (VV = this.stopPump) || void 0 === VV || VV.call(this), this.stopPump = null
      }
      start(VV) {
        this.running++;
        const {
          generation: GV
        } = this;
        let FV = !1,
          kV = null;
        const iV = () => {
          var VV;
          FV || (FV = !0, null === (VV = kV) || void 0 === VV || VV(), GV === this.generation && (this.running--, this.pump()))
        };
        kV = this.clock.after(1e4, iV), VV().finally(iV)
      }
    }

    function yV(VV, GV) {
      return GV.horizontal <= VV.horizontal && GV.vertical <= VV.vertical
    }
  },
  41817: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      i: () => iV,
      j: () => fV,
      l: () => yV
    });
    var kV = FV(7867);
    const iV = 3e4,
      lV = 900;

    function fV(VV, GV) {
      const FV = null === VV ? 0 : GV - VV;
      return FV <= lV ? FV : 0
    }
    class KV {
      constructor(VV) {
        this.report = VV, this.waitedMs = 0, this.lastMs = null
      }
      frame(VV, GV) {
        return !!GV || (this.waitedMs += fV(this.lastMs, VV), this.lastMs = VV, !(this.waitedMs < iV) && (this.report(), !0))
      }
    }

    function yV(VV, GV) {
      return 0 === (VV & kV.bb.ChunkRequested) ? "no_chunk_request" : 0 === (VV & kV.bb.ChunkStored) ? "chunk_not_stored" : 0 === (VV & kV.bb.MeshLanded) ? "not_meshed" : null === GV ? "no_frame_drawn" : 0 === GV.terrainParts ? "no_terrain_parts" : GV.terrainCompiling > 0 ? "terrain_compiling" : GV.terrainOpaque + GV.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  41811: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => yV,
      d: () => fV,
      g: () => XV,
      j: () => dV,
      n: () => IV
    });
    var kV = FV(940),
      iV = FV(41817);
    const lV = ["view", "startup", "skipped"];

    function fV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
      return 0 === VV.clientWidth || 0 === VV.clientHeight || 0 === GV.width || 0 === GV.height
    }

    function KV(VV) {
      if (null === VV) return "none";
      const [GV, FV, kV, iV] = VV, lV = [
        ["link", GV],
        ["terrain", FV],
        ["held", kV],
        ["other", iV]
      ];
      let fV = "none",
        KV = 0;
      for (const [yV, IV] of lV) IV > KV && (fV = yV, KV = IV);
      return fV
    }
    class yV {
      constructor(VV) {
        this.gap = VV, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(VV, GV) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = VV, GV || this.pageShown(VV))
      }
      pageShown(VV) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = VV, this.gap.restart(VV))
      }
      animationFrame(VV, GV, FV) {
        !this.open || null === this.visibleFromMs || VV <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === GV ? this.gap.paced() : "skipped" === GV ? this.undrawn.skipped++ : "none" === GV && this.undrawn[FV ? "startup" : "view"]++)
      }
      frame(VV) {
        this.open && (this.drawnMs += (0, iV.j)(this.lastFrameMs, VV), this.lastFrameMs = VV, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(VV, GV) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === VV) return this.gap.stop(), null;
        const FV = null === this.visibleFromMs ? null : this.gap.words(!1, GV);
        return this.gap.stop(), {
          end: VV,
          waitedMs: Math.max(GV - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(GV - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: FV
        }
      }
    }

    function IV(VV) {
      return VV < 5e3 ? "brief" : VV < 15e3 ? "short" : VV < 6e4 ? "long" : "very_long"
    }

    function dV(VV, GV) {
      var FV, kV;
      const iV = [...null === VV.page ? [] : VV.page.split(" "), ...lV.filter((GV => VV.undrawn[GV] > 0)).map((VV => `undrawn:${VV}`)), ...GV.canvasEmpty ? ["canvas:empty"] : []];
      return XV([
        ["", `first view unshown, ${GV.cause}, ended ${VV.end}`],
        [", ", 0 === VV.visibleMs ? "visible none" : `visible ${IV(VV.visibleMs)}`],
        [", ", 0 === VV.frames ? "no frames" : `drew ${IV(VV.drawnMs)}`], ...iV.map(((VV, GV) => [0 === GV ? ", " : " ", VV])), [", ", `waited ${IV(VV.waitedMs)}`],
        [", ", GV.bound ? "bound" : "unbound"], ...GV.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", GV.startupLoaded ? "startup in" : "startup out"],
        [", ", GV.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${KV(GV.wait)}${(null!==(FV=null===(kV=GV.wait)||void 0===kV?void 0:kV[4])&&void 0!==FV?FV:0)>0?" gapped":""}`]
      ])
    }

    function XV(VV) {
      let GV = "";
      for (const [FV, iV] of VV) {
        const VV = GV + FV + iV;
        if (VV.length > kV.ib) break;
        GV = VV
      }
      return GV
    }
  },
  41823: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV,
      f: () => gV,
      g: () => RV,
      i: () => eV,
      m: () => MV,
      q: () => LV,
      u: () => dV,
      y: () => XV,
      z: () => jV
    });
    class kV extends Error {
      constructor(VV) {
        super(`the join's code did not load: ${VV instanceof Error?VV.message:String(VV)}`, {
          cause: VV
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === VV || void 0 === VV ? void 0 : VV.request
      }
    }
    let iV = null,
      lV = null,
      fV = null;
    const KV = [];
    let yV = null;

    function IV(VV, GV) {
      try {
        VV(GV)
      } catch (FV) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", FV)
      }
    }

    function dV() {
      return yV
    }

    function XV(VV) {
      null === yV ? KV.push(VV) : IV(VV, yV)
    }

    function MV(VV) {
      return iV ??= Promise.all([FV.e(100), FV.e(134), FV.e(222), FV.e(104), FV.e(260), FV.e(164), FV.e(302), FV.e(287), FV.e(132), FV.e(342), FV.e(343), FV.e(109), FV.e(110), FV.e(285), FV.e(168), FV.e(264), FV.e(58), FV.e(122), FV.e(344), FV.e(330), FV.e(301), FV.e(345), FV.e(80)]).then((() => FV(45263))).then((GV => {
        GV.loadAudio(VV), yV = GV;
        for (const VV of KV.splice(0)) IV(VV, GV);
        return GV
      })).catch((VV => {
        throw iV = null, VV
      })), iV
    }
    async function LV(VV, GV) {
      try {
        const FV = await MV(VV);
        await FV.loadClientGame(GV)
      } catch (FV) {
        throw new kV(FV)
      }
    }

    function jV(VV, GV) {
      lV = {
        running: VV,
        shell: GV
      }
    }

    function RV() {
      return fV
    }
    async function eV(VV) {
      const GV = lV;
      if ((null === GV || void 0 === GV ? void 0 : GV.running) !== VV) throw new Error("the core's session has ended");
      const FV = await MV(GV.shell.audio).catch((VV => {
        throw new kV(VV)
      }));
      if (null !== fV) return fV;
      if (lV !== GV || VV.isStopped) throw new Error("the core stopped while the game code loaded");
      if (fV = FV.startGameHost(VV, GV.shell), null === fV) throw new Error("the core's shared tables didn't read, so the game can't start");
      return fV
    }

    function gV() {
      null !== fV && (null !== yV ? yV.endGameHost(fV) : fV.closeGame()), fV = null, lV = null
    }
  },
  41826: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV,
      e: () => dV
    });
    var kV = FV(7861);
    const iV = {
        Loaded: 0,
        Decode: 1,
        Fetch: 2,
        Size: 3,
        Stalled: 4,
        HttpRefused: 5,
        HttpServer: 6,
        CX: 7,
        NoUrl: 8,
        NoImage: 9,
        Offline: 10,
        Other: 11
      },
      lV = new Map([
        [iV.Decode, "decode"],
        [iV.Fetch, "network"],
        [iV.Size, "size"],
        [iV.Stalled, "stalled"],
        [iV.HttpRefused, "http_4xx"],
        [iV.HttpServer, "http_5xx"],
        [iV.CX, "chunk"],
        [iV.NoUrl, "no_url"],
        [iV.NoImage, "no_image"],
        [iV.Offline, "offline"]
      ]),
      fV = 128,
      KV = new Map([
        [235, "grey_armour"],
        [236, "block"],
        [237, "attachment"],
        [238, "item_particle"],
        [239, "particle"],
        [253, "cape"],
        [254, "mob"],
        [255, "armour"]
      ]),
      yV = 254,
      IV = 4294967295;

    function dV(VV, GV) {
      var FV;
      if (VV !== kV.W.PresentationImageFailed) return;
      if (GV >>> 0 === IV) return {
        image: "not_named"
      };
      const iV = GV >>> 24,
        KV = null !== (FV = lV.get(iV & ~fV)) && void 0 !== FV ? FV : "other";
      return {
        image: `${XV(GV>>>16&255,65535&GV)}:${KV}${0===(iV&fV)?"":":kept"}`
      }
    }

    function XV(VV, GV) {
      var FV;
      return VV === yV && 0 === GV ? "player_skin" : null !== (FV = KV.get(VV)) && void 0 !== FV ? FV : VV < 235 ? "model" : "mob_part"
    }
  },
  41835: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => IV,
      d: () => lV,
      f: () => fV,
      i: () => iV,
      k: () => LV,
      n: () => dV,
      o: () => yV,
      p: () => MV,
      t: () => XV,
      v: () => KV
    });
    var kV = FV(2524);
    const iV = new Uint8Array([12]),
      lV = 2e3,
      fV = 257;

    function KV(VV) {
      const GV = new Uint8Array(4);
      return new DataView(GV.buffer).setUint32(0, VV, !0), GV
    }
    class yV extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class IV extends Error {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          iV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(VV), this.stage = GV, this.code = FV, this.serverText = kV, this.socketOpened = iV, this.name = "JoinError"
      }
    }
    class dV extends Error {
      constructor(VV) {
        super(VV), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class XV extends Error {
      constructor(VV) {
        super((0, kV.d)(VV), {
          cause: VV
        }), this.name = "TrafficCheckError"
      }
    }
    class MV extends Error {
      constructor(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(VV, {
          cause: FV
        }), this.networkLost = GV, this.httpStatus = kV, this.name = "SeatRequestError"
      }
    }
    class LV extends Error {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(VV), this.code = GV, this.serverText = FV, this.name = "MatchmakeError"
      }
    }
  },
  41838: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => eV,
      i: () => gV,
      h: () => RV
    });
    var kV = FV(4589),
      iV = FV(3434),
      lV = FV(13126),
      fV = FV(9662),
      KV = FV(41840);
    const yV = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      IV = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function dV(VV, GV) {
      if (VV instanceof fV.f) return {
        at: yV[GV],
        code: 0
      };
      const FV = (0, lV.i)(VV),
        kV = "number" === typeof FV ? FV : 0;
      return null !== (0, KV.f)(kV).name ? {
        at: "refused",
        code: kV
      } : {
        at: IV[GV],
        code: kV
      }
    }
    var XV = FV(41835),
      MV = FV(41844);
    const LV = "seat reservation expired.",
      jV = "early_leave";

    function RV(VV) {
      if (VV instanceof fV.f) return "expected";
      if (VV instanceof XV.p) return VV.networkLost ? "expected" : "unrecognised";
      if (VV instanceof XV.c) {
        if ("closed" === VV.stage && (0 === VV.code || (0, iV.g)(VV.code))) return "expected";
        if ("roomError" === VV.stage && (VV.serverText === LV || VV.serverText === jV)) return "expected"
      }
      return VV instanceof XV.c || VV instanceof XV.k ? null === (0, KV.f)(VV.code).name ? "unrecognised" : "known" : (0, kV.g)(VV) ? "expected" : VV instanceof XV.t || VV instanceof MV.d ? "known" : "unrecognised"
    }

    function eV(VV) {
      return VV instanceof fV.f ? "timedOut" : "expected" !== RV(VV) || (0, kV.g)(VV) || VV instanceof XV.c && 1001 === VV.code ? void 0 : "failed"
    }

    function gV(VV) {
      return VV instanceof XV.c && "attach" !== VV.stage ? dV(VV, "closed" !== VV.stage || VV.socketOpened ? "socket" : "socket_unopened") : VV instanceof XV.p ? {
        at: "seat_lost",
        code: VV.httpStatus
      } : VV instanceof XV.k || VV instanceof fV.f ? dV(VV, VV instanceof fV.f ? VV.leg : "seat") : void 0
    }
  },
  41852: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => dV,
      e: () => MV,
      g: () => XV
    });
    var kV = FV(36);
    const iV = "wasmJoinWarm",
      lV = 8,
      fV = 64;

    function KV(VV) {
      return "number" === typeof VV && Number.isInteger(VV) && VV >= 0 && VV <= 4294967295
    }

    function yV(VV) {
      if ("object" !== typeof VV || null === VV) return !1;
      const {
        game: GV,
        codes: FV
      } = VV;
      return "string" === typeof GV && "" !== GV && Array.isArray(FV) && FV.every(KV)
    }

    function IV(VV) {
      const GV = VV.getItem(iV);
      return Array.isArray(GV) ? GV.filter(yV).slice(0, lV) : []
    }

    function dV(VV) {
      var GV;
      const FV = IV(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kV.j),
        iV = null === VV ? FV[0] : FV.find((GV => GV.game === VV));
      return Uint32Array.from(null !== (GV = null === iV || void 0 === iV ? void 0 : iV.codes.slice(0, fV)) && void 0 !== GV ? GV : [])
    }

    function XV() {
      var VV, GV;
      return null !== (VV = null === (GV = IV(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kV.j)[0]) || void 0 === GV ? void 0 : GV.game) && void 0 !== VV ? VV : null
    }

    function MV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kV.j;
      const yV = Array.from(GV).filter(KV).slice(0, fV);
      if ("" === VV || 0 === yV.length) return;
      const dV = IV(FV).filter((GV => GV.game !== VV));
      FV.setItem(iV, [{
        game: VV,
        codes: yV
      }, ...dV].slice(0, lV))
    }
  },
  41872: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => IV,
      e: () => dV,
      h: () => jV,
      l: () => MV
    });
    var kV = FV(3376),
      iV = FV(7861),
      lV = FV(41875),
      fV = FV(41879),
      KV = FV(41887),
      yV = FV(41463);
    const IV = 395,
      dV = 2147483648,
      XV = new Uint8Array(0);
    class MV extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class LV extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class jV {
      constructor(VV, GV, FV) {
        var kV, iV, KV, yV, IV;
        let dV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = VV, this.onFailure = FV, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.tX = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const XV = null !== (kV = dV.pace) && void 0 !== kV ? kV : lV.g,
          MV = null !== (iV = dV.fetchFile) && void 0 !== iV ? iV : VV => (0, fV.f)(VV);
        this.fetchFile = VV => XV((() => MV(VV))), this.build = (VV, FV) => XV((() => GV(VV, FV))), this.onWritten = null !== (KV = dV.onWritten) && void 0 !== KV ? KV : null, this.onTaken = null !== (yV = dV.onTaken) && void 0 !== yV ? yV : null, this.onPackFileFailed = null !== (IV = dV.onPackFileFailed) && void 0 !== IV ? IV : null, this.startupLeft = new Set(VV.startup);
        for (const lV of VV.startup) this.request(lV)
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
      drawnUrl(VV) {
        return this.drawn.get(VV)
      }
      request(VV) {
        const GV = this.pending.get(VV);
        if (!0 === (null === GV || void 0 === GV ? void 0 : GV.ask)) return;
        const FV = this.EX(VV, !0);
        FV.recheck = void 0 !== GV;
        const kV = this.drawn.get(VV);
        if (void 0 !== kV) return FV.held = !0, FV.recheck = !0, void this.fetch(VV, FV, kV);
        this.fetchWanted(VV, FV)
      }
      async refresh() {
        const VV = ++this.refreshes,
          GV = new Set;
        for (const lV of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const VV of lV) 0 === (VV & fV.c) && GV.add(VV);
        const FV = [...GV];
        let kV;
        try {
          kV = await Promise.all(FV.map((VV => this.wanted(VV))))
        } catch {
          return null
        }
        if (VV !== this.refreshes) return null;
        const iV = {
          resent: 0,
          refetched: 0,
          delivered: FV.filter((VV => this.drawn.has(VV))).length
        };
        return FV.forEach(((VV, GV) => {
          const {
            url: FV,
            inPlaceOf: lV
          } = kV[GV], fV = this.pending.get(VV);
          if (void 0 !== fV) {
            if (fV.held || void 0 === fV.url) return void(fV.recheck = !0);
            if (fV.url === FV) return;
            iV.refetched++;
            const GV = this.EX(VV, fV.ask);
            return GV.recheck = fV.recheck, void this.fetch(VV, GV, FV, lV)
          }
          const KV = this.written.get(VV);
          void 0 === KV ? this.drawn.get(VV) !== (null !== FV && void 0 !== FV ? FV : void 0) && (iV.resent++, this.fetch(VV, this.EX(VV, !1), FV, lV)) : KV.url !== (null !== FV && void 0 !== FV ? FV : "") && (KV.attempt.recheck = !0)
        })), iV
      }
      taken(VV, GV) {
        const FV = new Set,
          kV = new Set;
        for (const iV of Array.from(GV)) 0 === (iV & dV) ? FV.add(iV) : kV.add((iV & ~dV) >>> 0);
        for (const [iV, lV] of this.written) lV.seq > VV || (this.written.delete(iV), FV.has(lV.seq) ? this.refusedFile(iV, lV) : this.takenFile(iV, lV, !lV.empty && !kV.has(lV.seq)))
      }
      takenFile(VV, GV, FV) {
        const {
          attempt: kV
        } = GV;
        if (FV) {
          var iV;
          this.drawn.set(VV, GV.url), this.undrawn.delete(VV), void 0 !== kV.inPlaceOf ? this.refusedPack.set(VV, kV.inPlaceOf) : kV.held || this.refusedPack.delete(VV), null === (iV = this.onTaken) || void 0 === iV || iV.call(this, VV, !0);
          const FV = this.pending.get(VV);
          if (!0 === (null === FV || void 0 === FV ? void 0 : FV.held) && FV.url !== GV.url) {
            const FV = this.EX(VV, !0);
            FV.held = !0, FV.recheck = !0, this.fetch(VV, FV, GV.url)
          }
        } else {
          var lV;
          this.drawn.has(VV) || this.undrawn.add(VV), null === (lV = this.onTaken) || void 0 === lV || lV.call(this, VV, !1)
        }
        kV.recheck && this.resendIfChanged(VV)
      }
      refusedFile(VV, GV) {
        var FV, kV;
        if (null === (FV = this.onTaken) || void 0 === FV || FV.call(this, VV, !1), this.refusedPack.set(VV, GV.url), this.pending.has(VV)) return void(null === (kV = this.onPackFileFailed) || void 0 === kV || kV.call(this, VV, RV(GV.url)));
        const iV = this.EX(VV, GV.attempt.ask);
        iV.recheck = GV.attempt.recheck, this.afterRefusal(VV, iV, GV.url)
      }
      async afterRefusal(VV, GV, FV) {
        var kV;
        let iV;
        try {
          iV = await this.wanted(VV)
        } catch (lV) {
          return void(this.pending.get(VV) === GV && this.giveUp(VV, GV, FV, lV))
        }
        this.pending.get(VV) === GV && (iV.inPlaceOf !== FV ? GV.ask || (null !== (kV = iV.url) && void 0 !== kV ? kV : void 0) !== this.drawn.get(VV) ? this.fetch(VV, GV, iV.url, iV.inPlaceOf) : this.pending.delete(VV) : this.fallBack(VV, GV, FV, RV(FV)))
      }
      EX(VV, GV) {
        const FV = {
          url: void 0,
          ask: GV,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(VV, FV);
        for (let kV = this.ready.length - 1; kV >= 0; kV--) this.ready[kV].file === VV && this.ready.splice(kV, 1);
        return FV
      }
      async wanted(VV) {
        const GV = await this.files.url(VV);
        return null !== GV && this.refusedPack.get(VV) === GV ? {
          url: await this.files.shippedUrl(VV),
          inPlaceOf: GV
        } : {
          url: GV,
          inPlaceOf: void 0
        }
      }
      fetchWanted(VV, GV) {
        const FV = this.files.url(VV);
        FV instanceof Promise ? FV.then((FV => {
          this.fetchFound(VV, GV, FV)
        }), (FV => {
          this.pending.get(VV) === GV && this.giveUp(VV, GV, "", FV)
        })) : this.fetchFound(VV, GV, FV)
      }
      fetchFound(VV, GV, FV) {
        null !== FV && this.refusedPack.get(VV) === FV ? Promise.resolve(this.files.shippedUrl(VV)).then((kV => {
          this.fetch(VV, GV, kV, FV)
        }), (kV => {
          this.pending.get(VV) === GV && this.giveUp(VV, GV, FV, kV)
        })) : this.fetch(VV, GV, FV)
      }
      fetch(VV, GV, FV, kV) {
        this.pending.get(VV) === GV && (GV.url = FV, GV.inPlaceOf = kV, null !== FV ? this.load(VV, GV, FV) : this.buildFile(VV, GV, "", XV))
      }
      load(VV, GV, FV) {
        const kV = this.tX.get(VV);
        (null === kV || void 0 === kV ? void 0 : kV.url) !== FV ? this.fetchFile(FV).then((kV => {
          var iV, lV;
          this.pending.get(VV) === GV && (this.keptTotal += kV.byteLength - (null !== (iV = null === (lV = this.tX.get(VV)) || void 0 === lV ? void 0 : lV.glb.byteLength) && void 0 !== iV ? iV : 0), this.tX.set(VV, {
            url: FV,
            glb: kV
          }), this.buildFile(VV, GV, FV, kV))
        }), (kV => {
          this.pending.get(VV) === GV && this.fallBack(VV, GV, FV, kV)
        })) : this.buildFile(VV, GV, FV, kV.glb)
      }
      buildFile(VV, GV, FV, kV) {
        let iV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const lV = kV.byteLength > 0 && (0, fV.h)(FV) ? (VV | fV.b) >>> 0 : VV;
        this.queueRecord(VV, GV, FV, kV, this.build(lV, kV), iV)
      }
      queueRecord(VV, GV, FV, kV, lV, fV) {
        lV.then((lV => {
          if (this.pending.get(VV) !== GV) return;
          if (iV.H + (0, iV.Ie)(lV.byteLength) > iV.Qc) return void this.ringRefused(VV, GV, FV, new MV(`${eV(FV)}'s record is ${lV.byteLength-KV.b} bytes, past the cmd ring's ${iV.Qc}`), fV);
          const yV = {
            file: VV,
            url: FV,
            payload: lV,
            glb: kV,
            attempt: GV
          };
          fV ? this.ready.unshift(yV) : this.ready.push(yV)
        }))
      }
      async fallBack(VV, GV, FV, kV) {
        var iV;
        let lV = null,
          fV = kV;
        try {
          lV = await this.files.shippedUrl(VV)
        } catch (KV) {
          fV = KV
        }
        this.pending.get(VV) === GV && (null !== lV && lV !== FV ? (null === (iV = this.onPackFileFailed) || void 0 === iV || iV.call(this, VV, kV), GV.ask || this.drawn.get(VV) !== lV ? (GV.url = lV, GV.inPlaceOf = FV, this.load(VV, GV, lV)) : this.pending.delete(VV)) : this.giveUp(VV, GV, FV, fV))
      }
      ringRefused(VV, GV, FV, kV) {
        let iV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, fV.h)(FV) ? this.fallBack(VV, GV, FV, kV): this.giveUp(VV, GV, FV, kV, iV)
      }
      giveUp(VV, GV, FV, iV) {
        let lV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: VV,
          url: eV(FV),
          error: iV,
          startup: this.startupLeft.has(VV)
        }), GV.ask || !this.drawn.has(VV) ? (0, kV.U)(iV) ? this.queueRecord(VV, GV, FV, XV, Promise.resolve((0, KV.j)(VV, (0, yV.f)(iV))), lV) : this.buildFile(VV, GV, FV, XV, lV) : this.pending.delete(VV)
      }
      async resendIfChanged(VV) {
        var GV;
        if (0 !== (VV & fV.c)) return;
        let FV;
        try {
          FV = await this.wanted(VV)
        } catch {
          return
        }(null !== (GV = FV.url) && void 0 !== GV ? GV : void 0) === this.drawn.get(VV) || this.pending.has(VV) || this.written.has(VV) || this.fetch(VV, this.EX(VV, !1), FV.url, FV.inPlaceOf)
      }
      drain(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === VV) return;
        let FV = 0,
          kV = 0;
        for (; kV < this.ready.length && FV < 262144;) {
          const fV = this.ready[kV];
          if (this.written.has(fV.file)) {
            kV++;
            continue
          }
          const yV = this.nextSeq;
          new DataView(fV.payload.buffer, fV.payload.byteOffset, fV.payload.byteLength).setUint32(KV.e, yV, !0);
          const XV = fV.attempt.held && fV.glb.byteLength > 0 && this.drawn.get(fV.file) === fV.url;
          if (VV(IV, XV ? 1 : 0, fV.payload)) {
            if (this.nextSeq = yV >= dV - 1 ? 1 : yV + 1, this.ready.splice(kV, 1), FV += fV.payload.byteLength, this.pending.delete(fV.file), this.startupLeft.delete(fV.file), this.written.set(fV.file, {
                seq: yV,
                url: fV.url,
                empty: 0 === fV.glb.byteLength,
                attempt: fV.attempt
              }), fV.glb.byteLength > 0) try {
              var iV;
              null === (iV = this.onWritten) || void 0 === iV || iV.call(this, fV.file, fV.glb)
            } catch (lV) {
              console.warn("ModelFeed: reading the file's images failed", lV)
            }
          } else {
            if (null === GV || 0 === fV.glb.byteLength || GV(fV.payload.byteLength)) return;
            this.ready.splice(kV, 1);
            const VV = new MV(`${eV(fV.url)}'s record is ${fV.payload.byteLength-KV.b} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(fV.file, fV.attempt, fV.url, VV, !0)
          }
        }
      }
    }

    function RV(VV) {
      return new LV(`presentation refused ${eV(VV)}`)
    }

    function eV(VV) {
      return VV.startsWith("data:") ? `${VV.slice(0,Math.min(Math.max(VV.indexOf(","),5),64))},...` : VV
    }
  },
  41879: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      c: () => lV,
      f: () => dV,
      h: () => KV,
      k: () => IV,
      n: () => yV
    });
    var kV = FV(3376),
      iV = FV(6223);
    const lV = 2147483648,
      fV = 1073741824;

    function KV(VV) {
      return VV.startsWith("data:")
    }

    function yV(VV) {
      let {
        onTableFailed: GV,
        packUrl: FV
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      IV().catch((VV => {
        null === GV || void 0 === GV || GV(VV)
      }));
      const kV = async GV => (await IV()).fileUrl((GV & ~lV) >>> 0, VV);
      return {
        startup: [],
        url: async VV => {
          if (FV && 0 === (VV & lV)) {
            const GV = await IV(),
              kV = GV.filePackName(VV),
              iV = null === kV || "lifeform" === GV.fileSource(VV) ? null : FV(kV);
            if (null !== iV) return iV
          }
          return kV(VV)
        },
        shippedUrl: kV
      }
    }

    function IV() {
      return FV.e(58).then((() => FV(45289)))
    }
    async function dV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return VV.startsWith("data:") ? (0, iV.c)(VV.slice(VV.indexOf(",") + 1), GV) : (0, kV.L)(VV, {
        spare: GV
      })
    }
  },
  41887: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => yV,
      e: () => IV,
      i: () => jV,
      j: () => MV,
      m: () => XV,
      o: () => LV
    });
    const kV = 826427981,
      iV = 1,
      lV = 2,
      fV = 44,
      KV = 58,
      yV = 8,
      IV = 4;

    function dV(VV, GV, FV) {
      const iV = (new TextEncoder).encode(FV),
        lV = yV + 4 * (GV.length + 2),
        fV = new Uint8Array(lV + (iV.byteLength + 3 & -4)),
        KV = new DataView(fV.buffer);
      return KV.setUint32(0, VV, !0), KV.setUint32(yV, kV, !0), GV.forEach(((VV, GV) => {
        KV.setUint32(yV + 4 * (GV + 1), VV, !0)
      })), KV.setUint32(lV - 4, iV.byteLength, !0), fV.set(iV, lV), fV
    }

    function XV(VV, GV) {
      return dV(VV, [lV], GV)
    }

    function MV(VV, GV) {
      return dV(VV, [iV, KV], GV)
    }

    function LV(VV, GV) {
      return dV(VV, [iV, fV], GV)
    }

    function jV(VV) {
      const GV = yV;
      if (VV.byteLength < GV + 12) return !1;
      const FV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
      return FV.getUint32(GV, !0) === kV && FV.getUint32(GV + 4, !0) === iV && FV.getUint32(GV + 8, !0) === fV
    }
  },
  41665: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV,
      h: () => dV,
      j: () => fV,
      m: () => yV
    });
    var kV = FV(41463);
    class iV extends Error {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${VV}: the module trapped${FV?" in an earlier call":""}: ${String(GV)}`, {
          cause: GV
        }), this.site = VV, this.trap = GV, this.earlier = FV, this.name = "ModuleTrapError", GV instanceof Error && void 0 !== GV.stack && (this.stack = `${this.name}: ${this.message}\n${GV.stack}`)
      }
    }
    const lV = new WeakMap;

    function fV(VV) {
      return lV.has(VV)
    }

    function KV(VV, GV) {
      lV.has(VV) || lV.set(VV, GV)
    }

    function yV(VV, GV) {
      return !!(0, kV.d)(GV) && (KV(VV, GV), !0)
    }
    const IV = [
      ["error", VV => VV.error],
      ["unhandledrejection", VV => VV.reason]
    ];

    function dV(VV, GV, FV) {
      let fV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return lV.has(VV) ? Promise.reject(new iV(GV, lV.get(VV), !0)) : new Promise(((lV, yV) => {
        const dV = FV => {
            KV(VV, FV), LV(), yV(new iV(GV, FV))
          },
          XV = VV => {
            VV instanceof WebAssembly.RuntimeError ? dV(VV) : (LV(), yV(VV))
          },
          MV = IV.map((VV => {
            let [GV, FV] = VV;
            return [GV, VV => {
              const GV = FV(VV);
              (0, kV.d)(GV) && dV(GV)
            }]
          })),
          LV = () => {
            for (const [VV, GV] of MV) null === fV || void 0 === fV || fV.removeEventListener(VV, GV)
          };
        for (const [VV, GV] of MV) null === fV || void 0 === fV || fV.addEventListener(VV, GV);
        let jV;
        try {
          jV = FV()
        } catch (RV) {
          return void XV(RV)
        }
        jV.then((VV => {
          LV(), lV(VV)
        }), XV)
      }))
    }
  },
  41760: (VV, GV, FV) => {
    FV.d(GV, {
      C: () => vV,
      F: () => qV,
      I: () => OV,
      K: () => tV,
      M: () => bV,
      P: () => FG,
      R: () => GG,
      V: () => kG,
      W: () => UV,
      _: () => WV,
      cb: () => CV,
      e: () => uV,
      i: () => rV,
      l: () => hV,
      n: () => sV,
      q: () => nV,
      u: () => HV,
      w: () => xV,
      z: () => SV
    });
    var kV = FV(940),
      iV = FV(7867),
      lV = FV(41764),
      fV = FV(41767);
    const KV = 1,
      yV = 18,
      IV = 19,
      dV = 20,
      XV = 21,
      MV = 22,
      LV = 25,
      jV = 23,
      RV = 24,
      eV = {
        [KV]: "link",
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
        [yV]: "retry linked",
        [IV]: "fallback linked",
        [dV]: "fallback failed",
        [XV]: "link stalled",
        [MV]: "link left pending",
        [jV]: "moved to general",
        [RV]: "moved to unlit",
        [LV]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function gV(VV, GV, FV) {
      return VV === yV ? "program retry" : VV === KV ? "program link" : VV === XV ? "program link stall" : VV === MV ? "program link pending" : VV === LV ? "program preview link pending" : VV === IV || VV === dV || VV === jV || VV === RV ? `program ${GV} ${FV}` : "program"
    }
    const YV = 6,
      wV = 7,
      oV = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [YV]: "meshes pack retry recovered",
        [wV]: "meshes pack retry failed"
      };

    function OV(VV, GV) {
      return VV !== iV.z.RenderInternal ? null : GV === YV ? "recovered" : GV === wV ? "failed" : null
    }

    function tV(VV, GV) {
      return void 0 !== VV && null !== GV && VV.includes("model code") ? `${GV} pack: ${VV}` : VV
    }

    function qV(VV) {
      return "recovered" === VV ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const AV = {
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
      TV = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      cV = 13,
      pV = 14,
      aV = 15,
      BV = {
        [cV]: "underwater twins path",
        [aV]: "underwater twins built"
      };

    function mV(VV) {
      return VV >>> 8 & 15
    }

    function DV(VV) {
      var GV;
      return null !== (GV = kV.Vb[VV - 1]) && void 0 !== GV ? GV : null
    }

    function CV(VV, GV) {
      if (VV !== iV.z.RenderSerialLinks || (255 & GV) !== cV) return null;
      const FV = mV(GV);
      if (0 === FV) return "twins_on";
      const kV = DV(FV);
      return null === kV ? null : `twins_off_${kV}`
    }

    function UV(VV) {
      var GV;
      const FV = null === (GV = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== VV && void 0 !== VV ? VV : "")) || void 0 === GV ? void 0 : GV[1];
      return null !== FV && void 0 !== FV ? FV : null
    }
    const JV = {
        11: "none read after view",
        12: "some read after view"
      },
      EV = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...JV,
        ...BV,
        [pV]: "underwater twins tripped"
      },
      uV = 16,
      rV = 17,
      ZV = 5;

    function WV(VV, GV, FV) {
      return VV === iV.z.RenderSerialLinks && (GV & (1 << ZV) - 1) === FV ? GV >>> ZV : null
    }

    function vV(VV, GV) {
      return VV === iV.z.RenderSerialLinks && (255 & GV) === pV
    }

    function SV(VV, GV) {
      return VV === iV.z.RenderSerialLinks && (void 0 !== BV[255 & GV] || null !== WV(VV, GV, uV) || null !== WV(VV, GV, rV))
    }
    const PV = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function HV(VV, GV) {
      return VV === iV.z.RenderSerialLinks && void 0 !== JV[GV]
    }

    function nV(VV, GV) {
      return VV === iV.z.RenderInternal && (GV >>> 8 & 255) === MV
    }

    function xV(VV, GV) {
      return VV === iV.z.RenderInternal && (GV >>> 8 & 255) === LV
    }

    function sV(VV, GV) {
      return VV === iV.z.RenderSerialLinks && void 0 !== PV[15 & GV]
    }
    const NV = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function zV(VV, GV) {
      var FV;
      return null !== (FV = VV[GV]) && void 0 !== FV ? FV : (0, fV.b)(GV)
    }

    function bV() {
      return (0, fV.b)((0, lV.e)())
    }

    function hV(VV, GV) {
      switch (VV) {
        case iV.z.RenderSceneRowNotDrawn:
          return {
            words: ` ${zV(AV,GV)}`, instance: String(GV), group: String(VV)
          };
        case iV.z.RenderChunkMeshNotDrawn: {
          const FV = 0 === (128 & GV) ? "" : " shortage",
            kV = GV >>> 8;
          return {
            words: ` ${zV(TV,127&GV)}${FV}${0===kV?"":` kind ${(0,fV.b)(kV)}`}`,
            instance: String(GV),
            group: String(VV)
          }
        }
        case iV.z.RenderInternal: {
          const FV = zV(oV, 255 & GV),
            kV = GV >>> 8 & 255;
          if (0 === kV) {
            const kV = OV(VV, GV);
            return null !== kV ? {
              words: ` ${FV}`,
              instance: String(GV),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: kV
              }
            } : {
              words: ` ${FV}`,
              instance: String(GV),
              group: String(VV)
            }
          }
          const iV = zV(eV, kV),
            lV = GV >>> 16;
          return {
            words: ` ${FV} ${iV} program ${(0,fV.b)(lV)}`,
            instance: `${FV} ${iV} ${lV}`,
            group: gV(kV, iV, FV),
            gpuDetails: {
              programFailure: iV,
              program: String(lV)
            }
          }
        }
        case iV.z.RenderSerialLinks: {
          if (sV(VV, GV)) {
            const VV = function(VV) {
              const GV = (GV, FV) => (0, fV.b)(VV >>> GV & (1 << FV) - 1),
                FV = VV >>> 30 & 1 ? " restored" : "";
              return `link census ${PV[15&VV]} linked ${GV(22,8)} failed ${GV(4,6)} retried ${GV(10,6)} fallback ${GV(16,6)}${FV}`
            }(GV);
            return {
              words: ` ${VV}`,
              instance: String(15 & GV),
              group: "link census",
              gpuDetails: {
                linkCensus: VV
              }
            }
          }
          const FV = 255 & GV;
          if (FV === pV || void 0 !== BV[FV]) {
            const iV = zV(EV, FV),
              lV = FV === pV ? function(VV) {
                var GV;
                const FV = mV(VV),
                  iV = {
                    twinsTrip: null !== (GV = DV(FV)) && void 0 !== GV ? GV : String(FV)
                  },
                  lV = kV.Ub[(VV >>> 12 & 15) - 1];
                return void 0 !== lV && (iV.twinsCall = lV, iV.twinsCallMs = String(VV >>> 16)), iV
              }(GV) : void 0;
            return {
              words: ` ${iV}`,
              instance: String(FV),
              group: String(VV),
              gpuDetails: {
                serialLinks: iV,
                ...lV
              },
              countContext: lV
            }
          }
          const iV = WV(VV, GV, uV),
            lV = WV(VV, GV, rV),
            KV = null !== iV ? `underwater twins ready ${iV} ms after view` : null !== lV ? `underwater twins slowest step ${lV} ms` : zV(EV, GV);
          return {
            words: ` ${KV}`,
            instance: String(GV),
            group: String(VV),
            gpuDetails: {
              serialLinks: KV
            }
          }
        }
        case iV.z.RenderGlErrorAfterRestore: {
          const FV = zV(NV, 65535 & GV),
            kV = GV >>> 16,
            iV = 65535 !== kV;
          return {
            words: ` ${FV}${iV?` program ${(0,fV.b)(kV)}`:""}`,
            instance: String(GV),
            group: String(VV),
            gpuDetails: iV ? {
              glError: FV,
              program: String(kV)
            } : {
              glError: FV
            }
          }
        }
        default:
          return null
      }
    }
    const QV = 2,
      VG = new Map;

    function GG(VV) {
      let {
        group: GV,
        instance: FV
      } = VV, kV = VG.get(GV);
      return void 0 === kV && (kV = [], VG.set(GV, kV)), !kV.includes(FV) && (kV.length >= QV || (kV.push(FV), !1))
    }

    function FG() {
      return VG.size > 0
    }

    function kG() {
      VG.clear()
    }
  },
  41844: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => cV,
      h: () => UV
    });
    var kV = FV(5880),
      iV = FV(5888),
      lV = FV(2534),
      fV = FV(27),
      KV = FV(6699),
      yV = FV(5795),
      IV = FV(989),
      dV = FV(36),
      XV = (FV(5841), FV(5854));
    const MV = "lowFullModelDraw";

    function LV() {
      const VV = (0, IV.u)(),
        GV = null === VV ? void 0 : function(VV) {
          return "adreno_6" === VV ? (0, XV.g)() ? .1 : 1 : "adreno_7" === VV ? .1 : void 0
        }(VV);
      return void 0 !== GV && function() {
        const VV = dV.j.getItem(MV);
        if ("number" === typeof VV && VV >= 0 && VV < 1) return VV;
        const GV = Math.random();
        return dV.j.setItem(MV, GV), GV
      }() >= GV
    }
    var jV = FV(7867),
      RV = FV(41852),
      eV = FV(41860),
      gV = FV(10397);

    function YV(VV, GV) {
      const FV = eV.q[GV.policy];
      if (void 0 !== GV.builtIn) return VV.setShaderPackPreset((0, kV.f)(GV.builtIn, GV.plantless), FV);
      const iV = (0, gV.d)(GV.variants);
      return VV.setShaderPack(iV.variantFlags, iV.hooks, iV.moduleCodes, (0, eV.M)(GV.layers), FV, GV.keepCircleShadows)
    }
    var wV = FV(41866);
    const oV = 0,
      OV = 1,
      tV = 2,
      qV = 3,
      AV = 4,
      TV = "shaderPack:failedToCompile";
    class cV extends Error {
      constructor(VV) {
        super(`the shader pack can't run in this game: ${VV}`), this.messageKey = VV, this.name = "ShaderPackJoinError"
      }
    }
    let pV = !1;
    const aV = "strict";

    function BV(VV) {
      var GV;
      return null !== (GV = VV.harnessPolicy) && void 0 !== GV ? GV : aV
    }
    class mV {
      constructor(VV) {
        this.deps = VV, this.pagePack = void 0, this.loaded = null, this.policy = aV, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = VV.load().catch((GV => (VV.warn("the shader pack could not load: the game draws without it", GV), {
          status: "none"
        }))).then((async VV => (this.loaded = VV, "active" === VV.status && (this.handOverToPreviews(VV.pack, BV(VV)), this.policy = await this.homePolicy(VV), this.handOver()), VV)))
      }
      async join(VV) {
        this.leave();
        const GV = this.game,
          [FV, lV] = await Promise.all([this.pagePack, this.policyOf(VV)]);
        if (GV !== this.game || "none" === FV.status || pV) return null;
        const fV = "active" === FV.status ? (0, kV.q)(FV.pack, lV) : (0, iV.s)(FV.variants, lV);
        if (fV && "active" === FV.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (fV) {
          const VV = this.cantRun(FV, lV);
          if (null !== VV) return VV
        } else if ("blocked" === FV.status || null === this.packCore()) return null;
        return this.policy = lV, this.handOver(), fV && this.refused ? TV : (this.joined = !0, this.offInThisGame = !fV, null)
      }
      async joinWithoutGame() {
        this.leave();
        const VV = await this.pagePack;
        if ("active" !== VV.status || pV) return;
        const GV = BV(VV);
        GV !== this.policy && (this.policy = GV, this.handOver())
      }
      async replay(VV) {
        var GV;
        const FV = this.join(VV);
        this.replayGame = this.game;
        const kV = await FV;
        null === kV ? (await (null === (GV = this.deps.looks) || void 0 === GV ? void 0 : GV.ensure(this.joinedGlLook()).catch((VV => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", VV)
        }))), this.playable()) : this.deps.failInGame(kV, !1)
      }
      cantRun(VV, GV) {
        const {
          noWebGpu: FV
        } = this.deps, kV = this.packCore();
        if ("blocked" === VV.status) {
          return "shaderPack:failedUnchecked" === VV.messageKey && null === kV && FV.noAdapter ? FV.messageKey : VV.messageKey
        }
        return this.refused || this.failedPolicies.has(GV) ? TV : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !pV
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const VV = this.codeInJoinedGame();
        return null === VV ? null : (0, wV.h)(VV, this.policy)
      }
      implInJoinedGame() {
        const VV = this.codeInJoinedGame();
        return null === VV ? null : (0, wV.d)(VV)
      }
      codeInJoinedGame() {
        var VV;
        return this.runsInJoinedGame() && "active" === (null === (VV = this.loaded) || void 0 === VV ? void 0 : VV.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(TV);
          else {
            null !== this.couldntRun ? this.notify(KV.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [VV, GV] of this.fallbackPolicies) GV.has(this.policy) && this.notifyFallback(VV)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(VV) {
        for (const {
            code: GV,
            detail: FV
          }
          of VV) {
          if (GV !== jV.z.RenderShaderPackNotRun) continue;
          const VV = 255 & FV;
          if (null === this.deps.looks || VV === qV) switch (VV) {
            case oV:
              this.refused = !0, this.failed();
              break;
            case OV:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case tV:
            case AV: {
              const GV = VV === AV ? "sky" : "model";
              let FV = this.fallbackPolicies.get(GV);
              FV || (FV = new Set, this.fallbackPolicies.set(GV, FV)), FV.add(this.policy), this.playing && this.notifyFallback(GV);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (pV) return;
        pV = !0, this.deps.droppedToClassic();
        const {
          looks: VV,
          core: GV,
          previews: FV
        } = this.deps, kV = () => {
          for (const VV of [GV, FV]) null !== VV && VV.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === VV) return void kV();
        (async () => {
          for (let FV = 1;; FV++) try {
            return void await VV.ensure("classic")
          } catch (GV) {
            if (3 === FV) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", GV);
            await (0, lV.d)(2e3)
          }
        })().finally(kV)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(TV) : this.failedWhileJoining = !0)
      }
      fail(VV) {
        const GV = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(VV, GV)
      }
      notifyFallback(VV) {
        this.notified.has(VV) || (this.notified.add(VV), this.notify(KV.h[VV].notice))
      }
      notify(VV, GV) {
        const FV = this.game;
        this.deps.notify(VV, (() => FV === this.game && this.joined), GV)
      }
      packCore() {
        const VV = this.loaded;
        return null === this.deps.looks || "active" === (null === VV || void 0 === VV ? void 0 : VV.status) && void 0 !== VV.pack.builtIn ? this.deps.core : null
      }
      handOver() {
        var VV;
        const GV = this.packCore();
        null !== GV && "active" === (null === (VV = this.loaded) || void 0 === VV ? void 0 : VV.status) && (YV(GV, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(VV, GV) {
        const {
          previews: FV
        } = this.deps;
        null === FV || null !== this.deps.looks && void 0 === VV.builtIn || YV(FV, {
          ...VV,
          policy: GV
        })
      }
      homePolicy(VV) {
        const GV = this.deps.likelyGame();
        return null !== VV.harnessPolicy || null === GV ? Promise.resolve(BV(VV)) : this.policyOf(GV)
      }
      policyOf(VV) {
        return this.deps.policyOf(VV).catch((VV => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", VV), aV)))
      }
    }
    const DV = "wasmShaderPackNotice";
    let CV = !1;

    function UV(VV, GV, iV, lV, IV) {
      let dV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const XV = Promise.all([Promise.resolve().then((() => FV(5822))), Promise.resolve().then((() => FV(5860)))]).then((GV => {
        let [{
          noteShaderPackPresetRenderer: FV
        }, {
          noteShaderPackPresetV2Renderer: kV,
          presetV2RendererOf: iV
        }] = GV;
        FV((() => Promise.resolve(null !== VV && "webgpu" === (null === IV || void 0 === IV ? void 0 : IV.backend)))), kV(iV(null !== VV, IV))
      })).catch((VV => {
        lV("the shader pack preset test could not load", VV)
      }));
      return CV || (CV = !0, fV.i.subscribe(DV, (VV => {
        let {
          translationKey: GV,
          stillCurrent: FV,
          reasonKey: kV
        } = VV;
        FV() && fV.i.wX("chat", (0, KV.k)(GV, kV))
      }))), new mV({
        load: async () => (await XV, async function(VV, GV) {
          const {
            shaderPackPage: iV,
            harnessShaderPackMode: lV
          } = await FV.e(164).then((() => FV(42096))), fV = await iV.load();
          if ("active" !== fV.status) return fV;
          const {
            pack: KV
          } = fV;
          if (void 0 !== KV.builtIn) {
            if (null !== VV) {
              if (pV) return {
                status: "none"
              };
              try {
                await VV.ensure("low")
              } catch (IV) {
                return GV("WebGL2's built-in Low look did not load: the page draws the default's", IV), {
                  status: "none"
                }
              }
            }
            const FV = (0, kV.j)(KV.builtIn) && (null !== VV || LV());
            return {
              status: "active",
              pack: {
                builtIn: KV.builtIn,
                plantless: FV
              },
              harnessPolicy: lV()
            }
          }
          const {
            shaderPackTextures: yV
          } = await FV.e(165).then((() => FV(10393)));
          return {
            status: "active",
            pack: {
              variants: KV.variants,
              layers: yV().layers,
              keepCircleShadows: KV.keepCircleShadows
            },
            harnessPolicy: lV()
          }
        }(dV, lV)),
        policyOf: JV,
        likelyGame: RV.g,
        core: VV,
        previews: GV,
        noWebGpu: iV,
        notify: (VV, GV, FV) => {
          const kV = {
            translationKey: VV,
            stillCurrent: GV,
            reasonKey: FV
          };
          fV.i.wX(DV, kV, !0)
        },
        failInGame: (VV, GV) => {
          GV && Promise.all([FV.e(164), FV.e(322)]).then((() => FV(44111))).then((VV => {
            let {
              reportShaderPackFailedInGame: GV
            } = VV;
            GV()
          })).catch((VV => {
            lV("the shader pack's failure could not be reported", VV)
          })), fV.i.wX(KV.f, VV)
        },
        looks: dV,
        droppedToClassic: () => {
          (0, yV.f)(), Promise.all([FV.e(164), FV.e(322)]).then((() => FV(44111))).then((VV => {
            let {
              reportLowDroppedToClassic: GV
            } = VV;
            GV()
          })).catch((VV => {
            lV("the built-in Low's drop to the default look could not be reported", VV)
          }))
        },
        warn: lV
      })
    }
    async function JV(VV) {
      var GV;
      const [{
        shaderPackPage: kV,
        harnessShaderPackMode: iV
      }, {
        getShaderPackPolicy: lV
      }] = await Promise.all([FV.e(164).then((() => FV(42096))), FV.e(323).then((() => FV(54041)))]);
      return await kV.load(), null !== (GV = iV()) && void 0 !== GV ? GV : lV(VV)
    }
  },
  41894: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV,
      c: () => eV,
      g: () => yV,
      k: () => IV,
      o: () => dV,
      r: () => MV
    });
    var kV = FV(41535),
      iV = FV(41898);
    const lV = "atlas:",
      fV = 3e4;
    class KV extends Error {
      constructor(VV, GV) {
        super(`fetching ${VV} answered HTTP ${GV}`), this.url = VV, this.status = GV, this.name = "TerrainTextureFetchError"
      }
    }

    function yV(VV) {
      if (!VV.startsWith(lV)) return null;
      const GV = Number(VV.slice(lV.length));
      return Number.isInteger(GV) && GV >= 0 ? GV : null
    }
    async function IV() {
      const VV = await FV.e(9).then((() => FV(39539)));
      return {
        atlasSheets: VV.blockAtlasUrls,
        texture: GV => {
          var FV, kV, lV;
          return null !== (FV = null !== (kV = null !== (lV = VV.animatedBlockTextures[GV]) && void 0 !== lV ? lV : VV.rotatedBlockTextures[GV]) && void 0 !== kV ? kV : iV.b[GV]) && void 0 !== FV ? FV : null
        }
      }
    }
    async function dV(VV) {
      const GV = new AbortController,
        FV = setTimeout((() => {
          GV.abort(new DOMException(`${VV} took over ${fV} ms`, "TimeoutError"))
        }), fV);
      let kV;
      try {
        const FV = await fetch(VV, {
          signal: GV.signal
        });
        if (!FV.ok) throw new KV(VV, FV.status);
        kV = await FV.blob()
      } finally {
        clearTimeout(FV)
      }
      const iV = await createImageBitmap(kV, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return MV(iV)
      } finally {
        iV.close()
      }
    }
    const XV = 8192;

    function MV(VV) {
      const {
        width: GV,
        height: FV
      } = VV, iV = Math.max(1, Math.min(FV, XV)), lV = (0, kV.d)(GV, iV, {
        willReadFrequently: !0
      });
      if (!lV) throw new Error("no 2D context to read the texture back");
      lV.globalCompositeOperation = "copy";
      const fV = new Uint8Array(GV * FV * 4);
      for (let kV = 0; kV < FV; kV += iV) {
        const KV = Math.min(iV, FV - kV);
        lV.drawImage(VV, 0, kV, GV, KV, 0, 0, GV, KV), fV.set(lV.getImageData(0, 0, GV, KV).data, kV * GV * 4)
      }
      return {
        width: GV,
        height: FV,
        pixels: fV
      }
    }
    async function LV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dV;
      const kV = [],
        iV = await Promise.all(VV.map((async VV => {
          var iV, fV;
          const KV = null !== (iV = null === (fV = GV.decoded) || void 0 === fV ? void 0 : fV.call(GV, VV)) && void 0 !== iV ? iV : null,
            IV = null === KV ? function(VV, GV) {
              if (VV.startsWith(lV)) {
                var FV;
                const kV = yV(VV);
                return null === kV ? null : null !== (FV = GV.atlasSheets[kV]) && void 0 !== FV ? FV : null
              }
              return GV.texture(VV)
            }(VV, GV) : null,
            dV = null !== KV && void 0 !== KV ? KV : null === IV ? null : FV(IV);
          if (null === dV) return kV.push({
            name: VV,
            url: IV,
            error: new Error(`no URL for terrain texture ${VV}`)
          }), null;
          try {
            const GV = await dV;
            if (GV.pixels.byteLength !== GV.width * GV.height * 4) throw new Error(`decoded ${GV.pixels.byteLength} bytes for ${GV.width}x${GV.height} texels`);
            return {
              name: VV,
              texture: GV
            }
          } catch (XV) {
            return kV.push({
              name: VV,
              url: IV,
              error: XV
            }), null
          }
        }))),
        fV = iV.filter((VV => null !== VV)),
        KV = new Uint32Array(2 * fV.length);
      fV.forEach(((VV, GV) => {
        let {
          texture: FV
        } = VV;
        KV[2 * GV] = FV.width, KV[2 * GV + 1] = FV.height
      }));
      return {
        handOver: {
          names: fV.map((VV => {
            let {
              name: GV
            } = VV;
            return GV
          })),
          textures: fV.map((VV => {
            let {
              texture: GV
            } = VV;
            return GV.pixels
          })),
          sizes: KV
        },
        failures: kV
      }
    }
    const jV = [2e3, 1e4, 3e4, 6e4, 12e4];

    function RV() {}
    class eV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jV,
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = VV, this.retryMs = GV, this.keepBelow = FV, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IV,
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const kV = ++this.started,
          iV = {
            decode: FV.decode,
            wholeAtlas: FV.wholeAtlas
          };
        return this.loadAndHandOver(GV, iV, VV, (() => {
          var VV;
          return kV < this.landed || !1 === (null === (VV = FV.wanted) || void 0 === VV ? void 0 : VV.call(FV))
        }), {
          onTaken: (VV, FV) => {
            this.landed = kV, this.current = {
              mine: kV,
              sources: GV,
              load: iV,
              tX: VV,
              failed: FV
            }
          }
        })
      }
      restore(VV) {
        var GV;
        const FV = this.current;
        if (null === FV) return Promise.resolve(null);
        if ((null === (GV = this.restoring) || void 0 === GV ? void 0 : GV.mine) === FV.mine) return this.restoring.done;
        const kV = {
          mine: FV.mine,
          done: this.restoreLanded(FV, VV).finally((() => {
            this.restoring === kV && (this.restoring = null)
          }))
        };
        return this.restoring = kV, kV.done
      }
      async restoreLanded(VV, GV) {
        const FV = () => this.landed !== VV.mine,
          {
            tX: kV
          } = VV;
        if (null !== kV) return this.stopped() ? null : this.core.setTerrainTextures(kV.names, kV.textures, kV.sizes);
        let iV = GV;
        for (let lV = 0;; lV++) {
          const GV = this.retryMs.at(lV),
            kV = {
              allOrNothingExcept: void 0 === GV ? void 0 : VV.failed
            },
            fV = await this.loadAndHandOver(VV.sources, VV.load, iV, FV, kV);
          if (!1 !== fV || void 0 === GV || this.stopped()) return fV;
          if (iV = RV, await new Promise((VV => {
              setTimeout(VV, GV)
            })), FV()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(VV, GV, FV, kV) {
        let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const lV = this.core.terrainTextureNames();
        var fV;
        if (0 === lV.length) return null === (fV = iV.onTaken) || void 0 === fV || fV.call(iV, null, new Set), !0;
        let KV, IV;
        try {
          KV = await VV(), IV = await LV(lV, KV, GV.decode)
        } catch (eV) {
          return kV() ? null : (FV({
            name: null,
            url: null,
            error: eV
          }), !1)
        }
        if (kV() || this.stopped()) return null;
        for (const yV of IV.failures) FV(yV);
        const dV = iV.allOrNothingExcept;
        if (void 0 !== dV && IV.failures.some((VV => {
            let {
              name: GV
            } = VV;
            return null === GV || !dV.has(GV)
          })) || !0 === GV.wholeAtlas && IV.failures.some((VV => {
            let {
              name: GV
            } = VV;
            return null === GV || null !== yV(GV)
          }))) return !1;
        const {
          handOver: XV
        } = IV, MV = function(VV) {
          return VV.textures.reduce(((VV, GV) => VV + GV.byteLength), 0)
        }(XV) < this.keepBelow, jV = this.core.setTerrainTextures(XV.names, XV.textures, XV.sizes, MV ? void 0 : () => {
          !async function(VV, GV) {
            await GV;
            for (const {
                buffer: kV
              }
              of VV) {
              const VV = kV;
              var FV;
              if (!VV.detached) null === (FV = VV.transfer) || void 0 === FV || FV.call(VV, 0)
            }
          }(XV.textures, KV.heldUntil)
        });
        if (jV) {
          var RV;
          const VV = new Set(IV.failures.flatMap((VV => {
            let {
              name: GV
            } = VV;
            return null === GV ? [] : [GV]
          })));
          null === (RV = iV.onTaken) || void 0 === RV || RV.call(iV, MV ? XV : null, VV)
        }
        return jV
      }
    }
  },
  41904: (VV, GV, FV) => {
    function kV(VV) {
      return "fetch" === VV || "timeout" === VV || "integrity" === VV ? "download" : "browser"
    }
    FV.d(GV, {
      b: () => iV,
      d: () => yV,
      e: () => dV,
      g: () => KV,
      k: () => fV,
      l: () => IV,
      o: () => kV,
      p: () => lV
    });
    const iV = "https://discord.gg/playbloxd";

    function lV(VV, GV) {
      return "download" === VV ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === VV || "noContext" === VV || "graphicsLost" === VV ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${VV}Title`,
        help: `wasmUnsupported:${VV}Help${GV?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: GV ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: GV ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === VV ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function fV(VV, GV) {
      return {
        ...lV(VV, GV),
        help: GV ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${VV}StillHelp`
      }
    }

    function KV(VV) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${VV}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function yV(VV, GV) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: GV ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: VV.code
        },
        discordLink: GV,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function IV() {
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

    function dV(VV, GV, FV) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: FV ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: VV.reason
        },
        discordLink: null === VV.name,
        confirm: GV ? "general:reconnect" : VV.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  41764: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => yV,
      i: () => IV
    });
    var kV = FV(116),
      iV = FV(6889);
    const lV = "webgpuPipeline";

    function fV(VV) {
      return VV.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let KV = null;

    function yV() {
      if (null === KV) try {
        VV = (0, kV.getBrowserName)(), GV = (0, kV.getBrowserVersion)(), FV = (0, kV.getOperatingSystem)(), iV = (0, kV.getOperatingSystemVersion)(), KV = `${VV.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===GV?"unknown":fV(GV)}-${FV}${void 0===iV?"":`_${fV(iV)}`}`
      } catch (lV) {
        console.warn("The user agent couldn't be read for its browser code", lV), KV = "unknown"
      }
      var VV, GV, FV, iV;
      return KV
    }

    function IV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const GV = `WGPU-${yV()}`,
        kV = (VV, kV) => {
          const {
            reason: fV,
            message: KV
          } = kV, yV = String(KV);
          if ((0, iV.v)(fV, yV)) return;
          const IV = {
            pipeline: null !== VV && void 0 !== VV ? VV : "",
            reason: String(fV),
            browserMessage: yV
          };
          Promise.resolve().then((() => FV(41744))).then((VV => {
            let {
              reportCrash: FV
            } = VV;
            FV({
              kind: "coreError",
              code: GV,
              site: lV,
              fatal: !1,
              message: `${IV.pipeline} ${IV.reason}: ${IV.browserMessage}`,
              details: IV,
              error: kV
            })
          })).catch((VV => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", VV)
          }))
        },
        fV = VV.createRenderPipelineAsync;
      VV.createRenderPipelineAsync = function(VV) {
        return fV.call(this, VV).catch((GV => {
          throw kV(VV.label, GV), GV
        }))
      };
      const KV = VV.createComputePipelineAsync;
      VV.createComputePipelineAsync = function(VV) {
        return KV.call(this, VV).catch((GV => {
          throw kV(VV.label, GV), GV
        }))
      }
    }
  },
  10397: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => pV,
      g: () => aV,
      i: () => AV,
      l: () => qV
    });
    var kV = FV(5888);
    const iV = 8,
      lV = 3,
      fV = 1,
      KV = 2,
      yV = 4,
      IV = 8,
      dV = 16,
      XV = 32,
      MV = 64,
      LV = 128,
      jV = 256,
      RV = 512,
      eV = 1024,
      gV = 2048,
      YV = 16384,
      wV = 32768,
      oV = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", kV.l, kV.j];

    function OV(VV) {
      if (!VV) return 0;
      const GV = oV.indexOf(VV);
      if (GV <= 0) throw new Error(`"${VV}" is not a shader pack hook function`);
      return GV
    }

    function tV(VV) {
      if (0 === VV) return null;
      const GV = oV[VV];
      if (void 0 === GV) throw new Error(`${VV} is not a shader pack hook function id`);
      return GV
    }

    function qV(VV) {
      const GV = kV.d.length;
      return {
        strict: VV >= GV,
        program: kV.d[VV % GV]
      }
    }

    function AV(VV) {
      return Number(VV.strict) * kV.d.length + kV.d.indexOf(VV.program)
    }

    function TV(VV) {
      return "" === VV ? [] : VV.split(" ")
    }

    function cV(VV) {
      if (null === VV) return 0;
      if (VV === kV.l) return jV;
      if (VV === kV.j) return RV;
      throw new Error(`"${VV}" is not what bloxdSky calls`)
    }

    function pV(VV) {
      const GV = {
        variantFlags: new Uint16Array(iV),
        hooks: new Uint8Array(iV * lV),
        moduleCodes: Array(iV).fill(""),
        reads: Array(2 * iV).fill("")
      };
      for (const FV of VV) {
        const VV = AV(FV.key),
          kV = (VV, GV) => null === FV.hooks.surface || FV.reads.fragment.includes(VV) ? 0 : GV;
        GV.variantFlags[VV] = (FV.sceneDepth ? fV : 0) | (FV.movesVertices ? KV : 0) | (FV.sunShadow ? yV : 0) | (FV.airShadow ? IV : 0) | (FV.discards ? dV : 0) | kV("localPosition", XV) | kV("enchantSpeed", MV) | kV("enchantTier", LV) | cV(FV.sky) | (FV.noise ? eV : 0) | (FV.stars ? gV : 0) | (FV.texel ? YV : 0) | (FV.skyCells ? wV : 0), GV.hooks[VV * lV] = OV(FV.hooks.vertex), GV.hooks[VV * lV + 1] = OV(FV.hooks.surface), GV.hooks[VV * lV + 2] = OV(FV.hooks.light), GV.moduleCodes[VV] = FV.moduleCode, GV.reads[2 * VV] = FV.reads.vertex.join(" "), GV.reads[2 * VV + 1] = FV.reads.fragment.join(" ")
      }
      if (VV.some((VV => void 0 !== VV.retryModuleCode))) {
        const FV = Array(iV).fill("");
        for (const GV of VV) FV[AV(GV.key)] = GV.retryModuleCode ?? "";
        GV.moduleCodes.push(...FV)
      }
      return GV
    }

    function aV(VV) {
      const {
        hooks: GV,
        moduleCodes: FV,
        reads: XV
      } = VV;
      return Array.from(VV.variantFlags, ((VV, MV) => {
        const LV = MV * lV,
          oV = FV[iV + MV];
        return {
          key: qV(MV),
          hooks: {
            vertex: tV(GV[LV]),
            surface: tV(GV[LV + 1]),
            light: tV(GV[LV + 2])
          },
          moduleCode: FV[MV],
          sceneDepth: 0 !== (VV & fV),
          sunShadow: 0 !== (VV & yV),
          airShadow: 0 !== (VV & IV),
          movesVertices: 0 !== (VV & KV),
          discards: 0 !== (VV & dV),
          sky: 0 !== (VV & jV) ? kV.l : 0 !== (VV & RV) ? kV.j : null,
          noise: 0 !== (VV & eV),
          stars: 0 !== (VV & gV),
          texel: 0 !== (VV & YV),
          skyCells: 0 !== (VV & wV),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(FV[MV]),
          reads: {
            vertex: TV(XV[2 * MV]),
            fragment: TV(XV[2 * MV + 1])
          },
          ...oV ? {
            retryModuleCode: oV
          } : {}
        }
      }))
    }
  },
  41860: (VV, GV, FV) => {
    FV.d(GV, {
      C: () => IV,
      F: () => KV,
      G: () => yV,
      J: () => fV,
      M: () => wV,
      N: () => eV,
      Q: () => gV,
      U: () => YV,
      e: () => iV,
      h: () => kV,
      i: () => RV,
      m: () => LV,
      q: () => oV,
      u: () => dV,
      y: () => XV,
      z: () => lV
    });
    const kV = 3,
      iV = 0,
      lV = 1,
      fV = 2,
      KV = {
        uniform: 3,
        JL: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      yV = 10,
      IV = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      dV = {
        texture: 14,
        sampler: 15
      },
      XV = 256,
      MV = "BloxdPackInputs",
      LV = "bloxdPackInputs",
      jV = [{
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
      RV = 80;

    function eV() {
      const VV = jV.map((VV => {
          let {
            name: GV,
            type: FV
          } = VV;
          return `    ${GV}: ${FV},\n`
        })).join(""),
        GV = `@group(${kV})`,
        FV = dV;
      return `struct ${MV} {\n${VV}}\n${GV} @binding(${iV}) var<uniform> ${LV}: ${MV};\n${GV} @binding(${FV.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${GV} @binding(${FV.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function gV() {
      const VV = new Uint8Array(XV * XV * 4);
      for (let GV = 0; GV < VV.length; GV++) {
        let FV = GV ^ GV >>> 16;
        FV = Math.imul(FV, 2146121005), FV ^= FV >>> 15, FV = Math.imul(FV, 2221713035), VV[GV] = (FV ^ FV >>> 16) >>> 24
      }
      return VV
    }

    function YV(VV, GV) {
      const FV = new DataView(VV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, RV),
        [kV, iV, lV, fV, KV, yV] = jV;
      FV.setFloat32(kV.offset, GV.seconds, !0), FV.setUint32(iV.offset, GV.lit ? 1 : 0, !0);
      for (let IV = 0; IV < 3; IV++) FV.setInt32(lV.offset + 4 * IV, GV.renderOffset[IV], !0), FV.setFloat32(fV.offset + 4 * IV, GV.sunDirection[IV], !0), FV.setFloat32(KV.offset + 4 * IV, GV.eyePosition[IV], !0), FV.setFloat32(yV.offset + 4 * IV, GV.shadowDirection[IV], !0)
    }

    function wV(VV) {
      const GV = new Uint32Array(Math.max(1, VV.length));
      return VV.forEach(((VV, FV) => {
        let {
          id: kV,
          rotation: iV
        } = VV;
        GV[FV] = 65535 & kV | (3 & iV) << 16
      })), GV
    }
    const oV = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  41913: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV,
      f: () => lV,
      h: () => yV,
      i: () => fV,
      l: () => iV
    });
    const kV = /^alloc_failed (\d+) bytes$/;

    function iV(VV, GV) {
      return lV(VV, GV) ? `trap=alloc_failed ${GV} bytes` : `trap=${VV}`
    }

    function lV(VV, GV) {
      return "unreachable" === VV && GV > 0
    }

    function fV(VV, GV, FV) {
      const kV = function(VV) {
        return VV instanceof WebAssembly.RuntimeError ? /unreachable/i.test(VV.message) ? "unreachable" : /out of bounds/i.test(VV.message) ? "out_of_bounds" : "runtime_error" : (VV instanceof RangeError || VV instanceof Error && "InternalError" === VV.name) && /call stack|recursion/i.test(VV.message) ? "stack_overflow" : "js_error"
      }(VV);
      if ("unreachable" !== kV) return {
        kind: kV,
        panic: null,
        refusedBytes: 0
      };
      const iV = GV(),
        lV = FV();
      return {
        kind: kV,
        panic: lV > 0 ? null : iV,
        refusedBytes: lV
      }
    }
    const KV = 300;

    function yV(VV) {
      return VV.replace(/\s*\n\s*/g, " / ").slice(0, KV)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);