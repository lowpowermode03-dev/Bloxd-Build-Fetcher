export const id = 84;
export const ids = [84];
export const modules = {
  42675: (II, LI, eI) => {
    eI.d(LI, {
      e: () => yI,
      h: () => TI
    });
    var AI = eI(725),
      XI = eI(42),
      aI = eI(9938);
    const KI = "replayFileKeptForReload",
      SI = "replayFileKeptForReloadAt",
      fI = "replayFileKeptForReloadTab",
      GI = 3e5,
      uI = 5e3;
    async function yI(II, LI) {
      const eI = Date.now(),
        aI = {
          at: eI,
          bytes: II,
          source: LI
        },
        GI = await Promise.race([(async () => await XI.d.setItem(SI, eI) && XI.d.setItem(KI, aI))(), (0, AI.L)(uI).then((() => !1))]);
      GI || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const yI = {
        at: eI,
        my: GI
      };
      XI.j.setItem(fI, yI)
    }
    async function TI() {
      var II;
      const LI = XI.j.getItem(fI);
      null !== LI && XI.j.removeItem(fI);
      const eI = Date.now(),
        AI = await XI.d.getItem(SI),
        uI = null !== LI && eI - LI.at <= GI,
        yI = null !== LI && AI === LI.at;
      let TI = null;
      if (null !== AI && (yI || ("number" !== typeof AI || eI - AI > GI)) && (TI = uI && yI && LI.my ? await XI.d.getItem(KI) : null, await Promise.all([XI.d.removeItem(SI), XI.d.removeItem(KI)])), !uI) return null;
      if ((null === (II = TI) || void 0 === II ? void 0 : II.at) !== LI.at) throw new Error(aI.b.replayNotKept.text);
      return {
        bytes: TI.bytes,
        source: TI.source
      }
    }
  },
  42667: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI,
      f: () => aI,
      g: () => XI
    });
    const AI = [9];

    function XI(II) {
      return AI.includes(II)
    }

    function aI(II) {
      return null !== II && II >= 3 && II < AI[0]
    }
  },
  65308: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      HOLD_TIMEOUT_MS: () => GI,
      ReplayViewer: () => yI
    });
    var AI = eI(9938),
      XI = eI(42675),
      aI = eI(42667),
      KI = eI(7060),
      SI = eI(7670),
      fI = eI(54250);
    const GI = 1e4,
      uI = new Set(["zH"]);
    class yI {
      constructor(II) {
        var LI;
        this.deps = II, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (LI = II.now) && void 0 !== LI ? LI : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== SI.fd.None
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
        return this.cropping ? AI.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(II, LI) {
        var eI, aI, KI, fI;
        const {
          client: GI
        } = this.deps;
        if (!this.playback) {
          if (!GI.setPlayback(!0)) throw new Error(AI.b.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const uI = this.epoch;
        let yI;
        try {
          var TI;
          yI = await GI.open(II, (() => (0, XI.e)(II, LI)), null !== (TI = LI.followEntityId) && void 0 !== TI ? TI : null)
        } finally {
          this.loadingOpens--
        }
        if (uI !== this.epoch && "reloading" !== yI) throw new Error(AI.b.coreStopped.text);
        if ("opening" !== yI) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const II = function(II) {
            switch (II) {
              case "reloading":
                return null;
              case "stopped":
              case SI.Vc.ModuleTrap:
                return AI.b.coreStopped;
              case SI.Vc.ModuleLoad:
                return AI.b.viewerLoadFailed;
              case SI.Vc.TooLarge:
                return AI.b.cantOpen
            }
          }(yI);
          if (null === II) return;
          throw new Error(II.text)
        }
        return this.rejectSave(new Error(AI.b.saveClosed.text)), this.fileName = null !== (eI = null !== (aI = LI.fileName) && void 0 !== aI ? aI : null === (KI = LI.fileHandle) || void 0 === KI ? void 0 : KI.name) && void 0 !== eI ? eI : null, this.fileHandle = null !== (fI = LI.fileHandle) && void 0 !== fI ? fI : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((II, LI) => {
          this.pendingOpen = {
            resolve: II,
            reject: LI
          }
        }))
      }
      play() {
        this.holds.has("zH") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("zH")
      }
      seek(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eI = this.lastView;
        null !== eI && (LI || II < eI.gy) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(II, LI)
      }
      setSpeed(II) {
        this.deps.client.setSpeed(II)
      }
      setCameraMode(II) {
        this.deps.client.setCameraMode(II)
      }
      cycleCameraMode() {
        const II = this.lastView;
        null !== II && II.state !== SI.fd.None && this.setCameraMode(fI.c[(fI.c.indexOf(II.cameraMode) + 1) % fI.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(II) {
        this.edited(this.deps.client.setKeyframe(II))
      }
      moveKeyframe(II, LI) {
        this.edited(this.deps.client.moveKeyframe(II, LI))
      }
      deleteKeyframes(II, LI) {
        this.edited(this.deps.client.deleteKeyframes(II, LI))
      }
      setMark(II) {
        let {
          edit: LI = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const eI = this.deps.client.setMark(II);
        LI && this.edited(eI)
      }
      crop(II, LI) {
        return !(LI <= II) && (null !== this.pendingSave ? (this.deps.notify(AI.b.saveBusy), !1) : !!this.deps.client.crop(II, LI) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(AI.b.saveBusy.text)) : new Promise(((II, LI) => {
          const eI = {
            resolve: II,
            reject: LI
          };
          this.pendingSave = eI, this.editsAtSave = this.edits, this.deps.client.save((0, fI.e)()).then((II => {
            this.pendingSave === eI && this.saveStarted(II)
          }), (II => {
            this.pendingSave === eI && this.rejectSave(II instanceof Error ? II : new Error(String(II)))
          }))
        }))
      }
      saveStarted(II) {
        switch (II) {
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
      markSaved(II, LI) {
        var eI, AI;
        this.fileHandle = II, this.fileName = null !== (eI = null !== (AI = null === II || void 0 === II ? void 0 : II.name) && void 0 !== AI ? AI : LI) && void 0 !== eI ? eI : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(AI.b.coreStopped.text)), this.rejectSave(new Error(AI.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var II, LI, eI;
        const AI = this.deps.client.view(),
          XI = AI !== this.lastView;
        this.lastView = AI, this.opening && null !== AI && AI.state !== SI.fd.None && AI.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, KI.e)()), this.cropAsked ? (this.cropAsked = !1, null !== AI && AI.state === SI.fd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== AI && AI.state !== SI.fd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const aI = 0 === this.settleFrames && 0 === (null !== (II = null === (LI = (eI = this.deps).meshPending) || void 0 === LI ? void 0 : LI.call(eI)) && void 0 !== II ? II : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && aI && this.release("opening"), this.holds.has("seek") && aI && this.release("seek"), this.holds.has("crop") && !this.cropRunning && aI && this.release("crop");
        const fI = this.now();
        for (const [KI, SI] of this.holds) !uI.has(KI) && fI - SI >= GI && this.release(KI);
        this.saveRefused && !this.cropping && this.saveFailed(!1), XI && this.deps.onChange()
      }
      cropped() {
        (0, KI.e)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(II) {
        switch (II.reason) {
          case SI.Vc.TooLarge:
            break;
          case SI.Vc.Open:
          case SI.Vc.NothingStaged: {
            this.opening = !1, this.release("opening");
            const LI = (0, aI.f)(II.version) ? AI.b.replayTooOld : AI.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(LI), this.settleOpen(new Error(LI.text));
            break
          }
          case SI.Vc.Crop:
            if (II.code === SI.Sc.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(AI.b.cropFailed);
            break;
          case SI.Vc.ModuleTrap:
          case SI.Vc.ModuleLoad:
          case SI.Vc.Port:
            this.moduleEnded(II.reason === SI.Vc.ModuleTrap ? AI.b.coreStopped : AI.b.cantOpen);
            break;
          case SI.Vc.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${II.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(II) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(II), this.settleOpen(new Error(II.text))
      }
      saveDone(II) {
        const LI = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === LI || void 0 === LI || LI.resolve(II)
      }
      saveFailed(II) {
        this.rejectSave(new Error(II ? AI.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(II) {
        II && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(AI.b.cropBusy.text)) : this.deps.notify(AI.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(II) {
        const LI = this.pendingOpen;
        this.pendingOpen = null, null === II ? null === LI || void 0 === LI || LI.resolve() : null === LI || void 0 === LI || LI.reject(II)
      }
      rejectSave(II) {
        const LI = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === LI || void 0 === LI || LI.reject(II)
      }
      hold(II) {
        const LI = 0 === this.holds.size;
        this.holds.set(II, this.now()), LI && this.deps.setHoldDraws(!0)
      }
      release(II) {
        this.holds.delete(II) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);