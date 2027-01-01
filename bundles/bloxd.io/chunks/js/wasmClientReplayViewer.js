export const id = 86;
export const ids = [86];
export const modules = {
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
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);