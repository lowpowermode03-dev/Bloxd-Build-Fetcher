export const id = 92;
export const ids = [84, 92, 129];
export const modules = {
  39241: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      f: () => fV,
      j: () => yV,
      n: () => IV,
      p: () => KV
    });
    var kV = FV(116),
      iV = FV(2435);
    const lV = ".bloxdreplay",
      fV = "application/octet-stream";

    function KV() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${lV}`
    }

    function yV() {
      return !(0, kV.isMobileApp)()
    }

    function IV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KV();
      return (0, iV.c)(new Blob([VV], {
        type: fV
      }), GV), GV
    }
  },
  42666: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => XV,
      i: () => MV
    });
    var kV = FV(472),
      iV = FV(36),
      lV = FV(10210);
    const fV = "replayFileKeptForReload",
      KV = "replayFileKeptForReloadAt",
      yV = "replayFileKeptForReloadTab",
      IV = 3e5,
      dV = 5e3;
    async function XV(VV, GV) {
      const FV = Date.now(),
        lV = {
          at: FV,
          bytes: VV,
          source: GV
        },
        IV = await Promise.race([(async () => await iV.g.setItem(KV, FV) && iV.g.setItem(fV, lV))(), (0, kV.J)(dV).then((() => !1))]);
      IV || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const XV = {
        at: FV,
        tX: IV
      };
      iV.m.setItem(yV, XV)
    }
    async function MV() {
      var VV;
      const GV = iV.m.getItem(yV);
      null !== GV && iV.m.removeItem(yV);
      const FV = Date.now(),
        kV = await iV.g.getItem(KV),
        dV = null !== GV && FV - GV.at <= IV,
        XV = null !== GV && kV === GV.at;
      let MV = null;
      if (null !== kV && (XV || ("number" !== typeof kV || FV - kV > IV)) && (MV = dV && XV && GV.tX ? await iV.g.getItem(fV) : null, await Promise.all([iV.g.removeItem(KV), iV.g.removeItem(fV)])), !dV) return null;
      if ((null === (VV = MV) || void 0 === VV ? void 0 : VV.at) !== GV.at) throw new Error(lV.b.replayNotKept.text);
      return {
        bytes: MV.bytes,
        source: MV.source
      }
    }
  },
  42664: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV,
      d: () => lV,
      f: () => iV
    });
    const kV = [9];

    function iV(VV) {
      return kV.includes(VV)
    }

    function lV(VV) {
      return null !== VV && VV >= 3 && VV < kV[0]
    }
  },
  10210: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      e: () => IV,
      g: () => dV,
      h: () => yV
    });
    var kV = FV(27);
    const iV = 1500,
      lV = 1e3,
      fV = {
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
      KV = new Set(Object.values(fV).filter((VV => "Error" === VV.type)).map((VV => VV.text)));

    function yV(VV) {
      return VV instanceof Error && KV.has(VV.message) ? VV.message : void 0
    }

    function IV(VV) {
      kV.i.wX("hideBottomMessage", VV.text)
    }

    function dV(VV) {
      var GV;
      const FV = null !== (GV = VV.timeoutMs) && void 0 !== GV ? GV : "Error" === VV.type ? iV : lV;
      kV.i.wX("showBottomMessage", {
        message: VV.text,
        timeoutLength: FV,
        type: VV.type
      })
    }
  },
  7941: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      Howl: () => iV.Howl,
      Howler: () => iV.Howler,
      howlerOutput: () => yV,
      howlerResumed: () => qV,
      musicOutput: () => oV,
      readyAudioContext: () => TV,
      resumeHowler: () => tV,
      whenAudioOutput: () => eV
    });
    var kV, iV = FV(7950),
      lV = FV(1194),
      fV = FV(7243);
    const KV = iV.Howler,
      yV = KV;

    function IV() {
      var VV, GV;
      if (KV.ctx || !KV.usingWebAudio || "undefined" === typeof AudioContext || !(0, fV.l)()) return;
      const FV = navigator.audioSession;
      let kV;
      "auto" === (null === FV || void 0 === FV ? void 0 : FV.type) && (FV.type = "ambient");
      try {
        kV = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const iV = kV.createGain();
      iV.gain.setValueAtTime(KV._muted ? 0 : null !== (VV = KV._volume) && void 0 !== VV ? VV : 1, kV.currentTime), iV.connect(kV.destination), KV.ctx = kV, KV.masterGain = iV, null === (GV = KV._setup) || void 0 === GV || GV.call(KV)
    }
    KV._mobileUnloaded = !0;
    const dV = KV.volume.bind(iV.Howler);
    KV.volume = function() {
      return IV(), dV(...arguments)
    };
    const XV = KV.mute.bind(iV.Howler);
    KV.mute = VV => (IV(), XV(VV));
    const MV = iV.Howl.prototype,
      LV = MV.init;
    MV.init = function(VV) {
      return IV(), LV.call(this, VV)
    };
    let jV = [];
    const RV = KV._setup;

    function eV(VV) {
      KV.ctx && KV.masterGain ? VV() : jV.push(VV)
    }

    function gV() {
      for (; KV._html5AudioPool.length < KV.html5PoolSize;) {
        const VV = new Audio;
        VV._unlocked = !0, KV._releaseHtml5Audio(VV)
      }
      for (const GV of KV._howls)
        if (!GV._webAudio)
          for (const FV of GV._getSoundIds()) {
            var VV;
            const kV = null === (VV = GV._soundById(FV)) || void 0 === VV ? void 0 : VV._node;
            kV && !kV._unlocked && (kV._unlocked = !0, kV.load())
          }
    }
    KV._setup = function() {
      if (null === RV || void 0 === RV || RV.call(this), KV.ctx && KV.masterGain && jV.length > 0) {
        const GV = jV;
        jV = [];
        for (const FV of GV) try {
          FV()
        } catch (VV) {
          console.error("Audio output waiter failed", VV)
        }
      }
    }, (0, fV.l)() && (KV._unlockAudio = () => {
      const VV = KV.ctx;
      if (KV._audioUnlocked || !VV) return;
      KV.autoUnlock = !1;
      const GV = VV.createBuffer(1, 1, 22050);
      KV._scratchBuffer = GV;
      const FV = new AbortController;
      let kV = "afterPaint";
      const iV = () => {
          var kV;
          if (KV._audioUnlocked) return;
          null === (kV = KV._autoResume) || void 0 === kV || kV.call(KV);
          const iV = VV.createBufferSource();
          iV.buffer = GV, iV.connect(VV.destination), iV.start(0), VV.resume().catch((() => {})), iV.onended = () => {
            iV.disconnect(0), KV._audioUnlocked = !0, FV.abort();
            for (const VV of KV._howls) VV._emit("unlock")
          }
        },
        yV = () => {
          gV(), iV()
        },
        IV = GV => {
          if (gV(), "inTap" === kV) {
            if ("running" === VV.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), iV()
          } else "afterPaint" === kV && (kV = "queued", (0, lV.e)(GV.timeStamp, (() => {
            kV = "inTap", iV()
          })))
        };
      for (const lV of ["touchstart", "touchend"]) document.addEventListener(lV, yV, {
        capture: !0,
        signal: FV.signal
      });
      for (const lV of fV.e) document.addEventListener(lV, IV, {
        capture: !0,
        signal: FV.signal
      })
    });
    let YV = 0;
    const wV = null === (kV = KV._autoSuspend) || void 0 === kV ? void 0 : kV.bind(iV.Howler);

    function oV() {
      TV();
      const {
        ctx: VV,
        masterGain: GV
      } = KV;
      return VV && GV ? {
        ctx: VV,
        destination: GV,
        holdAwake: VV => {
          var GV, FV;
          (YV += VV ? 1 : -1, VV) ? null === (GV = KV._autoResume) || void 0 === GV || GV.call(KV): null === (FV = KV._autoSuspend) || void 0 === FV || FV.call(KV)
        },
        sleep: () => {
          var GV;
          if (YV > 0 || "suspending" === KV.state || "running" !== VV.state) return;
          OV(), null === (GV = KV._autoSuspend) || void 0 === GV || GV.call(KV);
          const FV = KV._suspendTimer;
          if (null === FV || void 0 === FV) return;
          clearTimeout(FV), KV._suspendTimer = null, KV.state = "suspending";
          const kV = () => {
            var VV, GV;
            (KV.state = "suspended", KV._resumeAfterSuspend) && (delete KV._resumeAfterSuspend, null === (VV = KV._autoResume) || void 0 === VV || VV.call(KV), null === (GV = KV._autoSuspend) || void 0 === GV || GV.call(KV))
          };
          VV.suspend().then(kV, kV)
        },
        wake: tV
      } : null
    }

    function OV() {
      KV._suspendTimer && (clearTimeout(KV._suspendTimer), KV._suspendTimer = null)
    }

    function tV() {
      const VV = KV.ctx;
      if (VV && "running" !== VV.state) {
        if ("suspending" === KV.state) return KV._resumeAfterSuspend = !0, void VV.resume().catch((() => {}));
        OV(), VV.resume().then(AV, (() => {}))
      }
    }

    function qV() {
      "suspending" !== KV.state ? AV() : KV._resumeAfterSuspend = !0
    }

    function AV() {
      var VV;
      KV.state = "running";
      for (const GV of KV._howls) GV._emit("resume");
      null === (VV = KV._autoSuspend) || void 0 === VV || VV.call(KV)
    }

    function TV() {
      var VV;
      (KV.volume(), KV.ctx && KV.autoUnlock) && (null === (VV = KV._unlockAudio) || void 0 === VV || VV.call(KV))
    }
    wV && (KV._autoSuspend = () => YV > 0 ? iV.Howler : wV()), Promise.all([FV.e(260), FV.e(259)]).then((() => FV(13498))).catch((VV => {
      console.error("Button click sound failed to load", VV)
    }))
  },
  54010: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV,
      h: () => iV
    });
    const kV = ["recording", "freecam", "keyframe"];

    function iV() {
      const VV = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(VV[1]) << 32n | BigInt(VV[0])
    }
  },
  65171: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      HOLD_TIMEOUT_MS: () => IV,
      ReplayViewer: () => XV
    });
    var kV = FV(10210),
      iV = FV(42666),
      lV = FV(42664),
      fV = FV(7256),
      KV = FV(7861),
      yV = FV(54010);
    const IV = 1e4,
      dV = new Set(["DL"]);
    class XV {
      constructor(VV) {
        var GV;
        this.deps = VV, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (GV = VV.now) && void 0 !== GV ? GV : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== KV.yd.None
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
        return this.cropping ? kV.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(VV, GV) {
        var FV, lV, fV, yV;
        const {
          client: IV
        } = this.deps;
        if (!this.playback) {
          if (!IV.setPlayback(!0)) throw new Error(kV.b.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const dV = this.epoch;
        let XV;
        try {
          var MV;
          XV = await IV.open(VV, (() => (0, iV.e)(VV, GV)), null !== (MV = GV.followEntityId) && void 0 !== MV ? MV : null)
        } finally {
          this.loadingOpens--
        }
        if (dV !== this.epoch && "reloading" !== XV) throw new Error(kV.b.coreStopped.text);
        if ("opening" !== XV) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const VV = function(VV) {
            switch (VV) {
              case "reloading":
                return null;
              case "stopped":
              case KV.pd.ModuleTrap:
                return kV.b.coreStopped;
              case KV.pd.ModuleLoad:
                return kV.b.viewerLoadFailed;
              case KV.pd.TooLarge:
                return kV.b.cantOpen
            }
          }(XV);
          if (null === VV) return;
          throw new Error(VV.text)
        }
        return this.rejectSave(new Error(kV.b.saveClosed.text)), this.fileName = null !== (FV = null !== (lV = GV.fileName) && void 0 !== lV ? lV : null === (fV = GV.fileHandle) || void 0 === fV ? void 0 : fV.name) && void 0 !== FV ? FV : null, this.fileHandle = null !== (yV = GV.fileHandle) && void 0 !== yV ? yV : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((VV, GV) => {
          this.pendingOpen = {
            resolve: VV,
            reject: GV
          }
        }))
      }
      play() {
        this.holds.has("DL") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("DL")
      }
      seek(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FV = this.lastView;
        null !== FV && (GV || VV < FV.PX) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(VV, GV)
      }
      setSpeed(VV) {
        this.deps.client.setSpeed(VV)
      }
      setCameraMode(VV) {
        this.deps.client.setCameraMode(VV)
      }
      cycleCameraMode() {
        const VV = this.lastView;
        null !== VV && VV.state !== KV.yd.None && this.setCameraMode(yV.d[(yV.d.indexOf(VV.cameraMode) + 1) % yV.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(VV) {
        this.edited(this.deps.client.setKeyframe(VV))
      }
      moveKeyframe(VV, GV) {
        this.edited(this.deps.client.moveKeyframe(VV, GV))
      }
      deleteKeyframes(VV, GV) {
        this.edited(this.deps.client.deleteKeyframes(VV, GV))
      }
      setMark(VV) {
        let {
          edit: GV = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const FV = this.deps.client.setMark(VV);
        GV && this.edited(FV)
      }
      crop(VV, GV) {
        return !(GV <= VV) && (null !== this.pendingSave ? (this.deps.notify(kV.b.saveBusy), !1) : !!this.deps.client.crop(VV, GV) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(kV.b.saveBusy.text)) : new Promise(((VV, GV) => {
          const FV = {
            resolve: VV,
            reject: GV
          };
          this.pendingSave = FV, this.editsAtSave = this.edits, this.deps.client.save((0, yV.h)()).then((VV => {
            this.pendingSave === FV && this.saveStarted(VV)
          }), (VV => {
            this.pendingSave === FV && this.rejectSave(VV instanceof Error ? VV : new Error(String(VV)))
          }))
        }))
      }
      saveStarted(VV) {
        switch (VV) {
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
      markSaved(VV, GV) {
        var FV, kV;
        this.fileHandle = VV, this.fileName = null !== (FV = null !== (kV = null === VV || void 0 === VV ? void 0 : VV.name) && void 0 !== kV ? kV : GV) && void 0 !== FV ? FV : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(kV.b.coreStopped.text)), this.rejectSave(new Error(kV.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var VV, GV, FV;
        const kV = this.deps.client.view(),
          iV = kV !== this.lastView;
        this.lastView = kV, this.opening && null !== kV && kV.state !== KV.yd.None && kV.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, fV.g)()), this.cropAsked ? (this.cropAsked = !1, null !== kV && kV.state === KV.yd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== kV && kV.state !== KV.yd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const lV = 0 === this.settleFrames && 0 === (null !== (VV = null === (GV = (FV = this.deps).meshPending) || void 0 === GV ? void 0 : GV.call(FV)) && void 0 !== VV ? VV : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && lV && this.release("opening"), this.holds.has("seek") && lV && this.release("seek"), this.holds.has("crop") && !this.cropRunning && lV && this.release("crop");
        const yV = this.now();
        for (const [fV, KV] of this.holds) !dV.has(fV) && yV - KV >= IV && this.release(fV);
        this.saveRefused && !this.cropping && this.saveFailed(!1), iV && this.deps.onChange()
      }
      cropped() {
        (0, fV.g)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(VV) {
        switch (VV.reason) {
          case KV.pd.TooLarge:
            break;
          case KV.pd.Open:
          case KV.pd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const GV = (0, lV.d)(VV.version) ? kV.b.replayTooOld : kV.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(GV), this.settleOpen(new Error(GV.text));
            break
          }
          case KV.pd.Crop:
            if (VV.code === KV.md.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(kV.b.cropFailed);
            break;
          case KV.pd.ModuleTrap:
          case KV.pd.ModuleLoad:
          case KV.pd.Port:
            this.moduleEnded(VV.reason === KV.pd.ModuleTrap ? kV.b.coreStopped : kV.b.cantOpen);
            break;
          case KV.pd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${VV.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(VV) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(VV), this.settleOpen(new Error(VV.text))
      }
      saveDone(VV) {
        const GV = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === GV || void 0 === GV || GV.resolve(VV)
      }
      saveFailed(VV) {
        this.rejectSave(new Error(VV ? kV.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(VV) {
        VV && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(kV.b.cropBusy.text)) : this.deps.notify(kV.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(VV) {
        const GV = this.pendingOpen;
        this.pendingOpen = null, null === VV ? null === GV || void 0 === GV || GV.resolve() : null === GV || void 0 === GV || GV.reject(VV)
      }
      rejectSave(VV) {
        const GV = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === GV || void 0 === GV || GV.reject(VV)
      }
      hold(VV) {
        const GV = 0 === this.holds.size;
        this.holds.set(VV, this.now()), GV && this.deps.setHoldDraws(!0)
      }
      release(VV) {
        this.holds.delete(VV) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  65167: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      MESH_TAIL_MS: () => WV,
      PLAY_START_TIMEOUT_MS: () => rV,
      startWasmReplayVideoExport: () => SV
    });
    var kV = FV(2435),
      iV = FV(1863),
      lV = FV(76),
      fV = FV(1414),
      KV = FV.n(fV),
      yV = FV(1979),
      IV = FV(1683),
      dV = FV(116);
    const XV = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      MV = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function LV(VV) {
      return "webm" === VV ? XV : MV
    }

    function jV(VV) {
      for (const GV of VV)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(GV)) return GV;
      return null
    }

    function RV(VV) {
      return null !== jV(LV(VV))
    }
    var eV = FV(1649),
      gV = FV(1444);
    const YV = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function wV() {
      return RV("webm") ? "webm" : RV("mp4") ? "mp4" : "webm"
    }

    function oV(VV) {
      let {
        cards: GV
      } = VV;
      return (0, gV.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: GV.map((VV => (0, gV.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, gV.jsx)(eV.e, {
            level: 2,
            className: KV()("ReplayVideoExportOptionCard", {
              Selected: VV.selected,
              Disabled: VV.disabled
            }),
            onClick: () => {
              VV.disabled || VV.onSelect()
            },
            children: (0, gV.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, gV.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: VV.label
              }), (0, gV.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: VV.description
              })]
            })
          }), VV.disabled && VV.disabledReason && (0, gV.jsx)(eV.e, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: VV.disabledReason
          })]
        }, VV.id)))
      })
    }
    const OV = (0, lV.memo)((function(VV) {
      let {
        hasPlaybackMark: GV,
        canIncludeUi: FV,
        includeUiDisabledReason: kV,
        selectionRef: iV,
        closePopup: fV
      } = VV;
      const KV = RV("webm") || RV("mp4"),
        [XV, MV] = (0, lV.useState)(wV),
        [LV, jV] = (0, lV.useState)(FV),
        eV = KV && RV(XV);
      if (!KV) {
        const VV = (0, dV.isMobile)() ? "screen recording" : "OBS";
        return (0, gV.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, gV.jsx)(IV.d, {
            children: "Can't export video"
          }), (0, gV.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${VV}.`
          }), (0, gV.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, gV.jsx)(yV.N, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                iV.options = null, fV()
              },
              children: "Close"
            })
          })]
        })
      }
      const OV = GV ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        tV = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !LV,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            jV(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: LV,
          disabled: !FV,
          disabledReason: kV,
          onSelect: () => {
            jV(!0)
          }
        }],
        qV = YV.map((VV => {
          const GV = RV(VV.id);
          return {
            id: VV.id,
            label: VV.label,
            description: VV.description,
            selected: XV === VV.id,
            disabled: !GV,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              MV(VV.id)
            }
          }
        }));
      return (0, gV.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, gV.jsx)(IV.d, {
          children: "Export video?"
        }), (0, gV.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: OV
        }), (0, gV.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, gV.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, gV.jsx)(oV, {
            cards: tV
          })]
        }), (0, gV.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, gV.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, gV.jsx)(oV, {
            cards: qV
          })]
        }), (0, gV.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, gV.jsx)(yV.h, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !eV,
            onClick: () => {
              iV.options = {
                format: XV,
                includeUi: FV && LV
              }, fV()
            },
            children: "Export"
          }), (0, gV.jsx)(yV.N, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              iV.options = null, fV()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var tV = FV(39241),
      qV = FV(10210),
      AV = FV(7941),
      TV = FV(7264),
      cV = FV(7256);
    let pV = null;

    function aV() {
      return function() {
        const VV = (0, cV.c)();
        for (const {
            group: GV,
            dataAttr: FV
          }
          of TV.f)
          if (FV && VV[GV]) return !0;
        return !1
      }() ? function() {
        var VV;
        return "function" === typeof(null === (VV = navigator.mediaDevices) || void 0 === VV ? void 0 : VV.getDisplayMedia)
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
    async function BV(VV, GV, FV) {
      return VV ? async function() {
        const VV = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const GV of VV.getAudioTracks()) GV.stop(), VV.removeTrack(GV);
        return VV
      }(): GV().captureStream(Math.max(1, Math.round(FV)))
    }
    var mV = FV(44102);
    let DV = !1;

    function CV(VV) {
      VV.holdInput(!1), (0, mV.f)(!1)
    }
    async function UV(VV) {
      var GV, FV;
      if ((0, mV.e)() || DV) return;
      const lV = VV();
      if (!lV) return;
      if (!(0, tV.j)()) return void iV.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: qV.b.appCantSave.text,
        confirmText: "OK"
      });
      DV = !0;
      let fV = null;
      const KV = lV.playbackMarkInTick,
        {
          canIncludeUi: yV,
          includeUiDisabledReason: IV
        } = aV();
      try {
        fV = await async function(VV) {
          let {
            hasPlaybackMark: GV,
            canIncludeUi: FV,
            includeUiDisabledReason: kV
          } = VV;
          const lV = {
              options: null
            },
            fV = iV.NotificationProvider.showCustomPopup({
              body: VV => (0, gV.jsx)(OV, {
                hasPlaybackMark: GV,
                canIncludeUi: FV,
                includeUiDisabledReason: kV,
                selectionRef: lV,
                closePopup: VV
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await fV.getResult() ? null : lV.options
        }({
          hasPlaybackMark: null !== KV,
          canIncludeUi: yV,
          includeUiDisabledReason: IV
        })
      } finally {
        DV = !1
      }
      if (!fV) return;
      const dV = null !== (GV = null === (FV = lV.startFailure) || void 0 === FV ? void 0 : FV.call(lV)) && void 0 !== GV ? GV : null;
      if (null !== dV) return void iV.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: dV
      });
      if (! function(VV) {
          return !(0, mV.e)() && ((0, mV.f)(!0), VV.holdInput(!0), !0)
        }(lV)) return;
      let XV = null;
      try {
        XV = await BV(fV.includeUi, (() => lV.canvas()), lV.qM)
      } catch (cV) {
        return console.error("Failed to create video stream for export", cV), CV(lV), void iV.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: cV instanceof Error ? cV.message : "Could not start capture."
        })
      }
      let MV = null;
      const RV = [];
      let eV = null,
        YV = null;
      try {
        var wV, oV, TV;
        MV = lV.playbackSpeed(), lV.closeViewer(), lV.setPlaybackSpeed(1), lV.pause(), lV.seekToTick(null !== KV && void 0 !== KV ? KV : 0);
        const VV = await async function() {
          const VV = AV.Howler.masterGain;
          if (!AV.Howler.ctx || !VV) return null;
          await AV.Howler.ctx.resume();
          const GV = AV.Howler.ctx.createMediaStreamDestination();
          VV.connect(GV), pV = GV;
          const [FV] = GV.stream.getAudioTracks();
          return null !== FV && void 0 !== FV ? FV : null
        }();
        YV = new MediaStream;
        for (const kV of XV.getVideoTracks()) YV.addTrack(kV);
        VV && YV.addTrack(VV);
        const GV = function(VV) {
          const GV = jV(LV(VV));
          if (!GV) throw new Error(`No MediaRecorder mime type available for ${VV}`);
          return GV
        }(fV.format);
        eV = new MediaRecorder(YV, {
          mimeType: GV,
          videoBitsPerSecond: 8e6
        }), eV.ondataavailable = VV => {
          VV.data.size > 0 && RV.push(VV.data)
        };
        const FV = new Promise((VV => {
          eV.onstop = () => {
            VV()
          }
        }));
        await (null === (wV = lV.seekSettled) || void 0 === wV ? void 0 : wV.call(lV));
        const [yV] = XV.getVideoTracks();
        eV.start(250), lV.play();
        const IV = await
        function(VV, GV, FV) {
          return new Promise((kV => {
            let iV = !1;
            const lV = VV => {
                iV || (iV = !0, KV(), GV.removeEventListener("ended", fV), kV(VV))
              },
              fV = () => {
                lV("captureLost")
              },
              KV = VV.watchPlayback((() => {
                VV.isPlaying() || lV("completed")
              }));
            GV.addEventListener("ended", fV), FV.onerror = () => {
              lV("recorderError")
            }, "ended" !== GV.readyState ? VV.isPlaying() || lV("completed") : lV("captureLost")
          }))
        }(lV, yV, eV);
        if (lV.pause(), "inactive" !== eV.state && eV.stop(), await FV, "captureLost" === IV) return void iV.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === IV) return void iV.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const dV = null !== (oV = null === (TV = lV.playbackFailure) || void 0 === TV ? void 0 : TV.call(lV)) && void 0 !== oV ? oV : null;
        if (null !== dV) return void iV.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${dV} Nothing was saved.`
        });
        const gV = new Blob(RV, {
          type: GV
        });
        gV.size > 0 ? (0, kV.c)(gV, function(VV, GV) {
          const FV = function(VV) {
            return "mp4" === VV ? "mp4" : "webm"
          }(GV);
          if (VV) return `${VV.replace(/\.bloxdreplay$/i,"")}.${FV}`;
          return `bloxd-replay-${Date.now()}.${FV}`
        }(lV.fileName(), fV.format)) : iV.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (cV) {
        console.error("Replay video export failed", cV), iV.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: cV instanceof Error ? cV.message : "Something went wrong while exporting."
        })
      } finally {
        if (eV && "inactive" !== eV.state) try {
          eV.stop()
        } catch (cV) {
          console.error("Failed to stop MediaRecorder", cV)
        }! function() {
          const VV = AV.Howler.masterGain;
          if (pV && VV) {
            try {
              VV.disconnect(pV)
            } catch (cV) {
              console.error("Failed to disconnect Howler export tee", cV)
            }
            pV = null
          } else pV = null
        }();
        for (const VV of XV.getTracks()) VV.stop();
        if (YV)
          for (const VV of YV.getTracks()) VV.stop();
        null !== MV && lV.setPlaybackSpeed(MV), lV.pause(), CV(lV), lV.reopenViewer()
      }
    }
    var JV = FV(65171),
      EV = FV(7861),
      uV = FV(4286);
    const rV = JV.HOLD_TIMEOUT_MS + 5e3,
      ZV = 50,
      WV = 200;

    function vV(VV) {
      var GV;
      return (null === (GV = VV.view) || void 0 === GV ? void 0 : GV.state) === EV.yd.Cropping || VV.held.includes("crop")
    }

    function SV(VV) {
      return UV((() => function(VV) {
        var GV, FV, kV, iV, lV, fV;
        const KV = VV.viewer(),
          yV = null !== (GV = null === KV || void 0 === KV ? void 0 : KV.view) && void 0 !== GV ? GV : null,
          IV = VV.canvas();
        if (!KV || !yV || yV.state === EV.yd.None || 0 === yV.totalTicks || !IV || vV(KV)) return null;
        const dV = null !== (FV = VV.now) && void 0 !== FV ? FV : () => performance.now(),
          XV = KV.id,
          MV = () => {
            const GV = VV.viewer();
            return GV === KV && GV.id === XV && GV.isOpen ? GV : null
          },
          LV = Math.min(null !== (kV = null === (iV = yV.mark) || void 0 === iV ? void 0 : iV.outTick) && void 0 !== kV ? kV : 1 / 0, yV.totalTicks - 1);
        let jV = null,
          RV = !1;
        const eV = () => {
          var VV, GV;
          return (null === (VV = MV()) || void 0 === VV || null === (GV = VV.view) || void 0 === GV ? void 0 : GV.state) === EV.yd.Playing
        };
        return {
          qM: EV.Jd,
          playbackMarkInTick: null !== (lV = null === (fV = yV.mark) || void 0 === fV ? void 0 : fV.inTick) && void 0 !== lV ? lV : null,
          startFailure: () => {
            const VV = MV();
            return null === VV ? "Another replay opened. Export it again from there." : vV(VV) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var VV, GV;
            return null !== (VV = null === (GV = MV()) || void 0 === GV ? void 0 : GV.fileName) && void 0 !== VV ? VV : null
          },
          playbackSpeed: () => {
            var VV, GV, FV;
            return null !== (VV = null === (GV = MV()) || void 0 === GV || null === (FV = GV.view) || void 0 === FV ? void 0 : FV.speed) && void 0 !== VV ? VV : 1
          },
          setPlaybackSpeed: VV => {
            var GV;
            null === (GV = MV()) || void 0 === GV || GV.setSpeed(VV)
          },
          play: () => {
            var VV;
            RV = !1, jV = dV(), null === (VV = MV()) || void 0 === VV || VV.play()
          },
          pause: () => {
            var VV;
            null === (VV = MV()) || void 0 === VV || VV.pause()
          },
          seekToTick: VV => {
            var GV;
            null === (GV = MV()) || void 0 === GV || GV.seek(VV, !0)
          },
          seekSettled: () => new Promise((VV => {
            const GV = setInterval((() => {
              const FV = MV();
              null === FV ? (clearInterval(GV), VV()) : FV.held.includes("seek") || (clearInterval(GV), setTimeout(VV, WV))
            }), ZV)
          })),
          isPlaying: () => {
            var VV, GV, FV;
            return null !== jV && null !== MV() && (!!eV() || !RV && (null !== (VV = null === (GV = MV()) || void 0 === GV || null === (FV = GV.view) || void 0 === FV ? void 0 : FV.PX) && void 0 !== VV ? VV : 0) < LV && dV() - jV < rV)
          },
          watchPlayback: GV => {
            const FV = VV.watchViewer((() => {
                RV ||= null !== jV && eV(), GV()
              })),
              kV = setTimeout(GV, rV + 1);
            return () => {
              clearTimeout(kV), FV()
            }
          },
          playbackFailure: () => {
            var VV, GV;
            const FV = MV();
            return null === FV ? "The replay closed before the video finished." : (null !== (VV = null === (GV = FV.view) || void 0 === GV ? void 0 : GV.PX) && void 0 !== VV ? VV : 0) >= LV ? null : RV ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => IV,
          closeViewer: () => {
            VV.requestViewer("close")
          },
          reopenViewer: () => {
            VV.requestViewer("open")
          },
          holdInput: uV.e
        }
      }(VV)))
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);