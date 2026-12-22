export const id = 92;
export const ids = [84, 92, 128];
export const modules = {
  39257: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      f: () => ZF,
      g: () => uF,
      k: () => HF,
      m: () => pF
    });
    var EF = yF(104),
      VF = yF(2389);
    const UF = ".bloxdreplay",
      ZF = "application/octet-stream";

    function pF() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${UF}`
    }

    function uF() {
      return !(0, EF.isMobileApp)()
    }

    function HF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pF();
      return (0, VF.b)(new Blob([FF], {
        type: ZF
      }), LF), LF
    }
  },
  42780: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => rF,
      g: () => AF
    });
    var EF = yF(698),
      VF = yF(36),
      UF = yF(10131);
    const ZF = "replayFileKeptForReload",
      pF = "replayFileKeptForReloadAt",
      uF = "replayFileKeptForReloadTab",
      HF = 3e5,
      NF = 5e3;
    async function rF(FF, LF) {
      const yF = Date.now(),
        UF = {
          at: yF,
          bytes: FF,
          source: LF
        },
        HF = await Promise.race([(async () => await VF.f.setItem(pF, yF) && VF.f.setItem(ZF, UF))(), (0, EF.M)(NF).then((() => !1))]);
      HF || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const rF = {
        at: yF,
        Ar: HF
      };
      VF.j.setItem(uF, rF)
    }
    async function AF() {
      var FF;
      const LF = VF.j.getItem(uF);
      null !== LF && VF.j.removeItem(uF);
      const yF = Date.now(),
        EF = await VF.f.getItem(pF),
        NF = null !== LF && yF - LF.at <= HF,
        rF = null !== LF && EF === LF.at;
      let AF = null;
      if (null !== EF && (rF || ("number" !== typeof EF || yF - EF > HF)) && (AF = NF && rF && LF.Ar ? await VF.f.getItem(ZF) : null, await Promise.all([VF.f.removeItem(pF), VF.f.removeItem(ZF)])), !NF) return null;
      if ((null === (FF = AF) || void 0 === FF ? void 0 : FF.at) !== LF.at) throw new Error(UF.b.replayNotKept.text);
      return {
        bytes: AF.bytes,
        source: AF.source
      }
    }
  },
  42773: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF,
      f: () => UF,
      j: () => VF
    });
    const EF = [9];

    function VF(FF) {
      return EF.includes(FF)
    }

    function UF(FF) {
      return null !== FF && FF >= 3 && FF < EF[0]
    }
  },
  10131: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      e: () => HF,
      g: () => NF,
      j: () => uF
    });
    var EF = yF(22);
    const VF = 1500,
      UF = 1e3,
      ZF = {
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
      pF = new Set(Object.values(ZF).filter((FF => "Error" === FF.type)).map((FF => FF.text)));

    function uF(FF) {
      return FF instanceof Error && pF.has(FF.message) ? FF.message : void 0
    }

    function HF(FF) {
      EF.j.Hr("hideBottomMessage", FF.text)
    }

    function NF(FF) {
      var LF;
      const yF = null !== (LF = FF.timeoutMs) && void 0 !== LF ? LF : "Error" === FF.type ? VF : UF;
      EF.j.Hr("showBottomMessage", {
        message: FF.text,
        timeoutLength: yF,
        type: FF.type
      })
    }
  },
  7838: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      Howl: () => VF.Howl,
      Howler: () => VF.Howler,
      howlerOutput: () => uF,
      howlerResumed: () => RF,
      musicOutput: () => MF,
      readyAudioContext: () => gF,
      resumeHowler: () => aF,
      whenAudioOutput: () => eF
    });
    var EF, VF = yF(7840),
      UF = yF(1084),
      ZF = yF(7188);
    const pF = VF.Howler,
      uF = pF;

    function HF() {
      var FF, LF;
      if (pF.ctx || !pF.usingWebAudio || "undefined" === typeof AudioContext || !(0, ZF.j)()) return;
      const yF = navigator.audioSession;
      let EF;
      "auto" === (null === yF || void 0 === yF ? void 0 : yF.type) && (yF.type = "ambient");
      try {
        EF = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const VF = EF.createGain();
      VF.gain.setValueAtTime(pF._muted ? 0 : null !== (FF = pF._volume) && void 0 !== FF ? FF : 1, EF.currentTime), VF.connect(EF.destination), pF.ctx = EF, pF.masterGain = VF, null === (LF = pF._setup) || void 0 === LF || LF.call(pF)
    }
    pF._mobileUnloaded = !0;
    const NF = pF.volume.bind(VF.Howler);
    pF.volume = function() {
      return HF(), NF(...arguments)
    };
    const rF = pF.mute.bind(VF.Howler);
    pF.mute = FF => (HF(), rF(FF));
    const AF = VF.Howl.prototype,
      CF = AF.init;
    AF.init = function(FF) {
      return HF(), CF.call(this, FF)
    };
    let JF = [];
    const GF = pF._setup;

    function eF(FF) {
      pF.ctx && pF.masterGain ? FF() : JF.push(FF)
    }

    function bF() {
      for (; pF._html5AudioPool.length < pF.html5PoolSize;) {
        const FF = new Audio;
        FF._unlocked = !0, pF._releaseHtml5Audio(FF)
      }
      for (const LF of pF._howls)
        if (!LF._webAudio)
          for (const yF of LF._getSoundIds()) {
            var FF;
            const EF = null === (FF = LF._soundById(yF)) || void 0 === FF ? void 0 : FF._node;
            EF && !EF._unlocked && (EF._unlocked = !0, EF.load())
          }
    }
    pF._setup = function() {
      if (null === GF || void 0 === GF || GF.call(this), pF.ctx && pF.masterGain && JF.length > 0) {
        const LF = JF;
        JF = [];
        for (const yF of LF) try {
          yF()
        } catch (FF) {
          console.error("Audio output waiter failed", FF)
        }
      }
    }, (0, ZF.j)() && (pF._unlockAudio = () => {
      const FF = pF.ctx;
      if (pF._audioUnlocked || !FF) return;
      pF.autoUnlock = !1;
      const LF = FF.createBuffer(1, 1, 22050);
      pF._scratchBuffer = LF;
      const yF = new AbortController;
      let EF = "afterPaint";
      const VF = () => {
          var EF;
          if (pF._audioUnlocked) return;
          null === (EF = pF._autoResume) || void 0 === EF || EF.call(pF);
          const VF = FF.createBufferSource();
          VF.buffer = LF, VF.connect(FF.destination), VF.start(0), FF.resume().catch((() => {})), VF.onended = () => {
            VF.disconnect(0), pF._audioUnlocked = !0, yF.abort();
            for (const FF of pF._howls) FF._emit("unlock")
          }
        },
        uF = () => {
          bF(), VF()
        },
        HF = LF => {
          if (bF(), "inTap" === EF) {
            if ("running" === FF.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), VF()
          } else "afterPaint" === EF && (EF = "queued", (0, UF.e)(LF.timeStamp, (() => {
            EF = "inTap", VF()
          })))
        };
      for (const UF of ["touchstart", "touchend"]) document.addEventListener(UF, uF, {
        capture: !0,
        signal: yF.signal
      });
      for (const UF of ZF.c) document.addEventListener(UF, HF, {
        capture: !0,
        signal: yF.signal
      })
    });
    let vF = 0;
    const QF = null === (EF = pF._autoSuspend) || void 0 === EF ? void 0 : EF.bind(VF.Howler);

    function MF() {
      gF();
      const {
        ctx: FF,
        masterGain: LF
      } = pF;
      return FF && LF ? {
        ctx: FF,
        destination: LF,
        holdAwake: FF => {
          var LF, yF;
          (vF += FF ? 1 : -1, FF) ? null === (LF = pF._autoResume) || void 0 === LF || LF.call(pF): null === (yF = pF._autoSuspend) || void 0 === yF || yF.call(pF)
        },
        sleep: () => {
          var LF;
          if (vF > 0 || "suspending" === pF.state || "running" !== FF.state) return;
          wF(), null === (LF = pF._autoSuspend) || void 0 === LF || LF.call(pF);
          const yF = pF._suspendTimer;
          if (null === yF || void 0 === yF) return;
          clearTimeout(yF), pF._suspendTimer = null, pF.state = "suspending";
          const EF = () => {
            var FF, LF;
            (pF.state = "suspended", pF._resumeAfterSuspend) && (delete pF._resumeAfterSuspend, null === (FF = pF._autoResume) || void 0 === FF || FF.call(pF), null === (LF = pF._autoSuspend) || void 0 === LF || LF.call(pF))
          };
          FF.suspend().then(EF, EF)
        },
        wake: aF
      } : null
    }

    function wF() {
      pF._suspendTimer && (clearTimeout(pF._suspendTimer), pF._suspendTimer = null)
    }

    function aF() {
      const FF = pF.ctx;
      if (FF && "running" !== FF.state) {
        if ("suspending" === pF.state) return pF._resumeAfterSuspend = !0, void FF.resume().catch((() => {}));
        wF(), FF.resume().then(qF, (() => {}))
      }
    }

    function RF() {
      "suspending" !== pF.state ? qF() : pF._resumeAfterSuspend = !0
    }

    function qF() {
      var FF;
      pF.state = "running";
      for (const LF of pF._howls) LF._emit("resume");
      null === (FF = pF._autoSuspend) || void 0 === FF || FF.call(pF)
    }

    function gF() {
      var FF;
      (pF.volume(), pF.ctx && pF.autoUnlock) && (null === (FF = pF._unlockAudio) || void 0 === FF || FF.call(pF))
    }
    QF && (pF._autoSuspend = () => vF > 0 ? VF.Howler : QF()), Promise.all([yF.e(259), yF.e(258)]).then((() => yF(13448))).catch((FF => {
      console.error("Button click sound failed to load", FF)
    }))
  },
  54223: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF,
      e: () => VF
    });
    const EF = ["recording", "freecam", "keyframe"];

    function VF() {
      const FF = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(FF[1]) << 32n | BigInt(FF[0])
    }
  },
  65220: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      HOLD_TIMEOUT_MS: () => HF,
      ReplayViewer: () => rF
    });
    var EF = yF(10131),
      VF = yF(42780),
      UF = yF(42773),
      ZF = yF(7196),
      pF = yF(7751),
      uF = yF(54223);
    const HF = 1e4,
      NF = new Set(["QC"]);
    class rF {
      constructor(FF) {
        var LF;
        this.deps = FF, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (LF = FF.now) && void 0 !== LF ? LF : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== pF.Kd.None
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
        return this.cropping ? EF.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(FF, LF) {
        var yF, UF, ZF, uF;
        const {
          client: HF
        } = this.deps;
        if (!this.playback) {
          if (!HF.setPlayback(!0)) throw new Error(EF.b.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const NF = this.epoch;
        let rF;
        try {
          var AF;
          rF = await HF.open(FF, (() => (0, VF.e)(FF, LF)), null !== (AF = LF.followEntityId) && void 0 !== AF ? AF : null)
        } finally {
          this.loadingOpens--
        }
        if (NF !== this.epoch && "reloading" !== rF) throw new Error(EF.b.coreStopped.text);
        if ("opening" !== rF) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const FF = function(FF) {
            switch (FF) {
              case "reloading":
                return null;
              case "stopped":
              case pF.Dd.ModuleTrap:
                return EF.b.coreStopped;
              case pF.Dd.ModuleLoad:
                return EF.b.viewerLoadFailed;
              case pF.Dd.TooLarge:
                return EF.b.cantOpen
            }
          }(rF);
          if (null === FF) return;
          throw new Error(FF.text)
        }
        return this.rejectSave(new Error(EF.b.saveClosed.text)), this.fileName = null !== (yF = null !== (UF = LF.fileName) && void 0 !== UF ? UF : null === (ZF = LF.fileHandle) || void 0 === ZF ? void 0 : ZF.name) && void 0 !== yF ? yF : null, this.fileHandle = null !== (uF = LF.fileHandle) && void 0 !== uF ? uF : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((FF, LF) => {
          this.pendingOpen = {
            resolve: FF,
            reject: LF
          }
        }))
      }
      play() {
        this.holds.has("QC") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("QC")
      }
      seek(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const yF = this.lastView;
        null !== yF && (LF || FF < yF.Kr) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(FF, LF)
      }
      setSpeed(FF) {
        this.deps.client.setSpeed(FF)
      }
      setCameraMode(FF) {
        this.deps.client.setCameraMode(FF)
      }
      cycleCameraMode() {
        const FF = this.lastView;
        null !== FF && FF.state !== pF.Kd.None && this.setCameraMode(uF.d[(uF.d.indexOf(FF.cameraMode) + 1) % uF.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(FF) {
        this.edited(this.deps.client.setKeyframe(FF))
      }
      moveKeyframe(FF, LF) {
        this.edited(this.deps.client.moveKeyframe(FF, LF))
      }
      deleteKeyframes(FF, LF) {
        this.edited(this.deps.client.deleteKeyframes(FF, LF))
      }
      setMark(FF) {
        let {
          edit: LF = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const yF = this.deps.client.setMark(FF);
        LF && this.edited(yF)
      }
      crop(FF, LF) {
        return !(LF <= FF) && (null !== this.pendingSave ? (this.deps.notify(EF.b.saveBusy), !1) : !!this.deps.client.crop(FF, LF) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(EF.b.saveBusy.text)) : new Promise(((FF, LF) => {
          const yF = {
            resolve: FF,
            reject: LF
          };
          this.pendingSave = yF, this.editsAtSave = this.edits, this.deps.client.save((0, uF.e)()).then((FF => {
            this.pendingSave === yF && this.saveStarted(FF)
          }), (FF => {
            this.pendingSave === yF && this.rejectSave(FF instanceof Error ? FF : new Error(String(FF)))
          }))
        }))
      }
      saveStarted(FF) {
        switch (FF) {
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
      markSaved(FF, LF) {
        var yF, EF;
        this.fileHandle = FF, this.fileName = null !== (yF = null !== (EF = null === FF || void 0 === FF ? void 0 : FF.name) && void 0 !== EF ? EF : LF) && void 0 !== yF ? yF : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(EF.b.coreStopped.text)), this.rejectSave(new Error(EF.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var FF, LF, yF;
        const EF = this.deps.client.view(),
          VF = EF !== this.lastView;
        this.lastView = EF, this.opening && null !== EF && EF.state !== pF.Kd.None && EF.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, ZF.h)()), this.cropAsked ? (this.cropAsked = !1, null !== EF && EF.state === pF.Kd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== EF && EF.state !== pF.Kd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const UF = 0 === this.settleFrames && 0 === (null !== (FF = null === (LF = (yF = this.deps).meshPending) || void 0 === LF ? void 0 : LF.call(yF)) && void 0 !== FF ? FF : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && UF && this.release("opening"), this.holds.has("seek") && UF && this.release("seek"), this.holds.has("crop") && !this.cropRunning && UF && this.release("crop");
        const uF = this.now();
        for (const [ZF, pF] of this.holds) !NF.has(ZF) && uF - pF >= HF && this.release(ZF);
        this.saveRefused && !this.cropping && this.saveFailed(!1), VF && this.deps.onChange()
      }
      cropped() {
        (0, ZF.h)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(FF) {
        switch (FF.reason) {
          case pF.Dd.TooLarge:
            break;
          case pF.Dd.Open:
          case pF.Dd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const LF = (0, UF.f)(FF.version) ? EF.b.replayTooOld : EF.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(LF), this.settleOpen(new Error(LF.text));
            break
          }
          case pF.Dd.Crop:
            if (FF.code === pF.Cd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(EF.b.cropFailed);
            break;
          case pF.Dd.ModuleTrap:
          case pF.Dd.ModuleLoad:
          case pF.Dd.Port:
            this.moduleEnded(FF.reason === pF.Dd.ModuleTrap ? EF.b.coreStopped : EF.b.cantOpen);
            break;
          case pF.Dd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${FF.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(FF) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(FF), this.settleOpen(new Error(FF.text))
      }
      saveDone(FF) {
        const LF = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === LF || void 0 === LF || LF.resolve(FF)
      }
      saveFailed(FF) {
        this.rejectSave(new Error(FF ? EF.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(FF) {
        FF && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(EF.b.cropBusy.text)) : this.deps.notify(EF.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(FF) {
        const LF = this.pendingOpen;
        this.pendingOpen = null, null === FF ? null === LF || void 0 === LF || LF.resolve() : null === LF || void 0 === LF || LF.reject(FF)
      }
      rejectSave(FF) {
        const LF = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === LF || void 0 === LF || LF.reject(FF)
      }
      hold(FF) {
        const LF = 0 === this.holds.size;
        this.holds.set(FF, this.now()), LF && this.deps.setHoldDraws(!0)
      }
      release(FF) {
        this.holds.delete(FF) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  65216: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      MESH_TAIL_MS: () => zF,
      PLAY_START_TIMEOUT_MS: () => mF,
      startWasmReplayVideoExport: () => oF
    });
    var EF = yF(2389),
      VF = yF(1789),
      UF = yF(70),
      ZF = yF(1302),
      pF = yF.n(ZF),
      uF = yF(1936),
      HF = yF(1583),
      NF = yF(104);
    const rF = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      AF = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function CF(FF) {
      return "webm" === FF ? rF : AF
    }

    function JF(FF) {
      for (const LF of FF)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(LF)) return LF;
      return null
    }

    function GF(FF) {
      return null !== JF(CF(FF))
    }
    var eF = yF(1546),
      bF = yF(1343);
    const vF = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function QF() {
      return GF("webm") ? "webm" : GF("mp4") ? "mp4" : "webm"
    }

    function MF(FF) {
      let {
        cards: LF
      } = FF;
      return (0, bF.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: LF.map((FF => (0, bF.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, bF.jsx)(eF.d, {
            level: 2,
            className: pF()("ReplayVideoExportOptionCard", {
              Selected: FF.selected,
              Disabled: FF.disabled
            }),
            onClick: () => {
              FF.disabled || FF.onSelect()
            },
            children: (0, bF.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, bF.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: FF.label
              }), (0, bF.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: FF.description
              })]
            })
          }), FF.disabled && FF.disabledReason && (0, bF.jsx)(eF.d, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: FF.disabledReason
          })]
        }, FF.id)))
      })
    }
    const wF = (0, UF.memo)((function(FF) {
      let {
        hasPlaybackMark: LF,
        canIncludeUi: yF,
        includeUiDisabledReason: EF,
        selectionRef: VF,
        closePopup: ZF
      } = FF;
      const pF = GF("webm") || GF("mp4"),
        [rF, AF] = (0, UF.useState)(QF),
        [CF, JF] = (0, UF.useState)(yF),
        eF = pF && GF(rF);
      if (!pF) {
        const FF = (0, NF.isMobile)() ? "screen recording" : "OBS";
        return (0, bF.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, bF.jsx)(HF.e, {
            children: "Can't export video"
          }), (0, bF.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${FF}.`
          }), (0, bF.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, bF.jsx)(uF.I, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                VF.options = null, ZF()
              },
              children: "Close"
            })
          })]
        })
      }
      const wF = LF ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        aF = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !CF,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            JF(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: CF,
          disabled: !yF,
          disabledReason: EF,
          onSelect: () => {
            JF(!0)
          }
        }],
        RF = vF.map((FF => {
          const LF = GF(FF.id);
          return {
            id: FF.id,
            label: FF.label,
            description: FF.description,
            selected: rF === FF.id,
            disabled: !LF,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              AF(FF.id)
            }
          }
        }));
      return (0, bF.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, bF.jsx)(HF.e, {
          children: "Export video?"
        }), (0, bF.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: wF
        }), (0, bF.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, bF.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, bF.jsx)(MF, {
            cards: aF
          })]
        }), (0, bF.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, bF.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, bF.jsx)(MF, {
            cards: RF
          })]
        }), (0, bF.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, bF.jsx)(uF.i, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !eF,
            onClick: () => {
              VF.options = {
                format: rF,
                includeUi: yF && CF
              }, ZF()
            },
            children: "Export"
          }), (0, bF.jsx)(uF.I, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              VF.options = null, ZF()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var aF = yF(39257),
      RF = yF(10131),
      qF = yF(7838),
      gF = yF(7205),
      fF = yF(7196);
    let tF = null;

    function XF() {
      return function() {
        const FF = (0, fF.e)();
        for (const {
            group: LF,
            dataAttr: yF
          }
          of gF.f)
          if (yF && FF[LF]) return !0;
        return !1
      }() ? function() {
        var FF;
        return "function" === typeof(null === (FF = navigator.mediaDevices) || void 0 === FF ? void 0 : FF.getDisplayMedia)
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
    async function kF(FF, LF, yF) {
      return FF ? async function() {
        const FF = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const LF of FF.getAudioTracks()) LF.stop(), FF.removeTrack(LF);
        return FF
      }(): LF().captureStream(Math.max(1, Math.round(yF)))
    }
    var PF = yF(44193);
    let nF = !1;

    function IF(FF) {
      FF.holdInput(!1), (0, PF.d)(!1)
    }
    async function DF(FF) {
      var LF, yF;
      if ((0, PF.b)() || nF) return;
      const UF = FF();
      if (!UF) return;
      if (!(0, aF.g)()) return void VF.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: RF.b.appCantSave.text,
        confirmText: "OK"
      });
      nF = !0;
      let ZF = null;
      const pF = UF.playbackMarkInTick,
        {
          canIncludeUi: uF,
          includeUiDisabledReason: HF
        } = XF();
      try {
        ZF = await async function(FF) {
          let {
            hasPlaybackMark: LF,
            canIncludeUi: yF,
            includeUiDisabledReason: EF
          } = FF;
          const UF = {
              options: null
            },
            ZF = VF.NotificationProvider.showCustomPopup({
              body: FF => (0, bF.jsx)(wF, {
                hasPlaybackMark: LF,
                canIncludeUi: yF,
                includeUiDisabledReason: EF,
                selectionRef: UF,
                closePopup: FF
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await ZF.getResult() ? null : UF.options
        }({
          hasPlaybackMark: null !== pF,
          canIncludeUi: uF,
          includeUiDisabledReason: HF
        })
      } finally {
        nF = !1
      }
      if (!ZF) return;
      const NF = null !== (LF = null === (yF = UF.startFailure) || void 0 === yF ? void 0 : yF.call(UF)) && void 0 !== LF ? LF : null;
      if (null !== NF) return void VF.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: NF
      });
      if (! function(FF) {
          return !(0, PF.b)() && ((0, PF.d)(!0), FF.holdInput(!0), !0)
        }(UF)) return;
      let rF = null;
      try {
        rF = await kF(ZF.includeUi, (() => UF.canvas()), UF.bA)
      } catch (fF) {
        return console.error("Failed to create video stream for export", fF), IF(UF), void VF.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: fF instanceof Error ? fF.message : "Could not start capture."
        })
      }
      let AF = null;
      const GF = [];
      let eF = null,
        vF = null;
      try {
        var QF, MF, gF;
        AF = UF.playbackSpeed(), UF.closeViewer(), UF.setPlaybackSpeed(1), UF.pause(), UF.seekToTick(null !== pF && void 0 !== pF ? pF : 0);
        const FF = await async function() {
          const FF = qF.Howler.masterGain;
          if (!qF.Howler.ctx || !FF) return null;
          await qF.Howler.ctx.resume();
          const LF = qF.Howler.ctx.createMediaStreamDestination();
          FF.connect(LF), tF = LF;
          const [yF] = LF.stream.getAudioTracks();
          return null !== yF && void 0 !== yF ? yF : null
        }();
        vF = new MediaStream;
        for (const EF of rF.getVideoTracks()) vF.addTrack(EF);
        FF && vF.addTrack(FF);
        const LF = function(FF) {
          const LF = JF(CF(FF));
          if (!LF) throw new Error(`No MediaRecorder mime type available for ${FF}`);
          return LF
        }(ZF.format);
        eF = new MediaRecorder(vF, {
          mimeType: LF,
          videoBitsPerSecond: 8e6
        }), eF.ondataavailable = FF => {
          FF.data.size > 0 && GF.push(FF.data)
        };
        const yF = new Promise((FF => {
          eF.onstop = () => {
            FF()
          }
        }));
        await (null === (QF = UF.seekSettled) || void 0 === QF ? void 0 : QF.call(UF));
        const [uF] = rF.getVideoTracks();
        eF.start(250), UF.play();
        const HF = await
        function(FF, LF, yF) {
          return new Promise((EF => {
            let VF = !1;
            const UF = FF => {
                VF || (VF = !0, pF(), LF.removeEventListener("ended", ZF), EF(FF))
              },
              ZF = () => {
                UF("captureLost")
              },
              pF = FF.watchPlayback((() => {
                FF.isPlaying() || UF("completed")
              }));
            LF.addEventListener("ended", ZF), yF.onerror = () => {
              UF("recorderError")
            }, "ended" !== LF.readyState ? FF.isPlaying() || UF("completed") : UF("captureLost")
          }))
        }(UF, uF, eF);
        if (UF.pause(), "inactive" !== eF.state && eF.stop(), await yF, "captureLost" === HF) return void VF.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === HF) return void VF.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const NF = null !== (MF = null === (gF = UF.playbackFailure) || void 0 === gF ? void 0 : gF.call(UF)) && void 0 !== MF ? MF : null;
        if (null !== NF) return void VF.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${NF} Nothing was saved.`
        });
        const bF = new Blob(GF, {
          type: LF
        });
        bF.size > 0 ? (0, EF.b)(bF, function(FF, LF) {
          const yF = function(FF) {
            return "mp4" === FF ? "mp4" : "webm"
          }(LF);
          if (FF) return `${FF.replace(/\.bloxdreplay$/i,"")}.${yF}`;
          return `bloxd-replay-${Date.now()}.${yF}`
        }(UF.fileName(), ZF.format)) : VF.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (fF) {
        console.error("Replay video export failed", fF), VF.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: fF instanceof Error ? fF.message : "Something went wrong while exporting."
        })
      } finally {
        if (eF && "inactive" !== eF.state) try {
          eF.stop()
        } catch (fF) {
          console.error("Failed to stop MediaRecorder", fF)
        }! function() {
          const FF = qF.Howler.masterGain;
          if (tF && FF) {
            try {
              FF.disconnect(tF)
            } catch (fF) {
              console.error("Failed to disconnect Howler export tee", fF)
            }
            tF = null
          } else tF = null
        }();
        for (const FF of rF.getTracks()) FF.stop();
        if (vF)
          for (const FF of vF.getTracks()) FF.stop();
        null !== AF && UF.setPlaybackSpeed(AF), UF.pause(), IF(UF), UF.reopenViewer()
      }
    }
    var WF = yF(65220),
      KF = yF(7751),
      cF = yF(4203);
    const mF = WF.HOLD_TIMEOUT_MS + 5e3,
      hF = 50,
      zF = 200;

    function BF(FF) {
      var LF;
      return (null === (LF = FF.view) || void 0 === LF ? void 0 : LF.state) === KF.Kd.Cropping || FF.held.includes("crop")
    }

    function oF(FF) {
      return DF((() => function(FF) {
        var LF, yF, EF, VF, UF, ZF;
        const pF = FF.viewer(),
          uF = null !== (LF = null === pF || void 0 === pF ? void 0 : pF.view) && void 0 !== LF ? LF : null,
          HF = FF.canvas();
        if (!pF || !uF || uF.state === KF.Kd.None || 0 === uF.totalTicks || !HF || BF(pF)) return null;
        const NF = null !== (yF = FF.now) && void 0 !== yF ? yF : () => performance.now(),
          rF = pF.id,
          AF = () => {
            const LF = FF.viewer();
            return LF === pF && LF.id === rF && LF.isOpen ? LF : null
          },
          CF = Math.min(null !== (EF = null === (VF = uF.mark) || void 0 === VF ? void 0 : VF.outTick) && void 0 !== EF ? EF : 1 / 0, uF.totalTicks - 1);
        let JF = null,
          GF = !1;
        const eF = () => {
          var FF, LF;
          return (null === (FF = AF()) || void 0 === FF || null === (LF = FF.view) || void 0 === LF ? void 0 : LF.state) === KF.Kd.Playing
        };
        return {
          bA: KF._d,
          playbackMarkInTick: null !== (UF = null === (ZF = uF.mark) || void 0 === ZF ? void 0 : ZF.inTick) && void 0 !== UF ? UF : null,
          startFailure: () => {
            const FF = AF();
            return null === FF ? "Another replay opened. Export it again from there." : BF(FF) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var FF, LF;
            return null !== (FF = null === (LF = AF()) || void 0 === LF ? void 0 : LF.fileName) && void 0 !== FF ? FF : null
          },
          playbackSpeed: () => {
            var FF, LF, yF;
            return null !== (FF = null === (LF = AF()) || void 0 === LF || null === (yF = LF.view) || void 0 === yF ? void 0 : yF.speed) && void 0 !== FF ? FF : 1
          },
          setPlaybackSpeed: FF => {
            var LF;
            null === (LF = AF()) || void 0 === LF || LF.setSpeed(FF)
          },
          play: () => {
            var FF;
            GF = !1, JF = NF(), null === (FF = AF()) || void 0 === FF || FF.play()
          },
          pause: () => {
            var FF;
            null === (FF = AF()) || void 0 === FF || FF.pause()
          },
          seekToTick: FF => {
            var LF;
            null === (LF = AF()) || void 0 === LF || LF.seek(FF, !0)
          },
          seekSettled: () => new Promise((FF => {
            const LF = setInterval((() => {
              const yF = AF();
              null === yF ? (clearInterval(LF), FF()) : yF.held.includes("seek") || (clearInterval(LF), setTimeout(FF, zF))
            }), hF)
          })),
          isPlaying: () => {
            var FF, LF, yF;
            return null !== JF && null !== AF() && (!!eF() || !GF && (null !== (FF = null === (LF = AF()) || void 0 === LF || null === (yF = LF.view) || void 0 === yF ? void 0 : yF.Kr) && void 0 !== FF ? FF : 0) < CF && NF() - JF < mF)
          },
          watchPlayback: LF => {
            const yF = FF.watchViewer((() => {
                GF ||= null !== JF && eF(), LF()
              })),
              EF = setTimeout(LF, mF + 1);
            return () => {
              clearTimeout(EF), yF()
            }
          },
          playbackFailure: () => {
            var FF, LF;
            const yF = AF();
            return null === yF ? "The replay closed before the video finished." : (null !== (FF = null === (LF = yF.view) || void 0 === LF ? void 0 : LF.Kr) && void 0 !== FF ? FF : 0) >= CF ? null : GF ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => HF,
          closeViewer: () => {
            FF.requestViewer("close")
          },
          reopenViewer: () => {
            FF.requestViewer("open")
          },
          holdInput: cF.h
        }
      }(FF)))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);