export const id = 92;
export const ids = [84, 92, 126];
export const modules = {
  38801: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE,
      c: () => lE,
      e: () => DE,
      f: () => qE,
      g: () => UE
    });
    var uE = XE(129),
      OE = XE(2401);
    const pE = ".bloxdreplay",
      lE = "application/octet-stream";

    function UE() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${pE}`
    }

    function DE() {
      return !(0, uE.isMobileApp)()
    }

    function qE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UE();
      return (0, OE.b)(new Blob([EE], {
        type: lE
      }), mE), mE
    }
  },
  42277: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => IE,
      d: () => cE
    });
    var uE = XE(756),
      OE = XE(51),
      pE = XE(12875);
    const lE = "replayFileKeptForReload",
      UE = "replayFileKeptForReloadAt",
      DE = "replayFileKeptForReloadTab",
      qE = 3e5,
      CE = 5e3;
    async function IE(EE, mE) {
      const XE = Date.now(),
        pE = {
          at: XE,
          bytes: EE,
          source: mE
        },
        qE = await Promise.race([(async () => await OE.e.setItem(UE, XE) && OE.e.setItem(lE, pE))(), (0, uE.N)(CE).then((() => !1))]);
      qE || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const IE = {
        at: XE,
        II: qE
      };
      OE.j.setItem(DE, IE)
    }
    async function cE() {
      var EE;
      const mE = OE.j.getItem(DE);
      null !== mE && OE.j.removeItem(DE);
      const XE = Date.now(),
        uE = await OE.e.getItem(UE),
        CE = null !== mE && XE - mE.at <= qE,
        IE = null !== mE && uE === mE.at;
      let cE = null;
      if (null !== uE && (IE || ("number" !== typeof uE || XE - uE > qE)) && (cE = CE && IE && mE.II ? await OE.e.getItem(lE) : null, await Promise.all([OE.e.removeItem(UE), OE.e.removeItem(lE)])), !CE) return null;
      if ((null === (EE = cE) || void 0 === EE ? void 0 : EE.at) !== mE.at) throw new Error(pE.c.replayNotKept.text);
      return {
        bytes: cE.bytes,
        source: cE.source
      }
    }
  },
  42270: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE,
      g: () => pE,
      j: () => OE
    });
    const uE = [9];

    function OE(EE) {
      return uE.includes(EE)
    }

    function pE(EE) {
      return null !== EE && EE >= 3 && EE < uE[0]
    }
  },
  12875: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE,
      f: () => qE,
      h: () => CE,
      l: () => DE
    });
    var uE = XE(33);
    const OE = 1500,
      pE = 1e3,
      lE = {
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
      UE = new Set(Object.values(lE).filter((EE => "Error" === EE.type)).map((EE => EE.text)));

    function DE(EE) {
      return EE instanceof Error && UE.has(EE.message) ? EE.message : void 0
    }

    function qE(EE) {
      uE.n.DI("hideBottomMessage", EE.text)
    }

    function CE(EE) {
      var mE;
      const XE = null !== (mE = EE.timeoutMs) && void 0 !== mE ? mE : "Error" === EE.type ? OE : pE;
      uE.n.DI("showBottomMessage", {
        message: EE.text,
        timeoutLength: XE,
        type: EE.type
      })
    }
  },
  7917: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      Howl: () => OE.Howl,
      Howler: () => OE.Howler,
      howlerOutput: () => DE,
      howlerResumed: () => HE,
      musicOutput: () => TE,
      readyAudioContext: () => jE,
      resumeHowler: () => bE,
      whenAudioOutput: () => AE
    });
    var uE, OE = XE(7919),
      pE = XE(1190),
      lE = XE(7228);
    const UE = OE.Howler,
      DE = UE;

    function qE() {
      var EE, mE;
      if (UE.ctx || !UE.usingWebAudio || "undefined" === typeof AudioContext || !(0, lE.h)()) return;
      const XE = navigator.audioSession;
      let uE;
      "auto" === (null === XE || void 0 === XE ? void 0 : XE.type) && (XE.type = "ambient");
      try {
        uE = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const OE = uE.createGain();
      OE.gain.setValueAtTime(UE._muted ? 0 : null !== (EE = UE._volume) && void 0 !== EE ? EE : 1, uE.currentTime), OE.connect(uE.destination), UE.ctx = uE, UE.masterGain = OE, null === (mE = UE._setup) || void 0 === mE || mE.call(UE)
    }
    UE._mobileUnloaded = !0;
    const CE = UE.volume.bind(OE.Howler);
    UE.volume = function() {
      return qE(), CE(...arguments)
    };
    const IE = UE.mute.bind(OE.Howler);
    UE.mute = EE => (qE(), IE(EE));
    const cE = OE.Howl.prototype,
      LE = cE.init;
    cE.init = function(EE) {
      return qE(), LE.call(this, EE)
    };
    let ME = [];
    const eE = UE._setup;

    function AE(EE) {
      UE.ctx && UE.masterGain ? EE() : ME.push(EE)
    }

    function PE() {
      for (; UE._html5AudioPool.length < UE.html5PoolSize;) {
        const EE = new Audio;
        EE._unlocked = !0, UE._releaseHtml5Audio(EE)
      }
      for (const mE of UE._howls)
        if (!mE._webAudio)
          for (const XE of mE._getSoundIds()) {
            var EE;
            const uE = null === (EE = mE._soundById(XE)) || void 0 === EE ? void 0 : EE._node;
            uE && !uE._unlocked && (uE._unlocked = !0, uE.load())
          }
    }
    UE._setup = function() {
      if (null === eE || void 0 === eE || eE.call(this), UE.ctx && UE.masterGain && ME.length > 0) {
        const mE = ME;
        ME = [];
        for (const XE of mE) try {
          XE()
        } catch (EE) {
          console.error("Audio output waiter failed", EE)
        }
      }
    }, (0, lE.h)() && (UE._unlockAudio = () => {
      const EE = UE.ctx;
      if (UE._audioUnlocked || !EE) return;
      UE.autoUnlock = !1;
      const mE = EE.createBuffer(1, 1, 22050);
      UE._scratchBuffer = mE;
      const XE = new AbortController;
      let uE = "afterPaint";
      const OE = () => {
          var uE;
          if (UE._audioUnlocked) return;
          null === (uE = UE._autoResume) || void 0 === uE || uE.call(UE);
          const OE = EE.createBufferSource();
          OE.buffer = mE, OE.connect(EE.destination), OE.start(0), EE.resume().catch((() => {})), OE.onended = () => {
            OE.disconnect(0), UE._audioUnlocked = !0, XE.abort();
            for (const EE of UE._howls) EE._emit("unlock")
          }
        },
        DE = () => {
          PE(), OE()
        },
        qE = mE => {
          if (PE(), "inTap" === uE) {
            if ("running" === EE.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), OE()
          } else "afterPaint" === uE && (uE = "queued", (0, pE.b)(mE.timeStamp, (() => {
            uE = "inTap", OE()
          })))
        };
      for (const pE of ["touchstart", "touchend"]) document.addEventListener(pE, DE, {
        capture: !0,
        signal: XE.signal
      });
      for (const pE of lE.c) document.addEventListener(pE, qE, {
        capture: !0,
        signal: XE.signal
      })
    });
    let oE = 0;
    const JE = null === (uE = UE._autoSuspend) || void 0 === uE ? void 0 : uE.bind(OE.Howler);

    function TE() {
      jE();
      const {
        ctx: EE,
        masterGain: mE
      } = UE;
      return EE && mE ? {
        ctx: EE,
        destination: mE,
        holdAwake: EE => {
          var mE, XE;
          (oE += EE ? 1 : -1, EE) ? null === (mE = UE._autoResume) || void 0 === mE || mE.call(UE): null === (XE = UE._autoSuspend) || void 0 === XE || XE.call(UE)
        },
        sleep: () => {
          var mE;
          if (oE > 0 || "suspending" === UE.state || "running" !== EE.state) return;
          yE(), null === (mE = UE._autoSuspend) || void 0 === mE || mE.call(UE);
          const XE = UE._suspendTimer;
          if (null === XE || void 0 === XE) return;
          clearTimeout(XE), UE._suspendTimer = null, UE.state = "suspending";
          const uE = () => {
            var EE, mE;
            (UE.state = "suspended", UE._resumeAfterSuspend) && (delete UE._resumeAfterSuspend, null === (EE = UE._autoResume) || void 0 === EE || EE.call(UE), null === (mE = UE._autoSuspend) || void 0 === mE || mE.call(UE))
          };
          EE.suspend().then(uE, uE)
        },
        wake: bE
      } : null
    }

    function yE() {
      UE._suspendTimer && (clearTimeout(UE._suspendTimer), UE._suspendTimer = null)
    }

    function bE() {
      const EE = UE.ctx;
      if (EE && "running" !== EE.state) {
        if ("suspending" === UE.state) return UE._resumeAfterSuspend = !0, void EE.resume().catch((() => {}));
        yE(), EE.resume().then(hE, (() => {}))
      }
    }

    function HE() {
      "suspending" !== UE.state ? hE() : UE._resumeAfterSuspend = !0
    }

    function hE() {
      var EE;
      UE.state = "running";
      for (const mE of UE._howls) mE._emit("resume");
      null === (EE = UE._autoSuspend) || void 0 === EE || EE.call(UE)
    }

    function jE() {
      var EE;
      (UE.volume(), UE.ctx && UE.autoUnlock) && (null === (EE = UE._unlockAudio) || void 0 === EE || EE.call(UE))
    }
    JE && (UE._autoSuspend = () => oE > 0 ? OE.Howler : JE()), Promise.all([XE.e(249), XE.e(248)]).then((() => XE(13247))).catch((EE => {
      console.error("Button click sound failed to load", EE)
    }))
  },
  53596: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE,
      e: () => OE
    });
    const uE = ["recording", "freecam", "keyframe"];

    function OE() {
      const EE = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(EE[1]) << 32n | BigInt(EE[0])
    }
  },
  64353: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      HOLD_TIMEOUT_MS: () => qE,
      ReplayViewer: () => IE
    });
    var uE = XE(12875),
      OE = XE(42277),
      pE = XE(42270),
      lE = XE(7240),
      UE = XE(7843),
      DE = XE(53596);
    const qE = 1e4,
      CE = new Set(["rc"]);
    class IE {
      constructor(EE) {
        var mE;
        this.deps = EE, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (mE = EE.now) && void 0 !== mE ? mE : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== UE.Ad.None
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
        return this.cropping ? uE.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(EE, mE) {
        var XE, pE, lE, DE;
        const {
          client: qE
        } = this.deps;
        if (!this.playback) {
          if (!qE.setPlayback(!0)) throw new Error(uE.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const CE = this.epoch;
        let IE;
        try {
          var cE;
          IE = await qE.open(EE, (() => (0, OE.b)(EE, mE)), null !== (cE = mE.followEntityId) && void 0 !== cE ? cE : null)
        } finally {
          this.loadingOpens--
        }
        if (CE !== this.epoch && "reloading" !== IE) throw new Error(uE.c.coreStopped.text);
        if ("opening" !== IE) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const EE = function(EE) {
            switch (EE) {
              case "reloading":
                return null;
              case "stopped":
              case UE.pd.ModuleTrap:
                return uE.c.coreStopped;
              case UE.pd.ModuleLoad:
                return uE.c.viewerLoadFailed;
              case UE.pd.TooLarge:
                return uE.c.cantOpen
            }
          }(IE);
          if (null === EE) return;
          throw new Error(EE.text)
        }
        return this.rejectSave(new Error(uE.c.saveClosed.text)), this.fileName = null !== (XE = null !== (pE = mE.fileName) && void 0 !== pE ? pE : null === (lE = mE.fileHandle) || void 0 === lE ? void 0 : lE.name) && void 0 !== XE ? XE : null, this.fileHandle = null !== (DE = mE.fileHandle) && void 0 !== DE ? DE : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((EE, mE) => {
          this.pendingOpen = {
            resolve: EE,
            reject: mE
          }
        }))
      }
      play() {
        this.holds.has("rc") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("rc")
      }
      seek(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const XE = this.lastView;
        null !== XE && (mE || EE < XE.KI) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(EE, mE)
      }
      setSpeed(EE) {
        this.deps.client.setSpeed(EE)
      }
      setCameraMode(EE) {
        this.deps.client.setCameraMode(EE)
      }
      cycleCameraMode() {
        const EE = this.lastView;
        null !== EE && EE.state !== UE.Ad.None && this.setCameraMode(DE.b[(DE.b.indexOf(EE.cameraMode) + 1) % DE.b.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(EE) {
        this.edited(this.deps.client.setKeyframe(EE))
      }
      moveKeyframe(EE, mE) {
        this.edited(this.deps.client.moveKeyframe(EE, mE))
      }
      deleteKeyframes(EE, mE) {
        this.edited(this.deps.client.deleteKeyframes(EE, mE))
      }
      setMark(EE) {
        this.edited(this.deps.client.setMark(EE))
      }
      crop(EE, mE) {
        return !(mE <= EE) && (null !== this.pendingSave ? (this.deps.notify(uE.c.saveBusy), !1) : !!this.deps.client.crop(EE, mE) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(uE.c.saveBusy.text)) : new Promise(((EE, mE) => {
          const XE = {
            resolve: EE,
            reject: mE
          };
          this.pendingSave = XE, this.editsAtSave = this.edits, this.deps.client.save((0, DE.e)()).then((EE => {
            this.pendingSave === XE && this.saveStarted(EE)
          }), (EE => {
            this.pendingSave === XE && this.rejectSave(EE instanceof Error ? EE : new Error(String(EE)))
          }))
        }))
      }
      saveStarted(EE) {
        switch (EE) {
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
      markSaved(EE, mE) {
        var XE, uE;
        this.fileHandle = EE, this.fileName = null !== (XE = null !== (uE = null === EE || void 0 === EE ? void 0 : EE.name) && void 0 !== uE ? uE : mE) && void 0 !== XE ? XE : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(uE.c.coreStopped.text)), this.rejectSave(new Error(uE.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var EE, mE, XE;
        const uE = this.deps.client.view(),
          OE = uE !== this.lastView;
        this.lastView = uE, this.opening && null !== uE && uE.state !== UE.Ad.None && uE.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, lE.e)()), this.cropAsked ? (this.cropAsked = !1, null !== uE && uE.state === UE.Ad.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== uE && uE.state !== UE.Ad.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const pE = 0 === this.settleFrames && 0 === (null !== (EE = null === (mE = (XE = this.deps).meshPending) || void 0 === mE ? void 0 : mE.call(XE)) && void 0 !== EE ? EE : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && pE && this.release("opening"), this.holds.has("seek") && pE && this.release("seek"), this.holds.has("crop") && !this.cropRunning && pE && this.release("crop");
        const DE = this.now();
        for (const [lE, UE] of this.holds) !CE.has(lE) && DE - UE >= qE && this.release(lE);
        this.saveRefused && !this.cropping && this.saveFailed(!1), OE && this.deps.onChange()
      }
      cropped() {
        (0, lE.e)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(EE) {
        switch (EE.reason) {
          case UE.pd.TooLarge:
            break;
          case UE.pd.Open:
          case UE.pd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const mE = (0, pE.g)(EE.version) ? uE.c.replayTooOld : uE.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(mE), this.settleOpen(new Error(mE.text));
            break
          }
          case UE.pd.Crop:
            if (EE.code === UE.md.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(uE.c.cropFailed);
            break;
          case UE.pd.ModuleTrap:
          case UE.pd.ModuleLoad:
          case UE.pd.Port:
            this.moduleEnded(EE.reason === UE.pd.ModuleTrap ? uE.c.coreStopped : uE.c.cantOpen);
            break;
          case UE.pd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${EE.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(EE) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(EE), this.settleOpen(new Error(EE.text))
      }
      saveDone(EE) {
        const mE = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === mE || void 0 === mE || mE.resolve(EE)
      }
      saveFailed(EE) {
        this.rejectSave(new Error(EE ? uE.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(EE) {
        EE && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(uE.c.cropBusy.text)) : this.deps.notify(uE.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(EE) {
        const mE = this.pendingOpen;
        this.pendingOpen = null, null === EE ? null === mE || void 0 === mE || mE.resolve() : null === mE || void 0 === mE || mE.reject(EE)
      }
      rejectSave(EE) {
        const mE = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === mE || void 0 === mE || mE.reject(EE)
      }
      hold(EE) {
        const mE = 0 === this.holds.size;
        this.holds.set(EE, this.now()), mE && this.deps.setHoldDraws(!0)
      }
      release(EE) {
        this.holds.delete(EE) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  64346: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      MESH_TAIL_MS: () => FE,
      PLAY_START_TIMEOUT_MS: () => xE,
      startWasmReplayVideoExport: () => GE
    });
    var uE = XE(2401),
      OE = XE(1850),
      pE = XE(86),
      lE = XE(1392),
      UE = XE.n(lE),
      DE = XE(1991),
      qE = XE(1640),
      CE = XE(129);
    const IE = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      cE = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function LE(EE) {
      return "webm" === EE ? IE : cE
    }

    function ME(EE) {
      for (const mE of EE)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(mE)) return mE;
      return null
    }

    function eE(EE) {
      return null !== ME(LE(EE))
    }
    var AE = XE(1607),
      PE = XE(1412);
    const oE = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function JE() {
      return eE("webm") ? "webm" : eE("mp4") ? "mp4" : "webm"
    }

    function TE(EE) {
      let {
        cards: mE
      } = EE;
      return (0, PE.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: mE.map((EE => (0, PE.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, PE.jsx)(AE.e, {
            level: 2,
            className: UE()("ReplayVideoExportOptionCard", {
              Selected: EE.selected,
              Disabled: EE.disabled
            }),
            onClick: () => {
              EE.disabled || EE.onSelect()
            },
            children: (0, PE.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, PE.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: EE.label
              }), (0, PE.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: EE.description
              })]
            })
          }), EE.disabled && EE.disabledReason && (0, PE.jsx)(AE.e, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: EE.disabledReason
          })]
        }, EE.id)))
      })
    }
    const yE = (0, pE.memo)((function(EE) {
      let {
        hasPlaybackMark: mE,
        canIncludeUi: XE,
        includeUiDisabledReason: uE,
        selectionRef: OE,
        closePopup: lE
      } = EE;
      const UE = eE("webm") || eE("mp4"),
        [IE, cE] = (0, pE.useState)(JE),
        [LE, ME] = (0, pE.useState)(XE),
        AE = UE && eE(IE);
      if (!UE) {
        const EE = (0, CE.isMobile)() ? "screen recording" : "OBS";
        return (0, PE.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, PE.jsx)(qE.b, {
            children: "Can't export video"
          }), (0, PE.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${EE}.`
          }), (0, PE.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, PE.jsx)(DE.P, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                OE.options = null, lE()
              },
              children: "Close"
            })
          })]
        })
      }
      const yE = mE ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        bE = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !LE,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            ME(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: LE,
          disabled: !XE,
          disabledReason: uE,
          onSelect: () => {
            ME(!0)
          }
        }],
        HE = oE.map((EE => {
          const mE = eE(EE.id);
          return {
            id: EE.id,
            label: EE.label,
            description: EE.description,
            selected: IE === EE.id,
            disabled: !mE,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              cE(EE.id)
            }
          }
        }));
      return (0, PE.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, PE.jsx)(qE.b, {
          children: "Export video?"
        }), (0, PE.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: yE
        }), (0, PE.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, PE.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, PE.jsx)(TE, {
            cards: bE
          })]
        }), (0, PE.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, PE.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, PE.jsx)(TE, {
            cards: HE
          })]
        }), (0, PE.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, PE.jsx)(DE.o, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !AE,
            onClick: () => {
              OE.options = {
                format: IE,
                includeUi: XE && LE
              }, lE()
            },
            children: "Export"
          }), (0, PE.jsx)(DE.P, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              OE.options = null, lE()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var bE = XE(38801),
      HE = XE(12875),
      hE = XE(7917),
      jE = XE(7249),
      zE = XE(7240);
    let QE = null;

    function SE() {
      return function() {
        const EE = (0, zE.b)();
        for (const {
            group: mE,
            dataAttr: XE
          }
          of jE.h)
          if (XE && EE[mE]) return !0;
        return !1
      }() ? function() {
        var EE;
        return "function" === typeof(null === (EE = navigator.mediaDevices) || void 0 === EE ? void 0 : EE.getDisplayMedia)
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
    async function iE(EE, mE, XE) {
      return EE ? async function() {
        const EE = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const mE of EE.getAudioTracks()) mE.stop(), EE.removeTrack(mE);
        return EE
      }(): mE().captureStream(Math.max(1, Math.round(XE)))
    }
    var sE = XE(43682);
    let RE = !1;

    function BE(EE) {
      EE.holdInput(!1), (0, sE.f)(!1)
    }
    async function fE(EE) {
      var mE, XE;
      if ((0, sE.b)() || RE) return;
      const pE = EE();
      if (!pE) return;
      if (!(0, bE.e)()) return void OE.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: HE.c.appCantSave.text,
        confirmText: "OK"
      });
      RE = !0;
      let lE = null;
      const UE = pE.playbackMarkInTick,
        {
          canIncludeUi: DE,
          includeUiDisabledReason: qE
        } = SE();
      try {
        lE = await async function(EE) {
          let {
            hasPlaybackMark: mE,
            canIncludeUi: XE,
            includeUiDisabledReason: uE
          } = EE;
          const pE = {
              options: null
            },
            lE = OE.NotificationProvider.showCustomPopup({
              body: EE => (0, PE.jsx)(yE, {
                hasPlaybackMark: mE,
                canIncludeUi: XE,
                includeUiDisabledReason: uE,
                selectionRef: pE,
                closePopup: EE
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await lE.getResult() ? null : pE.options
        }({
          hasPlaybackMark: null !== UE,
          canIncludeUi: DE,
          includeUiDisabledReason: qE
        })
      } finally {
        RE = !1
      }
      if (!lE) return;
      const CE = null !== (mE = null === (XE = pE.startFailure) || void 0 === XE ? void 0 : XE.call(pE)) && void 0 !== mE ? mE : null;
      if (null !== CE) return void OE.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: CE
      });
      if (! function(EE) {
          return !(0, sE.b)() && ((0, sE.f)(!0), EE.holdInput(!0), !0)
        }(pE)) return;
      let IE = null;
      try {
        IE = await iE(lE.includeUi, (() => pE.canvas()), pE.Lc)
      } catch (zE) {
        return console.error("Failed to create video stream for export", zE), BE(pE), void OE.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: zE instanceof Error ? zE.message : "Could not start capture."
        })
      }
      let cE = null;
      const eE = [];
      let AE = null,
        oE = null;
      try {
        var JE, TE, jE;
        cE = pE.playbackSpeed(), pE.closeViewer(), pE.setPlaybackSpeed(1), pE.pause(), pE.seekToTick(null !== UE && void 0 !== UE ? UE : 0);
        const EE = await async function() {
          const EE = hE.Howler.masterGain;
          if (!hE.Howler.ctx || !EE) return null;
          await hE.Howler.ctx.resume();
          const mE = hE.Howler.ctx.createMediaStreamDestination();
          EE.connect(mE), QE = mE;
          const [XE] = mE.stream.getAudioTracks();
          return null !== XE && void 0 !== XE ? XE : null
        }();
        oE = new MediaStream;
        for (const uE of IE.getVideoTracks()) oE.addTrack(uE);
        EE && oE.addTrack(EE);
        const mE = function(EE) {
          const mE = ME(LE(EE));
          if (!mE) throw new Error(`No MediaRecorder mime type available for ${EE}`);
          return mE
        }(lE.format);
        AE = new MediaRecorder(oE, {
          mimeType: mE,
          videoBitsPerSecond: 8e6
        }), AE.ondataavailable = EE => {
          EE.data.size > 0 && eE.push(EE.data)
        };
        const XE = new Promise((EE => {
          AE.onstop = () => {
            EE()
          }
        }));
        await (null === (JE = pE.seekSettled) || void 0 === JE ? void 0 : JE.call(pE));
        const [DE] = IE.getVideoTracks();
        AE.start(250), pE.play();
        const qE = await
        function(EE, mE, XE) {
          return new Promise((uE => {
            let OE = !1;
            const pE = EE => {
                OE || (OE = !0, UE(), mE.removeEventListener("ended", lE), uE(EE))
              },
              lE = () => {
                pE("captureLost")
              },
              UE = EE.watchPlayback((() => {
                EE.isPlaying() || pE("completed")
              }));
            mE.addEventListener("ended", lE), XE.onerror = () => {
              pE("recorderError")
            }, "ended" !== mE.readyState ? EE.isPlaying() || pE("completed") : pE("captureLost")
          }))
        }(pE, DE, AE);
        if (pE.pause(), "inactive" !== AE.state && AE.stop(), await XE, "captureLost" === qE) return void OE.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === qE) return void OE.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const CE = null !== (TE = null === (jE = pE.playbackFailure) || void 0 === jE ? void 0 : jE.call(pE)) && void 0 !== TE ? TE : null;
        if (null !== CE) return void OE.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${CE} Nothing was saved.`
        });
        const PE = new Blob(eE, {
          type: mE
        });
        PE.size > 0 ? (0, uE.b)(PE, function(EE, mE) {
          const XE = function(EE) {
            return "mp4" === EE ? "mp4" : "webm"
          }(mE);
          if (EE) return `${EE.replace(/\.bloxdreplay$/i,"")}.${XE}`;
          return `bloxd-replay-${Date.now()}.${XE}`
        }(pE.fileName(), lE.format)) : OE.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (zE) {
        console.error("Replay video export failed", zE), OE.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: zE instanceof Error ? zE.message : "Something went wrong while exporting."
        })
      } finally {
        if (AE && "inactive" !== AE.state) try {
          AE.stop()
        } catch (zE) {
          console.error("Failed to stop MediaRecorder", zE)
        }! function() {
          const EE = hE.Howler.masterGain;
          if (QE && EE) {
            try {
              EE.disconnect(QE)
            } catch (zE) {
              console.error("Failed to disconnect Howler export tee", zE)
            }
            QE = null
          } else QE = null
        }();
        for (const EE of IE.getTracks()) EE.stop();
        if (oE)
          for (const EE of oE.getTracks()) EE.stop();
        null !== cE && pE.setPlaybackSpeed(cE), pE.pause(), BE(pE), pE.reopenViewer()
      }
    }
    var KE = XE(64353),
      gE = XE(7843),
      WE = XE(4223);
    const xE = KE.HOLD_TIMEOUT_MS + 5e3,
      NE = 50,
      FE = 200;

    function wE(EE) {
      var mE;
      return (null === (mE = EE.view) || void 0 === mE ? void 0 : mE.state) === gE.Ad.Cropping || EE.held.includes("crop")
    }

    function GE(EE) {
      return fE((() => function(EE) {
        var mE, XE, uE, OE, pE, lE;
        const UE = EE.viewer(),
          DE = null !== (mE = null === UE || void 0 === UE ? void 0 : UE.view) && void 0 !== mE ? mE : null,
          qE = EE.canvas();
        if (!UE || !DE || DE.state === gE.Ad.None || 0 === DE.totalTicks || !qE || wE(UE)) return null;
        const CE = null !== (XE = EE.now) && void 0 !== XE ? XE : () => performance.now(),
          IE = UE.id,
          cE = () => {
            const mE = EE.viewer();
            return mE === UE && mE.id === IE && mE.isOpen ? mE : null
          },
          LE = Math.min(null !== (uE = null === (OE = DE.mark) || void 0 === OE ? void 0 : OE.outTick) && void 0 !== uE ? uE : 1 / 0, DE.totalTicks - 1);
        let ME = null,
          eE = !1;
        const AE = () => {
          var EE, mE;
          return (null === (EE = cE()) || void 0 === EE || null === (mE = EE.view) || void 0 === mE ? void 0 : mE.state) === gE.Ad.Playing
        };
        return {
          Lc: gE.Nd,
          playbackMarkInTick: null !== (pE = null === (lE = DE.mark) || void 0 === lE ? void 0 : lE.inTick) && void 0 !== pE ? pE : null,
          startFailure: () => {
            const EE = cE();
            return null === EE ? "Another replay opened. Export it again from there." : wE(EE) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var EE, mE;
            return null !== (EE = null === (mE = cE()) || void 0 === mE ? void 0 : mE.fileName) && void 0 !== EE ? EE : null
          },
          playbackSpeed: () => {
            var EE, mE, XE;
            return null !== (EE = null === (mE = cE()) || void 0 === mE || null === (XE = mE.view) || void 0 === XE ? void 0 : XE.speed) && void 0 !== EE ? EE : 1
          },
          setPlaybackSpeed: EE => {
            var mE;
            null === (mE = cE()) || void 0 === mE || mE.setSpeed(EE)
          },
          play: () => {
            var EE;
            eE = !1, ME = CE(), null === (EE = cE()) || void 0 === EE || EE.play()
          },
          pause: () => {
            var EE;
            null === (EE = cE()) || void 0 === EE || EE.pause()
          },
          seekToTick: EE => {
            var mE;
            null === (mE = cE()) || void 0 === mE || mE.seek(EE, !0)
          },
          seekSettled: () => new Promise((EE => {
            const mE = setInterval((() => {
              const XE = cE();
              null === XE ? (clearInterval(mE), EE()) : XE.held.includes("seek") || (clearInterval(mE), setTimeout(EE, FE))
            }), NE)
          })),
          isPlaying: () => {
            var EE, mE, XE;
            return null !== ME && null !== cE() && (!!AE() || !eE && (null !== (EE = null === (mE = cE()) || void 0 === mE || null === (XE = mE.view) || void 0 === XE ? void 0 : XE.KI) && void 0 !== EE ? EE : 0) < LE && CE() - ME < xE)
          },
          watchPlayback: mE => {
            const XE = EE.watchViewer((() => {
                eE ||= null !== ME && AE(), mE()
              })),
              uE = setTimeout(mE, xE + 1);
            return () => {
              clearTimeout(uE), XE()
            }
          },
          playbackFailure: () => {
            var EE, mE;
            const XE = cE();
            return null === XE ? "The replay closed before the video finished." : (null !== (EE = null === (mE = XE.view) || void 0 === mE ? void 0 : mE.KI) && void 0 !== EE ? EE : 0) >= LE ? null : eE ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => qE,
          closeViewer: () => {
            EE.requestViewer("close")
          },
          reopenViewer: () => {
            EE.requestViewer("open")
          },
          holdInput: WE.g
        }
      }(EE)))
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);