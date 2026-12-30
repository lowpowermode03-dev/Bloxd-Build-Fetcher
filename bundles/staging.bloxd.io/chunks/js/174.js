export const id = 174;
export const ids = [174];
export const modules = {
  42792: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK,
      h: () => tK,
      i: () => WK,
      j: () => VK,
      k: () => UK,
      m: () => jK,
      n: () => XK,
      r: () => sK
    });
    var pK = iK(7609);
    let aK = !1;
    const AK = new Set;

    function XK(KK) {
      if (KK !== aK) {
        aK = KK;
        for (const KK of AK) KK()
      }
    }

    function VK(KK) {
      return AK.add(KK), () => {
        AK.delete(KK)
      }
    }

    function rK() {
      return aK
    }
    const QK = new Set;

    function WK() {
      for (const KK of QK) KK()
    }

    function UK(KK) {
      return QK.add(KK), () => {
        QK.delete(KK)
      }
    }
    let vK = null;

    function sK(KK) {
      vK = KK
    }

    function jK() {
      null !== vK ? vK() : console.warn("Chat button tapped with no chat box mounted")
    }

    function tK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return aK || (0, pK.f)(KK)
    }
  },
  13751: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK,
      d: () => AK
    });
    var pK = iK(2727);
    const aK = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      AK = KK => "string" === typeof KK.icon && "" !== KK.icon && "string" === typeof KK.keycode && aK.test(KK.keycode),
      XK = KK => "Space" === KK ? "_" : pK.k[KK]
  },
  42693: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK,
      c: () => XK,
      g: () => VK
    });
    let pK = !1;
    const aK = [];

    function AK() {
      return pK
    }

    function XK(KK) {
      if (pK === KK) return !1;
      pK = KK;
      for (const wK of aK) wK();
      return !0
    }

    function VK(KK) {
      aK.push(KK)
    }
  },
  43294: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => pK
    });
    class pK {
      constructor(KK) {
        this.events = KK, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(KK, wK) {
        if (null === KK) return this.recent.length = 0, void this.endEpisode(wK);
        if (this.sampleSum += KK, this.sampleCount++, this.recent.push(KK), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, KK), this.episode.sum += KK, this.episode.count++), this.recent.length < 5) return;
        const iK = function(KK) {
          let wK = 0;
          for (const iK of KK) wK += iK;
          return wK / KK.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? iK : Math.min(this.minWindowAvg, iK), null === this.episode && iK < 20 ? (this.episode = {
          startedAtMs: wK - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * iK,
          count: 5
        }, this.events.onEpisodeStarted(iK)) : null !== this.episode && iK >= 25 && this.endEpisode(wK)
      }
      endEpisode(KK) {
        if (null === this.episode) return;
        const {
          startedAtMs: wK,
          minFps: iK,
          sum: pK,
          count: aK
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: wK,
          durationMs: KK - wK,
          minFps: AK(iK),
          avgFps: AK(pK / aK)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: aK(this.minWindowAvg),
          fps_avg_bucket: aK(this.sampleSum / this.sampleCount)
        }
      }
    }

    function aK(KK) {
      return KK < 15 ? "<15" : KK < 30 ? "15-30" : KK < 50 ? "30-50" : "50+"
    }

    function AK(KK) {
      return Math.round(10 * KK) / 10
    }
  },
  43263: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK
    });
    var pK = iK(1656);

    function aK(KK) {
      if ("error" === KK.type) {
        const {
          error: wK,
          filename: iK
        } = KK;
        return wK instanceof Error && (iK.startsWith(window.location.origin) || iK.startsWith("wasm://"))
      }
      const wK = KK.reason;
      if (wK instanceof Error) {
        var iK;
        const KK = `${wK.name}: ${wK.message}`;
        return !(0, pK.o)(null !== (iK = wK.stack) && void 0 !== iK ? iK : "") && !(0, pK.k)(KK) && !(0, pK.m)(KK)
      }
      return "string" === typeof wK && !(0, pK.k)(wK)
    }
  },
  43270: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => DK
    });
    var pK = iK(26),
      aK = iK(2765),
      AK = iK(42693),
      XK = iK(29),
      VK = iK(2190),
      rK = iK(43278),
      QK = iK(42792),
      WK = iK(13751),
      UK = iK(2309),
      vK = iK(4768),
      sK = iK(43284),
      jK = iK(2722),
      tK = iK(36),
      RK = iK(43205),
      cK = iK(10465),
      PK = iK(6341),
      uK = iK(53);
    const YK = [...Object.values(uK.k).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      qK = {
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
    const gK = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class IK {
      constructor(KK) {
        this.source = KK, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(cK.e.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, KK.onBindingsChanged((() => {
          this.keyTable = null
        })), KK.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(KK) {
        return HK(this.keyListeners, KK)
      }
      onUnboundKey(KK) {
        return this.onKey(((wK, iK, pK, aK, AK, XK) => {
          iK && aK && !pK && KK(wK, XK)
        }))
      }
      onActions(KK) {
        return HK(this.actionsListeners, KK)
      }
      onPointerLock(KK) {
        return HK(this.pointerLockListeners, KK)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const KK = this.source.now();
        for (const [wK, iK] of this.pointersDown) {
          if (KK - iK < PK.k) return !0;
          this.pointersDown.delete(wK)
        }
        return !1
      }
      listen(KK, wK) {
        this.doc = wK, this.typingTarget = wK.activeElement, this.typing = this.source.isTyping(wK.activeElement), this.pointerLocked = null !== wK.pointerLockElement;
        const iK = {
          capture: !0,
          passive: !0
        };
        KK.addEventListener("keydown", (KK => {
          this.updateTyping(LK(KK)), KK.isComposing || this.typing || this.keyDown(KK.code, KK.altKey || KK.ctrlKey || KK.metaKey)
        }), iK), KK.addEventListener("keyup", (KK => {
          this.typing || ("MetaLeft" === KK.code || "MetaRight" === KK.code ? this.releaseAll() : this.keyUp((0, cK.g)(KK.code)))
        }), iK);
        const pK = KK => {
          if ("pointerdown" === KK.type ? this.pointersDown.set(KK.pointerId, this.source.now()) : "pointerup" === KK.type && this.pointersDown.delete(KK.pointerId), "mouse" === KK.pointerType && KK.isTrusted) {
            const wK = ("pointerdown" === KK.type || 0 !== this.gameButtons) && this.source.isOnGame(LK(KK));
            this.setMouseButtons(KK.buttons, KK.altKey || KK.ctrlKey || KK.metaKey, wK)
          }
        };
        KK.addEventListener("pointerdown", pK, iK), KK.addEventListener("pointermove", pK, iK), KK.addEventListener("pointerup", pK, iK), KK.addEventListener("pointercancel", (KK => {
          this.pointersDown.delete(KK.pointerId)
        }), iK), KK.addEventListener("focusin", (KK => {
          this.updateTyping(LK(KK))
        }), iK), KK.addEventListener("focusout", (KK => {
          this.updateTyping(KK.relatedTarget)
        }), iK), KK.addEventListener("blur", (wK => {
          wK.target === KK && this.releaseAll()
        }), iK), wK.addEventListener("visibilitychange", (() => {
          wK.hidden && this.releaseAll()
        })), wK.addEventListener("pointerlockchange", (() => {
          const KK = null !== wK.pointerLockElement;
          if (KK !== this.pointerLocked) {
            this.pointerLocked = KK;
            const wK = this.source.now();
            for (const iK of this.pointerLockListeners) iK(KK, wK)
          }
        }))
      }
      keyDown(KK, wK) {
        const iK = (0, cK.g)(KK);
        if (0 === this.held[iK]) {
          const KK = this.source.now();
          this.press(iK, wK, KK) && this.updateActionBits(KK)
        }
      }
      keyUp(KK) {
        const wK = this.source.now();
        this.release(KK, wK) && this.updateActionBits(wK)
      }
      setMouseButtons(KK, wK, iK) {
        const pK = KK ^ this.mouseButtons;
        if (0 === pK) return;
        const aK = pK & KK;
        this.gameButtons = this.gameButtons & ~aK & KK | (iK ? aK : 0), this.mouseButtons = KK, this.mouseShortcut = wK;
        for (const [AK, XK] of gK) 0 !== (pK & AK) && (0 === (KK & AK) ? this.keyUp((0, cK.g)(XK)) : !this.typing && this.source.isInPlay() && this.keyDown(XK, wK))
      }
      reconcile() {
        const KK = this.playStateChangedAtMs,
          wK = this.typingTarget;
        if (this.updateTyping(function(KK) {
            return !1 === (null === KK || void 0 === KK ? void 0 : KK.isConnected)
          }(wK) && null !== this.doc ? this.doc.activeElement : wK), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const iK = Math.max(KK, this.lastRecordMs);
        for (let pK = 0; pK < this.held.length; pK++) {
          const KK = this.held[pK] - 1;
          KK >= 0 && 0 === (2 & KK) && (this.held[pK] = 1 + (8 | KK))
        }
        for (const [pK, aK] of gK) {
          const KK = (0, cK.g)(aK);
          0 !== (this.gameButtons & pK) && 0 === this.held[KK] && this.press(KK, this.mouseShortcut, iK)
        }
        this.updateActionBits(iK)
      }
      releaseAll() {
        this.pointersDown.clear();
        const KK = this.source.now();
        let wK = !1;
        for (let iK = 0; this.heldCount > 0 && iK < this.held.length; iK++) wK = this.release(iK, KK) || wK;
        this.mouseButtons = 0, this.gameButtons = 0, wK && this.updateActionBits(KK)
      }
      press(KK, wK, iK) {
        const pK = this.source.isInPlay(),
          aK = pK ? this.getKeyTable() : null,
          AK = null === aK || wK || 1 === aK.bound[KK],
          XK = null !== aK && 0 !== aK.actionBits[KK];
        return this.held[KK] = 1 + (AK ? 1 : 0) + (pK ? 2 : 0) + (XK ? 4 : 0), this.heldCount++, this.emit(KK, !0, AK, pK, XK, iK), XK
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(KK, wK) {
        const iK = this.held[KK];
        return 0 !== iK && (this.held[KK] = 0, this.heldCount--, this.emit(KK, !1, 0 !== (iK - 1 & 1), 0 !== (iK - 1 & 2), 0 !== (iK - 1 & 4), wK), 0 !== (iK - 1 & 10))
      }
      updateActionBits(KK) {
        let wK = 0;
        if (this.heldCount > 0) {
          const KK = this.getKeyTable().actionBits;
          for (let iK = 0; iK < this.held.length; iK++) {
            const pK = this.held[iK];
            0 !== pK && 0 !== (pK - 1 & 10) && (wK |= KK[iK])
          }
        }
        if (wK !== this.actionBits) {
          this.actionBits = wK, this.lastRecordMs = Math.max(this.lastRecordMs, KK);
          for (const iK of this.actionsListeners) iK(wK, KK)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(KK, wK) {
          const iK = new Uint8Array(cK.e.length),
            pK = new Uint16Array(cK.e.length);
          iK[0] = 1;
          for (const aK of YK) iK[(0, cK.g)(aK)] = 1;
          for (const [aK, AK] of Object.entries(KK)) {
            if (wK.has(aK)) continue;
            const KK = qK[aK],
              XK = void 0 === KK ? 0 : (0, cK.l)(KK);
            for (const wK of AK) {
              const KK = (0, cK.g)(wK);
              iK[KK] = 1, 0 !== KK && (pK[KK] |= XK)
            }
          }
          return {
            bound: iK,
            actionBits: pK
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(KK) {
        this.typingTarget = KK, this.setTyping(this.source.isTyping(KK))
      }
      setTyping(KK) {
        KK && !this.typing ? (this.typing = !0, this.releaseAll()) : !KK && this.typing && this.playStateChanged(), this.typing = KK
      }
      emit(KK, wK, iK, pK, aK, AK) {
        const XK = cK.e[KK];
        this.lastRecordMs = Math.max(this.lastRecordMs, AK);
        for (const VK of this.keyListeners) VK(XK, wK, iK, pK, aK, AK)
      }
    }

    function LK(KK) {
      var wK;
      return null !== (wK = KK.composedPath()[0]) && void 0 !== wK ? wK : KK.target
    }

    function HK(KK, wK) {
      return KK.push(wK), () => {
        const iK = KK.indexOf(wK); - 1 !== iK && KK.splice(iK, 1)
      }
    }
    const hK = "replayInput",
      NK = new Set([...jK.E, ...jK.l].filter((KK => "replayViewerOpen" !== KK && "toggleFreeCam" !== KK)));
    let bK = null;

    function CK() {
      var KK;
      return (null !== (KK = aK.e.get("customButtons")) && void 0 !== KK ? KK : []).filter(WK.d).map((KK => KK.keycode))
    }

    function DK() {
      return null === bK && "0" !== String(tK.f.getItem(hK)) && (bK = new IK({
        isInPlay: () => "inGame" === pK.e.get("gameState") && !(0, VK.s)() && !(0, AK.b)() && !(0, sK.d)(),
        isTyping: QK.h,
        getBindings: () => ({
          ...jK.A,
          customButtons: CK(),
          pageKeys: (0, rK.f)()
        }),
        ignoredActions: NK,
        onBindingsChanged: KK => {
          XK.m.subscribe("customBindingsChanged", KK), aK.e.subscribe("customButtons", KK), aK.e.subscribeReset(KK), (0, rK.j)(KK)
        },
        onPlayStateChanged: KK => {
          (0, QK.j)(KK), (0, AK.g)(KK), (0, VK.I)(KK), XK.m.subscribe("appManagerUpdated|gameState", KK)
        },
        isOnGame: KK => KK instanceof Element && (0, UK.o)(KK) && !(0, vK.h)(KK),
        now: RK.e
      }), bK.listen(window, document)), bK
    }
  },
  43278: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      f: () => VK,
      j: () => rK
    });
    const pK = new Map,
      aK = [];

    function AK() {
      for (const KK of aK) KK()
    }

    function XK(KK) {
      var wK;
      return pK.set(KK, (null !== (wK = pK.get(KK)) && void 0 !== wK ? wK : 0) + 1), AK(), () => {
        const wK = pK.get(KK) - 1;
        0 === wK ? pK.delete(KK) : pK.set(KK, wK), AK()
      }
    }

    function VK() {
      return [...pK.keys()]
    }

    function rK(KK) {
      aK.push(KK)
    }
  },
  43284: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => tK,
      g: () => RK,
      j: () => cK,
      n: () => WK,
      o: () => jK,
      p: () => vK,
      s: () => QK,
      v: () => sK,
      y: () => UK
    });
    var pK = iK(42027);
    const aK = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let AK = null,
      XK = null,
      VK = null,
      rK = aK;

    function QK(KK) {
      AK = KK
    }

    function WK() {
      return AK
    }

    function UK(KK) {
      XK = KK, rK = null === KK ? aK : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aK
    }

    function vK() {
      return XK
    }

    function sK(KK) {
      VK = KK
    }

    function jK() {
      return VK
    }

    function tK() {
      var KK, wK;
      return !0 === (null === (KK = XK) || void 0 === KK || null === (wK = KK.currentViewer) || void 0 === wK ? void 0 : wK.inPlayback)
    }

    function RK(KK, wK, iK) {
      let aK = "off";
      return !0 === (null === KK || void 0 === KK ? void 0 : KK.recording) ? aK = "rec" : wK ? aK = "busy" : !0 === (null === KK || void 0 === KK ? void 0 : KK.clipping) && (aK = "clip"), "off" === aK && 0 === iK ? null : {
        recState: aK,
        recorderMiB: Math.round(iK / pK.e)
      }
    }

    function cK() {
      var KK, wK;
      return RK(null !== (KK = null === (wK = XK) || void 0 === wK ? void 0 : wK.recorder.current) && void 0 !== KK ? KK : null, rK.busy(), rK.memoryBytes())
    }
  },
  42027: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK,
      e: () => aK,
      h: () => AK
    });
    const pK = 1024,
      aK = 1024 * pK;

    function AK(KK) {
      return (KK / aK).toFixed(1)
    }
  },
  10454: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => pK,
      f: () => AK,
      h: () => aK,
      j: () => XK,
      n: () => rK,
      r: () => VK
    });
    const pK = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      aK = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      AK = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      XK = 3;

    function VK(KK) {
      return void 0 === KK ? -1 : aK.indexOf(KK)
    }

    function rK(KK, wK) {
      return VK(wK) > VK(KK) ? wK : KK
    }
  },
  10465: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pK,
      g: () => AK,
      h: () => VK,
      l: () => QK
    });
    const pK = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((KK => `Key${KK}`)), ...Array.from({
        length: 10
      }, ((KK, wK) => `Digit${wK}`)), ...Array.from({
        length: 12
      }, ((KK, wK) => `F${wK+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((KK, wK) => `Numpad${wK}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      aK = new Map(pK.map(((KK, wK) => [KK, wK])));

    function AK(KK) {
      var wK;
      return null !== (wK = aK.get(KK)) && void 0 !== wK ? wK : 0
    }
    const XK = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function VK(KK) {
      return /^Key[A-Z]$/.test(KK) ? "letter" : /^(Digit|Numpad)\d$/.test(KK) ? "digit" : XK.has(KK) ? "symbol" : null
    }
    const rK = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function QK(KK) {
      return 1 << rK.indexOf(KK)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);