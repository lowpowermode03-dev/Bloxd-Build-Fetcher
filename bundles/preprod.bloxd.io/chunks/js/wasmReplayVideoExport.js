export const id = 93;
export const ids = [85, 93, 133];
export const modules = {
  39276: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi,
      c: () => mi,
      g: () => Gi,
      k: () => Ii,
      n: () => li
    });
    var ei = Ui(121),
      Ri = Ui(2373);
    const Wi = ".bloxdreplay",
      mi = "application/octet-stream";

    function li() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Wi}`
    }

    function Gi() {
      return !(0, ei.isMobileApp)()
    }

    function Ii(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : li();
      return (0, Ri.c)(new Blob([ii], {
        type: mi
      }), ui), ui
    }
  },
  42650: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Si,
      c: () => Pi
    });
    var ei = Ui(458),
      Ri = Ui(45),
      Wi = Ui(10435);
    const mi = "replayFileKeptForReload",
      li = "replayFileKeptForReloadAt",
      Gi = "replayFileKeptForReloadTab",
      Ii = 3e5,
      vi = 5e3;
    async function Si(ii, ui) {
      const Ui = Date.now(),
        Wi = {
          at: Ui,
          bytes: ii,
          source: ui
        },
        Ii = await Promise.race([(async () => await Ri.g.setItem(li, Ui) && Ri.g.setItem(mi, Wi))(), (0, ei.I)(vi).then((() => !1))]);
      Ii || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Si = {
        at: Ui,
        OS: Ii
      };
      Ri.l.setItem(Gi, Si)
    }
    async function Pi() {
      var ii;
      const ui = Ri.l.getItem(Gi);
      null !== ui && Ri.l.removeItem(Gi);
      const Ui = Date.now(),
        ei = await Ri.g.getItem(li),
        vi = null !== ui && Ui - ui.at <= Ii,
        Si = null !== ui && ei === ui.at;
      let Pi = null;
      if (null !== ei && (Si || ("number" !== typeof ei || Ui - ei > Ii)) && (Pi = vi && Si && ui.OS ? await Ri.g.getItem(mi) : null, await Promise.all([Ri.g.removeItem(li), Ri.g.removeItem(mi)])), !vi) return null;
      if ((null === (ii = Pi) || void 0 === ii ? void 0 : ii.at) !== ui.at) throw new Error(Wi.c.replayNotKept.text);
      return {
        bytes: Pi.bytes,
        source: Pi.source
      }
    }
  },
  42643: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei,
      h: () => Wi,
      j: () => Ri
    });
    const ei = [9];

    function Ri(ii) {
      return ei.includes(ii)
    }

    function Wi(ii) {
      return null !== ii && ii >= 3 && ii < ei[0]
    }
  },
  10435: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi,
      d: () => Ii,
      h: () => vi,
      j: () => Gi
    });
    var ei = Ui(31);
    const Ri = 1500,
      Wi = 1e3,
      mi = {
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
      li = new Set(Object.values(mi).filter((ii => "Error" === ii.type)).map((ii => ii.text)));

    function Gi(ii) {
      return ii instanceof Error && li.has(ii.message) ? ii.message : void 0
    }

    function Ii(ii) {
      ei.h.dS("hideBottomMessage", ii.text)
    }

    function vi(ii) {
      var ui;
      const Ui = null !== (ui = ii.timeoutMs) && void 0 !== ui ? ui : "Error" === ii.type ? Ri : Wi;
      ei.h.dS("showBottomMessage", {
        message: ii.text,
        timeoutLength: Ui,
        type: ii.type
      })
    }
  },
  8195: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      Howl: () => Ri.Howl,
      Howler: () => Ri.Howler,
      howlerOutput: () => Gi,
      howlerResumed: () => Ti,
      musicOutput: () => si,
      readyAudioContext: () => gi,
      resumeHowler: () => ti,
      whenAudioOutput: () => Qi
    });
    var ei, Ri = Ui(8198),
      Wi = Ui(1153),
      mi = Ui(7481);
    const li = Ri.Howler,
      Gi = li;

    function Ii() {
      var ii, ui;
      if (li.ctx || !li.usingWebAudio || "undefined" === typeof AudioContext || !(0, mi.f)()) return;
      const Ui = navigator.audioSession;
      let ei;
      "auto" === (null === Ui || void 0 === Ui ? void 0 : Ui.type) && (Ui.type = "ambient");
      try {
        ei = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Ri = ei.createGain();
      Ri.gain.setValueAtTime(li._muted ? 0 : null !== (ii = li._volume) && void 0 !== ii ? ii : 1, ei.currentTime), Ri.connect(ei.destination), li.ctx = ei, li.masterGain = Ri, null === (ui = li._setup) || void 0 === ui || ui.call(li)
    }
    li._mobileUnloaded = !0;
    const vi = li.volume.bind(Ri.Howler);
    li.volume = function() {
      return Ii(), vi(...arguments)
    };
    const Si = li.mute.bind(Ri.Howler);
    li.mute = ii => (Ii(), Si(ii));
    const Pi = Ri.Howl.prototype,
      Di = Pi.init;
    Pi.init = function(ii) {
      return Ii(), Di.call(this, ii)
    };
    let Zi = [];
    const Xi = li._setup;

    function Qi(ii) {
      li.ctx && li.masterGain ? ii() : Zi.push(ii)
    }

    function zi() {
      for (; li._html5AudioPool.length < li.html5PoolSize;) {
        const ii = new Audio;
        ii._unlocked = !0, li._releaseHtml5Audio(ii)
      }
      for (const ui of li._howls)
        if (!ui._webAudio)
          for (const Ui of ui._getSoundIds()) {
            var ii;
            const ei = null === (ii = ui._soundById(Ui)) || void 0 === ii ? void 0 : ii._node;
            ei && !ei._unlocked && (ei._unlocked = !0, ei.load())
          }
    }
    li._setup = function() {
      if (null === Xi || void 0 === Xi || Xi.call(this), li.ctx && li.masterGain && Zi.length > 0) {
        const ui = Zi;
        Zi = [];
        for (const Ui of ui) try {
          Ui()
        } catch (ii) {
          console.error("Audio output waiter failed", ii)
        }
      }
    }, (0, mi.f)() && (li._unlockAudio = () => {
      const ii = li.ctx;
      if (li._audioUnlocked || !ii) return;
      li.autoUnlock = !1;
      const ui = ii.createBuffer(1, 1, 22050);
      li._scratchBuffer = ui;
      const Ui = new AbortController;
      let ei = "afterPaint";
      const Ri = () => {
          var ei;
          if (li._audioUnlocked) return;
          null === (ei = li._autoResume) || void 0 === ei || ei.call(li);
          const Ri = ii.createBufferSource();
          Ri.buffer = ui, Ri.connect(ii.destination), Ri.start(0), ii.resume().catch((() => {})), Ri.onended = () => {
            Ri.disconnect(0), li._audioUnlocked = !0, Ui.abort();
            for (const ii of li._howls) ii._emit("unlock")
          }
        },
        Gi = () => {
          zi(), Ri()
        },
        Ii = ui => {
          if (zi(), "inTap" === ei) {
            if ("running" === ii.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Ri()
          } else "afterPaint" === ei && (ei = "queued", (0, Wi.b)(ui.timeStamp, (() => {
            ei = "inTap", Ri()
          })))
        };
      for (const Wi of ["touchstart", "touchend"]) document.addEventListener(Wi, Gi, {
        capture: !0,
        signal: Ui.signal
      });
      for (const Wi of mi.b) document.addEventListener(Wi, Ii, {
        capture: !0,
        signal: Ui.signal
      })
    });
    let Yi = 0;
    const di = null === (ei = li._autoSuspend) || void 0 === ei ? void 0 : ei.bind(Ri.Howler);

    function si() {
      gi();
      const {
        ctx: ii,
        masterGain: ui
      } = li;
      return ii && ui ? {
        ctx: ii,
        destination: ui,
        holdAwake: ii => {
          var ui, Ui;
          (Yi += ii ? 1 : -1, ii) ? null === (ui = li._autoResume) || void 0 === ui || ui.call(li): null === (Ui = li._autoSuspend) || void 0 === Ui || Ui.call(li)
        },
        sleep: () => {
          var ui;
          if (Yi > 0 || "suspending" === li.state || "running" !== ii.state) return;
          Oi(), null === (ui = li._autoSuspend) || void 0 === ui || ui.call(li);
          const Ui = li._suspendTimer;
          if (null === Ui || void 0 === Ui) return;
          clearTimeout(Ui), li._suspendTimer = null, li.state = "suspending";
          const ei = () => {
            var ii, ui;
            (li.state = "suspended", li._resumeAfterSuspend) && (delete li._resumeAfterSuspend, null === (ii = li._autoResume) || void 0 === ii || ii.call(li), null === (ui = li._autoSuspend) || void 0 === ui || ui.call(li))
          };
          ii.suspend().then(ei, ei)
        },
        wake: ti
      } : null
    }

    function Oi() {
      li._suspendTimer && (clearTimeout(li._suspendTimer), li._suspendTimer = null)
    }

    function ti() {
      const ii = li.ctx;
      if (ii && "running" !== ii.state) {
        if ("suspending" === li.state) return li._resumeAfterSuspend = !0, void ii.resume().catch((() => {}));
        Oi(), ii.resume().then(qi, (() => {}))
      }
    }

    function Ti() {
      "suspending" !== li.state ? qi() : li._resumeAfterSuspend = !0
    }

    function qi() {
      var ii;
      li.state = "running";
      for (const ui of li._howls) ui._emit("resume");
      null === (ii = li._autoSuspend) || void 0 === ii || ii.call(li)
    }

    function gi() {
      var ii;
      (li.volume(), li.ctx && li.autoUnlock) && (null === (ii = li._unlockAudio) || void 0 === ii || ii.call(li))
    }
    di && (li._autoSuspend = () => Yi > 0 ? Ri.Howler : di()), Promise.all([Ui.e(262), Ui.e(261)]).then((() => Ui(13785))).catch((ii => {
      console.error("Button click sound failed to load", ii)
    }))
  },
  54312: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei,
      g: () => Ri
    });
    const ei = ["recording", "freecam", "keyframe"];

    function Ri() {
      const ii = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ii[1]) << 32n | BigInt(ii[0])
    }
  },
  65227: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      HOLD_TIMEOUT_MS: () => Ii,
      ReplayViewer: () => Si
    });
    var ei = Ui(10435),
      Ri = Ui(42650),
      Wi = Ui(42643),
      mi = Ui(7492),
      li = Ui(8120),
      Gi = Ui(54312);
    const Ii = 1e4,
      vi = new Set(["DD"]);
    class Si {
      constructor(ii) {
        var ui;
        this.deps = ii, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.followEntityId = null, this.lastView = null, this.now = void 0, this.now = null !== (ui = ii.now) && void 0 !== ui ? ui : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== li.Jd.None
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
        return this.cropping ? ei.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ii, ui) {
        var Ui, Wi, mi, Gi, Ii;
        const {
          client: vi
        } = this.deps;
        if (!this.playback) {
          if (!vi.setPlayback(!0)) throw new Error(ei.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const Si = this.epoch;
        let Pi;
        try {
          var Di;
          Pi = await vi.open(ii, (() => (0, Ri.b)(ii, ui)), null !== (Di = ui.followEntityId) && void 0 !== Di ? Di : null)
        } finally {
          this.loadingOpens--
        }
        if (Si !== this.epoch && "reloading" !== Pi) throw new Error(ei.c.coreStopped.text);
        if ("opening" !== Pi) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ii = function(ii) {
            switch (ii) {
              case "reloading":
                return null;
              case "stopped":
              case li.Ad.ModuleTrap:
                return ei.c.coreStopped;
              case li.Ad.ModuleLoad:
                return ei.c.viewerLoadFailed;
              case li.Ad.TooLarge:
                return ei.c.cantOpen
            }
          }(Pi);
          if (null === ii) return;
          throw new Error(ii.text)
        }
        return this.rejectSave(new Error(ei.c.saveClosed.text)), this.fileName = null !== (Ui = null !== (Wi = ui.fileName) && void 0 !== Wi ? Wi : null === (mi = ui.fileHandle) || void 0 === mi ? void 0 : mi.name) && void 0 !== Ui ? Ui : null, this.fileHandle = null !== (Gi = ui.fileHandle) && void 0 !== Gi ? Gi : null, this.followEntityId = null !== (Ii = ui.followEntityId) && void 0 !== Ii ? Ii : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ii, ui) => {
          this.pendingOpen = {
            resolve: ii,
            reject: ui
          }
        }))
      }
      play() {
        this.holds.has("DD") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("DD")
      }
      seek(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ui = this.lastView;
        null !== Ui && (ui || ii < Ui.xS) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ii, ui)
      }
      setSpeed(ii) {
        this.deps.client.setSpeed(ii)
      }
      setCameraMode(ii) {
        this.deps.client.setCameraMode(ii)
      }
      cycleCameraMode() {
        const ii = this.lastView;
        null !== ii && ii.state !== li.Jd.None && this.setCameraMode(Gi.c[(Gi.c.indexOf(ii.cameraMode) + 1) % Gi.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ii) {
        this.edited(this.deps.client.setKeyframe(ii))
      }
      moveKeyframe(ii, ui) {
        this.edited(this.deps.client.moveKeyframe(ii, ui))
      }
      deleteKeyframes(ii, ui) {
        this.edited(this.deps.client.deleteKeyframes(ii, ui))
      }
      setMark(ii) {
        let {
          edit: ui = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ui = this.deps.client.setMark(ii);
        ui && this.edited(Ui)
      }
      playFromStart() {
        this.setMark(null, {
          edit: !1
        }), null !== this.followEntityId && this.deps.client.follow(this.followEntityId), this.seek(0, !0)
      }
      crop(ii, ui) {
        return !(ui <= ii) && (null !== this.pendingSave ? (this.deps.notify(ei.c.saveBusy), !1) : !!this.deps.client.crop(ii, ui) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(ei.c.saveBusy.text)) : new Promise(((ii, ui) => {
          const Ui = {
            resolve: ii,
            reject: ui
          };
          this.pendingSave = Ui, this.editsAtSave = this.edits, this.deps.client.save((0, Gi.g)()).then((ii => {
            this.pendingSave === Ui && this.saveStarted(ii)
          }), (ii => {
            this.pendingSave === Ui && this.rejectSave(ii instanceof Error ? ii : new Error(String(ii)))
          }))
        }))
      }
      saveStarted(ii) {
        switch (ii) {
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
      markSaved(ii, ui) {
        var Ui, ei;
        this.fileHandle = ii, this.fileName = null !== (Ui = null !== (ei = null === ii || void 0 === ii ? void 0 : ii.name) && void 0 !== ei ? ei : ui) && void 0 !== Ui ? Ui : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(ei.c.coreStopped.text)), this.rejectSave(new Error(ei.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ii, ui, Ui;
        const ei = this.deps.client.view(),
          Ri = ei !== this.lastView;
        this.lastView = ei, this.opening && null !== ei && ei.state !== li.Jd.None && ei.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, mi.g)()), this.cropAsked ? (this.cropAsked = !1, null !== ei && ei.state === li.Jd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== ei && ei.state !== li.Jd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Wi = 0 === this.settleFrames && 0 === (null !== (ii = null === (ui = (Ui = this.deps).meshPending) || void 0 === ui ? void 0 : ui.call(Ui)) && void 0 !== ii ? ii : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Wi && this.release("opening"), this.holds.has("seek") && Wi && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Wi && this.release("crop");
        const Gi = this.now();
        for (const [mi, li] of this.holds) !vi.has(mi) && Gi - li >= Ii && this.release(mi);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Ri && this.deps.onChange()
      }
      cropped() {
        (0, mi.g)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ii) {
        switch (ii.reason) {
          case li.Ad.TooLarge:
            break;
          case li.Ad.Open:
          case li.Ad.NothingStaged: {
            this.opening = !1, this.release("opening");
            const ui = (0, Wi.h)(ii.version) ? ei.c.replayTooOld : ei.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(ui), this.settleOpen(new Error(ui.text));
            break
          }
          case li.Ad.Crop:
            if (ii.code === li.zd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(ei.c.cropFailed);
            break;
          case li.Ad.ModuleTrap:
          case li.Ad.ModuleLoad:
          case li.Ad.Port:
            this.moduleEnded(ii.reason === li.Ad.ModuleTrap ? ei.c.coreStopped : ei.c.cantOpen);
            break;
          case li.Ad.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${ii.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(ii) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(ii), this.settleOpen(new Error(ii.text))
      }
      saveDone(ii) {
        const ui = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ui || void 0 === ui || ui.resolve(ii)
      }
      saveFailed(ii) {
        this.rejectSave(new Error(ii ? ei.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ii) {
        ii && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(ei.c.cropBusy.text)) : this.deps.notify(ei.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ii) {
        const ui = this.pendingOpen;
        this.pendingOpen = null, null === ii ? null === ui || void 0 === ui || ui.resolve() : null === ui || void 0 === ui || ui.reject(ii)
      }
      rejectSave(ii) {
        const ui = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ui || void 0 === ui || ui.reject(ii)
      }
      hold(ii) {
        const ui = 0 === this.holds.size;
        this.holds.set(ii, this.now()), ui && this.deps.setHoldDraws(!0)
      }
      release(ii) {
        this.holds.delete(ii) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  65224: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      MESH_TAIL_MS: () => Fi,
      PLAY_START_TIMEOUT_MS: () => ci,
      startWasmReplayVideoExport: () => ai
    });
    var ei = Ui(2373),
      Ri = Ui(1803),
      Wi = Ui(80),
      mi = Ui(1320),
      li = Ui.n(mi),
      Gi = Ui(1939),
      Ii = Ui(1590),
      vi = Ui(121);
    const Si = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      Pi = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function Di(ii) {
      return "webm" === ii ? Si : Pi
    }

    function Zi(ii) {
      for (const ui of ii)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(ui)) return ui;
      return null
    }

    function Xi(ii) {
      return null !== Zi(Di(ii))
    }
    var Qi = Ui(1557),
      zi = Ui(1366);
    const Yi = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function di() {
      return Xi("webm") ? "webm" : Xi("mp4") ? "mp4" : "webm"
    }

    function si(ii) {
      let {
        cards: ui
      } = ii;
      return (0, zi.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: ui.map((ii => (0, zi.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, zi.jsx)(Qi.e, {
            level: 2,
            className: li()("ReplayVideoExportOptionCard", {
              Selected: ii.selected,
              Disabled: ii.disabled
            }),
            onClick: () => {
              ii.disabled || ii.onSelect()
            },
            children: (0, zi.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, zi.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: ii.label
              }), (0, zi.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: ii.description
              })]
            })
          }), ii.disabled && ii.disabledReason && (0, zi.jsx)(Qi.e, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: ii.disabledReason
          })]
        }, ii.id)))
      })
    }
    const Oi = (0, Wi.memo)((function(ii) {
      let {
        hasPlaybackMark: ui,
        canIncludeUi: Ui,
        includeUiDisabledReason: ei,
        selectionRef: Ri,
        closePopup: mi
      } = ii;
      const li = Xi("webm") || Xi("mp4"),
        [Si, Pi] = (0, Wi.useState)(di),
        [Di, Zi] = (0, Wi.useState)(Ui),
        Qi = li && Xi(Si);
      if (!li) {
        const ii = (0, vi.isMobile)() ? "screen recording" : "OBS";
        return (0, zi.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, zi.jsx)(Ii.c, {
            children: "Can't export video"
          }), (0, zi.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${ii}.`
          }), (0, zi.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, zi.jsx)(Gi.N, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                Ri.options = null, mi()
              },
              children: "Close"
            })
          })]
        })
      }
      const Oi = ui ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        ti = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !Di,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            Zi(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: Di,
          disabled: !Ui,
          disabledReason: ei,
          onSelect: () => {
            Zi(!0)
          }
        }],
        Ti = Yi.map((ii => {
          const ui = Xi(ii.id);
          return {
            id: ii.id,
            label: ii.label,
            description: ii.description,
            selected: Si === ii.id,
            disabled: !ui,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              Pi(ii.id)
            }
          }
        }));
      return (0, zi.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, zi.jsx)(Ii.c, {
          children: "Export video?"
        }), (0, zi.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: Oi
        }), (0, zi.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, zi.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, zi.jsx)(si, {
            cards: ti
          })]
        }), (0, zi.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, zi.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, zi.jsx)(si, {
            cards: Ti
          })]
        }), (0, zi.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, zi.jsx)(Gi.j, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !Qi,
            onClick: () => {
              Ri.options = {
                format: Si,
                includeUi: Ui && Di
              }, mi()
            },
            children: "Export"
          }), (0, zi.jsx)(Gi.N, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              Ri.options = null, mi()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var ti = Ui(39276),
      Ti = Ui(10435),
      qi = Ui(8195),
      gi = Ui(7498),
      ri = Ui(7492);
    let ki = null;

    function ji() {
      return function() {
        const ii = (0, ri.c)();
        for (const {
            group: ui,
            dataAttr: Ui
          }
          of gi.h)
          if (Ui && ii[ui]) return !0;
        return !1
      }() ? function() {
        var ii;
        return "function" === typeof(null === (ii = navigator.mediaDevices) || void 0 === ii ? void 0 : ii.getDisplayMedia)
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
    async function ni(ii, ui, Ui) {
      return ii ? async function() {
        const ii = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const ui of ii.getAudioTracks()) ui.stop(), ii.removeTrack(ui);
        return ii
      }(): ui().captureStream(Math.max(1, Math.round(Ui)))
    }
    var Vi = Ui(44070);
    let Hi = !1;

    function Ei(ii) {
      ii.holdInput(!1), (0, Vi.e)(!1)
    }
    async function fi(ii) {
      var ui, Ui;
      if ((0, Vi.c)() || Hi) return;
      const Wi = ii();
      if (!Wi) return;
      if (!(0, ti.g)()) return void Ri.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Ti.c.appCantSave.text,
        confirmText: "OK"
      });
      Hi = !0;
      let mi = null;
      const li = Wi.playbackMarkInTick,
        {
          canIncludeUi: Gi,
          includeUiDisabledReason: Ii
        } = ji();
      try {
        mi = await async function(ii) {
          let {
            hasPlaybackMark: ui,
            canIncludeUi: Ui,
            includeUiDisabledReason: ei
          } = ii;
          const Wi = {
              options: null
            },
            mi = Ri.NotificationProvider.showCustomPopup({
              body: ii => (0, zi.jsx)(Oi, {
                hasPlaybackMark: ui,
                canIncludeUi: Ui,
                includeUiDisabledReason: ei,
                selectionRef: Wi,
                closePopup: ii
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await mi.getResult() ? null : Wi.options
        }({
          hasPlaybackMark: null !== li,
          canIncludeUi: Gi,
          includeUiDisabledReason: Ii
        })
      } finally {
        Hi = !1
      }
      if (!mi) return;
      const vi = null !== (ui = null === (Ui = Wi.startFailure) || void 0 === Ui ? void 0 : Ui.call(Wi)) && void 0 !== ui ? ui : null;
      if (null !== vi) return void Ri.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: vi
      });
      if (! function(ii) {
          return !(0, Vi.c)() && ((0, Vi.e)(!0), ii.holdInput(!0), !0)
        }(Wi)) return;
      let Si = null;
      try {
        Si = await ni(mi.includeUi, (() => Wi.canvas()), Wi.ZP)
      } catch (ri) {
        return console.error("Failed to create video stream for export", ri), Ei(Wi), void Ri.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: ri instanceof Error ? ri.message : "Could not start capture."
        })
      }
      let Pi = null;
      const Xi = [];
      let Qi = null,
        Yi = null;
      try {
        var di, si, gi;
        Pi = Wi.playbackSpeed(), Wi.closeViewer(), Wi.setPlaybackSpeed(1), Wi.pause(), Wi.seekToTick(null !== li && void 0 !== li ? li : 0);
        const ii = await async function() {
          const ii = qi.Howler.masterGain;
          if (!qi.Howler.ctx || !ii) return null;
          await qi.Howler.ctx.resume();
          const ui = qi.Howler.ctx.createMediaStreamDestination();
          ii.connect(ui), ki = ui;
          const [Ui] = ui.stream.getAudioTracks();
          return null !== Ui && void 0 !== Ui ? Ui : null
        }();
        Yi = new MediaStream;
        for (const ei of Si.getVideoTracks()) Yi.addTrack(ei);
        ii && Yi.addTrack(ii);
        const ui = function(ii) {
          const ui = Zi(Di(ii));
          if (!ui) throw new Error(`No MediaRecorder mime type available for ${ii}`);
          return ui
        }(mi.format);
        Qi = new MediaRecorder(Yi, {
          mimeType: ui,
          videoBitsPerSecond: 8e6
        }), Qi.ondataavailable = ii => {
          ii.data.size > 0 && Xi.push(ii.data)
        };
        const Ui = new Promise((ii => {
          Qi.onstop = () => {
            ii()
          }
        }));
        await (null === (di = Wi.seekSettled) || void 0 === di ? void 0 : di.call(Wi));
        const [Gi] = Si.getVideoTracks();
        Qi.start(250), Wi.play();
        const Ii = await
        function(ii, ui, Ui) {
          return new Promise((ei => {
            let Ri = !1;
            const Wi = ii => {
                Ri || (Ri = !0, li(), ui.removeEventListener("ended", mi), ei(ii))
              },
              mi = () => {
                Wi("captureLost")
              },
              li = ii.watchPlayback((() => {
                ii.isPlaying() || Wi("completed")
              }));
            ui.addEventListener("ended", mi), Ui.onerror = () => {
              Wi("recorderError")
            }, "ended" !== ui.readyState ? ii.isPlaying() || Wi("completed") : Wi("captureLost")
          }))
        }(Wi, Gi, Qi);
        if (Wi.pause(), "inactive" !== Qi.state && Qi.stop(), await Ui, "captureLost" === Ii) return void Ri.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === Ii) return void Ri.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const vi = null !== (si = null === (gi = Wi.playbackFailure) || void 0 === gi ? void 0 : gi.call(Wi)) && void 0 !== si ? si : null;
        if (null !== vi) return void Ri.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${vi} Nothing was saved.`
        });
        const zi = new Blob(Xi, {
          type: ui
        });
        zi.size > 0 ? (0, ei.c)(zi, function(ii, ui) {
          const Ui = function(ii) {
            return "mp4" === ii ? "mp4" : "webm"
          }(ui);
          if (ii) return `${ii.replace(/\.bloxdreplay$/i,"")}.${Ui}`;
          return `bloxd-replay-${Date.now()}.${Ui}`
        }(Wi.fileName(), mi.format)) : Ri.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (ri) {
        console.error("Replay video export failed", ri), Ri.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: ri instanceof Error ? ri.message : "Something went wrong while exporting."
        })
      } finally {
        if (Qi && "inactive" !== Qi.state) try {
          Qi.stop()
        } catch (ri) {
          console.error("Failed to stop MediaRecorder", ri)
        }! function() {
          const ii = qi.Howler.masterGain;
          if (ki && ii) {
            try {
              ii.disconnect(ki)
            } catch (ri) {
              console.error("Failed to disconnect Howler export tee", ri)
            }
            ki = null
          } else ki = null
        }();
        for (const ii of Si.getTracks()) ii.stop();
        if (Yi)
          for (const ii of Yi.getTracks()) ii.stop();
        null !== Pi && Wi.setPlaybackSpeed(Pi), Wi.pause(), Ei(Wi), Wi.reopenViewer()
      }
    }
    var Ni = Ui(65227),
      yi = Ui(8120),
      Ki = Ui(4515);
    const ci = Ni.HOLD_TIMEOUT_MS + 5e3,
      oi = 50,
      Fi = 200;

    function xi(ii) {
      var ui;
      return (null === (ui = ii.view) || void 0 === ui ? void 0 : ui.state) === yi.Jd.Cropping || ii.held.includes("crop")
    }

    function ai(ii) {
      return fi((() => function(ii) {
        var ui, Ui, ei, Ri, Wi, mi;
        const li = ii.viewer(),
          Gi = null !== (ui = null === li || void 0 === li ? void 0 : li.view) && void 0 !== ui ? ui : null,
          Ii = ii.canvas();
        if (!li || !Gi || Gi.state === yi.Jd.None || 0 === Gi.totalTicks || !Ii || xi(li)) return null;
        const vi = null !== (Ui = ii.now) && void 0 !== Ui ? Ui : () => performance.now(),
          Si = li.id,
          Pi = () => {
            const ui = ii.viewer();
            return ui === li && ui.id === Si && ui.isOpen ? ui : null
          },
          Di = Math.min(null !== (ei = null === (Ri = Gi.mark) || void 0 === Ri ? void 0 : Ri.outTick) && void 0 !== ei ? ei : 1 / 0, Gi.totalTicks - 1);
        let Zi = null,
          Xi = !1;
        const Qi = () => {
          var ii, ui;
          return (null === (ii = Pi()) || void 0 === ii || null === (ui = ii.view) || void 0 === ui ? void 0 : ui.state) === yi.Jd.Playing
        };
        return {
          ZP: yi._d,
          playbackMarkInTick: null !== (Wi = null === (mi = Gi.mark) || void 0 === mi ? void 0 : mi.inTick) && void 0 !== Wi ? Wi : null,
          startFailure: () => {
            const ii = Pi();
            return null === ii ? "Another replay opened. Export it again from there." : xi(ii) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var ii, ui;
            return null !== (ii = null === (ui = Pi()) || void 0 === ui ? void 0 : ui.fileName) && void 0 !== ii ? ii : null
          },
          playbackSpeed: () => {
            var ii, ui, Ui;
            return null !== (ii = null === (ui = Pi()) || void 0 === ui || null === (Ui = ui.view) || void 0 === Ui ? void 0 : Ui.speed) && void 0 !== ii ? ii : 1
          },
          setPlaybackSpeed: ii => {
            var ui;
            null === (ui = Pi()) || void 0 === ui || ui.setSpeed(ii)
          },
          play: () => {
            var ii;
            Xi = !1, Zi = vi(), null === (ii = Pi()) || void 0 === ii || ii.play()
          },
          pause: () => {
            var ii;
            null === (ii = Pi()) || void 0 === ii || ii.pause()
          },
          seekToTick: ii => {
            var ui;
            null === (ui = Pi()) || void 0 === ui || ui.seek(ii, !0)
          },
          seekSettled: () => new Promise((ii => {
            const ui = setInterval((() => {
              const Ui = Pi();
              null === Ui ? (clearInterval(ui), ii()) : Ui.held.includes("seek") || (clearInterval(ui), setTimeout(ii, Fi))
            }), oi)
          })),
          isPlaying: () => {
            var ii, ui, Ui;
            return null !== Zi && null !== Pi() && (!!Qi() || !Xi && (null !== (ii = null === (ui = Pi()) || void 0 === ui || null === (Ui = ui.view) || void 0 === Ui ? void 0 : Ui.xS) && void 0 !== ii ? ii : 0) < Di && vi() - Zi < ci)
          },
          watchPlayback: ui => {
            const Ui = ii.watchViewer((() => {
                Xi ||= null !== Zi && Qi(), ui()
              })),
              ei = setTimeout(ui, ci + 1);
            return () => {
              clearTimeout(ei), Ui()
            }
          },
          playbackFailure: () => {
            var ii, ui;
            const Ui = Pi();
            return null === Ui ? "The replay closed before the video finished." : (null !== (ii = null === (ui = Ui.view) || void 0 === ui ? void 0 : ui.xS) && void 0 !== ii ? ii : 0) >= Di ? null : Xi ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => Ii,
          closeViewer: () => {
            ii.requestViewer("close")
          },
          reopenViewer: () => {
            ii.requestViewer("open")
          },
          holdInput: Ki.g
        }
      }(ii)))
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);