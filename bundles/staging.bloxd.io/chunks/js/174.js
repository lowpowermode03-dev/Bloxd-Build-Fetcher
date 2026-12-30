export const id = 174;
export const ids = [174];
export const modules = {
  42846: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ww,
      h: () => Yw,
      l: () => Cw,
      o: () => Ow,
      p: () => Hw,
      r: () => Dw,
      u: () => vw,
      x: () => mw
    });
    var sw = xw(7539);
    let Kw = !1;
    const ow = new Set;

    function vw(ww) {
      if (ww !== Kw) {
        Kw = ww;
        for (const ww of ow) ww()
      }
    }

    function Ow(ww) {
      return ow.add(ww), () => {
        ow.delete(ww)
      }
    }

    function Ww() {
      return Kw
    }
    const Sw = new Set;

    function Cw() {
      for (const ww of Sw) ww()
    }

    function Hw(ww) {
      return Sw.add(ww), () => {
        Sw.delete(ww)
      }
    }
    let bw = null;

    function mw(ww) {
      bw = ww
    }

    function Dw() {
      null !== bw ? bw() : console.warn("Chat button tapped with no chat box mounted")
    }

    function Yw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Kw || (0, sw.f)(ww)
    }
  },
  13507: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw,
      f: () => ow
    });
    var sw = xw(2807);
    const Kw = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      ow = ww => "string" === typeof ww.icon && "" !== ww.icon && "string" === typeof ww.keycode && Kw.test(ww.keycode),
      vw = ww => "Space" === ww ? "_" : sw.k[ww]
  },
  42768: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow,
      h: () => vw,
      k: () => Ow
    });
    let sw = !1;
    const Kw = [];

    function ow() {
      return sw
    }

    function vw(ww) {
      if (sw === ww) return !1;
      sw = ww;
      for (const dw of Kw) dw();
      return !0
    }

    function Ow(ww) {
      Kw.push(ww)
    }
  },
  43352: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    class sw {
      constructor(ww) {
        this.events = ww, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(ww, dw) {
        if (null === ww) return this.recent.length = 0, void this.endEpisode(dw);
        if (this.sampleSum += ww, this.sampleCount++, this.recent.push(ww), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, ww), this.episode.sum += ww, this.episode.count++), this.recent.length < 5) return;
        const xw = function(ww) {
          let dw = 0;
          for (const xw of ww) dw += xw;
          return dw / ww.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? xw : Math.min(this.minWindowAvg, xw), null === this.episode && xw < 20 ? (this.episode = {
          startedAtMs: dw - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * xw,
          count: 5
        }, this.events.onEpisodeStarted(xw)) : null !== this.episode && xw >= 25 && this.endEpisode(dw)
      }
      endEpisode(ww) {
        if (null === this.episode) return;
        const {
          startedAtMs: dw,
          minFps: xw,
          sum: sw,
          count: Kw
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: dw,
          durationMs: ww - dw,
          minFps: ow(xw),
          avgFps: ow(sw / Kw)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: Kw(this.minWindowAvg),
          fps_avg_bucket: Kw(this.sampleSum / this.sampleCount)
        }
      }
    }

    function Kw(ww) {
      return ww < 15 ? "<15" : ww < 30 ? "15-30" : ww < 50 ? "30-50" : "50+"
    }

    function ow(ww) {
      return Math.round(10 * ww) / 10
    }
  },
  43323: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw
    });
    var sw = xw(1733);

    function Kw(ww) {
      if ("error" === ww.type) {
        const {
          error: dw,
          filename: xw
        } = ww;
        return dw instanceof Error && (xw.startsWith(window.location.origin) || xw.startsWith("wasm://"))
      }
      const dw = ww.reason;
      if (dw instanceof Error) {
        var xw;
        const ww = `${dw.name}: ${dw.message}`;
        return !(0, sw.l)(null !== (xw = dw.stack) && void 0 !== xw ? xw : "") && !(0, sw.j)(ww) && !(0, sw.k)(ww)
      }
      return "string" === typeof dw && !(0, sw.j)(dw)
    }
  },
  43332: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => iw
    });
    var sw = xw(14),
      Kw = xw(2849),
      ow = xw(42768),
      vw = xw(17),
      Ow = xw(2303),
      Ww = xw(43338),
      Sw = xw(42846),
      Cw = xw(13507),
      Hw = xw(2428),
      bw = xw(4786),
      mw = xw(43340),
      Dw = xw(2805),
      Yw = xw(30),
      tw = xw(43257),
      Mw = xw(10271),
      nw = xw(6292),
      Vw = xw(55);
    const Iw = [...Object.values(Vw.g).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      Nw = {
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
    const Pw = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class yw {
      constructor(ww) {
        this.source = ww, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(Mw.c.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, ww.onBindingsChanged((() => {
          this.keyTable = null
        })), ww.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(ww) {
        return fw(this.keyListeners, ww)
      }
      onUnboundKey(ww) {
        return this.onKey(((dw, xw, sw, Kw, ow, vw) => {
          xw && Kw && !sw && ww(dw, vw)
        }))
      }
      onActions(ww) {
        return fw(this.actionsListeners, ww)
      }
      onPointerLock(ww) {
        return fw(this.pointerLockListeners, ww)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const ww = this.source.now();
        for (const [dw, xw] of this.pointersDown) {
          if (ww - xw < nw.k) return !0;
          this.pointersDown.delete(dw)
        }
        return !1
      }
      listen(ww, dw) {
        this.doc = dw, this.typingTarget = dw.activeElement, this.typing = this.source.isTyping(dw.activeElement), this.pointerLocked = null !== dw.pointerLockElement;
        const xw = {
          capture: !0,
          passive: !0
        };
        ww.addEventListener("keydown", (ww => {
          this.updateTyping(Ew(ww)), ww.isComposing || this.typing || this.keyDown(ww.code, ww.altKey || ww.ctrlKey || ww.metaKey)
        }), xw), ww.addEventListener("keyup", (ww => {
          this.typing || ("MetaLeft" === ww.code || "MetaRight" === ww.code ? this.releaseAll() : this.keyUp((0, Mw.f)(ww.code)))
        }), xw);
        const sw = ww => {
          if ("pointerdown" === ww.type ? this.pointersDown.set(ww.pointerId, this.source.now()) : "pointerup" === ww.type && this.pointersDown.delete(ww.pointerId), "mouse" === ww.pointerType && ww.isTrusted) {
            const dw = ("pointerdown" === ww.type || 0 !== this.gameButtons) && this.source.isOnGame(Ew(ww));
            this.setMouseButtons(ww.buttons, ww.altKey || ww.ctrlKey || ww.metaKey, dw)
          }
        };
        ww.addEventListener("pointerdown", sw, xw), ww.addEventListener("pointermove", sw, xw), ww.addEventListener("pointerup", sw, xw), ww.addEventListener("pointercancel", (ww => {
          this.pointersDown.delete(ww.pointerId)
        }), xw), ww.addEventListener("focusin", (ww => {
          this.updateTyping(Ew(ww))
        }), xw), ww.addEventListener("focusout", (ww => {
          this.updateTyping(ww.relatedTarget)
        }), xw), ww.addEventListener("blur", (dw => {
          dw.target === ww && this.releaseAll()
        }), xw), dw.addEventListener("visibilitychange", (() => {
          dw.hidden && this.releaseAll()
        })), dw.addEventListener("pointerlockchange", (() => {
          const ww = null !== dw.pointerLockElement;
          if (ww !== this.pointerLocked) {
            this.pointerLocked = ww;
            const dw = this.source.now();
            for (const xw of this.pointerLockListeners) xw(ww, dw)
          }
        }))
      }
      keyDown(ww, dw) {
        const xw = (0, Mw.f)(ww);
        if (0 === this.held[xw]) {
          const ww = this.source.now();
          this.press(xw, dw, ww) && this.updateActionBits(ww)
        }
      }
      keyUp(ww) {
        const dw = this.source.now();
        this.release(ww, dw) && this.updateActionBits(dw)
      }
      setMouseButtons(ww, dw, xw) {
        const sw = ww ^ this.mouseButtons;
        if (0 === sw) return;
        const Kw = sw & ww;
        this.gameButtons = this.gameButtons & ~Kw & ww | (xw ? Kw : 0), this.mouseButtons = ww, this.mouseShortcut = dw;
        for (const [ow, vw] of Pw) 0 !== (sw & ow) && (0 === (ww & ow) ? this.keyUp((0, Mw.f)(vw)) : !this.typing && this.source.isInPlay() && this.keyDown(vw, dw))
      }
      reconcile() {
        const ww = this.playStateChangedAtMs,
          dw = this.typingTarget;
        if (this.updateTyping(function(ww) {
            return !1 === (null === ww || void 0 === ww ? void 0 : ww.isConnected)
          }(dw) && null !== this.doc ? this.doc.activeElement : dw), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const xw = Math.max(ww, this.lastRecordMs);
        for (let sw = 0; sw < this.held.length; sw++) {
          const ww = this.held[sw] - 1;
          ww >= 0 && 0 === (2 & ww) && (this.held[sw] = 1 + (8 | ww))
        }
        for (const [sw, Kw] of Pw) {
          const ww = (0, Mw.f)(Kw);
          0 !== (this.gameButtons & sw) && 0 === this.held[ww] && this.press(ww, this.mouseShortcut, xw)
        }
        this.updateActionBits(xw)
      }
      releaseAll() {
        this.pointersDown.clear();
        const ww = this.source.now();
        let dw = !1;
        for (let xw = 0; this.heldCount > 0 && xw < this.held.length; xw++) dw = this.release(xw, ww) || dw;
        this.mouseButtons = 0, this.gameButtons = 0, dw && this.updateActionBits(ww)
      }
      press(ww, dw, xw) {
        const sw = this.source.isInPlay(),
          Kw = sw ? this.getKeyTable() : null,
          ow = null === Kw || dw || 1 === Kw.bound[ww],
          vw = null !== Kw && 0 !== Kw.actionBits[ww];
        return this.held[ww] = 1 + (ow ? 1 : 0) + (sw ? 2 : 0) + (vw ? 4 : 0), this.heldCount++, this.emit(ww, !0, ow, sw, vw, xw), vw
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(ww, dw) {
        const xw = this.held[ww];
        return 0 !== xw && (this.held[ww] = 0, this.heldCount--, this.emit(ww, !1, 0 !== (xw - 1 & 1), 0 !== (xw - 1 & 2), 0 !== (xw - 1 & 4), dw), 0 !== (xw - 1 & 10))
      }
      updateActionBits(ww) {
        let dw = 0;
        if (this.heldCount > 0) {
          const ww = this.getKeyTable().actionBits;
          for (let xw = 0; xw < this.held.length; xw++) {
            const sw = this.held[xw];
            0 !== sw && 0 !== (sw - 1 & 10) && (dw |= ww[xw])
          }
        }
        if (dw !== this.actionBits) {
          this.actionBits = dw, this.lastRecordMs = Math.max(this.lastRecordMs, ww);
          for (const xw of this.actionsListeners) xw(dw, ww)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(ww, dw) {
          const xw = new Uint8Array(Mw.c.length),
            sw = new Uint16Array(Mw.c.length);
          xw[0] = 1;
          for (const Kw of Iw) xw[(0, Mw.f)(Kw)] = 1;
          for (const [Kw, ow] of Object.entries(ww)) {
            if (dw.has(Kw)) continue;
            const ww = Nw[Kw],
              vw = void 0 === ww ? 0 : (0, Mw.m)(ww);
            for (const dw of ow) {
              const ww = (0, Mw.f)(dw);
              xw[ww] = 1, 0 !== ww && (sw[ww] |= vw)
            }
          }
          return {
            bound: xw,
            actionBits: sw
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(ww) {
        this.typingTarget = ww, this.setTyping(this.source.isTyping(ww))
      }
      setTyping(ww) {
        ww && !this.typing ? (this.typing = !0, this.releaseAll()) : !ww && this.typing && this.playStateChanged(), this.typing = ww
      }
      emit(ww, dw, xw, sw, Kw, ow) {
        const vw = Mw.c[ww];
        this.lastRecordMs = Math.max(this.lastRecordMs, ow);
        for (const Ow of this.keyListeners) Ow(vw, dw, xw, sw, Kw, ow)
      }
    }

    function Ew(ww) {
      var dw;
      return null !== (dw = ww.composedPath()[0]) && void 0 !== dw ? dw : ww.target
    }

    function fw(ww, dw) {
      return ww.push(dw), () => {
        const xw = ww.indexOf(dw); - 1 !== xw && ww.splice(xw, 1)
      }
    }
    const Jw = "replayInput",
      pw = new Set([...Dw.D, ...Dw.i].filter((ww => "replayViewerOpen" !== ww && "toggleFreeCam" !== ww)));
    let Tw = null;

    function Uw() {
      var ww;
      return (null !== (ww = Kw.c.get("customButtons")) && void 0 !== ww ? ww : []).filter(Cw.f).map((ww => ww.keycode))
    }

    function iw() {
      return null === Tw && "0" !== String(Yw.k.getItem(Jw)) && (Tw = new yw({
        isInPlay: () => "inGame" === sw.c.get("gameState") && !(0, Ow.q)() && !(0, ow.e)() && !(0, mw.c)(),
        isTyping: Sw.h,
        getBindings: () => ({
          ...Dw.v,
          customButtons: Uw(),
          pageKeys: (0, Ww.f)()
        }),
        ignoredActions: pw,
        onBindingsChanged: ww => {
          vw.m.subscribe("customBindingsChanged", ww), Kw.c.subscribe("customButtons", ww), Kw.c.subscribeReset(ww), (0, Ww.i)(ww)
        },
        onPlayStateChanged: ww => {
          (0, Sw.o)(ww), (0, ow.k)(ww), (0, Ow.A)(ww), vw.m.subscribe("appManagerUpdated|gameState", ww)
        },
        isOnGame: ww => ww instanceof Element && (0, Hw.p)(ww) && !(0, bw.m)(ww),
        now: tw.c
      }), Tw.listen(window, document)), Tw
    }
  },
  43338: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      f: () => Ow,
      i: () => Ww
    });
    const sw = new Map,
      Kw = [];

    function ow() {
      for (const ww of Kw) ww()
    }

    function vw(ww) {
      var dw;
      return sw.set(ww, (null !== (dw = sw.get(ww)) && void 0 !== dw ? dw : 0) + 1), ow(), () => {
        const dw = sw.get(ww) - 1;
        0 === dw ? sw.delete(ww) : sw.set(ww, dw), ow()
      }
    }

    function Ow() {
      return [...sw.keys()]
    }

    function Ww(ww) {
      Kw.push(ww)
    }
  },
  43340: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Yw,
      d: () => tw,
      h: () => Mw,
      k: () => Cw,
      l: () => Dw,
      p: () => bw,
      t: () => Sw,
      x: () => mw,
      y: () => Hw
    });
    var sw = xw(42094);
    const Kw = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let ow = null,
      vw = null,
      Ow = null,
      Ww = Kw;

    function Sw(ww) {
      ow = ww
    }

    function Cw() {
      return ow
    }

    function Hw(ww) {
      vw = ww, Ww = null === ww ? Kw : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kw
    }

    function bw() {
      return vw
    }

    function mw(ww) {
      Ow = ww
    }

    function Dw() {
      return Ow
    }

    function Yw() {
      var ww, dw;
      return !0 === (null === (ww = vw) || void 0 === ww || null === (dw = ww.currentViewer) || void 0 === dw ? void 0 : dw.inPlayback)
    }

    function tw(ww, dw, xw) {
      let Kw = "off";
      return !0 === (null === ww || void 0 === ww ? void 0 : ww.recording) ? Kw = "rec" : dw ? Kw = "busy" : !0 === (null === ww || void 0 === ww ? void 0 : ww.clipping) && (Kw = "clip"), "off" === Kw && 0 === xw ? null : {
        recState: Kw,
        recorderMiB: Math.round(xw / sw.e)
      }
    }

    function Mw() {
      var ww, dw;
      return tw(null !== (ww = null === (dw = vw) || void 0 === dw ? void 0 : dw.recorder.current) && void 0 !== ww ? ww : null, Ww.busy(), Ww.memoryBytes())
    }
  },
  42094: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw,
      e: () => Kw,
      g: () => ow
    });
    const sw = 1024,
      Kw = 1024 * sw;

    function ow(ww) {
      return (ww / Kw).toFixed(1)
    }
  },
  10262: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => sw,
      e: () => ow,
      f: () => Kw,
      j: () => vw,
      k: () => Ww,
      n: () => Ow
    });
    const sw = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      Kw = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      ow = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      vw = 3;

    function Ow(ww) {
      return void 0 === ww ? -1 : Kw.indexOf(ww)
    }

    function Ww(ww, dw) {
      return Ow(dw) > Ow(ww) ? dw : ww
    }
  },
  10271: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw,
      f: () => ow,
      i: () => Ow,
      m: () => Sw
    });
    const sw = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ww => `Key${ww}`)), ...Array.from({
        length: 10
      }, ((ww, dw) => `Digit${dw}`)), ...Array.from({
        length: 12
      }, ((ww, dw) => `F${dw+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((ww, dw) => `Numpad${dw}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      Kw = new Map(sw.map(((ww, dw) => [ww, dw])));

    function ow(ww) {
      var dw;
      return null !== (dw = Kw.get(ww)) && void 0 !== dw ? dw : 0
    }
    const vw = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function Ow(ww) {
      return /^Key[A-Z]$/.test(ww) ? "letter" : /^(Digit|Numpad)\d$/.test(ww) ? "digit" : vw.has(ww) ? "symbol" : null
    }
    const Ww = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function Sw(ww) {
      return 1 << Ww.indexOf(ww)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);