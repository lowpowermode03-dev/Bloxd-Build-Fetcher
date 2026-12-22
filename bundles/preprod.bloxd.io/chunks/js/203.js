export const id = 203;
export const ids = [203];
export const modules = {
  13099: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck,
      f: () => Jk,
      h: () => xk,
      l: () => Zk,
      p: () => jk,
      r: () => nk,
      t: () => Mk
    });
    var Qk = Gk(906),
      hk = Gk(7066);

    function ck(kk) {
      return xk(kk) === Qk.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function xk(kk) {
      return "object" === typeof kk && null !== kk ? kk.code : void 0
    }
    const Hk = new Set([Qk.c.failedConnectionArgs.code, Qk.c.failedConnectionArgs2.code, Qk.c.failedConnectionArgs4.code, Qk.c.failedConnectionArgs5.code]);

    function Jk(kk) {
      return "refused" === (null === kk || void 0 === kk ? void 0 : kk.at) && Hk.has(kk.code)
    }
    let dk = 0;

    function Zk() {
      return dk++, 1 === dk ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function jk(kk) {
      var mk;
      return null !== (mk = Object.keys(hk.b).find((mk => hk.b[mk] === kk))) && void 0 !== mk ? mk : null
    }

    function Mk(kk) {
      return "notWhitelisted" === kk ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const nk = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  41737: (kk, mk, Gk) => {
    function Qk(kk) {
      return String(kk).replace(/\d/g, (kk => String.fromCharCode(97 + Number(kk))))
    }
    Gk.d(mk, {
      c: () => Qk
    })
  },
  41778: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      g: () => xk
    });
    var Qk = Gk(41773);
    const hk = ["boot", "core_ready", "joined"];
    class ck {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = kk, this.frames = mk, this.onOver = Gk, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = kk, this.step = Gk, this.stepAtMs = kk, mk || this.show(kk), !0)
      }
      reach(kk, mk) {
        !this.open || hk.indexOf(kk) <= hk.indexOf(this.step) || (this.step = kk, this.stepAtMs = mk, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(mk - this.visibleFromMs, 0), this.visibleFromMs = mk, this.gap.restart(mk)))
      }
      pageShown(kk) {
        this.open && null === this.visibleFromMs && this.show(kk)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(kk, mk) {
        var Gk, Qk, hk, ck;
        const xk = this.startMs;
        if (null === xk || this.over) return null;
        const Hk = null === this.visibleFromMs ? 0 : Math.max(mk - this.visibleFromMs, 0);
        if (this.visibleMs + Hk < 2e3) return "hidden" !== kk ? this.done() : null !== this.visibleFromMs && (this.hide(mk), this.hides++), null;
        const Jk = null === this.visibleFromMs ? null : this.gap.seen(mk),
          dk = {
            end: kk,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + Hk,
            visibleMs: this.visibleMs + Hk,
            waitedMs: Math.max(mk - xk, 0),
            stepWaitedMs: Math.max(mk - this.stepAtMs, 0),
            hides: this.hides,
            page: null === Jk ? "" : this.gap.words(!1, mk),
            seenMs: null !== (Gk = null === Jk || void 0 === Jk ? void 0 : Jk.spanMs) && void 0 !== Gk ? Gk : 0,
            rafs: null !== (Qk = null === Jk || void 0 === Jk ? void 0 : Jk.rafs) && void 0 !== Qk ? Qk : 0,
            timers: null !== (hk = null === Jk || void 0 === Jk ? void 0 : Jk.timers) && void 0 !== hk ? hk : 0,
            timerGapMs: null !== (ck = null === Jk || void 0 === Jk ? void 0 : Jk.longestGapMs) && void 0 !== ck ? ck : 0
          };
        return this.done(), dk
      }
      show(kk) {
        this.visibleFromMs = kk, this.gap.restart(kk), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(kk) {
        if (null === this.visibleFromMs) return;
        const mk = Math.max(kk - this.visibleFromMs, 0);
        this.visibleMs += mk, this.stepVisibleMs += mk, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function xk(kk, mk) {
      const Gk = [
        ["", `boot unshown, ${kk.step}, ended ${kk.end}`], ...mk.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...mk.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === mk.videoAd ? [] : [
          [", ", `ad:${mk.videoAd}`]
        ],
        [", ", `step visible ${(0,Qk.n)(kk.stepVisibleMs)}`],
        [", ", `visible ${(0,Qk.n)(kk.visibleMs)}`], ...kk.page.split(" ").filter((kk => "" !== kk)).map(((kk, mk) => [0 === mk ? ", " : " ", kk])), [", ", `waited ${(0,Qk.n)(kk.waitedMs)}`], ...kk.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, Qk.h)(Gk)
    }
  },
  41806: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => xk,
      h: () => dk,
      k: () => Hk,
      n: () => ck
    });
    var Qk = Gk(906),
      hk = Gk(3415);

    function ck(kk) {
      const mk = kk.endsWith(Qk.m);
      return {
        text: (mk ? kk.slice(0, -Qk.m.length) : kk) || null,
        dropsCache: mk
      }
    }
    const xk = "Either your internet isn't working or this is a bug.";

    function Hk(kk, mk) {
      const Gk = dk(kk);
      return null !== Gk.name && "" === Qk.c[Gk.name].text && null !== mk ? mk : Gk.reason
    }
    const Jk = "You were removed from the game.";

    function dk(kk) {
      var mk;
      let Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const ck = null !== (mk = Object.keys(Qk.c).find((mk => Qk.c[mk].code === kk))) && void 0 !== mk ? mk : null;
      if (null === ck) return {
        code: kk,
        name: ck,
        reason: null !== Gk && void 0 !== Gk ? Gk : `${xk}\nCode: ${kk}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Hk,
        canReconnect: dk = !1
      } = Qk.c[ck], Zk = kk === Qk.c.outdatedVersion.code || kk === Qk.c.loadRecaptchaError.code;
      return {
        code: kk,
        name: ck,
        reason: "" !== Hk ? Hk : null !== Gk && void 0 !== Gk ? Gk : kk === Qk.c.gameOrPluginKick.code ? Jk : `Code: ${kk}`,
        canReconnect: dk,
        automaticallyReconnect: (0, hk.u)(kk),
        requiresRefresh: Zk
      }
    }
  },
  41746: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk,
      g: () => Zk,
      h: () => xk,
      l: () => hk,
      o: () => Hk,
      r: () => dk
    });
    class Qk extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function hk(kk) {
      return kk instanceof RangeError && /call stack/i.test(kk.message) || kk instanceof Error && "InternalError" === kk.name && /recursion/i.test(kk.message)
    }
    const ck = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function xk(kk) {
      var mk;
      return kk instanceof WebAssembly.RuntimeError || kk instanceof Qk || hk(kk) && ck.test(null !== (mk = kk.stack) && void 0 !== mk ? mk : "")
    }

    function Hk(kk, mk) {
      if (xk(kk)) throw kk;
      console.error(mk, kk)
    }

    function Jk(kk, mk, Gk, hk, ck) {
      if (mk % hk !== 0 || mk + Gk > kk.byteLength) throw new Qk(`${ck}: ${Gk} bytes at ${mk}, ${hk}-aligned, outside ${kk.byteLength} bytes of memory`)
    }

    function dk(kk, mk, Gk, Qk, hk) {
      return 0 === Gk ? null : (Jk(mk, Gk, Qk * kk.BYTES_PER_ELEMENT, kk.BYTES_PER_ELEMENT, hk), new kk(mk, Gk, Qk))
    }

    function Zk(kk, mk, Gk, Qk, hk) {
      return 0 === mk ? null : (Jk(kk, mk, Gk, Qk, hk), new DataView(kk, mk, Gk))
    }
  },
  41868: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk
    });
    const Qk = {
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
  41712: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ek,
      g: () => Xk,
      j: () => Mk,
      m: () => jk
    });
    const Qk = 2e3,
      hk = "unavailable";
    let ck = () => Promise.resolve().then((() => Gk(2355))),
      xk = null,
      Hk = null,
      Jk = dk();

    function dk() {
      let kk = () => {};
      return {
        promise: new Promise((mk => {
          kk = () => {
            mk(null)
          }
        })),
        resolve: kk
      }
    }

    function Zk() {
      if (null === xk) {
        const kk = ck();
        xk = kk, kk.then((mk => {
          xk === kk && (Hk = mk)
        }), (() => {
          xk === kk && (xk = null)
        }))
      }
      return xk
    }

    function jk() {
      Zk().catch((() => {}))
    }

    function Mk() {
      Jk.resolve()
    }

    function nk(kk, mk, Gk, Qk) {
      if (null === kk) return {
        errorKind: mk,
        fingerprint: hk,
        dedupe: `${mk}|${Qk}`
      };
      const {
        fingerprint: ck
      } = kk.clientErrorKey(mk, Gk, Qk);
      return {
        errorKind: mk,
        fingerprint: ck,
        dedupe: ck
      }
    }

    function ek(kk, mk, Gk, Qk) {
      return null === Hk ? Qk ? (jk(), nk(null, kk, mk, Gk)) : null : nk(Hk, kk, mk, Gk)
    }
    async function Xk(kk, mk, Gk) {
      let hk;
      const ck = new Promise((kk => {
        hk = setTimeout((() => {
          kk(null)
        }), Qk)
      }));
      try {
        return nk(await Promise.race([Zk(), ck, Jk.promise]), kk, mk, Gk)
      } catch {
        return nk(null, kk, mk, Gk)
      } finally {
        clearTimeout(hk)
      }
    }
  },
  41708: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      BUILT_IN_ANIMATIONS_SITE: () => Qm,
      CAMERA_DIRECTOR_SITE: () => dm,
      CORE_ERRORS_SITE: () => zk,
      EVENT_OVERFLOW_SITE: () => Gm,
      FIRST_VIEW_SITE: () => xm,
      GraphicsLostError: () => nG,
      HIDDEN_KILL_RETRY_WORDS: () => ZQ,
      HIDDEN_RESTORE_FALLBACK_WORDS: () => dQ,
      JOIN_SITE: () => yk,
      LEAVE_SITE: () => Fk,
      MAIN_THREAD_SITE: () => Hm,
      MODEL_FEED_SITE: () => fk,
      MODEL_POOL_SITE: () => rk,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => nm,
      NON_FATAL_REPORTS_PER_SESSION: () => Em,
      PIXEL_N_CHANGE_MEASUREMENT: () => sG,
      PREVIEW_ANIMATIONS_SITE: () => mm,
      QUALITY_STEPS_SITE: () => Zm,
      RENDER_RELOAD_SITE: () => km,
      REQUEST_DEVICE_SITE: () => Jm,
      TEXTURE_NAMES_SITE: () => sk,
      TEXTURE_PACK_FEED_SITE: () => hm,
      TEXTURE_PACK_SWAP_SITE: () => cm,
      TurnstilePageError: () => LG,
      WASM_LOAD_SITE: () => Ak,
      countRenderLost: () => eQ,
      crashError: () => Bm,
      crashReportsSettled: () => sm,
      deviceLossFields: () => xG,
      deviceLossWords: () => JQ,
      flushCrashReports: () => fm,
      joinFailureCode: () => iG,
      loadRecoveryCode: () => lG,
      lokiTransport: () => Um,
      modelFailureCode: () => aG,
      readTrap: () => dG,
      renderLoss: () => nQ,
      renderReloadMessage: () => jQ,
      reportBootUnshown: () => fG,
      reportCameraDirectorFault: () => QQ,
      reportCoreErrors: () => GG,
      reportCrash: () => Nm,
      reportDataLoadFailure: () => qQ,
      reportDisconnect: () => uG,
      reportDroppedRequiredLimits: () => qG,
      reportEventOverflow: () => tG,
      reportFirstViewNoTerrain: () => yG,
      reportFirstViewUnshown: () => FG,
      reportGlOpenReload: () => CG,
      reportLightFault: () => WG,
      reportLoadRecovery: () => pG,
      reportLoadReload: () => RG,
      reportMainStall: () => rG,
      reportMemoryShed: () => zG,
      reportModelFailure: () => wG,
      reportModelPoolFailure: () => EG,
      reportModelsModuleRetry: () => YG,
      reportNoBackendRetry: () => UG,
      reportPageJoinFailure: () => TG,
      reportPixelNChange: () => kQ,
      reportReconnectGaveUp: () => DG,
      reportRenderRecovery: () => Am,
      reportRenderReload: () => gQ,
      reportReplayFault: () => GQ,
      reportStaleBuildReload: () => oQ,
      reportStoppedCore: () => jG,
      reportTerrainTextureFailure: () => lQ,
      reportTexturePackFeedLoadFailure: () => KG,
      reportTexturePackKeptOut: () => bG,
      reportUnstreamedCoreLoad: () => PG,
      reportUnusedSeat: () => SG,
      reportWorkerLost: () => BG,
      reportWorkerStartTimeout: () => mQ,
      reportWorldgenGaveUp: () => VG,
      reportWorldgenLoadFailure: () => OG,
      reportWorldgenWorkerLost: () => NG,
      resetCrashReports: () => kG,
      setCrashAdPreload: () => im,
      setCrashBackend: () => Lm,
      setCrashCoreRecycles: () => Im,
      setCrashScreen: () => Cm,
      setCrashTransport: () => pm,
      showCrash: () => ZG,
      showJoinFailure: () => IG,
      showUnsupported: () => eG,
      unknownSkyWords: () => mG,
      unsupportedCrashScreen: () => XG,
      warmCrashCounts: () => Vm
    });
    var Qk = Gk(757),
      hk = Gk(128),
      ck = Gk(898),
      xk = Gk(1724),
      Hk = Gk(1553),
      Jk = Gk(1561),
      dk = Gk(2381),
      Zk = Gk(948),
      jk = Gk(6907),
      Mk = Gk(2372),
      nk = Gk(6660),
      ek = Gk(41712),
      Xk = Gk(7786),
      Uk = Gk(41721),
      gk = Gk(41737),
      lk = Gk(3415);
    var pk = Gk(6835),
      qk = Gk(822),
      Ck = Gk(799),
      Rk = Gk(3424),
      Pk = Gk(9605),
      Lk = Gk(1104),
      ik = Gk(41740),
      Ik = Gk(41773),
      Tk = Gk(41778),
      vk = Gk(41787),
      Sk = Gk(41796),
      uk = Gk(41802),
      Dk = Gk(41696),
      ak = Gk(3358),
      wk = Gk(3363),
      Ek = Gk(41834),
      Yk = Gk(41775),
      Ok = Gk(41863),
      Kk = Gk(41876),
      bk = Gk(6243),
      tk = Gk(41883),
      Bk = Gk(41639),
      Nk = Gk(41421),
      Wk = Gk(41889);
    const Vk = "[bloxd-wasm-client]",
      zk = "coreErrors",
      Ak = "wasmLoad",
      yk = "join",
      Fk = "leave",
      fk = "modelFeed",
      rk = "modelWorkerPool",
      sk = "textureNames",
      km = "renderReload",
      mm = "previewAnimations",
      Gm = "eventOverflow",
      Qm = "builtInAnimations",
      hm = "texturePackFeed",
      cm = "texturePackSwap",
      xm = "firstView",
      Hm = "mainThread",
      Jm = "requestDevice",
      dm = "cameraDirector",
      Zm = "qualitySteps",
      jm = 300,
      Mm = 64,
      nm = 8;
    let em = 0;
    const Xm = new Set,
      Um = (kk, mk) => {
        const Gk = Tm[kk.kind],
          Qk = {
            backend: om,
            adPreload: Rm,
            coreRecycles: Pm
          };
        if (null === Gk) return void gm(kk, mk, Qk, null);
        const hk = (0, ek.d)(Gk, kk.message, kk.code, kk.fatal);
        null === hk ? Fm("Loki", (async () => {
          gm(kk, mk, Qk, await (0, ek.g)(Gk, kk.message, kk.code))
        })) : gm(kk, mk, Qk, hk)
      };

    function gm(kk, mk, Gk, Qk) {
      let {
        backend: hk,
        adPreload: ck,
        coreRecycles: xk
      } = Gk;
      const {
        kind: Hk,
        code: dk,
        site: Zk,
        fatal: jk,
        details: nk
      } = kk;
      if (!jk)
        if (null === Qk || (0, Mk.c)(Qk.errorKind) || Xm.has(Qk.dedupe)) {
          if (em >= nm) return;
          em++
        } else Xm.add(Qk.dedupe);
      const ek = {
        ...nk,
        kind: Hk,
        code: dk,
        site: Zk,
        fatal: String(jk),
        backend: hk
      };
      ck && (ek.adPreload = "true"), xk > 0 && (ek.coreRecycles = String(xk)), null !== Qk && (ek.errorKind = Qk.errorKind, ek.fingerprint = Qk.fingerprint), mk instanceof Error && "string" === typeof mk.stack && (ek.causeStack = mk.stack.slice(0, 2e3)), (0, Jk.nC)(Bm(kk, mk), ek)
    }
    let lm = Um;

    function pm(kk) {
      const mk = lm;
      return lm = kk, mk
    }
    let qm = () => {};

    function Cm(kk) {
      const mk = qm;
      return qm = kk, mk
    }
    let om = "unpicked",
      Rm = !1,
      Pm = 0;

    function Lm(kk) {
      om = kk
    }

    function im(kk) {
      Rm = kk
    }

    function Im(kk) {
      Pm = kk
    }
    const Tm = {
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
      Sm = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      um = new Set(["unstreamedLoad"]),
      Dm = new Set(["linkCensus", "linksReadAfterView", "pixelNChange"]);

    function am(kk) {
      return Dm.has(kk) || um.has(kk)
    }
    let wm = !1;
    const Em = 20,
      Ym = new Map;
    let Om = 0,
      Km = 0;
    const bm = new Set,
      tm = new Set;

    function Bm(kk, mk) {
      const Gk = Object.assign(new Error(`${kk.code}: ${kk.message}`), {
        name: "WasmClientCrash",
        cause: null !== mk && void 0 !== mk ? mk : void 0
      });
      return mk instanceof Error && mk.stack && (Gk.stack = mk.stack), Gk
    }

    function Nm(kk) {
      var mk, Qk;
      const {
        kind: hk,
        code: ck,
        site: xk,
        fatal: Hk,
        message: Jk,
        error: Zk
      } = kk, jk = !1 !== kk.toTransport && !um.has(hk), Mk = !Hk && jk && !Dm.has(hk), nk = {
        kind: hk,
        code: ck,
        site: xk,
        fatal: Hk,
        message: Jk,
        details: null !== (mk = kk.details) && void 0 !== mk ? mk : {}
      };
      void 0 !== kk.countContext && (nk.countContext = kk.countContext);
      const ek = `${ck}@${xk}${void 0===kk.instance?"":`#${kk.instance}`}${Hk?"!":""}`,
        Xk = (null !== (Qk = Ym.get(ek)) && void 0 !== Qk ? Qk : 0) + 1;
      if (Ym.set(ek, Xk), 1 === Xk && (am(hk) || ym((() => {
          const mk = kk.countAs;
          void 0 === mk || bm.has(mk.errorKind) ? (0, dk.k)(hk, ck, Jk) : (0, dk.h)(mk.errorKind, mk.code, `${mk.error.name}: ${mk.error.message}`)
        }))), void 0 !== kk.countAs && 1 === Xk && zm(kk.countAs), Xk > 1 ? 0 === (Xk & Xk - 1) && ym((() => {
          console.warn(`${Vk} ${ck} at ${xk} reported ${Xk} times`)
        })) : Mk && Om >= Em ? ym((() => {
          console.warn(`${Vk} ${hk} ${ck} at ${xk}: ${Jk} (not sent: the session's ${Em} went)`, nk.details, null !== Zk && void 0 !== Zk ? Zk : "")
        })) : (Mk && Om++, function(kk, mk, Qk, hk) {
          var ck, xk;
          const {
            kind: Hk,
            code: Jk,
            site: Zk,
            fatal: jk,
            message: Mk,
            details: nk
          } = kk;
          ym((() => {
            (jk ? console.error : console.warn)(`${Vk} ${Hk} ${Jk} at ${Zk}: ${Mk}`, nk, null !== mk && void 0 !== mk ? mk : "")
          }));
          const ek = Sm[Hk],
            Xk = null !== (ck = null !== (xk = Tm[Hk]) && void 0 !== xk ? xk : ek) && void 0 !== ck ? ck : null;
          hk || null === Xk || Wm((async () => {
            const {
              reportCappedWasmFailure: mk,
              reportUncappedWasmFailure: Qk,
              reportWasmFailure: hk
            } = await Gk.e(301).then((() => Gk(41403))), ck = Dm.has(Hk) ? Qk : void 0 === ek ? hk : mk, xk = function(kk) {
              let {
                kind: mk,
                site: Gk,
                fatal: Qk,
                details: hk,
                countContext: ck
              } = kk;
              if ("crash" !== mk) return ck;
              return {
                ...hk,
                site: Gk,
                fatal: String(Qk)
              }
            }(kk), Zk = () => {
              void 0 === xk ? ck(Xk, Mk, Jk) : ck(Xk, Mk, Jk, xk)
            };
            am(Hk) ? (0, dk.b)(Zk) : Zk()
          }));
          Qk && ym((() => {
            lm(kk, mk)
          }))
        }(nk, Zk, jk, void 0 !== kk.countAs)), Hk) {
        var Uk;
        const mk = null !== (Uk = kk.screen) && void 0 !== Uk ? Uk : {
          text: (0, Kk.f)(nk, !0),
          reload: !0,
          stillBlocked: null
        };
        ym((() => {
          qm(mk)
        }))
      }
      return nk
    }

    function Wm(kk) {
      Fm("counts", (async () => {
        const {
          peekVisitSessionId: mk
        } = await Promise.resolve().then((() => Gk(1164)));
        null !== mk() && (await kk(), wm = !0)
      }))
    }

    function Vm() {
      Promise.all([Promise.resolve().then((() => Gk(1164))), Gk.e(301).then((() => Gk(41403)))]).catch((kk => {
        console.warn(`${Vk} the counts' modules didn't load ahead`, kk)
      }))
    }

    function zm(kk) {
      bm.has(kk.errorKind) || (bm.add(kk.errorKind), Wm((async () => {
        const {
          reportClientError: mk
        } = await Promise.resolve().then((() => Gk(2349)));
        mk(kk.errorKind, kk.error, kk.code, !0, void 0, kk.fields)
      })))
    }

    function Am(kk, mk) {
      Fm("render_lost", (async () => {
        const [{
          reportClientError: Qk
        }, {
          CAPPED_COUNTS_VISIT_CAP: hk
        }] = await Promise.all([Promise.resolve().then((() => Gk(2349))), Gk.e(301).then((() => Gk(41403)))]);
        Qk("render_lost", mk, kk, !0, hk)
      }))
    }

    function ym(kk) {
      try {
        kk()
      } catch (mk) {
        try {
          console.warn(`${Vk} could not send a report`, mk)
        } catch {}
      }
    }

    function Fm(kk, mk) {
      try {
        const Gk = mk().catch((mk => {
          console.warn(`${Vk} could not send the report to ${kk}`, mk)
        })).finally((() => {
          tm.delete(Gk)
        }));
        tm.add(Gk)
      } catch (Gk) {
        console.warn(`${Vk} could not send the report to ${kk}`, Gk)
      }
    }
    async function fm(kk) {
      let mk;
      (0, ek.j)();
      const Gk = new Promise((Gk => {
        mk = setTimeout(Gk, kk)
      }));
      await Promise.race([rm(), Gk]), clearTimeout(mk)
    }
    async function rm() {
      if (await Promise.allSettled([...tm]), wm) try {
        const {
          flushClientAnalyticsEvents: kk
        } = await Promise.resolve().then((() => Gk(1953)));
        await kk()
      } catch (kk) {
        console.warn(`${Vk} could not send the counts`, kk)
      }
    }
    async function sm() {
      for (; tm.size > 0;) await Promise.allSettled([...tm])
    }

    function kG() {
      Ym.clear(), Om = 0, wm = !1, em = 0, Xm.clear(), Km = 0, bm.clear(), (0, Uk.P)()
    }

    function mG(kk) {
      const mk = "object" === typeof kk && null !== kk ? kk.type : kk;
      return "string" !== typeof mk ? "sky not named" : `sky ${JSON.stringify(Array.from(mk).slice(0,Mm).join(""))}`
    }

    function GG(kk, mk, Gk, Qk, hk, ck) {
      Km += mk;
      for (const {
          code: Zk,
          detail: Mk
        }
        of kk) {
        var xk, Jk, dk;
        const kk = (0, Xk.pe)(Zk),
          mk = (0, Uk.u)(Zk, Mk),
          nk = mk || (0, Uk.p)(Zk, Mk),
          ek = (0, Uk.A)(Zk, Mk),
          lk = mk ? "CORE-RenderPreviewLinkPending" : nk ? "CORE-RenderLinkPending" : null !== ek ? (0, Uk.z)(ek) : `CORE-${kk}`,
          pk = (0, Uk.k)(Zk, Mk),
          qk = null === Qk || void 0 === Qk ? void 0 : Qk(Zk, Mk),
          Rk = void 0 !== (null === pk || void 0 === pk ? void 0 : pk.gpuDetails),
          Pk = Rk ? null === (xk = (0, Ck.D)()) || void 0 === xk ? void 0 : xk.renderer : void 0,
          Lk = Rk ? ` ${(0,Uk.H)()}` : "",
          ik = Array.from([Pk && `gpu ${(0,gk.c)(Pk)}`, qk].filter(Boolean).join("; ")).slice(0, jm).join(""),
          Ik = `core error ${kk}${null!==(Jk=null===pk||void 0===pk?void 0:pk.words)&&void 0!==Jk?Jk:""}${Lk}${ik?`: ${ik}`:""}`,
          Tk = Zk === Xk.ab.RenderDeviceLost ? ck : void 0,
          vk = {
            errorCode: String(Zk),
            detail: String(Mk),
            droppedBefore: String(Km),
            wasmBuild: Gk.wasm,
            clientVersion: Gk.client,
            ...null === pk || void 0 === pk ? void 0 : pk.gpuDetails,
            ...xG(Zk, Mk),
            ...Tk
          };
        if ((0, Uk.y)(Zk, Mk) && (0, jk.d)(), (0, Uk.x)(Zk, Mk)) {
          const kk = (0, Uk.W)(Zk, Mk, Uk.d);
          null !== kk && (0, jk.b)(kk);
          const mk = (0, Uk.W)(Zk, Mk, Uk.g);
          null !== mk && (0, jk.c)(mk), ym((() => {
            console.info(`${Vk} coreError ${lk}: ${Ik} (not sent: a session's underwater twins note, no failure)`, vk);
            const kk = (0, Uk.Y)(Zk, Mk);
            null !== kk && (0, Hk.I)({
              path: kk,
              atMs: performance.now()
            })
          }))
        } else null !== pk && (0, Uk.M)(pk) ? ym((() => {
          console.warn(`${Vk} coreError ${lk}: ${Ik} (not sent: the session's render warnings of its kind went)`, vk)
        })) : cG(Zk) ? ym((() => {
          console.warn(`${Vk} coreError ${lk}: ${Ik} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, vk)
        })) : Nm({
          kind: nk || "recovered" === ek ? "recovered" : JG(Zk, Mk),
          code: lk,
          site: zk,
          fatal: !1,
          message: Ik,
          details: vk,
          instance: null !== (dk = null === pk || void 0 === pk ? void 0 : pk.instance) && void 0 !== dk ? dk : HG(Zk, Mk, hk),
          countContext: null !== pk && void 0 !== pk && pk.countContext ? QG(pk.countContext, qk) : Tk && hG({
            ...Tk
          })
        })
      }
    }

    function QG(kk, mk) {
      const Gk = {
          ...kk
        },
        Qk = "link_read" === kk.twinsCall ? (0, Uk.T)(mk) : null;
      return null !== Qk && (Gk.twinsProgram = Qk), hG(Gk)
    }

    function hG(kk) {
      const mk = (0, Zk.g)();
      return null !== mk && (kk.gpuFamily = mk), kk
    }

    function cG(kk) {
      if (kk !== Xk.ab.AudioUnknownSound && kk !== Xk.ab.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: mk,
        lobbyName: Gk
      } = (0, xk.c)();
      return null !== mk && (!!(0, Qk.j)(mk) || kk === Xk.ab.AudioUnknownSound && (0, hk.f)(mk, Gk))
    }

    function xG(kk, mk) {
      if (kk !== Xk.ab.RenderDeviceLost) return;
      const Gk = mk >>> Xk.gb.LINKS_IN_FLIGHT_SHIFT & Xk.gb.LINKS_IN_FLIGHT_MAX,
        Qk = mk >>> Xk.gb.OLDEST_LINK_SHIFT & Xk.gb.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(Gk),
        oldestLinkMs: String(Qk * Xk.gb.OLDEST_LINK_UNIT_MS)
      }
    }

    function HG(kk, mk, Gk) {
      if (kk === Xk.ab.RenderDeviceLost) return null !== Gk && void 0 !== Gk ? Gk : 0 !== (mk & Xk.gb.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function JG(kk, mk) {
      return kk === Xk.ab.JobsHeapGaveUp ? "meshHeap" : (0, Uk.t)(kk, mk) ? "linksReadAfterView" : (0, Uk.o)(kk, mk) ? "linkCensus" : "coreError"
    }

    function dG(kk) {
      return (0, tk.h)(kk instanceof Bk.d ? kk.trap : kk, ak.x, ak.bb)
    }

    function ZG(kk, mk, Gk) {
      return MG(kk, mk, Gk, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function jG(kk, mk, Gk) {
      return MG(kk, mk, Gk, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function MG(kk, mk, Gk, Qk, hk) {
      let {
        memoryDetails: ck = {},
        memoryStep: xk
      } = Qk;
      const {
        code: Hk,
        details: Jk,
        message: dk
      } = (0, ik.N)(kk, mk), Zk = [];
      Object.assign(Jk, (0, Nk.c)(kk.error)), null !== Gk && (Jk.trapKind = Gk.kind, null !== Gk.panic && (Jk.panic = (0, tk.f)(Gk.panic)), Gk.refusedBytes > 0 && (Jk.refusedAllocation = String(Gk.refusedBytes)), Zk.push((0, tk.i)(Gk.kind, Gk.refusedBytes))), void 0 !== xk && Zk.push(`memory=${xk}`);
      const jk = kk.error instanceof nG;
      return Nm({
        kind: "crash",
        code: Hk,
        site: kk.site,
        fatal: hk,
        message: [...Zk, dk].join("; "),
        details: {
          ...Jk,
          ...ck,
          ...void 0 === xk ? {} : {
            memoryStep: xk
          }
        },
        error: kk.error,
        screen: jk ? XG("graphicsLost") : void 0 !== xk ? XG("memory") : void 0
      })
    }
    class nG extends Error {}

    function eG(kk, mk, Gk) {
      return Nm({
        kind: "unsupported",
        code: mk,
        site: Ak,
        fatal: !0,
        message: Gk,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: kk,
          status: mk
        },
        screen: XG(kk)
      })
    }

    function XG(kk) {
      const mk = (0, ck.w)(qk.siteUsed),
        Gk = (0, Kk.q)(kk, mk),
        Qk = "noContext" === kk || "graphicsLost" === kk ? (0, Kk.k)(kk, mk) : null;
      return {
        text: Gk,
        reload: "general:tryAgain" === Gk.confirm,
        stillBlocked: Qk
      }
    }

    function UG(kk, mk, Gk) {
      return Nm({
        kind: "recovered",
        code: "reprobed" === kk ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: Ak,
        fatal: !1,
        message: Gk,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: mk,
          step: kk
        }
      })
    }
    const gG = 9;

    function lG(kk) {
      const mk = "recovered" === kk.outcome ? "recovered" : "gave_up",
        Gk = "load" === kk.step ? `wasm_load_${mk}${kk.oom?"_oom":""}` : `no_context_${mk}`;
      return "recovered" === kk.outcome ? `${Gk}_t${Math.min(kk.tries,gG)}` : "load" === kk.step ? `${Gk}_${kk.stage}` : Gk
    }

    function pG(kk) {
      const {
        step: mk,
        outcome: Gk,
        tries: Qk,
        detail: hk,
        details: ck = {}
      } = kk, xk = "load" === kk.step ? {
        stage: kk.stage,
        ...kk.oom ? {
          oom: "true"
        } : {}
      } : {};
      return Nm({
        kind: "recovered",
        code: lG(kk),
        site: Ak,
        fatal: !1,
        message: hk,
        details: {
          ...ck,
          step: mk,
          outcome: Gk,
          tries: String(Qk),
          ...xk
        }
      })
    }

    function qG(kk) {
      return Nm({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: Jm,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: kk.join(",")
        }
      })
    }

    function CG(kk) {
      return Nm({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: Ak,
        fatal: !1,
        message: kk
      })
    }
    const oG = "reload=wasm";

    function RG(kk, mk, Gk) {
      return Nm({
        kind: "unsupported",
        code: mk,
        site: Ak,
        fatal: !1,
        message: [oG, Gk].join("; "),
        details: {
          cause: kk,
          status: mk,
          fallback: "wasmReload"
        }
      })
    }

    function PG() {
      const {
        code: kk,
        message: mk
      } = bk.e;
      return Nm({
        kind: "unstreamedLoad",
        code: kk,
        site: Ak,
        fatal: !1,
        message: mk
      })
    }
    class LG extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function iG(kk) {
      return kk instanceof Sk.h ? 0 === kk.code ? "JOIN-matchmake" : `JOIN-${kk.code}` : kk instanceof Sk.b ? 0 === kk.code ? `JOIN-${kk.stage}` : `JOIN-${kk.stage}-${kk.code}` : kk instanceof vk.e ? "JOIN-gameCode" : kk instanceof LG ? "JOIN-turnstilePage" : kk instanceof Sk.n ? "JOIN-trafficCheck" : kk instanceof Pk.e ? "JOIN-timeout" : "JOIN-network"
    }

    function IG(kk, mk) {
      const Gk = (0, Nk.g)(kk),
        Qk = {
          wasmBuild: mk.wasm,
          clientVersion: mk.client
        },
        hk = kk instanceof LG ? {
          text: (0, Kk.n)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        ck = (0, uk.e)(kk),
        xk = "expected" !== ck;
      return Nm({
        kind: "join",
        code: iG(kk),
        site: yk,
        fatal: !0,
        message: Gk,
        details: Qk,
        error: kk,
        screen: hk,
        toTransport: xk,
        instance: ck
      })
    }

    function TG(kk, mk, Gk) {
      var Qk;
      const hk = (0, uk.e)(kk),
        ck = {
          cause: (kk instanceof Sk.b || kk instanceof Sk.h) && null !== (Qk = kk.serverText) && void 0 !== Qk ? Qk : "",
          sinceJoinStart: (0, Rk.e)(Gk.sinceJoinStartMs),
          game: Gk.game,
          ...(0, Rk.j)(),
          wasmBuild: mk.wasm,
          clientVersion: mk.client
        };
      return Nm({
        kind: "pageJoin",
        code: iG(kk),
        site: yk,
        fatal: !1,
        message: (0, Nk.g)(kk),
        details: ck,
        error: kk,
        toTransport: "unrecognised" === hk,
        instance: hk
      })
    }
    const vG = {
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

    function SG(kk, mk) {
      let {
        unused: Gk,
        answered: Qk,
        pY: hk
      } = kk;
      const {
        code: ck,
        message: xk
      } = vG[Gk], Hk = {
        unused: Gk,
        answered: String(Qk),
        pY: String(hk),
        wasmBuild: mk.wasm,
        clientVersion: mk.client
      };
      return Nm({
        kind: "seat",
        code: ck,
        site: yk,
        fatal: !1,
        message: xk,
        details: Hk
      })
    }

    function uG(kk, mk, Gk) {
      var Qk;
      let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (Qk = kk.name) && void 0 !== Qk ? Qk : String(kk.code);
      const ck = {
          closeCode: String(kk.code),
          recognised: String(null !== kk.name),
          closeReason: Gk.closeReason,
          sinceJoined: (0, Rk.e)(Gk.sinceJoinedMs),
          game: Gk.game,
          ...(0, Rk.j)(),
          wasmBuild: mk.wasm,
          clientVersion: mk.client
        },
        xk = null === kk.name && !(0, Rk.i)(kk.code);
      return Nm({
        kind: "disconnect",
        code: hk,
        site: Fk,
        fatal: !1,
        message: "Left room",
        details: ck,
        toTransport: xk
      })
    }

    function DG(kk, mk) {
      const Gk = {
        ...(0, lk.z)(kk),
        wasmBuild: mk.wasm,
        clientVersion: mk.client
      };
      return Nm({
        kind: "disconnect",
        code: `reconnect-${(0,lk.y)(kk)}`,
        site: yk,
        fatal: !1,
        message: "Reconnect failed",
        details: Gk
      })
    }

    function aG(kk) {
      return kk.error instanceof wk.h ? `MODEL-${kk.error.status}` : kk.error instanceof Ek.k ? "MODEL-ring" : "MODEL-network"
    }

    function wG(kk, mk) {
      const Gk = aG(kk),
        Qk = `model file ${kk.file} ${kk.startup?"(startup) ":""}could not load`,
        hk = {
          file: String(kk.file),
          url: kk.url,
          wasmBuild: mk.wasm,
          clientVersion: mk.client
        };
      return Nm({
        kind: kk.startup ? "model" : "modelLate",
        code: Gk,
        site: fk,
        fatal: kk.startup,
        message: Qk,
        details: hk,
        error: kk.error
      })
    }

    function EG(kk, mk) {
      const Gk = {
        wasmBuild: mk.wasm,
        clientVersion: mk.client
      };
      return Nm({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: rk,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: Gk,
        error: kk
      })
    }

    function YG(kk, mk, Gk) {
      const Qk = {
        delayMs: String(mk),
        wasmBuild: Gk.wasm,
        clientVersion: Gk.client
      };
      kk instanceof wk.h && (Qk.status = String(kk.status));
      return Nm({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: rk,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: Qk,
        error: kk
      })
    }

    function OG(kk, mk) {
      const Gk = {
        wasmBuild: mk.wasm,
        clientVersion: mk.client
      };
      return Nm({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: ik.H,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: Gk,
        error: kk
      })
    }

    function KG(kk, mk) {
      const Gk = {
        wasmBuild: mk.wasm,
        clientVersion: mk.client
      };
      return Nm({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: hm,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: Gk,
        error: kk
      })
    }

    function bG(kk, mk, Gk, Qk) {
      const hk = {
        wasmBuild: Qk.wasm,
        clientVersion: Qk.client
      };
      return Nm({
        kind: "texturePackKeptOut",
        code: (0, nk.i)("wasm", kk, mk),
        site: cm,
        fatal: !1,
        message: mk.detail,
        details: hk,
        error: Gk
      })
    }

    function tG(kk, mk) {
      const {
        frames: Gk,
        acks: Qk,
        mask: hk,
        outcome: ck
      } = kk, xk = {
        frames: String(Gk),
        acks: String(Qk),
        mask: String(hk),
        outcome: null !== ck && void 0 !== ck ? ck : "resynced",
        wasmBuild: mk.wasm,
        clientVersion: mk.client
      };
      return Nm({
        kind: "recovered",
        code: "rejoined" === ck ? "CORE-eventOverflowRejoin" : "failed" === ck ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: Gm,
        fatal: !1,
        message: `the event buffer refused records in ${Gk} frames`,
        details: xk
      })
    }

    function BG(kk, mk, Gk) {
      return Nm({
        kind: "recovered",
        code: "CORE-workerLost",
        site: kk,
        fatal: !1,
        message: `a ${kk} worker was lost`,
        details: {
          reason: mk,
          wasmBuild: Gk.wasm,
          clientVersion: Gk.client
        }
      })
    }

    function NG(kk, mk, Gk, Qk) {
      const hk = {
          reason: kk,
          pageBuild: Qk.build,
          pageAgeMin: String(Math.floor(Qk.ageMs / 6e4)),
          wasmBuild: Gk.wasm,
          clientVersion: Gk.client
        },
        ck = mk ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return Nm({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: ik.H,
        fatal: !1,
        message: ck,
        details: hk
      })
    }

    function WG(kk, mk, Gk) {
      const Qk = {
        wasmBuild: Gk.wasm,
        clientVersion: Gk.client
      };
      return Nm({
        kind: "recovered",
        code: kk,
        site: ik.s,
        fatal: !1,
        message: mk,
        details: Qk
      })
    }

    function VG(kk, mk) {
      const Gk = {
        lastReason: kk,
        wasmBuild: mk.wasm,
        clientVersion: mk.client
      };
      return Nm({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: ik.H,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: Gk
      })
    }

    function zG(kk, mk, Gk) {
      return Nm({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: ik.o,
        fatal: !1,
        message: `${(0,Dk.u)(kk)}: the session shed load`,
        details: {
          cause: kk,
          ...mk,
          wasmBuild: Gk.wasm,
          clientVersion: Gk.client
        }
      })
    }

    function AG(kk, mk, Gk, Qk) {
      var hk, ck;
      return {
        game: kk,
        cause: mk,
        census: null === Gk ? "none" : JSON.stringify(Gk),
        gpu: null !== (hk = null === (ck = (0, Ck.D)()) || void 0 === ck ? void 0 : ck.renderer) && void 0 !== hk ? hk : "",
        browser: (0, Uk.H)(),
        wasmBuild: Qk.wasm,
        clientVersion: Qk.client
      }
    }

    function yG(kk, mk, Gk, Qk) {
      const hk = (0, Uk.K)(),
        ck = {
          ...AG(kk, mk, Gk, Qk),
          renderWarned: String(hk)
        },
        xk = `first view drew no whole terrain in ${Yk.f/1e3} s, ${mk}${hk?", render warned":""}`;
      return Nm({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: xm,
        fatal: !1,
        message: xk,
        details: ck
      })
    }

    function FG(kk, mk, Gk, Qk, hk) {
      const ck = {
          ...AG(kk, Gk.cause, Qk, hk),
          waitedMs: String(Math.round(mk.waitedMs)),
          visibleMs: String(Math.round(mk.visibleMs)),
          drawnMs: String(Math.round(mk.drawnMs)),
          frames: String(mk.frames),
          renderPending: String(Gk.renderPending),
          viewWait: null === Gk.wait ? "none" : Gk.wait.slice(0, 6).join(",")
        },
        xk = (0, Ik.l)(mk, Gk);
      return Nm({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: xm,
        fatal: !1,
        message: xk,
        details: ck
      })
    }

    function fG(kk, mk, Gk, Qk) {
      var hk, ck;
      const xk = {
          game: kk,
          step: mk.step,
          end: mk.end,
          matchmaking: String(Gk.matchmaking),
          pack: String(Gk.pack),
          videoAd: Gk.videoAd,
          stepVisibleMs: String(Math.round(mk.stepVisibleMs)),
          visibleMs: String(Math.round(mk.visibleMs)),
          stepWaitedMs: String(Math.round(mk.stepWaitedMs)),
          waitedMs: String(Math.round(mk.waitedMs)),
          hides: String(mk.hides),
          seenMs: String(Math.round(mk.seenMs)),
          rafs: String(mk.rafs),
          timers: String(mk.timers),
          timerGapMs: String(Math.round(mk.timerGapMs)),
          gpu: null !== (hk = null === (ck = (0, Ck.D)()) || void 0 === ck ? void 0 : ck.renderer) && void 0 !== hk ? hk : "",
          browser: (0, Uk.H)(),
          wasmBuild: Qk.wasm,
          clientVersion: Qk.client
        },
        Hk = (0, Tk.g)(mk, Gk);
      return Nm({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: xm,
        fatal: !1,
        message: Hk,
        details: xk
      })
    }

    function rG(kk, mk, Gk, Qk, hk) {
      const ck = function() {
          var kk;
          return null !== (kk = (0, Zk.A)()) && void 0 !== kk ? kk : "unknown"
        }(),
        xk = function(kk, mk, Gk, Qk, hk) {
          const ck = null === mk ? "untimed" : `${Math.round(mk)} ms`;
          return `frames stalled, ${Gk}, gpu ${(0,gk.c)(hk)}, blocking ${ck}, drawn ${Math.round(kk)} ms apart, timers ${Qk.timers}, timer gap ${Math.round(Qk.longestGapMs)} ms`
        }(kk, mk, Gk, Qk, ck),
        Hk = {
          gpuModel: ck,
          wasmBuild: hk.wasm,
          clientVersion: hk.client
        };
      return Nm({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: Hm,
        fatal: !1,
        message: xk,
        details: Hk
      })
    }
    const sG = "pixel_n_change";

    function kQ(kk, mk, Gk, Qk) {
      const hk = "CORE-pixelNChange";
      (0, Jk.logClientMeasurement)(sG, Qk, {
        ...Gk,
        code: hk,
        message: mk
      });
      const ck = {
        ...Gk,
        ...Object.fromEntries(Object.entries(Qk).map((kk => {
          let [mk, Gk] = kk;
          return [mk, String(Gk)]
        })))
      };
      return Nm({
        kind: "pixelNChange",
        code: hk,
        site: Zm,
        fatal: !1,
        message: mk,
        details: ck,
        instance: kk,
        toTransport: !1
      })
    }

    function mQ(kk, mk, Gk) {
      return Nm({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: kk,
        fatal: !1,
        message: `a ${kk} worker did not start`,
        details: {
          waitedMs: String(Math.round(mk)),
          wasmBuild: Gk.wasm,
          clientVersion: Gk.client
        }
      })
    }

    function GQ(kk, mk, Gk) {
      return Nm({
        kind: "recovered",
        code: "CORE-replayFault",
        site: kk,
        fatal: !1,
        message: `the replay's ${kk} failed`,
        details: {
          wasmBuild: Gk.wasm,
          clientVersion: Gk.client
        },
        error: mk
      })
    }

    function QQ(kk, mk) {
      const Gk = {
          wasmBuild: mk.wasm,
          clientVersion: mk.client
        },
        Qk = kk instanceof Error ? kk.message : String(kk);
      return Nm({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: dm,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: Gk,
        instance: Qk,
        error: kk
      })
    }
    const hQ = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function cQ(kk) {
      if (0 === kk) return "none";
      const mk = [60, 600, 3600].find((mk => kk < mk));
      return void 0 === mk ? "ge3600" : `lt${mk}`
    }

    function xQ(kk, mk) {
      return null === kk ? "unbound" : (0, pk.j)(mk - kk)
    }
    const HQ = ["first", "second", "third"];

    function JQ(kk, mk) {
      var Gk;
      let Qk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [arguments.length > 4 && void 0 !== arguments[4] && arguments[4] ? "light" : "", hk > 0 ? `hidden restore ${null!==(Gk=HQ[hk-1])&&void 0!==Gk?Gk:(0,gk.c)(String(hk))}` : "", 0 !== (kk & Xk.gb.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (kk & Xk.gb.LINKS_RUNNING) ? "links running" : "", `frames ${(0,gk.c)(cQ(kk&Xk.gb.FRAMES))}`, `up ${(0,gk.c)(xQ(mk,Qk))}`].filter(Boolean).join(", ")
    }
    const dQ = ", hidden restore fell back: ",
      ZQ = ", reloading on webgpu after a hidden gpu process kill";

    function jQ(kk, mk, Gk) {
      const Qk = "lost" === mk && void 0 !== Gk ? ` (${Gk})` : "";
      return `the ${kk} ${hQ[mk]}${Qk}`
    }
    const MQ = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function nQ(kk, mk, Gk, Qk) {
      var hk;
      let {
        restoreLost: ck = !1,
        adapterRemembered: xk = !1,
        hiddenKillRetry: Hk = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, Jk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const dk = null === Gk || void 0 === Gk ? void 0 : Gk.message,
        Zk = "pipeline_failed" === mk ? mk : Gk instanceof Lk.i ? "timeout" : (0, pk.r)("frames_refused" === mk, "string" === typeof dk ? dk : "", "destroyed" === UQ(Gk)),
        jk = null === Qk.boundAtMs ? "unbound" : `up${(0,pk.h)(Jk-Qk.boundAtMs)}`,
        Mk = null === Qk.adapter ? "no adapter" : (0, pk.p)(Qk.adapter),
        nk = `${!0===Qk.indirectHangs?" ih":""}${!0===Qk.restoresSkipped?" nr":""}${ck?" rl":""}${xk?" ar":""}${Hk?" hk":""}`,
        ek = `${Zk} ${(0,Lk.l)()?"hidden":"visible"} ${jk}${nk} ${Mk}`;
      if ("webgpu" !== kk || "lost" !== mk && "frames_refused" !== mk) return {
        detail: ek,
        count: void 0
      };
      return {
        detail: ek,
        count: {
          errorKind: "render_lost",
          error: new Error(ek),
          code: (0, pk.A)(Zk, null !== (hk = Qk.boundAtMs) && void 0 !== hk ? hk : Jk, Jk).code,
          fields: {
            renderBackend: Wk.e.webgpu
          }
        }
      }
    }

    function eQ(kk, mk, Gk) {
      const {
        count: Qk
      } = nQ("webgpu", kk, mk, Gk);
      void 0 !== Qk && zm(Qk)
    }
    const XQ = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function UQ(kk) {
      var mk;
      return null !== (mk = kk instanceof Error ? kk.reason : void 0) && void 0 !== mk ? mk : ""
    }

    function gQ(kk, mk, Qk) {
      var hk, ck, xk, Hk, Jk;
      let {
        from: dk,
        cause: jk = "lost",
        restoreLost: Mk = !1,
        adapterRemembered: nk = !1,
        error: ek,
        context: Xk = MQ,
        session: lk = XQ,
        hiddenRestores: Ck = 0,
        hiddenKillRetry: Rk = !1,
        hiddenRestoreFallback: Pk = null
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, Lk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: ik,
        count: Ik
      } = nQ(kk, jk, ek, Xk, {
        restoreLost: Mk,
        adapterRemembered: nk,
        hiddenKillRetry: Rk
      }, Lk), Tk = {
        reloadFrom: null !== dk && void 0 !== dk ? dk : "",
        losses: String(mk),
        cause: jk,
        detail: ik,
        vendor: null !== (hk = null === (ck = Xk.adapter) || void 0 === ck ? void 0 : ck.vendor) && void 0 !== hk ? hk : "",
        architecture: null !== (xk = null === (Hk = Xk.adapter) || void 0 === Hk ? void 0 : Hk.architecture) && void 0 !== xk ? xk : "",
        indirectHangs: String(Xk.indirectHangs),
        restoresSkipped: String(Xk.restoresSkipped),
        restoreLost: String(Mk),
        adapterRemembered: String(nk),
        lossReason: UQ(ek),
        hiddenRestores: String(Ck),
        hiddenKillRetry: String(Rk),
        hiddenRestoreFallback: null !== Pk && void 0 !== Pk ? Pk : "",
        samples: String(lk.samples),
        sunShadows: String(lk.sunShadows),
        renderDistance: String(lk.renderDistance),
        gpuFamily: null !== (Jk = (0, Zk.g)()) && void 0 !== Jk ? Jk : "",
        browser: (0, Uk.H)(),
        siteUsed: qk.siteUsed,
        wasmBuild: Qk.wasm,
        clientVersion: Qk.client
      }, vk = "webgpu" !== kk && void 0 !== dk ? function(kk, mk, Gk, Qk) {
        return `: ${kk}, ${mk?"restore lost":"not restored"}, up ${(0,gk.c)(xQ(Gk,Qk))}`
      }(dk, Mk, Xk.boundAtMs, Lk) : "", Sk = Rk ? ZQ : "", uk = null === Pk ? "" : `${dQ}${Pk.replaceAll("_"," ")}`, Dk = `${jQ(kk,jk)}${vk}${uk}${Sk}`, ak = Nm({
        kind: "recovered",
        code: "CORE-renderLost",
        site: km,
        fatal: !1,
        message: Dk,
        details: Tk,
        error: ek,
        countAs: Ik
      });
      return Fm("ga", (async () => {
        const {
          logError: mk
        } = await Promise.resolve().then((() => Gk(5800))), Qk = `${pk.e["webgpu"===kk?"WebGPU":"WebGL2"]}\n Error: ${ik}`;
        mk("warning", Qk), mk("error", Qk)
      })), ak
    }

    function lQ(kk, mk) {
      var Gk, Qk;
      const hk = null === kk.name ? "TEXTURE-sources" : null === kk.url ? "TEXTURE-nourl" : kk.error instanceof Ok.e ? `TEXTURE-${kk.error.status}` : "TEXTURE-network",
        ck = null === kk.name ? "terrain textures could not load" : `terrain texture ${kk.name} could not load`,
        xk = {
          texture: null !== (Gk = kk.name) && void 0 !== Gk ? Gk : "",
          url: null !== (Qk = kk.url) && void 0 !== Qk ? Qk : "",
          wasmBuild: mk.wasm,
          clientVersion: mk.client
        };
      return Nm({
        kind: "terrainTexture",
        code: hk,
        site: ik.G,
        fatal: !1,
        message: ck,
        details: xk,
        error: kk.error
      })
    }
    const pQ = {
      previewAnimations: {
        site: mm,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: Qm,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function qQ(kk, mk, Gk, Qk) {
      const {
        site: hk,
        prefix: ck,
        name: xk
      } = pQ[kk], {
        stage: Hk,
        error: Jk
      } = Gk;
      return Nm({
        kind: kk,
        code: "decode" === Hk ? null === Jk ? `${ck}-decode` : `${ck}-trap` : Jk instanceof wk.h ? `${ck}-${Jk.status}` : `${ck}-network`,
        site: hk,
        fatal: !1,
        message: "decode" === Hk ? `${xk} did not decode` : `${xk} could not load`,
        details: {
          url: mk,
          wasmBuild: Qk.wasm,
          clientVersion: Qk.client
        },
        error: Jk
      })
    }
    const CQ = "staleBuild";

    function oQ(kk, mk, Gk) {
      const Qk = {
          failedSite: kk.site,
          url: kk.url,
          from: kk.from,
          sameBuild: String(kk.from === mk),
          reloadMs: String(Math.max(0, Date.now() - kk.at)),
          wasmBuild: Gk.wasm,
          clientVersion: Gk.client
        },
        hk = `reloaded into a newer build after ${kk.site} failed to load: ${kk.error}`;
      return Nm({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: CQ,
        fatal: !1,
        message: hk,
        details: Qk
      })
    }
  },
  41842: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk,
      g: () => ck,
      i: () => xk
    });
    var Qk = Gk(41412);
    const hk = {
      horizontal: 2,
      vertical: 2
    };

    function ck(kk) {
      return kk()
    }

    function xk(kk, mk) {
      return null === mk ? kk : {
        horizontal: Math.min(kk.horizontal, mk.horizontal),
        vertical: Math.min(kk.vertical, mk.vertical)
      }
    }
    class Hk {
      constructor(kk, mk, Gk, Qk) {
        let ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = kk, this.signals = mk, this.clock = Gk, this.onCeiling = Qk, this.log = ck, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = kk => this.pacing() || this.held ? new Promise(((mk, Gk) => {
          this.queue.push((() => {
            let Qk;
            try {
              Qk = kk()
            } catch (hk) {
              Qk = Promise.reject(hk)
            }
            return Qk.then(mk, Gk)
          })), this.pump()
        })) : kk(), this.ceiling = kk ? {
          ...hk
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const kk = this.reachableTarget();
        this.setCeiling(null !== kk && Jk(hk, kk) ? null : {
          ...hk
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (kk ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(kk) {
        this.target = {
          ...kk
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
          generation: kk
        } = this;
        return mk => kk !== this.generation ? new Promise((() => {})) : this.pace(mk)
      }
      check() {
        if (null === this.joinedAt) return;
        const kk = this.clock.now(),
          mk = kk - this.joinedAt,
          Gk = mk >= 36e4,
          Qk = Gk ? !this.gcHigh() : this.calm();
        mk >= 3e4 && this.signals.markBaseline(), kk - this.lastLogAt >= 3e4 && (this.lastLogAt = kk, this.logState(mk)), !this.loadsReleased && mk >= 18e4 && Qk && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(mk/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: hk
        } = this, ck = this.reachableTarget(), xk = this.signals.sheds() > this.shedsAtJoin;
        if (xk && null !== hk && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(mk/1e3)} s after the join`)), null !== hk && null !== ck && !xk && Qk && mk >= 9e4 && kk - this.lastStepAt >= 3e4) {
          var Hk;
          const Qk = function(kk, mk) {
            return kk.horizontal < mk.horizontal ? {
              horizontal: kk.horizontal + 1,
              vertical: kk.vertical
            } : kk.vertical < mk.vertical ? {
              horizontal: kk.horizontal,
              vertical: kk.vertical + 1
            } : null
          }(hk, ck);
          null === Qk ? (this.lastStepAt = kk, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(mk/1e3)} s after the join`)) : (Gk || (null !== (Hk = this.signals.headroomBytes()) && void 0 !== Hk ? Hk : 1) > 0) && (this.lastStepAt = kk, this.rings++, this.setCeiling(Jk(Qk, ck) ? null : Qk), this.log(`ring ${this.rings} up: render distance [${Qk.horizontal}, ${Qk.vertical}] of [${ck.horizontal}, ${ck.vertical}], ${Math.round(mk/1e3)} s after the join${Gk?" (backstop)":""}`))
        }
        var dk;
        if (this.loadsReleased && (null === this.ceiling || xk)) return this.log(`done ${Math.round(mk/1e3)} s after the join: rings ${this.rings}`), null === (dk = this.stopCheck) || void 0 === dk || dk.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var kk;
        null === (kk = this.stopCheck) || void 0 === kk || kk.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(kk) {
        const mk = this.signals.gc(),
          Gk = this.signals.headroomBytes(),
          hk = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(kk/1e3)} s: rings ${this.rings}, ceiling ${hk}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===mk?"-":mk.full30s}${!0===(null===mk||void 0===mk?void 0:mk.high)?" high":""}, headroom ` + (null === Gk ? "-" : `${Math.round(Gk/Qk.f)} MiB`))
      }
      snapshot() {
        var kk, mk;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (kk = null === (mk = this.ceiling) || void 0 === mk ? void 0 : mk.horizontal) && void 0 !== kk ? kk : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const kk = this.signals.gc();
        return null === kk || kk.full30s <= 1 && !kk.high
      }
      gcHigh() {
        var kk;
        return !0 === (null === (kk = this.signals.gc()) || void 0 === kk ? void 0 : kk.high)
      }
      setCeiling(kk) {
        this.ceiling = kk, this.onCeiling(null === kk ? null : {
          ...kk
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var kk, mk, Gk;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (kk = this.stopCheck) || void 0 === kk || kk.call(this), this.stopCheck = null, null !== this.ceiling && (mk = this.ceiling, Gk = hk, mk.horizontal === Gk.horizontal && mk.vertical === Gk.vertical) || this.setCeiling({
          ...hk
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
        const kk = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!kk || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const kk = this.clock.now();
            if (this.pressureSince ??= kk, kk - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const kk = this.queue.shift();
          if (void 0 === kk) return;
          this.start(kk)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var kk;
        null === (kk = this.stopPump) || void 0 === kk || kk.call(this), this.stopPump = null
      }
      start(kk) {
        this.running++;
        const {
          generation: mk
        } = this;
        let Gk = !1,
          Qk = null;
        const hk = () => {
          var kk;
          Gk || (Gk = !0, null === (kk = Qk) || void 0 === kk || kk(), mk === this.generation && (this.running--, this.pump()))
        };
        Qk = this.clock.after(1e4, hk), kk().finally(hk)
      }
    }

    function Jk(kk, mk) {
      return mk.horizontal <= kk.horizontal && mk.vertical <= kk.vertical
    }
  },
  41775: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Hk,
      f: () => hk,
      j: () => xk,
      m: () => Jk
    });
    var Qk = Gk(7791);
    const hk = 3e4,
      ck = 900;

    function xk(kk, mk) {
      const Gk = null === kk ? 0 : mk - kk;
      return Gk <= ck ? Gk : 0
    }
    class Hk {
      constructor(kk) {
        this.Ej = kk, this.waitedMs = 0, this.lastMs = null
      }
      frame(kk, mk) {
        return !!mk || (this.waitedMs += xk(this.lastMs, kk), this.lastMs = kk, !(this.waitedMs < hk) && (this.Ej(), !0))
      }
    }

    function Jk(kk, mk) {
      return 0 === (kk & Qk.cb.ChunkRequested) ? "no_chunk_request" : 0 === (kk & Qk.cb.ChunkStored) ? "chunk_not_stored" : 0 === (kk & Qk.cb.MeshLanded) ? "not_meshed" : null === mk ? "no_frame_drawn" : 0 === mk.terrainParts ? "no_terrain_parts" : mk.terrainCompiling > 0 ? "terrain_compiling" : mk.terrainOpaque + mk.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  41773: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Jk,
      f: () => xk,
      h: () => jk,
      l: () => Zk,
      n: () => dk
    });
    var Qk = Gk(902),
      hk = Gk(41775);
    const ck = ["view", "startup", "skipped"];

    function xk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
      return 0 === kk.clientWidth || 0 === kk.clientHeight || 0 === mk.width || 0 === mk.height
    }

    function Hk(kk) {
      if (null === kk) return "none";
      const [mk, Gk, Qk, hk] = kk, ck = [
        ["link", mk],
        ["terrain", Gk],
        ["held", Qk],
        ["other", hk]
      ];
      let xk = "none",
        Hk = 0;
      for (const [Jk, dk] of ck) dk > Hk && (xk = Jk, Hk = dk);
      return xk
    }
    class Jk {
      constructor(kk) {
        this.gap = kk, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(kk, mk) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = kk, mk || this.pageShown(kk))
      }
      pageShown(kk) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = kk, this.gap.restart(kk))
      }
      animationFrame(kk, mk, Gk) {
        !this.open || null === this.visibleFromMs || kk <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === mk ? this.gap.paced() : "skipped" === mk ? this.undrawn.skipped++ : "none" === mk && this.undrawn[Gk ? "startup" : "view"]++)
      }
      frame(kk) {
        this.open && (this.drawnMs += (0, hk.j)(this.lastFrameMs, kk), this.lastFrameMs = kk, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(kk, mk) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === kk) return this.gap.stop(), null;
        const Gk = null === this.visibleFromMs ? null : this.gap.words(!1, mk);
        return this.gap.stop(), {
          end: kk,
          waitedMs: Math.max(mk - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(mk - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: Gk
        }
      }
    }

    function dk(kk) {
      return kk < 5e3 ? "brief" : kk < 15e3 ? "short" : kk < 6e4 ? "long" : "very_long"
    }

    function Zk(kk, mk) {
      var Gk, Qk;
      const hk = [...null === kk.page ? [] : kk.page.split(" "), ...ck.filter((mk => kk.undrawn[mk] > 0)).map((kk => `undrawn:${kk}`)), ...mk.canvasEmpty ? ["canvas:empty"] : []];
      return jk([
        ["", `first view unshown, ${mk.cause}, ended ${kk.end}`],
        [", ", 0 === kk.visibleMs ? "visible none" : `visible ${dk(kk.visibleMs)}`],
        [", ", 0 === kk.frames ? "no frames" : `drew ${dk(kk.drawnMs)}`], ...hk.map(((kk, mk) => [0 === mk ? ", " : " ", kk])), [", ", `waited ${dk(kk.waitedMs)}`],
        [", ", mk.bound ? "bound" : "unbound"], ...mk.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", mk.startupLoaded ? "startup in" : "startup out"],
        [", ", mk.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${Hk(mk.wait)}${(null!==(Gk=null===(Qk=mk.wait)||void 0===Qk?void 0:Qk[4])&&void 0!==Gk?Gk:0)>0?" gapped":""}`]
      ])
    }

    function jk(kk) {
      let mk = "";
      for (const [Gk, hk] of kk) {
        const kk = mk + Gk + hk;
        if (kk.length > Qk.fb) break;
        mk = kk
      }
      return mk
    }
  },
  41787: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk,
      g: () => gk,
      i: () => Xk,
      j: () => Uk,
      k: () => Mk,
      m: () => nk,
      p: () => Zk,
      s: () => jk,
      t: () => ek
    });
    class Qk extends Error {
      constructor(kk) {
        super(`the join's code did not load: ${kk instanceof Error?kk.message:String(kk)}`, {
          cause: kk
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === kk || void 0 === kk ? void 0 : kk.request
      }
    }
    let hk = null,
      ck = null,
      xk = null;
    const Hk = [];
    let Jk = null;

    function dk(kk, mk) {
      try {
        kk(mk)
      } catch (Gk) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Gk)
      }
    }

    function Zk() {
      return Jk
    }

    function jk(kk) {
      null === Jk ? Hk.push(kk) : dk(kk, Jk)
    }

    function Mk(kk) {
      return hk ??= Promise.all([Gk.e(100), Gk.e(133), Gk.e(221), Gk.e(104), Gk.e(259), Gk.e(162), Gk.e(303), Gk.e(288), Gk.e(131), Gk.e(343), Gk.e(344), Gk.e(109), Gk.e(110), Gk.e(285), Gk.e(166), Gk.e(263), Gk.e(58), Gk.e(122), Gk.e(345), Gk.e(331), Gk.e(302), Gk.e(346), Gk.e(80)]).then((() => Gk(45242))).then((mk => {
        mk.loadAudio(kk), Jk = mk;
        for (const kk of Hk.splice(0)) dk(kk, mk);
        return mk
      })).catch((kk => {
        throw hk = null, kk
      })), hk
    }
    async function nk(kk, mk) {
      try {
        const Gk = await Mk(kk);
        await Gk.loadClientGame(mk)
      } catch (Gk) {
        throw new Qk(Gk)
      }
    }

    function ek(kk, mk) {
      ck = {
        running: kk,
        shell: mk
      }
    }

    function Xk() {
      return xk
    }
    async function Uk(kk) {
      const mk = ck;
      if ((null === mk || void 0 === mk ? void 0 : mk.running) !== kk) throw new Error("the core's session has ended");
      const Gk = await Mk(mk.shell.audio).catch((kk => {
        throw new Qk(kk)
      }));
      if (null !== xk) return xk;
      if (ck !== mk || kk.isStopped) throw new Error("the core stopped while the game code loaded");
      if (xk = Gk.startGameHost(kk, mk.shell), null === xk) throw new Error("the core's shared tables didn't read, so the game can't start");
      return xk
    }

    function gk() {
      null !== xk && (null !== Jk ? Jk.endGameHost(xk) : xk.closeGame()), xk = null, ck = null
    }
  },
  41796: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => dk,
      d: () => ck,
      e: () => xk,
      f: () => hk,
      h: () => nk,
      j: () => Zk,
      l: () => Jk,
      m: () => Mk,
      n: () => jk,
      p: () => Hk
    });
    var Qk = Gk(2435);
    const hk = new Uint8Array([12]),
      ck = 2e3,
      xk = 257;

    function Hk(kk) {
      const mk = new Uint8Array(4);
      return new DataView(mk.buffer).setUint32(0, kk, !0), mk
    }
    class Jk extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class dk extends Error {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          hk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(kk), this.stage = mk, this.code = Gk, this.serverText = Qk, this.socketOpened = hk, this.name = "JoinError"
      }
    }
    class Zk extends Error {
      constructor(kk) {
        super(kk), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class jk extends Error {
      constructor(kk) {
        super((0, Qk.e)(kk), {
          cause: kk
        }), this.name = "TrafficCheckError"
      }
    }
    class Mk extends Error {
      constructor(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(kk, {
          cause: Gk
        }), this.networkLost = mk, this.httpStatus = Qk, this.name = "SeatRequestError"
      }
    }
    class nk extends Error {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(kk), this.code = mk, this.serverText = Gk, this.name = "MatchmakeError"
      }
    }
  },
  41802: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Uk,
      h: () => gk,
      e: () => Xk
    });
    var Qk = Gk(4529),
      hk = Gk(3424),
      ck = Gk(13099),
      xk = Gk(9605),
      Hk = Gk(41806);
    const Jk = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      dk = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function Zk(kk, mk) {
      if (kk instanceof xk.e) return {
        at: Jk[mk],
        code: 0
      };
      const Gk = (0, ck.h)(kk),
        Qk = "number" === typeof Gk ? Gk : 0;
      return null !== (0, Hk.h)(Qk).name ? {
        at: "refused",
        code: Qk
      } : {
        at: dk[mk],
        code: Qk
      }
    }
    var jk = Gk(41796),
      Mk = Gk(41811);
    const nk = "seat reservation expired.",
      ek = "early_leave";

    function Xk(kk) {
      if (kk instanceof xk.e) return "expected";
      if (kk instanceof jk.m) return kk.networkLost ? "expected" : "unrecognised";
      if (kk instanceof jk.b) {
        if ("closed" === kk.stage && (0 === kk.code || (0, hk.i)(kk.code))) return "expected";
        if ("roomError" === kk.stage && (kk.serverText === nk || kk.serverText === ek)) return "expected"
      }
      return kk instanceof jk.b || kk instanceof jk.h ? null === (0, Hk.h)(kk.code).name ? "unrecognised" : "known" : (0, Qk.e)(kk) ? "expected" : kk instanceof jk.n || kk instanceof Mk.b ? "known" : "unrecognised"
    }

    function Uk(kk) {
      return kk instanceof xk.e ? "timedOut" : "expected" !== Xk(kk) || (0, Qk.e)(kk) || kk instanceof jk.b && 1001 === kk.code ? void 0 : "failed"
    }

    function gk(kk) {
      return kk instanceof jk.b && "attach" !== kk.stage ? Zk(kk, "closed" !== kk.stage || kk.socketOpened ? "socket" : "socket_unopened") : kk instanceof jk.m ? {
        at: "seat_lost",
        code: kk.httpStatus
      } : kk instanceof jk.h || kk instanceof xk.e ? Zk(kk, kk instanceof xk.e ? kk.leg : "seat") : void 0
    }
  },
  41820: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Zk,
      h: () => Mk,
      l: () => jk
    });
    var Qk = Gk(39);
    const hk = "wasmJoinWarm",
      ck = 8,
      xk = 64;

    function Hk(kk) {
      return "number" === typeof kk && Number.isInteger(kk) && kk >= 0 && kk <= 4294967295
    }

    function Jk(kk) {
      if ("object" !== typeof kk || null === kk) return !1;
      const {
        game: mk,
        codes: Gk
      } = kk;
      return "string" === typeof mk && "" !== mk && Array.isArray(Gk) && Gk.every(Hk)
    }

    function dk(kk) {
      const mk = kk.getItem(hk);
      return Array.isArray(mk) ? mk.filter(Jk).slice(0, ck) : []
    }

    function Zk(kk) {
      var mk;
      const Gk = dk(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qk.j),
        hk = null === kk ? Gk[0] : Gk.find((mk => mk.game === kk));
      return Uint32Array.from(null !== (mk = null === hk || void 0 === hk ? void 0 : hk.codes.slice(0, xk)) && void 0 !== mk ? mk : [])
    }

    function jk() {
      var kk, mk;
      return null !== (kk = null === (mk = dk(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Qk.j)[0]) || void 0 === mk ? void 0 : mk.game) && void 0 !== kk ? kk : null
    }

    function Mk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qk.j;
      const Jk = Array.from(mk).filter(Hk).slice(0, xk);
      if ("" === kk || 0 === Jk.length) return;
      const Zk = dk(Gk).filter((mk => mk.game !== kk));
      Gk.setItem(hk, [{
        game: kk,
        codes: Jk
      }, ...Zk].slice(0, ck))
    }
  },
  41834: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => dk,
      e: () => Zk,
      g: () => ek,
      k: () => Mk
    });
    var Qk = Gk(3363),
      hk = Gk(7786),
      ck = Gk(41842),
      xk = Gk(41851),
      Hk = Gk(41855),
      Jk = Gk(41421);
    const dk = 395,
      Zk = 2147483648,
      jk = new Uint8Array(0);
    class Mk extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class nk extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class ek {
      constructor(kk, mk, Gk) {
        var Qk, hk, Hk, Jk, dk;
        let Zk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = kk, this.onFailure = Gk, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.Sj = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const jk = null !== (Qk = Zk.pace) && void 0 !== Qk ? Qk : ck.g,
          Mk = null !== (hk = Zk.fetchFile) && void 0 !== hk ? hk : kk => (0, xk.h)(kk);
        this.fetchFile = kk => jk((() => Mk(kk))), this.build = (kk, Gk) => jk((() => mk(kk, Gk))), this.onWritten = null !== (Hk = Zk.onWritten) && void 0 !== Hk ? Hk : null, this.onTaken = null !== (Jk = Zk.onTaken) && void 0 !== Jk ? Jk : null, this.onPackFileFailed = null !== (dk = Zk.onPackFileFailed) && void 0 !== dk ? dk : null, this.startupLeft = new Set(kk.startup);
        for (const ck of kk.startup) this.request(ck)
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
      drawnUrl(kk) {
        return this.drawn.get(kk)
      }
      request(kk) {
        const mk = this.pending.get(kk);
        if (!0 === (null === mk || void 0 === mk ? void 0 : mk.ask)) return;
        const Gk = this.Vj(kk, !0);
        Gk.recheck = void 0 !== mk;
        const Qk = this.drawn.get(kk);
        if (void 0 !== Qk) return Gk.held = !0, Gk.recheck = !0, void this.fetch(kk, Gk, Qk);
        this.fetchWanted(kk, Gk)
      }
      async refresh() {
        const kk = ++this.refreshes,
          mk = new Set;
        for (const ck of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const kk of ck) 0 === (kk & xk.g) && mk.add(kk);
        const Gk = [...mk];
        let Qk;
        try {
          Qk = await Promise.all(Gk.map((kk => this.wanted(kk))))
        } catch {
          return null
        }
        if (kk !== this.refreshes) return null;
        const hk = {
          resent: 0,
          refetched: 0,
          delivered: Gk.filter((kk => this.drawn.has(kk))).length
        };
        return Gk.forEach(((kk, mk) => {
          const {
            url: Gk,
            inPlaceOf: ck
          } = Qk[mk], xk = this.pending.get(kk);
          if (void 0 !== xk) {
            if (xk.held || void 0 === xk.url) return void(xk.recheck = !0);
            if (xk.url === Gk) return;
            hk.refetched++;
            const mk = this.Vj(kk, xk.ask);
            return mk.recheck = xk.recheck, void this.fetch(kk, mk, Gk, ck)
          }
          const Hk = this.written.get(kk);
          void 0 === Hk ? this.drawn.get(kk) !== (null !== Gk && void 0 !== Gk ? Gk : void 0) && (hk.resent++, this.fetch(kk, this.Vj(kk, !1), Gk, ck)) : Hk.url !== (null !== Gk && void 0 !== Gk ? Gk : "") && (Hk.attempt.recheck = !0)
        })), hk
      }
      taken(kk, mk) {
        const Gk = new Set,
          Qk = new Set;
        for (const hk of Array.from(mk)) 0 === (hk & Zk) ? Gk.add(hk) : Qk.add((hk & ~Zk) >>> 0);
        for (const [hk, ck] of this.written) ck.seq > kk || (this.written.delete(hk), Gk.has(ck.seq) ? this.refusedFile(hk, ck) : this.takenFile(hk, ck, !ck.empty && !Qk.has(ck.seq)))
      }
      takenFile(kk, mk, Gk) {
        const {
          attempt: Qk
        } = mk;
        if (Gk) {
          var hk;
          this.drawn.set(kk, mk.url), this.undrawn.delete(kk), void 0 !== Qk.inPlaceOf ? this.refusedPack.set(kk, Qk.inPlaceOf) : Qk.held || this.refusedPack.delete(kk), null === (hk = this.onTaken) || void 0 === hk || hk.call(this, kk, !0);
          const Gk = this.pending.get(kk);
          if (!0 === (null === Gk || void 0 === Gk ? void 0 : Gk.held) && Gk.url !== mk.url) {
            const Gk = this.Vj(kk, !0);
            Gk.held = !0, Gk.recheck = !0, this.fetch(kk, Gk, mk.url)
          }
        } else {
          var ck;
          this.drawn.has(kk) || this.undrawn.add(kk), null === (ck = this.onTaken) || void 0 === ck || ck.call(this, kk, !1)
        }
        Qk.recheck && this.resendIfChanged(kk)
      }
      refusedFile(kk, mk) {
        var Gk, Qk;
        if (null === (Gk = this.onTaken) || void 0 === Gk || Gk.call(this, kk, !1), this.refusedPack.set(kk, mk.url), this.pending.has(kk)) return void(null === (Qk = this.onPackFileFailed) || void 0 === Qk || Qk.call(this, kk, Xk(mk.url)));
        const hk = this.Vj(kk, mk.attempt.ask);
        hk.recheck = mk.attempt.recheck, this.afterRefusal(kk, hk, mk.url)
      }
      async afterRefusal(kk, mk, Gk) {
        var Qk;
        let hk;
        try {
          hk = await this.wanted(kk)
        } catch (ck) {
          return void(this.pending.get(kk) === mk && this.giveUp(kk, mk, Gk, ck))
        }
        this.pending.get(kk) === mk && (hk.inPlaceOf !== Gk ? mk.ask || (null !== (Qk = hk.url) && void 0 !== Qk ? Qk : void 0) !== this.drawn.get(kk) ? this.fetch(kk, mk, hk.url, hk.inPlaceOf) : this.pending.delete(kk) : this.fallBack(kk, mk, Gk, Xk(Gk)))
      }
      Vj(kk, mk) {
        const Gk = {
          url: void 0,
          ask: mk,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(kk, Gk);
        for (let Qk = this.ready.length - 1; Qk >= 0; Qk--) this.ready[Qk].file === kk && this.ready.splice(Qk, 1);
        return Gk
      }
      async wanted(kk) {
        const mk = await this.files.url(kk);
        return null !== mk && this.refusedPack.get(kk) === mk ? {
          url: await this.files.shippedUrl(kk),
          inPlaceOf: mk
        } : {
          url: mk,
          inPlaceOf: void 0
        }
      }
      fetchWanted(kk, mk) {
        const Gk = this.files.url(kk);
        Gk instanceof Promise ? Gk.then((Gk => {
          this.fetchFound(kk, mk, Gk)
        }), (Gk => {
          this.pending.get(kk) === mk && this.giveUp(kk, mk, "", Gk)
        })) : this.fetchFound(kk, mk, Gk)
      }
      fetchFound(kk, mk, Gk) {
        null !== Gk && this.refusedPack.get(kk) === Gk ? Promise.resolve(this.files.shippedUrl(kk)).then((Qk => {
          this.fetch(kk, mk, Qk, Gk)
        }), (Qk => {
          this.pending.get(kk) === mk && this.giveUp(kk, mk, Gk, Qk)
        })) : this.fetch(kk, mk, Gk)
      }
      fetch(kk, mk, Gk, Qk) {
        this.pending.get(kk) === mk && (mk.url = Gk, mk.inPlaceOf = Qk, null !== Gk ? this.load(kk, mk, Gk) : this.buildFile(kk, mk, "", jk))
      }
      load(kk, mk, Gk) {
        const Qk = this.Sj.get(kk);
        (null === Qk || void 0 === Qk ? void 0 : Qk.url) !== Gk ? this.fetchFile(Gk).then((Qk => {
          var hk, ck;
          this.pending.get(kk) === mk && (this.keptTotal += Qk.byteLength - (null !== (hk = null === (ck = this.Sj.get(kk)) || void 0 === ck ? void 0 : ck.glb.byteLength) && void 0 !== hk ? hk : 0), this.Sj.set(kk, {
            url: Gk,
            glb: Qk
          }), this.buildFile(kk, mk, Gk, Qk))
        }), (Qk => {
          this.pending.get(kk) === mk && this.fallBack(kk, mk, Gk, Qk)
        })) : this.buildFile(kk, mk, Gk, Qk.glb)
      }
      buildFile(kk, mk, Gk, Qk) {
        let hk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const ck = Qk.byteLength > 0 && (0, xk.l)(Gk) ? (kk | xk.d) >>> 0 : kk;
        this.queueRecord(kk, mk, Gk, Qk, this.build(ck, Qk), hk)
      }
      queueRecord(kk, mk, Gk, Qk, ck, xk) {
        ck.then((ck => {
          if (this.pending.get(kk) !== mk) return;
          if (hk.J + (0, hk.Le)(ck.byteLength) > hk.$c) return void this.ringRefused(kk, mk, Gk, new Mk(`${Uk(Gk)}'s record is ${ck.byteLength-Hk.c} bytes, past the cmd ring's ${hk.$c}`), xk);
          const Jk = {
            file: kk,
            url: Gk,
            payload: ck,
            glb: Qk,
            attempt: mk
          };
          xk ? this.ready.unshift(Jk) : this.ready.push(Jk)
        }))
      }
      async fallBack(kk, mk, Gk, Qk) {
        var hk;
        let ck = null,
          xk = Qk;
        try {
          ck = await this.files.shippedUrl(kk)
        } catch (Hk) {
          xk = Hk
        }
        this.pending.get(kk) === mk && (null !== ck && ck !== Gk ? (null === (hk = this.onPackFileFailed) || void 0 === hk || hk.call(this, kk, Qk), mk.ask || this.drawn.get(kk) !== ck ? (mk.url = ck, mk.inPlaceOf = Gk, this.load(kk, mk, ck)) : this.pending.delete(kk)) : this.giveUp(kk, mk, Gk, xk))
      }
      ringRefused(kk, mk, Gk, Qk) {
        let hk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, xk.l)(Gk) ? this.fallBack(kk, mk, Gk, Qk): this.giveUp(kk, mk, Gk, Qk, hk)
      }
      giveUp(kk, mk, Gk, hk) {
        let ck = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: kk,
          url: Uk(Gk),
          error: hk,
          startup: this.startupLeft.has(kk)
        }), mk.ask || !this.drawn.has(kk) ? (0, Qk.O)(hk) ? this.queueRecord(kk, mk, Gk, jk, Promise.resolve((0, Hk.k)(kk, (0, Jk.g)(hk))), ck) : this.buildFile(kk, mk, Gk, jk, ck) : this.pending.delete(kk)
      }
      async resendIfChanged(kk) {
        var mk;
        if (0 !== (kk & xk.g)) return;
        let Gk;
        try {
          Gk = await this.wanted(kk)
        } catch {
          return
        }(null !== (mk = Gk.url) && void 0 !== mk ? mk : void 0) === this.drawn.get(kk) || this.pending.has(kk) || this.written.has(kk) || this.fetch(kk, this.Vj(kk, !1), Gk.url, Gk.inPlaceOf)
      }
      drain(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === kk) return;
        let Gk = 0,
          Qk = 0;
        for (; Qk < this.ready.length && Gk < 262144;) {
          const xk = this.ready[Qk];
          if (this.written.has(xk.file)) {
            Qk++;
            continue
          }
          const Jk = this.nextSeq;
          new DataView(xk.payload.buffer, xk.payload.byteOffset, xk.payload.byteLength).setUint32(Hk.d, Jk, !0);
          const jk = xk.attempt.held && xk.glb.byteLength > 0 && this.drawn.get(xk.file) === xk.url;
          if (kk(dk, jk ? 1 : 0, xk.payload)) {
            if (this.nextSeq = Jk >= Zk - 1 ? 1 : Jk + 1, this.ready.splice(Qk, 1), Gk += xk.payload.byteLength, this.pending.delete(xk.file), this.startupLeft.delete(xk.file), this.written.set(xk.file, {
                seq: Jk,
                url: xk.url,
                empty: 0 === xk.glb.byteLength,
                attempt: xk.attempt
              }), xk.glb.byteLength > 0) try {
              var hk;
              null === (hk = this.onWritten) || void 0 === hk || hk.call(this, xk.file, xk.glb)
            } catch (ck) {
              console.warn("ModelFeed: reading the file's images failed", ck)
            }
          } else {
            if (null === mk || 0 === xk.glb.byteLength || mk(xk.payload.byteLength)) return;
            this.ready.splice(Qk, 1);
            const kk = new Mk(`${Uk(xk.url)}'s record is ${xk.payload.byteLength-Hk.c} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(xk.file, xk.attempt, xk.url, kk, !0)
          }
        }
      }
    }

    function Xk(kk) {
      return new nk(`presentation refused ${Uk(kk)}`)
    }

    function Uk(kk) {
      return kk.startsWith("data:") ? `${kk.slice(0,Math.min(Math.max(kk.indexOf(","),5),64))},...` : kk
    }
  },
  41851: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      g: () => ck,
      h: () => Zk,
      l: () => Hk,
      p: () => dk,
      s: () => Jk
    });
    var Qk = Gk(3363),
      hk = Gk(6213);
    const ck = 2147483648,
      xk = 1073741824;

    function Hk(kk) {
      return kk.startsWith("data:")
    }

    function Jk(kk) {
      let {
        onTableFailed: mk,
        packUrl: Gk
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Qk = dk();
      Qk.catch((kk => {
        null === mk || void 0 === mk || mk(kk)
      }));
      const hk = async mk => (await Qk).fileUrl((mk & ~ck) >>> 0, kk);
      return {
        startup: [],
        url: async kk => {
          if (Gk && 0 === (kk & ck)) {
            const mk = await Qk,
              hk = mk.filePackName(kk),
              ck = null === hk || "lifeform" === mk.fileSource(kk) ? null : Gk(hk);
            if (null !== ck) return ck
          }
          return hk(kk)
        },
        shippedUrl: hk
      }
    }

    function dk() {
      return Gk.e(58).then((() => Gk(45258)))
    }
    async function Zk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return kk.startsWith("data:") ? (0, hk.e)(kk.slice(kk.indexOf(",") + 1), mk) : (0, Qk.H)(kk, {
        spare: mk
      })
    }
  },
  41855: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Jk,
      d: () => dk,
      h: () => ek,
      k: () => Mk,
      n: () => jk,
      r: () => nk
    });
    const Qk = 826427981,
      hk = 1,
      ck = 2,
      xk = 44,
      Hk = 58,
      Jk = 8,
      dk = 4;

    function Zk(kk, mk, Gk) {
      const hk = (new TextEncoder).encode(Gk),
        ck = Jk + 4 * (mk.length + 2),
        xk = new Uint8Array(ck + (hk.byteLength + 3 & -4)),
        Hk = new DataView(xk.buffer);
      return Hk.setUint32(0, kk, !0), Hk.setUint32(Jk, Qk, !0), mk.forEach(((kk, mk) => {
        Hk.setUint32(Jk + 4 * (mk + 1), kk, !0)
      })), Hk.setUint32(ck - 4, hk.byteLength, !0), xk.set(hk, ck), xk
    }

    function jk(kk, mk) {
      return Zk(kk, [ck], mk)
    }

    function Mk(kk, mk) {
      return Zk(kk, [hk, Hk], mk)
    }

    function nk(kk, mk) {
      return Zk(kk, [hk, xk], mk)
    }

    function ek(kk) {
      const mk = Jk;
      if (kk.byteLength < mk + 12) return !1;
      const Gk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
      return Gk.getUint32(mk, !0) === Qk && Gk.getUint32(mk + 4, !0) === hk && Gk.getUint32(mk + 8, !0) === xk
    }
  },
  41639: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      f: () => Zk,
      j: () => xk,
      k: () => Jk
    });
    var Qk = Gk(41421);
    class hk extends Error {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${kk}: the module trapped${Gk?" in an earlier call":""}: ${String(mk)}`, {
          cause: mk
        }), this.site = kk, this.trap = mk, this.earlier = Gk, this.name = "ModuleTrapError", mk instanceof Error && void 0 !== mk.stack && (this.stack = `${this.name}: ${this.message}\n${mk.stack}`)
      }
    }
    const ck = new WeakMap;

    function xk(kk) {
      return ck.has(kk)
    }

    function Hk(kk, mk) {
      ck.has(kk) || ck.set(kk, mk)
    }

    function Jk(kk, mk) {
      return !!(0, Qk.d)(mk) && (Hk(kk, mk), !0)
    }
    const dk = [
      ["error", kk => kk.error],
      ["unhandledrejection", kk => kk.reason]
    ];

    function Zk(kk, mk, Gk) {
      let xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return ck.has(kk) ? Promise.reject(new hk(mk, ck.get(kk), !0)) : new Promise(((ck, Jk) => {
        const Zk = Gk => {
            Hk(kk, Gk), nk(), Jk(new hk(mk, Gk))
          },
          jk = kk => {
            kk instanceof WebAssembly.RuntimeError ? Zk(kk) : (nk(), Jk(kk))
          },
          Mk = dk.map((kk => {
            let [mk, Gk] = kk;
            return [mk, kk => {
              const mk = Gk(kk);
              (0, Qk.d)(mk) && Zk(mk)
            }]
          })),
          nk = () => {
            for (const [kk, mk] of Mk) null === xk || void 0 === xk || xk.removeEventListener(kk, mk)
          };
        for (const [kk, mk] of Mk) null === xk || void 0 === xk || xk.addEventListener(kk, mk);
        let ek;
        try {
          ek = Gk()
        } catch (Xk) {
          return void jk(Xk)
        }
        ek.then((kk => {
          nk(), ck(kk)
        }), jk)
      }))
    }
  },
  41721: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => Ck,
      D: () => Rk,
      H: () => rk,
      K: () => Qm,
      M: () => Gm,
      P: () => hm,
      T: () => wk,
      W: () => tk,
      Y: () => ak,
      d: () => Ok,
      g: () => Kk,
      k: () => sk,
      o: () => yk,
      p: () => zk,
      t: () => Vk,
      u: () => Ak,
      x: () => Nk,
      y: () => Bk,
      z: () => Pk
    });
    var Qk = Gk(902),
      hk = Gk(7791),
      ck = Gk(41729),
      xk = Gk(41737);
    const Hk = 1,
      Jk = 18,
      dk = 19,
      Zk = 20,
      jk = 21,
      Mk = 22,
      nk = 25,
      ek = 23,
      Xk = 24,
      Uk = {
        [Hk]: "link",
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
        [Jk]: "retry linked",
        [dk]: "fallback linked",
        [Zk]: "fallback failed",
        [jk]: "link stalled",
        [Mk]: "link left pending",
        [ek]: "moved to general",
        [Xk]: "moved to unlit",
        [nk]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function gk(kk, mk, Gk) {
      return kk === Jk ? "program retry" : kk === Hk ? "program link" : kk === jk ? "program link stall" : kk === Mk ? "program link pending" : kk === nk ? "program preview link pending" : kk === dk || kk === Zk || kk === ek || kk === Xk ? `program ${mk} ${Gk}` : "program"
    }
    const lk = 6,
      pk = 7,
      qk = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [lk]: "meshes pack retry recovered",
        [pk]: "meshes pack retry failed"
      };

    function Ck(kk, mk) {
      return kk !== hk.x.RenderInternal ? null : mk === lk ? "recovered" : mk === pk ? "failed" : null
    }

    function Rk(kk, mk) {
      return void 0 !== kk && null !== mk && kk.includes("model code") ? `${mk} pack: ${kk}` : kk
    }

    function Pk(kk) {
      return "recovered" === kk ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const Lk = {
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
      ik = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      Ik = 13,
      Tk = 14,
      vk = 15,
      Sk = {
        [Ik]: "underwater twins path",
        [vk]: "underwater twins built"
      };

    function uk(kk) {
      return kk >>> 8 & 15
    }

    function Dk(kk) {
      var mk;
      return null !== (mk = Qk.Nb[kk - 1]) && void 0 !== mk ? mk : null
    }

    function ak(kk, mk) {
      if (kk !== hk.x.RenderSerialLinks || (255 & mk) !== Ik) return null;
      const Gk = uk(mk);
      if (0 === Gk) return "twins_on";
      const Qk = Dk(Gk);
      return null === Qk ? null : `twins_off_${Qk}`
    }

    function wk(kk) {
      var mk;
      const Gk = null === (mk = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== kk && void 0 !== kk ? kk : "")) || void 0 === mk ? void 0 : mk[1];
      return null !== Gk && void 0 !== Gk ? Gk : null
    }
    const Ek = {
        11: "none read after view",
        12: "some read after view"
      },
      Yk = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...Ek,
        ...Sk,
        [Tk]: "underwater twins tripped"
      },
      Ok = 16,
      Kk = 17,
      bk = 5;

    function tk(kk, mk, Gk) {
      return kk === hk.x.RenderSerialLinks && (mk & (1 << bk) - 1) === Gk ? mk >>> bk : null
    }

    function Bk(kk, mk) {
      return kk === hk.x.RenderSerialLinks && (255 & mk) === Tk
    }

    function Nk(kk, mk) {
      return kk === hk.x.RenderSerialLinks && (void 0 !== Sk[255 & mk] || null !== tk(kk, mk, Ok) || null !== tk(kk, mk, Kk))
    }
    const Wk = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function Vk(kk, mk) {
      return kk === hk.x.RenderSerialLinks && void 0 !== Ek[mk]
    }

    function zk(kk, mk) {
      return kk === hk.x.RenderInternal && (mk >>> 8 & 255) === Mk
    }

    function Ak(kk, mk) {
      return kk === hk.x.RenderInternal && (mk >>> 8 & 255) === nk
    }

    function yk(kk, mk) {
      return kk === hk.x.RenderSerialLinks && void 0 !== Wk[15 & mk]
    }
    const Fk = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function fk(kk, mk) {
      var Gk;
      return null !== (Gk = kk[mk]) && void 0 !== Gk ? Gk : (0, xk.c)(mk)
    }

    function rk() {
      return (0, xk.c)((0, ck.d)())
    }

    function sk(kk, mk) {
      switch (kk) {
        case hk.x.RenderSceneRowNotDrawn:
          return {
            words: ` ${fk(Lk,mk)}`, instance: String(mk), group: String(kk)
          };
        case hk.x.RenderChunkMeshNotDrawn: {
          const Gk = 0 === (128 & mk) ? "" : " shortage",
            Qk = mk >>> 8;
          return {
            words: ` ${fk(ik,127&mk)}${Gk}${0===Qk?"":` kind ${(0,xk.c)(Qk)}`}`,
            instance: String(mk),
            group: String(kk)
          }
        }
        case hk.x.RenderInternal: {
          const Gk = fk(qk, 255 & mk),
            Qk = mk >>> 8 & 255;
          if (0 === Qk) {
            const Qk = Ck(kk, mk);
            return null !== Qk ? {
              words: ` ${Gk}`,
              instance: String(mk),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: Qk
              }
            } : {
              words: ` ${Gk}`,
              instance: String(mk),
              group: String(kk)
            }
          }
          const hk = fk(Uk, Qk),
            ck = mk >>> 16;
          return {
            words: ` ${Gk} ${hk} program ${(0,xk.c)(ck)}`,
            instance: `${Gk} ${hk} ${ck}`,
            group: gk(Qk, hk, Gk),
            gpuDetails: {
              programFailure: hk,
              program: String(ck)
            }
          }
        }
        case hk.x.RenderSerialLinks: {
          if (yk(kk, mk)) {
            const kk = function(kk) {
              const mk = (mk, Gk) => (0, xk.c)(kk >>> mk & (1 << Gk) - 1),
                Gk = kk >>> 30 & 1 ? " restored" : "";
              return `link census ${Wk[15&kk]} linked ${mk(22,8)} failed ${mk(4,6)} retried ${mk(10,6)} fallback ${mk(16,6)}${Gk}`
            }(mk);
            return {
              words: ` ${kk}`,
              instance: String(15 & mk),
              group: "link census",
              gpuDetails: {
                linkCensus: kk
              }
            }
          }
          const Gk = 255 & mk;
          if (Gk === Tk || void 0 !== Sk[Gk]) {
            const hk = fk(Yk, Gk),
              ck = Gk === Tk ? function(kk) {
                var mk;
                const Gk = uk(kk),
                  hk = {
                    twinsTrip: null !== (mk = Dk(Gk)) && void 0 !== mk ? mk : String(Gk)
                  },
                  ck = Qk.Jb[(kk >>> 12 & 15) - 1];
                return void 0 !== ck && (hk.twinsCall = ck, hk.twinsCallMs = String(kk >>> 16)), hk
              }(mk) : void 0;
            return {
              words: ` ${hk}`,
              instance: String(Gk),
              group: String(kk),
              gpuDetails: {
                serialLinks: hk,
                ...ck
              },
              countContext: ck
            }
          }
          const hk = tk(kk, mk, Ok),
            ck = tk(kk, mk, Kk),
            Hk = null !== hk ? `underwater twins ready ${hk} ms after view` : null !== ck ? `underwater twins slowest step ${ck} ms` : fk(Yk, mk);
          return {
            words: ` ${Hk}`,
            instance: String(mk),
            group: String(kk),
            gpuDetails: {
              serialLinks: Hk
            }
          }
        }
        case hk.x.RenderGlErrorAfterRestore: {
          const Gk = fk(Fk, 65535 & mk),
            Qk = mk >>> 16,
            hk = 65535 !== Qk;
          return {
            words: ` ${Gk}${hk?` program ${(0,xk.c)(Qk)}`:""}`,
            instance: String(mk),
            group: String(kk),
            gpuDetails: hk ? {
              glError: Gk,
              program: String(Qk)
            } : {
              glError: Gk
            }
          }
        }
        default:
          return null
      }
    }
    const km = 2,
      mm = new Map;

    function Gm(kk) {
      let {
        group: mk,
        instance: Gk
      } = kk, Qk = mm.get(mk);
      return void 0 === Qk && (Qk = [], mm.set(mk, Qk)), !Qk.includes(Gk) && (Qk.length >= km || (Qk.push(Gk), !1))
    }

    function Qm() {
      return mm.size > 0
    }

    function hm() {
      mm.clear()
    }
  },
  41811: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Ik,
      c: () => wk
    });
    var Qk = Gk(5890),
      hk = Gk(5892),
      ck = Gk(2449),
      xk = Gk(27),
      Hk = Gk(6650),
      Jk = Gk(5823),
      dk = Gk(948),
      Zk = Gk(39),
      jk = (Gk(5861), Gk(5867));
    const Mk = "lowFullModelDraw";

    function nk() {
      const kk = (0, dk.x)(),
        mk = null === kk ? void 0 : function(kk) {
          return "adreno_6" === kk ? (0, jk.c)() ? .1 : 1 : "adreno_7" === kk ? .1 : void 0
        }(kk);
      return void 0 !== mk && function() {
        const kk = Zk.j.getItem(Mk);
        if ("number" === typeof kk && kk >= 0 && kk < 1) return kk;
        const mk = Math.random();
        return Zk.j.setItem(Mk, mk), mk
      }() >= mk
    }
    var ek = Gk(7791),
      Xk = Gk(41820),
      Uk = Gk(41824),
      gk = Gk(10376);

    function lk(kk, mk) {
      const Gk = Uk.q[mk.policy];
      if (void 0 !== mk.builtIn) return kk.setShaderPackPreset((0, Qk.f)(mk.builtIn, mk.plantless), Gk);
      const hk = (0, gk.c)(mk.variants);
      return kk.setShaderPack(hk.variantFlags, hk.hooks, hk.moduleCodes, (0, Uk.N)(mk.layers), Gk, mk.keepCircleShadows)
    }
    var pk = Gk(41830);
    const qk = 0,
      Ck = 1,
      Rk = 2,
      Pk = 3,
      Lk = 4,
      ik = "shaderPack:failedToCompile";
    class Ik extends Error {
      constructor(kk) {
        super(`the shader pack can't run in this game: ${kk}`), this.messageKey = kk, this.name = "ShaderPackJoinError"
      }
    }
    let Tk = !1;
    const vk = "strict";

    function Sk(kk) {
      var mk;
      return null !== (mk = kk.harnessPolicy) && void 0 !== mk ? mk : vk
    }
    class uk {
      constructor(kk) {
        this.deps = kk, this.pagePack = void 0, this.loaded = null, this.policy = vk, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = kk.load().catch((mk => (kk.warn("the shader pack could not load: the game draws without it", mk), {
          status: "none"
        }))).then((async kk => (this.loaded = kk, "active" === kk.status && (this.handOverToPreviews(kk.pack, Sk(kk)), this.policy = await this.homePolicy(kk), this.handOver()), kk)))
      }
      async join(kk) {
        this.leave();
        const mk = this.game,
          [Gk, ck] = await Promise.all([this.pagePack, this.policyOf(kk)]);
        if (mk !== this.game || "none" === Gk.status || Tk) return null;
        const xk = "active" === Gk.status ? (0, Qk.o)(Gk.pack, ck) : (0, hk.o)(Gk.variants, ck);
        if (xk && "active" === Gk.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (xk) {
          const kk = this.cantRun(Gk, ck);
          if (null !== kk) return kk
        } else if ("blocked" === Gk.status || null === this.packCore()) return null;
        return this.policy = ck, this.handOver(), xk && this.refused ? ik : (this.joined = !0, this.offInThisGame = !xk, null)
      }
      async joinWithoutGame() {
        this.leave();
        const kk = await this.pagePack;
        if ("active" !== kk.status || Tk) return;
        const mk = Sk(kk);
        mk !== this.policy && (this.policy = mk, this.handOver())
      }
      async replay(kk) {
        var mk;
        const Gk = this.join(kk);
        this.replayGame = this.game;
        const Qk = await Gk;
        null === Qk ? (await (null === (mk = this.deps.looks) || void 0 === mk ? void 0 : mk.ensure(this.joinedGlLook()).catch((kk => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", kk)
        }))), this.playable()) : this.deps.failInGame(Qk, !1)
      }
      cantRun(kk, mk) {
        const {
          noWebGpu: Gk
        } = this.deps, Qk = this.packCore();
        if ("blocked" === kk.status) {
          return "shaderPack:failedUnchecked" === kk.messageKey && null === Qk && Gk.noAdapter ? Gk.messageKey : kk.messageKey
        }
        return this.refused || this.failedPolicies.has(mk) ? ik : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !Tk
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const kk = this.codeInJoinedGame();
        return null === kk ? null : (0, pk.h)(kk, this.policy)
      }
      implInJoinedGame() {
        const kk = this.codeInJoinedGame();
        return null === kk ? null : (0, pk.d)(kk)
      }
      codeInJoinedGame() {
        var kk;
        return this.runsInJoinedGame() && "active" === (null === (kk = this.loaded) || void 0 === kk ? void 0 : kk.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(ik);
          else {
            null !== this.couldntRun ? this.notify(Hk.d, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [kk, mk] of this.fallbackPolicies) mk.has(this.policy) && this.notifyFallback(kk)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(kk) {
        for (const {
            code: mk,
            detail: Gk
          }
          of kk) {
          if (mk !== ek.x.RenderShaderPackNotRun) continue;
          const kk = 255 & Gk;
          if (null === this.deps.looks || kk === Pk) switch (kk) {
            case qk:
              this.refused = !0, this.failed();
              break;
            case Ck:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case Rk:
            case Lk: {
              const mk = kk === Lk ? "sky" : "model";
              let Gk = this.fallbackPolicies.get(mk);
              Gk || (Gk = new Set, this.fallbackPolicies.set(mk, Gk)), Gk.add(this.policy), this.playing && this.notifyFallback(mk);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (Tk) return;
        Tk = !0, this.deps.droppedToClassic();
        const {
          looks: kk,
          core: mk,
          previews: Gk
        } = this.deps, Qk = () => {
          for (const kk of [mk, Gk]) null !== kk && kk.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === kk) return void Qk();
        (async () => {
          for (let Gk = 1;; Gk++) try {
            return void await kk.ensure("classic")
          } catch (mk) {
            if (3 === Gk) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", mk);
            await (0, ck.e)(2e3)
          }
        })().finally(Qk)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(ik) : this.failedWhileJoining = !0)
      }
      fail(kk) {
        const mk = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(kk, mk)
      }
      notifyFallback(kk) {
        this.notified.has(kk) || (this.notified.add(kk), this.notify(Hk.h[kk].notice))
      }
      notify(kk, mk) {
        const Gk = this.game;
        this.deps.notify(kk, (() => Gk === this.game && this.joined), mk)
      }
      packCore() {
        const kk = this.loaded;
        return null === this.deps.looks || "active" === (null === kk || void 0 === kk ? void 0 : kk.status) && void 0 !== kk.pack.builtIn ? this.deps.core : null
      }
      handOver() {
        var kk;
        const mk = this.packCore();
        null !== mk && "active" === (null === (kk = this.loaded) || void 0 === kk ? void 0 : kk.status) && (lk(mk, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(kk, mk) {
        const {
          previews: Gk
        } = this.deps;
        null === Gk || null !== this.deps.looks && void 0 === kk.builtIn || lk(Gk, {
          ...kk,
          policy: mk
        })
      }
      homePolicy(kk) {
        const mk = this.deps.likelyGame();
        return null !== kk.harnessPolicy || null === mk ? Promise.resolve(Sk(kk)) : this.policyOf(mk)
      }
      policyOf(kk) {
        return this.deps.policyOf(kk).catch((kk => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", kk), vk)))
      }
    }
    const Dk = "wasmShaderPackNotice";
    let ak = !1;

    function wk(kk, mk, hk, ck, dk) {
      let Zk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const jk = Promise.all([Promise.resolve().then((() => Gk(5844))), Promise.resolve().then((() => Gk(5869)))]).then((mk => {
        let [{
          noteShaderPackPresetRenderer: Gk
        }, {
          noteShaderPackPresetV2Renderer: Qk,
          presetV2RendererOf: hk
        }] = mk;
        Gk((() => Promise.resolve(null !== kk && "webgpu" === (null === dk || void 0 === dk ? void 0 : dk.backend)))), Qk(hk(null !== kk, dk))
      })).catch((kk => {
        ck("the shader pack preset test could not load", kk)
      }));
      return ak || (ak = !0, xk.l.subscribe(Dk, (kk => {
        let {
          translationKey: mk,
          stillCurrent: Gk,
          reasonKey: Qk
        } = kk;
        Gk() && xk.l.Ij("chat", (0, Hk.j)(mk, Qk))
      }))), new uk({
        load: async () => (await jk, async function(kk, mk) {
          const {
            shaderPackPage: hk,
            harnessShaderPackMode: ck
          } = await Gk.e(162).then((() => Gk(42072))), xk = await hk.load();
          if ("active" !== xk.status) return xk;
          const {
            pack: Hk
          } = xk;
          if (void 0 !== Hk.builtIn) {
            if (null !== kk) {
              if (Tk) return {
                status: "none"
              };
              try {
                await kk.ensure("low")
              } catch (dk) {
                return mk("WebGL2's built-in Low look did not load: the page draws the default's", dk), {
                  status: "none"
                }
              }
            }
            const Gk = (0, Qk.m)(Hk.builtIn) && (null !== kk || nk());
            return {
              status: "active",
              pack: {
                builtIn: Hk.builtIn,
                plantless: Gk
              },
              harnessPolicy: ck()
            }
          }
          const {
            shaderPackTextures: Jk
          } = await Gk.e(163).then((() => Gk(10371)));
          return {
            status: "active",
            pack: {
              variants: Hk.variants,
              layers: Jk().layers,
              keepCircleShadows: Hk.keepCircleShadows
            },
            harnessPolicy: ck()
          }
        }(Zk, ck)),
        policyOf: Ek,
        likelyGame: Xk.l,
        core: kk,
        previews: mk,
        noWebGpu: hk,
        notify: (kk, mk, Gk) => {
          const Qk = {
            translationKey: kk,
            stillCurrent: mk,
            reasonKey: Gk
          };
          xk.l.Ij(Dk, Qk, !0)
        },
        failInGame: (kk, mk) => {
          mk && Promise.all([Gk.e(162), Gk.e(323)]).then((() => Gk(44116))).then((kk => {
            let {
              reportShaderPackFailedInGame: mk
            } = kk;
            mk()
          })).catch((kk => {
            ck("the shader pack's failure could not be reported", kk)
          })), xk.l.Ij(Hk.e, kk)
        },
        looks: Zk,
        droppedToClassic: () => {
          (0, Jk.h)(), Promise.all([Gk.e(162), Gk.e(323)]).then((() => Gk(44116))).then((kk => {
            let {
              reportLowDroppedToClassic: mk
            } = kk;
            mk()
          })).catch((kk => {
            ck("the built-in Low's drop to the default look could not be reported", kk)
          }))
        },
        warn: ck
      })
    }
    async function Ek(kk) {
      var mk;
      const [{
        shaderPackPage: Qk,
        harnessShaderPackMode: hk
      }, {
        getShaderPackPolicy: ck
      }] = await Promise.all([Gk.e(162).then((() => Gk(42072))), Gk.e(324).then((() => Gk(54234)))]);
      return await Qk.load(), null !== (mk = hk()) && void 0 !== mk ? mk : ck(kk)
    }
  },
  41863: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk,
      h: () => Uk,
      k: () => Jk,
      m: () => dk,
      o: () => Zk,
      p: () => Mk
    });
    var Qk = Gk(41499),
      hk = Gk(41868);
    const ck = "atlas:",
      xk = 3e4;
    class Hk extends Error {
      constructor(kk, mk) {
        super(`fetching ${kk} answered HTTP ${mk}`), this.url = kk, this.status = mk, this.name = "TerrainTextureFetchError"
      }
    }

    function Jk(kk) {
      if (!kk.startsWith(ck)) return null;
      const mk = Number(kk.slice(ck.length));
      return Number.isInteger(mk) && mk >= 0 ? mk : null
    }
    async function dk() {
      const kk = await Gk.e(9).then((() => Gk(39389)));
      return {
        atlasSheets: kk.blockAtlasUrls,
        texture: mk => {
          var Gk, Qk, ck;
          return null !== (Gk = null !== (Qk = null !== (ck = kk.animatedBlockTextures[mk]) && void 0 !== ck ? ck : kk.rotatedBlockTextures[mk]) && void 0 !== Qk ? Qk : hk.d[mk]) && void 0 !== Gk ? Gk : null
        }
      }
    }
    async function Zk(kk) {
      const mk = new AbortController,
        Gk = setTimeout((() => {
          mk.abort(new DOMException(`${kk} took over ${xk} ms`, "TimeoutError"))
        }), xk);
      let Qk;
      try {
        const Gk = await fetch(kk, {
          signal: mk.signal
        });
        if (!Gk.ok) throw new Hk(kk, Gk.status);
        Qk = await Gk.blob()
      } finally {
        clearTimeout(Gk)
      }
      const hk = await createImageBitmap(Qk, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return Mk(hk)
      } finally {
        hk.close()
      }
    }
    const jk = 8192;

    function Mk(kk) {
      const {
        width: mk,
        height: Gk
      } = kk, hk = Math.max(1, Math.min(Gk, jk)), ck = (0, Qk.i)(mk, hk, {
        willReadFrequently: !0
      });
      if (!ck) throw new Error("no 2D context to read the texture back");
      ck.globalCompositeOperation = "copy";
      const xk = new Uint8Array(mk * Gk * 4);
      for (let Qk = 0; Qk < Gk; Qk += hk) {
        const Hk = Math.min(hk, Gk - Qk);
        ck.drawImage(kk, 0, Qk, mk, Hk, 0, 0, mk, Hk), xk.set(ck.getImageData(0, 0, mk, Hk).data, Qk * mk * 4)
      }
      return {
        width: mk,
        height: Gk,
        pixels: xk
      }
    }
    async function nk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zk;
      const Qk = [],
        hk = await Promise.all(kk.map((async kk => {
          var hk, xk;
          const Hk = null !== (hk = null === (xk = mk.decoded) || void 0 === xk ? void 0 : xk.call(mk, kk)) && void 0 !== hk ? hk : null,
            dk = null === Hk ? function(kk, mk) {
              if (kk.startsWith(ck)) {
                var Gk;
                const Qk = Jk(kk);
                return null === Qk ? null : null !== (Gk = mk.atlasSheets[Qk]) && void 0 !== Gk ? Gk : null
              }
              return mk.texture(kk)
            }(kk, mk) : null,
            Zk = null !== Hk && void 0 !== Hk ? Hk : null === dk ? null : Gk(dk);
          if (null === Zk) return Qk.push({
            name: kk,
            url: dk,
            error: new Error(`no URL for terrain texture ${kk}`)
          }), null;
          try {
            const mk = await Zk;
            if (mk.pixels.byteLength !== mk.width * mk.height * 4) throw new Error(`decoded ${mk.pixels.byteLength} bytes for ${mk.width}x${mk.height} texels`);
            return {
              name: kk,
              texture: mk
            }
          } catch (jk) {
            return Qk.push({
              name: kk,
              url: dk,
              error: jk
            }), null
          }
        }))),
        xk = hk.filter((kk => null !== kk)),
        Hk = new Uint32Array(2 * xk.length);
      xk.forEach(((kk, mk) => {
        let {
          texture: Gk
        } = kk;
        Hk[2 * mk] = Gk.width, Hk[2 * mk + 1] = Gk.height
      }));
      return {
        handOver: {
          names: xk.map((kk => {
            let {
              name: mk
            } = kk;
            return mk
          })),
          textures: xk.map((kk => {
            let {
              texture: mk
            } = kk;
            return mk.pixels
          })),
          sizes: Hk
        },
        failures: Qk
      }
    }
    const ek = [2e3, 1e4, 3e4, 6e4, 12e4];

    function Xk() {}
    class Uk {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ek,
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = kk, this.retryMs = mk, this.keepBelow = Gk, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dk,
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Qk = ++this.started,
          hk = {
            decode: Gk.decode,
            wholeAtlas: Gk.wholeAtlas
          };
        return this.loadAndHandOver(mk, hk, kk, (() => {
          var kk;
          return Qk < this.landed || !1 === (null === (kk = Gk.wanted) || void 0 === kk ? void 0 : kk.call(Gk))
        }), {
          onTaken: (kk, Gk) => {
            this.landed = Qk, this.current = {
              mine: Qk,
              sources: mk,
              load: hk,
              Sj: kk,
              failed: Gk
            }
          }
        })
      }
      restore(kk) {
        var mk;
        const Gk = this.current;
        if (null === Gk) return Promise.resolve(null);
        if ((null === (mk = this.restoring) || void 0 === mk ? void 0 : mk.mine) === Gk.mine) return this.restoring.done;
        const Qk = {
          mine: Gk.mine,
          done: this.restoreLanded(Gk, kk).finally((() => {
            this.restoring === Qk && (this.restoring = null)
          }))
        };
        return this.restoring = Qk, Qk.done
      }
      async restoreLanded(kk, mk) {
        const Gk = () => this.landed !== kk.mine,
          {
            Sj: Qk
          } = kk;
        if (null !== Qk) return this.stopped() ? null : this.core.setTerrainTextures(Qk.names, Qk.textures, Qk.sizes);
        let hk = mk;
        for (let ck = 0;; ck++) {
          const mk = this.retryMs.at(ck),
            Qk = {
              allOrNothingExcept: void 0 === mk ? void 0 : kk.failed
            },
            xk = await this.loadAndHandOver(kk.sources, kk.load, hk, Gk, Qk);
          if (!1 !== xk || void 0 === mk || this.stopped()) return xk;
          if (hk = Xk, await new Promise((kk => {
              setTimeout(kk, mk)
            })), Gk()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(kk, mk, Gk, Qk) {
        let hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const ck = this.core.terrainTextureNames();
        var xk;
        if (0 === ck.length) return null === (xk = hk.onTaken) || void 0 === xk || xk.call(hk, null, new Set), !0;
        let Hk, dk;
        try {
          Hk = await kk(), dk = await nk(ck, Hk, mk.decode)
        } catch (Uk) {
          return Qk() ? null : (Gk({
            name: null,
            url: null,
            error: Uk
          }), !1)
        }
        if (Qk() || this.stopped()) return null;
        for (const Jk of dk.failures) Gk(Jk);
        const Zk = hk.allOrNothingExcept;
        if (void 0 !== Zk && dk.failures.some((kk => {
            let {
              name: mk
            } = kk;
            return null === mk || !Zk.has(mk)
          })) || !0 === mk.wholeAtlas && dk.failures.some((kk => {
            let {
              name: mk
            } = kk;
            return null === mk || null !== Jk(mk)
          }))) return !1;
        const {
          handOver: jk
        } = dk, Mk = function(kk) {
          return kk.textures.reduce(((kk, mk) => kk + mk.byteLength), 0)
        }(jk) < this.keepBelow, ek = this.core.setTerrainTextures(jk.names, jk.textures, jk.sizes, Mk ? void 0 : () => {
          !async function(kk, mk) {
            await mk;
            for (const {
                buffer: Qk
              }
              of kk) {
              const kk = Qk;
              var Gk;
              if (!kk.detached) null === (Gk = kk.transfer) || void 0 === Gk || Gk.call(kk, 0)
            }
          }(jk.textures, Hk.heldUntil)
        });
        if (ek) {
          var Xk;
          const kk = new Set(dk.failures.flatMap((kk => {
            let {
              name: mk
            } = kk;
            return null === mk ? [] : [mk]
          })));
          null === (Xk = hk.onTaken) || void 0 === Xk || Xk.call(hk, Mk ? jk : null, kk)
        }
        return ek
      }
    }
  },
  41876: (kk, mk, Gk) => {
    function Qk(kk) {
      return "fetch" === kk || "timeout" === kk || "integrity" === kk ? "download" : "browser"
    }
    Gk.d(mk, {
      c: () => hk,
      f: () => Jk,
      g: () => Zk,
      i: () => Hk,
      k: () => xk,
      n: () => dk,
      o: () => Qk,
      q: () => ck
    });
    const hk = "https://discord.gg/playbloxd";

    function ck(kk, mk) {
      return "download" === kk ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === kk || "noContext" === kk || "graphicsLost" === kk ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${kk}Title`,
        help: `wasmUnsupported:${kk}Help${mk?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: mk ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: mk ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === kk ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function xk(kk, mk) {
      return {
        ...ck(kk, mk),
        help: mk ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${kk}StillHelp`
      }
    }

    function Hk(kk) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${kk}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function Jk(kk, mk) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: mk ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: kk.code
        },
        discordLink: mk,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function dk() {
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

    function Zk(kk, mk, Gk) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: Gk ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: kk.reason
        },
        discordLink: null === kk.name,
        confirm: mk ? "general:reconnect" : kk.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  41729: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Jk,
      g: () => dk
    });
    var Qk = Gk(110),
      hk = Gk(6835);
    const ck = "webgpuPipeline";

    function xk(kk) {
      return kk.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let Hk = null;

    function Jk() {
      if (null === Hk) try {
        kk = (0, Qk.getBrowserName)(), mk = (0, Qk.getBrowserVersion)(), Gk = (0, Qk.getOperatingSystem)(), hk = (0, Qk.getOperatingSystemVersion)(), Hk = `${kk.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===mk?"unknown":xk(mk)}-${Gk}${void 0===hk?"":`_${xk(hk)}`}`
      } catch (ck) {
        console.warn("The user agent couldn't be read for its browser code", ck), Hk = "unknown"
      }
      var kk, mk, Gk, hk;
      return Hk
    }

    function dk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const mk = `WGPU-${Jk()}`,
        Qk = (kk, Qk) => {
          const {
            reason: xk,
            message: Hk
          } = Qk, Jk = String(Hk);
          if ((0, hk.z)(xk, Jk)) return;
          const dk = {
            pipeline: null !== kk && void 0 !== kk ? kk : "",
            reason: String(xk),
            browserMessage: Jk
          };
          Promise.resolve().then((() => Gk(41708))).then((kk => {
            let {
              reportCrash: Gk
            } = kk;
            Gk({
              kind: "coreError",
              code: mk,
              site: ck,
              fatal: !1,
              message: `${dk.pipeline} ${dk.reason}: ${dk.browserMessage}`,
              details: dk,
              error: Qk
            })
          })).catch((kk => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", kk)
          }))
        },
        xk = kk.createRenderPipelineAsync;
      kk.createRenderPipelineAsync = function(kk) {
        return xk.call(this, kk).catch((mk => {
          throw Qk(kk.label, mk), mk
        }))
      };
      const Hk = kk.createComputePipelineAsync;
      kk.createComputePipelineAsync = function(kk) {
        return Hk.call(this, kk).catch((mk => {
          throw Qk(kk.label, mk), mk
        }))
      }
    }
  },
  10376: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Tk,
      e: () => vk,
      h: () => Lk,
      k: () => Pk
    });
    var Qk = Gk(5892);
    const hk = 8,
      ck = 3,
      xk = 1,
      Hk = 2,
      Jk = 4,
      dk = 8,
      Zk = 16,
      jk = 32,
      Mk = 64,
      nk = 128,
      ek = 256,
      Xk = 512,
      Uk = 1024,
      gk = 2048,
      lk = 16384,
      pk = 32768,
      qk = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Qk.m, Qk.i];

    function Ck(kk) {
      if (!kk) return 0;
      const mk = qk.indexOf(kk);
      if (mk <= 0) throw new Error(`"${kk}" is not a shader pack hook function`);
      return mk
    }

    function Rk(kk) {
      if (0 === kk) return null;
      const mk = qk[kk];
      if (void 0 === mk) throw new Error(`${kk} is not a shader pack hook function id`);
      return mk
    }

    function Pk(kk) {
      const mk = Qk.c.length;
      return {
        strict: kk >= mk,
        program: Qk.c[kk % mk]
      }
    }

    function Lk(kk) {
      return Number(kk.strict) * Qk.c.length + Qk.c.indexOf(kk.program)
    }

    function ik(kk) {
      return "" === kk ? [] : kk.split(" ")
    }

    function Ik(kk) {
      if (null === kk) return 0;
      if (kk === Qk.m) return ek;
      if (kk === Qk.i) return Xk;
      throw new Error(`"${kk}" is not what bloxdSky calls`)
    }

    function Tk(kk) {
      const mk = {
        variantFlags: new Uint16Array(hk),
        hooks: new Uint8Array(hk * ck),
        moduleCodes: Array(hk).fill(""),
        reads: Array(2 * hk).fill("")
      };
      for (const Gk of kk) {
        const kk = Lk(Gk.key),
          Qk = (kk, mk) => null === Gk.hooks.surface || Gk.reads.fragment.includes(kk) ? 0 : mk;
        mk.variantFlags[kk] = (Gk.sceneDepth ? xk : 0) | (Gk.movesVertices ? Hk : 0) | (Gk.sunShadow ? Jk : 0) | (Gk.airShadow ? dk : 0) | (Gk.discards ? Zk : 0) | Qk("localPosition", jk) | Qk("enchantSpeed", Mk) | Qk("enchantTier", nk) | Ik(Gk.sky) | (Gk.noise ? Uk : 0) | (Gk.stars ? gk : 0) | (Gk.texel ? lk : 0) | (Gk.skyCells ? pk : 0), mk.hooks[kk * ck] = Ck(Gk.hooks.vertex), mk.hooks[kk * ck + 1] = Ck(Gk.hooks.surface), mk.hooks[kk * ck + 2] = Ck(Gk.hooks.light), mk.moduleCodes[kk] = Gk.moduleCode, mk.reads[2 * kk] = Gk.reads.vertex.join(" "), mk.reads[2 * kk + 1] = Gk.reads.fragment.join(" ")
      }
      if (kk.some((kk => void 0 !== kk.retryModuleCode))) {
        const Gk = Array(hk).fill("");
        for (const mk of kk) Gk[Lk(mk.key)] = mk.retryModuleCode ?? "";
        mk.moduleCodes.push(...Gk)
      }
      return mk
    }

    function vk(kk) {
      const {
        hooks: mk,
        moduleCodes: Gk,
        reads: jk
      } = kk;
      return Array.from(kk.variantFlags, ((kk, Mk) => {
        const nk = Mk * ck,
          qk = Gk[hk + Mk];
        return {
          key: Pk(Mk),
          hooks: {
            vertex: Rk(mk[nk]),
            surface: Rk(mk[nk + 1]),
            light: Rk(mk[nk + 2])
          },
          moduleCode: Gk[Mk],
          sceneDepth: 0 !== (kk & xk),
          sunShadow: 0 !== (kk & Jk),
          airShadow: 0 !== (kk & dk),
          movesVertices: 0 !== (kk & Hk),
          discards: 0 !== (kk & Zk),
          sky: 0 !== (kk & ek) ? Qk.m : 0 !== (kk & Xk) ? Qk.i : null,
          noise: 0 !== (kk & Uk),
          stars: 0 !== (kk & gk),
          texel: 0 !== (kk & lk),
          skyCells: 0 !== (kk & pk),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Gk[Mk]),
          reads: {
            vertex: ik(jk[2 * Mk]),
            fragment: ik(jk[2 * Mk + 1])
          },
          ...qk ? {
            retryModuleCode: qk
          } : {}
        }
      }))
    }
  },
  41824: (kk, mk, Gk) => {
    Gk.d(mk, {
      D: () => dk,
      E: () => Hk,
      F: () => Jk,
      J: () => xk,
      N: () => pk,
      O: () => Uk,
      P: () => gk,
      Q: () => lk,
      e: () => hk,
      h: () => Qk,
      k: () => Xk,
      o: () => nk,
      q: () => qk,
      s: () => Zk,
      w: () => jk,
      z: () => ck
    });
    const Qk = 3,
      hk = 0,
      ck = 1,
      xk = 2,
      Hk = {
        uniform: 3,
        Yn: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Jk = 10,
      dk = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Zk = {
        texture: 14,
        sampler: 15
      },
      jk = 256,
      Mk = "BloxdPackInputs",
      nk = "bloxdPackInputs",
      ek = [{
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
      Xk = 80;

    function Uk() {
      const kk = ek.map((kk => {
          let {
            name: mk,
            type: Gk
          } = kk;
          return `    ${mk}: ${Gk},\n`
        })).join(""),
        mk = `@group(${Qk})`,
        Gk = Zk;
      return `struct ${Mk} {\n${kk}}\n${mk} @binding(${hk}) var<uniform> ${nk}: ${Mk};\n${mk} @binding(${Gk.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${mk} @binding(${Gk.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function gk() {
      const kk = new Uint8Array(jk * jk * 4);
      for (let mk = 0; mk < kk.length; mk++) {
        let Gk = mk ^ mk >>> 16;
        Gk = Math.imul(Gk, 2146121005), Gk ^= Gk >>> 15, Gk = Math.imul(Gk, 2221713035), kk[mk] = (Gk ^ Gk >>> 16) >>> 24
      }
      return kk
    }

    function lk(kk, mk) {
      const Gk = new DataView(kk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Xk),
        [Qk, hk, ck, xk, Hk, Jk] = ek;
      Gk.setFloat32(Qk.offset, mk.seconds, !0), Gk.setUint32(hk.offset, mk.lit ? 1 : 0, !0);
      for (let dk = 0; dk < 3; dk++) Gk.setInt32(ck.offset + 4 * dk, mk.renderOffset[dk], !0), Gk.setFloat32(xk.offset + 4 * dk, mk.sunDirection[dk], !0), Gk.setFloat32(Hk.offset + 4 * dk, mk.eyePosition[dk], !0), Gk.setFloat32(Jk.offset + 4 * dk, mk.shadowDirection[dk], !0)
    }

    function pk(kk) {
      const mk = new Uint32Array(Math.max(1, kk.length));
      return kk.forEach(((kk, Gk) => {
        let {
          id: Qk,
          rotation: hk
        } = kk;
        mk[Gk] = 65535 & Qk | (3 & hk) << 16
      })), mk
    }
    const qk = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  41883: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Qk,
      d: () => ck,
      f: () => Jk,
      h: () => xk,
      i: () => hk
    });
    const Qk = /^alloc_failed (\d+) bytes$/;

    function hk(kk, mk) {
      return ck(kk, mk) ? `trap=alloc_failed ${mk} bytes` : `trap=${kk}`
    }

    function ck(kk, mk) {
      return "unreachable" === kk && mk > 0
    }

    function xk(kk, mk, Gk) {
      const Qk = function(kk) {
        return kk instanceof WebAssembly.RuntimeError ? /unreachable/i.test(kk.message) ? "unreachable" : /out of bounds/i.test(kk.message) ? "out_of_bounds" : "runtime_error" : (kk instanceof RangeError || kk instanceof Error && "InternalError" === kk.name) && /call stack|recursion/i.test(kk.message) ? "stack_overflow" : "js_error"
      }(kk);
      if ("unreachable" !== Qk) return {
        kind: Qk,
        panic: null,
        refusedBytes: 0
      };
      const hk = mk(),
        ck = Gk();
      return {
        kind: Qk,
        panic: ck > 0 ? null : hk,
        refusedBytes: ck
      }
    }
    const Hk = 300;

    function Jk(kk) {
      return kk.replace(/\s*\n\s*/g, " / ").slice(0, Hk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);