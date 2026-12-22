export const id = 171;
export const ids = [171];
export const modules = {
  42196: (II, LI, eI) => {
    eI.d(LI, {
      e: () => fI,
      g: () => cI,
      k: () => uI,
      l: () => SI,
      m: () => yI,
      p: () => vI,
      q: () => KI,
      r: () => HI
    });
    var AI = eI(2294);
    let XI = !1;
    const aI = [];

    function KI(II) {
      if (II !== XI) {
        XI = II;
        for (const II of aI) II()
      }
    }

    function SI(II) {
      aI.push(II)
    }

    function fI() {
      return XI
    }
    const GI = new Set;

    function uI() {
      for (const II of GI) II()
    }

    function yI(II) {
      return GI.add(II), () => {
        GI.delete(II)
      }
    }
    let TI = null;

    function HI(II) {
      TI = II
    }

    function vI() {
      null !== TI ? TI() : console.warn("Chat button tapped with no chat box mounted")
    }

    function cI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return XI || (0, AI.isTextEntry)(II)
    }
  },
  12625: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      g: () => aI
    });
    var AI = eI(2510);
    const XI = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      aI = II => "string" === typeof II.icon && "" !== II.icon && "string" === typeof II.keycode && XI.test(II.keycode),
      KI = II => "Space" === II ? "_" : AI.l[II]
  },
  42105: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      f: () => KI,
      h: () => SI
    });
    let AI = !1;
    const XI = [];

    function aI() {
      return AI
    }

    function KI(II) {
      if (AI === II) return !1;
      AI = II;
      for (const LI of XI) LI();
      return !0
    }

    function SI(II) {
      XI.push(II)
    }
  },
  42853: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI
    });
    class AI {
      constructor(II) {
        this.events = II, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(II, LI) {
        if (null === II) return this.recent.length = 0, void this.endEpisode(LI);
        if (this.sampleSum += II, this.sampleCount++, this.recent.push(II), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, II), this.episode.sum += II, this.episode.count++), this.recent.length < 5) return;
        const eI = function(II) {
          let LI = 0;
          for (const eI of II) LI += eI;
          return LI / II.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? eI : Math.min(this.minWindowAvg, eI), null === this.episode && eI < 20 ? (this.episode = {
          startedAtMs: LI - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * eI,
          count: 5
        }, this.events.onEpisodeStarted(eI)) : null !== this.episode && eI >= 25 && this.endEpisode(LI)
      }
      endEpisode(II) {
        if (null === this.episode) return;
        const {
          startedAtMs: LI,
          minFps: eI,
          sum: AI,
          count: XI
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: LI,
          durationMs: II - LI,
          minFps: aI(eI),
          avgFps: aI(AI / XI)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: XI(this.minWindowAvg),
          fps_avg_bucket: XI(this.sampleSum / this.sampleCount)
        }
      }
    }

    function XI(II) {
      return II < 15 ? "<15" : II < 30 ? "15-30" : II < 50 ? "30-50" : "50+"
    }

    function aI(II) {
      return Math.round(10 * II) / 10
    }
  },
  42825: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI
    });
    var AI = eI(1609);

    function XI(II) {
      if ("error" === II.type) {
        const {
          error: LI,
          filename: eI
        } = II;
        return LI instanceof Error && (eI.startsWith(window.location.origin) || eI.startsWith("wasm://"))
      }
      const LI = II.reason;
      if (LI instanceof Error) {
        var eI;
        const II = `${LI.name}: ${LI.message}`;
        return !(0, AI.o)(null !== (eI = LI.stack) && void 0 !== eI ? eI : "") && !(0, AI.k)(II) && !(0, AI.l)(II)
      }
      return "string" === typeof LI && !(0, AI.k)(LI)
    }
  },
  42830: (II, LI, eI) => {
    eI.d(LI, {
      c: () => nI
    });
    var AI = eI(26),
      XI = eI(2562),
      aI = eI(42105),
      KI = eI(29),
      SI = eI(2089),
      fI = eI(42838),
      GI = eI(42196),
      uI = eI(12625),
      yI = eI(2191),
      TI = eI(42213),
      HI = eI(42845),
      vI = eI(2502),
      cI = eI(42),
      JI = eI(42774),
      BI = eI(9444),
      hI = eI(5584),
      pI = eI(61);
    const zI = [...Object.values(pI.f).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      dI = {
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
    const CI = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class wI {
      constructor(II) {
        this.source = II, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(BI.c.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, II.onBindingsChanged((() => {
          this.keyTable = null
        })), II.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(II) {
        return UI(this.keyListeners, II)
      }
      onUnboundKey(II) {
        return this.onKey(((LI, eI, AI, XI, aI, KI) => {
          eI && XI && !AI && II(LI, KI)
        }))
      }
      onActions(II) {
        return UI(this.actionsListeners, II)
      }
      onPointerLock(II) {
        return UI(this.pointerLockListeners, II)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const II = this.source.now();
        for (const [LI, eI] of this.pointersDown) {
          if (II - eI < hI.k) return !0;
          this.pointersDown.delete(LI)
        }
        return !1
      }
      listen(II, LI) {
        this.doc = LI, this.typingTarget = LI.activeElement, this.typing = this.source.isTyping(LI.activeElement), this.pointerLocked = null !== LI.pointerLockElement;
        const eI = {
          capture: !0,
          passive: !0
        };
        II.addEventListener("keydown", (II => {
          this.updateTyping(mI(II)), II.isComposing || this.typing || this.keyDown(II.code, II.altKey || II.ctrlKey || II.metaKey)
        }), eI), II.addEventListener("keyup", (II => {
          this.typing || ("MetaLeft" === II.code || "MetaRight" === II.code ? this.releaseAll() : this.keyUp((0, BI.e)(II.code)))
        }), eI);
        const AI = II => {
          if ("pointerdown" === II.type ? this.pointersDown.set(II.pointerId, this.source.now()) : "pointerup" === II.type && this.pointersDown.delete(II.pointerId), "mouse" === II.pointerType && II.isTrusted) {
            const LI = ("pointerdown" === II.type || 0 !== this.gameButtons) && this.source.isOnGame(mI(II));
            this.setMouseButtons(II.buttons, II.altKey || II.ctrlKey || II.metaKey, LI)
          }
        };
        II.addEventListener("pointerdown", AI, eI), II.addEventListener("pointermove", AI, eI), II.addEventListener("pointerup", AI, eI), II.addEventListener("pointercancel", (II => {
          this.pointersDown.delete(II.pointerId)
        }), eI), II.addEventListener("focusin", (II => {
          this.updateTyping(mI(II))
        }), eI), II.addEventListener("focusout", (II => {
          this.updateTyping(II.relatedTarget)
        }), eI), II.addEventListener("blur", (LI => {
          LI.target === II && this.releaseAll()
        }), eI), LI.addEventListener("visibilitychange", (() => {
          LI.hidden && this.releaseAll()
        })), LI.addEventListener("pointerlockchange", (() => {
          const II = null !== LI.pointerLockElement;
          if (II !== this.pointerLocked) {
            this.pointerLocked = II;
            const LI = this.source.now();
            for (const eI of this.pointerLockListeners) eI(II, LI)
          }
        }))
      }
      keyDown(II, LI) {
        const eI = (0, BI.e)(II);
        if (0 === this.held[eI]) {
          const II = this.source.now();
          this.press(eI, LI, II) && this.updateActionBits(II)
        }
      }
      keyUp(II) {
        const LI = this.source.now();
        this.release(II, LI) && this.updateActionBits(LI)
      }
      setMouseButtons(II, LI, eI) {
        const AI = II ^ this.mouseButtons;
        if (0 === AI) return;
        const XI = AI & II;
        this.gameButtons = this.gameButtons & ~XI & II | (eI ? XI : 0), this.mouseButtons = II, this.mouseShortcut = LI;
        for (const [aI, KI] of CI) 0 !== (AI & aI) && (0 === (II & aI) ? this.keyUp((0, BI.e)(KI)) : !this.typing && this.source.isInPlay() && this.keyDown(KI, LI))
      }
      reconcile() {
        const II = this.playStateChangedAtMs,
          LI = this.typingTarget;
        if (this.updateTyping(function(II) {
            return !1 === (null === II || void 0 === II ? void 0 : II.isConnected)
          }(LI) && null !== this.doc ? this.doc.activeElement : LI), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const eI = Math.max(II, this.lastRecordMs);
        for (let AI = 0; AI < this.held.length; AI++) {
          const II = this.held[AI] - 1;
          II >= 0 && 0 === (2 & II) && (this.held[AI] = 1 + (8 | II))
        }
        for (const [AI, XI] of CI) {
          const II = (0, BI.e)(XI);
          0 !== (this.gameButtons & AI) && 0 === this.held[II] && this.press(II, this.mouseShortcut, eI)
        }
        this.updateActionBits(eI)
      }
      releaseAll() {
        this.pointersDown.clear();
        const II = this.source.now();
        let LI = !1;
        for (let eI = 0; this.heldCount > 0 && eI < this.held.length; eI++) LI = this.release(eI, II) || LI;
        this.mouseButtons = 0, this.gameButtons = 0, LI && this.updateActionBits(II)
      }
      press(II, LI, eI) {
        const AI = this.source.isInPlay(),
          XI = AI ? this.getKeyTable() : null,
          aI = null === XI || LI || 1 === XI.bound[II],
          KI = null !== XI && 0 !== XI.actionBits[II];
        return this.held[II] = 1 + (aI ? 1 : 0) + (AI ? 2 : 0) + (KI ? 4 : 0), this.heldCount++, this.emit(II, !0, aI, AI, KI, eI), KI
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(II, LI) {
        const eI = this.held[II];
        return 0 !== eI && (this.held[II] = 0, this.heldCount--, this.emit(II, !1, 0 !== (eI - 1 & 1), 0 !== (eI - 1 & 2), 0 !== (eI - 1 & 4), LI), 0 !== (eI - 1 & 10))
      }
      updateActionBits(II) {
        let LI = 0;
        if (this.heldCount > 0) {
          const II = this.getKeyTable().actionBits;
          for (let eI = 0; eI < this.held.length; eI++) {
            const AI = this.held[eI];
            0 !== AI && 0 !== (AI - 1 & 10) && (LI |= II[eI])
          }
        }
        if (LI !== this.actionBits) {
          this.actionBits = LI, this.lastRecordMs = Math.max(this.lastRecordMs, II);
          for (const eI of this.actionsListeners) eI(LI, II)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(II, LI) {
          const eI = new Uint8Array(BI.c.length),
            AI = new Uint16Array(BI.c.length);
          eI[0] = 1;
          for (const XI of zI) eI[(0, BI.e)(XI)] = 1;
          for (const [XI, aI] of Object.entries(II)) {
            if (LI.has(XI)) continue;
            const II = dI[XI],
              KI = void 0 === II ? 0 : (0, BI.l)(II);
            for (const LI of aI) {
              const II = (0, BI.e)(LI);
              eI[II] = 1, 0 !== II && (AI[II] |= KI)
            }
          }
          return {
            bound: eI,
            actionBits: AI
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(II) {
        this.typingTarget = II, this.setTyping(this.source.isTyping(II))
      }
      setTyping(II) {
        II && !this.typing ? (this.typing = !0, this.releaseAll()) : !II && this.typing && this.playStateChanged(), this.typing = II
      }
      emit(II, LI, eI, AI, XI, aI) {
        const KI = BI.c[II];
        this.lastRecordMs = Math.max(this.lastRecordMs, aI);
        for (const SI of this.keyListeners) SI(KI, LI, eI, AI, XI, aI)
      }
    }

    function mI(II) {
      var LI;
      return null !== (LI = II.composedPath()[0]) && void 0 !== LI ? LI : II.target
    }

    function UI(II, LI) {
      return II.push(LI), () => {
        const eI = II.indexOf(LI); - 1 !== eI && II.splice(eI, 1)
      }
    }
    const sI = "replayInput",
      WI = new Set([...vI.D, ...vI.k].filter((II => "replayViewerOpen" !== II && "toggleFreeCam" !== II)));
    let FI = null;

    function lI() {
      var II;
      return (null !== (II = XI.c.get("customButtons")) && void 0 !== II ? II : []).filter(uI.g).map((II => II.keycode))
    }

    function nI() {
      return null === FI && "0" !== String(cI.g.getItem(sI)) && (FI = new wI({
        isInPlay: () => "inGame" === AI.e.get("gameState") && !(0, SI.x)() && !(0, aI.d)() && !(0, HI.c)(),
        isTyping: GI.g,
        getBindings: () => ({
          ...vI.y,
          customButtons: lI(),
          pageKeys: (0, fI.d)()
        }),
        ignoredActions: WI,
        onBindingsChanged: II => {
          KI.i.subscribe("customBindingsChanged", II), XI.c.subscribe("customButtons", II), XI.c.subscribeReset(II), (0, fI.g)(II)
        },
        onPlayStateChanged: II => {
          (0, GI.l)(II), (0, aI.h)(II), (0, SI.M)(II), KI.i.subscribe("appManagerUpdated|gameState", II)
        },
        isOnGame: II => II instanceof Element && (0, yI.n)(II) && !(0, TI.l)(II),
        now: JI.c
      }), FI.listen(window, document)), FI
    }
  },
  42213: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      e: () => cI,
      i: () => XI,
      l: () => SI,
      o: () => GI,
      q: () => TI
    });
    var AI = eI(42219);
    const XI = "data-camera-fade",
      aI = "data-catches-game-presses",
      KI = "data-camera-fade-layer";

    function SI(II) {
      return II instanceof Element && II.hasAttribute(aI)
    }
    let fI = null;

    function GI(II) {
      fI = II
    }

    function uI() {
      const II = document.createElement("div"),
        {
          style: LI
        } = II;
      return LI.position = "absolute", LI.left = "0", LI.right = "0", LI.pointerEvents = "none", II
    }

    function yI(II) {
      const LI = uI();
      return LI.style[II] = "0", LI.style.height = 100 * AI.d + "%", LI.style.background = "#000000", LI.style.pointerEvents = "auto", TI(LI), LI
    }

    function TI(II) {
      II.setAttribute(aI, "");
      const LI = ["touchstart", "touchmove", "touchend", "touchcancel"];
      II.addEventListener("mousedown", vI), II.addEventListener("contextmenu", HI);
      for (const eI of LI) II.addEventListener(eI, HI);
      return () => {
        II.removeAttribute(aI), II.removeEventListener("mousedown", vI), II.removeEventListener("contextmenu", HI);
        for (const eI of LI) II.removeEventListener(eI, HI)
      }
    }

    function HI(II) {
      II.preventDefault(), II.stopPropagation()
    }

    function vI(II) {
      HI(II);
      const LI = document.activeElement;
      LI instanceof HTMLElement && LI !== document.body && LI.blur()
    }
    class cI {
      constructor(II) {
        this.getContainer = II, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(II, LI) {
        var eI;
        if (!this.elements && LI <= 0) return;
        const {
          fade: AI
        } = this.getElements(), XI = null !== (eI = fI) && void 0 !== eI ? eI : this.getContainer();
        AI.parentElement !== XI && XI.appendChild(AI);
        const aI = this.markHost(LI > 0 ? fI : null, LI >= 1);
        (II !== this.colour || LI !== this.alpha || aI) && (II !== this.colour && (AI.style.background = II), AI.style.opacity = String(LI), AI.style.display = LI > 0 ? "" : "none", this.fadeKeeperHosts(LI), this.colour = II, this.alpha = LI)
      }
      fadeKeeperHosts(II) {
        var LI;
        const eI = null === (LI = this.markedHost) || void 0 === LI ? void 0 : LI.parentElement;
        if (eI)
          for (const AI of eI.querySelectorAll("[data-camera-keeper-host]")) AI.style.setProperty("--camera-fade-alpha", String(II))
      }
      setLetterbox(II, LI) {
        if (II === this.letterbox) return;
        if (!this.elements && !II) return;
        const {
          top: eI,
          bottom: AI
        } = this.getElements();
        this.letterbox = II;
        const XI = !LI || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        eI.style.transition = XI, AI.style.transition = XI, eI.style.transform = II ? "translateY(0)" : "translateY(-100%)", AI.style.transform = II ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: II
        } = this;
        II && (this.markHost(null, !1), II.fade.remove(), II.top.remove(), II.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(II, LI) {
        var eI;
        const AI = II !== this.markedHost;
        if (!AI && LI === this.markedCovered) return !1;
        var aI, KI;
        AI && (null === (aI = this.markedHost) || void 0 === aI || null === (KI = aI.parentElement) || void 0 === KI || KI.removeAttribute(XI));
        return null === II || void 0 === II || null === (eI = II.parentElement) || void 0 === eI || eI.setAttribute(XI, LI ? "covered" : ""), this.markedHost = II, this.markedCovered = LI, AI
      }
      getElements() {
        if (this.elements) return this.elements;
        const II = yI("top"),
          LI = yI("bottom");
        II.style.transform = "translateY(-100%)", LI.style.transform = "translateY(100%)";
        const eI = uI();
        eI.style.top = "0", eI.style.bottom = "0", eI.style.display = "none", eI.setAttribute(KI, "");
        const AI = this.getContainer();
        return AI.appendChild(II), AI.appendChild(LI), II.getBoundingClientRect(), this.elements = {
          fade: eI,
          top: II,
          bottom: LI
        }, this.elements
      }
    }
  },
  42219: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI,
      g: () => XI
    });
    const AI = .12,
      XI = 1 - 2 * AI
  },
  42838: (II, LI, eI) => {
    eI.d(LI, {
      c: () => KI,
      d: () => SI,
      g: () => fI
    });
    const AI = new Map,
      XI = [];

    function aI() {
      for (const II of XI) II()
    }

    function KI(II) {
      var LI;
      return AI.set(II, (null !== (LI = AI.get(II)) && void 0 !== LI ? LI : 0) + 1), aI(), () => {
        const LI = AI.get(II) - 1;
        0 === LI ? AI.delete(II) : AI.set(II, LI), aI()
      }
    }

    function SI() {
      return [...AI.keys()]
    }

    function fI(II) {
      XI.push(II)
    }
  },
  42845: (II, LI, eI) => {
    eI.d(LI, {
      c: () => cI,
      d: () => JI,
      f: () => BI,
      j: () => uI,
      m: () => vI,
      o: () => TI,
      q: () => GI,
      s: () => HI,
      u: () => yI
    });
    var AI = eI(41442);
    const XI = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let aI = null,
      KI = null,
      SI = null,
      fI = XI;

    function GI(II) {
      aI = II
    }

    function uI() {
      return aI
    }

    function yI(II) {
      KI = II, fI = null === II ? XI : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XI
    }

    function TI() {
      return KI
    }

    function HI(II) {
      SI = II
    }

    function vI() {
      return SI
    }

    function cI() {
      var II, LI;
      return !0 === (null === (II = KI) || void 0 === II || null === (LI = II.currentViewer) || void 0 === LI ? void 0 : LI.inPlayback)
    }

    function JI(II, LI, eI) {
      let XI = "off";
      return !0 === (null === II || void 0 === II ? void 0 : II.recording) ? XI = "rec" : LI ? XI = "busy" : !0 === (null === II || void 0 === II ? void 0 : II.clipping) && (XI = "clip"), "off" === XI && 0 === eI ? null : {
        recState: XI,
        recorderMiB: Math.round(eI / AI.g)
      }
    }

    function BI() {
      var II, LI;
      return JI(null !== (II = null === (LI = KI) || void 0 === LI ? void 0 : LI.recorder.current) && void 0 !== II ? II : null, fI.busy(), fI.memoryBytes())
    }
  },
  41442: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI,
      g: () => XI,
      i: () => aI
    });
    const AI = 1024,
      XI = 1024 * AI;

    function aI(II) {
      return (II / XI).toFixed(1)
    }
  },
  9437: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI,
      h: () => aI,
      k: () => XI,
      o: () => KI,
      s: () => fI,
      t: () => SI
    });
    const AI = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      XI = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      aI = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      KI = 3;

    function SI(II) {
      return void 0 === II ? -1 : XI.indexOf(II)
    }

    function fI(II, LI) {
      return SI(LI) > SI(II) ? LI : II
    }
  },
  9444: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI,
      e: () => aI,
      h: () => SI,
      l: () => GI
    });
    const AI = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((II => `Key${II}`)), ...Array.from({
        length: 10
      }, ((II, LI) => `Digit${LI}`)), ...Array.from({
        length: 12
      }, ((II, LI) => `F${LI+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((II, LI) => `Numpad${LI}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      XI = new Map(AI.map(((II, LI) => [II, LI])));

    function aI(II) {
      var LI;
      return null !== (LI = XI.get(II)) && void 0 !== LI ? LI : 0
    }
    const KI = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function SI(II) {
      return /^Key[A-Z]$/.test(II) ? "letter" : /^(Digit|Numpad)\d$/.test(II) ? "digit" : KI.has(II) ? "symbol" : null
    }
    const fI = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function GI(II) {
      return 1 << fI.indexOf(II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);