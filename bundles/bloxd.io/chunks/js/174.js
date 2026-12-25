export const id = 174;
export const ids = [174];
export const modules = {
  42386: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt,
      d: () => it,
      e: () => dt,
      g: () => Lt,
      i: () => xt,
      m: () => Mt,
      n: () => gt,
      p: () => Ut
    });
    var kt = Bt(7030);
    let St = !1;
    const Nt = new Set;

    function gt(tt) {
      if (tt !== St) {
        St = tt;
        for (const tt of Nt) tt()
      }
    }

    function Lt(tt) {
      return Nt.add(tt), () => {
        Nt.delete(tt)
      }
    }

    function Yt() {
      return St
    }
    const Dt = new Set;

    function dt() {
      for (const tt of Dt) tt()
    }

    function xt(tt) {
      return Dt.add(tt), () => {
        Dt.delete(tt)
      }
    }
    let nt = null;

    function Ut(tt) {
      nt = tt
    }

    function Mt() {
      null !== nt ? nt() : console.warn("Chat button tapped with no chat box mounted")
    }

    function it() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return St || (0, kt.i)(tt)
    }
  },
  13112: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt,
      g: () => Nt
    });
    var kt = Bt(2544);
    const St = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Nt = tt => "string" === typeof tt.icon && "" !== tt.icon && "string" === typeof tt.keycode && St.test(tt.keycode),
      gt = tt => "Space" === tt ? "_" : kt.e[tt]
  },
  42306: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      g: () => gt,
      h: () => Lt
    });
    let kt = !1;
    const St = [];

    function Nt() {
      return kt
    }

    function gt(tt) {
      if (kt === tt) return !1;
      kt = tt;
      for (const rt of St) rt();
      return !0
    }

    function Lt(tt) {
      St.push(tt)
    }
  },
  42920: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt
    });
    class kt {
      constructor(tt) {
        this.events = tt, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(tt, rt) {
        if (null === tt) return this.recent.length = 0, void this.endEpisode(rt);
        if (this.sampleSum += tt, this.sampleCount++, this.recent.push(tt), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, tt), this.episode.sum += tt, this.episode.count++), this.recent.length < 5) return;
        const Bt = function(tt) {
          let rt = 0;
          for (const Bt of tt) rt += Bt;
          return rt / tt.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? Bt : Math.min(this.minWindowAvg, Bt), null === this.episode && Bt < 20 ? (this.episode = {
          startedAtMs: rt - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * Bt,
          count: 5
        }, this.events.onEpisodeStarted(Bt)) : null !== this.episode && Bt >= 25 && this.endEpisode(rt)
      }
      endEpisode(tt) {
        if (null === this.episode) return;
        const {
          startedAtMs: rt,
          minFps: Bt,
          sum: kt,
          count: St
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: rt,
          durationMs: tt - rt,
          minFps: Nt(Bt),
          avgFps: Nt(kt / St)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: St(this.minWindowAvg),
          fps_avg_bucket: St(this.sampleSum / this.sampleCount)
        }
      }
    }

    function St(tt) {
      return tt < 15 ? "<15" : tt < 30 ? "15-30" : tt < 50 ? "30-50" : "50+"
    }

    function Nt(tt) {
      return Math.round(10 * tt) / 10
    }
  },
  42896: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => St
    });
    var kt = Bt(1633);

    function St(tt) {
      if ("error" === tt.type) {
        const {
          error: rt,
          filename: Bt
        } = tt;
        return rt instanceof Error && (Bt.startsWith(window.location.origin) || Bt.startsWith("wasm://"))
      }
      const rt = tt.reason;
      if (rt instanceof Error) {
        var Bt;
        const tt = `${rt.name}: ${rt.message}`;
        return !(0, kt.m)(null !== (Bt = rt.stack) && void 0 !== Bt ? Bt : "") && !(0, kt.k)(tt) && !(0, kt.l)(tt)
      }
      return "string" === typeof rt && !(0, kt.k)(rt)
    }
  },
  42900: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => yt
    });
    var kt = Bt(13),
      St = Bt(2600),
      Nt = Bt(42306),
      gt = Bt(19),
      Lt = Bt(2127),
      Yt = Bt(42902),
      Dt = Bt(42386),
      dt = Bt(13112),
      xt = Bt(2231),
      nt = Bt(42400),
      Ut = Bt(42907),
      Mt = Bt(2542),
      it = Bt(31),
      Wt = Bt(42835),
      ft = Bt(9898),
      Kt = Bt(5879),
      Zt = Bt(56);
    const Xt = [...Object.values(Zt.g).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      Qt = {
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
    const wt = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class ht {
      constructor(tt) {
        this.source = tt, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(ft.d.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, tt.onBindingsChanged((() => {
          this.keyTable = null
        })), tt.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(tt) {
        return jt(this.keyListeners, tt)
      }
      onUnboundKey(tt) {
        return this.onKey(((rt, Bt, kt, St, Nt, gt) => {
          Bt && St && !kt && tt(rt, gt)
        }))
      }
      onActions(tt) {
        return jt(this.actionsListeners, tt)
      }
      onPointerLock(tt) {
        return jt(this.pointerLockListeners, tt)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const tt = this.source.now();
        for (const [rt, Bt] of this.pointersDown) {
          if (tt - Bt < Kt.m) return !0;
          this.pointersDown.delete(rt)
        }
        return !1
      }
      listen(tt, rt) {
        this.doc = rt, this.typingTarget = rt.activeElement, this.typing = this.source.isTyping(rt.activeElement), this.pointerLocked = null !== rt.pointerLockElement;
        const Bt = {
          capture: !0,
          passive: !0
        };
        tt.addEventListener("keydown", (tt => {
          this.updateTyping(Ot(tt)), tt.isComposing || this.typing || this.keyDown(tt.code, tt.altKey || tt.ctrlKey || tt.metaKey)
        }), Bt), tt.addEventListener("keyup", (tt => {
          this.typing || ("MetaLeft" === tt.code || "MetaRight" === tt.code ? this.releaseAll() : this.keyUp((0, ft.f)(tt.code)))
        }), Bt);
        const kt = tt => {
          if ("pointerdown" === tt.type ? this.pointersDown.set(tt.pointerId, this.source.now()) : "pointerup" === tt.type && this.pointersDown.delete(tt.pointerId), "mouse" === tt.pointerType && tt.isTrusted) {
            const rt = ("pointerdown" === tt.type || 0 !== this.gameButtons) && this.source.isOnGame(Ot(tt));
            this.setMouseButtons(tt.buttons, tt.altKey || tt.ctrlKey || tt.metaKey, rt)
          }
        };
        tt.addEventListener("pointerdown", kt, Bt), tt.addEventListener("pointermove", kt, Bt), tt.addEventListener("pointerup", kt, Bt), tt.addEventListener("pointercancel", (tt => {
          this.pointersDown.delete(tt.pointerId)
        }), Bt), tt.addEventListener("focusin", (tt => {
          this.updateTyping(Ot(tt))
        }), Bt), tt.addEventListener("focusout", (tt => {
          this.updateTyping(tt.relatedTarget)
        }), Bt), tt.addEventListener("blur", (rt => {
          rt.target === tt && this.releaseAll()
        }), Bt), rt.addEventListener("visibilitychange", (() => {
          rt.hidden && this.releaseAll()
        })), rt.addEventListener("pointerlockchange", (() => {
          const tt = null !== rt.pointerLockElement;
          if (tt !== this.pointerLocked) {
            this.pointerLocked = tt;
            const rt = this.source.now();
            for (const Bt of this.pointerLockListeners) Bt(tt, rt)
          }
        }))
      }
      keyDown(tt, rt) {
        const Bt = (0, ft.f)(tt);
        if (0 === this.held[Bt]) {
          const tt = this.source.now();
          this.press(Bt, rt, tt) && this.updateActionBits(tt)
        }
      }
      keyUp(tt) {
        const rt = this.source.now();
        this.release(tt, rt) && this.updateActionBits(rt)
      }
      setMouseButtons(tt, rt, Bt) {
        const kt = tt ^ this.mouseButtons;
        if (0 === kt) return;
        const St = kt & tt;
        this.gameButtons = this.gameButtons & ~St & tt | (Bt ? St : 0), this.mouseButtons = tt, this.mouseShortcut = rt;
        for (const [Nt, gt] of wt) 0 !== (kt & Nt) && (0 === (tt & Nt) ? this.keyUp((0, ft.f)(gt)) : !this.typing && this.source.isInPlay() && this.keyDown(gt, rt))
      }
      reconcile() {
        const tt = this.playStateChangedAtMs,
          rt = this.typingTarget;
        if (this.updateTyping(function(tt) {
            return !1 === (null === tt || void 0 === tt ? void 0 : tt.isConnected)
          }(rt) && null !== this.doc ? this.doc.activeElement : rt), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const Bt = Math.max(tt, this.lastRecordMs);
        for (let kt = 0; kt < this.held.length; kt++) {
          const tt = this.held[kt] - 1;
          tt >= 0 && 0 === (2 & tt) && (this.held[kt] = 1 + (8 | tt))
        }
        for (const [kt, St] of wt) {
          const tt = (0, ft.f)(St);
          0 !== (this.gameButtons & kt) && 0 === this.held[tt] && this.press(tt, this.mouseShortcut, Bt)
        }
        this.updateActionBits(Bt)
      }
      releaseAll() {
        this.pointersDown.clear();
        const tt = this.source.now();
        let rt = !1;
        for (let Bt = 0; this.heldCount > 0 && Bt < this.held.length; Bt++) rt = this.release(Bt, tt) || rt;
        this.mouseButtons = 0, this.gameButtons = 0, rt && this.updateActionBits(tt)
      }
      press(tt, rt, Bt) {
        const kt = this.source.isInPlay(),
          St = kt ? this.getKeyTable() : null,
          Nt = null === St || rt || 1 === St.bound[tt],
          gt = null !== St && 0 !== St.actionBits[tt];
        return this.held[tt] = 1 + (Nt ? 1 : 0) + (kt ? 2 : 0) + (gt ? 4 : 0), this.heldCount++, this.emit(tt, !0, Nt, kt, gt, Bt), gt
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(tt, rt) {
        const Bt = this.held[tt];
        return 0 !== Bt && (this.held[tt] = 0, this.heldCount--, this.emit(tt, !1, 0 !== (Bt - 1 & 1), 0 !== (Bt - 1 & 2), 0 !== (Bt - 1 & 4), rt), 0 !== (Bt - 1 & 10))
      }
      updateActionBits(tt) {
        let rt = 0;
        if (this.heldCount > 0) {
          const tt = this.getKeyTable().actionBits;
          for (let Bt = 0; Bt < this.held.length; Bt++) {
            const kt = this.held[Bt];
            0 !== kt && 0 !== (kt - 1 & 10) && (rt |= tt[Bt])
          }
        }
        if (rt !== this.actionBits) {
          this.actionBits = rt, this.lastRecordMs = Math.max(this.lastRecordMs, tt);
          for (const Bt of this.actionsListeners) Bt(rt, tt)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(tt, rt) {
          const Bt = new Uint8Array(ft.d.length),
            kt = new Uint16Array(ft.d.length);
          Bt[0] = 1;
          for (const St of Xt) Bt[(0, ft.f)(St)] = 1;
          for (const [St, Nt] of Object.entries(tt)) {
            if (rt.has(St)) continue;
            const tt = Qt[St],
              gt = void 0 === tt ? 0 : (0, ft.n)(tt);
            for (const rt of Nt) {
              const tt = (0, ft.f)(rt);
              Bt[tt] = 1, 0 !== tt && (kt[tt] |= gt)
            }
          }
          return {
            bound: Bt,
            actionBits: kt
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(tt) {
        this.typingTarget = tt, this.setTyping(this.source.isTyping(tt))
      }
      setTyping(tt) {
        tt && !this.typing ? (this.typing = !0, this.releaseAll()) : !tt && this.typing && this.playStateChanged(), this.typing = tt
      }
      emit(tt, rt, Bt, kt, St, Nt) {
        const gt = ft.d[tt];
        this.lastRecordMs = Math.max(this.lastRecordMs, Nt);
        for (const Lt of this.keyListeners) Lt(gt, rt, Bt, kt, St, Nt)
      }
    }

    function Ot(tt) {
      var rt;
      return null !== (rt = tt.composedPath()[0]) && void 0 !== rt ? rt : tt.target
    }

    function jt(tt, rt) {
      return tt.push(rt), () => {
        const Bt = tt.indexOf(rt); - 1 !== Bt && tt.splice(Bt, 1)
      }
    }
    const Pt = "replayInput",
      ct = new Set([...Mt.x, ...Mt.i].filter((tt => "replayViewerOpen" !== tt && "toggleFreeCam" !== tt)));
    let bt = null;

    function mt() {
      var tt;
      return (null !== (tt = St.c.get("customButtons")) && void 0 !== tt ? tt : []).filter(dt.g).map((tt => tt.keycode))
    }

    function yt() {
      return null === bt && "0" !== String(it.i.getItem(Pt)) && (bt = new ht({
        isInPlay: () => "inGame" === kt.e.get("gameState") && !(0, Lt.s)() && !(0, Nt.c)() && !(0, Ut.d)(),
        isTyping: Dt.d,
        getBindings: () => ({
          ...Mt.t,
          customButtons: mt(),
          pageKeys: (0, Yt.f)()
        }),
        ignoredActions: ct,
        onBindingsChanged: tt => {
          gt.g.subscribe("customBindingsChanged", tt), St.c.subscribe("customButtons", tt), St.c.subscribeReset(tt), (0, Yt.h)(tt)
        },
        onPlayStateChanged: tt => {
          (0, Dt.g)(tt), (0, Nt.h)(tt), (0, Lt.D)(tt), gt.g.subscribe("appManagerUpdated|gameState", tt)
        },
        isOnGame: tt => tt instanceof Element && (0, xt.h)(tt) && !(0, nt.l)(tt),
        now: Wt.b
      }), bt.listen(window, document)), bt
    }
  },
  42400: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt,
      h: () => it,
      k: () => St,
      l: () => Lt,
      o: () => Dt,
      r: () => nt
    });
    var kt = Bt(42408);
    const St = "data-camera-fade",
      Nt = "data-catches-game-presses",
      gt = "data-camera-fade-layer";

    function Lt(tt) {
      return tt instanceof Element && tt.hasAttribute(Nt)
    }
    let Yt = null;

    function Dt(tt) {
      Yt = tt
    }

    function dt() {
      const tt = document.createElement("div"),
        {
          style: rt
        } = tt;
      return rt.position = "absolute", rt.left = "0", rt.right = "0", rt.pointerEvents = "none", tt
    }

    function xt(tt) {
      const rt = dt();
      return rt.style[tt] = "0", rt.style.height = 100 * kt.c + "%", rt.style.background = "#000000", rt.style.pointerEvents = "auto", nt(rt), rt
    }

    function nt(tt) {
      tt.setAttribute(Nt, "");
      const rt = ["touchstart", "touchmove", "touchend", "touchcancel"];
      tt.addEventListener("mousedown", Mt), tt.addEventListener("contextmenu", Ut);
      for (const Bt of rt) tt.addEventListener(Bt, Ut);
      return () => {
        tt.removeAttribute(Nt), tt.removeEventListener("mousedown", Mt), tt.removeEventListener("contextmenu", Ut);
        for (const Bt of rt) tt.removeEventListener(Bt, Ut)
      }
    }

    function Ut(tt) {
      tt.preventDefault(), tt.stopPropagation()
    }

    function Mt(tt) {
      Ut(tt);
      const rt = document.activeElement;
      rt instanceof HTMLElement && rt !== document.body && rt.blur()
    }
    class it {
      constructor(tt) {
        this.getContainer = tt, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(tt, rt) {
        var Bt;
        if (!this.elements && rt <= 0) return;
        const {
          fade: kt
        } = this.getElements(), St = null !== (Bt = Yt) && void 0 !== Bt ? Bt : this.getContainer();
        kt.parentElement !== St && St.appendChild(kt);
        const Nt = this.markHost(rt > 0 ? Yt : null, rt >= 1);
        (tt !== this.colour || rt !== this.alpha || Nt) && (tt !== this.colour && (kt.style.background = tt), kt.style.opacity = String(rt), kt.style.display = rt > 0 ? "" : "none", this.fadeKeeperHosts(rt), this.colour = tt, this.alpha = rt)
      }
      fadeKeeperHosts(tt) {
        var rt;
        const Bt = null === (rt = this.markedHost) || void 0 === rt ? void 0 : rt.parentElement;
        if (Bt)
          for (const kt of Bt.querySelectorAll("[data-camera-keeper-host]")) kt.style.setProperty("--camera-fade-alpha", String(tt))
      }
      setLetterbox(tt, rt) {
        if (tt === this.letterbox) return;
        if (!this.elements && !tt) return;
        const {
          top: Bt,
          bottom: kt
        } = this.getElements();
        this.letterbox = tt;
        const St = !rt || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        Bt.style.transition = St, kt.style.transition = St, Bt.style.transform = tt ? "translateY(0)" : "translateY(-100%)", kt.style.transform = tt ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: tt
        } = this;
        tt && (this.markHost(null, !1), tt.fade.remove(), tt.top.remove(), tt.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(tt, rt) {
        var Bt;
        const kt = tt !== this.markedHost;
        if (!kt && rt === this.markedCovered) return !1;
        var Nt, gt;
        kt && (null === (Nt = this.markedHost) || void 0 === Nt || null === (gt = Nt.parentElement) || void 0 === gt || gt.removeAttribute(St));
        return null === tt || void 0 === tt || null === (Bt = tt.parentElement) || void 0 === Bt || Bt.setAttribute(St, rt ? "covered" : ""), this.markedHost = tt, this.markedCovered = rt, kt
      }
      getElements() {
        if (this.elements) return this.elements;
        const tt = xt("top"),
          rt = xt("bottom");
        tt.style.transform = "translateY(-100%)", rt.style.transform = "translateY(100%)";
        const Bt = dt();
        Bt.style.top = "0", Bt.style.bottom = "0", Bt.style.display = "none", Bt.setAttribute(gt, "");
        const kt = this.getContainer();
        return kt.appendChild(tt), kt.appendChild(rt), tt.getBoundingClientRect(), this.elements = {
          fade: Bt,
          top: tt,
          bottom: rt
        }, this.elements
      }
    }
  },
  42408: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => kt,
      g: () => St
    });
    const kt = .12,
      St = 1 - 2 * kt
  },
  42902: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt,
      f: () => Lt,
      h: () => Yt
    });
    const kt = new Map,
      St = [];

    function Nt() {
      for (const tt of St) tt()
    }

    function gt(tt) {
      var rt;
      return kt.set(tt, (null !== (rt = kt.get(tt)) && void 0 !== rt ? rt : 0) + 1), Nt(), () => {
        const rt = kt.get(tt) - 1;
        0 === rt ? kt.delete(tt) : kt.set(tt, rt), Nt()
      }
    }

    function Lt() {
      return [...kt.keys()]
    }

    function Yt(tt) {
      St.push(tt)
    }
  },
  42907: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => it,
      f: () => Wt,
      g: () => ft,
      i: () => dt,
      l: () => Mt,
      o: () => nt,
      s: () => Dt,
      u: () => Ut,
      x: () => xt
    });
    var kt = Bt(41610);
    const St = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let Nt = null,
      gt = null,
      Lt = null,
      Yt = St;

    function Dt(tt) {
      Nt = tt
    }

    function dt() {
      return Nt
    }

    function xt(tt) {
      gt = tt, Yt = null === tt ? St : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : St
    }

    function nt() {
      return gt
    }

    function Ut(tt) {
      Lt = tt
    }

    function Mt() {
      return Lt
    }

    function it() {
      var tt, rt;
      return !0 === (null === (tt = gt) || void 0 === tt || null === (rt = tt.currentViewer) || void 0 === rt ? void 0 : rt.inPlayback)
    }

    function Wt(tt, rt, Bt) {
      let St = "off";
      return !0 === (null === tt || void 0 === tt ? void 0 : tt.recording) ? St = "rec" : rt ? St = "busy" : !0 === (null === tt || void 0 === tt ? void 0 : tt.clipping) && (St = "clip"), "off" === St && 0 === Bt ? null : {
        recState: St,
        recorderMiB: Math.round(Bt / kt.f)
      }
    }

    function ft() {
      var tt, rt;
      return Wt(null !== (tt = null === (rt = gt) || void 0 === rt ? void 0 : rt.recorder.current) && void 0 !== tt ? tt : null, Yt.busy(), Yt.memoryBytes())
    }
  },
  41610: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt,
      f: () => St,
      g: () => Nt
    });
    const kt = 1024,
      St = 1024 * kt;

    function Nt(tt) {
      return (tt / St).toFixed(1)
    }
  },
  9890: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt,
      d: () => Nt,
      h: () => St,
      j: () => gt,
      l: () => Yt,
      n: () => Lt
    });
    const kt = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      St = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      Nt = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      gt = 3;

    function Lt(tt) {
      return void 0 === tt ? -1 : St.indexOf(tt)
    }

    function Yt(tt, rt) {
      return Lt(rt) > Lt(tt) ? rt : tt
    }
  },
  9898: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => kt,
      f: () => Nt,
      j: () => Lt,
      n: () => Dt
    });
    const kt = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((tt => `Key${tt}`)), ...Array.from({
        length: 10
      }, ((tt, rt) => `Digit${rt}`)), ...Array.from({
        length: 12
      }, ((tt, rt) => `F${rt+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((tt, rt) => `Numpad${rt}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      St = new Map(kt.map(((tt, rt) => [tt, rt])));

    function Nt(tt) {
      var rt;
      return null !== (rt = St.get(tt)) && void 0 !== rt ? rt : 0
    }
    const gt = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function Lt(tt) {
      return /^Key[A-Z]$/.test(tt) ? "letter" : /^(Digit|Numpad)\d$/.test(tt) ? "digit" : gt.has(tt) ? "symbol" : null
    }
    const Yt = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function Dt(tt) {
      return 1 << Yt.indexOf(tt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);