export const id = 94;
export const ids = [86, 94, 135];
export const modules = {
  39999: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => cC,
      d: () => gC,
      e: () => kC,
      f: () => GC,
      i: () => yC
    });
    var IC = zC(119),
      wC = zC(2477);
    const cC = ".bloxdreplay",
      gC = "application/octet-stream";

    function yC() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${cC}`
    }

    function kC() {
      return !(0, IC.isMobileApp)()
    }

    function GC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yC();
      return (0, wC.e)(new Blob([CC], {
        type: gC
      }), FC), FC
    }
  },
  43414: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => nC,
      d: () => pC,
      f: () => MC
    });
    var IC = zC(467),
      wC = zC(53),
      cC = zC(11124);
    const gC = "replayFileKeptForReload",
      yC = "replayFileKeptForReloadAt",
      kC = "replayFileKeptForReloadTab",
      GC = 3e5,
      vC = 5e3;
    async function pC(CC, FC) {
      const zC = Date.now(),
        cC = {
          at: zC,
          bytes: CC,
          source: FC
        },
        GC = await Promise.race([(async () => await wC.h.setItem(yC, zC) && wC.h.setItem(gC, cC))(), (0, IC.I)(vC).then((() => !1))]);
      GC || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const pC = {
        at: zC,
        Kp: GC
      };
      wC.m.setItem(kC, pC)
    }

    function nC() {
      return null !== wC.m.getItem(kC)
    }
    async function MC() {
      var CC;
      const FC = wC.m.getItem(kC);
      null !== FC && wC.m.removeItem(kC);
      const zC = Date.now(),
        IC = await wC.h.getItem(yC),
        vC = null !== FC && zC - FC.at <= GC,
        pC = null !== FC && IC === FC.at;
      let nC = null;
      if (null !== IC && (pC || ("number" !== typeof IC || zC - IC > GC)) && (nC = vC && pC && FC.Kp ? await wC.h.getItem(gC) : null, await Promise.all([wC.h.removeItem(yC), wC.h.removeItem(gC)])), !vC) return null;
      if ((null === (CC = nC) || void 0 === CC ? void 0 : CC.at) !== FC.at) throw new Error(cC.d.replayNotKept.text);
      return {
        bytes: nC.bytes,
        source: nC.source
      }
    }
  },
  43412: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => IC,
      g: () => cC,
      k: () => wC
    });
    const IC = [9];

    function wC(CC) {
      return IC.includes(CC)
    }

    function cC(CC) {
      return null !== CC && CC >= 3 && CC < IC[0]
    }
  },
  8789: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      Howl: () => IC.Howl,
      Howler: () => IC.Howler,
      howlerOutput: () => pC,
      howlerResumed: () => OC,
      musicOutput: () => aC,
      readyAudioContext: () => xC,
      resumeHowler: () => RC,
      whenAudioOutput: () => SC
    });
    var IC = zC(8792),
      wC = zC(1252),
      cC = zC(1612);
    const gC = new WeakSet;

    function yC(CC, FC) {
      if (gC.has(CC)) return void(CC._state = "loading");
      const zC = "string" === typeof CC._src ? [CC._src] : CC._src,
        IC = () => {
          CC._src = zC.map(cC.k), FC()
        },
        wC = CC._webAudio && zC.length > 0 ? (0, cC.p)(zC[0]) : null;
      if (null === wC) return void IC();
      const yC = CC._state;
      CC._state = "loading", gC.add(CC);
      const kC = performance.now();
      wC.then((() => {
        if (gC.delete(CC), "loading" === CC._state) {
          if (CC._state = yC, performance.now() - kC > 1e3)
            for (const FC of CC._sounds) FC._muted ||= !FC._loop;
          IC()
        }
      }))
    }
    var kC, GC = zC(8014);
    const vC = IC.Howler,
      pC = vC;

    function nC() {
      var CC, FC;
      if (vC.ctx || !vC.usingWebAudio || "undefined" === typeof AudioContext || !(0, GC.m)()) return;
      const zC = navigator.audioSession;
      let IC;
      "auto" === (null === zC || void 0 === zC ? void 0 : zC.type) && (zC.type = "ambient");
      try {
        IC = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const wC = IC.createGain();
      wC.gain.setValueAtTime(vC._muted ? 0 : null !== (CC = vC._volume) && void 0 !== CC ? CC : 1, IC.currentTime), wC.connect(IC.destination), vC.ctx = IC, vC.masterGain = wC, null === (FC = vC._setup) || void 0 === FC || FC.call(vC)
    }
    vC._mobileUnloaded = !0;
    const MC = vC.volume.bind(IC.Howler);
    vC.volume = function() {
      return nC(), MC(...arguments)
    };
    const NC = vC.mute.bind(IC.Howler);
    vC.mute = CC => (nC(), NC(CC));
    const iC = IC.Howl.prototype,
      tC = iC.init;
    iC.init = function(CC) {
      return nC(), tC.call(this, CC)
    };
    const JC = iC.load;
    iC.load = function() {
      return yC(this, (() => {
        JC.call(this)
      })), this
    };
    let fC = [];
    const UC = vC._setup;

    function SC(CC) {
      vC.ctx && vC.masterGain ? CC() : fC.push(CC)
    }

    function PC() {
      for (; vC._html5AudioPool.length < vC.html5PoolSize;) {
        const CC = new Audio;
        CC._unlocked = !0, vC._releaseHtml5Audio(CC)
      }
      for (const FC of vC._howls)
        if (!FC._webAudio)
          for (const zC of FC._getSoundIds()) {
            var CC;
            const IC = null === (CC = FC._soundById(zC)) || void 0 === CC ? void 0 : CC._node;
            IC && !IC._unlocked && (IC._unlocked = !0, IC.load())
          }
    }
    vC._setup = function() {
      if (null === UC || void 0 === UC || UC.call(this), vC.ctx && vC.masterGain && fC.length > 0) {
        const FC = fC;
        fC = [];
        for (const zC of FC) try {
          zC()
        } catch (CC) {
          console.error("Audio output waiter failed", CC)
        }
      }
    }, (0, GC.m)() && (vC._unlockAudio = () => {
      const CC = vC.ctx;
      if (vC._audioUnlocked || !CC) return;
      vC.autoUnlock = !1;
      const FC = CC.createBuffer(1, 1, 22050);
      vC._scratchBuffer = FC;
      const zC = new AbortController;
      let IC = "afterPaint";
      const cC = () => {
          var IC;
          if (vC._audioUnlocked) return;
          null === (IC = vC._autoResume) || void 0 === IC || IC.call(vC);
          const wC = CC.createBufferSource();
          wC.buffer = FC, wC.connect(CC.destination), wC.start(0), CC.resume().catch((() => {})), wC.onended = () => {
            wC.disconnect(0), vC._audioUnlocked = !0, zC.abort();
            for (const CC of vC._howls) CC._emit("unlock")
          }
        },
        gC = () => {
          PC(), cC()
        },
        yC = FC => {
          if (PC(), "inTap" === IC) {
            if ("running" === CC.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), cC()
          } else "afterPaint" === IC && (IC = "queued", (0, wC.c)(FC.timeStamp, (() => {
            IC = "inTap", cC()
          })))
        };
      for (const wC of ["touchstart", "touchend"]) document.addEventListener(wC, gC, {
        capture: !0,
        signal: zC.signal
      });
      for (const wC of GC.e) document.addEventListener(wC, yC, {
        capture: !0,
        signal: zC.signal
      })
    });
    let WC = 0;
    const VC = null === (kC = vC._autoSuspend) || void 0 === kC ? void 0 : kC.bind(IC.Howler);

    function aC() {
      xC();
      const {
        ctx: CC,
        masterGain: FC
      } = vC;
      return CC && FC ? {
        ctx: CC,
        destination: FC,
        holdAwake: CC => {
          var FC, zC;
          (WC += CC ? 1 : -1, CC) ? null === (FC = vC._autoResume) || void 0 === FC || FC.call(vC): null === (zC = vC._autoSuspend) || void 0 === zC || zC.call(vC)
        },
        sleep: () => {
          var FC;
          if (WC > 0 || "suspending" === vC.state || "running" !== CC.state) return;
          HC(), null === (FC = vC._autoSuspend) || void 0 === FC || FC.call(vC);
          const zC = vC._suspendTimer;
          if (null === zC || void 0 === zC) return;
          clearTimeout(zC), vC._suspendTimer = null, vC.state = "suspending";
          const IC = () => {
            var CC, FC;
            (vC.state = "suspended", vC._resumeAfterSuspend) && (delete vC._resumeAfterSuspend, null === (CC = vC._autoResume) || void 0 === CC || CC.call(vC), null === (FC = vC._autoSuspend) || void 0 === FC || FC.call(vC))
          };
          CC.suspend().then(IC, IC)
        },
        wake: RC
      } : null
    }

    function HC() {
      vC._suspendTimer && (clearTimeout(vC._suspendTimer), vC._suspendTimer = null)
    }

    function RC() {
      const CC = vC.ctx;
      if (CC && "running" !== CC.state) {
        if ("suspending" === vC.state) return vC._resumeAfterSuspend = !0, void CC.resume().catch((() => {}));
        HC(), CC.resume().then(bC, (() => {}))
      }
    }

    function OC() {
      "suspending" !== vC.state ? bC() : vC._resumeAfterSuspend = !0
    }

    function bC() {
      var CC;
      vC.state = "running";
      for (const FC of vC._howls) FC._emit("resume");
      null === (CC = vC._autoSuspend) || void 0 === CC || CC.call(vC)
    }

    function xC() {
      var CC;
      (vC.volume(), vC.ctx && vC.autoUnlock) && (null === (CC = vC._unlockAudio) || void 0 === CC || CC.call(vC))
    }
    VC && (vC._autoSuspend = () => WC > 0 ? IC.Howler : VC()), Promise.all([zC.e(268), zC.e(267)]).then((() => zC(14443))).catch((CC => {
      console.error("Button click sound failed to load", CC)
    }))
  },
  65870: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      HOLD_TIMEOUT_MS: () => UC,
      ReplayViewer: () => WC
    });
    var IC = zC(11124),
      wC = zC(43414),
      cC = zC(11150),
      gC = zC(43412),
      yC = zC(7415),
      kC = zC(8707),
      GC = zC(54900),
      vC = zC(3995),
      pC = zC(3973),
      nC = zC(54907);
    class MC {
      constructor(CC, FC) {
        this.read = CC, this.changed = FC, this.items = [], this.lastTick = 0, this.file = null, this.cropStart = null
      }
      opening(CC) {
        this.file = CC, this.cropStart = null, this.items = [], this.changed()
      }
      opened(CC) {
        this.lastTick = CC - 1, this.items = null === this.file ? [] : this.read(this.file, this.lastTick), this.file = null, this.changed()
      }
      refused() {
        this.file = null
      }
      cropping(CC) {
        this.cropStart = CC
      }
      cropped(CC) {
        const FC = this.cropStart;
        this.cropStart = null, null !== FC && (this.lastTick = CC - 1, this.items = this.items.map((CC => ({
          ...CC,
          tn: CC.tn - FC
        }))).filter((CC => {
          let {
            tn: FC
          } = CC;
          return FC >= 0 && FC <= this.lastTick
        }))), this.changed()
      }
    }
    class NC {
      constructor() {
        this.timeline = new MC(((CC, FC) => (0, nC.i)(CC, FC).map(((CC, FC) => ({
          ...CC,
          id: FC
        })))), (() => {
          this.due = null, 0 === this.timeline.items.length && null !== pC.c.get() && pC.c.set([])
        })), this.due = null
      }
      at(CC) {
        var FC;
        const {
          items: zC
        } = this.timeline;
        let IC = null !== (FC = this.due) && void 0 !== FC ? FC : 0;
        for (; IC < zC.length && zC[IC].tn <= CC;) IC++;
        for (; IC > 0 && zC[IC - 1].tn > CC;) IC--;
        IC !== this.due && (this.due = IC, pC.c.set(zC.slice(Math.max(0, IC - vC.m), IC)))
      }
      withChat(CC) {
        return (0, nC.l)(CC, this.timeline.items, this.timeline.lastTick)
      }
    }
    var iC = zC(54921),
      tC = zC(37);
    class JC {
      constructor() {
        this.timeline = new MC(iC.f, (() => {
          this.jumped()
        })), this.shown = null
      }
      jumped() {
        this.shown = null
      }
      at(CC, FC) {
        const zC = this.shown;
        if (this.shown = CC, FC && null !== zC && zC !== CC)
          for (const {
              tn: wC,
              mark: cC
            }
            of this.timeline.items) {
            var IC;
            if (!(wC <= zC || wC > CC))
              if ("hit" === cC.type) tC.k.sp("replayHitmarker", {
                gC: cC.gC,
                screenPos: null !== (IC = cC.screenPos) && void 0 !== IC ? IC : void 0
              });
              else tC.k.sp("replayDamage", {
                direction: cC.direction
              })
          }
      }
      withMarks(CC) {
        return (0, iC.i)(CC, this.timeline.items, this.timeline.lastTick)
      }
    }
    class fC {
      constructor() {
        this.asOpened = null, this.now = null, this.mark = null
      }
      get current() {
        return this.now
      }
      opening(CC) {
        this.asOpened = CC, this.now = null
      }
      opened(CC) {
        this.now = this.asOpened && {
          Fw: this.asOpened.Fw,
          whole: null === CC
        }, this.mark = CC
      }
      throughout() {
        return null === this.asOpened ? null : (this.now = {
          Fw: this.asOpened.Fw,
          whole: !0
        }, this.asOpened.Fw)
      }
      markSet(CC) {
        var FC, zC;
        (null === CC || void 0 === CC ? void 0 : CC.inTick) === (null === (FC = this.mark) || void 0 === FC ? void 0 : FC.inTick) && (null === CC || void 0 === CC ? void 0 : CC.outTick) === (null === (zC = this.mark) || void 0 === zC ? void 0 : zC.outTick) || this.dropOverMark()
      }
      cropped() {
        this.dropOverMark()
      }
      dropOverMark() {
        var CC;
        !1 === (null === (CC = this.now) || void 0 === CC ? void 0 : CC.whole) && (this.now = null)
      }
    }
    const UC = 1e4,
      SC = new Set(["JN"]);

    function PC(CC) {
      switch (CC) {
        case "reloading":
          return null;
        case "stopped":
        case kC.id.ModuleTrap:
          return IC.d.coreStopped;
        case kC.id.ModuleLoad:
          return IC.d.viewerLoadFailed;
        case kC.id.TooLarge:
          return IC.d.cantOpen
      }
    }
    class WC {
      constructor(CC) {
        var FC;
        this.deps = CC, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.following = new fC, this.followThroughoutOnOpen = !1, this.lastView = null, this.hitMarks = new JC, this.chat = new NC, this.timelines = [this.hitMarks.timeline, this.chat.timeline], this.wasPlaying = !1, this.now = void 0, this.now = null !== (FC = CC.now) && void 0 !== FC ? FC : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== kC.sd.None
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
        return this.cropping ? IC.d.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(CC, FC) {
        var zC, gC, yC, kC;
        const {
          client: GC
        } = this.deps;
        if (!this.playback) {
          if (!GC.setPlayback(!0)) throw new Error(IC.d.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const vC = this.epoch,
          pC = (0, cC.d)(CC, FC);
        let nC;
        try {
          var MC;
          nC = await GC.open(CC, (() => (0, wC.d)(CC, FC)), null !== (MC = null === pC || void 0 === pC ? void 0 : pC.Fw) && void 0 !== MC ? MC : null)
        } finally {
          this.loadingOpens--
        }
        if (vC !== this.epoch && "reloading" !== nC) throw new Error(IC.d.coreStopped.text);
        if ("opening" !== nC) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const CC = PC(nC);
          if (null === CC) return;
          throw new Error(CC.text)
        }
        this.rejectSave(new Error(IC.d.saveClosed.text)), this.fileName = null !== (zC = null !== (gC = FC.fileName) && void 0 !== gC ? gC : null === (yC = FC.fileHandle) || void 0 === yC ? void 0 : yC.name) && void 0 !== zC ? zC : null, this.fileHandle = null !== (kC = FC.fileHandle) && void 0 !== kC ? kC : null, this.following.opening(pC);
        for (const IC of this.timelines) IC.opening(CC);
        return this.followThroughoutOnOpen = !0 === (null === pC || void 0 === pC ? void 0 : pC.whole) && !0 !== FC.fromStart, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((CC, FC) => {
          this.pendingOpen = {
            resolve: CC,
            reject: FC
          }
        }))
      }
      play() {
        if (!this.holds.has("JN")) {
          var CC;
          const {
            mark: FC,
            tn: zC
          } = null !== (CC = this.lastView) && void 0 !== CC ? CC : {};
          FC && void 0 !== zC && (zC < FC.inTick || zC >= FC.outTick) && this.hitMarks.jumped(), this.deps.client.play()
        }
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("JN")
      }
      seek(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const zC = this.lastView;
        null !== zC && (FC || CC < zC.tn) && (this.seekAsked = !0, this.hold("seek")), this.hitMarks.jumped(), this.deps.client.seek(CC, FC)
      }
      setSpeed(CC) {
        this.deps.client.setSpeed(CC)
      }
      setCameraMode(CC) {
        this.deps.client.setCameraMode(CC)
      }
      cycleCameraMode() {
        const CC = this.lastView;
        null !== CC && CC.state !== kC.sd.None && this.setCameraMode(GC.b[(GC.b.indexOf(CC.cameraMode) + 1) % GC.b.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(CC) {
        this.edited(this.deps.client.setKeyframe(CC))
      }
      moveKeyframe(CC, FC) {
        this.edited(this.deps.client.moveKeyframe(CC, FC))
      }
      deleteKeyframes(CC, FC) {
        this.edited(this.deps.client.deleteKeyframes(CC, FC))
      }
      setMark(CC) {
        let {
          edit: FC = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.hitMarks.jumped();
        const zC = this.deps.client.setMark(CC);
        zC && !this.cropping && this.following.markSet(CC), FC && this.edited(zC)
      }
      playFromStart() {
        this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.seek(0, !0)
      }
      followThroughout() {
        const CC = this.following.throughout();
        null !== CC && this.deps.client.follow(CC)
      }
      crop(CC, FC) {
        if (FC <= CC) return !1;
        if (null !== this.pendingSave) return this.deps.notify(IC.d.saveBusy), !1;
        if (!this.deps.client.crop(CC, FC)) return !1;
        if (!this.cropping)
          for (const zC of this.timelines) zC.cropping(CC);
        return this.cropAsked = !0, this.hold("crop"), !0
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(IC.d.saveBusy.text)) : new Promise(((CC, FC) => {
          let zC = null;
          const IC = {
            resolve: FC => {
              CC((0, cC.g)(this.hitMarks.withMarks(this.chat.withChat(FC)), zC))
            },
            reject: FC
          };
          this.pendingSave = IC, this.editsAtSave = this.edits, this.deps.client.save((0, GC.c)()).then((CC => {
            this.pendingSave === IC && (zC = this.following.current, this.saveStarted(CC))
          }), (CC => {
            this.pendingSave === IC && this.rejectSave(CC instanceof Error ? CC : new Error(String(CC)))
          }))
        }))
      }
      saveStarted(CC) {
        switch (CC) {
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
      markSaved(CC, FC) {
        var zC, IC;
        this.fileHandle = CC, this.fileName = null !== (zC = null !== (IC = null === CC || void 0 === CC ? void 0 : CC.name) && void 0 !== IC ? IC : FC) && void 0 !== zC ? zC : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(IC.d.coreStopped.text)), this.rejectSave(new Error(IC.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var CC, FC, zC;
        const IC = this.deps.client.view(),
          wC = IC !== this.lastView;
        if (this.lastView = IC, this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.opening && null !== IC && IC.state !== kC.sd.None && IC.totalTicks > 0) {
          this.opening = !1, this.settleFrames = 2;
          for (const CC of this.timelines) CC.opened(IC.totalTicks);
          this.followOpened(IC), this.settleOpen(null), (0, yC.c)()
        }
        if (this.cropAsked ? (this.cropAsked = !1, null !== IC && this.showsCropRunning(IC) ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== IC && !this.showsCropRunning(IC) && (this.cropRunning = !1, this.cropped()), null !== IC && !this.opening) {
          const CC = IC.state === kC.sd.Playing,
            FC = (CC || this.wasPlaying) && "recording" === IC.cameraMode && null === this.following.current;
          this.wasPlaying = CC, this.hitMarks.at(IC.tn, FC), IC.state !== kC.sd.None && this.chat.at(IC.tn)
        }
        this.settleFrames > 0 && this.settleFrames--;
        const cC = 0 === this.settleFrames && 0 === (null !== (CC = null === (FC = (zC = this.deps).meshPending) || void 0 === FC ? void 0 : FC.call(zC)) && void 0 !== CC ? CC : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && cC && this.release("opening"), this.holds.has("seek") && cC && this.release("seek"), this.holds.has("crop") && !this.cropRunning && cC && this.release("crop");
        const gC = this.now();
        for (const [yC, kC] of this.holds) !SC.has(yC) && gC - kC >= UC && this.release(yC);
        this.saveRefused && !this.cropping && this.saveFailed(!1), wC && this.deps.onChange()
      }
      followOpened(CC) {
        let {
          mark: FC,
          tn: zC
        } = CC;
        this.following.opened(FC), null !== FC && this.followThroughoutOnOpen && (this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.setMark(FC, {
          edit: !1
        }), (zC < FC.inTick || zC > FC.outTick) && this.seek(zC, !0))
      }
      showsCropRunning(CC) {
        let {
          state: FC,
          totalTicks: zC
        } = CC;
        return FC === kC.sd.Cropping || FC === kC.sd.Loading && zC === this.hitMarks.timeline.lastTick + 1
      }
      cropped() {
        (0, yC.c)(), this.following.cropped();
        for (const zC of this.timelines) {
          var CC, FC;
          zC.cropped(null !== (CC = null === (FC = this.lastView) || void 0 === FC ? void 0 : FC.totalTicks) && void 0 !== CC ? CC : 0)
        }
        this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(CC) {
        switch (CC.reason) {
          case kC.id.TooLarge:
            break;
          case kC.id.Open:
          case kC.id.NothingStaged: {
            this.opening = !1;
            for (const CC of this.timelines) CC.refused();
            this.release("opening");
            const FC = (0, gC.g)(CC.version) ? IC.d.replayTooOld : IC.d.cantOpen;
            null === this.pendingOpen && this.deps.notify(FC), this.settleOpen(new Error(FC.text));
            break
          }
          case kC.id.Crop:
            if (CC.code === kC.gd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(IC.d.cropFailed);
            break;
          case kC.id.ModuleTrap:
          case kC.id.ModuleLoad:
          case kC.id.Port:
            this.moduleEnded(CC.reason === kC.id.ModuleTrap ? IC.d.coreStopped : IC.d.cantOpen);
            break;
          case kC.id.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${CC.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(CC) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(CC), this.settleOpen(new Error(CC.text))
      }
      saveDone(CC) {
        const FC = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === FC || void 0 === FC || FC.resolve(CC)
      }
      saveFailed(CC) {
        this.rejectSave(new Error(CC ? IC.d.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(CC) {
        CC && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(IC.d.cropBusy.text)) : this.deps.notify(IC.d.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(CC) {
        const FC = this.pendingOpen;
        this.pendingOpen = null, null === CC ? null === FC || void 0 === FC || FC.resolve() : null === FC || void 0 === FC || FC.reject(CC)
      }
      rejectSave(CC) {
        const FC = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === FC || void 0 === FC || FC.reject(CC)
      }
      hold(CC) {
        const FC = 0 === this.holds.size;
        this.holds.set(CC, this.now()), FC && this.deps.setHoldDraws(!0)
      }
      release(CC) {
        this.holds.delete(CC) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  44889: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => VC,
      f: () => MC,
      i: () => SC,
      l: () => WC,
      p: () => PC,
      t: () => aC
    });
    var IC = zC(968),
      wC = zC(29),
      cC = zC(37),
      gC = zC(6803),
      yC = zC(1701),
      kC = zC(39913),
      GC = zC(1046),
      vC = zC(119),
      pC = zC(965);

    function nC(CC, FC) {
      return {
        sampleCount: CC.antiAliasing ? 4 : 1,
        n: (0, gC.z)(CC.pixelScale, FC),
        pixelated: (0, gC.v)(CC.pixelSmoothing)
      }
    }

    function MC() {
      var CC;
      const FC = (0, gC.G)(),
        zC = nC(wC.b.get("clientEscMenuOptions"), FC);
      return zC.sampleCount > 1 && (0, kC.d)() && (zC.sampleCount = 1), zC.n = null !== (CC = (0, kC.A)()) && void 0 !== CC ? CC : zC.n, IC.m.includes((0, vC.getSoftwareRenderer)()) && (zC.sampleCount = 1, zC.n = Math.max(zC.n, (0, gC.z)(pC.n.pixelScale, FC))), zC
    }
    let NC = null,
      iC = null;
    const tC = new Set;
    let JC = null;

    function fC() {
      for (const CC of tC) CC()
    }

    function UC() {
      if (null === NC) {
        const CC = document.createElement("div");
        CC.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", CC.setAttribute("aria-hidden", "true"), document.body.append(CC), iC = CC, NC = new gC.b(CC, fC)
      }
      return NC
    }

    function SC(CC) {
      const FC = (0, gC.h)(),
        [zC, IC] = UC().size(FC);
      return (0, gC.e)(zC, IC, FC, CC.n)
    }

    function PC(CC) {
      var FC, zC, IC, wC;
      const cC = (0, gC.h)(),
        [kC, GC] = UC().size(cC);
      if (kC <= 0 || GC <= 0) return null;
      const vC = (0, gC.e)(kC, GC, cC, MC().n);
      return (0, gC.c)(CC, vC), CC.style.left = `${null!==(FC=null===(zC=JC)||void 0===zC?void 0:zC.rect.left)&&void 0!==FC?FC:0}px`, CC.style.top = `${null!==(IC=null===(wC=JC)||void 0===wC?void 0:wC.rect.top)&&void 0!==IC?IC:0}px`, (0, yC.Hb)(CC.style, JC), vC
    }

    function WC(CC) {
      JC = CC, UC(), (0, yC.yb)(iC.style, CC, ""), fC()
    }

    function VC(CC, FC) {
      CC.style.imageRendering = (0, gC.J)(FC.pixelated)
    }

    function aC(CC, FC) {
      const zC = (0, cC.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          VC(CC, MC()), FC()
        })),
        IC = (0, kC.T)(FC),
        wC = (0, GC.r)(FC);
      return UC(), tC.add(FC), () => {
        zC(), IC(), wC(), tC.delete(FC)
      }
    }
  },
  65865: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      MESH_TAIL_MS: () => iF,
      PLAY_START_TIMEOUT_MS: () => MF,
      startWasmReplayVideoExport: () => fF
    });
    var IC = zC(2477),
      wC = zC(1874),
      cC = zC(81),
      gC = zC(1420),
      yC = zC.n(gC),
      kC = zC(1992),
      GC = zC(1692),
      vC = zC(2365),
      pC = zC(119);
    const nC = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      MC = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function NC(CC) {
      return "webm" === CC ? nC : MC
    }

    function iC(CC) {
      for (const FC of CC)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(FC)) return FC;
      return null
    }

    function tC(CC) {
      return null !== iC(NC(CC))
    }

    function JC(CC) {
      const FC = iC(NC(CC));
      if (!FC) throw new Error(`No MediaRecorder mime type available for ${CC}`);
      return FC
    }

    function fC(CC) {
      return "mp4" === CC ? "mp4" : "webm"
    }
    var UC = zC(1644),
      SC = zC(1449);
    const PC = [{
        id: "webm",
        label: "WebM",
        description: "Usually less screen tearing, but may not play in all media players."
      }, {
        id: "mp4",
        label: "MP4",
        description: "Works in more players, but may show graphical glitches on some devices."
      }],
      WC = [{
        id: "high",
        label: "High",
        description: "For high-end devices."
      }, {
        id: "standard",
        label: "Standard",
        description: null
      }];

    function VC() {
      return tC("webm") ? "webm" : tC("mp4") ? "mp4" : "webm"
    }
    async function aC(CC) {
      let {
        hasPlaybackMark: FC,
        canIncludeUi: zC,
        includeUiDisabledReason: IC,
        canHighQuality: cC
      } = CC;
      const gC = {
          options: null
        },
        yC = wC.NotificationProvider.showCustomPopup({
          body: CC => (0, SC.jsx)(RC, {
            hasPlaybackMark: FC,
            canIncludeUi: zC,
            includeUiDisabledReason: IC,
            canHighQuality: cC,
            selectionRef: gC,
            closePopup: CC
          }),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0,
          unlockPointerKey: "replayVideoExportOptions"
        });
      return "notificationTornDown" === await yC.getResult() ? null : gC.options
    }

    function HC(CC) {
      let {
        cards: FC
      } = CC;
      return (0, SC.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: FC.map((CC => (0, SC.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, SC.jsx)(UC.d, {
            level: 2,
            className: yC()("ReplayVideoExportOptionCard", {
              Selected: CC.selected,
              Disabled: CC.disabled
            }),
            "data-click-sound": CC.disabled ? void 0 : "on",
            onClick: () => {
              CC.disabled || CC.onSelect()
            },
            children: (0, SC.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, SC.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: CC.label
              }), null !== CC.description && (0, SC.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: CC.description
              })]
            })
          }), CC.disabled && CC.disabledReason && (0, SC.jsx)(UC.d, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: CC.disabledReason
          })]
        }, CC.id)))
      })
    }
    const RC = (0, cC.memo)((function(CC) {
      let {
        hasPlaybackMark: FC,
        canIncludeUi: zC,
        includeUiDisabledReason: IC,
        canHighQuality: wC,
        selectionRef: gC,
        closePopup: nC
      } = CC;
      const MC = tC("webm") || tC("mp4"),
        [NC, iC] = (0, cC.useState)(VC),
        [JC, fC] = (0, cC.useState)(zC),
        [UC, aC] = (0, cC.useState)("standard"),
        RC = MC && tC(NC),
        OC = (0, cC.useRef)(null),
        bC = (0, vC.j)(OC, "y");
      if (!MC) {
        const CC = (0, pC.isMobile)() ? "screen recording" : "OBS";
        return (0, SC.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, SC.jsx)(GC.c, {
            children: "Can't export video"
          }), (0, SC.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${CC}.`
          }), (0, SC.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, SC.jsx)(kC.V, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                gC.options = null, nC()
              },
              children: "Close"
            })
          })]
        })
      }
      const xC = FC ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        ZC = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !JC,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            fC(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: JC,
          disabled: !zC,
          disabledReason: IC,
          onSelect: () => {
            fC(!0)
          }
        }],
        EC = PC.map((CC => {
          const FC = tC(CC.id);
          return {
            id: CC.id,
            label: CC.label,
            description: CC.description,
            selected: NC === CC.id,
            disabled: !FC,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              iC(CC.id)
            }
          }
        })),
        QC = WC.map((CC => ({
          ...CC,
          selected: UC === CC.id,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            aC(CC.id)
          }
        })));
      return (0, SC.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, SC.jsx)(GC.c, {
          children: "Export video?"
        }), (0, SC.jsxs)("div", {
          ref: OC,
          className: yC()("ReplayVideoExportOptionsScroll", {
            MoreAbove: bC.before,
            MoreBelow: bC.after
          }),
          children: [(0, SC.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: xC
          }), (0, SC.jsxs)("div", {
            className: "ReplayVideoExportOptionsSection",
            children: [(0, SC.jsx)("div", {
              className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
              children: "UI"
            }), (0, SC.jsx)(HC, {
              cards: ZC
            })]
          }), (0, SC.jsxs)("div", {
            className: "ReplayVideoExportOptionsSection",
            children: [(0, SC.jsx)("div", {
              className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
              children: "Format"
            }), (0, SC.jsx)(HC, {
              cards: EC
            })]
          }), wC && (0, SC.jsxs)("div", {
            className: "ReplayVideoExportOptionsSection",
            children: [(0, SC.jsx)("div", {
              className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
              children: "Quality"
            }), (0, SC.jsx)(HC, {
              cards: QC
            })]
          })]
        }), (0, SC.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, SC.jsx)(kC.q, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !RC,
            onClick: () => {
              gC.options = {
                format: NC,
                includeUi: zC && JC,
                quality: UC
              }, nC()
            },
            children: "Export"
          }), (0, SC.jsx)(kC.V, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              gC.options = null, nC()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var OC = zC(39999),
      bC = zC(11124),
      xC = zC(8789),
      ZC = zC(7419),
      EC = zC(7415);
    let QC = null;

    function DC() {
      var CC;
      return "function" === typeof(null === (CC = navigator.mediaDevices) || void 0 === CC ? void 0 : CC.getDisplayMedia)
    }

    function uC() {
      const CC = (0, EC.b)();
      for (const {
          group: FC,
          dataAttr: zC
        }
        of ZC.g)
        if (zC && CC[FC]) return !0;
      return !1
    }
    async function qC() {
      const CC = xC.Howler.masterGain;
      if (!xC.Howler.ctx || !CC) return null;
      await xC.Howler.ctx.resume();
      const FC = xC.Howler.ctx.createMediaStreamDestination();
      CC.connect(FC), QC = FC;
      const [zC] = FC.stream.getAudioTracks();
      return null !== zC && void 0 !== zC ? zC : null
    }

    function dC() {
      const CC = xC.Howler.masterGain;
      if (QC && CC) {
        try {
          CC.disconnect(QC)
        } catch (FC) {
          console.error("Failed to disconnect Howler export tee", FC)
        }
        QC = null
      } else QC = null
    }
    async function hC(CC) {
      const FC = await navigator.mediaDevices.getDisplayMedia({
        video: {
          frameRate: {
            ideal: CC
          }
        },
        audio: !1,
        preferCurrentTab: !0,
        selfBrowserSurface: "include"
      });
      for (const zC of FC.getAudioTracks()) zC.stop(), FC.removeTrack(zC);
      return FC
    }

    function TC(CC) {
      var FC, zC;
      const {
        width: IC = 0,
        height: wC = 0
      } = null !== (FC = null === (zC = CC.getVideoTracks()[0]) || void 0 === zC ? void 0 : zC.getSettings()) && void 0 !== FC ? FC : {};
      return IC > 0 && wC > 0 ? {
        width: IC,
        height: wC
      } : null
    }
    const BC = 34;

    function XC() {
      let CC = null,
        FC = 1e3 / 60,
        zC = 1 / 0;
      return IC => {
        null !== CC && (FC += (Math.min(IC - CC, BC) - FC) / 16), CC = IC, zC++;
        const wC = Math.max(1, Math.floor(1e3 / 60 / FC + .45));
        return !(zC < wC) && (zC = 0, !0)
      }
    }

    function mC(CC, FC) {
      const zC = CC.captureStream(0),
        [IC] = zC.getVideoTracks(),
        wC = [IC, zC].find((CC => void 0 !== CC && "requestFrame" in CC));
      if (void 0 === wC) return null === IC || void 0 === IC || IC.stop(), CC.captureStream(60);
      const cC = XC(),
        gC = FC((() => {
          "ended" === IC.readyState ? gC() : cC(performance.now()) && wC.requestFrame()
        }));
      return zC
    }
    async function LC(CC, FC, zC, IC) {
      return CC ? hC(zC) : null === IC ? FC().captureStream(Math.max(1, Math.round(zC))) : mC(FC(), IC)
    }
    var lC = zC(44825);
    const eC = 60,
      sC = 1080,
      jC = 8e6,
      KC = 16e6,
      YC = 32e6;

    function rC(CC, FC) {
      if ("standard" === CC) return jC;
      const zC = null === FC ? 1 : FC.width * FC.height / 2073600;
      return Math.min(YC, Math.max(jC, Math.round(KC * zC)))
    }
    var AC = zC(3348),
      oC = zC(968);

    function CF(CC) {
      const FC = oC.m.includes((0, pC.getSoftwareRenderer)());
      return !(0, AC.e)() && !FC && !CC.drawsCoarsely()
    }
    let FF = !1;

    function zF(CC) {
      return !(0, lC.e)() && ((0, lC.h)(!0), CC.holdInput(!0), !0)
    }

    function IF(CC) {
      CC.releaseDrawSize(), CC.holdInput(!1), (0, lC.h)(!1)
    }

    function wF(CC, FC, zC) {
      return new Promise((IC => {
        let wC = !1;
        const cC = CC => {
            wC || (wC = !0, yC(), FC.removeEventListener("ended", gC), IC(CC))
          },
          gC = () => {
            cC("captureLost")
          },
          yC = CC.watchPlayback((() => {
            CC.isPlaying() || cC("completed")
          }));
        FC.addEventListener("ended", gC), zC.onerror = () => {
          cC("recorderError")
        }, "ended" !== FC.readyState ? CC.isPlaying() || cC("completed") : cC("captureLost")
      }))
    }

    function cF(CC, FC) {
      const zC = fC(FC);
      if (CC) {
        return `${CC.replace(/\.bloxdreplay$/i,"")}.${zC}`
      }
      return `bloxd-replay-${Date.now()}.${zC}`
    }
    async function gF(CC) {
      var FC, zC;
      if ((0, lC.e)() || FF) return;
      const cC = CC();
      if (!cC) return;
      if (!(0, OC.e)()) return void wC.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: bC.d.appCantSave.text,
        confirmText: "OK"
      });
      FF = !0;
      let gC = null;
      const yC = cC.playbackMarkInTick,
        {
          canIncludeUi: kC,
          includeUiDisabledReason: GC
        } = uC() ? DC() ? {
          canIncludeUi: !0,
          includeUiDisabledReason: null
        } : {
          canIncludeUi: !1,
          includeUiDisabledReason: "Not supported on this device"
        } : {
          canIncludeUi: !1,
          includeUiDisabledReason: "No UI to include"
        };
      try {
        gC = await aC({
          hasPlaybackMark: null !== yC,
          canIncludeUi: kC,
          includeUiDisabledReason: GC,
          canHighQuality: CF(cC)
        })
      } finally {
        FF = !1
      }
      if (!gC) return;
      const vC = null !== (FC = null === (zC = cC.startFailure) || void 0 === zC ? void 0 : zC.call(cC)) && void 0 !== FC ? FC : null;
      if (null !== vC) return void wC.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: vC
      });
      if (!zF(cC)) return;
      const pC = CF(cC) ? gC.quality : "standard",
        {
          includeUi: nC
        } = gC;
      let MC = null,
        NC = null;
      try {
        nC || (NC = cC.holdDrawSize("high" === pC ? sC : 0)), MC = await LC(nC, (() => cC.canvas()), "high" === pC ? eC : cC.sn, "high" === pC ? cC.watchDraws : null)
      } catch (HC) {
        return console.error("Failed to create video stream for export", HC), IF(cC), void wC.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: HC instanceof Error ? HC.message : "Could not start capture."
        })
      }
      let iC = null;
      const tC = [];
      let fC = null,
        UC = null;
      try {
        var SC, PC, WC, VC;
        iC = cC.playbackSpeed(), cC.closeViewer(), cC.setPlaybackSpeed(1), cC.pause(), cC.seekToTick(null !== yC && void 0 !== yC ? yC : 0);
        const CC = await qC();
        UC = new MediaStream;
        for (const IC of MC.getVideoTracks()) UC.addTrack(IC);
        CC && UC.addTrack(CC);
        const FC = JC(gC.format);
        fC = new MediaRecorder(UC, {
          mimeType: FC,
          videoBitsPerSecond: rC(pC, null !== (SC = NC) && void 0 !== SC ? SC : TC(MC))
        }), fC.ondataavailable = CC => {
          CC.data.size > 0 && tC.push(CC.data)
        };
        const zC = new Promise((CC => {
          fC.onstop = () => {
            CC()
          }
        }));
        await (null === (PC = cC.seekSettled) || void 0 === PC ? void 0 : PC.call(cC));
        const [kC] = MC.getVideoTracks();
        fC.start(250), cC.play();
        const GC = await wF(cC, kC, fC);
        if (cC.pause(), "inactive" !== fC.state && fC.stop(), await zC, "captureLost" === GC) return void wC.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === GC) return void wC.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const vC = null !== (WC = null === (VC = cC.playbackFailure) || void 0 === VC ? void 0 : VC.call(cC)) && void 0 !== WC ? WC : null;
        if (null !== vC) return void wC.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${vC} Nothing was saved.`
        });
        const nC = new Blob(tC, {
          type: FC
        });
        nC.size > 0 ? (0, IC.e)(nC, cF(cC.fileName(), gC.format)) : wC.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (HC) {
        console.error("Replay video export failed", HC), wC.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: HC instanceof Error ? HC.message : "Something went wrong while exporting."
        })
      } finally {
        if (fC && "inactive" !== fC.state) try {
          fC.stop()
        } catch (HC) {
          console.error("Failed to stop MediaRecorder", HC)
        }
        dC();
        for (const CC of MC.getTracks()) CC.stop();
        if (UC)
          for (const CC of UC.getTracks()) CC.stop();
        null !== iC && cC.setPlaybackSpeed(iC), cC.pause(), IF(cC), cC.reopenViewer()
      }
    }
    var yF = zC(65870),
      kF = zC(8707),
      GF = zC(5082),
      vF = zC(39931),
      pF = zC(44889),
      nF = zC(6803);
    const MF = yF.HOLD_TIMEOUT_MS + 5e3,
      NF = 50,
      iF = 200;

    function tF(CC) {
      var FC;
      return (null === (FC = CC.view) || void 0 === FC ? void 0 : FC.state) === kF.sd.Cropping || CC.held.includes("crop")
    }

    function JF(CC) {
      var FC, zC, IC, wC, cC, gC;
      const yC = CC.viewer(),
        kC = null !== (FC = null === yC || void 0 === yC ? void 0 : yC.view) && void 0 !== FC ? FC : null,
        GC = CC.canvas();
      if (!yC || !kC || kC.state === kF.sd.None || 0 === kC.totalTicks || !GC || tF(yC)) return null;
      const vC = null !== (zC = CC.now) && void 0 !== zC ? zC : () => performance.now(),
        nC = yC.id,
        MC = () => {
          const FC = CC.viewer();
          return FC === yC && FC.id === nC && FC.isOpen ? FC : null
        },
        NC = Math.min(null !== (IC = null === (wC = kC.mark) || void 0 === wC ? void 0 : wC.outTick) && void 0 !== IC ? IC : 1 / 0, kC.totalTicks - 1);
      let iC = null,
        tC = !1;
      const JC = () => {
        var CC, FC;
        return (null === (CC = MC()) || void 0 === CC || null === (FC = CC.view) || void 0 === FC ? void 0 : FC.state) === kF.sd.Playing
      };
      return {
        sn: kF.Md,
        playbackMarkInTick: null !== (cC = null === (gC = kC.mark) || void 0 === gC ? void 0 : gC.inTick) && void 0 !== cC ? cC : null,
        startFailure: () => {
          const CC = MC();
          return null === CC ? "Another replay opened. Export it again from there." : tF(CC) ? "Wait for the crop to finish, then export again." : null
        },
        fileName: () => {
          var CC, FC;
          return null !== (CC = null === (FC = MC()) || void 0 === FC ? void 0 : FC.fileName) && void 0 !== CC ? CC : null
        },
        playbackSpeed: () => {
          var CC, FC, zC;
          return null !== (CC = null === (FC = MC()) || void 0 === FC || null === (zC = FC.view) || void 0 === zC ? void 0 : zC.speed) && void 0 !== CC ? CC : 1
        },
        setPlaybackSpeed: CC => {
          var FC;
          null === (FC = MC()) || void 0 === FC || FC.setSpeed(CC)
        },
        play: () => {
          var CC;
          tC = !1, iC = vC(), null === (CC = MC()) || void 0 === CC || CC.play()
        },
        pause: () => {
          var CC;
          null === (CC = MC()) || void 0 === CC || CC.pause()
        },
        seekToTick: CC => {
          var FC;
          null === (FC = MC()) || void 0 === FC || FC.seek(CC, !0)
        },
        seekSettled: () => new Promise((CC => {
          const FC = setInterval((() => {
            const zC = MC();
            null === zC ? (clearInterval(FC), CC()) : zC.held.includes("seek") || (clearInterval(FC), setTimeout(CC, iF))
          }), NF)
        })),
        isPlaying: () => {
          var CC, FC, zC;
          return null !== iC && null !== MC() && (!!JC() || !tC && (null !== (CC = null === (FC = MC()) || void 0 === FC || null === (zC = FC.view) || void 0 === zC ? void 0 : zC.tn) && void 0 !== CC ? CC : 0) < NC && vC() - iC < MF)
        },
        watchPlayback: FC => {
          const zC = CC.watchViewer((() => {
              tC ||= null !== iC && JC(), FC()
            })),
            IC = setTimeout(FC, MF + 1);
          return () => {
            clearTimeout(IC), zC()
          }
        },
        playbackFailure: () => {
          var CC, FC;
          const zC = MC();
          return null === zC ? "The replay closed before the video finished." : (null !== (CC = null === (FC = zC.view) || void 0 === FC ? void 0 : FC.tn) && void 0 !== CC ? CC : 0) >= NC ? null : tC ? "The replay stopped before the video finished." : "The replay didn't start playing."
        },
        canvas: () => GC,
        watchDraws: FC => {
          var zC, IC;
          return null !== (zC = null === (IC = CC.captureHost()) || void 0 === IC ? void 0 : IC.onFrameDrawn(FC)) && void 0 !== zC ? zC : () => {}
        },
        drawsCoarsely: () => !(0, pC.isMobile)() && (0, pF.f)().n > (0, nF.z)(1, (0, nF.G)()),
        holdDrawSize: FC => {
          const zC = CC.captureHost();
          return null === zC ? null : (0, vF.c)(zC, GC.getBoundingClientRect().width, (0, pC.isMobile)() ? 0 : FC)
        },
        releaseDrawSize: vF.i,
        closeViewer: () => {
          CC.requestViewer("close")
        },
        reopenViewer: () => {
          CC.requestViewer("open")
        },
        holdInput: GF.f
      }
    }

    function fF(CC) {
      return gF((() => JF(CC)))
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);