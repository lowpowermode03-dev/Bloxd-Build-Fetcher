export const id = 92;
export const ids = [84, 92, 128];
export const modules = {
  39161: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      g: () => KI,
      i: () => fI,
      l: () => GI,
      o: () => SI
    });
    var AI = eI(121),
      XI = eI(2303);
    const aI = ".bloxdreplay",
      KI = "application/octet-stream";

    function SI() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${aI}`
    }

    function fI() {
      return !(0, AI.isMobileApp)()
    }

    function GI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SI();
      return (0, XI.e)(new Blob([II], {
        type: KI
      }), LI), LI
    }
  },
  42675: (II, LI, eI) => {
    eI.d(LI, {
      e: () => yI,
      h: () => TI
    });
    var AI = eI(725),
      XI = eI(42),
      aI = eI(9938);
    const KI = "replayFileKeptForReload",
      SI = "replayFileKeptForReloadAt",
      fI = "replayFileKeptForReloadTab",
      GI = 3e5,
      uI = 5e3;
    async function yI(II, LI) {
      const eI = Date.now(),
        aI = {
          at: eI,
          bytes: II,
          source: LI
        },
        GI = await Promise.race([(async () => await XI.d.setItem(SI, eI) && XI.d.setItem(KI, aI))(), (0, AI.L)(uI).then((() => !1))]);
      GI || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const yI = {
        at: eI,
        my: GI
      };
      XI.j.setItem(fI, yI)
    }
    async function TI() {
      var II;
      const LI = XI.j.getItem(fI);
      null !== LI && XI.j.removeItem(fI);
      const eI = Date.now(),
        AI = await XI.d.getItem(SI),
        uI = null !== LI && eI - LI.at <= GI,
        yI = null !== LI && AI === LI.at;
      let TI = null;
      if (null !== AI && (yI || ("number" !== typeof AI || eI - AI > GI)) && (TI = uI && yI && LI.my ? await XI.d.getItem(KI) : null, await Promise.all([XI.d.removeItem(SI), XI.d.removeItem(KI)])), !uI) return null;
      if ((null === (II = TI) || void 0 === II ? void 0 : II.at) !== LI.at) throw new Error(aI.b.replayNotKept.text);
      return {
        bytes: TI.bytes,
        source: TI.source
      }
    }
  },
  42667: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI,
      f: () => aI,
      g: () => XI
    });
    const AI = [9];

    function XI(II) {
      return AI.includes(II)
    }

    function aI(II) {
      return null !== II && II >= 3 && II < AI[0]
    }
  },
  9938: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      e: () => GI,
      f: () => uI,
      h: () => fI
    });
    var AI = eI(29);
    const XI = 1500,
      aI = 1e3,
      KI = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      SI = new Set(Object.values(KI).filter((II => "Error" === II.type)).map((II => II.text)));

    function fI(II) {
      return II instanceof Error && SI.has(II.message) ? II.message : void 0
    }

    function GI(II) {
      AI.i.zy("hideBottomMessage", II.text)
    }

    function uI(II) {
      var LI;
      const eI = null !== (LI = II.timeoutMs) && void 0 !== LI ? LI : "Error" === II.type ? XI : aI;
      AI.i.zy("showBottomMessage", {
        message: II.text,
        timeoutLength: eI,
        type: II.type
      })
    }
  },
  7735: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      Howl: () => XI.Howl,
      Howler: () => XI.Howler,
      howlerOutput: () => fI,
      howlerResumed: () => wI,
      musicOutput: () => zI,
      readyAudioContext: () => UI,
      resumeHowler: () => CI,
      whenAudioOutput: () => JI
    });
    var AI, XI = eI(7740),
      aI = eI(1119),
      KI = eI(7046);
    const SI = XI.Howler,
      fI = SI;

    function GI() {
      var II, LI;
      if (SI.ctx || !SI.usingWebAudio || "undefined" === typeof AudioContext || !(0, KI.m)()) return;
      const eI = navigator.audioSession;
      let AI;
      "auto" === (null === eI || void 0 === eI ? void 0 : eI.type) && (eI.type = "ambient");
      try {
        AI = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const XI = AI.createGain();
      XI.gain.setValueAtTime(SI._muted ? 0 : null !== (II = SI._volume) && void 0 !== II ? II : 1, AI.currentTime), XI.connect(AI.destination), SI.ctx = AI, SI.masterGain = XI, null === (LI = SI._setup) || void 0 === LI || LI.call(SI)
    }
    SI._mobileUnloaded = !0;
    const uI = SI.volume.bind(XI.Howler);
    SI.volume = function() {
      return GI(), uI(...arguments)
    };
    const yI = SI.mute.bind(XI.Howler);
    SI.mute = II => (GI(), yI(II));
    const TI = XI.Howl.prototype,
      HI = TI.init;
    TI.init = function(II) {
      return GI(), HI.call(this, II)
    };
    let vI = [];
    const cI = SI._setup;

    function JI(II) {
      SI.ctx && SI.masterGain ? II() : vI.push(II)
    }

    function BI() {
      for (; SI._html5AudioPool.length < SI.html5PoolSize;) {
        const II = new Audio;
        II._unlocked = !0, SI._releaseHtml5Audio(II)
      }
      for (const LI of SI._howls)
        if (!LI._webAudio)
          for (const eI of LI._getSoundIds()) {
            var II;
            const AI = null === (II = LI._soundById(eI)) || void 0 === II ? void 0 : II._node;
            AI && !AI._unlocked && (AI._unlocked = !0, AI.load())
          }
    }
    SI._setup = function() {
      if (null === cI || void 0 === cI || cI.call(this), SI.ctx && SI.masterGain && vI.length > 0) {
        const LI = vI;
        vI = [];
        for (const eI of LI) try {
          eI()
        } catch (II) {
          console.error("Audio output waiter failed", II)
        }
      }
    }, (0, KI.m)() && (SI._unlockAudio = () => {
      const II = SI.ctx;
      if (SI._audioUnlocked || !II) return;
      SI.autoUnlock = !1;
      const LI = II.createBuffer(1, 1, 22050);
      SI._scratchBuffer = LI;
      const eI = new AbortController;
      let AI = "afterPaint";
      const XI = () => {
          var AI;
          if (SI._audioUnlocked) return;
          null === (AI = SI._autoResume) || void 0 === AI || AI.call(SI);
          const XI = II.createBufferSource();
          XI.buffer = LI, XI.connect(II.destination), XI.start(0), II.resume().catch((() => {})), XI.onended = () => {
            XI.disconnect(0), SI._audioUnlocked = !0, eI.abort();
            for (const II of SI._howls) II._emit("unlock")
          }
        },
        fI = () => {
          BI(), XI()
        },
        GI = LI => {
          if (BI(), "inTap" === AI) {
            if ("running" === II.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), XI()
          } else "afterPaint" === AI && (AI = "queued", (0, aI.e)(LI.timeStamp, (() => {
            AI = "inTap", XI()
          })))
        };
      for (const aI of ["touchstart", "touchend"]) document.addEventListener(aI, fI, {
        capture: !0,
        signal: eI.signal
      });
      for (const aI of KI.e) document.addEventListener(aI, GI, {
        capture: !0,
        signal: eI.signal
      })
    });
    let hI = 0;
    const pI = null === (AI = SI._autoSuspend) || void 0 === AI ? void 0 : AI.bind(XI.Howler);

    function zI() {
      UI();
      const {
        ctx: II,
        masterGain: LI
      } = SI;
      return II && LI ? {
        ctx: II,
        destination: LI,
        holdAwake: II => {
          var LI, eI;
          (hI += II ? 1 : -1, II) ? null === (LI = SI._autoResume) || void 0 === LI || LI.call(SI): null === (eI = SI._autoSuspend) || void 0 === eI || eI.call(SI)
        },
        sleep: () => {
          var LI;
          if (hI > 0 || "suspending" === SI.state || "running" !== II.state) return;
          dI(), null === (LI = SI._autoSuspend) || void 0 === LI || LI.call(SI);
          const eI = SI._suspendTimer;
          if (null === eI || void 0 === eI) return;
          clearTimeout(eI), SI._suspendTimer = null, SI.state = "suspending";
          const AI = () => {
            var II, LI;
            (SI.state = "suspended", SI._resumeAfterSuspend) && (delete SI._resumeAfterSuspend, null === (II = SI._autoResume) || void 0 === II || II.call(SI), null === (LI = SI._autoSuspend) || void 0 === LI || LI.call(SI))
          };
          II.suspend().then(AI, AI)
        },
        wake: CI
      } : null
    }

    function dI() {
      SI._suspendTimer && (clearTimeout(SI._suspendTimer), SI._suspendTimer = null)
    }

    function CI() {
      const II = SI.ctx;
      if (II && "running" !== II.state) {
        if ("suspending" === SI.state) return SI._resumeAfterSuspend = !0, void II.resume().catch((() => {}));
        dI(), II.resume().then(mI, (() => {}))
      }
    }

    function wI() {
      "suspending" !== SI.state ? mI() : SI._resumeAfterSuspend = !0
    }

    function mI() {
      var II;
      SI.state = "running";
      for (const LI of SI._howls) LI._emit("resume");
      null === (II = SI._autoSuspend) || void 0 === II || II.call(SI)
    }

    function UI() {
      var II;
      (SI.volume(), SI.ctx && SI.autoUnlock) && (null === (II = SI._unlockAudio) || void 0 === II || II.call(SI))
    }
    pI && (SI._autoSuspend = () => hI > 0 ? XI.Howler : pI()), Promise.all([eI.e(259), eI.e(258)]).then((() => eI(13265))).catch((II => {
      console.error("Button click sound failed to load", II)
    }))
  },
  54250: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI,
      e: () => XI
    });
    const AI = ["recording", "freecam", "keyframe"];

    function XI() {
      const II = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(II[1]) << 32n | BigInt(II[0])
    }
  },
  65308: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      HOLD_TIMEOUT_MS: () => GI,
      ReplayViewer: () => yI
    });
    var AI = eI(9938),
      XI = eI(42675),
      aI = eI(42667),
      KI = eI(7060),
      SI = eI(7670),
      fI = eI(54250);
    const GI = 1e4,
      uI = new Set(["zH"]);
    class yI {
      constructor(II) {
        var LI;
        this.deps = II, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (LI = II.now) && void 0 !== LI ? LI : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== SI.fd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get held() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? AI.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(II, LI) {
        var eI, aI, KI, fI;
        const {
          client: GI
        } = this.deps;
        if (!this.playback) {
          if (!GI.setPlayback(!0)) throw new Error(AI.b.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const uI = this.epoch;
        let yI;
        try {
          var TI;
          yI = await GI.open(II, (() => (0, XI.e)(II, LI)), null !== (TI = LI.followEntityId) && void 0 !== TI ? TI : null)
        } finally {
          this.loadingOpens--
        }
        if (uI !== this.epoch && "reloading" !== yI) throw new Error(AI.b.coreStopped.text);
        if ("opening" !== yI) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const II = function(II) {
            switch (II) {
              case "reloading":
                return null;
              case "stopped":
              case SI.Vc.ModuleTrap:
                return AI.b.coreStopped;
              case SI.Vc.ModuleLoad:
                return AI.b.viewerLoadFailed;
              case SI.Vc.TooLarge:
                return AI.b.cantOpen
            }
          }(yI);
          if (null === II) return;
          throw new Error(II.text)
        }
        return this.rejectSave(new Error(AI.b.saveClosed.text)), this.fileName = null !== (eI = null !== (aI = LI.fileName) && void 0 !== aI ? aI : null === (KI = LI.fileHandle) || void 0 === KI ? void 0 : KI.name) && void 0 !== eI ? eI : null, this.fileHandle = null !== (fI = LI.fileHandle) && void 0 !== fI ? fI : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((II, LI) => {
          this.pendingOpen = {
            resolve: II,
            reject: LI
          }
        }))
      }
      play() {
        this.holds.has("zH") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("zH")
      }
      seek(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eI = this.lastView;
        null !== eI && (LI || II < eI.gy) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(II, LI)
      }
      setSpeed(II) {
        this.deps.client.setSpeed(II)
      }
      setCameraMode(II) {
        this.deps.client.setCameraMode(II)
      }
      cycleCameraMode() {
        const II = this.lastView;
        null !== II && II.state !== SI.fd.None && this.setCameraMode(fI.c[(fI.c.indexOf(II.cameraMode) + 1) % fI.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(II) {
        this.edited(this.deps.client.setKeyframe(II))
      }
      moveKeyframe(II, LI) {
        this.edited(this.deps.client.moveKeyframe(II, LI))
      }
      deleteKeyframes(II, LI) {
        this.edited(this.deps.client.deleteKeyframes(II, LI))
      }
      setMark(II) {
        let {
          edit: LI = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const eI = this.deps.client.setMark(II);
        LI && this.edited(eI)
      }
      crop(II, LI) {
        return !(LI <= II) && (null !== this.pendingSave ? (this.deps.notify(AI.b.saveBusy), !1) : !!this.deps.client.crop(II, LI) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(AI.b.saveBusy.text)) : new Promise(((II, LI) => {
          const eI = {
            resolve: II,
            reject: LI
          };
          this.pendingSave = eI, this.editsAtSave = this.edits, this.deps.client.save((0, fI.e)()).then((II => {
            this.pendingSave === eI && this.saveStarted(II)
          }), (II => {
            this.pendingSave === eI && this.rejectSave(II instanceof Error ? II : new Error(String(II)))
          }))
        }))
      }
      saveStarted(II) {
        switch (II) {
          case "sealing":
            return;
          case "busy":
            return void this.saveFailed(!0);
          case "refused":
            return void(this.saveRefused = !0);
          case "tooLarge":
            return void this.saveFailed(!1)
        }
      }
      markSaved(II, LI) {
        var eI, AI;
        this.fileHandle = II, this.fileName = null !== (eI = null !== (AI = null === II || void 0 === II ? void 0 : II.name) && void 0 !== AI ? AI : LI) && void 0 !== eI ? eI : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(AI.b.coreStopped.text)), this.rejectSave(new Error(AI.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var II, LI, eI;
        const AI = this.deps.client.view(),
          XI = AI !== this.lastView;
        this.lastView = AI, this.opening && null !== AI && AI.state !== SI.fd.None && AI.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, KI.e)()), this.cropAsked ? (this.cropAsked = !1, null !== AI && AI.state === SI.fd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== AI && AI.state !== SI.fd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const aI = 0 === this.settleFrames && 0 === (null !== (II = null === (LI = (eI = this.deps).meshPending) || void 0 === LI ? void 0 : LI.call(eI)) && void 0 !== II ? II : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && aI && this.release("opening"), this.holds.has("seek") && aI && this.release("seek"), this.holds.has("crop") && !this.cropRunning && aI && this.release("crop");
        const fI = this.now();
        for (const [KI, SI] of this.holds) !uI.has(KI) && fI - SI >= GI && this.release(KI);
        this.saveRefused && !this.cropping && this.saveFailed(!1), XI && this.deps.onChange()
      }
      cropped() {
        (0, KI.e)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(II) {
        switch (II.reason) {
          case SI.Vc.TooLarge:
            break;
          case SI.Vc.Open:
          case SI.Vc.NothingStaged: {
            this.opening = !1, this.release("opening");
            const LI = (0, aI.f)(II.version) ? AI.b.replayTooOld : AI.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(LI), this.settleOpen(new Error(LI.text));
            break
          }
          case SI.Vc.Crop:
            if (II.code === SI.Sc.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(AI.b.cropFailed);
            break;
          case SI.Vc.ModuleTrap:
          case SI.Vc.ModuleLoad:
          case SI.Vc.Port:
            this.moduleEnded(II.reason === SI.Vc.ModuleTrap ? AI.b.coreStopped : AI.b.cantOpen);
            break;
          case SI.Vc.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${II.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(II) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(II), this.settleOpen(new Error(II.text))
      }
      saveDone(II) {
        const LI = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === LI || void 0 === LI || LI.resolve(II)
      }
      saveFailed(II) {
        this.rejectSave(new Error(II ? AI.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(II) {
        II && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(AI.b.cropBusy.text)) : this.deps.notify(AI.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(II) {
        const LI = this.pendingOpen;
        this.pendingOpen = null, null === II ? null === LI || void 0 === LI || LI.resolve() : null === LI || void 0 === LI || LI.reject(II)
      }
      rejectSave(II) {
        const LI = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === LI || void 0 === LI || LI.reject(II)
      }
      hold(II) {
        const LI = 0 === this.holds.size;
        this.holds.set(II, this.now()), LI && this.deps.setHoldDraws(!0)
      }
      release(II) {
        this.holds.delete(II) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  65303: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      MESH_TAIL_MS: () => VI,
      PLAY_START_TIMEOUT_MS: () => QI,
      startWasmReplayVideoExport: () => xI
    });
    var AI = eI(2303),
      XI = eI(1736),
      aI = eI(73),
      KI = eI(1309),
      SI = eI.n(KI),
      fI = eI(1853),
      GI = eI(1559),
      uI = eI(121);
    const yI = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      TI = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function HI(II) {
      return "webm" === II ? yI : TI
    }

    function vI(II) {
      for (const LI of II)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(LI)) return LI;
      return null
    }

    function cI(II) {
      return null !== vI(HI(II))
    }
    var JI = eI(1533),
      BI = eI(1336);
    const hI = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function pI() {
      return cI("webm") ? "webm" : cI("mp4") ? "mp4" : "webm"
    }

    function zI(II) {
      let {
        cards: LI
      } = II;
      return (0, BI.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: LI.map((II => (0, BI.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, BI.jsx)(JI.b, {
            level: 2,
            className: SI()("ReplayVideoExportOptionCard", {
              Selected: II.selected,
              Disabled: II.disabled
            }),
            onClick: () => {
              II.disabled || II.onSelect()
            },
            children: (0, BI.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, BI.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: II.label
              }), (0, BI.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: II.description
              })]
            })
          }), II.disabled && II.disabledReason && (0, BI.jsx)(JI.b, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: II.disabledReason
          })]
        }, II.id)))
      })
    }
    const dI = (0, aI.memo)((function(II) {
      let {
        hasPlaybackMark: LI,
        canIncludeUi: eI,
        includeUiDisabledReason: AI,
        selectionRef: XI,
        closePopup: KI
      } = II;
      const SI = cI("webm") || cI("mp4"),
        [yI, TI] = (0, aI.useState)(pI),
        [HI, vI] = (0, aI.useState)(eI),
        JI = SI && cI(yI);
      if (!SI) {
        const II = (0, uI.isMobile)() ? "screen recording" : "OBS";
        return (0, BI.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, BI.jsx)(GI.c, {
            children: "Can't export video"
          }), (0, BI.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${II}.`
          }), (0, BI.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, BI.jsx)(fI.N, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                XI.options = null, KI()
              },
              children: "Close"
            })
          })]
        })
      }
      const dI = LI ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        CI = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !HI,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            vI(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: HI,
          disabled: !eI,
          disabledReason: AI,
          onSelect: () => {
            vI(!0)
          }
        }],
        wI = hI.map((II => {
          const LI = cI(II.id);
          return {
            id: II.id,
            label: II.label,
            description: II.description,
            selected: yI === II.id,
            disabled: !LI,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              TI(II.id)
            }
          }
        }));
      return (0, BI.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, BI.jsx)(GI.c, {
          children: "Export video?"
        }), (0, BI.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: dI
        }), (0, BI.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, BI.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, BI.jsx)(zI, {
            cards: CI
          })]
        }), (0, BI.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, BI.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, BI.jsx)(zI, {
            cards: wI
          })]
        }), (0, BI.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, BI.jsx)(fI.k, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !JI,
            onClick: () => {
              XI.options = {
                format: yI,
                includeUi: eI && HI
              }, KI()
            },
            children: "Export"
          }), (0, BI.jsx)(fI.N, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              XI.options = null, KI()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var CI = eI(39161),
      wI = eI(9938),
      mI = eI(7735),
      UI = eI(7069),
      sI = eI(7060);
    let WI = null;

    function FI() {
      return function() {
        const II = (0, sI.c)();
        for (const {
            group: LI,
            dataAttr: eI
          }
          of UI.e)
          if (eI && II[LI]) return !0;
        return !1
      }() ? function() {
        var II;
        return "function" === typeof(null === (II = navigator.mediaDevices) || void 0 === II ? void 0 : II.getDisplayMedia)
      }() ? {
        canIncludeUi: !0,
        includeUiDisabledReason: null
      } : {
        canIncludeUi: !1,
        includeUiDisabledReason: "Not supported on this device"
      } : {
        canIncludeUi: !1,
        includeUiDisabledReason: "No UI to include"
      }
    }
    async function lI(II, LI, eI) {
      return II ? async function() {
        const II = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const LI of II.getAudioTracks()) LI.stop(), II.removeTrack(LI);
        return II
      }(): LI().captureStream(Math.max(1, Math.round(eI)))
    }
    var nI = eI(44046);
    let DI = !1;

    function OI(II) {
      II.holdInput(!1), (0, nI.e)(!1)
    }
    async function MI(II) {
      var LI, eI;
      if ((0, nI.c)() || DI) return;
      const aI = II();
      if (!aI) return;
      if (!(0, CI.i)()) return void XI.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: wI.b.appCantSave.text,
        confirmText: "OK"
      });
      DI = !0;
      let KI = null;
      const SI = aI.playbackMarkInTick,
        {
          canIncludeUi: fI,
          includeUiDisabledReason: GI
        } = FI();
      try {
        KI = await async function(II) {
          let {
            hasPlaybackMark: LI,
            canIncludeUi: eI,
            includeUiDisabledReason: AI
          } = II;
          const aI = {
              options: null
            },
            KI = XI.NotificationProvider.showCustomPopup({
              body: II => (0, BI.jsx)(dI, {
                hasPlaybackMark: LI,
                canIncludeUi: eI,
                includeUiDisabledReason: AI,
                selectionRef: aI,
                closePopup: II
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await KI.getResult() ? null : aI.options
        }({
          hasPlaybackMark: null !== SI,
          canIncludeUi: fI,
          includeUiDisabledReason: GI
        })
      } finally {
        DI = !1
      }
      if (!KI) return;
      const uI = null !== (LI = null === (eI = aI.startFailure) || void 0 === eI ? void 0 : eI.call(aI)) && void 0 !== LI ? LI : null;
      if (null !== uI) return void XI.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: uI
      });
      if (! function(II) {
          return !(0, nI.c)() && ((0, nI.e)(!0), II.holdInput(!0), !0)
        }(aI)) return;
      let yI = null;
      try {
        yI = await lI(KI.includeUi, (() => aI.canvas()), aI.zT)
      } catch (sI) {
        return console.error("Failed to create video stream for export", sI), OI(aI), void XI.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: sI instanceof Error ? sI.message : "Could not start capture."
        })
      }
      let TI = null;
      const cI = [];
      let JI = null,
        hI = null;
      try {
        var pI, zI, UI;
        TI = aI.playbackSpeed(), aI.closeViewer(), aI.setPlaybackSpeed(1), aI.pause(), aI.seekToTick(null !== SI && void 0 !== SI ? SI : 0);
        const II = await async function() {
          const II = mI.Howler.masterGain;
          if (!mI.Howler.ctx || !II) return null;
          await mI.Howler.ctx.resume();
          const LI = mI.Howler.ctx.createMediaStreamDestination();
          II.connect(LI), WI = LI;
          const [eI] = LI.stream.getAudioTracks();
          return null !== eI && void 0 !== eI ? eI : null
        }();
        hI = new MediaStream;
        for (const AI of yI.getVideoTracks()) hI.addTrack(AI);
        II && hI.addTrack(II);
        const LI = function(II) {
          const LI = vI(HI(II));
          if (!LI) throw new Error(`No MediaRecorder mime type available for ${II}`);
          return LI
        }(KI.format);
        JI = new MediaRecorder(hI, {
          mimeType: LI,
          videoBitsPerSecond: 8e6
        }), JI.ondataavailable = II => {
          II.data.size > 0 && cI.push(II.data)
        };
        const eI = new Promise((II => {
          JI.onstop = () => {
            II()
          }
        }));
        await (null === (pI = aI.seekSettled) || void 0 === pI ? void 0 : pI.call(aI));
        const [fI] = yI.getVideoTracks();
        JI.start(250), aI.play();
        const GI = await
        function(II, LI, eI) {
          return new Promise((AI => {
            let XI = !1;
            const aI = II => {
                XI || (XI = !0, SI(), LI.removeEventListener("ended", KI), AI(II))
              },
              KI = () => {
                aI("captureLost")
              },
              SI = II.watchPlayback((() => {
                II.isPlaying() || aI("completed")
              }));
            LI.addEventListener("ended", KI), eI.onerror = () => {
              aI("recorderError")
            }, "ended" !== LI.readyState ? II.isPlaying() || aI("completed") : aI("captureLost")
          }))
        }(aI, fI, JI);
        if (aI.pause(), "inactive" !== JI.state && JI.stop(), await eI, "captureLost" === GI) return void XI.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === GI) return void XI.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const uI = null !== (zI = null === (UI = aI.playbackFailure) || void 0 === UI ? void 0 : UI.call(aI)) && void 0 !== zI ? zI : null;
        if (null !== uI) return void XI.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${uI} Nothing was saved.`
        });
        const BI = new Blob(cI, {
          type: LI
        });
        BI.size > 0 ? (0, AI.e)(BI, function(II, LI) {
          const eI = function(II) {
            return "mp4" === II ? "mp4" : "webm"
          }(LI);
          if (II) return `${II.replace(/\.bloxdreplay$/i,"")}.${eI}`;
          return `bloxd-replay-${Date.now()}.${eI}`
        }(aI.fileName(), KI.format)) : XI.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (sI) {
        console.error("Replay video export failed", sI), XI.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: sI instanceof Error ? sI.message : "Something went wrong while exporting."
        })
      } finally {
        if (JI && "inactive" !== JI.state) try {
          JI.stop()
        } catch (sI) {
          console.error("Failed to stop MediaRecorder", sI)
        }! function() {
          const II = mI.Howler.masterGain;
          if (WI && II) {
            try {
              II.disconnect(WI)
            } catch (sI) {
              console.error("Failed to disconnect Howler export tee", sI)
            }
            WI = null
          } else WI = null
        }();
        for (const II of yI.getTracks()) II.stop();
        if (hI)
          for (const II of hI.getTracks()) II.stop();
        null !== TI && aI.setPlaybackSpeed(TI), aI.pause(), OI(aI), aI.reopenViewer()
      }
    }
    var NI = eI(65308),
      ZI = eI(7670),
      jI = eI(4106);
    const QI = NI.HOLD_TIMEOUT_MS + 5e3,
      iI = 50,
      VI = 200;

    function EI(II) {
      var LI;
      return (null === (LI = II.view) || void 0 === LI ? void 0 : LI.state) === ZI.fd.Cropping || II.held.includes("crop")
    }

    function xI(II) {
      return MI((() => function(II) {
        var LI, eI, AI, XI, aI, KI;
        const SI = II.viewer(),
          fI = null !== (LI = null === SI || void 0 === SI ? void 0 : SI.view) && void 0 !== LI ? LI : null,
          GI = II.canvas();
        if (!SI || !fI || fI.state === ZI.fd.None || 0 === fI.totalTicks || !GI || EI(SI)) return null;
        const uI = null !== (eI = II.now) && void 0 !== eI ? eI : () => performance.now(),
          yI = SI.id,
          TI = () => {
            const LI = II.viewer();
            return LI === SI && LI.id === yI && LI.isOpen ? LI : null
          },
          HI = Math.min(null !== (AI = null === (XI = fI.mark) || void 0 === XI ? void 0 : XI.outTick) && void 0 !== AI ? AI : 1 / 0, fI.totalTicks - 1);
        let vI = null,
          cI = !1;
        const JI = () => {
          var II, LI;
          return (null === (II = TI()) || void 0 === II || null === (LI = II.view) || void 0 === LI ? void 0 : LI.state) === ZI.fd.Playing
        };
        return {
          zT: ZI.ud,
          playbackMarkInTick: null !== (aI = null === (KI = fI.mark) || void 0 === KI ? void 0 : KI.inTick) && void 0 !== aI ? aI : null,
          startFailure: () => {
            const II = TI();
            return null === II ? "Another replay opened. Export it again from there." : EI(II) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var II, LI;
            return null !== (II = null === (LI = TI()) || void 0 === LI ? void 0 : LI.fileName) && void 0 !== II ? II : null
          },
          playbackSpeed: () => {
            var II, LI, eI;
            return null !== (II = null === (LI = TI()) || void 0 === LI || null === (eI = LI.view) || void 0 === eI ? void 0 : eI.speed) && void 0 !== II ? II : 1
          },
          setPlaybackSpeed: II => {
            var LI;
            null === (LI = TI()) || void 0 === LI || LI.setSpeed(II)
          },
          play: () => {
            var II;
            cI = !1, vI = uI(), null === (II = TI()) || void 0 === II || II.play()
          },
          pause: () => {
            var II;
            null === (II = TI()) || void 0 === II || II.pause()
          },
          seekToTick: II => {
            var LI;
            null === (LI = TI()) || void 0 === LI || LI.seek(II, !0)
          },
          seekSettled: () => new Promise((II => {
            const LI = setInterval((() => {
              const eI = TI();
              null === eI ? (clearInterval(LI), II()) : eI.held.includes("seek") || (clearInterval(LI), setTimeout(II, VI))
            }), iI)
          })),
          isPlaying: () => {
            var II, LI, eI;
            return null !== vI && null !== TI() && (!!JI() || !cI && (null !== (II = null === (LI = TI()) || void 0 === LI || null === (eI = LI.view) || void 0 === eI ? void 0 : eI.gy) && void 0 !== II ? II : 0) < HI && uI() - vI < QI)
          },
          watchPlayback: LI => {
            const eI = II.watchViewer((() => {
                cI ||= null !== vI && JI(), LI()
              })),
              AI = setTimeout(LI, QI + 1);
            return () => {
              clearTimeout(AI), eI()
            }
          },
          playbackFailure: () => {
            var II, LI;
            const eI = TI();
            return null === eI ? "The replay closed before the video finished." : (null !== (II = null === (LI = eI.view) || void 0 === LI ? void 0 : LI.gy) && void 0 !== II ? II : 0) >= HI ? null : cI ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => GI,
          closeViewer: () => {
            II.requestViewer("close")
          },
          reopenViewer: () => {
            II.requestViewer("open")
          },
          holdInput: jI.f
        }
      }(II)))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);