export const id = 172;
export const ids = [172];
export const modules = {
  42215: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => yV,
      h: () => RV,
      l: () => dV,
      m: () => KV,
      q: () => XV,
      t: () => jV,
      x: () => fV,
      z: () => LV
    });
    var kV = FV(2423);
    let iV = !1;
    const lV = [];

    function fV(VV) {
      if (VV !== iV) {
        iV = VV;
        for (const VV of lV) VV()
      }
    }

    function KV(VV) {
      lV.push(VV)
    }

    function yV() {
      return iV
    }
    const IV = new Set;

    function dV() {
      for (const VV of IV) VV()
    }

    function XV(VV) {
      return IV.add(VV), () => {
        IV.delete(VV)
      }
    }
    let MV = null;

    function LV(VV) {
      MV = VV
    }

    function jV() {
      null !== MV ? MV() : console.warn("Chat button tapped with no chat box mounted")
    }

    function RV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return iV || (0, kV.isTextEntry)(VV)
    }
  },
  12846: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV,
      f: () => lV
    });
    var kV = FV(2626);
    const iV = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      lV = VV => "string" === typeof VV.icon && "" !== VV.icon && "string" === typeof VV.keycode && iV.test(VV.keycode),
      fV = VV => "Space" === VV ? "_" : kV.h[VV]
  },
  42131: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV,
      h: () => fV,
      i: () => KV
    });
    let kV = !1;
    const iV = [];

    function lV() {
      return kV
    }

    function fV(VV) {
      if (kV === VV) return !1;
      kV = VV;
      for (const GV of iV) GV();
      return !0
    }

    function KV(VV) {
      iV.push(VV)
    }
  },
  42831: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV
    });
    class kV {
      constructor(VV) {
        this.events = VV, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(VV, GV) {
        if (null === VV) return this.recent.length = 0, void this.endEpisode(GV);
        if (this.sampleSum += VV, this.sampleCount++, this.recent.push(VV), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, VV), this.episode.sum += VV, this.episode.count++), this.recent.length < 5) return;
        const FV = function(VV) {
          let GV = 0;
          for (const FV of VV) GV += FV;
          return GV / VV.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? FV : Math.min(this.minWindowAvg, FV), null === this.episode && FV < 20 ? (this.episode = {
          startedAtMs: GV - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * FV,
          count: 5
        }, this.events.onEpisodeStarted(FV)) : null !== this.episode && FV >= 25 && this.endEpisode(GV)
      }
      endEpisode(VV) {
        if (null === this.episode) return;
        const {
          startedAtMs: GV,
          minFps: FV,
          sum: kV,
          count: iV
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: GV,
          durationMs: VV - GV,
          minFps: lV(FV),
          avgFps: lV(kV / iV)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: iV(this.minWindowAvg),
          fps_avg_bucket: iV(this.sampleSum / this.sampleCount)
        }
      }
    }

    function iV(VV) {
      return VV < 15 ? "<15" : VV < 30 ? "15-30" : VV < 50 ? "30-50" : "50+"
    }

    function lV(VV) {
      return Math.round(10 * VV) / 10
    }
  },
  42793: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV
    });
    var kV = FV(1742);

    function iV(VV) {
      if ("error" === VV.type) {
        const {
          error: GV,
          filename: FV
        } = VV;
        return GV instanceof Error && (FV.startsWith(window.location.origin) || FV.startsWith("wasm://"))
      }
      const GV = VV.reason;
      if (GV instanceof Error) {
        var FV;
        const VV = `${GV.name}: ${GV.message}`;
        return !(0, kV.k)(null !== (FV = GV.stack) && void 0 !== FV ? FV : "") && !(0, kV.e)(VV) && !(0, kV.g)(VV)
      }
      return "string" === typeof GV && !(0, kV.e)(GV)
    }
  },
  42802: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => mV
    });
    var kV = FV(21),
      iV = FV(2674),
      lV = FV(42131),
      fV = FV(27),
      KV = FV(2208),
      yV = FV(42809),
      IV = FV(42215),
      dV = FV(12846),
      XV = FV(2325),
      MV = FV(42226),
      LV = FV(42815),
      jV = FV(2619),
      RV = FV(36),
      eV = FV(42744),
      gV = FV(9696),
      YV = FV(5734),
      wV = FV(60);
    const oV = [...Object.values(wV.e).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      OV = {
        forward: "forward",
        backward: "backward",
        left: "left",
        right: "right",
        jump: "jump",
        sprint: "sprint",
        crouch: "crouch",
        "primary-fire": "primary",
        "alt-fire": "secondary",
        "mid-fire": "middle"
      };
    const tV = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class qV {
      constructor(VV) {
        this.source = VV, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(gV.b.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, VV.onBindingsChanged((() => {
          this.keyTable = null
        })), VV.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(VV) {
        return TV(this.keyListeners, VV)
      }
      onUnboundKey(VV) {
        return this.onKey(((GV, FV, kV, iV, lV, fV) => {
          FV && iV && !kV && VV(GV, fV)
        }))
      }
      onActions(VV) {
        return TV(this.actionsListeners, VV)
      }
      onPointerLock(VV) {
        return TV(this.pointerLockListeners, VV)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const VV = this.source.now();
        for (const [GV, FV] of this.pointersDown) {
          if (VV - FV < YV.g) return !0;
          this.pointersDown.delete(GV)
        }
        return !1
      }
      listen(VV, GV) {
        this.doc = GV, this.typingTarget = GV.activeElement, this.typing = this.source.isTyping(GV.activeElement), this.pointerLocked = null !== GV.pointerLockElement;
        const FV = {
          capture: !0,
          passive: !0
        };
        VV.addEventListener("keydown", (VV => {
          this.updateTyping(AV(VV)), VV.isComposing || this.typing || this.keyDown(VV.code, VV.altKey || VV.ctrlKey || VV.metaKey)
        }), FV), VV.addEventListener("keyup", (VV => {
          this.typing || ("MetaLeft" === VV.code || "MetaRight" === VV.code ? this.releaseAll() : this.keyUp((0, gV.d)(VV.code)))
        }), FV);
        const kV = VV => {
          if ("pointerdown" === VV.type ? this.pointersDown.set(VV.pointerId, this.source.now()) : "pointerup" === VV.type && this.pointersDown.delete(VV.pointerId), "mouse" === VV.pointerType && VV.isTrusted) {
            const GV = ("pointerdown" === VV.type || 0 !== this.gameButtons) && this.source.isOnGame(AV(VV));
            this.setMouseButtons(VV.buttons, VV.altKey || VV.ctrlKey || VV.metaKey, GV)
          }
        };
        VV.addEventListener("pointerdown", kV, FV), VV.addEventListener("pointermove", kV, FV), VV.addEventListener("pointerup", kV, FV), VV.addEventListener("pointercancel", (VV => {
          this.pointersDown.delete(VV.pointerId)
        }), FV), VV.addEventListener("focusin", (VV => {
          this.updateTyping(AV(VV))
        }), FV), VV.addEventListener("focusout", (VV => {
          this.updateTyping(VV.relatedTarget)
        }), FV), VV.addEventListener("blur", (GV => {
          GV.target === VV && this.releaseAll()
        }), FV), GV.addEventListener("visibilitychange", (() => {
          GV.hidden && this.releaseAll()
        })), GV.addEventListener("pointerlockchange", (() => {
          const VV = null !== GV.pointerLockElement;
          if (VV !== this.pointerLocked) {
            this.pointerLocked = VV;
            const GV = this.source.now();
            for (const FV of this.pointerLockListeners) FV(VV, GV)
          }
        }))
      }
      keyDown(VV, GV) {
        const FV = (0, gV.d)(VV);
        if (0 === this.held[FV]) {
          const VV = this.source.now();
          this.press(FV, GV, VV) && this.updateActionBits(VV)
        }
      }
      keyUp(VV) {
        const GV = this.source.now();
        this.release(VV, GV) && this.updateActionBits(GV)
      }
      setMouseButtons(VV, GV, FV) {
        const kV = VV ^ this.mouseButtons;
        if (0 === kV) return;
        const iV = kV & VV;
        this.gameButtons = this.gameButtons & ~iV & VV | (FV ? iV : 0), this.mouseButtons = VV, this.mouseShortcut = GV;
        for (const [lV, fV] of tV) 0 !== (kV & lV) && (0 === (VV & lV) ? this.keyUp((0, gV.d)(fV)) : !this.typing && this.source.isInPlay() && this.keyDown(fV, GV))
      }
      reconcile() {
        const VV = this.playStateChangedAtMs,
          GV = this.typingTarget;
        if (this.updateTyping(function(VV) {
            return !1 === (null === VV || void 0 === VV ? void 0 : VV.isConnected)
          }(GV) && null !== this.doc ? this.doc.activeElement : GV), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const FV = Math.max(VV, this.lastRecordMs);
        for (let kV = 0; kV < this.held.length; kV++) {
          const VV = this.held[kV] - 1;
          VV >= 0 && 0 === (2 & VV) && (this.held[kV] = 1 + (8 | VV))
        }
        for (const [kV, iV] of tV) {
          const VV = (0, gV.d)(iV);
          0 !== (this.gameButtons & kV) && 0 === this.held[VV] && this.press(VV, this.mouseShortcut, FV)
        }
        this.updateActionBits(FV)
      }
      releaseAll() {
        this.pointersDown.clear();
        const VV = this.source.now();
        let GV = !1;
        for (let FV = 0; this.heldCount > 0 && FV < this.held.length; FV++) GV = this.release(FV, VV) || GV;
        this.mouseButtons = 0, this.gameButtons = 0, GV && this.updateActionBits(VV)
      }
      press(VV, GV, FV) {
        const kV = this.source.isInPlay(),
          iV = kV ? this.getKeyTable() : null,
          lV = null === iV || GV || 1 === iV.bound[VV],
          fV = null !== iV && 0 !== iV.actionBits[VV];
        return this.held[VV] = 1 + (lV ? 1 : 0) + (kV ? 2 : 0) + (fV ? 4 : 0), this.heldCount++, this.emit(VV, !0, lV, kV, fV, FV), fV
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(VV, GV) {
        const FV = this.held[VV];
        return 0 !== FV && (this.held[VV] = 0, this.heldCount--, this.emit(VV, !1, 0 !== (FV - 1 & 1), 0 !== (FV - 1 & 2), 0 !== (FV - 1 & 4), GV), 0 !== (FV - 1 & 10))
      }
      updateActionBits(VV) {
        let GV = 0;
        if (this.heldCount > 0) {
          const VV = this.getKeyTable().actionBits;
          for (let FV = 0; FV < this.held.length; FV++) {
            const kV = this.held[FV];
            0 !== kV && 0 !== (kV - 1 & 10) && (GV |= VV[FV])
          }
        }
        if (GV !== this.actionBits) {
          this.actionBits = GV, this.lastRecordMs = Math.max(this.lastRecordMs, VV);
          for (const FV of this.actionsListeners) FV(GV, VV)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(VV, GV) {
          const FV = new Uint8Array(gV.b.length),
            kV = new Uint16Array(gV.b.length);
          FV[0] = 1;
          for (const iV of oV) FV[(0, gV.d)(iV)] = 1;
          for (const [iV, lV] of Object.entries(VV)) {
            if (GV.has(iV)) continue;
            const VV = OV[iV],
              fV = void 0 === VV ? 0 : (0, gV.k)(VV);
            for (const GV of lV) {
              const VV = (0, gV.d)(GV);
              FV[VV] = 1, 0 !== VV && (kV[VV] |= fV)
            }
          }
          return {
            bound: FV,
            actionBits: kV
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(VV) {
        this.typingTarget = VV, this.setTyping(this.source.isTyping(VV))
      }
      setTyping(VV) {
        VV && !this.typing ? (this.typing = !0, this.releaseAll()) : !VV && this.typing && this.playStateChanged(), this.typing = VV
      }
      emit(VV, GV, FV, kV, iV, lV) {
        const fV = gV.b[VV];
        this.lastRecordMs = Math.max(this.lastRecordMs, lV);
        for (const KV of this.keyListeners) KV(fV, GV, FV, kV, iV, lV)
      }
    }

    function AV(VV) {
      var GV;
      return null !== (GV = VV.composedPath()[0]) && void 0 !== GV ? GV : VV.target
    }

    function TV(VV, GV) {
      return VV.push(GV), () => {
        const FV = VV.indexOf(GV); - 1 !== FV && VV.splice(FV, 1)
      }
    }
    const cV = "replayInput",
      pV = new Set([...jV.F, ...jV.k].filter((VV => "replayViewerOpen" !== VV && "toggleFreeCam" !== VV)));
    let aV = null;

    function BV() {
      var VV;
      return (null !== (VV = iV.b.get("customButtons")) && void 0 !== VV ? VV : []).filter(dV.f).map((VV => VV.keycode))
    }

    function mV() {
      return null === aV && "0" !== String(RV.j.getItem(cV)) && (aV = new qV({
        isInPlay: () => "inGame" === kV.e.get("gameState") && !(0, KV.n)() && !(0, lV.e)() && !(0, LV.d)(),
        isTyping: IV.h,
        getBindings: () => ({
          ...jV.y,
          customButtons: BV(),
          pageKeys: (0, yV.g)()
        }),
        ignoredActions: pV,
        onBindingsChanged: VV => {
          fV.i.subscribe("customBindingsChanged", VV), iV.b.subscribe("customButtons", VV), iV.b.subscribeReset(VV), (0, yV.i)(VV)
        },
        onPlayStateChanged: VV => {
          (0, IV.m)(VV), (0, lV.i)(VV), (0, KV.B)(VV), fV.i.subscribe("appManagerUpdated|gameState", VV)
        },
        isOnGame: VV => VV instanceof Element && (0, XV.p)(VV) && !(0, MV.j)(VV),
        now: eV.e
      }), aV.listen(window, document)), aV
    }
  },
  42226: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      g: () => RV,
      h: () => iV,
      j: () => KV,
      l: () => IV,
      o: () => MV
    });
    var kV = FV(42234);
    const iV = "data-camera-fade",
      lV = "data-catches-game-presses",
      fV = "data-camera-fade-layer";

    function KV(VV) {
      return VV instanceof Element && VV.hasAttribute(lV)
    }
    let yV = null;

    function IV(VV) {
      yV = VV
    }

    function dV() {
      const VV = document.createElement("div"),
        {
          style: GV
        } = VV;
      return GV.position = "absolute", GV.left = "0", GV.right = "0", GV.pointerEvents = "none", VV
    }

    function XV(VV) {
      const GV = dV();
      return GV.style[VV] = "0", GV.style.height = 100 * kV.b + "%", GV.style.background = "#000000", GV.style.pointerEvents = "auto", MV(GV), GV
    }

    function MV(VV) {
      VV.setAttribute(lV, "");
      const GV = ["touchstart", "touchmove", "touchend", "touchcancel"];
      VV.addEventListener("mousedown", jV), VV.addEventListener("contextmenu", LV);
      for (const FV of GV) VV.addEventListener(FV, LV);
      return () => {
        VV.removeAttribute(lV), VV.removeEventListener("mousedown", jV), VV.removeEventListener("contextmenu", LV);
        for (const FV of GV) VV.removeEventListener(FV, LV)
      }
    }

    function LV(VV) {
      VV.preventDefault(), VV.stopPropagation()
    }

    function jV(VV) {
      LV(VV);
      const GV = document.activeElement;
      GV instanceof HTMLElement && GV !== document.body && GV.blur()
    }
    class RV {
      constructor(VV) {
        this.getContainer = VV, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(VV, GV) {
        var FV;
        if (!this.elements && GV <= 0) return;
        const {
          fade: kV
        } = this.getElements(), iV = null !== (FV = yV) && void 0 !== FV ? FV : this.getContainer();
        kV.parentElement !== iV && iV.appendChild(kV);
        const lV = this.markHost(GV > 0 ? yV : null, GV >= 1);
        (VV !== this.colour || GV !== this.alpha || lV) && (VV !== this.colour && (kV.style.background = VV), kV.style.opacity = String(GV), kV.style.display = GV > 0 ? "" : "none", this.fadeKeeperHosts(GV), this.colour = VV, this.alpha = GV)
      }
      fadeKeeperHosts(VV) {
        var GV;
        const FV = null === (GV = this.markedHost) || void 0 === GV ? void 0 : GV.parentElement;
        if (FV)
          for (const kV of FV.querySelectorAll("[data-camera-keeper-host]")) kV.style.setProperty("--camera-fade-alpha", String(VV))
      }
      setLetterbox(VV, GV) {
        if (VV === this.letterbox) return;
        if (!this.elements && !VV) return;
        const {
          top: FV,
          bottom: kV
        } = this.getElements();
        this.letterbox = VV;
        const iV = !GV || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        FV.style.transition = iV, kV.style.transition = iV, FV.style.transform = VV ? "translateY(0)" : "translateY(-100%)", kV.style.transform = VV ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: VV
        } = this;
        VV && (this.markHost(null, !1), VV.fade.remove(), VV.top.remove(), VV.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(VV, GV) {
        var FV;
        const kV = VV !== this.markedHost;
        if (!kV && GV === this.markedCovered) return !1;
        var lV, fV;
        kV && (null === (lV = this.markedHost) || void 0 === lV || null === (fV = lV.parentElement) || void 0 === fV || fV.removeAttribute(iV));
        return null === VV || void 0 === VV || null === (FV = VV.parentElement) || void 0 === FV || FV.setAttribute(iV, GV ? "covered" : ""), this.markedHost = VV, this.markedCovered = GV, kV
      }
      getElements() {
        if (this.elements) return this.elements;
        const VV = XV("top"),
          GV = XV("bottom");
        VV.style.transform = "translateY(-100%)", GV.style.transform = "translateY(100%)";
        const FV = dV();
        FV.style.top = "0", FV.style.bottom = "0", FV.style.display = "none", FV.setAttribute(fV, "");
        const kV = this.getContainer();
        return kV.appendChild(VV), kV.appendChild(GV), VV.getBoundingClientRect(), this.elements = {
          fade: FV,
          top: VV,
          bottom: GV
        }, this.elements
      }
    }
  },
  42234: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV,
      d: () => iV
    });
    const kV = .12,
      iV = 1 - 2 * kV
  },
  42809: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV,
      g: () => KV,
      i: () => yV
    });
    const kV = new Map,
      iV = [];

    function lV() {
      for (const VV of iV) VV()
    }

    function fV(VV) {
      var GV;
      return kV.set(VV, (null !== (GV = kV.get(VV)) && void 0 !== GV ? GV : 0) + 1), lV(), () => {
        const GV = kV.get(VV) - 1;
        0 === GV ? kV.delete(VV) : kV.set(VV, GV), lV()
      }
    }

    function KV() {
      return [...kV.keys()]
    }

    function yV(VV) {
      iV.push(VV)
    }
  },
  42815: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => RV,
      g: () => eV,
      h: () => gV,
      k: () => dV,
      o: () => jV,
      p: () => MV,
      r: () => IV,
      t: () => LV,
      w: () => XV
    });
    var kV = FV(41457);
    const iV = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let lV = null,
      fV = null,
      KV = null,
      yV = iV;

    function IV(VV) {
      lV = VV
    }

    function dV() {
      return lV
    }

    function XV(VV) {
      fV = VV, yV = null === VV ? iV : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iV
    }

    function MV() {
      return fV
    }

    function LV(VV) {
      KV = VV
    }

    function jV() {
      return KV
    }

    function RV() {
      var VV, GV;
      return !0 === (null === (VV = fV) || void 0 === VV || null === (GV = VV.currentViewer) || void 0 === GV ? void 0 : GV.inPlayback)
    }

    function eV(VV, GV, FV) {
      let iV = "off";
      return !0 === (null === VV || void 0 === VV ? void 0 : VV.recording) ? iV = "rec" : GV ? iV = "busy" : !0 === (null === VV || void 0 === VV ? void 0 : VV.clipping) && (iV = "clip"), "off" === iV && 0 === FV ? null : {
        recState: iV,
        recorderMiB: Math.round(FV / kV.c)
      }
    }

    function gV() {
      var VV, GV;
      return eV(null !== (VV = null === (GV = fV) || void 0 === GV ? void 0 : GV.recorder.current) && void 0 !== VV ? VV : null, yV.busy(), yV.memoryBytes())
    }
  },
  41457: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV,
      c: () => iV,
      d: () => lV
    });
    const kV = 1024,
      iV = 1024 * kV;

    function lV(VV) {
      return (VV / iV).toFixed(1)
    }
  },
  9686: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => kV,
      g: () => lV,
      i: () => iV,
      k: () => fV,
      m: () => yV,
      q: () => KV
    });
    const kV = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      iV = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      lV = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      fV = 3;

    function KV(VV) {
      return void 0 === VV ? -1 : iV.indexOf(VV)
    }

    function yV(VV, GV) {
      return KV(GV) > KV(VV) ? GV : VV
    }
  },
  9696: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV,
      d: () => lV,
      h: () => KV,
      k: () => IV
    });
    const kV = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((VV => `Key${VV}`)), ...Array.from({
        length: 10
      }, ((VV, GV) => `Digit${GV}`)), ...Array.from({
        length: 12
      }, ((VV, GV) => `F${GV+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((VV, GV) => `Numpad${GV}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      iV = new Map(kV.map(((VV, GV) => [VV, GV])));

    function lV(VV) {
      var GV;
      return null !== (GV = iV.get(VV)) && void 0 !== GV ? GV : 0
    }
    const fV = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function KV(VV) {
      return /^Key[A-Z]$/.test(VV) ? "letter" : /^(Digit|Numpad)\d$/.test(VV) ? "digit" : fV.has(VV) ? "symbol" : null
    }
    const yV = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function IV(VV) {
      return 1 << yV.indexOf(VV)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);