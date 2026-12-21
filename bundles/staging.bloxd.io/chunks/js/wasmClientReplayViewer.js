export const id = 84;
export const ids = [84];
export const modules = {
  42277: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => IE,
      d: () => cE
    });
    var uE = XE(756),
      OE = XE(51),
      pE = XE(12875);
    const lE = "replayFileKeptForReload",
      UE = "replayFileKeptForReloadAt",
      DE = "replayFileKeptForReloadTab",
      qE = 3e5,
      CE = 5e3;
    async function IE(EE, mE) {
      const XE = Date.now(),
        pE = {
          at: XE,
          bytes: EE,
          source: mE
        },
        qE = await Promise.race([(async () => await OE.e.setItem(UE, XE) && OE.e.setItem(lE, pE))(), (0, uE.N)(CE).then((() => !1))]);
      qE || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const IE = {
        at: XE,
        II: qE
      };
      OE.j.setItem(DE, IE)
    }
    async function cE() {
      var EE;
      const mE = OE.j.getItem(DE);
      null !== mE && OE.j.removeItem(DE);
      const XE = Date.now(),
        uE = await OE.e.getItem(UE),
        CE = null !== mE && XE - mE.at <= qE,
        IE = null !== mE && uE === mE.at;
      let cE = null;
      if (null !== uE && (IE || ("number" !== typeof uE || XE - uE > qE)) && (cE = CE && IE && mE.II ? await OE.e.getItem(lE) : null, await Promise.all([OE.e.removeItem(UE), OE.e.removeItem(lE)])), !CE) return null;
      if ((null === (EE = cE) || void 0 === EE ? void 0 : EE.at) !== mE.at) throw new Error(pE.c.replayNotKept.text);
      return {
        bytes: cE.bytes,
        source: cE.source
      }
    }
  },
  42270: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE,
      g: () => pE,
      j: () => OE
    });
    const uE = [9];

    function OE(EE) {
      return uE.includes(EE)
    }

    function pE(EE) {
      return null !== EE && EE >= 3 && EE < uE[0]
    }
  },
  64353: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      HOLD_TIMEOUT_MS: () => qE,
      ReplayViewer: () => IE
    });
    var uE = XE(12875),
      OE = XE(42277),
      pE = XE(42270),
      lE = XE(7240),
      UE = XE(7843),
      DE = XE(53596);
    const qE = 1e4,
      CE = new Set(["rc"]);
    class IE {
      constructor(EE) {
        var mE;
        this.deps = EE, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (mE = EE.now) && void 0 !== mE ? mE : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== UE.Ad.None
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
        return this.cropping ? uE.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(EE, mE) {
        var XE, pE, lE, DE;
        const {
          client: qE
        } = this.deps;
        if (!this.playback) {
          if (!qE.setPlayback(!0)) throw new Error(uE.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const CE = this.epoch;
        let IE;
        try {
          var cE;
          IE = await qE.open(EE, (() => (0, OE.b)(EE, mE)), null !== (cE = mE.followEntityId) && void 0 !== cE ? cE : null)
        } finally {
          this.loadingOpens--
        }
        if (CE !== this.epoch && "reloading" !== IE) throw new Error(uE.c.coreStopped.text);
        if ("opening" !== IE) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const EE = function(EE) {
            switch (EE) {
              case "reloading":
                return null;
              case "stopped":
              case UE.pd.ModuleTrap:
                return uE.c.coreStopped;
              case UE.pd.ModuleLoad:
                return uE.c.viewerLoadFailed;
              case UE.pd.TooLarge:
                return uE.c.cantOpen
            }
          }(IE);
          if (null === EE) return;
          throw new Error(EE.text)
        }
        return this.rejectSave(new Error(uE.c.saveClosed.text)), this.fileName = null !== (XE = null !== (pE = mE.fileName) && void 0 !== pE ? pE : null === (lE = mE.fileHandle) || void 0 === lE ? void 0 : lE.name) && void 0 !== XE ? XE : null, this.fileHandle = null !== (DE = mE.fileHandle) && void 0 !== DE ? DE : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((EE, mE) => {
          this.pendingOpen = {
            resolve: EE,
            reject: mE
          }
        }))
      }
      play() {
        this.holds.has("rc") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("rc")
      }
      seek(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const XE = this.lastView;
        null !== XE && (mE || EE < XE.KI) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(EE, mE)
      }
      setSpeed(EE) {
        this.deps.client.setSpeed(EE)
      }
      setCameraMode(EE) {
        this.deps.client.setCameraMode(EE)
      }
      cycleCameraMode() {
        const EE = this.lastView;
        null !== EE && EE.state !== UE.Ad.None && this.setCameraMode(DE.b[(DE.b.indexOf(EE.cameraMode) + 1) % DE.b.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(EE) {
        this.edited(this.deps.client.setKeyframe(EE))
      }
      moveKeyframe(EE, mE) {
        this.edited(this.deps.client.moveKeyframe(EE, mE))
      }
      deleteKeyframes(EE, mE) {
        this.edited(this.deps.client.deleteKeyframes(EE, mE))
      }
      setMark(EE) {
        this.edited(this.deps.client.setMark(EE))
      }
      crop(EE, mE) {
        return !(mE <= EE) && (null !== this.pendingSave ? (this.deps.notify(uE.c.saveBusy), !1) : !!this.deps.client.crop(EE, mE) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(uE.c.saveBusy.text)) : new Promise(((EE, mE) => {
          const XE = {
            resolve: EE,
            reject: mE
          };
          this.pendingSave = XE, this.editsAtSave = this.edits, this.deps.client.save((0, DE.e)()).then((EE => {
            this.pendingSave === XE && this.saveStarted(EE)
          }), (EE => {
            this.pendingSave === XE && this.rejectSave(EE instanceof Error ? EE : new Error(String(EE)))
          }))
        }))
      }
      saveStarted(EE) {
        switch (EE) {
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
      markSaved(EE, mE) {
        var XE, uE;
        this.fileHandle = EE, this.fileName = null !== (XE = null !== (uE = null === EE || void 0 === EE ? void 0 : EE.name) && void 0 !== uE ? uE : mE) && void 0 !== XE ? XE : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(uE.c.coreStopped.text)), this.rejectSave(new Error(uE.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var EE, mE, XE;
        const uE = this.deps.client.view(),
          OE = uE !== this.lastView;
        this.lastView = uE, this.opening && null !== uE && uE.state !== UE.Ad.None && uE.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, lE.e)()), this.cropAsked ? (this.cropAsked = !1, null !== uE && uE.state === UE.Ad.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== uE && uE.state !== UE.Ad.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const pE = 0 === this.settleFrames && 0 === (null !== (EE = null === (mE = (XE = this.deps).meshPending) || void 0 === mE ? void 0 : mE.call(XE)) && void 0 !== EE ? EE : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && pE && this.release("opening"), this.holds.has("seek") && pE && this.release("seek"), this.holds.has("crop") && !this.cropRunning && pE && this.release("crop");
        const DE = this.now();
        for (const [lE, UE] of this.holds) !CE.has(lE) && DE - UE >= qE && this.release(lE);
        this.saveRefused && !this.cropping && this.saveFailed(!1), OE && this.deps.onChange()
      }
      cropped() {
        (0, lE.e)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(EE) {
        switch (EE.reason) {
          case UE.pd.TooLarge:
            break;
          case UE.pd.Open:
          case UE.pd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const mE = (0, pE.g)(EE.version) ? uE.c.replayTooOld : uE.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(mE), this.settleOpen(new Error(mE.text));
            break
          }
          case UE.pd.Crop:
            if (EE.code === UE.md.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(uE.c.cropFailed);
            break;
          case UE.pd.ModuleTrap:
          case UE.pd.ModuleLoad:
          case UE.pd.Port:
            this.moduleEnded(EE.reason === UE.pd.ModuleTrap ? uE.c.coreStopped : uE.c.cantOpen);
            break;
          case UE.pd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${EE.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(EE) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(EE), this.settleOpen(new Error(EE.text))
      }
      saveDone(EE) {
        const mE = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === mE || void 0 === mE || mE.resolve(EE)
      }
      saveFailed(EE) {
        this.rejectSave(new Error(EE ? uE.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(EE) {
        EE && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(uE.c.cropBusy.text)) : this.deps.notify(uE.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(EE) {
        const mE = this.pendingOpen;
        this.pendingOpen = null, null === EE ? null === mE || void 0 === mE || mE.resolve() : null === mE || void 0 === mE || mE.reject(EE)
      }
      rejectSave(EE) {
        const mE = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === mE || void 0 === mE || mE.reject(EE)
      }
      hold(EE) {
        const mE = 0 === this.holds.size;
        this.holds.set(EE, this.now()), mE && this.deps.setHoldDraws(!0)
      }
      release(EE) {
        this.holds.delete(EE) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);