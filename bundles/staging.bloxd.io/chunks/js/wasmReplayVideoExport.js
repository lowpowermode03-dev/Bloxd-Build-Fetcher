export const id = 94;
export const ids = [86, 94, 135];
export const modules = {
  40028: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => kD,
      g: () => TD,
      k: () => nD,
      o: () => sD,
      q: () => vD
    });
    var cD = aD(104),
      mD = aD(2487);
    const kD = ".bloxdreplay",
      TD = "application/octet-stream";

    function vD() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${kD}`
    }

    function nD() {
      return !(0, cD.isMobileApp)()
    }

    function sD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vD();
      return (0, mD.d)(new Blob([DD], {
        type: TD
      }), ED), ED
    }
  },
  43450: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => yD,
      h: () => uD,
      j: () => SD
    });
    var cD = aD(433),
      mD = aD(44),
      kD = aD(10903);
    const TD = "replayFileKeptForReload",
      vD = "replayFileKeptForReloadAt",
      nD = "replayFileKeptForReloadTab",
      sD = 3e5,
      ID = 5e3;
    async function uD(DD, ED) {
      const aD = Date.now(),
        kD = {
          at: aD,
          bytes: DD,
          source: ED
        },
        sD = await Promise.race([(async () => await mD.d.setItem(vD, aD) && mD.d.setItem(TD, kD))(), (0, cD.S)(ID).then((() => !1))]);
      sD || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const uD = {
        at: aD,
        Dy: sD
      };
      mD.j.setItem(nD, uD)
    }

    function yD() {
      return null !== mD.j.getItem(nD)
    }
    async function SD() {
      var DD;
      const ED = mD.j.getItem(nD);
      null !== ED && mD.j.removeItem(nD);
      const aD = Date.now(),
        cD = await mD.d.getItem(vD),
        ID = null !== ED && aD - ED.at <= sD,
        uD = null !== ED && cD === ED.at;
      let yD = null;
      if (null !== cD && (uD || ("number" !== typeof cD || aD - cD > sD)) && (yD = ID && uD && ED.Dy ? await mD.d.getItem(TD) : null, await Promise.all([mD.d.removeItem(vD), mD.d.removeItem(TD)])), !ID) return null;
      if ((null === (DD = yD) || void 0 === DD ? void 0 : DD.at) !== ED.at) throw new Error(kD.b.replayNotKept.text);
      return {
        bytes: yD.bytes,
        source: yD.source
      }
    }
  },
  43441: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cD,
      g: () => kD,
      h: () => mD
    });
    const cD = [9];

    function mD(DD) {
      return cD.includes(DD)
    }

    function kD(DD) {
      return null !== DD && DD >= 3 && DD < cD[0]
    }
  },
  10903: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      f: () => sD,
      i: () => ID,
      j: () => nD
    });
    var cD = aD(28);
    const mD = 1500,
      kD = 1e3,
      TD = {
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
      vD = new Set(Object.values(TD).filter((DD => "Error" === DD.type)).map((DD => DD.text)));

    function nD(DD) {
      return DD instanceof Error && vD.has(DD.message) ? DD.message : void 0
    }

    function sD(DD) {
      cD.l.Ou("hideBottomMessage", DD.text)
    }

    function ID(DD) {
      var ED;
      const aD = null !== (ED = DD.timeoutMs) && void 0 !== ED ? ED : "Error" === DD.type ? mD : kD;
      cD.l.Ou("showBottomMessage", {
        message: DD.text,
        timeoutLength: aD,
        type: DD.type
      })
    }
  },
  10919: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => nD,
      f: () => vD
    });
    var cD = aD(10905);
    const mD = (new TextEncoder).encode("BLXFOLLO"),
      kD = "w",
      TD = "m";

    function vD(DD, ED) {
      if (null === ED || !cD.d.test(ED.ND)) return DD;
      const aD = (new TextEncoder).encode(`${ED.whole?kD:TD}${ED.ND}`),
        vD = new Uint8Array(DD.length + aD.length + 1 + mD.length);
      return vD.set(DD), vD.set(aD, DD.length), vD[DD.length + aD.length] = aD.length, vD.set(mD, DD.length + aD.length + 1), vD
    }

    function nD(DD, ED) {
      var aD;
      const vD = null !== (aD = ED.followEntityId) && void 0 !== aD ? aD : null;
      return null !== vD ? {
        ND: vD,
        whole: !0 === ED.fromStart
      } : void 0 === ED.matchKey ? function(DD) {
        const ED = DD.length - mD.length - 1,
          aD = mD.every(((aD, cD) => DD[ED + 1 + cD] === aD));
        if (ED < 0 || !aD || DD[ED] > ED) return null;
        const vD = (new TextDecoder).decode(DD.subarray(ED - DD[ED], ED)),
          nD = vD.slice(1);
        return vD[0] !== kD && vD[0] !== TD || !cD.d.test(nD) ? null : {
          ND: nD,
          whole: vD[0] === kD
        }
      }(DD) : null
    }
  },
  8652: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      Howl: () => mD.Howl,
      Howler: () => mD.Howler,
      howlerOutput: () => nD,
      howlerResumed: () => AD,
      musicOutput: () => WD,
      readyAudioContext: () => ND,
      resumeHowler: () => MD,
      whenAudioOutput: () => jD
    });
    var cD, mD = aD(8660),
      kD = aD(1178),
      TD = aD(7889);
    const vD = mD.Howler,
      nD = vD;

    function sD() {
      var DD, ED;
      if (vD.ctx || !vD.usingWebAudio || "undefined" === typeof AudioContext || !(0, TD.k)()) return;
      const aD = navigator.audioSession;
      let cD;
      "auto" === (null === aD || void 0 === aD ? void 0 : aD.type) && (aD.type = "ambient");
      try {
        cD = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const mD = cD.createGain();
      mD.gain.setValueAtTime(vD._muted ? 0 : null !== (DD = vD._volume) && void 0 !== DD ? DD : 1, cD.currentTime), mD.connect(cD.destination), vD.ctx = cD, vD.masterGain = mD, null === (ED = vD._setup) || void 0 === ED || ED.call(vD)
    }
    vD._mobileUnloaded = !0;
    const ID = vD.volume.bind(mD.Howler);
    vD.volume = function() {
      return sD(), ID(...arguments)
    };
    const uD = vD.mute.bind(mD.Howler);
    vD.mute = DD => (sD(), uD(DD));
    const yD = mD.Howl.prototype,
      SD = yD.init;
    yD.init = function(DD) {
      return sD(), SD.call(this, DD)
    };
    let CD = [];
    const FD = vD._setup;

    function jD(DD) {
      vD.ctx && vD.masterGain ? DD() : CD.push(DD)
    }

    function VD() {
      for (; vD._html5AudioPool.length < vD.html5PoolSize;) {
        const DD = new Audio;
        DD._unlocked = !0, vD._releaseHtml5Audio(DD)
      }
      for (const ED of vD._howls)
        if (!ED._webAudio)
          for (const aD of ED._getSoundIds()) {
            var DD;
            const cD = null === (DD = ED._soundById(aD)) || void 0 === DD ? void 0 : DD._node;
            cD && !cD._unlocked && (cD._unlocked = !0, cD.load())
          }
    }
    vD._setup = function() {
      if (null === FD || void 0 === FD || FD.call(this), vD.ctx && vD.masterGain && CD.length > 0) {
        const ED = CD;
        CD = [];
        for (const aD of ED) try {
          aD()
        } catch (DD) {
          console.error("Audio output waiter failed", DD)
        }
      }
    }, (0, TD.k)() && (vD._unlockAudio = () => {
      const DD = vD.ctx;
      if (vD._audioUnlocked || !DD) return;
      vD.autoUnlock = !1;
      const ED = DD.createBuffer(1, 1, 22050);
      vD._scratchBuffer = ED;
      const aD = new AbortController;
      let cD = "afterPaint";
      const mD = () => {
          var cD;
          if (vD._audioUnlocked) return;
          null === (cD = vD._autoResume) || void 0 === cD || cD.call(vD);
          const mD = DD.createBufferSource();
          mD.buffer = ED, mD.connect(DD.destination), mD.start(0), DD.resume().catch((() => {})), mD.onended = () => {
            mD.disconnect(0), vD._audioUnlocked = !0, aD.abort();
            for (const DD of vD._howls) DD._emit("unlock")
          }
        },
        nD = () => {
          VD(), mD()
        },
        sD = ED => {
          if (VD(), "inTap" === cD) {
            if ("running" === DD.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), mD()
          } else "afterPaint" === cD && (cD = "queued", (0, kD.b)(ED.timeStamp, (() => {
            cD = "inTap", mD()
          })))
        };
      for (const kD of ["touchstart", "touchend"]) document.addEventListener(kD, nD, {
        capture: !0,
        signal: aD.signal
      });
      for (const kD of TD.e) document.addEventListener(kD, sD, {
        capture: !0,
        signal: aD.signal
      })
    });
    let eD = 0;
    const bD = null === (cD = vD._autoSuspend) || void 0 === cD ? void 0 : cD.bind(mD.Howler);

    function WD() {
      ND();
      const {
        ctx: DD,
        masterGain: ED
      } = vD;
      return DD && ED ? {
        ctx: DD,
        destination: ED,
        holdAwake: DD => {
          var ED, aD;
          (eD += DD ? 1 : -1, DD) ? null === (ED = vD._autoResume) || void 0 === ED || ED.call(vD): null === (aD = vD._autoSuspend) || void 0 === aD || aD.call(vD)
        },
        sleep: () => {
          var ED;
          if (eD > 0 || "suspending" === vD.state || "running" !== DD.state) return;
          wD(), null === (ED = vD._autoSuspend) || void 0 === ED || ED.call(vD);
          const aD = vD._suspendTimer;
          if (null === aD || void 0 === aD) return;
          clearTimeout(aD), vD._suspendTimer = null, vD.state = "suspending";
          const cD = () => {
            var DD, ED;
            (vD.state = "suspended", vD._resumeAfterSuspend) && (delete vD._resumeAfterSuspend, null === (DD = vD._autoResume) || void 0 === DD || DD.call(vD), null === (ED = vD._autoSuspend) || void 0 === ED || ED.call(vD))
          };
          DD.suspend().then(cD, cD)
        },
        wake: MD
      } : null
    }

    function wD() {
      vD._suspendTimer && (clearTimeout(vD._suspendTimer), vD._suspendTimer = null)
    }

    function MD() {
      const DD = vD.ctx;
      if (DD && "running" !== DD.state) {
        if ("suspending" === vD.state) return vD._resumeAfterSuspend = !0, void DD.resume().catch((() => {}));
        wD(), DD.resume().then(PD, (() => {}))
      }
    }

    function AD() {
      "suspending" !== vD.state ? PD() : vD._resumeAfterSuspend = !0
    }

    function PD() {
      var DD;
      vD.state = "running";
      for (const ED of vD._howls) ED._emit("resume");
      null === (DD = vD._autoSuspend) || void 0 === DD || DD.call(vD)
    }

    function ND() {
      var DD;
      (vD.volume(), vD.ctx && vD.autoUnlock) && (null === (DD = vD._unlockAudio) || void 0 === DD || DD.call(vD))
    }
    bD && (vD._autoSuspend = () => eD > 0 ? mD.Howler : bD()), Promise.all([aD.e(267), aD.e(266)]).then((() => aD(14234))).catch((DD => {
      console.error("Button click sound failed to load", DD)
    }))
  },
  55090: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD,
      c: () => mD
    });
    const cD = ["recording", "freecam", "keyframe"];

    function mD() {
      const DD = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(DD[1]) << 32n | BigInt(DD[0])
    }
  },
  66163: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      HOLD_TIMEOUT_MS: () => uD,
      ReplayViewer: () => SD
    });
    var cD = aD(10903),
      mD = aD(43450),
      kD = aD(10919),
      TD = aD(43441),
      vD = aD(7333),
      nD = aD(8576),
      sD = aD(55090);
    class ID {
      constructor() {
        this.asOpened = null, this.now = null, this.mark = null
      }
      get current() {
        return this.now
      }
      opening(DD) {
        this.asOpened = DD, this.now = null
      }
      opened(DD) {
        this.now = this.asOpened && {
          ND: this.asOpened.ND,
          whole: null === DD
        }, this.mark = DD
      }
      throughout() {
        return null === this.asOpened ? null : (this.now = {
          ND: this.asOpened.ND,
          whole: !0
        }, this.asOpened.ND)
      }
      markSet(DD) {
        var ED, aD;
        (null === DD || void 0 === DD ? void 0 : DD.inTick) === (null === (ED = this.mark) || void 0 === ED ? void 0 : ED.inTick) && (null === DD || void 0 === DD ? void 0 : DD.outTick) === (null === (aD = this.mark) || void 0 === aD ? void 0 : aD.outTick) || this.dropOverMark()
      }
      cropped() {
        this.dropOverMark()
      }
      dropOverMark() {
        var DD;
        !1 === (null === (DD = this.now) || void 0 === DD ? void 0 : DD.whole) && (this.now = null)
      }
    }
    const uD = 1e4,
      yD = new Set(["yC"]);
    class SD {
      constructor(DD) {
        var ED;
        this.deps = DD, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.following = new ID, this.followThroughoutOnOpen = !1, this.lastView = null, this.now = void 0, this.now = null !== (ED = DD.now) && void 0 !== ED ? ED : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== nD.Nd.None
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
        return this.cropping ? cD.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(DD, ED) {
        var aD, TD, vD, sD;
        const {
          client: ID
        } = this.deps;
        if (!this.playback) {
          if (!ID.setPlayback(!0)) throw new Error(cD.b.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const uD = this.epoch,
          yD = (0, kD.b)(DD, ED);
        let SD;
        try {
          var CD;
          SD = await ID.open(DD, (() => (0, mD.h)(DD, ED)), null !== (CD = null === yD || void 0 === yD ? void 0 : yD.ND) && void 0 !== CD ? CD : null)
        } finally {
          this.loadingOpens--
        }
        if (uD !== this.epoch && "reloading" !== SD) throw new Error(cD.b.coreStopped.text);
        if ("opening" !== SD) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const DD = function(DD) {
            switch (DD) {
              case "reloading":
                return null;
              case "stopped":
              case nD.Ad.ModuleTrap:
                return cD.b.coreStopped;
              case nD.Ad.ModuleLoad:
                return cD.b.viewerLoadFailed;
              case nD.Ad.TooLarge:
                return cD.b.cantOpen
            }
          }(SD);
          if (null === DD) return;
          throw new Error(DD.text)
        }
        return this.rejectSave(new Error(cD.b.saveClosed.text)), this.fileName = null !== (aD = null !== (TD = ED.fileName) && void 0 !== TD ? TD : null === (vD = ED.fileHandle) || void 0 === vD ? void 0 : vD.name) && void 0 !== aD ? aD : null, this.fileHandle = null !== (sD = ED.fileHandle) && void 0 !== sD ? sD : null, this.following.opening(yD), this.followThroughoutOnOpen = !0 === (null === yD || void 0 === yD ? void 0 : yD.whole) && !0 !== ED.fromStart, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((DD, ED) => {
          this.pendingOpen = {
            resolve: DD,
            reject: ED
          }
        }))
      }
      play() {
        this.holds.has("yC") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("yC")
      }
      seek(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aD = this.lastView;
        null !== aD && (ED || DD < aD.My) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(DD, ED)
      }
      setSpeed(DD) {
        this.deps.client.setSpeed(DD)
      }
      setCameraMode(DD) {
        this.deps.client.setCameraMode(DD)
      }
      cycleCameraMode() {
        const DD = this.lastView;
        null !== DD && DD.state !== nD.Nd.None && this.setCameraMode(sD.b[(sD.b.indexOf(DD.cameraMode) + 1) % sD.b.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(DD) {
        this.edited(this.deps.client.setKeyframe(DD))
      }
      moveKeyframe(DD, ED) {
        this.edited(this.deps.client.moveKeyframe(DD, ED))
      }
      deleteKeyframes(DD, ED) {
        this.edited(this.deps.client.deleteKeyframes(DD, ED))
      }
      setMark(DD) {
        let {
          edit: ED = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const aD = this.deps.client.setMark(DD);
        aD && !this.cropping && this.following.markSet(DD), ED && this.edited(aD)
      }
      playFromStart() {
        this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.seek(0, !0)
      }
      followThroughout() {
        const DD = this.following.throughout();
        null !== DD && this.deps.client.follow(DD)
      }
      crop(DD, ED) {
        return !(ED <= DD) && (null !== this.pendingSave ? (this.deps.notify(cD.b.saveBusy), !1) : !!this.deps.client.crop(DD, ED) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(cD.b.saveBusy.text)) : new Promise(((DD, ED) => {
          let aD = null;
          const cD = {
            resolve: ED => {
              DD((0, kD.f)(ED, aD))
            },
            reject: ED
          };
          this.pendingSave = cD, this.editsAtSave = this.edits, this.deps.client.save((0, sD.c)()).then((DD => {
            this.pendingSave === cD && (aD = this.following.current, this.saveStarted(DD))
          }), (DD => {
            this.pendingSave === cD && this.rejectSave(DD instanceof Error ? DD : new Error(String(DD)))
          }))
        }))
      }
      saveStarted(DD) {
        switch (DD) {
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
      markSaved(DD, ED) {
        var aD, cD;
        this.fileHandle = DD, this.fileName = null !== (aD = null !== (cD = null === DD || void 0 === DD ? void 0 : DD.name) && void 0 !== cD ? cD : ED) && void 0 !== aD ? aD : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(cD.b.coreStopped.text)), this.rejectSave(new Error(cD.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var DD, ED, aD;
        const cD = this.deps.client.view(),
          mD = cD !== this.lastView;
        this.lastView = cD, this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.opening && null !== cD && cD.state !== nD.Nd.None && cD.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.followOpened(cD), this.settleOpen(null), (0, vD.g)()), this.cropAsked ? (this.cropAsked = !1, null !== cD && cD.state === nD.Nd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== cD && cD.state !== nD.Nd.Cropping && (this.cropRunning = !1, this.cropped()), this.settleFrames > 0 && this.settleFrames--;
        const kD = 0 === this.settleFrames && 0 === (null !== (DD = null === (ED = (aD = this.deps).meshPending) || void 0 === ED ? void 0 : ED.call(aD)) && void 0 !== DD ? DD : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && kD && this.release("opening"), this.holds.has("seek") && kD && this.release("seek"), this.holds.has("crop") && !this.cropRunning && kD && this.release("crop");
        const TD = this.now();
        for (const [vD, nD] of this.holds) !yD.has(vD) && TD - nD >= uD && this.release(vD);
        this.saveRefused && !this.cropping && this.saveFailed(!1), mD && this.deps.onChange()
      }
      followOpened(DD) {
        let {
          mark: ED,
          My: aD
        } = DD;
        this.following.opened(ED), null !== ED && this.followThroughoutOnOpen && (this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.setMark(ED, {
          edit: !1
        }), (aD < ED.inTick || aD > ED.outTick) && this.seek(aD, !0))
      }
      cropped() {
        (0, vD.g)(), this.following.cropped(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(DD) {
        switch (DD.reason) {
          case nD.Ad.TooLarge:
            break;
          case nD.Ad.Open:
          case nD.Ad.NothingStaged: {
            this.opening = !1, this.release("opening");
            const ED = (0, TD.g)(DD.version) ? cD.b.replayTooOld : cD.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(ED), this.settleOpen(new Error(ED.text));
            break
          }
          case nD.Ad.Crop:
            if (DD.code === nD.wd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(cD.b.cropFailed);
            break;
          case nD.Ad.ModuleTrap:
          case nD.Ad.ModuleLoad:
          case nD.Ad.Port:
            this.moduleEnded(DD.reason === nD.Ad.ModuleTrap ? cD.b.coreStopped : cD.b.cantOpen);
            break;
          case nD.Ad.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${DD.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(DD) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(DD), this.settleOpen(new Error(DD.text))
      }
      saveDone(DD) {
        const ED = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ED || void 0 === ED || ED.resolve(DD)
      }
      saveFailed(DD) {
        this.rejectSave(new Error(DD ? cD.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(DD) {
        DD && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(cD.b.cropBusy.text)) : this.deps.notify(cD.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(DD) {
        const ED = this.pendingOpen;
        this.pendingOpen = null, null === DD ? null === ED || void 0 === ED || ED.resolve() : null === ED || void 0 === ED || ED.reject(DD)
      }
      rejectSave(DD) {
        const ED = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ED || void 0 === ED || ED.reject(DD)
      }
      hold(DD) {
        const ED = 0 === this.holds.size;
        this.holds.set(DD, this.now()), ED && this.deps.setHoldDraws(!0)
      }
      release(DD) {
        this.holds.delete(DD) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  66155: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      MESH_TAIL_MS: () => xD,
      PLAY_START_TIMEOUT_MS: () => oD,
      startWasmReplayVideoExport: () => zD
    });
    var cD = aD(2487),
      mD = aD(1870),
      kD = aD(70),
      TD = aD(1399),
      vD = aD.n(TD),
      nD = aD(2012),
      sD = aD(1642),
      ID = aD(104);
    const uD = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      yD = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function SD(DD) {
      return "webm" === DD ? uD : yD
    }

    function CD(DD) {
      for (const ED of DD)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(ED)) return ED;
      return null
    }

    function FD(DD) {
      return null !== CD(SD(DD))
    }
    var jD = aD(1583),
      VD = aD(1435);
    const eD = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function bD() {
      return FD("webm") ? "webm" : FD("mp4") ? "mp4" : "webm"
    }

    function WD(DD) {
      let {
        cards: ED
      } = DD;
      return (0, VD.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: ED.map((DD => (0, VD.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, VD.jsx)(jD.c, {
            level: 2,
            className: vD()("ReplayVideoExportOptionCard", {
              Selected: DD.selected,
              Disabled: DD.disabled
            }),
            "data-click-sound": DD.disabled ? void 0 : "on",
            onClick: () => {
              DD.disabled || DD.onSelect()
            },
            children: (0, VD.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, VD.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: DD.label
              }), (0, VD.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: DD.description
              })]
            })
          }), DD.disabled && DD.disabledReason && (0, VD.jsx)(jD.c, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: DD.disabledReason
          })]
        }, DD.id)))
      })
    }
    const wD = (0, kD.memo)((function(DD) {
      let {
        hasPlaybackMark: ED,
        canIncludeUi: aD,
        includeUiDisabledReason: cD,
        selectionRef: mD,
        closePopup: TD
      } = DD;
      const vD = FD("webm") || FD("mp4"),
        [uD, yD] = (0, kD.useState)(bD),
        [SD, CD] = (0, kD.useState)(aD),
        jD = vD && FD(uD);
      if (!vD) {
        const DD = (0, ID.isMobile)() ? "screen recording" : "OBS";
        return (0, VD.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, VD.jsx)(sD.e, {
            children: "Can't export video"
          }), (0, VD.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${DD}.`
          }), (0, VD.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, VD.jsx)(nD.R, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                mD.options = null, TD()
              },
              children: "Close"
            })
          })]
        })
      }
      const wD = ED ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        MD = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !SD,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            CD(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: SD,
          disabled: !aD,
          disabledReason: cD,
          onSelect: () => {
            CD(!0)
          }
        }],
        AD = eD.map((DD => {
          const ED = FD(DD.id);
          return {
            id: DD.id,
            label: DD.label,
            description: DD.description,
            selected: uD === DD.id,
            disabled: !ED,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              yD(DD.id)
            }
          }
        }));
      return (0, VD.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, VD.jsx)(sD.e, {
          children: "Export video?"
        }), (0, VD.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: wD
        }), (0, VD.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, VD.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, VD.jsx)(WD, {
            cards: MD
          })]
        }), (0, VD.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, VD.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, VD.jsx)(WD, {
            cards: AD
          })]
        }), (0, VD.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, VD.jsx)(nD.m, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !jD,
            onClick: () => {
              mD.options = {
                format: uD,
                includeUi: aD && SD
              }, TD()
            },
            children: "Export"
          }), (0, VD.jsx)(nD.R, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              mD.options = null, TD()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var MD = aD(40028),
      AD = aD(10903),
      PD = aD(8652),
      ND = aD(7336),
      GD = aD(7333);
    let tD = null;

    function KD() {
      return function() {
        const DD = (0, GD.c)();
        for (const {
            group: ED,
            dataAttr: aD
          }
          of ND.f)
          if (aD && DD[ED]) return !0;
        return !1
      }() ? function() {
        var DD;
        return "function" === typeof(null === (DD = navigator.mediaDevices) || void 0 === DD ? void 0 : DD.getDisplayMedia)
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
    async function HD(DD, ED, aD) {
      return DD ? async function() {
        const DD = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const ED of DD.getAudioTracks()) ED.stop(), DD.removeTrack(ED);
        return DD
      }(): ED().captureStream(Math.max(1, Math.round(aD)))
    }
    var QD = aD(44927);
    let rD = !1;

    function qD(DD) {
      DD.holdInput(!1), (0, QD.e)(!1)
    }
    async function BD(DD) {
      var ED, aD;
      if ((0, QD.b)() || rD) return;
      const kD = DD();
      if (!kD) return;
      if (!(0, MD.k)()) return void mD.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: AD.b.appCantSave.text,
        confirmText: "OK"
      });
      rD = !0;
      let TD = null;
      const vD = kD.playbackMarkInTick,
        {
          canIncludeUi: nD,
          includeUiDisabledReason: sD
        } = KD();
      try {
        TD = await async function(DD) {
          let {
            hasPlaybackMark: ED,
            canIncludeUi: aD,
            includeUiDisabledReason: cD
          } = DD;
          const kD = {
              options: null
            },
            TD = mD.NotificationProvider.showCustomPopup({
              body: DD => (0, VD.jsx)(wD, {
                hasPlaybackMark: ED,
                canIncludeUi: aD,
                includeUiDisabledReason: cD,
                selectionRef: kD,
                closePopup: DD
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await TD.getResult() ? null : kD.options
        }({
          hasPlaybackMark: null !== vD,
          canIncludeUi: nD,
          includeUiDisabledReason: sD
        })
      } finally {
        rD = !1
      }
      if (!TD) return;
      const ID = null !== (ED = null === (aD = kD.startFailure) || void 0 === aD ? void 0 : aD.call(kD)) && void 0 !== ED ? ED : null;
      if (null !== ID) return void mD.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: ID
      });
      if (! function(DD) {
          return !(0, QD.b)() && ((0, QD.e)(!0), DD.holdInput(!0), !0)
        }(kD)) return;
      let uD = null;
      try {
        uD = await HD(TD.includeUi, (() => kD.canvas()), kD.py)
      } catch (GD) {
        return console.error("Failed to create video stream for export", GD), qD(kD), void mD.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: GD instanceof Error ? GD.message : "Could not start capture."
        })
      }
      let yD = null;
      const FD = [];
      let jD = null,
        eD = null;
      try {
        var bD, WD, ND;
        yD = kD.playbackSpeed(), kD.closeViewer(), kD.setPlaybackSpeed(1), kD.pause(), kD.seekToTick(null !== vD && void 0 !== vD ? vD : 0);
        const DD = await async function() {
          const DD = PD.Howler.masterGain;
          if (!PD.Howler.ctx || !DD) return null;
          await PD.Howler.ctx.resume();
          const ED = PD.Howler.ctx.createMediaStreamDestination();
          DD.connect(ED), tD = ED;
          const [aD] = ED.stream.getAudioTracks();
          return null !== aD && void 0 !== aD ? aD : null
        }();
        eD = new MediaStream;
        for (const cD of uD.getVideoTracks()) eD.addTrack(cD);
        DD && eD.addTrack(DD);
        const ED = function(DD) {
          const ED = CD(SD(DD));
          if (!ED) throw new Error(`No MediaRecorder mime type available for ${DD}`);
          return ED
        }(TD.format);
        jD = new MediaRecorder(eD, {
          mimeType: ED,
          videoBitsPerSecond: 8e6
        }), jD.ondataavailable = DD => {
          DD.data.size > 0 && FD.push(DD.data)
        };
        const aD = new Promise((DD => {
          jD.onstop = () => {
            DD()
          }
        }));
        await (null === (bD = kD.seekSettled) || void 0 === bD ? void 0 : bD.call(kD));
        const [nD] = uD.getVideoTracks();
        jD.start(250), kD.play();
        const sD = await
        function(DD, ED, aD) {
          return new Promise((cD => {
            let mD = !1;
            const kD = DD => {
                mD || (mD = !0, vD(), ED.removeEventListener("ended", TD), cD(DD))
              },
              TD = () => {
                kD("captureLost")
              },
              vD = DD.watchPlayback((() => {
                DD.isPlaying() || kD("completed")
              }));
            ED.addEventListener("ended", TD), aD.onerror = () => {
              kD("recorderError")
            }, "ended" !== ED.readyState ? DD.isPlaying() || kD("completed") : kD("captureLost")
          }))
        }(kD, nD, jD);
        if (kD.pause(), "inactive" !== jD.state && jD.stop(), await aD, "captureLost" === sD) return void mD.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === sD) return void mD.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const ID = null !== (WD = null === (ND = kD.playbackFailure) || void 0 === ND ? void 0 : ND.call(kD)) && void 0 !== WD ? WD : null;
        if (null !== ID) return void mD.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${ID} Nothing was saved.`
        });
        const VD = new Blob(FD, {
          type: ED
        });
        VD.size > 0 ? (0, cD.d)(VD, function(DD, ED) {
          const aD = function(DD) {
            return "mp4" === DD ? "mp4" : "webm"
          }(ED);
          if (DD) return `${DD.replace(/\.bloxdreplay$/i,"")}.${aD}`;
          return `bloxd-replay-${Date.now()}.${aD}`
        }(kD.fileName(), TD.format)) : mD.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (GD) {
        console.error("Replay video export failed", GD), mD.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: GD instanceof Error ? GD.message : "Something went wrong while exporting."
        })
      } finally {
        if (jD && "inactive" !== jD.state) try {
          jD.stop()
        } catch (GD) {
          console.error("Failed to stop MediaRecorder", GD)
        }! function() {
          const DD = PD.Howler.masterGain;
          if (tD && DD) {
            try {
              DD.disconnect(tD)
            } catch (GD) {
              console.error("Failed to disconnect Howler export tee", GD)
            }
            tD = null
          } else tD = null
        }();
        for (const DD of uD.getTracks()) DD.stop();
        if (eD)
          for (const DD of eD.getTracks()) DD.stop();
        null !== yD && kD.setPlaybackSpeed(yD), kD.pause(), qD(kD), kD.reopenViewer()
      }
    }
    var JD = aD(66163),
      RD = aD(8576),
      XD = aD(4949);
    const oD = JD.HOLD_TIMEOUT_MS + 5e3,
      LD = 50,
      xD = 200;

    function iD(DD) {
      var ED;
      return (null === (ED = DD.view) || void 0 === ED ? void 0 : ED.state) === RD.Nd.Cropping || DD.held.includes("crop")
    }

    function zD(DD) {
      return BD((() => function(DD) {
        var ED, aD, cD, mD, kD, TD;
        const vD = DD.viewer(),
          nD = null !== (ED = null === vD || void 0 === vD ? void 0 : vD.view) && void 0 !== ED ? ED : null,
          sD = DD.canvas();
        if (!vD || !nD || nD.state === RD.Nd.None || 0 === nD.totalTicks || !sD || iD(vD)) return null;
        const ID = null !== (aD = DD.now) && void 0 !== aD ? aD : () => performance.now(),
          uD = vD.id,
          yD = () => {
            const ED = DD.viewer();
            return ED === vD && ED.id === uD && ED.isOpen ? ED : null
          },
          SD = Math.min(null !== (cD = null === (mD = nD.mark) || void 0 === mD ? void 0 : mD.outTick) && void 0 !== cD ? cD : 1 / 0, nD.totalTicks - 1);
        let CD = null,
          FD = !1;
        const jD = () => {
          var DD, ED;
          return (null === (DD = yD()) || void 0 === DD || null === (ED = DD.view) || void 0 === ED ? void 0 : ED.state) === RD.Nd.Playing
        };
        return {
          py: RD.be,
          playbackMarkInTick: null !== (kD = null === (TD = nD.mark) || void 0 === TD ? void 0 : TD.inTick) && void 0 !== kD ? kD : null,
          startFailure: () => {
            const DD = yD();
            return null === DD ? "Another replay opened. Export it again from there." : iD(DD) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var DD, ED;
            return null !== (DD = null === (ED = yD()) || void 0 === ED ? void 0 : ED.fileName) && void 0 !== DD ? DD : null
          },
          playbackSpeed: () => {
            var DD, ED, aD;
            return null !== (DD = null === (ED = yD()) || void 0 === ED || null === (aD = ED.view) || void 0 === aD ? void 0 : aD.speed) && void 0 !== DD ? DD : 1
          },
          setPlaybackSpeed: DD => {
            var ED;
            null === (ED = yD()) || void 0 === ED || ED.setSpeed(DD)
          },
          play: () => {
            var DD;
            FD = !1, CD = ID(), null === (DD = yD()) || void 0 === DD || DD.play()
          },
          pause: () => {
            var DD;
            null === (DD = yD()) || void 0 === DD || DD.pause()
          },
          seekToTick: DD => {
            var ED;
            null === (ED = yD()) || void 0 === ED || ED.seek(DD, !0)
          },
          seekSettled: () => new Promise((DD => {
            const ED = setInterval((() => {
              const aD = yD();
              null === aD ? (clearInterval(ED), DD()) : aD.held.includes("seek") || (clearInterval(ED), setTimeout(DD, xD))
            }), LD)
          })),
          isPlaying: () => {
            var DD, ED, aD;
            return null !== CD && null !== yD() && (!!jD() || !FD && (null !== (DD = null === (ED = yD()) || void 0 === ED || null === (aD = ED.view) || void 0 === aD ? void 0 : aD.My) && void 0 !== DD ? DD : 0) < SD && ID() - CD < oD)
          },
          watchPlayback: ED => {
            const aD = DD.watchViewer((() => {
                FD ||= null !== CD && jD(), ED()
              })),
              cD = setTimeout(ED, oD + 1);
            return () => {
              clearTimeout(cD), aD()
            }
          },
          playbackFailure: () => {
            var DD, ED;
            const aD = yD();
            return null === aD ? "The replay closed before the video finished." : (null !== (DD = null === (ED = aD.view) || void 0 === ED ? void 0 : ED.My) && void 0 !== DD ? DD : 0) >= SD ? null : FD ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => sD,
          closeViewer: () => {
            DD.requestViewer("close")
          },
          reopenViewer: () => {
            DD.requestViewer("open")
          },
          holdInput: XD.g
        }
      }(DD)))
    }
  },
  10905: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => ID,
      g: () => TD,
      k: () => mD,
      o: () => yD
    });
    const cD = {
      reason: "matchNotKept"
    };

    function mD(DD) {
      return "object" === typeof DD && null !== DD && DD.reason === cD.reason
    }
    const kD = "replays/m/",
      TD = 7776e6,
      vD = "A-Za-z0-9_",
      nD = new RegExp(`^${kD.replace(/\//g,"\\/")}\\d{8}\\/[${vD}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function sD(DD) {
      return "string" === typeof DD && nD.test(DD)
    }
    const ID = /^[0-9A-Za-z_-]{1,24}$/;
    const uD = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${nD.source})|(${uD.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function yD(DD) {
      return sD(DD) || function(DD) {
        return "string" === typeof DD && uD.test(DD)
      }(DD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);