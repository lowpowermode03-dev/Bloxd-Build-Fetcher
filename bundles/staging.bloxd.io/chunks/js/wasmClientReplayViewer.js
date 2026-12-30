export const id = 86;
export const ids = [86];
export const modules = {
  43114: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => UK,
      c: () => vK
    });
    var pK = iK(430),
      aK = iK(36),
      AK = iK(11001);
    const XK = "replayFileKeptForReload",
      VK = "replayFileKeptForReloadAt",
      rK = "replayFileKeptForReloadTab",
      QK = 3e5,
      WK = 5e3;
    async function UK(KK, wK) {
      const iK = Date.now(),
        AK = {
          at: iK,
          bytes: KK,
          source: wK
        },
        QK = await Promise.race([(async () => await aK.c.setItem(VK, iK) && aK.c.setItem(XK, AK))(), (0, pK.Q)(WK).then((() => !1))]);
      QK || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const UK = {
        at: iK,
        fU: QK
      };
      aK.g.setItem(rK, UK)
    }
    async function vK() {
      var KK;
      const wK = aK.g.getItem(rK);
      null !== wK && aK.g.removeItem(rK);
      const iK = Date.now(),
        pK = await aK.c.getItem(VK),
        WK = null !== wK && iK - wK.at <= QK,
        UK = null !== wK && pK === wK.at;
      let vK = null;
      if (null !== pK && (UK || ("number" !== typeof pK || iK - pK > QK)) && (vK = WK && UK && wK.fU ? await aK.c.getItem(XK) : null, await Promise.all([aK.c.removeItem(VK), aK.c.removeItem(XK)])), !WK) return null;
      if ((null === (KK = vK) || void 0 === KK ? void 0 : KK.at) !== wK.at) throw new Error(AK.d.replayNotKept.text);
      return {
        bytes: vK.bytes,
        source: vK.source
      }
    }
  },
  43109: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => pK,
      f: () => AK,
      i: () => aK
    });
    const pK = [9];

    function aK(KK) {
      return pK.includes(KK)
    }

    function AK(KK) {
      return null !== KK && KK >= 3 && KK < pK[0]
    }
  },
  11017: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => rK,
      f: () => VK
    });
    var pK = iK(11004);
    const aK = (new TextEncoder).encode("BLXFOLLO"),
      AK = "w",
      XK = "m";

    function VK(KK, wK) {
      if (null === wK || !pK.d.test(wK.Lp)) return KK;
      const iK = (new TextEncoder).encode(`${wK.whole?AK:XK}${wK.Lp}`),
        VK = new Uint8Array(KK.length + iK.length + 1 + aK.length);
      return VK.set(KK), VK.set(iK, KK.length), VK[KK.length + iK.length] = iK.length, VK.set(aK, KK.length + iK.length + 1), VK
    }

    function rK(KK, wK) {
      var iK;
      const VK = null !== (iK = wK.followEntityId) && void 0 !== iK ? iK : null;
      return null !== VK ? {
        Lp: VK,
        whole: !0 === wK.fromStart
      } : void 0 === wK.matchKey ? function(KK) {
        const wK = KK.length - aK.length - 1,
          iK = aK.every(((iK, pK) => KK[wK + 1 + pK] === iK));
        if (wK < 0 || !iK || KK[wK] > wK) return null;
        const VK = (new TextDecoder).decode(KK.subarray(wK - KK[wK], wK)),
          rK = VK.slice(1);
        return VK[0] !== AK && VK[0] !== XK || !pK.d.test(rK) ? null : {
          Lp: rK,
          whole: VK[0] === AK
        }
      }(KK) : null
    }
  },
  65978: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      HOLD_TIMEOUT_MS: () => UK,
      ReplayViewer: () => sK
    });
    var pK = iK(11001),
      aK = iK(43114),
      AK = iK(11017),
      XK = iK(43109),
      VK = iK(7263),
      rK = iK(8638),
      QK = iK(54835);
    class WK {
      constructor() {
        this.asOpened = null, this.now = null, this.mark = null
      }
      get current() {
        return this.now
      }
      opening(KK) {
        this.asOpened = KK, this.now = null
      }
      opened(KK) {
        this.now = this.asOpened && {
          Lp: this.asOpened.Lp,
          whole: null === KK
        }, this.mark = KK
      }
      throughout() {
        return null === this.asOpened ? null : (this.now = {
          Lp: this.asOpened.Lp,
          whole: !0
        }, this.asOpened.Lp)
      }
      markSet(KK) {
        var wK, iK;
        (null === KK || void 0 === KK ? void 0 : KK.inTick) === (null === (wK = this.mark) || void 0 === wK ? void 0 : wK.inTick) && (null === KK || void 0 === KK ? void 0 : KK.outTick) === (null === (iK = this.mark) || void 0 === iK ? void 0 : iK.outTick) || this.dropOverMark()
      }
      cropped() {
        this.dropOverMark()
      }
      dropOverMark() {
        var KK;
        !1 === (null === (KK = this.now) || void 0 === KK ? void 0 : KK.whole) && (this.now = null)
      }
    }
    const UK = 1e4,
      vK = new Set(["Ts"]);
    class sK {
      constructor(KK) {
        var wK;
        this.deps = KK, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.following = new WK, this.followThroughoutOnOpen = !1, this.lastView = null, this.now = void 0, this.now = null !== (wK = KK.now) && void 0 !== wK ? wK : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== rK.Fd.None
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
        return this.cropping ? pK.d.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(KK, wK) {
        var iK, XK, VK, QK;
        const {
          client: WK
        } = this.deps;
        if (!this.playback) {
          if (!WK.setPlayback(!0)) throw new Error(pK.d.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const UK = this.epoch,
          vK = (0, AK.b)(KK, wK);
        let sK;
        try {
          var jK;
          sK = await WK.open(KK, (() => (0, aK.b)(KK, wK)), null !== (jK = null === vK || void 0 === vK ? void 0 : vK.Lp) && void 0 !== jK ? jK : null)
        } finally {
          this.loadingOpens--
        }
        if (UK !== this.epoch && "reloading" !== sK) throw new Error(pK.d.coreStopped.text);
        if ("opening" !== sK) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const KK = function(KK) {
            switch (KK) {
              case "reloading":
                return null;
              case "stopped":
              case rK.ud.ModuleTrap:
                return pK.d.coreStopped;
              case rK.ud.ModuleLoad:
                return pK.d.viewerLoadFailed;
              case rK.ud.TooLarge:
                return pK.d.cantOpen
            }
          }(sK);
          if (null === KK) return;
          throw new Error(KK.text)
        }
        return this.rejectSave(new Error(pK.d.saveClosed.text)), this.fileName = null !== (iK = null !== (XK = wK.fileName) && void 0 !== XK ? XK : null === (VK = wK.fileHandle) || void 0 === VK ? void 0 : VK.name) && void 0 !== iK ? iK : null, this.fileHandle = null !== (QK = wK.fileHandle) && void 0 !== QK ? QK : null, this.following.opening(vK), this.followThroughoutOnOpen = !0 === (null === vK || void 0 === vK ? void 0 : vK.whole) && !0 !== wK.fromStart, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((KK, wK) => {
          this.pendingOpen = {
            resolve: KK,
            reject: wK
          }
        }))
      }
      play() {
        this.holds.has("Ts") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("Ts")
      }
      seek(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const iK = this.lastView;
        null !== iK && (wK || KK < iK.wv) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(KK, wK)
      }
      setSpeed(KK) {
        this.deps.client.setSpeed(KK)
      }
      setCameraMode(KK) {
        this.deps.client.setCameraMode(KK)
      }
      cycleCameraMode() {
        const KK = this.lastView;
        null !== KK && KK.state !== rK.Fd.None && this.setCameraMode(QK.b[(QK.b.indexOf(KK.cameraMode) + 1) % QK.b.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(KK) {
        this.edited(this.deps.client.setKeyframe(KK))
      }
      moveKeyframe(KK, wK) {
        this.edited(this.deps.client.moveKeyframe(KK, wK))
      }
      deleteKeyframes(KK, wK) {
        this.edited(this.deps.client.deleteKeyframes(KK, wK))
      }
      setMark(KK) {
        let {
          edit: wK = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const iK = this.deps.client.setMark(KK);
        iK && !this.cropping && this.following.markSet(KK), wK && this.edited(iK)
      }
      playFromStart() {
        this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.seek(0, !0)
      }
      followThroughout() {
        const KK = this.following.throughout();
        null !== KK && this.deps.client.follow(KK)
      }
      crop(KK, wK) {
        return !(wK <= KK) && (null !== this.pendingSave ? (this.deps.notify(pK.d.saveBusy), !1) : !!this.deps.client.crop(KK, wK) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(pK.d.saveBusy.text)) : new Promise(((KK, wK) => {
          let iK = null;
          const pK = {
            resolve: wK => {
              KK((0, AK.f)(wK, iK))
            },
            reject: wK
          };
          this.pendingSave = pK, this.editsAtSave = this.edits, this.deps.client.save((0, QK.d)()).then((KK => {
            this.pendingSave === pK && (iK = this.following.current, this.saveStarted(KK))
          }), (KK => {
            this.pendingSave === pK && this.rejectSave(KK instanceof Error ? KK : new Error(String(KK)))
          }))
        }))
      }
      saveStarted(KK) {
        switch (KK) {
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
      markSaved(KK, wK) {
        var iK, pK;
        this.fileHandle = KK, this.fileName = null !== (iK = null !== (pK = null === KK || void 0 === KK ? void 0 : KK.name) && void 0 !== pK ? pK : wK) && void 0 !== iK ? iK : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(pK.d.coreStopped.text)), this.rejectSave(new Error(pK.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var KK, wK, iK;
        const pK = this.deps.client.view(),
          aK = pK !== this.lastView;
        this.lastView = pK, this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.opening && null !== pK && pK.state !== rK.Fd.None && pK.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.followOpened(pK), this.settleOpen(null), (0, VK.h)()), this.cropAsked ? (this.cropAsked = !1, null !== pK && pK.state === rK.Fd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== pK && pK.state !== rK.Fd.Cropping && (this.cropRunning = !1, this.cropped()), this.settleFrames > 0 && this.settleFrames--;
        const AK = 0 === this.settleFrames && 0 === (null !== (KK = null === (wK = (iK = this.deps).meshPending) || void 0 === wK ? void 0 : wK.call(iK)) && void 0 !== KK ? KK : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && AK && this.release("opening"), this.holds.has("seek") && AK && this.release("seek"), this.holds.has("crop") && !this.cropRunning && AK && this.release("crop");
        const XK = this.now();
        for (const [VK, rK] of this.holds) !vK.has(VK) && XK - rK >= UK && this.release(VK);
        this.saveRefused && !this.cropping && this.saveFailed(!1), aK && this.deps.onChange()
      }
      followOpened(KK) {
        let {
          mark: wK,
          wv: iK
        } = KK;
        this.following.opened(wK), null !== wK && this.followThroughoutOnOpen && (this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.setMark(wK, {
          edit: !1
        }), (iK < wK.inTick || iK > wK.outTick) && this.seek(iK, !0))
      }
      cropped() {
        (0, VK.h)(), this.following.cropped(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(KK) {
        switch (KK.reason) {
          case rK.ud.TooLarge:
            break;
          case rK.ud.Open:
          case rK.ud.NothingStaged: {
            this.opening = !1, this.release("opening");
            const wK = (0, XK.f)(KK.version) ? pK.d.replayTooOld : pK.d.cantOpen;
            null === this.pendingOpen && this.deps.notify(wK), this.settleOpen(new Error(wK.text));
            break
          }
          case rK.ud.Crop:
            if (KK.code === rK.sd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(pK.d.cropFailed);
            break;
          case rK.ud.ModuleTrap:
          case rK.ud.ModuleLoad:
          case rK.ud.Port:
            this.moduleEnded(KK.reason === rK.ud.ModuleTrap ? pK.d.coreStopped : pK.d.cantOpen);
            break;
          case rK.ud.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${KK.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(KK) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(KK), this.settleOpen(new Error(KK.text))
      }
      saveDone(KK) {
        const wK = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === wK || void 0 === wK || wK.resolve(KK)
      }
      saveFailed(KK) {
        this.rejectSave(new Error(KK ? pK.d.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(KK) {
        KK && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(pK.d.cropBusy.text)) : this.deps.notify(pK.d.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(KK) {
        const wK = this.pendingOpen;
        this.pendingOpen = null, null === KK ? null === wK || void 0 === wK || wK.resolve() : null === wK || void 0 === wK || wK.reject(KK)
      }
      rejectSave(KK) {
        const wK = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === wK || void 0 === wK || wK.reject(KK)
      }
      hold(KK) {
        const wK = 0 === this.holds.size;
        this.holds.set(KK, this.now()), wK && this.deps.setHoldDraws(!0)
      }
      release(KK) {
        this.holds.delete(KK) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  11004: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK,
      f: () => XK,
      g: () => aK,
      i: () => vK
    });
    const pK = {
      reason: "matchNotKept"
    };

    function aK(KK) {
      return "object" === typeof KK && null !== KK && KK.reason === pK.reason
    }
    const AK = "replays/m/",
      XK = 7776e6,
      VK = "A-Za-z0-9_",
      rK = new RegExp(`^${AK.replace(/\//g,"\\/")}\\d{8}\\/[${VK}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function QK(KK) {
      return "string" === typeof KK && rK.test(KK)
    }
    const WK = /^[0-9A-Za-z_-]{1,24}$/;
    const UK = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${rK.source})|(${UK.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function vK(KK) {
      return QK(KK) || function(KK) {
        return "string" === typeof KK && UK.test(KK)
      }(KK)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);