export const id = 86;
export const ids = [86];
export const modules = {
  43162: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Hw,
      f: () => bw
    });
    var sw = xw(476),
      Kw = xw(30),
      ow = xw(10795);
    const vw = "replayFileKeptForReload",
      Ow = "replayFileKeptForReloadAt",
      Ww = "replayFileKeptForReloadTab",
      Sw = 3e5,
      Cw = 5e3;
    async function Hw(ww, dw) {
      const xw = Date.now(),
        ow = {
          at: xw,
          bytes: ww,
          source: dw
        },
        Sw = await Promise.race([(async () => await Kw.h.setItem(Ow, xw) && Kw.h.setItem(vw, ow))(), (0, sw.O)(Cw).then((() => !1))]);
      Sw || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Hw = {
        at: xw,
        Vb: Sw
      };
      Kw.n.setItem(Ww, Hw)
    }
    async function bw() {
      var ww;
      const dw = Kw.n.getItem(Ww);
      null !== dw && Kw.n.removeItem(Ww);
      const xw = Date.now(),
        sw = await Kw.h.getItem(Ow),
        Cw = null !== dw && xw - dw.at <= Sw,
        Hw = null !== dw && sw === dw.at;
      let bw = null;
      if (null !== sw && (Hw || ("number" !== typeof sw || xw - sw > Sw)) && (bw = Cw && Hw && dw.Vb ? await Kw.h.getItem(vw) : null, await Promise.all([Kw.h.removeItem(Ow), Kw.h.removeItem(vw)])), !Cw) return null;
      if ((null === (ww = bw) || void 0 === ww ? void 0 : ww.at) !== dw.at) throw new Error(ow.c.replayNotKept.text);
      return {
        bytes: bw.bytes,
        source: bw.source
      }
    }
  },
  43159: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => sw,
      g: () => ow,
      j: () => Kw
    });
    const sw = [9];

    function Kw(ww) {
      return sw.includes(ww)
    }

    function ow(ww) {
      return null !== ww && ww >= 3 && ww < sw[0]
    }
  },
  10818: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ww,
      d: () => Ow
    });
    var sw = xw(10802);
    const Kw = (new TextEncoder).encode("BLXFOLLO"),
      ow = "w",
      vw = "m";

    function Ow(ww, dw) {
      if (null === dw || !sw.b.test(dw.Rs)) return ww;
      const xw = (new TextEncoder).encode(`${dw.whole?ow:vw}${dw.Rs}`),
        Ow = new Uint8Array(ww.length + xw.length + 1 + Kw.length);
      return Ow.set(ww), Ow.set(xw, ww.length), Ow[ww.length + xw.length] = xw.length, Ow.set(Kw, ww.length + xw.length + 1), Ow
    }

    function Ww(ww, dw) {
      var xw;
      const Ow = null !== (xw = dw.followEntityId) && void 0 !== xw ? xw : null;
      return null !== Ow ? {
        Rs: Ow,
        whole: !0 === dw.fromStart
      } : void 0 === dw.matchKey ? function(ww) {
        const dw = ww.length - Kw.length - 1,
          xw = Kw.every(((xw, sw) => ww[dw + 1 + sw] === xw));
        if (dw < 0 || !xw || ww[dw] > dw) return null;
        const Ow = (new TextDecoder).decode(ww.subarray(dw - ww[dw], dw)),
          Ww = Ow.slice(1);
        return Ow[0] !== ow && Ow[0] !== vw || !sw.b.test(Ww) ? null : {
          Rs: Ww,
          whole: Ow[0] === ow
        }
      }(ww) : null
    }
  },
  65550: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      HOLD_TIMEOUT_MS: () => Hw,
      ReplayViewer: () => mw
    });
    var sw = xw(10795),
      Kw = xw(43162),
      ow = xw(10818),
      vw = xw(43159),
      Ow = xw(7206),
      Ww = xw(8524),
      Sw = xw(54733);
    class Cw {
      constructor() {
        this.asOpened = null, this.now = null, this.mark = null
      }
      get current() {
        return this.now
      }
      opening(ww) {
        this.asOpened = ww, this.now = null
      }
      opened(ww) {
        this.now = this.asOpened && {
          Rs: this.asOpened.Rs,
          whole: null === ww
        }, this.mark = ww
      }
      throughout() {
        return null === this.asOpened ? null : (this.now = {
          Rs: this.asOpened.Rs,
          whole: !0
        }, this.asOpened.Rs)
      }
      markSet(ww) {
        var dw, xw;
        (null === ww || void 0 === ww ? void 0 : ww.inTick) === (null === (dw = this.mark) || void 0 === dw ? void 0 : dw.inTick) && (null === ww || void 0 === ww ? void 0 : ww.outTick) === (null === (xw = this.mark) || void 0 === xw ? void 0 : xw.outTick) || this.dropOverMark()
      }
      cropped() {
        this.dropOverMark()
      }
      dropOverMark() {
        var ww;
        !1 === (null === (ww = this.now) || void 0 === ww ? void 0 : ww.whole) && (this.now = null)
      }
    }
    const Hw = 1e4,
      bw = new Set(["KD"]);
    class mw {
      constructor(ww) {
        var dw;
        this.deps = ww, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.following = new Cw, this.followThroughoutOnOpen = !1, this.lastView = null, this.now = void 0, this.now = null !== (dw = ww.now) && void 0 !== dw ? dw : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Ww.Hd.None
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
        return this.cropping ? sw.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ww, dw) {
        var xw, vw, Ow, Sw;
        const {
          client: Cw
        } = this.deps;
        if (!this.playback) {
          if (!Cw.setPlayback(!0)) throw new Error(sw.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const Hw = this.epoch,
          bw = (0, ow.c)(ww, dw);
        let mw;
        try {
          var Dw;
          mw = await Cw.open(ww, (() => (0, Kw.d)(ww, dw)), null !== (Dw = null === bw || void 0 === bw ? void 0 : bw.Rs) && void 0 !== Dw ? Dw : null)
        } finally {
          this.loadingOpens--
        }
        if (Hw !== this.epoch && "reloading" !== mw) throw new Error(sw.c.coreStopped.text);
        if ("opening" !== mw) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ww = function(ww) {
            switch (ww) {
              case "reloading":
                return null;
              case "stopped":
              case Ww.ud.ModuleTrap:
                return sw.c.coreStopped;
              case Ww.ud.ModuleLoad:
                return sw.c.viewerLoadFailed;
              case Ww.ud.TooLarge:
                return sw.c.cantOpen
            }
          }(mw);
          if (null === ww) return;
          throw new Error(ww.text)
        }
        return this.rejectSave(new Error(sw.c.saveClosed.text)), this.fileName = null !== (xw = null !== (vw = dw.fileName) && void 0 !== vw ? vw : null === (Ow = dw.fileHandle) || void 0 === Ow ? void 0 : Ow.name) && void 0 !== xw ? xw : null, this.fileHandle = null !== (Sw = dw.fileHandle) && void 0 !== Sw ? Sw : null, this.following.opening(bw), this.followThroughoutOnOpen = !0 === (null === bw || void 0 === bw ? void 0 : bw.whole) && !0 !== dw.fromStart, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ww, dw) => {
          this.pendingOpen = {
            resolve: ww,
            reject: dw
          }
        }))
      }
      play() {
        this.holds.has("KD") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("KD")
      }
      seek(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xw = this.lastView;
        null !== xw && (dw || ww < xw.rb) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ww, dw)
      }
      setSpeed(ww) {
        this.deps.client.setSpeed(ww)
      }
      setCameraMode(ww) {
        this.deps.client.setCameraMode(ww)
      }
      cycleCameraMode() {
        const ww = this.lastView;
        null !== ww && ww.state !== Ww.Hd.None && this.setCameraMode(Sw.c[(Sw.c.indexOf(ww.cameraMode) + 1) % Sw.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ww) {
        this.edited(this.deps.client.setKeyframe(ww))
      }
      moveKeyframe(ww, dw) {
        this.edited(this.deps.client.moveKeyframe(ww, dw))
      }
      deleteKeyframes(ww, dw) {
        this.edited(this.deps.client.deleteKeyframes(ww, dw))
      }
      setMark(ww) {
        let {
          edit: dw = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const xw = this.deps.client.setMark(ww);
        xw && !this.cropping && this.following.markSet(ww), dw && this.edited(xw)
      }
      playFromStart() {
        this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.seek(0, !0)
      }
      followThroughout() {
        const ww = this.following.throughout();
        null !== ww && this.deps.client.follow(ww)
      }
      crop(ww, dw) {
        return !(dw <= ww) && (null !== this.pendingSave ? (this.deps.notify(sw.c.saveBusy), !1) : !!this.deps.client.crop(ww, dw) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(sw.c.saveBusy.text)) : new Promise(((ww, dw) => {
          let xw = null;
          const sw = {
            resolve: dw => {
              ww((0, ow.d)(dw, xw))
            },
            reject: dw
          };
          this.pendingSave = sw, this.editsAtSave = this.edits, this.deps.client.save((0, Sw.g)()).then((ww => {
            this.pendingSave === sw && (xw = this.following.current, this.saveStarted(ww))
          }), (ww => {
            this.pendingSave === sw && this.rejectSave(ww instanceof Error ? ww : new Error(String(ww)))
          }))
        }))
      }
      saveStarted(ww) {
        switch (ww) {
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
      markSaved(ww, dw) {
        var xw, sw;
        this.fileHandle = ww, this.fileName = null !== (xw = null !== (sw = null === ww || void 0 === ww ? void 0 : ww.name) && void 0 !== sw ? sw : dw) && void 0 !== xw ? xw : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(sw.c.coreStopped.text)), this.rejectSave(new Error(sw.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ww, dw, xw;
        const sw = this.deps.client.view(),
          Kw = sw !== this.lastView;
        this.lastView = sw, this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.opening && null !== sw && sw.state !== Ww.Hd.None && sw.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.followOpened(sw), this.settleOpen(null), (0, Ow.d)()), this.cropAsked ? (this.cropAsked = !1, null !== sw && sw.state === Ww.Hd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== sw && sw.state !== Ww.Hd.Cropping && (this.cropRunning = !1, this.cropped()), this.settleFrames > 0 && this.settleFrames--;
        const ow = 0 === this.settleFrames && 0 === (null !== (ww = null === (dw = (xw = this.deps).meshPending) || void 0 === dw ? void 0 : dw.call(xw)) && void 0 !== ww ? ww : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && ow && this.release("opening"), this.holds.has("seek") && ow && this.release("seek"), this.holds.has("crop") && !this.cropRunning && ow && this.release("crop");
        const vw = this.now();
        for (const [Ow, Ww] of this.holds) !bw.has(Ow) && vw - Ww >= Hw && this.release(Ow);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Kw && this.deps.onChange()
      }
      followOpened(ww) {
        let {
          mark: dw,
          rb: xw
        } = ww;
        this.following.opened(dw), null !== dw && this.followThroughoutOnOpen && (this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.setMark(dw, {
          edit: !1
        }), (xw < dw.inTick || xw > dw.outTick) && this.seek(xw, !0))
      }
      cropped() {
        (0, Ow.d)(), this.following.cropped(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ww) {
        switch (ww.reason) {
          case Ww.ud.TooLarge:
            break;
          case Ww.ud.Open:
          case Ww.ud.NothingStaged: {
            this.opening = !1, this.release("opening");
            const dw = (0, vw.g)(ww.version) ? sw.c.replayTooOld : sw.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(dw), this.settleOpen(new Error(dw.text));
            break
          }
          case Ww.ud.Crop:
            if (ww.code === Ww.td.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(sw.c.cropFailed);
            break;
          case Ww.ud.ModuleTrap:
          case Ww.ud.ModuleLoad:
          case Ww.ud.Port:
            this.moduleEnded(ww.reason === Ww.ud.ModuleTrap ? sw.c.coreStopped : sw.c.cantOpen);
            break;
          case Ww.ud.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${ww.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(ww) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(ww), this.settleOpen(new Error(ww.text))
      }
      saveDone(ww) {
        const dw = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === dw || void 0 === dw || dw.resolve(ww)
      }
      saveFailed(ww) {
        this.rejectSave(new Error(ww ? sw.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ww) {
        ww && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(sw.c.cropBusy.text)) : this.deps.notify(sw.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ww) {
        const dw = this.pendingOpen;
        this.pendingOpen = null, null === ww ? null === dw || void 0 === dw || dw.resolve() : null === dw || void 0 === dw || dw.reject(ww)
      }
      rejectSave(ww) {
        const dw = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === dw || void 0 === dw || dw.reject(ww)
      }
      hold(ww) {
        const dw = 0 === this.holds.size;
        this.holds.set(ww, this.now()), dw && this.deps.setHoldDraws(!0)
      }
      release(ww) {
        this.holds.delete(ww) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  10802: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Cw,
      f: () => vw,
      i: () => Kw,
      m: () => bw
    });
    const sw = {
      reason: "matchNotKept"
    };

    function Kw(ww) {
      return "object" === typeof ww && null !== ww && ww.reason === sw.reason
    }
    const ow = "replays/m/",
      vw = 7776e6,
      Ow = "A-Za-z0-9_",
      Ww = new RegExp(`^${ow.replace(/\//g,"\\/")}\\d{8}\\/[${Ow}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Sw(ww) {
      return "string" === typeof ww && Ww.test(ww)
    }
    const Cw = /^[0-9A-Za-z_-]{1,24}$/;
    const Hw = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Ww.source})|(${Hw.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function bw(ww) {
      return Sw(ww) || function(ww) {
        return "string" === typeof ww && Hw.test(ww)
      }(ww)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);