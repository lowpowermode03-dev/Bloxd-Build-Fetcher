export const id = 93;
export const ids = [85, 93, 133];
export const modules = {
  39328: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      d: () => gt,
      g: () => Yt,
      i: () => Dt,
      j: () => Lt
    });
    var kt = Bt(112),
      St = Bt(2329);
    const Nt = ".bloxdreplay",
      gt = "application/octet-stream";

    function Lt() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Nt}`
    }

    function Yt() {
      return !(0, kt.isMobileApp)()
    }

    function Dt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt();
      return (0, St.d)(new Blob([tt], {
        type: gt
      }), rt), rt
    }
  },
  42741: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => xt,
      g: () => nt
    });
    var kt = Bt(467),
      St = Bt(31),
      Nt = Bt(10429);
    const gt = "replayFileKeptForReload",
      Lt = "replayFileKeptForReloadAt",
      Yt = "replayFileKeptForReloadTab",
      Dt = 3e5,
      dt = 5e3;
    async function xt(tt, rt) {
      const Bt = Date.now(),
        Nt = {
          at: Bt,
          bytes: tt,
          source: rt
        },
        Dt = await Promise.race([(async () => await St.e.setItem(Lt, Bt) && St.e.setItem(gt, Nt))(), (0, kt.I)(dt).then((() => !1))]);
      Dt || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const xt = {
        at: Bt,
        Vx: Dt
      };
      St.m.setItem(Yt, xt)
    }
    async function nt() {
      var tt;
      const rt = St.m.getItem(Yt);
      null !== rt && St.m.removeItem(Yt);
      const Bt = Date.now(),
        kt = await St.e.getItem(Lt),
        dt = null !== rt && Bt - rt.at <= Dt,
        xt = null !== rt && kt === rt.at;
      let nt = null;
      if (null !== kt && (xt || ("number" !== typeof kt || Bt - kt > Dt)) && (nt = dt && xt && rt.Vx ? await St.e.getItem(gt) : null, await Promise.all([St.e.removeItem(Lt), St.e.removeItem(gt)])), !dt) return null;
      if ((null === (tt = nt) || void 0 === tt ? void 0 : tt.at) !== rt.at) throw new Error(Nt.c.replayNotKept.text);
      return {
        bytes: nt.bytes,
        source: nt.source
      }
    }
  },
  42737: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt,
      e: () => Nt,
      f: () => St
    });
    const kt = [9];

    function St(tt) {
      return kt.includes(tt)
    }

    function Nt(tt) {
      return null !== tt && tt >= 3 && tt < kt[0]
    }
  },
  10429: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      f: () => Dt,
      h: () => dt,
      i: () => Yt
    });
    var kt = Bt(19);
    const St = 1500,
      Nt = 1e3,
      gt = {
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
      Lt = new Set(Object.values(gt).filter((tt => "Error" === tt.type)).map((tt => tt.text)));

    function Yt(tt) {
      return tt instanceof Error && Lt.has(tt.message) ? tt.message : void 0
    }

    function Dt(tt) {
      kt.g.Fx("hideBottomMessage", tt.text)
    }

    function dt(tt) {
      var rt;
      const Bt = null !== (rt = tt.timeoutMs) && void 0 !== rt ? rt : "Error" === tt.type ? St : Nt;
      kt.g.Fx("showBottomMessage", {
        message: tt.text,
        timeoutLength: Bt,
        type: tt.type
      })
    }
  },
  8159: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      Howl: () => St.Howl,
      Howler: () => St.Howler,
      howlerOutput: () => Yt,
      howlerResumed: () => ht,
      musicOutput: () => Xt,
      readyAudioContext: () => jt,
      resumeHowler: () => wt,
      whenAudioOutput: () => Wt
    });
    var kt, St = Bt(8166),
      Nt = Bt(1120),
      gt = Bt(7361);
    const Lt = St.Howler,
      Yt = Lt;

    function Dt() {
      var tt, rt;
      if (Lt.ctx || !Lt.usingWebAudio || "undefined" === typeof AudioContext || !(0, gt.l)()) return;
      const Bt = navigator.audioSession;
      let kt;
      "auto" === (null === Bt || void 0 === Bt ? void 0 : Bt.type) && (Bt.type = "ambient");
      try {
        kt = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const St = kt.createGain();
      St.gain.setValueAtTime(Lt._muted ? 0 : null !== (tt = Lt._volume) && void 0 !== tt ? tt : 1, kt.currentTime), St.connect(kt.destination), Lt.ctx = kt, Lt.masterGain = St, null === (rt = Lt._setup) || void 0 === rt || rt.call(Lt)
    }
    Lt._mobileUnloaded = !0;
    const dt = Lt.volume.bind(St.Howler);
    Lt.volume = function() {
      return Dt(), dt(...arguments)
    };
    const xt = Lt.mute.bind(St.Howler);
    Lt.mute = tt => (Dt(), xt(tt));
    const nt = St.Howl.prototype,
      Ut = nt.init;
    nt.init = function(tt) {
      return Dt(), Ut.call(this, tt)
    };
    let Mt = [];
    const it = Lt._setup;

    function Wt(tt) {
      Lt.ctx && Lt.masterGain ? tt() : Mt.push(tt)
    }

    function ft() {
      for (; Lt._html5AudioPool.length < Lt.html5PoolSize;) {
        const tt = new Audio;
        tt._unlocked = !0, Lt._releaseHtml5Audio(tt)
      }
      for (const rt of Lt._howls)
        if (!rt._webAudio)
          for (const Bt of rt._getSoundIds()) {
            var tt;
            const kt = null === (tt = rt._soundById(Bt)) || void 0 === tt ? void 0 : tt._node;
            kt && !kt._unlocked && (kt._unlocked = !0, kt.load())
          }
    }
    Lt._setup = function() {
      if (null === it || void 0 === it || it.call(this), Lt.ctx && Lt.masterGain && Mt.length > 0) {
        const rt = Mt;
        Mt = [];
        for (const Bt of rt) try {
          Bt()
        } catch (tt) {
          console.error("Audio output waiter failed", tt)
        }
      }
    }, (0, gt.l)() && (Lt._unlockAudio = () => {
      const tt = Lt.ctx;
      if (Lt._audioUnlocked || !tt) return;
      Lt.autoUnlock = !1;
      const rt = tt.createBuffer(1, 1, 22050);
      Lt._scratchBuffer = rt;
      const Bt = new AbortController;
      let kt = "afterPaint";
      const St = () => {
          var kt;
          if (Lt._audioUnlocked) return;
          null === (kt = Lt._autoResume) || void 0 === kt || kt.call(Lt);
          const St = tt.createBufferSource();
          St.buffer = rt, St.connect(tt.destination), St.start(0), tt.resume().catch((() => {})), St.onended = () => {
            St.disconnect(0), Lt._audioUnlocked = !0, Bt.abort();
            for (const tt of Lt._howls) tt._emit("unlock")
          }
        },
        Yt = () => {
          ft(), St()
        },
        Dt = rt => {
          if (ft(), "inTap" === kt) {
            if ("running" === tt.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), St()
          } else "afterPaint" === kt && (kt = "queued", (0, Nt.d)(rt.timeStamp, (() => {
            kt = "inTap", St()
          })))
        };
      for (const Nt of ["touchstart", "touchend"]) document.addEventListener(Nt, Yt, {
        capture: !0,
        signal: Bt.signal
      });
      for (const Nt of gt.d) document.addEventListener(Nt, Dt, {
        capture: !0,
        signal: Bt.signal
      })
    });
    let Kt = 0;
    const Zt = null === (kt = Lt._autoSuspend) || void 0 === kt ? void 0 : kt.bind(St.Howler);

    function Xt() {
      jt();
      const {
        ctx: tt,
        masterGain: rt
      } = Lt;
      return tt && rt ? {
        ctx: tt,
        destination: rt,
        holdAwake: tt => {
          var rt, Bt;
          (Kt += tt ? 1 : -1, tt) ? null === (rt = Lt._autoResume) || void 0 === rt || rt.call(Lt): null === (Bt = Lt._autoSuspend) || void 0 === Bt || Bt.call(Lt)
        },
        sleep: () => {
          var rt;
          if (Kt > 0 || "suspending" === Lt.state || "running" !== tt.state) return;
          Qt(), null === (rt = Lt._autoSuspend) || void 0 === rt || rt.call(Lt);
          const Bt = Lt._suspendTimer;
          if (null === Bt || void 0 === Bt) return;
          clearTimeout(Bt), Lt._suspendTimer = null, Lt.state = "suspending";
          const kt = () => {
            var tt, rt;
            (Lt.state = "suspended", Lt._resumeAfterSuspend) && (delete Lt._resumeAfterSuspend, null === (tt = Lt._autoResume) || void 0 === tt || tt.call(Lt), null === (rt = Lt._autoSuspend) || void 0 === rt || rt.call(Lt))
          };
          tt.suspend().then(kt, kt)
        },
        wake: wt
      } : null
    }

    function Qt() {
      Lt._suspendTimer && (clearTimeout(Lt._suspendTimer), Lt._suspendTimer = null)
    }

    function wt() {
      const tt = Lt.ctx;
      if (tt && "running" !== tt.state) {
        if ("suspending" === Lt.state) return Lt._resumeAfterSuspend = !0, void tt.resume().catch((() => {}));
        Qt(), tt.resume().then(Ot, (() => {}))
      }
    }

    function ht() {
      "suspending" !== Lt.state ? Ot() : Lt._resumeAfterSuspend = !0
    }

    function Ot() {
      var tt;
      Lt.state = "running";
      for (const rt of Lt._howls) rt._emit("resume");
      null === (tt = Lt._autoSuspend) || void 0 === tt || tt.call(Lt)
    }

    function jt() {
      var tt;
      (Lt.volume(), Lt.ctx && Lt.autoUnlock) && (null === (tt = Lt._unlockAudio) || void 0 === tt || tt.call(Lt))
    }
    Zt && (Lt._autoSuspend = () => Kt > 0 ? St.Howler : Zt()), Promise.all([Bt.e(262), Bt.e(261)]).then((() => Bt(13661))).catch((tt => {
      console.error("Button click sound failed to load", tt)
    }))
  },
  54161: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => kt,
      e: () => St
    });
    const kt = ["recording", "freecam", "keyframe"];

    function St() {
      const tt = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(tt[1]) << 32n | BigInt(tt[0])
    }
  },
  65098: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      HOLD_TIMEOUT_MS: () => Dt,
      ReplayViewer: () => xt
    });
    var kt = Bt(10429),
      St = Bt(42741),
      Nt = Bt(42737),
      gt = Bt(7373),
      Lt = Bt(8087),
      Yt = Bt(54161);
    const Dt = 1e4,
      dt = new Set(["jU"]);
    class xt {
      constructor(tt) {
        var rt;
        this.deps = tt, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.followEntityId = null, this.lastView = null, this.now = void 0, this.now = null !== (rt = tt.now) && void 0 !== rt ? rt : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Lt.rd.None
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
        return this.cropping ? kt.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(tt, rt) {
        var Bt, Nt, gt, Yt, Dt;
        const {
          client: dt
        } = this.deps;
        if (!this.playback) {
          if (!dt.setPlayback(!0)) throw new Error(kt.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const xt = this.epoch;
        let nt;
        try {
          var Ut;
          nt = await dt.open(tt, (() => (0, St.e)(tt, rt)), null !== (Ut = rt.followEntityId) && void 0 !== Ut ? Ut : null)
        } finally {
          this.loadingOpens--
        }
        if (xt !== this.epoch && "reloading" !== nt) throw new Error(kt.c.coreStopped.text);
        if ("opening" !== nt) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const tt = function(tt) {
            switch (tt) {
              case "reloading":
                return null;
              case "stopped":
              case Lt.fd.ModuleTrap:
                return kt.c.coreStopped;
              case Lt.fd.ModuleLoad:
                return kt.c.viewerLoadFailed;
              case Lt.fd.TooLarge:
                return kt.c.cantOpen
            }
          }(nt);
          if (null === tt) return;
          throw new Error(tt.text)
        }
        return this.rejectSave(new Error(kt.c.saveClosed.text)), this.fileName = null !== (Bt = null !== (Nt = rt.fileName) && void 0 !== Nt ? Nt : null === (gt = rt.fileHandle) || void 0 === gt ? void 0 : gt.name) && void 0 !== Bt ? Bt : null, this.fileHandle = null !== (Yt = rt.fileHandle) && void 0 !== Yt ? Yt : null, this.followEntityId = null !== (Dt = rt.followEntityId) && void 0 !== Dt ? Dt : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((tt, rt) => {
          this.pendingOpen = {
            resolve: tt,
            reject: rt
          }
        }))
      }
      play() {
        this.holds.has("jU") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("jU")
      }
      seek(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bt = this.lastView;
        null !== Bt && (rt || tt < Bt.kn) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(tt, rt)
      }
      setSpeed(tt) {
        this.deps.client.setSpeed(tt)
      }
      setCameraMode(tt) {
        this.deps.client.setCameraMode(tt)
      }
      cycleCameraMode() {
        const tt = this.lastView;
        null !== tt && tt.state !== Lt.rd.None && this.setCameraMode(Yt.d[(Yt.d.indexOf(tt.cameraMode) + 1) % Yt.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(tt) {
        this.edited(this.deps.client.setKeyframe(tt))
      }
      moveKeyframe(tt, rt) {
        this.edited(this.deps.client.moveKeyframe(tt, rt))
      }
      deleteKeyframes(tt, rt) {
        this.edited(this.deps.client.deleteKeyframes(tt, rt))
      }
      setMark(tt) {
        let {
          edit: rt = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Bt = this.deps.client.setMark(tt);
        rt && this.edited(Bt)
      }
      playFromStart() {
        this.setMark(null, {
          edit: !1
        }), null !== this.followEntityId && this.deps.client.follow(this.followEntityId), this.seek(0, !0)
      }
      crop(tt, rt) {
        return !(rt <= tt) && (null !== this.pendingSave ? (this.deps.notify(kt.c.saveBusy), !1) : !!this.deps.client.crop(tt, rt) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(kt.c.saveBusy.text)) : new Promise(((tt, rt) => {
          const Bt = {
            resolve: tt,
            reject: rt
          };
          this.pendingSave = Bt, this.editsAtSave = this.edits, this.deps.client.save((0, Yt.e)()).then((tt => {
            this.pendingSave === Bt && this.saveStarted(tt)
          }), (tt => {
            this.pendingSave === Bt && this.rejectSave(tt instanceof Error ? tt : new Error(String(tt)))
          }))
        }))
      }
      saveStarted(tt) {
        switch (tt) {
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
      markSaved(tt, rt) {
        var Bt, kt;
        this.fileHandle = tt, this.fileName = null !== (Bt = null !== (kt = null === tt || void 0 === tt ? void 0 : tt.name) && void 0 !== kt ? kt : rt) && void 0 !== Bt ? Bt : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(kt.c.coreStopped.text)), this.rejectSave(new Error(kt.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var tt, rt, Bt;
        const kt = this.deps.client.view(),
          St = kt !== this.lastView;
        this.lastView = kt, this.opening && null !== kt && kt.state !== Lt.rd.None && kt.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, gt.e)()), this.cropAsked ? (this.cropAsked = !1, null !== kt && kt.state === Lt.rd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== kt && kt.state !== Lt.rd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Nt = 0 === this.settleFrames && 0 === (null !== (tt = null === (rt = (Bt = this.deps).meshPending) || void 0 === rt ? void 0 : rt.call(Bt)) && void 0 !== tt ? tt : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Nt && this.release("opening"), this.holds.has("seek") && Nt && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Nt && this.release("crop");
        const Yt = this.now();
        for (const [gt, Lt] of this.holds) !dt.has(gt) && Yt - Lt >= Dt && this.release(gt);
        this.saveRefused && !this.cropping && this.saveFailed(!1), St && this.deps.onChange()
      }
      cropped() {
        (0, gt.e)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(tt) {
        switch (tt.reason) {
          case Lt.fd.TooLarge:
            break;
          case Lt.fd.Open:
          case Lt.fd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const rt = (0, Nt.e)(tt.version) ? kt.c.replayTooOld : kt.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(rt), this.settleOpen(new Error(rt.text));
            break
          }
          case Lt.fd.Crop:
            if (tt.code === Lt.cd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(kt.c.cropFailed);
            break;
          case Lt.fd.ModuleTrap:
          case Lt.fd.ModuleLoad:
          case Lt.fd.Port:
            this.moduleEnded(tt.reason === Lt.fd.ModuleTrap ? kt.c.coreStopped : kt.c.cantOpen);
            break;
          case Lt.fd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${tt.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(tt) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(tt), this.settleOpen(new Error(tt.text))
      }
      saveDone(tt) {
        const rt = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === rt || void 0 === rt || rt.resolve(tt)
      }
      saveFailed(tt) {
        this.rejectSave(new Error(tt ? kt.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(tt) {
        tt && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(kt.c.cropBusy.text)) : this.deps.notify(kt.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(tt) {
        const rt = this.pendingOpen;
        this.pendingOpen = null, null === tt ? null === rt || void 0 === rt || rt.resolve() : null === rt || void 0 === rt || rt.reject(tt)
      }
      rejectSave(tt) {
        const rt = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === rt || void 0 === rt || rt.reject(tt)
      }
      hold(tt) {
        const rt = 0 === this.holds.size;
        this.holds.set(tt, this.now()), rt && this.deps.setHoldDraws(!0)
      }
      release(tt) {
        this.holds.delete(tt) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  65090: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      MESH_TAIL_MS: () => At,
      PLAY_START_TIMEOUT_MS: () => ut,
      startWasmReplayVideoExport: () => zt
    });
    var kt = Bt(2329),
      St = Bt(1781),
      Nt = Bt(69),
      gt = Bt(1313),
      Lt = Bt.n(gt),
      Yt = Bt(1902),
      Dt = Bt(1577),
      dt = Bt(112);
    const xt = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      nt = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function Ut(tt) {
      return "webm" === tt ? xt : nt
    }

    function Mt(tt) {
      for (const rt of tt)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(rt)) return rt;
      return null
    }

    function it(tt) {
      return null !== Mt(Ut(tt))
    }
    var Wt = Bt(1540),
      ft = Bt(1338);
    const Kt = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function Zt() {
      return it("webm") ? "webm" : it("mp4") ? "mp4" : "webm"
    }

    function Xt(tt) {
      let {
        cards: rt
      } = tt;
      return (0, ft.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: rt.map((tt => (0, ft.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, ft.jsx)(Wt.d, {
            level: 2,
            className: Lt()("ReplayVideoExportOptionCard", {
              Selected: tt.selected,
              Disabled: tt.disabled
            }),
            onClick: () => {
              tt.disabled || tt.onSelect()
            },
            children: (0, ft.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, ft.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: tt.label
              }), (0, ft.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: tt.description
              })]
            })
          }), tt.disabled && tt.disabledReason && (0, ft.jsx)(Wt.d, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: tt.disabledReason
          })]
        }, tt.id)))
      })
    }
    const Qt = (0, Nt.memo)((function(tt) {
      let {
        hasPlaybackMark: rt,
        canIncludeUi: Bt,
        includeUiDisabledReason: kt,
        selectionRef: St,
        closePopup: gt
      } = tt;
      const Lt = it("webm") || it("mp4"),
        [xt, nt] = (0, Nt.useState)(Zt),
        [Ut, Mt] = (0, Nt.useState)(Bt),
        Wt = Lt && it(xt);
      if (!Lt) {
        const tt = (0, dt.isMobile)() ? "screen recording" : "OBS";
        return (0, ft.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, ft.jsx)(Dt.e, {
            children: "Can't export video"
          }), (0, ft.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${tt}.`
          }), (0, ft.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, ft.jsx)(Yt.R, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                St.options = null, gt()
              },
              children: "Close"
            })
          })]
        })
      }
      const Qt = rt ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        wt = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !Ut,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            Mt(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: Ut,
          disabled: !Bt,
          disabledReason: kt,
          onSelect: () => {
            Mt(!0)
          }
        }],
        ht = Kt.map((tt => {
          const rt = it(tt.id);
          return {
            id: tt.id,
            label: tt.label,
            description: tt.description,
            selected: xt === tt.id,
            disabled: !rt,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              nt(tt.id)
            }
          }
        }));
      return (0, ft.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, ft.jsx)(Dt.e, {
          children: "Export video?"
        }), (0, ft.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: Qt
        }), (0, ft.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, ft.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, ft.jsx)(Xt, {
            cards: wt
          })]
        }), (0, ft.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, ft.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, ft.jsx)(Xt, {
            cards: ht
          })]
        }), (0, ft.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, ft.jsx)(Yt.l, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !Wt,
            onClick: () => {
              St.options = {
                format: xt,
                includeUi: Bt && Ut
              }, gt()
            },
            children: "Export"
          }), (0, ft.jsx)(Yt.R, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              St.options = null, gt()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var wt = Bt(39328),
      ht = Bt(10429),
      Ot = Bt(8159),
      jt = Bt(7381),
      Pt = Bt(7373);
    let ct = null;

    function bt() {
      return function() {
        const tt = (0, Pt.b)();
        for (const {
            group: rt,
            dataAttr: Bt
          }
          of jt.f)
          if (Bt && tt[rt]) return !0;
        return !1
      }() ? function() {
        var tt;
        return "function" === typeof(null === (tt = navigator.mediaDevices) || void 0 === tt ? void 0 : tt.getDisplayMedia)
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
    async function mt(tt, rt, Bt) {
      return tt ? async function() {
        const tt = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const rt of tt.getAudioTracks()) rt.stop(), tt.removeTrack(rt);
        return tt
      }(): rt().captureStream(Math.max(1, Math.round(Bt)))
    }
    var yt = Bt(44124);
    let Ft = !1;

    function pt(tt) {
      tt.holdInput(!1), (0, yt.c)(!1)
    }
    async function st(tt) {
      var rt, Bt;
      if ((0, yt.b)() || Ft) return;
      const Nt = tt();
      if (!Nt) return;
      if (!(0, wt.g)()) return void St.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: ht.c.appCantSave.text,
        confirmText: "OK"
      });
      Ft = !0;
      let gt = null;
      const Lt = Nt.playbackMarkInTick,
        {
          canIncludeUi: Yt,
          includeUiDisabledReason: Dt
        } = bt();
      try {
        gt = await async function(tt) {
          let {
            hasPlaybackMark: rt,
            canIncludeUi: Bt,
            includeUiDisabledReason: kt
          } = tt;
          const Nt = {
              options: null
            },
            gt = St.NotificationProvider.showCustomPopup({
              body: tt => (0, ft.jsx)(Qt, {
                hasPlaybackMark: rt,
                canIncludeUi: Bt,
                includeUiDisabledReason: kt,
                selectionRef: Nt,
                closePopup: tt
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await gt.getResult() ? null : Nt.options
        }({
          hasPlaybackMark: null !== Lt,
          canIncludeUi: Yt,
          includeUiDisabledReason: Dt
        })
      } finally {
        Ft = !1
      }
      if (!gt) return;
      const dt = null !== (rt = null === (Bt = Nt.startFailure) || void 0 === Bt ? void 0 : Bt.call(Nt)) && void 0 !== rt ? rt : null;
      if (null !== dt) return void St.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: dt
      });
      if (! function(tt) {
          return !(0, yt.b)() && ((0, yt.c)(!0), tt.holdInput(!0), !0)
        }(Nt)) return;
      let xt = null;
      try {
        xt = await mt(gt.includeUi, (() => Nt.canvas()), Nt.hn)
      } catch (Pt) {
        return console.error("Failed to create video stream for export", Pt), pt(Nt), void St.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Pt instanceof Error ? Pt.message : "Could not start capture."
        })
      }
      let nt = null;
      const it = [];
      let Wt = null,
        Kt = null;
      try {
        var Zt, Xt, jt;
        nt = Nt.playbackSpeed(), Nt.closeViewer(), Nt.setPlaybackSpeed(1), Nt.pause(), Nt.seekToTick(null !== Lt && void 0 !== Lt ? Lt : 0);
        const tt = await async function() {
          const tt = Ot.Howler.masterGain;
          if (!Ot.Howler.ctx || !tt) return null;
          await Ot.Howler.ctx.resume();
          const rt = Ot.Howler.ctx.createMediaStreamDestination();
          tt.connect(rt), ct = rt;
          const [Bt] = rt.stream.getAudioTracks();
          return null !== Bt && void 0 !== Bt ? Bt : null
        }();
        Kt = new MediaStream;
        for (const kt of xt.getVideoTracks()) Kt.addTrack(kt);
        tt && Kt.addTrack(tt);
        const rt = function(tt) {
          const rt = Mt(Ut(tt));
          if (!rt) throw new Error(`No MediaRecorder mime type available for ${tt}`);
          return rt
        }(gt.format);
        Wt = new MediaRecorder(Kt, {
          mimeType: rt,
          videoBitsPerSecond: 8e6
        }), Wt.ondataavailable = tt => {
          tt.data.size > 0 && it.push(tt.data)
        };
        const Bt = new Promise((tt => {
          Wt.onstop = () => {
            tt()
          }
        }));
        await (null === (Zt = Nt.seekSettled) || void 0 === Zt ? void 0 : Zt.call(Nt));
        const [Yt] = xt.getVideoTracks();
        Wt.start(250), Nt.play();
        const Dt = await
        function(tt, rt, Bt) {
          return new Promise((kt => {
            let St = !1;
            const Nt = tt => {
                St || (St = !0, Lt(), rt.removeEventListener("ended", gt), kt(tt))
              },
              gt = () => {
                Nt("captureLost")
              },
              Lt = tt.watchPlayback((() => {
                tt.isPlaying() || Nt("completed")
              }));
            rt.addEventListener("ended", gt), Bt.onerror = () => {
              Nt("recorderError")
            }, "ended" !== rt.readyState ? tt.isPlaying() || Nt("completed") : Nt("captureLost")
          }))
        }(Nt, Yt, Wt);
        if (Nt.pause(), "inactive" !== Wt.state && Wt.stop(), await Bt, "captureLost" === Dt) return void St.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === Dt) return void St.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const dt = null !== (Xt = null === (jt = Nt.playbackFailure) || void 0 === jt ? void 0 : jt.call(Nt)) && void 0 !== Xt ? Xt : null;
        if (null !== dt) return void St.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${dt} Nothing was saved.`
        });
        const ft = new Blob(it, {
          type: rt
        });
        ft.size > 0 ? (0, kt.d)(ft, function(tt, rt) {
          const Bt = function(tt) {
            return "mp4" === tt ? "mp4" : "webm"
          }(rt);
          if (tt) return `${tt.replace(/\.bloxdreplay$/i,"")}.${Bt}`;
          return `bloxd-replay-${Date.now()}.${Bt}`
        }(Nt.fileName(), gt.format)) : St.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (Pt) {
        console.error("Replay video export failed", Pt), St.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Pt instanceof Error ? Pt.message : "Something went wrong while exporting."
        })
      } finally {
        if (Wt && "inactive" !== Wt.state) try {
          Wt.stop()
        } catch (Pt) {
          console.error("Failed to stop MediaRecorder", Pt)
        }! function() {
          const tt = Ot.Howler.masterGain;
          if (ct && tt) {
            try {
              tt.disconnect(ct)
            } catch (Pt) {
              console.error("Failed to disconnect Howler export tee", Pt)
            }
            ct = null
          } else ct = null
        }();
        for (const tt of xt.getTracks()) tt.stop();
        if (Kt)
          for (const tt of Kt.getTracks()) tt.stop();
        null !== nt && Nt.setPlaybackSpeed(nt), Nt.pause(), pt(Nt), Nt.reopenViewer()
      }
    }
    var Ct = Bt(65098),
      Vt = Bt(8087),
      Tt = Bt(4387);
    const ut = Ct.HOLD_TIMEOUT_MS + 5e3,
      Jt = 50,
      At = 200;

    function qt(tt) {
      var rt;
      return (null === (rt = tt.view) || void 0 === rt ? void 0 : rt.state) === Vt.rd.Cropping || tt.held.includes("crop")
    }

    function zt(tt) {
      return st((() => function(tt) {
        var rt, Bt, kt, St, Nt, gt;
        const Lt = tt.viewer(),
          Yt = null !== (rt = null === Lt || void 0 === Lt ? void 0 : Lt.view) && void 0 !== rt ? rt : null,
          Dt = tt.canvas();
        if (!Lt || !Yt || Yt.state === Vt.rd.None || 0 === Yt.totalTicks || !Dt || qt(Lt)) return null;
        const dt = null !== (Bt = tt.now) && void 0 !== Bt ? Bt : () => performance.now(),
          xt = Lt.id,
          nt = () => {
            const rt = tt.viewer();
            return rt === Lt && rt.id === xt && rt.isOpen ? rt : null
          },
          Ut = Math.min(null !== (kt = null === (St = Yt.mark) || void 0 === St ? void 0 : St.outTick) && void 0 !== kt ? kt : 1 / 0, Yt.totalTicks - 1);
        let Mt = null,
          it = !1;
        const Wt = () => {
          var tt, rt;
          return (null === (tt = nt()) || void 0 === tt || null === (rt = tt.view) || void 0 === rt ? void 0 : rt.state) === Vt.rd.Playing
        };
        return {
          hn: Vt.Gd,
          playbackMarkInTick: null !== (Nt = null === (gt = Yt.mark) || void 0 === gt ? void 0 : gt.inTick) && void 0 !== Nt ? Nt : null,
          startFailure: () => {
            const tt = nt();
            return null === tt ? "Another replay opened. Export it again from there." : qt(tt) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var tt, rt;
            return null !== (tt = null === (rt = nt()) || void 0 === rt ? void 0 : rt.fileName) && void 0 !== tt ? tt : null
          },
          playbackSpeed: () => {
            var tt, rt, Bt;
            return null !== (tt = null === (rt = nt()) || void 0 === rt || null === (Bt = rt.view) || void 0 === Bt ? void 0 : Bt.speed) && void 0 !== tt ? tt : 1
          },
          setPlaybackSpeed: tt => {
            var rt;
            null === (rt = nt()) || void 0 === rt || rt.setSpeed(tt)
          },
          play: () => {
            var tt;
            it = !1, Mt = dt(), null === (tt = nt()) || void 0 === tt || tt.play()
          },
          pause: () => {
            var tt;
            null === (tt = nt()) || void 0 === tt || tt.pause()
          },
          seekToTick: tt => {
            var rt;
            null === (rt = nt()) || void 0 === rt || rt.seek(tt, !0)
          },
          seekSettled: () => new Promise((tt => {
            const rt = setInterval((() => {
              const Bt = nt();
              null === Bt ? (clearInterval(rt), tt()) : Bt.held.includes("seek") || (clearInterval(rt), setTimeout(tt, At))
            }), Jt)
          })),
          isPlaying: () => {
            var tt, rt, Bt;
            return null !== Mt && null !== nt() && (!!Wt() || !it && (null !== (tt = null === (rt = nt()) || void 0 === rt || null === (Bt = rt.view) || void 0 === Bt ? void 0 : Bt.kn) && void 0 !== tt ? tt : 0) < Ut && dt() - Mt < ut)
          },
          watchPlayback: rt => {
            const Bt = tt.watchViewer((() => {
                it ||= null !== Mt && Wt(), rt()
              })),
              kt = setTimeout(rt, ut + 1);
            return () => {
              clearTimeout(kt), Bt()
            }
          },
          playbackFailure: () => {
            var tt, rt;
            const Bt = nt();
            return null === Bt ? "The replay closed before the video finished." : (null !== (tt = null === (rt = Bt.view) || void 0 === rt ? void 0 : rt.kn) && void 0 !== tt ? tt : 0) >= Ut ? null : it ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => Dt,
          closeViewer: () => {
            tt.requestViewer("close")
          },
          reopenViewer: () => {
            tt.requestViewer("open")
          },
          holdInput: Tt.c
        }
      }(tt)))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);