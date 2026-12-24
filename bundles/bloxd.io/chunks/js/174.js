export const id = 174;
export const ids = [174];
export const modules = {
  42307: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi,
      c: () => Xi,
      e: () => vi,
      g: () => li,
      h: () => Si,
      i: () => Zi,
      m: () => mi,
      q: () => Di
    });
    var ei = Ui(7205);
    let Ri = !1;
    const Wi = new Set;

    function mi(ii) {
      if (ii !== Ri) {
        Ri = ii;
        for (const ii of Wi) ii()
      }
    }

    function li(ii) {
      return Wi.add(ii), () => {
        Wi.delete(ii)
      }
    }

    function Gi() {
      return Ri
    }
    const Ii = new Set;

    function vi() {
      for (const ii of Ii) ii()
    }

    function Si(ii) {
      return Ii.add(ii), () => {
        Ii.delete(ii)
      }
    }
    let Pi = null;

    function Di(ii) {
      Pi = ii
    }

    function Zi() {
      null !== Pi ? Pi() : console.warn("Chat button tapped with no chat box mounted")
    }

    function Xi() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Ri || (0, ei.h)(ii)
    }
  },
  13212: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi,
      g: () => Wi
    });
    var ei = Ui(2593);
    const Ri = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Wi = ii => "string" === typeof ii.icon && "" !== ii.icon && "string" === typeof ii.keycode && Ri.test(ii.keycode),
      mi = ii => "Space" === ii ? "_" : ei.k[ii]
  },
  42232: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi,
      h: () => mi,
      k: () => li
    });
    let ei = !1;
    const Ri = [];

    function Wi() {
      return ei
    }

    function mi(ii) {
      if (ei === ii) return !1;
      ei = ii;
      for (const ui of Ri) ui();
      return !0
    }

    function li(ii) {
      Ri.push(ii)
    }
  },
  42823: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei
    });
    class ei {
      constructor(ii) {
        this.events = ii, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(ii, ui) {
        if (null === ii) return this.recent.length = 0, void this.endEpisode(ui);
        if (this.sampleSum += ii, this.sampleCount++, this.recent.push(ii), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, ii), this.episode.sum += ii, this.episode.count++), this.recent.length < 5) return;
        const Ui = function(ii) {
          let ui = 0;
          for (const Ui of ii) ui += Ui;
          return ui / ii.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? Ui : Math.min(this.minWindowAvg, Ui), null === this.episode && Ui < 20 ? (this.episode = {
          startedAtMs: ui - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * Ui,
          count: 5
        }, this.events.onEpisodeStarted(Ui)) : null !== this.episode && Ui >= 25 && this.endEpisode(ui)
      }
      endEpisode(ii) {
        if (null === this.episode) return;
        const {
          startedAtMs: ui,
          minFps: Ui,
          sum: ei,
          count: Ri
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: ui,
          durationMs: ii - ui,
          minFps: Wi(Ui),
          avgFps: Wi(ei / Ri)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: Ri(this.minWindowAvg),
          fps_avg_bucket: Ri(this.sampleSum / this.sampleCount)
        }
      }
    }

    function Ri(ii) {
      return ii < 15 ? "<15" : ii < 30 ? "15-30" : ii < 50 ? "30-50" : "50+"
    }

    function Wi(ii) {
      return Math.round(10 * ii) / 10
    }
  },
  42804: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ri
    });
    var ei = Ui(1640);

    function Ri(ii) {
      if ("error" === ii.type) {
        const {
          error: ui,
          filename: Ui
        } = ii;
        return ui instanceof Error && (Ui.startsWith(window.location.origin) || Ui.startsWith("wasm://"))
      }
      const ui = ii.reason;
      if (ui instanceof Error) {
        var Ui;
        const ii = `${ui.name}: ${ui.message}`;
        return !(0, ei.o)(null !== (Ui = ui.stack) && void 0 !== Ui ? Ui : "") && !(0, ei.l)(ii) && !(0, ei.m)(ii)
      }
      return "string" === typeof ui && !(0, ei.l)(ui)
    }
  },
  42809: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Vi
    });
    var ei = Ui(22),
      Ri = Ui(2633),
      Wi = Ui(42232),
      mi = Ui(31),
      li = Ui(2190),
      Gi = Ui(42811),
      Ii = Ui(42307),
      vi = Ui(13212),
      Si = Ui(2280),
      Pi = Ui(42315),
      Di = Ui(42813),
      Zi = Ui(2591),
      Xi = Ui(45),
      Qi = Ui(42757),
      zi = Ui(9900),
      Yi = Ui(6019),
      di = Ui(66);
    const si = [...Object.values(di.h).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      Oi = {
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
    const ti = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class Ti {
      constructor(ii) {
        this.source = ii, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(zi.b.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, ii.onBindingsChanged((() => {
          this.keyTable = null
        })), ii.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(ii) {
        return gi(this.keyListeners, ii)
      }
      onUnboundKey(ii) {
        return this.onKey(((ui, Ui, ei, Ri, Wi, mi) => {
          Ui && Ri && !ei && ii(ui, mi)
        }))
      }
      onActions(ii) {
        return gi(this.actionsListeners, ii)
      }
      onPointerLock(ii) {
        return gi(this.pointerLockListeners, ii)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const ii = this.source.now();
        for (const [ui, Ui] of this.pointersDown) {
          if (ii - Ui < Yi.o) return !0;
          this.pointersDown.delete(ui)
        }
        return !1
      }
      listen(ii, ui) {
        this.doc = ui, this.typingTarget = ui.activeElement, this.typing = this.source.isTyping(ui.activeElement), this.pointerLocked = null !== ui.pointerLockElement;
        const Ui = {
          capture: !0,
          passive: !0
        };
        ii.addEventListener("keydown", (ii => {
          this.updateTyping(qi(ii)), ii.isComposing || this.typing || this.keyDown(ii.code, ii.altKey || ii.ctrlKey || ii.metaKey)
        }), Ui), ii.addEventListener("keyup", (ii => {
          this.typing || ("MetaLeft" === ii.code || "MetaRight" === ii.code ? this.releaseAll() : this.keyUp((0, zi.e)(ii.code)))
        }), Ui);
        const ei = ii => {
          if ("pointerdown" === ii.type ? this.pointersDown.set(ii.pointerId, this.source.now()) : "pointerup" === ii.type && this.pointersDown.delete(ii.pointerId), "mouse" === ii.pointerType && ii.isTrusted) {
            const ui = ("pointerdown" === ii.type || 0 !== this.gameButtons) && this.source.isOnGame(qi(ii));
            this.setMouseButtons(ii.buttons, ii.altKey || ii.ctrlKey || ii.metaKey, ui)
          }
        };
        ii.addEventListener("pointerdown", ei, Ui), ii.addEventListener("pointermove", ei, Ui), ii.addEventListener("pointerup", ei, Ui), ii.addEventListener("pointercancel", (ii => {
          this.pointersDown.delete(ii.pointerId)
        }), Ui), ii.addEventListener("focusin", (ii => {
          this.updateTyping(qi(ii))
        }), Ui), ii.addEventListener("focusout", (ii => {
          this.updateTyping(ii.relatedTarget)
        }), Ui), ii.addEventListener("blur", (ui => {
          ui.target === ii && this.releaseAll()
        }), Ui), ui.addEventListener("visibilitychange", (() => {
          ui.hidden && this.releaseAll()
        })), ui.addEventListener("pointerlockchange", (() => {
          const ii = null !== ui.pointerLockElement;
          if (ii !== this.pointerLocked) {
            this.pointerLocked = ii;
            const ui = this.source.now();
            for (const Ui of this.pointerLockListeners) Ui(ii, ui)
          }
        }))
      }
      keyDown(ii, ui) {
        const Ui = (0, zi.e)(ii);
        if (0 === this.held[Ui]) {
          const ii = this.source.now();
          this.press(Ui, ui, ii) && this.updateActionBits(ii)
        }
      }
      keyUp(ii) {
        const ui = this.source.now();
        this.release(ii, ui) && this.updateActionBits(ui)
      }
      setMouseButtons(ii, ui, Ui) {
        const ei = ii ^ this.mouseButtons;
        if (0 === ei) return;
        const Ri = ei & ii;
        this.gameButtons = this.gameButtons & ~Ri & ii | (Ui ? Ri : 0), this.mouseButtons = ii, this.mouseShortcut = ui;
        for (const [Wi, mi] of ti) 0 !== (ei & Wi) && (0 === (ii & Wi) ? this.keyUp((0, zi.e)(mi)) : !this.typing && this.source.isInPlay() && this.keyDown(mi, ui))
      }
      reconcile() {
        const ii = this.playStateChangedAtMs,
          ui = this.typingTarget;
        if (this.updateTyping(function(ii) {
            return !1 === (null === ii || void 0 === ii ? void 0 : ii.isConnected)
          }(ui) && null !== this.doc ? this.doc.activeElement : ui), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const Ui = Math.max(ii, this.lastRecordMs);
        for (let ei = 0; ei < this.held.length; ei++) {
          const ii = this.held[ei] - 1;
          ii >= 0 && 0 === (2 & ii) && (this.held[ei] = 1 + (8 | ii))
        }
        for (const [ei, Ri] of ti) {
          const ii = (0, zi.e)(Ri);
          0 !== (this.gameButtons & ei) && 0 === this.held[ii] && this.press(ii, this.mouseShortcut, Ui)
        }
        this.updateActionBits(Ui)
      }
      releaseAll() {
        this.pointersDown.clear();
        const ii = this.source.now();
        let ui = !1;
        for (let Ui = 0; this.heldCount > 0 && Ui < this.held.length; Ui++) ui = this.release(Ui, ii) || ui;
        this.mouseButtons = 0, this.gameButtons = 0, ui && this.updateActionBits(ii)
      }
      press(ii, ui, Ui) {
        const ei = this.source.isInPlay(),
          Ri = ei ? this.getKeyTable() : null,
          Wi = null === Ri || ui || 1 === Ri.bound[ii],
          mi = null !== Ri && 0 !== Ri.actionBits[ii];
        return this.held[ii] = 1 + (Wi ? 1 : 0) + (ei ? 2 : 0) + (mi ? 4 : 0), this.heldCount++, this.emit(ii, !0, Wi, ei, mi, Ui), mi
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(ii, ui) {
        const Ui = this.held[ii];
        return 0 !== Ui && (this.held[ii] = 0, this.heldCount--, this.emit(ii, !1, 0 !== (Ui - 1 & 1), 0 !== (Ui - 1 & 2), 0 !== (Ui - 1 & 4), ui), 0 !== (Ui - 1 & 10))
      }
      updateActionBits(ii) {
        let ui = 0;
        if (this.heldCount > 0) {
          const ii = this.getKeyTable().actionBits;
          for (let Ui = 0; Ui < this.held.length; Ui++) {
            const ei = this.held[Ui];
            0 !== ei && 0 !== (ei - 1 & 10) && (ui |= ii[Ui])
          }
        }
        if (ui !== this.actionBits) {
          this.actionBits = ui, this.lastRecordMs = Math.max(this.lastRecordMs, ii);
          for (const Ui of this.actionsListeners) Ui(ui, ii)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(ii, ui) {
          const Ui = new Uint8Array(zi.b.length),
            ei = new Uint16Array(zi.b.length);
          Ui[0] = 1;
          for (const Ri of si) Ui[(0, zi.e)(Ri)] = 1;
          for (const [Ri, Wi] of Object.entries(ii)) {
            if (ui.has(Ri)) continue;
            const ii = Oi[Ri],
              mi = void 0 === ii ? 0 : (0, zi.k)(ii);
            for (const ui of Wi) {
              const ii = (0, zi.e)(ui);
              Ui[ii] = 1, 0 !== ii && (ei[ii] |= mi)
            }
          }
          return {
            bound: Ui,
            actionBits: ei
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(ii) {
        this.typingTarget = ii, this.setTyping(this.source.isTyping(ii))
      }
      setTyping(ii) {
        ii && !this.typing ? (this.typing = !0, this.releaseAll()) : !ii && this.typing && this.playStateChanged(), this.typing = ii
      }
      emit(ii, ui, Ui, ei, Ri, Wi) {
        const mi = zi.b[ii];
        this.lastRecordMs = Math.max(this.lastRecordMs, Wi);
        for (const li of this.keyListeners) li(mi, ui, Ui, ei, Ri, Wi)
      }
    }

    function qi(ii) {
      var ui;
      return null !== (ui = ii.composedPath()[0]) && void 0 !== ui ? ui : ii.target
    }

    function gi(ii, ui) {
      return ii.push(ui), () => {
        const Ui = ii.indexOf(ui); - 1 !== Ui && ii.splice(Ui, 1)
      }
    }
    const ri = "replayInput",
      ki = new Set([...Zi.G, ...Zi.k].filter((ii => "replayViewerOpen" !== ii && "toggleFreeCam" !== ii)));
    let ji = null;

    function ni() {
      var ii;
      return (null !== (ii = Ri.e.get("customButtons")) && void 0 !== ii ? ii : []).filter(vi.g).map((ii => ii.keycode))
    }

    function Vi() {
      return null === ji && "0" !== String(Xi.i.getItem(ri)) && (ji = new Ti({
        isInPlay: () => "inGame" === ei.c.get("gameState") && !(0, li.q)() && !(0, Wi.e)() && !(0, Di.b)(),
        isTyping: Ii.c,
        getBindings: () => ({
          ...Zi.x,
          customButtons: ni(),
          pageKeys: (0, Gi.f)()
        }),
        ignoredActions: ki,
        onBindingsChanged: ii => {
          mi.h.subscribe("customBindingsChanged", ii), Ri.e.subscribe("customButtons", ii), Ri.e.subscribeReset(ii), (0, Gi.g)(ii)
        },
        onPlayStateChanged: ii => {
          (0, Ii.g)(ii), (0, Wi.k)(ii), (0, li.C)(ii), mi.h.subscribe("appManagerUpdated|gameState", ii)
        },
        isOnGame: ii => ii instanceof Element && (0, Si.j)(ii) && !(0, Pi.j)(ii),
        now: Qi.d
      }), ji.listen(window, document)), ji
    }
  },
  42315: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      f: () => Xi,
      h: () => Ri,
      j: () => li,
      n: () => Ii,
      q: () => Pi
    });
    var ei = Ui(42322);
    const Ri = "data-camera-fade",
      Wi = "data-catches-game-presses",
      mi = "data-camera-fade-layer";

    function li(ii) {
      return ii instanceof Element && ii.hasAttribute(Wi)
    }
    let Gi = null;

    function Ii(ii) {
      Gi = ii
    }

    function vi() {
      const ii = document.createElement("div"),
        {
          style: ui
        } = ii;
      return ui.position = "absolute", ui.left = "0", ui.right = "0", ui.pointerEvents = "none", ii
    }

    function Si(ii) {
      const ui = vi();
      return ui.style[ii] = "0", ui.style.height = 100 * ei.b + "%", ui.style.background = "#000000", ui.style.pointerEvents = "auto", Pi(ui), ui
    }

    function Pi(ii) {
      ii.setAttribute(Wi, "");
      const ui = ["touchstart", "touchmove", "touchend", "touchcancel"];
      ii.addEventListener("mousedown", Zi), ii.addEventListener("contextmenu", Di);
      for (const Ui of ui) ii.addEventListener(Ui, Di);
      return () => {
        ii.removeAttribute(Wi), ii.removeEventListener("mousedown", Zi), ii.removeEventListener("contextmenu", Di);
        for (const Ui of ui) ii.removeEventListener(Ui, Di)
      }
    }

    function Di(ii) {
      ii.preventDefault(), ii.stopPropagation()
    }

    function Zi(ii) {
      Di(ii);
      const ui = document.activeElement;
      ui instanceof HTMLElement && ui !== document.body && ui.blur()
    }
    class Xi {
      constructor(ii) {
        this.getContainer = ii, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(ii, ui) {
        var Ui;
        if (!this.elements && ui <= 0) return;
        const {
          fade: ei
        } = this.getElements(), Ri = null !== (Ui = Gi) && void 0 !== Ui ? Ui : this.getContainer();
        ei.parentElement !== Ri && Ri.appendChild(ei);
        const Wi = this.markHost(ui > 0 ? Gi : null, ui >= 1);
        (ii !== this.colour || ui !== this.alpha || Wi) && (ii !== this.colour && (ei.style.background = ii), ei.style.opacity = String(ui), ei.style.display = ui > 0 ? "" : "none", this.fadeKeeperHosts(ui), this.colour = ii, this.alpha = ui)
      }
      fadeKeeperHosts(ii) {
        var ui;
        const Ui = null === (ui = this.markedHost) || void 0 === ui ? void 0 : ui.parentElement;
        if (Ui)
          for (const ei of Ui.querySelectorAll("[data-camera-keeper-host]")) ei.style.setProperty("--camera-fade-alpha", String(ii))
      }
      setLetterbox(ii, ui) {
        if (ii === this.letterbox) return;
        if (!this.elements && !ii) return;
        const {
          top: Ui,
          bottom: ei
        } = this.getElements();
        this.letterbox = ii;
        const Ri = !ui || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        Ui.style.transition = Ri, ei.style.transition = Ri, Ui.style.transform = ii ? "translateY(0)" : "translateY(-100%)", ei.style.transform = ii ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: ii
        } = this;
        ii && (this.markHost(null, !1), ii.fade.remove(), ii.top.remove(), ii.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(ii, ui) {
        var Ui;
        const ei = ii !== this.markedHost;
        if (!ei && ui === this.markedCovered) return !1;
        var Wi, mi;
        ei && (null === (Wi = this.markedHost) || void 0 === Wi || null === (mi = Wi.parentElement) || void 0 === mi || mi.removeAttribute(Ri));
        return null === ii || void 0 === ii || null === (Ui = ii.parentElement) || void 0 === Ui || Ui.setAttribute(Ri, ui ? "covered" : ""), this.markedHost = ii, this.markedCovered = ui, ei
      }
      getElements() {
        if (this.elements) return this.elements;
        const ii = Si("top"),
          ui = Si("bottom");
        ii.style.transform = "translateY(-100%)", ui.style.transform = "translateY(100%)";
        const Ui = vi();
        Ui.style.top = "0", Ui.style.bottom = "0", Ui.style.display = "none", Ui.setAttribute(mi, "");
        const ei = this.getContainer();
        return ei.appendChild(ii), ei.appendChild(ui), ii.getBoundingClientRect(), this.elements = {
          fade: Ui,
          top: ii,
          bottom: ui
        }, this.elements
      }
    }
  },
  42322: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ei,
      f: () => Ri
    });
    const ei = .12,
      Ri = 1 - 2 * ei
  },
  42811: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi,
      f: () => li,
      g: () => Gi
    });
    const ei = new Map,
      Ri = [];

    function Wi() {
      for (const ii of Ri) ii()
    }

    function mi(ii) {
      var ui;
      return ei.set(ii, (null !== (ui = ei.get(ii)) && void 0 !== ui ? ui : 0) + 1), Wi(), () => {
        const ui = ei.get(ii) - 1;
        0 === ui ? ei.delete(ii) : ei.set(ii, ui), Wi()
      }
    }

    function li() {
      return [...ei.keys()]
    }

    function Gi(ii) {
      Ri.push(ii)
    }
  },
  42813: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Xi,
      c: () => Qi,
      f: () => zi,
      j: () => vi,
      l: () => Zi,
      p: () => Pi,
      r: () => Ii,
      s: () => Di,
      w: () => Si
    });
    var ei = Ui(41550);
    const Ri = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let Wi = null,
      mi = null,
      li = null,
      Gi = Ri;

    function Ii(ii) {
      Wi = ii
    }

    function vi() {
      return Wi
    }

    function Si(ii) {
      mi = ii, Gi = null === ii ? Ri : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ri
    }

    function Pi() {
      return mi
    }

    function Di(ii) {
      li = ii
    }

    function Zi() {
      return li
    }

    function Xi() {
      var ii, ui;
      return !0 === (null === (ii = mi) || void 0 === ii || null === (ui = ii.currentViewer) || void 0 === ui ? void 0 : ui.inPlayback)
    }

    function Qi(ii, ui, Ui) {
      let Ri = "off";
      return !0 === (null === ii || void 0 === ii ? void 0 : ii.recording) ? Ri = "rec" : ui ? Ri = "busy" : !0 === (null === ii || void 0 === ii ? void 0 : ii.clipping) && (Ri = "clip"), "off" === Ri && 0 === Ui ? null : {
        recState: Ri,
        recorderMiB: Math.round(Ui / ei.h)
      }
    }

    function zi() {
      var ii, ui;
      return Qi(null !== (ii = null === (ui = mi) || void 0 === ui ? void 0 : ui.recorder.current) && void 0 !== ii ? ii : null, Gi.busy(), Gi.memoryBytes())
    }
  },
  41550: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei,
      h: () => Ri,
      k: () => Wi
    });
    const ei = 1024,
      Ri = 1024 * ei;

    function Wi(ii) {
      return (ii / Ri).toFixed(1)
    }
  },
  9887: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei,
      g: () => Wi,
      j: () => Ri,
      m: () => mi,
      n: () => Gi,
      o: () => li
    });
    const ei = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      Ri = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      Wi = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      mi = 3;

    function li(ii) {
      return void 0 === ii ? -1 : Ri.indexOf(ii)
    }

    function Gi(ii, ui) {
      return li(ui) > li(ii) ? ui : ii
    }
  },
  9900: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ei,
      e: () => Wi,
      i: () => li,
      k: () => Ii
    });
    const ei = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ii => `Key${ii}`)), ...Array.from({
        length: 10
      }, ((ii, ui) => `Digit${ui}`)), ...Array.from({
        length: 12
      }, ((ii, ui) => `F${ui+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((ii, ui) => `Numpad${ui}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      Ri = new Map(ei.map(((ii, ui) => [ii, ui])));

    function Wi(ii) {
      var ui;
      return null !== (ui = Ri.get(ii)) && void 0 !== ui ? ui : 0
    }
    const mi = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function li(ii) {
      return /^Key[A-Z]$/.test(ii) ? "letter" : /^(Digit|Numpad)\d$/.test(ii) ? "digit" : mi.has(ii) ? "symbol" : null
    }
    const Gi = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function Ii(ii) {
      return 1 << Gi.indexOf(ii)
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);