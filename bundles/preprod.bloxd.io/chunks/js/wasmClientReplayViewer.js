export const id = 84;
export const ids = [84];
export const modules = {
  42698: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => jk,
      f: () => Mk
    });
    var Qk = Gk(745),
      hk = Gk(39),
      ck = Gk(10170);
    const xk = "replayFileKeptForReload",
      Hk = "replayFileKeptForReloadAt",
      Jk = "replayFileKeptForReloadTab",
      dk = 3e5,
      Zk = 5e3;
    async function jk(kk, mk) {
      const Gk = Date.now(),
        ck = {
          at: Gk,
          bytes: kk,
          source: mk
        },
        dk = await Promise.race([(async () => await hk.f.setItem(Hk, Gk) && hk.f.setItem(xk, ck))(), (0, Qk.L)(Zk).then((() => !1))]);
      dk || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const jk = {
        at: Gk,
        Sj: dk
      };
      hk.l.setItem(Jk, jk)
    }
    async function Mk() {
      var kk;
      const mk = hk.l.getItem(Jk);
      null !== mk && hk.l.removeItem(Jk);
      const Gk = Date.now(),
        Qk = await hk.f.getItem(Hk),
        Zk = null !== mk && Gk - mk.at <= dk,
        jk = null !== mk && Qk === mk.at;
      let Mk = null;
      if (null !== Qk && (jk || ("number" !== typeof Qk || Gk - Qk > dk)) && (Mk = Zk && jk && mk.Sj ? await hk.f.getItem(xk) : null, await Promise.all([hk.f.removeItem(Hk), hk.f.removeItem(xk)])), !Zk) return null;
      if ((null === (kk = Mk) || void 0 === kk ? void 0 : kk.at) !== mk.at) throw new Error(ck.c.replayNotKept.text);
      return {
        bytes: Mk.bytes,
        source: Mk.source
      }
    }
  },
  42689: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk,
      e: () => ck,
      h: () => hk
    });
    const Qk = [9];

    function hk(kk) {
      return Qk.includes(kk)
    }

    function ck(kk) {
      return null !== kk && kk >= 3 && kk < Qk[0]
    }
  },
  65264: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      HOLD_TIMEOUT_MS: () => dk,
      ReplayViewer: () => jk
    });
    var Qk = Gk(10170),
      hk = Gk(42698),
      ck = Gk(42689),
      xk = Gk(7208),
      Hk = Gk(7786),
      Jk = Gk(54213);
    const dk = 1e4,
      Zk = new Set(["un"]);
    class jk {
      constructor(kk) {
        var mk;
        this.deps = kk, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (mk = kk.now) && void 0 !== mk ? mk : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Hk.Gd.None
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
        return this.cropping ? Qk.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(kk, mk) {
        var Gk, ck, xk, Jk;
        const {
          client: dk
        } = this.deps;
        if (!this.playback) {
          if (!dk.setPlayback(!0)) throw new Error(Qk.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const Zk = this.epoch;
        let jk;
        try {
          var Mk;
          jk = await dk.open(kk, (() => (0, hk.d)(kk, mk)), null !== (Mk = mk.followEntityId) && void 0 !== Mk ? Mk : null)
        } finally {
          this.loadingOpens--
        }
        if (Zk !== this.epoch && "reloading" !== jk) throw new Error(Qk.c.coreStopped.text);
        if ("opening" !== jk) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const kk = function(kk) {
            switch (kk) {
              case "reloading":
                return null;
              case "stopped":
              case Hk.ud.ModuleTrap:
                return Qk.c.coreStopped;
              case Hk.ud.ModuleLoad:
                return Qk.c.viewerLoadFailed;
              case Hk.ud.TooLarge:
                return Qk.c.cantOpen
            }
          }(jk);
          if (null === kk) return;
          throw new Error(kk.text)
        }
        return this.rejectSave(new Error(Qk.c.saveClosed.text)), this.fileName = null !== (Gk = null !== (ck = mk.fileName) && void 0 !== ck ? ck : null === (xk = mk.fileHandle) || void 0 === xk ? void 0 : xk.name) && void 0 !== Gk ? Gk : null, this.fileHandle = null !== (Jk = mk.fileHandle) && void 0 !== Jk ? Jk : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((kk, mk) => {
          this.pendingOpen = {
            resolve: kk,
            reject: mk
          }
        }))
      }
      play() {
        this.holds.has("un") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("un")
      }
      seek(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gk = this.lastView;
        null !== Gk && (mk || kk < Gk.kM) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(kk, mk)
      }
      setSpeed(kk) {
        this.deps.client.setSpeed(kk)
      }
      setCameraMode(kk) {
        this.deps.client.setCameraMode(kk)
      }
      cycleCameraMode() {
        const kk = this.lastView;
        null !== kk && kk.state !== Hk.Gd.None && this.setCameraMode(Jk.c[(Jk.c.indexOf(kk.cameraMode) + 1) % Jk.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(kk) {
        this.edited(this.deps.client.setKeyframe(kk))
      }
      moveKeyframe(kk, mk) {
        this.edited(this.deps.client.moveKeyframe(kk, mk))
      }
      deleteKeyframes(kk, mk) {
        this.edited(this.deps.client.deleteKeyframes(kk, mk))
      }
      setMark(kk) {
        let {
          edit: mk = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Gk = this.deps.client.setMark(kk);
        mk && this.edited(Gk)
      }
      crop(kk, mk) {
        return !(mk <= kk) && (null !== this.pendingSave ? (this.deps.notify(Qk.c.saveBusy), !1) : !!this.deps.client.crop(kk, mk) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Qk.c.saveBusy.text)) : new Promise(((kk, mk) => {
          const Gk = {
            resolve: kk,
            reject: mk
          };
          this.pendingSave = Gk, this.editsAtSave = this.edits, this.deps.client.save((0, Jk.f)()).then((kk => {
            this.pendingSave === Gk && this.saveStarted(kk)
          }), (kk => {
            this.pendingSave === Gk && this.rejectSave(kk instanceof Error ? kk : new Error(String(kk)))
          }))
        }))
      }
      saveStarted(kk) {
        switch (kk) {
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
      markSaved(kk, mk) {
        var Gk, Qk;
        this.fileHandle = kk, this.fileName = null !== (Gk = null !== (Qk = null === kk || void 0 === kk ? void 0 : kk.name) && void 0 !== Qk ? Qk : mk) && void 0 !== Gk ? Gk : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Qk.c.coreStopped.text)), this.rejectSave(new Error(Qk.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var kk, mk, Gk;
        const Qk = this.deps.client.view(),
          hk = Qk !== this.lastView;
        this.lastView = Qk, this.opening && null !== Qk && Qk.state !== Hk.Gd.None && Qk.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, xk.d)()), this.cropAsked ? (this.cropAsked = !1, null !== Qk && Qk.state === Hk.Gd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Qk && Qk.state !== Hk.Gd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const ck = 0 === this.settleFrames && 0 === (null !== (kk = null === (mk = (Gk = this.deps).meshPending) || void 0 === mk ? void 0 : mk.call(Gk)) && void 0 !== kk ? kk : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && ck && this.release("opening"), this.holds.has("seek") && ck && this.release("seek"), this.holds.has("crop") && !this.cropRunning && ck && this.release("crop");
        const Jk = this.now();
        for (const [xk, Hk] of this.holds) !Zk.has(xk) && Jk - Hk >= dk && this.release(xk);
        this.saveRefused && !this.cropping && this.saveFailed(!1), hk && this.deps.onChange()
      }
      cropped() {
        (0, xk.d)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(kk) {
        switch (kk.reason) {
          case Hk.ud.TooLarge:
            break;
          case Hk.ud.Open:
          case Hk.ud.NothingStaged: {
            this.opening = !1, this.release("opening");
            const mk = (0, ck.e)(kk.version) ? Qk.c.replayTooOld : Qk.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(mk), this.settleOpen(new Error(mk.text));
            break
          }
          case Hk.ud.Crop:
            if (kk.code === Hk.sd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Qk.c.cropFailed);
            break;
          case Hk.ud.ModuleTrap:
          case Hk.ud.ModuleLoad:
          case Hk.ud.Port:
            this.moduleEnded(kk.reason === Hk.ud.ModuleTrap ? Qk.c.coreStopped : Qk.c.cantOpen);
            break;
          case Hk.ud.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${kk.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(kk) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(kk), this.settleOpen(new Error(kk.text))
      }
      saveDone(kk) {
        const mk = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === mk || void 0 === mk || mk.resolve(kk)
      }
      saveFailed(kk) {
        this.rejectSave(new Error(kk ? Qk.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(kk) {
        kk && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Qk.c.cropBusy.text)) : this.deps.notify(Qk.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(kk) {
        const mk = this.pendingOpen;
        this.pendingOpen = null, null === kk ? null === mk || void 0 === mk || mk.resolve() : null === mk || void 0 === mk || mk.reject(kk)
      }
      rejectSave(kk) {
        const mk = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === mk || void 0 === mk || mk.reject(kk)
      }
      hold(kk) {
        const mk = 0 === this.holds.size;
        this.holds.set(kk, this.now()), mk && this.deps.setHoldDraws(!0)
      }
      release(kk) {
        this.holds.delete(kk) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);