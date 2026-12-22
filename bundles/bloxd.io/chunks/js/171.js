export const id = 171;
export const ids = [171];
export const modules = {
  42293: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => uF,
      g: () => GF,
      i: () => NF,
      k: () => pF,
      o: () => rF,
      q: () => JF,
      s: () => ZF,
      v: () => CF
    });
    var EF = yF(2378);
    let VF = !1;
    const UF = [];

    function ZF(FF) {
      if (FF !== VF) {
        VF = FF;
        for (const FF of UF) FF()
      }
    }

    function pF(FF) {
      UF.push(FF)
    }

    function uF() {
      return VF
    }
    const HF = new Set;

    function NF() {
      for (const FF of HF) FF()
    }

    function rF(FF) {
      return HF.add(FF), () => {
        HF.delete(FF)
      }
    }
    let AF = null;

    function CF(FF) {
      AF = FF
    }

    function JF() {
      null !== AF ? AF() : console.warn("Chat button tapped with no chat box mounted")
    }

    function GF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return VF || (0, EF.isTextEntry)(FF)
    }
  },
  12789: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      f: () => UF
    });
    var EF = yF(2618);
    const VF = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      UF = FF => "string" === typeof FF.icon && "" !== FF.icon && "string" === typeof FF.keycode && VF.test(FF.keycode),
      ZF = FF => "Space" === FF ? "_" : EF.g[FF]
  },
  42225: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF,
      c: () => ZF,
      f: () => pF
    });
    let EF = !1;
    const VF = [];

    function UF() {
      return EF
    }

    function ZF(FF) {
      if (EF === FF) return !1;
      EF = FF;
      for (const LF of VF) LF();
      return !0
    }

    function pF(FF) {
      VF.push(FF)
    }
  },
  42973: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF
    });
    class EF {
      constructor(FF) {
        this.events = FF, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(FF, LF) {
        if (null === FF) return this.recent.length = 0, void this.endEpisode(LF);
        if (this.sampleSum += FF, this.sampleCount++, this.recent.push(FF), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, FF), this.episode.sum += FF, this.episode.count++), this.recent.length < 5) return;
        const yF = function(FF) {
          let LF = 0;
          for (const yF of FF) LF += yF;
          return LF / FF.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? yF : Math.min(this.minWindowAvg, yF), null === this.episode && yF < 20 ? (this.episode = {
          startedAtMs: LF - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * yF,
          count: 5
        }, this.events.onEpisodeStarted(yF)) : null !== this.episode && yF >= 25 && this.endEpisode(LF)
      }
      endEpisode(FF) {
        if (null === this.episode) return;
        const {
          startedAtMs: LF,
          minFps: yF,
          sum: EF,
          count: VF
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: LF,
          durationMs: FF - LF,
          minFps: UF(yF),
          avgFps: UF(EF / VF)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: VF(this.minWindowAvg),
          fps_avg_bucket: VF(this.sampleSum / this.sampleCount)
        }
      }
    }

    function VF(FF) {
      return FF < 15 ? "<15" : FF < 30 ? "15-30" : FF < 50 ? "30-50" : "50+"
    }

    function UF(FF) {
      return Math.round(10 * FF) / 10
    }
  },
  42939: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF
    });
    var EF = yF(1655);

    function VF(FF) {
      if ("error" === FF.type) {
        const {
          error: LF,
          filename: yF
        } = FF;
        return LF instanceof Error && (yF.startsWith(window.location.origin) || yF.startsWith("wasm://"))
      }
      const LF = FF.reason;
      if (LF instanceof Error) {
        var yF;
        const FF = `${LF.name}: ${LF.message}`;
        return !(0, EF.n)(null !== (yF = LF.stack) && void 0 !== yF ? yF : "") && !(0, EF.i)(FF) && !(0, EF.m)(FF)
      }
      return "string" === typeof LF && !(0, EF.i)(LF)
    }
  },
  42947: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => PF
    });
    var EF = yF(15),
      VF = yF(2669),
      UF = yF(42225),
      ZF = yF(22),
      pF = yF(2172),
      uF = yF(42956),
      HF = yF(42293),
      NF = yF(12789),
      rF = yF(2269),
      AF = yF(42307),
      CF = yF(42962),
      JF = yF(2611),
      GF = yF(36),
      eF = yF(42873),
      bF = yF(9586),
      vF = yF(5716),
      QF = yF(59);
    const MF = [...Object.values(QF.h).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      wF = {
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
    const aF = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class RF {
      constructor(FF) {
        this.source = FF, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(bF.d.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, FF.onBindingsChanged((() => {
          this.keyTable = null
        })), FF.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(FF) {
        return gF(this.keyListeners, FF)
      }
      onUnboundKey(FF) {
        return this.onKey(((LF, yF, EF, VF, UF, ZF) => {
          yF && VF && !EF && FF(LF, ZF)
        }))
      }
      onActions(FF) {
        return gF(this.actionsListeners, FF)
      }
      onPointerLock(FF) {
        return gF(this.pointerLockListeners, FF)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const FF = this.source.now();
        for (const [LF, yF] of this.pointersDown) {
          if (FF - yF < vF.l) return !0;
          this.pointersDown.delete(LF)
        }
        return !1
      }
      listen(FF, LF) {
        this.doc = LF, this.typingTarget = LF.activeElement, this.typing = this.source.isTyping(LF.activeElement), this.pointerLocked = null !== LF.pointerLockElement;
        const yF = {
          capture: !0,
          passive: !0
        };
        FF.addEventListener("keydown", (FF => {
          this.updateTyping(qF(FF)), FF.isComposing || this.typing || this.keyDown(FF.code, FF.altKey || FF.ctrlKey || FF.metaKey)
        }), yF), FF.addEventListener("keyup", (FF => {
          this.typing || ("MetaLeft" === FF.code || "MetaRight" === FF.code ? this.releaseAll() : this.keyUp((0, bF.e)(FF.code)))
        }), yF);
        const EF = FF => {
          if ("pointerdown" === FF.type ? this.pointersDown.set(FF.pointerId, this.source.now()) : "pointerup" === FF.type && this.pointersDown.delete(FF.pointerId), "mouse" === FF.pointerType && FF.isTrusted) {
            const LF = ("pointerdown" === FF.type || 0 !== this.gameButtons) && this.source.isOnGame(qF(FF));
            this.setMouseButtons(FF.buttons, FF.altKey || FF.ctrlKey || FF.metaKey, LF)
          }
        };
        FF.addEventListener("pointerdown", EF, yF), FF.addEventListener("pointermove", EF, yF), FF.addEventListener("pointerup", EF, yF), FF.addEventListener("pointercancel", (FF => {
          this.pointersDown.delete(FF.pointerId)
        }), yF), FF.addEventListener("focusin", (FF => {
          this.updateTyping(qF(FF))
        }), yF), FF.addEventListener("focusout", (FF => {
          this.updateTyping(FF.relatedTarget)
        }), yF), FF.addEventListener("blur", (LF => {
          LF.target === FF && this.releaseAll()
        }), yF), LF.addEventListener("visibilitychange", (() => {
          LF.hidden && this.releaseAll()
        })), LF.addEventListener("pointerlockchange", (() => {
          const FF = null !== LF.pointerLockElement;
          if (FF !== this.pointerLocked) {
            this.pointerLocked = FF;
            const LF = this.source.now();
            for (const yF of this.pointerLockListeners) yF(FF, LF)
          }
        }))
      }
      keyDown(FF, LF) {
        const yF = (0, bF.e)(FF);
        if (0 === this.held[yF]) {
          const FF = this.source.now();
          this.press(yF, LF, FF) && this.updateActionBits(FF)
        }
      }
      keyUp(FF) {
        const LF = this.source.now();
        this.release(FF, LF) && this.updateActionBits(LF)
      }
      setMouseButtons(FF, LF, yF) {
        const EF = FF ^ this.mouseButtons;
        if (0 === EF) return;
        const VF = EF & FF;
        this.gameButtons = this.gameButtons & ~VF & FF | (yF ? VF : 0), this.mouseButtons = FF, this.mouseShortcut = LF;
        for (const [UF, ZF] of aF) 0 !== (EF & UF) && (0 === (FF & UF) ? this.keyUp((0, bF.e)(ZF)) : !this.typing && this.source.isInPlay() && this.keyDown(ZF, LF))
      }
      reconcile() {
        const FF = this.playStateChangedAtMs,
          LF = this.typingTarget;
        if (this.updateTyping(function(FF) {
            return !1 === (null === FF || void 0 === FF ? void 0 : FF.isConnected)
          }(LF) && null !== this.doc ? this.doc.activeElement : LF), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const yF = Math.max(FF, this.lastRecordMs);
        for (let EF = 0; EF < this.held.length; EF++) {
          const FF = this.held[EF] - 1;
          FF >= 0 && 0 === (2 & FF) && (this.held[EF] = 1 + (8 | FF))
        }
        for (const [EF, VF] of aF) {
          const FF = (0, bF.e)(VF);
          0 !== (this.gameButtons & EF) && 0 === this.held[FF] && this.press(FF, this.mouseShortcut, yF)
        }
        this.updateActionBits(yF)
      }
      releaseAll() {
        this.pointersDown.clear();
        const FF = this.source.now();
        let LF = !1;
        for (let yF = 0; this.heldCount > 0 && yF < this.held.length; yF++) LF = this.release(yF, FF) || LF;
        this.mouseButtons = 0, this.gameButtons = 0, LF && this.updateActionBits(FF)
      }
      press(FF, LF, yF) {
        const EF = this.source.isInPlay(),
          VF = EF ? this.getKeyTable() : null,
          UF = null === VF || LF || 1 === VF.bound[FF],
          ZF = null !== VF && 0 !== VF.actionBits[FF];
        return this.held[FF] = 1 + (UF ? 1 : 0) + (EF ? 2 : 0) + (ZF ? 4 : 0), this.heldCount++, this.emit(FF, !0, UF, EF, ZF, yF), ZF
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(FF, LF) {
        const yF = this.held[FF];
        return 0 !== yF && (this.held[FF] = 0, this.heldCount--, this.emit(FF, !1, 0 !== (yF - 1 & 1), 0 !== (yF - 1 & 2), 0 !== (yF - 1 & 4), LF), 0 !== (yF - 1 & 10))
      }
      updateActionBits(FF) {
        let LF = 0;
        if (this.heldCount > 0) {
          const FF = this.getKeyTable().actionBits;
          for (let yF = 0; yF < this.held.length; yF++) {
            const EF = this.held[yF];
            0 !== EF && 0 !== (EF - 1 & 10) && (LF |= FF[yF])
          }
        }
        if (LF !== this.actionBits) {
          this.actionBits = LF, this.lastRecordMs = Math.max(this.lastRecordMs, FF);
          for (const yF of this.actionsListeners) yF(LF, FF)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(FF, LF) {
          const yF = new Uint8Array(bF.d.length),
            EF = new Uint16Array(bF.d.length);
          yF[0] = 1;
          for (const VF of MF) yF[(0, bF.e)(VF)] = 1;
          for (const [VF, UF] of Object.entries(FF)) {
            if (LF.has(VF)) continue;
            const FF = wF[VF],
              ZF = void 0 === FF ? 0 : (0, bF.k)(FF);
            for (const LF of UF) {
              const FF = (0, bF.e)(LF);
              yF[FF] = 1, 0 !== FF && (EF[FF] |= ZF)
            }
          }
          return {
            bound: yF,
            actionBits: EF
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(FF) {
        this.typingTarget = FF, this.setTyping(this.source.isTyping(FF))
      }
      setTyping(FF) {
        FF && !this.typing ? (this.typing = !0, this.releaseAll()) : !FF && this.typing && this.playStateChanged(), this.typing = FF
      }
      emit(FF, LF, yF, EF, VF, UF) {
        const ZF = bF.d[FF];
        this.lastRecordMs = Math.max(this.lastRecordMs, UF);
        for (const pF of this.keyListeners) pF(ZF, LF, yF, EF, VF, UF)
      }
    }

    function qF(FF) {
      var LF;
      return null !== (LF = FF.composedPath()[0]) && void 0 !== LF ? LF : FF.target
    }

    function gF(FF, LF) {
      return FF.push(LF), () => {
        const yF = FF.indexOf(LF); - 1 !== yF && FF.splice(yF, 1)
      }
    }
    const fF = "replayInput",
      tF = new Set([...JF.D, ...JF.l].filter((FF => "replayViewerOpen" !== FF && "toggleFreeCam" !== FF)));
    let XF = null;

    function kF() {
      var FF;
      return (null !== (FF = VF.c.get("customButtons")) && void 0 !== FF ? FF : []).filter(NF.f).map((FF => FF.keycode))
    }

    function PF() {
      return null === XF && "0" !== String(GF.g.getItem(fF)) && (XF = new RF({
        isInPlay: () => "inGame" === EF.b.get("gameState") && !(0, pF.p)() && !(0, UF.b)() && !(0, CF.b)(),
        isTyping: HF.g,
        getBindings: () => ({
          ...JF.x,
          customButtons: kF(),
          pageKeys: (0, uF.h)()
        }),
        ignoredActions: tF,
        onBindingsChanged: FF => {
          ZF.j.subscribe("customBindingsChanged", FF), VF.c.subscribe("customButtons", FF), VF.c.subscribeReset(FF), (0, uF.j)(FF)
        },
        onPlayStateChanged: FF => {
          (0, HF.k)(FF), (0, UF.f)(FF), (0, pF.z)(FF), ZF.j.subscribe("appManagerUpdated|gameState", FF)
        },
        isOnGame: FF => FF instanceof Element && (0, rF.q)(FF) && !(0, AF.k)(FF),
        now: eF.e
      }), XF.listen(window, document)), XF
    }
  },
  42307: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      e: () => GF,
      i: () => VF,
      k: () => pF,
      n: () => HF,
      q: () => AF
    });
    var EF = yF(42312);
    const VF = "data-camera-fade",
      UF = "data-catches-game-presses",
      ZF = "data-camera-fade-layer";

    function pF(FF) {
      return FF instanceof Element && FF.hasAttribute(UF)
    }
    let uF = null;

    function HF(FF) {
      uF = FF
    }

    function NF() {
      const FF = document.createElement("div"),
        {
          style: LF
        } = FF;
      return LF.position = "absolute", LF.left = "0", LF.right = "0", LF.pointerEvents = "none", FF
    }

    function rF(FF) {
      const LF = NF();
      return LF.style[FF] = "0", LF.style.height = 100 * EF.c + "%", LF.style.background = "#000000", LF.style.pointerEvents = "auto", AF(LF), LF
    }

    function AF(FF) {
      FF.setAttribute(UF, "");
      const LF = ["touchstart", "touchmove", "touchend", "touchcancel"];
      FF.addEventListener("mousedown", JF), FF.addEventListener("contextmenu", CF);
      for (const yF of LF) FF.addEventListener(yF, CF);
      return () => {
        FF.removeAttribute(UF), FF.removeEventListener("mousedown", JF), FF.removeEventListener("contextmenu", CF);
        for (const yF of LF) FF.removeEventListener(yF, CF)
      }
    }

    function CF(FF) {
      FF.preventDefault(), FF.stopPropagation()
    }

    function JF(FF) {
      CF(FF);
      const LF = document.activeElement;
      LF instanceof HTMLElement && LF !== document.body && LF.blur()
    }
    class GF {
      constructor(FF) {
        this.getContainer = FF, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(FF, LF) {
        var yF;
        if (!this.elements && LF <= 0) return;
        const {
          fade: EF
        } = this.getElements(), VF = null !== (yF = uF) && void 0 !== yF ? yF : this.getContainer();
        EF.parentElement !== VF && VF.appendChild(EF);
        const UF = this.markHost(LF > 0 ? uF : null, LF >= 1);
        (FF !== this.colour || LF !== this.alpha || UF) && (FF !== this.colour && (EF.style.background = FF), EF.style.opacity = String(LF), EF.style.display = LF > 0 ? "" : "none", this.fadeKeeperHosts(LF), this.colour = FF, this.alpha = LF)
      }
      fadeKeeperHosts(FF) {
        var LF;
        const yF = null === (LF = this.markedHost) || void 0 === LF ? void 0 : LF.parentElement;
        if (yF)
          for (const EF of yF.querySelectorAll("[data-camera-keeper-host]")) EF.style.setProperty("--camera-fade-alpha", String(FF))
      }
      setLetterbox(FF, LF) {
        if (FF === this.letterbox) return;
        if (!this.elements && !FF) return;
        const {
          top: yF,
          bottom: EF
        } = this.getElements();
        this.letterbox = FF;
        const VF = !LF || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        yF.style.transition = VF, EF.style.transition = VF, yF.style.transform = FF ? "translateY(0)" : "translateY(-100%)", EF.style.transform = FF ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: FF
        } = this;
        FF && (this.markHost(null, !1), FF.fade.remove(), FF.top.remove(), FF.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(FF, LF) {
        var yF;
        const EF = FF !== this.markedHost;
        if (!EF && LF === this.markedCovered) return !1;
        var UF, ZF;
        EF && (null === (UF = this.markedHost) || void 0 === UF || null === (ZF = UF.parentElement) || void 0 === ZF || ZF.removeAttribute(VF));
        return null === FF || void 0 === FF || null === (yF = FF.parentElement) || void 0 === yF || yF.setAttribute(VF, LF ? "covered" : ""), this.markedHost = FF, this.markedCovered = LF, EF
      }
      getElements() {
        if (this.elements) return this.elements;
        const FF = rF("top"),
          LF = rF("bottom");
        FF.style.transform = "translateY(-100%)", LF.style.transform = "translateY(100%)";
        const yF = NF();
        yF.style.top = "0", yF.style.bottom = "0", yF.style.display = "none", yF.setAttribute(ZF, "");
        const EF = this.getContainer();
        return EF.appendChild(FF), EF.appendChild(LF), FF.getBoundingClientRect(), this.elements = {
          fade: yF,
          top: FF,
          bottom: LF
        }, this.elements
      }
    }
  },
  42312: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF,
      f: () => VF
    });
    const EF = .12,
      VF = 1 - 2 * EF
  },
  42956: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      h: () => pF,
      j: () => uF
    });
    const EF = new Map,
      VF = [];

    function UF() {
      for (const FF of VF) FF()
    }

    function ZF(FF) {
      var LF;
      return EF.set(FF, (null !== (LF = EF.get(FF)) && void 0 !== LF ? LF : 0) + 1), UF(), () => {
        const LF = EF.get(FF) - 1;
        0 === LF ? EF.delete(FF) : EF.set(FF, LF), UF()
      }
    }

    function pF() {
      return [...EF.keys()]
    }

    function uF(FF) {
      VF.push(FF)
    }
  },
  42962: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => GF,
      f: () => eF,
      j: () => bF,
      k: () => NF,
      n: () => JF,
      p: () => AF,
      t: () => HF,
      u: () => CF,
      x: () => rF
    });
    var EF = yF(41556);
    const VF = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let UF = null,
      ZF = null,
      pF = null,
      uF = VF;

    function HF(FF) {
      UF = FF
    }

    function NF() {
      return UF
    }

    function rF(FF) {
      ZF = FF, uF = null === FF ? VF : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VF
    }

    function AF() {
      return ZF
    }

    function CF(FF) {
      pF = FF
    }

    function JF() {
      return pF
    }

    function GF() {
      var FF, LF;
      return !0 === (null === (FF = ZF) || void 0 === FF || null === (LF = FF.currentViewer) || void 0 === LF ? void 0 : LF.inPlayback)
    }

    function eF(FF, LF, yF) {
      let VF = "off";
      return !0 === (null === FF || void 0 === FF ? void 0 : FF.recording) ? VF = "rec" : LF ? VF = "busy" : !0 === (null === FF || void 0 === FF ? void 0 : FF.clipping) && (VF = "clip"), "off" === VF && 0 === yF ? null : {
        recState: VF,
        recorderMiB: Math.round(yF / EF.c)
      }
    }

    function bF() {
      var FF, LF;
      return eF(null !== (FF = null === (LF = ZF) || void 0 === LF ? void 0 : LF.recorder.current) && void 0 !== FF ? FF : null, uF.busy(), uF.memoryBytes())
    }
  },
  41556: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF,
      c: () => VF,
      e: () => UF
    });
    const EF = 1024,
      VF = 1024 * EF;

    function UF(FF) {
      return (FF / VF).toFixed(1)
    }
  },
  9575: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF,
      e: () => UF,
      i: () => VF,
      m: () => ZF,
      o: () => uF,
      p: () => pF
    });
    const EF = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      VF = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      UF = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      ZF = 3;

    function pF(FF) {
      return void 0 === FF ? -1 : VF.indexOf(FF)
    }

    function uF(FF, LF) {
      return pF(LF) > pF(FF) ? LF : FF
    }
  },
  9586: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF,
      e: () => UF,
      i: () => pF,
      k: () => HF
    });
    const EF = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((FF => `Key${FF}`)), ...Array.from({
        length: 10
      }, ((FF, LF) => `Digit${LF}`)), ...Array.from({
        length: 12
      }, ((FF, LF) => `F${LF+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((FF, LF) => `Numpad${LF}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      VF = new Map(EF.map(((FF, LF) => [FF, LF])));

    function UF(FF) {
      var LF;
      return null !== (LF = VF.get(FF)) && void 0 !== LF ? LF : 0
    }
    const ZF = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function pF(FF) {
      return /^Key[A-Z]$/.test(FF) ? "letter" : /^(Digit|Numpad)\d$/.test(FF) ? "digit" : ZF.has(FF) ? "symbol" : null
    }
    const uF = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function HF(FF) {
      return 1 << uF.indexOf(FF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);