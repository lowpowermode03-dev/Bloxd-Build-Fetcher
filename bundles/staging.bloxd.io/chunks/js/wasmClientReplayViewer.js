export const id = 86;
export const ids = [86];
export const modules = {
  43123: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => oh,
      c: () => Wh
    });
    var xh = Bh(419),
      Vh = Bh(34),
      kh = Bh(10688);
    const Oh = "replayFileKeptForReload",
      vh = "replayFileKeptForReloadAt",
      Zh = "replayFileKeptForReloadTab",
      Rh = 3e5,
      nh = 5e3;
    async function oh(hh, bh) {
      const Bh = Date.now(),
        kh = {
          at: Bh,
          bytes: hh,
          source: bh
        },
        Rh = await Promise.race([(async () => await Vh.c.setItem(vh, Bh) && Vh.c.setItem(Oh, kh))(), (0, xh.P)(nh).then((() => !1))]);
      Rh || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const oh = {
        at: Bh,
        ZW: Rh
      };
      Vh.g.setItem(Zh, oh)
    }
    async function Wh() {
      var hh;
      const bh = Vh.g.getItem(Zh);
      null !== bh && Vh.g.removeItem(Zh);
      const Bh = Date.now(),
        xh = await Vh.c.getItem(vh),
        nh = null !== bh && Bh - bh.at <= Rh,
        oh = null !== bh && xh === bh.at;
      let Wh = null;
      if (null !== xh && (oh || ("number" !== typeof xh || Bh - xh > Rh)) && (Wh = nh && oh && bh.ZW ? await Vh.c.getItem(Oh) : null, await Promise.all([Vh.c.removeItem(vh), Vh.c.removeItem(Oh)])), !nh) return null;
      if ((null === (hh = Wh) || void 0 === hh ? void 0 : hh.at) !== bh.at) throw new Error(kh.d.replayNotKept.text);
      return {
        bytes: Wh.bytes,
        source: Wh.source
      }
    }
  },
  43117: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xh,
      d: () => kh,
      h: () => Vh
    });
    const xh = [9];

    function Vh(hh) {
      return xh.includes(hh)
    }

    function kh(hh) {
      return null !== hh && hh >= 3 && hh < xh[0]
    }
  },
  10706: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Zh,
      f: () => vh
    });
    var xh = Bh(10690);
    const Vh = (new TextEncoder).encode("BLXFOLLO"),
      kh = "w",
      Oh = "m";

    function vh(hh, bh) {
      if (null === bh || !xh.e.test(bh.Lx)) return hh;
      const Bh = (new TextEncoder).encode(`${bh.whole?kh:Oh}${bh.Lx}`),
        vh = new Uint8Array(hh.length + Bh.length + 1 + Vh.length);
      return vh.set(hh), vh.set(Bh, hh.length), vh[hh.length + Bh.length] = Bh.length, vh.set(Vh, hh.length + Bh.length + 1), vh
    }

    function Zh(hh, bh) {
      var Bh;
      const vh = null !== (Bh = bh.followEntityId) && void 0 !== Bh ? Bh : null;
      return null !== vh ? {
        Lx: vh,
        whole: !0 === bh.fromStart
      } : void 0 === bh.matchKey ? function(hh) {
        const bh = hh.length - Vh.length - 1,
          Bh = Vh.every(((Bh, xh) => hh[bh + 1 + xh] === Bh));
        if (bh < 0 || !Bh || hh[bh] > bh) return null;
        const vh = (new TextDecoder).decode(hh.subarray(bh - hh[bh], bh)),
          Zh = vh.slice(1);
        return vh[0] !== kh && vh[0] !== Oh || !xh.e.test(Zh) ? null : {
          Lx: Zh,
          whole: vh[0] === kh
        }
      }(hh) : null
    }
  },
  65954: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      HOLD_TIMEOUT_MS: () => oh,
      ReplayViewer: () => Th
    });
    var xh = Bh(10688),
      Vh = Bh(43123),
      kh = Bh(10706),
      Oh = Bh(43117),
      vh = Bh(7094),
      Zh = Bh(8389),
      Rh = Bh(54799);
    class nh {
      constructor() {
        this.asOpened = null, this.now = null, this.mark = null
      }
      get current() {
        return this.now
      }
      opening(hh) {
        this.asOpened = hh, this.now = null
      }
      opened(hh) {
        this.now = this.asOpened && {
          Lx: this.asOpened.Lx,
          whole: null === hh
        }, this.mark = hh
      }
      throughout() {
        return null === this.asOpened ? null : (this.now = {
          Lx: this.asOpened.Lx,
          whole: !0
        }, this.asOpened.Lx)
      }
      markSet(hh) {
        var bh, Bh;
        (null === hh || void 0 === hh ? void 0 : hh.inTick) === (null === (bh = this.mark) || void 0 === bh ? void 0 : bh.inTick) && (null === hh || void 0 === hh ? void 0 : hh.outTick) === (null === (Bh = this.mark) || void 0 === Bh ? void 0 : Bh.outTick) || this.dropOverMark()
      }
      cropped() {
        this.dropOverMark()
      }
      dropOverMark() {
        var hh;
        !1 === (null === (hh = this.now) || void 0 === hh ? void 0 : hh.whole) && (this.now = null)
      }
    }
    const oh = 1e4,
      Wh = new Set(["oH"]);
    class Th {
      constructor(hh) {
        var bh;
        this.deps = hh, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.following = new nh, this.followThroughoutOnOpen = !1, this.lastView = null, this.now = void 0, this.now = null !== (bh = hh.now) && void 0 !== bh ? bh : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Zh.yd.None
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
        return this.cropping ? xh.d.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(hh, bh) {
        var Bh, Oh, vh, Rh;
        const {
          client: nh
        } = this.deps;
        if (!this.playback) {
          if (!nh.setPlayback(!0)) throw new Error(xh.d.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const oh = this.epoch,
          Wh = (0, kh.c)(hh, bh);
        let Th;
        try {
          var Hh;
          Th = await nh.open(hh, (() => (0, Vh.b)(hh, bh)), null !== (Hh = null === Wh || void 0 === Wh ? void 0 : Wh.Lx) && void 0 !== Hh ? Hh : null)
        } finally {
          this.loadingOpens--
        }
        if (oh !== this.epoch && "reloading" !== Th) throw new Error(xh.d.coreStopped.text);
        if ("opening" !== Th) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const hh = function(hh) {
            switch (hh) {
              case "reloading":
                return null;
              case "stopped":
              case Zh.pd.ModuleTrap:
                return xh.d.coreStopped;
              case Zh.pd.ModuleLoad:
                return xh.d.viewerLoadFailed;
              case Zh.pd.TooLarge:
                return xh.d.cantOpen
            }
          }(Th);
          if (null === hh) return;
          throw new Error(hh.text)
        }
        return this.rejectSave(new Error(xh.d.saveClosed.text)), this.fileName = null !== (Bh = null !== (Oh = bh.fileName) && void 0 !== Oh ? Oh : null === (vh = bh.fileHandle) || void 0 === vh ? void 0 : vh.name) && void 0 !== Bh ? Bh : null, this.fileHandle = null !== (Rh = bh.fileHandle) && void 0 !== Rh ? Rh : null, this.following.opening(Wh), this.followThroughoutOnOpen = !0 === (null === Wh || void 0 === Wh ? void 0 : Wh.whole) && !0 !== bh.fromStart, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((hh, bh) => {
          this.pendingOpen = {
            resolve: hh,
            reject: bh
          }
        }))
      }
      play() {
        this.holds.has("oH") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("oH")
      }
      seek(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bh = this.lastView;
        null !== Bh && (bh || hh < Bh.pW) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(hh, bh)
      }
      setSpeed(hh) {
        this.deps.client.setSpeed(hh)
      }
      setCameraMode(hh) {
        this.deps.client.setCameraMode(hh)
      }
      cycleCameraMode() {
        const hh = this.lastView;
        null !== hh && hh.state !== Zh.yd.None && this.setCameraMode(Rh.c[(Rh.c.indexOf(hh.cameraMode) + 1) % Rh.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(hh) {
        this.edited(this.deps.client.setKeyframe(hh))
      }
      moveKeyframe(hh, bh) {
        this.edited(this.deps.client.moveKeyframe(hh, bh))
      }
      deleteKeyframes(hh, bh) {
        this.edited(this.deps.client.deleteKeyframes(hh, bh))
      }
      setMark(hh) {
        let {
          edit: bh = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Bh = this.deps.client.setMark(hh);
        Bh && !this.cropping && this.following.markSet(hh), bh && this.edited(Bh)
      }
      playFromStart() {
        this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.seek(0, !0)
      }
      followThroughout() {
        const hh = this.following.throughout();
        null !== hh && this.deps.client.follow(hh)
      }
      crop(hh, bh) {
        return !(bh <= hh) && (null !== this.pendingSave ? (this.deps.notify(xh.d.saveBusy), !1) : !!this.deps.client.crop(hh, bh) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(xh.d.saveBusy.text)) : new Promise(((hh, bh) => {
          let Bh = null;
          const xh = {
            resolve: bh => {
              hh((0, kh.f)(bh, Bh))
            },
            reject: bh
          };
          this.pendingSave = xh, this.editsAtSave = this.edits, this.deps.client.save((0, Rh.f)()).then((hh => {
            this.pendingSave === xh && (Bh = this.following.current, this.saveStarted(hh))
          }), (hh => {
            this.pendingSave === xh && this.rejectSave(hh instanceof Error ? hh : new Error(String(hh)))
          }))
        }))
      }
      saveStarted(hh) {
        switch (hh) {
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
      markSaved(hh, bh) {
        var Bh, xh;
        this.fileHandle = hh, this.fileName = null !== (Bh = null !== (xh = null === hh || void 0 === hh ? void 0 : hh.name) && void 0 !== xh ? xh : bh) && void 0 !== Bh ? Bh : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(xh.d.coreStopped.text)), this.rejectSave(new Error(xh.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var hh, bh, Bh;
        const xh = this.deps.client.view(),
          Vh = xh !== this.lastView;
        this.lastView = xh, this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.opening && null !== xh && xh.state !== Zh.yd.None && xh.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.followOpened(xh), this.settleOpen(null), (0, vh.i)()), this.cropAsked ? (this.cropAsked = !1, null !== xh && xh.state === Zh.yd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== xh && xh.state !== Zh.yd.Cropping && (this.cropRunning = !1, this.cropped()), this.settleFrames > 0 && this.settleFrames--;
        const kh = 0 === this.settleFrames && 0 === (null !== (hh = null === (bh = (Bh = this.deps).meshPending) || void 0 === bh ? void 0 : bh.call(Bh)) && void 0 !== hh ? hh : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && kh && this.release("opening"), this.holds.has("seek") && kh && this.release("seek"), this.holds.has("crop") && !this.cropRunning && kh && this.release("crop");
        const Oh = this.now();
        for (const [vh, Zh] of this.holds) !Wh.has(vh) && Oh - Zh >= oh && this.release(vh);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Vh && this.deps.onChange()
      }
      followOpened(hh) {
        let {
          mark: bh,
          pW: Bh
        } = hh;
        this.following.opened(bh), null !== bh && this.followThroughoutOnOpen && (this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.setMark(bh, {
          edit: !1
        }), (Bh < bh.inTick || Bh > bh.outTick) && this.seek(Bh, !0))
      }
      cropped() {
        (0, vh.i)(), this.following.cropped(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(hh) {
        switch (hh.reason) {
          case Zh.pd.TooLarge:
            break;
          case Zh.pd.Open:
          case Zh.pd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const bh = (0, Oh.d)(hh.version) ? xh.d.replayTooOld : xh.d.cantOpen;
            null === this.pendingOpen && this.deps.notify(bh), this.settleOpen(new Error(bh.text));
            break
          }
          case Zh.pd.Crop:
            if (hh.code === Zh.ld.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(xh.d.cropFailed);
            break;
          case Zh.pd.ModuleTrap:
          case Zh.pd.ModuleLoad:
          case Zh.pd.Port:
            this.moduleEnded(hh.reason === Zh.pd.ModuleTrap ? xh.d.coreStopped : xh.d.cantOpen);
            break;
          case Zh.pd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${hh.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(hh) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(hh), this.settleOpen(new Error(hh.text))
      }
      saveDone(hh) {
        const bh = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === bh || void 0 === bh || bh.resolve(hh)
      }
      saveFailed(hh) {
        this.rejectSave(new Error(hh ? xh.d.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(hh) {
        hh && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(xh.d.cropBusy.text)) : this.deps.notify(xh.d.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(hh) {
        const bh = this.pendingOpen;
        this.pendingOpen = null, null === hh ? null === bh || void 0 === bh || bh.resolve() : null === bh || void 0 === bh || bh.reject(hh)
      }
      rejectSave(hh) {
        const bh = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === bh || void 0 === bh || bh.reject(hh)
      }
      hold(hh) {
        const bh = 0 === this.holds.size;
        this.holds.set(hh, this.now()), bh && this.deps.setHoldDraws(!0)
      }
      release(hh) {
        this.holds.delete(hh) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  10690: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => nh,
      g: () => Oh,
      j: () => Vh,
      k: () => Wh
    });
    const xh = {
      reason: "matchNotKept"
    };

    function Vh(hh) {
      return "object" === typeof hh && null !== hh && hh.reason === xh.reason
    }
    const kh = "replays/m/",
      Oh = 7776e6,
      vh = "A-Za-z0-9_",
      Zh = new RegExp(`^${kh.replace(/\//g,"\\/")}\\d{8}\\/[${vh}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Rh(hh) {
      return "string" === typeof hh && Zh.test(hh)
    }
    const nh = /^[0-9A-Za-z_-]{1,24}$/;
    const oh = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Zh.source})|(${oh.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function Wh(hh) {
      return Rh(hh) || function(hh) {
        return "string" === typeof hh && oh.test(hh)
      }(hh)
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);