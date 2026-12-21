export const id = 165;
export const ids = [165];
export const modules = {
  38548: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => DE,
      h: () => eE,
      i: () => CE,
      m: () => UE,
      p: () => IE,
      q: () => ME,
      t: () => lE,
      x: () => LE
    });
    var uE = XE(2391);
    let OE = !1;
    const pE = [];

    function lE(EE) {
      if (EE !== OE) {
        OE = EE;
        for (const EE of pE) EE()
      }
    }

    function UE(EE) {
      pE.push(EE)
    }

    function DE() {
      return OE
    }
    const qE = new Set;

    function CE() {
      for (const EE of qE) EE()
    }

    function IE(EE) {
      return qE.add(EE), () => {
        qE.delete(EE)
      }
    }
    let cE = null;

    function LE(EE) {
      cE = EE
    }

    function ME() {
      null !== cE ? cE() : console.warn("Chat button tapped with no chat box mounted")
    }

    function eE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return OE || (0, uE.isTextEntry)(EE)
    }
  },
  12572: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE,
      g: () => pE
    });
    var uE = XE(2614);
    const OE = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      pE = EE => "string" === typeof EE.icon && "" !== EE.icon && "string" === typeof EE.keycode && OE.test(EE.keycode),
      lE = EE => "Space" === EE ? "_" : uE.h[EE]
  },
  41715: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => pE,
      f: () => lE,
      h: () => UE
    });
    let uE = !1;
    const OE = [];

    function pE() {
      return uE
    }

    function lE(EE) {
      if (uE === EE) return !1;
      uE = EE;
      for (const mE of OE) mE();
      return !0
    }

    function UE(EE) {
      OE.push(EE)
    }
  },
  42438: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE
    });
    class uE {
      constructor(EE) {
        this.events = EE, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(EE, mE) {
        if (null === EE) return this.recent.length = 0, void this.endEpisode(mE);
        if (this.sampleSum += EE, this.sampleCount++, this.recent.push(EE), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, EE), this.episode.sum += EE, this.episode.count++), this.recent.length < 5) return;
        const XE = function(EE) {
          let mE = 0;
          for (const XE of EE) mE += XE;
          return mE / EE.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? XE : Math.min(this.minWindowAvg, XE), null === this.episode && XE < 20 ? (this.episode = {
          startedAtMs: mE - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * XE,
          count: 5
        }, this.events.onEpisodeStarted(XE)) : null !== this.episode && XE >= 25 && this.endEpisode(mE)
      }
      endEpisode(EE) {
        if (null === this.episode) return;
        const {
          startedAtMs: mE,
          minFps: XE,
          sum: uE,
          count: OE
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: mE,
          durationMs: EE - mE,
          minFps: pE(XE),
          avgFps: pE(uE / OE)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: OE(this.minWindowAvg),
          fps_avg_bucket: OE(this.sampleSum / this.sampleCount)
        }
      }
    }

    function OE(EE) {
      return EE < 15 ? "<15" : EE < 30 ? "15-30" : EE < 50 ? "30-50" : "50+"
    }

    function pE(EE) {
      return Math.round(10 * EE) / 10
    }
  },
  42403: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => OE
    });
    var uE = XE(1700);

    function OE(EE) {
      if ("error" === EE.type) {
        const {
          error: mE,
          filename: XE
        } = EE;
        return mE instanceof Error && (XE.startsWith(window.location.origin) || XE.startsWith("wasm://"))
      }
      const mE = EE.reason;
      if (mE instanceof Error) {
        var XE;
        const EE = `${mE.name}: ${mE.message}`;
        return !(0, uE.q)(null !== (XE = mE.stack) && void 0 !== XE ? XE : "") && !(0, uE.k)(EE) && !(0, uE.n)(EE)
      }
      return "string" === typeof mE && !(0, uE.k)(mE)
    }
  },
  42411: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => RE
    });
    var uE = XE(25),
      OE = XE(2656),
      pE = XE(41715),
      lE = XE(33),
      UE = XE(2200),
      DE = XE(42420),
      qE = XE(38548),
      CE = XE(12572),
      IE = XE(2288),
      cE = XE(41791),
      LE = XE(3359),
      ME = XE(42423),
      eE = XE(2605),
      AE = XE(51),
      PE = XE(42353),
      oE = XE(9635),
      JE = XE(5659),
      TE = XE(69);
    const yE = [...Object.values(TE.g).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      bE = {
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
    const HE = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class hE {
      constructor(EE) {
        this.source = EE, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(oE.b.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, EE.onBindingsChanged((() => {
          this.keyTable = null
        })), EE.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(EE) {
        return zE(this.keyListeners, EE)
      }
      onUnboundKey(EE) {
        return this.onKey(((mE, XE, uE, OE, pE, lE) => {
          XE && OE && !uE && EE(mE, lE)
        }))
      }
      onActions(EE) {
        return zE(this.actionsListeners, EE)
      }
      onPointerLock(EE) {
        return zE(this.pointerLockListeners, EE)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const EE = this.source.now();
        for (const [mE, XE] of this.pointersDown) {
          if (EE - XE < JE.o) return !0;
          this.pointersDown.delete(mE)
        }
        return !1
      }
      listen(EE, mE) {
        this.doc = mE, this.typingTarget = mE.activeElement, this.typing = this.source.isTyping(mE.activeElement), this.pointerLocked = null !== mE.pointerLockElement;
        const XE = {
          capture: !0,
          passive: !0
        };
        EE.addEventListener("keydown", (EE => {
          this.updateTyping(jE(EE)), EE.isComposing || this.typing || this.keyDown(EE.code, EE.altKey || EE.ctrlKey || EE.metaKey)
        }), XE), EE.addEventListener("keyup", (EE => {
          this.typing || ("MetaLeft" === EE.code || "MetaRight" === EE.code ? this.releaseAll() : this.keyUp((0, oE.c)(EE.code)))
        }), XE);
        const uE = EE => {
          if ("pointerdown" === EE.type ? this.pointersDown.set(EE.pointerId, this.source.now()) : "pointerup" === EE.type && this.pointersDown.delete(EE.pointerId), "mouse" === EE.pointerType && EE.isTrusted) {
            const mE = ("pointerdown" === EE.type || 0 !== this.gameButtons) && this.source.isOnGame(jE(EE));
            this.setMouseButtons(EE.buttons, EE.altKey || EE.ctrlKey || EE.metaKey, mE)
          }
        };
        EE.addEventListener("pointerdown", uE, XE), EE.addEventListener("pointermove", uE, XE), EE.addEventListener("pointerup", uE, XE), EE.addEventListener("pointercancel", (EE => {
          this.pointersDown.delete(EE.pointerId)
        }), XE), EE.addEventListener("focusin", (EE => {
          this.updateTyping(jE(EE))
        }), XE), EE.addEventListener("focusout", (EE => {
          this.updateTyping(EE.relatedTarget)
        }), XE), EE.addEventListener("blur", (mE => {
          mE.target === EE && this.releaseAll()
        }), XE), mE.addEventListener("visibilitychange", (() => {
          mE.hidden && this.releaseAll()
        })), mE.addEventListener("pointerlockchange", (() => {
          const EE = null !== mE.pointerLockElement;
          if (EE !== this.pointerLocked) {
            this.pointerLocked = EE;
            const mE = this.source.now();
            for (const XE of this.pointerLockListeners) XE(EE, mE)
          }
        }))
      }
      keyDown(EE, mE) {
        const XE = (0, oE.c)(EE);
        if (0 === this.held[XE]) {
          const EE = this.source.now();
          this.press(XE, mE, EE) && this.updateActionBits(EE)
        }
      }
      keyUp(EE) {
        const mE = this.source.now();
        this.release(EE, mE) && this.updateActionBits(mE)
      }
      setMouseButtons(EE, mE, XE) {
        const uE = EE ^ this.mouseButtons;
        if (0 === uE) return;
        const OE = uE & EE;
        this.gameButtons = this.gameButtons & ~OE & EE | (XE ? OE : 0), this.mouseButtons = EE, this.mouseShortcut = mE;
        for (const [pE, lE] of HE) 0 !== (uE & pE) && (0 === (EE & pE) ? this.keyUp((0, oE.c)(lE)) : !this.typing && this.source.isInPlay() && this.keyDown(lE, mE))
      }
      reconcile() {
        const EE = this.playStateChangedAtMs,
          mE = this.typingTarget;
        if (this.updateTyping(function(EE) {
            return !1 === (null === EE || void 0 === EE ? void 0 : EE.isConnected)
          }(mE) && null !== this.doc ? this.doc.activeElement : mE), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const XE = Math.max(EE, this.lastRecordMs);
        for (let uE = 0; uE < this.held.length; uE++) {
          const EE = this.held[uE] - 1;
          EE >= 0 && 0 === (2 & EE) && (this.held[uE] = 1 + (8 | EE))
        }
        for (const [uE, OE] of HE) {
          const EE = (0, oE.c)(OE);
          0 !== (this.gameButtons & uE) && 0 === this.held[EE] && this.press(EE, this.mouseShortcut, XE)
        }
        this.updateActionBits(XE)
      }
      releaseAll() {
        this.pointersDown.clear();
        const EE = this.source.now();
        let mE = !1;
        for (let XE = 0; this.heldCount > 0 && XE < this.held.length; XE++) mE = this.release(XE, EE) || mE;
        this.mouseButtons = 0, this.gameButtons = 0, mE && this.updateActionBits(EE)
      }
      press(EE, mE, XE) {
        const uE = this.source.isInPlay(),
          OE = uE ? this.getKeyTable() : null,
          pE = null === OE || mE || 1 === OE.bound[EE],
          lE = null !== OE && 0 !== OE.actionBits[EE];
        return this.held[EE] = 1 + (pE ? 1 : 0) + (uE ? 2 : 0) + (lE ? 4 : 0), this.heldCount++, this.emit(EE, !0, pE, uE, lE, XE), lE
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(EE, mE) {
        const XE = this.held[EE];
        return 0 !== XE && (this.held[EE] = 0, this.heldCount--, this.emit(EE, !1, 0 !== (XE - 1 & 1), 0 !== (XE - 1 & 2), 0 !== (XE - 1 & 4), mE), 0 !== (XE - 1 & 10))
      }
      updateActionBits(EE) {
        let mE = 0;
        if (this.heldCount > 0) {
          const EE = this.getKeyTable().actionBits;
          for (let XE = 0; XE < this.held.length; XE++) {
            const uE = this.held[XE];
            0 !== uE && 0 !== (uE - 1 & 10) && (mE |= EE[XE])
          }
        }
        if (mE !== this.actionBits) {
          this.actionBits = mE, this.lastRecordMs = Math.max(this.lastRecordMs, EE);
          for (const XE of this.actionsListeners) XE(mE, EE)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(EE, mE) {
          const XE = new Uint8Array(oE.b.length),
            uE = new Uint16Array(oE.b.length);
          XE[0] = 1;
          for (const OE of yE) XE[(0, oE.c)(OE)] = 1;
          for (const [OE, pE] of Object.entries(EE)) {
            if (mE.has(OE)) continue;
            const EE = bE[OE],
              lE = void 0 === EE ? 0 : (0, oE.j)(EE);
            for (const mE of pE) {
              const EE = (0, oE.c)(mE);
              XE[EE] = 1, 0 !== EE && (uE[EE] |= lE)
            }
          }
          return {
            bound: XE,
            actionBits: uE
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(EE) {
        this.typingTarget = EE, this.setTyping(this.source.isTyping(EE))
      }
      setTyping(EE) {
        EE && !this.typing ? (this.typing = !0, this.releaseAll()) : !EE && this.typing && this.playStateChanged(), this.typing = EE
      }
      emit(EE, mE, XE, uE, OE, pE) {
        const lE = oE.b[EE];
        this.lastRecordMs = Math.max(this.lastRecordMs, pE);
        for (const UE of this.keyListeners) UE(lE, mE, XE, uE, OE, pE)
      }
    }

    function jE(EE) {
      var mE;
      return null !== (mE = EE.composedPath()[0]) && void 0 !== mE ? mE : EE.target
    }

    function zE(EE, mE) {
      return EE.push(mE), () => {
        const XE = EE.indexOf(mE); - 1 !== XE && EE.splice(XE, 1)
      }
    }
    const QE = "replayInput",
      SE = new Set([...eE.C, ...eE.k].filter((EE => "replayViewerOpen" !== EE && "toggleFreeCam" !== EE)));
    let iE = null;

    function sE() {
      var EE;
      return (null !== (EE = OE.d.get("customButtons")) && void 0 !== EE ? EE : []).filter(CE.g).map((EE => EE.keycode))
    }

    function RE() {
      return null === iE && "0" !== String(AE.f.getItem(QE)) && (iE = new hE({
        isInPlay: () => "inGame" === uE.e.get("gameState") && !(0, UE.v)() && !(0, pE.e)() && ! function() {
          var EE, mE;
          return !0 === (null === (EE = (0, LE.d)()) || void 0 === EE || null === (mE = EE.client) || void 0 === mE ? void 0 : mE.isReplayMode()) || (0, ME.b)()
        }(),
        isTyping: qE.h,
        getBindings: () => ({
          ...eE.v,
          customButtons: sE(),
          pageKeys: (0, DE.e)()
        }),
        ignoredActions: SE,
        onBindingsChanged: EE => {
          lE.n.subscribe("customBindingsChanged", EE), OE.d.subscribe("customButtons", EE), OE.d.subscribeReset(EE), (0, DE.h)(EE)
        },
        onPlayStateChanged: EE => {
          (0, qE.m)(EE), (0, pE.h)(EE), (0, UE.H)(EE), lE.n.subscribe("appManagerUpdated|gameState", EE)
        },
        isOnGame: EE => EE instanceof Element && (0, IE.n)(EE) && !(0, cE.m)(EE),
        now: PE.b
      }), iE.listen(window, document)), iE
    }
  },
  41791: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE,
      h: () => eE,
      j: () => OE,
      m: () => UE,
      q: () => qE,
      s: () => cE
    });
    var uE = XE(41793);
    const OE = "data-camera-fade",
      pE = "data-catches-game-presses",
      lE = "data-camera-fade-layer";

    function UE(EE) {
      return EE instanceof Element && EE.hasAttribute(pE)
    }
    let DE = null;

    function qE(EE) {
      DE = EE
    }

    function CE() {
      const EE = document.createElement("div"),
        {
          style: mE
        } = EE;
      return mE.position = "absolute", mE.left = "0", mE.right = "0", mE.pointerEvents = "none", EE
    }

    function IE(EE) {
      const mE = CE();
      return mE.style[EE] = "0", mE.style.height = 100 * uE.b + "%", mE.style.background = "#000000", mE.style.pointerEvents = "auto", cE(mE), mE
    }

    function cE(EE) {
      EE.setAttribute(pE, "");
      const mE = ["touchstart", "touchmove", "touchend", "touchcancel"];
      EE.addEventListener("mousedown", ME), EE.addEventListener("contextmenu", LE);
      for (const XE of mE) EE.addEventListener(XE, LE);
      return () => {
        EE.removeAttribute(pE), EE.removeEventListener("mousedown", ME), EE.removeEventListener("contextmenu", LE);
        for (const XE of mE) EE.removeEventListener(XE, LE)
      }
    }

    function LE(EE) {
      EE.preventDefault(), EE.stopPropagation()
    }

    function ME(EE) {
      LE(EE);
      const mE = document.activeElement;
      mE instanceof HTMLElement && mE !== document.body && mE.blur()
    }
    class eE {
      constructor(EE) {
        this.getContainer = EE, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(EE, mE) {
        var XE;
        if (!this.elements && mE <= 0) return;
        const {
          fade: uE
        } = this.getElements(), OE = null !== (XE = DE) && void 0 !== XE ? XE : this.getContainer();
        uE.parentElement !== OE && OE.appendChild(uE);
        const pE = this.markHost(mE > 0 ? DE : null, mE >= 1);
        (EE !== this.colour || mE !== this.alpha || pE) && (EE !== this.colour && (uE.style.background = EE), uE.style.opacity = String(mE), uE.style.display = mE > 0 ? "" : "none", this.fadeKeeperHosts(mE), this.colour = EE, this.alpha = mE)
      }
      fadeKeeperHosts(EE) {
        var mE;
        const XE = null === (mE = this.markedHost) || void 0 === mE ? void 0 : mE.parentElement;
        if (XE)
          for (const uE of XE.querySelectorAll("[data-camera-keeper-host]")) uE.style.setProperty("--camera-fade-alpha", String(EE))
      }
      setLetterbox(EE, mE) {
        if (EE === this.letterbox) return;
        if (!this.elements && !EE) return;
        const {
          top: XE,
          bottom: uE
        } = this.getElements();
        this.letterbox = EE;
        const OE = !mE || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        XE.style.transition = OE, uE.style.transition = OE, XE.style.transform = EE ? "translateY(0)" : "translateY(-100%)", uE.style.transform = EE ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: EE
        } = this;
        EE && (this.markHost(null, !1), EE.fade.remove(), EE.top.remove(), EE.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(EE, mE) {
        var XE;
        const uE = EE !== this.markedHost;
        if (!uE && mE === this.markedCovered) return !1;
        var pE, lE;
        uE && (null === (pE = this.markedHost) || void 0 === pE || null === (lE = pE.parentElement) || void 0 === lE || lE.removeAttribute(OE));
        return null === EE || void 0 === EE || null === (XE = EE.parentElement) || void 0 === XE || XE.setAttribute(OE, mE ? "covered" : ""), this.markedHost = EE, this.markedCovered = mE, uE
      }
      getElements() {
        if (this.elements) return this.elements;
        const EE = IE("top"),
          mE = IE("bottom");
        EE.style.transform = "translateY(-100%)", mE.style.transform = "translateY(100%)";
        const XE = CE();
        XE.style.top = "0", XE.style.bottom = "0", XE.style.display = "none", XE.setAttribute(lE, "");
        const uE = this.getContainer();
        return uE.appendChild(EE), uE.appendChild(mE), EE.getBoundingClientRect(), this.elements = {
          fade: XE,
          top: EE,
          bottom: mE
        }, this.elements
      }
    }
  },
  41793: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE,
      c: () => OE
    });
    const uE = .12,
      OE = 1 - 2 * uE
  },
  42420: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => lE,
      e: () => UE,
      h: () => DE
    });
    const uE = new Map,
      OE = [];

    function pE() {
      for (const EE of OE) EE()
    }

    function lE(EE) {
      var mE;
      return uE.set(EE, (null !== (mE = uE.get(EE)) && void 0 !== mE ? mE : 0) + 1), pE(), () => {
        const mE = uE.get(EE) - 1;
        0 === mE ? uE.delete(EE) : uE.set(EE, mE), pE()
      }
    }

    function UE() {
      return [...uE.keys()]
    }

    function DE(EE) {
      OE.push(EE)
    }
  },
  42423: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => eE,
      c: () => AE,
      e: () => PE,
      f: () => CE,
      i: () => ME,
      m: () => cE,
      n: () => qE,
      p: () => LE,
      r: () => IE
    });
    var uE = XE(41090);
    const OE = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let pE = null,
      lE = null,
      UE = null,
      DE = OE;

    function qE(EE) {
      pE = EE
    }

    function CE() {
      return pE
    }

    function IE(EE) {
      lE = EE, DE = null === EE ? OE : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OE
    }

    function cE() {
      return lE
    }

    function LE(EE) {
      UE = EE
    }

    function ME() {
      return UE
    }

    function eE() {
      var EE, mE;
      return !0 === (null === (EE = lE) || void 0 === EE || null === (mE = EE.currentViewer) || void 0 === mE ? void 0 : mE.inPlayback)
    }

    function AE(EE, mE, XE) {
      let OE = "off";
      return !0 === (null === EE || void 0 === EE ? void 0 : EE.recording) ? OE = "rec" : mE ? OE = "busy" : !0 === (null === EE || void 0 === EE ? void 0 : EE.clipping) && (OE = "clip"), "off" === OE && 0 === XE ? null : {
        recState: OE,
        recorderMiB: Math.round(XE / uE.f)
      }
    }

    function PE() {
      var EE, mE;
      return AE(null !== (EE = null === (mE = lE) || void 0 === mE ? void 0 : mE.recorder.current) && void 0 !== EE ? EE : null, DE.busy(), DE.memoryBytes())
    }
  },
  41090: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE,
      f: () => OE,
      h: () => pE
    });
    const uE = 1024,
      OE = 1024 * uE;

    function pE(EE) {
      return (EE / OE).toFixed(1)
    }
  },
  9625: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => uE,
      g: () => pE,
      j: () => OE,
      n: () => lE,
      q: () => DE,
      r: () => UE
    });
    const uE = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      OE = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      pE = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      lE = 3;

    function UE(EE) {
      return void 0 === EE ? -1 : OE.indexOf(EE)
    }

    function DE(EE, mE) {
      return UE(mE) > UE(EE) ? mE : EE
    }
  },
  9635: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE,
      c: () => pE,
      f: () => UE,
      j: () => qE
    });
    const uE = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((EE => `Key${EE}`)), ...Array.from({
        length: 10
      }, ((EE, mE) => `Digit${mE}`)), ...Array.from({
        length: 12
      }, ((EE, mE) => `F${mE+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((EE, mE) => `Numpad${mE}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      OE = new Map(uE.map(((EE, mE) => [EE, mE])));

    function pE(EE) {
      var mE;
      return null !== (mE = OE.get(EE)) && void 0 !== mE ? mE : 0
    }
    const lE = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function UE(EE) {
      return /^Key[A-Z]$/.test(EE) ? "letter" : /^(Digit|Numpad)\d$/.test(EE) ? "digit" : lE.has(EE) ? "symbol" : null
    }
    const DE = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function qE(EE) {
      return 1 << DE.indexOf(EE)
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);