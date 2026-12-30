export const id = 86;
export const ids = [86];
export const modules = {
  43084: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => em,
      h: () => ym,
      l: () => Fm
    });
    var am = Qm(447),
      Xm = Qm(32),
      Om = Qm(10867);
    const nm = "replayFileKeptForReload",
      gm = "replayFileKeptForReloadAt",
      Ym = "replayFileKeptForReloadTab",
      cm = 3e5,
      Km = 5e3;
    async function ym(mm, xm) {
      const Qm = Date.now(),
        Om = {
          at: Qm,
          bytes: mm,
          source: xm
        },
        cm = await Promise.race([(async () => await Xm.e.setItem(gm, Qm) && Xm.e.setItem(nm, Om))(), (0, am.J)(Km).then((() => !1))]);
      cm || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const ym = {
        at: Qm,
        RK: cm
      };
      Xm.i.setItem(Ym, ym)
    }

    function em() {
      return null !== Xm.i.getItem(Ym)
    }
    async function Fm() {
      var mm;
      const xm = Xm.i.getItem(Ym);
      null !== xm && Xm.i.removeItem(Ym);
      const Qm = Date.now(),
        am = await Xm.e.getItem(gm),
        Km = null !== xm && Qm - xm.at <= cm,
        ym = null !== xm && am === xm.at;
      let em = null;
      if (null !== am && (ym || ("number" !== typeof am || Qm - am > cm)) && (em = Km && ym && xm.RK ? await Xm.e.getItem(nm) : null, await Promise.all([Xm.e.removeItem(gm), Xm.e.removeItem(nm)])), !Km) return null;
      if ((null === (mm = em) || void 0 === mm ? void 0 : mm.at) !== xm.at) throw new Error(Om.d.replayNotKept.text);
      return {
        bytes: em.bytes,
        source: em.source
      }
    }
  },
  43077: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am,
      c: () => Om,
      f: () => Xm
    });
    const am = [9];

    function Xm(mm) {
      return am.includes(mm)
    }

    function Om(mm) {
      return null !== mm && mm >= 3 && mm < am[0]
    }
  },
  10891: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Ym,
      f: () => gm
    });
    var am = Qm(10870);
    const Xm = (new TextEncoder).encode("BLXFOLLO"),
      Om = "w",
      nm = "m";

    function gm(mm, xm) {
      if (null === xm || !am.e.test(xm.Tm)) return mm;
      const Qm = (new TextEncoder).encode(`${xm.whole?Om:nm}${xm.Tm}`),
        gm = new Uint8Array(mm.length + Qm.length + 1 + Xm.length);
      return gm.set(mm), gm.set(Qm, mm.length), gm[mm.length + Qm.length] = Qm.length, gm.set(Xm, mm.length + Qm.length + 1), gm
    }

    function Ym(mm, xm) {
      var Qm;
      const gm = null !== (Qm = xm.followEntityId) && void 0 !== Qm ? Qm : null;
      return null !== gm ? {
        Tm: gm,
        whole: !0 === xm.fromStart
      } : void 0 === xm.matchKey ? function(mm) {
        const xm = mm.length - Xm.length - 1,
          Qm = Xm.every(((Qm, am) => mm[xm + 1 + am] === Qm));
        if (xm < 0 || !Qm || mm[xm] > xm) return null;
        const gm = (new TextDecoder).decode(mm.subarray(xm - mm[xm], xm)),
          Ym = gm.slice(1);
        return gm[0] !== Om && gm[0] !== nm || !am.e.test(Ym) ? null : {
          Tm: Ym,
          whole: gm[0] === Om
        }
      }(mm) : null
    }
  },
  65713: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      HOLD_TIMEOUT_MS: () => ym,
      ReplayViewer: () => Fm
    });
    var am = Qm(10867),
      Xm = Qm(43084),
      Om = Qm(10891),
      nm = Qm(43077),
      gm = Qm(7256),
      Ym = Qm(8528),
      cm = Qm(54647);
    class Km {
      constructor() {
        this.asOpened = null, this.now = null, this.mark = null
      }
      get current() {
        return this.now
      }
      opening(mm) {
        this.asOpened = mm, this.now = null
      }
      opened(mm) {
        this.now = this.asOpened && {
          Tm: this.asOpened.Tm,
          whole: null === mm
        }, this.mark = mm
      }
      throughout() {
        return null === this.asOpened ? null : (this.now = {
          Tm: this.asOpened.Tm,
          whole: !0
        }, this.asOpened.Tm)
      }
      markSet(mm) {
        var xm, Qm;
        (null === mm || void 0 === mm ? void 0 : mm.inTick) === (null === (xm = this.mark) || void 0 === xm ? void 0 : xm.inTick) && (null === mm || void 0 === mm ? void 0 : mm.outTick) === (null === (Qm = this.mark) || void 0 === Qm ? void 0 : Qm.outTick) || this.dropOverMark()
      }
      cropped() {
        this.dropOverMark()
      }
      dropOverMark() {
        var mm;
        !1 === (null === (mm = this.now) || void 0 === mm ? void 0 : mm.whole) && (this.now = null)
      }
    }
    const ym = 1e4,
      em = new Set(["mF"]);
    class Fm {
      constructor(mm) {
        var xm;
        this.deps = mm, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.following = new Km, this.followThroughoutOnOpen = !1, this.lastView = null, this.now = void 0, this.now = null !== (xm = mm.now) && void 0 !== xm ? xm : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Ym.sd.None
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
        return this.cropping ? am.d.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(mm, xm) {
        var Qm, nm, gm, cm;
        const {
          client: Km
        } = this.deps;
        if (!this.playback) {
          if (!Km.setPlayback(!0)) throw new Error(am.d.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const ym = this.epoch,
          em = (0, Om.b)(mm, xm);
        let Fm;
        try {
          var bm;
          Fm = await Km.open(mm, (() => (0, Xm.h)(mm, xm)), null !== (bm = null === em || void 0 === em ? void 0 : em.Tm) && void 0 !== bm ? bm : null)
        } finally {
          this.loadingOpens--
        }
        if (ym !== this.epoch && "reloading" !== Fm) throw new Error(am.d.coreStopped.text);
        if ("opening" !== Fm) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const mm = function(mm) {
            switch (mm) {
              case "reloading":
                return null;
              case "stopped":
              case Ym.gd.ModuleTrap:
                return am.d.coreStopped;
              case Ym.gd.ModuleLoad:
                return am.d.viewerLoadFailed;
              case Ym.gd.TooLarge:
                return am.d.cantOpen
            }
          }(Fm);
          if (null === mm) return;
          throw new Error(mm.text)
        }
        return this.rejectSave(new Error(am.d.saveClosed.text)), this.fileName = null !== (Qm = null !== (nm = xm.fileName) && void 0 !== nm ? nm : null === (gm = xm.fileHandle) || void 0 === gm ? void 0 : gm.name) && void 0 !== Qm ? Qm : null, this.fileHandle = null !== (cm = xm.fileHandle) && void 0 !== cm ? cm : null, this.following.opening(em), this.followThroughoutOnOpen = !0 === (null === em || void 0 === em ? void 0 : em.whole) && !0 !== xm.fromStart, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((mm, xm) => {
          this.pendingOpen = {
            resolve: mm,
            reject: xm
          }
        }))
      }
      play() {
        this.holds.has("mF") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("mF")
      }
      seek(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qm = this.lastView;
        null !== Qm && (xm || mm < Qm.Py) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(mm, xm)
      }
      setSpeed(mm) {
        this.deps.client.setSpeed(mm)
      }
      setCameraMode(mm) {
        this.deps.client.setCameraMode(mm)
      }
      cycleCameraMode() {
        const mm = this.lastView;
        null !== mm && mm.state !== Ym.sd.None && this.setCameraMode(cm.d[(cm.d.indexOf(mm.cameraMode) + 1) % cm.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(mm) {
        this.edited(this.deps.client.setKeyframe(mm))
      }
      moveKeyframe(mm, xm) {
        this.edited(this.deps.client.moveKeyframe(mm, xm))
      }
      deleteKeyframes(mm, xm) {
        this.edited(this.deps.client.deleteKeyframes(mm, xm))
      }
      setMark(mm) {
        let {
          edit: xm = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Qm = this.deps.client.setMark(mm);
        Qm && !this.cropping && this.following.markSet(mm), xm && this.edited(Qm)
      }
      playFromStart() {
        this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.seek(0, !0)
      }
      followThroughout() {
        const mm = this.following.throughout();
        null !== mm && this.deps.client.follow(mm)
      }
      crop(mm, xm) {
        return !(xm <= mm) && (null !== this.pendingSave ? (this.deps.notify(am.d.saveBusy), !1) : !!this.deps.client.crop(mm, xm) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(am.d.saveBusy.text)) : new Promise(((mm, xm) => {
          let Qm = null;
          const am = {
            resolve: xm => {
              mm((0, Om.f)(xm, Qm))
            },
            reject: xm
          };
          this.pendingSave = am, this.editsAtSave = this.edits, this.deps.client.save((0, cm.g)()).then((mm => {
            this.pendingSave === am && (Qm = this.following.current, this.saveStarted(mm))
          }), (mm => {
            this.pendingSave === am && this.rejectSave(mm instanceof Error ? mm : new Error(String(mm)))
          }))
        }))
      }
      saveStarted(mm) {
        switch (mm) {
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
      markSaved(mm, xm) {
        var Qm, am;
        this.fileHandle = mm, this.fileName = null !== (Qm = null !== (am = null === mm || void 0 === mm ? void 0 : mm.name) && void 0 !== am ? am : xm) && void 0 !== Qm ? Qm : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(am.d.coreStopped.text)), this.rejectSave(new Error(am.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var mm, xm, Qm;
        const am = this.deps.client.view(),
          Xm = am !== this.lastView;
        this.lastView = am, this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.opening && null !== am && am.state !== Ym.sd.None && am.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.followOpened(am), this.settleOpen(null), (0, gm.e)()), this.cropAsked ? (this.cropAsked = !1, null !== am && am.state === Ym.sd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== am && am.state !== Ym.sd.Cropping && (this.cropRunning = !1, this.cropped()), this.settleFrames > 0 && this.settleFrames--;
        const Om = 0 === this.settleFrames && 0 === (null !== (mm = null === (xm = (Qm = this.deps).meshPending) || void 0 === xm ? void 0 : xm.call(Qm)) && void 0 !== mm ? mm : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Om && this.release("opening"), this.holds.has("seek") && Om && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Om && this.release("crop");
        const nm = this.now();
        for (const [gm, Ym] of this.holds) !em.has(gm) && nm - Ym >= ym && this.release(gm);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Xm && this.deps.onChange()
      }
      followOpened(mm) {
        let {
          mark: xm,
          Py: Qm
        } = mm;
        this.following.opened(xm), null !== xm && this.followThroughoutOnOpen && (this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.setMark(xm, {
          edit: !1
        }), (Qm < xm.inTick || Qm > xm.outTick) && this.seek(Qm, !0))
      }
      cropped() {
        (0, gm.e)(), this.following.cropped(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(mm) {
        switch (mm.reason) {
          case Ym.gd.TooLarge:
            break;
          case Ym.gd.Open:
          case Ym.gd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const xm = (0, nm.c)(mm.version) ? am.d.replayTooOld : am.d.cantOpen;
            null === this.pendingOpen && this.deps.notify(xm), this.settleOpen(new Error(xm.text));
            break
          }
          case Ym.gd.Crop:
            if (mm.code === Ym.ed.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(am.d.cropFailed);
            break;
          case Ym.gd.ModuleTrap:
          case Ym.gd.ModuleLoad:
          case Ym.gd.Port:
            this.moduleEnded(mm.reason === Ym.gd.ModuleTrap ? am.d.coreStopped : am.d.cantOpen);
            break;
          case Ym.gd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${mm.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(mm) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(mm), this.settleOpen(new Error(mm.text))
      }
      saveDone(mm) {
        const xm = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === xm || void 0 === xm || xm.resolve(mm)
      }
      saveFailed(mm) {
        this.rejectSave(new Error(mm ? am.d.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(mm) {
        mm && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(am.d.cropBusy.text)) : this.deps.notify(am.d.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(mm) {
        const xm = this.pendingOpen;
        this.pendingOpen = null, null === mm ? null === xm || void 0 === xm || xm.resolve() : null === xm || void 0 === xm || xm.reject(mm)
      }
      rejectSave(mm) {
        const xm = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === xm || void 0 === xm || xm.reject(mm)
      }
      hold(mm) {
        const xm = 0 === this.holds.size;
        this.holds.set(mm, this.now()), xm && this.deps.setHoldDraws(!0)
      }
      release(mm) {
        this.holds.delete(mm) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  10870: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Km,
      g: () => nm,
      h: () => Xm,
      j: () => em
    });
    const am = {
      reason: "matchNotKept"
    };

    function Xm(mm) {
      return "object" === typeof mm && null !== mm && mm.reason === am.reason
    }
    const Om = "replays/m/",
      nm = 7776e6,
      gm = "A-Za-z0-9_",
      Ym = new RegExp(`^${Om.replace(/\//g,"\\/")}\\d{8}\\/[${gm}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function cm(mm) {
      return "string" === typeof mm && Ym.test(mm)
    }
    const Km = /^[0-9A-Za-z_-]{1,24}$/;
    const ym = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Ym.source})|(${ym.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function em(mm) {
      return cm(mm) || function(mm) {
        return "string" === typeof mm && ym.test(mm)
      }(mm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);