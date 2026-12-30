export const id = 86;
export const ids = [86];
export const modules = {
  43454: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => hm,
      f: () => bm
    });
    var dm = Um(469),
      xm = Um(25),
      Am = Um(10885);
    const Dm = "replayFileKeptForReload",
      Bm = "replayFileKeptForReloadAt",
      Pm = "replayFileKeptForReloadTab",
      Lm = 3e5,
      Fm = 5e3;
    async function hm(mm, Hm) {
      const Um = Date.now(),
        Am = {
          at: Um,
          bytes: mm,
          source: Hm
        },
        Lm = await Promise.race([(async () => await xm.e.setItem(Bm, Um) && xm.e.setItem(Dm, Am))(), (0, dm.P)(Fm).then((() => !1))]);
      Lm || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const hm = {
        at: Um,
        Gh: Lm
      };
      xm.i.setItem(Pm, hm)
    }
    async function bm() {
      var mm;
      const Hm = xm.i.getItem(Pm);
      null !== Hm && xm.i.removeItem(Pm);
      const Um = Date.now(),
        dm = await xm.e.getItem(Bm),
        Fm = null !== Hm && Um - Hm.at <= Lm,
        hm = null !== Hm && dm === Hm.at;
      let bm = null;
      if (null !== dm && (hm || ("number" !== typeof dm || Um - dm > Lm)) && (bm = Fm && hm && Hm.Gh ? await xm.e.getItem(Dm) : null, await Promise.all([xm.e.removeItem(Bm), xm.e.removeItem(Dm)])), !Fm) return null;
      if ((null === (mm = bm) || void 0 === mm ? void 0 : mm.at) !== Hm.at) throw new Error(Am.c.replayNotKept.text);
      return {
        bytes: bm.bytes,
        source: bm.source
      }
    }
  },
  43450: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => dm,
      i: () => Am,
      l: () => xm
    });
    const dm = [9];

    function xm(mm) {
      return dm.includes(mm)
    }

    function Am(mm) {
      return null !== mm && mm >= 3 && mm < dm[0]
    }
  },
  10909: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Pm,
      e: () => Bm
    });
    var dm = Um(10888);
    const xm = (new TextEncoder).encode("BLXFOLLO"),
      Am = "w",
      Dm = "m";

    function Bm(mm, Hm) {
      if (null === Hm || !dm.d.test(Hm.Kd)) return mm;
      const Um = (new TextEncoder).encode(`${Hm.whole?Am:Dm}${Hm.Kd}`),
        Bm = new Uint8Array(mm.length + Um.length + 1 + xm.length);
      return Bm.set(mm), Bm.set(Um, mm.length), Bm[mm.length + Um.length] = Um.length, Bm.set(xm, mm.length + Um.length + 1), Bm
    }

    function Pm(mm, Hm) {
      var Um;
      const Bm = null !== (Um = Hm.followEntityId) && void 0 !== Um ? Um : null;
      return null !== Bm ? {
        Kd: Bm,
        whole: !0 === Hm.fromStart
      } : void 0 === Hm.matchKey ? function(mm) {
        const Hm = mm.length - xm.length - 1,
          Um = xm.every(((Um, dm) => mm[Hm + 1 + dm] === Um));
        if (Hm < 0 || !Um || mm[Hm] > Hm) return null;
        const Bm = (new TextDecoder).decode(mm.subarray(Hm - mm[Hm], Hm)),
          Pm = Bm.slice(1);
        return Bm[0] !== Am && Bm[0] !== Dm || !dm.d.test(Pm) ? null : {
          Kd: Pm,
          whole: Bm[0] === Am
        }
      }(mm) : null
    }
  },
  66005: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      HOLD_TIMEOUT_MS: () => hm,
      ReplayViewer: () => am
    });
    var dm = Um(10885),
      xm = Um(43454),
      Am = Um(10909),
      Dm = Um(43450),
      Bm = Um(7218),
      Pm = Um(8570),
      Lm = Um(54911);
    class Fm {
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
          Kd: this.asOpened.Kd,
          whole: null === mm
        }, this.mark = mm
      }
      throughout() {
        return null === this.asOpened ? null : (this.now = {
          Kd: this.asOpened.Kd,
          whole: !0
        }, this.asOpened.Kd)
      }
      markSet(mm) {
        var Hm, Um;
        (null === mm || void 0 === mm ? void 0 : mm.inTick) === (null === (Hm = this.mark) || void 0 === Hm ? void 0 : Hm.inTick) && (null === mm || void 0 === mm ? void 0 : mm.outTick) === (null === (Um = this.mark) || void 0 === Um ? void 0 : Um.outTick) || this.dropOverMark()
      }
      cropped() {
        this.dropOverMark()
      }
      dropOverMark() {
        var mm;
        !1 === (null === (mm = this.now) || void 0 === mm ? void 0 : mm.whole) && (this.now = null)
      }
    }
    const hm = 1e4,
      bm = new Set(["ya"]);
    class am {
      constructor(mm) {
        var Hm;
        this.deps = mm, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.following = new Fm, this.followThroughoutOnOpen = !1, this.lastView = null, this.now = void 0, this.now = null !== (Hm = mm.now) && void 0 !== Hm ? Hm : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Pm.yd.None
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
        return this.cropping ? dm.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(mm, Hm) {
        var Um, Dm, Bm, Lm;
        const {
          client: Fm
        } = this.deps;
        if (!this.playback) {
          if (!Fm.setPlayback(!0)) throw new Error(dm.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const hm = this.epoch,
          bm = (0, Am.d)(mm, Hm);
        let am;
        try {
          var km;
          am = await Fm.open(mm, (() => (0, xm.d)(mm, Hm)), null !== (km = null === bm || void 0 === bm ? void 0 : bm.Kd) && void 0 !== km ? km : null)
        } finally {
          this.loadingOpens--
        }
        if (hm !== this.epoch && "reloading" !== am) throw new Error(dm.c.coreStopped.text);
        if ("opening" !== am) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const mm = function(mm) {
            switch (mm) {
              case "reloading":
                return null;
              case "stopped":
              case Pm.od.ModuleTrap:
                return dm.c.coreStopped;
              case Pm.od.ModuleLoad:
                return dm.c.viewerLoadFailed;
              case Pm.od.TooLarge:
                return dm.c.cantOpen
            }
          }(am);
          if (null === mm) return;
          throw new Error(mm.text)
        }
        return this.rejectSave(new Error(dm.c.saveClosed.text)), this.fileName = null !== (Um = null !== (Dm = Hm.fileName) && void 0 !== Dm ? Dm : null === (Bm = Hm.fileHandle) || void 0 === Bm ? void 0 : Bm.name) && void 0 !== Um ? Um : null, this.fileHandle = null !== (Lm = Hm.fileHandle) && void 0 !== Lm ? Lm : null, this.following.opening(bm), this.followThroughoutOnOpen = !0 === (null === bm || void 0 === bm ? void 0 : bm.whole) && !0 !== Hm.fromStart, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((mm, Hm) => {
          this.pendingOpen = {
            resolve: mm,
            reject: Hm
          }
        }))
      }
      play() {
        this.holds.has("ya") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("ya")
      }
      seek(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Um = this.lastView;
        null !== Um && (Hm || mm < Um.Rb) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(mm, Hm)
      }
      setSpeed(mm) {
        this.deps.client.setSpeed(mm)
      }
      setCameraMode(mm) {
        this.deps.client.setCameraMode(mm)
      }
      cycleCameraMode() {
        const mm = this.lastView;
        null !== mm && mm.state !== Pm.yd.None && this.setCameraMode(Lm.d[(Lm.d.indexOf(mm.cameraMode) + 1) % Lm.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(mm) {
        this.edited(this.deps.client.setKeyframe(mm))
      }
      moveKeyframe(mm, Hm) {
        this.edited(this.deps.client.moveKeyframe(mm, Hm))
      }
      deleteKeyframes(mm, Hm) {
        this.edited(this.deps.client.deleteKeyframes(mm, Hm))
      }
      setMark(mm) {
        let {
          edit: Hm = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Um = this.deps.client.setMark(mm);
        Um && !this.cropping && this.following.markSet(mm), Hm && this.edited(Um)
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
      crop(mm, Hm) {
        return !(Hm <= mm) && (null !== this.pendingSave ? (this.deps.notify(dm.c.saveBusy), !1) : !!this.deps.client.crop(mm, Hm) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(dm.c.saveBusy.text)) : new Promise(((mm, Hm) => {
          let Um = null;
          const dm = {
            resolve: Hm => {
              mm((0, Am.e)(Hm, Um))
            },
            reject: Hm
          };
          this.pendingSave = dm, this.editsAtSave = this.edits, this.deps.client.save((0, Lm.f)()).then((mm => {
            this.pendingSave === dm && (Um = this.following.current, this.saveStarted(mm))
          }), (mm => {
            this.pendingSave === dm && this.rejectSave(mm instanceof Error ? mm : new Error(String(mm)))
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
      markSaved(mm, Hm) {
        var Um, dm;
        this.fileHandle = mm, this.fileName = null !== (Um = null !== (dm = null === mm || void 0 === mm ? void 0 : mm.name) && void 0 !== dm ? dm : Hm) && void 0 !== Um ? Um : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(dm.c.coreStopped.text)), this.rejectSave(new Error(dm.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var mm, Hm, Um;
        const dm = this.deps.client.view(),
          xm = dm !== this.lastView;
        this.lastView = dm, this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.opening && null !== dm && dm.state !== Pm.yd.None && dm.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.followOpened(dm), this.settleOpen(null), (0, Bm.i)()), this.cropAsked ? (this.cropAsked = !1, null !== dm && dm.state === Pm.yd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== dm && dm.state !== Pm.yd.Cropping && (this.cropRunning = !1, this.cropped()), this.settleFrames > 0 && this.settleFrames--;
        const Am = 0 === this.settleFrames && 0 === (null !== (mm = null === (Hm = (Um = this.deps).meshPending) || void 0 === Hm ? void 0 : Hm.call(Um)) && void 0 !== mm ? mm : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Am && this.release("opening"), this.holds.has("seek") && Am && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Am && this.release("crop");
        const Dm = this.now();
        for (const [Bm, Pm] of this.holds) !bm.has(Bm) && Dm - Pm >= hm && this.release(Bm);
        this.saveRefused && !this.cropping && this.saveFailed(!1), xm && this.deps.onChange()
      }
      followOpened(mm) {
        let {
          mark: Hm,
          Rb: Um
        } = mm;
        this.following.opened(Hm), null !== Hm && this.followThroughoutOnOpen && (this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.setMark(Hm, {
          edit: !1
        }), (Um < Hm.inTick || Um > Hm.outTick) && this.seek(Um, !0))
      }
      cropped() {
        (0, Bm.i)(), this.following.cropped(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(mm) {
        switch (mm.reason) {
          case Pm.od.TooLarge:
            break;
          case Pm.od.Open:
          case Pm.od.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Hm = (0, Dm.i)(mm.version) ? dm.c.replayTooOld : dm.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(Hm), this.settleOpen(new Error(Hm.text));
            break
          }
          case Pm.od.Crop:
            if (mm.code === Pm.md.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(dm.c.cropFailed);
            break;
          case Pm.od.ModuleTrap:
          case Pm.od.ModuleLoad:
          case Pm.od.Port:
            this.moduleEnded(mm.reason === Pm.od.ModuleTrap ? dm.c.coreStopped : dm.c.cantOpen);
            break;
          case Pm.od.NotLive:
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
        const Hm = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Hm || void 0 === Hm || Hm.resolve(mm)
      }
      saveFailed(mm) {
        this.rejectSave(new Error(mm ? dm.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(mm) {
        mm && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(dm.c.cropBusy.text)) : this.deps.notify(dm.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(mm) {
        const Hm = this.pendingOpen;
        this.pendingOpen = null, null === mm ? null === Hm || void 0 === Hm || Hm.resolve() : null === Hm || void 0 === Hm || Hm.reject(mm)
      }
      rejectSave(mm) {
        const Hm = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Hm || void 0 === Hm || Hm.reject(mm)
      }
      hold(mm) {
        const Hm = 0 === this.holds.size;
        this.holds.set(mm, this.now()), Hm && this.deps.setHoldDraws(!0)
      }
      release(mm) {
        this.holds.delete(mm) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  10888: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Fm,
      h: () => Dm,
      i: () => xm,
      m: () => bm
    });
    const dm = {
      reason: "matchNotKept"
    };

    function xm(mm) {
      return "object" === typeof mm && null !== mm && mm.reason === dm.reason
    }
    const Am = "replays/m/",
      Dm = 7776e6,
      Bm = "A-Za-z0-9_",
      Pm = new RegExp(`^${Am.replace(/\//g,"\\/")}\\d{8}\\/[${Bm}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Lm(mm) {
      return "string" === typeof mm && Pm.test(mm)
    }
    const Fm = /^[0-9A-Za-z_-]{1,24}$/;
    const hm = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Pm.source})|(${hm.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function bm(mm) {
      return Lm(mm) || function(mm) {
        return "string" === typeof mm && hm.test(mm)
      }(mm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);