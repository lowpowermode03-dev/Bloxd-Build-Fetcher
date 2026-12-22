export const id = 92;
export const ids = [84, 92, 128];
export const modules = {
  39098: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      d: () => xk,
      f: () => Jk,
      j: () => dk,
      m: () => Hk
    });
    var Qk = Gk(110),
      hk = Gk(2316);
    const ck = ".bloxdreplay",
      xk = "application/octet-stream";

    function Hk() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${ck}`
    }

    function Jk() {
      return !(0, Qk.isMobileApp)()
    }

    function dk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hk();
      return (0, hk.c)(new Blob([kk], {
        type: xk
      }), mk), mk
    }
  },
  42698: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => jk,
      f: () => Mk
    });
    var Qk = Gk(745),
      hk = Gk(39),
      ck = Gk(10170);
    const xk = "replayFileKeptForReload",
      Hk = "replayFileKeptForReloadAt",
      Jk = "replayFileKeptForReloadTab",
      dk = 3e5,
      Zk = 5e3;
    async function jk(kk, mk) {
      const Gk = Date.now(),
        ck = {
          at: Gk,
          bytes: kk,
          source: mk
        },
        dk = await Promise.race([(async () => await hk.f.setItem(Hk, Gk) && hk.f.setItem(xk, ck))(), (0, Qk.L)(Zk).then((() => !1))]);
      dk || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const jk = {
        at: Gk,
        Sj: dk
      };
      hk.l.setItem(Jk, jk)
    }
    async function Mk() {
      var kk;
      const mk = hk.l.getItem(Jk);
      null !== mk && hk.l.removeItem(Jk);
      const Gk = Date.now(),
        Qk = await hk.f.getItem(Hk),
        Zk = null !== mk && Gk - mk.at <= dk,
        jk = null !== mk && Qk === mk.at;
      let Mk = null;
      if (null !== Qk && (jk || ("number" !== typeof Qk || Gk - Qk > dk)) && (Mk = Zk && jk && mk.Sj ? await hk.f.getItem(xk) : null, await Promise.all([hk.f.removeItem(Hk), hk.f.removeItem(xk)])), !Zk) return null;
      if ((null === (kk = Mk) || void 0 === kk ? void 0 : kk.at) !== mk.at) throw new Error(ck.c.replayNotKept.text);
      return {
        bytes: Mk.bytes,
        source: Mk.source
      }
    }
  },
  42689: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk,
      e: () => ck,
      h: () => hk
    });
    const Qk = [9];

    function hk(kk) {
      return Qk.includes(kk)
    }

    function ck(kk) {
      return null !== kk && kk >= 3 && kk < Qk[0]
    }
  },
  10170: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      g: () => dk,
      k: () => Zk,
      n: () => Jk
    });
    var Qk = Gk(27);
    const hk = 1500,
      ck = 1e3,
      xk = {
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
      Hk = new Set(Object.values(xk).filter((kk => "Error" === kk.type)).map((kk => kk.text)));

    function Jk(kk) {
      return kk instanceof Error && Hk.has(kk.message) ? kk.message : void 0
    }

    function dk(kk) {
      Qk.l.Ij("hideBottomMessage", kk.text)
    }

    function Zk(kk) {
      var mk;
      const Gk = null !== (mk = kk.timeoutMs) && void 0 !== mk ? mk : "Error" === kk.type ? hk : ck;
      Qk.l.Ij("showBottomMessage", {
        message: kk.text,
        timeoutLength: Gk,
        type: kk.type
      })
    }
  },
  7847: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      Howl: () => hk.Howl,
      Howler: () => hk.Howler,
      howlerOutput: () => Jk,
      howlerResumed: () => Pk,
      musicOutput: () => qk,
      readyAudioContext: () => ik,
      resumeHowler: () => Rk,
      whenAudioOutput: () => Uk
    });
    var Qk, hk = Gk(7852),
      ck = Gk(1114),
      xk = Gk(7197);
    const Hk = hk.Howler,
      Jk = Hk;

    function dk() {
      var kk, mk;
      if (Hk.ctx || !Hk.usingWebAudio || "undefined" === typeof AudioContext || !(0, xk.i)()) return;
      const Gk = navigator.audioSession;
      let Qk;
      "auto" === (null === Gk || void 0 === Gk ? void 0 : Gk.type) && (Gk.type = "ambient");
      try {
        Qk = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const hk = Qk.createGain();
      hk.gain.setValueAtTime(Hk._muted ? 0 : null !== (kk = Hk._volume) && void 0 !== kk ? kk : 1, Qk.currentTime), hk.connect(Qk.destination), Hk.ctx = Qk, Hk.masterGain = hk, null === (mk = Hk._setup) || void 0 === mk || mk.call(Hk)
    }
    Hk._mobileUnloaded = !0;
    const Zk = Hk.volume.bind(hk.Howler);
    Hk.volume = function() {
      return dk(), Zk(...arguments)
    };
    const jk = Hk.mute.bind(hk.Howler);
    Hk.mute = kk => (dk(), jk(kk));
    const Mk = hk.Howl.prototype,
      nk = Mk.init;
    Mk.init = function(kk) {
      return dk(), nk.call(this, kk)
    };
    let ek = [];
    const Xk = Hk._setup;

    function Uk(kk) {
      Hk.ctx && Hk.masterGain ? kk() : ek.push(kk)
    }

    function gk() {
      for (; Hk._html5AudioPool.length < Hk.html5PoolSize;) {
        const kk = new Audio;
        kk._unlocked = !0, Hk._releaseHtml5Audio(kk)
      }
      for (const mk of Hk._howls)
        if (!mk._webAudio)
          for (const Gk of mk._getSoundIds()) {
            var kk;
            const Qk = null === (kk = mk._soundById(Gk)) || void 0 === kk ? void 0 : kk._node;
            Qk && !Qk._unlocked && (Qk._unlocked = !0, Qk.load())
          }
    }
    Hk._setup = function() {
      if (null === Xk || void 0 === Xk || Xk.call(this), Hk.ctx && Hk.masterGain && ek.length > 0) {
        const mk = ek;
        ek = [];
        for (const Gk of mk) try {
          Gk()
        } catch (kk) {
          console.error("Audio output waiter failed", kk)
        }
      }
    }, (0, xk.i)() && (Hk._unlockAudio = () => {
      const kk = Hk.ctx;
      if (Hk._audioUnlocked || !kk) return;
      Hk.autoUnlock = !1;
      const mk = kk.createBuffer(1, 1, 22050);
      Hk._scratchBuffer = mk;
      const Gk = new AbortController;
      let Qk = "afterPaint";
      const hk = () => {
          var Qk;
          if (Hk._audioUnlocked) return;
          null === (Qk = Hk._autoResume) || void 0 === Qk || Qk.call(Hk);
          const hk = kk.createBufferSource();
          hk.buffer = mk, hk.connect(kk.destination), hk.start(0), kk.resume().catch((() => {})), hk.onended = () => {
            hk.disconnect(0), Hk._audioUnlocked = !0, Gk.abort();
            for (const kk of Hk._howls) kk._emit("unlock")
          }
        },
        Jk = () => {
          gk(), hk()
        },
        dk = mk => {
          if (gk(), "inTap" === Qk) {
            if ("running" === kk.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), hk()
          } else "afterPaint" === Qk && (Qk = "queued", (0, ck.c)(mk.timeStamp, (() => {
            Qk = "inTap", hk()
          })))
        };
      for (const ck of ["touchstart", "touchend"]) document.addEventListener(ck, Jk, {
        capture: !0,
        signal: Gk.signal
      });
      for (const ck of xk.b) document.addEventListener(ck, dk, {
        capture: !0,
        signal: Gk.signal
      })
    });
    let lk = 0;
    const pk = null === (Qk = Hk._autoSuspend) || void 0 === Qk ? void 0 : Qk.bind(hk.Howler);

    function qk() {
      ik();
      const {
        ctx: kk,
        masterGain: mk
      } = Hk;
      return kk && mk ? {
        ctx: kk,
        destination: mk,
        holdAwake: kk => {
          var mk, Gk;
          (lk += kk ? 1 : -1, kk) ? null === (mk = Hk._autoResume) || void 0 === mk || mk.call(Hk): null === (Gk = Hk._autoSuspend) || void 0 === Gk || Gk.call(Hk)
        },
        sleep: () => {
          var mk;
          if (lk > 0 || "suspending" === Hk.state || "running" !== kk.state) return;
          Ck(), null === (mk = Hk._autoSuspend) || void 0 === mk || mk.call(Hk);
          const Gk = Hk._suspendTimer;
          if (null === Gk || void 0 === Gk) return;
          clearTimeout(Gk), Hk._suspendTimer = null, Hk.state = "suspending";
          const Qk = () => {
            var kk, mk;
            (Hk.state = "suspended", Hk._resumeAfterSuspend) && (delete Hk._resumeAfterSuspend, null === (kk = Hk._autoResume) || void 0 === kk || kk.call(Hk), null === (mk = Hk._autoSuspend) || void 0 === mk || mk.call(Hk))
          };
          kk.suspend().then(Qk, Qk)
        },
        wake: Rk
      } : null
    }

    function Ck() {
      Hk._suspendTimer && (clearTimeout(Hk._suspendTimer), Hk._suspendTimer = null)
    }

    function Rk() {
      const kk = Hk.ctx;
      if (kk && "running" !== kk.state) {
        if ("suspending" === Hk.state) return Hk._resumeAfterSuspend = !0, void kk.resume().catch((() => {}));
        Ck(), kk.resume().then(Lk, (() => {}))
      }
    }

    function Pk() {
      "suspending" !== Hk.state ? Lk() : Hk._resumeAfterSuspend = !0
    }

    function Lk() {
      var kk;
      Hk.state = "running";
      for (const mk of Hk._howls) mk._emit("resume");
      null === (kk = Hk._autoSuspend) || void 0 === kk || kk.call(Hk)
    }

    function ik() {
      var kk;
      (Hk.volume(), Hk.ctx && Hk.autoUnlock) && (null === (kk = Hk._unlockAudio) || void 0 === kk || kk.call(Hk))
    }
    pk && (Hk._autoSuspend = () => lk > 0 ? hk.Howler : pk()), Promise.all([Gk.e(259), Gk.e(258)]).then((() => Gk(13467))).catch((kk => {
      console.error("Button click sound failed to load", kk)
    }))
  },
  54213: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Qk,
      f: () => hk
    });
    const Qk = ["recording", "freecam", "keyframe"];

    function hk() {
      const kk = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(kk[1]) << 32n | BigInt(kk[0])
    }
  },
  65264: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      HOLD_TIMEOUT_MS: () => dk,
      ReplayViewer: () => jk
    });
    var Qk = Gk(10170),
      hk = Gk(42698),
      ck = Gk(42689),
      xk = Gk(7208),
      Hk = Gk(7786),
      Jk = Gk(54213);
    const dk = 1e4,
      Zk = new Set(["un"]);
    class jk {
      constructor(kk) {
        var mk;
        this.deps = kk, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (mk = kk.now) && void 0 !== mk ? mk : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Hk.Gd.None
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
        return this.cropping ? Qk.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(kk, mk) {
        var Gk, ck, xk, Jk;
        const {
          client: dk
        } = this.deps;
        if (!this.playback) {
          if (!dk.setPlayback(!0)) throw new Error(Qk.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const Zk = this.epoch;
        let jk;
        try {
          var Mk;
          jk = await dk.open(kk, (() => (0, hk.d)(kk, mk)), null !== (Mk = mk.followEntityId) && void 0 !== Mk ? Mk : null)
        } finally {
          this.loadingOpens--
        }
        if (Zk !== this.epoch && "reloading" !== jk) throw new Error(Qk.c.coreStopped.text);
        if ("opening" !== jk) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const kk = function(kk) {
            switch (kk) {
              case "reloading":
                return null;
              case "stopped":
              case Hk.ud.ModuleTrap:
                return Qk.c.coreStopped;
              case Hk.ud.ModuleLoad:
                return Qk.c.viewerLoadFailed;
              case Hk.ud.TooLarge:
                return Qk.c.cantOpen
            }
          }(jk);
          if (null === kk) return;
          throw new Error(kk.text)
        }
        return this.rejectSave(new Error(Qk.c.saveClosed.text)), this.fileName = null !== (Gk = null !== (ck = mk.fileName) && void 0 !== ck ? ck : null === (xk = mk.fileHandle) || void 0 === xk ? void 0 : xk.name) && void 0 !== Gk ? Gk : null, this.fileHandle = null !== (Jk = mk.fileHandle) && void 0 !== Jk ? Jk : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((kk, mk) => {
          this.pendingOpen = {
            resolve: kk,
            reject: mk
          }
        }))
      }
      play() {
        this.holds.has("un") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("un")
      }
      seek(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gk = this.lastView;
        null !== Gk && (mk || kk < Gk.kM) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(kk, mk)
      }
      setSpeed(kk) {
        this.deps.client.setSpeed(kk)
      }
      setCameraMode(kk) {
        this.deps.client.setCameraMode(kk)
      }
      cycleCameraMode() {
        const kk = this.lastView;
        null !== kk && kk.state !== Hk.Gd.None && this.setCameraMode(Jk.c[(Jk.c.indexOf(kk.cameraMode) + 1) % Jk.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(kk) {
        this.edited(this.deps.client.setKeyframe(kk))
      }
      moveKeyframe(kk, mk) {
        this.edited(this.deps.client.moveKeyframe(kk, mk))
      }
      deleteKeyframes(kk, mk) {
        this.edited(this.deps.client.deleteKeyframes(kk, mk))
      }
      setMark(kk) {
        let {
          edit: mk = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Gk = this.deps.client.setMark(kk);
        mk && this.edited(Gk)
      }
      crop(kk, mk) {
        return !(mk <= kk) && (null !== this.pendingSave ? (this.deps.notify(Qk.c.saveBusy), !1) : !!this.deps.client.crop(kk, mk) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Qk.c.saveBusy.text)) : new Promise(((kk, mk) => {
          const Gk = {
            resolve: kk,
            reject: mk
          };
          this.pendingSave = Gk, this.editsAtSave = this.edits, this.deps.client.save((0, Jk.f)()).then((kk => {
            this.pendingSave === Gk && this.saveStarted(kk)
          }), (kk => {
            this.pendingSave === Gk && this.rejectSave(kk instanceof Error ? kk : new Error(String(kk)))
          }))
        }))
      }
      saveStarted(kk) {
        switch (kk) {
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
      markSaved(kk, mk) {
        var Gk, Qk;
        this.fileHandle = kk, this.fileName = null !== (Gk = null !== (Qk = null === kk || void 0 === kk ? void 0 : kk.name) && void 0 !== Qk ? Qk : mk) && void 0 !== Gk ? Gk : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Qk.c.coreStopped.text)), this.rejectSave(new Error(Qk.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var kk, mk, Gk;
        const Qk = this.deps.client.view(),
          hk = Qk !== this.lastView;
        this.lastView = Qk, this.opening && null !== Qk && Qk.state !== Hk.Gd.None && Qk.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, xk.d)()), this.cropAsked ? (this.cropAsked = !1, null !== Qk && Qk.state === Hk.Gd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Qk && Qk.state !== Hk.Gd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const ck = 0 === this.settleFrames && 0 === (null !== (kk = null === (mk = (Gk = this.deps).meshPending) || void 0 === mk ? void 0 : mk.call(Gk)) && void 0 !== kk ? kk : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && ck && this.release("opening"), this.holds.has("seek") && ck && this.release("seek"), this.holds.has("crop") && !this.cropRunning && ck && this.release("crop");
        const Jk = this.now();
        for (const [xk, Hk] of this.holds) !Zk.has(xk) && Jk - Hk >= dk && this.release(xk);
        this.saveRefused && !this.cropping && this.saveFailed(!1), hk && this.deps.onChange()
      }
      cropped() {
        (0, xk.d)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(kk) {
        switch (kk.reason) {
          case Hk.ud.TooLarge:
            break;
          case Hk.ud.Open:
          case Hk.ud.NothingStaged: {
            this.opening = !1, this.release("opening");
            const mk = (0, ck.e)(kk.version) ? Qk.c.replayTooOld : Qk.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(mk), this.settleOpen(new Error(mk.text));
            break
          }
          case Hk.ud.Crop:
            if (kk.code === Hk.sd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Qk.c.cropFailed);
            break;
          case Hk.ud.ModuleTrap:
          case Hk.ud.ModuleLoad:
          case Hk.ud.Port:
            this.moduleEnded(kk.reason === Hk.ud.ModuleTrap ? Qk.c.coreStopped : Qk.c.cantOpen);
            break;
          case Hk.ud.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${kk.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(kk) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(kk), this.settleOpen(new Error(kk.text))
      }
      saveDone(kk) {
        const mk = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === mk || void 0 === mk || mk.resolve(kk)
      }
      saveFailed(kk) {
        this.rejectSave(new Error(kk ? Qk.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(kk) {
        kk && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Qk.c.cropBusy.text)) : this.deps.notify(Qk.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(kk) {
        const mk = this.pendingOpen;
        this.pendingOpen = null, null === kk ? null === mk || void 0 === mk || mk.resolve() : null === mk || void 0 === mk || mk.reject(kk)
      }
      rejectSave(kk) {
        const mk = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === mk || void 0 === mk || mk.reject(kk)
      }
      hold(kk) {
        const mk = 0 === this.holds.size;
        this.holds.set(kk, this.now()), mk && this.deps.setHoldDraws(!0)
      }
      release(kk) {
        this.holds.delete(kk) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  65258: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      MESH_TAIL_MS: () => tk,
      PLAY_START_TIMEOUT_MS: () => Kk,
      startWasmReplayVideoExport: () => Nk
    });
    var Qk = Gk(2316),
      hk = Gk(1757),
      ck = Gk(68),
      xk = Gk(1291),
      Hk = Gk.n(xk),
      Jk = Gk(1913),
      dk = Gk(1533),
      Zk = Gk(110);
    const jk = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      Mk = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function nk(kk) {
      return "webm" === kk ? jk : Mk
    }

    function ek(kk) {
      for (const mk of kk)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(mk)) return mk;
      return null
    }

    function Xk(kk) {
      return null !== ek(nk(kk))
    }
    var Uk = Gk(1500),
      gk = Gk(1322);
    const lk = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function pk() {
      return Xk("webm") ? "webm" : Xk("mp4") ? "mp4" : "webm"
    }

    function qk(kk) {
      let {
        cards: mk
      } = kk;
      return (0, gk.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: mk.map((kk => (0, gk.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, gk.jsx)(Uk.c, {
            level: 2,
            className: Hk()("ReplayVideoExportOptionCard", {
              Selected: kk.selected,
              Disabled: kk.disabled
            }),
            onClick: () => {
              kk.disabled || kk.onSelect()
            },
            children: (0, gk.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, gk.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: kk.label
              }), (0, gk.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: kk.description
              })]
            })
          }), kk.disabled && kk.disabledReason && (0, gk.jsx)(Uk.c, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: kk.disabledReason
          })]
        }, kk.id)))
      })
    }
    const Ck = (0, ck.memo)((function(kk) {
      let {
        hasPlaybackMark: mk,
        canIncludeUi: Gk,
        includeUiDisabledReason: Qk,
        selectionRef: hk,
        closePopup: xk
      } = kk;
      const Hk = Xk("webm") || Xk("mp4"),
        [jk, Mk] = (0, ck.useState)(pk),
        [nk, ek] = (0, ck.useState)(Gk),
        Uk = Hk && Xk(jk);
      if (!Hk) {
        const kk = (0, Zk.isMobile)() ? "screen recording" : "OBS";
        return (0, gk.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, gk.jsx)(dk.d, {
            children: "Can't export video"
          }), (0, gk.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${kk}.`
          }), (0, gk.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, gk.jsx)(Jk.S, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                hk.options = null, xk()
              },
              children: "Close"
            })
          })]
        })
      }
      const Ck = mk ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        Rk = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !nk,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            ek(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: nk,
          disabled: !Gk,
          disabledReason: Qk,
          onSelect: () => {
            ek(!0)
          }
        }],
        Pk = lk.map((kk => {
          const mk = Xk(kk.id);
          return {
            id: kk.id,
            label: kk.label,
            description: kk.description,
            selected: jk === kk.id,
            disabled: !mk,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              Mk(kk.id)
            }
          }
        }));
      return (0, gk.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, gk.jsx)(dk.d, {
          children: "Export video?"
        }), (0, gk.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: Ck
        }), (0, gk.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, gk.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, gk.jsx)(qk, {
            cards: Rk
          })]
        }), (0, gk.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, gk.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, gk.jsx)(qk, {
            cards: Pk
          })]
        }), (0, gk.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, gk.jsx)(Jk.k, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !Uk,
            onClick: () => {
              hk.options = {
                format: jk,
                includeUi: Gk && nk
              }, xk()
            },
            children: "Export"
          }), (0, gk.jsx)(Jk.S, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              hk.options = null, xk()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var Rk = Gk(39098),
      Pk = Gk(10170),
      Lk = Gk(7847),
      ik = Gk(7212),
      Ik = Gk(7208);
    let Tk = null;

    function vk() {
      return function() {
        const kk = (0, Ik.b)();
        for (const {
            group: mk,
            dataAttr: Gk
          }
          of ik.c)
          if (Gk && kk[mk]) return !0;
        return !1
      }() ? function() {
        var kk;
        return "function" === typeof(null === (kk = navigator.mediaDevices) || void 0 === kk ? void 0 : kk.getDisplayMedia)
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
    async function Sk(kk, mk, Gk) {
      return kk ? async function() {
        const kk = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const mk of kk.getAudioTracks()) mk.stop(), kk.removeTrack(mk);
        return kk
      }(): mk().captureStream(Math.max(1, Math.round(Gk)))
    }
    var uk = Gk(44107);
    let Dk = !1;

    function ak(kk) {
      kk.holdInput(!1), (0, uk.f)(!1)
    }
    async function wk(kk) {
      var mk, Gk;
      if ((0, uk.b)() || Dk) return;
      const ck = kk();
      if (!ck) return;
      if (!(0, Rk.f)()) return void hk.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Pk.c.appCantSave.text,
        confirmText: "OK"
      });
      Dk = !0;
      let xk = null;
      const Hk = ck.playbackMarkInTick,
        {
          canIncludeUi: Jk,
          includeUiDisabledReason: dk
        } = vk();
      try {
        xk = await async function(kk) {
          let {
            hasPlaybackMark: mk,
            canIncludeUi: Gk,
            includeUiDisabledReason: Qk
          } = kk;
          const ck = {
              options: null
            },
            xk = hk.NotificationProvider.showCustomPopup({
              body: kk => (0, gk.jsx)(Ck, {
                hasPlaybackMark: mk,
                canIncludeUi: Gk,
                includeUiDisabledReason: Qk,
                selectionRef: ck,
                closePopup: kk
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await xk.getResult() ? null : ck.options
        }({
          hasPlaybackMark: null !== Hk,
          canIncludeUi: Jk,
          includeUiDisabledReason: dk
        })
      } finally {
        Dk = !1
      }
      if (!xk) return;
      const Zk = null !== (mk = null === (Gk = ck.startFailure) || void 0 === Gk ? void 0 : Gk.call(ck)) && void 0 !== mk ? mk : null;
      if (null !== Zk) return void hk.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Zk
      });
      if (! function(kk) {
          return !(0, uk.b)() && ((0, uk.f)(!0), kk.holdInput(!0), !0)
        }(ck)) return;
      let jk = null;
      try {
        jk = await Sk(xk.includeUi, (() => ck.canvas()), ck.TM)
      } catch (Ik) {
        return console.error("Failed to create video stream for export", Ik), ak(ck), void hk.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Ik instanceof Error ? Ik.message : "Could not start capture."
        })
      }
      let Mk = null;
      const Xk = [];
      let Uk = null,
        lk = null;
      try {
        var pk, qk, ik;
        Mk = ck.playbackSpeed(), ck.closeViewer(), ck.setPlaybackSpeed(1), ck.pause(), ck.seekToTick(null !== Hk && void 0 !== Hk ? Hk : 0);
        const kk = await async function() {
          const kk = Lk.Howler.masterGain;
          if (!Lk.Howler.ctx || !kk) return null;
          await Lk.Howler.ctx.resume();
          const mk = Lk.Howler.ctx.createMediaStreamDestination();
          kk.connect(mk), Tk = mk;
          const [Gk] = mk.stream.getAudioTracks();
          return null !== Gk && void 0 !== Gk ? Gk : null
        }();
        lk = new MediaStream;
        for (const Qk of jk.getVideoTracks()) lk.addTrack(Qk);
        kk && lk.addTrack(kk);
        const mk = function(kk) {
          const mk = ek(nk(kk));
          if (!mk) throw new Error(`No MediaRecorder mime type available for ${kk}`);
          return mk
        }(xk.format);
        Uk = new MediaRecorder(lk, {
          mimeType: mk,
          videoBitsPerSecond: 8e6
        }), Uk.ondataavailable = kk => {
          kk.data.size > 0 && Xk.push(kk.data)
        };
        const Gk = new Promise((kk => {
          Uk.onstop = () => {
            kk()
          }
        }));
        await (null === (pk = ck.seekSettled) || void 0 === pk ? void 0 : pk.call(ck));
        const [Jk] = jk.getVideoTracks();
        Uk.start(250), ck.play();
        const dk = await
        function(kk, mk, Gk) {
          return new Promise((Qk => {
            let hk = !1;
            const ck = kk => {
                hk || (hk = !0, Hk(), mk.removeEventListener("ended", xk), Qk(kk))
              },
              xk = () => {
                ck("captureLost")
              },
              Hk = kk.watchPlayback((() => {
                kk.isPlaying() || ck("completed")
              }));
            mk.addEventListener("ended", xk), Gk.onerror = () => {
              ck("recorderError")
            }, "ended" !== mk.readyState ? kk.isPlaying() || ck("completed") : ck("captureLost")
          }))
        }(ck, Jk, Uk);
        if (ck.pause(), "inactive" !== Uk.state && Uk.stop(), await Gk, "captureLost" === dk) return void hk.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === dk) return void hk.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const Zk = null !== (qk = null === (ik = ck.playbackFailure) || void 0 === ik ? void 0 : ik.call(ck)) && void 0 !== qk ? qk : null;
        if (null !== Zk) return void hk.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${Zk} Nothing was saved.`
        });
        const gk = new Blob(Xk, {
          type: mk
        });
        gk.size > 0 ? (0, Qk.c)(gk, function(kk, mk) {
          const Gk = function(kk) {
            return "mp4" === kk ? "mp4" : "webm"
          }(mk);
          if (kk) return `${kk.replace(/\.bloxdreplay$/i,"")}.${Gk}`;
          return `bloxd-replay-${Date.now()}.${Gk}`
        }(ck.fileName(), xk.format)) : hk.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (Ik) {
        console.error("Replay video export failed", Ik), hk.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Ik instanceof Error ? Ik.message : "Something went wrong while exporting."
        })
      } finally {
        if (Uk && "inactive" !== Uk.state) try {
          Uk.stop()
        } catch (Ik) {
          console.error("Failed to stop MediaRecorder", Ik)
        }! function() {
          const kk = Lk.Howler.masterGain;
          if (Tk && kk) {
            try {
              kk.disconnect(Tk)
            } catch (Ik) {
              console.error("Failed to disconnect Howler export tee", Ik)
            }
            Tk = null
          } else Tk = null
        }();
        for (const kk of jk.getTracks()) kk.stop();
        if (lk)
          for (const kk of lk.getTracks()) kk.stop();
        null !== Mk && ck.setPlaybackSpeed(Mk), ck.pause(), ak(ck), ck.reopenViewer()
      }
    }
    var Ek = Gk(65264),
      Yk = Gk(7786),
      Ok = Gk(4225);
    const Kk = Ek.HOLD_TIMEOUT_MS + 5e3,
      bk = 50,
      tk = 200;

    function Bk(kk) {
      var mk;
      return (null === (mk = kk.view) || void 0 === mk ? void 0 : mk.state) === Yk.Gd.Cropping || kk.held.includes("crop")
    }

    function Nk(kk) {
      return wk((() => function(kk) {
        var mk, Gk, Qk, hk, ck, xk;
        const Hk = kk.viewer(),
          Jk = null !== (mk = null === Hk || void 0 === Hk ? void 0 : Hk.view) && void 0 !== mk ? mk : null,
          dk = kk.canvas();
        if (!Hk || !Jk || Jk.state === Yk.Gd.None || 0 === Jk.totalTicks || !dk || Bk(Hk)) return null;
        const Zk = null !== (Gk = kk.now) && void 0 !== Gk ? Gk : () => performance.now(),
          jk = Hk.id,
          Mk = () => {
            const mk = kk.viewer();
            return mk === Hk && mk.id === jk && mk.isOpen ? mk : null
          },
          nk = Math.min(null !== (Qk = null === (hk = Jk.mark) || void 0 === hk ? void 0 : hk.outTick) && void 0 !== Qk ? Qk : 1 / 0, Jk.totalTicks - 1);
        let ek = null,
          Xk = !1;
        const Uk = () => {
          var kk, mk;
          return (null === (kk = Mk()) || void 0 === kk || null === (mk = kk.view) || void 0 === mk ? void 0 : mk.state) === Yk.Gd.Playing
        };
        return {
          TM: Yk.Sd,
          playbackMarkInTick: null !== (ck = null === (xk = Jk.mark) || void 0 === xk ? void 0 : xk.inTick) && void 0 !== ck ? ck : null,
          startFailure: () => {
            const kk = Mk();
            return null === kk ? "Another replay opened. Export it again from there." : Bk(kk) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var kk, mk;
            return null !== (kk = null === (mk = Mk()) || void 0 === mk ? void 0 : mk.fileName) && void 0 !== kk ? kk : null
          },
          playbackSpeed: () => {
            var kk, mk, Gk;
            return null !== (kk = null === (mk = Mk()) || void 0 === mk || null === (Gk = mk.view) || void 0 === Gk ? void 0 : Gk.speed) && void 0 !== kk ? kk : 1
          },
          setPlaybackSpeed: kk => {
            var mk;
            null === (mk = Mk()) || void 0 === mk || mk.setSpeed(kk)
          },
          play: () => {
            var kk;
            Xk = !1, ek = Zk(), null === (kk = Mk()) || void 0 === kk || kk.play()
          },
          pause: () => {
            var kk;
            null === (kk = Mk()) || void 0 === kk || kk.pause()
          },
          seekToTick: kk => {
            var mk;
            null === (mk = Mk()) || void 0 === mk || mk.seek(kk, !0)
          },
          seekSettled: () => new Promise((kk => {
            const mk = setInterval((() => {
              const Gk = Mk();
              null === Gk ? (clearInterval(mk), kk()) : Gk.held.includes("seek") || (clearInterval(mk), setTimeout(kk, tk))
            }), bk)
          })),
          isPlaying: () => {
            var kk, mk, Gk;
            return null !== ek && null !== Mk() && (!!Uk() || !Xk && (null !== (kk = null === (mk = Mk()) || void 0 === mk || null === (Gk = mk.view) || void 0 === Gk ? void 0 : Gk.kM) && void 0 !== kk ? kk : 0) < nk && Zk() - ek < Kk)
          },
          watchPlayback: mk => {
            const Gk = kk.watchViewer((() => {
                Xk ||= null !== ek && Uk(), mk()
              })),
              Qk = setTimeout(mk, Kk + 1);
            return () => {
              clearTimeout(Qk), Gk()
            }
          },
          playbackFailure: () => {
            var kk, mk;
            const Gk = Mk();
            return null === Gk ? "The replay closed before the video finished." : (null !== (kk = null === (mk = Gk.view) || void 0 === mk ? void 0 : mk.kM) && void 0 !== kk ? kk : 0) >= nk ? null : Xk ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => dk,
          closeViewer: () => {
            kk.requestViewer("close")
          },
          reopenViewer: () => {
            kk.requestViewer("open")
          },
          holdInput: Ok.g
        }
      }(kk)))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);