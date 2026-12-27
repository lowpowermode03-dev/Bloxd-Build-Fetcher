export const id = 85;
export const ids = [85];
export const modules = {
  43215: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => IZ,
      g: () => CZ
    });
    var aZ = QZ(472),
      sZ = QZ(34),
      GZ = QZ(10648);
    const pZ = "replayFileKeptForReload",
      yZ = "replayFileKeptForReloadAt",
      rZ = "replayFileKeptForReloadTab",
      NZ = 3e5,
      gZ = 5e3;
    async function IZ(ZZ, fZ) {
      const QZ = Date.now(),
        GZ = {
          at: QZ,
          bytes: ZZ,
          source: fZ
        },
        NZ = await Promise.race([(async () => await sZ.g.setItem(yZ, QZ) && sZ.g.setItem(pZ, GZ))(), (0, aZ.N)(gZ).then((() => !1))]);
      NZ || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const IZ = {
        at: QZ,
        ZC: NZ
      };
      sZ.m.setItem(rZ, IZ)
    }
    async function CZ() {
      var ZZ;
      const fZ = sZ.m.getItem(rZ);
      null !== fZ && sZ.m.removeItem(rZ);
      const QZ = Date.now(),
        aZ = await sZ.g.getItem(yZ),
        gZ = null !== fZ && QZ - fZ.at <= NZ,
        IZ = null !== fZ && aZ === fZ.at;
      let CZ = null;
      if (null !== aZ && (IZ || ("number" !== typeof aZ || QZ - aZ > NZ)) && (CZ = gZ && IZ && fZ.ZC ? await sZ.g.getItem(pZ) : null, await Promise.all([sZ.g.removeItem(yZ), sZ.g.removeItem(pZ)])), !gZ) return null;
      if ((null === (ZZ = CZ) || void 0 === ZZ ? void 0 : ZZ.at) !== fZ.at) throw new Error(GZ.e.replayNotKept.text);
      return {
        bytes: CZ.bytes,
        source: CZ.source
      }
    }
  },
  43210: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ,
      d: () => GZ,
      e: () => sZ
    });
    const aZ = [9];

    function sZ(ZZ) {
      return aZ.includes(ZZ)
    }

    function GZ(ZZ) {
      return null !== ZZ && ZZ >= 3 && ZZ < aZ[0]
    }
  },
  10673: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ,
      e: () => yZ
    });
    var aZ = QZ(10654);
    const sZ = (new TextEncoder).encode("BLXFOLLO"),
      GZ = "w",
      pZ = "m";

    function yZ(ZZ, fZ) {
      if (null === fZ || !aZ.d.test(fZ.pG)) return ZZ;
      const QZ = (new TextEncoder).encode(`${fZ.whole?GZ:pZ}${fZ.pG}`),
        yZ = new Uint8Array(ZZ.length + QZ.length + 1 + sZ.length);
      return yZ.set(ZZ), yZ.set(QZ, ZZ.length), yZ[ZZ.length + QZ.length] = QZ.length, yZ.set(sZ, ZZ.length + QZ.length + 1), yZ
    }

    function rZ(ZZ, fZ) {
      var QZ;
      const yZ = null !== (QZ = fZ.followEntityId) && void 0 !== QZ ? QZ : null;
      return null !== yZ ? {
        pG: yZ,
        whole: !0 === fZ.fromStart
      } : void 0 === fZ.matchKey ? function(ZZ) {
        const fZ = ZZ.length - sZ.length - 1,
          QZ = sZ.every(((QZ, aZ) => ZZ[fZ + 1 + aZ] === QZ));
        if (fZ < 0 || !QZ || ZZ[fZ] > fZ) return null;
        const yZ = (new TextDecoder).decode(ZZ.subarray(fZ - ZZ[fZ], fZ)),
          rZ = yZ.slice(1);
        return yZ[0] !== GZ && yZ[0] !== pZ || !aZ.d.test(rZ) ? null : {
          pG: rZ,
          whole: yZ[0] === GZ
        }
      }(ZZ) : null
    }
  },
  65941: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      HOLD_TIMEOUT_MS: () => IZ,
      ReplayViewer: () => KZ
    });
    var aZ = QZ(10648),
      sZ = QZ(43215),
      GZ = QZ(10673),
      pZ = QZ(43210),
      yZ = QZ(7643),
      rZ = QZ(8383),
      NZ = QZ(54685);
    class gZ {
      constructor() {
        this.asOpened = null, this.now = null, this.mark = null
      }
      get current() {
        return this.now
      }
      opening(ZZ) {
        this.asOpened = ZZ, this.now = null
      }
      opened(ZZ) {
        this.now = this.asOpened && {
          pG: this.asOpened.pG,
          whole: null === ZZ
        }, this.mark = ZZ
      }
      throughout() {
        return null === this.asOpened ? null : (this.now = {
          pG: this.asOpened.pG,
          whole: !0
        }, this.asOpened.pG)
      }
      markSet(ZZ) {
        var fZ, QZ;
        (null === ZZ || void 0 === ZZ ? void 0 : ZZ.inTick) === (null === (fZ = this.mark) || void 0 === fZ ? void 0 : fZ.inTick) && (null === ZZ || void 0 === ZZ ? void 0 : ZZ.outTick) === (null === (QZ = this.mark) || void 0 === QZ ? void 0 : QZ.outTick) || this.dropOverMark()
      }
      cropped() {
        this.dropOverMark()
      }
      dropOverMark() {
        var ZZ;
        !1 === (null === (ZZ = this.now) || void 0 === ZZ ? void 0 : ZZ.whole) && (this.now = null)
      }
    }
    const IZ = 1e4,
      CZ = new Set(["VK"]);
    class KZ {
      constructor(ZZ) {
        var fZ;
        this.deps = ZZ, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.following = new gZ, this.followThroughoutOnOpen = !1, this.lastView = null, this.now = void 0, this.now = null !== (fZ = ZZ.now) && void 0 !== fZ ? fZ : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== rZ.Hd.None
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
        return this.cropping ? aZ.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ZZ, fZ) {
        var QZ, pZ, yZ, NZ;
        const {
          client: gZ
        } = this.deps;
        if (!this.playback) {
          if (!gZ.setPlayback(!0)) throw new Error(aZ.e.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const IZ = this.epoch,
          CZ = (0, GZ.b)(ZZ, fZ);
        let KZ;
        try {
          var vZ;
          KZ = await gZ.open(ZZ, (() => (0, sZ.e)(ZZ, fZ)), null !== (vZ = null === CZ || void 0 === CZ ? void 0 : CZ.pG) && void 0 !== vZ ? vZ : null)
        } finally {
          this.loadingOpens--
        }
        if (IZ !== this.epoch && "reloading" !== KZ) throw new Error(aZ.e.coreStopped.text);
        if ("opening" !== KZ) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ZZ = function(ZZ) {
            switch (ZZ) {
              case "reloading":
                return null;
              case "stopped":
              case rZ.xd.ModuleTrap:
                return aZ.e.coreStopped;
              case rZ.xd.ModuleLoad:
                return aZ.e.viewerLoadFailed;
              case rZ.xd.TooLarge:
                return aZ.e.cantOpen
            }
          }(KZ);
          if (null === ZZ) return;
          throw new Error(ZZ.text)
        }
        return this.rejectSave(new Error(aZ.e.saveClosed.text)), this.fileName = null !== (QZ = null !== (pZ = fZ.fileName) && void 0 !== pZ ? pZ : null === (yZ = fZ.fileHandle) || void 0 === yZ ? void 0 : yZ.name) && void 0 !== QZ ? QZ : null, this.fileHandle = null !== (NZ = fZ.fileHandle) && void 0 !== NZ ? NZ : null, this.following.opening(CZ), this.followThroughoutOnOpen = !0 === (null === CZ || void 0 === CZ ? void 0 : CZ.whole) && !0 !== fZ.fromStart, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ZZ, fZ) => {
          this.pendingOpen = {
            resolve: ZZ,
            reject: fZ
          }
        }))
      }
      play() {
        this.holds.has("VK") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("VK")
      }
      seek(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const QZ = this.lastView;
        null !== QZ && (fZ || ZZ < QZ.oC) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ZZ, fZ)
      }
      setSpeed(ZZ) {
        this.deps.client.setSpeed(ZZ)
      }
      setCameraMode(ZZ) {
        this.deps.client.setCameraMode(ZZ)
      }
      cycleCameraMode() {
        const ZZ = this.lastView;
        null !== ZZ && ZZ.state !== rZ.Hd.None && this.setCameraMode(NZ.d[(NZ.d.indexOf(ZZ.cameraMode) + 1) % NZ.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ZZ) {
        this.edited(this.deps.client.setKeyframe(ZZ))
      }
      moveKeyframe(ZZ, fZ) {
        this.edited(this.deps.client.moveKeyframe(ZZ, fZ))
      }
      deleteKeyframes(ZZ, fZ) {
        this.edited(this.deps.client.deleteKeyframes(ZZ, fZ))
      }
      setMark(ZZ) {
        let {
          edit: fZ = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const QZ = this.deps.client.setMark(ZZ);
        QZ && !this.cropping && this.following.markSet(ZZ), fZ && this.edited(QZ)
      }
      playFromStart() {
        this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.seek(0, !0)
      }
      followThroughout() {
        const ZZ = this.following.throughout();
        null !== ZZ && this.deps.client.follow(ZZ)
      }
      crop(ZZ, fZ) {
        return !(fZ <= ZZ) && (null !== this.pendingSave ? (this.deps.notify(aZ.e.saveBusy), !1) : !!this.deps.client.crop(ZZ, fZ) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(aZ.e.saveBusy.text)) : new Promise(((ZZ, fZ) => {
          let QZ = null;
          const aZ = {
            resolve: fZ => {
              ZZ((0, GZ.e)(fZ, QZ))
            },
            reject: fZ
          };
          this.pendingSave = aZ, this.editsAtSave = this.edits, this.deps.client.save((0, NZ.e)()).then((ZZ => {
            this.pendingSave === aZ && (QZ = this.following.current, this.saveStarted(ZZ))
          }), (ZZ => {
            this.pendingSave === aZ && this.rejectSave(ZZ instanceof Error ? ZZ : new Error(String(ZZ)))
          }))
        }))
      }
      saveStarted(ZZ) {
        switch (ZZ) {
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
      markSaved(ZZ, fZ) {
        var QZ, aZ;
        this.fileHandle = ZZ, this.fileName = null !== (QZ = null !== (aZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.name) && void 0 !== aZ ? aZ : fZ) && void 0 !== QZ ? QZ : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(aZ.e.coreStopped.text)), this.rejectSave(new Error(aZ.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ZZ, fZ, QZ;
        const aZ = this.deps.client.view(),
          sZ = aZ !== this.lastView;
        this.lastView = aZ, this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.opening && null !== aZ && aZ.state !== rZ.Hd.None && aZ.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.followOpened(aZ), this.settleOpen(null), (0, yZ.f)()), this.cropAsked ? (this.cropAsked = !1, null !== aZ && aZ.state === rZ.Hd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== aZ && aZ.state !== rZ.Hd.Cropping && (this.cropRunning = !1, this.cropped()), this.settleFrames > 0 && this.settleFrames--;
        const GZ = 0 === this.settleFrames && 0 === (null !== (ZZ = null === (fZ = (QZ = this.deps).meshPending) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && GZ && this.release("opening"), this.holds.has("seek") && GZ && this.release("seek"), this.holds.has("crop") && !this.cropRunning && GZ && this.release("crop");
        const pZ = this.now();
        for (const [yZ, rZ] of this.holds) !CZ.has(yZ) && pZ - rZ >= IZ && this.release(yZ);
        this.saveRefused && !this.cropping && this.saveFailed(!1), sZ && this.deps.onChange()
      }
      followOpened(ZZ) {
        let {
          mark: fZ,
          oC: QZ
        } = ZZ;
        this.following.opened(fZ), null !== fZ && this.followThroughoutOnOpen && (this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.setMark(fZ, {
          edit: !1
        }), (QZ < fZ.inTick || QZ > fZ.outTick) && this.seek(QZ, !0))
      }
      cropped() {
        (0, yZ.f)(), this.following.cropped(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ZZ) {
        switch (ZZ.reason) {
          case rZ.xd.TooLarge:
            break;
          case rZ.xd.Open:
          case rZ.xd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const fZ = (0, pZ.d)(ZZ.version) ? aZ.e.replayTooOld : aZ.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(fZ), this.settleOpen(new Error(fZ.text));
            break
          }
          case rZ.xd.Crop:
            if (ZZ.code === rZ.ud.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(aZ.e.cropFailed);
            break;
          case rZ.xd.ModuleTrap:
          case rZ.xd.ModuleLoad:
          case rZ.xd.Port:
            this.moduleEnded(ZZ.reason === rZ.xd.ModuleTrap ? aZ.e.coreStopped : aZ.e.cantOpen);
            break;
          case rZ.xd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${ZZ.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(ZZ) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(ZZ), this.settleOpen(new Error(ZZ.text))
      }
      saveDone(ZZ) {
        const fZ = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === fZ || void 0 === fZ || fZ.resolve(ZZ)
      }
      saveFailed(ZZ) {
        this.rejectSave(new Error(ZZ ? aZ.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ZZ) {
        ZZ && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(aZ.e.cropBusy.text)) : this.deps.notify(aZ.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ZZ) {
        const fZ = this.pendingOpen;
        this.pendingOpen = null, null === ZZ ? null === fZ || void 0 === fZ || fZ.resolve() : null === fZ || void 0 === fZ || fZ.reject(ZZ)
      }
      rejectSave(ZZ) {
        const fZ = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === fZ || void 0 === fZ || fZ.reject(ZZ)
      }
      hold(ZZ) {
        const fZ = 0 === this.holds.size;
        this.holds.set(ZZ, this.now()), fZ && this.deps.setHoldDraws(!0)
      }
      release(ZZ) {
        this.holds.delete(ZZ) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  10654: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => gZ,
      f: () => pZ,
      j: () => sZ,
      k: () => CZ
    });
    const aZ = {
      reason: "matchNotKept"
    };

    function sZ(ZZ) {
      return "object" === typeof ZZ && null !== ZZ && ZZ.reason === aZ.reason
    }
    const GZ = "replays/m/",
      pZ = 7776e6,
      yZ = "A-Za-z0-9_",
      rZ = new RegExp(`^${GZ.replace(/\//g,"\\/")}\\d{8}\\/[${yZ}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function NZ(ZZ) {
      return "string" === typeof ZZ && rZ.test(ZZ)
    }
    const gZ = /^[0-9A-Za-z_-]{1,24}$/;
    const IZ = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${rZ.source})|(${IZ.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function CZ(ZZ) {
      return NZ(ZZ) || function(ZZ) {
        return "string" === typeof ZZ && IZ.test(ZZ)
      }(ZZ)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);