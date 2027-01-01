export const id = 175;
export const ids = [175];
export const modules = {
  13823: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      f: () => cC
    });
    var IC = zC(2726);
    const wC = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      cC = CC => "string" === typeof CC.icon && "" !== CC.icon && "string" === typeof CC.keycode && wC.test(CC.keycode),
      gC = CC => "Space" === CC ? "_" : IC.f[CC]
  },
  42990: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => cC,
      c: () => gC,
      g: () => yC
    });
    let IC = !1;
    const wC = [];

    function cC() {
      return IC
    }

    function gC(CC) {
      if (IC === CC) return !1;
      IC = CC;
      for (const FC of wC) FC();
      return !0
    }

    function yC(CC) {
      wC.push(CC)
    }
  },
  43615: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC
    });
    class IC {
      constructor(CC) {
        this.events = CC, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(CC, FC) {
        if (null === CC) return this.recent.length = 0, void this.endEpisode(FC);
        if (this.sampleSum += CC, this.sampleCount++, this.recent.push(CC), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, CC), this.episode.sum += CC, this.episode.count++), this.recent.length < 5) return;
        const zC = cC(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? zC : Math.min(this.minWindowAvg, zC), null === this.episode && zC < 20 ? (this.episode = {
          startedAtMs: FC - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * zC,
          count: 5
        }, this.events.onEpisodeStarted(zC)) : null !== this.episode && zC >= 25 && this.endEpisode(FC)
      }
      endEpisode(CC) {
        if (null === this.episode) return;
        const {
          startedAtMs: FC,
          minFps: zC,
          sum: IC,
          count: wC
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: FC,
          durationMs: CC - FC,
          minFps: gC(zC),
          avgFps: gC(IC / wC)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: wC(this.minWindowAvg),
          fps_avg_bucket: wC(this.sampleSum / this.sampleCount)
        }
      }
    }

    function wC(CC) {
      return CC < 15 ? "<15" : CC < 30 ? "15-30" : CC < 50 ? "30-50" : "50+"
    }

    function cC(CC) {
      let FC = 0;
      for (const zC of CC) FC += zC;
      return FC / CC.length
    }

    function gC(CC) {
      return Math.round(10 * CC) / 10
    }
  },
  43584: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC
    });
    var IC = zC(1738);

    function wC(CC) {
      if ("error" === CC.type) {
        const {
          error: FC,
          filename: zC
        } = CC;
        return FC instanceof Error && (zC.startsWith(window.location.origin) || zC.startsWith("wasm://"))
      }
      const FC = CC.reason;
      if (FC instanceof Error) {
        var zC;
        const CC = `${FC.name}: ${FC.message}`;
        return !(0, IC.o)(null !== (zC = FC.stack) && void 0 !== zC ? zC : "") && !(0, IC.l)(CC) && !(0, IC.m)(CC)
      }
      return "string" === typeof FC && !(0, IC.l)(FC)
    }
  },
  43592: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => QC
    });
    var IC = zC(29),
      wC = zC(2778),
      cC = zC(42990),
      gC = zC(37),
      yC = zC(2229),
      kC = zC(43600),
      GC = zC(3988),
      vC = zC(13823),
      pC = zC(2325),
      nC = zC(4851),
      MC = zC(43602),
      NC = zC(2722),
      iC = zC(53),
      tC = zC(43530),
      JC = zC(10555),
      fC = zC(6469),
      UC = zC(67);
    const SC = [...Object.values(UC.h).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      PC = {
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

    function WC(CC, FC) {
      const zC = new Uint8Array(JC.e.length),
        IC = new Uint16Array(JC.e.length);
      zC[0] = 1;
      for (const wC of SC) zC[(0, JC.i)(wC)] = 1;
      for (const [wC, cC] of Object.entries(CC)) {
        if (FC.has(wC)) continue;
        const CC = PC[wC],
          gC = void 0 === CC ? 0 : (0, JC.q)(CC);
        for (const FC of cC) {
          const CC = (0, JC.i)(FC);
          zC[CC] = 1, 0 !== CC && (IC[CC] |= gC)
        }
      }
      return {
        bound: zC,
        actionBits: IC
      }
    }
    const VC = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class aC {
      constructor(CC) {
        this.source = CC, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(JC.e.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, CC.onBindingsChanged((() => {
          this.keyTable = null
        })), CC.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(CC) {
        return OC(this.keyListeners, CC)
      }
      onUnboundKey(CC) {
        return this.onKey(((FC, zC, IC, wC, cC, gC) => {
          zC && wC && !IC && CC(FC, gC)
        }))
      }
      onActions(CC) {
        return OC(this.actionsListeners, CC)
      }
      onPointerLock(CC) {
        return OC(this.pointerLockListeners, CC)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const CC = this.source.now();
        for (const [FC, zC] of this.pointersDown) {
          if (CC - zC < fC.k) return !0;
          this.pointersDown.delete(FC)
        }
        return !1
      }
      listen(CC, FC) {
        this.doc = FC, this.typingTarget = FC.activeElement, this.typing = this.source.isTyping(FC.activeElement), this.pointerLocked = null !== FC.pointerLockElement;
        const zC = {
          capture: !0,
          passive: !0
        };
        CC.addEventListener("keydown", (CC => {
          this.updateTyping(HC(CC)), CC.isComposing || this.typing || this.keyDown(CC.code, CC.altKey || CC.ctrlKey || CC.metaKey)
        }), zC), CC.addEventListener("keyup", (CC => {
          this.typing || ("MetaLeft" === CC.code || "MetaRight" === CC.code ? this.releaseAll() : this.keyUp((0, JC.i)(CC.code)))
        }), zC);
        const IC = CC => {
          if ("pointerdown" === CC.type ? this.pointersDown.set(CC.pointerId, this.source.now()) : "pointerup" === CC.type && this.pointersDown.delete(CC.pointerId), "mouse" === CC.pointerType && CC.isTrusted) {
            const FC = ("pointerdown" === CC.type || 0 !== this.gameButtons) && this.source.isOnGame(HC(CC));
            this.setMouseButtons(CC.buttons, CC.altKey || CC.ctrlKey || CC.metaKey, FC)
          }
        };
        CC.addEventListener("pointerdown", IC, zC), CC.addEventListener("pointermove", IC, zC), CC.addEventListener("pointerup", IC, zC), CC.addEventListener("pointercancel", (CC => {
          this.pointersDown.delete(CC.pointerId)
        }), zC), CC.addEventListener("focusin", (CC => {
          this.updateTyping(HC(CC))
        }), zC), CC.addEventListener("focusout", (CC => {
          this.updateTyping(CC.relatedTarget)
        }), zC), CC.addEventListener("blur", (FC => {
          FC.target === CC && this.releaseAll()
        }), zC), FC.addEventListener("visibilitychange", (() => {
          FC.hidden && this.releaseAll()
        })), FC.addEventListener("pointerlockchange", (() => {
          const CC = null !== FC.pointerLockElement;
          if (CC !== this.pointerLocked) {
            this.pointerLocked = CC;
            const FC = this.source.now();
            for (const zC of this.pointerLockListeners) zC(CC, FC)
          }
        }))
      }
      keyDown(CC, FC) {
        const zC = (0, JC.i)(CC);
        if (0 === this.held[zC]) {
          const CC = this.source.now();
          this.press(zC, FC, CC) && this.updateActionBits(CC)
        }
      }
      keyUp(CC) {
        const FC = this.source.now();
        this.release(CC, FC) && this.updateActionBits(FC)
      }
      setMouseButtons(CC, FC, zC) {
        const IC = CC ^ this.mouseButtons;
        if (0 === IC) return;
        const wC = IC & CC;
        this.gameButtons = this.gameButtons & ~wC & CC | (zC ? wC : 0), this.mouseButtons = CC, this.mouseShortcut = FC;
        for (const [cC, gC] of VC) 0 !== (IC & cC) && (0 === (CC & cC) ? this.keyUp((0, JC.i)(gC)) : !this.typing && this.source.isInPlay() && this.keyDown(gC, FC))
      }
      reconcile() {
        const CC = this.playStateChangedAtMs,
          FC = this.typingTarget;
        if (this.updateTyping(RC(FC) && null !== this.doc ? this.doc.activeElement : FC), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const zC = Math.max(CC, this.lastRecordMs);
        for (let IC = 0; IC < this.held.length; IC++) {
          const CC = this.held[IC] - 1;
          CC >= 0 && 0 === (2 & CC) && (this.held[IC] = 1 + (8 | CC))
        }
        for (const [IC, wC] of VC) {
          const CC = (0, JC.i)(wC);
          0 !== (this.gameButtons & IC) && 0 === this.held[CC] && this.press(CC, this.mouseShortcut, zC)
        }
        this.updateActionBits(zC)
      }
      releaseAll() {
        this.pointersDown.clear();
        const CC = this.source.now();
        let FC = !1;
        for (let zC = 0; this.heldCount > 0 && zC < this.held.length; zC++) FC = this.release(zC, CC) || FC;
        this.mouseButtons = 0, this.gameButtons = 0, FC && this.updateActionBits(CC)
      }
      press(CC, FC, zC) {
        const IC = this.source.isInPlay(),
          wC = IC ? this.getKeyTable() : null,
          cC = null === wC || FC || 1 === wC.bound[CC],
          gC = null !== wC && 0 !== wC.actionBits[CC];
        return this.held[CC] = 1 + (cC ? 1 : 0) + (IC ? 2 : 0) + (gC ? 4 : 0), this.heldCount++, this.emit(CC, !0, cC, IC, gC, zC), gC
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(CC, FC) {
        const zC = this.held[CC];
        return 0 !== zC && (this.held[CC] = 0, this.heldCount--, this.emit(CC, !1, 0 !== (zC - 1 & 1), 0 !== (zC - 1 & 2), 0 !== (zC - 1 & 4), FC), 0 !== (zC - 1 & 10))
      }
      updateActionBits(CC) {
        let FC = 0;
        if (this.heldCount > 0) {
          const CC = this.getKeyTable().actionBits;
          for (let zC = 0; zC < this.held.length; zC++) {
            const IC = this.held[zC];
            0 !== IC && 0 !== (IC - 1 & 10) && (FC |= CC[zC])
          }
        }
        if (FC !== this.actionBits) {
          this.actionBits = FC, this.lastRecordMs = Math.max(this.lastRecordMs, CC);
          for (const zC of this.actionsListeners) zC(FC, CC)
        }
      }
      getKeyTable() {
        return this.keyTable ??= WC(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(CC) {
        this.typingTarget = CC, this.setTyping(this.source.isTyping(CC))
      }
      setTyping(CC) {
        CC && !this.typing ? (this.typing = !0, this.releaseAll()) : !CC && this.typing && this.playStateChanged(), this.typing = CC
      }
      emit(CC, FC, zC, IC, wC, cC) {
        const gC = JC.e[CC];
        this.lastRecordMs = Math.max(this.lastRecordMs, cC);
        for (const yC of this.keyListeners) yC(gC, FC, zC, IC, wC, cC)
      }
    }

    function HC(CC) {
      var FC;
      return null !== (FC = CC.composedPath()[0]) && void 0 !== FC ? FC : CC.target
    }

    function RC(CC) {
      return !1 === (null === CC || void 0 === CC ? void 0 : CC.isConnected)
    }

    function OC(CC, FC) {
      return CC.push(FC), () => {
        const zC = CC.indexOf(FC); - 1 !== zC && CC.splice(zC, 1)
      }
    }
    const bC = "replayInput",
      xC = new Set([...NC.J, ...NC.k].filter((CC => "replayViewerOpen" !== CC && "toggleFreeCam" !== CC)));
    let ZC = null;

    function EC() {
      var CC;
      return (null !== (CC = wC.d.get("customButtons")) && void 0 !== CC ? CC : []).filter(vC.f).map((CC => CC.keycode))
    }

    function QC() {
      return null === ZC && "0" !== String(iC.k.getItem(bC)) && (ZC = new aC({
        isInPlay: () => "inGame" === IC.b.get("gameState") && !(0, yC.q)() && !(0, cC.b)() && !(0, MC.c)(),
        isTyping: GC.c,
        getBindings: () => ({
          ...NC.B,
          customButtons: EC(),
          pageKeys: (0, kC.e)()
        }),
        ignoredActions: xC,
        onBindingsChanged: CC => {
          gC.k.subscribe("customBindingsChanged", CC), wC.d.subscribe("customButtons", CC), wC.d.subscribeReset(CC), (0, kC.f)(CC)
        },
        onPlayStateChanged: CC => {
          (0, GC.g)(CC), (0, cC.g)(CC), (0, yC.B)(CC), gC.k.subscribe("appManagerUpdated|gameState", CC)
        },
        isOnGame: CC => CC instanceof Element && (0, pC.p)(CC) && !(0, nC.n)(CC),
        now: tC.c
      }), ZC.listen(window, document)), ZC
    }
  },
  43600: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      e: () => yC,
      f: () => kC
    });
    const IC = new Map,
      wC = [];

    function cC() {
      for (const CC of wC) CC()
    }

    function gC(CC) {
      var FC;
      return IC.set(CC, (null !== (FC = IC.get(CC)) && void 0 !== FC ? FC : 0) + 1), cC(), () => {
        const FC = IC.get(CC) - 1;
        0 === FC ? IC.delete(CC) : IC.set(CC, FC), cC()
      }
    }

    function yC() {
      return [...IC.keys()]
    }

    function kC(CC) {
      wC.push(CC)
    }
  },
  43602: (CC, FC, zC) => {
    zC.d(FC, {
      B: () => pC,
      c: () => iC,
      g: () => JC,
      k: () => fC,
      o: () => vC,
      q: () => NC,
      s: () => tC,
      t: () => nC,
      v: () => GC,
      y: () => MC
    });
    var IC = zC(42280);
    const wC = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let cC = null,
      gC = null,
      yC = null,
      kC = wC;

    function GC(CC) {
      cC = CC
    }

    function vC() {
      return cC
    }

    function pC(CC) {
      gC = CC, kC = null === CC ? wC : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wC
    }

    function nC() {
      return gC
    }

    function MC(CC) {
      yC = CC
    }

    function NC() {
      return yC
    }

    function iC() {
      var CC, FC;
      return !0 === (null === (CC = gC) || void 0 === CC || null === (FC = CC.currentViewer) || void 0 === FC ? void 0 : FC.inPlayback)
    }

    function tC() {
      return iC() || kC.busy()
    }

    function JC(CC, FC, zC) {
      let wC = "off";
      return !0 === (null === CC || void 0 === CC ? void 0 : CC.recording) ? wC = "rec" : FC ? wC = "busy" : !0 === (null === CC || void 0 === CC ? void 0 : CC.clipping) && (wC = "clip"), "off" === wC && 0 === zC ? null : {
        recState: wC,
        recorderMiB: Math.round(zC / IC.d)
      }
    }

    function fC() {
      var CC, FC;
      return JC(null !== (CC = null === (FC = gC) || void 0 === FC ? void 0 : FC.recorder.current) && void 0 !== CC ? CC : null, kC.busy(), kC.memoryBytes())
    }
  },
  42280: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC,
      d: () => wC,
      g: () => cC
    });
    const IC = 1024,
      wC = 1024 * IC;

    function cC(CC) {
      return (CC / wC).toFixed(1)
    }
  },
  10546: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => IC,
      g: () => cC,
      j: () => wC,
      l: () => gC,
      m: () => kC,
      o: () => yC
    });
    const IC = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      wC = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      cC = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      gC = 3;

    function yC(CC) {
      return void 0 === CC ? -1 : wC.indexOf(CC)
    }

    function kC(CC, FC) {
      return yC(FC) > yC(CC) ? FC : CC
    }
  },
  10555: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC,
      i: () => cC,
      m: () => yC,
      q: () => GC
    });
    const IC = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((CC => `Key${CC}`)), ...Array.from({
        length: 10
      }, ((CC, FC) => `Digit${FC}`)), ...Array.from({
        length: 12
      }, ((CC, FC) => `F${FC+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((CC, FC) => `Numpad${FC}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      wC = new Map(IC.map(((CC, FC) => [CC, FC])));

    function cC(CC) {
      var FC;
      return null !== (FC = wC.get(CC)) && void 0 !== FC ? FC : 0
    }
    const gC = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function yC(CC) {
      return /^Key[A-Z]$/.test(CC) ? "letter" : /^(Digit|Numpad)\d$/.test(CC) ? "digit" : gC.has(CC) ? "symbol" : null
    }
    const kC = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function GC(CC) {
      return 1 << kC.indexOf(CC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);