export const id = 94;
export const ids = [86, 94, 134];
export const modules = {
  39760: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK,
      i: () => XK,
      l: () => rK,
      o: () => QK,
      r: () => VK
    });
    var pK = iK(96),
      aK = iK(2480);
    const AK = ".bloxdreplay",
      XK = "application/octet-stream";

    function VK() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${AK}`
    }

    function rK() {
      return !(0, pK.isMobileApp)()
    }

    function QK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VK();
      return (0, aK.d)(new Blob([KK], {
        type: XK
      }), wK), wK
    }
  },
  43114: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => UK,
      c: () => vK
    });
    var pK = iK(430),
      aK = iK(36),
      AK = iK(11001);
    const XK = "replayFileKeptForReload",
      VK = "replayFileKeptForReloadAt",
      rK = "replayFileKeptForReloadTab",
      QK = 3e5,
      WK = 5e3;
    async function UK(KK, wK) {
      const iK = Date.now(),
        AK = {
          at: iK,
          bytes: KK,
          source: wK
        },
        QK = await Promise.race([(async () => await aK.c.setItem(VK, iK) && aK.c.setItem(XK, AK))(), (0, pK.Q)(WK).then((() => !1))]);
      QK || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const UK = {
        at: iK,
        fU: QK
      };
      aK.g.setItem(rK, UK)
    }
    async function vK() {
      var KK;
      const wK = aK.g.getItem(rK);
      null !== wK && aK.g.removeItem(rK);
      const iK = Date.now(),
        pK = await aK.c.getItem(VK),
        WK = null !== wK && iK - wK.at <= QK,
        UK = null !== wK && pK === wK.at;
      let vK = null;
      if (null !== pK && (UK || ("number" !== typeof pK || iK - pK > QK)) && (vK = WK && UK && wK.fU ? await aK.c.getItem(XK) : null, await Promise.all([aK.c.removeItem(VK), aK.c.removeItem(XK)])), !WK) return null;
      if ((null === (KK = vK) || void 0 === KK ? void 0 : KK.at) !== wK.at) throw new Error(AK.d.replayNotKept.text);
      return {
        bytes: vK.bytes,
        source: vK.source
      }
    }
  },
  43109: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => pK,
      f: () => AK,
      i: () => aK
    });
    const pK = [9];

    function aK(KK) {
      return pK.includes(KK)
    }

    function AK(KK) {
      return null !== KK && KK >= 3 && KK < pK[0]
    }
  },
  11001: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      e: () => QK,
      f: () => WK,
      j: () => rK
    });
    var pK = iK(29);
    const aK = 1500,
      AK = 1e3,
      XK = {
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
      VK = new Set(Object.values(XK).filter((KK => "Error" === KK.type)).map((KK => KK.text)));

    function rK(KK) {
      return KK instanceof Error && VK.has(KK.message) ? KK.message : void 0
    }

    function QK(KK) {
      pK.m.OU("hideBottomMessage", KK.text)
    }

    function WK(KK) {
      var wK;
      const iK = null !== (wK = KK.timeoutMs) && void 0 !== wK ? wK : "Error" === KK.type ? aK : AK;
      pK.m.OU("showBottomMessage", {
        message: KK.text,
        timeoutLength: iK,
        type: KK.type
      })
    }
  },
  11017: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => rK,
      f: () => VK
    });
    var pK = iK(11004);
    const aK = (new TextEncoder).encode("BLXFOLLO"),
      AK = "w",
      XK = "m";

    function VK(KK, wK) {
      if (null === wK || !pK.d.test(wK.Lp)) return KK;
      const iK = (new TextEncoder).encode(`${wK.whole?AK:XK}${wK.Lp}`),
        VK = new Uint8Array(KK.length + iK.length + 1 + aK.length);
      return VK.set(KK), VK.set(iK, KK.length), VK[KK.length + iK.length] = iK.length, VK.set(aK, KK.length + iK.length + 1), VK
    }

    function rK(KK, wK) {
      var iK;
      const VK = null !== (iK = wK.followEntityId) && void 0 !== iK ? iK : null;
      return null !== VK ? {
        Lp: VK,
        whole: !0 === wK.fromStart
      } : void 0 === wK.matchKey ? function(KK) {
        const wK = KK.length - aK.length - 1,
          iK = aK.every(((iK, pK) => KK[wK + 1 + pK] === iK));
        if (wK < 0 || !iK || KK[wK] > wK) return null;
        const VK = (new TextDecoder).decode(KK.subarray(wK - KK[wK], wK)),
          rK = VK.slice(1);
        return VK[0] !== AK && VK[0] !== XK || !pK.d.test(rK) ? null : {
          Lp: rK,
          whole: VK[0] === AK
        }
      }(KK) : null
    }
  },
  8708: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      Howl: () => aK.Howl,
      Howler: () => aK.Howler,
      howlerOutput: () => rK,
      howlerResumed: () => IK,
      musicOutput: () => YK,
      readyAudioContext: () => HK,
      resumeHowler: () => gK,
      whenAudioOutput: () => RK
    });
    var pK, aK = iK(8711),
      AK = iK(1143),
      XK = iK(7906);
    const VK = aK.Howler,
      rK = VK;

    function QK() {
      var KK, wK;
      if (VK.ctx || !VK.usingWebAudio || "undefined" === typeof AudioContext || !(0, XK.j)()) return;
      const iK = navigator.audioSession;
      let pK;
      "auto" === (null === iK || void 0 === iK ? void 0 : iK.type) && (iK.type = "ambient");
      try {
        pK = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const aK = pK.createGain();
      aK.gain.setValueAtTime(VK._muted ? 0 : null !== (KK = VK._volume) && void 0 !== KK ? KK : 1, pK.currentTime), aK.connect(pK.destination), VK.ctx = pK, VK.masterGain = aK, null === (wK = VK._setup) || void 0 === wK || wK.call(VK)
    }
    VK._mobileUnloaded = !0;
    const WK = VK.volume.bind(aK.Howler);
    VK.volume = function() {
      return QK(), WK(...arguments)
    };
    const UK = VK.mute.bind(aK.Howler);
    VK.mute = KK => (QK(), UK(KK));
    const vK = aK.Howl.prototype,
      sK = vK.init;
    vK.init = function(KK) {
      return QK(), sK.call(this, KK)
    };
    let jK = [];
    const tK = VK._setup;

    function RK(KK) {
      VK.ctx && VK.masterGain ? KK() : jK.push(KK)
    }

    function cK() {
      for (; VK._html5AudioPool.length < VK.html5PoolSize;) {
        const KK = new Audio;
        KK._unlocked = !0, VK._releaseHtml5Audio(KK)
      }
      for (const wK of VK._howls)
        if (!wK._webAudio)
          for (const iK of wK._getSoundIds()) {
            var KK;
            const pK = null === (KK = wK._soundById(iK)) || void 0 === KK ? void 0 : KK._node;
            pK && !pK._unlocked && (pK._unlocked = !0, pK.load())
          }
    }
    VK._setup = function() {
      if (null === tK || void 0 === tK || tK.call(this), VK.ctx && VK.masterGain && jK.length > 0) {
        const wK = jK;
        jK = [];
        for (const iK of wK) try {
          iK()
        } catch (KK) {
          console.error("Audio output waiter failed", KK)
        }
      }
    }, (0, XK.j)() && (VK._unlockAudio = () => {
      const KK = VK.ctx;
      if (VK._audioUnlocked || !KK) return;
      VK.autoUnlock = !1;
      const wK = KK.createBuffer(1, 1, 22050);
      VK._scratchBuffer = wK;
      const iK = new AbortController;
      let pK = "afterPaint";
      const aK = () => {
          var pK;
          if (VK._audioUnlocked) return;
          null === (pK = VK._autoResume) || void 0 === pK || pK.call(VK);
          const aK = KK.createBufferSource();
          aK.buffer = wK, aK.connect(KK.destination), aK.start(0), KK.resume().catch((() => {})), aK.onended = () => {
            aK.disconnect(0), VK._audioUnlocked = !0, iK.abort();
            for (const KK of VK._howls) KK._emit("unlock")
          }
        },
        rK = () => {
          cK(), aK()
        },
        QK = wK => {
          if (cK(), "inTap" === pK) {
            if ("running" === KK.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), aK()
          } else "afterPaint" === pK && (pK = "queued", (0, AK.e)(wK.timeStamp, (() => {
            pK = "inTap", aK()
          })))
        };
      for (const AK of ["touchstart", "touchend"]) document.addEventListener(AK, rK, {
        capture: !0,
        signal: iK.signal
      });
      for (const AK of XK.c) document.addEventListener(AK, QK, {
        capture: !0,
        signal: iK.signal
      })
    });
    let PK = 0;
    const uK = null === (pK = VK._autoSuspend) || void 0 === pK ? void 0 : pK.bind(aK.Howler);

    function YK() {
      HK();
      const {
        ctx: KK,
        masterGain: wK
      } = VK;
      return KK && wK ? {
        ctx: KK,
        destination: wK,
        holdAwake: KK => {
          var wK, iK;
          (PK += KK ? 1 : -1, KK) ? null === (wK = VK._autoResume) || void 0 === wK || wK.call(VK): null === (iK = VK._autoSuspend) || void 0 === iK || iK.call(VK)
        },
        sleep: () => {
          var wK;
          if (PK > 0 || "suspending" === VK.state || "running" !== KK.state) return;
          qK(), null === (wK = VK._autoSuspend) || void 0 === wK || wK.call(VK);
          const iK = VK._suspendTimer;
          if (null === iK || void 0 === iK) return;
          clearTimeout(iK), VK._suspendTimer = null, VK.state = "suspending";
          const pK = () => {
            var KK, wK;
            (VK.state = "suspended", VK._resumeAfterSuspend) && (delete VK._resumeAfterSuspend, null === (KK = VK._autoResume) || void 0 === KK || KK.call(VK), null === (wK = VK._autoSuspend) || void 0 === wK || wK.call(VK))
          };
          KK.suspend().then(pK, pK)
        },
        wake: gK
      } : null
    }

    function qK() {
      VK._suspendTimer && (clearTimeout(VK._suspendTimer), VK._suspendTimer = null)
    }

    function gK() {
      const KK = VK.ctx;
      if (KK && "running" !== KK.state) {
        if ("suspending" === VK.state) return VK._resumeAfterSuspend = !0, void KK.resume().catch((() => {}));
        qK(), KK.resume().then(LK, (() => {}))
      }
    }

    function IK() {
      "suspending" !== VK.state ? LK() : VK._resumeAfterSuspend = !0
    }

    function LK() {
      var KK;
      VK.state = "running";
      for (const wK of VK._howls) wK._emit("resume");
      null === (KK = VK._autoSuspend) || void 0 === KK || KK.call(VK)
    }

    function HK() {
      var KK;
      (VK.volume(), VK.ctx && VK.autoUnlock) && (null === (KK = VK._unlockAudio) || void 0 === KK || KK.call(VK))
    }
    uK && (VK._autoSuspend = () => PK > 0 ? aK.Howler : uK()), Promise.all([iK.e(265), iK.e(264)]).then((() => iK(14362))).catch((KK => {
      console.error("Button click sound failed to load", KK)
    }))
  },
  54835: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => pK,
      d: () => aK
    });
    const pK = ["recording", "freecam", "keyframe"];

    function aK() {
      const KK = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(KK[1]) << 32n | BigInt(KK[0])
    }
  },
  65978: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      HOLD_TIMEOUT_MS: () => UK,
      ReplayViewer: () => sK
    });
    var pK = iK(11001),
      aK = iK(43114),
      AK = iK(11017),
      XK = iK(43109),
      VK = iK(7263),
      rK = iK(8638),
      QK = iK(54835);
    class WK {
      constructor() {
        this.asOpened = null, this.now = null, this.mark = null
      }
      get current() {
        return this.now
      }
      opening(KK) {
        this.asOpened = KK, this.now = null
      }
      opened(KK) {
        this.now = this.asOpened && {
          Lp: this.asOpened.Lp,
          whole: null === KK
        }, this.mark = KK
      }
      throughout() {
        return null === this.asOpened ? null : (this.now = {
          Lp: this.asOpened.Lp,
          whole: !0
        }, this.asOpened.Lp)
      }
      markSet(KK) {
        var wK, iK;
        (null === KK || void 0 === KK ? void 0 : KK.inTick) === (null === (wK = this.mark) || void 0 === wK ? void 0 : wK.inTick) && (null === KK || void 0 === KK ? void 0 : KK.outTick) === (null === (iK = this.mark) || void 0 === iK ? void 0 : iK.outTick) || this.dropOverMark()
      }
      cropped() {
        this.dropOverMark()
      }
      dropOverMark() {
        var KK;
        !1 === (null === (KK = this.now) || void 0 === KK ? void 0 : KK.whole) && (this.now = null)
      }
    }
    const UK = 1e4,
      vK = new Set(["Ts"]);
    class sK {
      constructor(KK) {
        var wK;
        this.deps = KK, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.following = new WK, this.followThroughoutOnOpen = !1, this.lastView = null, this.now = void 0, this.now = null !== (wK = KK.now) && void 0 !== wK ? wK : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== rK.Fd.None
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
        return this.cropping ? pK.d.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(KK, wK) {
        var iK, XK, VK, QK;
        const {
          client: WK
        } = this.deps;
        if (!this.playback) {
          if (!WK.setPlayback(!0)) throw new Error(pK.d.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const UK = this.epoch,
          vK = (0, AK.b)(KK, wK);
        let sK;
        try {
          var jK;
          sK = await WK.open(KK, (() => (0, aK.b)(KK, wK)), null !== (jK = null === vK || void 0 === vK ? void 0 : vK.Lp) && void 0 !== jK ? jK : null)
        } finally {
          this.loadingOpens--
        }
        if (UK !== this.epoch && "reloading" !== sK) throw new Error(pK.d.coreStopped.text);
        if ("opening" !== sK) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const KK = function(KK) {
            switch (KK) {
              case "reloading":
                return null;
              case "stopped":
              case rK.ud.ModuleTrap:
                return pK.d.coreStopped;
              case rK.ud.ModuleLoad:
                return pK.d.viewerLoadFailed;
              case rK.ud.TooLarge:
                return pK.d.cantOpen
            }
          }(sK);
          if (null === KK) return;
          throw new Error(KK.text)
        }
        return this.rejectSave(new Error(pK.d.saveClosed.text)), this.fileName = null !== (iK = null !== (XK = wK.fileName) && void 0 !== XK ? XK : null === (VK = wK.fileHandle) || void 0 === VK ? void 0 : VK.name) && void 0 !== iK ? iK : null, this.fileHandle = null !== (QK = wK.fileHandle) && void 0 !== QK ? QK : null, this.following.opening(vK), this.followThroughoutOnOpen = !0 === (null === vK || void 0 === vK ? void 0 : vK.whole) && !0 !== wK.fromStart, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((KK, wK) => {
          this.pendingOpen = {
            resolve: KK,
            reject: wK
          }
        }))
      }
      play() {
        this.holds.has("Ts") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("Ts")
      }
      seek(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const iK = this.lastView;
        null !== iK && (wK || KK < iK.wv) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(KK, wK)
      }
      setSpeed(KK) {
        this.deps.client.setSpeed(KK)
      }
      setCameraMode(KK) {
        this.deps.client.setCameraMode(KK)
      }
      cycleCameraMode() {
        const KK = this.lastView;
        null !== KK && KK.state !== rK.Fd.None && this.setCameraMode(QK.b[(QK.b.indexOf(KK.cameraMode) + 1) % QK.b.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(KK) {
        this.edited(this.deps.client.setKeyframe(KK))
      }
      moveKeyframe(KK, wK) {
        this.edited(this.deps.client.moveKeyframe(KK, wK))
      }
      deleteKeyframes(KK, wK) {
        this.edited(this.deps.client.deleteKeyframes(KK, wK))
      }
      setMark(KK) {
        let {
          edit: wK = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const iK = this.deps.client.setMark(KK);
        iK && !this.cropping && this.following.markSet(KK), wK && this.edited(iK)
      }
      playFromStart() {
        this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.seek(0, !0)
      }
      followThroughout() {
        const KK = this.following.throughout();
        null !== KK && this.deps.client.follow(KK)
      }
      crop(KK, wK) {
        return !(wK <= KK) && (null !== this.pendingSave ? (this.deps.notify(pK.d.saveBusy), !1) : !!this.deps.client.crop(KK, wK) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(pK.d.saveBusy.text)) : new Promise(((KK, wK) => {
          let iK = null;
          const pK = {
            resolve: wK => {
              KK((0, AK.f)(wK, iK))
            },
            reject: wK
          };
          this.pendingSave = pK, this.editsAtSave = this.edits, this.deps.client.save((0, QK.d)()).then((KK => {
            this.pendingSave === pK && (iK = this.following.current, this.saveStarted(KK))
          }), (KK => {
            this.pendingSave === pK && this.rejectSave(KK instanceof Error ? KK : new Error(String(KK)))
          }))
        }))
      }
      saveStarted(KK) {
        switch (KK) {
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
      markSaved(KK, wK) {
        var iK, pK;
        this.fileHandle = KK, this.fileName = null !== (iK = null !== (pK = null === KK || void 0 === KK ? void 0 : KK.name) && void 0 !== pK ? pK : wK) && void 0 !== iK ? iK : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(pK.d.coreStopped.text)), this.rejectSave(new Error(pK.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var KK, wK, iK;
        const pK = this.deps.client.view(),
          aK = pK !== this.lastView;
        this.lastView = pK, this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.opening && null !== pK && pK.state !== rK.Fd.None && pK.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.followOpened(pK), this.settleOpen(null), (0, VK.h)()), this.cropAsked ? (this.cropAsked = !1, null !== pK && pK.state === rK.Fd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== pK && pK.state !== rK.Fd.Cropping && (this.cropRunning = !1, this.cropped()), this.settleFrames > 0 && this.settleFrames--;
        const AK = 0 === this.settleFrames && 0 === (null !== (KK = null === (wK = (iK = this.deps).meshPending) || void 0 === wK ? void 0 : wK.call(iK)) && void 0 !== KK ? KK : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && AK && this.release("opening"), this.holds.has("seek") && AK && this.release("seek"), this.holds.has("crop") && !this.cropRunning && AK && this.release("crop");
        const XK = this.now();
        for (const [VK, rK] of this.holds) !vK.has(VK) && XK - rK >= UK && this.release(VK);
        this.saveRefused && !this.cropping && this.saveFailed(!1), aK && this.deps.onChange()
      }
      followOpened(KK) {
        let {
          mark: wK,
          wv: iK
        } = KK;
        this.following.opened(wK), null !== wK && this.followThroughoutOnOpen && (this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.setMark(wK, {
          edit: !1
        }), (iK < wK.inTick || iK > wK.outTick) && this.seek(iK, !0))
      }
      cropped() {
        (0, VK.h)(), this.following.cropped(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(KK) {
        switch (KK.reason) {
          case rK.ud.TooLarge:
            break;
          case rK.ud.Open:
          case rK.ud.NothingStaged: {
            this.opening = !1, this.release("opening");
            const wK = (0, XK.f)(KK.version) ? pK.d.replayTooOld : pK.d.cantOpen;
            null === this.pendingOpen && this.deps.notify(wK), this.settleOpen(new Error(wK.text));
            break
          }
          case rK.ud.Crop:
            if (KK.code === rK.sd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(pK.d.cropFailed);
            break;
          case rK.ud.ModuleTrap:
          case rK.ud.ModuleLoad:
          case rK.ud.Port:
            this.moduleEnded(KK.reason === rK.ud.ModuleTrap ? pK.d.coreStopped : pK.d.cantOpen);
            break;
          case rK.ud.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${KK.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(KK) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(KK), this.settleOpen(new Error(KK.text))
      }
      saveDone(KK) {
        const wK = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === wK || void 0 === wK || wK.resolve(KK)
      }
      saveFailed(KK) {
        this.rejectSave(new Error(KK ? pK.d.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(KK) {
        KK && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(pK.d.cropBusy.text)) : this.deps.notify(pK.d.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(KK) {
        const wK = this.pendingOpen;
        this.pendingOpen = null, null === KK ? null === wK || void 0 === wK || wK.resolve() : null === wK || void 0 === wK || wK.reject(KK)
      }
      rejectSave(KK) {
        const wK = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === wK || void 0 === wK || wK.reject(KK)
      }
      hold(KK) {
        const wK = 0 === this.holds.size;
        this.holds.set(KK, this.now()), wK && this.deps.setHoldDraws(!0)
      }
      release(KK) {
        this.holds.delete(KK) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  65973: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      MESH_TAIL_MS: () => ZK,
      PLAY_START_TIMEOUT_MS: () => oK,
      startWasmReplayVideoExport: () => yK
    });
    var pK = iK(2480),
      aK = iK(1854),
      AK = iK(59),
      XK = iK(1340),
      VK = iK.n(XK),
      rK = iK(1974),
      QK = iK(1606),
      WK = iK(96);
    const UK = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      vK = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function sK(KK) {
      return "webm" === KK ? UK : vK
    }

    function jK(KK) {
      for (const wK of KK)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(wK)) return wK;
      return null
    }

    function tK(KK) {
      return null !== jK(sK(KK))
    }
    var RK = iK(1574),
      cK = iK(1368);
    const PK = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function uK() {
      return tK("webm") ? "webm" : tK("mp4") ? "mp4" : "webm"
    }

    function YK(KK) {
      let {
        cards: wK
      } = KK;
      return (0, cK.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: wK.map((KK => (0, cK.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, cK.jsx)(RK.d, {
            level: 2,
            className: VK()("ReplayVideoExportOptionCard", {
              Selected: KK.selected,
              Disabled: KK.disabled
            }),
            "data-click-sound": KK.disabled ? void 0 : "on",
            onClick: () => {
              KK.disabled || KK.onSelect()
            },
            children: (0, cK.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, cK.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: KK.label
              }), (0, cK.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: KK.description
              })]
            })
          }), KK.disabled && KK.disabledReason && (0, cK.jsx)(RK.d, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: KK.disabledReason
          })]
        }, KK.id)))
      })
    }
    const qK = (0, AK.memo)((function(KK) {
      let {
        hasPlaybackMark: wK,
        canIncludeUi: iK,
        includeUiDisabledReason: pK,
        selectionRef: aK,
        closePopup: XK
      } = KK;
      const VK = tK("webm") || tK("mp4"),
        [UK, vK] = (0, AK.useState)(uK),
        [sK, jK] = (0, AK.useState)(iK),
        RK = VK && tK(UK);
      if (!VK) {
        const KK = (0, WK.isMobile)() ? "screen recording" : "OBS";
        return (0, cK.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, cK.jsx)(QK.d, {
            children: "Can't export video"
          }), (0, cK.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${KK}.`
          }), (0, cK.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, cK.jsx)(rK.R, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                aK.options = null, XK()
              },
              children: "Close"
            })
          })]
        })
      }
      const qK = wK ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        gK = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !sK,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            jK(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: sK,
          disabled: !iK,
          disabledReason: pK,
          onSelect: () => {
            jK(!0)
          }
        }],
        IK = PK.map((KK => {
          const wK = tK(KK.id);
          return {
            id: KK.id,
            label: KK.label,
            description: KK.description,
            selected: UK === KK.id,
            disabled: !wK,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              vK(KK.id)
            }
          }
        }));
      return (0, cK.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, cK.jsx)(QK.d, {
          children: "Export video?"
        }), (0, cK.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: qK
        }), (0, cK.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, cK.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, cK.jsx)(YK, {
            cards: gK
          })]
        }), (0, cK.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, cK.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, cK.jsx)(YK, {
            cards: IK
          })]
        }), (0, cK.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, cK.jsx)(rK.k, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !RK,
            onClick: () => {
              aK.options = {
                format: UK,
                includeUi: iK && sK
              }, XK()
            },
            children: "Export"
          }), (0, cK.jsx)(rK.R, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              aK.options = null, XK()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var gK = iK(39760),
      IK = iK(11001),
      LK = iK(8708),
      HK = iK(7270),
      hK = iK(7263);
    let NK = null;

    function bK() {
      return function() {
        const KK = (0, hK.d)();
        for (const {
            group: wK,
            dataAttr: iK
          }
          of HK.e)
          if (iK && KK[wK]) return !0;
        return !1
      }() ? function() {
        var KK;
        return "function" === typeof(null === (KK = navigator.mediaDevices) || void 0 === KK ? void 0 : KK.getDisplayMedia)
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
    async function CK(KK, wK, iK) {
      return KK ? async function() {
        const KK = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const wK of KK.getAudioTracks()) wK.stop(), KK.removeTrack(wK);
        return KK
      }(): wK().captureStream(Math.max(1, Math.round(iK)))
    }
    var DK = iK(44573);
    let JK = !1;

    function MK(KK) {
      KK.holdInput(!1), (0, DK.c)(!1)
    }
    async function OK(KK) {
      var wK, iK;
      if ((0, DK.b)() || JK) return;
      const AK = KK();
      if (!AK) return;
      if (!(0, gK.l)()) return void aK.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: IK.d.appCantSave.text,
        confirmText: "OK"
      });
      JK = !0;
      let XK = null;
      const VK = AK.playbackMarkInTick,
        {
          canIncludeUi: rK,
          includeUiDisabledReason: QK
        } = bK();
      try {
        XK = await async function(KK) {
          let {
            hasPlaybackMark: wK,
            canIncludeUi: iK,
            includeUiDisabledReason: pK
          } = KK;
          const AK = {
              options: null
            },
            XK = aK.NotificationProvider.showCustomPopup({
              body: KK => (0, cK.jsx)(qK, {
                hasPlaybackMark: wK,
                canIncludeUi: iK,
                includeUiDisabledReason: pK,
                selectionRef: AK,
                closePopup: KK
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await XK.getResult() ? null : AK.options
        }({
          hasPlaybackMark: null !== VK,
          canIncludeUi: rK,
          includeUiDisabledReason: QK
        })
      } finally {
        JK = !1
      }
      if (!XK) return;
      const WK = null !== (wK = null === (iK = AK.startFailure) || void 0 === iK ? void 0 : iK.call(AK)) && void 0 !== wK ? wK : null;
      if (null !== WK) return void aK.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: WK
      });
      if (! function(KK) {
          return !(0, DK.b)() && ((0, DK.c)(!0), KK.holdInput(!0), !0)
        }(AK)) return;
      let UK = null;
      try {
        UK = await CK(XK.includeUi, (() => AK.canvas()), AK.Ov)
      } catch (hK) {
        return console.error("Failed to create video stream for export", hK), MK(AK), void aK.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: hK instanceof Error ? hK.message : "Could not start capture."
        })
      }
      let vK = null;
      const tK = [];
      let RK = null,
        PK = null;
      try {
        var uK, YK, HK;
        vK = AK.playbackSpeed(), AK.closeViewer(), AK.setPlaybackSpeed(1), AK.pause(), AK.seekToTick(null !== VK && void 0 !== VK ? VK : 0);
        const KK = await async function() {
          const KK = LK.Howler.masterGain;
          if (!LK.Howler.ctx || !KK) return null;
          await LK.Howler.ctx.resume();
          const wK = LK.Howler.ctx.createMediaStreamDestination();
          KK.connect(wK), NK = wK;
          const [iK] = wK.stream.getAudioTracks();
          return null !== iK && void 0 !== iK ? iK : null
        }();
        PK = new MediaStream;
        for (const pK of UK.getVideoTracks()) PK.addTrack(pK);
        KK && PK.addTrack(KK);
        const wK = function(KK) {
          const wK = jK(sK(KK));
          if (!wK) throw new Error(`No MediaRecorder mime type available for ${KK}`);
          return wK
        }(XK.format);
        RK = new MediaRecorder(PK, {
          mimeType: wK,
          videoBitsPerSecond: 8e6
        }), RK.ondataavailable = KK => {
          KK.data.size > 0 && tK.push(KK.data)
        };
        const iK = new Promise((KK => {
          RK.onstop = () => {
            KK()
          }
        }));
        await (null === (uK = AK.seekSettled) || void 0 === uK ? void 0 : uK.call(AK));
        const [rK] = UK.getVideoTracks();
        RK.start(250), AK.play();
        const QK = await
        function(KK, wK, iK) {
          return new Promise((pK => {
            let aK = !1;
            const AK = KK => {
                aK || (aK = !0, VK(), wK.removeEventListener("ended", XK), pK(KK))
              },
              XK = () => {
                AK("captureLost")
              },
              VK = KK.watchPlayback((() => {
                KK.isPlaying() || AK("completed")
              }));
            wK.addEventListener("ended", XK), iK.onerror = () => {
              AK("recorderError")
            }, "ended" !== wK.readyState ? KK.isPlaying() || AK("completed") : AK("captureLost")
          }))
        }(AK, rK, RK);
        if (AK.pause(), "inactive" !== RK.state && RK.stop(), await iK, "captureLost" === QK) return void aK.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === QK) return void aK.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const WK = null !== (YK = null === (HK = AK.playbackFailure) || void 0 === HK ? void 0 : HK.call(AK)) && void 0 !== YK ? YK : null;
        if (null !== WK) return void aK.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${WK} Nothing was saved.`
        });
        const cK = new Blob(tK, {
          type: wK
        });
        cK.size > 0 ? (0, pK.d)(cK, function(KK, wK) {
          const iK = function(KK) {
            return "mp4" === KK ? "mp4" : "webm"
          }(wK);
          if (KK) return `${KK.replace(/\.bloxdreplay$/i,"")}.${iK}`;
          return `bloxd-replay-${Date.now()}.${iK}`
        }(AK.fileName(), XK.format)) : aK.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (hK) {
        console.error("Replay video export failed", hK), aK.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: hK instanceof Error ? hK.message : "Something went wrong while exporting."
        })
      } finally {
        if (RK && "inactive" !== RK.state) try {
          RK.stop()
        } catch (hK) {
          console.error("Failed to stop MediaRecorder", hK)
        }! function() {
          const KK = LK.Howler.masterGain;
          if (NK && KK) {
            try {
              KK.disconnect(NK)
            } catch (hK) {
              console.error("Failed to disconnect Howler export tee", hK)
            }
            NK = null
          } else NK = null
        }();
        for (const KK of UK.getTracks()) KK.stop();
        if (PK)
          for (const KK of PK.getTracks()) KK.stop();
        null !== vK && AK.setPlaybackSpeed(vK), AK.pause(), MK(AK), AK.reopenViewer()
      }
    }
    var dK = iK(65978),
      fK = iK(8638),
      eK = iK(4972);
    const oK = dK.HOLD_TIMEOUT_MS + 5e3,
      FK = 50,
      ZK = 200;

    function xK(KK) {
      var wK;
      return (null === (wK = KK.view) || void 0 === wK ? void 0 : wK.state) === fK.Fd.Cropping || KK.held.includes("crop")
    }

    function yK(KK) {
      return OK((() => function(KK) {
        var wK, iK, pK, aK, AK, XK;
        const VK = KK.viewer(),
          rK = null !== (wK = null === VK || void 0 === VK ? void 0 : VK.view) && void 0 !== wK ? wK : null,
          QK = KK.canvas();
        if (!VK || !rK || rK.state === fK.Fd.None || 0 === rK.totalTicks || !QK || xK(VK)) return null;
        const WK = null !== (iK = KK.now) && void 0 !== iK ? iK : () => performance.now(),
          UK = VK.id,
          vK = () => {
            const wK = KK.viewer();
            return wK === VK && wK.id === UK && wK.isOpen ? wK : null
          },
          sK = Math.min(null !== (pK = null === (aK = rK.mark) || void 0 === aK ? void 0 : aK.outTick) && void 0 !== pK ? pK : 1 / 0, rK.totalTicks - 1);
        let jK = null,
          tK = !1;
        const RK = () => {
          var KK, wK;
          return (null === (KK = vK()) || void 0 === KK || null === (wK = KK.view) || void 0 === wK ? void 0 : wK.state) === fK.Fd.Playing
        };
        return {
          Ov: fK.Vd,
          playbackMarkInTick: null !== (AK = null === (XK = rK.mark) || void 0 === XK ? void 0 : XK.inTick) && void 0 !== AK ? AK : null,
          startFailure: () => {
            const KK = vK();
            return null === KK ? "Another replay opened. Export it again from there." : xK(KK) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var KK, wK;
            return null !== (KK = null === (wK = vK()) || void 0 === wK ? void 0 : wK.fileName) && void 0 !== KK ? KK : null
          },
          playbackSpeed: () => {
            var KK, wK, iK;
            return null !== (KK = null === (wK = vK()) || void 0 === wK || null === (iK = wK.view) || void 0 === iK ? void 0 : iK.speed) && void 0 !== KK ? KK : 1
          },
          setPlaybackSpeed: KK => {
            var wK;
            null === (wK = vK()) || void 0 === wK || wK.setSpeed(KK)
          },
          play: () => {
            var KK;
            tK = !1, jK = WK(), null === (KK = vK()) || void 0 === KK || KK.play()
          },
          pause: () => {
            var KK;
            null === (KK = vK()) || void 0 === KK || KK.pause()
          },
          seekToTick: KK => {
            var wK;
            null === (wK = vK()) || void 0 === wK || wK.seek(KK, !0)
          },
          seekSettled: () => new Promise((KK => {
            const wK = setInterval((() => {
              const iK = vK();
              null === iK ? (clearInterval(wK), KK()) : iK.held.includes("seek") || (clearInterval(wK), setTimeout(KK, ZK))
            }), FK)
          })),
          isPlaying: () => {
            var KK, wK, iK;
            return null !== jK && null !== vK() && (!!RK() || !tK && (null !== (KK = null === (wK = vK()) || void 0 === wK || null === (iK = wK.view) || void 0 === iK ? void 0 : iK.wv) && void 0 !== KK ? KK : 0) < sK && WK() - jK < oK)
          },
          watchPlayback: wK => {
            const iK = KK.watchViewer((() => {
                tK ||= null !== jK && RK(), wK()
              })),
              pK = setTimeout(wK, oK + 1);
            return () => {
              clearTimeout(pK), iK()
            }
          },
          playbackFailure: () => {
            var KK, wK;
            const iK = vK();
            return null === iK ? "The replay closed before the video finished." : (null !== (KK = null === (wK = iK.view) || void 0 === wK ? void 0 : wK.wv) && void 0 !== KK ? KK : 0) >= sK ? null : tK ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => QK,
          closeViewer: () => {
            KK.requestViewer("close")
          },
          reopenViewer: () => {
            KK.requestViewer("open")
          },
          holdInput: eK.f
        }
      }(KK)))
    }
  },
  11004: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK,
      f: () => XK,
      g: () => aK,
      i: () => vK
    });
    const pK = {
      reason: "matchNotKept"
    };

    function aK(KK) {
      return "object" === typeof KK && null !== KK && KK.reason === pK.reason
    }
    const AK = "replays/m/",
      XK = 7776e6,
      VK = "A-Za-z0-9_",
      rK = new RegExp(`^${AK.replace(/\//g,"\\/")}\\d{8}\\/[${VK}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function QK(KK) {
      return "string" === typeof KK && rK.test(KK)
    }
    const WK = /^[0-9A-Za-z_-]{1,24}$/;
    const UK = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${rK.source})|(${UK.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function vK(KK) {
      return QK(KK) || function(KK) {
        return "string" === typeof KK && UK.test(KK)
      }(KK)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);