export const id = 93;
export const ids = [85, 93, 133];
export const modules = {
  39784: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      c: () => pZ,
      f: () => rZ,
      g: () => NZ,
      h: () => yZ
    });
    var aZ = QZ(116),
      sZ = QZ(2341);
    const GZ = ".bloxdreplay",
      pZ = "application/octet-stream";

    function yZ() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${GZ}`
    }

    function rZ() {
      return !(0, aZ.isMobileApp)()
    }

    function NZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yZ();
      return (0, sZ.c)(new Blob([ZZ], {
        type: pZ
      }), fZ), fZ
    }
  },
  43215: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => IZ,
      g: () => CZ
    });
    var aZ = QZ(472),
      sZ = QZ(34),
      GZ = QZ(10648);
    const pZ = "replayFileKeptForReload",
      yZ = "replayFileKeptForReloadAt",
      rZ = "replayFileKeptForReloadTab",
      NZ = 3e5,
      gZ = 5e3;
    async function IZ(ZZ, fZ) {
      const QZ = Date.now(),
        GZ = {
          at: QZ,
          bytes: ZZ,
          source: fZ
        },
        NZ = await Promise.race([(async () => await sZ.g.setItem(yZ, QZ) && sZ.g.setItem(pZ, GZ))(), (0, aZ.N)(gZ).then((() => !1))]);
      NZ || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const IZ = {
        at: QZ,
        ZC: NZ
      };
      sZ.m.setItem(rZ, IZ)
    }
    async function CZ() {
      var ZZ;
      const fZ = sZ.m.getItem(rZ);
      null !== fZ && sZ.m.removeItem(rZ);
      const QZ = Date.now(),
        aZ = await sZ.g.getItem(yZ),
        gZ = null !== fZ && QZ - fZ.at <= NZ,
        IZ = null !== fZ && aZ === fZ.at;
      let CZ = null;
      if (null !== aZ && (IZ || ("number" !== typeof aZ || QZ - aZ > NZ)) && (CZ = gZ && IZ && fZ.ZC ? await sZ.g.getItem(pZ) : null, await Promise.all([sZ.g.removeItem(yZ), sZ.g.removeItem(pZ)])), !gZ) return null;
      if ((null === (ZZ = CZ) || void 0 === ZZ ? void 0 : ZZ.at) !== fZ.at) throw new Error(GZ.e.replayNotKept.text);
      return {
        bytes: CZ.bytes,
        source: CZ.source
      }
    }
  },
  43210: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ,
      d: () => GZ,
      e: () => sZ
    });
    const aZ = [9];

    function sZ(ZZ) {
      return aZ.includes(ZZ)
    }

    function GZ(ZZ) {
      return null !== ZZ && ZZ >= 3 && ZZ < aZ[0]
    }
  },
  10648: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      i: () => NZ,
      l: () => gZ,
      n: () => rZ
    });
    var aZ = QZ(23);
    const sZ = 1500,
      GZ = 1e3,
      pZ = {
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
      yZ = new Set(Object.values(pZ).filter((ZZ => "Error" === ZZ.type)).map((ZZ => ZZ.text)));

    function rZ(ZZ) {
      return ZZ instanceof Error && yZ.has(ZZ.message) ? ZZ.message : void 0
    }

    function NZ(ZZ) {
      aZ.l.jI("hideBottomMessage", ZZ.text)
    }

    function gZ(ZZ) {
      var fZ;
      const QZ = null !== (fZ = ZZ.timeoutMs) && void 0 !== fZ ? fZ : "Error" === ZZ.type ? sZ : GZ;
      aZ.l.jI("showBottomMessage", {
        message: ZZ.text,
        timeoutLength: QZ,
        type: ZZ.type
      })
    }
  },
  10673: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ,
      e: () => yZ
    });
    var aZ = QZ(10654);
    const sZ = (new TextEncoder).encode("BLXFOLLO"),
      GZ = "w",
      pZ = "m";

    function yZ(ZZ, fZ) {
      if (null === fZ || !aZ.d.test(fZ.pG)) return ZZ;
      const QZ = (new TextEncoder).encode(`${fZ.whole?GZ:pZ}${fZ.pG}`),
        yZ = new Uint8Array(ZZ.length + QZ.length + 1 + sZ.length);
      return yZ.set(ZZ), yZ.set(QZ, ZZ.length), yZ[ZZ.length + QZ.length] = QZ.length, yZ.set(sZ, ZZ.length + QZ.length + 1), yZ
    }

    function rZ(ZZ, fZ) {
      var QZ;
      const yZ = null !== (QZ = fZ.followEntityId) && void 0 !== QZ ? QZ : null;
      return null !== yZ ? {
        pG: yZ,
        whole: !0 === fZ.fromStart
      } : void 0 === fZ.matchKey ? function(ZZ) {
        const fZ = ZZ.length - sZ.length - 1,
          QZ = sZ.every(((QZ, aZ) => ZZ[fZ + 1 + aZ] === QZ));
        if (fZ < 0 || !QZ || ZZ[fZ] > fZ) return null;
        const yZ = (new TextDecoder).decode(ZZ.subarray(fZ - ZZ[fZ], fZ)),
          rZ = yZ.slice(1);
        return yZ[0] !== GZ && yZ[0] !== pZ || !aZ.d.test(rZ) ? null : {
          pG: rZ,
          whole: yZ[0] === GZ
        }
      }(ZZ) : null
    }
  },
  8451: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      Howl: () => sZ.Howl,
      Howler: () => sZ.Howler,
      howlerOutput: () => rZ,
      howlerResumed: () => bZ,
      musicOutput: () => nZ,
      readyAudioContext: () => WZ,
      resumeHowler: () => cZ,
      whenAudioOutput: () => qZ
    });
    var aZ, sZ = QZ(8455),
      GZ = QZ(1173),
      pZ = QZ(7631);
    const yZ = sZ.Howler,
      rZ = yZ;

    function NZ() {
      var ZZ, fZ;
      if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
      const QZ = navigator.audioSession;
      let aZ;
      "auto" === (null === QZ || void 0 === QZ ? void 0 : QZ.type) && (QZ.type = "ambient");
      try {
        aZ = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const sZ = aZ.createGain();
      sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
    }
    yZ._mobileUnloaded = !0;
    const gZ = yZ.volume.bind(sZ.Howler);
    yZ.volume = function() {
      return NZ(), gZ(...arguments)
    };
    const IZ = yZ.mute.bind(sZ.Howler);
    yZ.mute = ZZ => (NZ(), IZ(ZZ));
    const CZ = sZ.Howl.prototype,
      KZ = CZ.init;
    CZ.init = function(ZZ) {
      return NZ(), KZ.call(this, ZZ)
    };
    let vZ = [];
    const uZ = yZ._setup;

    function qZ(ZZ) {
      yZ.ctx && yZ.masterGain ? ZZ() : vZ.push(ZZ)
    }

    function zZ() {
      for (; yZ._html5AudioPool.length < yZ.html5PoolSize;) {
        const ZZ = new Audio;
        ZZ._unlocked = !0, yZ._releaseHtml5Audio(ZZ)
      }
      for (const fZ of yZ._howls)
        if (!fZ._webAudio)
          for (const QZ of fZ._getSoundIds()) {
            var ZZ;
            const aZ = null === (ZZ = fZ._soundById(QZ)) || void 0 === ZZ ? void 0 : ZZ._node;
            aZ && !aZ._unlocked && (aZ._unlocked = !0, aZ.load())
          }
    }
    yZ._setup = function() {
      if (null === uZ || void 0 === uZ || uZ.call(this), yZ.ctx && yZ.masterGain && vZ.length > 0) {
        const fZ = vZ;
        vZ = [];
        for (const QZ of fZ) try {
          QZ()
        } catch (ZZ) {
          console.error("Audio output waiter failed", ZZ)
        }
      }
    }, (0, pZ.j)() && (yZ._unlockAudio = () => {
      const ZZ = yZ.ctx;
      if (yZ._audioUnlocked || !ZZ) return;
      yZ.autoUnlock = !1;
      const fZ = ZZ.createBuffer(1, 1, 22050);
      yZ._scratchBuffer = fZ;
      const QZ = new AbortController;
      let aZ = "afterPaint";
      const sZ = () => {
          var aZ;
          if (yZ._audioUnlocked) return;
          null === (aZ = yZ._autoResume) || void 0 === aZ || aZ.call(yZ);
          const sZ = ZZ.createBufferSource();
          sZ.buffer = fZ, sZ.connect(ZZ.destination), sZ.start(0), ZZ.resume().catch((() => {})), sZ.onended = () => {
            sZ.disconnect(0), yZ._audioUnlocked = !0, QZ.abort();
            for (const ZZ of yZ._howls) ZZ._emit("unlock")
          }
        },
        rZ = () => {
          zZ(), sZ()
        },
        NZ = fZ => {
          if (zZ(), "inTap" === aZ) {
            if ("running" === ZZ.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sZ()
          } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
            aZ = "inTap", sZ()
          })))
        };
      for (const GZ of ["touchstart", "touchend"]) document.addEventListener(GZ, rZ, {
        capture: !0,
        signal: QZ.signal
      });
      for (const GZ of pZ.b) document.addEventListener(GZ, NZ, {
        capture: !0,
        signal: QZ.signal
      })
    });
    let hZ = 0;
    const oZ = null === (aZ = yZ._autoSuspend) || void 0 === aZ ? void 0 : aZ.bind(sZ.Howler);

    function nZ() {
      WZ();
      const {
        ctx: ZZ,
        masterGain: fZ
      } = yZ;
      return ZZ && fZ ? {
        ctx: ZZ,
        destination: fZ,
        holdAwake: ZZ => {
          var fZ, QZ;
          (hZ += ZZ ? 1 : -1, ZZ) ? null === (fZ = yZ._autoResume) || void 0 === fZ || fZ.call(yZ): null === (QZ = yZ._autoSuspend) || void 0 === QZ || QZ.call(yZ)
        },
        sleep: () => {
          var fZ;
          if (hZ > 0 || "suspending" === yZ.state || "running" !== ZZ.state) return;
          JZ(), null === (fZ = yZ._autoSuspend) || void 0 === fZ || fZ.call(yZ);
          const QZ = yZ._suspendTimer;
          if (null === QZ || void 0 === QZ) return;
          clearTimeout(QZ), yZ._suspendTimer = null, yZ.state = "suspending";
          const aZ = () => {
            var ZZ, fZ;
            (yZ.state = "suspended", yZ._resumeAfterSuspend) && (delete yZ._resumeAfterSuspend, null === (ZZ = yZ._autoResume) || void 0 === ZZ || ZZ.call(yZ), null === (fZ = yZ._autoSuspend) || void 0 === fZ || fZ.call(yZ))
          };
          ZZ.suspend().then(aZ, aZ)
        },
        wake: cZ
      } : null
    }

    function JZ() {
      yZ._suspendTimer && (clearTimeout(yZ._suspendTimer), yZ._suspendTimer = null)
    }

    function cZ() {
      const ZZ = yZ.ctx;
      if (ZZ && "running" !== ZZ.state) {
        if ("suspending" === yZ.state) return yZ._resumeAfterSuspend = !0, void ZZ.resume().catch((() => {}));
        JZ(), ZZ.resume().then(AZ, (() => {}))
      }
    }

    function bZ() {
      "suspending" !== yZ.state ? AZ() : yZ._resumeAfterSuspend = !0
    }

    function AZ() {
      var ZZ;
      yZ.state = "running";
      for (const fZ of yZ._howls) fZ._emit("resume");
      null === (ZZ = yZ._autoSuspend) || void 0 === ZZ || ZZ.call(yZ)
    }

    function WZ() {
      var ZZ;
      (yZ.volume(), yZ.ctx && yZ.autoUnlock) && (null === (ZZ = yZ._unlockAudio) || void 0 === ZZ || ZZ.call(yZ))
    }
    oZ && (yZ._autoSuspend = () => hZ > 0 ? sZ.Howler : oZ()), Promise.all([QZ.e(263), QZ.e(262)]).then((() => QZ(13955))).catch((ZZ => {
      console.error("Button click sound failed to load", ZZ)
    }))
  },
  54685: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ,
      e: () => sZ
    });
    const aZ = ["recording", "freecam", "keyframe"];

    function sZ() {
      const ZZ = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ZZ[1]) << 32n | BigInt(ZZ[0])
    }
  },
  65941: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      HOLD_TIMEOUT_MS: () => IZ,
      ReplayViewer: () => KZ
    });
    var aZ = QZ(10648),
      sZ = QZ(43215),
      GZ = QZ(10673),
      pZ = QZ(43210),
      yZ = QZ(7643),
      rZ = QZ(8383),
      NZ = QZ(54685);
    class gZ {
      constructor() {
        this.asOpened = null, this.now = null, this.mark = null
      }
      get current() {
        return this.now
      }
      opening(ZZ) {
        this.asOpened = ZZ, this.now = null
      }
      opened(ZZ) {
        this.now = this.asOpened && {
          pG: this.asOpened.pG,
          whole: null === ZZ
        }, this.mark = ZZ
      }
      throughout() {
        return null === this.asOpened ? null : (this.now = {
          pG: this.asOpened.pG,
          whole: !0
        }, this.asOpened.pG)
      }
      markSet(ZZ) {
        var fZ, QZ;
        (null === ZZ || void 0 === ZZ ? void 0 : ZZ.inTick) === (null === (fZ = this.mark) || void 0 === fZ ? void 0 : fZ.inTick) && (null === ZZ || void 0 === ZZ ? void 0 : ZZ.outTick) === (null === (QZ = this.mark) || void 0 === QZ ? void 0 : QZ.outTick) || this.dropOverMark()
      }
      cropped() {
        this.dropOverMark()
      }
      dropOverMark() {
        var ZZ;
        !1 === (null === (ZZ = this.now) || void 0 === ZZ ? void 0 : ZZ.whole) && (this.now = null)
      }
    }
    const IZ = 1e4,
      CZ = new Set(["VK"]);
    class KZ {
      constructor(ZZ) {
        var fZ;
        this.deps = ZZ, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.following = new gZ, this.followThroughoutOnOpen = !1, this.lastView = null, this.now = void 0, this.now = null !== (fZ = ZZ.now) && void 0 !== fZ ? fZ : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== rZ.Hd.None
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
        return this.cropping ? aZ.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ZZ, fZ) {
        var QZ, pZ, yZ, NZ;
        const {
          client: gZ
        } = this.deps;
        if (!this.playback) {
          if (!gZ.setPlayback(!0)) throw new Error(aZ.e.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const IZ = this.epoch,
          CZ = (0, GZ.b)(ZZ, fZ);
        let KZ;
        try {
          var vZ;
          KZ = await gZ.open(ZZ, (() => (0, sZ.e)(ZZ, fZ)), null !== (vZ = null === CZ || void 0 === CZ ? void 0 : CZ.pG) && void 0 !== vZ ? vZ : null)
        } finally {
          this.loadingOpens--
        }
        if (IZ !== this.epoch && "reloading" !== KZ) throw new Error(aZ.e.coreStopped.text);
        if ("opening" !== KZ) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ZZ = function(ZZ) {
            switch (ZZ) {
              case "reloading":
                return null;
              case "stopped":
              case rZ.xd.ModuleTrap:
                return aZ.e.coreStopped;
              case rZ.xd.ModuleLoad:
                return aZ.e.viewerLoadFailed;
              case rZ.xd.TooLarge:
                return aZ.e.cantOpen
            }
          }(KZ);
          if (null === ZZ) return;
          throw new Error(ZZ.text)
        }
        return this.rejectSave(new Error(aZ.e.saveClosed.text)), this.fileName = null !== (QZ = null !== (pZ = fZ.fileName) && void 0 !== pZ ? pZ : null === (yZ = fZ.fileHandle) || void 0 === yZ ? void 0 : yZ.name) && void 0 !== QZ ? QZ : null, this.fileHandle = null !== (NZ = fZ.fileHandle) && void 0 !== NZ ? NZ : null, this.following.opening(CZ), this.followThroughoutOnOpen = !0 === (null === CZ || void 0 === CZ ? void 0 : CZ.whole) && !0 !== fZ.fromStart, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ZZ, fZ) => {
          this.pendingOpen = {
            resolve: ZZ,
            reject: fZ
          }
        }))
      }
      play() {
        this.holds.has("VK") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("VK")
      }
      seek(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const QZ = this.lastView;
        null !== QZ && (fZ || ZZ < QZ.oC) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ZZ, fZ)
      }
      setSpeed(ZZ) {
        this.deps.client.setSpeed(ZZ)
      }
      setCameraMode(ZZ) {
        this.deps.client.setCameraMode(ZZ)
      }
      cycleCameraMode() {
        const ZZ = this.lastView;
        null !== ZZ && ZZ.state !== rZ.Hd.None && this.setCameraMode(NZ.d[(NZ.d.indexOf(ZZ.cameraMode) + 1) % NZ.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ZZ) {
        this.edited(this.deps.client.setKeyframe(ZZ))
      }
      moveKeyframe(ZZ, fZ) {
        this.edited(this.deps.client.moveKeyframe(ZZ, fZ))
      }
      deleteKeyframes(ZZ, fZ) {
        this.edited(this.deps.client.deleteKeyframes(ZZ, fZ))
      }
      setMark(ZZ) {
        let {
          edit: fZ = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const QZ = this.deps.client.setMark(ZZ);
        QZ && !this.cropping && this.following.markSet(ZZ), fZ && this.edited(QZ)
      }
      playFromStart() {
        this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.seek(0, !0)
      }
      followThroughout() {
        const ZZ = this.following.throughout();
        null !== ZZ && this.deps.client.follow(ZZ)
      }
      crop(ZZ, fZ) {
        return !(fZ <= ZZ) && (null !== this.pendingSave ? (this.deps.notify(aZ.e.saveBusy), !1) : !!this.deps.client.crop(ZZ, fZ) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(aZ.e.saveBusy.text)) : new Promise(((ZZ, fZ) => {
          let QZ = null;
          const aZ = {
            resolve: fZ => {
              ZZ((0, GZ.e)(fZ, QZ))
            },
            reject: fZ
          };
          this.pendingSave = aZ, this.editsAtSave = this.edits, this.deps.client.save((0, NZ.e)()).then((ZZ => {
            this.pendingSave === aZ && (QZ = this.following.current, this.saveStarted(ZZ))
          }), (ZZ => {
            this.pendingSave === aZ && this.rejectSave(ZZ instanceof Error ? ZZ : new Error(String(ZZ)))
          }))
        }))
      }
      saveStarted(ZZ) {
        switch (ZZ) {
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
      markSaved(ZZ, fZ) {
        var QZ, aZ;
        this.fileHandle = ZZ, this.fileName = null !== (QZ = null !== (aZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.name) && void 0 !== aZ ? aZ : fZ) && void 0 !== QZ ? QZ : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(aZ.e.coreStopped.text)), this.rejectSave(new Error(aZ.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ZZ, fZ, QZ;
        const aZ = this.deps.client.view(),
          sZ = aZ !== this.lastView;
        this.lastView = aZ, this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.opening && null !== aZ && aZ.state !== rZ.Hd.None && aZ.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.followOpened(aZ), this.settleOpen(null), (0, yZ.f)()), this.cropAsked ? (this.cropAsked = !1, null !== aZ && aZ.state === rZ.Hd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== aZ && aZ.state !== rZ.Hd.Cropping && (this.cropRunning = !1, this.cropped()), this.settleFrames > 0 && this.settleFrames--;
        const GZ = 0 === this.settleFrames && 0 === (null !== (ZZ = null === (fZ = (QZ = this.deps).meshPending) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && GZ && this.release("opening"), this.holds.has("seek") && GZ && this.release("seek"), this.holds.has("crop") && !this.cropRunning && GZ && this.release("crop");
        const pZ = this.now();
        for (const [yZ, rZ] of this.holds) !CZ.has(yZ) && pZ - rZ >= IZ && this.release(yZ);
        this.saveRefused && !this.cropping && this.saveFailed(!1), sZ && this.deps.onChange()
      }
      followOpened(ZZ) {
        let {
          mark: fZ,
          oC: QZ
        } = ZZ;
        this.following.opened(fZ), null !== fZ && this.followThroughoutOnOpen && (this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.setMark(fZ, {
          edit: !1
        }), (QZ < fZ.inTick || QZ > fZ.outTick) && this.seek(QZ, !0))
      }
      cropped() {
        (0, yZ.f)(), this.following.cropped(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ZZ) {
        switch (ZZ.reason) {
          case rZ.xd.TooLarge:
            break;
          case rZ.xd.Open:
          case rZ.xd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const fZ = (0, pZ.d)(ZZ.version) ? aZ.e.replayTooOld : aZ.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(fZ), this.settleOpen(new Error(fZ.text));
            break
          }
          case rZ.xd.Crop:
            if (ZZ.code === rZ.ud.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(aZ.e.cropFailed);
            break;
          case rZ.xd.ModuleTrap:
          case rZ.xd.ModuleLoad:
          case rZ.xd.Port:
            this.moduleEnded(ZZ.reason === rZ.xd.ModuleTrap ? aZ.e.coreStopped : aZ.e.cantOpen);
            break;
          case rZ.xd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${ZZ.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(ZZ) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(ZZ), this.settleOpen(new Error(ZZ.text))
      }
      saveDone(ZZ) {
        const fZ = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === fZ || void 0 === fZ || fZ.resolve(ZZ)
      }
      saveFailed(ZZ) {
        this.rejectSave(new Error(ZZ ? aZ.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ZZ) {
        ZZ && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(aZ.e.cropBusy.text)) : this.deps.notify(aZ.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ZZ) {
        const fZ = this.pendingOpen;
        this.pendingOpen = null, null === ZZ ? null === fZ || void 0 === fZ || fZ.resolve() : null === fZ || void 0 === fZ || fZ.reject(ZZ)
      }
      rejectSave(ZZ) {
        const fZ = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === fZ || void 0 === fZ || fZ.reject(ZZ)
      }
      hold(ZZ) {
        const fZ = 0 === this.holds.size;
        this.holds.set(ZZ, this.now()), fZ && this.deps.setHoldDraws(!0)
      }
      release(ZZ) {
        this.holds.delete(ZZ) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  65932: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      MESH_TAIL_MS: () => VZ,
      PLAY_START_TIMEOUT_MS: () => UZ,
      startWasmReplayVideoExport: () => YZ
    });
    var aZ = QZ(2341),
      sZ = QZ(1782),
      GZ = QZ(74),
      pZ = QZ(1360),
      yZ = QZ.n(pZ),
      rZ = QZ(1909),
      NZ = QZ(1599),
      gZ = QZ(116);
    const IZ = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      CZ = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function KZ(ZZ) {
      return "webm" === ZZ ? IZ : CZ
    }

    function vZ(ZZ) {
      for (const fZ of ZZ)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(fZ)) return fZ;
      return null
    }

    function uZ(ZZ) {
      return null !== vZ(KZ(ZZ))
    }
    var qZ = QZ(1581),
      zZ = QZ(1395);
    const hZ = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function oZ() {
      return uZ("webm") ? "webm" : uZ("mp4") ? "mp4" : "webm"
    }

    function nZ(ZZ) {
      let {
        cards: fZ
      } = ZZ;
      return (0, zZ.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: fZ.map((ZZ => (0, zZ.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, zZ.jsx)(qZ.d, {
            level: 2,
            className: yZ()("ReplayVideoExportOptionCard", {
              Selected: ZZ.selected,
              Disabled: ZZ.disabled
            }),
            onClick: () => {
              ZZ.disabled || ZZ.onSelect()
            },
            children: (0, zZ.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, zZ.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: ZZ.label
              }), (0, zZ.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: ZZ.description
              })]
            })
          }), ZZ.disabled && ZZ.disabledReason && (0, zZ.jsx)(qZ.d, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: ZZ.disabledReason
          })]
        }, ZZ.id)))
      })
    }
    const JZ = (0, GZ.memo)((function(ZZ) {
      let {
        hasPlaybackMark: fZ,
        canIncludeUi: QZ,
        includeUiDisabledReason: aZ,
        selectionRef: sZ,
        closePopup: pZ
      } = ZZ;
      const yZ = uZ("webm") || uZ("mp4"),
        [IZ, CZ] = (0, GZ.useState)(oZ),
        [KZ, vZ] = (0, GZ.useState)(QZ),
        qZ = yZ && uZ(IZ);
      if (!yZ) {
        const ZZ = (0, gZ.isMobile)() ? "screen recording" : "OBS";
        return (0, zZ.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, zZ.jsx)(NZ.d, {
            children: "Can't export video"
          }), (0, zZ.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${ZZ}.`
          }), (0, zZ.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, zZ.jsx)(rZ.M, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                sZ.options = null, pZ()
              },
              children: "Close"
            })
          })]
        })
      }
      const JZ = fZ ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        cZ = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !KZ,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            vZ(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: KZ,
          disabled: !QZ,
          disabledReason: aZ,
          onSelect: () => {
            vZ(!0)
          }
        }],
        bZ = hZ.map((ZZ => {
          const fZ = uZ(ZZ.id);
          return {
            id: ZZ.id,
            label: ZZ.label,
            description: ZZ.description,
            selected: IZ === ZZ.id,
            disabled: !fZ,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              CZ(ZZ.id)
            }
          }
        }));
      return (0, zZ.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, zZ.jsx)(NZ.d, {
          children: "Export video?"
        }), (0, zZ.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: JZ
        }), (0, zZ.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, zZ.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, zZ.jsx)(nZ, {
            cards: cZ
          })]
        }), (0, zZ.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, zZ.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, zZ.jsx)(nZ, {
            cards: bZ
          })]
        }), (0, zZ.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, zZ.jsx)(rZ.k, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !qZ,
            onClick: () => {
              sZ.options = {
                format: IZ,
                includeUi: QZ && KZ
              }, pZ()
            },
            children: "Export"
          }), (0, zZ.jsx)(rZ.M, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              sZ.options = null, pZ()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var cZ = QZ(39784),
      bZ = QZ(10648),
      AZ = QZ(8451),
      WZ = QZ(7646),
      SZ = QZ(7643);
    let LZ = null;

    function eZ() {
      return function() {
        const ZZ = (0, SZ.e)();
        for (const {
            group: fZ,
            dataAttr: QZ
          }
          of WZ.h)
          if (QZ && ZZ[fZ]) return !0;
        return !1
      }() ? function() {
        var ZZ;
        return "function" === typeof(null === (ZZ = navigator.mediaDevices) || void 0 === ZZ ? void 0 : ZZ.getDisplayMedia)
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
    async function MZ(ZZ, fZ, QZ) {
      return ZZ ? async function() {
        const ZZ = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const fZ of ZZ.getAudioTracks()) fZ.stop(), ZZ.removeTrack(fZ);
        return ZZ
      }(): fZ().captureStream(Math.max(1, Math.round(QZ)))
    }
    var XZ = QZ(44601);
    let dZ = !1;

    function EZ(ZZ) {
      ZZ.holdInput(!1), (0, XZ.e)(!1)
    }
    async function tZ(ZZ) {
      var fZ, QZ;
      if ((0, XZ.d)() || dZ) return;
      const GZ = ZZ();
      if (!GZ) return;
      if (!(0, cZ.f)()) return void sZ.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: bZ.e.appCantSave.text,
        confirmText: "OK"
      });
      dZ = !0;
      let pZ = null;
      const yZ = GZ.playbackMarkInTick,
        {
          canIncludeUi: rZ,
          includeUiDisabledReason: NZ
        } = eZ();
      try {
        pZ = await async function(ZZ) {
          let {
            hasPlaybackMark: fZ,
            canIncludeUi: QZ,
            includeUiDisabledReason: aZ
          } = ZZ;
          const GZ = {
              options: null
            },
            pZ = sZ.NotificationProvider.showCustomPopup({
              body: ZZ => (0, zZ.jsx)(JZ, {
                hasPlaybackMark: fZ,
                canIncludeUi: QZ,
                includeUiDisabledReason: aZ,
                selectionRef: GZ,
                closePopup: ZZ
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await pZ.getResult() ? null : GZ.options
        }({
          hasPlaybackMark: null !== yZ,
          canIncludeUi: rZ,
          includeUiDisabledReason: NZ
        })
      } finally {
        dZ = !1
      }
      if (!pZ) return;
      const gZ = null !== (fZ = null === (QZ = GZ.startFailure) || void 0 === QZ ? void 0 : QZ.call(GZ)) && void 0 !== fZ ? fZ : null;
      if (null !== gZ) return void sZ.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: gZ
      });
      if (! function(ZZ) {
          return !(0, XZ.d)() && ((0, XZ.e)(!0), ZZ.holdInput(!0), !0)
        }(GZ)) return;
      let IZ = null;
      try {
        IZ = await MZ(pZ.includeUi, (() => GZ.canvas()), GZ.YC)
      } catch (SZ) {
        return console.error("Failed to create video stream for export", SZ), EZ(GZ), void sZ.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: SZ instanceof Error ? SZ.message : "Could not start capture."
        })
      }
      let CZ = null;
      const uZ = [];
      let qZ = null,
        hZ = null;
      try {
        var oZ, nZ, WZ;
        CZ = GZ.playbackSpeed(), GZ.closeViewer(), GZ.setPlaybackSpeed(1), GZ.pause(), GZ.seekToTick(null !== yZ && void 0 !== yZ ? yZ : 0);
        const ZZ = await async function() {
          const ZZ = AZ.Howler.masterGain;
          if (!AZ.Howler.ctx || !ZZ) return null;
          await AZ.Howler.ctx.resume();
          const fZ = AZ.Howler.ctx.createMediaStreamDestination();
          ZZ.connect(fZ), LZ = fZ;
          const [QZ] = fZ.stream.getAudioTracks();
          return null !== QZ && void 0 !== QZ ? QZ : null
        }();
        hZ = new MediaStream;
        for (const aZ of IZ.getVideoTracks()) hZ.addTrack(aZ);
        ZZ && hZ.addTrack(ZZ);
        const fZ = function(ZZ) {
          const fZ = vZ(KZ(ZZ));
          if (!fZ) throw new Error(`No MediaRecorder mime type available for ${ZZ}`);
          return fZ
        }(pZ.format);
        qZ = new MediaRecorder(hZ, {
          mimeType: fZ,
          videoBitsPerSecond: 8e6
        }), qZ.ondataavailable = ZZ => {
          ZZ.data.size > 0 && uZ.push(ZZ.data)
        };
        const QZ = new Promise((ZZ => {
          qZ.onstop = () => {
            ZZ()
          }
        }));
        await (null === (oZ = GZ.seekSettled) || void 0 === oZ ? void 0 : oZ.call(GZ));
        const [rZ] = IZ.getVideoTracks();
        qZ.start(250), GZ.play();
        const NZ = await
        function(ZZ, fZ, QZ) {
          return new Promise((aZ => {
            let sZ = !1;
            const GZ = ZZ => {
                sZ || (sZ = !0, yZ(), fZ.removeEventListener("ended", pZ), aZ(ZZ))
              },
              pZ = () => {
                GZ("captureLost")
              },
              yZ = ZZ.watchPlayback((() => {
                ZZ.isPlaying() || GZ("completed")
              }));
            fZ.addEventListener("ended", pZ), QZ.onerror = () => {
              GZ("recorderError")
            }, "ended" !== fZ.readyState ? ZZ.isPlaying() || GZ("completed") : GZ("captureLost")
          }))
        }(GZ, rZ, qZ);
        if (GZ.pause(), "inactive" !== qZ.state && qZ.stop(), await QZ, "captureLost" === NZ) return void sZ.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === NZ) return void sZ.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const gZ = null !== (nZ = null === (WZ = GZ.playbackFailure) || void 0 === WZ ? void 0 : WZ.call(GZ)) && void 0 !== nZ ? nZ : null;
        if (null !== gZ) return void sZ.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${gZ} Nothing was saved.`
        });
        const zZ = new Blob(uZ, {
          type: fZ
        });
        zZ.size > 0 ? (0, aZ.c)(zZ, function(ZZ, fZ) {
          const QZ = function(ZZ) {
            return "mp4" === ZZ ? "mp4" : "webm"
          }(fZ);
          if (ZZ) return `${ZZ.replace(/\.bloxdreplay$/i,"")}.${QZ}`;
          return `bloxd-replay-${Date.now()}.${QZ}`
        }(GZ.fileName(), pZ.format)) : sZ.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (SZ) {
        console.error("Replay video export failed", SZ), sZ.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: SZ instanceof Error ? SZ.message : "Something went wrong while exporting."
        })
      } finally {
        if (qZ && "inactive" !== qZ.state) try {
          qZ.stop()
        } catch (SZ) {
          console.error("Failed to stop MediaRecorder", SZ)
        }! function() {
          const ZZ = AZ.Howler.masterGain;
          if (LZ && ZZ) {
            try {
              ZZ.disconnect(LZ)
            } catch (SZ) {
              console.error("Failed to disconnect Howler export tee", SZ)
            }
            LZ = null
          } else LZ = null
        }();
        for (const ZZ of IZ.getTracks()) ZZ.stop();
        if (hZ)
          for (const ZZ of hZ.getTracks()) ZZ.stop();
        null !== CZ && GZ.setPlaybackSpeed(CZ), GZ.pause(), EZ(GZ), GZ.reopenViewer()
      }
    }
    var iZ = QZ(65941),
      HZ = QZ(8383),
      PZ = QZ(4556);
    const UZ = iZ.HOLD_TIMEOUT_MS + 5e3,
      kZ = 50,
      VZ = 200;

    function DZ(ZZ) {
      var fZ;
      return (null === (fZ = ZZ.view) || void 0 === fZ ? void 0 : fZ.state) === HZ.Hd.Cropping || ZZ.held.includes("crop")
    }

    function YZ(ZZ) {
      return tZ((() => function(ZZ) {
        var fZ, QZ, aZ, sZ, GZ, pZ;
        const yZ = ZZ.viewer(),
          rZ = null !== (fZ = null === yZ || void 0 === yZ ? void 0 : yZ.view) && void 0 !== fZ ? fZ : null,
          NZ = ZZ.canvas();
        if (!yZ || !rZ || rZ.state === HZ.Hd.None || 0 === rZ.totalTicks || !NZ || DZ(yZ)) return null;
        const gZ = null !== (QZ = ZZ.now) && void 0 !== QZ ? QZ : () => performance.now(),
          IZ = yZ.id,
          CZ = () => {
            const fZ = ZZ.viewer();
            return fZ === yZ && fZ.id === IZ && fZ.isOpen ? fZ : null
          },
          KZ = Math.min(null !== (aZ = null === (sZ = rZ.mark) || void 0 === sZ ? void 0 : sZ.outTick) && void 0 !== aZ ? aZ : 1 / 0, rZ.totalTicks - 1);
        let vZ = null,
          uZ = !1;
        const qZ = () => {
          var ZZ, fZ;
          return (null === (ZZ = CZ()) || void 0 === ZZ || null === (fZ = ZZ.view) || void 0 === fZ ? void 0 : fZ.state) === HZ.Hd.Playing
        };
        return {
          YC: HZ.Ud,
          playbackMarkInTick: null !== (GZ = null === (pZ = rZ.mark) || void 0 === pZ ? void 0 : pZ.inTick) && void 0 !== GZ ? GZ : null,
          startFailure: () => {
            const ZZ = CZ();
            return null === ZZ ? "Another replay opened. Export it again from there." : DZ(ZZ) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var ZZ, fZ;
            return null !== (ZZ = null === (fZ = CZ()) || void 0 === fZ ? void 0 : fZ.fileName) && void 0 !== ZZ ? ZZ : null
          },
          playbackSpeed: () => {
            var ZZ, fZ, QZ;
            return null !== (ZZ = null === (fZ = CZ()) || void 0 === fZ || null === (QZ = fZ.view) || void 0 === QZ ? void 0 : QZ.speed) && void 0 !== ZZ ? ZZ : 1
          },
          setPlaybackSpeed: ZZ => {
            var fZ;
            null === (fZ = CZ()) || void 0 === fZ || fZ.setSpeed(ZZ)
          },
          play: () => {
            var ZZ;
            uZ = !1, vZ = gZ(), null === (ZZ = CZ()) || void 0 === ZZ || ZZ.play()
          },
          pause: () => {
            var ZZ;
            null === (ZZ = CZ()) || void 0 === ZZ || ZZ.pause()
          },
          seekToTick: ZZ => {
            var fZ;
            null === (fZ = CZ()) || void 0 === fZ || fZ.seek(ZZ, !0)
          },
          seekSettled: () => new Promise((ZZ => {
            const fZ = setInterval((() => {
              const QZ = CZ();
              null === QZ ? (clearInterval(fZ), ZZ()) : QZ.held.includes("seek") || (clearInterval(fZ), setTimeout(ZZ, VZ))
            }), kZ)
          })),
          isPlaying: () => {
            var ZZ, fZ, QZ;
            return null !== vZ && null !== CZ() && (!!qZ() || !uZ && (null !== (ZZ = null === (fZ = CZ()) || void 0 === fZ || null === (QZ = fZ.view) || void 0 === QZ ? void 0 : QZ.oC) && void 0 !== ZZ ? ZZ : 0) < KZ && gZ() - vZ < UZ)
          },
          watchPlayback: fZ => {
            const QZ = ZZ.watchViewer((() => {
                uZ ||= null !== vZ && qZ(), fZ()
              })),
              aZ = setTimeout(fZ, UZ + 1);
            return () => {
              clearTimeout(aZ), QZ()
            }
          },
          playbackFailure: () => {
            var ZZ, fZ;
            const QZ = CZ();
            return null === QZ ? "The replay closed before the video finished." : (null !== (ZZ = null === (fZ = QZ.view) || void 0 === fZ ? void 0 : fZ.oC) && void 0 !== ZZ ? ZZ : 0) >= KZ ? null : uZ ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => NZ,
          closeViewer: () => {
            ZZ.requestViewer("close")
          },
          reopenViewer: () => {
            ZZ.requestViewer("open")
          },
          holdInput: PZ.f
        }
      }(ZZ)))
    }
  },
  10654: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => gZ,
      f: () => pZ,
      j: () => sZ,
      k: () => CZ
    });
    const aZ = {
      reason: "matchNotKept"
    };

    function sZ(ZZ) {
      return "object" === typeof ZZ && null !== ZZ && ZZ.reason === aZ.reason
    }
    const GZ = "replays/m/",
      pZ = 7776e6,
      yZ = "A-Za-z0-9_",
      rZ = new RegExp(`^${GZ.replace(/\//g,"\\/")}\\d{8}\\/[${yZ}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function NZ(ZZ) {
      return "string" === typeof ZZ && rZ.test(ZZ)
    }
    const gZ = /^[0-9A-Za-z_-]{1,24}$/;
    const IZ = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${rZ.source})|(${IZ.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function CZ(ZZ) {
      return NZ(ZZ) || function(ZZ) {
        return "string" === typeof ZZ && IZ.test(ZZ)
      }(ZZ)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);