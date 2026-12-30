export const id = 175;
export const ids = [175];
export const modules = {
  43089: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => nD,
      f: () => FD,
      g: () => ID,
      i: () => vD,
      k: () => uD,
      o: () => CD,
      r: () => TD,
      s: () => SD
    });
    var cD = aD(1618);
    let mD = !1;
    const kD = new Set;

    function TD(DD) {
      if (DD !== mD) {
        mD = DD;
        for (const DD of kD) DD()
      }
    }

    function vD(DD) {
      return kD.add(DD), () => {
        kD.delete(DD)
      }
    }

    function nD() {
      return mD
    }
    const sD = new Set;

    function ID() {
      for (const DD of sD) DD()
    }

    function uD(DD) {
      return sD.add(DD), () => {
        sD.delete(DD)
      }
    }
    let yD = null;

    function SD(DD) {
      yD = DD
    }

    function CD() {
      null !== yD ? yD() : console.warn("Chat button tapped with no chat box mounted")
    }

    function FD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return mD || (0, cD.h)(DD)
    }
  },
  13637: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD,
      f: () => kD
    });
    var cD = aD(2748);
    const mD = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      kD = DD => "string" === typeof DD.icon && "" !== DD.icon && "string" === typeof DD.keycode && mD.test(DD.keycode),
      TD = DD => "Space" === DD ? "_" : cD.j[DD]
  },
  42997: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      f: () => TD,
      h: () => vD
    });
    let cD = !1;
    const mD = [];

    function kD() {
      return cD
    }

    function TD(DD) {
      if (cD === DD) return !1;
      cD = DD;
      for (const ED of mD) ED();
      return !0
    }

    function vD(DD) {
      mD.push(DD)
    }
  },
  43623: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cD
    });
    class cD {
      constructor(DD) {
        this.events = DD, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(DD, ED) {
        if (null === DD) return this.recent.length = 0, void this.endEpisode(ED);
        if (this.sampleSum += DD, this.sampleCount++, this.recent.push(DD), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, DD), this.episode.sum += DD, this.episode.count++), this.recent.length < 5) return;
        const aD = function(DD) {
          let ED = 0;
          for (const aD of DD) ED += aD;
          return ED / DD.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? aD : Math.min(this.minWindowAvg, aD), null === this.episode && aD < 20 ? (this.episode = {
          startedAtMs: ED - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * aD,
          count: 5
        }, this.events.onEpisodeStarted(aD)) : null !== this.episode && aD >= 25 && this.endEpisode(ED)
      }
      endEpisode(DD) {
        if (null === this.episode) return;
        const {
          startedAtMs: ED,
          minFps: aD,
          sum: cD,
          count: mD
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: ED,
          durationMs: DD - ED,
          minFps: kD(aD),
          avgFps: kD(cD / mD)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: mD(this.minWindowAvg),
          fps_avg_bucket: mD(this.sampleSum / this.sampleCount)
        }
      }
    }

    function mD(DD) {
      return DD < 15 ? "<15" : DD < 30 ? "15-30" : DD < 50 ? "30-50" : "50+"
    }

    function kD(DD) {
      return Math.round(10 * DD) / 10
    }
  },
  43591: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD
    });
    var cD = aD(1683);

    function mD(DD) {
      if ("error" === DD.type) {
        const {
          error: ED,
          filename: aD
        } = DD;
        return ED instanceof Error && (aD.startsWith(window.location.origin) || aD.startsWith("wasm://"))
      }
      const ED = DD.reason;
      if (ED instanceof Error) {
        var aD;
        const DD = `${ED.name}: ${ED.message}`;
        return !(0, cD.p)(null !== (aD = ED.stack) && void 0 !== aD ? aD : "") && !(0, cD.l)(DD) && !(0, cD.n)(DD)
      }
      return "string" === typeof ED && !(0, cD.l)(ED)
    }
  },
  43598: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => QD
    });
    var cD = aD(25),
      mD = aD(2797),
      kD = aD(42997),
      TD = aD(28),
      vD = aD(2238),
      nD = aD(43601),
      sD = aD(43089),
      ID = aD(13637),
      uD = aD(2345),
      yD = aD(4721),
      SD = aD(43610),
      CD = aD(2740),
      FD = aD(44),
      jD = aD(43530),
      VD = aD(10402),
      eD = aD(6374),
      bD = aD(61);
    const WD = [...Object.values(bD.h).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      wD = {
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
    const MD = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class AD {
      constructor(DD) {
        this.source = DD, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(VD.b.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, DD.onBindingsChanged((() => {
          this.keyTable = null
        })), DD.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(DD) {
        return ND(this.keyListeners, DD)
      }
      onUnboundKey(DD) {
        return this.onKey(((ED, aD, cD, mD, kD, TD) => {
          aD && mD && !cD && DD(ED, TD)
        }))
      }
      onActions(DD) {
        return ND(this.actionsListeners, DD)
      }
      onPointerLock(DD) {
        return ND(this.pointerLockListeners, DD)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const DD = this.source.now();
        for (const [ED, aD] of this.pointersDown) {
          if (DD - aD < eD.l) return !0;
          this.pointersDown.delete(ED)
        }
        return !1
      }
      listen(DD, ED) {
        this.doc = ED, this.typingTarget = ED.activeElement, this.typing = this.source.isTyping(ED.activeElement), this.pointerLocked = null !== ED.pointerLockElement;
        const aD = {
          capture: !0,
          passive: !0
        };
        DD.addEventListener("keydown", (DD => {
          this.updateTyping(PD(DD)), DD.isComposing || this.typing || this.keyDown(DD.code, DD.altKey || DD.ctrlKey || DD.metaKey)
        }), aD), DD.addEventListener("keyup", (DD => {
          this.typing || ("MetaLeft" === DD.code || "MetaRight" === DD.code ? this.releaseAll() : this.keyUp((0, VD.d)(DD.code)))
        }), aD);
        const cD = DD => {
          if ("pointerdown" === DD.type ? this.pointersDown.set(DD.pointerId, this.source.now()) : "pointerup" === DD.type && this.pointersDown.delete(DD.pointerId), "mouse" === DD.pointerType && DD.isTrusted) {
            const ED = ("pointerdown" === DD.type || 0 !== this.gameButtons) && this.source.isOnGame(PD(DD));
            this.setMouseButtons(DD.buttons, DD.altKey || DD.ctrlKey || DD.metaKey, ED)
          }
        };
        DD.addEventListener("pointerdown", cD, aD), DD.addEventListener("pointermove", cD, aD), DD.addEventListener("pointerup", cD, aD), DD.addEventListener("pointercancel", (DD => {
          this.pointersDown.delete(DD.pointerId)
        }), aD), DD.addEventListener("focusin", (DD => {
          this.updateTyping(PD(DD))
        }), aD), DD.addEventListener("focusout", (DD => {
          this.updateTyping(DD.relatedTarget)
        }), aD), DD.addEventListener("blur", (ED => {
          ED.target === DD && this.releaseAll()
        }), aD), ED.addEventListener("visibilitychange", (() => {
          ED.hidden && this.releaseAll()
        })), ED.addEventListener("pointerlockchange", (() => {
          const DD = null !== ED.pointerLockElement;
          if (DD !== this.pointerLocked) {
            this.pointerLocked = DD;
            const ED = this.source.now();
            for (const aD of this.pointerLockListeners) aD(DD, ED)
          }
        }))
      }
      keyDown(DD, ED) {
        const aD = (0, VD.d)(DD);
        if (0 === this.held[aD]) {
          const DD = this.source.now();
          this.press(aD, ED, DD) && this.updateActionBits(DD)
        }
      }
      keyUp(DD) {
        const ED = this.source.now();
        this.release(DD, ED) && this.updateActionBits(ED)
      }
      setMouseButtons(DD, ED, aD) {
        const cD = DD ^ this.mouseButtons;
        if (0 === cD) return;
        const mD = cD & DD;
        this.gameButtons = this.gameButtons & ~mD & DD | (aD ? mD : 0), this.mouseButtons = DD, this.mouseShortcut = ED;
        for (const [kD, TD] of MD) 0 !== (cD & kD) && (0 === (DD & kD) ? this.keyUp((0, VD.d)(TD)) : !this.typing && this.source.isInPlay() && this.keyDown(TD, ED))
      }
      reconcile() {
        const DD = this.playStateChangedAtMs,
          ED = this.typingTarget;
        if (this.updateTyping(function(DD) {
            return !1 === (null === DD || void 0 === DD ? void 0 : DD.isConnected)
          }(ED) && null !== this.doc ? this.doc.activeElement : ED), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const aD = Math.max(DD, this.lastRecordMs);
        for (let cD = 0; cD < this.held.length; cD++) {
          const DD = this.held[cD] - 1;
          DD >= 0 && 0 === (2 & DD) && (this.held[cD] = 1 + (8 | DD))
        }
        for (const [cD, mD] of MD) {
          const DD = (0, VD.d)(mD);
          0 !== (this.gameButtons & cD) && 0 === this.held[DD] && this.press(DD, this.mouseShortcut, aD)
        }
        this.updateActionBits(aD)
      }
      releaseAll() {
        this.pointersDown.clear();
        const DD = this.source.now();
        let ED = !1;
        for (let aD = 0; this.heldCount > 0 && aD < this.held.length; aD++) ED = this.release(aD, DD) || ED;
        this.mouseButtons = 0, this.gameButtons = 0, ED && this.updateActionBits(DD)
      }
      press(DD, ED, aD) {
        const cD = this.source.isInPlay(),
          mD = cD ? this.getKeyTable() : null,
          kD = null === mD || ED || 1 === mD.bound[DD],
          TD = null !== mD && 0 !== mD.actionBits[DD];
        return this.held[DD] = 1 + (kD ? 1 : 0) + (cD ? 2 : 0) + (TD ? 4 : 0), this.heldCount++, this.emit(DD, !0, kD, cD, TD, aD), TD
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(DD, ED) {
        const aD = this.held[DD];
        return 0 !== aD && (this.held[DD] = 0, this.heldCount--, this.emit(DD, !1, 0 !== (aD - 1 & 1), 0 !== (aD - 1 & 2), 0 !== (aD - 1 & 4), ED), 0 !== (aD - 1 & 10))
      }
      updateActionBits(DD) {
        let ED = 0;
        if (this.heldCount > 0) {
          const DD = this.getKeyTable().actionBits;
          for (let aD = 0; aD < this.held.length; aD++) {
            const cD = this.held[aD];
            0 !== cD && 0 !== (cD - 1 & 10) && (ED |= DD[aD])
          }
        }
        if (ED !== this.actionBits) {
          this.actionBits = ED, this.lastRecordMs = Math.max(this.lastRecordMs, DD);
          for (const aD of this.actionsListeners) aD(ED, DD)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(DD, ED) {
          const aD = new Uint8Array(VD.b.length),
            cD = new Uint16Array(VD.b.length);
          aD[0] = 1;
          for (const mD of WD) aD[(0, VD.d)(mD)] = 1;
          for (const [mD, kD] of Object.entries(DD)) {
            if (ED.has(mD)) continue;
            const DD = wD[mD],
              TD = void 0 === DD ? 0 : (0, VD.g)(DD);
            for (const ED of kD) {
              const DD = (0, VD.d)(ED);
              aD[DD] = 1, 0 !== DD && (cD[DD] |= TD)
            }
          }
          return {
            bound: aD,
            actionBits: cD
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(DD) {
        this.typingTarget = DD, this.setTyping(this.source.isTyping(DD))
      }
      setTyping(DD) {
        DD && !this.typing ? (this.typing = !0, this.releaseAll()) : !DD && this.typing && this.playStateChanged(), this.typing = DD
      }
      emit(DD, ED, aD, cD, mD, kD) {
        const TD = VD.b[DD];
        this.lastRecordMs = Math.max(this.lastRecordMs, kD);
        for (const vD of this.keyListeners) vD(TD, ED, aD, cD, mD, kD)
      }
    }

    function PD(DD) {
      var ED;
      return null !== (ED = DD.composedPath()[0]) && void 0 !== ED ? ED : DD.target
    }

    function ND(DD, ED) {
      return DD.push(ED), () => {
        const aD = DD.indexOf(ED); - 1 !== aD && DD.splice(aD, 1)
      }
    }
    const GD = "replayInput",
      tD = new Set([...CD.K, ...CD.o].filter((DD => "replayViewerOpen" !== DD && "toggleFreeCam" !== DD)));
    let KD = null;

    function HD() {
      var DD;
      return (null !== (DD = mD.e.get("customButtons")) && void 0 !== DD ? DD : []).filter(ID.f).map((DD => DD.keycode))
    }

    function QD() {
      return null === KD && "0" !== String(FD.h.getItem(GD)) && (KD = new AD({
        isInPlay: () => "inGame" === cD.d.get("gameState") && !(0, vD.t)() && !(0, kD.d)() && !(0, SD.d)(),
        isTyping: sD.f,
        getBindings: () => ({
          ...CD.C,
          customButtons: HD(),
          pageKeys: (0, nD.f)()
        }),
        ignoredActions: tD,
        onBindingsChanged: DD => {
          TD.l.subscribe("customBindingsChanged", DD), mD.e.subscribe("customButtons", DD), mD.e.subscribeReset(DD), (0, nD.g)(DD)
        },
        onPlayStateChanged: DD => {
          (0, sD.i)(DD), (0, kD.h)(DD), (0, vD.H)(DD), TD.l.subscribe("appManagerUpdated|gameState", DD)
        },
        isOnGame: DD => DD instanceof Element && (0, uD.m)(DD) && !(0, yD.m)(DD),
        now: jD.c
      }), KD.listen(window, document)), KD
    }
  },
  43601: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD,
      f: () => vD,
      g: () => nD
    });
    const cD = new Map,
      mD = [];

    function kD() {
      for (const DD of mD) DD()
    }

    function TD(DD) {
      var ED;
      return cD.set(DD, (null !== (ED = cD.get(DD)) && void 0 !== ED ? ED : 0) + 1), kD(), () => {
        const ED = cD.get(DD) - 1;
        0 === ED ? cD.delete(DD) : cD.set(DD, ED), kD()
      }
    }

    function vD() {
      return [...cD.keys()]
    }

    function nD(DD) {
      mD.push(DD)
    }
  },
  43610: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => FD,
      g: () => VD,
      j: () => eD,
      m: () => ID,
      n: () => CD,
      p: () => jD,
      r: () => yD,
      v: () => sD,
      y: () => SD,
      z: () => uD
    });
    var cD = aD(42308);
    const mD = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let kD = null,
      TD = null,
      vD = null,
      nD = mD;

    function sD(DD) {
      kD = DD
    }

    function ID() {
      return kD
    }

    function uD(DD) {
      TD = DD, nD = null === DD ? mD : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mD
    }

    function yD() {
      return TD
    }

    function SD(DD) {
      vD = DD
    }

    function CD() {
      return vD
    }

    function FD() {
      var DD, ED;
      return !0 === (null === (DD = TD) || void 0 === DD || null === (ED = DD.currentViewer) || void 0 === ED ? void 0 : ED.inPlayback)
    }

    function jD() {
      return FD() || nD.busy()
    }

    function VD(DD, ED, aD) {
      let mD = "off";
      return !0 === (null === DD || void 0 === DD ? void 0 : DD.recording) ? mD = "rec" : ED ? mD = "busy" : !0 === (null === DD || void 0 === DD ? void 0 : DD.clipping) && (mD = "clip"), "off" === mD && 0 === aD ? null : {
        recState: mD,
        recorderMiB: Math.round(aD / cD.e)
      }
    }

    function eD() {
      var DD, ED;
      return VD(null !== (DD = null === (ED = TD) || void 0 === ED ? void 0 : ED.recorder.current) && void 0 !== DD ? DD : null, nD.busy(), nD.memoryBytes())
    }
  },
  42308: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD,
      e: () => mD,
      g: () => kD
    });
    const cD = 1024,
      mD = 1024 * cD;

    function kD(DD) {
      return (DD / mD).toFixed(1)
    }
  },
  10390: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD,
      h: () => kD,
      i: () => mD,
      j: () => TD,
      k: () => nD,
      n: () => vD
    });
    const cD = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      mD = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      kD = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      TD = 3;

    function vD(DD) {
      return void 0 === DD ? -1 : mD.indexOf(DD)
    }

    function nD(DD, ED) {
      return vD(ED) > vD(DD) ? ED : DD
    }
  },
  10402: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD,
      d: () => kD,
      e: () => vD,
      g: () => sD
    });
    const cD = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((DD => `Key${DD}`)), ...Array.from({
        length: 10
      }, ((DD, ED) => `Digit${ED}`)), ...Array.from({
        length: 12
      }, ((DD, ED) => `F${ED+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((DD, ED) => `Numpad${ED}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      mD = new Map(cD.map(((DD, ED) => [DD, ED])));

    function kD(DD) {
      var ED;
      return null !== (ED = mD.get(DD)) && void 0 !== ED ? ED : 0
    }
    const TD = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function vD(DD) {
      return /^Key[A-Z]$/.test(DD) ? "letter" : /^(Digit|Numpad)\d$/.test(DD) ? "digit" : TD.has(DD) ? "symbol" : null
    }
    const nD = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function sD(DD) {
      return 1 << nD.indexOf(DD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);