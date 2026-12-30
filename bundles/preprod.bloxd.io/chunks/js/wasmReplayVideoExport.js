export const id = 94;
export const ids = [86, 94, 135];
export const modules = {
  39705: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Om,
      f: () => nm,
      j: () => Ym,
      n: () => cm,
      p: () => gm
    });
    var am = Qm(89),
      Xm = Qm(2411);
    const Om = ".bloxdreplay",
      nm = "application/octet-stream";

    function gm() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Om}`
    }

    function Ym() {
      return !(0, am.isMobileApp)()
    }

    function cm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gm();
      return (0, Xm.e)(new Blob([mm], {
        type: nm
      }), xm), xm
    }
  },
  43084: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => em,
      h: () => ym,
      l: () => Fm
    });
    var am = Qm(447),
      Xm = Qm(32),
      Om = Qm(10867);
    const nm = "replayFileKeptForReload",
      gm = "replayFileKeptForReloadAt",
      Ym = "replayFileKeptForReloadTab",
      cm = 3e5,
      Km = 5e3;
    async function ym(mm, xm) {
      const Qm = Date.now(),
        Om = {
          at: Qm,
          bytes: mm,
          source: xm
        },
        cm = await Promise.race([(async () => await Xm.e.setItem(gm, Qm) && Xm.e.setItem(nm, Om))(), (0, am.J)(Km).then((() => !1))]);
      cm || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const ym = {
        at: Qm,
        RK: cm
      };
      Xm.i.setItem(Ym, ym)
    }

    function em() {
      return null !== Xm.i.getItem(Ym)
    }
    async function Fm() {
      var mm;
      const xm = Xm.i.getItem(Ym);
      null !== xm && Xm.i.removeItem(Ym);
      const Qm = Date.now(),
        am = await Xm.e.getItem(gm),
        Km = null !== xm && Qm - xm.at <= cm,
        ym = null !== xm && am === xm.at;
      let em = null;
      if (null !== am && (ym || ("number" !== typeof am || Qm - am > cm)) && (em = Km && ym && xm.RK ? await Xm.e.getItem(nm) : null, await Promise.all([Xm.e.removeItem(gm), Xm.e.removeItem(nm)])), !Km) return null;
      if ((null === (mm = em) || void 0 === mm ? void 0 : mm.at) !== xm.at) throw new Error(Om.d.replayNotKept.text);
      return {
        bytes: em.bytes,
        source: em.source
      }
    }
  },
  43077: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am,
      c: () => Om,
      f: () => Xm
    });
    const am = [9];

    function Xm(mm) {
      return am.includes(mm)
    }

    function Om(mm) {
      return null !== mm && mm >= 3 && mm < am[0]
    }
  },
  10867: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      h: () => cm,
      l: () => Km,
      o: () => Ym
    });
    var am = Qm(23);
    const Xm = 1500,
      Om = 1e3,
      nm = {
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
      gm = new Set(Object.values(nm).filter((mm => "Error" === mm.type)).map((mm => mm.text)));

    function Ym(mm) {
      return mm instanceof Error && gm.has(mm.message) ? mm.message : void 0
    }

    function cm(mm) {
      am.k.LK("hideBottomMessage", mm.text)
    }

    function Km(mm) {
      var xm;
      const Qm = null !== (xm = mm.timeoutMs) && void 0 !== xm ? xm : "Error" === mm.type ? Xm : Om;
      am.k.LK("showBottomMessage", {
        message: mm.text,
        timeoutLength: Qm,
        type: mm.type
      })
    }
  },
  10891: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Ym,
      f: () => gm
    });
    var am = Qm(10870);
    const Xm = (new TextEncoder).encode("BLXFOLLO"),
      Om = "w",
      nm = "m";

    function gm(mm, xm) {
      if (null === xm || !am.e.test(xm.Tm)) return mm;
      const Qm = (new TextEncoder).encode(`${xm.whole?Om:nm}${xm.Tm}`),
        gm = new Uint8Array(mm.length + Qm.length + 1 + Xm.length);
      return gm.set(mm), gm.set(Qm, mm.length), gm[mm.length + Qm.length] = Qm.length, gm.set(Xm, mm.length + Qm.length + 1), gm
    }

    function Ym(mm, xm) {
      var Qm;
      const gm = null !== (Qm = xm.followEntityId) && void 0 !== Qm ? Qm : null;
      return null !== gm ? {
        Tm: gm,
        whole: !0 === xm.fromStart
      } : void 0 === xm.matchKey ? function(mm) {
        const xm = mm.length - Xm.length - 1,
          Qm = Xm.every(((Qm, am) => mm[xm + 1 + am] === Qm));
        if (xm < 0 || !Qm || mm[xm] > xm) return null;
        const gm = (new TextDecoder).decode(mm.subarray(xm - mm[xm], xm)),
          Ym = gm.slice(1);
        return gm[0] !== Om && gm[0] !== nm || !am.e.test(Ym) ? null : {
          Tm: Ym,
          whole: gm[0] === Om
        }
      }(mm) : null
    }
  },
  8598: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      Howl: () => Xm.Howl,
      Howler: () => Xm.Howler,
      howlerOutput: () => Ym,
      howlerResumed: () => km,
      musicOutput: () => Jm,
      readyAudioContext: () => Sm,
      resumeHowler: () => Zm,
      whenAudioOutput: () => Dm
    });
    var am, Xm = Qm(8603),
      Om = Qm(1139),
      nm = Qm(7856);
    const gm = Xm.Howler,
      Ym = gm;

    function cm() {
      var mm, xm;
      if (gm.ctx || !gm.usingWebAudio || "undefined" === typeof AudioContext || !(0, nm.h)()) return;
      const Qm = navigator.audioSession;
      let am;
      "auto" === (null === Qm || void 0 === Qm ? void 0 : Qm.type) && (Qm.type = "ambient");
      try {
        am = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Xm = am.createGain();
      Xm.gain.setValueAtTime(gm._muted ? 0 : null !== (mm = gm._volume) && void 0 !== mm ? mm : 1, am.currentTime), Xm.connect(am.destination), gm.ctx = am, gm.masterGain = Xm, null === (xm = gm._setup) || void 0 === xm || xm.call(gm)
    }
    gm._mobileUnloaded = !0;
    const Km = gm.volume.bind(Xm.Howler);
    gm.volume = function() {
      return cm(), Km(...arguments)
    };
    const ym = gm.mute.bind(Xm.Howler);
    gm.mute = mm => (cm(), ym(mm));
    const em = Xm.Howl.prototype,
      Fm = em.init;
    em.init = function(mm) {
      return cm(), Fm.call(this, mm)
    };
    let bm = [];
    const Vm = gm._setup;

    function Dm(mm) {
      gm.ctx && gm.masterGain ? mm() : bm.push(mm)
    }

    function um() {
      for (; gm._html5AudioPool.length < gm.html5PoolSize;) {
        const mm = new Audio;
        mm._unlocked = !0, gm._releaseHtml5Audio(mm)
      }
      for (const xm of gm._howls)
        if (!xm._webAudio)
          for (const Qm of xm._getSoundIds()) {
            var mm;
            const am = null === (mm = xm._soundById(Qm)) || void 0 === mm ? void 0 : mm._node;
            am && !am._unlocked && (am._unlocked = !0, am.load())
          }
    }
    gm._setup = function() {
      if (null === Vm || void 0 === Vm || Vm.call(this), gm.ctx && gm.masterGain && bm.length > 0) {
        const xm = bm;
        bm = [];
        for (const Qm of xm) try {
          Qm()
        } catch (mm) {
          console.error("Audio output waiter failed", mm)
        }
      }
    }, (0, nm.h)() && (gm._unlockAudio = () => {
      const mm = gm.ctx;
      if (gm._audioUnlocked || !mm) return;
      gm.autoUnlock = !1;
      const xm = mm.createBuffer(1, 1, 22050);
      gm._scratchBuffer = xm;
      const Qm = new AbortController;
      let am = "afterPaint";
      const Xm = () => {
          var am;
          if (gm._audioUnlocked) return;
          null === (am = gm._autoResume) || void 0 === am || am.call(gm);
          const Xm = mm.createBufferSource();
          Xm.buffer = xm, Xm.connect(mm.destination), Xm.start(0), mm.resume().catch((() => {})), Xm.onended = () => {
            Xm.disconnect(0), gm._audioUnlocked = !0, Qm.abort();
            for (const mm of gm._howls) mm._emit("unlock")
          }
        },
        Ym = () => {
          um(), Xm()
        },
        cm = xm => {
          if (um(), "inTap" === am) {
            if ("running" === mm.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Xm()
          } else "afterPaint" === am && (am = "queued", (0, Om.b)(xm.timeStamp, (() => {
            am = "inTap", Xm()
          })))
        };
      for (const Om of ["touchstart", "touchend"]) document.addEventListener(Om, Ym, {
        capture: !0,
        signal: Qm.signal
      });
      for (const Om of nm.b) document.addEventListener(Om, cm, {
        capture: !0,
        signal: Qm.signal
      })
    });
    let Pm = 0;
    const tm = null === (am = gm._autoSuspend) || void 0 === am ? void 0 : am.bind(Xm.Howler);

    function Jm() {
      Sm();
      const {
        ctx: mm,
        masterGain: xm
      } = gm;
      return mm && xm ? {
        ctx: mm,
        destination: xm,
        holdAwake: mm => {
          var xm, Qm;
          (Pm += mm ? 1 : -1, mm) ? null === (xm = gm._autoResume) || void 0 === xm || xm.call(gm): null === (Qm = gm._autoSuspend) || void 0 === Qm || Qm.call(gm)
        },
        sleep: () => {
          var xm;
          if (Pm > 0 || "suspending" === gm.state || "running" !== mm.state) return;
          Am(), null === (xm = gm._autoSuspend) || void 0 === xm || xm.call(gm);
          const Qm = gm._suspendTimer;
          if (null === Qm || void 0 === Qm) return;
          clearTimeout(Qm), gm._suspendTimer = null, gm.state = "suspending";
          const am = () => {
            var mm, xm;
            (gm.state = "suspended", gm._resumeAfterSuspend) && (delete gm._resumeAfterSuspend, null === (mm = gm._autoResume) || void 0 === mm || mm.call(gm), null === (xm = gm._autoSuspend) || void 0 === xm || xm.call(gm))
          };
          mm.suspend().then(am, am)
        },
        wake: Zm
      } : null
    }

    function Am() {
      gm._suspendTimer && (clearTimeout(gm._suspendTimer), gm._suspendTimer = null)
    }

    function Zm() {
      const mm = gm.ctx;
      if (mm && "running" !== mm.state) {
        if ("suspending" === gm.state) return gm._resumeAfterSuspend = !0, void mm.resume().catch((() => {}));
        Am(), mm.resume().then(om, (() => {}))
      }
    }

    function km() {
      "suspending" !== gm.state ? om() : gm._resumeAfterSuspend = !0
    }

    function om() {
      var mm;
      gm.state = "running";
      for (const xm of gm._howls) xm._emit("resume");
      null === (mm = gm._autoSuspend) || void 0 === mm || mm.call(gm)
    }

    function Sm() {
      var mm;
      (gm.volume(), gm.ctx && gm.autoUnlock) && (null === (mm = gm._unlockAudio) || void 0 === mm || mm.call(gm))
    }
    tm && (gm._autoSuspend = () => Pm > 0 ? Xm.Howler : tm()), Promise.all([Qm.e(267), Qm.e(266)]).then((() => Qm(14093))).catch((mm => {
      console.error("Button click sound failed to load", mm)
    }))
  },
  54647: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am,
      g: () => Xm
    });
    const am = ["recording", "freecam", "keyframe"];

    function Xm() {
      const mm = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(mm[1]) << 32n | BigInt(mm[0])
    }
  },
  65713: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      HOLD_TIMEOUT_MS: () => ym,
      ReplayViewer: () => Fm
    });
    var am = Qm(10867),
      Xm = Qm(43084),
      Om = Qm(10891),
      nm = Qm(43077),
      gm = Qm(7256),
      Ym = Qm(8528),
      cm = Qm(54647);
    class Km {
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
          Tm: this.asOpened.Tm,
          whole: null === mm
        }, this.mark = mm
      }
      throughout() {
        return null === this.asOpened ? null : (this.now = {
          Tm: this.asOpened.Tm,
          whole: !0
        }, this.asOpened.Tm)
      }
      markSet(mm) {
        var xm, Qm;
        (null === mm || void 0 === mm ? void 0 : mm.inTick) === (null === (xm = this.mark) || void 0 === xm ? void 0 : xm.inTick) && (null === mm || void 0 === mm ? void 0 : mm.outTick) === (null === (Qm = this.mark) || void 0 === Qm ? void 0 : Qm.outTick) || this.dropOverMark()
      }
      cropped() {
        this.dropOverMark()
      }
      dropOverMark() {
        var mm;
        !1 === (null === (mm = this.now) || void 0 === mm ? void 0 : mm.whole) && (this.now = null)
      }
    }
    const ym = 1e4,
      em = new Set(["mF"]);
    class Fm {
      constructor(mm) {
        var xm;
        this.deps = mm, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.following = new Km, this.followThroughoutOnOpen = !1, this.lastView = null, this.now = void 0, this.now = null !== (xm = mm.now) && void 0 !== xm ? xm : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Ym.sd.None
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
        return this.cropping ? am.d.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(mm, xm) {
        var Qm, nm, gm, cm;
        const {
          client: Km
        } = this.deps;
        if (!this.playback) {
          if (!Km.setPlayback(!0)) throw new Error(am.d.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const ym = this.epoch,
          em = (0, Om.b)(mm, xm);
        let Fm;
        try {
          var bm;
          Fm = await Km.open(mm, (() => (0, Xm.h)(mm, xm)), null !== (bm = null === em || void 0 === em ? void 0 : em.Tm) && void 0 !== bm ? bm : null)
        } finally {
          this.loadingOpens--
        }
        if (ym !== this.epoch && "reloading" !== Fm) throw new Error(am.d.coreStopped.text);
        if ("opening" !== Fm) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const mm = function(mm) {
            switch (mm) {
              case "reloading":
                return null;
              case "stopped":
              case Ym.gd.ModuleTrap:
                return am.d.coreStopped;
              case Ym.gd.ModuleLoad:
                return am.d.viewerLoadFailed;
              case Ym.gd.TooLarge:
                return am.d.cantOpen
            }
          }(Fm);
          if (null === mm) return;
          throw new Error(mm.text)
        }
        return this.rejectSave(new Error(am.d.saveClosed.text)), this.fileName = null !== (Qm = null !== (nm = xm.fileName) && void 0 !== nm ? nm : null === (gm = xm.fileHandle) || void 0 === gm ? void 0 : gm.name) && void 0 !== Qm ? Qm : null, this.fileHandle = null !== (cm = xm.fileHandle) && void 0 !== cm ? cm : null, this.following.opening(em), this.followThroughoutOnOpen = !0 === (null === em || void 0 === em ? void 0 : em.whole) && !0 !== xm.fromStart, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((mm, xm) => {
          this.pendingOpen = {
            resolve: mm,
            reject: xm
          }
        }))
      }
      play() {
        this.holds.has("mF") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("mF")
      }
      seek(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qm = this.lastView;
        null !== Qm && (xm || mm < Qm.Py) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(mm, xm)
      }
      setSpeed(mm) {
        this.deps.client.setSpeed(mm)
      }
      setCameraMode(mm) {
        this.deps.client.setCameraMode(mm)
      }
      cycleCameraMode() {
        const mm = this.lastView;
        null !== mm && mm.state !== Ym.sd.None && this.setCameraMode(cm.d[(cm.d.indexOf(mm.cameraMode) + 1) % cm.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(mm) {
        this.edited(this.deps.client.setKeyframe(mm))
      }
      moveKeyframe(mm, xm) {
        this.edited(this.deps.client.moveKeyframe(mm, xm))
      }
      deleteKeyframes(mm, xm) {
        this.edited(this.deps.client.deleteKeyframes(mm, xm))
      }
      setMark(mm) {
        let {
          edit: xm = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Qm = this.deps.client.setMark(mm);
        Qm && !this.cropping && this.following.markSet(mm), xm && this.edited(Qm)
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
      crop(mm, xm) {
        return !(xm <= mm) && (null !== this.pendingSave ? (this.deps.notify(am.d.saveBusy), !1) : !!this.deps.client.crop(mm, xm) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(am.d.saveBusy.text)) : new Promise(((mm, xm) => {
          let Qm = null;
          const am = {
            resolve: xm => {
              mm((0, Om.f)(xm, Qm))
            },
            reject: xm
          };
          this.pendingSave = am, this.editsAtSave = this.edits, this.deps.client.save((0, cm.g)()).then((mm => {
            this.pendingSave === am && (Qm = this.following.current, this.saveStarted(mm))
          }), (mm => {
            this.pendingSave === am && this.rejectSave(mm instanceof Error ? mm : new Error(String(mm)))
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
      markSaved(mm, xm) {
        var Qm, am;
        this.fileHandle = mm, this.fileName = null !== (Qm = null !== (am = null === mm || void 0 === mm ? void 0 : mm.name) && void 0 !== am ? am : xm) && void 0 !== Qm ? Qm : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(am.d.coreStopped.text)), this.rejectSave(new Error(am.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var mm, xm, Qm;
        const am = this.deps.client.view(),
          Xm = am !== this.lastView;
        this.lastView = am, this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.opening && null !== am && am.state !== Ym.sd.None && am.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.followOpened(am), this.settleOpen(null), (0, gm.e)()), this.cropAsked ? (this.cropAsked = !1, null !== am && am.state === Ym.sd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== am && am.state !== Ym.sd.Cropping && (this.cropRunning = !1, this.cropped()), this.settleFrames > 0 && this.settleFrames--;
        const Om = 0 === this.settleFrames && 0 === (null !== (mm = null === (xm = (Qm = this.deps).meshPending) || void 0 === xm ? void 0 : xm.call(Qm)) && void 0 !== mm ? mm : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Om && this.release("opening"), this.holds.has("seek") && Om && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Om && this.release("crop");
        const nm = this.now();
        for (const [gm, Ym] of this.holds) !em.has(gm) && nm - Ym >= ym && this.release(gm);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Xm && this.deps.onChange()
      }
      followOpened(mm) {
        let {
          mark: xm,
          Py: Qm
        } = mm;
        this.following.opened(xm), null !== xm && this.followThroughoutOnOpen && (this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.setMark(xm, {
          edit: !1
        }), (Qm < xm.inTick || Qm > xm.outTick) && this.seek(Qm, !0))
      }
      cropped() {
        (0, gm.e)(), this.following.cropped(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(mm) {
        switch (mm.reason) {
          case Ym.gd.TooLarge:
            break;
          case Ym.gd.Open:
          case Ym.gd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const xm = (0, nm.c)(mm.version) ? am.d.replayTooOld : am.d.cantOpen;
            null === this.pendingOpen && this.deps.notify(xm), this.settleOpen(new Error(xm.text));
            break
          }
          case Ym.gd.Crop:
            if (mm.code === Ym.ed.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(am.d.cropFailed);
            break;
          case Ym.gd.ModuleTrap:
          case Ym.gd.ModuleLoad:
          case Ym.gd.Port:
            this.moduleEnded(mm.reason === Ym.gd.ModuleTrap ? am.d.coreStopped : am.d.cantOpen);
            break;
          case Ym.gd.NotLive:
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
        const xm = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === xm || void 0 === xm || xm.resolve(mm)
      }
      saveFailed(mm) {
        this.rejectSave(new Error(mm ? am.d.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(mm) {
        mm && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(am.d.cropBusy.text)) : this.deps.notify(am.d.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(mm) {
        const xm = this.pendingOpen;
        this.pendingOpen = null, null === mm ? null === xm || void 0 === xm || xm.resolve() : null === xm || void 0 === xm || xm.reject(mm)
      }
      rejectSave(mm) {
        const xm = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === xm || void 0 === xm || xm.reject(mm)
      }
      hold(mm) {
        const xm = 0 === this.holds.size;
        this.holds.set(mm, this.now()), xm && this.deps.setHoldDraws(!0)
      }
      release(mm) {
        this.holds.delete(mm) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  65704: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      MESH_TAIL_MS: () => pm,
      PLAY_START_TIMEOUT_MS: () => Em,
      startWasmReplayVideoExport: () => Mm
    });
    var am = Qm(2411),
      Xm = Qm(1805),
      Om = Qm(54),
      nm = Qm(1349),
      gm = Qm.n(nm),
      Ym = Qm(1934),
      cm = Qm(1577),
      Km = Qm(89);
    const ym = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      em = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function Fm(mm) {
      return "webm" === mm ? ym : em
    }

    function bm(mm) {
      for (const xm of mm)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(xm)) return xm;
      return null
    }

    function Vm(mm) {
      return null !== bm(Fm(mm))
    }
    var Dm = Qm(1523),
      um = Qm(1375);
    const Pm = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function tm() {
      return Vm("webm") ? "webm" : Vm("mp4") ? "mp4" : "webm"
    }

    function Jm(mm) {
      let {
        cards: xm
      } = mm;
      return (0, um.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: xm.map((mm => (0, um.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, um.jsx)(Dm.e, {
            level: 2,
            className: gm()("ReplayVideoExportOptionCard", {
              Selected: mm.selected,
              Disabled: mm.disabled
            }),
            "data-click-sound": mm.disabled ? void 0 : "on",
            onClick: () => {
              mm.disabled || mm.onSelect()
            },
            children: (0, um.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, um.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: mm.label
              }), (0, um.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: mm.description
              })]
            })
          }), mm.disabled && mm.disabledReason && (0, um.jsx)(Dm.e, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: mm.disabledReason
          })]
        }, mm.id)))
      })
    }
    const Am = (0, Om.memo)((function(mm) {
      let {
        hasPlaybackMark: xm,
        canIncludeUi: Qm,
        includeUiDisabledReason: am,
        selectionRef: Xm,
        closePopup: nm
      } = mm;
      const gm = Vm("webm") || Vm("mp4"),
        [ym, em] = (0, Om.useState)(tm),
        [Fm, bm] = (0, Om.useState)(Qm),
        Dm = gm && Vm(ym);
      if (!gm) {
        const mm = (0, Km.isMobile)() ? "screen recording" : "OBS";
        return (0, um.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, um.jsx)(cm.c, {
            children: "Can't export video"
          }), (0, um.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${mm}.`
          }), (0, um.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, um.jsx)(Ym.T, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                Xm.options = null, nm()
              },
              children: "Close"
            })
          })]
        })
      }
      const Am = xm ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        Zm = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !Fm,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            bm(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: Fm,
          disabled: !Qm,
          disabledReason: am,
          onSelect: () => {
            bm(!0)
          }
        }],
        km = Pm.map((mm => {
          const xm = Vm(mm.id);
          return {
            id: mm.id,
            label: mm.label,
            description: mm.description,
            selected: ym === mm.id,
            disabled: !xm,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              em(mm.id)
            }
          }
        }));
      return (0, um.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, um.jsx)(cm.c, {
          children: "Export video?"
        }), (0, um.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: Am
        }), (0, um.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, um.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, um.jsx)(Jm, {
            cards: Zm
          })]
        }), (0, um.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, um.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, um.jsx)(Jm, {
            cards: km
          })]
        }), (0, um.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, um.jsx)(Ym.l, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !Dm,
            onClick: () => {
              Xm.options = {
                format: ym,
                includeUi: Qm && Fm
              }, nm()
            },
            children: "Export"
          }), (0, um.jsx)(Ym.T, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              Xm.options = null, nm()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var Zm = Qm(39705),
      km = Qm(10867),
      om = Qm(8598),
      Sm = Qm(7265),
      Tm = Qm(7256);
    let rm = null;

    function dm() {
      return function() {
        const mm = (0, Tm.d)();
        for (const {
            group: xm,
            dataAttr: Qm
          }
          of Sm.d)
          if (Qm && mm[xm]) return !0;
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
    async function sm(mm, xm, Qm) {
      return mm ? async function() {
        const mm = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const xm of mm.getAudioTracks()) xm.stop(), mm.removeTrack(xm);
        return mm
      }(): xm().captureStream(Math.max(1, Math.round(Qm)))
    }
    var Gm = Qm(44517);
    let fm = !1;

    function hm(mm) {
      mm.holdInput(!1), (0, Gm.d)(!1)
    }
    async function Um(mm) {
      var xm, Qm;
      if ((0, Gm.c)() || fm) return;
      const Om = mm();
      if (!Om) return;
      if (!(0, Zm.j)()) return void Xm.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: km.d.appCantSave.text,
        confirmText: "OK"
      });
      fm = !0;
      let nm = null;
      const gm = Om.playbackMarkInTick,
        {
          canIncludeUi: Ym,
          includeUiDisabledReason: cm
        } = dm();
      try {
        nm = await async function(mm) {
          let {
            hasPlaybackMark: xm,
            canIncludeUi: Qm,
            includeUiDisabledReason: am
          } = mm;
          const Om = {
              options: null
            },
            nm = Xm.NotificationProvider.showCustomPopup({
              body: mm => (0, um.jsx)(Am, {
                hasPlaybackMark: xm,
                canIncludeUi: Qm,
                includeUiDisabledReason: am,
                selectionRef: Om,
                closePopup: mm
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await nm.getResult() ? null : Om.options
        }({
          hasPlaybackMark: null !== gm,
          canIncludeUi: Ym,
          includeUiDisabledReason: cm
        })
      } finally {
        fm = !1
      }
      if (!nm) return;
      const Km = null !== (xm = null === (Qm = Om.startFailure) || void 0 === Qm ? void 0 : Qm.call(Om)) && void 0 !== xm ? xm : null;
      if (null !== Km) return void Xm.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Km
      });
      if (! function(mm) {
          return !(0, Gm.c)() && ((0, Gm.d)(!0), mm.holdInput(!0), !0)
        }(Om)) return;
      let ym = null;
      try {
        ym = await sm(nm.includeUi, (() => Om.canvas()), Om.Ly)
      } catch (Tm) {
        return console.error("Failed to create video stream for export", Tm), hm(Om), void Xm.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Tm instanceof Error ? Tm.message : "Could not start capture."
        })
      }
      let em = null;
      const Vm = [];
      let Dm = null,
        Pm = null;
      try {
        var tm, Jm, Sm;
        em = Om.playbackSpeed(), Om.closeViewer(), Om.setPlaybackSpeed(1), Om.pause(), Om.seekToTick(null !== gm && void 0 !== gm ? gm : 0);
        const mm = await async function() {
          const mm = om.Howler.masterGain;
          if (!om.Howler.ctx || !mm) return null;
          await om.Howler.ctx.resume();
          const xm = om.Howler.ctx.createMediaStreamDestination();
          mm.connect(xm), rm = xm;
          const [Qm] = xm.stream.getAudioTracks();
          return null !== Qm && void 0 !== Qm ? Qm : null
        }();
        Pm = new MediaStream;
        for (const am of ym.getVideoTracks()) Pm.addTrack(am);
        mm && Pm.addTrack(mm);
        const xm = function(mm) {
          const xm = bm(Fm(mm));
          if (!xm) throw new Error(`No MediaRecorder mime type available for ${mm}`);
          return xm
        }(nm.format);
        Dm = new MediaRecorder(Pm, {
          mimeType: xm,
          videoBitsPerSecond: 8e6
        }), Dm.ondataavailable = mm => {
          mm.data.size > 0 && Vm.push(mm.data)
        };
        const Qm = new Promise((mm => {
          Dm.onstop = () => {
            mm()
          }
        }));
        await (null === (tm = Om.seekSettled) || void 0 === tm ? void 0 : tm.call(Om));
        const [Ym] = ym.getVideoTracks();
        Dm.start(250), Om.play();
        const cm = await
        function(mm, xm, Qm) {
          return new Promise((am => {
            let Xm = !1;
            const Om = mm => {
                Xm || (Xm = !0, gm(), xm.removeEventListener("ended", nm), am(mm))
              },
              nm = () => {
                Om("captureLost")
              },
              gm = mm.watchPlayback((() => {
                mm.isPlaying() || Om("completed")
              }));
            xm.addEventListener("ended", nm), Qm.onerror = () => {
              Om("recorderError")
            }, "ended" !== xm.readyState ? mm.isPlaying() || Om("completed") : Om("captureLost")
          }))
        }(Om, Ym, Dm);
        if (Om.pause(), "inactive" !== Dm.state && Dm.stop(), await Qm, "captureLost" === cm) return void Xm.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === cm) return void Xm.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const Km = null !== (Jm = null === (Sm = Om.playbackFailure) || void 0 === Sm ? void 0 : Sm.call(Om)) && void 0 !== Jm ? Jm : null;
        if (null !== Km) return void Xm.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${Km} Nothing was saved.`
        });
        const um = new Blob(Vm, {
          type: xm
        });
        um.size > 0 ? (0, am.e)(um, function(mm, xm) {
          const Qm = function(mm) {
            return "mp4" === mm ? "mp4" : "webm"
          }(xm);
          if (mm) return `${mm.replace(/\.bloxdreplay$/i,"")}.${Qm}`;
          return `bloxd-replay-${Date.now()}.${Qm}`
        }(Om.fileName(), nm.format)) : Xm.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (Tm) {
        console.error("Replay video export failed", Tm), Xm.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Tm instanceof Error ? Tm.message : "Something went wrong while exporting."
        })
      } finally {
        if (Dm && "inactive" !== Dm.state) try {
          Dm.stop()
        } catch (Tm) {
          console.error("Failed to stop MediaRecorder", Tm)
        }! function() {
          const mm = om.Howler.masterGain;
          if (rm && mm) {
            try {
              mm.disconnect(rm)
            } catch (Tm) {
              console.error("Failed to disconnect Howler export tee", Tm)
            }
            rm = null
          } else rm = null
        }();
        for (const mm of ym.getTracks()) mm.stop();
        if (Pm)
          for (const mm of Pm.getTracks()) mm.stop();
        null !== em && Om.setPlaybackSpeed(em), Om.pause(), hm(Om), Om.reopenViewer()
      }
    }
    var Nm = Qm(65713),
      wm = Qm(8528),
      Im = Qm(5040);
    const Em = Nm.HOLD_TIMEOUT_MS + 5e3,
      Bm = 50,
      pm = 200;

    function lm(mm) {
      var xm;
      return (null === (xm = mm.view) || void 0 === xm ? void 0 : xm.state) === wm.sd.Cropping || mm.held.includes("crop")
    }

    function Mm(mm) {
      return Um((() => function(mm) {
        var xm, Qm, am, Xm, Om, nm;
        const gm = mm.viewer(),
          Ym = null !== (xm = null === gm || void 0 === gm ? void 0 : gm.view) && void 0 !== xm ? xm : null,
          cm = mm.canvas();
        if (!gm || !Ym || Ym.state === wm.sd.None || 0 === Ym.totalTicks || !cm || lm(gm)) return null;
        const Km = null !== (Qm = mm.now) && void 0 !== Qm ? Qm : () => performance.now(),
          ym = gm.id,
          em = () => {
            const xm = mm.viewer();
            return xm === gm && xm.id === ym && xm.isOpen ? xm : null
          },
          Fm = Math.min(null !== (am = null === (Xm = Ym.mark) || void 0 === Xm ? void 0 : Xm.outTick) && void 0 !== am ? am : 1 / 0, Ym.totalTicks - 1);
        let bm = null,
          Vm = !1;
        const Dm = () => {
          var mm, xm;
          return (null === (mm = em()) || void 0 === mm || null === (xm = mm.view) || void 0 === xm ? void 0 : xm.state) === wm.sd.Playing
        };
        return {
          Ly: wm.Od,
          playbackMarkInTick: null !== (Om = null === (nm = Ym.mark) || void 0 === nm ? void 0 : nm.inTick) && void 0 !== Om ? Om : null,
          startFailure: () => {
            const mm = em();
            return null === mm ? "Another replay opened. Export it again from there." : lm(mm) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var mm, xm;
            return null !== (mm = null === (xm = em()) || void 0 === xm ? void 0 : xm.fileName) && void 0 !== mm ? mm : null
          },
          playbackSpeed: () => {
            var mm, xm, Qm;
            return null !== (mm = null === (xm = em()) || void 0 === xm || null === (Qm = xm.view) || void 0 === Qm ? void 0 : Qm.speed) && void 0 !== mm ? mm : 1
          },
          setPlaybackSpeed: mm => {
            var xm;
            null === (xm = em()) || void 0 === xm || xm.setSpeed(mm)
          },
          play: () => {
            var mm;
            Vm = !1, bm = Km(), null === (mm = em()) || void 0 === mm || mm.play()
          },
          pause: () => {
            var mm;
            null === (mm = em()) || void 0 === mm || mm.pause()
          },
          seekToTick: mm => {
            var xm;
            null === (xm = em()) || void 0 === xm || xm.seek(mm, !0)
          },
          seekSettled: () => new Promise((mm => {
            const xm = setInterval((() => {
              const Qm = em();
              null === Qm ? (clearInterval(xm), mm()) : Qm.held.includes("seek") || (clearInterval(xm), setTimeout(mm, pm))
            }), Bm)
          })),
          isPlaying: () => {
            var mm, xm, Qm;
            return null !== bm && null !== em() && (!!Dm() || !Vm && (null !== (mm = null === (xm = em()) || void 0 === xm || null === (Qm = xm.view) || void 0 === Qm ? void 0 : Qm.Py) && void 0 !== mm ? mm : 0) < Fm && Km() - bm < Em)
          },
          watchPlayback: xm => {
            const Qm = mm.watchViewer((() => {
                Vm ||= null !== bm && Dm(), xm()
              })),
              am = setTimeout(xm, Em + 1);
            return () => {
              clearTimeout(am), Qm()
            }
          },
          playbackFailure: () => {
            var mm, xm;
            const Qm = em();
            return null === Qm ? "The replay closed before the video finished." : (null !== (mm = null === (xm = Qm.view) || void 0 === xm ? void 0 : xm.Py) && void 0 !== mm ? mm : 0) >= Fm ? null : Vm ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => cm,
          closeViewer: () => {
            mm.requestViewer("close")
          },
          reopenViewer: () => {
            mm.requestViewer("open")
          },
          holdInput: Im.d
        }
      }(mm)))
    }
  },
  10870: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Km,
      g: () => nm,
      h: () => Xm,
      j: () => em
    });
    const am = {
      reason: "matchNotKept"
    };

    function Xm(mm) {
      return "object" === typeof mm && null !== mm && mm.reason === am.reason
    }
    const Om = "replays/m/",
      nm = 7776e6,
      gm = "A-Za-z0-9_",
      Ym = new RegExp(`^${Om.replace(/\//g,"\\/")}\\d{8}\\/[${gm}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function cm(mm) {
      return "string" === typeof mm && Ym.test(mm)
    }
    const Km = /^[0-9A-Za-z_-]{1,24}$/;
    const ym = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Ym.source})|(${ym.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function em(mm) {
      return cm(mm) || function(mm) {
        return "string" === typeof mm && ym.test(mm)
      }(mm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);