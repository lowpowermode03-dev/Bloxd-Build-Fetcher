export const id = 85;
export const ids = [85];
export const modules = {
  42741: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => xt,
      g: () => nt
    });
    var kt = Bt(467),
      St = Bt(31),
      Nt = Bt(10429);
    const gt = "replayFileKeptForReload",
      Lt = "replayFileKeptForReloadAt",
      Yt = "replayFileKeptForReloadTab",
      Dt = 3e5,
      dt = 5e3;
    async function xt(tt, rt) {
      const Bt = Date.now(),
        Nt = {
          at: Bt,
          bytes: tt,
          source: rt
        },
        Dt = await Promise.race([(async () => await St.e.setItem(Lt, Bt) && St.e.setItem(gt, Nt))(), (0, kt.I)(dt).then((() => !1))]);
      Dt || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const xt = {
        at: Bt,
        Vx: Dt
      };
      St.m.setItem(Yt, xt)
    }
    async function nt() {
      var tt;
      const rt = St.m.getItem(Yt);
      null !== rt && St.m.removeItem(Yt);
      const Bt = Date.now(),
        kt = await St.e.getItem(Lt),
        dt = null !== rt && Bt - rt.at <= Dt,
        xt = null !== rt && kt === rt.at;
      let nt = null;
      if (null !== kt && (xt || ("number" !== typeof kt || Bt - kt > Dt)) && (nt = dt && xt && rt.Vx ? await St.e.getItem(gt) : null, await Promise.all([St.e.removeItem(Lt), St.e.removeItem(gt)])), !dt) return null;
      if ((null === (tt = nt) || void 0 === tt ? void 0 : tt.at) !== rt.at) throw new Error(Nt.c.replayNotKept.text);
      return {
        bytes: nt.bytes,
        source: nt.source
      }
    }
  },
  42737: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt,
      e: () => Nt,
      f: () => St
    });
    const kt = [9];

    function St(tt) {
      return kt.includes(tt)
    }

    function Nt(tt) {
      return null !== tt && tt >= 3 && tt < kt[0]
    }
  },
  65098: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      HOLD_TIMEOUT_MS: () => Dt,
      ReplayViewer: () => xt
    });
    var kt = Bt(10429),
      St = Bt(42741),
      Nt = Bt(42737),
      gt = Bt(7373),
      Lt = Bt(8087),
      Yt = Bt(54161);
    const Dt = 1e4,
      dt = new Set(["jU"]);
    class xt {
      constructor(tt) {
        var rt;
        this.deps = tt, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.followEntityId = null, this.lastView = null, this.now = void 0, this.now = null !== (rt = tt.now) && void 0 !== rt ? rt : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Lt.rd.None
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
        return this.cropping ? kt.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(tt, rt) {
        var Bt, Nt, gt, Yt, Dt;
        const {
          client: dt
        } = this.deps;
        if (!this.playback) {
          if (!dt.setPlayback(!0)) throw new Error(kt.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const xt = this.epoch;
        let nt;
        try {
          var Ut;
          nt = await dt.open(tt, (() => (0, St.e)(tt, rt)), null !== (Ut = rt.followEntityId) && void 0 !== Ut ? Ut : null)
        } finally {
          this.loadingOpens--
        }
        if (xt !== this.epoch && "reloading" !== nt) throw new Error(kt.c.coreStopped.text);
        if ("opening" !== nt) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const tt = function(tt) {
            switch (tt) {
              case "reloading":
                return null;
              case "stopped":
              case Lt.fd.ModuleTrap:
                return kt.c.coreStopped;
              case Lt.fd.ModuleLoad:
                return kt.c.viewerLoadFailed;
              case Lt.fd.TooLarge:
                return kt.c.cantOpen
            }
          }(nt);
          if (null === tt) return;
          throw new Error(tt.text)
        }
        return this.rejectSave(new Error(kt.c.saveClosed.text)), this.fileName = null !== (Bt = null !== (Nt = rt.fileName) && void 0 !== Nt ? Nt : null === (gt = rt.fileHandle) || void 0 === gt ? void 0 : gt.name) && void 0 !== Bt ? Bt : null, this.fileHandle = null !== (Yt = rt.fileHandle) && void 0 !== Yt ? Yt : null, this.followEntityId = null !== (Dt = rt.followEntityId) && void 0 !== Dt ? Dt : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((tt, rt) => {
          this.pendingOpen = {
            resolve: tt,
            reject: rt
          }
        }))
      }
      play() {
        this.holds.has("jU") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("jU")
      }
      seek(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bt = this.lastView;
        null !== Bt && (rt || tt < Bt.kn) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(tt, rt)
      }
      setSpeed(tt) {
        this.deps.client.setSpeed(tt)
      }
      setCameraMode(tt) {
        this.deps.client.setCameraMode(tt)
      }
      cycleCameraMode() {
        const tt = this.lastView;
        null !== tt && tt.state !== Lt.rd.None && this.setCameraMode(Yt.d[(Yt.d.indexOf(tt.cameraMode) + 1) % Yt.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(tt) {
        this.edited(this.deps.client.setKeyframe(tt))
      }
      moveKeyframe(tt, rt) {
        this.edited(this.deps.client.moveKeyframe(tt, rt))
      }
      deleteKeyframes(tt, rt) {
        this.edited(this.deps.client.deleteKeyframes(tt, rt))
      }
      setMark(tt) {
        let {
          edit: rt = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Bt = this.deps.client.setMark(tt);
        rt && this.edited(Bt)
      }
      playFromStart() {
        this.setMark(null, {
          edit: !1
        }), null !== this.followEntityId && this.deps.client.follow(this.followEntityId), this.seek(0, !0)
      }
      crop(tt, rt) {
        return !(rt <= tt) && (null !== this.pendingSave ? (this.deps.notify(kt.c.saveBusy), !1) : !!this.deps.client.crop(tt, rt) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(kt.c.saveBusy.text)) : new Promise(((tt, rt) => {
          const Bt = {
            resolve: tt,
            reject: rt
          };
          this.pendingSave = Bt, this.editsAtSave = this.edits, this.deps.client.save((0, Yt.e)()).then((tt => {
            this.pendingSave === Bt && this.saveStarted(tt)
          }), (tt => {
            this.pendingSave === Bt && this.rejectSave(tt instanceof Error ? tt : new Error(String(tt)))
          }))
        }))
      }
      saveStarted(tt) {
        switch (tt) {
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
      markSaved(tt, rt) {
        var Bt, kt;
        this.fileHandle = tt, this.fileName = null !== (Bt = null !== (kt = null === tt || void 0 === tt ? void 0 : tt.name) && void 0 !== kt ? kt : rt) && void 0 !== Bt ? Bt : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(kt.c.coreStopped.text)), this.rejectSave(new Error(kt.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var tt, rt, Bt;
        const kt = this.deps.client.view(),
          St = kt !== this.lastView;
        this.lastView = kt, this.opening && null !== kt && kt.state !== Lt.rd.None && kt.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, gt.e)()), this.cropAsked ? (this.cropAsked = !1, null !== kt && kt.state === Lt.rd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== kt && kt.state !== Lt.rd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Nt = 0 === this.settleFrames && 0 === (null !== (tt = null === (rt = (Bt = this.deps).meshPending) || void 0 === rt ? void 0 : rt.call(Bt)) && void 0 !== tt ? tt : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Nt && this.release("opening"), this.holds.has("seek") && Nt && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Nt && this.release("crop");
        const Yt = this.now();
        for (const [gt, Lt] of this.holds) !dt.has(gt) && Yt - Lt >= Dt && this.release(gt);
        this.saveRefused && !this.cropping && this.saveFailed(!1), St && this.deps.onChange()
      }
      cropped() {
        (0, gt.e)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(tt) {
        switch (tt.reason) {
          case Lt.fd.TooLarge:
            break;
          case Lt.fd.Open:
          case Lt.fd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const rt = (0, Nt.e)(tt.version) ? kt.c.replayTooOld : kt.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(rt), this.settleOpen(new Error(rt.text));
            break
          }
          case Lt.fd.Crop:
            if (tt.code === Lt.cd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(kt.c.cropFailed);
            break;
          case Lt.fd.ModuleTrap:
          case Lt.fd.ModuleLoad:
          case Lt.fd.Port:
            this.moduleEnded(tt.reason === Lt.fd.ModuleTrap ? kt.c.coreStopped : kt.c.cantOpen);
            break;
          case Lt.fd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${tt.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(tt) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(tt), this.settleOpen(new Error(tt.text))
      }
      saveDone(tt) {
        const rt = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === rt || void 0 === rt || rt.resolve(tt)
      }
      saveFailed(tt) {
        this.rejectSave(new Error(tt ? kt.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(tt) {
        tt && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(kt.c.cropBusy.text)) : this.deps.notify(kt.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(tt) {
        const rt = this.pendingOpen;
        this.pendingOpen = null, null === tt ? null === rt || void 0 === rt || rt.resolve() : null === rt || void 0 === rt || rt.reject(tt)
      }
      rejectSave(tt) {
        const rt = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === rt || void 0 === rt || rt.reject(tt)
      }
      hold(tt) {
        const rt = 0 === this.holds.size;
        this.holds.set(tt, this.now()), rt && this.deps.setHoldDraws(!0)
      }
      release(tt) {
        this.holds.delete(tt) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);