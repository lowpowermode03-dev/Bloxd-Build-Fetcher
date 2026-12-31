export const id = 175;
export const ids = [175];
export const modules = {
  13823: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      f: () => XU
    });
    var EU = aU(2733);
    const cU = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      XU = UU => "string" === typeof UU.icon && "" !== UU.icon && "string" === typeof UU.keycode && cU.test(UU.keycode),
      dU = UU => "Space" === UU ? "_" : EU.f[UU]
  },
  43256: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => XU,
      f: () => dU,
      g: () => HU
    });
    let EU = !1;
    const cU = [];

    function XU() {
      return EU
    }

    function dU(UU) {
      if (EU === UU) return !1;
      EU = UU;
      for (const pU of cU) pU();
      return !0
    }

    function HU(UU) {
      cU.push(UU)
    }
  },
  43823: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU
    });
    class EU {
      constructor(UU) {
        this.events = UU, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(UU, pU) {
        if (null === UU) return this.recent.length = 0, void this.endEpisode(pU);
        if (this.sampleSum += UU, this.sampleCount++, this.recent.push(UU), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, UU), this.episode.sum += UU, this.episode.count++), this.recent.length < 5) return;
        const aU = XU(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? aU : Math.min(this.minWindowAvg, aU), null === this.episode && aU < 20 ? (this.episode = {
          startedAtMs: pU - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * aU,
          count: 5
        }, this.events.onEpisodeStarted(aU)) : null !== this.episode && aU >= 25 && this.endEpisode(pU)
      }
      endEpisode(UU) {
        if (null === this.episode) return;
        const {
          startedAtMs: pU,
          minFps: aU,
          sum: EU,
          count: cU
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: pU,
          durationMs: UU - pU,
          minFps: dU(aU),
          avgFps: dU(EU / cU)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: cU(this.minWindowAvg),
          fps_avg_bucket: cU(this.sampleSum / this.sampleCount)
        }
      }
    }

    function cU(UU) {
      return UU < 15 ? "<15" : UU < 30 ? "15-30" : UU < 50 ? "30-50" : "50+"
    }

    function XU(UU) {
      let pU = 0;
      for (const aU of UU) pU += aU;
      return pU / UU.length
    }

    function dU(UU) {
      return Math.round(10 * UU) / 10
    }
  },
  43793: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU
    });
    var EU = aU(1749);

    function cU(UU) {
      if ("error" === UU.type) {
        const {
          error: pU,
          filename: aU
        } = UU;
        return pU instanceof Error && (aU.startsWith(window.location.origin) || aU.startsWith("wasm://"))
      }
      const pU = UU.reason;
      if (pU instanceof Error) {
        var aU;
        const UU = `${pU.name}: ${pU.message}`;
        return !(0, EU.o)(null !== (aU = pU.stack) && void 0 !== aU ? aU : "") && !(0, EU.i)(UU) && !(0, EU.k)(UU)
      }
      return "string" === typeof pU && !(0, EU.i)(pU)
    }
  },
  43801: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => BU
    });
    var EU = aU(28),
      cU = aU(2791),
      XU = aU(43256),
      dU = aU(31),
      HU = aU(2231),
      sU = aU(43804),
      hU = aU(3971),
      DU = aU(13823),
      vU = aU(2351),
      AU = aU(4841),
      nU = aU(43811),
      MU = aU(2728),
      KU = aU(43),
      VU = aU(43752),
      bU = aU(10481),
      CU = aU(6496),
      rU = aU(65);
    const TU = [...Object.values(rU.j).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      fU = {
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

    function WU(UU, pU) {
      const aU = new Uint8Array(bU.c.length),
        EU = new Uint16Array(bU.c.length);
      aU[0] = 1;
      for (const cU of TU) aU[(0, bU.f)(cU)] = 1;
      for (const [cU, XU] of Object.entries(UU)) {
        if (pU.has(cU)) continue;
        const UU = fU[cU],
          dU = void 0 === UU ? 0 : (0, bU.k)(UU);
        for (const pU of XU) {
          const UU = (0, bU.f)(pU);
          aU[UU] = 1, 0 !== UU && (EU[UU] |= dU)
        }
      }
      return {
        bound: aU,
        actionBits: EU
      }
    }
    const qU = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class lU {
      constructor(UU) {
        this.source = UU, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(bU.c.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, UU.onBindingsChanged((() => {
          this.keyTable = null
        })), UU.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(UU) {
        return PU(this.keyListeners, UU)
      }
      onUnboundKey(UU) {
        return this.onKey(((pU, aU, EU, cU, XU, dU) => {
          aU && cU && !EU && UU(pU, dU)
        }))
      }
      onActions(UU) {
        return PU(this.actionsListeners, UU)
      }
      onPointerLock(UU) {
        return PU(this.pointerLockListeners, UU)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const UU = this.source.now();
        for (const [pU, aU] of this.pointersDown) {
          if (UU - aU < CU.k) return !0;
          this.pointersDown.delete(pU)
        }
        return !1
      }
      listen(UU, pU) {
        this.doc = pU, this.typingTarget = pU.activeElement, this.typing = this.source.isTyping(pU.activeElement), this.pointerLocked = null !== pU.pointerLockElement;
        const aU = {
          capture: !0,
          passive: !0
        };
        UU.addEventListener("keydown", (UU => {
          this.updateTyping(RU(UU)), UU.isComposing || this.typing || this.keyDown(UU.code, UU.altKey || UU.ctrlKey || UU.metaKey)
        }), aU), UU.addEventListener("keyup", (UU => {
          this.typing || ("MetaLeft" === UU.code || "MetaRight" === UU.code ? this.releaseAll() : this.keyUp((0, bU.f)(UU.code)))
        }), aU);
        const EU = UU => {
          if ("pointerdown" === UU.type ? this.pointersDown.set(UU.pointerId, this.source.now()) : "pointerup" === UU.type && this.pointersDown.delete(UU.pointerId), "mouse" === UU.pointerType && UU.isTrusted) {
            const pU = ("pointerdown" === UU.type || 0 !== this.gameButtons) && this.source.isOnGame(RU(UU));
            this.setMouseButtons(UU.buttons, UU.altKey || UU.ctrlKey || UU.metaKey, pU)
          }
        };
        UU.addEventListener("pointerdown", EU, aU), UU.addEventListener("pointermove", EU, aU), UU.addEventListener("pointerup", EU, aU), UU.addEventListener("pointercancel", (UU => {
          this.pointersDown.delete(UU.pointerId)
        }), aU), UU.addEventListener("focusin", (UU => {
          this.updateTyping(RU(UU))
        }), aU), UU.addEventListener("focusout", (UU => {
          this.updateTyping(UU.relatedTarget)
        }), aU), UU.addEventListener("blur", (pU => {
          pU.target === UU && this.releaseAll()
        }), aU), pU.addEventListener("visibilitychange", (() => {
          pU.hidden && this.releaseAll()
        })), pU.addEventListener("pointerlockchange", (() => {
          const UU = null !== pU.pointerLockElement;
          if (UU !== this.pointerLocked) {
            this.pointerLocked = UU;
            const pU = this.source.now();
            for (const aU of this.pointerLockListeners) aU(UU, pU)
          }
        }))
      }
      keyDown(UU, pU) {
        const aU = (0, bU.f)(UU);
        if (0 === this.held[aU]) {
          const UU = this.source.now();
          this.press(aU, pU, UU) && this.updateActionBits(UU)
        }
      }
      keyUp(UU) {
        const pU = this.source.now();
        this.release(UU, pU) && this.updateActionBits(pU)
      }
      setMouseButtons(UU, pU, aU) {
        const EU = UU ^ this.mouseButtons;
        if (0 === EU) return;
        const cU = EU & UU;
        this.gameButtons = this.gameButtons & ~cU & UU | (aU ? cU : 0), this.mouseButtons = UU, this.mouseShortcut = pU;
        for (const [XU, dU] of qU) 0 !== (EU & XU) && (0 === (UU & XU) ? this.keyUp((0, bU.f)(dU)) : !this.typing && this.source.isInPlay() && this.keyDown(dU, pU))
      }
      reconcile() {
        const UU = this.playStateChangedAtMs,
          pU = this.typingTarget;
        if (this.updateTyping(FU(pU) && null !== this.doc ? this.doc.activeElement : pU), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const aU = Math.max(UU, this.lastRecordMs);
        for (let EU = 0; EU < this.held.length; EU++) {
          const UU = this.held[EU] - 1;
          UU >= 0 && 0 === (2 & UU) && (this.held[EU] = 1 + (8 | UU))
        }
        for (const [EU, cU] of qU) {
          const UU = (0, bU.f)(cU);
          0 !== (this.gameButtons & EU) && 0 === this.held[UU] && this.press(UU, this.mouseShortcut, aU)
        }
        this.updateActionBits(aU)
      }
      releaseAll() {
        this.pointersDown.clear();
        const UU = this.source.now();
        let pU = !1;
        for (let aU = 0; this.heldCount > 0 && aU < this.held.length; aU++) pU = this.release(aU, UU) || pU;
        this.mouseButtons = 0, this.gameButtons = 0, pU && this.updateActionBits(UU)
      }
      press(UU, pU, aU) {
        const EU = this.source.isInPlay(),
          cU = EU ? this.getKeyTable() : null,
          XU = null === cU || pU || 1 === cU.bound[UU],
          dU = null !== cU && 0 !== cU.actionBits[UU];
        return this.held[UU] = 1 + (XU ? 1 : 0) + (EU ? 2 : 0) + (dU ? 4 : 0), this.heldCount++, this.emit(UU, !0, XU, EU, dU, aU), dU
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(UU, pU) {
        const aU = this.held[UU];
        return 0 !== aU && (this.held[UU] = 0, this.heldCount--, this.emit(UU, !1, 0 !== (aU - 1 & 1), 0 !== (aU - 1 & 2), 0 !== (aU - 1 & 4), pU), 0 !== (aU - 1 & 10))
      }
      updateActionBits(UU) {
        let pU = 0;
        if (this.heldCount > 0) {
          const UU = this.getKeyTable().actionBits;
          for (let aU = 0; aU < this.held.length; aU++) {
            const EU = this.held[aU];
            0 !== EU && 0 !== (EU - 1 & 10) && (pU |= UU[aU])
          }
        }
        if (pU !== this.actionBits) {
          this.actionBits = pU, this.lastRecordMs = Math.max(this.lastRecordMs, UU);
          for (const aU of this.actionsListeners) aU(pU, UU)
        }
      }
      getKeyTable() {
        return this.keyTable ??= WU(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(UU) {
        this.typingTarget = UU, this.setTyping(this.source.isTyping(UU))
      }
      setTyping(UU) {
        UU && !this.typing ? (this.typing = !0, this.releaseAll()) : !UU && this.typing && this.playStateChanged(), this.typing = UU
      }
      emit(UU, pU, aU, EU, cU, XU) {
        const dU = bU.c[UU];
        this.lastRecordMs = Math.max(this.lastRecordMs, XU);
        for (const HU of this.keyListeners) HU(dU, pU, aU, EU, cU, XU)
      }
    }

    function RU(UU) {
      var pU;
      return null !== (pU = UU.composedPath()[0]) && void 0 !== pU ? pU : UU.target
    }

    function FU(UU) {
      return !1 === (null === UU || void 0 === UU ? void 0 : UU.isConnected)
    }

    function PU(UU, pU) {
      return UU.push(pU), () => {
        const aU = UU.indexOf(pU); - 1 !== aU && UU.splice(aU, 1)
      }
    }
    const IU = "replayInput",
      ZU = new Set([...MU.K, ...MU.m].filter((UU => "replayViewerOpen" !== UU && "toggleFreeCam" !== UU)));
    let xU = null;

    function zU() {
      var UU;
      return (null !== (UU = cU.e.get("customButtons")) && void 0 !== UU ? UU : []).filter(DU.f).map((UU => UU.keycode))
    }

    function BU() {
      return null === xU && "0" !== String(KU.g.getItem(IU)) && (xU = new lU({
        isInPlay: () => "inGame" === EU.e.get("gameState") && !(0, HU.s)() && !(0, XU.d)() && !(0, nU.b)(),
        isTyping: hU.g,
        getBindings: () => ({
          ...MU.D,
          customButtons: zU(),
          pageKeys: (0, sU.e)()
        }),
        ignoredActions: ZU,
        onBindingsChanged: UU => {
          dU.n.subscribe("customBindingsChanged", UU), cU.e.subscribe("customButtons", UU), cU.e.subscribeReset(UU), (0, sU.f)(UU)
        },
        onPlayStateChanged: UU => {
          (0, hU.m)(UU), (0, XU.g)(UU), (0, HU.E)(UU), dU.n.subscribe("appManagerUpdated|gameState", UU)
        },
        isOnGame: UU => UU instanceof Element && (0, vU.q)(UU) && !(0, AU.n)(UU),
        now: VU.c
      }), xU.listen(window, document)), xU
    }
  },
  43804: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU,
      e: () => HU,
      f: () => sU
    });
    const EU = new Map,
      cU = [];

    function XU() {
      for (const UU of cU) UU()
    }

    function dU(UU) {
      var pU;
      return EU.set(UU, (null !== (pU = EU.get(UU)) && void 0 !== pU ? pU : 0) + 1), XU(), () => {
        const pU = EU.get(UU) - 1;
        0 === pU ? EU.delete(UU) : EU.set(UU, pU), XU()
      }
    }

    function HU() {
      return [...EU.keys()]
    }

    function sU(UU) {
      cU.push(UU)
    }
  },
  43811: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => KU,
      c: () => bU,
      d: () => CU,
      f: () => DU,
      i: () => MU,
      k: () => VU,
      o: () => AU,
      p: () => hU,
      t: () => nU,
      x: () => vU
    });
    var EU = aU(42514);
    const cU = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let XU = null,
      dU = null,
      HU = null,
      sU = cU;

    function hU(UU) {
      XU = UU
    }

    function DU() {
      return XU
    }

    function vU(UU) {
      dU = UU, sU = null === UU ? cU : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cU
    }

    function AU() {
      return dU
    }

    function nU(UU) {
      HU = UU
    }

    function MU() {
      return HU
    }

    function KU() {
      var UU, pU;
      return !0 === (null === (UU = dU) || void 0 === UU || null === (pU = UU.currentViewer) || void 0 === pU ? void 0 : pU.inPlayback)
    }

    function VU() {
      return KU() || sU.busy()
    }

    function bU(UU, pU, aU) {
      let cU = "off";
      return !0 === (null === UU || void 0 === UU ? void 0 : UU.recording) ? cU = "rec" : pU ? cU = "busy" : !0 === (null === UU || void 0 === UU ? void 0 : UU.clipping) && (cU = "clip"), "off" === cU && 0 === aU ? null : {
        recState: cU,
        recorderMiB: Math.round(aU / EU.e)
      }
    }

    function CU() {
      var UU, pU;
      return bU(null !== (UU = null === (pU = dU) || void 0 === pU ? void 0 : pU.recorder.current) && void 0 !== UU ? UU : null, sU.busy(), sU.memoryBytes())
    }
  },
  42514: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => EU,
      e: () => cU,
      i: () => XU
    });
    const EU = 1024,
      cU = 1024 * EU;

    function XU(UU) {
      return (UU / cU).toFixed(1)
    }
  },
  10472: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => EU,
      c: () => XU,
      e: () => cU,
      f: () => dU,
      h: () => sU,
      j: () => HU
    });
    const EU = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      cU = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      XU = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      dU = 3;

    function HU(UU) {
      return void 0 === UU ? -1 : cU.indexOf(UU)
    }

    function sU(UU, pU) {
      return HU(pU) > HU(UU) ? pU : UU
    }
  },
  10481: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU,
      f: () => XU,
      j: () => HU,
      k: () => hU
    });
    const EU = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((UU => `Key${UU}`)), ...Array.from({
        length: 10
      }, ((UU, pU) => `Digit${pU}`)), ...Array.from({
        length: 12
      }, ((UU, pU) => `F${pU+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((UU, pU) => `Numpad${pU}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      cU = new Map(EU.map(((UU, pU) => [UU, pU])));

    function XU(UU) {
      var pU;
      return null !== (pU = cU.get(UU)) && void 0 !== pU ? pU : 0
    }
    const dU = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function HU(UU) {
      return /^Key[A-Z]$/.test(UU) ? "letter" : /^(Digit|Numpad)\d$/.test(UU) ? "digit" : dU.has(UU) ? "symbol" : null
    }
    const sU = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function hU(UU) {
      return 1 << sU.indexOf(UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);