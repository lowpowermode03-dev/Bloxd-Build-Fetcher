export const id = 94;
export const ids = [86, 94, 134];
export const modules = {
  39845: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow,
      h: () => vw,
      k: () => Ww,
      m: () => Sw,
      p: () => Ow
    });
    var sw = xw(106),
      Kw = xw(2582);
    const ow = ".bloxdreplay",
      vw = "application/octet-stream";

    function Ow() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${ow}`
    }

    function Ww() {
      return !(0, sw.isMobileApp)()
    }

    function Sw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ow();
      return (0, Kw.e)(new Blob([ww], {
        type: vw
      }), dw), dw
    }
  },
  43162: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Hw,
      f: () => bw
    });
    var sw = xw(476),
      Kw = xw(30),
      ow = xw(10795);
    const vw = "replayFileKeptForReload",
      Ow = "replayFileKeptForReloadAt",
      Ww = "replayFileKeptForReloadTab",
      Sw = 3e5,
      Cw = 5e3;
    async function Hw(ww, dw) {
      const xw = Date.now(),
        ow = {
          at: xw,
          bytes: ww,
          source: dw
        },
        Sw = await Promise.race([(async () => await Kw.h.setItem(Ow, xw) && Kw.h.setItem(vw, ow))(), (0, sw.O)(Cw).then((() => !1))]);
      Sw || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Hw = {
        at: xw,
        Vb: Sw
      };
      Kw.n.setItem(Ww, Hw)
    }
    async function bw() {
      var ww;
      const dw = Kw.n.getItem(Ww);
      null !== dw && Kw.n.removeItem(Ww);
      const xw = Date.now(),
        sw = await Kw.h.getItem(Ow),
        Cw = null !== dw && xw - dw.at <= Sw,
        Hw = null !== dw && sw === dw.at;
      let bw = null;
      if (null !== sw && (Hw || ("number" !== typeof sw || xw - sw > Sw)) && (bw = Cw && Hw && dw.Vb ? await Kw.h.getItem(vw) : null, await Promise.all([Kw.h.removeItem(Ow), Kw.h.removeItem(vw)])), !Cw) return null;
      if ((null === (ww = bw) || void 0 === ww ? void 0 : ww.at) !== dw.at) throw new Error(ow.c.replayNotKept.text);
      return {
        bytes: bw.bytes,
        source: bw.source
      }
    }
  },
  43159: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => sw,
      g: () => ow,
      j: () => Kw
    });
    const sw = [9];

    function Kw(ww) {
      return sw.includes(ww)
    }

    function ow(ww) {
      return null !== ww && ww >= 3 && ww < sw[0]
    }
  },
  10795: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      d: () => Sw,
      e: () => Cw,
      g: () => Ww
    });
    var sw = xw(17);
    const Kw = 1500,
      ow = 1e3,
      vw = {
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
      Ow = new Set(Object.values(vw).filter((ww => "Error" === ww.type)).map((ww => ww.text)));

    function Ww(ww) {
      return ww instanceof Error && Ow.has(ww.message) ? ww.message : void 0
    }

    function Sw(ww) {
      sw.m.Mb("hideBottomMessage", ww.text)
    }

    function Cw(ww) {
      var dw;
      const xw = null !== (dw = ww.timeoutMs) && void 0 !== dw ? dw : "Error" === ww.type ? Kw : ow;
      sw.m.Mb("showBottomMessage", {
        message: ww.text,
        timeoutLength: xw,
        type: ww.type
      })
    }
  },
  10818: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ww,
      d: () => Ow
    });
    var sw = xw(10802);
    const Kw = (new TextEncoder).encode("BLXFOLLO"),
      ow = "w",
      vw = "m";

    function Ow(ww, dw) {
      if (null === dw || !sw.b.test(dw.Rs)) return ww;
      const xw = (new TextEncoder).encode(`${dw.whole?ow:vw}${dw.Rs}`),
        Ow = new Uint8Array(ww.length + xw.length + 1 + Kw.length);
      return Ow.set(ww), Ow.set(xw, ww.length), Ow[ww.length + xw.length] = xw.length, Ow.set(Kw, ww.length + xw.length + 1), Ow
    }

    function Ww(ww, dw) {
      var xw;
      const Ow = null !== (xw = dw.followEntityId) && void 0 !== xw ? xw : null;
      return null !== Ow ? {
        Rs: Ow,
        whole: !0 === dw.fromStart
      } : void 0 === dw.matchKey ? function(ww) {
        const dw = ww.length - Kw.length - 1,
          xw = Kw.every(((xw, sw) => ww[dw + 1 + sw] === xw));
        if (dw < 0 || !xw || ww[dw] > dw) return null;
        const Ow = (new TextDecoder).decode(ww.subarray(dw - ww[dw], dw)),
          Ww = Ow.slice(1);
        return Ow[0] !== ow && Ow[0] !== vw || !sw.b.test(Ww) ? null : {
          Rs: Ww,
          whole: Ow[0] === ow
        }
      }(ww) : null
    }
  },
  8592: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      Howl: () => Kw.Howl,
      Howler: () => Kw.Howler,
      howlerOutput: () => Ww,
      howlerResumed: () => yw,
      musicOutput: () => Iw,
      readyAudioContext: () => fw,
      resumeHowler: () => Pw,
      whenAudioOutput: () => tw
    });
    var sw, Kw = xw(8597),
      ow = xw(1195),
      vw = xw(7824);
    const Ow = Kw.Howler,
      Ww = Ow;

    function Sw() {
      var ww, dw;
      if (Ow.ctx || !Ow.usingWebAudio || "undefined" === typeof AudioContext || !(0, vw.m)()) return;
      const xw = navigator.audioSession;
      let sw;
      "auto" === (null === xw || void 0 === xw ? void 0 : xw.type) && (xw.type = "ambient");
      try {
        sw = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Kw = sw.createGain();
      Kw.gain.setValueAtTime(Ow._muted ? 0 : null !== (ww = Ow._volume) && void 0 !== ww ? ww : 1, sw.currentTime), Kw.connect(sw.destination), Ow.ctx = sw, Ow.masterGain = Kw, null === (dw = Ow._setup) || void 0 === dw || dw.call(Ow)
    }
    Ow._mobileUnloaded = !0;
    const Cw = Ow.volume.bind(Kw.Howler);
    Ow.volume = function() {
      return Sw(), Cw(...arguments)
    };
    const Hw = Ow.mute.bind(Kw.Howler);
    Ow.mute = ww => (Sw(), Hw(ww));
    const bw = Kw.Howl.prototype,
      mw = bw.init;
    bw.init = function(ww) {
      return Sw(), mw.call(this, ww)
    };
    let Dw = [];
    const Yw = Ow._setup;

    function tw(ww) {
      Ow.ctx && Ow.masterGain ? ww() : Dw.push(ww)
    }

    function Mw() {
      for (; Ow._html5AudioPool.length < Ow.html5PoolSize;) {
        const ww = new Audio;
        ww._unlocked = !0, Ow._releaseHtml5Audio(ww)
      }
      for (const dw of Ow._howls)
        if (!dw._webAudio)
          for (const xw of dw._getSoundIds()) {
            var ww;
            const sw = null === (ww = dw._soundById(xw)) || void 0 === ww ? void 0 : ww._node;
            sw && !sw._unlocked && (sw._unlocked = !0, sw.load())
          }
    }
    Ow._setup = function() {
      if (null === Yw || void 0 === Yw || Yw.call(this), Ow.ctx && Ow.masterGain && Dw.length > 0) {
        const dw = Dw;
        Dw = [];
        for (const xw of dw) try {
          xw()
        } catch (ww) {
          console.error("Audio output waiter failed", ww)
        }
      }
    }, (0, vw.m)() && (Ow._unlockAudio = () => {
      const ww = Ow.ctx;
      if (Ow._audioUnlocked || !ww) return;
      Ow.autoUnlock = !1;
      const dw = ww.createBuffer(1, 1, 22050);
      Ow._scratchBuffer = dw;
      const xw = new AbortController;
      let sw = "afterPaint";
      const Kw = () => {
          var sw;
          if (Ow._audioUnlocked) return;
          null === (sw = Ow._autoResume) || void 0 === sw || sw.call(Ow);
          const Kw = ww.createBufferSource();
          Kw.buffer = dw, Kw.connect(ww.destination), Kw.start(0), ww.resume().catch((() => {})), Kw.onended = () => {
            Kw.disconnect(0), Ow._audioUnlocked = !0, xw.abort();
            for (const ww of Ow._howls) ww._emit("unlock")
          }
        },
        Ww = () => {
          Mw(), Kw()
        },
        Sw = dw => {
          if (Mw(), "inTap" === sw) {
            if ("running" === ww.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Kw()
          } else "afterPaint" === sw && (sw = "queued", (0, ow.d)(dw.timeStamp, (() => {
            sw = "inTap", Kw()
          })))
        };
      for (const ow of ["touchstart", "touchend"]) document.addEventListener(ow, Ww, {
        capture: !0,
        signal: xw.signal
      });
      for (const ow of vw.c) document.addEventListener(ow, Sw, {
        capture: !0,
        signal: xw.signal
      })
    });
    let nw = 0;
    const Vw = null === (sw = Ow._autoSuspend) || void 0 === sw ? void 0 : sw.bind(Kw.Howler);

    function Iw() {
      fw();
      const {
        ctx: ww,
        masterGain: dw
      } = Ow;
      return ww && dw ? {
        ctx: ww,
        destination: dw,
        holdAwake: ww => {
          var dw, xw;
          (nw += ww ? 1 : -1, ww) ? null === (dw = Ow._autoResume) || void 0 === dw || dw.call(Ow): null === (xw = Ow._autoSuspend) || void 0 === xw || xw.call(Ow)
        },
        sleep: () => {
          var dw;
          if (nw > 0 || "suspending" === Ow.state || "running" !== ww.state) return;
          Nw(), null === (dw = Ow._autoSuspend) || void 0 === dw || dw.call(Ow);
          const xw = Ow._suspendTimer;
          if (null === xw || void 0 === xw) return;
          clearTimeout(xw), Ow._suspendTimer = null, Ow.state = "suspending";
          const sw = () => {
            var ww, dw;
            (Ow.state = "suspended", Ow._resumeAfterSuspend) && (delete Ow._resumeAfterSuspend, null === (ww = Ow._autoResume) || void 0 === ww || ww.call(Ow), null === (dw = Ow._autoSuspend) || void 0 === dw || dw.call(Ow))
          };
          ww.suspend().then(sw, sw)
        },
        wake: Pw
      } : null
    }

    function Nw() {
      Ow._suspendTimer && (clearTimeout(Ow._suspendTimer), Ow._suspendTimer = null)
    }

    function Pw() {
      const ww = Ow.ctx;
      if (ww && "running" !== ww.state) {
        if ("suspending" === Ow.state) return Ow._resumeAfterSuspend = !0, void ww.resume().catch((() => {}));
        Nw(), ww.resume().then(Ew, (() => {}))
      }
    }

    function yw() {
      "suspending" !== Ow.state ? Ew() : Ow._resumeAfterSuspend = !0
    }

    function Ew() {
      var ww;
      Ow.state = "running";
      for (const dw of Ow._howls) dw._emit("resume");
      null === (ww = Ow._autoSuspend) || void 0 === ww || ww.call(Ow)
    }

    function fw() {
      var ww;
      (Ow.volume(), Ow.ctx && Ow.autoUnlock) && (null === (ww = Ow._unlockAudio) || void 0 === ww || ww.call(Ow))
    }
    Vw && (Ow._autoSuspend = () => nw > 0 ? Kw.Howler : Vw()), Promise.all([xw.e(265), xw.e(264)]).then((() => xw(14099))).catch((ww => {
      console.error("Button click sound failed to load", ww)
    }))
  },
  54733: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw,
      g: () => Kw
    });
    const sw = ["recording", "freecam", "keyframe"];

    function Kw() {
      const ww = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ww[1]) << 32n | BigInt(ww[0])
    }
  },
  65550: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      HOLD_TIMEOUT_MS: () => Hw,
      ReplayViewer: () => mw
    });
    var sw = xw(10795),
      Kw = xw(43162),
      ow = xw(10818),
      vw = xw(43159),
      Ow = xw(7206),
      Ww = xw(8524),
      Sw = xw(54733);
    class Cw {
      constructor() {
        this.asOpened = null, this.now = null, this.mark = null
      }
      get current() {
        return this.now
      }
      opening(ww) {
        this.asOpened = ww, this.now = null
      }
      opened(ww) {
        this.now = this.asOpened && {
          Rs: this.asOpened.Rs,
          whole: null === ww
        }, this.mark = ww
      }
      throughout() {
        return null === this.asOpened ? null : (this.now = {
          Rs: this.asOpened.Rs,
          whole: !0
        }, this.asOpened.Rs)
      }
      markSet(ww) {
        var dw, xw;
        (null === ww || void 0 === ww ? void 0 : ww.inTick) === (null === (dw = this.mark) || void 0 === dw ? void 0 : dw.inTick) && (null === ww || void 0 === ww ? void 0 : ww.outTick) === (null === (xw = this.mark) || void 0 === xw ? void 0 : xw.outTick) || this.dropOverMark()
      }
      cropped() {
        this.dropOverMark()
      }
      dropOverMark() {
        var ww;
        !1 === (null === (ww = this.now) || void 0 === ww ? void 0 : ww.whole) && (this.now = null)
      }
    }
    const Hw = 1e4,
      bw = new Set(["KD"]);
    class mw {
      constructor(ww) {
        var dw;
        this.deps = ww, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.following = new Cw, this.followThroughoutOnOpen = !1, this.lastView = null, this.now = void 0, this.now = null !== (dw = ww.now) && void 0 !== dw ? dw : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Ww.Hd.None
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
        return this.cropping ? sw.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ww, dw) {
        var xw, vw, Ow, Sw;
        const {
          client: Cw
        } = this.deps;
        if (!this.playback) {
          if (!Cw.setPlayback(!0)) throw new Error(sw.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const Hw = this.epoch,
          bw = (0, ow.c)(ww, dw);
        let mw;
        try {
          var Dw;
          mw = await Cw.open(ww, (() => (0, Kw.d)(ww, dw)), null !== (Dw = null === bw || void 0 === bw ? void 0 : bw.Rs) && void 0 !== Dw ? Dw : null)
        } finally {
          this.loadingOpens--
        }
        if (Hw !== this.epoch && "reloading" !== mw) throw new Error(sw.c.coreStopped.text);
        if ("opening" !== mw) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ww = function(ww) {
            switch (ww) {
              case "reloading":
                return null;
              case "stopped":
              case Ww.ud.ModuleTrap:
                return sw.c.coreStopped;
              case Ww.ud.ModuleLoad:
                return sw.c.viewerLoadFailed;
              case Ww.ud.TooLarge:
                return sw.c.cantOpen
            }
          }(mw);
          if (null === ww) return;
          throw new Error(ww.text)
        }
        return this.rejectSave(new Error(sw.c.saveClosed.text)), this.fileName = null !== (xw = null !== (vw = dw.fileName) && void 0 !== vw ? vw : null === (Ow = dw.fileHandle) || void 0 === Ow ? void 0 : Ow.name) && void 0 !== xw ? xw : null, this.fileHandle = null !== (Sw = dw.fileHandle) && void 0 !== Sw ? Sw : null, this.following.opening(bw), this.followThroughoutOnOpen = !0 === (null === bw || void 0 === bw ? void 0 : bw.whole) && !0 !== dw.fromStart, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ww, dw) => {
          this.pendingOpen = {
            resolve: ww,
            reject: dw
          }
        }))
      }
      play() {
        this.holds.has("KD") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("KD")
      }
      seek(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xw = this.lastView;
        null !== xw && (dw || ww < xw.rb) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ww, dw)
      }
      setSpeed(ww) {
        this.deps.client.setSpeed(ww)
      }
      setCameraMode(ww) {
        this.deps.client.setCameraMode(ww)
      }
      cycleCameraMode() {
        const ww = this.lastView;
        null !== ww && ww.state !== Ww.Hd.None && this.setCameraMode(Sw.c[(Sw.c.indexOf(ww.cameraMode) + 1) % Sw.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ww) {
        this.edited(this.deps.client.setKeyframe(ww))
      }
      moveKeyframe(ww, dw) {
        this.edited(this.deps.client.moveKeyframe(ww, dw))
      }
      deleteKeyframes(ww, dw) {
        this.edited(this.deps.client.deleteKeyframes(ww, dw))
      }
      setMark(ww) {
        let {
          edit: dw = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const xw = this.deps.client.setMark(ww);
        xw && !this.cropping && this.following.markSet(ww), dw && this.edited(xw)
      }
      playFromStart() {
        this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.seek(0, !0)
      }
      followThroughout() {
        const ww = this.following.throughout();
        null !== ww && this.deps.client.follow(ww)
      }
      crop(ww, dw) {
        return !(dw <= ww) && (null !== this.pendingSave ? (this.deps.notify(sw.c.saveBusy), !1) : !!this.deps.client.crop(ww, dw) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(sw.c.saveBusy.text)) : new Promise(((ww, dw) => {
          let xw = null;
          const sw = {
            resolve: dw => {
              ww((0, ow.d)(dw, xw))
            },
            reject: dw
          };
          this.pendingSave = sw, this.editsAtSave = this.edits, this.deps.client.save((0, Sw.g)()).then((ww => {
            this.pendingSave === sw && (xw = this.following.current, this.saveStarted(ww))
          }), (ww => {
            this.pendingSave === sw && this.rejectSave(ww instanceof Error ? ww : new Error(String(ww)))
          }))
        }))
      }
      saveStarted(ww) {
        switch (ww) {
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
      markSaved(ww, dw) {
        var xw, sw;
        this.fileHandle = ww, this.fileName = null !== (xw = null !== (sw = null === ww || void 0 === ww ? void 0 : ww.name) && void 0 !== sw ? sw : dw) && void 0 !== xw ? xw : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(sw.c.coreStopped.text)), this.rejectSave(new Error(sw.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ww, dw, xw;
        const sw = this.deps.client.view(),
          Kw = sw !== this.lastView;
        this.lastView = sw, this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.opening && null !== sw && sw.state !== Ww.Hd.None && sw.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.followOpened(sw), this.settleOpen(null), (0, Ow.d)()), this.cropAsked ? (this.cropAsked = !1, null !== sw && sw.state === Ww.Hd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== sw && sw.state !== Ww.Hd.Cropping && (this.cropRunning = !1, this.cropped()), this.settleFrames > 0 && this.settleFrames--;
        const ow = 0 === this.settleFrames && 0 === (null !== (ww = null === (dw = (xw = this.deps).meshPending) || void 0 === dw ? void 0 : dw.call(xw)) && void 0 !== ww ? ww : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && ow && this.release("opening"), this.holds.has("seek") && ow && this.release("seek"), this.holds.has("crop") && !this.cropRunning && ow && this.release("crop");
        const vw = this.now();
        for (const [Ow, Ww] of this.holds) !bw.has(Ow) && vw - Ww >= Hw && this.release(Ow);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Kw && this.deps.onChange()
      }
      followOpened(ww) {
        let {
          mark: dw,
          rb: xw
        } = ww;
        this.following.opened(dw), null !== dw && this.followThroughoutOnOpen && (this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.setMark(dw, {
          edit: !1
        }), (xw < dw.inTick || xw > dw.outTick) && this.seek(xw, !0))
      }
      cropped() {
        (0, Ow.d)(), this.following.cropped(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ww) {
        switch (ww.reason) {
          case Ww.ud.TooLarge:
            break;
          case Ww.ud.Open:
          case Ww.ud.NothingStaged: {
            this.opening = !1, this.release("opening");
            const dw = (0, vw.g)(ww.version) ? sw.c.replayTooOld : sw.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(dw), this.settleOpen(new Error(dw.text));
            break
          }
          case Ww.ud.Crop:
            if (ww.code === Ww.td.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(sw.c.cropFailed);
            break;
          case Ww.ud.ModuleTrap:
          case Ww.ud.ModuleLoad:
          case Ww.ud.Port:
            this.moduleEnded(ww.reason === Ww.ud.ModuleTrap ? sw.c.coreStopped : sw.c.cantOpen);
            break;
          case Ww.ud.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${ww.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(ww) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(ww), this.settleOpen(new Error(ww.text))
      }
      saveDone(ww) {
        const dw = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === dw || void 0 === dw || dw.resolve(ww)
      }
      saveFailed(ww) {
        this.rejectSave(new Error(ww ? sw.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ww) {
        ww && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(sw.c.cropBusy.text)) : this.deps.notify(sw.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ww) {
        const dw = this.pendingOpen;
        this.pendingOpen = null, null === ww ? null === dw || void 0 === dw || dw.resolve() : null === dw || void 0 === dw || dw.reject(ww)
      }
      rejectSave(ww) {
        const dw = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === dw || void 0 === dw || dw.reject(ww)
      }
      hold(ww) {
        const dw = 0 === this.holds.size;
        this.holds.set(ww, this.now()), dw && this.deps.setHoldDraws(!0)
      }
      release(ww) {
        this.holds.delete(ww) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  65548: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      MESH_TAIL_MS: () => kw,
      PLAY_START_TIMEOUT_MS: () => rw,
      startWasmReplayVideoExport: () => Rw
    });
    var sw = xw(2582),
      Kw = xw(1897),
      ow = xw(66),
      vw = xw(1412),
      Ow = xw.n(vw),
      Ww = xw(2053),
      Sw = xw(1685),
      Cw = xw(106);
    const Hw = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      bw = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function mw(ww) {
      return "webm" === ww ? Hw : bw
    }

    function Dw(ww) {
      for (const dw of ww)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(dw)) return dw;
      return null
    }

    function Yw(ww) {
      return null !== Dw(mw(ww))
    }
    var tw = xw(1649),
      Mw = xw(1446);
    const nw = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function Vw() {
      return Yw("webm") ? "webm" : Yw("mp4") ? "mp4" : "webm"
    }

    function Iw(ww) {
      let {
        cards: dw
      } = ww;
      return (0, Mw.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: dw.map((ww => (0, Mw.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, Mw.jsx)(tw.e, {
            level: 2,
            className: Ow()("ReplayVideoExportOptionCard", {
              Selected: ww.selected,
              Disabled: ww.disabled
            }),
            "data-click-sound": ww.disabled ? void 0 : "on",
            onClick: () => {
              ww.disabled || ww.onSelect()
            },
            children: (0, Mw.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, Mw.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: ww.label
              }), (0, Mw.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: ww.description
              })]
            })
          }), ww.disabled && ww.disabledReason && (0, Mw.jsx)(tw.e, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: ww.disabledReason
          })]
        }, ww.id)))
      })
    }
    const Nw = (0, ow.memo)((function(ww) {
      let {
        hasPlaybackMark: dw,
        canIncludeUi: xw,
        includeUiDisabledReason: sw,
        selectionRef: Kw,
        closePopup: vw
      } = ww;
      const Ow = Yw("webm") || Yw("mp4"),
        [Hw, bw] = (0, ow.useState)(Vw),
        [mw, Dw] = (0, ow.useState)(xw),
        tw = Ow && Yw(Hw);
      if (!Ow) {
        const ww = (0, Cw.isMobile)() ? "screen recording" : "OBS";
        return (0, Mw.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, Mw.jsx)(Sw.d, {
            children: "Can't export video"
          }), (0, Mw.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${ww}.`
          }), (0, Mw.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, Mw.jsx)(Ww.P, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                Kw.options = null, vw()
              },
              children: "Close"
            })
          })]
        })
      }
      const Nw = dw ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        Pw = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !mw,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            Dw(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: mw,
          disabled: !xw,
          disabledReason: sw,
          onSelect: () => {
            Dw(!0)
          }
        }],
        yw = nw.map((ww => {
          const dw = Yw(ww.id);
          return {
            id: ww.id,
            label: ww.label,
            description: ww.description,
            selected: Hw === ww.id,
            disabled: !dw,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              bw(ww.id)
            }
          }
        }));
      return (0, Mw.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, Mw.jsx)(Sw.d, {
          children: "Export video?"
        }), (0, Mw.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: Nw
        }), (0, Mw.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, Mw.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, Mw.jsx)(Iw, {
            cards: Pw
          })]
        }), (0, Mw.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, Mw.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, Mw.jsx)(Iw, {
            cards: yw
          })]
        }), (0, Mw.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, Mw.jsx)(Ww.m, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !tw,
            onClick: () => {
              Kw.options = {
                format: Hw,
                includeUi: xw && mw
              }, vw()
            },
            children: "Export"
          }), (0, Mw.jsx)(Ww.P, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              Kw.options = null, vw()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var Pw = xw(39845),
      yw = xw(10795),
      Ew = xw(8592),
      fw = xw(7210),
      Jw = xw(7206);
    let pw = null;

    function Tw() {
      return function() {
        const ww = (0, Jw.c)();
        for (const {
            group: dw,
            dataAttr: xw
          }
          of fw.g)
          if (xw && ww[dw]) return !0;
        return !1
      }() ? function() {
        var ww;
        return "function" === typeof(null === (ww = navigator.mediaDevices) || void 0 === ww ? void 0 : ww.getDisplayMedia)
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
    async function Uw(ww, dw, xw) {
      return ww ? async function() {
        const ww = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const dw of ww.getAudioTracks()) dw.stop(), ww.removeTrack(dw);
        return ww
      }(): dw().captureStream(Math.max(1, Math.round(xw)))
    }
    var iw = xw(44600);
    let aw = !1;

    function Aw(ww) {
      ww.holdInput(!1), (0, iw.g)(!1)
    }
    async function jw(ww) {
      var dw, xw;
      if ((0, iw.d)() || aw) return;
      const ow = ww();
      if (!ow) return;
      if (!(0, Pw.k)()) return void Kw.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: yw.c.appCantSave.text,
        confirmText: "OK"
      });
      aw = !0;
      let vw = null;
      const Ow = ow.playbackMarkInTick,
        {
          canIncludeUi: Ww,
          includeUiDisabledReason: Sw
        } = Tw();
      try {
        vw = await async function(ww) {
          let {
            hasPlaybackMark: dw,
            canIncludeUi: xw,
            includeUiDisabledReason: sw
          } = ww;
          const ow = {
              options: null
            },
            vw = Kw.NotificationProvider.showCustomPopup({
              body: ww => (0, Mw.jsx)(Nw, {
                hasPlaybackMark: dw,
                canIncludeUi: xw,
                includeUiDisabledReason: sw,
                selectionRef: ow,
                closePopup: ww
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await vw.getResult() ? null : ow.options
        }({
          hasPlaybackMark: null !== Ow,
          canIncludeUi: Ww,
          includeUiDisabledReason: Sw
        })
      } finally {
        aw = !1
      }
      if (!vw) return;
      const Cw = null !== (dw = null === (xw = ow.startFailure) || void 0 === xw ? void 0 : xw.call(ow)) && void 0 !== dw ? dw : null;
      if (null !== Cw) return void Kw.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Cw
      });
      if (! function(ww) {
          return !(0, iw.d)() && ((0, iw.g)(!0), ww.holdInput(!0), !0)
        }(ow)) return;
      let Hw = null;
      try {
        Hw = await Uw(vw.includeUi, (() => ow.canvas()), ow.gb)
      } catch (Jw) {
        return console.error("Failed to create video stream for export", Jw), Aw(ow), void Kw.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Jw instanceof Error ? Jw.message : "Could not start capture."
        })
      }
      let bw = null;
      const Yw = [];
      let tw = null,
        nw = null;
      try {
        var Vw, Iw, fw;
        bw = ow.playbackSpeed(), ow.closeViewer(), ow.setPlaybackSpeed(1), ow.pause(), ow.seekToTick(null !== Ow && void 0 !== Ow ? Ow : 0);
        const ww = await async function() {
          const ww = Ew.Howler.masterGain;
          if (!Ew.Howler.ctx || !ww) return null;
          await Ew.Howler.ctx.resume();
          const dw = Ew.Howler.ctx.createMediaStreamDestination();
          ww.connect(dw), pw = dw;
          const [xw] = dw.stream.getAudioTracks();
          return null !== xw && void 0 !== xw ? xw : null
        }();
        nw = new MediaStream;
        for (const sw of Hw.getVideoTracks()) nw.addTrack(sw);
        ww && nw.addTrack(ww);
        const dw = function(ww) {
          const dw = Dw(mw(ww));
          if (!dw) throw new Error(`No MediaRecorder mime type available for ${ww}`);
          return dw
        }(vw.format);
        tw = new MediaRecorder(nw, {
          mimeType: dw,
          videoBitsPerSecond: 8e6
        }), tw.ondataavailable = ww => {
          ww.data.size > 0 && Yw.push(ww.data)
        };
        const xw = new Promise((ww => {
          tw.onstop = () => {
            ww()
          }
        }));
        await (null === (Vw = ow.seekSettled) || void 0 === Vw ? void 0 : Vw.call(ow));
        const [Ww] = Hw.getVideoTracks();
        tw.start(250), ow.play();
        const Sw = await
        function(ww, dw, xw) {
          return new Promise((sw => {
            let Kw = !1;
            const ow = ww => {
                Kw || (Kw = !0, Ow(), dw.removeEventListener("ended", vw), sw(ww))
              },
              vw = () => {
                ow("captureLost")
              },
              Ow = ww.watchPlayback((() => {
                ww.isPlaying() || ow("completed")
              }));
            dw.addEventListener("ended", vw), xw.onerror = () => {
              ow("recorderError")
            }, "ended" !== dw.readyState ? ww.isPlaying() || ow("completed") : ow("captureLost")
          }))
        }(ow, Ww, tw);
        if (ow.pause(), "inactive" !== tw.state && tw.stop(), await xw, "captureLost" === Sw) return void Kw.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === Sw) return void Kw.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const Cw = null !== (Iw = null === (fw = ow.playbackFailure) || void 0 === fw ? void 0 : fw.call(ow)) && void 0 !== Iw ? Iw : null;
        if (null !== Cw) return void Kw.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${Cw} Nothing was saved.`
        });
        const Mw = new Blob(Yw, {
          type: dw
        });
        Mw.size > 0 ? (0, sw.e)(Mw, function(ww, dw) {
          const xw = function(ww) {
            return "mp4" === ww ? "mp4" : "webm"
          }(dw);
          if (ww) return `${ww.replace(/\.bloxdreplay$/i,"")}.${xw}`;
          return `bloxd-replay-${Date.now()}.${xw}`
        }(ow.fileName(), vw.format)) : Kw.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (Jw) {
        console.error("Replay video export failed", Jw), Kw.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Jw instanceof Error ? Jw.message : "Something went wrong while exporting."
        })
      } finally {
        if (tw && "inactive" !== tw.state) try {
          tw.stop()
        } catch (Jw) {
          console.error("Failed to stop MediaRecorder", Jw)
        }! function() {
          const ww = Ew.Howler.masterGain;
          if (pw && ww) {
            try {
              ww.disconnect(pw)
            } catch (Jw) {
              console.error("Failed to disconnect Howler export tee", Jw)
            }
            pw = null
          } else pw = null
        }();
        for (const ww of Hw.getTracks()) ww.stop();
        if (nw)
          for (const ww of nw.getTracks()) ww.stop();
        null !== bw && ow.setPlaybackSpeed(bw), ow.pause(), Aw(ow), ow.reopenViewer()
      }
    }
    var hw = xw(65550),
      qw = xw(8524),
      uw = xw(4975);
    const rw = hw.HOLD_TIMEOUT_MS + 5e3,
      lw = 50,
      kw = 200;

    function Qw(ww) {
      var dw;
      return (null === (dw = ww.view) || void 0 === dw ? void 0 : dw.state) === qw.Hd.Cropping || ww.held.includes("crop")
    }

    function Rw(ww) {
      return jw((() => function(ww) {
        var dw, xw, sw, Kw, ow, vw;
        const Ow = ww.viewer(),
          Ww = null !== (dw = null === Ow || void 0 === Ow ? void 0 : Ow.view) && void 0 !== dw ? dw : null,
          Sw = ww.canvas();
        if (!Ow || !Ww || Ww.state === qw.Hd.None || 0 === Ww.totalTicks || !Sw || Qw(Ow)) return null;
        const Cw = null !== (xw = ww.now) && void 0 !== xw ? xw : () => performance.now(),
          Hw = Ow.id,
          bw = () => {
            const dw = ww.viewer();
            return dw === Ow && dw.id === Hw && dw.isOpen ? dw : null
          },
          mw = Math.min(null !== (sw = null === (Kw = Ww.mark) || void 0 === Kw ? void 0 : Kw.outTick) && void 0 !== sw ? sw : 1 / 0, Ww.totalTicks - 1);
        let Dw = null,
          Yw = !1;
        const tw = () => {
          var ww, dw;
          return (null === (ww = bw()) || void 0 === ww || null === (dw = ww.view) || void 0 === dw ? void 0 : dw.state) === qw.Hd.Playing
        };
        return {
          gb: qw.$d,
          playbackMarkInTick: null !== (ow = null === (vw = Ww.mark) || void 0 === vw ? void 0 : vw.inTick) && void 0 !== ow ? ow : null,
          startFailure: () => {
            const ww = bw();
            return null === ww ? "Another replay opened. Export it again from there." : Qw(ww) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var ww, dw;
            return null !== (ww = null === (dw = bw()) || void 0 === dw ? void 0 : dw.fileName) && void 0 !== ww ? ww : null
          },
          playbackSpeed: () => {
            var ww, dw, xw;
            return null !== (ww = null === (dw = bw()) || void 0 === dw || null === (xw = dw.view) || void 0 === xw ? void 0 : xw.speed) && void 0 !== ww ? ww : 1
          },
          setPlaybackSpeed: ww => {
            var dw;
            null === (dw = bw()) || void 0 === dw || dw.setSpeed(ww)
          },
          play: () => {
            var ww;
            Yw = !1, Dw = Cw(), null === (ww = bw()) || void 0 === ww || ww.play()
          },
          pause: () => {
            var ww;
            null === (ww = bw()) || void 0 === ww || ww.pause()
          },
          seekToTick: ww => {
            var dw;
            null === (dw = bw()) || void 0 === dw || dw.seek(ww, !0)
          },
          seekSettled: () => new Promise((ww => {
            const dw = setInterval((() => {
              const xw = bw();
              null === xw ? (clearInterval(dw), ww()) : xw.held.includes("seek") || (clearInterval(dw), setTimeout(ww, kw))
            }), lw)
          })),
          isPlaying: () => {
            var ww, dw, xw;
            return null !== Dw && null !== bw() && (!!tw() || !Yw && (null !== (ww = null === (dw = bw()) || void 0 === dw || null === (xw = dw.view) || void 0 === xw ? void 0 : xw.rb) && void 0 !== ww ? ww : 0) < mw && Cw() - Dw < rw)
          },
          watchPlayback: dw => {
            const xw = ww.watchViewer((() => {
                Yw ||= null !== Dw && tw(), dw()
              })),
              sw = setTimeout(dw, rw + 1);
            return () => {
              clearTimeout(sw), xw()
            }
          },
          playbackFailure: () => {
            var ww, dw;
            const xw = bw();
            return null === xw ? "The replay closed before the video finished." : (null !== (ww = null === (dw = xw.view) || void 0 === dw ? void 0 : dw.rb) && void 0 !== ww ? ww : 0) >= mw ? null : Yw ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => Sw,
          closeViewer: () => {
            ww.requestViewer("close")
          },
          reopenViewer: () => {
            ww.requestViewer("open")
          },
          holdInput: uw.e
        }
      }(ww)))
    }
  },
  10802: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Cw,
      f: () => vw,
      i: () => Kw,
      m: () => bw
    });
    const sw = {
      reason: "matchNotKept"
    };

    function Kw(ww) {
      return "object" === typeof ww && null !== ww && ww.reason === sw.reason
    }
    const ow = "replays/m/",
      vw = 7776e6,
      Ow = "A-Za-z0-9_",
      Ww = new RegExp(`^${ow.replace(/\//g,"\\/")}\\d{8}\\/[${Ow}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Sw(ww) {
      return "string" === typeof ww && Ww.test(ww)
    }
    const Cw = /^[0-9A-Za-z_-]{1,24}$/;
    const Hw = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Ww.source})|(${Hw.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function bw(ww) {
      return Sw(ww) || function(ww) {
        return "string" === typeof ww && Hw.test(ww)
      }(ww)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);