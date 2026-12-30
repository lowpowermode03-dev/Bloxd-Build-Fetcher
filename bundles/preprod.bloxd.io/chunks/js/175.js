export const id = 175;
export const ids = [175];
export const modules = {
  42728: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Ym,
      d: () => Vm,
      g: () => Km,
      i: () => gm,
      m: () => ym,
      n: () => bm,
      p: () => nm,
      t: () => Fm
    });
    var am = Qm(1557);
    let Xm = !1;
    const Om = new Set;

    function nm(mm) {
      if (mm !== Xm) {
        Xm = mm;
        for (const mm of Om) mm()
      }
    }

    function gm(mm) {
      return Om.add(mm), () => {
        Om.delete(mm)
      }
    }

    function Ym() {
      return Xm
    }
    const cm = new Set;

    function Km() {
      for (const mm of cm) mm()
    }

    function ym(mm) {
      return cm.add(mm), () => {
        cm.delete(mm)
      }
    }
    let em = null;

    function Fm(mm) {
      em = mm
    }

    function bm() {
      null !== em ? em() : console.warn("Chat button tapped with no chat box mounted")
    }

    function Vm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Xm || (0, am.g)(mm)
    }
  },
  13519: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      f: () => Om
    });
    var am = Qm(2670);
    const Xm = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Om = mm => "string" === typeof mm.icon && "" !== mm.icon && "string" === typeof mm.keycode && Xm.test(mm.keycode),
      nm = mm => "Space" === mm ? "_" : am.l[mm]
  },
  42624: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      d: () => nm,
      h: () => gm
    });
    let am = !1;
    const Xm = [];

    function Om() {
      return am
    }

    function nm(mm) {
      if (am === mm) return !1;
      am = mm;
      for (const xm of Xm) xm();
      return !0
    }

    function gm(mm) {
      Xm.push(mm)
    }
  },
  43283: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am
    });
    class am {
      constructor(mm) {
        this.events = mm, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(mm, xm) {
        if (null === mm) return this.recent.length = 0, void this.endEpisode(xm);
        if (this.sampleSum += mm, this.sampleCount++, this.recent.push(mm), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, mm), this.episode.sum += mm, this.episode.count++), this.recent.length < 5) return;
        const Qm = function(mm) {
          let xm = 0;
          for (const Qm of mm) xm += Qm;
          return xm / mm.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? Qm : Math.min(this.minWindowAvg, Qm), null === this.episode && Qm < 20 ? (this.episode = {
          startedAtMs: xm - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * Qm,
          count: 5
        }, this.events.onEpisodeStarted(Qm)) : null !== this.episode && Qm >= 25 && this.endEpisode(xm)
      }
      endEpisode(mm) {
        if (null === this.episode) return;
        const {
          startedAtMs: xm,
          minFps: Qm,
          sum: am,
          count: Xm
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: xm,
          durationMs: mm - xm,
          minFps: Om(Qm),
          avgFps: Om(am / Xm)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: Xm(this.minWindowAvg),
          fps_avg_bucket: Xm(this.sampleSum / this.sampleCount)
        }
      }
    }

    function Xm(mm) {
      return mm < 15 ? "<15" : mm < 30 ? "15-30" : mm < 50 ? "30-50" : "50+"
    }

    function Om(mm) {
      return Math.round(10 * mm) / 10
    }
  },
  43254: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm
    });
    var am = Qm(1629);

    function Xm(mm) {
      if ("error" === mm.type) {
        const {
          error: xm,
          filename: Qm
        } = mm;
        return xm instanceof Error && (Qm.startsWith(window.location.origin) || Qm.startsWith("wasm://"))
      }
      const xm = mm.reason;
      if (xm instanceof Error) {
        var Qm;
        const mm = `${xm.name}: ${xm.message}`;
        return !(0, am.m)(null !== (Qm = xm.stack) && void 0 !== Qm ? Qm : "") && !(0, am.g)(mm) && !(0, am.j)(mm)
      }
      return "string" === typeof xm && !(0, am.g)(xm)
    }
  },
  43262: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Gm
    });
    var am = Qm(16),
      Xm = Qm(2724),
      Om = Qm(42624),
      nm = Qm(23),
      gm = Qm(2162),
      Ym = Qm(43266),
      cm = Qm(42728),
      Km = Qm(13519),
      ym = Qm(2282),
      em = Qm(4826),
      Fm = Qm(43273),
      bm = Qm(2662),
      Vm = Qm(32),
      Dm = Qm(43207),
      um = Qm(10308),
      Pm = Qm(6388),
      tm = Qm(43);
    const Jm = [...Object.values(tm.g).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      Am = {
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
    const Zm = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class km {
      constructor(mm) {
        this.source = mm, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(um.d.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, mm.onBindingsChanged((() => {
          this.keyTable = null
        })), mm.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(mm) {
        return Sm(this.keyListeners, mm)
      }
      onUnboundKey(mm) {
        return this.onKey(((xm, Qm, am, Xm, Om, nm) => {
          Qm && Xm && !am && mm(xm, nm)
        }))
      }
      onActions(mm) {
        return Sm(this.actionsListeners, mm)
      }
      onPointerLock(mm) {
        return Sm(this.pointerLockListeners, mm)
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
        for (const [xm, Qm] of this.pointersDown) {
          if (mm - Qm < Pm.l) return !0;
          this.pointersDown.delete(xm)
        }
        return !1
      }
      listen(mm, xm) {
        this.doc = xm, this.typingTarget = xm.activeElement, this.typing = this.source.isTyping(xm.activeElement), this.pointerLocked = null !== xm.pointerLockElement;
        const Qm = {
          capture: !0,
          passive: !0
        };
        mm.addEventListener("keydown", (mm => {
          this.updateTyping(om(mm)), mm.isComposing || this.typing || this.keyDown(mm.code, mm.altKey || mm.ctrlKey || mm.metaKey)
        }), Qm), mm.addEventListener("keyup", (mm => {
          this.typing || ("MetaLeft" === mm.code || "MetaRight" === mm.code ? this.releaseAll() : this.keyUp((0, um.e)(mm.code)))
        }), Qm);
        const am = mm => {
          if ("pointerdown" === mm.type ? this.pointersDown.set(mm.pointerId, this.source.now()) : "pointerup" === mm.type && this.pointersDown.delete(mm.pointerId), "mouse" === mm.pointerType && mm.isTrusted) {
            const xm = ("pointerdown" === mm.type || 0 !== this.gameButtons) && this.source.isOnGame(om(mm));
            this.setMouseButtons(mm.buttons, mm.altKey || mm.ctrlKey || mm.metaKey, xm)
          }
        };
        mm.addEventListener("pointerdown", am, Qm), mm.addEventListener("pointermove", am, Qm), mm.addEventListener("pointerup", am, Qm), mm.addEventListener("pointercancel", (mm => {
          this.pointersDown.delete(mm.pointerId)
        }), Qm), mm.addEventListener("focusin", (mm => {
          this.updateTyping(om(mm))
        }), Qm), mm.addEventListener("focusout", (mm => {
          this.updateTyping(mm.relatedTarget)
        }), Qm), mm.addEventListener("blur", (xm => {
          xm.target === mm && this.releaseAll()
        }), Qm), xm.addEventListener("visibilitychange", (() => {
          xm.hidden && this.releaseAll()
        })), xm.addEventListener("pointerlockchange", (() => {
          const mm = null !== xm.pointerLockElement;
          if (mm !== this.pointerLocked) {
            this.pointerLocked = mm;
            const xm = this.source.now();
            for (const Qm of this.pointerLockListeners) Qm(mm, xm)
          }
        }))
      }
      keyDown(mm, xm) {
        const Qm = (0, um.e)(mm);
        if (0 === this.held[Qm]) {
          const mm = this.source.now();
          this.press(Qm, xm, mm) && this.updateActionBits(mm)
        }
      }
      keyUp(mm) {
        const xm = this.source.now();
        this.release(mm, xm) && this.updateActionBits(xm)
      }
      setMouseButtons(mm, xm, Qm) {
        const am = mm ^ this.mouseButtons;
        if (0 === am) return;
        const Xm = am & mm;
        this.gameButtons = this.gameButtons & ~Xm & mm | (Qm ? Xm : 0), this.mouseButtons = mm, this.mouseShortcut = xm;
        for (const [Om, nm] of Zm) 0 !== (am & Om) && (0 === (mm & Om) ? this.keyUp((0, um.e)(nm)) : !this.typing && this.source.isInPlay() && this.keyDown(nm, xm))
      }
      reconcile() {
        const mm = this.playStateChangedAtMs,
          xm = this.typingTarget;
        if (this.updateTyping(function(mm) {
            return !1 === (null === mm || void 0 === mm ? void 0 : mm.isConnected)
          }(xm) && null !== this.doc ? this.doc.activeElement : xm), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const Qm = Math.max(mm, this.lastRecordMs);
        for (let am = 0; am < this.held.length; am++) {
          const mm = this.held[am] - 1;
          mm >= 0 && 0 === (2 & mm) && (this.held[am] = 1 + (8 | mm))
        }
        for (const [am, Xm] of Zm) {
          const mm = (0, um.e)(Xm);
          0 !== (this.gameButtons & am) && 0 === this.held[mm] && this.press(mm, this.mouseShortcut, Qm)
        }
        this.updateActionBits(Qm)
      }
      releaseAll() {
        this.pointersDown.clear();
        const mm = this.source.now();
        let xm = !1;
        for (let Qm = 0; this.heldCount > 0 && Qm < this.held.length; Qm++) xm = this.release(Qm, mm) || xm;
        this.mouseButtons = 0, this.gameButtons = 0, xm && this.updateActionBits(mm)
      }
      press(mm, xm, Qm) {
        const am = this.source.isInPlay(),
          Xm = am ? this.getKeyTable() : null,
          Om = null === Xm || xm || 1 === Xm.bound[mm],
          nm = null !== Xm && 0 !== Xm.actionBits[mm];
        return this.held[mm] = 1 + (Om ? 1 : 0) + (am ? 2 : 0) + (nm ? 4 : 0), this.heldCount++, this.emit(mm, !0, Om, am, nm, Qm), nm
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(mm, xm) {
        const Qm = this.held[mm];
        return 0 !== Qm && (this.held[mm] = 0, this.heldCount--, this.emit(mm, !1, 0 !== (Qm - 1 & 1), 0 !== (Qm - 1 & 2), 0 !== (Qm - 1 & 4), xm), 0 !== (Qm - 1 & 10))
      }
      updateActionBits(mm) {
        let xm = 0;
        if (this.heldCount > 0) {
          const mm = this.getKeyTable().actionBits;
          for (let Qm = 0; Qm < this.held.length; Qm++) {
            const am = this.held[Qm];
            0 !== am && 0 !== (am - 1 & 10) && (xm |= mm[Qm])
          }
        }
        if (xm !== this.actionBits) {
          this.actionBits = xm, this.lastRecordMs = Math.max(this.lastRecordMs, mm);
          for (const Qm of this.actionsListeners) Qm(xm, mm)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(mm, xm) {
          const Qm = new Uint8Array(um.d.length),
            am = new Uint16Array(um.d.length);
          Qm[0] = 1;
          for (const Xm of Jm) Qm[(0, um.e)(Xm)] = 1;
          for (const [Xm, Om] of Object.entries(mm)) {
            if (xm.has(Xm)) continue;
            const mm = Am[Xm],
              nm = void 0 === mm ? 0 : (0, um.g)(mm);
            for (const xm of Om) {
              const mm = (0, um.e)(xm);
              Qm[mm] = 1, 0 !== mm && (am[mm] |= nm)
            }
          }
          return {
            bound: Qm,
            actionBits: am
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(mm) {
        this.typingTarget = mm, this.setTyping(this.source.isTyping(mm))
      }
      setTyping(mm) {
        mm && !this.typing ? (this.typing = !0, this.releaseAll()) : !mm && this.typing && this.playStateChanged(), this.typing = mm
      }
      emit(mm, xm, Qm, am, Xm, Om) {
        const nm = um.d[mm];
        this.lastRecordMs = Math.max(this.lastRecordMs, Om);
        for (const gm of this.keyListeners) gm(nm, xm, Qm, am, Xm, Om)
      }
    }

    function om(mm) {
      var xm;
      return null !== (xm = mm.composedPath()[0]) && void 0 !== xm ? xm : mm.target
    }

    function Sm(mm, xm) {
      return mm.push(xm), () => {
        const Qm = mm.indexOf(xm); - 1 !== Qm && mm.splice(Qm, 1)
      }
    }
    const Tm = "replayInput",
      rm = new Set([...bm.D, ...bm.j].filter((mm => "replayViewerOpen" !== mm && "toggleFreeCam" !== mm)));
    let dm = null;

    function sm() {
      var mm;
      return (null !== (mm = Xm.d.get("customButtons")) && void 0 !== mm ? mm : []).filter(Km.f).map((mm => mm.keycode))
    }

    function Gm() {
      return null === dm && "0" !== String(Vm.f.getItem(Tm)) && (dm = new km({
        isInPlay: () => "inGame" === am.e.get("gameState") && !(0, gm.s)() && !(0, Om.b)() && !(0, Fm.e)(),
        isTyping: cm.d,
        getBindings: () => ({
          ...bm.t,
          customButtons: sm(),
          pageKeys: (0, Ym.e)()
        }),
        ignoredActions: rm,
        onBindingsChanged: mm => {
          nm.k.subscribe("customBindingsChanged", mm), Xm.d.subscribe("customButtons", mm), Xm.d.subscribeReset(mm), (0, Ym.f)(mm)
        },
        onPlayStateChanged: mm => {
          (0, cm.i)(mm), (0, Om.h)(mm), (0, gm.E)(mm), nm.k.subscribe("appManagerUpdated|gameState", mm)
        },
        isOnGame: mm => mm instanceof Element && (0, ym.q)(mm) && !(0, em.g)(mm),
        now: Dm.b
      }), dm.listen(window, document)), dm
    }
  },
  43266: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm,
      e: () => gm,
      f: () => Ym
    });
    const am = new Map,
      Xm = [];

    function Om() {
      for (const mm of Xm) mm()
    }

    function nm(mm) {
      var xm;
      return am.set(mm, (null !== (xm = am.get(mm)) && void 0 !== xm ? xm : 0) + 1), Om(), () => {
        const xm = am.get(mm) - 1;
        0 === xm ? am.delete(mm) : am.set(mm, xm), Om()
      }
    }

    function gm() {
      return [...am.keys()]
    }

    function Ym(mm) {
      Xm.push(mm)
    }
  },
  43273: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Vm,
      g: () => um,
      i: () => Pm,
      k: () => Km,
      l: () => bm,
      n: () => Dm,
      o: () => em,
      p: () => cm,
      r: () => Fm,
      s: () => ym
    });
    var am = Qm(41929);
    const Xm = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let Om = null,
      nm = null,
      gm = null,
      Ym = Xm;

    function cm(mm) {
      Om = mm
    }

    function Km() {
      return Om
    }

    function ym(mm) {
      nm = mm, Ym = null === mm ? Xm : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xm
    }

    function em() {
      return nm
    }

    function Fm(mm) {
      gm = mm
    }

    function bm() {
      return gm
    }

    function Vm() {
      var mm, xm;
      return !0 === (null === (mm = nm) || void 0 === mm || null === (xm = mm.currentViewer) || void 0 === xm ? void 0 : xm.inPlayback)
    }

    function Dm() {
      return Vm() || Ym.busy()
    }

    function um(mm, xm, Qm) {
      let Xm = "off";
      return !0 === (null === mm || void 0 === mm ? void 0 : mm.recording) ? Xm = "rec" : xm ? Xm = "busy" : !0 === (null === mm || void 0 === mm ? void 0 : mm.clipping) && (Xm = "clip"), "off" === Xm && 0 === Qm ? null : {
        recState: Xm,
        recorderMiB: Math.round(Qm / am.h)
      }
    }

    function Pm() {
      var mm, xm;
      return um(null !== (mm = null === (xm = nm) || void 0 === xm ? void 0 : xm.recorder.current) && void 0 !== mm ? mm : null, Ym.busy(), Ym.memoryBytes())
    }
  },
  41929: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am,
      h: () => Xm,
      l: () => Om
    });
    const am = 1024,
      Xm = 1024 * am;

    function Om(mm) {
      return (mm / Xm).toFixed(1)
    }
  },
  10295: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => am,
      f: () => Om,
      g: () => Xm,
      i: () => nm,
      k: () => Ym,
      o: () => gm
    });
    const am = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      Xm = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      Om = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      nm = 3;

    function gm(mm) {
      return void 0 === mm ? -1 : Xm.indexOf(mm)
    }

    function Ym(mm, xm) {
      return gm(xm) > gm(mm) ? xm : mm
    }
  },
  10308: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am,
      e: () => Om,
      f: () => gm,
      g: () => cm
    });
    const am = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((mm => `Key${mm}`)), ...Array.from({
        length: 10
      }, ((mm, xm) => `Digit${xm}`)), ...Array.from({
        length: 12
      }, ((mm, xm) => `F${xm+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((mm, xm) => `Numpad${xm}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      Xm = new Map(am.map(((mm, xm) => [mm, xm])));

    function Om(mm) {
      var xm;
      return null !== (xm = Xm.get(mm)) && void 0 !== xm ? xm : 0
    }
    const nm = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function gm(mm) {
      return /^Key[A-Z]$/.test(mm) ? "letter" : /^(Digit|Numpad)\d$/.test(mm) ? "digit" : nm.has(mm) ? "symbol" : null
    }
    const Ym = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function cm(mm) {
      return 1 << Ym.indexOf(mm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);