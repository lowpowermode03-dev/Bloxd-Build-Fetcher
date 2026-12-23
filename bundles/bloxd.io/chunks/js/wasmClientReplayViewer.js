export const id = 84;
export const ids = [84];
export const modules = {
  42666: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => XV,
      i: () => MV
    });
    var kV = FV(472),
      iV = FV(36),
      lV = FV(10210);
    const fV = "replayFileKeptForReload",
      KV = "replayFileKeptForReloadAt",
      yV = "replayFileKeptForReloadTab",
      IV = 3e5,
      dV = 5e3;
    async function XV(VV, GV) {
      const FV = Date.now(),
        lV = {
          at: FV,
          bytes: VV,
          source: GV
        },
        IV = await Promise.race([(async () => await iV.g.setItem(KV, FV) && iV.g.setItem(fV, lV))(), (0, kV.J)(dV).then((() => !1))]);
      IV || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const XV = {
        at: FV,
        tX: IV
      };
      iV.m.setItem(yV, XV)
    }
    async function MV() {
      var VV;
      const GV = iV.m.getItem(yV);
      null !== GV && iV.m.removeItem(yV);
      const FV = Date.now(),
        kV = await iV.g.getItem(KV),
        dV = null !== GV && FV - GV.at <= IV,
        XV = null !== GV && kV === GV.at;
      let MV = null;
      if (null !== kV && (XV || ("number" !== typeof kV || FV - kV > IV)) && (MV = dV && XV && GV.tX ? await iV.g.getItem(fV) : null, await Promise.all([iV.g.removeItem(KV), iV.g.removeItem(fV)])), !dV) return null;
      if ((null === (VV = MV) || void 0 === VV ? void 0 : VV.at) !== GV.at) throw new Error(lV.b.replayNotKept.text);
      return {
        bytes: MV.bytes,
        source: MV.source
      }
    }
  },
  42664: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV,
      d: () => lV,
      f: () => iV
    });
    const kV = [9];

    function iV(VV) {
      return kV.includes(VV)
    }

    function lV(VV) {
      return null !== VV && VV >= 3 && VV < kV[0]
    }
  },
  65171: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      HOLD_TIMEOUT_MS: () => IV,
      ReplayViewer: () => XV
    });
    var kV = FV(10210),
      iV = FV(42666),
      lV = FV(42664),
      fV = FV(7256),
      KV = FV(7861),
      yV = FV(54010);
    const IV = 1e4,
      dV = new Set(["DL"]);
    class XV {
      constructor(VV) {
        var GV;
        this.deps = VV, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (GV = VV.now) && void 0 !== GV ? GV : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== KV.yd.None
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
        return this.cropping ? kV.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(VV, GV) {
        var FV, lV, fV, yV;
        const {
          client: IV
        } = this.deps;
        if (!this.playback) {
          if (!IV.setPlayback(!0)) throw new Error(kV.b.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const dV = this.epoch;
        let XV;
        try {
          var MV;
          XV = await IV.open(VV, (() => (0, iV.e)(VV, GV)), null !== (MV = GV.followEntityId) && void 0 !== MV ? MV : null)
        } finally {
          this.loadingOpens--
        }
        if (dV !== this.epoch && "reloading" !== XV) throw new Error(kV.b.coreStopped.text);
        if ("opening" !== XV) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const VV = function(VV) {
            switch (VV) {
              case "reloading":
                return null;
              case "stopped":
              case KV.pd.ModuleTrap:
                return kV.b.coreStopped;
              case KV.pd.ModuleLoad:
                return kV.b.viewerLoadFailed;
              case KV.pd.TooLarge:
                return kV.b.cantOpen
            }
          }(XV);
          if (null === VV) return;
          throw new Error(VV.text)
        }
        return this.rejectSave(new Error(kV.b.saveClosed.text)), this.fileName = null !== (FV = null !== (lV = GV.fileName) && void 0 !== lV ? lV : null === (fV = GV.fileHandle) || void 0 === fV ? void 0 : fV.name) && void 0 !== FV ? FV : null, this.fileHandle = null !== (yV = GV.fileHandle) && void 0 !== yV ? yV : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((VV, GV) => {
          this.pendingOpen = {
            resolve: VV,
            reject: GV
          }
        }))
      }
      play() {
        this.holds.has("DL") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("DL")
      }
      seek(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FV = this.lastView;
        null !== FV && (GV || VV < FV.PX) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(VV, GV)
      }
      setSpeed(VV) {
        this.deps.client.setSpeed(VV)
      }
      setCameraMode(VV) {
        this.deps.client.setCameraMode(VV)
      }
      cycleCameraMode() {
        const VV = this.lastView;
        null !== VV && VV.state !== KV.yd.None && this.setCameraMode(yV.d[(yV.d.indexOf(VV.cameraMode) + 1) % yV.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(VV) {
        this.edited(this.deps.client.setKeyframe(VV))
      }
      moveKeyframe(VV, GV) {
        this.edited(this.deps.client.moveKeyframe(VV, GV))
      }
      deleteKeyframes(VV, GV) {
        this.edited(this.deps.client.deleteKeyframes(VV, GV))
      }
      setMark(VV) {
        let {
          edit: GV = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const FV = this.deps.client.setMark(VV);
        GV && this.edited(FV)
      }
      crop(VV, GV) {
        return !(GV <= VV) && (null !== this.pendingSave ? (this.deps.notify(kV.b.saveBusy), !1) : !!this.deps.client.crop(VV, GV) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(kV.b.saveBusy.text)) : new Promise(((VV, GV) => {
          const FV = {
            resolve: VV,
            reject: GV
          };
          this.pendingSave = FV, this.editsAtSave = this.edits, this.deps.client.save((0, yV.h)()).then((VV => {
            this.pendingSave === FV && this.saveStarted(VV)
          }), (VV => {
            this.pendingSave === FV && this.rejectSave(VV instanceof Error ? VV : new Error(String(VV)))
          }))
        }))
      }
      saveStarted(VV) {
        switch (VV) {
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
      markSaved(VV, GV) {
        var FV, kV;
        this.fileHandle = VV, this.fileName = null !== (FV = null !== (kV = null === VV || void 0 === VV ? void 0 : VV.name) && void 0 !== kV ? kV : GV) && void 0 !== FV ? FV : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(kV.b.coreStopped.text)), this.rejectSave(new Error(kV.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var VV, GV, FV;
        const kV = this.deps.client.view(),
          iV = kV !== this.lastView;
        this.lastView = kV, this.opening && null !== kV && kV.state !== KV.yd.None && kV.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, fV.g)()), this.cropAsked ? (this.cropAsked = !1, null !== kV && kV.state === KV.yd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== kV && kV.state !== KV.yd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const lV = 0 === this.settleFrames && 0 === (null !== (VV = null === (GV = (FV = this.deps).meshPending) || void 0 === GV ? void 0 : GV.call(FV)) && void 0 !== VV ? VV : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && lV && this.release("opening"), this.holds.has("seek") && lV && this.release("seek"), this.holds.has("crop") && !this.cropRunning && lV && this.release("crop");
        const yV = this.now();
        for (const [fV, KV] of this.holds) !dV.has(fV) && yV - KV >= IV && this.release(fV);
        this.saveRefused && !this.cropping && this.saveFailed(!1), iV && this.deps.onChange()
      }
      cropped() {
        (0, fV.g)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(VV) {
        switch (VV.reason) {
          case KV.pd.TooLarge:
            break;
          case KV.pd.Open:
          case KV.pd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const GV = (0, lV.d)(VV.version) ? kV.b.replayTooOld : kV.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(GV), this.settleOpen(new Error(GV.text));
            break
          }
          case KV.pd.Crop:
            if (VV.code === KV.md.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(kV.b.cropFailed);
            break;
          case KV.pd.ModuleTrap:
          case KV.pd.ModuleLoad:
          case KV.pd.Port:
            this.moduleEnded(VV.reason === KV.pd.ModuleTrap ? kV.b.coreStopped : kV.b.cantOpen);
            break;
          case KV.pd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${VV.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(VV) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(VV), this.settleOpen(new Error(VV.text))
      }
      saveDone(VV) {
        const GV = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === GV || void 0 === GV || GV.resolve(VV)
      }
      saveFailed(VV) {
        this.rejectSave(new Error(VV ? kV.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(VV) {
        VV && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(kV.b.cropBusy.text)) : this.deps.notify(kV.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(VV) {
        const GV = this.pendingOpen;
        this.pendingOpen = null, null === VV ? null === GV || void 0 === GV || GV.resolve() : null === GV || void 0 === GV || GV.reject(VV)
      }
      rejectSave(VV) {
        const GV = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === GV || void 0 === GV || GV.reject(VV)
      }
      hold(VV) {
        const GV = 0 === this.holds.size;
        this.holds.set(VV, this.now()), GV && this.deps.setHoldDraws(!0)
      }
      release(VV) {
        this.holds.delete(VV) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);