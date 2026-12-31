export const id = 86;
export const ids = [86];
export const modules = {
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
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);