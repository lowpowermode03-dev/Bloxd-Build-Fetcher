export const id = 174;
export const ids = [174];
export const modules = {
  42804: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Zh,
      f: () => th,
      g: () => nh,
      j: () => vh,
      n: () => oh,
      p: () => Hh,
      t: () => Oh,
      u: () => Th
    });
    var xh = Bh(7411);
    let Vh = !1;
    const kh = new Set;

    function Oh(hh) {
      if (hh !== Vh) {
        Vh = hh;
        for (const hh of kh) hh()
      }
    }

    function vh(hh) {
      return kh.add(hh), () => {
        kh.delete(hh)
      }
    }

    function Zh() {
      return Vh
    }
    const Rh = new Set;

    function nh() {
      for (const hh of Rh) hh()
    }

    function oh(hh) {
      return Rh.add(hh), () => {
        Rh.delete(hh)
      }
    }
    let Wh = null;

    function Th(hh) {
      Wh = hh
    }

    function Hh() {
      null !== Wh ? Wh() : console.warn("Chat button tapped with no chat box mounted")
    }

    function th() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Vh || (0, xh.j)(hh)
    }
  },
  13484: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh,
      c: () => kh
    });
    var xh = Bh(2613);
    const Vh = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      kh = hh => "string" === typeof hh.icon && "" !== hh.icon && "string" === typeof hh.keycode && Vh.test(hh.keycode),
      Oh = hh => "Space" === hh ? "_" : xh.h[hh]
  },
  42727: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      e: () => Oh,
      g: () => vh
    });
    let xh = !1;
    const Vh = [];

    function kh() {
      return xh
    }

    function Oh(hh) {
      if (xh === hh) return !1;
      xh = hh;
      for (const bh of Vh) bh();
      return !0
    }

    function vh(hh) {
      Vh.push(hh)
    }
  },
  43286: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh
    });
    class xh {
      constructor(hh) {
        this.events = hh, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(hh, bh) {
        if (null === hh) return this.recent.length = 0, void this.endEpisode(bh);
        if (this.sampleSum += hh, this.sampleCount++, this.recent.push(hh), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, hh), this.episode.sum += hh, this.episode.count++), this.recent.length < 5) return;
        const Bh = function(hh) {
          let bh = 0;
          for (const Bh of hh) bh += Bh;
          return bh / hh.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? Bh : Math.min(this.minWindowAvg, Bh), null === this.episode && Bh < 20 ? (this.episode = {
          startedAtMs: bh - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * Bh,
          count: 5
        }, this.events.onEpisodeStarted(Bh)) : null !== this.episode && Bh >= 25 && this.endEpisode(bh)
      }
      endEpisode(hh) {
        if (null === this.episode) return;
        const {
          startedAtMs: bh,
          minFps: Bh,
          sum: xh,
          count: Vh
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: bh,
          durationMs: hh - bh,
          minFps: kh(Bh),
          avgFps: kh(xh / Vh)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: Vh(this.minWindowAvg),
          fps_avg_bucket: Vh(this.sampleSum / this.sampleCount)
        }
      }
    }

    function Vh(hh) {
      return hh < 15 ? "<15" : hh < 30 ? "15-30" : hh < 50 ? "30-50" : "50+"
    }

    function kh(hh) {
      return Math.round(10 * hh) / 10
    }
  },
  43261: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh
    });
    var xh = Bh(1631);

    function Vh(hh) {
      if ("error" === hh.type) {
        const {
          error: bh,
          filename: Bh
        } = hh;
        return bh instanceof Error && (Bh.startsWith(window.location.origin) || Bh.startsWith("wasm://"))
      }
      const bh = hh.reason;
      if (bh instanceof Error) {
        var Bh;
        const hh = `${bh.name}: ${bh.message}`;
        return !(0, xh.o)(null !== (Bh = bh.stack) && void 0 !== Bh ? Bh : "") && !(0, xh.i)(hh) && !(0, xh.l)(hh)
      }
      return "string" === typeof bh && !(0, xh.i)(bh)
    }
  },
  43263: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Jh
    });
    var xh = Bh(19),
      Vh = Bh(2678),
      kh = Bh(42727),
      Oh = Bh(23),
      vh = Bh(2129),
      Zh = Bh(43268),
      Rh = Bh(42804),
      nh = Bh(13484),
      oh = Bh(2226),
      Wh = Bh(4642),
      Th = Bh(43273),
      Hh = Bh(2610),
      th = Bh(34),
      fh = Bh(43212),
      Xh = Bh(10179),
      Kh = Bh(6183),
      mh = Bh(47);
    const wh = [...Object.values(mh.i).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      lh = {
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
    const Ch = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class ih {
      constructor(hh) {
        this.source = hh, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(Xh.b.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, hh.onBindingsChanged((() => {
          this.keyTable = null
        })), hh.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(hh) {
        return Qh(this.keyListeners, hh)
      }
      onUnboundKey(hh) {
        return this.onKey(((bh, Bh, xh, Vh, kh, Oh) => {
          Bh && Vh && !xh && hh(bh, Oh)
        }))
      }
      onActions(hh) {
        return Qh(this.actionsListeners, hh)
      }
      onPointerLock(hh) {
        return Qh(this.pointerLockListeners, hh)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const hh = this.source.now();
        for (const [bh, Bh] of this.pointersDown) {
          if (hh - Bh < Kh.g) return !0;
          this.pointersDown.delete(bh)
        }
        return !1
      }
      listen(hh, bh) {
        this.doc = bh, this.typingTarget = bh.activeElement, this.typing = this.source.isTyping(bh.activeElement), this.pointerLocked = null !== bh.pointerLockElement;
        const Bh = {
          capture: !0,
          passive: !0
        };
        hh.addEventListener("keydown", (hh => {
          this.updateTyping(Yh(hh)), hh.isComposing || this.typing || this.keyDown(hh.code, hh.altKey || hh.ctrlKey || hh.metaKey)
        }), Bh), hh.addEventListener("keyup", (hh => {
          this.typing || ("MetaLeft" === hh.code || "MetaRight" === hh.code ? this.releaseAll() : this.keyUp((0, Xh.f)(hh.code)))
        }), Bh);
        const xh = hh => {
          if ("pointerdown" === hh.type ? this.pointersDown.set(hh.pointerId, this.source.now()) : "pointerup" === hh.type && this.pointersDown.delete(hh.pointerId), "mouse" === hh.pointerType && hh.isTrusted) {
            const bh = ("pointerdown" === hh.type || 0 !== this.gameButtons) && this.source.isOnGame(Yh(hh));
            this.setMouseButtons(hh.buttons, hh.altKey || hh.ctrlKey || hh.metaKey, bh)
          }
        };
        hh.addEventListener("pointerdown", xh, Bh), hh.addEventListener("pointermove", xh, Bh), hh.addEventListener("pointerup", xh, Bh), hh.addEventListener("pointercancel", (hh => {
          this.pointersDown.delete(hh.pointerId)
        }), Bh), hh.addEventListener("focusin", (hh => {
          this.updateTyping(Yh(hh))
        }), Bh), hh.addEventListener("focusout", (hh => {
          this.updateTyping(hh.relatedTarget)
        }), Bh), hh.addEventListener("blur", (bh => {
          bh.target === hh && this.releaseAll()
        }), Bh), bh.addEventListener("visibilitychange", (() => {
          bh.hidden && this.releaseAll()
        })), bh.addEventListener("pointerlockchange", (() => {
          const hh = null !== bh.pointerLockElement;
          if (hh !== this.pointerLocked) {
            this.pointerLocked = hh;
            const bh = this.source.now();
            for (const Bh of this.pointerLockListeners) Bh(hh, bh)
          }
        }))
      }
      keyDown(hh, bh) {
        const Bh = (0, Xh.f)(hh);
        if (0 === this.held[Bh]) {
          const hh = this.source.now();
          this.press(Bh, bh, hh) && this.updateActionBits(hh)
        }
      }
      keyUp(hh) {
        const bh = this.source.now();
        this.release(hh, bh) && this.updateActionBits(bh)
      }
      setMouseButtons(hh, bh, Bh) {
        const xh = hh ^ this.mouseButtons;
        if (0 === xh) return;
        const Vh = xh & hh;
        this.gameButtons = this.gameButtons & ~Vh & hh | (Bh ? Vh : 0), this.mouseButtons = hh, this.mouseShortcut = bh;
        for (const [kh, Oh] of Ch) 0 !== (xh & kh) && (0 === (hh & kh) ? this.keyUp((0, Xh.f)(Oh)) : !this.typing && this.source.isInPlay() && this.keyDown(Oh, bh))
      }
      reconcile() {
        const hh = this.playStateChangedAtMs,
          bh = this.typingTarget;
        if (this.updateTyping(function(hh) {
            return !1 === (null === hh || void 0 === hh ? void 0 : hh.isConnected)
          }(bh) && null !== this.doc ? this.doc.activeElement : bh), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const Bh = Math.max(hh, this.lastRecordMs);
        for (let xh = 0; xh < this.held.length; xh++) {
          const hh = this.held[xh] - 1;
          hh >= 0 && 0 === (2 & hh) && (this.held[xh] = 1 + (8 | hh))
        }
        for (const [xh, Vh] of Ch) {
          const hh = (0, Xh.f)(Vh);
          0 !== (this.gameButtons & xh) && 0 === this.held[hh] && this.press(hh, this.mouseShortcut, Bh)
        }
        this.updateActionBits(Bh)
      }
      releaseAll() {
        this.pointersDown.clear();
        const hh = this.source.now();
        let bh = !1;
        for (let Bh = 0; this.heldCount > 0 && Bh < this.held.length; Bh++) bh = this.release(Bh, hh) || bh;
        this.mouseButtons = 0, this.gameButtons = 0, bh && this.updateActionBits(hh)
      }
      press(hh, bh, Bh) {
        const xh = this.source.isInPlay(),
          Vh = xh ? this.getKeyTable() : null,
          kh = null === Vh || bh || 1 === Vh.bound[hh],
          Oh = null !== Vh && 0 !== Vh.actionBits[hh];
        return this.held[hh] = 1 + (kh ? 1 : 0) + (xh ? 2 : 0) + (Oh ? 4 : 0), this.heldCount++, this.emit(hh, !0, kh, xh, Oh, Bh), Oh
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(hh, bh) {
        const Bh = this.held[hh];
        return 0 !== Bh && (this.held[hh] = 0, this.heldCount--, this.emit(hh, !1, 0 !== (Bh - 1 & 1), 0 !== (Bh - 1 & 2), 0 !== (Bh - 1 & 4), bh), 0 !== (Bh - 1 & 10))
      }
      updateActionBits(hh) {
        let bh = 0;
        if (this.heldCount > 0) {
          const hh = this.getKeyTable().actionBits;
          for (let Bh = 0; Bh < this.held.length; Bh++) {
            const xh = this.held[Bh];
            0 !== xh && 0 !== (xh - 1 & 10) && (bh |= hh[Bh])
          }
        }
        if (bh !== this.actionBits) {
          this.actionBits = bh, this.lastRecordMs = Math.max(this.lastRecordMs, hh);
          for (const Bh of this.actionsListeners) Bh(bh, hh)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(hh, bh) {
          const Bh = new Uint8Array(Xh.b.length),
            xh = new Uint16Array(Xh.b.length);
          Bh[0] = 1;
          for (const Vh of wh) Bh[(0, Xh.f)(Vh)] = 1;
          for (const [Vh, kh] of Object.entries(hh)) {
            if (bh.has(Vh)) continue;
            const hh = lh[Vh],
              Oh = void 0 === hh ? 0 : (0, Xh.n)(hh);
            for (const bh of kh) {
              const hh = (0, Xh.f)(bh);
              Bh[hh] = 1, 0 !== hh && (xh[hh] |= Oh)
            }
          }
          return {
            bound: Bh,
            actionBits: xh
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(hh) {
        this.typingTarget = hh, this.setTyping(this.source.isTyping(hh))
      }
      setTyping(hh) {
        hh && !this.typing ? (this.typing = !0, this.releaseAll()) : !hh && this.typing && this.playStateChanged(), this.typing = hh
      }
      emit(hh, bh, Bh, xh, Vh, kh) {
        const Oh = Xh.b[hh];
        this.lastRecordMs = Math.max(this.lastRecordMs, kh);
        for (const vh of this.keyListeners) vh(Oh, bh, Bh, xh, Vh, kh)
      }
    }

    function Yh(hh) {
      var bh;
      return null !== (bh = hh.composedPath()[0]) && void 0 !== bh ? bh : hh.target
    }

    function Qh(hh, bh) {
      return hh.push(bh), () => {
        const Bh = hh.indexOf(bh); - 1 !== Bh && hh.splice(Bh, 1)
      }
    }
    const Lh = "replayInput",
      ph = new Set([...Hh.H, ...Hh.l].filter((hh => "replayViewerOpen" !== hh && "toggleFreeCam" !== hh)));
    let dh = null;

    function Ih() {
      var hh;
      return (null !== (hh = Vh.c.get("customButtons")) && void 0 !== hh ? hh : []).filter(nh.c).map((hh => hh.keycode))
    }

    function Jh() {
      return null === dh && "0" !== String(th.e.getItem(Lh)) && (dh = new ih({
        isInPlay: () => "inGame" === xh.d.get("gameState") && !(0, vh.t)() && !(0, kh.c)() && !(0, Th.e)(),
        isTyping: Rh.f,
        getBindings: () => ({
          ...Hh.A,
          customButtons: Ih(),
          pageKeys: (0, Zh.h)()
        }),
        ignoredActions: ph,
        onBindingsChanged: hh => {
          Oh.i.subscribe("customBindingsChanged", hh), Vh.c.subscribe("customButtons", hh), Vh.c.subscribeReset(hh), (0, Zh.k)(hh)
        },
        onPlayStateChanged: hh => {
          (0, Rh.j)(hh), (0, kh.g)(hh), (0, vh.D)(hh), Oh.i.subscribe("appManagerUpdated|gameState", hh)
        },
        isOnGame: hh => hh instanceof Element && (0, oh.n)(hh) && !(0, Wh.l)(hh),
        now: fh.b
      }), dh.listen(window, document)), dh
    }
  },
  43268: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      h: () => vh,
      k: () => Zh
    });
    const xh = new Map,
      Vh = [];

    function kh() {
      for (const hh of Vh) hh()
    }

    function Oh(hh) {
      var bh;
      return xh.set(hh, (null !== (bh = xh.get(hh)) && void 0 !== bh ? bh : 0) + 1), kh(), () => {
        const bh = xh.get(hh) - 1;
        0 === bh ? xh.delete(hh) : xh.set(hh, bh), kh()
      }
    }

    function vh() {
      return [...xh.keys()]
    }

    function Zh(hh) {
      Vh.push(hh)
    }
  },
  43273: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => th,
      g: () => fh,
      k: () => Xh,
      o: () => nh,
      p: () => Hh,
      s: () => Wh,
      v: () => Rh,
      w: () => Th,
      y: () => oh
    });
    var xh = Bh(41996);
    const Vh = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let kh = null,
      Oh = null,
      vh = null,
      Zh = Vh;

    function Rh(hh) {
      kh = hh
    }

    function nh() {
      return kh
    }

    function oh(hh) {
      Oh = hh, Zh = null === hh ? Vh : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vh
    }

    function Wh() {
      return Oh
    }

    function Th(hh) {
      vh = hh
    }

    function Hh() {
      return vh
    }

    function th() {
      var hh, bh;
      return !0 === (null === (hh = Oh) || void 0 === hh || null === (bh = hh.currentViewer) || void 0 === bh ? void 0 : bh.inPlayback)
    }

    function fh(hh, bh, Bh) {
      let Vh = "off";
      return !0 === (null === hh || void 0 === hh ? void 0 : hh.recording) ? Vh = "rec" : bh ? Vh = "busy" : !0 === (null === hh || void 0 === hh ? void 0 : hh.clipping) && (Vh = "clip"), "off" === Vh && 0 === Bh ? null : {
        recState: Vh,
        recorderMiB: Math.round(Bh / xh.c)
      }
    }

    function Xh() {
      var hh, bh;
      return fh(null !== (hh = null === (bh = Oh) || void 0 === bh ? void 0 : bh.recorder.current) && void 0 !== hh ? hh : null, Zh.busy(), Zh.memoryBytes())
    }
  },
  41996: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xh,
      c: () => Vh,
      f: () => kh
    });
    const xh = 1024,
      Vh = 1024 * xh;

    function kh(hh) {
      return (hh / Vh).toFixed(1)
    }
  },
  10172: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh,
      h: () => kh,
      i: () => Vh,
      k: () => Oh,
      n: () => Zh,
      q: () => vh
    });
    const xh = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      Vh = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      kh = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      Oh = 3;

    function vh(hh) {
      return void 0 === hh ? -1 : Vh.indexOf(hh)
    }

    function Zh(hh, bh) {
      return vh(bh) > vh(hh) ? bh : hh
    }
  },
  10179: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xh,
      f: () => kh,
      j: () => vh,
      n: () => Rh
    });
    const xh = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((hh => `Key${hh}`)), ...Array.from({
        length: 10
      }, ((hh, bh) => `Digit${bh}`)), ...Array.from({
        length: 12
      }, ((hh, bh) => `F${bh+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((hh, bh) => `Numpad${bh}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      Vh = new Map(xh.map(((hh, bh) => [hh, bh])));

    function kh(hh) {
      var bh;
      return null !== (bh = Vh.get(hh)) && void 0 !== bh ? bh : 0
    }
    const Oh = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function vh(hh) {
      return /^Key[A-Z]$/.test(hh) ? "letter" : /^(Digit|Numpad)\d$/.test(hh) ? "digit" : Oh.has(hh) ? "symbol" : null
    }
    const Zh = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function Rh(hh) {
      return 1 << Zh.indexOf(hh)
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);