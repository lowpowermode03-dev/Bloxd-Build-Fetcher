export const id = 94;
export const ids = [86, 94, 134];
export const modules = {
  39986: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      g: () => Dm,
      i: () => Pm,
      k: () => Lm,
      o: () => Bm
    });
    var dm = Um(92),
      xm = Um(2446);
    const Am = ".bloxdreplay",
      Dm = "application/octet-stream";

    function Bm() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Am}`
    }

    function Pm() {
      return !(0, dm.isMobileApp)()
    }

    function Lm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bm();
      return (0, xm.b)(new Blob([mm], {
        type: Dm
      }), Hm), Hm
    }
  },
  43454: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => hm,
      f: () => bm
    });
    var dm = Um(469),
      xm = Um(25),
      Am = Um(10885);
    const Dm = "replayFileKeptForReload",
      Bm = "replayFileKeptForReloadAt",
      Pm = "replayFileKeptForReloadTab",
      Lm = 3e5,
      Fm = 5e3;
    async function hm(mm, Hm) {
      const Um = Date.now(),
        Am = {
          at: Um,
          bytes: mm,
          source: Hm
        },
        Lm = await Promise.race([(async () => await xm.e.setItem(Bm, Um) && xm.e.setItem(Dm, Am))(), (0, dm.P)(Fm).then((() => !1))]);
      Lm || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const hm = {
        at: Um,
        Gh: Lm
      };
      xm.i.setItem(Pm, hm)
    }
    async function bm() {
      var mm;
      const Hm = xm.i.getItem(Pm);
      null !== Hm && xm.i.removeItem(Pm);
      const Um = Date.now(),
        dm = await xm.e.getItem(Bm),
        Fm = null !== Hm && Um - Hm.at <= Lm,
        hm = null !== Hm && dm === Hm.at;
      let bm = null;
      if (null !== dm && (hm || ("number" !== typeof dm || Um - dm > Lm)) && (bm = Fm && hm && Hm.Gh ? await xm.e.getItem(Dm) : null, await Promise.all([xm.e.removeItem(Bm), xm.e.removeItem(Dm)])), !Fm) return null;
      if ((null === (mm = bm) || void 0 === mm ? void 0 : mm.at) !== Hm.at) throw new Error(Am.c.replayNotKept.text);
      return {
        bytes: bm.bytes,
        source: bm.source
      }
    }
  },
  43450: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => dm,
      i: () => Am,
      l: () => xm
    });
    const dm = [9];

    function xm(mm) {
      return dm.includes(mm)
    }

    function Am(mm) {
      return null !== mm && mm >= 3 && mm < dm[0]
    }
  },
  10885: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm,
      g: () => Lm,
      j: () => Fm,
      l: () => Pm
    });
    var dm = Um(17);
    const xm = 1500,
      Am = 1e3,
      Dm = {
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
      Bm = new Set(Object.values(Dm).filter((mm => "Error" === mm.type)).map((mm => mm.text)));

    function Pm(mm) {
      return mm instanceof Error && Bm.has(mm.message) ? mm.message : void 0
    }

    function Lm(mm) {
      dm.l.Oh("hideBottomMessage", mm.text)
    }

    function Fm(mm) {
      var Hm;
      const Um = null !== (Hm = mm.timeoutMs) && void 0 !== Hm ? Hm : "Error" === mm.type ? xm : Am;
      dm.l.Oh("showBottomMessage", {
        message: mm.text,
        timeoutLength: Um,
        type: mm.type
      })
    }
  },
  10909: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Pm,
      e: () => Bm
    });
    var dm = Um(10888);
    const xm = (new TextEncoder).encode("BLXFOLLO"),
      Am = "w",
      Dm = "m";

    function Bm(mm, Hm) {
      if (null === Hm || !dm.d.test(Hm.Kd)) return mm;
      const Um = (new TextEncoder).encode(`${Hm.whole?Am:Dm}${Hm.Kd}`),
        Bm = new Uint8Array(mm.length + Um.length + 1 + xm.length);
      return Bm.set(mm), Bm.set(Um, mm.length), Bm[mm.length + Um.length] = Um.length, Bm.set(xm, mm.length + Um.length + 1), Bm
    }

    function Pm(mm, Hm) {
      var Um;
      const Bm = null !== (Um = Hm.followEntityId) && void 0 !== Um ? Um : null;
      return null !== Bm ? {
        Kd: Bm,
        whole: !0 === Hm.fromStart
      } : void 0 === Hm.matchKey ? function(mm) {
        const Hm = mm.length - xm.length - 1,
          Um = xm.every(((Um, dm) => mm[Hm + 1 + dm] === Um));
        if (Hm < 0 || !Um || mm[Hm] > Hm) return null;
        const Bm = (new TextDecoder).decode(mm.subarray(Hm - mm[Hm], Hm)),
          Pm = Bm.slice(1);
        return Bm[0] !== Am && Bm[0] !== Dm || !dm.d.test(Pm) ? null : {
          Kd: Pm,
          whole: Bm[0] === Am
        }
      }(mm) : null
    }
  },
  8652: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      Howl: () => xm.Howl,
      Howler: () => xm.Howler,
      howlerOutput: () => Pm,
      howlerResumed: () => Qm,
      musicOutput: () => pm,
      readyAudioContext: () => cm,
      resumeHowler: () => Km,
      whenAudioOutput: () => lm
    });
    var dm, xm = Um(8656),
      Am = Um(1147),
      Dm = Um(7851);
    const Bm = xm.Howler,
      Pm = Bm;

    function Lm() {
      var mm, Hm;
      if (Bm.ctx || !Bm.usingWebAudio || "undefined" === typeof AudioContext || !(0, Dm.i)()) return;
      const Um = navigator.audioSession;
      let dm;
      "auto" === (null === Um || void 0 === Um ? void 0 : Um.type) && (Um.type = "ambient");
      try {
        dm = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const xm = dm.createGain();
      xm.gain.setValueAtTime(Bm._muted ? 0 : null !== (mm = Bm._volume) && void 0 !== mm ? mm : 1, dm.currentTime), xm.connect(dm.destination), Bm.ctx = dm, Bm.masterGain = xm, null === (Hm = Bm._setup) || void 0 === Hm || Hm.call(Bm)
    }
    Bm._mobileUnloaded = !0;
    const Fm = Bm.volume.bind(xm.Howler);
    Bm.volume = function() {
      return Lm(), Fm(...arguments)
    };
    const hm = Bm.mute.bind(xm.Howler);
    Bm.mute = mm => (Lm(), hm(mm));
    const bm = xm.Howl.prototype,
      am = bm.init;
    bm.init = function(mm) {
      return Lm(), am.call(this, mm)
    };
    let km = [];
    const Rm = Bm._setup;

    function lm(mm) {
      Bm.ctx && Bm.masterGain ? mm() : km.push(mm)
    }

    function Im() {
      for (; Bm._html5AudioPool.length < Bm.html5PoolSize;) {
        const mm = new Audio;
        mm._unlocked = !0, Bm._releaseHtml5Audio(mm)
      }
      for (const Hm of Bm._howls)
        if (!Hm._webAudio)
          for (const Um of Hm._getSoundIds()) {
            var mm;
            const dm = null === (mm = Hm._soundById(Um)) || void 0 === mm ? void 0 : mm._node;
            dm && !dm._unlocked && (dm._unlocked = !0, dm.load())
          }
    }
    Bm._setup = function() {
      if (null === Rm || void 0 === Rm || Rm.call(this), Bm.ctx && Bm.masterGain && km.length > 0) {
        const Hm = km;
        km = [];
        for (const Um of Hm) try {
          Um()
        } catch (mm) {
          console.error("Audio output waiter failed", mm)
        }
      }
    }, (0, Dm.i)() && (Bm._unlockAudio = () => {
      const mm = Bm.ctx;
      if (Bm._audioUnlocked || !mm) return;
      Bm.autoUnlock = !1;
      const Hm = mm.createBuffer(1, 1, 22050);
      Bm._scratchBuffer = Hm;
      const Um = new AbortController;
      let dm = "afterPaint";
      const xm = () => {
          var dm;
          if (Bm._audioUnlocked) return;
          null === (dm = Bm._autoResume) || void 0 === dm || dm.call(Bm);
          const xm = mm.createBufferSource();
          xm.buffer = Hm, xm.connect(mm.destination), xm.start(0), mm.resume().catch((() => {})), xm.onended = () => {
            xm.disconnect(0), Bm._audioUnlocked = !0, Um.abort();
            for (const mm of Bm._howls) mm._emit("unlock")
          }
        },
        Pm = () => {
          Im(), xm()
        },
        Lm = Hm => {
          if (Im(), "inTap" === dm) {
            if ("running" === mm.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), xm()
          } else "afterPaint" === dm && (dm = "queued", (0, Am.e)(Hm.timeStamp, (() => {
            dm = "inTap", xm()
          })))
        };
      for (const Am of ["touchstart", "touchend"]) document.addEventListener(Am, Pm, {
        capture: !0,
        signal: Um.signal
      });
      for (const Am of Dm.c) document.addEventListener(Am, Lm, {
        capture: !0,
        signal: Um.signal
      })
    });
    let Nm = 0;
    const sm = null === (dm = Bm._autoSuspend) || void 0 === dm ? void 0 : dm.bind(xm.Howler);

    function pm() {
      cm();
      const {
        ctx: mm,
        masterGain: Hm
      } = Bm;
      return mm && Hm ? {
        ctx: mm,
        destination: Hm,
        holdAwake: mm => {
          var Hm, Um;
          (Nm += mm ? 1 : -1, mm) ? null === (Hm = Bm._autoResume) || void 0 === Hm || Hm.call(Bm): null === (Um = Bm._autoSuspend) || void 0 === Um || Um.call(Bm)
        },
        sleep: () => {
          var Hm;
          if (Nm > 0 || "suspending" === Bm.state || "running" !== mm.state) return;
          Mm(), null === (Hm = Bm._autoSuspend) || void 0 === Hm || Hm.call(Bm);
          const Um = Bm._suspendTimer;
          if (null === Um || void 0 === Um) return;
          clearTimeout(Um), Bm._suspendTimer = null, Bm.state = "suspending";
          const dm = () => {
            var mm, Hm;
            (Bm.state = "suspended", Bm._resumeAfterSuspend) && (delete Bm._resumeAfterSuspend, null === (mm = Bm._autoResume) || void 0 === mm || mm.call(Bm), null === (Hm = Bm._autoSuspend) || void 0 === Hm || Hm.call(Bm))
          };
          mm.suspend().then(dm, dm)
        },
        wake: Km
      } : null
    }

    function Mm() {
      Bm._suspendTimer && (clearTimeout(Bm._suspendTimer), Bm._suspendTimer = null)
    }

    function Km() {
      const mm = Bm.ctx;
      if (mm && "running" !== mm.state) {
        if ("suspending" === Bm.state) return Bm._resumeAfterSuspend = !0, void mm.resume().catch((() => {}));
        Mm(), mm.resume().then(qm, (() => {}))
      }
    }

    function Qm() {
      "suspending" !== Bm.state ? qm() : Bm._resumeAfterSuspend = !0
    }

    function qm() {
      var mm;
      Bm.state = "running";
      for (const Hm of Bm._howls) Hm._emit("resume");
      null === (mm = Bm._autoSuspend) || void 0 === mm || mm.call(Bm)
    }

    function cm() {
      var mm;
      (Bm.volume(), Bm.ctx && Bm.autoUnlock) && (null === (mm = Bm._unlockAudio) || void 0 === mm || mm.call(Bm))
    }
    sm && (Bm._autoSuspend = () => Nm > 0 ? xm.Howler : sm()), Promise.all([Um.e(265), Um.e(264)]).then((() => Um(14200))).catch((mm => {
      console.error("Button click sound failed to load", mm)
    }))
  },
  54911: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => dm,
      f: () => xm
    });
    const dm = ["recording", "freecam", "keyframe"];

    function xm() {
      const mm = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(mm[1]) << 32n | BigInt(mm[0])
    }
  },
  66005: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      HOLD_TIMEOUT_MS: () => hm,
      ReplayViewer: () => am
    });
    var dm = Um(10885),
      xm = Um(43454),
      Am = Um(10909),
      Dm = Um(43450),
      Bm = Um(7218),
      Pm = Um(8570),
      Lm = Um(54911);
    class Fm {
      constructor() {
        this.asOpened = null, this.now = null, this.mark = null
      }
      get current() {
        return this.now
      }
      opening(mm) {
        this.asOpened = mm, this.now = null
      }
      opened(mm) {
        this.now = this.asOpened && {
          Kd: this.asOpened.Kd,
          whole: null === mm
        }, this.mark = mm
      }
      throughout() {
        return null === this.asOpened ? null : (this.now = {
          Kd: this.asOpened.Kd,
          whole: !0
        }, this.asOpened.Kd)
      }
      markSet(mm) {
        var Hm, Um;
        (null === mm || void 0 === mm ? void 0 : mm.inTick) === (null === (Hm = this.mark) || void 0 === Hm ? void 0 : Hm.inTick) && (null === mm || void 0 === mm ? void 0 : mm.outTick) === (null === (Um = this.mark) || void 0 === Um ? void 0 : Um.outTick) || this.dropOverMark()
      }
      cropped() {
        this.dropOverMark()
      }
      dropOverMark() {
        var mm;
        !1 === (null === (mm = this.now) || void 0 === mm ? void 0 : mm.whole) && (this.now = null)
      }
    }
    const hm = 1e4,
      bm = new Set(["ya"]);
    class am {
      constructor(mm) {
        var Hm;
        this.deps = mm, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.following = new Fm, this.followThroughoutOnOpen = !1, this.lastView = null, this.now = void 0, this.now = null !== (Hm = mm.now) && void 0 !== Hm ? Hm : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Pm.yd.None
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
        return this.cropping ? dm.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(mm, Hm) {
        var Um, Dm, Bm, Lm;
        const {
          client: Fm
        } = this.deps;
        if (!this.playback) {
          if (!Fm.setPlayback(!0)) throw new Error(dm.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const hm = this.epoch,
          bm = (0, Am.d)(mm, Hm);
        let am;
        try {
          var km;
          am = await Fm.open(mm, (() => (0, xm.d)(mm, Hm)), null !== (km = null === bm || void 0 === bm ? void 0 : bm.Kd) && void 0 !== km ? km : null)
        } finally {
          this.loadingOpens--
        }
        if (hm !== this.epoch && "reloading" !== am) throw new Error(dm.c.coreStopped.text);
        if ("opening" !== am) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const mm = function(mm) {
            switch (mm) {
              case "reloading":
                return null;
              case "stopped":
              case Pm.od.ModuleTrap:
                return dm.c.coreStopped;
              case Pm.od.ModuleLoad:
                return dm.c.viewerLoadFailed;
              case Pm.od.TooLarge:
                return dm.c.cantOpen
            }
          }(am);
          if (null === mm) return;
          throw new Error(mm.text)
        }
        return this.rejectSave(new Error(dm.c.saveClosed.text)), this.fileName = null !== (Um = null !== (Dm = Hm.fileName) && void 0 !== Dm ? Dm : null === (Bm = Hm.fileHandle) || void 0 === Bm ? void 0 : Bm.name) && void 0 !== Um ? Um : null, this.fileHandle = null !== (Lm = Hm.fileHandle) && void 0 !== Lm ? Lm : null, this.following.opening(bm), this.followThroughoutOnOpen = !0 === (null === bm || void 0 === bm ? void 0 : bm.whole) && !0 !== Hm.fromStart, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((mm, Hm) => {
          this.pendingOpen = {
            resolve: mm,
            reject: Hm
          }
        }))
      }
      play() {
        this.holds.has("ya") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("ya")
      }
      seek(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Um = this.lastView;
        null !== Um && (Hm || mm < Um.Rb) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(mm, Hm)
      }
      setSpeed(mm) {
        this.deps.client.setSpeed(mm)
      }
      setCameraMode(mm) {
        this.deps.client.setCameraMode(mm)
      }
      cycleCameraMode() {
        const mm = this.lastView;
        null !== mm && mm.state !== Pm.yd.None && this.setCameraMode(Lm.d[(Lm.d.indexOf(mm.cameraMode) + 1) % Lm.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(mm) {
        this.edited(this.deps.client.setKeyframe(mm))
      }
      moveKeyframe(mm, Hm) {
        this.edited(this.deps.client.moveKeyframe(mm, Hm))
      }
      deleteKeyframes(mm, Hm) {
        this.edited(this.deps.client.deleteKeyframes(mm, Hm))
      }
      setMark(mm) {
        let {
          edit: Hm = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Um = this.deps.client.setMark(mm);
        Um && !this.cropping && this.following.markSet(mm), Hm && this.edited(Um)
      }
      playFromStart() {
        this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.seek(0, !0)
      }
      followThroughout() {
        const mm = this.following.throughout();
        null !== mm && this.deps.client.follow(mm)
      }
      crop(mm, Hm) {
        return !(Hm <= mm) && (null !== this.pendingSave ? (this.deps.notify(dm.c.saveBusy), !1) : !!this.deps.client.crop(mm, Hm) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(dm.c.saveBusy.text)) : new Promise(((mm, Hm) => {
          let Um = null;
          const dm = {
            resolve: Hm => {
              mm((0, Am.e)(Hm, Um))
            },
            reject: Hm
          };
          this.pendingSave = dm, this.editsAtSave = this.edits, this.deps.client.save((0, Lm.f)()).then((mm => {
            this.pendingSave === dm && (Um = this.following.current, this.saveStarted(mm))
          }), (mm => {
            this.pendingSave === dm && this.rejectSave(mm instanceof Error ? mm : new Error(String(mm)))
          }))
        }))
      }
      saveStarted(mm) {
        switch (mm) {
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
      markSaved(mm, Hm) {
        var Um, dm;
        this.fileHandle = mm, this.fileName = null !== (Um = null !== (dm = null === mm || void 0 === mm ? void 0 : mm.name) && void 0 !== dm ? dm : Hm) && void 0 !== Um ? Um : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(dm.c.coreStopped.text)), this.rejectSave(new Error(dm.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var mm, Hm, Um;
        const dm = this.deps.client.view(),
          xm = dm !== this.lastView;
        this.lastView = dm, this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.opening && null !== dm && dm.state !== Pm.yd.None && dm.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.followOpened(dm), this.settleOpen(null), (0, Bm.i)()), this.cropAsked ? (this.cropAsked = !1, null !== dm && dm.state === Pm.yd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== dm && dm.state !== Pm.yd.Cropping && (this.cropRunning = !1, this.cropped()), this.settleFrames > 0 && this.settleFrames--;
        const Am = 0 === this.settleFrames && 0 === (null !== (mm = null === (Hm = (Um = this.deps).meshPending) || void 0 === Hm ? void 0 : Hm.call(Um)) && void 0 !== mm ? mm : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Am && this.release("opening"), this.holds.has("seek") && Am && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Am && this.release("crop");
        const Dm = this.now();
        for (const [Bm, Pm] of this.holds) !bm.has(Bm) && Dm - Pm >= hm && this.release(Bm);
        this.saveRefused && !this.cropping && this.saveFailed(!1), xm && this.deps.onChange()
      }
      followOpened(mm) {
        let {
          mark: Hm,
          Rb: Um
        } = mm;
        this.following.opened(Hm), null !== Hm && this.followThroughoutOnOpen && (this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.setMark(Hm, {
          edit: !1
        }), (Um < Hm.inTick || Um > Hm.outTick) && this.seek(Um, !0))
      }
      cropped() {
        (0, Bm.i)(), this.following.cropped(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(mm) {
        switch (mm.reason) {
          case Pm.od.TooLarge:
            break;
          case Pm.od.Open:
          case Pm.od.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Hm = (0, Dm.i)(mm.version) ? dm.c.replayTooOld : dm.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(Hm), this.settleOpen(new Error(Hm.text));
            break
          }
          case Pm.od.Crop:
            if (mm.code === Pm.md.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(dm.c.cropFailed);
            break;
          case Pm.od.ModuleTrap:
          case Pm.od.ModuleLoad:
          case Pm.od.Port:
            this.moduleEnded(mm.reason === Pm.od.ModuleTrap ? dm.c.coreStopped : dm.c.cantOpen);
            break;
          case Pm.od.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${mm.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(mm) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(mm), this.settleOpen(new Error(mm.text))
      }
      saveDone(mm) {
        const Hm = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Hm || void 0 === Hm || Hm.resolve(mm)
      }
      saveFailed(mm) {
        this.rejectSave(new Error(mm ? dm.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(mm) {
        mm && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(dm.c.cropBusy.text)) : this.deps.notify(dm.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(mm) {
        const Hm = this.pendingOpen;
        this.pendingOpen = null, null === mm ? null === Hm || void 0 === Hm || Hm.resolve() : null === Hm || void 0 === Hm || Hm.reject(mm)
      }
      rejectSave(mm) {
        const Hm = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Hm || void 0 === Hm || Hm.reject(mm)
      }
      hold(mm) {
        const Hm = 0 === this.holds.size;
        this.holds.set(mm, this.now()), Hm && this.deps.setHoldDraws(!0)
      }
      release(mm) {
        this.holds.delete(mm) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  66001: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      MESH_TAIL_MS: () => rm,
      PLAY_START_TIMEOUT_MS: () => em,
      startWasmReplayVideoExport: () => ym
    });
    var dm = Um(2446),
      xm = Um(1814),
      Am = Um(50),
      Dm = Um(1319),
      Bm = Um.n(Dm),
      Pm = Um(1946),
      Lm = Um(1585),
      Fm = Um(92);
    const hm = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      bm = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function am(mm) {
      return "webm" === mm ? hm : bm
    }

    function km(mm) {
      for (const Hm of mm)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(Hm)) return Hm;
      return null
    }

    function Rm(mm) {
      return null !== km(am(mm))
    }
    var lm = Um(1544),
      Im = Um(1361);
    const Nm = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function sm() {
      return Rm("webm") ? "webm" : Rm("mp4") ? "mp4" : "webm"
    }

    function pm(mm) {
      let {
        cards: Hm
      } = mm;
      return (0, Im.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: Hm.map((mm => (0, Im.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, Im.jsx)(lm.d, {
            level: 2,
            className: Bm()("ReplayVideoExportOptionCard", {
              Selected: mm.selected,
              Disabled: mm.disabled
            }),
            "data-click-sound": mm.disabled ? void 0 : "on",
            onClick: () => {
              mm.disabled || mm.onSelect()
            },
            children: (0, Im.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, Im.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: mm.label
              }), (0, Im.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: mm.description
              })]
            })
          }), mm.disabled && mm.disabledReason && (0, Im.jsx)(lm.d, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: mm.disabledReason
          })]
        }, mm.id)))
      })
    }
    const Mm = (0, Am.memo)((function(mm) {
      let {
        hasPlaybackMark: Hm,
        canIncludeUi: Um,
        includeUiDisabledReason: dm,
        selectionRef: xm,
        closePopup: Dm
      } = mm;
      const Bm = Rm("webm") || Rm("mp4"),
        [hm, bm] = (0, Am.useState)(sm),
        [am, km] = (0, Am.useState)(Um),
        lm = Bm && Rm(hm);
      if (!Bm) {
        const mm = (0, Fm.isMobile)() ? "screen recording" : "OBS";
        return (0, Im.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, Im.jsx)(Lm.b, {
            children: "Can't export video"
          }), (0, Im.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${mm}.`
          }), (0, Im.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, Im.jsx)(Pm.N, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                xm.options = null, Dm()
              },
              children: "Close"
            })
          })]
        })
      }
      const Mm = Hm ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        Km = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !am,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            km(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: am,
          disabled: !Um,
          disabledReason: dm,
          onSelect: () => {
            km(!0)
          }
        }],
        Qm = Nm.map((mm => {
          const Hm = Rm(mm.id);
          return {
            id: mm.id,
            label: mm.label,
            description: mm.description,
            selected: hm === mm.id,
            disabled: !Hm,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              bm(mm.id)
            }
          }
        }));
      return (0, Im.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, Im.jsx)(Lm.b, {
          children: "Export video?"
        }), (0, Im.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: Mm
        }), (0, Im.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, Im.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, Im.jsx)(pm, {
            cards: Km
          })]
        }), (0, Im.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, Im.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, Im.jsx)(pm, {
            cards: Qm
          })]
        }), (0, Im.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, Im.jsx)(Pm.h, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !lm,
            onClick: () => {
              xm.options = {
                format: hm,
                includeUi: Um && am
              }, Dm()
            },
            children: "Export"
          }), (0, Im.jsx)(Pm.N, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              xm.options = null, Dm()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var Km = Um(39986),
      Qm = Um(10885),
      qm = Um(8652),
      cm = Um(7226),
      Xm = Um(7218);
    let tm = null;

    function jm() {
      return function() {
        const mm = (0, Xm.e)();
        for (const {
            group: Hm,
            dataAttr: Um
          }
          of cm.g)
          if (Um && mm[Hm]) return !0;
        return !1
      }() ? function() {
        var mm;
        return "function" === typeof(null === (mm = navigator.mediaDevices) || void 0 === mm ? void 0 : mm.getDisplayMedia)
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
    async function Zm(mm, Hm, Um) {
      return mm ? async function() {
        const mm = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const Hm of mm.getAudioTracks()) Hm.stop(), mm.removeTrack(Hm);
        return mm
      }(): Hm().captureStream(Math.max(1, Math.round(Um)))
    }
    var Cm = Um(44879);
    let nm = !1;

    function om(mm) {
      mm.holdInput(!1), (0, Cm.g)(!1)
    }
    async function zm(mm) {
      var Hm, Um;
      if ((0, Cm.d)() || nm) return;
      const Am = mm();
      if (!Am) return;
      if (!(0, Km.i)()) return void xm.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Qm.c.appCantSave.text,
        confirmText: "OK"
      });
      nm = !0;
      let Dm = null;
      const Bm = Am.playbackMarkInTick,
        {
          canIncludeUi: Pm,
          includeUiDisabledReason: Lm
        } = jm();
      try {
        Dm = await async function(mm) {
          let {
            hasPlaybackMark: Hm,
            canIncludeUi: Um,
            includeUiDisabledReason: dm
          } = mm;
          const Am = {
              options: null
            },
            Dm = xm.NotificationProvider.showCustomPopup({
              body: mm => (0, Im.jsx)(Mm, {
                hasPlaybackMark: Hm,
                canIncludeUi: Um,
                includeUiDisabledReason: dm,
                selectionRef: Am,
                closePopup: mm
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await Dm.getResult() ? null : Am.options
        }({
          hasPlaybackMark: null !== Bm,
          canIncludeUi: Pm,
          includeUiDisabledReason: Lm
        })
      } finally {
        nm = !1
      }
      if (!Dm) return;
      const Fm = null !== (Hm = null === (Um = Am.startFailure) || void 0 === Um ? void 0 : Um.call(Am)) && void 0 !== Hm ? Hm : null;
      if (null !== Fm) return void xm.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Fm
      });
      if (! function(mm) {
          return !(0, Cm.d)() && ((0, Cm.g)(!0), mm.holdInput(!0), !0)
        }(Am)) return;
      let hm = null;
      try {
        hm = await Zm(Dm.includeUi, (() => Am.canvas()), Am.gb)
      } catch (Xm) {
        return console.error("Failed to create video stream for export", Xm), om(Am), void xm.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Xm instanceof Error ? Xm.message : "Could not start capture."
        })
      }
      let bm = null;
      const Rm = [];
      let lm = null,
        Nm = null;
      try {
        var sm, pm, cm;
        bm = Am.playbackSpeed(), Am.closeViewer(), Am.setPlaybackSpeed(1), Am.pause(), Am.seekToTick(null !== Bm && void 0 !== Bm ? Bm : 0);
        const mm = await async function() {
          const mm = qm.Howler.masterGain;
          if (!qm.Howler.ctx || !mm) return null;
          await qm.Howler.ctx.resume();
          const Hm = qm.Howler.ctx.createMediaStreamDestination();
          mm.connect(Hm), tm = Hm;
          const [Um] = Hm.stream.getAudioTracks();
          return null !== Um && void 0 !== Um ? Um : null
        }();
        Nm = new MediaStream;
        for (const dm of hm.getVideoTracks()) Nm.addTrack(dm);
        mm && Nm.addTrack(mm);
        const Hm = function(mm) {
          const Hm = km(am(mm));
          if (!Hm) throw new Error(`No MediaRecorder mime type available for ${mm}`);
          return Hm
        }(Dm.format);
        lm = new MediaRecorder(Nm, {
          mimeType: Hm,
          videoBitsPerSecond: 8e6
        }), lm.ondataavailable = mm => {
          mm.data.size > 0 && Rm.push(mm.data)
        };
        const Um = new Promise((mm => {
          lm.onstop = () => {
            mm()
          }
        }));
        await (null === (sm = Am.seekSettled) || void 0 === sm ? void 0 : sm.call(Am));
        const [Pm] = hm.getVideoTracks();
        lm.start(250), Am.play();
        const Lm = await
        function(mm, Hm, Um) {
          return new Promise((dm => {
            let xm = !1;
            const Am = mm => {
                xm || (xm = !0, Bm(), Hm.removeEventListener("ended", Dm), dm(mm))
              },
              Dm = () => {
                Am("captureLost")
              },
              Bm = mm.watchPlayback((() => {
                mm.isPlaying() || Am("completed")
              }));
            Hm.addEventListener("ended", Dm), Um.onerror = () => {
              Am("recorderError")
            }, "ended" !== Hm.readyState ? mm.isPlaying() || Am("completed") : Am("captureLost")
          }))
        }(Am, Pm, lm);
        if (Am.pause(), "inactive" !== lm.state && lm.stop(), await Um, "captureLost" === Lm) return void xm.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === Lm) return void xm.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const Fm = null !== (pm = null === (cm = Am.playbackFailure) || void 0 === cm ? void 0 : cm.call(Am)) && void 0 !== pm ? pm : null;
        if (null !== Fm) return void xm.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${Fm} Nothing was saved.`
        });
        const Im = new Blob(Rm, {
          type: Hm
        });
        Im.size > 0 ? (0, dm.b)(Im, function(mm, Hm) {
          const Um = function(mm) {
            return "mp4" === mm ? "mp4" : "webm"
          }(Hm);
          if (mm) return `${mm.replace(/\.bloxdreplay$/i,"")}.${Um}`;
          return `bloxd-replay-${Date.now()}.${Um}`
        }(Am.fileName(), Dm.format)) : xm.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (Xm) {
        console.error("Replay video export failed", Xm), xm.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Xm instanceof Error ? Xm.message : "Something went wrong while exporting."
        })
      } finally {
        if (lm && "inactive" !== lm.state) try {
          lm.stop()
        } catch (Xm) {
          console.error("Failed to stop MediaRecorder", Xm)
        }! function() {
          const mm = qm.Howler.masterGain;
          if (tm && mm) {
            try {
              mm.disconnect(tm)
            } catch (Xm) {
              console.error("Failed to disconnect Howler export tee", Xm)
            }
            tm = null
          } else tm = null
        }();
        for (const mm of hm.getTracks()) mm.stop();
        if (Nm)
          for (const mm of Nm.getTracks()) mm.stop();
        null !== bm && Am.setPlaybackSpeed(bm), Am.pause(), om(Am), Am.reopenViewer()
      }
    }
    var Jm = Um(66005),
      um = Um(8570),
      Tm = Um(4947);
    const em = Jm.HOLD_TIMEOUT_MS + 5e3,
      Sm = 50,
      rm = 200;

    function gm(mm) {
      var Hm;
      return (null === (Hm = mm.view) || void 0 === Hm ? void 0 : Hm.state) === um.yd.Cropping || mm.held.includes("crop")
    }

    function ym(mm) {
      return zm((() => function(mm) {
        var Hm, Um, dm, xm, Am, Dm;
        const Bm = mm.viewer(),
          Pm = null !== (Hm = null === Bm || void 0 === Bm ? void 0 : Bm.view) && void 0 !== Hm ? Hm : null,
          Lm = mm.canvas();
        if (!Bm || !Pm || Pm.state === um.yd.None || 0 === Pm.totalTicks || !Lm || gm(Bm)) return null;
        const Fm = null !== (Um = mm.now) && void 0 !== Um ? Um : () => performance.now(),
          hm = Bm.id,
          bm = () => {
            const Hm = mm.viewer();
            return Hm === Bm && Hm.id === hm && Hm.isOpen ? Hm : null
          },
          am = Math.min(null !== (dm = null === (xm = Pm.mark) || void 0 === xm ? void 0 : xm.outTick) && void 0 !== dm ? dm : 1 / 0, Pm.totalTicks - 1);
        let km = null,
          Rm = !1;
        const lm = () => {
          var mm, Hm;
          return (null === (mm = bm()) || void 0 === mm || null === (Hm = mm.view) || void 0 === Hm ? void 0 : Hm.state) === um.yd.Playing
        };
        return {
          gb: um.Rd,
          playbackMarkInTick: null !== (Am = null === (Dm = Pm.mark) || void 0 === Dm ? void 0 : Dm.inTick) && void 0 !== Am ? Am : null,
          startFailure: () => {
            const mm = bm();
            return null === mm ? "Another replay opened. Export it again from there." : gm(mm) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var mm, Hm;
            return null !== (mm = null === (Hm = bm()) || void 0 === Hm ? void 0 : Hm.fileName) && void 0 !== mm ? mm : null
          },
          playbackSpeed: () => {
            var mm, Hm, Um;
            return null !== (mm = null === (Hm = bm()) || void 0 === Hm || null === (Um = Hm.view) || void 0 === Um ? void 0 : Um.speed) && void 0 !== mm ? mm : 1
          },
          setPlaybackSpeed: mm => {
            var Hm;
            null === (Hm = bm()) || void 0 === Hm || Hm.setSpeed(mm)
          },
          play: () => {
            var mm;
            Rm = !1, km = Fm(), null === (mm = bm()) || void 0 === mm || mm.play()
          },
          pause: () => {
            var mm;
            null === (mm = bm()) || void 0 === mm || mm.pause()
          },
          seekToTick: mm => {
            var Hm;
            null === (Hm = bm()) || void 0 === Hm || Hm.seek(mm, !0)
          },
          seekSettled: () => new Promise((mm => {
            const Hm = setInterval((() => {
              const Um = bm();
              null === Um ? (clearInterval(Hm), mm()) : Um.held.includes("seek") || (clearInterval(Hm), setTimeout(mm, rm))
            }), Sm)
          })),
          isPlaying: () => {
            var mm, Hm, Um;
            return null !== km && null !== bm() && (!!lm() || !Rm && (null !== (mm = null === (Hm = bm()) || void 0 === Hm || null === (Um = Hm.view) || void 0 === Um ? void 0 : Um.Rb) && void 0 !== mm ? mm : 0) < am && Fm() - km < em)
          },
          watchPlayback: Hm => {
            const Um = mm.watchViewer((() => {
                Rm ||= null !== km && lm(), Hm()
              })),
              dm = setTimeout(Hm, em + 1);
            return () => {
              clearTimeout(dm), Um()
            }
          },
          playbackFailure: () => {
            var mm, Hm;
            const Um = bm();
            return null === Um ? "The replay closed before the video finished." : (null !== (mm = null === (Hm = Um.view) || void 0 === Hm ? void 0 : Hm.Rb) && void 0 !== mm ? mm : 0) >= am ? null : Rm ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => Lm,
          closeViewer: () => {
            mm.requestViewer("close")
          },
          reopenViewer: () => {
            mm.requestViewer("open")
          },
          holdInput: Tm.g
        }
      }(mm)))
    }
  },
  10888: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Fm,
      h: () => Dm,
      i: () => xm,
      m: () => bm
    });
    const dm = {
      reason: "matchNotKept"
    };

    function xm(mm) {
      return "object" === typeof mm && null !== mm && mm.reason === dm.reason
    }
    const Am = "replays/m/",
      Dm = 7776e6,
      Bm = "A-Za-z0-9_",
      Pm = new RegExp(`^${Am.replace(/\//g,"\\/")}\\d{8}\\/[${Bm}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Lm(mm) {
      return "string" === typeof mm && Pm.test(mm)
    }
    const Fm = /^[0-9A-Za-z_-]{1,24}$/;
    const hm = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Pm.source})|(${hm.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function bm(mm) {
      return Lm(mm) || function(mm) {
        return "string" === typeof mm && hm.test(mm)
      }(mm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);