export const id = 174;
export const ids = [174];
export const modules = {
  43124: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Pm,
      f: () => Rm,
      h: () => Fm,
      j: () => Bm,
      l: () => hm,
      p: () => km,
      r: () => Dm,
      v: () => am
    });
    var dm = Um(7555);
    let xm = !1;
    const Am = new Set;

    function Dm(mm) {
      if (mm !== xm) {
        xm = mm;
        for (const mm of Am) mm()
      }
    }

    function Bm(mm) {
      return Am.add(mm), () => {
        Am.delete(mm)
      }
    }

    function Pm() {
      return xm
    }
    const Lm = new Set;

    function Fm() {
      for (const mm of Lm) mm()
    }

    function hm(mm) {
      return Lm.add(mm), () => {
        Lm.delete(mm)
      }
    }
    let bm = null;

    function am(mm) {
      bm = mm
    }

    function km() {
      null !== bm ? bm() : console.warn("Chat button tapped with no chat box mounted")
    }

    function Rm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return xm || (0, dm.i)(mm)
    }
  },
  13613: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      h: () => Am
    });
    var dm = Um(2678);
    const xm = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Am = mm => "string" === typeof mm.icon && "" !== mm.icon && "string" === typeof mm.keycode && xm.test(mm.keycode),
      Dm = mm => "Space" === mm ? "_" : dm.e[mm]
  },
  43050: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      f: () => Dm,
      g: () => Bm
    });
    let dm = !1;
    const xm = [];

    function Am() {
      return dm
    }

    function Dm(mm) {
      if (dm === mm) return !1;
      dm = mm;
      for (const Hm of xm) Hm();
      return !0
    }

    function Bm(mm) {
      xm.push(mm)
    }
  },
  43638: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    class dm {
      constructor(mm) {
        this.events = mm, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(mm, Hm) {
        if (null === mm) return this.recent.length = 0, void this.endEpisode(Hm);
        if (this.sampleSum += mm, this.sampleCount++, this.recent.push(mm), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, mm), this.episode.sum += mm, this.episode.count++), this.recent.length < 5) return;
        const Um = function(mm) {
          let Hm = 0;
          for (const Um of mm) Hm += Um;
          return Hm / mm.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? Um : Math.min(this.minWindowAvg, Um), null === this.episode && Um < 20 ? (this.episode = {
          startedAtMs: Hm - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * Um,
          count: 5
        }, this.events.onEpisodeStarted(Um)) : null !== this.episode && Um >= 25 && this.endEpisode(Hm)
      }
      endEpisode(mm) {
        if (null === this.episode) return;
        const {
          startedAtMs: Hm,
          minFps: Um,
          sum: dm,
          count: xm
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: Hm,
          durationMs: mm - Hm,
          minFps: Am(Um),
          avgFps: Am(dm / xm)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: xm(this.minWindowAvg),
          fps_avg_bucket: xm(this.sampleSum / this.sampleCount)
        }
      }
    }

    function xm(mm) {
      return mm < 15 ? "<15" : mm < 30 ? "15-30" : mm < 50 ? "30-50" : "50+"
    }

    function Am(mm) {
      return Math.round(10 * mm) / 10
    }
  },
  43617: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm
    });
    var dm = Um(1635);

    function xm(mm) {
      if ("error" === mm.type) {
        const {
          error: Hm,
          filename: Um
        } = mm;
        return Hm instanceof Error && (Um.startsWith(window.location.origin) || Um.startsWith("wasm://"))
      }
      const Hm = mm.reason;
      if (Hm instanceof Error) {
        var Um;
        const mm = `${Hm.name}: ${Hm.message}`;
        return !(0, dm.s)(null !== (Um = Hm.stack) && void 0 !== Um ? Um : "") && !(0, dm.l)(mm) && !(0, dm.o)(mm)
      }
      return "string" === typeof Hm && !(0, dm.l)(Hm)
    }
  },
  43619: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Cm
    });
    var dm = Um(14),
      xm = Um(2727),
      Am = Um(43050),
      Dm = Um(17),
      Bm = Um(2179),
      Pm = Um(43625),
      Lm = Um(43124),
      Fm = Um(13613),
      hm = Um(2297),
      bm = Um(4756),
      am = Um(43633),
      km = Um(2672),
      Rm = Um(25),
      lm = Um(43554),
      Im = Um(10353),
      Nm = Um(6290),
      sm = Um(36);
    const pm = [...Object.values(sm.f).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      Mm = {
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
    const Km = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class Qm {
      constructor(mm) {
        this.source = mm, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(Im.c.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, mm.onBindingsChanged((() => {
          this.keyTable = null
        })), mm.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(mm) {
        return cm(this.keyListeners, mm)
      }
      onUnboundKey(mm) {
        return this.onKey(((Hm, Um, dm, xm, Am, Dm) => {
          Um && xm && !dm && mm(Hm, Dm)
        }))
      }
      onActions(mm) {
        return cm(this.actionsListeners, mm)
      }
      onPointerLock(mm) {
        return cm(this.pointerLockListeners, mm)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const mm = this.source.now();
        for (const [Hm, Um] of this.pointersDown) {
          if (mm - Um < Nm.l) return !0;
          this.pointersDown.delete(Hm)
        }
        return !1
      }
      listen(mm, Hm) {
        this.doc = Hm, this.typingTarget = Hm.activeElement, this.typing = this.source.isTyping(Hm.activeElement), this.pointerLocked = null !== Hm.pointerLockElement;
        const Um = {
          capture: !0,
          passive: !0
        };
        mm.addEventListener("keydown", (mm => {
          this.updateTyping(qm(mm)), mm.isComposing || this.typing || this.keyDown(mm.code, mm.altKey || mm.ctrlKey || mm.metaKey)
        }), Um), mm.addEventListener("keyup", (mm => {
          this.typing || ("MetaLeft" === mm.code || "MetaRight" === mm.code ? this.releaseAll() : this.keyUp((0, Im.d)(mm.code)))
        }), Um);
        const dm = mm => {
          if ("pointerdown" === mm.type ? this.pointersDown.set(mm.pointerId, this.source.now()) : "pointerup" === mm.type && this.pointersDown.delete(mm.pointerId), "mouse" === mm.pointerType && mm.isTrusted) {
            const Hm = ("pointerdown" === mm.type || 0 !== this.gameButtons) && this.source.isOnGame(qm(mm));
            this.setMouseButtons(mm.buttons, mm.altKey || mm.ctrlKey || mm.metaKey, Hm)
          }
        };
        mm.addEventListener("pointerdown", dm, Um), mm.addEventListener("pointermove", dm, Um), mm.addEventListener("pointerup", dm, Um), mm.addEventListener("pointercancel", (mm => {
          this.pointersDown.delete(mm.pointerId)
        }), Um), mm.addEventListener("focusin", (mm => {
          this.updateTyping(qm(mm))
        }), Um), mm.addEventListener("focusout", (mm => {
          this.updateTyping(mm.relatedTarget)
        }), Um), mm.addEventListener("blur", (Hm => {
          Hm.target === mm && this.releaseAll()
        }), Um), Hm.addEventListener("visibilitychange", (() => {
          Hm.hidden && this.releaseAll()
        })), Hm.addEventListener("pointerlockchange", (() => {
          const mm = null !== Hm.pointerLockElement;
          if (mm !== this.pointerLocked) {
            this.pointerLocked = mm;
            const Hm = this.source.now();
            for (const Um of this.pointerLockListeners) Um(mm, Hm)
          }
        }))
      }
      keyDown(mm, Hm) {
        const Um = (0, Im.d)(mm);
        if (0 === this.held[Um]) {
          const mm = this.source.now();
          this.press(Um, Hm, mm) && this.updateActionBits(mm)
        }
      }
      keyUp(mm) {
        const Hm = this.source.now();
        this.release(mm, Hm) && this.updateActionBits(Hm)
      }
      setMouseButtons(mm, Hm, Um) {
        const dm = mm ^ this.mouseButtons;
        if (0 === dm) return;
        const xm = dm & mm;
        this.gameButtons = this.gameButtons & ~xm & mm | (Um ? xm : 0), this.mouseButtons = mm, this.mouseShortcut = Hm;
        for (const [Am, Dm] of Km) 0 !== (dm & Am) && (0 === (mm & Am) ? this.keyUp((0, Im.d)(Dm)) : !this.typing && this.source.isInPlay() && this.keyDown(Dm, Hm))
      }
      reconcile() {
        const mm = this.playStateChangedAtMs,
          Hm = this.typingTarget;
        if (this.updateTyping(function(mm) {
            return !1 === (null === mm || void 0 === mm ? void 0 : mm.isConnected)
          }(Hm) && null !== this.doc ? this.doc.activeElement : Hm), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const Um = Math.max(mm, this.lastRecordMs);
        for (let dm = 0; dm < this.held.length; dm++) {
          const mm = this.held[dm] - 1;
          mm >= 0 && 0 === (2 & mm) && (this.held[dm] = 1 + (8 | mm))
        }
        for (const [dm, xm] of Km) {
          const mm = (0, Im.d)(xm);
          0 !== (this.gameButtons & dm) && 0 === this.held[mm] && this.press(mm, this.mouseShortcut, Um)
        }
        this.updateActionBits(Um)
      }
      releaseAll() {
        this.pointersDown.clear();
        const mm = this.source.now();
        let Hm = !1;
        for (let Um = 0; this.heldCount > 0 && Um < this.held.length; Um++) Hm = this.release(Um, mm) || Hm;
        this.mouseButtons = 0, this.gameButtons = 0, Hm && this.updateActionBits(mm)
      }
      press(mm, Hm, Um) {
        const dm = this.source.isInPlay(),
          xm = dm ? this.getKeyTable() : null,
          Am = null === xm || Hm || 1 === xm.bound[mm],
          Dm = null !== xm && 0 !== xm.actionBits[mm];
        return this.held[mm] = 1 + (Am ? 1 : 0) + (dm ? 2 : 0) + (Dm ? 4 : 0), this.heldCount++, this.emit(mm, !0, Am, dm, Dm, Um), Dm
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(mm, Hm) {
        const Um = this.held[mm];
        return 0 !== Um && (this.held[mm] = 0, this.heldCount--, this.emit(mm, !1, 0 !== (Um - 1 & 1), 0 !== (Um - 1 & 2), 0 !== (Um - 1 & 4), Hm), 0 !== (Um - 1 & 10))
      }
      updateActionBits(mm) {
        let Hm = 0;
        if (this.heldCount > 0) {
          const mm = this.getKeyTable().actionBits;
          for (let Um = 0; Um < this.held.length; Um++) {
            const dm = this.held[Um];
            0 !== dm && 0 !== (dm - 1 & 10) && (Hm |= mm[Um])
          }
        }
        if (Hm !== this.actionBits) {
          this.actionBits = Hm, this.lastRecordMs = Math.max(this.lastRecordMs, mm);
          for (const Um of this.actionsListeners) Um(Hm, mm)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(mm, Hm) {
          const Um = new Uint8Array(Im.c.length),
            dm = new Uint16Array(Im.c.length);
          Um[0] = 1;
          for (const xm of pm) Um[(0, Im.d)(xm)] = 1;
          for (const [xm, Am] of Object.entries(mm)) {
            if (Hm.has(xm)) continue;
            const mm = Mm[xm],
              Dm = void 0 === mm ? 0 : (0, Im.g)(mm);
            for (const Hm of Am) {
              const mm = (0, Im.d)(Hm);
              Um[mm] = 1, 0 !== mm && (dm[mm] |= Dm)
            }
          }
          return {
            bound: Um,
            actionBits: dm
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(mm) {
        this.typingTarget = mm, this.setTyping(this.source.isTyping(mm))
      }
      setTyping(mm) {
        mm && !this.typing ? (this.typing = !0, this.releaseAll()) : !mm && this.typing && this.playStateChanged(), this.typing = mm
      }
      emit(mm, Hm, Um, dm, xm, Am) {
        const Dm = Im.c[mm];
        this.lastRecordMs = Math.max(this.lastRecordMs, Am);
        for (const Bm of this.keyListeners) Bm(Dm, Hm, Um, dm, xm, Am)
      }
    }

    function qm(mm) {
      var Hm;
      return null !== (Hm = mm.composedPath()[0]) && void 0 !== Hm ? Hm : mm.target
    }

    function cm(mm, Hm) {
      return mm.push(Hm), () => {
        const Um = mm.indexOf(Hm); - 1 !== Um && mm.splice(Um, 1)
      }
    }
    const Xm = "replayInput",
      tm = new Set([...km.J, ...km.j].filter((mm => "replayViewerOpen" !== mm && "toggleFreeCam" !== mm)));
    let jm = null;

    function Zm() {
      var mm;
      return (null !== (mm = xm.c.get("customButtons")) && void 0 !== mm ? mm : []).filter(Fm.h).map((mm => mm.keycode))
    }

    function Cm() {
      return null === jm && "0" !== String(Rm.f.getItem(Xm)) && (jm = new Qm({
        isInPlay: () => "inGame" === dm.d.get("gameState") && !(0, Bm.o)() && !(0, Am.c)() && !(0, am.e)(),
        isTyping: Lm.f,
        getBindings: () => ({
          ...km.A,
          customButtons: Zm(),
          pageKeys: (0, Pm.f)()
        }),
        ignoredActions: tm,
        onBindingsChanged: mm => {
          Dm.l.subscribe("customBindingsChanged", mm), xm.c.subscribe("customButtons", mm), xm.c.subscribeReset(mm), (0, Pm.h)(mm)
        },
        onPlayStateChanged: mm => {
          (0, Lm.j)(mm), (0, Am.g)(mm), (0, Bm.C)(mm), Dm.l.subscribe("appManagerUpdated|gameState", mm)
        },
        isOnGame: mm => mm instanceof Element && (0, hm.q)(mm) && !(0, bm.k)(mm),
        now: lm.c
      }), jm.listen(window, document)), jm
    }
  },
  43625: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      f: () => Bm,
      h: () => Pm
    });
    const dm = new Map,
      xm = [];

    function Am() {
      for (const mm of xm) mm()
    }

    function Dm(mm) {
      var Hm;
      return dm.set(mm, (null !== (Hm = dm.get(mm)) && void 0 !== Hm ? Hm : 0) + 1), Am(), () => {
        const Hm = dm.get(mm) - 1;
        0 === Hm ? dm.delete(mm) : dm.set(mm, Hm), Am()
      }
    }

    function Bm() {
      return [...dm.keys()]
    }

    function Pm(mm) {
      xm.push(mm)
    }
  },
  43633: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Rm,
      g: () => lm,
      i: () => Im,
      j: () => Fm,
      m: () => km,
      p: () => bm,
      r: () => Lm,
      s: () => am,
      t: () => hm
    });
    var dm = Um(42335);
    const xm = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let Am = null,
      Dm = null,
      Bm = null,
      Pm = xm;

    function Lm(mm) {
      Am = mm
    }

    function Fm() {
      return Am
    }

    function hm(mm) {
      Dm = mm, Pm = null === mm ? xm : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xm
    }

    function bm() {
      return Dm
    }

    function am(mm) {
      Bm = mm
    }

    function km() {
      return Bm
    }

    function Rm() {
      var mm, Hm;
      return !0 === (null === (mm = Dm) || void 0 === mm || null === (Hm = mm.currentViewer) || void 0 === Hm ? void 0 : Hm.inPlayback)
    }

    function lm(mm, Hm, Um) {
      let xm = "off";
      return !0 === (null === mm || void 0 === mm ? void 0 : mm.recording) ? xm = "rec" : Hm ? xm = "busy" : !0 === (null === mm || void 0 === mm ? void 0 : mm.clipping) && (xm = "clip"), "off" === xm && 0 === Um ? null : {
        recState: xm,
        recorderMiB: Math.round(Um / dm.e)
      }
    }

    function Im() {
      var mm, Hm;
      return lm(null !== (mm = null === (Hm = Dm) || void 0 === Hm ? void 0 : Hm.recorder.current) && void 0 !== mm ? mm : null, Pm.busy(), Pm.memoryBytes())
    }
  },
  42335: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm,
      e: () => xm,
      h: () => Am
    });
    const dm = 1024,
      xm = 1024 * dm;

    function Am(mm) {
      return (mm / xm).toFixed(1)
    }
  },
  10343: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => dm,
      e: () => Am,
      g: () => xm,
      j: () => Dm,
      n: () => Pm,
      p: () => Bm
    });
    const dm = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      xm = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      Am = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      Dm = 3;

    function Bm(mm) {
      return void 0 === mm ? -1 : xm.indexOf(mm)
    }

    function Pm(mm, Hm) {
      return Bm(Hm) > Bm(mm) ? Hm : mm
    }
  },
  10353: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => dm,
      d: () => Am,
      e: () => Bm,
      g: () => Lm
    });
    const dm = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((mm => `Key${mm}`)), ...Array.from({
        length: 10
      }, ((mm, Hm) => `Digit${Hm}`)), ...Array.from({
        length: 12
      }, ((mm, Hm) => `F${Hm+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((mm, Hm) => `Numpad${Hm}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      xm = new Map(dm.map(((mm, Hm) => [mm, Hm])));

    function Am(mm) {
      var Hm;
      return null !== (Hm = xm.get(mm)) && void 0 !== Hm ? Hm : 0
    }
    const Dm = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function Bm(mm) {
      return /^Key[A-Z]$/.test(mm) ? "letter" : /^(Digit|Numpad)\d$/.test(mm) ? "digit" : Dm.has(mm) ? "symbol" : null
    }
    const Pm = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function Lm(mm) {
      return 1 << Pm.indexOf(mm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);