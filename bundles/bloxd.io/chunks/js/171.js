export const id = 171;
export const ids = [171];
export const modules = {
  42183: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Jk,
      f: () => Xk,
      g: () => Zk,
      h: () => Hk,
      i: () => jk,
      m: () => ek,
      o: () => xk,
      p: () => nk
    });
    var Qk = Gk(2300);
    let hk = !1;
    const ck = [];

    function xk(kk) {
      if (kk !== hk) {
        hk = kk;
        for (const kk of ck) kk()
      }
    }

    function Hk(kk) {
      ck.push(kk)
    }

    function Jk() {
      return hk
    }
    const dk = new Set;

    function Zk() {
      for (const kk of dk) kk()
    }

    function jk(kk) {
      return dk.add(kk), () => {
        dk.delete(kk)
      }
    }
    let Mk = null;

    function nk(kk) {
      Mk = kk
    }

    function ek() {
      null !== Mk ? Mk() : console.warn("Chat button tapped with no chat box mounted")
    }

    function Xk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return hk || (0, Qk.isTextEntry)(kk)
    }
  },
  12807: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      h: () => ck
    });
    var Qk = Gk(2563);
    const hk = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      ck = kk => "string" === typeof kk.icon && "" !== kk.icon && "string" === typeof kk.keycode && hk.test(kk.keycode),
      xk = kk => "Space" === kk ? "_" : Qk.i[kk]
  },
  42099: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ck,
      g: () => xk,
      i: () => Hk
    });
    let Qk = !1;
    const hk = [];

    function ck() {
      return Qk
    }

    function xk(kk) {
      if (Qk === kk) return !1;
      Qk = kk;
      for (const mk of hk) mk();
      return !0
    }

    function Hk(kk) {
      hk.push(kk)
    }
  },
  42871: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk
    });
    class Qk {
      constructor(kk) {
        this.events = kk, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(kk, mk) {
        if (null === kk) return this.recent.length = 0, void this.endEpisode(mk);
        if (this.sampleSum += kk, this.sampleCount++, this.recent.push(kk), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, kk), this.episode.sum += kk, this.episode.count++), this.recent.length < 5) return;
        const Gk = function(kk) {
          let mk = 0;
          for (const Gk of kk) mk += Gk;
          return mk / kk.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? Gk : Math.min(this.minWindowAvg, Gk), null === this.episode && Gk < 20 ? (this.episode = {
          startedAtMs: mk - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * Gk,
          count: 5
        }, this.events.onEpisodeStarted(Gk)) : null !== this.episode && Gk >= 25 && this.endEpisode(mk)
      }
      endEpisode(kk) {
        if (null === this.episode) return;
        const {
          startedAtMs: mk,
          minFps: Gk,
          sum: Qk,
          count: hk
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: mk,
          durationMs: kk - mk,
          minFps: ck(Gk),
          avgFps: ck(Qk / hk)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: hk(this.minWindowAvg),
          fps_avg_bucket: hk(this.sampleSum / this.sampleCount)
        }
      }
    }

    function hk(kk) {
      return kk < 15 ? "<15" : kk < 30 ? "15-30" : kk < 50 ? "30-50" : "50+"
    }

    function ck(kk) {
      return Math.round(10 * kk) / 10
    }
  },
  42847: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk
    });
    var Qk = Gk(1600);

    function hk(kk) {
      if ("error" === kk.type) {
        const {
          error: mk,
          filename: Gk
        } = kk;
        return mk instanceof Error && (Gk.startsWith(window.location.origin) || Gk.startsWith("wasm://"))
      }
      const mk = kk.reason;
      if (mk instanceof Error) {
        var Gk;
        const kk = `${mk.name}: ${mk.message}`;
        return !(0, Qk.o)(null !== (Gk = mk.stack) && void 0 !== Gk ? Gk : "") && !(0, Qk.k)(kk) && !(0, Qk.n)(kk)
      }
      return "string" === typeof mk && !(0, Qk.k)(mk)
    }
  },
  42850: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => uk
    });
    var Qk = Gk(19),
      hk = Gk(2600),
      ck = Gk(42099),
      xk = Gk(27),
      Hk = Gk(2113),
      Jk = Gk(42852),
      dk = Gk(42183),
      Zk = Gk(12807),
      jk = Gk(2202),
      Mk = Gk(42195),
      nk = Gk(42860),
      ek = Gk(2560),
      Xk = Gk(39),
      Uk = Gk(42802),
      gk = Gk(9655),
      lk = Gk(5744),
      pk = Gk(60);
    const qk = [...Object.values(pk.j).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      Ck = {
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
    const Rk = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class Pk {
      constructor(kk) {
        this.source = kk, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(gk.e.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, kk.onBindingsChanged((() => {
          this.keyTable = null
        })), kk.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(kk) {
        return ik(this.keyListeners, kk)
      }
      onUnboundKey(kk) {
        return this.onKey(((mk, Gk, Qk, hk, ck, xk) => {
          Gk && hk && !Qk && kk(mk, xk)
        }))
      }
      onActions(kk) {
        return ik(this.actionsListeners, kk)
      }
      onPointerLock(kk) {
        return ik(this.pointerLockListeners, kk)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const kk = this.source.now();
        for (const [mk, Gk] of this.pointersDown) {
          if (kk - Gk < lk.j) return !0;
          this.pointersDown.delete(mk)
        }
        return !1
      }
      listen(kk, mk) {
        this.doc = mk, this.typingTarget = mk.activeElement, this.typing = this.source.isTyping(mk.activeElement), this.pointerLocked = null !== mk.pointerLockElement;
        const Gk = {
          capture: !0,
          passive: !0
        };
        kk.addEventListener("keydown", (kk => {
          this.updateTyping(Lk(kk)), kk.isComposing || this.typing || this.keyDown(kk.code, kk.altKey || kk.ctrlKey || kk.metaKey)
        }), Gk), kk.addEventListener("keyup", (kk => {
          this.typing || ("MetaLeft" === kk.code || "MetaRight" === kk.code ? this.releaseAll() : this.keyUp((0, gk.h)(kk.code)))
        }), Gk);
        const Qk = kk => {
          if ("pointerdown" === kk.type ? this.pointersDown.set(kk.pointerId, this.source.now()) : "pointerup" === kk.type && this.pointersDown.delete(kk.pointerId), "mouse" === kk.pointerType && kk.isTrusted) {
            const mk = ("pointerdown" === kk.type || 0 !== this.gameButtons) && this.source.isOnGame(Lk(kk));
            this.setMouseButtons(kk.buttons, kk.altKey || kk.ctrlKey || kk.metaKey, mk)
          }
        };
        kk.addEventListener("pointerdown", Qk, Gk), kk.addEventListener("pointermove", Qk, Gk), kk.addEventListener("pointerup", Qk, Gk), kk.addEventListener("pointercancel", (kk => {
          this.pointersDown.delete(kk.pointerId)
        }), Gk), kk.addEventListener("focusin", (kk => {
          this.updateTyping(Lk(kk))
        }), Gk), kk.addEventListener("focusout", (kk => {
          this.updateTyping(kk.relatedTarget)
        }), Gk), kk.addEventListener("blur", (mk => {
          mk.target === kk && this.releaseAll()
        }), Gk), mk.addEventListener("visibilitychange", (() => {
          mk.hidden && this.releaseAll()
        })), mk.addEventListener("pointerlockchange", (() => {
          const kk = null !== mk.pointerLockElement;
          if (kk !== this.pointerLocked) {
            this.pointerLocked = kk;
            const mk = this.source.now();
            for (const Gk of this.pointerLockListeners) Gk(kk, mk)
          }
        }))
      }
      keyDown(kk, mk) {
        const Gk = (0, gk.h)(kk);
        if (0 === this.held[Gk]) {
          const kk = this.source.now();
          this.press(Gk, mk, kk) && this.updateActionBits(kk)
        }
      }
      keyUp(kk) {
        const mk = this.source.now();
        this.release(kk, mk) && this.updateActionBits(mk)
      }
      setMouseButtons(kk, mk, Gk) {
        const Qk = kk ^ this.mouseButtons;
        if (0 === Qk) return;
        const hk = Qk & kk;
        this.gameButtons = this.gameButtons & ~hk & kk | (Gk ? hk : 0), this.mouseButtons = kk, this.mouseShortcut = mk;
        for (const [ck, xk] of Rk) 0 !== (Qk & ck) && (0 === (kk & ck) ? this.keyUp((0, gk.h)(xk)) : !this.typing && this.source.isInPlay() && this.keyDown(xk, mk))
      }
      reconcile() {
        const kk = this.playStateChangedAtMs,
          mk = this.typingTarget;
        if (this.updateTyping(function(kk) {
            return !1 === (null === kk || void 0 === kk ? void 0 : kk.isConnected)
          }(mk) && null !== this.doc ? this.doc.activeElement : mk), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const Gk = Math.max(kk, this.lastRecordMs);
        for (let Qk = 0; Qk < this.held.length; Qk++) {
          const kk = this.held[Qk] - 1;
          kk >= 0 && 0 === (2 & kk) && (this.held[Qk] = 1 + (8 | kk))
        }
        for (const [Qk, hk] of Rk) {
          const kk = (0, gk.h)(hk);
          0 !== (this.gameButtons & Qk) && 0 === this.held[kk] && this.press(kk, this.mouseShortcut, Gk)
        }
        this.updateActionBits(Gk)
      }
      releaseAll() {
        this.pointersDown.clear();
        const kk = this.source.now();
        let mk = !1;
        for (let Gk = 0; this.heldCount > 0 && Gk < this.held.length; Gk++) mk = this.release(Gk, kk) || mk;
        this.mouseButtons = 0, this.gameButtons = 0, mk && this.updateActionBits(kk)
      }
      press(kk, mk, Gk) {
        const Qk = this.source.isInPlay(),
          hk = Qk ? this.getKeyTable() : null,
          ck = null === hk || mk || 1 === hk.bound[kk],
          xk = null !== hk && 0 !== hk.actionBits[kk];
        return this.held[kk] = 1 + (ck ? 1 : 0) + (Qk ? 2 : 0) + (xk ? 4 : 0), this.heldCount++, this.emit(kk, !0, ck, Qk, xk, Gk), xk
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(kk, mk) {
        const Gk = this.held[kk];
        return 0 !== Gk && (this.held[kk] = 0, this.heldCount--, this.emit(kk, !1, 0 !== (Gk - 1 & 1), 0 !== (Gk - 1 & 2), 0 !== (Gk - 1 & 4), mk), 0 !== (Gk - 1 & 10))
      }
      updateActionBits(kk) {
        let mk = 0;
        if (this.heldCount > 0) {
          const kk = this.getKeyTable().actionBits;
          for (let Gk = 0; Gk < this.held.length; Gk++) {
            const Qk = this.held[Gk];
            0 !== Qk && 0 !== (Qk - 1 & 10) && (mk |= kk[Gk])
          }
        }
        if (mk !== this.actionBits) {
          this.actionBits = mk, this.lastRecordMs = Math.max(this.lastRecordMs, kk);
          for (const Gk of this.actionsListeners) Gk(mk, kk)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(kk, mk) {
          const Gk = new Uint8Array(gk.e.length),
            Qk = new Uint16Array(gk.e.length);
          Gk[0] = 1;
          for (const hk of qk) Gk[(0, gk.h)(hk)] = 1;
          for (const [hk, ck] of Object.entries(kk)) {
            if (mk.has(hk)) continue;
            const kk = Ck[hk],
              xk = void 0 === kk ? 0 : (0, gk.n)(kk);
            for (const mk of ck) {
              const kk = (0, gk.h)(mk);
              Gk[kk] = 1, 0 !== kk && (Qk[kk] |= xk)
            }
          }
          return {
            bound: Gk,
            actionBits: Qk
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(kk) {
        this.typingTarget = kk, this.setTyping(this.source.isTyping(kk))
      }
      setTyping(kk) {
        kk && !this.typing ? (this.typing = !0, this.releaseAll()) : !kk && this.typing && this.playStateChanged(), this.typing = kk
      }
      emit(kk, mk, Gk, Qk, hk, ck) {
        const xk = gk.e[kk];
        this.lastRecordMs = Math.max(this.lastRecordMs, ck);
        for (const Hk of this.keyListeners) Hk(xk, mk, Gk, Qk, hk, ck)
      }
    }

    function Lk(kk) {
      var mk;
      return null !== (mk = kk.composedPath()[0]) && void 0 !== mk ? mk : kk.target
    }

    function ik(kk, mk) {
      return kk.push(mk), () => {
        const Gk = kk.indexOf(mk); - 1 !== Gk && kk.splice(Gk, 1)
      }
    }
    const Ik = "replayInput",
      Tk = new Set([...ek.H, ...ek.n].filter((kk => "replayViewerOpen" !== kk && "toggleFreeCam" !== kk)));
    let vk = null;

    function Sk() {
      var kk;
      return (null !== (kk = hk.c.get("customButtons")) && void 0 !== kk ? kk : []).filter(Zk.h).map((kk => kk.keycode))
    }

    function uk() {
      return null === vk && "0" !== String(Xk.j.getItem(Ik)) && (vk = new Pk({
        isInPlay: () => "inGame" === Qk.b.get("gameState") && !(0, Hk.p)() && !(0, ck.d)() && !(0, nk.b)(),
        isTyping: dk.f,
        getBindings: () => ({
          ...ek.A,
          customButtons: Sk(),
          pageKeys: (0, Jk.g)()
        }),
        ignoredActions: Tk,
        onBindingsChanged: kk => {
          xk.l.subscribe("customBindingsChanged", kk), hk.c.subscribe("customButtons", kk), hk.c.subscribeReset(kk), (0, Jk.j)(kk)
        },
        onPlayStateChanged: kk => {
          (0, dk.h)(kk), (0, ck.i)(kk), (0, Hk.A)(kk), xk.l.subscribe("appManagerUpdated|gameState", kk)
        },
        isOnGame: kk => kk instanceof Element && (0, jk.k)(kk) && !(0, Mk.l)(kk),
        now: Uk.e
      }), vk.listen(window, document)), vk
    }
  },
  42195: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      h: () => Xk,
      j: () => hk,
      l: () => Hk,
      p: () => dk,
      t: () => Mk
    });
    var Qk = Gk(42199);
    const hk = "data-camera-fade",
      ck = "data-catches-game-presses",
      xk = "data-camera-fade-layer";

    function Hk(kk) {
      return kk instanceof Element && kk.hasAttribute(ck)
    }
    let Jk = null;

    function dk(kk) {
      Jk = kk
    }

    function Zk() {
      const kk = document.createElement("div"),
        {
          style: mk
        } = kk;
      return mk.position = "absolute", mk.left = "0", mk.right = "0", mk.pointerEvents = "none", kk
    }

    function jk(kk) {
      const mk = Zk();
      return mk.style[kk] = "0", mk.style.height = 100 * Qk.e + "%", mk.style.background = "#000000", mk.style.pointerEvents = "auto", Mk(mk), mk
    }

    function Mk(kk) {
      kk.setAttribute(ck, "");
      const mk = ["touchstart", "touchmove", "touchend", "touchcancel"];
      kk.addEventListener("mousedown", ek), kk.addEventListener("contextmenu", nk);
      for (const Gk of mk) kk.addEventListener(Gk, nk);
      return () => {
        kk.removeAttribute(ck), kk.removeEventListener("mousedown", ek), kk.removeEventListener("contextmenu", nk);
        for (const Gk of mk) kk.removeEventListener(Gk, nk)
      }
    }

    function nk(kk) {
      kk.preventDefault(), kk.stopPropagation()
    }

    function ek(kk) {
      nk(kk);
      const mk = document.activeElement;
      mk instanceof HTMLElement && mk !== document.body && mk.blur()
    }
    class Xk {
      constructor(kk) {
        this.getContainer = kk, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(kk, mk) {
        var Gk;
        if (!this.elements && mk <= 0) return;
        const {
          fade: Qk
        } = this.getElements(), hk = null !== (Gk = Jk) && void 0 !== Gk ? Gk : this.getContainer();
        Qk.parentElement !== hk && hk.appendChild(Qk);
        const ck = this.markHost(mk > 0 ? Jk : null, mk >= 1);
        (kk !== this.colour || mk !== this.alpha || ck) && (kk !== this.colour && (Qk.style.background = kk), Qk.style.opacity = String(mk), Qk.style.display = mk > 0 ? "" : "none", this.fadeKeeperHosts(mk), this.colour = kk, this.alpha = mk)
      }
      fadeKeeperHosts(kk) {
        var mk;
        const Gk = null === (mk = this.markedHost) || void 0 === mk ? void 0 : mk.parentElement;
        if (Gk)
          for (const Qk of Gk.querySelectorAll("[data-camera-keeper-host]")) Qk.style.setProperty("--camera-fade-alpha", String(kk))
      }
      setLetterbox(kk, mk) {
        if (kk === this.letterbox) return;
        if (!this.elements && !kk) return;
        const {
          top: Gk,
          bottom: Qk
        } = this.getElements();
        this.letterbox = kk;
        const hk = !mk || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        Gk.style.transition = hk, Qk.style.transition = hk, Gk.style.transform = kk ? "translateY(0)" : "translateY(-100%)", Qk.style.transform = kk ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: kk
        } = this;
        kk && (this.markHost(null, !1), kk.fade.remove(), kk.top.remove(), kk.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(kk, mk) {
        var Gk;
        const Qk = kk !== this.markedHost;
        if (!Qk && mk === this.markedCovered) return !1;
        var ck, xk;
        Qk && (null === (ck = this.markedHost) || void 0 === ck || null === (xk = ck.parentElement) || void 0 === xk || xk.removeAttribute(hk));
        return null === kk || void 0 === kk || null === (Gk = kk.parentElement) || void 0 === Gk || Gk.setAttribute(hk, mk ? "covered" : ""), this.markedHost = kk, this.markedCovered = mk, Qk
      }
      getElements() {
        if (this.elements) return this.elements;
        const kk = jk("top"),
          mk = jk("bottom");
        kk.style.transform = "translateY(-100%)", mk.style.transform = "translateY(100%)";
        const Gk = Zk();
        Gk.style.top = "0", Gk.style.bottom = "0", Gk.style.display = "none", Gk.setAttribute(xk, "");
        const Qk = this.getContainer();
        return Qk.appendChild(kk), Qk.appendChild(mk), kk.getBoundingClientRect(), this.elements = {
          fade: Gk,
          top: kk,
          bottom: mk
        }, this.elements
      }
    }
  },
  42199: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk,
      i: () => hk
    });
    const Qk = .12,
      hk = 1 - 2 * Qk
  },
  42852: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      g: () => Hk,
      j: () => Jk
    });
    const Qk = new Map,
      hk = [];

    function ck() {
      for (const kk of hk) kk()
    }

    function xk(kk) {
      var mk;
      return Qk.set(kk, (null !== (mk = Qk.get(kk)) && void 0 !== mk ? mk : 0) + 1), ck(), () => {
        const mk = Qk.get(kk) - 1;
        0 === mk ? Qk.delete(kk) : Qk.set(kk, mk), ck()
      }
    }

    function Hk() {
      return [...Qk.keys()]
    }

    function Jk(kk) {
      hk.push(kk)
    }
  },
  42860: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Xk,
      c: () => Uk,
      f: () => gk,
      g: () => Zk,
      h: () => ek,
      k: () => Mk,
      m: () => dk,
      o: () => nk,
      s: () => jk
    });
    var Qk = Gk(41412);
    const hk = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let ck = null,
      xk = null,
      Hk = null,
      Jk = hk;

    function dk(kk) {
      ck = kk
    }

    function Zk() {
      return ck
    }

    function jk(kk) {
      xk = kk, Jk = null === kk ? hk : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hk
    }

    function Mk() {
      return xk
    }

    function nk(kk) {
      Hk = kk
    }

    function ek() {
      return Hk
    }

    function Xk() {
      var kk, mk;
      return !0 === (null === (kk = xk) || void 0 === kk || null === (mk = kk.currentViewer) || void 0 === mk ? void 0 : mk.inPlayback)
    }

    function Uk(kk, mk, Gk) {
      let hk = "off";
      return !0 === (null === kk || void 0 === kk ? void 0 : kk.recording) ? hk = "rec" : mk ? hk = "busy" : !0 === (null === kk || void 0 === kk ? void 0 : kk.clipping) && (hk = "clip"), "off" === hk && 0 === Gk ? null : {
        recState: hk,
        recorderMiB: Math.round(Gk / Qk.f)
      }
    }

    function gk() {
      var kk, mk;
      return Uk(null !== (kk = null === (mk = xk) || void 0 === mk ? void 0 : mk.recorder.current) && void 0 !== kk ? kk : null, Jk.busy(), Jk.memoryBytes())
    }
  },
  41412: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk,
      f: () => hk,
      h: () => ck
    });
    const Qk = 1024,
      hk = 1024 * Qk;

    function ck(kk) {
      return (kk / hk).toFixed(1)
    }
  },
  9648: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk,
      c: () => ck,
      d: () => hk,
      g: () => xk,
      j: () => Jk,
      l: () => Hk
    });
    const Qk = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      hk = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      ck = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      xk = 3;

    function Hk(kk) {
      return void 0 === kk ? -1 : hk.indexOf(kk)
    }

    function Jk(kk, mk) {
      return Hk(mk) > Hk(kk) ? mk : kk
    }
  },
  9655: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk,
      h: () => ck,
      k: () => Hk,
      n: () => dk
    });
    const Qk = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((kk => `Key${kk}`)), ...Array.from({
        length: 10
      }, ((kk, mk) => `Digit${mk}`)), ...Array.from({
        length: 12
      }, ((kk, mk) => `F${mk+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((kk, mk) => `Numpad${mk}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      hk = new Map(Qk.map(((kk, mk) => [kk, mk])));

    function ck(kk) {
      var mk;
      return null !== (mk = hk.get(kk)) && void 0 !== mk ? mk : 0
    }
    const xk = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function Hk(kk) {
      return /^Key[A-Z]$/.test(kk) ? "letter" : /^(Digit|Numpad)\d$/.test(kk) ? "digit" : xk.has(kk) ? "symbol" : null
    }
    const Jk = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function dk(kk) {
      return 1 << Jk.indexOf(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);