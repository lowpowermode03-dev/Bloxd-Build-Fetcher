export const id = 84;
export const ids = [84];
export const modules = {
  42780: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => rF,
      g: () => AF
    });
    var EF = yF(698),
      VF = yF(36),
      UF = yF(10131);
    const ZF = "replayFileKeptForReload",
      pF = "replayFileKeptForReloadAt",
      uF = "replayFileKeptForReloadTab",
      HF = 3e5,
      NF = 5e3;
    async function rF(FF, LF) {
      const yF = Date.now(),
        UF = {
          at: yF,
          bytes: FF,
          source: LF
        },
        HF = await Promise.race([(async () => await VF.f.setItem(pF, yF) && VF.f.setItem(ZF, UF))(), (0, EF.M)(NF).then((() => !1))]);
      HF || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const rF = {
        at: yF,
        Ar: HF
      };
      VF.j.setItem(uF, rF)
    }
    async function AF() {
      var FF;
      const LF = VF.j.getItem(uF);
      null !== LF && VF.j.removeItem(uF);
      const yF = Date.now(),
        EF = await VF.f.getItem(pF),
        NF = null !== LF && yF - LF.at <= HF,
        rF = null !== LF && EF === LF.at;
      let AF = null;
      if (null !== EF && (rF || ("number" !== typeof EF || yF - EF > HF)) && (AF = NF && rF && LF.Ar ? await VF.f.getItem(ZF) : null, await Promise.all([VF.f.removeItem(pF), VF.f.removeItem(ZF)])), !NF) return null;
      if ((null === (FF = AF) || void 0 === FF ? void 0 : FF.at) !== LF.at) throw new Error(UF.b.replayNotKept.text);
      return {
        bytes: AF.bytes,
        source: AF.source
      }
    }
  },
  42773: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF,
      f: () => UF,
      j: () => VF
    });
    const EF = [9];

    function VF(FF) {
      return EF.includes(FF)
    }

    function UF(FF) {
      return null !== FF && FF >= 3 && FF < EF[0]
    }
  },
  65220: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      HOLD_TIMEOUT_MS: () => HF,
      ReplayViewer: () => rF
    });
    var EF = yF(10131),
      VF = yF(42780),
      UF = yF(42773),
      ZF = yF(7196),
      pF = yF(7751),
      uF = yF(54223);
    const HF = 1e4,
      NF = new Set(["QC"]);
    class rF {
      constructor(FF) {
        var LF;
        this.deps = FF, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (LF = FF.now) && void 0 !== LF ? LF : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== pF.Kd.None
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
        return this.cropping ? EF.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(FF, LF) {
        var yF, UF, ZF, uF;
        const {
          client: HF
        } = this.deps;
        if (!this.playback) {
          if (!HF.setPlayback(!0)) throw new Error(EF.b.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const NF = this.epoch;
        let rF;
        try {
          var AF;
          rF = await HF.open(FF, (() => (0, VF.e)(FF, LF)), null !== (AF = LF.followEntityId) && void 0 !== AF ? AF : null)
        } finally {
          this.loadingOpens--
        }
        if (NF !== this.epoch && "reloading" !== rF) throw new Error(EF.b.coreStopped.text);
        if ("opening" !== rF) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const FF = function(FF) {
            switch (FF) {
              case "reloading":
                return null;
              case "stopped":
              case pF.Dd.ModuleTrap:
                return EF.b.coreStopped;
              case pF.Dd.ModuleLoad:
                return EF.b.viewerLoadFailed;
              case pF.Dd.TooLarge:
                return EF.b.cantOpen
            }
          }(rF);
          if (null === FF) return;
          throw new Error(FF.text)
        }
        return this.rejectSave(new Error(EF.b.saveClosed.text)), this.fileName = null !== (yF = null !== (UF = LF.fileName) && void 0 !== UF ? UF : null === (ZF = LF.fileHandle) || void 0 === ZF ? void 0 : ZF.name) && void 0 !== yF ? yF : null, this.fileHandle = null !== (uF = LF.fileHandle) && void 0 !== uF ? uF : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((FF, LF) => {
          this.pendingOpen = {
            resolve: FF,
            reject: LF
          }
        }))
      }
      play() {
        this.holds.has("QC") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("QC")
      }
      seek(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const yF = this.lastView;
        null !== yF && (LF || FF < yF.Kr) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(FF, LF)
      }
      setSpeed(FF) {
        this.deps.client.setSpeed(FF)
      }
      setCameraMode(FF) {
        this.deps.client.setCameraMode(FF)
      }
      cycleCameraMode() {
        const FF = this.lastView;
        null !== FF && FF.state !== pF.Kd.None && this.setCameraMode(uF.d[(uF.d.indexOf(FF.cameraMode) + 1) % uF.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(FF) {
        this.edited(this.deps.client.setKeyframe(FF))
      }
      moveKeyframe(FF, LF) {
        this.edited(this.deps.client.moveKeyframe(FF, LF))
      }
      deleteKeyframes(FF, LF) {
        this.edited(this.deps.client.deleteKeyframes(FF, LF))
      }
      setMark(FF) {
        let {
          edit: LF = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const yF = this.deps.client.setMark(FF);
        LF && this.edited(yF)
      }
      crop(FF, LF) {
        return !(LF <= FF) && (null !== this.pendingSave ? (this.deps.notify(EF.b.saveBusy), !1) : !!this.deps.client.crop(FF, LF) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(EF.b.saveBusy.text)) : new Promise(((FF, LF) => {
          const yF = {
            resolve: FF,
            reject: LF
          };
          this.pendingSave = yF, this.editsAtSave = this.edits, this.deps.client.save((0, uF.e)()).then((FF => {
            this.pendingSave === yF && this.saveStarted(FF)
          }), (FF => {
            this.pendingSave === yF && this.rejectSave(FF instanceof Error ? FF : new Error(String(FF)))
          }))
        }))
      }
      saveStarted(FF) {
        switch (FF) {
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
      markSaved(FF, LF) {
        var yF, EF;
        this.fileHandle = FF, this.fileName = null !== (yF = null !== (EF = null === FF || void 0 === FF ? void 0 : FF.name) && void 0 !== EF ? EF : LF) && void 0 !== yF ? yF : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(EF.b.coreStopped.text)), this.rejectSave(new Error(EF.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var FF, LF, yF;
        const EF = this.deps.client.view(),
          VF = EF !== this.lastView;
        this.lastView = EF, this.opening && null !== EF && EF.state !== pF.Kd.None && EF.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, ZF.h)()), this.cropAsked ? (this.cropAsked = !1, null !== EF && EF.state === pF.Kd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== EF && EF.state !== pF.Kd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const UF = 0 === this.settleFrames && 0 === (null !== (FF = null === (LF = (yF = this.deps).meshPending) || void 0 === LF ? void 0 : LF.call(yF)) && void 0 !== FF ? FF : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && UF && this.release("opening"), this.holds.has("seek") && UF && this.release("seek"), this.holds.has("crop") && !this.cropRunning && UF && this.release("crop");
        const uF = this.now();
        for (const [ZF, pF] of this.holds) !NF.has(ZF) && uF - pF >= HF && this.release(ZF);
        this.saveRefused && !this.cropping && this.saveFailed(!1), VF && this.deps.onChange()
      }
      cropped() {
        (0, ZF.h)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(FF) {
        switch (FF.reason) {
          case pF.Dd.TooLarge:
            break;
          case pF.Dd.Open:
          case pF.Dd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const LF = (0, UF.f)(FF.version) ? EF.b.replayTooOld : EF.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(LF), this.settleOpen(new Error(LF.text));
            break
          }
          case pF.Dd.Crop:
            if (FF.code === pF.Cd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(EF.b.cropFailed);
            break;
          case pF.Dd.ModuleTrap:
          case pF.Dd.ModuleLoad:
          case pF.Dd.Port:
            this.moduleEnded(FF.reason === pF.Dd.ModuleTrap ? EF.b.coreStopped : EF.b.cantOpen);
            break;
          case pF.Dd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${FF.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(FF) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(FF), this.settleOpen(new Error(FF.text))
      }
      saveDone(FF) {
        const LF = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === LF || void 0 === LF || LF.resolve(FF)
      }
      saveFailed(FF) {
        this.rejectSave(new Error(FF ? EF.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(FF) {
        FF && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(EF.b.cropBusy.text)) : this.deps.notify(EF.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(FF) {
        const LF = this.pendingOpen;
        this.pendingOpen = null, null === FF ? null === LF || void 0 === LF || LF.resolve() : null === LF || void 0 === LF || LF.reject(FF)
      }
      rejectSave(FF) {
        const LF = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === LF || void 0 === LF || LF.reject(FF)
      }
      hold(FF) {
        const LF = 0 === this.holds.size;
        this.holds.set(FF, this.now()), LF && this.deps.setHoldDraws(!0)
      }
      release(FF) {
        this.holds.delete(FF) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);