export const id = 151;
export const ids = [149, 151];
export const modules = {
  13572: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      d: () => rZ,
      g: () => pZ,
      i: () => gZ,
      m: () => IZ,
      p: () => KZ,
      s: () => CZ
    });
    var aZ = QZ(913),
      sZ = QZ(8518);

    function GZ(ZZ) {
      return pZ(ZZ) === aZ.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function pZ(ZZ) {
      return "object" === typeof ZZ && null !== ZZ ? ZZ.code : void 0
    }
    const yZ = new Set([aZ.d.failedConnectionArgs.code, aZ.d.failedConnectionArgs2.code, aZ.d.failedConnectionArgs4.code, aZ.d.failedConnectionArgs5.code]);

    function rZ(ZZ) {
      return "refused" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.at) && yZ.has(ZZ.code)
    }
    let NZ = 0;

    function gZ() {
      return NZ++, 1 === NZ ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function IZ(ZZ) {
      var fZ;
      return null !== (fZ = Object.keys(sZ.d).find((fZ => sZ.d[fZ] === ZZ))) && void 0 !== fZ ? fZ : null
    }

    function CZ(ZZ) {
      return "notWhitelisted" === ZZ ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const KZ = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  42387: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      return String(ZZ).replace(/\d/g, (ZZ => String.fromCharCode(97 + Number(ZZ))))
    }
    QZ.d(fZ, {
      e: () => aZ
    })
  },
  42443: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ,
      g: () => pZ
    });
    var aZ = QZ(42431);
    const sZ = ["boot", "core_ready", "joined"];
    class GZ {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = ZZ, this.frames = fZ, this.onOver = QZ, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = ZZ, this.step = QZ, this.stepAtMs = ZZ, fZ || this.show(ZZ), !0)
      }
      reach(ZZ, fZ) {
        !this.open || sZ.indexOf(ZZ) <= sZ.indexOf(this.step) || (this.step = ZZ, this.stepAtMs = fZ, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(fZ - this.visibleFromMs, 0), this.visibleFromMs = fZ, this.gap.restart(fZ)))
      }
      pageShown(ZZ) {
        this.open && null === this.visibleFromMs && this.show(ZZ)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(ZZ, fZ) {
        var QZ, aZ, sZ, GZ;
        const pZ = this.startMs;
        if (null === pZ || this.over) return null;
        const yZ = null === this.visibleFromMs ? 0 : Math.max(fZ - this.visibleFromMs, 0);
        if (this.visibleMs + yZ < 2e3) return "hidden" !== ZZ ? this.done() : null !== this.visibleFromMs && (this.hide(fZ), this.hides++), null;
        const rZ = null === this.visibleFromMs ? null : this.gap.seen(fZ),
          NZ = {
            end: ZZ,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + yZ,
            visibleMs: this.visibleMs + yZ,
            waitedMs: Math.max(fZ - pZ, 0),
            stepWaitedMs: Math.max(fZ - this.stepAtMs, 0),
            hides: this.hides,
            page: null === rZ ? "" : this.gap.words(!1, fZ),
            seenMs: null !== (QZ = null === rZ || void 0 === rZ ? void 0 : rZ.spanMs) && void 0 !== QZ ? QZ : 0,
            rafs: null !== (aZ = null === rZ || void 0 === rZ ? void 0 : rZ.rafs) && void 0 !== aZ ? aZ : 0,
            timers: null !== (sZ = null === rZ || void 0 === rZ ? void 0 : rZ.timers) && void 0 !== sZ ? sZ : 0,
            timerGapMs: null !== (GZ = null === rZ || void 0 === rZ ? void 0 : rZ.longestGapMs) && void 0 !== GZ ? GZ : 0
          };
        return this.done(), NZ
      }
      show(ZZ) {
        this.visibleFromMs = ZZ, this.gap.restart(ZZ), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(ZZ) {
        if (null === this.visibleFromMs) return;
        const fZ = Math.max(ZZ - this.visibleFromMs, 0);
        this.visibleMs += fZ, this.stepVisibleMs += fZ, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function pZ(ZZ, fZ) {
      const QZ = [
        ["", `boot unshown, ${ZZ.step}, ended ${ZZ.end}`], ...fZ.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...fZ.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === fZ.videoAd ? [] : [
          [", ", `ad:${fZ.videoAd}`]
        ],
        [", ", `step visible ${(0,aZ.m)(ZZ.stepVisibleMs)}`],
        [", ", `visible ${(0,aZ.m)(ZZ.visibleMs)}`], ...ZZ.page.split(" ").filter((ZZ => "" !== ZZ)).map(((ZZ, fZ) => [0 === fZ ? ", " : " ", ZZ])), [", ", `waited ${(0,aZ.m)(ZZ.waitedMs)}`], ...ZZ.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, aZ.g)(QZ)
    }
  },
  42469: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      e: () => NZ,
      h: () => yZ,
      i: () => GZ
    });
    var aZ = QZ(913),
      sZ = QZ(3475);

    function GZ(ZZ) {
      const fZ = ZZ.endsWith(aZ.k);
      return {
        text: (fZ ? ZZ.slice(0, -aZ.k.length) : ZZ) || null,
        dropsCache: fZ
      }
    }
    const pZ = "Either your internet isn't working or this is a bug.";

    function yZ(ZZ, fZ) {
      const QZ = NZ(ZZ);
      return null !== QZ.name && "" === aZ.d[QZ.name].text && null !== fZ ? fZ : QZ.reason
    }
    const rZ = "You were removed from the game.";

    function NZ(ZZ) {
      var fZ;
      let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const GZ = null !== (fZ = Object.keys(aZ.d).find((fZ => aZ.d[fZ].code === ZZ))) && void 0 !== fZ ? fZ : null;
      if (null === GZ) return {
        code: ZZ,
        name: GZ,
        reason: null !== QZ && void 0 !== QZ ? QZ : `${pZ}\nCode: ${ZZ}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: yZ,
        canReconnect: NZ = !1
      } = aZ.d[GZ], gZ = ZZ === aZ.d.outdatedVersion.code || ZZ === aZ.d.loadRecaptchaError.code;
      return {
        code: ZZ,
        name: GZ,
        reason: "" !== yZ ? yZ : null !== QZ && void 0 !== QZ ? QZ : ZZ === aZ.d.gameOrPluginKick.code ? rZ : `Code: ${ZZ}`,
        canReconnect: NZ,
        automaticallyReconnect: (0, sZ.r)(ZZ),
        requiresRefresh: gZ
      }
    }
  },
  42407: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ,
      f: () => gZ,
      i: () => pZ,
      m: () => sZ,
      p: () => yZ,
      s: () => NZ
    });
    class aZ extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function sZ(ZZ) {
      return ZZ instanceof RangeError && /call stack/i.test(ZZ.message) || ZZ instanceof Error && "InternalError" === ZZ.name && /recursion/i.test(ZZ.message)
    }
    const GZ = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function pZ(ZZ) {
      var fZ;
      return ZZ instanceof WebAssembly.RuntimeError || ZZ instanceof aZ || sZ(ZZ) && GZ.test(null !== (fZ = ZZ.stack) && void 0 !== fZ ? fZ : "")
    }

    function yZ(ZZ, fZ) {
      if (pZ(ZZ)) throw ZZ;
      console.error(fZ, ZZ)
    }

    function rZ(ZZ, fZ, QZ, sZ, GZ) {
      if (fZ % sZ !== 0 || fZ + QZ > ZZ.byteLength) throw new aZ(`${GZ}: ${QZ} bytes at ${fZ}, ${sZ}-aligned, outside ${ZZ.byteLength} bytes of memory`)
    }

    function NZ(ZZ, fZ, QZ, aZ, sZ) {
      return 0 === QZ ? null : (rZ(fZ, QZ, aZ * ZZ.BYTES_PER_ELEMENT, ZZ.BYTES_PER_ELEMENT, sZ), new ZZ(fZ, QZ, aZ))
    }

    function gZ(ZZ, fZ, QZ, aZ, sZ) {
      return 0 === fZ ? null : (rZ(ZZ, fZ, QZ, aZ, sZ), new DataView(ZZ, fZ, QZ))
    }
  },
  42526: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ
    });
    const aZ = {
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
  42362: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => vZ,
      e: () => uZ,
      h: () => CZ,
      k: () => IZ
    });
    const aZ = 2e3,
      sZ = "unavailable";
    let GZ = () => Promise.resolve().then((() => QZ(2388))),
      pZ = null,
      yZ = null,
      rZ = NZ();

    function NZ() {
      let ZZ = () => {};
      return {
        promise: new Promise((fZ => {
          ZZ = () => {
            fZ(null)
          }
        })),
        resolve: ZZ
      }
    }

    function gZ() {
      if (null === pZ) {
        const ZZ = GZ();
        pZ = ZZ, ZZ.then((fZ => {
          pZ === ZZ && (yZ = fZ)
        }), (() => {
          pZ === ZZ && (pZ = null)
        }))
      }
      return pZ
    }

    function IZ() {
      gZ().catch((() => {}))
    }

    function CZ() {
      rZ.resolve()
    }

    function KZ(ZZ, fZ, QZ, aZ) {
      if (null === ZZ) return {
        errorKind: fZ,
        fingerprint: sZ,
        dedupe: `${fZ}|${aZ}`
      };
      const {
        fingerprint: GZ
      } = ZZ.clientErrorKey(fZ, QZ, aZ);
      return {
        errorKind: fZ,
        fingerprint: GZ,
        dedupe: GZ
      }
    }

    function vZ(ZZ, fZ, QZ, aZ) {
      return null === yZ ? aZ ? (IZ(), KZ(null, ZZ, fZ, QZ)) : null : KZ(yZ, ZZ, fZ, QZ)
    }
    async function uZ(ZZ, fZ, QZ) {
      let sZ;
      const GZ = new Promise((ZZ => {
        sZ = setTimeout((() => {
          ZZ(null)
        }), aZ)
      }));
      try {
        return KZ(await Promise.race([gZ(), GZ, rZ.promise]), ZZ, fZ, QZ)
      } catch {
        return KZ(null, ZZ, fZ, QZ)
      } finally {
        clearTimeout(sZ)
      }
    }
  },
  42360: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      BUILT_IN_ANIMATIONS_SITE: () => Sf,
      CAMERA_DIRECTOR_SITE: () => Ef,
      CORE_ERRORS_SITE: () => uf,
      EVENT_OVERFLOW_SITE: () => Wf,
      FIRST_VIEW_SITE: () => Mf,
      GraphicsLostError: () => RQ,
      HIDDEN_KILL_RETRY_WORDS: () => Ra,
      HIDDEN_RESTORE_FALLBACK_WORDS: () => Ta,
      JOIN_SITE: () => zf,
      LEAVE_SITE: () => hf,
      MAIN_THREAD_SITE: () => Xf,
      MODEL_FEED_SITE: () => of,
      MODEL_POOL_SITE: () => nf,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => Uf,
      NON_FATAL_REPORTS_PER_SESSION: () => pQ,
      PIXEL_N_CHANGE_MEASUREMENT: () => ta,
      PREVIEW_ANIMATIONS_SITE: () => Af,
      QUALITY_STEPS_SITE: () => tf,
      RENDER_RELOAD_SITE: () => bf,
      REQUEST_DEVICE_SITE: () => df,
      TEXTURE_NAMES_SITE: () => Jf,
      TEXTURE_PACK_FEED_SITE: () => Lf,
      TEXTURE_PACK_SWAP_SITE: () => ef,
      TurnstilePageError: () => Ga,
      WASM_LOAD_SITE: () => qf,
      countRenderLost: () => wa,
      crashError: () => KQ,
      crashReportsSettled: () => XQ,
      deviceLossFields: () => UQ,
      deviceLossWords: () => Fa,
      flushCrashReports: () => eQ,
      joinFailureCode: () => pa,
      loadRecoveryCode: () => jQ,
      lokiTransport: () => Df,
      modelFailureCode: () => Ka,
      readTrap: () => DQ,
      renderLoss: () => xa,
      renderReloadMessage: () => ma,
      reportBootUnshown: () => da,
      reportCameraDirectorFault: () => ka,
      reportCoreErrors: () => tQ,
      reportCrash: () => vQ,
      reportDataLoadFailure: () => as,
      reportDisconnect: () => Ia,
      reportDroppedRequiredLimits: () => Za,
      reportEventOverflow: () => na,
      reportFirstViewNoTerrain: () => Ma,
      reportFirstViewUnshown: () => Xa,
      reportGlOpenReload: () => fa,
      reportLightFault: () => Wa,
      reportLoadRecovery: () => BQ,
      reportLoadReload: () => aa,
      reportMainStall: () => Ea,
      reportMemoryShed: () => La,
      reportModelFailure: () => va,
      reportModelPoolFailure: () => ua,
      reportModelsModuleRetry: () => qa,
      reportNoBackendRetry: () => xQ,
      reportNoGraphicsScreen: () => oQ,
      reportPageJoinFailure: () => ra,
      reportPixelNChange: () => ia,
      reportQualityStepsThrew: () => Ha,
      reportReconnectGaveUp: () => Ca,
      reportRenderRecovery: () => hQ,
      reportRenderReload: () => Zs,
      reportReplayFault: () => Ua,
      reportStaleBuildReload: () => Gs,
      reportStoppedCore: () => OQ,
      reportTerrainTextureFailure: () => fs,
      reportTexturePackFeedLoadFailure: () => ha,
      reportTexturePackKeptOut: () => oa,
      reportUnstreamedCoreLoad: () => sa,
      reportUnusedSeat: () => ga,
      reportWorkerLost: () => Ja,
      reportWorkerStartTimeout: () => Pa,
      reportWorldgenGaveUp: () => Sa,
      reportWorldgenLoadFailure: () => za,
      reportWorldgenWorkerLost: () => ca,
      reportWorldgenWorkerTrapped: () => Aa,
      resetCrashReports: () => dQ,
      sendOffGameLoss: () => cQ,
      setCrashAdPreload: () => jf,
      setCrashBackend: () => wf,
      setCrashCoreRecycles: () => Bf,
      setCrashScreen: () => Rf,
      setCrashTransport: () => Ff,
      showCrash: () => YQ,
      showJoinFailure: () => ya,
      showUnsupported: () => mQ,
      unknownSkyWords: () => EQ,
      unsupportedCrashScreen: () => lQ,
      warmCrashCounts: () => qQ
    });
    var aZ = QZ(164),
      sZ = QZ(137),
      GZ = QZ(1756),
      pZ = QZ(1614),
      yZ = QZ(1621),
      rZ = QZ(2409),
      NZ = QZ(965),
      gZ = QZ(7416),
      IZ = QZ(2404),
      CZ = QZ(7143),
      KZ = QZ(42362),
      vZ = QZ(1247);
    const uZ = "wasm client fatal panic",
      qZ = 120,
      zZ = 160,
      hZ = new RegExp(`^(?:${["called `Option::unwrap\\(\\)` on a `None` value","index out of bounds: the len is \\d+ but the index is \\d+","range (?:start|end) index \\d+ out of range for slice of length \\d+","slice index starts at \\d+ but ends at \\d+","attempt to (?:add|subtract|multiply|divide|negate|shift left|shift right|calculate the remainder)[a-z ]*","(?:RefCell )?already (?:mutably )?borrowed","internal error: entered unreachable code","not (?:yet )?implemented","capacity overflow","explicit panic"].join("|")})`),
      oZ = /^(called `Result::unwrap\(\)` on an `Err` value|a WebGPU call failed): JsValue\((.*)/,
      nZ = /^\w{1,40}: (?:GPU\w+\.\w+: [A-Za-z ]+|Failed to execute '\w+' on 'GPU\w+')/,
      JZ = /^TypeError: (?:(?:null|undefined) is not an object \(evaluating '[\w$.()[\], ]{1,80}'\)|Cannot read properties of (?:null|undefined) \(reading '\w{1,40}'\))/;

    function cZ(ZZ) {
      var fZ, QZ, aZ, sZ, GZ, pZ;
      const [, yZ, rZ] = null !== (fZ = oZ.exec(ZZ)) && void 0 !== fZ ? fZ : [];
      var NZ;
      if (void 0 === rZ) return null === (NZ = hZ.exec(ZZ)) || void 0 === NZ ? void 0 : NZ[0];
      const gZ = "a WebGPU call failed" === yZ ? null === (QZ = /^\w{1,40}(?=:)/.exec(rZ)) || void 0 === QZ ? void 0 : QZ[0] : void 0;
      return null !== (aZ = null !== (sZ = null === (GZ = nZ.exec(rZ)) || void 0 === GZ ? void 0 : GZ[0]) && void 0 !== sZ ? sZ : null === (pZ = JZ.exec(rZ)) || void 0 === pZ ? void 0 : pZ[0]) && void 0 !== aZ ? aZ : gZ && `${gZ}: withheld`
    }

    function bZ(ZZ) {
      var fZ, QZ;
      const [, aZ, sZ] = null !== (fZ = /^panicked at (\S+?:\d+:\d+):?\s*(.*)/.exec(ZZ)) && void 0 !== fZ ? fZ : [];
      return void 0 === aZ || void 0 === sZ ? {
        at: "unknown",
        words: "withheld"
      } : {
        at: aZ.slice(-qZ),
        words: (null !== (QZ = cZ(sZ)) && void 0 !== QZ ? QZ : "withheld").slice(0, zZ)
      }
    }
    let AZ = !1;
    var WZ = QZ(8383),
      SZ = QZ(42371),
      LZ = QZ(42387),
      eZ = QZ(42390),
      MZ = QZ(3475);
    var XZ = QZ(7320),
      dZ = QZ(826),
      EZ = QZ(116),
      tZ = QZ(796),
      iZ = QZ(3483),
      HZ = QZ(10131),
      PZ = QZ(1149),
      UZ = QZ(42398),
      kZ = QZ(42431),
      VZ = QZ(42443),
      DZ = QZ(42445),
      YZ = QZ(42451),
      OZ = QZ(8385);
    const FZ = new Map([
        [OZ.z.SetCamDir, "set_cam_dir"],
        [OZ.z.SetCameraZoom, "set_camera_zoom"],
        [OZ.z.PlayerZoom, "player_zoom_option"],
        [OZ.z.ForcedDirection, "forced_camera_direction_option"],
        [448, "third_person_for"],
        [OZ.z.ScriptedPose, "scripted_pose"],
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
      TZ = new Map([
        [OZ.C.Length, "length"],
        [OZ.C.NotFinite, "not_finite"],
        [OZ.C.ZeroDirection, "zero_direction"],
        [OZ.C.OutOfRange, "out_of_range"],
        [OZ.C.UnknownKind, "unknown_kind"]
      ]);

    function RZ(ZZ, fZ) {
      var QZ, aZ;
      if (ZZ !== WZ.bb.CameraCmdBad) return;
      const sZ = 65535 & fZ,
        GZ = fZ >>> 16;
      return {
        lastErrorDetail: `${null!==(QZ=FZ.get(sZ))&&void 0!==QZ?QZ:`cmd_${sZ}`}:${null!==(aZ=TZ.get(GZ))&&void 0!==aZ?aZ:`kind_${GZ}`}`
      }
    }
    var mZ = QZ(42456),
      lZ = QZ(42462),
      xZ = QZ(42338),
      wZ = QZ(3416),
      jZ = QZ(3420),
      BZ = QZ(42496);
    const Zf = 99999,
      ff = 999999,
      Qf = 9999999,
      af = 999999999;

    function sf(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zf;
      return null === ZZ || void 0 === ZZ ? "none" : String(Math.min(fZ, Math.max(0, Math.round(ZZ))))
    }
    var Gf = QZ(42437),
      pf = QZ(42517),
      yf = QZ(42530),
      rf = QZ(42537),
      Nf = QZ(6664),
      gf = QZ(42540),
      If = QZ(42270),
      Cf = QZ(42053),
      Kf = QZ(42544);
    const vf = "[bloxd-wasm-client]",
      uf = "coreErrors",
      qf = "wasmLoad",
      zf = "join",
      hf = "leave",
      of = "modelFeed",
      nf = "modelWorkerPool",
      Jf = "textureNames",
      bf = "renderReload",
      Af = "previewAnimations",
      Wf = "eventOverflow",
      Sf = "builtInAnimations",
      Lf = "texturePackFeed",
      ef = "texturePackSwap",
      Mf = "firstView",
      Xf = "mainThread",
      df = "requestDevice",
      Ef = "cameraDirector",
      tf = "qualitySteps",
      Hf = 300,
      Pf = 64,
      Uf = 8;
    let kf = 0;
    const Vf = new Set,
      Df = (ZZ, fZ) => {
        const QZ = ZQ[ZZ.kind],
          aZ = {
            backend: mf,
            adPreload: lf,
            coreRecycles: xf
          };
        if (null === QZ) return void Yf(ZZ, fZ, aZ, null);
        const sZ = (0, KZ.c)(QZ, ZZ.message, ZZ.code, ZZ.fatal);
        null === sZ ? LQ("Loki", (async () => {
          Yf(ZZ, fZ, aZ, await (0, KZ.e)(QZ, ZZ.message, ZZ.code))
        })) : Yf(ZZ, fZ, aZ, sZ)
      };

    function Yf(ZZ, fZ, QZ, aZ) {
      let {
        backend: sZ,
        adPreload: GZ,
        coreRecycles: pZ
      } = QZ;
      const {
        kind: rZ,
        code: NZ,
        site: gZ,
        fatal: CZ,
        details: KZ
      } = ZZ;
      if (!CZ)
        if (null === aZ || (0, IZ.e)(aZ.errorKind) || Vf.has(aZ.dedupe)) {
          if (kf >= Uf) return;
          kf++
        } else Vf.add(aZ.dedupe);
      const vZ = {
        ...KZ,
        kind: rZ,
        code: NZ,
        site: gZ,
        fatal: String(CZ),
        backend: sZ
      };
      GZ && (vZ.adPreload = "true"), pZ > 0 && (vZ.coreRecycles = String(pZ)), null !== aZ && (vZ.errorKind = aZ.errorKind, vZ.fingerprint = aZ.fingerprint), fZ instanceof Error && "string" === typeof fZ.stack && (vZ.causeStack = fZ.stack.slice(0, 2e3)), (0, yZ.fW)(KQ(ZZ, fZ), vZ)
    }
    let Of = Df;

    function Ff(ZZ) {
      const fZ = Of;
      return Of = ZZ, fZ
    }
    let Tf = () => {};

    function Rf(ZZ) {
      const fZ = Tf;
      return Tf = ZZ, fZ
    }
    let mf = "unpicked",
      lf = !1,
      xf = 0;

    function wf(ZZ) {
      mf = ZZ
    }

    function jf(ZZ) {
      lf = ZZ
    }

    function Bf(ZZ) {
      xf = ZZ
    }
    const ZQ = {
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
      fQ = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      QQ = new Set(["unstreamedLoad"]),
      aQ = new Set(["linkCensus", "linksReadAfterView", "pixelNChange"]);

    function sQ(ZZ) {
      return aQ.has(ZZ) || QQ.has(ZZ)
    }
    let GQ = !1;
    const pQ = 20,
      yQ = new Map;
    let rQ = 0,
      NQ = 0;
    const gQ = new Set;
    let IQ = null;
    const CQ = new Set;

    function KQ(ZZ, fZ) {
      const QZ = Object.assign(new Error(`${ZZ.code}: ${ZZ.message}`), {
        name: "WasmClientCrash",
        cause: null !== fZ && void 0 !== fZ ? fZ : void 0
      });
      return fZ instanceof Error && fZ.stack && (QZ.stack = fZ.stack), QZ
    }

    function vQ(ZZ) {
      var fZ, aZ;
      const {
        kind: sZ,
        code: GZ,
        site: pZ,
        fatal: yZ,
        message: NZ,
        error: gZ
      } = ZZ, IZ = !1 !== ZZ.toTransport && !QQ.has(sZ), CZ = !yZ && IZ && !aQ.has(sZ), KZ = {
        kind: sZ,
        code: GZ,
        site: pZ,
        fatal: yZ,
        message: NZ,
        details: null !== (fZ = ZZ.details) && void 0 !== fZ ? fZ : {}
      };
      void 0 !== ZZ.countContext && (KZ.countContext = ZZ.countContext);
      const vZ = `${GZ}@${pZ}${void 0===ZZ.instance?"":`#${ZZ.instance}`}${yZ?"!":""}`,
        uZ = (null !== (aZ = yQ.get(vZ)) && void 0 !== aZ ? aZ : 0) + 1;
      if (yQ.set(vZ, uZ), 1 === uZ && (sQ(sZ) || SQ((() => {
          const fZ = ZZ.countAs;
          void 0 === fZ || gQ.has(fZ.errorKind) ? (0, rZ.l)(sZ, GZ, NZ) : (0, rZ.i)(fZ.errorKind, fZ.code, `${fZ.error.name}: ${fZ.error.message}`)
        }))), void 0 !== ZZ.countAs && 1 === uZ && zQ(ZZ.countAs), uZ > 1 ? 0 === (uZ & uZ - 1) && SQ((() => {
          console.warn(`${vf} ${GZ} at ${pZ} reported ${uZ} times`)
        })) : CZ && rQ >= pQ ? SQ((() => {
          console.warn(`${vf} ${sZ} ${GZ} at ${pZ}: ${NZ} (not sent: the session's ${pQ} went)`, KZ.details, null !== gZ && void 0 !== gZ ? gZ : "")
        })) : (CZ && rQ++, function(ZZ, fZ, aZ, sZ) {
          var GZ, pZ;
          const {
            kind: yZ,
            code: NZ,
            site: gZ,
            fatal: IZ,
            message: CZ,
            details: KZ
          } = ZZ;
          SQ((() => {
            (IZ ? console.error : console.warn)(`${vf} ${yZ} ${NZ} at ${gZ}: ${CZ}`, KZ, null !== fZ && void 0 !== fZ ? fZ : "")
          }));
          const vZ = fQ[yZ],
            uZ = null !== (GZ = null !== (pZ = ZQ[yZ]) && void 0 !== pZ ? pZ : vZ) && void 0 !== GZ ? GZ : null;
          sZ || null === uZ || uQ((async () => {
            const {
              reportCappedWasmFailure: fZ,
              reportUncappedWasmFailure: aZ,
              reportWasmFailure: sZ
            } = await QZ.e(302).then((() => QZ(42041))), GZ = aQ.has(yZ) ? aZ : void 0 === vZ ? sZ : fZ, pZ = function(ZZ) {
              let {
                kind: fZ,
                site: QZ,
                fatal: aZ,
                details: sZ,
                countContext: GZ
              } = ZZ;
              if ("crash" !== fZ) return GZ;
              return {
                ...sZ,
                site: QZ,
                fatal: String(aZ)
              }
            }(ZZ), gZ = () => {
              void 0 === pZ ? GZ(uZ, CZ, NZ) : GZ(uZ, CZ, NZ, pZ)
            };
            sQ(yZ) ? (0, rZ.b)(gZ) : gZ()
          }));
          aZ && SQ((() => {
            Of(ZZ, fZ)
          }))
        }(KZ, gZ, IZ, void 0 !== ZZ.countAs)), yZ) {
        var qZ;
        const fZ = null !== (qZ = ZZ.screen) && void 0 !== qZ ? qZ : {
          text: (0, rf.d)(KZ, !0),
          reload: !0,
          stillBlocked: null
        };
        SQ((() => {
          Tf(fZ)
        }))
      }
      return KZ
    }

    function uQ(ZZ) {
      LQ("counts", (async () => {
        const {
          peekVisitSessionId: fZ
        } = await Promise.resolve().then((() => QZ(1230)));
        null !== fZ() && (await ZZ(), GQ = !0)
      }))
    }

    function qQ() {
      Promise.all([Promise.resolve().then((() => QZ(1230))), QZ.e(302).then((() => QZ(42041)))]).catch((ZZ => {
        console.warn(`${vf} the counts' modules didn't load ahead`, ZZ)
      }))
    }

    function zQ(ZZ) {
      gQ.has(ZZ.errorKind) || (gQ.add(ZZ.errorKind), uQ((async () => {
        const {
          reportClientError: fZ
        } = await Promise.resolve().then((() => QZ(2379)));
        fZ(ZZ.errorKind, ZZ.error, ZZ.code, !0, void 0, ZZ.fields)
      })))
    }

    function hQ(ZZ, fZ) {
      LQ("render_lost", (async () => {
        const [{
          reportClientError: aZ
        }, {
          CAPPED_COUNTS_VISIT_CAP: sZ
        }] = await Promise.all([Promise.resolve().then((() => QZ(2379))), QZ.e(302).then((() => QZ(42041)))]);
        aZ("render_lost", fZ, ZZ, !0, sZ)
      }))
    }

    function oQ(ZZ, fZ) {
      const {
        noGraphics: aZ
      } = ZZ;
      if (void 0 === aZ) return;
      const sZ = null !== IQ;
      IQ = AQ(ZZ), sZ || uQ((async () => {
        const {
          reportAnalyticsClick: ZZ
        } = await Promise.resolve().then((() => QZ(1937)));
        ZZ({
          id: "play.no_graphics_screen",
          value: `${aZ}:${(0,EZ.isMobileApp)()?"app":"web"}:${fZ}`
        })
      }))
    }
    const nQ = 10;
    let JQ = [];

    function cQ(ZZ) {
      LQ("counts", (async () => {
        const {
          onVisitStarted: fZ,
          peekVisitSessionId: aZ
        } = await Promise.resolve().then((() => QZ(1230)));
        if (null === aZ()) {
          if (0 === JQ.length) {
            const ZZ = fZ((() => {
              ZZ();
              const fZ = JQ;
              JQ = [], LQ("counts", (() => bQ(fZ)))
            }))
          }
          JQ.length < nQ && JQ.push({
            ...ZZ,
            idle: !0
          })
        } else await bQ([ZZ])
      }))
    }
    async function bQ(ZZ) {
      const {
        reportOffGameLoss: fZ
      } = await QZ.e(354).then((() => QZ(45857)));
      for (const QZ of ZZ) fZ(QZ);
      GQ = !0
    }

    function AQ(ZZ) {
      let {
        noGraphics: fZ,
        help: QZ
      } = ZZ;
      return void 0 === fZ ? null : `${fZ}:${QZ.slice(QZ.indexOf(":")+1)}`
    }

    function WQ(ZZ, fZ) {
      return null === fZ ? ZZ : {
        ...ZZ,
        noGlScreen: fZ
      }
    }

    function SQ(ZZ) {
      try {
        ZZ()
      } catch (fZ) {
        try {
          console.warn(`${vf} could not send a report`, fZ)
        } catch {}
      }
    }

    function LQ(ZZ, fZ) {
      try {
        const QZ = fZ().catch((fZ => {
          console.warn(`${vf} could not send the report to ${ZZ}`, fZ)
        })).finally((() => {
          CQ.delete(QZ)
        }));
        CQ.add(QZ)
      } catch (QZ) {
        console.warn(`${vf} could not send the report to ${ZZ}`, QZ)
      }
    }
    async function eQ(ZZ) {
      let fZ;
      (0, KZ.h)();
      const QZ = new Promise((QZ => {
        fZ = setTimeout(QZ, ZZ)
      }));
      await Promise.race([MQ(), QZ]), clearTimeout(fZ)
    }
    async function MQ() {
      if (await Promise.allSettled([...CQ]), GQ) try {
        const {
          flushClientAnalyticsEvents: ZZ
        } = await Promise.resolve().then((() => QZ(1951)));
        await ZZ()
      } catch (ZZ) {
        console.warn(`${vf} could not send the counts`, ZZ)
      }
    }
    async function XQ() {
      for (; CQ.size > 0;) await Promise.allSettled([...CQ])
    }

    function dQ() {
      yQ.clear(), IQ = null, rQ = 0, GQ = !1, kf = 0, Vf.clear(), NQ = 0, gQ.clear(), JQ = [], AZ = !1, (0, SZ.R)()
    }

    function EQ(ZZ) {
      const fZ = "object" === typeof ZZ && null !== ZZ ? ZZ.type : ZZ;
      return "string" !== typeof fZ ? "sky not named" : `sky ${JSON.stringify(Array.from(fZ).slice(0,Pf).join(""))}`
    }

    function tQ(ZZ, fZ, QZ, aZ, sZ, GZ) {
      NQ += fZ;
      for (const {
          code: IZ,
          detail: CZ
        }
        of ZZ) {
        var yZ, rZ, NZ;
        const ZZ = (0, WZ.te)(IZ),
          fZ = (0, SZ.r)(IZ, CZ),
          KZ = fZ || (0, SZ.m)(IZ, CZ),
          vZ = (0, SZ.E)(IZ, CZ),
          uZ = fZ ? "CORE-RenderPreviewLinkPending" : KZ ? "CORE-RenderLinkPending" : null !== vZ ? (0, SZ.C)(vZ) : `CORE-${ZZ}`,
          qZ = (0, SZ.i)(IZ, CZ),
          zZ = null === aZ || void 0 === aZ ? void 0 : aZ(IZ, CZ),
          hZ = void 0 !== (null === qZ || void 0 === qZ ? void 0 : qZ.gpuDetails),
          oZ = hZ ? null === (yZ = (0, tZ.B)()) || void 0 === yZ ? void 0 : yZ.renderer : void 0,
          nZ = hZ ? ` ${(0,SZ.K)()}` : "",
          JZ = Array.from([oZ && `gpu ${(0,LZ.e)(oZ)}`, zZ].filter(Boolean).join("; ")).slice(0, Hf).join(""),
          cZ = `core error ${ZZ}${null!==(rZ=null===qZ||void 0===qZ?void 0:qZ.words)&&void 0!==rZ?rZ:""}${nZ}${JZ?`: ${JZ}`:""}`,
          bZ = IZ === WZ.bb.RenderDeviceLost ? GZ : void 0,
          AZ = (0, YZ.f)(IZ, CZ),
          MZ = RZ(IZ, CZ),
          XZ = bZ ? HQ({
            ...bZ
          }) : null !== AZ && void 0 !== AZ ? AZ : MZ,
          dZ = {
            errorCode: String(IZ),
            detail: String(CZ),
            droppedBefore: String(NQ),
            wasmBuild: QZ.wasm,
            clientVersion: QZ.client,
            ...null === qZ || void 0 === qZ ? void 0 : qZ.gpuDetails,
            ...UQ(IZ, CZ),
            ...bZ,
            ...AZ,
            ...MZ
          };
        if ((0, SZ.y)(IZ, CZ) && (0, gZ.k)(), (0, SZ.u)(IZ, CZ)) {
          const ZZ = (0, SZ.X)(IZ, CZ, SZ.e);
          null !== ZZ && (0, gZ.e)(ZZ);
          const fZ = (0, SZ.X)(IZ, CZ, SZ.g);
          null !== fZ && (0, gZ.g)(fZ), SQ((() => {
            console.info(`${vf} coreError ${uZ}: ${cZ} (not sent: a session's underwater twins note, no failure)`, dZ);
            const ZZ = (0, SZ.Y)(IZ, CZ);
            null !== ZZ && (0, pZ.U)({
              path: ZZ,
              atMs: performance.now()
            })
          }))
        } else null !== qZ && (0, SZ.N)(qZ) ? SQ((() => {
          console.warn(`${vf} coreError ${uZ}: ${cZ} (not sent: the session's render warnings of its kind went)`, dZ)
        })) : PQ(IZ) ? SQ((() => {
          console.warn(`${vf} coreError ${uZ}: ${cZ} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, dZ)
        })) : vQ({
          kind: KZ || "recovered" === vZ ? "recovered" : VQ(IZ, CZ),
          code: uZ,
          site: uf,
          fatal: !1,
          message: cZ,
          details: dZ,
          instance: IZ === WZ.bb.PresentationStateFull ? (0, eZ.d)(CZ) : null !== (NZ = null === qZ || void 0 === qZ ? void 0 : qZ.instance) && void 0 !== NZ ? NZ : kQ(IZ, CZ, sZ),
          countContext: null !== qZ && void 0 !== qZ && qZ.countContext ? iQ(qZ.countContext, zZ) : XZ
        })
      }
    }

    function iQ(ZZ, fZ) {
      const QZ = {
          ...ZZ
        },
        aZ = "link_read" === ZZ.twinsCall ? (0, SZ.T)(fZ) : null;
      return null !== aZ && (QZ.twinsProgram = aZ), HQ(QZ)
    }

    function HQ(ZZ) {
      const fZ = (0, NZ.g)();
      return null !== fZ && (ZZ.gpuFamily = fZ), ZZ
    }

    function PQ(ZZ) {
      if (ZZ !== WZ.bb.AudioUnknownSound && ZZ !== WZ.bb.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: fZ,
        lobbyName: QZ
      } = (0, GZ.e)();
      return null !== fZ && (!!(0, aZ.l)(fZ) || ZZ === WZ.bb.AudioUnknownSound && (0, sZ.i)(fZ, QZ))
    }

    function UQ(ZZ, fZ) {
      if (ZZ !== WZ.bb.RenderDeviceLost) return;
      const QZ = fZ >>> WZ.lb.LINKS_IN_FLIGHT_SHIFT & WZ.lb.LINKS_IN_FLIGHT_MAX,
        aZ = fZ >>> WZ.lb.OLDEST_LINK_SHIFT & WZ.lb.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(QZ),
        oldestLinkMs: String(aZ * WZ.lb.OLDEST_LINK_UNIT_MS)
      }
    }

    function kQ(ZZ, fZ, QZ) {
      if (ZZ === WZ.bb.RenderDeviceLost) return null !== QZ && void 0 !== QZ ? QZ : 0 !== (fZ & WZ.lb.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function VQ(ZZ, fZ) {
      return ZZ === WZ.bb.JobsHeapGaveUp ? "meshHeap" : (0, SZ.q)(ZZ, fZ) ? "linksReadAfterView" : (0, SZ.l)(ZZ, fZ) ? "linkCensus" : "coreError"
    }

    function DQ(ZZ) {
      return (0, gf.k)(ZZ instanceof If.b ? ZZ.trap : ZZ, wZ.A, wZ.bb)
    }

    function YQ(ZZ, fZ, QZ) {
      return TQ(ZZ, fZ, QZ, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function OQ(ZZ, fZ, QZ) {
      return TQ(ZZ, fZ, QZ, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function FQ(ZZ) {
      let {
        kind: fZ,
        panic: QZ,
        refusedBytes: aZ
      } = ZZ;
      const sZ = {
        trapKind: fZ
      };
      return null !== QZ && (sZ.panic = (0, gf.g)(QZ)), aZ > 0 && (sZ.refusedAllocation = String(aZ)), sZ
    }

    function TQ(ZZ, fZ, QZ, aZ, sZ) {
      let {
        memoryDetails: GZ = {},
        memoryStep: pZ
      } = aZ;
      const {
        code: rZ,
        details: NZ,
        message: gZ
      } = (0, UZ.H)(ZZ, fZ), IZ = [];
      if (Object.assign(NZ, (0, Cf.d)(ZZ.error)), null !== QZ) {
        Object.assign(NZ, FQ(QZ)), IZ.push((0, gf.m)(QZ.kind, QZ.refusedBytes));
        const {
          panic: ZZ
        } = QZ;
        sZ && null !== ZZ && SQ((() => {
          ! function(ZZ, fZ) {
            let {
              code: QZ,
              backend: aZ,
              clientVersion: sZ
            } = fZ;
            AZ || (AZ = !0, (0, yZ.logClientLineFromEveryPage)(uZ, {
              ...(0, vZ.d)(),
              ...bZ(ZZ),
              code: QZ,
              backend: aZ,
              clientVersion: sZ
            }))
          }(ZZ, {
            code: rZ,
            backend: mf,
            clientVersion: fZ.client
          })
        }))
      }
      void 0 !== pZ && IZ.push(`memory=${pZ}`);
      const CZ = ZZ.error instanceof RQ;
      return vQ({
        kind: "crash",
        code: rZ,
        site: ZZ.site,
        fatal: sZ,
        message: [...IZ, gZ].join("; "),
        details: {
          ...NZ,
          ...GZ,
          ...void 0 === pZ ? {} : {
            memoryStep: pZ
          }
        },
        error: ZZ.error,
        screen: CZ ? lQ("graphicsLost") : void 0 !== pZ ? lQ("memory") : void 0
      })
    }
    class RQ extends Error {}

    function mQ(ZZ, fZ, QZ) {
      var aZ;
      let {
        details: sZ = {},
        stillNone: GZ = !1,
        facts: pZ
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const yZ = lQ(ZZ, GZ);
      return vQ({
        kind: "unsupported",
        code: fZ,
        site: qf,
        fatal: !0,
        message: QZ,
        details: {
          ...sZ,
          cause: ZZ,
          status: fZ
        },
        screen: yZ,
        countContext: pZ && WQ(pZ, null !== (aZ = AQ(yZ.text)) && void 0 !== aZ ? aZ : IQ)
      })
    }

    function lQ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const QZ = (0, yf.e)(),
        aZ = (0, rf.s)(ZZ, QZ),
        sZ = "noContext" === ZZ || "graphicsLost" === ZZ ? (0, rf.m)(ZZ, QZ) : null;
      return {
        text: fZ && "noContext" === ZZ ? (0, rf.m)(ZZ, QZ) : aZ,
        reload: "general:tryAgain" === aZ.confirm,
        stillBlocked: sZ
      }
    }

    function xQ(ZZ, fZ, QZ, aZ, sZ) {
      return vQ({
        kind: "recovered",
        code: "reprobed" === ZZ ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: qf,
        fatal: !1,
        message: QZ,
        details: {
          ...aZ,
          decline: fZ,
          step: ZZ
        },
        countContext: WQ(sZ, IQ)
      })
    }
    const wQ = 9;

    function jQ(ZZ) {
      const fZ = "recovered" === ZZ.outcome ? "recovered" : "gave_up",
        QZ = "load" === ZZ.step ? `wasm_load_${fZ}${ZZ.oom?"_oom":""}` : `no_context_${fZ}`;
      return "recovered" === ZZ.outcome ? `${QZ}_t${Math.min(ZZ.tries,wQ)}` : "load" === ZZ.step ? `${QZ}_${ZZ.stage}` : QZ
    }

    function BQ(ZZ) {
      const {
        step: fZ,
        outcome: QZ,
        tries: aZ,
        detail: sZ,
        details: GZ = {}
      } = ZZ, pZ = "load" === ZZ.step ? {
        stage: ZZ.stage,
        ...ZZ.oom ? {
          oom: "true"
        } : {}
      } : {};
      return vQ({
        kind: "recovered",
        code: jQ(ZZ),
        site: qf,
        fatal: !1,
        message: sZ,
        details: {
          ...GZ,
          step: fZ,
          outcome: QZ,
          tries: String(aZ),
          ...pZ
        },
        countContext: "noContext" === ZZ.step ? WQ(ZZ.facts, IQ) : void 0
      })
    }

    function Za(ZZ) {
      return vQ({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: df,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: ZZ.join(",")
        }
      })
    }

    function fa(ZZ) {
      return vQ({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: qf,
        fatal: !1,
        message: ZZ
      })
    }
    const Qa = "reload=wasm";

    function aa(ZZ, fZ, QZ) {
      return vQ({
        kind: "unsupported",
        code: fZ,
        site: qf,
        fatal: !1,
        message: [Qa, QZ].join("; "),
        details: {
          cause: ZZ,
          status: fZ,
          fallback: "wasmReload"
        }
      })
    }

    function sa() {
      const {
        code: ZZ,
        message: fZ
      } = Nf.d;
      return vQ({
        kind: "unstreamedLoad",
        code: ZZ,
        site: qf,
        fatal: !1,
        message: fZ
      })
    }
    class Ga extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function pa(ZZ) {
      return ZZ instanceof mZ.k ? 0 === ZZ.code ? "JOIN-matchmake" : `JOIN-${ZZ.code}` : ZZ instanceof mZ.c ? 0 === ZZ.code ? `JOIN-${ZZ.stage}` : `JOIN-${ZZ.stage}-${ZZ.code}` : ZZ instanceof DZ.b ? "JOIN-gameCode" : ZZ instanceof Ga ? "JOIN-turnstilePage" : ZZ instanceof mZ.r ? "JOIN-trafficCheck" : ZZ instanceof HZ.e ? "JOIN-timeout" : "JOIN-network"
    }

    function ya(ZZ, fZ) {
      const QZ = (0, Cf.g)(ZZ),
        aZ = {
          wasmBuild: fZ.wasm,
          clientVersion: fZ.client
        },
        sZ = ZZ instanceof Ga ? {
          text: (0, rf.q)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        GZ = (0, lZ.i)(ZZ),
        pZ = "expected" !== GZ;
      return vQ({
        kind: "join",
        code: pa(ZZ),
        site: zf,
        fatal: !0,
        message: QZ,
        details: aZ,
        error: ZZ,
        screen: sZ,
        toTransport: pZ,
        instance: GZ
      })
    }

    function ra(ZZ, fZ, QZ) {
      var aZ;
      const sZ = (0, lZ.i)(ZZ),
        GZ = {
          cause: (ZZ instanceof mZ.c || ZZ instanceof mZ.k) && null !== (aZ = ZZ.serverText) && void 0 !== aZ ? aZ : "",
          sinceJoinStart: (0, iZ.b)(QZ.sinceJoinStartMs),
          game: QZ.game,
          ...(0, iZ.e)(),
          wasmBuild: fZ.wasm,
          clientVersion: fZ.client
        };
      return vQ({
        kind: "pageJoin",
        code: pa(ZZ),
        site: zf,
        fatal: !1,
        message: (0, Cf.g)(ZZ),
        details: GZ,
        error: ZZ,
        toTransport: "unrecognised" === sZ,
        instance: sZ
      })
    }
    const Na = {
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

    function ga(ZZ, fZ) {
      let {
        unused: QZ,
        answered: aZ,
        cW: sZ
      } = ZZ;
      const {
        code: GZ,
        message: pZ
      } = Na[QZ], yZ = {
        unused: QZ,
        answered: String(aZ),
        cW: String(sZ),
        wasmBuild: fZ.wasm,
        clientVersion: fZ.client
      };
      return vQ({
        kind: "seat",
        code: GZ,
        site: zf,
        fatal: !1,
        message: pZ,
        details: yZ
      })
    }

    function Ia(ZZ, fZ, QZ) {
      var aZ;
      let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (aZ = ZZ.name) && void 0 !== aZ ? aZ : String(ZZ.code);
      const GZ = {
          closeCode: String(ZZ.code),
          recognised: String(null !== ZZ.name),
          closeReason: QZ.closeReason,
          sinceJoined: (0, iZ.b)(QZ.sinceJoinedMs),
          game: QZ.game,
          ...(0, iZ.e)(),
          wasmBuild: fZ.wasm,
          clientVersion: fZ.client
        },
        pZ = null === ZZ.name && !(0, iZ.c)(ZZ.code);
      return vQ({
        kind: "disconnect",
        code: sZ,
        site: hf,
        fatal: !1,
        message: "Left room",
        details: GZ,
        toTransport: pZ
      })
    }

    function Ca(ZZ, fZ) {
      const QZ = {
        ...(0, MZ.u)(ZZ),
        wasmBuild: fZ.wasm,
        clientVersion: fZ.client
      };
      return vQ({
        kind: "disconnect",
        code: `reconnect-${(0,MZ.s)(ZZ)}`,
        site: zf,
        fatal: !1,
        message: "Reconnect failed",
        details: QZ
      })
    }

    function Ka(ZZ) {
      return ZZ.error instanceof jZ.e ? `MODEL-${ZZ.error.status}` : ZZ.error instanceof BZ.j ? "MODEL-ring" : "MODEL-network"
    }

    function va(ZZ, fZ) {
      const QZ = Ka(ZZ),
        aZ = `model file ${ZZ.file} ${ZZ.startup?"(startup) ":""}could not load`,
        sZ = {
          file: String(ZZ.file),
          url: ZZ.url,
          wasmBuild: fZ.wasm,
          clientVersion: fZ.client
        };
      return vQ({
        kind: ZZ.startup ? "model" : "modelLate",
        code: QZ,
        site: of,
        fatal: ZZ.startup,
        message: aZ,
        details: sZ,
        error: ZZ.error
      })
    }

    function ua(ZZ, fZ) {
      const QZ = {
        wasmBuild: fZ.wasm,
        clientVersion: fZ.client
      };
      return vQ({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: nf,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: QZ,
        error: ZZ
      })
    }

    function qa(ZZ, fZ, QZ) {
      const aZ = {
        delayMs: String(fZ),
        wasmBuild: QZ.wasm,
        clientVersion: QZ.client
      };
      ZZ instanceof jZ.e && (aZ.status = String(ZZ.status));
      return vQ({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: nf,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: aZ,
        error: ZZ
      })
    }

    function za(ZZ, fZ) {
      const QZ = {
        wasmBuild: fZ.wasm,
        clientVersion: fZ.client
      };
      return vQ({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: UZ.C,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: QZ,
        error: ZZ
      })
    }

    function ha(ZZ, fZ) {
      const QZ = {
        wasmBuild: fZ.wasm,
        clientVersion: fZ.client
      };
      return vQ({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: Lf,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: QZ,
        error: ZZ
      })
    }

    function oa(ZZ, fZ, QZ, aZ) {
      const sZ = {
        wasmBuild: aZ.wasm,
        clientVersion: aZ.client
      };
      return vQ({
        kind: "texturePackKeptOut",
        code: (0, CZ.g)("wasm", ZZ, fZ),
        site: ef,
        fatal: !1,
        message: fZ.detail,
        details: sZ,
        error: QZ
      })
    }

    function na(ZZ, fZ) {
      const {
        frames: QZ,
        acks: aZ,
        mask: sZ,
        outcome: GZ
      } = ZZ, pZ = {
        frames: String(QZ),
        acks: String(aZ),
        mask: String(sZ),
        outcome: null !== GZ && void 0 !== GZ ? GZ : "resynced",
        wasmBuild: fZ.wasm,
        clientVersion: fZ.client
      };
      return vQ({
        kind: "recovered",
        code: "rejoined" === GZ ? "CORE-eventOverflowRejoin" : "failed" === GZ ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: Wf,
        fatal: !1,
        message: `the event buffer refused records in ${QZ} frames`,
        details: pZ
      })
    }

    function Ja(ZZ, fZ, QZ) {
      return vQ({
        kind: "recovered",
        code: "CORE-workerLost",
        site: ZZ,
        fatal: !1,
        message: `a ${ZZ} worker was lost`,
        details: {
          reason: fZ,
          wasmBuild: QZ.wasm,
          clientVersion: QZ.client
        }
      })
    }

    function ca(ZZ, fZ, QZ, aZ) {
      const sZ = {
          reason: ZZ,
          pageBuild: aZ.build,
          pageAgeMin: String(Math.floor(aZ.ageMs / 6e4)),
          wasmBuild: QZ.wasm,
          clientVersion: QZ.client
        },
        GZ = fZ ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return vQ({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: UZ.C,
        fatal: !1,
        message: GZ,
        details: sZ
      })
    }
    const ba = ["first", "second", "third", "fourth"];

    function Aa(ZZ, fZ, QZ, aZ) {
      var sZ;
      const GZ = (0, gf.m)(ZZ.kind, ZZ.refusedBytes),
        pZ = {
          ...FQ(ZZ),
          wasmMemoryMiB: String(Math.floor(ZZ.memoryBytes / 2 ** 20)),
          errorCount: String(fZ)
        },
        yZ = {
          ...pZ,
          wasmBuild: aZ.wasm,
          clientVersion: aZ.client
        },
        rZ = null !== (sZ = ba[fZ - 1]) && void 0 !== sZ ? sZ : "later";
      return vQ({
        kind: "recovered",
        code: "CORE-worldgenWorkerTrapped",
        site: UZ.C,
        fatal: !1,
        message: `${GZ}; a world-gen worker trapped, the page's ${rZ}: ${QZ?"restarted":"chunks come whole"}`,
        details: yZ,
        instance: String(fZ),
        countContext: pZ
      })
    }

    function Wa(ZZ, fZ, QZ) {
      const aZ = {
        wasmBuild: QZ.wasm,
        clientVersion: QZ.client
      };
      return vQ({
        kind: "recovered",
        code: ZZ,
        site: UZ.n,
        fatal: !1,
        message: fZ,
        details: aZ
      })
    }

    function Sa(ZZ, fZ) {
      const QZ = {
        lastReason: ZZ,
        wasmBuild: fZ.wasm,
        clientVersion: fZ.client
      };
      return vQ({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: UZ.C,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: QZ
      })
    }

    function La(ZZ, fZ, QZ) {
      return vQ({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: UZ.l,
        fatal: !1,
        message: `${(0,xZ.s)(ZZ)}: the session shed load`,
        details: {
          cause: ZZ,
          ...fZ,
          wasmBuild: QZ.wasm,
          clientVersion: QZ.client
        }
      })
    }

    function ea(ZZ, fZ, QZ, aZ) {
      var sZ, GZ;
      return {
        game: ZZ,
        cause: fZ,
        census: null === QZ ? "none" : JSON.stringify(QZ),
        gpu: null !== (sZ = null === (GZ = (0, tZ.B)()) || void 0 === GZ ? void 0 : GZ.renderer) && void 0 !== sZ ? sZ : "",
        browser: (0, SZ.K)(),
        wasmBuild: aZ.wasm,
        clientVersion: aZ.client
      }
    }

    function Ma(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = (0, SZ.L)(),
        pZ = HQ(function(ZZ) {
          const {
            connection: fZ,
            sinceServerMessageMs: QZ,
            chunks: aZ,
            worldgen: sZ,
            worldgenWaiting: GZ
          } = ZZ, {
            pingSentId: pZ,
            pingIdAtJoin: yZ,
            wsBufferedBytes: rZ,
            netOutDropped: NZ,
            bytesReceived: gZ,
            sinceJoinMs: IZ
          } = ZZ, CZ = null !== ZZ.pingAnswered && ZZ.pingAnswered.id > yZ ? ZZ.pingAnswered : null, KZ = [fZ, sf(QZ, ff), sf(null === aZ || void 0 === aZ ? void 0 : aZ.received), sf(null === aZ || void 0 === aZ ? void 0 : aZ.GZ), sf(null === aZ || void 0 === aZ ? void 0 : aZ.stored), sZ, sf(GZ), sf(null === aZ || void 0 === aZ ? void 0 : aZ.generated)], vZ = [sf(pZ - yZ), sf(null === CZ ? null : CZ.id - yZ), sf(null === CZ || void 0 === CZ ? void 0 : CZ.roundTripMs, ff), sf(rZ, Qf), sf(NZ), sf(gZ, af), sf(IZ, ff), sf(null === aZ || void 0 === aZ ? void 0 : aZ.requestsWaiting), sf(0 === (null === aZ || void 0 === aZ ? void 0 : aZ.requestsWaiting) ? null : null === aZ || void 0 === aZ ? void 0 : aZ.oldestRequestMs, ff)];
          return {
            loadState: KZ.join(":"),
            loadLink: vZ.join(":")
          }
        }(aZ)),
        yZ = {
          ...ea(ZZ, fZ, QZ, sZ),
          renderWarned: String(GZ),
          ...pZ
        },
        rZ = `first view drew no whole terrain in ${Gf.i/1e3} s, ${fZ}${GZ?", render warned":""}`;
      return vQ({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: Mf,
        fatal: !1,
        message: rZ,
        details: yZ,
        countContext: pZ
      })
    }

    function Xa(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = {
          ...ea(ZZ, QZ.cause, aZ, sZ),
          waitedMs: String(Math.round(fZ.waitedMs)),
          visibleMs: String(Math.round(fZ.visibleMs)),
          drawnMs: String(Math.round(fZ.drawnMs)),
          frames: String(fZ.frames),
          renderPending: String(QZ.renderPending),
          viewWait: null === QZ.wait ? "none" : QZ.wait.slice(0, 6).join(",")
        },
        pZ = (0, kZ.i)(fZ, QZ);
      return vQ({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: Mf,
        fatal: !1,
        message: pZ,
        details: GZ
      })
    }

    function da(ZZ, fZ, QZ, aZ) {
      var sZ, GZ;
      const pZ = {
          game: ZZ,
          step: fZ.step,
          end: fZ.end,
          matchmaking: String(QZ.matchmaking),
          pack: String(QZ.pack),
          videoAd: QZ.videoAd,
          stepVisibleMs: String(Math.round(fZ.stepVisibleMs)),
          visibleMs: String(Math.round(fZ.visibleMs)),
          stepWaitedMs: String(Math.round(fZ.stepWaitedMs)),
          waitedMs: String(Math.round(fZ.waitedMs)),
          hides: String(fZ.hides),
          seenMs: String(Math.round(fZ.seenMs)),
          rafs: String(fZ.rafs),
          timers: String(fZ.timers),
          timerGapMs: String(Math.round(fZ.timerGapMs)),
          gpu: null !== (sZ = null === (GZ = (0, tZ.B)()) || void 0 === GZ ? void 0 : GZ.renderer) && void 0 !== sZ ? sZ : "",
          browser: (0, SZ.K)(),
          wasmBuild: aZ.wasm,
          clientVersion: aZ.client
        },
        yZ = (0, VZ.g)(fZ, QZ);
      return vQ({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: Mf,
        fatal: !1,
        message: yZ,
        details: pZ
      })
    }

    function Ea(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = function() {
          var ZZ;
          return null !== (ZZ = (0, NZ.y)()) && void 0 !== ZZ ? ZZ : "unknown"
        }(),
        pZ = function(ZZ, fZ, QZ, aZ, sZ) {
          const GZ = null === fZ ? "untimed" : `${Math.round(fZ)} ms`;
          return `frames stalled, ${QZ}, gpu ${(0,LZ.e)(sZ)}, blocking ${GZ}, drawn ${Math.round(ZZ)} ms apart, timers ${aZ.timers}, timer gap ${Math.round(aZ.longestGapMs)} ms`
        }(ZZ, fZ, QZ, aZ, GZ),
        yZ = {
          gpuModel: GZ,
          wasmBuild: sZ.wasm,
          clientVersion: sZ.client
        };
      return vQ({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: Xf,
        fatal: !1,
        message: pZ,
        details: yZ
      })
    }
    const ta = "pixel_n_change";

    function ia(ZZ, fZ, QZ, aZ) {
      const sZ = "CORE-pixelNChange";
      (0, yZ.logClientMeasurement)(ta, aZ, {
        ...QZ,
        code: sZ,
        message: fZ
      });
      const GZ = {
        ...QZ,
        ...Object.fromEntries(Object.entries(aZ).map((ZZ => {
          let [fZ, QZ] = ZZ;
          return [fZ, String(QZ)]
        })))
      };
      return vQ({
        kind: "pixelNChange",
        code: sZ,
        site: tf,
        fatal: !1,
        message: fZ,
        details: GZ,
        instance: ZZ,
        toTransport: !1
      })
    }

    function Ha(ZZ, fZ) {
      const QZ = `the quality steps threw at ${ZZ}: ${(0,Cf.g)(fZ)}`;
      return vQ({
        kind: "recovered",
        code: "CORE-qualityStepsThrew",
        site: tf,
        fatal: !1,
        message: QZ,
        details: {
          at: ZZ
        },
        error: fZ
      })
    }

    function Pa(ZZ, fZ, QZ) {
      return vQ({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: ZZ,
        fatal: !1,
        message: `a ${ZZ} worker did not start`,
        details: {
          waitedMs: String(Math.round(fZ)),
          wasmBuild: QZ.wasm,
          clientVersion: QZ.client
        }
      })
    }

    function Ua(ZZ, fZ, QZ) {
      return vQ({
        kind: "recovered",
        code: "CORE-replayFault",
        site: ZZ,
        fatal: !1,
        message: `the replay's ${ZZ} failed`,
        details: {
          wasmBuild: QZ.wasm,
          clientVersion: QZ.client
        },
        error: fZ
      })
    }

    function ka(ZZ, fZ) {
      const QZ = {
          wasmBuild: fZ.wasm,
          clientVersion: fZ.client
        },
        aZ = ZZ instanceof Error ? ZZ.message : String(ZZ);
      return vQ({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: Ef,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: QZ,
        instance: aZ,
        error: ZZ
      })
    }
    const Va = {
      lost: "render device was lost",
      frames_refused: "render device refused a call",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function Da(ZZ) {
      if (0 === ZZ) return "none";
      const fZ = [60, 600, 3600].find((fZ => ZZ < fZ));
      return void 0 === fZ ? "ge3600" : `lt${fZ}`
    }

    function Ya(ZZ, fZ) {
      return null === ZZ ? "unbound" : (0, XZ.g)(fZ - ZZ)
    }
    const Oa = ["first", "second", "third"];

    function Fa(ZZ, fZ) {
      var QZ;
      let aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [arguments.length > 4 && void 0 !== arguments[4] && arguments[4] ? "light" : "", sZ > 0 ? `hidden restore ${null!==(QZ=Oa[sZ-1])&&void 0!==QZ?QZ:(0,LZ.e)(String(sZ))}` : "", 0 !== (ZZ & WZ.lb.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (ZZ & WZ.lb.LINKS_RUNNING) ? "links running" : "", `frames ${(0,LZ.e)(Da(ZZ&WZ.lb.FRAMES))}`, `up ${(0,LZ.e)(Ya(fZ,aZ))}`].filter(Boolean).join(", ")
    }
    const Ta = ", hidden restore fell back: ",
      Ra = ", reloading on webgpu after a hidden gpu process kill";

    function ma(ZZ, fZ, QZ) {
      const aZ = "lost" === fZ && void 0 !== QZ ? ` (${QZ})` : "";
      return `the ${ZZ} ${Va[fZ]}${aZ}`
    }
    const la = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function xa(ZZ, fZ, QZ, aZ) {
      var sZ;
      let {
        restoreLost: GZ = !1,
        adapterRemembered: pZ = !1,
        hiddenKillRetry: yZ = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, rZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const NZ = null === QZ || void 0 === QZ ? void 0 : QZ.message,
        gZ = "pipeline_failed" === fZ ? fZ : QZ instanceof PZ.f ? "timeout" : (0, XZ.o)("frames_refused" === fZ, "string" === typeof NZ ? NZ : "", "destroyed" === Ba(QZ)),
        IZ = null === aZ.boundAtMs ? "unbound" : `up${(0,XZ.e)(rZ-aZ.boundAtMs)}`,
        CZ = null === aZ.adapter ? "no adapter" : (0, XZ.n)(aZ.adapter),
        KZ = `${!0===aZ.indirectHangs?" ih":""}${!0===aZ.restoresSkipped?" nr":""}${GZ?" rl":""}${pZ?" ar":""}${yZ?" hk":""}`,
        vZ = `${gZ} ${(0,PZ.g)()?"hidden":"visible"} ${IZ}${KZ} ${CZ}`;
      if ("webgpu" !== ZZ || "lost" !== fZ && "frames_refused" !== fZ) return {
        detail: vZ,
        count: void 0
      };
      return {
        detail: vZ,
        count: {
          errorKind: "render_lost",
          error: new Error(vZ),
          code: (0, XZ.y)(gZ, null !== (sZ = aZ.boundAtMs) && void 0 !== sZ ? sZ : rZ, rZ).code,
          fields: {
            renderBackend: Kf.d.webgpu
          }
        }
      }
    }

    function wa(ZZ, fZ, QZ) {
      const {
        count: aZ
      } = xa("webgpu", ZZ, fZ, QZ);
      void 0 !== aZ && zQ(aZ)
    }
    const ja = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function Ba(ZZ) {
      var fZ;
      return null !== (fZ = ZZ instanceof Error ? ZZ.reason : void 0) && void 0 !== fZ ? fZ : ""
    }

    function Zs(ZZ, fZ, aZ) {
      var sZ, GZ, pZ, yZ, rZ;
      let {
        from: gZ,
        cause: IZ = "lost",
        restoreLost: CZ = !1,
        adapterRemembered: KZ = !1,
        error: vZ,
        context: uZ = la,
        session: qZ = ja,
        hiddenRestores: zZ = 0,
        hiddenKillRetry: hZ = !1,
        hiddenRestoreFallback: oZ = null
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, nZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: JZ,
        count: cZ
      } = xa(ZZ, IZ, vZ, uZ, {
        restoreLost: CZ,
        adapterRemembered: KZ,
        hiddenKillRetry: hZ
      }, nZ), bZ = {
        reloadFrom: null !== gZ && void 0 !== gZ ? gZ : "",
        losses: String(fZ),
        cause: IZ,
        detail: JZ,
        vendor: null !== (sZ = null === (GZ = uZ.adapter) || void 0 === GZ ? void 0 : GZ.vendor) && void 0 !== sZ ? sZ : "",
        architecture: null !== (pZ = null === (yZ = uZ.adapter) || void 0 === yZ ? void 0 : yZ.architecture) && void 0 !== pZ ? pZ : "",
        indirectHangs: String(uZ.indirectHangs),
        restoresSkipped: String(uZ.restoresSkipped),
        restoreLost: String(CZ),
        adapterRemembered: String(KZ),
        lossReason: Ba(vZ),
        hiddenRestores: String(zZ),
        hiddenKillRetry: String(hZ),
        hiddenRestoreFallback: null !== oZ && void 0 !== oZ ? oZ : "",
        samples: String(qZ.samples),
        sunShadows: String(qZ.sunShadows),
        renderDistance: String(qZ.renderDistance),
        gpuFamily: null !== (rZ = (0, NZ.g)()) && void 0 !== rZ ? rZ : "",
        browser: (0, SZ.K)(),
        siteUsed: dZ.siteUsed,
        wasmBuild: aZ.wasm,
        clientVersion: aZ.client
      }, AZ = "webgpu" !== ZZ && void 0 !== gZ ? function(ZZ, fZ, QZ, aZ) {
        return `: ${ZZ}, ${fZ?"restore lost":"not restored"}, up ${(0,LZ.e)(Ya(QZ,aZ))}`
      }(gZ, CZ, uZ.boundAtMs, nZ) : "", WZ = hZ ? Ra : "", eZ = null === oZ ? "" : `${Ta}${oZ.replaceAll("_"," ")}`, MZ = `${ma(ZZ,IZ)}${AZ}${eZ}${WZ}`, EZ = vQ({
        kind: "recovered",
        code: "CORE-renderLost",
        site: bf,
        fatal: !1,
        message: MZ,
        details: bZ,
        error: vZ,
        countAs: cZ
      });
      return LQ("ga", (async () => {
        const {
          logError: fZ
        } = await Promise.resolve().then((() => QZ(6186))), aZ = `${XZ.b["webgpu"===ZZ?"WebGPU":"WebGL2"]}\n Error: ${JZ}`;
        fZ("warning", aZ), fZ("error", aZ)
      })), EZ
    }

    function fs(ZZ, fZ) {
      var QZ, aZ;
      const sZ = null === ZZ.name ? "TEXTURE-sources" : null === ZZ.url ? "TEXTURE-nourl" : ZZ.error instanceof pf.c ? `TEXTURE-${ZZ.error.status}` : "TEXTURE-network",
        GZ = null === ZZ.name ? "terrain textures could not load" : `terrain texture ${ZZ.name} could not load`,
        pZ = {
          texture: null !== (QZ = ZZ.name) && void 0 !== QZ ? QZ : "",
          url: null !== (aZ = ZZ.url) && void 0 !== aZ ? aZ : "",
          wasmBuild: fZ.wasm,
          clientVersion: fZ.client
        };
      return vQ({
        kind: "terrainTexture",
        code: sZ,
        site: UZ.B,
        fatal: !1,
        message: GZ,
        details: pZ,
        error: ZZ.error
      })
    }
    const Qs = {
      previewAnimations: {
        site: Af,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: Sf,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function as(ZZ, fZ, QZ, aZ) {
      const {
        site: sZ,
        prefix: GZ,
        name: pZ
      } = Qs[ZZ], {
        stage: yZ,
        error: rZ
      } = QZ;
      return vQ({
        kind: ZZ,
        code: "decode" === yZ ? null === rZ ? `${GZ}-decode` : `${GZ}-trap` : rZ instanceof jZ.e ? `${GZ}-${rZ.status}` : `${GZ}-network`,
        site: sZ,
        fatal: !1,
        message: "decode" === yZ ? `${pZ} did not decode` : `${pZ} could not load`,
        details: {
          url: fZ,
          wasmBuild: aZ.wasm,
          clientVersion: aZ.client
        },
        error: rZ
      })
    }
    const ss = "staleBuild";

    function Gs(ZZ, fZ, QZ) {
      const aZ = {
          failedSite: ZZ.site,
          url: ZZ.url,
          from: ZZ.from,
          sameBuild: String(ZZ.from === fZ),
          reloadMs: String(Math.max(0, Date.now() - ZZ.at)),
          wasmBuild: QZ.wasm,
          clientVersion: QZ.client
        },
        sZ = `reloaded into a newer build after ${ZZ.site} failed to load: ${ZZ.error}`;
      return vQ({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: ss,
        fatal: !1,
        message: sZ,
        details: aZ
      })
    }
  },
  42499: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      d: () => GZ,
      h: () => pZ
    });
    var aZ = QZ(42048);
    const sZ = {
      horizontal: 2,
      vertical: 2
    };

    function GZ(ZZ) {
      return ZZ()
    }

    function pZ(ZZ, fZ) {
      return null === fZ ? ZZ : {
        horizontal: Math.min(ZZ.horizontal, fZ.horizontal),
        vertical: Math.min(ZZ.vertical, fZ.vertical)
      }
    }
    class yZ {
      constructor(ZZ, fZ, QZ, aZ) {
        let GZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = ZZ, this.signals = fZ, this.clock = QZ, this.onCeiling = aZ, this.log = GZ, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = ZZ => this.pacing() || this.held ? new Promise(((fZ, QZ) => {
          this.queue.push((() => {
            let aZ;
            try {
              aZ = ZZ()
            } catch (sZ) {
              aZ = Promise.reject(sZ)
            }
            return aZ.then(fZ, QZ)
          })), this.pump()
        })) : ZZ(), this.ceiling = ZZ ? {
          ...sZ
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const ZZ = this.reachableTarget();
        this.setCeiling(null !== ZZ && rZ(sZ, ZZ) ? null : {
          ...sZ
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (ZZ ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(ZZ) {
        this.target = {
          ...ZZ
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
          generation: ZZ
        } = this;
        return fZ => ZZ !== this.generation ? new Promise((() => {})) : this.pace(fZ)
      }
      check() {
        if (null === this.joinedAt) return;
        const ZZ = this.clock.now(),
          fZ = ZZ - this.joinedAt,
          QZ = fZ >= 36e4,
          aZ = QZ ? !this.gcHigh() : this.calm();
        fZ >= 3e4 && this.signals.markBaseline(), ZZ - this.lastLogAt >= 3e4 && (this.lastLogAt = ZZ, this.logState(fZ)), !this.loadsReleased && fZ >= 18e4 && aZ && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(fZ/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: sZ
        } = this, GZ = this.reachableTarget(), pZ = this.signals.sheds() > this.shedsAtJoin;
        if (pZ && null !== sZ && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(fZ/1e3)} s after the join`)), null !== sZ && null !== GZ && !pZ && aZ && fZ >= 9e4 && ZZ - this.lastStepAt >= 3e4) {
          var yZ;
          const aZ = function(ZZ, fZ) {
            return ZZ.horizontal < fZ.horizontal ? {
              horizontal: ZZ.horizontal + 1,
              vertical: ZZ.vertical
            } : ZZ.vertical < fZ.vertical ? {
              horizontal: ZZ.horizontal,
              vertical: ZZ.vertical + 1
            } : null
          }(sZ, GZ);
          null === aZ ? (this.lastStepAt = ZZ, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(fZ/1e3)} s after the join`)) : (QZ || (null !== (yZ = this.signals.headroomBytes()) && void 0 !== yZ ? yZ : 1) > 0) && (this.lastStepAt = ZZ, this.rings++, this.setCeiling(rZ(aZ, GZ) ? null : aZ), this.log(`ring ${this.rings} up: render distance [${aZ.horizontal}, ${aZ.vertical}] of [${GZ.horizontal}, ${GZ.vertical}], ${Math.round(fZ/1e3)} s after the join${QZ?" (backstop)":""}`))
        }
        var NZ;
        if (this.loadsReleased && (null === this.ceiling || pZ)) return this.log(`done ${Math.round(fZ/1e3)} s after the join: rings ${this.rings}`), null === (NZ = this.stopCheck) || void 0 === NZ || NZ.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var ZZ;
        null === (ZZ = this.stopCheck) || void 0 === ZZ || ZZ.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(ZZ) {
        const fZ = this.signals.gc(),
          QZ = this.signals.headroomBytes(),
          sZ = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(ZZ/1e3)} s: rings ${this.rings}, ceiling ${sZ}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===fZ?"-":fZ.full30s}${!0===(null===fZ||void 0===fZ?void 0:fZ.high)?" high":""}, headroom ` + (null === QZ ? "-" : `${Math.round(QZ/aZ.f)} MiB`))
      }
      snapshot() {
        var ZZ, fZ;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (ZZ = null === (fZ = this.ceiling) || void 0 === fZ ? void 0 : fZ.horizontal) && void 0 !== ZZ ? ZZ : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const ZZ = this.signals.gc();
        return null === ZZ || ZZ.full30s <= 1 && !ZZ.high
      }
      gcHigh() {
        var ZZ;
        return !0 === (null === (ZZ = this.signals.gc()) || void 0 === ZZ ? void 0 : ZZ.high)
      }
      setCeiling(ZZ) {
        this.ceiling = ZZ, this.onCeiling(null === ZZ ? null : {
          ...ZZ
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var ZZ, fZ, QZ;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (ZZ = this.stopCheck) || void 0 === ZZ || ZZ.call(this), this.stopCheck = null, null !== this.ceiling && (fZ = this.ceiling, QZ = sZ, fZ.horizontal === QZ.horizontal && fZ.vertical === QZ.vertical) || this.setCeiling({
          ...sZ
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
        const ZZ = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!ZZ || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const ZZ = this.clock.now();
            if (this.pressureSince ??= ZZ, ZZ - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const ZZ = this.queue.shift();
          if (void 0 === ZZ) return;
          this.start(ZZ)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var ZZ;
        null === (ZZ = this.stopPump) || void 0 === ZZ || ZZ.call(this), this.stopPump = null
      }
      start(ZZ) {
        this.running++;
        const {
          generation: fZ
        } = this;
        let QZ = !1,
          aZ = null;
        const sZ = () => {
          var ZZ;
          QZ || (QZ = !0, null === (ZZ = aZ) || void 0 === ZZ || ZZ(), fZ === this.generation && (this.running--, this.pump()))
        };
        aZ = this.clock.after(1e4, sZ), ZZ().finally(sZ)
      }
    }

    function rZ(ZZ, fZ) {
      return fZ.horizontal <= ZZ.horizontal && fZ.vertical <= ZZ.vertical
    }
  },
  42437: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ,
      i: () => sZ,
      k: () => pZ,
      m: () => rZ
    });
    var aZ = QZ(8385);
    const sZ = 3e4,
      GZ = 900;

    function pZ(ZZ, fZ) {
      const QZ = null === ZZ ? 0 : fZ - ZZ;
      return QZ <= GZ ? QZ : 0
    }
    class yZ {
      constructor(ZZ) {
        this.report = ZZ, this.waitedMs = 0, this.lastMs = null
      }
      frame(ZZ, fZ) {
        return !!fZ || (this.waitedMs += pZ(this.lastMs, ZZ), this.lastMs = ZZ, !(this.waitedMs < sZ) && (this.report(), !0))
      }
    }

    function rZ(ZZ, fZ) {
      return 0 === (ZZ & aZ.rb.ChunkRequested) ? "no_chunk_request" : 0 === (ZZ & aZ.rb.ChunkStored) ? "chunk_not_stored" : 0 === (ZZ & aZ.rb.MeshLanded) ? "not_meshed" : null === fZ ? "no_frame_drawn" : 0 === fZ.terrainParts ? "no_terrain_parts" : fZ.terrainCompiling > 0 ? "terrain_compiling" : fZ.terrainOpaque + fZ.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  42431: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => rZ,
      f: () => pZ,
      g: () => IZ,
      i: () => gZ,
      m: () => NZ
    });
    var aZ = QZ(904),
      sZ = QZ(42437);
    const GZ = ["view", "startup", "skipped"];

    function pZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZZ;
      return 0 === ZZ.clientWidth || 0 === ZZ.clientHeight || 0 === fZ.width || 0 === fZ.height
    }

    function yZ(ZZ) {
      if (null === ZZ) return "none";
      const [fZ, QZ, aZ, sZ] = ZZ, GZ = [
        ["link", fZ],
        ["terrain", QZ],
        ["held", aZ],
        ["other", sZ]
      ];
      let pZ = "none",
        yZ = 0;
      for (const [rZ, NZ] of GZ) NZ > yZ && (pZ = rZ, yZ = NZ);
      return pZ
    }
    class rZ {
      constructor(ZZ) {
        this.gap = ZZ, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(ZZ, fZ) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = ZZ, fZ || this.pageShown(ZZ))
      }
      pageShown(ZZ) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = ZZ, this.gap.restart(ZZ))
      }
      animationFrame(ZZ, fZ, QZ) {
        !this.open || null === this.visibleFromMs || ZZ <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === fZ ? this.gap.paced() : "skipped" === fZ ? this.undrawn.skipped++ : "none" === fZ && this.undrawn[QZ ? "startup" : "view"]++)
      }
      frame(ZZ) {
        this.open && (this.drawnMs += (0, sZ.k)(this.lastFrameMs, ZZ), this.lastFrameMs = ZZ, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(ZZ, fZ) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === ZZ) return this.gap.stop(), null;
        const QZ = null === this.visibleFromMs ? null : this.gap.words(!1, fZ);
        return this.gap.stop(), {
          end: ZZ,
          waitedMs: Math.max(fZ - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(fZ - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: QZ
        }
      }
    }

    function NZ(ZZ) {
      return ZZ < 5e3 ? "brief" : ZZ < 15e3 ? "short" : ZZ < 6e4 ? "long" : "very_long"
    }

    function gZ(ZZ, fZ) {
      var QZ, aZ;
      const sZ = [...null === ZZ.page ? [] : ZZ.page.split(" "), ...GZ.filter((fZ => ZZ.undrawn[fZ] > 0)).map((ZZ => `undrawn:${ZZ}`)), ...fZ.canvasEmpty ? ["canvas:empty"] : []];
      return IZ([
        ["", `first view unshown, ${fZ.cause}, ended ${ZZ.end}`],
        [", ", 0 === ZZ.visibleMs ? "visible none" : `visible ${NZ(ZZ.visibleMs)}`],
        [", ", 0 === ZZ.frames ? "no frames" : `drew ${NZ(ZZ.drawnMs)}`], ...sZ.map(((ZZ, fZ) => [0 === fZ ? ", " : " ", ZZ])), [", ", `waited ${NZ(ZZ.waitedMs)}`],
        [", ", fZ.bound ? "bound" : "unbound"], ...fZ.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", fZ.startupLoaded ? "startup in" : "startup out"],
        [", ", fZ.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${yZ(fZ.wait)}${(null!==(QZ=null===(aZ=fZ.wait)||void 0===aZ?void 0:aZ[4])&&void 0!==QZ?QZ:0)>0?" gapped":""}`]
      ])
    }

    function IZ(ZZ) {
      let fZ = "";
      for (const [QZ, sZ] of ZZ) {
        const ZZ = fZ + QZ + sZ;
        if (ZZ.length > aZ.Eb) break;
        fZ = ZZ
      }
      return fZ
    }
  },
  42445: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ,
      e: () => zZ,
      h: () => uZ,
      l: () => qZ,
      m: () => CZ,
      q: () => KZ,
      r: () => gZ,
      u: () => IZ,
      w: () => vZ
    });
    class aZ extends Error {
      constructor(ZZ) {
        super(`the join's code did not load: ${ZZ instanceof Error?ZZ.message:String(ZZ)}`, {
          cause: ZZ
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ZZ || void 0 === ZZ ? void 0 : ZZ.request
      }
    }
    let sZ = null,
      GZ = null,
      pZ = null;
    const yZ = [];
    let rZ = null;

    function NZ(ZZ, fZ) {
      try {
        ZZ(fZ)
      } catch (QZ) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", QZ)
      }
    }

    function gZ() {
      return rZ
    }

    function IZ(ZZ) {
      null === rZ ? yZ.push(ZZ) : NZ(ZZ, rZ)
    }

    function CZ(ZZ) {
      return sZ ??= Promise.all([QZ.e(101), QZ.e(138), QZ.e(225), QZ.e(105), QZ.e(263), QZ.e(165), QZ.e(304), QZ.e(289), QZ.e(136), QZ.e(344), QZ.e(345), QZ.e(308), QZ.e(110), QZ.e(112), QZ.e(288), QZ.e(169), QZ.e(267), QZ.e(59), QZ.e(126), QZ.e(346), QZ.e(332), QZ.e(319), QZ.e(303), QZ.e(81)]).then((() => QZ(45859))).then((fZ => {
        fZ.loadAudio(ZZ), rZ = fZ;
        for (const ZZ of yZ.splice(0)) NZ(ZZ, fZ);
        return fZ
      })).catch((ZZ => {
        throw sZ = null, ZZ
      })), sZ
    }
    async function KZ(ZZ, fZ) {
      try {
        const QZ = await CZ(ZZ);
        await QZ.loadClientGame(fZ)
      } catch (QZ) {
        throw new aZ(QZ)
      }
    }

    function vZ(ZZ, fZ) {
      GZ = {
        running: ZZ,
        shell: fZ
      }
    }

    function uZ() {
      return pZ
    }
    async function qZ(ZZ) {
      const fZ = GZ;
      if ((null === fZ || void 0 === fZ ? void 0 : fZ.running) !== ZZ) throw new Error("the core's session has ended");
      const QZ = await CZ(fZ.shell.audio).catch((ZZ => {
        throw new aZ(ZZ)
      }));
      if (null !== pZ) return pZ;
      if (GZ !== fZ || ZZ.isStopped) throw new Error("the core stopped while the game code loaded");
      if (pZ = QZ.startGameHost(ZZ, fZ.shell), null === pZ) throw new Error("the core's shared tables didn't read, so the game can't start");
      return pZ
    }

    function zZ() {
      null !== pZ && (null !== rZ ? rZ.endGameHost(pZ) : pZ.closeGame()), pZ = null, GZ = null
    }
  },
  42530: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ
    });
    var aZ = QZ(116),
      sZ = QZ(7222),
      GZ = QZ(826);

    function pZ() {
      var ZZ;
      if ((0, aZ.isMobileApp)()) return "app";
      if ("desktopMicrosoftStore" === GZ.siteUsed || (0, GZ.isDiscordClient)()) return "openBrowser";
      const fZ = (0, aZ.pageOperatingSystem)();
      if ("ios" === fZ) return "restartDevice";
      if (null === fZ) return "otherBrowser";
      const QZ = (0, aZ.getBrowserFamily)();
      return "windows" === fZ || "linux" === fZ || "macos" === fZ && "other" !== QZ ? "graphics" === (null === (ZZ = (0, sZ.l)(QZ, fZ, !1)) || void 0 === ZZ ? void 0 : ZZ.settingName) ? "graphicsSetting" : "hardwareSetting" : "otherBrowser"
    }
  },
  42451: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      f: () => gZ
    });
    var aZ = QZ(8383);
    const sZ = {
        Loaded: 0,
        Decode: 1,
        Fetch: 2,
        Size: 3,
        Stalled: 4,
        HttpRefused: 5,
        HttpServer: 6,
        gC: 7,
        NoUrl: 8,
        NoImage: 9,
        Offline: 10,
        Other: 11
      },
      GZ = new Map([
        [sZ.Decode, "decode"],
        [sZ.Fetch, "network"],
        [sZ.Size, "size"],
        [sZ.Stalled, "stalled"],
        [sZ.HttpRefused, "http_4xx"],
        [sZ.HttpServer, "http_5xx"],
        [sZ.gC, "chunk"],
        [sZ.NoUrl, "no_url"],
        [sZ.NoImage, "no_image"],
        [sZ.Offline, "offline"]
      ]),
      pZ = 128,
      yZ = new Map([
        [235, "grey_armour"],
        [236, "block"],
        [237, "attachment"],
        [238, "item_particle"],
        [239, "particle"],
        [253, "cape"],
        [254, "mob"],
        [255, "armour"]
      ]),
      rZ = 254,
      NZ = 4294967295;

    function gZ(ZZ, fZ) {
      var QZ;
      if (ZZ !== aZ.bb.PresentationImageFailed) return;
      if (fZ >>> 0 === NZ) return {
        image: "not_named"
      };
      const sZ = fZ >>> 24,
        yZ = null !== (QZ = GZ.get(sZ & ~pZ)) && void 0 !== QZ ? QZ : "other";
      return {
        image: `${IZ(fZ>>>16&255,65535&fZ)}:${yZ}${0===(sZ&pZ)?"":":kept"}`
      }
    }

    function IZ(ZZ, fZ) {
      var QZ;
      return ZZ === rZ && 0 === fZ ? "player_skin" : null !== (QZ = yZ.get(ZZ)) && void 0 !== QZ ? QZ : ZZ < 235 ? "model" : "mob_part"
    }
  },
  42456: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => NZ,
      d: () => GZ,
      e: () => pZ,
      g: () => sZ,
      k: () => KZ,
      l: () => gZ,
      m: () => rZ,
      q: () => CZ,
      r: () => IZ,
      s: () => yZ
    });
    var aZ = QZ(2486);
    const sZ = new Uint8Array([12]),
      GZ = 2e3,
      pZ = 257;

    function yZ(ZZ) {
      const fZ = new Uint8Array(4);
      return new DataView(fZ.buffer).setUint32(0, ZZ, !0), fZ
    }
    class rZ extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class NZ extends Error {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          sZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(ZZ), this.stage = fZ, this.code = QZ, this.serverText = aZ, this.socketOpened = sZ, this.name = "JoinError"
      }
    }
    class gZ extends Error {
      constructor(ZZ) {
        super(ZZ), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class IZ extends Error {
      constructor(ZZ) {
        super((0, aZ.f)(ZZ), {
          cause: ZZ
        }), this.name = "TrafficCheckError"
      }
    }
    class CZ extends Error {
      constructor(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(ZZ, {
          cause: QZ
        }), this.networkLost = fZ, this.httpStatus = aZ, this.name = "SeatRequestError"
      }
    }
    class KZ extends Error {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ZZ), this.code = fZ, this.serverText = QZ, this.name = "MatchmakeError"
      }
    }
  },
  42462: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => qZ,
      k: () => zZ,
      i: () => uZ
    });
    var aZ = QZ(1770),
      sZ = QZ(3483),
      GZ = QZ(13572),
      pZ = QZ(10131),
      yZ = QZ(42469);
    const rZ = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      NZ = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function gZ(ZZ, fZ) {
      if (ZZ instanceof pZ.e) return {
        at: rZ[fZ],
        code: 0
      };
      const QZ = (0, GZ.g)(ZZ),
        aZ = "number" === typeof QZ ? QZ : 0;
      return null !== (0, yZ.e)(aZ).name ? {
        at: "refused",
        code: aZ
      } : {
        at: NZ[fZ],
        code: aZ
      }
    }
    var IZ = QZ(42456),
      CZ = QZ(42475);
    const KZ = "seat reservation expired.",
      vZ = "early_leave";

    function uZ(ZZ) {
      if (ZZ instanceof pZ.e) return "expected";
      if (ZZ instanceof IZ.q) return ZZ.networkLost ? "expected" : "unrecognised";
      if (ZZ instanceof IZ.c) {
        if ("closed" === ZZ.stage && (0 === ZZ.code || (0, sZ.c)(ZZ.code))) return "expected";
        if ("roomError" === ZZ.stage && (ZZ.serverText === KZ || ZZ.serverText === vZ)) return "expected"
      }
      return ZZ instanceof IZ.c || ZZ instanceof IZ.k ? null === (0, yZ.e)(ZZ.code).name ? "unrecognised" : "known" : (0, aZ.i)(ZZ) ? "expected" : ZZ instanceof IZ.r || ZZ instanceof CZ.e ? "known" : "unrecognised"
    }

    function qZ(ZZ) {
      return ZZ instanceof pZ.e ? "timedOut" : "expected" !== uZ(ZZ) || (0, aZ.i)(ZZ) || ZZ instanceof IZ.c && 1001 === ZZ.code ? void 0 : "failed"
    }

    function zZ(ZZ) {
      return ZZ instanceof IZ.c && "attach" !== ZZ.stage ? gZ(ZZ, "closed" !== ZZ.stage || ZZ.socketOpened ? "socket" : "socket_unopened") : ZZ instanceof IZ.q ? {
        at: "seat_lost",
        code: ZZ.httpStatus
      } : ZZ instanceof IZ.k || ZZ instanceof pZ.e ? gZ(ZZ, ZZ instanceof pZ.e ? ZZ.leg : "seat") : void 0
    }
  },
  42477: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => gZ,
      f: () => CZ,
      g: () => IZ
    });
    var aZ = QZ(34);
    const sZ = "wasmJoinWarm",
      GZ = 8,
      pZ = 64;

    function yZ(ZZ) {
      return "number" === typeof ZZ && Number.isInteger(ZZ) && ZZ >= 0 && ZZ <= 4294967295
    }

    function rZ(ZZ) {
      if ("object" !== typeof ZZ || null === ZZ) return !1;
      const {
        game: fZ,
        codes: QZ
      } = ZZ;
      return "string" === typeof fZ && "" !== fZ && Array.isArray(QZ) && QZ.every(yZ)
    }

    function NZ(ZZ) {
      const fZ = ZZ.getItem(sZ);
      return Array.isArray(fZ) ? fZ.filter(rZ).slice(0, GZ) : []
    }

    function gZ(ZZ) {
      var fZ;
      const QZ = NZ(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aZ.j),
        sZ = null === ZZ ? QZ[0] : QZ.find((fZ => fZ.game === ZZ));
      return Uint32Array.from(null !== (fZ = null === sZ || void 0 === sZ ? void 0 : sZ.codes.slice(0, pZ)) && void 0 !== fZ ? fZ : [])
    }

    function IZ() {
      var ZZ, fZ;
      return null !== (ZZ = null === (fZ = NZ(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aZ.j)[0]) || void 0 === fZ ? void 0 : fZ.game) && void 0 !== ZZ ? ZZ : null
    }

    function CZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aZ.j;
      const rZ = Array.from(fZ).filter(yZ).slice(0, pZ);
      if ("" === ZZ || 0 === rZ.length) return;
      const gZ = NZ(QZ).filter((fZ => fZ.game !== ZZ));
      QZ.setItem(sZ, [{
        game: ZZ,
        codes: rZ
      }, ...gZ].slice(0, GZ))
    }
  },
  42496: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => NZ,
      f: () => gZ,
      g: () => vZ,
      j: () => CZ
    });
    var aZ = QZ(3420),
      sZ = QZ(8383),
      GZ = QZ(42499),
      pZ = QZ(42505),
      yZ = QZ(42508),
      rZ = QZ(42053);
    const NZ = 395,
      gZ = 2147483648,
      IZ = new Uint8Array(0);
    class CZ extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class KZ extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class vZ {
      constructor(ZZ, fZ, QZ) {
        var aZ, sZ, yZ, rZ, NZ;
        let gZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = ZZ, this.onFailure = QZ, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.ZC = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const IZ = null !== (aZ = gZ.pace) && void 0 !== aZ ? aZ : GZ.d,
          CZ = null !== (sZ = gZ.fetchFile) && void 0 !== sZ ? sZ : ZZ => (0, pZ.f)(ZZ);
        this.fetchFile = ZZ => IZ((() => CZ(ZZ))), this.build = (ZZ, QZ) => IZ((() => fZ(ZZ, QZ))), this.onWritten = null !== (yZ = gZ.onWritten) && void 0 !== yZ ? yZ : null, this.onTaken = null !== (rZ = gZ.onTaken) && void 0 !== rZ ? rZ : null, this.onPackFileFailed = null !== (NZ = gZ.onPackFileFailed) && void 0 !== NZ ? NZ : null, this.startupLeft = new Set(ZZ.startup);
        for (const GZ of ZZ.startup) this.request(GZ)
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
      drawnUrl(ZZ) {
        return this.drawn.get(ZZ)
      }
      request(ZZ) {
        const fZ = this.pending.get(ZZ);
        if (!0 === (null === fZ || void 0 === fZ ? void 0 : fZ.ask)) return;
        const QZ = this.KC(ZZ, !0);
        QZ.recheck = void 0 !== fZ;
        const aZ = this.drawn.get(ZZ);
        if (void 0 !== aZ) return QZ.held = !0, QZ.recheck = !0, void this.fetch(ZZ, QZ, aZ);
        this.fetchWanted(ZZ, QZ)
      }
      async refresh() {
        const ZZ = ++this.refreshes,
          fZ = new Set;
        for (const GZ of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const ZZ of GZ) 0 === (ZZ & pZ.d) && fZ.add(ZZ);
        const QZ = [...fZ];
        let aZ;
        try {
          aZ = await Promise.all(QZ.map((ZZ => this.wanted(ZZ))))
        } catch {
          return null
        }
        if (ZZ !== this.refreshes) return null;
        const sZ = {
          resent: 0,
          refetched: 0,
          delivered: QZ.filter((ZZ => this.drawn.has(ZZ))).length
        };
        return QZ.forEach(((ZZ, fZ) => {
          const {
            url: QZ,
            inPlaceOf: GZ
          } = aZ[fZ], pZ = this.pending.get(ZZ);
          if (void 0 !== pZ) {
            if (pZ.held || void 0 === pZ.url) return void(pZ.recheck = !0);
            if (pZ.url === QZ) return;
            sZ.refetched++;
            const fZ = this.KC(ZZ, pZ.ask);
            return fZ.recheck = pZ.recheck, void this.fetch(ZZ, fZ, QZ, GZ)
          }
          const yZ = this.written.get(ZZ);
          void 0 === yZ ? this.drawn.get(ZZ) !== (null !== QZ && void 0 !== QZ ? QZ : void 0) && (sZ.resent++, this.fetch(ZZ, this.KC(ZZ, !1), QZ, GZ)) : yZ.url !== (null !== QZ && void 0 !== QZ ? QZ : "") && (yZ.attempt.recheck = !0)
        })), sZ
      }
      taken(ZZ, fZ) {
        const QZ = new Set,
          aZ = new Set;
        for (const sZ of Array.from(fZ)) 0 === (sZ & gZ) ? QZ.add(sZ) : aZ.add((sZ & ~gZ) >>> 0);
        for (const [sZ, GZ] of this.written) GZ.seq > ZZ || (this.written.delete(sZ), QZ.has(GZ.seq) ? this.refusedFile(sZ, GZ) : this.takenFile(sZ, GZ, !GZ.empty && !aZ.has(GZ.seq)))
      }
      takenFile(ZZ, fZ, QZ) {
        const {
          attempt: aZ
        } = fZ;
        if (QZ) {
          var sZ;
          this.drawn.set(ZZ, fZ.url), this.undrawn.delete(ZZ), void 0 !== aZ.inPlaceOf ? this.refusedPack.set(ZZ, aZ.inPlaceOf) : aZ.held || this.refusedPack.delete(ZZ), null === (sZ = this.onTaken) || void 0 === sZ || sZ.call(this, ZZ, !0);
          const QZ = this.pending.get(ZZ);
          if (!0 === (null === QZ || void 0 === QZ ? void 0 : QZ.held) && QZ.url !== fZ.url) {
            const QZ = this.KC(ZZ, !0);
            QZ.held = !0, QZ.recheck = !0, this.fetch(ZZ, QZ, fZ.url)
          }
        } else {
          var GZ;
          this.drawn.has(ZZ) || this.undrawn.add(ZZ), null === (GZ = this.onTaken) || void 0 === GZ || GZ.call(this, ZZ, !1)
        }
        aZ.recheck && this.resendIfChanged(ZZ)
      }
      refusedFile(ZZ, fZ) {
        var QZ, aZ;
        if (null === (QZ = this.onTaken) || void 0 === QZ || QZ.call(this, ZZ, !1), this.refusedPack.set(ZZ, fZ.url), this.pending.has(ZZ)) return void(null === (aZ = this.onPackFileFailed) || void 0 === aZ || aZ.call(this, ZZ, uZ(fZ.url)));
        const sZ = this.KC(ZZ, fZ.attempt.ask);
        sZ.recheck = fZ.attempt.recheck, this.afterRefusal(ZZ, sZ, fZ.url)
      }
      async afterRefusal(ZZ, fZ, QZ) {
        var aZ;
        let sZ;
        try {
          sZ = await this.wanted(ZZ)
        } catch (GZ) {
          return void(this.pending.get(ZZ) === fZ && this.giveUp(ZZ, fZ, QZ, GZ))
        }
        this.pending.get(ZZ) === fZ && (sZ.inPlaceOf !== QZ ? fZ.ask || (null !== (aZ = sZ.url) && void 0 !== aZ ? aZ : void 0) !== this.drawn.get(ZZ) ? this.fetch(ZZ, fZ, sZ.url, sZ.inPlaceOf) : this.pending.delete(ZZ) : this.fallBack(ZZ, fZ, QZ, uZ(QZ)))
      }
      KC(ZZ, fZ) {
        const QZ = {
          url: void 0,
          ask: fZ,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(ZZ, QZ);
        for (let aZ = this.ready.length - 1; aZ >= 0; aZ--) this.ready[aZ].file === ZZ && this.ready.splice(aZ, 1);
        return QZ
      }
      async wanted(ZZ) {
        const fZ = await this.files.url(ZZ);
        return null !== fZ && this.refusedPack.get(ZZ) === fZ ? {
          url: await this.files.shippedUrl(ZZ),
          inPlaceOf: fZ
        } : {
          url: fZ,
          inPlaceOf: void 0
        }
      }
      fetchWanted(ZZ, fZ) {
        const QZ = this.files.url(ZZ);
        QZ instanceof Promise ? QZ.then((QZ => {
          this.fetchFound(ZZ, fZ, QZ)
        }), (QZ => {
          this.pending.get(ZZ) === fZ && this.giveUp(ZZ, fZ, "", QZ)
        })) : this.fetchFound(ZZ, fZ, QZ)
      }
      fetchFound(ZZ, fZ, QZ) {
        null !== QZ && this.refusedPack.get(ZZ) === QZ ? Promise.resolve(this.files.shippedUrl(ZZ)).then((aZ => {
          this.fetch(ZZ, fZ, aZ, QZ)
        }), (aZ => {
          this.pending.get(ZZ) === fZ && this.giveUp(ZZ, fZ, QZ, aZ)
        })) : this.fetch(ZZ, fZ, QZ)
      }
      fetch(ZZ, fZ, QZ, aZ) {
        this.pending.get(ZZ) === fZ && (fZ.url = QZ, fZ.inPlaceOf = aZ, null !== QZ ? this.load(ZZ, fZ, QZ) : this.buildFile(ZZ, fZ, "", IZ))
      }
      load(ZZ, fZ, QZ) {
        const aZ = this.ZC.get(ZZ);
        (null === aZ || void 0 === aZ ? void 0 : aZ.url) !== QZ ? this.fetchFile(QZ).then((aZ => {
          var sZ, GZ;
          this.pending.get(ZZ) === fZ && (this.keptTotal += aZ.byteLength - (null !== (sZ = null === (GZ = this.ZC.get(ZZ)) || void 0 === GZ ? void 0 : GZ.glb.byteLength) && void 0 !== sZ ? sZ : 0), this.ZC.set(ZZ, {
            url: QZ,
            glb: aZ
          }), this.buildFile(ZZ, fZ, QZ, aZ))
        }), (aZ => {
          this.pending.get(ZZ) === fZ && this.fallBack(ZZ, fZ, QZ, aZ)
        })) : this.buildFile(ZZ, fZ, QZ, aZ.glb)
      }
      buildFile(ZZ, fZ, QZ, aZ) {
        let sZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const GZ = aZ.byteLength > 0 && (0, pZ.g)(QZ) ? (ZZ | pZ.c) >>> 0 : ZZ;
        this.queueRecord(ZZ, fZ, QZ, aZ, this.build(GZ, aZ), sZ)
      }
      queueRecord(ZZ, fZ, QZ, aZ, GZ, pZ) {
        GZ.then((GZ => {
          if (this.pending.get(ZZ) !== fZ) return;
          if (sZ.K + (0, sZ.Le)(GZ.byteLength) > sZ.fd) return void this.ringRefused(ZZ, fZ, QZ, new CZ(`${qZ(QZ)}'s record is ${GZ.byteLength-yZ.c} bytes, past the cmd ring's ${sZ.fd}`), pZ);
          const rZ = {
            file: ZZ,
            url: QZ,
            payload: GZ,
            glb: aZ,
            attempt: fZ
          };
          pZ ? this.ready.unshift(rZ) : this.ready.push(rZ)
        }))
      }
      async fallBack(ZZ, fZ, QZ, aZ) {
        var sZ;
        let GZ = null,
          pZ = aZ;
        try {
          GZ = await this.files.shippedUrl(ZZ)
        } catch (yZ) {
          pZ = yZ
        }
        this.pending.get(ZZ) === fZ && (null !== GZ && GZ !== QZ ? (null === (sZ = this.onPackFileFailed) || void 0 === sZ || sZ.call(this, ZZ, aZ), fZ.ask || this.drawn.get(ZZ) !== GZ ? (fZ.url = GZ, fZ.inPlaceOf = QZ, this.load(ZZ, fZ, GZ)) : this.pending.delete(ZZ)) : this.giveUp(ZZ, fZ, QZ, pZ))
      }
      ringRefused(ZZ, fZ, QZ, aZ) {
        let sZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, pZ.g)(QZ) ? this.fallBack(ZZ, fZ, QZ, aZ): this.giveUp(ZZ, fZ, QZ, aZ, sZ)
      }
      giveUp(ZZ, fZ, QZ, sZ) {
        let GZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: ZZ,
          url: qZ(QZ),
          error: sZ,
          startup: this.startupLeft.has(ZZ)
        }), fZ.ask || !this.drawn.has(ZZ) ? (0, aZ.D)(sZ) ? this.queueRecord(ZZ, fZ, QZ, IZ, Promise.resolve((0, yZ.j)(ZZ, (0, rZ.g)(sZ))), GZ) : this.buildFile(ZZ, fZ, QZ, IZ, GZ) : this.pending.delete(ZZ)
      }
      async resendIfChanged(ZZ) {
        var fZ;
        if (0 !== (ZZ & pZ.d)) return;
        let QZ;
        try {
          QZ = await this.wanted(ZZ)
        } catch {
          return
        }(null !== (fZ = QZ.url) && void 0 !== fZ ? fZ : void 0) === this.drawn.get(ZZ) || this.pending.has(ZZ) || this.written.has(ZZ) || this.fetch(ZZ, this.KC(ZZ, !1), QZ.url, QZ.inPlaceOf)
      }
      drain(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === ZZ) return;
        let QZ = 0,
          aZ = 0;
        for (; aZ < this.ready.length && QZ < 262144;) {
          const pZ = this.ready[aZ];
          if (this.written.has(pZ.file)) {
            aZ++;
            continue
          }
          const rZ = this.nextSeq;
          new DataView(pZ.payload.buffer, pZ.payload.byteOffset, pZ.payload.byteLength).setUint32(yZ.g, rZ, !0);
          const IZ = pZ.attempt.held && pZ.glb.byteLength > 0 && this.drawn.get(pZ.file) === pZ.url;
          if (ZZ(NZ, IZ ? 1 : 0, pZ.payload)) {
            if (this.nextSeq = rZ >= gZ - 1 ? 1 : rZ + 1, this.ready.splice(aZ, 1), QZ += pZ.payload.byteLength, this.pending.delete(pZ.file), this.startupLeft.delete(pZ.file), this.written.set(pZ.file, {
                seq: rZ,
                url: pZ.url,
                empty: 0 === pZ.glb.byteLength,
                attempt: pZ.attempt
              }), pZ.glb.byteLength > 0) try {
              var sZ;
              null === (sZ = this.onWritten) || void 0 === sZ || sZ.call(this, pZ.file, pZ.glb)
            } catch (GZ) {
              console.warn("ModelFeed: reading the file's images failed", GZ)
            }
          } else {
            if (null === fZ || 0 === pZ.glb.byteLength || fZ(pZ.payload.byteLength)) return;
            this.ready.splice(aZ, 1);
            const ZZ = new CZ(`${qZ(pZ.url)}'s record is ${pZ.payload.byteLength-yZ.c} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(pZ.file, pZ.attempt, pZ.url, ZZ, !0)
          }
        }
      }
    }

    function uZ(ZZ) {
      return new KZ(`presentation refused ${qZ(ZZ)}`)
    }

    function qZ(ZZ) {
      return ZZ.startsWith("data:") ? `${ZZ.slice(0,Math.min(Math.max(ZZ.indexOf(","),5),64))},...` : ZZ
    }
  },
  42505: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ,
      d: () => GZ,
      f: () => gZ,
      g: () => yZ,
      h: () => NZ,
      k: () => rZ
    });
    var aZ = QZ(3420),
      sZ = QZ(6634);
    const GZ = 2147483648,
      pZ = 1073741824;

    function yZ(ZZ) {
      return ZZ.startsWith("data:")
    }

    function rZ(ZZ) {
      let {
        onTableFailed: fZ,
        packUrl: QZ
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      NZ().catch((ZZ => {
        null === fZ || void 0 === fZ || fZ(ZZ)
      }));
      const aZ = async fZ => (await NZ()).fileUrl((fZ & ~GZ) >>> 0, ZZ);
      return {
        startup: [],
        url: async ZZ => {
          if (QZ && 0 === (ZZ & GZ)) {
            const fZ = await NZ(),
              aZ = fZ.filePackName(ZZ),
              sZ = null === aZ || "lifeform" === fZ.fileSource(ZZ) ? null : QZ(aZ);
            if (null !== sZ) return sZ
          }
          return aZ(ZZ)
        },
        shippedUrl: aZ
      }
    }

    function NZ() {
      return QZ.e(59).then((() => QZ(45871)))
    }
    async function gZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return ZZ.startsWith("data:") ? (0, sZ.d)(ZZ.slice(ZZ.indexOf(",") + 1), fZ) : (0, aZ.v)(ZZ, {
        spare: fZ
      })
    }
  },
  42508: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => rZ,
      g: () => NZ,
      h: () => vZ,
      j: () => CZ,
      m: () => IZ,
      q: () => KZ
    });
    const aZ = 826427981,
      sZ = 1,
      GZ = 2,
      pZ = 44,
      yZ = 58,
      rZ = 8,
      NZ = 4;

    function gZ(ZZ, fZ, QZ) {
      const sZ = (new TextEncoder).encode(QZ),
        GZ = rZ + 4 * (fZ.length + 2),
        pZ = new Uint8Array(GZ + (sZ.byteLength + 3 & -4)),
        yZ = new DataView(pZ.buffer);
      return yZ.setUint32(0, ZZ, !0), yZ.setUint32(rZ, aZ, !0), fZ.forEach(((ZZ, fZ) => {
        yZ.setUint32(rZ + 4 * (fZ + 1), ZZ, !0)
      })), yZ.setUint32(GZ - 4, sZ.byteLength, !0), pZ.set(sZ, GZ), pZ
    }

    function IZ(ZZ, fZ) {
      return gZ(ZZ, [GZ], fZ)
    }

    function CZ(ZZ, fZ) {
      return gZ(ZZ, [sZ, yZ], fZ)
    }

    function KZ(ZZ, fZ) {
      return gZ(ZZ, [sZ, pZ], fZ)
    }

    function vZ(ZZ) {
      const fZ = rZ;
      if (ZZ.byteLength < fZ + 12) return !1;
      const QZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength);
      return QZ.getUint32(fZ, !0) === aZ && QZ.getUint32(fZ + 4, !0) === sZ && QZ.getUint32(fZ + 8, !0) === pZ
    }
  },
  42270: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ,
      c: () => gZ,
      e: () => pZ,
      g: () => rZ
    });
    var aZ = QZ(42053);
    class sZ extends Error {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${ZZ}: the module trapped${QZ?" in an earlier call":""}: ${String(fZ)}`, {
          cause: fZ
        }), this.site = ZZ, this.trap = fZ, this.earlier = QZ, this.name = "ModuleTrapError", fZ instanceof Error && void 0 !== fZ.stack && (this.stack = `${this.name}: ${this.message}\n${fZ.stack}`)
      }
    }
    const GZ = new WeakMap;

    function pZ(ZZ) {
      return GZ.has(ZZ)
    }

    function yZ(ZZ, fZ) {
      GZ.has(ZZ) || GZ.set(ZZ, fZ)
    }

    function rZ(ZZ, fZ) {
      return !!(0, aZ.e)(fZ) && (yZ(ZZ, fZ), !0)
    }
    const NZ = [
      ["error", ZZ => ZZ.error],
      ["unhandledrejection", ZZ => ZZ.reason]
    ];

    function gZ(ZZ, fZ, QZ) {
      let pZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return GZ.has(ZZ) ? Promise.reject(new sZ(fZ, GZ.get(ZZ), !0)) : new Promise(((GZ, rZ) => {
        const gZ = QZ => {
            yZ(ZZ, QZ), KZ(), rZ(new sZ(fZ, QZ))
          },
          IZ = ZZ => {
            ZZ instanceof WebAssembly.RuntimeError ? gZ(ZZ) : (KZ(), rZ(ZZ))
          },
          CZ = NZ.map((ZZ => {
            let [fZ, QZ] = ZZ;
            return [fZ, ZZ => {
              const fZ = QZ(ZZ);
              (0, aZ.e)(fZ) && gZ(fZ)
            }]
          })),
          KZ = () => {
            for (const [ZZ, fZ] of CZ) null === pZ || void 0 === pZ || pZ.removeEventListener(ZZ, fZ)
          };
        for (const [ZZ, fZ] of CZ) null === pZ || void 0 === pZ || pZ.addEventListener(ZZ, fZ);
        let vZ;
        try {
          vZ = QZ()
        } catch (uZ) {
          return void IZ(uZ)
        }
        vZ.then((ZZ => {
          KZ(), GZ(ZZ)
        }), IZ)
      }))
    }
  },
  42371: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      C: () => bZ,
      E: () => JZ,
      G: () => cZ,
      K: () => wZ,
      L: () => Qf,
      N: () => ff,
      R: () => af,
      T: () => tZ,
      X: () => VZ,
      Y: () => EZ,
      e: () => PZ,
      g: () => UZ,
      i: () => jZ,
      l: () => mZ,
      m: () => TZ,
      q: () => FZ,
      r: () => RZ,
      u: () => YZ,
      y: () => DZ
    });
    var aZ = QZ(904),
      sZ = QZ(8385),
      GZ = QZ(42380),
      pZ = QZ(42387);
    const yZ = 1,
      rZ = 18,
      NZ = 19,
      gZ = 20,
      IZ = 21,
      CZ = 22,
      KZ = 25,
      vZ = 23,
      uZ = 24,
      qZ = {
        [yZ]: "link",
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
        [rZ]: "retry linked",
        [NZ]: "fallback linked",
        [gZ]: "fallback failed",
        [IZ]: "link stalled",
        [CZ]: "link left pending",
        [vZ]: "moved to general",
        [uZ]: "moved to unlit",
        [KZ]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function zZ(ZZ, fZ, QZ) {
      return ZZ === rZ ? "program retry" : ZZ === yZ ? "program link" : ZZ === IZ ? "program link stall" : ZZ === CZ ? "program link pending" : ZZ === KZ ? "program preview link pending" : ZZ === NZ || ZZ === gZ || ZZ === vZ || ZZ === uZ ? `program ${fZ} ${QZ}` : "program"
    }
    const hZ = 6,
      oZ = 7,
      nZ = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [hZ]: "meshes pack retry recovered",
        [oZ]: "meshes pack retry failed"
      };

    function JZ(ZZ, fZ) {
      return ZZ !== sZ.H.RenderInternal ? null : fZ === hZ ? "recovered" : fZ === oZ ? "failed" : null
    }

    function cZ(ZZ, fZ) {
      return void 0 !== ZZ && null !== fZ && ZZ.includes("model code") ? `${fZ} pack: ${ZZ}` : ZZ
    }

    function bZ(ZZ) {
      return "recovered" === ZZ ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const AZ = {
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
      WZ = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      SZ = 13,
      LZ = 14,
      eZ = 15,
      MZ = {
        [SZ]: "underwater twins path",
        [eZ]: "underwater twins built"
      };

    function XZ(ZZ) {
      return ZZ >>> 8 & 15
    }

    function dZ(ZZ) {
      var fZ;
      return null !== (fZ = aZ.uc[ZZ - 1]) && void 0 !== fZ ? fZ : null
    }

    function EZ(ZZ, fZ) {
      if (ZZ !== sZ.H.RenderSerialLinks || (255 & fZ) !== SZ) return null;
      const QZ = XZ(fZ);
      if (0 === QZ) return "twins_on";
      const aZ = dZ(QZ);
      return null === aZ ? null : `twins_off_${aZ}`
    }

    function tZ(ZZ) {
      var fZ;
      const QZ = null === (fZ = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== ZZ && void 0 !== ZZ ? ZZ : "")) || void 0 === fZ ? void 0 : fZ[1];
      return null !== QZ && void 0 !== QZ ? QZ : null
    }
    const iZ = {
        11: "none read after view",
        12: "some read after view"
      },
      HZ = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...iZ,
        ...MZ,
        [LZ]: "underwater twins tripped"
      },
      PZ = 16,
      UZ = 17,
      kZ = 5;

    function VZ(ZZ, fZ, QZ) {
      return ZZ === sZ.H.RenderSerialLinks && (fZ & (1 << kZ) - 1) === QZ ? fZ >>> kZ : null
    }

    function DZ(ZZ, fZ) {
      return ZZ === sZ.H.RenderSerialLinks && (255 & fZ) === LZ
    }

    function YZ(ZZ, fZ) {
      return ZZ === sZ.H.RenderSerialLinks && (void 0 !== MZ[255 & fZ] || null !== VZ(ZZ, fZ, PZ) || null !== VZ(ZZ, fZ, UZ))
    }
    const OZ = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function FZ(ZZ, fZ) {
      return ZZ === sZ.H.RenderSerialLinks && void 0 !== iZ[fZ]
    }

    function TZ(ZZ, fZ) {
      return ZZ === sZ.H.RenderInternal && (fZ >>> 8 & 255) === CZ
    }

    function RZ(ZZ, fZ) {
      return ZZ === sZ.H.RenderInternal && (fZ >>> 8 & 255) === KZ
    }

    function mZ(ZZ, fZ) {
      return ZZ === sZ.H.RenderSerialLinks && void 0 !== OZ[15 & fZ]
    }
    const lZ = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function xZ(ZZ, fZ) {
      var QZ;
      return null !== (QZ = ZZ[fZ]) && void 0 !== QZ ? QZ : (0, pZ.e)(fZ)
    }

    function wZ() {
      return (0, pZ.e)((0, GZ.c)())
    }

    function jZ(ZZ, fZ) {
      switch (ZZ) {
        case sZ.H.RenderSceneRowNotDrawn:
          return {
            words: ` ${xZ(AZ,fZ)}`, instance: String(fZ), group: String(ZZ)
          };
        case sZ.H.RenderChunkMeshNotDrawn: {
          const QZ = 0 === (128 & fZ) ? "" : " shortage",
            aZ = fZ >>> 8;
          return {
            words: ` ${xZ(WZ,127&fZ)}${QZ}${0===aZ?"":` kind ${(0,pZ.e)(aZ)}`}`,
            instance: String(fZ),
            group: String(ZZ)
          }
        }
        case sZ.H.RenderInternal: {
          const QZ = xZ(nZ, 255 & fZ),
            aZ = fZ >>> 8 & 255;
          if (0 === aZ) {
            const aZ = JZ(ZZ, fZ);
            return null !== aZ ? {
              words: ` ${QZ}`,
              instance: String(fZ),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: aZ
              }
            } : {
              words: ` ${QZ}`,
              instance: String(fZ),
              group: String(ZZ)
            }
          }
          const sZ = xZ(qZ, aZ),
            GZ = fZ >>> 16;
          return {
            words: ` ${QZ} ${sZ} program ${(0,pZ.e)(GZ)}`,
            instance: `${QZ} ${sZ} ${GZ}`,
            group: zZ(aZ, sZ, QZ),
            gpuDetails: {
              programFailure: sZ,
              program: String(GZ)
            }
          }
        }
        case sZ.H.RenderSerialLinks: {
          if (mZ(ZZ, fZ)) {
            const ZZ = function(ZZ) {
              const fZ = (fZ, QZ) => (0, pZ.e)(ZZ >>> fZ & (1 << QZ) - 1),
                QZ = ZZ >>> 30 & 1 ? " restored" : "";
              return `link census ${OZ[15&ZZ]} linked ${fZ(22,8)} failed ${fZ(4,6)} retried ${fZ(10,6)} fallback ${fZ(16,6)}${QZ}`
            }(fZ);
            return {
              words: ` ${ZZ}`,
              instance: String(15 & fZ),
              group: "link census",
              gpuDetails: {
                linkCensus: ZZ
              }
            }
          }
          const QZ = 255 & fZ;
          if (QZ === LZ || void 0 !== MZ[QZ]) {
            const sZ = xZ(HZ, QZ),
              GZ = QZ === LZ ? function(ZZ) {
                var fZ;
                const QZ = XZ(ZZ),
                  sZ = {
                    twinsTrip: null !== (fZ = dZ(QZ)) && void 0 !== fZ ? fZ : String(QZ)
                  },
                  GZ = aZ.rc[(ZZ >>> 12 & 15) - 1];
                return void 0 !== GZ && (sZ.twinsCall = GZ, sZ.twinsCallMs = String(ZZ >>> 16)), sZ
              }(fZ) : void 0;
            return {
              words: ` ${sZ}`,
              instance: String(QZ),
              group: String(ZZ),
              gpuDetails: {
                serialLinks: sZ,
                ...GZ
              },
              countContext: GZ
            }
          }
          const sZ = VZ(ZZ, fZ, PZ),
            GZ = VZ(ZZ, fZ, UZ),
            yZ = null !== sZ ? `underwater twins ready ${sZ} ms after view` : null !== GZ ? `underwater twins slowest step ${GZ} ms` : xZ(HZ, fZ);
          return {
            words: ` ${yZ}`,
            instance: String(fZ),
            group: String(ZZ),
            gpuDetails: {
              serialLinks: yZ
            }
          }
        }
        case sZ.H.RenderGlErrorAfterRestore: {
          const QZ = xZ(lZ, 65535 & fZ),
            aZ = fZ >>> 16,
            sZ = 65535 !== aZ;
          return {
            words: ` ${QZ}${sZ?` program ${(0,pZ.e)(aZ)}`:""}`,
            instance: String(fZ),
            group: String(ZZ),
            gpuDetails: sZ ? {
              glError: QZ,
              program: String(aZ)
            } : {
              glError: QZ
            }
          }
        }
        default:
          return null
      }
    }
    const BZ = 2,
      Zf = new Map;

    function ff(ZZ) {
      let {
        group: fZ,
        instance: QZ
      } = ZZ, aZ = Zf.get(fZ);
      return void 0 === aZ && (aZ = [], Zf.set(fZ, aZ)), !aZ.includes(QZ) && (aZ.length >= BZ || (aZ.push(QZ), !1))
    }

    function Qf() {
      return Zf.size > 0
    }

    function af() {
      Zf.clear()
    }
  },
  42475: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => SZ,
      f: () => tZ
    });
    var aZ = QZ(6280),
      sZ = QZ(6282),
      GZ = QZ(2505),
      pZ = QZ(23),
      yZ = QZ(7130),
      rZ = QZ(6205),
      NZ = QZ(965),
      gZ = QZ(34),
      IZ = (QZ(6246), QZ(6256));
    const CZ = "lowFullModelDraw";

    function KZ() {
      const ZZ = (0, NZ.x)(),
        fZ = null === ZZ ? void 0 : function(ZZ) {
          return "adreno_6" === ZZ ? (0, IZ.g)() ? .1 : 1 : "adreno_7" === ZZ ? .1 : void 0
        }(ZZ);
      return void 0 !== fZ && function() {
        const ZZ = gZ.j.getItem(CZ);
        if ("number" === typeof ZZ && ZZ >= 0 && ZZ < 1) return ZZ;
        const fZ = Math.random();
        return gZ.j.setItem(CZ, fZ), fZ
      }() >= fZ
    }
    var vZ = QZ(8385),
      uZ = QZ(42477),
      qZ = QZ(42480),
      zZ = QZ(10866);

    function hZ(ZZ, fZ) {
      const QZ = qZ.k[fZ.policy];
      if (void 0 !== fZ.builtIn) return ZZ.setShaderPackPreset((0, aZ.e)(fZ.builtIn, fZ.plantless), QZ);
      const sZ = (0, zZ.c)(fZ.variants);
      return ZZ.setShaderPack(sZ.variantFlags, sZ.hooks, sZ.moduleCodes, (0, qZ.G)(fZ.layers), QZ, fZ.keepCircleShadows)
    }
    var oZ = QZ(42489);
    const nZ = 0,
      JZ = 1,
      cZ = 2,
      bZ = 3,
      AZ = 4,
      WZ = "shaderPack:failedToCompile";
    class SZ extends Error {
      constructor(ZZ) {
        super(`the shader pack can't run in this game: ${ZZ}`), this.messageKey = ZZ, this.name = "ShaderPackJoinError"
      }
    }
    let LZ = !1;
    const eZ = "strict";

    function MZ(ZZ) {
      var fZ;
      return null !== (fZ = ZZ.harnessPolicy) && void 0 !== fZ ? fZ : eZ
    }
    class XZ {
      constructor(ZZ) {
        this.deps = ZZ, this.pagePack = void 0, this.loaded = null, this.policy = eZ, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = ZZ.load().catch((fZ => (ZZ.warn("the shader pack could not load: the game draws without it", fZ), {
          status: "none"
        }))).then((async ZZ => (this.loaded = ZZ, "active" === ZZ.status && (this.handOverToPreviews(ZZ.pack, MZ(ZZ)), this.policy = await this.homePolicy(ZZ), this.handOver()), ZZ)))
      }
      async join(ZZ) {
        this.leave();
        const fZ = this.game,
          [QZ, GZ] = await Promise.all([this.pagePack, this.policyOf(ZZ)]);
        if (fZ !== this.game || "none" === QZ.status || LZ) return null;
        const pZ = "active" === QZ.status ? (0, aZ.p)(QZ.pack, GZ) : (0, sZ.m)(QZ.variants, GZ);
        if (pZ && "active" === QZ.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (pZ) {
          const ZZ = this.cantRun(QZ, GZ);
          if (null !== ZZ) return ZZ
        } else if ("blocked" === QZ.status || null === this.packCore()) return null;
        return this.policy = GZ, this.handOver(), pZ && this.refused ? WZ : (this.joined = !0, this.offInThisGame = !pZ, null)
      }
      async joinWithoutGame() {
        this.leave();
        const ZZ = await this.pagePack;
        if ("active" !== ZZ.status || LZ) return;
        const fZ = MZ(ZZ);
        fZ !== this.policy && (this.policy = fZ, this.handOver())
      }
      async replay(ZZ) {
        var fZ;
        const QZ = this.join(ZZ);
        this.replayGame = this.game;
        const aZ = await QZ;
        null === aZ ? (await (null === (fZ = this.deps.looks) || void 0 === fZ ? void 0 : fZ.ensure(this.joinedGlLook()).catch((ZZ => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", ZZ)
        }))), this.playable()) : this.deps.failInGame(aZ, !1)
      }
      cantRun(ZZ, fZ) {
        const {
          noWebGpu: QZ
        } = this.deps, aZ = this.packCore();
        if ("blocked" === ZZ.status) {
          return "shaderPack:failedUnchecked" === ZZ.messageKey && null === aZ && QZ.noAdapter ? QZ.messageKey : ZZ.messageKey
        }
        return this.refused || this.failedPolicies.has(fZ) ? WZ : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !LZ
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const ZZ = this.codeInJoinedGame();
        return null === ZZ ? null : (0, oZ.d)(ZZ, this.policy)
      }
      implInJoinedGame() {
        const ZZ = this.codeInJoinedGame();
        return null === ZZ ? null : (0, oZ.b)(ZZ)
      }
      codeInJoinedGame() {
        var ZZ;
        return this.runsInJoinedGame() && "active" === (null === (ZZ = this.loaded) || void 0 === ZZ ? void 0 : ZZ.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(WZ);
          else {
            null !== this.couldntRun ? this.notify(yZ.e, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [ZZ, fZ] of this.fallbackPolicies) fZ.has(this.policy) && this.notifyFallback(ZZ)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(ZZ) {
        for (const {
            code: fZ,
            detail: QZ
          }
          of ZZ) {
          if (fZ !== vZ.H.RenderShaderPackNotRun) continue;
          const ZZ = 255 & QZ;
          if (null === this.deps.looks || ZZ === bZ) switch (ZZ) {
            case nZ:
              this.refused = !0, this.failed();
              break;
            case JZ:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case cZ:
            case AZ: {
              const fZ = ZZ === AZ ? "sky" : "model";
              let QZ = this.fallbackPolicies.get(fZ);
              QZ || (QZ = new Set, this.fallbackPolicies.set(fZ, QZ)), QZ.add(this.policy), this.playing && this.notifyFallback(fZ);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (LZ) return;
        LZ = !0, this.deps.droppedToClassic();
        const {
          looks: ZZ,
          core: fZ,
          previews: QZ
        } = this.deps, aZ = () => {
          for (const ZZ of [fZ, QZ]) null !== ZZ && ZZ.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === ZZ) return void aZ();
        (async () => {
          for (let QZ = 1;; QZ++) try {
            return void await ZZ.ensure("classic")
          } catch (fZ) {
            if (3 === QZ) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", fZ);
            await (0, GZ.d)(2e3)
          }
        })().finally(aZ)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(WZ) : this.failedWhileJoining = !0)
      }
      fail(ZZ) {
        const fZ = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(ZZ, fZ)
      }
      notifyFallback(ZZ) {
        this.notified.has(ZZ) || (this.notified.add(ZZ), this.notify(yZ.j[ZZ].notice))
      }
      notify(ZZ, fZ) {
        const QZ = this.game;
        this.deps.notify(ZZ, (() => QZ === this.game && this.joined), fZ)
      }
      packCore() {
        const ZZ = this.loaded;
        return null === this.deps.looks || "active" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.status) && void 0 !== ZZ.pack.builtIn ? this.deps.core : null
      }
      handOver() {
        var ZZ;
        const fZ = this.packCore();
        null !== fZ && "active" === (null === (ZZ = this.loaded) || void 0 === ZZ ? void 0 : ZZ.status) && (hZ(fZ, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(ZZ, fZ) {
        const {
          previews: QZ
        } = this.deps;
        null === QZ || null !== this.deps.looks && void 0 === ZZ.builtIn || hZ(QZ, {
          ...ZZ,
          policy: fZ
        })
      }
      homePolicy(ZZ) {
        const fZ = this.deps.likelyGame();
        return null !== ZZ.harnessPolicy || null === fZ ? Promise.resolve(MZ(ZZ)) : this.policyOf(fZ)
      }
      policyOf(ZZ) {
        return this.deps.policyOf(ZZ).catch((ZZ => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", ZZ), eZ)))
      }
    }
    const dZ = "wasmShaderPackNotice";
    let EZ = !1;

    function tZ(ZZ, fZ, sZ, GZ, NZ) {
      let gZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const IZ = "compatibility_mode" === (null === NZ || void 0 === NZ ? void 0 : NZ.reason),
        CZ = IZ ? null : ZZ,
        vZ = IZ ? null : fZ,
        qZ = Promise.all([Promise.resolve().then((() => QZ(6233))), Promise.resolve().then((() => QZ(6261)))]).then((ZZ => {
          let [{
            noteShaderPackPresetRenderer: fZ
          }, {
            noteShaderPackPresetV2Renderer: QZ,
            presetV2RendererOf: aZ
          }] = ZZ;
          fZ((() => Promise.resolve(null !== CZ && "webgpu" === (null === NZ || void 0 === NZ ? void 0 : NZ.backend)))), QZ(aZ(null !== CZ, NZ))
        })).catch((ZZ => {
          GZ("the shader pack preset test could not load", ZZ)
        }));
      return EZ || (EZ = !0, pZ.l.subscribe(dZ, (ZZ => {
        let {
          translationKey: fZ,
          stillCurrent: QZ,
          reasonKey: aZ
        } = ZZ;
        QZ() && pZ.l.jI("chat", (0, yZ.n)(fZ, aZ))
      }))), new XZ({
        load: async () => (await qZ, async function(ZZ, fZ) {
          const {
            shaderPackPage: sZ,
            harnessShaderPackMode: GZ
          } = await QZ.e(165).then((() => QZ(42725))), pZ = await sZ.load();
          if ("active" !== pZ.status) return pZ;
          const {
            pack: yZ
          } = pZ;
          if (void 0 !== yZ.builtIn) {
            if (null !== ZZ) {
              if (LZ) return {
                status: "none"
              };
              try {
                await ZZ.ensure("low")
              } catch (NZ) {
                return fZ("WebGL2's built-in Low look did not load: the page draws the default's", NZ), {
                  status: "none"
                }
              }
            }
            const QZ = (0, aZ.k)(yZ.builtIn) && (null !== ZZ || KZ());
            return {
              status: "active",
              pack: {
                builtIn: yZ.builtIn,
                plantless: QZ
              },
              harnessPolicy: GZ()
            }
          }
          const {
            shaderPackTextures: rZ
          } = await QZ.e(166).then((() => QZ(10859)));
          return {
            status: "active",
            pack: {
              variants: yZ.variants,
              layers: rZ().layers,
              keepCircleShadows: yZ.keepCircleShadows
            },
            harnessPolicy: GZ()
          }
        }(gZ, GZ)),
        policyOf: iZ,
        likelyGame: uZ.g,
        core: CZ,
        previews: vZ,
        noWebGpu: sZ,
        notify: (ZZ, fZ, QZ) => {
          const aZ = {
            translationKey: ZZ,
            stillCurrent: fZ,
            reasonKey: QZ
          };
          pZ.l.jI(dZ, aZ, !0)
        },
        failInGame: (ZZ, fZ) => {
          fZ && Promise.all([QZ.e(165), QZ.e(325)]).then((() => QZ(44609))).then((ZZ => {
            let {
              reportShaderPackFailedInGame: fZ
            } = ZZ;
            fZ()
          })).catch((ZZ => {
            GZ("the shader pack's failure could not be reported", ZZ)
          })), pZ.l.jI(yZ.g, ZZ)
        },
        looks: gZ,
        droppedToClassic: () => {
          (0, rZ.c)(), Promise.all([QZ.e(165), QZ.e(325)]).then((() => QZ(44609))).then((ZZ => {
            let {
              reportLowDroppedToClassic: fZ
            } = ZZ;
            fZ()
          })).catch((ZZ => {
            GZ("the built-in Low's drop to the default look could not be reported", ZZ)
          }))
        },
        warn: GZ
      })
    }
    async function iZ(ZZ) {
      var fZ;
      const [{
        shaderPackPage: aZ,
        harnessShaderPackMode: sZ
      }, {
        getShaderPackPolicy: GZ
      }] = await Promise.all([QZ.e(165).then((() => QZ(42725))), QZ.e(326).then((() => QZ(54711)))]);
      return await aZ.load(), null !== (fZ = sZ()) && void 0 !== fZ ? fZ : GZ(ZZ)
    }
  },
  42390: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      e: () => GZ
    });
    var aZ = QZ(8383);
    const sZ = new Map([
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

    function GZ(ZZ) {
      const fZ = sZ.get(ZZ >>> aZ.Sd.STORE_SHIFT);
      return void 0 === fZ ? "unnamed store full" : `${fZ} full at ${ZZ&aZ.Sd.ROWS}`
    }

    function pZ(ZZ) {
      return "store " + (ZZ >>> aZ.Sd.STORE_SHIFT)
    }
  },
  42517: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      g: () => qZ,
      k: () => rZ,
      l: () => NZ,
      m: () => gZ,
      n: () => CZ
    });
    var aZ = QZ(42131),
      sZ = QZ(42526);
    const GZ = "atlas:",
      pZ = 3e4;
    class yZ extends Error {
      constructor(ZZ, fZ) {
        super(`fetching ${ZZ} answered HTTP ${fZ}`), this.url = ZZ, this.status = fZ, this.name = "TerrainTextureFetchError"
      }
    }

    function rZ(ZZ) {
      if (!ZZ.startsWith(GZ)) return null;
      const fZ = Number(ZZ.slice(GZ.length));
      return Number.isInteger(fZ) && fZ >= 0 ? fZ : null
    }
    async function NZ() {
      const ZZ = await QZ.e(9).then((() => QZ(40079)));
      return {
        atlasSheets: ZZ.blockAtlasUrls,
        texture: fZ => {
          var QZ, aZ, GZ;
          return null !== (QZ = null !== (aZ = null !== (GZ = ZZ.animatedBlockTextures[fZ]) && void 0 !== GZ ? GZ : ZZ.rotatedBlockTextures[fZ]) && void 0 !== aZ ? aZ : sZ.b[fZ]) && void 0 !== QZ ? QZ : null
        }
      }
    }
    async function gZ(ZZ) {
      const fZ = new AbortController,
        QZ = setTimeout((() => {
          fZ.abort(new DOMException(`${ZZ} took over ${pZ} ms`, "TimeoutError"))
        }), pZ);
      let aZ;
      try {
        const QZ = await fetch(ZZ, {
          signal: fZ.signal
        });
        if (!QZ.ok) throw new yZ(ZZ, QZ.status);
        aZ = await QZ.blob()
      } finally {
        clearTimeout(QZ)
      }
      const sZ = await createImageBitmap(aZ, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return CZ(sZ)
      } finally {
        sZ.close()
      }
    }
    const IZ = 8192;

    function CZ(ZZ) {
      const {
        width: fZ,
        height: QZ
      } = ZZ, sZ = Math.max(1, Math.min(QZ, IZ)), GZ = (0, aZ.d)(fZ, sZ, {
        willReadFrequently: !0
      });
      if (!GZ) throw new Error("no 2D context to read the texture back");
      GZ.globalCompositeOperation = "copy";
      const pZ = new Uint8Array(fZ * QZ * 4);
      for (let aZ = 0; aZ < QZ; aZ += sZ) {
        const yZ = Math.min(sZ, QZ - aZ);
        GZ.drawImage(ZZ, 0, aZ, fZ, yZ, 0, 0, fZ, yZ), pZ.set(GZ.getImageData(0, 0, fZ, yZ).data, aZ * fZ * 4)
      }
      return {
        width: fZ,
        height: QZ,
        pixels: pZ
      }
    }
    async function KZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gZ;
      const aZ = [],
        sZ = await Promise.all(ZZ.map((async ZZ => {
          var sZ, pZ;
          const yZ = null !== (sZ = null === (pZ = fZ.decoded) || void 0 === pZ ? void 0 : pZ.call(fZ, ZZ)) && void 0 !== sZ ? sZ : null,
            NZ = null === yZ ? function(ZZ, fZ) {
              if (ZZ.startsWith(GZ)) {
                var QZ;
                const aZ = rZ(ZZ);
                return null === aZ ? null : null !== (QZ = fZ.atlasSheets[aZ]) && void 0 !== QZ ? QZ : null
              }
              return fZ.texture(ZZ)
            }(ZZ, fZ) : null,
            gZ = null !== yZ && void 0 !== yZ ? yZ : null === NZ ? null : QZ(NZ);
          if (null === gZ) return aZ.push({
            name: ZZ,
            url: NZ,
            error: new Error(`no URL for terrain texture ${ZZ}`)
          }), null;
          try {
            const fZ = await gZ;
            if (fZ.pixels.byteLength !== fZ.width * fZ.height * 4) throw new Error(`decoded ${fZ.pixels.byteLength} bytes for ${fZ.width}x${fZ.height} texels`);
            return {
              name: ZZ,
              texture: fZ
            }
          } catch (IZ) {
            return aZ.push({
              name: ZZ,
              url: NZ,
              error: IZ
            }), null
          }
        }))),
        pZ = sZ.filter((ZZ => null !== ZZ)),
        yZ = new Uint32Array(2 * pZ.length);
      pZ.forEach(((ZZ, fZ) => {
        let {
          texture: QZ
        } = ZZ;
        yZ[2 * fZ] = QZ.width, yZ[2 * fZ + 1] = QZ.height
      }));
      return {
        handOver: {
          names: pZ.map((ZZ => {
            let {
              name: fZ
            } = ZZ;
            return fZ
          })),
          textures: pZ.map((ZZ => {
            let {
              texture: fZ
            } = ZZ;
            return fZ.pixels
          })),
          sizes: yZ
        },
        failures: aZ
      }
    }
    const vZ = [2e3, 1e4, 3e4, 6e4, 12e4];

    function uZ() {}
    class qZ {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vZ,
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = ZZ, this.retryMs = fZ, this.keepBelow = QZ, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NZ,
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const aZ = ++this.started,
          sZ = {
            decode: QZ.decode,
            wholeAtlas: QZ.wholeAtlas
          };
        return this.loadAndHandOver(fZ, sZ, ZZ, (() => {
          var ZZ;
          return aZ < this.landed || !1 === (null === (ZZ = QZ.wanted) || void 0 === ZZ ? void 0 : ZZ.call(QZ))
        }), {
          onTaken: (ZZ, QZ) => {
            this.landed = aZ, this.current = {
              mine: aZ,
              sources: fZ,
              load: sZ,
              ZC: ZZ,
              failed: QZ
            }
          }
        })
      }
      restore(ZZ) {
        var fZ;
        const QZ = this.current;
        if (null === QZ) return Promise.resolve(null);
        if ((null === (fZ = this.restoring) || void 0 === fZ ? void 0 : fZ.mine) === QZ.mine) return this.restoring.done;
        const aZ = {
          mine: QZ.mine,
          done: this.restoreLanded(QZ, ZZ).finally((() => {
            this.restoring === aZ && (this.restoring = null)
          }))
        };
        return this.restoring = aZ, aZ.done
      }
      async restoreLanded(ZZ, fZ) {
        const QZ = () => this.landed !== ZZ.mine,
          {
            ZC: aZ
          } = ZZ;
        if (null !== aZ) return this.stopped() ? null : this.core.setTerrainTextures(aZ.names, aZ.textures, aZ.sizes);
        let sZ = fZ;
        for (let GZ = 0;; GZ++) {
          const fZ = this.retryMs.at(GZ),
            aZ = {
              allOrNothingExcept: void 0 === fZ ? void 0 : ZZ.failed
            },
            pZ = await this.loadAndHandOver(ZZ.sources, ZZ.load, sZ, QZ, aZ);
          if (!1 !== pZ || void 0 === fZ || this.stopped()) return pZ;
          if (sZ = uZ, await new Promise((ZZ => {
              setTimeout(ZZ, fZ)
            })), QZ()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(ZZ, fZ, QZ, aZ) {
        let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const GZ = this.core.terrainTextureNames();
        var pZ;
        if (0 === GZ.length) return null === (pZ = sZ.onTaken) || void 0 === pZ || pZ.call(sZ, null, new Set), !0;
        let yZ, NZ;
        try {
          yZ = await ZZ(), NZ = await KZ(GZ, yZ, fZ.decode)
        } catch (qZ) {
          return aZ() ? null : (QZ({
            name: null,
            url: null,
            error: qZ
          }), !1)
        }
        if (aZ() || this.stopped()) return null;
        for (const rZ of NZ.failures) QZ(rZ);
        const gZ = sZ.allOrNothingExcept;
        if (void 0 !== gZ && NZ.failures.some((ZZ => {
            let {
              name: fZ
            } = ZZ;
            return null === fZ || !gZ.has(fZ)
          })) || !0 === fZ.wholeAtlas && NZ.failures.some((ZZ => {
            let {
              name: fZ
            } = ZZ;
            return null === fZ || null !== rZ(fZ)
          }))) return !1;
        const {
          handOver: IZ
        } = NZ, CZ = function(ZZ) {
          return ZZ.textures.reduce(((ZZ, fZ) => ZZ + fZ.byteLength), 0)
        }(IZ) < this.keepBelow, vZ = this.core.setTerrainTextures(IZ.names, IZ.textures, IZ.sizes, CZ ? void 0 : () => {
          !async function(ZZ, fZ) {
            await fZ;
            for (const {
                buffer: aZ
              }
              of ZZ) {
              const ZZ = aZ;
              var QZ;
              if (!ZZ.detached) null === (QZ = ZZ.transfer) || void 0 === QZ || QZ.call(ZZ, 0)
            }
          }(IZ.textures, yZ.heldUntil)
        });
        if (vZ) {
          var uZ;
          const ZZ = new Set(NZ.failures.flatMap((ZZ => {
            let {
              name: fZ
            } = ZZ;
            return null === fZ ? [] : [fZ]
          })));
          null === (uZ = sZ.onTaken) || void 0 === uZ || uZ.call(sZ, CZ ? IZ : null, ZZ)
        }
        return vZ
      }
    }
  },
  42537: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      return "fetch" === ZZ || "timeout" === ZZ || "integrity" === ZZ ? "download" : "browser"
    }
    QZ.d(fZ, {
      c: () => sZ,
      d: () => CZ,
      e: () => vZ,
      i: () => IZ,
      m: () => gZ,
      q: () => KZ,
      r: () => aZ,
      s: () => NZ
    });
    const sZ = "https://discord.gg/playbloxd",
      GZ = {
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
      pZ = {
        first: "wasmUnsupported:graphicsLostHelpApp",
        still: "wasmUnsupported:stillBlockedHelpApp"
      },
      yZ = {
        first: "wasmUnsupported:graphicsLostHelp",
        still: "wasmUnsupported:graphicsLostStillHelp"
      };

    function rZ(ZZ, fZ) {
      return "noContext" === ZZ || "openBrowser" === fZ ? GZ[fZ] : "app" === fZ ? pZ : yZ
    }

    function NZ(ZZ, fZ) {
      const QZ = "app" === fZ;
      return "download" === ZZ ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === ZZ || "noContext" === ZZ || "graphicsLost" === ZZ ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${ZZ}Title`,
        help: "memory" === ZZ ? "wasmUnsupported:memory" + (QZ ? "HelpApp" : "Help") : rZ(ZZ, fZ).first,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back",
        ..."memory" !== ZZ && {
          noGraphics: ZZ
        }
      } : {
        icon: "face-dizzy",
        title: QZ ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: QZ ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === ZZ ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function gZ(ZZ, fZ) {
      return {
        ...NZ(ZZ, fZ),
        help: rZ(ZZ, fZ).still
      }
    }

    function IZ(ZZ, fZ, QZ) {
      return QZ ? gZ(ZZ, fZ) : NZ(ZZ, fZ)
    }

    function CZ(ZZ, fZ) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: fZ ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: ZZ.code
        },
        discordLink: fZ,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function KZ() {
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

    function vZ(ZZ, fZ, QZ) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: QZ ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: ZZ.reason
        },
        discordLink: null === ZZ.name,
        confirm: fZ ? "general:reconnect" : ZZ.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  42380: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => rZ,
      f: () => NZ
    });
    var aZ = QZ(116),
      sZ = QZ(7320);
    const GZ = "webgpuPipeline";

    function pZ(ZZ) {
      return ZZ.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let yZ = null;

    function rZ() {
      if (null === yZ) try {
        ZZ = (0, aZ.getBrowserName)(), fZ = (0, aZ.getBrowserVersion)(), QZ = (0, aZ.getOperatingSystem)(), sZ = (0, aZ.getOperatingSystemVersion)(), yZ = `${ZZ.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===fZ?"unknown":pZ(fZ)}-${QZ}${void 0===sZ?"":`_${pZ(sZ)}`}`
      } catch (GZ) {
        console.warn("The user agent couldn't be read for its browser code", GZ), yZ = "unknown"
      }
      var ZZ, fZ, QZ, sZ;
      return yZ
    }

    function NZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const fZ = `WGPU-${rZ()}`,
        aZ = (ZZ, aZ) => {
          const {
            reason: pZ,
            message: yZ
          } = aZ, rZ = String(yZ);
          if ((0, sZ.u)(pZ, rZ)) return;
          const NZ = {
            pipeline: null !== ZZ && void 0 !== ZZ ? ZZ : "",
            reason: String(pZ),
            browserMessage: rZ
          };
          Promise.resolve().then((() => QZ(42360))).then((ZZ => {
            let {
              reportCrash: QZ
            } = ZZ;
            QZ({
              kind: "coreError",
              code: fZ,
              site: GZ,
              fatal: !1,
              message: `${NZ.pipeline} ${NZ.reason}: ${NZ.browserMessage}`,
              details: NZ,
              error: aZ
            })
          })).catch((ZZ => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", ZZ)
          }))
        },
        pZ = ZZ.createRenderPipelineAsync;
      ZZ.createRenderPipelineAsync = function(ZZ) {
        return pZ.call(this, ZZ).catch((fZ => {
          throw aZ(ZZ.label, fZ), fZ
        }))
      };
      const yZ = ZZ.createComputePipelineAsync;
      ZZ.createComputePipelineAsync = function(ZZ) {
        return yZ.call(this, ZZ).catch((fZ => {
          throw aZ(ZZ.label, fZ), fZ
        }))
      }
    }
  },
  8518: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      B: () => NZ,
      d: () => pZ,
      e: () => sZ,
      g: () => IZ,
      i: () => CZ,
      j: () => qZ,
      m: () => rZ,
      n: () => aZ,
      p: () => KZ,
      q: () => vZ,
      s: () => uZ,
      w: () => GZ,
      x: () => yZ
    });
    const aZ = ["public", "unlisted", "private"],
      sZ = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      GZ = 20,
      pZ = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      yZ = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      rZ = ["default", "customSchematic"],
      NZ = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      gZ = ["survival", "peaceful", "creative"],
      IZ = ["default", "flat", "twoDimensions", "skyGrid"],
      CZ = ["dayNight", "fallDamage", "survivalGuns"],
      KZ = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function vZ(ZZ) {
      return gZ.includes(ZZ)
    }

    function uZ(ZZ) {
      return IZ.includes(ZZ)
    }
    const qZ = ["global", "perLobby", "none"]
  },
  10866: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => LZ,
      d: () => eZ,
      e: () => AZ,
      g: () => bZ
    });
    var aZ = QZ(6282);
    const sZ = 8,
      GZ = 3,
      pZ = 1,
      yZ = 2,
      rZ = 4,
      NZ = 8,
      gZ = 16,
      IZ = 32,
      CZ = 64,
      KZ = 128,
      vZ = 256,
      uZ = 512,
      qZ = 1024,
      zZ = 2048,
      hZ = 16384,
      oZ = 32768,
      nZ = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", aZ.k, aZ.h];

    function JZ(ZZ) {
      if (!ZZ) return 0;
      const fZ = nZ.indexOf(ZZ);
      if (fZ <= 0) throw new Error(`"${ZZ}" is not a shader pack hook function`);
      return fZ
    }

    function cZ(ZZ) {
      if (0 === ZZ) return null;
      const fZ = nZ[ZZ];
      if (void 0 === fZ) throw new Error(`${ZZ} is not a shader pack hook function id`);
      return fZ
    }

    function bZ(ZZ) {
      const fZ = aZ.c.length;
      return {
        strict: ZZ >= fZ,
        program: aZ.c[ZZ % fZ]
      }
    }

    function AZ(ZZ) {
      return Number(ZZ.strict) * aZ.c.length + aZ.c.indexOf(ZZ.program)
    }

    function WZ(ZZ) {
      return "" === ZZ ? [] : ZZ.split(" ")
    }

    function SZ(ZZ) {
      if (null === ZZ) return 0;
      if (ZZ === aZ.k) return vZ;
      if (ZZ === aZ.h) return uZ;
      throw new Error(`"${ZZ}" is not what bloxdSky calls`)
    }

    function LZ(ZZ) {
      const fZ = {
        variantFlags: new Uint16Array(sZ),
        hooks: new Uint8Array(sZ * GZ),
        moduleCodes: Array(sZ).fill(""),
        reads: Array(2 * sZ).fill("")
      };
      for (const QZ of ZZ) {
        const ZZ = AZ(QZ.key),
          aZ = (ZZ, fZ) => null === QZ.hooks.surface || QZ.reads.fragment.includes(ZZ) ? 0 : fZ;
        fZ.variantFlags[ZZ] = (QZ.sceneDepth ? pZ : 0) | (QZ.movesVertices ? yZ : 0) | (QZ.sunShadow ? rZ : 0) | (QZ.airShadow ? NZ : 0) | (QZ.discards ? gZ : 0) | aZ("localPosition", IZ) | aZ("enchantSpeed", CZ) | aZ("enchantTier", KZ) | SZ(QZ.sky) | (QZ.noise ? qZ : 0) | (QZ.stars ? zZ : 0) | (QZ.texel ? hZ : 0) | (QZ.skyCells ? oZ : 0), fZ.hooks[ZZ * GZ] = JZ(QZ.hooks.vertex), fZ.hooks[ZZ * GZ + 1] = JZ(QZ.hooks.surface), fZ.hooks[ZZ * GZ + 2] = JZ(QZ.hooks.light), fZ.moduleCodes[ZZ] = QZ.moduleCode, fZ.reads[2 * ZZ] = QZ.reads.vertex.join(" "), fZ.reads[2 * ZZ + 1] = QZ.reads.fragment.join(" ")
      }
      if (ZZ.some((ZZ => void 0 !== ZZ.retryModuleCode))) {
        const QZ = Array(sZ).fill("");
        for (const fZ of ZZ) QZ[AZ(fZ.key)] = fZ.retryModuleCode ?? "";
        fZ.moduleCodes.push(...QZ)
      }
      return fZ
    }

    function eZ(ZZ) {
      const {
        hooks: fZ,
        moduleCodes: QZ,
        reads: IZ
      } = ZZ;
      return Array.from(ZZ.variantFlags, ((ZZ, CZ) => {
        const KZ = CZ * GZ,
          nZ = QZ[sZ + CZ];
        return {
          key: bZ(CZ),
          hooks: {
            vertex: cZ(fZ[KZ]),
            surface: cZ(fZ[KZ + 1]),
            light: cZ(fZ[KZ + 2])
          },
          moduleCode: QZ[CZ],
          sceneDepth: 0 !== (ZZ & pZ),
          sunShadow: 0 !== (ZZ & rZ),
          airShadow: 0 !== (ZZ & NZ),
          movesVertices: 0 !== (ZZ & yZ),
          discards: 0 !== (ZZ & gZ),
          sky: 0 !== (ZZ & vZ) ? aZ.k : 0 !== (ZZ & uZ) ? aZ.h : null,
          noise: 0 !== (ZZ & qZ),
          stars: 0 !== (ZZ & zZ),
          texel: 0 !== (ZZ & hZ),
          skyCells: 0 !== (ZZ & oZ),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(QZ[CZ]),
          reads: {
            vertex: WZ(IZ[2 * CZ]),
            fragment: WZ(IZ[2 * CZ + 1])
          },
          ...nZ ? {
            retryModuleCode: nZ
          } : {}
        }
      }))
    }
  },
  42480: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      C: () => pZ,
      G: () => oZ,
      J: () => qZ,
      K: () => zZ,
      O: () => hZ,
      c: () => sZ,
      d: () => aZ,
      e: () => uZ,
      h: () => KZ,
      k: () => nZ,
      l: () => gZ,
      n: () => IZ,
      q: () => GZ,
      s: () => NZ,
      w: () => yZ,
      z: () => rZ
    });
    const aZ = 3,
      sZ = 0,
      GZ = 1,
      pZ = 2,
      yZ = {
        uniform: 3,
        RK: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      rZ = 10,
      NZ = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      gZ = {
        texture: 14,
        sampler: 15
      },
      IZ = 256,
      CZ = "BloxdPackInputs",
      KZ = "bloxdPackInputs",
      vZ = [{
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
      uZ = 80;

    function qZ() {
      const ZZ = vZ.map((ZZ => {
          let {
            name: fZ,
            type: QZ
          } = ZZ;
          return `    ${fZ}: ${QZ},\n`
        })).join(""),
        fZ = `@group(${aZ})`,
        QZ = gZ;
      return `struct ${CZ} {\n${ZZ}}\n${fZ} @binding(${sZ}) var<uniform> ${KZ}: ${CZ};\n${fZ} @binding(${QZ.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${fZ} @binding(${QZ.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function zZ() {
      const ZZ = new Uint8Array(IZ * IZ * 4);
      for (let fZ = 0; fZ < ZZ.length; fZ++) {
        let QZ = fZ ^ fZ >>> 16;
        QZ = Math.imul(QZ, 2146121005), QZ ^= QZ >>> 15, QZ = Math.imul(QZ, 2221713035), ZZ[fZ] = (QZ ^ QZ >>> 16) >>> 24
      }
      return ZZ
    }

    function hZ(ZZ, fZ) {
      const QZ = new DataView(ZZ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, uZ),
        [aZ, sZ, GZ, pZ, yZ, rZ] = vZ;
      QZ.setFloat32(aZ.offset, fZ.seconds, !0), QZ.setUint32(sZ.offset, fZ.lit ? 1 : 0, !0);
      for (let NZ = 0; NZ < 3; NZ++) QZ.setInt32(GZ.offset + 4 * NZ, fZ.renderOffset[NZ], !0), QZ.setFloat32(pZ.offset + 4 * NZ, fZ.sunDirection[NZ], !0), QZ.setFloat32(yZ.offset + 4 * NZ, fZ.eyePosition[NZ], !0), QZ.setFloat32(rZ.offset + 4 * NZ, fZ.shadowDirection[NZ], !0)
    }

    function oZ(ZZ) {
      const fZ = new Uint32Array(Math.max(1, ZZ.length));
      return ZZ.forEach(((ZZ, QZ) => {
        let {
          id: aZ,
          rotation: sZ
        } = ZZ;
        fZ[QZ] = 65535 & aZ | (3 & sZ) << 16
      })), fZ
    }
    const nZ = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  42540: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ,
      c: () => GZ,
      g: () => rZ,
      k: () => pZ,
      m: () => sZ
    });
    const aZ = /^alloc_failed (\d+) bytes$/;

    function sZ(ZZ, fZ) {
      return GZ(ZZ, fZ) ? `trap=alloc_failed ${fZ} bytes` : `trap=${ZZ}`
    }

    function GZ(ZZ, fZ) {
      return "unreachable" === ZZ && fZ > 0
    }

    function pZ(ZZ, fZ, QZ) {
      const aZ = function(ZZ) {
        return ZZ instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ZZ.message) ? "unreachable" : /out of bounds/i.test(ZZ.message) ? "out_of_bounds" : "runtime_error" : (ZZ instanceof RangeError || ZZ instanceof Error && "InternalError" === ZZ.name) && /call stack|recursion/i.test(ZZ.message) ? "stack_overflow" : "js_error"
      }(ZZ);
      if ("unreachable" !== aZ) return {
        kind: aZ,
        panic: null,
        refusedBytes: 0
      };
      const sZ = fZ(),
        GZ = QZ();
      return {
        kind: aZ,
        panic: GZ > 0 ? null : sZ,
        refusedBytes: GZ
      }
    }
    const yZ = 300;

    function rZ(ZZ) {
      return ZZ.replace(/\s*\n\s*/g, " / ").slice(0, yZ)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);