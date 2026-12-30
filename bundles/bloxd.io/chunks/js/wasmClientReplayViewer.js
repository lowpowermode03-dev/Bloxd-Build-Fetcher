export const id = 86;
export const ids = [86];
export const modules = {
  43450: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => yD,
      h: () => uD,
      j: () => SD
    });
    var cD = aD(433),
      mD = aD(44),
      kD = aD(10903);
    const TD = "replayFileKeptForReload",
      vD = "replayFileKeptForReloadAt",
      nD = "replayFileKeptForReloadTab",
      sD = 3e5,
      ID = 5e3;
    async function uD(DD, ED) {
      const aD = Date.now(),
        kD = {
          at: aD,
          bytes: DD,
          source: ED
        },
        sD = await Promise.race([(async () => await mD.d.setItem(vD, aD) && mD.d.setItem(TD, kD))(), (0, cD.S)(ID).then((() => !1))]);
      sD || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const uD = {
        at: aD,
        Dy: sD
      };
      mD.j.setItem(nD, uD)
    }

    function yD() {
      return null !== mD.j.getItem(nD)
    }
    async function SD() {
      var DD;
      const ED = mD.j.getItem(nD);
      null !== ED && mD.j.removeItem(nD);
      const aD = Date.now(),
        cD = await mD.d.getItem(vD),
        ID = null !== ED && aD - ED.at <= sD,
        uD = null !== ED && cD === ED.at;
      let yD = null;
      if (null !== cD && (uD || ("number" !== typeof cD || aD - cD > sD)) && (yD = ID && uD && ED.Dy ? await mD.d.getItem(TD) : null, await Promise.all([mD.d.removeItem(vD), mD.d.removeItem(TD)])), !ID) return null;
      if ((null === (DD = yD) || void 0 === DD ? void 0 : DD.at) !== ED.at) throw new Error(kD.b.replayNotKept.text);
      return {
        bytes: yD.bytes,
        source: yD.source
      }
    }
  },
  43441: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cD,
      g: () => kD,
      h: () => mD
    });
    const cD = [9];

    function mD(DD) {
      return cD.includes(DD)
    }

    function kD(DD) {
      return null !== DD && DD >= 3 && DD < cD[0]
    }
  },
  10919: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => nD,
      f: () => vD
    });
    var cD = aD(10905);
    const mD = (new TextEncoder).encode("BLXFOLLO"),
      kD = "w",
      TD = "m";

    function vD(DD, ED) {
      if (null === ED || !cD.d.test(ED.ND)) return DD;
      const aD = (new TextEncoder).encode(`${ED.whole?kD:TD}${ED.ND}`),
        vD = new Uint8Array(DD.length + aD.length + 1 + mD.length);
      return vD.set(DD), vD.set(aD, DD.length), vD[DD.length + aD.length] = aD.length, vD.set(mD, DD.length + aD.length + 1), vD
    }

    function nD(DD, ED) {
      var aD;
      const vD = null !== (aD = ED.followEntityId) && void 0 !== aD ? aD : null;
      return null !== vD ? {
        ND: vD,
        whole: !0 === ED.fromStart
      } : void 0 === ED.matchKey ? function(DD) {
        const ED = DD.length - mD.length - 1,
          aD = mD.every(((aD, cD) => DD[ED + 1 + cD] === aD));
        if (ED < 0 || !aD || DD[ED] > ED) return null;
        const vD = (new TextDecoder).decode(DD.subarray(ED - DD[ED], ED)),
          nD = vD.slice(1);
        return vD[0] !== kD && vD[0] !== TD || !cD.d.test(nD) ? null : {
          ND: nD,
          whole: vD[0] === kD
        }
      }(DD) : null
    }
  },
  66163: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      HOLD_TIMEOUT_MS: () => uD,
      ReplayViewer: () => SD
    });
    var cD = aD(10903),
      mD = aD(43450),
      kD = aD(10919),
      TD = aD(43441),
      vD = aD(7333),
      nD = aD(8576),
      sD = aD(55090);
    class ID {
      constructor() {
        this.asOpened = null, this.now = null, this.mark = null
      }
      get current() {
        return this.now
      }
      opening(DD) {
        this.asOpened = DD, this.now = null
      }
      opened(DD) {
        this.now = this.asOpened && {
          ND: this.asOpened.ND,
          whole: null === DD
        }, this.mark = DD
      }
      throughout() {
        return null === this.asOpened ? null : (this.now = {
          ND: this.asOpened.ND,
          whole: !0
        }, this.asOpened.ND)
      }
      markSet(DD) {
        var ED, aD;
        (null === DD || void 0 === DD ? void 0 : DD.inTick) === (null === (ED = this.mark) || void 0 === ED ? void 0 : ED.inTick) && (null === DD || void 0 === DD ? void 0 : DD.outTick) === (null === (aD = this.mark) || void 0 === aD ? void 0 : aD.outTick) || this.dropOverMark()
      }
      cropped() {
        this.dropOverMark()
      }
      dropOverMark() {
        var DD;
        !1 === (null === (DD = this.now) || void 0 === DD ? void 0 : DD.whole) && (this.now = null)
      }
    }
    const uD = 1e4,
      yD = new Set(["yC"]);
    class SD {
      constructor(DD) {
        var ED;
        this.deps = DD, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.following = new ID, this.followThroughoutOnOpen = !1, this.lastView = null, this.now = void 0, this.now = null !== (ED = DD.now) && void 0 !== ED ? ED : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== nD.Nd.None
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
        return this.cropping ? cD.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(DD, ED) {
        var aD, TD, vD, sD;
        const {
          client: ID
        } = this.deps;
        if (!this.playback) {
          if (!ID.setPlayback(!0)) throw new Error(cD.b.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const uD = this.epoch,
          yD = (0, kD.b)(DD, ED);
        let SD;
        try {
          var CD;
          SD = await ID.open(DD, (() => (0, mD.h)(DD, ED)), null !== (CD = null === yD || void 0 === yD ? void 0 : yD.ND) && void 0 !== CD ? CD : null)
        } finally {
          this.loadingOpens--
        }
        if (uD !== this.epoch && "reloading" !== SD) throw new Error(cD.b.coreStopped.text);
        if ("opening" !== SD) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const DD = function(DD) {
            switch (DD) {
              case "reloading":
                return null;
              case "stopped":
              case nD.Ad.ModuleTrap:
                return cD.b.coreStopped;
              case nD.Ad.ModuleLoad:
                return cD.b.viewerLoadFailed;
              case nD.Ad.TooLarge:
                return cD.b.cantOpen
            }
          }(SD);
          if (null === DD) return;
          throw new Error(DD.text)
        }
        return this.rejectSave(new Error(cD.b.saveClosed.text)), this.fileName = null !== (aD = null !== (TD = ED.fileName) && void 0 !== TD ? TD : null === (vD = ED.fileHandle) || void 0 === vD ? void 0 : vD.name) && void 0 !== aD ? aD : null, this.fileHandle = null !== (sD = ED.fileHandle) && void 0 !== sD ? sD : null, this.following.opening(yD), this.followThroughoutOnOpen = !0 === (null === yD || void 0 === yD ? void 0 : yD.whole) && !0 !== ED.fromStart, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((DD, ED) => {
          this.pendingOpen = {
            resolve: DD,
            reject: ED
          }
        }))
      }
      play() {
        this.holds.has("yC") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("yC")
      }
      seek(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aD = this.lastView;
        null !== aD && (ED || DD < aD.My) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(DD, ED)
      }
      setSpeed(DD) {
        this.deps.client.setSpeed(DD)
      }
      setCameraMode(DD) {
        this.deps.client.setCameraMode(DD)
      }
      cycleCameraMode() {
        const DD = this.lastView;
        null !== DD && DD.state !== nD.Nd.None && this.setCameraMode(sD.b[(sD.b.indexOf(DD.cameraMode) + 1) % sD.b.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(DD) {
        this.edited(this.deps.client.setKeyframe(DD))
      }
      moveKeyframe(DD, ED) {
        this.edited(this.deps.client.moveKeyframe(DD, ED))
      }
      deleteKeyframes(DD, ED) {
        this.edited(this.deps.client.deleteKeyframes(DD, ED))
      }
      setMark(DD) {
        let {
          edit: ED = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const aD = this.deps.client.setMark(DD);
        aD && !this.cropping && this.following.markSet(DD), ED && this.edited(aD)
      }
      playFromStart() {
        this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.seek(0, !0)
      }
      followThroughout() {
        const DD = this.following.throughout();
        null !== DD && this.deps.client.follow(DD)
      }
      crop(DD, ED) {
        return !(ED <= DD) && (null !== this.pendingSave ? (this.deps.notify(cD.b.saveBusy), !1) : !!this.deps.client.crop(DD, ED) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(cD.b.saveBusy.text)) : new Promise(((DD, ED) => {
          let aD = null;
          const cD = {
            resolve: ED => {
              DD((0, kD.f)(ED, aD))
            },
            reject: ED
          };
          this.pendingSave = cD, this.editsAtSave = this.edits, this.deps.client.save((0, sD.c)()).then((DD => {
            this.pendingSave === cD && (aD = this.following.current, this.saveStarted(DD))
          }), (DD => {
            this.pendingSave === cD && this.rejectSave(DD instanceof Error ? DD : new Error(String(DD)))
          }))
        }))
      }
      saveStarted(DD) {
        switch (DD) {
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
      markSaved(DD, ED) {
        var aD, cD;
        this.fileHandle = DD, this.fileName = null !== (aD = null !== (cD = null === DD || void 0 === DD ? void 0 : DD.name) && void 0 !== cD ? cD : ED) && void 0 !== aD ? aD : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(cD.b.coreStopped.text)), this.rejectSave(new Error(cD.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var DD, ED, aD;
        const cD = this.deps.client.view(),
          mD = cD !== this.lastView;
        this.lastView = cD, this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.opening && null !== cD && cD.state !== nD.Nd.None && cD.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.followOpened(cD), this.settleOpen(null), (0, vD.g)()), this.cropAsked ? (this.cropAsked = !1, null !== cD && cD.state === nD.Nd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== cD && cD.state !== nD.Nd.Cropping && (this.cropRunning = !1, this.cropped()), this.settleFrames > 0 && this.settleFrames--;
        const kD = 0 === this.settleFrames && 0 === (null !== (DD = null === (ED = (aD = this.deps).meshPending) || void 0 === ED ? void 0 : ED.call(aD)) && void 0 !== DD ? DD : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && kD && this.release("opening"), this.holds.has("seek") && kD && this.release("seek"), this.holds.has("crop") && !this.cropRunning && kD && this.release("crop");
        const TD = this.now();
        for (const [vD, nD] of this.holds) !yD.has(vD) && TD - nD >= uD && this.release(vD);
        this.saveRefused && !this.cropping && this.saveFailed(!1), mD && this.deps.onChange()
      }
      followOpened(DD) {
        let {
          mark: ED,
          My: aD
        } = DD;
        this.following.opened(ED), null !== ED && this.followThroughoutOnOpen && (this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.setMark(ED, {
          edit: !1
        }), (aD < ED.inTick || aD > ED.outTick) && this.seek(aD, !0))
      }
      cropped() {
        (0, vD.g)(), this.following.cropped(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(DD) {
        switch (DD.reason) {
          case nD.Ad.TooLarge:
            break;
          case nD.Ad.Open:
          case nD.Ad.NothingStaged: {
            this.opening = !1, this.release("opening");
            const ED = (0, TD.g)(DD.version) ? cD.b.replayTooOld : cD.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(ED), this.settleOpen(new Error(ED.text));
            break
          }
          case nD.Ad.Crop:
            if (DD.code === nD.wd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(cD.b.cropFailed);
            break;
          case nD.Ad.ModuleTrap:
          case nD.Ad.ModuleLoad:
          case nD.Ad.Port:
            this.moduleEnded(DD.reason === nD.Ad.ModuleTrap ? cD.b.coreStopped : cD.b.cantOpen);
            break;
          case nD.Ad.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${DD.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(DD) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(DD), this.settleOpen(new Error(DD.text))
      }
      saveDone(DD) {
        const ED = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ED || void 0 === ED || ED.resolve(DD)
      }
      saveFailed(DD) {
        this.rejectSave(new Error(DD ? cD.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(DD) {
        DD && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(cD.b.cropBusy.text)) : this.deps.notify(cD.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(DD) {
        const ED = this.pendingOpen;
        this.pendingOpen = null, null === DD ? null === ED || void 0 === ED || ED.resolve() : null === ED || void 0 === ED || ED.reject(DD)
      }
      rejectSave(DD) {
        const ED = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ED || void 0 === ED || ED.reject(DD)
      }
      hold(DD) {
        const ED = 0 === this.holds.size;
        this.holds.set(DD, this.now()), ED && this.deps.setHoldDraws(!0)
      }
      release(DD) {
        this.holds.delete(DD) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  10905: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => ID,
      g: () => TD,
      k: () => mD,
      o: () => yD
    });
    const cD = {
      reason: "matchNotKept"
    };

    function mD(DD) {
      return "object" === typeof DD && null !== DD && DD.reason === cD.reason
    }
    const kD = "replays/m/",
      TD = 7776e6,
      vD = "A-Za-z0-9_",
      nD = new RegExp(`^${kD.replace(/\//g,"\\/")}\\d{8}\\/[${vD}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function sD(DD) {
      return "string" === typeof DD && nD.test(DD)
    }
    const ID = /^[0-9A-Za-z_-]{1,24}$/;
    const uD = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${nD.source})|(${uD.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function yD(DD) {
      return sD(DD) || function(DD) {
        return "string" === typeof DD && uD.test(DD)
      }(DD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);