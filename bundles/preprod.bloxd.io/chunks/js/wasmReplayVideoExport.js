export const id = 94;
export const ids = [86, 94, 134];
export const modules = {
  39730: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh,
      e: () => Oh,
      f: () => Zh,
      g: () => Rh,
      i: () => vh
    });
    var xh = Bh(87),
      Vh = Bh(2382);
    const kh = ".bloxdreplay",
      Oh = "application/octet-stream";

    function vh() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${kh}`
    }

    function Zh() {
      return !(0, xh.isMobileApp)()
    }

    function Rh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vh();
      return (0, Vh.e)(new Blob([hh], {
        type: Oh
      }), bh), bh
    }
  },
  43123: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => oh,
      c: () => Wh
    });
    var xh = Bh(419),
      Vh = Bh(34),
      kh = Bh(10688);
    const Oh = "replayFileKeptForReload",
      vh = "replayFileKeptForReloadAt",
      Zh = "replayFileKeptForReloadTab",
      Rh = 3e5,
      nh = 5e3;
    async function oh(hh, bh) {
      const Bh = Date.now(),
        kh = {
          at: Bh,
          bytes: hh,
          source: bh
        },
        Rh = await Promise.race([(async () => await Vh.c.setItem(vh, Bh) && Vh.c.setItem(Oh, kh))(), (0, xh.P)(nh).then((() => !1))]);
      Rh || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const oh = {
        at: Bh,
        ZW: Rh
      };
      Vh.g.setItem(Zh, oh)
    }
    async function Wh() {
      var hh;
      const bh = Vh.g.getItem(Zh);
      null !== bh && Vh.g.removeItem(Zh);
      const Bh = Date.now(),
        xh = await Vh.c.getItem(vh),
        nh = null !== bh && Bh - bh.at <= Rh,
        oh = null !== bh && xh === bh.at;
      let Wh = null;
      if (null !== xh && (oh || ("number" !== typeof xh || Bh - xh > Rh)) && (Wh = nh && oh && bh.ZW ? await Vh.c.getItem(Oh) : null, await Promise.all([Vh.c.removeItem(vh), Vh.c.removeItem(Oh)])), !nh) return null;
      if ((null === (hh = Wh) || void 0 === hh ? void 0 : hh.at) !== bh.at) throw new Error(kh.d.replayNotKept.text);
      return {
        bytes: Wh.bytes,
        source: Wh.source
      }
    }
  },
  43117: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xh,
      d: () => kh,
      h: () => Vh
    });
    const xh = [9];

    function Vh(hh) {
      return xh.includes(hh)
    }

    function kh(hh) {
      return null !== hh && hh >= 3 && hh < xh[0]
    }
  },
  10688: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      h: () => Rh,
      j: () => nh,
      l: () => Zh
    });
    var xh = Bh(23);
    const Vh = 1500,
      kh = 1e3,
      Oh = {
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
      vh = new Set(Object.values(Oh).filter((hh => "Error" === hh.type)).map((hh => hh.text)));

    function Zh(hh) {
      return hh instanceof Error && vh.has(hh.message) ? hh.message : void 0
    }

    function Rh(hh) {
      xh.i.OW("hideBottomMessage", hh.text)
    }

    function nh(hh) {
      var bh;
      const Bh = null !== (bh = hh.timeoutMs) && void 0 !== bh ? bh : "Error" === hh.type ? Vh : kh;
      xh.i.OW("showBottomMessage", {
        message: hh.text,
        timeoutLength: Bh,
        type: hh.type
      })
    }
  },
  10706: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Zh,
      f: () => vh
    });
    var xh = Bh(10690);
    const Vh = (new TextEncoder).encode("BLXFOLLO"),
      kh = "w",
      Oh = "m";

    function vh(hh, bh) {
      if (null === bh || !xh.e.test(bh.Lx)) return hh;
      const Bh = (new TextEncoder).encode(`${bh.whole?kh:Oh}${bh.Lx}`),
        vh = new Uint8Array(hh.length + Bh.length + 1 + Vh.length);
      return vh.set(hh), vh.set(Bh, hh.length), vh[hh.length + Bh.length] = Bh.length, vh.set(Vh, hh.length + Bh.length + 1), vh
    }

    function Zh(hh, bh) {
      var Bh;
      const vh = null !== (Bh = bh.followEntityId) && void 0 !== Bh ? Bh : null;
      return null !== vh ? {
        Lx: vh,
        whole: !0 === bh.fromStart
      } : void 0 === bh.matchKey ? function(hh) {
        const bh = hh.length - Vh.length - 1,
          Bh = Vh.every(((Bh, xh) => hh[bh + 1 + xh] === Bh));
        if (bh < 0 || !Bh || hh[bh] > bh) return null;
        const vh = (new TextDecoder).decode(hh.subarray(bh - hh[bh], bh)),
          Zh = vh.slice(1);
        return vh[0] !== kh && vh[0] !== Oh || !xh.e.test(Zh) ? null : {
          Lx: Zh,
          whole: vh[0] === kh
        }
      }(hh) : null
    }
  },
  8465: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      Howl: () => Vh.Howl,
      Howler: () => Vh.Howler,
      howlerOutput: () => Zh,
      howlerResumed: () => ih,
      musicOutput: () => wh,
      readyAudioContext: () => Qh,
      resumeHowler: () => Ch,
      whenAudioOutput: () => fh
    });
    var xh, Vh = Bh(8467),
      kh = Bh(1123),
      Oh = Bh(7675);
    const vh = Vh.Howler,
      Zh = vh;

    function Rh() {
      var hh, bh;
      if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
      const Bh = navigator.audioSession;
      let xh;
      "auto" === (null === Bh || void 0 === Bh ? void 0 : Bh.type) && (Bh.type = "ambient");
      try {
        xh = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Vh = xh.createGain();
      Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
    }
    vh._mobileUnloaded = !0;
    const nh = vh.volume.bind(Vh.Howler);
    vh.volume = function() {
      return Rh(), nh(...arguments)
    };
    const oh = vh.mute.bind(Vh.Howler);
    vh.mute = hh => (Rh(), oh(hh));
    const Wh = Vh.Howl.prototype,
      Th = Wh.init;
    Wh.init = function(hh) {
      return Rh(), Th.call(this, hh)
    };
    let Hh = [];
    const th = vh._setup;

    function fh(hh) {
      vh.ctx && vh.masterGain ? hh() : Hh.push(hh)
    }

    function Xh() {
      for (; vh._html5AudioPool.length < vh.html5PoolSize;) {
        const hh = new Audio;
        hh._unlocked = !0, vh._releaseHtml5Audio(hh)
      }
      for (const bh of vh._howls)
        if (!bh._webAudio)
          for (const Bh of bh._getSoundIds()) {
            var hh;
            const xh = null === (hh = bh._soundById(Bh)) || void 0 === hh ? void 0 : hh._node;
            xh && !xh._unlocked && (xh._unlocked = !0, xh.load())
          }
    }
    vh._setup = function() {
      if (null === th || void 0 === th || th.call(this), vh.ctx && vh.masterGain && Hh.length > 0) {
        const bh = Hh;
        Hh = [];
        for (const Bh of bh) try {
          Bh()
        } catch (hh) {
          console.error("Audio output waiter failed", hh)
        }
      }
    }, (0, Oh.g)() && (vh._unlockAudio = () => {
      const hh = vh.ctx;
      if (vh._audioUnlocked || !hh) return;
      vh.autoUnlock = !1;
      const bh = hh.createBuffer(1, 1, 22050);
      vh._scratchBuffer = bh;
      const Bh = new AbortController;
      let xh = "afterPaint";
      const Vh = () => {
          var xh;
          if (vh._audioUnlocked) return;
          null === (xh = vh._autoResume) || void 0 === xh || xh.call(vh);
          const Vh = hh.createBufferSource();
          Vh.buffer = bh, Vh.connect(hh.destination), Vh.start(0), hh.resume().catch((() => {})), Vh.onended = () => {
            Vh.disconnect(0), vh._audioUnlocked = !0, Bh.abort();
            for (const hh of vh._howls) hh._emit("unlock")
          }
        },
        Zh = () => {
          Xh(), Vh()
        },
        Rh = bh => {
          if (Xh(), "inTap" === xh) {
            if ("running" === hh.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Vh()
          } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
            xh = "inTap", Vh()
          })))
        };
      for (const kh of ["touchstart", "touchend"]) document.addEventListener(kh, Zh, {
        capture: !0,
        signal: Bh.signal
      });
      for (const kh of Oh.b) document.addEventListener(kh, Rh, {
        capture: !0,
        signal: Bh.signal
      })
    });
    let Kh = 0;
    const mh = null === (xh = vh._autoSuspend) || void 0 === xh ? void 0 : xh.bind(Vh.Howler);

    function wh() {
      Qh();
      const {
        ctx: hh,
        masterGain: bh
      } = vh;
      return hh && bh ? {
        ctx: hh,
        destination: bh,
        holdAwake: hh => {
          var bh, Bh;
          (Kh += hh ? 1 : -1, hh) ? null === (bh = vh._autoResume) || void 0 === bh || bh.call(vh): null === (Bh = vh._autoSuspend) || void 0 === Bh || Bh.call(vh)
        },
        sleep: () => {
          var bh;
          if (Kh > 0 || "suspending" === vh.state || "running" !== hh.state) return;
          lh(), null === (bh = vh._autoSuspend) || void 0 === bh || bh.call(vh);
          const Bh = vh._suspendTimer;
          if (null === Bh || void 0 === Bh) return;
          clearTimeout(Bh), vh._suspendTimer = null, vh.state = "suspending";
          const xh = () => {
            var hh, bh;
            (vh.state = "suspended", vh._resumeAfterSuspend) && (delete vh._resumeAfterSuspend, null === (hh = vh._autoResume) || void 0 === hh || hh.call(vh), null === (bh = vh._autoSuspend) || void 0 === bh || bh.call(vh))
          };
          hh.suspend().then(xh, xh)
        },
        wake: Ch
      } : null
    }

    function lh() {
      vh._suspendTimer && (clearTimeout(vh._suspendTimer), vh._suspendTimer = null)
    }

    function Ch() {
      const hh = vh.ctx;
      if (hh && "running" !== hh.state) {
        if ("suspending" === vh.state) return vh._resumeAfterSuspend = !0, void hh.resume().catch((() => {}));
        lh(), hh.resume().then(Yh, (() => {}))
      }
    }

    function ih() {
      "suspending" !== vh.state ? Yh() : vh._resumeAfterSuspend = !0
    }

    function Yh() {
      var hh;
      vh.state = "running";
      for (const bh of vh._howls) bh._emit("resume");
      null === (hh = vh._autoSuspend) || void 0 === hh || hh.call(vh)
    }

    function Qh() {
      var hh;
      (vh.volume(), vh.ctx && vh.autoUnlock) && (null === (hh = vh._unlockAudio) || void 0 === hh || hh.call(vh))
    }
    mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
      console.error("Button click sound failed to load", hh)
    }))
  },
  54799: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh,
      f: () => Vh
    });
    const xh = ["recording", "freecam", "keyframe"];

    function Vh() {
      const hh = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(hh[1]) << 32n | BigInt(hh[0])
    }
  },
  65954: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      HOLD_TIMEOUT_MS: () => oh,
      ReplayViewer: () => Th
    });
    var xh = Bh(10688),
      Vh = Bh(43123),
      kh = Bh(10706),
      Oh = Bh(43117),
      vh = Bh(7094),
      Zh = Bh(8389),
      Rh = Bh(54799);
    class nh {
      constructor() {
        this.asOpened = null, this.now = null, this.mark = null
      }
      get current() {
        return this.now
      }
      opening(hh) {
        this.asOpened = hh, this.now = null
      }
      opened(hh) {
        this.now = this.asOpened && {
          Lx: this.asOpened.Lx,
          whole: null === hh
        }, this.mark = hh
      }
      throughout() {
        return null === this.asOpened ? null : (this.now = {
          Lx: this.asOpened.Lx,
          whole: !0
        }, this.asOpened.Lx)
      }
      markSet(hh) {
        var bh, Bh;
        (null === hh || void 0 === hh ? void 0 : hh.inTick) === (null === (bh = this.mark) || void 0 === bh ? void 0 : bh.inTick) && (null === hh || void 0 === hh ? void 0 : hh.outTick) === (null === (Bh = this.mark) || void 0 === Bh ? void 0 : Bh.outTick) || this.dropOverMark()
      }
      cropped() {
        this.dropOverMark()
      }
      dropOverMark() {
        var hh;
        !1 === (null === (hh = this.now) || void 0 === hh ? void 0 : hh.whole) && (this.now = null)
      }
    }
    const oh = 1e4,
      Wh = new Set(["oH"]);
    class Th {
      constructor(hh) {
        var bh;
        this.deps = hh, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.following = new nh, this.followThroughoutOnOpen = !1, this.lastView = null, this.now = void 0, this.now = null !== (bh = hh.now) && void 0 !== bh ? bh : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Zh.yd.None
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
        return this.cropping ? xh.d.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(hh, bh) {
        var Bh, Oh, vh, Rh;
        const {
          client: nh
        } = this.deps;
        if (!this.playback) {
          if (!nh.setPlayback(!0)) throw new Error(xh.d.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const oh = this.epoch,
          Wh = (0, kh.c)(hh, bh);
        let Th;
        try {
          var Hh;
          Th = await nh.open(hh, (() => (0, Vh.b)(hh, bh)), null !== (Hh = null === Wh || void 0 === Wh ? void 0 : Wh.Lx) && void 0 !== Hh ? Hh : null)
        } finally {
          this.loadingOpens--
        }
        if (oh !== this.epoch && "reloading" !== Th) throw new Error(xh.d.coreStopped.text);
        if ("opening" !== Th) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const hh = function(hh) {
            switch (hh) {
              case "reloading":
                return null;
              case "stopped":
              case Zh.pd.ModuleTrap:
                return xh.d.coreStopped;
              case Zh.pd.ModuleLoad:
                return xh.d.viewerLoadFailed;
              case Zh.pd.TooLarge:
                return xh.d.cantOpen
            }
          }(Th);
          if (null === hh) return;
          throw new Error(hh.text)
        }
        return this.rejectSave(new Error(xh.d.saveClosed.text)), this.fileName = null !== (Bh = null !== (Oh = bh.fileName) && void 0 !== Oh ? Oh : null === (vh = bh.fileHandle) || void 0 === vh ? void 0 : vh.name) && void 0 !== Bh ? Bh : null, this.fileHandle = null !== (Rh = bh.fileHandle) && void 0 !== Rh ? Rh : null, this.following.opening(Wh), this.followThroughoutOnOpen = !0 === (null === Wh || void 0 === Wh ? void 0 : Wh.whole) && !0 !== bh.fromStart, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((hh, bh) => {
          this.pendingOpen = {
            resolve: hh,
            reject: bh
          }
        }))
      }
      play() {
        this.holds.has("oH") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("oH")
      }
      seek(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bh = this.lastView;
        null !== Bh && (bh || hh < Bh.pW) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(hh, bh)
      }
      setSpeed(hh) {
        this.deps.client.setSpeed(hh)
      }
      setCameraMode(hh) {
        this.deps.client.setCameraMode(hh)
      }
      cycleCameraMode() {
        const hh = this.lastView;
        null !== hh && hh.state !== Zh.yd.None && this.setCameraMode(Rh.c[(Rh.c.indexOf(hh.cameraMode) + 1) % Rh.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(hh) {
        this.edited(this.deps.client.setKeyframe(hh))
      }
      moveKeyframe(hh, bh) {
        this.edited(this.deps.client.moveKeyframe(hh, bh))
      }
      deleteKeyframes(hh, bh) {
        this.edited(this.deps.client.deleteKeyframes(hh, bh))
      }
      setMark(hh) {
        let {
          edit: bh = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Bh = this.deps.client.setMark(hh);
        Bh && !this.cropping && this.following.markSet(hh), bh && this.edited(Bh)
      }
      playFromStart() {
        this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.seek(0, !0)
      }
      followThroughout() {
        const hh = this.following.throughout();
        null !== hh && this.deps.client.follow(hh)
      }
      crop(hh, bh) {
        return !(bh <= hh) && (null !== this.pendingSave ? (this.deps.notify(xh.d.saveBusy), !1) : !!this.deps.client.crop(hh, bh) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(xh.d.saveBusy.text)) : new Promise(((hh, bh) => {
          let Bh = null;
          const xh = {
            resolve: bh => {
              hh((0, kh.f)(bh, Bh))
            },
            reject: bh
          };
          this.pendingSave = xh, this.editsAtSave = this.edits, this.deps.client.save((0, Rh.f)()).then((hh => {
            this.pendingSave === xh && (Bh = this.following.current, this.saveStarted(hh))
          }), (hh => {
            this.pendingSave === xh && this.rejectSave(hh instanceof Error ? hh : new Error(String(hh)))
          }))
        }))
      }
      saveStarted(hh) {
        switch (hh) {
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
      markSaved(hh, bh) {
        var Bh, xh;
        this.fileHandle = hh, this.fileName = null !== (Bh = null !== (xh = null === hh || void 0 === hh ? void 0 : hh.name) && void 0 !== xh ? xh : bh) && void 0 !== Bh ? Bh : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(xh.d.coreStopped.text)), this.rejectSave(new Error(xh.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var hh, bh, Bh;
        const xh = this.deps.client.view(),
          Vh = xh !== this.lastView;
        this.lastView = xh, this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.opening && null !== xh && xh.state !== Zh.yd.None && xh.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.followOpened(xh), this.settleOpen(null), (0, vh.i)()), this.cropAsked ? (this.cropAsked = !1, null !== xh && xh.state === Zh.yd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== xh && xh.state !== Zh.yd.Cropping && (this.cropRunning = !1, this.cropped()), this.settleFrames > 0 && this.settleFrames--;
        const kh = 0 === this.settleFrames && 0 === (null !== (hh = null === (bh = (Bh = this.deps).meshPending) || void 0 === bh ? void 0 : bh.call(Bh)) && void 0 !== hh ? hh : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && kh && this.release("opening"), this.holds.has("seek") && kh && this.release("seek"), this.holds.has("crop") && !this.cropRunning && kh && this.release("crop");
        const Oh = this.now();
        for (const [vh, Zh] of this.holds) !Wh.has(vh) && Oh - Zh >= oh && this.release(vh);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Vh && this.deps.onChange()
      }
      followOpened(hh) {
        let {
          mark: bh,
          pW: Bh
        } = hh;
        this.following.opened(bh), null !== bh && this.followThroughoutOnOpen && (this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.setMark(bh, {
          edit: !1
        }), (Bh < bh.inTick || Bh > bh.outTick) && this.seek(Bh, !0))
      }
      cropped() {
        (0, vh.i)(), this.following.cropped(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(hh) {
        switch (hh.reason) {
          case Zh.pd.TooLarge:
            break;
          case Zh.pd.Open:
          case Zh.pd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const bh = (0, Oh.d)(hh.version) ? xh.d.replayTooOld : xh.d.cantOpen;
            null === this.pendingOpen && this.deps.notify(bh), this.settleOpen(new Error(bh.text));
            break
          }
          case Zh.pd.Crop:
            if (hh.code === Zh.ld.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(xh.d.cropFailed);
            break;
          case Zh.pd.ModuleTrap:
          case Zh.pd.ModuleLoad:
          case Zh.pd.Port:
            this.moduleEnded(hh.reason === Zh.pd.ModuleTrap ? xh.d.coreStopped : xh.d.cantOpen);
            break;
          case Zh.pd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${hh.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(hh) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(hh), this.settleOpen(new Error(hh.text))
      }
      saveDone(hh) {
        const bh = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === bh || void 0 === bh || bh.resolve(hh)
      }
      saveFailed(hh) {
        this.rejectSave(new Error(hh ? xh.d.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(hh) {
        hh && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(xh.d.cropBusy.text)) : this.deps.notify(xh.d.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(hh) {
        const bh = this.pendingOpen;
        this.pendingOpen = null, null === hh ? null === bh || void 0 === bh || bh.resolve() : null === bh || void 0 === bh || bh.reject(hh)
      }
      rejectSave(hh) {
        const bh = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === bh || void 0 === bh || bh.reject(hh)
      }
      hold(hh) {
        const bh = 0 === this.holds.size;
        this.holds.set(hh, this.now()), bh && this.deps.setHoldDraws(!0)
      }
      release(hh) {
        this.holds.delete(hh) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  65947: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      MESH_TAIL_MS: () => ch,
      PLAY_START_TIMEOUT_MS: () => qh,
      startWasmReplayVideoExport: () => jh
    });
    var xh = Bh(2382),
      Vh = Bh(1804),
      kh = Bh(52),
      Oh = Bh(1326),
      vh = Bh.n(Oh),
      Zh = Bh(1924),
      Rh = Bh(1569),
      nh = Bh(87);
    const oh = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      Wh = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function Th(hh) {
      return "webm" === hh ? oh : Wh
    }

    function Hh(hh) {
      for (const bh of hh)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(bh)) return bh;
      return null
    }

    function th(hh) {
      return null !== Hh(Th(hh))
    }
    var fh = Bh(1546),
      Xh = Bh(1364);
    const Kh = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function mh() {
      return th("webm") ? "webm" : th("mp4") ? "mp4" : "webm"
    }

    function wh(hh) {
      let {
        cards: bh
      } = hh;
      return (0, Xh.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: bh.map((hh => (0, Xh.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, Xh.jsx)(fh.c, {
            level: 2,
            className: vh()("ReplayVideoExportOptionCard", {
              Selected: hh.selected,
              Disabled: hh.disabled
            }),
            "data-click-sound": hh.disabled ? void 0 : "on",
            onClick: () => {
              hh.disabled || hh.onSelect()
            },
            children: (0, Xh.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, Xh.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: hh.label
              }), (0, Xh.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: hh.description
              })]
            })
          }), hh.disabled && hh.disabledReason && (0, Xh.jsx)(fh.c, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: hh.disabledReason
          })]
        }, hh.id)))
      })
    }
    const lh = (0, kh.memo)((function(hh) {
      let {
        hasPlaybackMark: bh,
        canIncludeUi: Bh,
        includeUiDisabledReason: xh,
        selectionRef: Vh,
        closePopup: Oh
      } = hh;
      const vh = th("webm") || th("mp4"),
        [oh, Wh] = (0, kh.useState)(mh),
        [Th, Hh] = (0, kh.useState)(Bh),
        fh = vh && th(oh);
      if (!vh) {
        const hh = (0, nh.isMobile)() ? "screen recording" : "OBS";
        return (0, Xh.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, Xh.jsx)(Rh.e, {
            children: "Can't export video"
          }), (0, Xh.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${hh}.`
          }), (0, Xh.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, Xh.jsx)(Zh.R, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                Vh.options = null, Oh()
              },
              children: "Close"
            })
          })]
        })
      }
      const lh = bh ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        Ch = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !Th,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            Hh(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: Th,
          disabled: !Bh,
          disabledReason: xh,
          onSelect: () => {
            Hh(!0)
          }
        }],
        ih = Kh.map((hh => {
          const bh = th(hh.id);
          return {
            id: hh.id,
            label: hh.label,
            description: hh.description,
            selected: oh === hh.id,
            disabled: !bh,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              Wh(hh.id)
            }
          }
        }));
      return (0, Xh.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, Xh.jsx)(Rh.e, {
          children: "Export video?"
        }), (0, Xh.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: lh
        }), (0, Xh.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, Xh.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, Xh.jsx)(wh, {
            cards: Ch
          })]
        }), (0, Xh.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, Xh.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, Xh.jsx)(wh, {
            cards: ih
          })]
        }), (0, Xh.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, Xh.jsx)(Zh.l, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !fh,
            onClick: () => {
              Vh.options = {
                format: oh,
                includeUi: Bh && Th
              }, Oh()
            },
            children: "Export"
          }), (0, Xh.jsx)(Zh.R, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              Vh.options = null, Oh()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var Ch = Bh(39730),
      ih = Bh(10688),
      Yh = Bh(8465),
      Qh = Bh(7098),
      Lh = Bh(7094);
    let ph = null;

    function dh() {
      return function() {
        const hh = (0, Lh.e)();
        for (const {
            group: bh,
            dataAttr: Bh
          }
          of Qh.g)
          if (Bh && hh[bh]) return !0;
        return !1
      }() ? function() {
        var hh;
        return "function" === typeof(null === (hh = navigator.mediaDevices) || void 0 === hh ? void 0 : hh.getDisplayMedia)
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
    async function Ih(hh, bh, Bh) {
      return hh ? async function() {
        const hh = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const bh of hh.getAudioTracks()) bh.stop(), hh.removeTrack(bh);
        return hh
      }(): bh().captureStream(Math.max(1, Math.round(Bh)))
    }
    var Jh = Bh(44536);
    let Sh = !1;

    function ah(hh) {
      hh.holdInput(!1), (0, Jh.e)(!1)
    }
    async function Nh(hh) {
      var bh, Bh;
      if ((0, Jh.d)() || Sh) return;
      const kh = hh();
      if (!kh) return;
      if (!(0, Ch.f)()) return void Vh.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: ih.d.appCantSave.text,
        confirmText: "OK"
      });
      Sh = !0;
      let Oh = null;
      const vh = kh.playbackMarkInTick,
        {
          canIncludeUi: Zh,
          includeUiDisabledReason: Rh
        } = dh();
      try {
        Oh = await async function(hh) {
          let {
            hasPlaybackMark: bh,
            canIncludeUi: Bh,
            includeUiDisabledReason: xh
          } = hh;
          const kh = {
              options: null
            },
            Oh = Vh.NotificationProvider.showCustomPopup({
              body: hh => (0, Xh.jsx)(lh, {
                hasPlaybackMark: bh,
                canIncludeUi: Bh,
                includeUiDisabledReason: xh,
                selectionRef: kh,
                closePopup: hh
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await Oh.getResult() ? null : kh.options
        }({
          hasPlaybackMark: null !== vh,
          canIncludeUi: Zh,
          includeUiDisabledReason: Rh
        })
      } finally {
        Sh = !1
      }
      if (!Oh) return;
      const nh = null !== (bh = null === (Bh = kh.startFailure) || void 0 === Bh ? void 0 : Bh.call(kh)) && void 0 !== bh ? bh : null;
      if (null !== nh) return void Vh.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: nh
      });
      if (! function(hh) {
          return !(0, Jh.d)() && ((0, Jh.e)(!0), hh.holdInput(!0), !0)
        }(kh)) return;
      let oh = null;
      try {
        oh = await Ih(Oh.includeUi, (() => kh.canvas()), kh.UW)
      } catch (Lh) {
        return console.error("Failed to create video stream for export", Lh), ah(kh), void Vh.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Lh instanceof Error ? Lh.message : "Could not start capture."
        })
      }
      let Wh = null;
      const th = [];
      let fh = null,
        Kh = null;
      try {
        var mh, wh, Qh;
        Wh = kh.playbackSpeed(), kh.closeViewer(), kh.setPlaybackSpeed(1), kh.pause(), kh.seekToTick(null !== vh && void 0 !== vh ? vh : 0);
        const hh = await async function() {
          const hh = Yh.Howler.masterGain;
          if (!Yh.Howler.ctx || !hh) return null;
          await Yh.Howler.ctx.resume();
          const bh = Yh.Howler.ctx.createMediaStreamDestination();
          hh.connect(bh), ph = bh;
          const [Bh] = bh.stream.getAudioTracks();
          return null !== Bh && void 0 !== Bh ? Bh : null
        }();
        Kh = new MediaStream;
        for (const xh of oh.getVideoTracks()) Kh.addTrack(xh);
        hh && Kh.addTrack(hh);
        const bh = function(hh) {
          const bh = Hh(Th(hh));
          if (!bh) throw new Error(`No MediaRecorder mime type available for ${hh}`);
          return bh
        }(Oh.format);
        fh = new MediaRecorder(Kh, {
          mimeType: bh,
          videoBitsPerSecond: 8e6
        }), fh.ondataavailable = hh => {
          hh.data.size > 0 && th.push(hh.data)
        };
        const Bh = new Promise((hh => {
          fh.onstop = () => {
            hh()
          }
        }));
        await (null === (mh = kh.seekSettled) || void 0 === mh ? void 0 : mh.call(kh));
        const [Zh] = oh.getVideoTracks();
        fh.start(250), kh.play();
        const Rh = await
        function(hh, bh, Bh) {
          return new Promise((xh => {
            let Vh = !1;
            const kh = hh => {
                Vh || (Vh = !0, vh(), bh.removeEventListener("ended", Oh), xh(hh))
              },
              Oh = () => {
                kh("captureLost")
              },
              vh = hh.watchPlayback((() => {
                hh.isPlaying() || kh("completed")
              }));
            bh.addEventListener("ended", Oh), Bh.onerror = () => {
              kh("recorderError")
            }, "ended" !== bh.readyState ? hh.isPlaying() || kh("completed") : kh("captureLost")
          }))
        }(kh, Zh, fh);
        if (kh.pause(), "inactive" !== fh.state && fh.stop(), await Bh, "captureLost" === Rh) return void Vh.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === Rh) return void Vh.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const nh = null !== (wh = null === (Qh = kh.playbackFailure) || void 0 === Qh ? void 0 : Qh.call(kh)) && void 0 !== wh ? wh : null;
        if (null !== nh) return void Vh.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${nh} Nothing was saved.`
        });
        const Xh = new Blob(th, {
          type: bh
        });
        Xh.size > 0 ? (0, xh.e)(Xh, function(hh, bh) {
          const Bh = function(hh) {
            return "mp4" === hh ? "mp4" : "webm"
          }(bh);
          if (hh) return `${hh.replace(/\.bloxdreplay$/i,"")}.${Bh}`;
          return `bloxd-replay-${Date.now()}.${Bh}`
        }(kh.fileName(), Oh.format)) : Vh.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (Lh) {
        console.error("Replay video export failed", Lh), Vh.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Lh instanceof Error ? Lh.message : "Something went wrong while exporting."
        })
      } finally {
        if (fh && "inactive" !== fh.state) try {
          fh.stop()
        } catch (Lh) {
          console.error("Failed to stop MediaRecorder", Lh)
        }! function() {
          const hh = Yh.Howler.masterGain;
          if (ph && hh) {
            try {
              hh.disconnect(ph)
            } catch (Lh) {
              console.error("Failed to disconnect Howler export tee", Lh)
            }
            ph = null
          } else ph = null
        }();
        for (const hh of oh.getTracks()) hh.stop();
        if (Kh)
          for (const hh of Kh.getTracks()) hh.stop();
        null !== Wh && kh.setPlaybackSpeed(Wh), kh.pause(), ah(kh), kh.reopenViewer()
      }
    }
    var gh = Bh(65954),
      Fh = Bh(8389),
      sh = Bh(4848);
    const qh = gh.HOLD_TIMEOUT_MS + 5e3,
      zh = 50,
      ch = 200;

    function Dh(hh) {
      var bh;
      return (null === (bh = hh.view) || void 0 === bh ? void 0 : bh.state) === Fh.yd.Cropping || hh.held.includes("crop")
    }

    function jh(hh) {
      return Nh((() => function(hh) {
        var bh, Bh, xh, Vh, kh, Oh;
        const vh = hh.viewer(),
          Zh = null !== (bh = null === vh || void 0 === vh ? void 0 : vh.view) && void 0 !== bh ? bh : null,
          Rh = hh.canvas();
        if (!vh || !Zh || Zh.state === Fh.yd.None || 0 === Zh.totalTicks || !Rh || Dh(vh)) return null;
        const nh = null !== (Bh = hh.now) && void 0 !== Bh ? Bh : () => performance.now(),
          oh = vh.id,
          Wh = () => {
            const bh = hh.viewer();
            return bh === vh && bh.id === oh && bh.isOpen ? bh : null
          },
          Th = Math.min(null !== (xh = null === (Vh = Zh.mark) || void 0 === Vh ? void 0 : Vh.outTick) && void 0 !== xh ? xh : 1 / 0, Zh.totalTicks - 1);
        let Hh = null,
          th = !1;
        const fh = () => {
          var hh, bh;
          return (null === (hh = Wh()) || void 0 === hh || null === (bh = hh.view) || void 0 === bh ? void 0 : bh.state) === Fh.yd.Playing
        };
        return {
          UW: Fh.Id,
          playbackMarkInTick: null !== (kh = null === (Oh = Zh.mark) || void 0 === Oh ? void 0 : Oh.inTick) && void 0 !== kh ? kh : null,
          startFailure: () => {
            const hh = Wh();
            return null === hh ? "Another replay opened. Export it again from there." : Dh(hh) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var hh, bh;
            return null !== (hh = null === (bh = Wh()) || void 0 === bh ? void 0 : bh.fileName) && void 0 !== hh ? hh : null
          },
          playbackSpeed: () => {
            var hh, bh, Bh;
            return null !== (hh = null === (bh = Wh()) || void 0 === bh || null === (Bh = bh.view) || void 0 === Bh ? void 0 : Bh.speed) && void 0 !== hh ? hh : 1
          },
          setPlaybackSpeed: hh => {
            var bh;
            null === (bh = Wh()) || void 0 === bh || bh.setSpeed(hh)
          },
          play: () => {
            var hh;
            th = !1, Hh = nh(), null === (hh = Wh()) || void 0 === hh || hh.play()
          },
          pause: () => {
            var hh;
            null === (hh = Wh()) || void 0 === hh || hh.pause()
          },
          seekToTick: hh => {
            var bh;
            null === (bh = Wh()) || void 0 === bh || bh.seek(hh, !0)
          },
          seekSettled: () => new Promise((hh => {
            const bh = setInterval((() => {
              const Bh = Wh();
              null === Bh ? (clearInterval(bh), hh()) : Bh.held.includes("seek") || (clearInterval(bh), setTimeout(hh, ch))
            }), zh)
          })),
          isPlaying: () => {
            var hh, bh, Bh;
            return null !== Hh && null !== Wh() && (!!fh() || !th && (null !== (hh = null === (bh = Wh()) || void 0 === bh || null === (Bh = bh.view) || void 0 === Bh ? void 0 : Bh.pW) && void 0 !== hh ? hh : 0) < Th && nh() - Hh < qh)
          },
          watchPlayback: bh => {
            const Bh = hh.watchViewer((() => {
                th ||= null !== Hh && fh(), bh()
              })),
              xh = setTimeout(bh, qh + 1);
            return () => {
              clearTimeout(xh), Bh()
            }
          },
          playbackFailure: () => {
            var hh, bh;
            const Bh = Wh();
            return null === Bh ? "The replay closed before the video finished." : (null !== (hh = null === (bh = Bh.view) || void 0 === bh ? void 0 : bh.pW) && void 0 !== hh ? hh : 0) >= Th ? null : th ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => Rh,
          closeViewer: () => {
            hh.requestViewer("close")
          },
          reopenViewer: () => {
            hh.requestViewer("open")
          },
          holdInput: sh.e
        }
      }(hh)))
    }
  },
  10690: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => nh,
      g: () => Oh,
      j: () => Vh,
      k: () => Wh
    });
    const xh = {
      reason: "matchNotKept"
    };

    function Vh(hh) {
      return "object" === typeof hh && null !== hh && hh.reason === xh.reason
    }
    const kh = "replays/m/",
      Oh = 7776e6,
      vh = "A-Za-z0-9_",
      Zh = new RegExp(`^${kh.replace(/\//g,"\\/")}\\d{8}\\/[${vh}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Rh(hh) {
      return "string" === typeof hh && Zh.test(hh)
    }
    const nh = /^[0-9A-Za-z_-]{1,24}$/;
    const oh = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Zh.source})|(${oh.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function Wh(hh) {
      return Rh(hh) || function(hh) {
        return "string" === typeof hh && oh.test(hh)
      }(hh)
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);