export const id = 94;
export const ids = [86, 94, 135];
export const modules = {
  40296: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      d: () => dU,
      h: () => sU,
      j: () => hU,
      l: () => HU
    });
    var EU = aU(106),
      cU = aU(2489);
    const XU = ".bloxdreplay",
      dU = "application/octet-stream";

    function HU() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${XU}`
    }

    function sU() {
      return !(0, EU.isMobileApp)()
    }

    function hU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HU();
      return (0, cU.e)(new Blob([UU], {
        type: dU
      }), pU), pU
    }
  },
  43666: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => AU,
      f: () => vU,
      j: () => nU
    });
    var EU = aU(455),
      cU = aU(43),
      XU = aU(11029);
    const dU = "replayFileKeptForReload",
      HU = "replayFileKeptForReloadAt",
      sU = "replayFileKeptForReloadTab",
      hU = 3e5,
      DU = 5e3;
    async function vU(UU, pU) {
      const aU = Date.now(),
        XU = {
          at: aU,
          bytes: UU,
          source: pU
        },
        hU = await Promise.race([(async () => await cU.f.setItem(HU, aU) && cU.f.setItem(dU, XU))(), (0, EU.N)(DU).then((() => !1))]);
      hU || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const vU = {
        at: aU,
        pA: hU
      };
      cU.j.setItem(sU, vU)
    }

    function AU() {
      return null !== cU.j.getItem(sU)
    }
    async function nU() {
      var UU;
      const pU = cU.j.getItem(sU);
      null !== pU && cU.j.removeItem(sU);
      const aU = Date.now(),
        EU = await cU.f.getItem(HU),
        DU = null !== pU && aU - pU.at <= hU,
        vU = null !== pU && EU === pU.at;
      let AU = null;
      if (null !== EU && (vU || ("number" !== typeof EU || aU - EU > hU)) && (AU = DU && vU && pU.pA ? await cU.f.getItem(dU) : null, await Promise.all([cU.f.removeItem(HU), cU.f.removeItem(dU)])), !DU) return null;
      if ((null === (UU = AU) || void 0 === UU ? void 0 : UU.at) !== pU.at) throw new Error(XU.b.replayNotKept.text);
      return {
        bytes: AU.bytes,
        source: AU.source
      }
    }
  },
  43664: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU,
      g: () => XU,
      k: () => cU
    });
    const EU = [9];

    function cU(UU) {
      return EU.includes(UU)
    }

    function XU(UU) {
      return null !== UU && UU >= 3 && UU < EU[0]
    }
  },
  8734: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      Howl: () => EU.Howl,
      Howler: () => EU.Howler,
      howlerOutput: () => vU,
      howlerResumed: () => PU,
      musicOutput: () => lU,
      readyAudioContext: () => ZU,
      resumeHowler: () => FU,
      whenAudioOutput: () => TU
    });
    var EU = aU(8739),
      cU = aU(1203),
      XU = aU(1618);
    const dU = new WeakSet;

    function HU(UU, pU) {
      if (dU.has(UU)) return void(UU._state = "loading");
      const aU = "string" === typeof UU._src ? [UU._src] : UU._src,
        EU = () => {
          UU._src = aU.map(XU.i), pU()
        },
        cU = UU._webAudio && aU.length > 0 ? (0, XU.l)(aU[0]) : null;
      if (null === cU) return void EU();
      const HU = UU._state;
      UU._state = "loading", dU.add(UU);
      const sU = performance.now();
      cU.then((() => {
        if (dU.delete(UU), "loading" === UU._state) {
          if (UU._state = HU, performance.now() - sU > 1e3)
            for (const pU of UU._sounds) pU._muted ||= !pU._loop;
          EU()
        }
      }))
    }
    var sU, hU = aU(8009);
    const DU = EU.Howler,
      vU = DU;

    function AU() {
      var UU, pU;
      if (DU.ctx || !DU.usingWebAudio || "undefined" === typeof AudioContext || !(0, hU.m)()) return;
      const aU = navigator.audioSession;
      let EU;
      "auto" === (null === aU || void 0 === aU ? void 0 : aU.type) && (aU.type = "ambient");
      try {
        EU = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const cU = EU.createGain();
      cU.gain.setValueAtTime(DU._muted ? 0 : null !== (UU = DU._volume) && void 0 !== UU ? UU : 1, EU.currentTime), cU.connect(EU.destination), DU.ctx = EU, DU.masterGain = cU, null === (pU = DU._setup) || void 0 === pU || pU.call(DU)
    }
    DU._mobileUnloaded = !0;
    const nU = DU.volume.bind(EU.Howler);
    DU.volume = function() {
      return AU(), nU(...arguments)
    };
    const MU = DU.mute.bind(EU.Howler);
    DU.mute = UU => (AU(), MU(UU));
    const KU = EU.Howl.prototype,
      VU = KU.init;
    KU.init = function(UU) {
      return AU(), VU.call(this, UU)
    };
    const bU = KU.load;
    KU.load = function() {
      return HU(this, (() => {
        bU.call(this)
      })), this
    };
    let CU = [];
    const rU = DU._setup;

    function TU(UU) {
      DU.ctx && DU.masterGain ? UU() : CU.push(UU)
    }

    function fU() {
      for (; DU._html5AudioPool.length < DU.html5PoolSize;) {
        const UU = new Audio;
        UU._unlocked = !0, DU._releaseHtml5Audio(UU)
      }
      for (const pU of DU._howls)
        if (!pU._webAudio)
          for (const aU of pU._getSoundIds()) {
            var UU;
            const EU = null === (UU = pU._soundById(aU)) || void 0 === UU ? void 0 : UU._node;
            EU && !EU._unlocked && (EU._unlocked = !0, EU.load())
          }
    }
    DU._setup = function() {
      if (null === rU || void 0 === rU || rU.call(this), DU.ctx && DU.masterGain && CU.length > 0) {
        const pU = CU;
        CU = [];
        for (const aU of pU) try {
          aU()
        } catch (UU) {
          console.error("Audio output waiter failed", UU)
        }
      }
    }, (0, hU.m)() && (DU._unlockAudio = () => {
      const UU = DU.ctx;
      if (DU._audioUnlocked || !UU) return;
      DU.autoUnlock = !1;
      const pU = UU.createBuffer(1, 1, 22050);
      DU._scratchBuffer = pU;
      const aU = new AbortController;
      let EU = "afterPaint";
      const XU = () => {
          var EU;
          if (DU._audioUnlocked) return;
          null === (EU = DU._autoResume) || void 0 === EU || EU.call(DU);
          const cU = UU.createBufferSource();
          cU.buffer = pU, cU.connect(UU.destination), cU.start(0), UU.resume().catch((() => {})), cU.onended = () => {
            cU.disconnect(0), DU._audioUnlocked = !0, aU.abort();
            for (const UU of DU._howls) UU._emit("unlock")
          }
        },
        dU = () => {
          fU(), XU()
        },
        HU = pU => {
          if (fU(), "inTap" === EU) {
            if ("running" === UU.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), XU()
          } else "afterPaint" === EU && (EU = "queued", (0, cU.b)(pU.timeStamp, (() => {
            EU = "inTap", XU()
          })))
        };
      for (const cU of ["touchstart", "touchend"]) document.addEventListener(cU, dU, {
        capture: !0,
        signal: aU.signal
      });
      for (const cU of hU.c) document.addEventListener(cU, HU, {
        capture: !0,
        signal: aU.signal
      })
    });
    let WU = 0;
    const qU = null === (sU = DU._autoSuspend) || void 0 === sU ? void 0 : sU.bind(EU.Howler);

    function lU() {
      ZU();
      const {
        ctx: UU,
        masterGain: pU
      } = DU;
      return UU && pU ? {
        ctx: UU,
        destination: pU,
        holdAwake: UU => {
          var pU, aU;
          (WU += UU ? 1 : -1, UU) ? null === (pU = DU._autoResume) || void 0 === pU || pU.call(DU): null === (aU = DU._autoSuspend) || void 0 === aU || aU.call(DU)
        },
        sleep: () => {
          var pU;
          if (WU > 0 || "suspending" === DU.state || "running" !== UU.state) return;
          RU(), null === (pU = DU._autoSuspend) || void 0 === pU || pU.call(DU);
          const aU = DU._suspendTimer;
          if (null === aU || void 0 === aU) return;
          clearTimeout(aU), DU._suspendTimer = null, DU.state = "suspending";
          const EU = () => {
            var UU, pU;
            (DU.state = "suspended", DU._resumeAfterSuspend) && (delete DU._resumeAfterSuspend, null === (UU = DU._autoResume) || void 0 === UU || UU.call(DU), null === (pU = DU._autoSuspend) || void 0 === pU || pU.call(DU))
          };
          UU.suspend().then(EU, EU)
        },
        wake: FU
      } : null
    }

    function RU() {
      DU._suspendTimer && (clearTimeout(DU._suspendTimer), DU._suspendTimer = null)
    }

    function FU() {
      const UU = DU.ctx;
      if (UU && "running" !== UU.state) {
        if ("suspending" === DU.state) return DU._resumeAfterSuspend = !0, void UU.resume().catch((() => {}));
        RU(), UU.resume().then(IU, (() => {}))
      }
    }

    function PU() {
      "suspending" !== DU.state ? IU() : DU._resumeAfterSuspend = !0
    }

    function IU() {
      var UU;
      DU.state = "running";
      for (const pU of DU._howls) pU._emit("resume");
      null === (UU = DU._autoSuspend) || void 0 === UU || UU.call(DU)
    }

    function ZU() {
      var UU;
      (DU.volume(), DU.ctx && DU.autoUnlock) && (null === (UU = DU._unlockAudio) || void 0 === UU || UU.call(DU))
    }
    qU && (DU._autoSuspend = () => WU > 0 ? EU.Howler : qU()), Promise.all([aU.e(268), aU.e(267)]).then((() => aU(14377))).catch((UU => {
      console.error("Button click sound failed to load", UU)
    }))
  },
  66527: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      HOLD_TIMEOUT_MS: () => rU,
      ReplayViewer: () => WU
    });
    var EU = aU(11029),
      cU = aU(43666),
      XU = aU(11048),
      dU = aU(43664),
      HU = aU(7404),
      sU = aU(8668),
      hU = aU(55255),
      DU = aU(3977),
      vU = aU(3952),
      AU = aU(55260);
    class nU {
      constructor(UU, pU) {
        this.read = UU, this.changed = pU, this.items = [], this.lastTick = 0, this.file = null, this.cropStart = null
      }
      opening(UU) {
        this.file = UU, this.cropStart = null, this.items = [], this.changed()
      }
      opened(UU) {
        this.lastTick = UU - 1, this.items = null === this.file ? [] : this.read(this.file, this.lastTick), this.file = null, this.changed()
      }
      refused() {
        this.file = null
      }
      cropping(UU) {
        this.cropStart = UU
      }
      cropped(UU) {
        const pU = this.cropStart;
        this.cropStart = null, null !== pU && (this.lastTick = UU - 1, this.items = this.items.map((UU => ({
          ...UU,
          rA: UU.rA - pU
        }))).filter((UU => {
          let {
            rA: pU
          } = UU;
          return pU >= 0 && pU <= this.lastTick
        }))), this.changed()
      }
    }
    class MU {
      constructor() {
        this.timeline = new nU(((UU, pU) => (0, AU.f)(UU, pU).map(((UU, pU) => ({
          ...UU,
          id: pU
        })))), (() => {
          this.due = null, 0 === this.timeline.items.length && null !== vU.e.get() && vU.e.set([])
        })), this.due = null
      }
      at(UU) {
        var pU;
        const {
          items: aU
        } = this.timeline;
        let EU = null !== (pU = this.due) && void 0 !== pU ? pU : 0;
        for (; EU < aU.length && aU[EU].rA <= UU;) EU++;
        for (; EU > 0 && aU[EU - 1].rA > UU;) EU--;
        EU !== this.due && (this.due = EU, vU.e.set(aU.slice(Math.max(0, EU - DU.j), EU)))
      }
      withChat(UU) {
        return (0, AU.j)(UU, this.timeline.items, this.timeline.lastTick)
      }
    }
    var KU = aU(55274),
      VU = aU(31);
    class bU {
      constructor() {
        this.timeline = new nU(KU.f, (() => {
          this.jumped()
        })), this.shown = null
      }
      jumped() {
        this.shown = null
      }
      at(UU, pU) {
        const aU = this.shown;
        if (this.shown = UU, pU && null !== aU && aU !== UU)
          for (const {
              rA: cU,
              mark: XU
            }
            of this.timeline.items) {
            var EU;
            if (!(cU <= aU || cU > UU))
              if ("hit" === XU.type) VU.n.Ov("replayHitmarker", {
                dU: XU.dU,
                screenPos: null !== (EU = XU.screenPos) && void 0 !== EU ? EU : void 0
              });
              else VU.n.Ov("replayDamage", {
                direction: XU.direction
              })
          }
      }
      withMarks(UU) {
        return (0, KU.j)(UU, this.timeline.items, this.timeline.lastTick)
      }
    }
    class CU {
      constructor() {
        this.asOpened = null, this.now = null, this.mark = null
      }
      get current() {
        return this.now
      }
      opening(UU) {
        this.asOpened = UU, this.now = null
      }
      opened(UU) {
        this.now = this.asOpened && {
          Uc: this.asOpened.Uc,
          whole: null === UU
        }, this.mark = UU
      }
      throughout() {
        return null === this.asOpened ? null : (this.now = {
          Uc: this.asOpened.Uc,
          whole: !0
        }, this.asOpened.Uc)
      }
      markSet(UU) {
        var pU, aU;
        (null === UU || void 0 === UU ? void 0 : UU.inTick) === (null === (pU = this.mark) || void 0 === pU ? void 0 : pU.inTick) && (null === UU || void 0 === UU ? void 0 : UU.outTick) === (null === (aU = this.mark) || void 0 === aU ? void 0 : aU.outTick) || this.dropOverMark()
      }
      cropped() {
        this.dropOverMark()
      }
      dropOverMark() {
        var UU;
        !1 === (null === (UU = this.now) || void 0 === UU ? void 0 : UU.whole) && (this.now = null)
      }
    }
    const rU = 1e4,
      TU = new Set(["EM"]);

    function fU(UU) {
      switch (UU) {
        case "reloading":
          return null;
        case "stopped":
        case sU.Fd.ModuleTrap:
          return EU.b.coreStopped;
        case sU.Fd.ModuleLoad:
          return EU.b.viewerLoadFailed;
        case sU.Fd.TooLarge:
          return EU.b.cantOpen
      }
    }
    class WU {
      constructor(UU) {
        var pU;
        this.deps = UU, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.following = new CU, this.followThroughoutOnOpen = !1, this.lastView = null, this.hitMarks = new bU, this.chat = new MU, this.timelines = [this.hitMarks.timeline, this.chat.timeline], this.wasPlaying = !1, this.now = void 0, this.now = null !== (pU = UU.now) && void 0 !== pU ? pU : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== sU.Md.None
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
        return this.cropping ? EU.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(UU, pU) {
        var aU, dU, HU, sU;
        const {
          client: hU
        } = this.deps;
        if (!this.playback) {
          if (!hU.setPlayback(!0)) throw new Error(EU.b.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const DU = this.epoch,
          vU = (0, XU.c)(UU, pU);
        let AU;
        try {
          var nU;
          AU = await hU.open(UU, (() => (0, cU.f)(UU, pU)), null !== (nU = null === vU || void 0 === vU ? void 0 : vU.Uc) && void 0 !== nU ? nU : null)
        } finally {
          this.loadingOpens--
        }
        if (DU !== this.epoch && "reloading" !== AU) throw new Error(EU.b.coreStopped.text);
        if ("opening" !== AU) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const UU = fU(AU);
          if (null === UU) return;
          throw new Error(UU.text)
        }
        this.rejectSave(new Error(EU.b.saveClosed.text)), this.fileName = null !== (aU = null !== (dU = pU.fileName) && void 0 !== dU ? dU : null === (HU = pU.fileHandle) || void 0 === HU ? void 0 : HU.name) && void 0 !== aU ? aU : null, this.fileHandle = null !== (sU = pU.fileHandle) && void 0 !== sU ? sU : null, this.following.opening(vU);
        for (const EU of this.timelines) EU.opening(UU);
        return this.followThroughoutOnOpen = !0 === (null === vU || void 0 === vU ? void 0 : vU.whole) && !0 !== pU.fromStart, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((UU, pU) => {
          this.pendingOpen = {
            resolve: UU,
            reject: pU
          }
        }))
      }
      play() {
        if (!this.holds.has("EM")) {
          var UU;
          const {
            mark: pU,
            rA: aU
          } = null !== (UU = this.lastView) && void 0 !== UU ? UU : {};
          pU && void 0 !== aU && (aU < pU.inTick || aU >= pU.outTick) && this.hitMarks.jumped(), this.deps.client.play()
        }
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("EM")
      }
      seek(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aU = this.lastView;
        null !== aU && (pU || UU < aU.rA) && (this.seekAsked = !0, this.hold("seek")), this.hitMarks.jumped(), this.deps.client.seek(UU, pU)
      }
      setSpeed(UU) {
        this.deps.client.setSpeed(UU)
      }
      setCameraMode(UU) {
        this.deps.client.setCameraMode(UU)
      }
      cycleCameraMode() {
        const UU = this.lastView;
        null !== UU && UU.state !== sU.Md.None && this.setCameraMode(hU.e[(hU.e.indexOf(UU.cameraMode) + 1) % hU.e.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(UU) {
        this.edited(this.deps.client.setKeyframe(UU))
      }
      moveKeyframe(UU, pU) {
        this.edited(this.deps.client.moveKeyframe(UU, pU))
      }
      deleteKeyframes(UU, pU) {
        this.edited(this.deps.client.deleteKeyframes(UU, pU))
      }
      setMark(UU) {
        let {
          edit: pU = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.hitMarks.jumped();
        const aU = this.deps.client.setMark(UU);
        aU && !this.cropping && this.following.markSet(UU), pU && this.edited(aU)
      }
      playFromStart() {
        this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.seek(0, !0)
      }
      followThroughout() {
        const UU = this.following.throughout();
        null !== UU && this.deps.client.follow(UU)
      }
      crop(UU, pU) {
        if (pU <= UU) return !1;
        if (null !== this.pendingSave) return this.deps.notify(EU.b.saveBusy), !1;
        if (!this.deps.client.crop(UU, pU)) return !1;
        if (!this.cropping)
          for (const aU of this.timelines) aU.cropping(UU);
        return this.cropAsked = !0, this.hold("crop"), !0
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(EU.b.saveBusy.text)) : new Promise(((UU, pU) => {
          let aU = null;
          const EU = {
            resolve: pU => {
              UU((0, XU.g)(this.hitMarks.withMarks(this.chat.withChat(pU)), aU))
            },
            reject: pU
          };
          this.pendingSave = EU, this.editsAtSave = this.edits, this.deps.client.save((0, hU.g)()).then((UU => {
            this.pendingSave === EU && (aU = this.following.current, this.saveStarted(UU))
          }), (UU => {
            this.pendingSave === EU && this.rejectSave(UU instanceof Error ? UU : new Error(String(UU)))
          }))
        }))
      }
      saveStarted(UU) {
        switch (UU) {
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
      markSaved(UU, pU) {
        var aU, EU;
        this.fileHandle = UU, this.fileName = null !== (aU = null !== (EU = null === UU || void 0 === UU ? void 0 : UU.name) && void 0 !== EU ? EU : pU) && void 0 !== aU ? aU : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(EU.b.coreStopped.text)), this.rejectSave(new Error(EU.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var UU, pU, aU;
        const EU = this.deps.client.view(),
          cU = EU !== this.lastView;
        if (this.lastView = EU, this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.opening && null !== EU && EU.state !== sU.Md.None && EU.totalTicks > 0) {
          this.opening = !1, this.settleFrames = 2;
          for (const UU of this.timelines) UU.opened(EU.totalTicks);
          this.followOpened(EU), this.settleOpen(null), (0, HU.i)()
        }
        if (this.cropAsked ? (this.cropAsked = !1, null !== EU && this.showsCropRunning(EU) ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== EU && !this.showsCropRunning(EU) && (this.cropRunning = !1, this.cropped()), null !== EU && !this.opening) {
          const UU = EU.state === sU.Md.Playing,
            pU = (UU || this.wasPlaying) && "recording" === EU.cameraMode && null === this.following.current;
          this.wasPlaying = UU, this.hitMarks.at(EU.rA, pU), EU.state !== sU.Md.None && this.chat.at(EU.rA)
        }
        this.settleFrames > 0 && this.settleFrames--;
        const XU = 0 === this.settleFrames && 0 === (null !== (UU = null === (pU = (aU = this.deps).meshPending) || void 0 === pU ? void 0 : pU.call(aU)) && void 0 !== UU ? UU : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && XU && this.release("opening"), this.holds.has("seek") && XU && this.release("seek"), this.holds.has("crop") && !this.cropRunning && XU && this.release("crop");
        const dU = this.now();
        for (const [HU, sU] of this.holds) !TU.has(HU) && dU - sU >= rU && this.release(HU);
        this.saveRefused && !this.cropping && this.saveFailed(!1), cU && this.deps.onChange()
      }
      followOpened(UU) {
        let {
          mark: pU,
          rA: aU
        } = UU;
        this.following.opened(pU), null !== pU && this.followThroughoutOnOpen && (this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.setMark(pU, {
          edit: !1
        }), (aU < pU.inTick || aU > pU.outTick) && this.seek(aU, !0))
      }
      showsCropRunning(UU) {
        let {
          state: pU,
          totalTicks: aU
        } = UU;
        return pU === sU.Md.Cropping || pU === sU.Md.Loading && aU === this.hitMarks.timeline.lastTick + 1
      }
      cropped() {
        (0, HU.i)(), this.following.cropped();
        for (const aU of this.timelines) {
          var UU, pU;
          aU.cropped(null !== (UU = null === (pU = this.lastView) || void 0 === pU ? void 0 : pU.totalTicks) && void 0 !== UU ? UU : 0)
        }
        this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(UU) {
        switch (UU.reason) {
          case sU.Fd.TooLarge:
            break;
          case sU.Fd.Open:
          case sU.Fd.NothingStaged: {
            this.opening = !1;
            for (const UU of this.timelines) UU.refused();
            this.release("opening");
            const pU = (0, dU.g)(UU.version) ? EU.b.replayTooOld : EU.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(pU), this.settleOpen(new Error(pU.text));
            break
          }
          case sU.Fd.Crop:
            if (UU.code === sU.Bd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(EU.b.cropFailed);
            break;
          case sU.Fd.ModuleTrap:
          case sU.Fd.ModuleLoad:
          case sU.Fd.Port:
            this.moduleEnded(UU.reason === sU.Fd.ModuleTrap ? EU.b.coreStopped : EU.b.cantOpen);
            break;
          case sU.Fd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${UU.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(UU) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(UU), this.settleOpen(new Error(UU.text))
      }
      saveDone(UU) {
        const pU = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === pU || void 0 === pU || pU.resolve(UU)
      }
      saveFailed(UU) {
        this.rejectSave(new Error(UU ? EU.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(UU) {
        UU && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(EU.b.cropBusy.text)) : this.deps.notify(EU.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(UU) {
        const pU = this.pendingOpen;
        this.pendingOpen = null, null === UU ? null === pU || void 0 === pU || pU.resolve() : null === pU || void 0 === pU || pU.reject(UU)
      }
      rejectSave(UU) {
        const pU = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === pU || void 0 === pU || pU.reject(UU)
      }
      hold(UU) {
        const pU = 0 === this.holds.size;
        this.holds.set(UU, this.now()), pU && this.deps.setHoldDraws(!0)
      }
      release(UU) {
        this.holds.delete(UU) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  45129: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => qU,
      g: () => nU,
      i: () => TU,
      j: () => WU,
      k: () => fU,
      l: () => lU
    });
    var EU = aU(926),
      cU = aU(28),
      XU = aU(31),
      dU = aU(6806),
      HU = aU(1715),
      sU = aU(40223),
      hU = aU(1007),
      DU = aU(106),
      vU = aU(924);

    function AU(UU, pU) {
      return {
        sampleCount: UU.antiAliasing ? 4 : 1,
        n: (0, dU.B)(UU.pixelScale, pU),
        pixelated: (0, dU.x)(UU.pixelSmoothing)
      }
    }

    function nU() {
      var UU;
      const pU = (0, dU.L)(),
        aU = AU(cU.e.get("clientEscMenuOptions"), pU);
      return aU.sampleCount > 1 && (0, sU.e)() && (aU.sampleCount = 1), aU.n = null !== (UU = (0, sU.z)()) && void 0 !== UU ? UU : aU.n, EU.g.includes((0, DU.getSoftwareRenderer)()) && (aU.sampleCount = 1, aU.n = Math.max(aU.n, (0, dU.B)(vU.p.pixelScale, pU))), aU
    }
    let MU = null,
      KU = null;
    const VU = new Set;
    let bU = null;

    function CU() {
      for (const UU of VU) UU()
    }

    function rU() {
      if (null === MU) {
        const UU = document.createElement("div");
        UU.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", UU.setAttribute("aria-hidden", "true"), document.body.append(UU), KU = UU, MU = new dU.e(UU, CU)
      }
      return MU
    }

    function TU(UU) {
      const pU = (0, dU.m)(),
        [aU, EU] = rU().size(pU);
      return (0, dU.i)(aU, EU, pU, UU.n)
    }

    function fU(UU) {
      var pU, aU, EU, cU;
      const XU = (0, dU.m)(),
        [sU, hU] = rU().size(XU);
      if (sU <= 0 || hU <= 0) return null;
      const DU = (0, dU.i)(sU, hU, XU, nU().n);
      return (0, dU.g)(UU, DU), UU.style.left = `${null!==(pU=null===(aU=bU)||void 0===aU?void 0:aU.rect.left)&&void 0!==pU?pU:0}px`, UU.style.top = `${null!==(EU=null===(cU=bU)||void 0===cU?void 0:cU.rect.top)&&void 0!==EU?EU:0}px`, (0, HU.Nb)(UU.style, bU), DU
    }

    function WU(UU) {
      bU = UU, rU(), (0, HU.Db)(KU.style, UU, ""), CU()
    }

    function qU(UU, pU) {
      UU.style.imageRendering = (0, dU.M)(pU.pixelated)
    }

    function lU(UU, pU) {
      const aU = (0, XU.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          qU(UU, nU()), pU()
        })),
        EU = (0, sU.K)(pU),
        cU = (0, hU.p)(pU);
      return rU(), VU.add(pU), () => {
        aU(), EU(), cU(), VU.delete(pU)
      }
    }
  },
  66520: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      MESH_TAIL_MS: () => Kp,
      PLAY_START_TIMEOUT_MS: () => np,
      startWasmReplayVideoExport: () => Cp
    });
    var EU = aU(2489),
      cU = aU(1897),
      XU = aU(76),
      dU = aU(1423),
      HU = aU.n(dU),
      sU = aU(2018),
      hU = aU(1702),
      DU = aU(2378),
      vU = aU(106);
    const AU = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      nU = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function MU(UU) {
      return "webm" === UU ? AU : nU
    }

    function KU(UU) {
      for (const pU of UU)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(pU)) return pU;
      return null
    }

    function VU(UU) {
      return null !== KU(MU(UU))
    }

    function bU(UU) {
      const pU = KU(MU(UU));
      if (!pU) throw new Error(`No MediaRecorder mime type available for ${UU}`);
      return pU
    }

    function CU(UU) {
      return "mp4" === UU ? "mp4" : "webm"
    }
    var rU = aU(1651),
      TU = aU(1455);
    const fU = [{
        id: "webm",
        label: "WebM",
        description: "Usually less screen tearing, but may not play in all media players."
      }, {
        id: "mp4",
        label: "MP4",
        description: "Works in more players, but may show graphical glitches on some devices."
      }],
      WU = [{
        id: "high",
        label: "High",
        description: "For high-end devices."
      }, {
        id: "standard",
        label: "Standard",
        description: null
      }];

    function qU() {
      return VU("webm") ? "webm" : VU("mp4") ? "mp4" : "webm"
    }
    async function lU(UU) {
      let {
        hasPlaybackMark: pU,
        canIncludeUi: aU,
        includeUiDisabledReason: EU,
        canHighQuality: XU
      } = UU;
      const dU = {
          options: null
        },
        HU = cU.NotificationProvider.showCustomPopup({
          body: UU => (0, TU.jsx)(FU, {
            hasPlaybackMark: pU,
            canIncludeUi: aU,
            includeUiDisabledReason: EU,
            canHighQuality: XU,
            selectionRef: dU,
            closePopup: UU
          }),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0,
          unlockPointerKey: "replayVideoExportOptions"
        });
      return "notificationTornDown" === await HU.getResult() ? null : dU.options
    }

    function RU(UU) {
      let {
        cards: pU
      } = UU;
      return (0, TU.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: pU.map((UU => (0, TU.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, TU.jsx)(rU.e, {
            level: 2,
            className: HU()("ReplayVideoExportOptionCard", {
              Selected: UU.selected,
              Disabled: UU.disabled
            }),
            "data-click-sound": UU.disabled ? void 0 : "on",
            onClick: () => {
              UU.disabled || UU.onSelect()
            },
            children: (0, TU.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, TU.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: UU.label
              }), null !== UU.description && (0, TU.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: UU.description
              })]
            })
          }), UU.disabled && UU.disabledReason && (0, TU.jsx)(rU.e, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: UU.disabledReason
          })]
        }, UU.id)))
      })
    }
    const FU = (0, XU.memo)((function(UU) {
      let {
        hasPlaybackMark: pU,
        canIncludeUi: aU,
        includeUiDisabledReason: EU,
        canHighQuality: cU,
        selectionRef: dU,
        closePopup: AU
      } = UU;
      const nU = VU("webm") || VU("mp4"),
        [MU, KU] = (0, XU.useState)(qU),
        [bU, CU] = (0, XU.useState)(aU),
        [rU, lU] = (0, XU.useState)("standard"),
        FU = nU && VU(MU),
        PU = (0, XU.useRef)(null),
        IU = (0, DU.i)(PU, "y");
      if (!nU) {
        const UU = (0, vU.isMobile)() ? "screen recording" : "OBS";
        return (0, TU.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, TU.jsx)(hU.c, {
            children: "Can't export video"
          }), (0, TU.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${UU}.`
          }), (0, TU.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, TU.jsx)(sU.K, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                dU.options = null, AU()
              },
              children: "Close"
            })
          })]
        })
      }
      const ZU = pU ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        xU = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !bU,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            CU(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: bU,
          disabled: !aU,
          disabledReason: EU,
          onSelect: () => {
            CU(!0)
          }
        }],
        zU = fU.map((UU => {
          const pU = VU(UU.id);
          return {
            id: UU.id,
            label: UU.label,
            description: UU.description,
            selected: MU === UU.id,
            disabled: !pU,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              KU(UU.id)
            }
          }
        })),
        BU = WU.map((UU => ({
          ...UU,
          selected: rU === UU.id,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            lU(UU.id)
          }
        })));
      return (0, TU.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, TU.jsx)(hU.c, {
          children: "Export video?"
        }), (0, TU.jsxs)("div", {
          ref: PU,
          className: HU()("ReplayVideoExportOptionsScroll", {
            MoreAbove: IU.before,
            MoreBelow: IU.after
          }),
          children: [(0, TU.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: ZU
          }), (0, TU.jsxs)("div", {
            className: "ReplayVideoExportOptionsSection",
            children: [(0, TU.jsx)("div", {
              className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
              children: "UI"
            }), (0, TU.jsx)(RU, {
              cards: xU
            })]
          }), (0, TU.jsxs)("div", {
            className: "ReplayVideoExportOptionsSection",
            children: [(0, TU.jsx)("div", {
              className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
              children: "Format"
            }), (0, TU.jsx)(RU, {
              cards: zU
            })]
          }), cU && (0, TU.jsxs)("div", {
            className: "ReplayVideoExportOptionsSection",
            children: [(0, TU.jsx)("div", {
              className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
              children: "Quality"
            }), (0, TU.jsx)(RU, {
              cards: BU
            })]
          })]
        }), (0, TU.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, TU.jsx)(sU.j, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !FU,
            onClick: () => {
              dU.options = {
                format: MU,
                includeUi: aU && bU,
                quality: rU
              }, AU()
            },
            children: "Export"
          }), (0, TU.jsx)(sU.K, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              dU.options = null, AU()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var PU = aU(40296),
      IU = aU(11029),
      ZU = aU(8734),
      xU = aU(7408),
      zU = aU(7404);
    let BU = null;

    function uU() {
      var UU;
      return "function" === typeof(null === (UU = navigator.mediaDevices) || void 0 === UU ? void 0 : UU.getDisplayMedia)
    }

    function YU() {
      const UU = (0, zU.e)();
      for (const {
          group: pU,
          dataAttr: aU
        }
        of xU.f)
        if (aU && UU[pU]) return !0;
      return !1
    }
    async function NU() {
      const UU = ZU.Howler.masterGain;
      if (!ZU.Howler.ctx || !UU) return null;
      await ZU.Howler.ctx.resume();
      const pU = ZU.Howler.ctx.createMediaStreamDestination();
      UU.connect(pU), BU = pU;
      const [aU] = pU.stream.getAudioTracks();
      return null !== aU && void 0 !== aU ? aU : null
    }

    function LU() {
      const UU = ZU.Howler.masterGain;
      if (BU && UU) {
        try {
          UU.disconnect(BU)
        } catch (pU) {
          console.error("Failed to disconnect Howler export tee", pU)
        }
        BU = null
      } else BU = null
    }
    async function GU(UU) {
      const pU = await navigator.mediaDevices.getDisplayMedia({
        video: {
          frameRate: {
            ideal: UU
          }
        },
        audio: !1,
        preferCurrentTab: !0,
        selfBrowserSurface: "include"
      });
      for (const aU of pU.getAudioTracks()) aU.stop(), pU.removeTrack(aU);
      return pU
    }

    function SU(UU) {
      var pU, aU;
      const {
        width: EU = 0,
        height: cU = 0
      } = null !== (pU = null === (aU = UU.getVideoTracks()[0]) || void 0 === aU ? void 0 : aU.getSettings()) && void 0 !== pU ? pU : {};
      return EU > 0 && cU > 0 ? {
        width: EU,
        height: cU
      } : null
    }
    const iU = 34;

    function jU() {
      let UU = null,
        pU = 1e3 / 60,
        aU = 1 / 0;
      return EU => {
        null !== UU && (pU += (Math.min(EU - UU, iU) - pU) / 16), UU = EU, aU++;
        const cU = Math.max(1, Math.floor(1e3 / 60 / pU + .45));
        return !(aU < cU) && (aU = 0, !0)
      }
    }

    function eU(UU, pU) {
      const aU = UU.captureStream(0),
        [EU] = aU.getVideoTracks(),
        cU = [EU, aU].find((UU => void 0 !== UU && "requestFrame" in UU));
      if (void 0 === cU) return null === EU || void 0 === EU || EU.stop(), UU.captureStream(60);
      const XU = jU(),
        dU = pU((() => {
          "ended" === EU.readyState ? dU() : XU(performance.now()) && cU.requestFrame()
        }));
      return aU
    }
    async function QU(UU, pU, aU, EU) {
      return UU ? GU(aU) : null === EU ? pU().captureStream(Math.max(1, Math.round(aU))) : eU(pU(), EU)
    }
    var tU = aU(45082);
    const JU = 60,
      yU = 1080,
      kU = 8e6,
      oU = 16e6,
      gU = 32e6;

    function mU(UU, pU) {
      if ("standard" === UU) return kU;
      const aU = null === pU ? 1 : pU.width * pU.height / 2073600;
      return Math.min(gU, Math.max(kU, Math.round(oU * aU)))
    }
    var wU = aU(3344),
      OU = aU(926);

    function Up(UU) {
      const pU = OU.g.includes((0, vU.getSoftwareRenderer)());
      return !(0, wU.f)() && !pU && !UU.drawsCoarsely()
    }
    let pp = !1;

    function ap(UU) {
      return !(0, tU.e)() && ((0, tU.i)(!0), UU.holdInput(!0), !0)
    }

    function Ep(UU) {
      UU.releaseDrawSize(), UU.holdInput(!1), (0, tU.i)(!1)
    }

    function cp(UU, pU, aU) {
      return new Promise((EU => {
        let cU = !1;
        const XU = UU => {
            cU || (cU = !0, HU(), pU.removeEventListener("ended", dU), EU(UU))
          },
          dU = () => {
            XU("captureLost")
          },
          HU = UU.watchPlayback((() => {
            UU.isPlaying() || XU("completed")
          }));
        pU.addEventListener("ended", dU), aU.onerror = () => {
          XU("recorderError")
        }, "ended" !== pU.readyState ? UU.isPlaying() || XU("completed") : XU("captureLost")
      }))
    }

    function Xp(UU, pU) {
      const aU = CU(pU);
      if (UU) {
        return `${UU.replace(/\.bloxdreplay$/i,"")}.${aU}`
      }
      return `bloxd-replay-${Date.now()}.${aU}`
    }
    async function dp(UU) {
      var pU, aU;
      if ((0, tU.e)() || pp) return;
      const XU = UU();
      if (!XU) return;
      if (!(0, PU.h)()) return void cU.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: IU.b.appCantSave.text,
        confirmText: "OK"
      });
      pp = !0;
      let dU = null;
      const HU = XU.playbackMarkInTick,
        {
          canIncludeUi: sU,
          includeUiDisabledReason: hU
        } = YU() ? uU() ? {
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
        dU = await lU({
          hasPlaybackMark: null !== HU,
          canIncludeUi: sU,
          includeUiDisabledReason: hU,
          canHighQuality: Up(XU)
        })
      } finally {
        pp = !1
      }
      if (!dU) return;
      const DU = null !== (pU = null === (aU = XU.startFailure) || void 0 === aU ? void 0 : aU.call(XU)) && void 0 !== pU ? pU : null;
      if (null !== DU) return void cU.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: DU
      });
      if (!ap(XU)) return;
      const vU = Up(XU) ? dU.quality : "standard",
        {
          includeUi: AU
        } = dU;
      let nU = null,
        MU = null;
      try {
        AU || (MU = XU.holdDrawSize("high" === vU ? yU : 0)), nU = await QU(AU, (() => XU.canvas()), "high" === vU ? JU : XU.eA, "high" === vU ? XU.watchDraws : null)
      } catch (RU) {
        return console.error("Failed to create video stream for export", RU), Ep(XU), void cU.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: RU instanceof Error ? RU.message : "Could not start capture."
        })
      }
      let KU = null;
      const VU = [];
      let CU = null,
        rU = null;
      try {
        var TU, fU, WU, qU;
        KU = XU.playbackSpeed(), XU.closeViewer(), XU.setPlaybackSpeed(1), XU.pause(), XU.seekToTick(null !== HU && void 0 !== HU ? HU : 0);
        const UU = await NU();
        rU = new MediaStream;
        for (const EU of nU.getVideoTracks()) rU.addTrack(EU);
        UU && rU.addTrack(UU);
        const pU = bU(dU.format);
        CU = new MediaRecorder(rU, {
          mimeType: pU,
          videoBitsPerSecond: mU(vU, null !== (TU = MU) && void 0 !== TU ? TU : SU(nU))
        }), CU.ondataavailable = UU => {
          UU.data.size > 0 && VU.push(UU.data)
        };
        const aU = new Promise((UU => {
          CU.onstop = () => {
            UU()
          }
        }));
        await (null === (fU = XU.seekSettled) || void 0 === fU ? void 0 : fU.call(XU));
        const [sU] = nU.getVideoTracks();
        CU.start(250), XU.play();
        const hU = await cp(XU, sU, CU);
        if (XU.pause(), "inactive" !== CU.state && CU.stop(), await aU, "captureLost" === hU) return void cU.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === hU) return void cU.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const DU = null !== (WU = null === (qU = XU.playbackFailure) || void 0 === qU ? void 0 : qU.call(XU)) && void 0 !== WU ? WU : null;
        if (null !== DU) return void cU.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${DU} Nothing was saved.`
        });
        const AU = new Blob(VU, {
          type: pU
        });
        AU.size > 0 ? (0, EU.e)(AU, Xp(XU.fileName(), dU.format)) : cU.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (RU) {
        console.error("Replay video export failed", RU), cU.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: RU instanceof Error ? RU.message : "Something went wrong while exporting."
        })
      } finally {
        if (CU && "inactive" !== CU.state) try {
          CU.stop()
        } catch (RU) {
          console.error("Failed to stop MediaRecorder", RU)
        }
        LU();
        for (const UU of nU.getTracks()) UU.stop();
        if (rU)
          for (const UU of rU.getTracks()) UU.stop();
        null !== KU && XU.setPlaybackSpeed(KU), XU.pause(), Ep(XU), XU.reopenViewer()
      }
    }
    var Hp = aU(66527),
      sp = aU(8668),
      hp = aU(5072),
      Dp = aU(40240),
      vp = aU(45129),
      Ap = aU(6806);
    const np = Hp.HOLD_TIMEOUT_MS + 5e3,
      Mp = 50,
      Kp = 200;

    function Vp(UU) {
      var pU;
      return (null === (pU = UU.view) || void 0 === pU ? void 0 : pU.state) === sp.Md.Cropping || UU.held.includes("crop")
    }

    function bp(UU) {
      var pU, aU, EU, cU, XU, dU;
      const HU = UU.viewer(),
        sU = null !== (pU = null === HU || void 0 === HU ? void 0 : HU.view) && void 0 !== pU ? pU : null,
        hU = UU.canvas();
      if (!HU || !sU || sU.state === sp.Md.None || 0 === sU.totalTicks || !hU || Vp(HU)) return null;
      const DU = null !== (aU = UU.now) && void 0 !== aU ? aU : () => performance.now(),
        AU = HU.id,
        nU = () => {
          const pU = UU.viewer();
          return pU === HU && pU.id === AU && pU.isOpen ? pU : null
        },
        MU = Math.min(null !== (EU = null === (cU = sU.mark) || void 0 === cU ? void 0 : cU.outTick) && void 0 !== EU ? EU : 1 / 0, sU.totalTicks - 1);
      let KU = null,
        VU = !1;
      const bU = () => {
        var UU, pU;
        return (null === (UU = nU()) || void 0 === UU || null === (pU = UU.view) || void 0 === pU ? void 0 : pU.state) === sp.Md.Playing
      };
      return {
        eA: sp.de,
        playbackMarkInTick: null !== (XU = null === (dU = sU.mark) || void 0 === dU ? void 0 : dU.inTick) && void 0 !== XU ? XU : null,
        startFailure: () => {
          const UU = nU();
          return null === UU ? "Another replay opened. Export it again from there." : Vp(UU) ? "Wait for the crop to finish, then export again." : null
        },
        fileName: () => {
          var UU, pU;
          return null !== (UU = null === (pU = nU()) || void 0 === pU ? void 0 : pU.fileName) && void 0 !== UU ? UU : null
        },
        playbackSpeed: () => {
          var UU, pU, aU;
          return null !== (UU = null === (pU = nU()) || void 0 === pU || null === (aU = pU.view) || void 0 === aU ? void 0 : aU.speed) && void 0 !== UU ? UU : 1
        },
        setPlaybackSpeed: UU => {
          var pU;
          null === (pU = nU()) || void 0 === pU || pU.setSpeed(UU)
        },
        play: () => {
          var UU;
          VU = !1, KU = DU(), null === (UU = nU()) || void 0 === UU || UU.play()
        },
        pause: () => {
          var UU;
          null === (UU = nU()) || void 0 === UU || UU.pause()
        },
        seekToTick: UU => {
          var pU;
          null === (pU = nU()) || void 0 === pU || pU.seek(UU, !0)
        },
        seekSettled: () => new Promise((UU => {
          const pU = setInterval((() => {
            const aU = nU();
            null === aU ? (clearInterval(pU), UU()) : aU.held.includes("seek") || (clearInterval(pU), setTimeout(UU, Kp))
          }), Mp)
        })),
        isPlaying: () => {
          var UU, pU, aU;
          return null !== KU && null !== nU() && (!!bU() || !VU && (null !== (UU = null === (pU = nU()) || void 0 === pU || null === (aU = pU.view) || void 0 === aU ? void 0 : aU.rA) && void 0 !== UU ? UU : 0) < MU && DU() - KU < np)
        },
        watchPlayback: pU => {
          const aU = UU.watchViewer((() => {
              VU ||= null !== KU && bU(), pU()
            })),
            EU = setTimeout(pU, np + 1);
          return () => {
            clearTimeout(EU), aU()
          }
        },
        playbackFailure: () => {
          var UU, pU;
          const aU = nU();
          return null === aU ? "The replay closed before the video finished." : (null !== (UU = null === (pU = aU.view) || void 0 === pU ? void 0 : pU.rA) && void 0 !== UU ? UU : 0) >= MU ? null : VU ? "The replay stopped before the video finished." : "The replay didn't start playing."
        },
        canvas: () => hU,
        watchDraws: pU => {
          var aU, EU;
          return null !== (aU = null === (EU = UU.captureHost()) || void 0 === EU ? void 0 : EU.onFrameDrawn(pU)) && void 0 !== aU ? aU : () => {}
        },
        drawsCoarsely: () => !(0, vU.isMobile)() && (0, vp.g)().n > (0, Ap.B)(1, (0, Ap.L)()),
        holdDrawSize: pU => {
          const aU = UU.captureHost();
          return null === aU ? null : (0, Dp.e)(aU, hU.getBoundingClientRect().width, (0, vU.isMobile)() ? 0 : pU)
        },
        releaseDrawSize: Dp.k,
        closeViewer: () => {
          UU.requestViewer("close")
        },
        reopenViewer: () => {
          UU.requestViewer("open")
        },
        holdInput: hp.f
      }
    }

    function Cp(UU) {
      return dp((() => bp(UU)))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);