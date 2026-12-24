export const id = 85;
export const ids = [85];
export const modules = {
  42650: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Si,
      c: () => Pi
    });
    var ei = Ui(458),
      Ri = Ui(45),
      Wi = Ui(10435);
    const mi = "replayFileKeptForReload",
      li = "replayFileKeptForReloadAt",
      Gi = "replayFileKeptForReloadTab",
      Ii = 3e5,
      vi = 5e3;
    async function Si(ii, ui) {
      const Ui = Date.now(),
        Wi = {
          at: Ui,
          bytes: ii,
          source: ui
        },
        Ii = await Promise.race([(async () => await Ri.g.setItem(li, Ui) && Ri.g.setItem(mi, Wi))(), (0, ei.I)(vi).then((() => !1))]);
      Ii || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Si = {
        at: Ui,
        OS: Ii
      };
      Ri.l.setItem(Gi, Si)
    }
    async function Pi() {
      var ii;
      const ui = Ri.l.getItem(Gi);
      null !== ui && Ri.l.removeItem(Gi);
      const Ui = Date.now(),
        ei = await Ri.g.getItem(li),
        vi = null !== ui && Ui - ui.at <= Ii,
        Si = null !== ui && ei === ui.at;
      let Pi = null;
      if (null !== ei && (Si || ("number" !== typeof ei || Ui - ei > Ii)) && (Pi = vi && Si && ui.OS ? await Ri.g.getItem(mi) : null, await Promise.all([Ri.g.removeItem(li), Ri.g.removeItem(mi)])), !vi) return null;
      if ((null === (ii = Pi) || void 0 === ii ? void 0 : ii.at) !== ui.at) throw new Error(Wi.c.replayNotKept.text);
      return {
        bytes: Pi.bytes,
        source: Pi.source
      }
    }
  },
  42643: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei,
      h: () => Wi,
      j: () => Ri
    });
    const ei = [9];

    function Ri(ii) {
      return ei.includes(ii)
    }

    function Wi(ii) {
      return null !== ii && ii >= 3 && ii < ei[0]
    }
  },
  65227: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      HOLD_TIMEOUT_MS: () => Ii,
      ReplayViewer: () => Si
    });
    var ei = Ui(10435),
      Ri = Ui(42650),
      Wi = Ui(42643),
      mi = Ui(7492),
      li = Ui(8120),
      Gi = Ui(54312);
    const Ii = 1e4,
      vi = new Set(["DD"]);
    class Si {
      constructor(ii) {
        var ui;
        this.deps = ii, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.followEntityId = null, this.lastView = null, this.now = void 0, this.now = null !== (ui = ii.now) && void 0 !== ui ? ui : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== li.Jd.None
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
        return this.cropping ? ei.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ii, ui) {
        var Ui, Wi, mi, Gi, Ii;
        const {
          client: vi
        } = this.deps;
        if (!this.playback) {
          if (!vi.setPlayback(!0)) throw new Error(ei.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const Si = this.epoch;
        let Pi;
        try {
          var Di;
          Pi = await vi.open(ii, (() => (0, Ri.b)(ii, ui)), null !== (Di = ui.followEntityId) && void 0 !== Di ? Di : null)
        } finally {
          this.loadingOpens--
        }
        if (Si !== this.epoch && "reloading" !== Pi) throw new Error(ei.c.coreStopped.text);
        if ("opening" !== Pi) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ii = function(ii) {
            switch (ii) {
              case "reloading":
                return null;
              case "stopped":
              case li.Ad.ModuleTrap:
                return ei.c.coreStopped;
              case li.Ad.ModuleLoad:
                return ei.c.viewerLoadFailed;
              case li.Ad.TooLarge:
                return ei.c.cantOpen
            }
          }(Pi);
          if (null === ii) return;
          throw new Error(ii.text)
        }
        return this.rejectSave(new Error(ei.c.saveClosed.text)), this.fileName = null !== (Ui = null !== (Wi = ui.fileName) && void 0 !== Wi ? Wi : null === (mi = ui.fileHandle) || void 0 === mi ? void 0 : mi.name) && void 0 !== Ui ? Ui : null, this.fileHandle = null !== (Gi = ui.fileHandle) && void 0 !== Gi ? Gi : null, this.followEntityId = null !== (Ii = ui.followEntityId) && void 0 !== Ii ? Ii : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ii, ui) => {
          this.pendingOpen = {
            resolve: ii,
            reject: ui
          }
        }))
      }
      play() {
        this.holds.has("DD") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("DD")
      }
      seek(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ui = this.lastView;
        null !== Ui && (ui || ii < Ui.xS) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ii, ui)
      }
      setSpeed(ii) {
        this.deps.client.setSpeed(ii)
      }
      setCameraMode(ii) {
        this.deps.client.setCameraMode(ii)
      }
      cycleCameraMode() {
        const ii = this.lastView;
        null !== ii && ii.state !== li.Jd.None && this.setCameraMode(Gi.c[(Gi.c.indexOf(ii.cameraMode) + 1) % Gi.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ii) {
        this.edited(this.deps.client.setKeyframe(ii))
      }
      moveKeyframe(ii, ui) {
        this.edited(this.deps.client.moveKeyframe(ii, ui))
      }
      deleteKeyframes(ii, ui) {
        this.edited(this.deps.client.deleteKeyframes(ii, ui))
      }
      setMark(ii) {
        let {
          edit: ui = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ui = this.deps.client.setMark(ii);
        ui && this.edited(Ui)
      }
      playFromStart() {
        this.setMark(null, {
          edit: !1
        }), null !== this.followEntityId && this.deps.client.follow(this.followEntityId), this.seek(0, !0)
      }
      crop(ii, ui) {
        return !(ui <= ii) && (null !== this.pendingSave ? (this.deps.notify(ei.c.saveBusy), !1) : !!this.deps.client.crop(ii, ui) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(ei.c.saveBusy.text)) : new Promise(((ii, ui) => {
          const Ui = {
            resolve: ii,
            reject: ui
          };
          this.pendingSave = Ui, this.editsAtSave = this.edits, this.deps.client.save((0, Gi.g)()).then((ii => {
            this.pendingSave === Ui && this.saveStarted(ii)
          }), (ii => {
            this.pendingSave === Ui && this.rejectSave(ii instanceof Error ? ii : new Error(String(ii)))
          }))
        }))
      }
      saveStarted(ii) {
        switch (ii) {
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
      markSaved(ii, ui) {
        var Ui, ei;
        this.fileHandle = ii, this.fileName = null !== (Ui = null !== (ei = null === ii || void 0 === ii ? void 0 : ii.name) && void 0 !== ei ? ei : ui) && void 0 !== Ui ? Ui : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(ei.c.coreStopped.text)), this.rejectSave(new Error(ei.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ii, ui, Ui;
        const ei = this.deps.client.view(),
          Ri = ei !== this.lastView;
        this.lastView = ei, this.opening && null !== ei && ei.state !== li.Jd.None && ei.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, mi.g)()), this.cropAsked ? (this.cropAsked = !1, null !== ei && ei.state === li.Jd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== ei && ei.state !== li.Jd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Wi = 0 === this.settleFrames && 0 === (null !== (ii = null === (ui = (Ui = this.deps).meshPending) || void 0 === ui ? void 0 : ui.call(Ui)) && void 0 !== ii ? ii : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Wi && this.release("opening"), this.holds.has("seek") && Wi && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Wi && this.release("crop");
        const Gi = this.now();
        for (const [mi, li] of this.holds) !vi.has(mi) && Gi - li >= Ii && this.release(mi);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Ri && this.deps.onChange()
      }
      cropped() {
        (0, mi.g)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ii) {
        switch (ii.reason) {
          case li.Ad.TooLarge:
            break;
          case li.Ad.Open:
          case li.Ad.NothingStaged: {
            this.opening = !1, this.release("opening");
            const ui = (0, Wi.h)(ii.version) ? ei.c.replayTooOld : ei.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(ui), this.settleOpen(new Error(ui.text));
            break
          }
          case li.Ad.Crop:
            if (ii.code === li.zd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(ei.c.cropFailed);
            break;
          case li.Ad.ModuleTrap:
          case li.Ad.ModuleLoad:
          case li.Ad.Port:
            this.moduleEnded(ii.reason === li.Ad.ModuleTrap ? ei.c.coreStopped : ei.c.cantOpen);
            break;
          case li.Ad.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${ii.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(ii) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(ii), this.settleOpen(new Error(ii.text))
      }
      saveDone(ii) {
        const ui = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ui || void 0 === ui || ui.resolve(ii)
      }
      saveFailed(ii) {
        this.rejectSave(new Error(ii ? ei.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ii) {
        ii && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(ei.c.cropBusy.text)) : this.deps.notify(ei.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ii) {
        const ui = this.pendingOpen;
        this.pendingOpen = null, null === ii ? null === ui || void 0 === ui || ui.resolve() : null === ui || void 0 === ui || ui.reject(ii)
      }
      rejectSave(ii) {
        const ui = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ui || void 0 === ui || ui.reject(ii)
      }
      hold(ii) {
        const ui = 0 === this.holds.size;
        this.holds.set(ii, this.now()), ui && this.deps.setHoldDraws(!0)
      }
      release(ii) {
        this.holds.delete(ii) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);