export const id = 173;
export const ids = [173];
export const modules = {
  42852: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => rZ,
      d: () => uZ,
      h: () => gZ,
      i: () => yZ,
      l: () => IZ,
      o: () => vZ,
      p: () => pZ,
      s: () => KZ
    });
    var aZ = QZ(7364);
    let sZ = !1;
    const GZ = new Set;

    function pZ(ZZ) {
      if (ZZ !== sZ) {
        sZ = ZZ;
        for (const ZZ of GZ) ZZ()
      }
    }

    function yZ(ZZ) {
      return GZ.add(ZZ), () => {
        GZ.delete(ZZ)
      }
    }

    function rZ() {
      return sZ
    }
    const NZ = new Set;

    function gZ() {
      for (const ZZ of NZ) ZZ()
    }

    function IZ(ZZ) {
      return NZ.add(ZZ), () => {
        NZ.delete(ZZ)
      }
    }
    let CZ = null;

    function KZ(ZZ) {
      CZ = ZZ
    }

    function vZ() {
      null !== CZ ? CZ() : console.warn("Chat button tapped with no chat box mounted")
    }

    function uZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return sZ || (0, aZ.k)(ZZ)
    }
  },
  13371: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      h: () => GZ
    });
    var aZ = QZ(2619);
    const sZ = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      GZ = ZZ => "string" === typeof ZZ.icon && "" !== ZZ.icon && "string" === typeof ZZ.keycode && sZ.test(ZZ.keycode),
      pZ = ZZ => "Space" === ZZ ? "_" : aZ.e[ZZ]
  },
  42760: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ,
      h: () => pZ,
      k: () => yZ
    });
    let aZ = !1;
    const sZ = [];

    function GZ() {
      return aZ
    }

    function pZ(ZZ) {
      if (aZ === ZZ) return !1;
      aZ = ZZ;
      for (const fZ of sZ) fZ();
      return !0
    }

    function yZ(ZZ) {
      sZ.push(ZZ)
    }
  },
  43390: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ
    });
    class aZ {
      constructor(ZZ) {
        this.events = ZZ, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(ZZ, fZ) {
        if (null === ZZ) return this.recent.length = 0, void this.endEpisode(fZ);
        if (this.sampleSum += ZZ, this.sampleCount++, this.recent.push(ZZ), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, ZZ), this.episode.sum += ZZ, this.episode.count++), this.recent.length < 5) return;
        const QZ = function(ZZ) {
          let fZ = 0;
          for (const QZ of ZZ) fZ += QZ;
          return fZ / ZZ.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? QZ : Math.min(this.minWindowAvg, QZ), null === this.episode && QZ < 20 ? (this.episode = {
          startedAtMs: fZ - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * QZ,
          count: 5
        }, this.events.onEpisodeStarted(QZ)) : null !== this.episode && QZ >= 25 && this.endEpisode(fZ)
      }
      endEpisode(ZZ) {
        if (null === this.episode) return;
        const {
          startedAtMs: fZ,
          minFps: QZ,
          sum: aZ,
          count: sZ
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: fZ,
          durationMs: ZZ - fZ,
          minFps: GZ(QZ),
          avgFps: GZ(aZ / sZ)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: sZ(this.minWindowAvg),
          fps_avg_bucket: sZ(this.sampleSum / this.sampleCount)
        }
      }
    }

    function sZ(ZZ) {
      return ZZ < 15 ? "<15" : ZZ < 30 ? "15-30" : ZZ < 50 ? "30-50" : "50+"
    }

    function GZ(ZZ) {
      return Math.round(10 * ZZ) / 10
    }
  },
  43368: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ
    });
    var aZ = QZ(1647);

    function sZ(ZZ) {
      if ("error" === ZZ.type) {
        const {
          error: fZ,
          filename: QZ
        } = ZZ;
        return fZ instanceof Error && (QZ.startsWith(window.location.origin) || QZ.startsWith("wasm://"))
      }
      const fZ = ZZ.reason;
      if (fZ instanceof Error) {
        var QZ;
        const ZZ = `${fZ.name}: ${fZ.message}`;
        return !(0, aZ.s)(null !== (QZ = fZ.stack) && void 0 !== QZ ? QZ : "") && !(0, aZ.l)(ZZ) && !(0, aZ.p)(ZZ)
      }
      return "string" === typeof fZ && !(0, aZ.l)(fZ)
    }
  },
  43375: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => XZ
    });
    var aZ = QZ(20),
      sZ = QZ(2671),
      GZ = QZ(42760),
      pZ = QZ(23),
      yZ = QZ(2126),
      rZ = QZ(43380),
      NZ = QZ(42852),
      gZ = QZ(13371),
      IZ = QZ(2237),
      CZ = QZ(42858),
      KZ = QZ(43382),
      vZ = QZ(2611),
      uZ = QZ(34),
      qZ = QZ(43311),
      zZ = QZ(10163),
      hZ = QZ(6124),
      oZ = QZ(61);
    const nZ = [...Object.values(oZ.i).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      JZ = {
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
    const cZ = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class bZ {
      constructor(ZZ) {
        this.source = ZZ, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(zZ.c.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, ZZ.onBindingsChanged((() => {
          this.keyTable = null
        })), ZZ.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(ZZ) {
        return WZ(this.keyListeners, ZZ)
      }
      onUnboundKey(ZZ) {
        return this.onKey(((fZ, QZ, aZ, sZ, GZ, pZ) => {
          QZ && sZ && !aZ && ZZ(fZ, pZ)
        }))
      }
      onActions(ZZ) {
        return WZ(this.actionsListeners, ZZ)
      }
      onPointerLock(ZZ) {
        return WZ(this.pointerLockListeners, ZZ)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const ZZ = this.source.now();
        for (const [fZ, QZ] of this.pointersDown) {
          if (ZZ - QZ < hZ.m) return !0;
          this.pointersDown.delete(fZ)
        }
        return !1
      }
      listen(ZZ, fZ) {
        this.doc = fZ, this.typingTarget = fZ.activeElement, this.typing = this.source.isTyping(fZ.activeElement), this.pointerLocked = null !== fZ.pointerLockElement;
        const QZ = {
          capture: !0,
          passive: !0
        };
        ZZ.addEventListener("keydown", (ZZ => {
          this.updateTyping(AZ(ZZ)), ZZ.isComposing || this.typing || this.keyDown(ZZ.code, ZZ.altKey || ZZ.ctrlKey || ZZ.metaKey)
        }), QZ), ZZ.addEventListener("keyup", (ZZ => {
          this.typing || ("MetaLeft" === ZZ.code || "MetaRight" === ZZ.code ? this.releaseAll() : this.keyUp((0, zZ.d)(ZZ.code)))
        }), QZ);
        const aZ = ZZ => {
          if ("pointerdown" === ZZ.type ? this.pointersDown.set(ZZ.pointerId, this.source.now()) : "pointerup" === ZZ.type && this.pointersDown.delete(ZZ.pointerId), "mouse" === ZZ.pointerType && ZZ.isTrusted) {
            const fZ = ("pointerdown" === ZZ.type || 0 !== this.gameButtons) && this.source.isOnGame(AZ(ZZ));
            this.setMouseButtons(ZZ.buttons, ZZ.altKey || ZZ.ctrlKey || ZZ.metaKey, fZ)
          }
        };
        ZZ.addEventListener("pointerdown", aZ, QZ), ZZ.addEventListener("pointermove", aZ, QZ), ZZ.addEventListener("pointerup", aZ, QZ), ZZ.addEventListener("pointercancel", (ZZ => {
          this.pointersDown.delete(ZZ.pointerId)
        }), QZ), ZZ.addEventListener("focusin", (ZZ => {
          this.updateTyping(AZ(ZZ))
        }), QZ), ZZ.addEventListener("focusout", (ZZ => {
          this.updateTyping(ZZ.relatedTarget)
        }), QZ), ZZ.addEventListener("blur", (fZ => {
          fZ.target === ZZ && this.releaseAll()
        }), QZ), fZ.addEventListener("visibilitychange", (() => {
          fZ.hidden && this.releaseAll()
        })), fZ.addEventListener("pointerlockchange", (() => {
          const ZZ = null !== fZ.pointerLockElement;
          if (ZZ !== this.pointerLocked) {
            this.pointerLocked = ZZ;
            const fZ = this.source.now();
            for (const QZ of this.pointerLockListeners) QZ(ZZ, fZ)
          }
        }))
      }
      keyDown(ZZ, fZ) {
        const QZ = (0, zZ.d)(ZZ);
        if (0 === this.held[QZ]) {
          const ZZ = this.source.now();
          this.press(QZ, fZ, ZZ) && this.updateActionBits(ZZ)
        }
      }
      keyUp(ZZ) {
        const fZ = this.source.now();
        this.release(ZZ, fZ) && this.updateActionBits(fZ)
      }
      setMouseButtons(ZZ, fZ, QZ) {
        const aZ = ZZ ^ this.mouseButtons;
        if (0 === aZ) return;
        const sZ = aZ & ZZ;
        this.gameButtons = this.gameButtons & ~sZ & ZZ | (QZ ? sZ : 0), this.mouseButtons = ZZ, this.mouseShortcut = fZ;
        for (const [GZ, pZ] of cZ) 0 !== (aZ & GZ) && (0 === (ZZ & GZ) ? this.keyUp((0, zZ.d)(pZ)) : !this.typing && this.source.isInPlay() && this.keyDown(pZ, fZ))
      }
      reconcile() {
        const ZZ = this.playStateChangedAtMs,
          fZ = this.typingTarget;
        if (this.updateTyping(function(ZZ) {
            return !1 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.isConnected)
          }(fZ) && null !== this.doc ? this.doc.activeElement : fZ), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const QZ = Math.max(ZZ, this.lastRecordMs);
        for (let aZ = 0; aZ < this.held.length; aZ++) {
          const ZZ = this.held[aZ] - 1;
          ZZ >= 0 && 0 === (2 & ZZ) && (this.held[aZ] = 1 + (8 | ZZ))
        }
        for (const [aZ, sZ] of cZ) {
          const ZZ = (0, zZ.d)(sZ);
          0 !== (this.gameButtons & aZ) && 0 === this.held[ZZ] && this.press(ZZ, this.mouseShortcut, QZ)
        }
        this.updateActionBits(QZ)
      }
      releaseAll() {
        this.pointersDown.clear();
        const ZZ = this.source.now();
        let fZ = !1;
        for (let QZ = 0; this.heldCount > 0 && QZ < this.held.length; QZ++) fZ = this.release(QZ, ZZ) || fZ;
        this.mouseButtons = 0, this.gameButtons = 0, fZ && this.updateActionBits(ZZ)
      }
      press(ZZ, fZ, QZ) {
        const aZ = this.source.isInPlay(),
          sZ = aZ ? this.getKeyTable() : null,
          GZ = null === sZ || fZ || 1 === sZ.bound[ZZ],
          pZ = null !== sZ && 0 !== sZ.actionBits[ZZ];
        return this.held[ZZ] = 1 + (GZ ? 1 : 0) + (aZ ? 2 : 0) + (pZ ? 4 : 0), this.heldCount++, this.emit(ZZ, !0, GZ, aZ, pZ, QZ), pZ
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(ZZ, fZ) {
        const QZ = this.held[ZZ];
        return 0 !== QZ && (this.held[ZZ] = 0, this.heldCount--, this.emit(ZZ, !1, 0 !== (QZ - 1 & 1), 0 !== (QZ - 1 & 2), 0 !== (QZ - 1 & 4), fZ), 0 !== (QZ - 1 & 10))
      }
      updateActionBits(ZZ) {
        let fZ = 0;
        if (this.heldCount > 0) {
          const ZZ = this.getKeyTable().actionBits;
          for (let QZ = 0; QZ < this.held.length; QZ++) {
            const aZ = this.held[QZ];
            0 !== aZ && 0 !== (aZ - 1 & 10) && (fZ |= ZZ[QZ])
          }
        }
        if (fZ !== this.actionBits) {
          this.actionBits = fZ, this.lastRecordMs = Math.max(this.lastRecordMs, ZZ);
          for (const QZ of this.actionsListeners) QZ(fZ, ZZ)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(ZZ, fZ) {
          const QZ = new Uint8Array(zZ.c.length),
            aZ = new Uint16Array(zZ.c.length);
          QZ[0] = 1;
          for (const sZ of nZ) QZ[(0, zZ.d)(sZ)] = 1;
          for (const [sZ, GZ] of Object.entries(ZZ)) {
            if (fZ.has(sZ)) continue;
            const ZZ = JZ[sZ],
              pZ = void 0 === ZZ ? 0 : (0, zZ.k)(ZZ);
            for (const fZ of GZ) {
              const ZZ = (0, zZ.d)(fZ);
              QZ[ZZ] = 1, 0 !== ZZ && (aZ[ZZ] |= pZ)
            }
          }
          return {
            bound: QZ,
            actionBits: aZ
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(ZZ) {
        this.typingTarget = ZZ, this.setTyping(this.source.isTyping(ZZ))
      }
      setTyping(ZZ) {
        ZZ && !this.typing ? (this.typing = !0, this.releaseAll()) : !ZZ && this.typing && this.playStateChanged(), this.typing = ZZ
      }
      emit(ZZ, fZ, QZ, aZ, sZ, GZ) {
        const pZ = zZ.c[ZZ];
        this.lastRecordMs = Math.max(this.lastRecordMs, GZ);
        for (const yZ of this.keyListeners) yZ(pZ, fZ, QZ, aZ, sZ, GZ)
      }
    }

    function AZ(ZZ) {
      var fZ;
      return null !== (fZ = ZZ.composedPath()[0]) && void 0 !== fZ ? fZ : ZZ.target
    }

    function WZ(ZZ, fZ) {
      return ZZ.push(fZ), () => {
        const QZ = ZZ.indexOf(fZ); - 1 !== QZ && ZZ.splice(QZ, 1)
      }
    }
    const SZ = "replayInput",
      LZ = new Set([...vZ.C, ...vZ.j].filter((ZZ => "replayViewerOpen" !== ZZ && "toggleFreeCam" !== ZZ)));
    let eZ = null;

    function MZ() {
      var ZZ;
      return (null !== (ZZ = sZ.c.get("customButtons")) && void 0 !== ZZ ? ZZ : []).filter(gZ.h).map((ZZ => ZZ.keycode))
    }

    function XZ() {
      return null === eZ && "0" !== String(uZ.j.getItem(SZ)) && (eZ = new bZ({
        isInPlay: () => "inGame" === aZ.e.get("gameState") && !(0, yZ.o)() && !(0, GZ.d)() && !(0, KZ.c)(),
        isTyping: NZ.d,
        getBindings: () => ({
          ...vZ.s,
          customButtons: MZ(),
          pageKeys: (0, rZ.f)()
        }),
        ignoredActions: LZ,
        onBindingsChanged: ZZ => {
          pZ.l.subscribe("customBindingsChanged", ZZ), sZ.c.subscribe("customButtons", ZZ), sZ.c.subscribeReset(ZZ), (0, rZ.h)(ZZ)
        },
        onPlayStateChanged: ZZ => {
          (0, NZ.i)(ZZ), (0, GZ.k)(ZZ), (0, yZ.y)(ZZ), pZ.l.subscribe("appManagerUpdated|gameState", ZZ)
        },
        isOnGame: ZZ => ZZ instanceof Element && (0, IZ.m)(ZZ) && !(0, CZ.k)(ZZ),
        now: qZ.e
      }), eZ.listen(window, document)), eZ
    }
  },
  42858: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => pZ,
      f: () => uZ,
      j: () => sZ,
      k: () => yZ,
      o: () => NZ,
      q: () => CZ
    });
    var aZ = QZ(42863);
    const sZ = "data-camera-fade",
      GZ = "data-catches-game-presses",
      pZ = "data-camera-fade-layer";

    function yZ(ZZ) {
      return ZZ instanceof Element && ZZ.hasAttribute(GZ)
    }
    let rZ = null;

    function NZ(ZZ) {
      rZ = ZZ
    }

    function gZ() {
      const ZZ = document.createElement("div"),
        {
          style: fZ
        } = ZZ;
      return fZ.position = "absolute", fZ.left = "0", fZ.right = "0", fZ.pointerEvents = "none", ZZ
    }

    function IZ(ZZ) {
      const fZ = gZ();
      return fZ.style[ZZ] = "0", fZ.style.height = 100 * aZ.e + "%", fZ.style.background = "#000000", fZ.style.pointerEvents = "auto", CZ(fZ), fZ
    }

    function CZ(ZZ) {
      ZZ.setAttribute(GZ, "");
      const fZ = ["touchstart", "touchmove", "touchend", "touchcancel"];
      ZZ.addEventListener("mousedown", vZ), ZZ.addEventListener("contextmenu", KZ);
      for (const QZ of fZ) ZZ.addEventListener(QZ, KZ);
      return () => {
        ZZ.removeAttribute(GZ), ZZ.removeEventListener("mousedown", vZ), ZZ.removeEventListener("contextmenu", KZ);
        for (const QZ of fZ) ZZ.removeEventListener(QZ, KZ)
      }
    }

    function KZ(ZZ) {
      ZZ.preventDefault(), ZZ.stopPropagation()
    }

    function vZ(ZZ) {
      KZ(ZZ);
      const fZ = document.activeElement;
      fZ instanceof HTMLElement && fZ !== document.body && fZ.blur()
    }
    class uZ {
      constructor(ZZ) {
        this.getContainer = ZZ, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(ZZ, fZ) {
        var QZ;
        if (!this.elements && fZ <= 0) return;
        const {
          fade: aZ
        } = this.getElements(), sZ = null !== (QZ = rZ) && void 0 !== QZ ? QZ : this.getContainer();
        aZ.parentElement !== sZ && sZ.appendChild(aZ);
        const GZ = this.markHost(fZ > 0 ? rZ : null, fZ >= 1);
        (ZZ !== this.colour || fZ !== this.alpha || GZ) && (ZZ !== this.colour && (aZ.style.background = ZZ), aZ.style.opacity = String(fZ), aZ.style.display = fZ > 0 ? "" : "none", this.fadeKeeperHosts(fZ), this.colour = ZZ, this.alpha = fZ)
      }
      fadeKeeperHosts(ZZ) {
        var fZ;
        const QZ = null === (fZ = this.markedHost) || void 0 === fZ ? void 0 : fZ.parentElement;
        if (QZ)
          for (const aZ of QZ.querySelectorAll("[data-camera-keeper-host]")) aZ.style.setProperty("--camera-fade-alpha", String(ZZ))
      }
      setLetterbox(ZZ, fZ) {
        if (ZZ === this.letterbox) return;
        if (!this.elements && !ZZ) return;
        const {
          top: QZ,
          bottom: aZ
        } = this.getElements();
        this.letterbox = ZZ;
        const sZ = !fZ || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        QZ.style.transition = sZ, aZ.style.transition = sZ, QZ.style.transform = ZZ ? "translateY(0)" : "translateY(-100%)", aZ.style.transform = ZZ ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: ZZ
        } = this;
        ZZ && (this.markHost(null, !1), ZZ.fade.remove(), ZZ.top.remove(), ZZ.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(ZZ, fZ) {
        var QZ;
        const aZ = ZZ !== this.markedHost;
        if (!aZ && fZ === this.markedCovered) return !1;
        var GZ, pZ;
        aZ && (null === (GZ = this.markedHost) || void 0 === GZ || null === (pZ = GZ.parentElement) || void 0 === pZ || pZ.removeAttribute(sZ));
        return null === ZZ || void 0 === ZZ || null === (QZ = ZZ.parentElement) || void 0 === QZ || QZ.setAttribute(sZ, fZ ? "covered" : ""), this.markedHost = ZZ, this.markedCovered = fZ, aZ
      }
      getElements() {
        if (this.elements) return this.elements;
        const ZZ = IZ("top"),
          fZ = IZ("bottom");
        ZZ.style.transform = "translateY(-100%)", fZ.style.transform = "translateY(100%)";
        const QZ = gZ();
        QZ.style.top = "0", QZ.style.bottom = "0", QZ.style.display = "none", QZ.setAttribute(pZ, "");
        const aZ = this.getContainer();
        return aZ.appendChild(ZZ), aZ.appendChild(fZ), ZZ.getBoundingClientRect(), this.elements = {
          fade: QZ,
          top: ZZ,
          bottom: fZ
        }, this.elements
      }
    }
  },
  42863: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ,
      h: () => sZ
    });
    const aZ = .12,
      sZ = 1 - 2 * aZ
  },
  43380: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => pZ,
      f: () => yZ,
      h: () => rZ
    });
    const aZ = new Map,
      sZ = [];

    function GZ() {
      for (const ZZ of sZ) ZZ()
    }

    function pZ(ZZ) {
      var fZ;
      return aZ.set(ZZ, (null !== (fZ = aZ.get(ZZ)) && void 0 !== fZ ? fZ : 0) + 1), GZ(), () => {
        const fZ = aZ.get(ZZ) - 1;
        0 === fZ ? aZ.delete(ZZ) : aZ.set(ZZ, fZ), GZ()
      }
    }

    function yZ() {
      return [...aZ.keys()]
    }

    function rZ(ZZ) {
      sZ.push(ZZ)
    }
  },
  43382: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => uZ,
      f: () => qZ,
      i: () => zZ,
      j: () => gZ,
      n: () => vZ,
      r: () => CZ,
      u: () => NZ,
      w: () => KZ,
      z: () => IZ
    });
    var aZ = QZ(42048);
    const sZ = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let GZ = null,
      pZ = null,
      yZ = null,
      rZ = sZ;

    function NZ(ZZ) {
      GZ = ZZ
    }

    function gZ() {
      return GZ
    }

    function IZ(ZZ) {
      pZ = ZZ, rZ = null === ZZ ? sZ : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ
    }

    function CZ() {
      return pZ
    }

    function KZ(ZZ) {
      yZ = ZZ
    }

    function vZ() {
      return yZ
    }

    function uZ() {
      var ZZ, fZ;
      return !0 === (null === (ZZ = pZ) || void 0 === ZZ || null === (fZ = ZZ.currentViewer) || void 0 === fZ ? void 0 : fZ.inPlayback)
    }

    function qZ(ZZ, fZ, QZ) {
      let sZ = "off";
      return !0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.recording) ? sZ = "rec" : fZ ? sZ = "busy" : !0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.clipping) && (sZ = "clip"), "off" === sZ && 0 === QZ ? null : {
        recState: sZ,
        recorderMiB: Math.round(QZ / aZ.f)
      }
    }

    function zZ() {
      var ZZ, fZ;
      return qZ(null !== (ZZ = null === (fZ = pZ) || void 0 === fZ ? void 0 : fZ.recorder.current) && void 0 !== ZZ ? ZZ : null, rZ.busy(), rZ.memoryBytes())
    }
  },
  42048: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ,
      f: () => sZ,
      h: () => GZ
    });
    const aZ = 1024,
      sZ = 1024 * aZ;

    function GZ(ZZ) {
      return (ZZ / sZ).toFixed(1)
    }
  },
  10155: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ,
      i: () => GZ,
      l: () => sZ,
      p: () => pZ,
      t: () => rZ,
      u: () => yZ
    });
    const aZ = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      sZ = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      GZ = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      pZ = 3;

    function yZ(ZZ) {
      return void 0 === ZZ ? -1 : sZ.indexOf(ZZ)
    }

    function rZ(ZZ, fZ) {
      return yZ(fZ) > yZ(ZZ) ? fZ : ZZ
    }
  },
  10163: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => aZ,
      d: () => GZ,
      h: () => yZ,
      k: () => NZ
    });
    const aZ = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ZZ => `Key${ZZ}`)), ...Array.from({
        length: 10
      }, ((ZZ, fZ) => `Digit${fZ}`)), ...Array.from({
        length: 12
      }, ((ZZ, fZ) => `F${fZ+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((ZZ, fZ) => `Numpad${fZ}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      sZ = new Map(aZ.map(((ZZ, fZ) => [ZZ, fZ])));

    function GZ(ZZ) {
      var fZ;
      return null !== (fZ = sZ.get(ZZ)) && void 0 !== fZ ? fZ : 0
    }
    const pZ = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function yZ(ZZ) {
      return /^Key[A-Z]$/.test(ZZ) ? "letter" : /^(Digit|Numpad)\d$/.test(ZZ) ? "digit" : pZ.has(ZZ) ? "symbol" : null
    }
    const rZ = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function NZ(ZZ) {
      return 1 << rZ.indexOf(ZZ)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);