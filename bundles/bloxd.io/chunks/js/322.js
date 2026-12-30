export const id = 322;
export const ids = [322];
export const modules = {
  44660: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw
    });
    var sw = xw(1169),
      Kw = xw(903);

    function ow() {
      return Date.now() - performance.now()
    }
    class vw {
      constructor() {
        this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = ow(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null, this.embedded = (0, Kw.e)(), this.webView = "undefined" !== typeof navigator && (0, sw.k)(navigator.userAgent), this.timers = 0, this.lastTimerMs = this.startMs, this.longestTimerGapMs = 0, this.heartbeat = null, this.watching = !1, this.onView = ww => {
          for (const dw of ww) this.viewChanges.push([dw.time, dw.isIntersecting]);
          this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
        }, this.onHeartbeat = () => {
          const ww = performance.now();
          this.timers++, this.longestTimerGapMs = Math.max(this.longestTimerGapMs, ww - this.lastTimerMs), this.lastTimerMs = ww
        }, this.onBlur = () => {
          this.focused = !1, this.blurred = !0
        }, this.onFocus = () => {
          this.focused = !0
        }, this.onLifecycle = () => {
          this.resumed = !0
        }
      }
      watch() {
        if (!this.watching && (this.watching = !0, this.focused = document.hasFocus(), window.addEventListener("blur", this.onBlur), window.addEventListener("focus", this.onFocus), document.addEventListener("freeze", this.onLifecycle), document.addEventListener("resume", this.onLifecycle), "undefined" !== typeof IntersectionObserver)) {
          const ww = document.createElement("div");
          ww.style.cssText = "position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1", ww.setAttribute("aria-hidden", "true"), document.documentElement.appendChild(ww), this.viewSentinel = ww, this.viewObserver = new IntersectionObserver(this.onView), this.viewObserver.observe(ww)
        }
      }
      animationFrame() {
        this.rafs++
      }
      paced() {
        (0 === this.held || this.heldAtRaf < this.rafs - 1) && (this.heldRunStartMs = 1 === this.rafs ? this.startMs : performance.now()), this.held++, this.heldAtRaf = this.rafs
      }
      words(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          sw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Kw = ww ? this.rafs - 1 : this.rafs;
        return function(ww) {
          let dw = 0 === ww.rafs ? "raf:none" : "raf:some";
          return dw += ww.longestTimerGapMs > 2e3 ? " timers:stopped" : " timers:ran", ww.held > 0 && (dw += " pace:held"), ww.heldRunMs > 1e4 && (dw += " pace:stalled"), ww.blurred && (dw += " blur"), ww.resumed && (dw += " resumed"), ww.embedded && (dw += " embedded"), ww.offscreen && (dw += " offscreen"), ww.clockGainMs > 2e3 && (dw += " clockjump"), ww.webView && (dw += " wv"), ww.linkRead && (dw += " links:read"), ww.joinEarly && (dw += " join:early"), dw
        }({
          clockGainMs: ow() - this.startClockOffsetMs,
          rafs: Kw,
          longestTimerGapMs: this.seenTimers(dw).longestGapMs,
          held: this.held,
          heldRunMs: this.held > 0 && this.heldAtRaf === Kw ? performance.now() - this.heldRunStartMs : 0,
          blurred: this.blurred,
          resumed: this.resumed,
          embedded: this.embedded,
          offscreen: this.offscreenIn(dw),
          webView: this.webView,
          linkRead: xw >= this.startMs && xw <= dw,
          joinEarly: sw
        })
      }
      seenTimers(ww) {
        return {
          timers: this.timers,
          longestGapMs: Math.max(this.longestTimerGapMs, ww - this.lastTimerMs)
        }
      }
      seen(ww) {
        return {
          spanMs: Math.max(ww - this.startMs, 0),
          rafs: this.rafs,
          ...this.seenTimers(ww)
        }
      }
      restart(ww) {
        this.watch(), this.rafs = 0, this.timers = 0, this.lastTimerMs = ww, this.longestTimerGapMs = 0, this.heartbeat ??= setInterval(this.onHeartbeat, 250), this.held = 0, this.heldAtRaf = -1, this.startMs = ww, this.startClockOffsetMs = ow(), this.blurred = !this.focused, this.resumed = !1
      }
      pause() {
        null !== this.heartbeat && (clearInterval(this.heartbeat), this.heartbeat = null)
      }
      stop() {
        var ww, dw;
        this.pause(), this.watching && (this.watching = !1, window.removeEventListener("blur", this.onBlur), window.removeEventListener("focus", this.onFocus), document.removeEventListener("freeze", this.onLifecycle), document.removeEventListener("resume", this.onLifecycle), null === (ww = this.viewObserver) || void 0 === ww || ww.disconnect(), this.viewObserver = null, null === (dw = this.viewSentinel) || void 0 === dw || dw.remove(), this.viewSentinel = null, this.viewChanges.length = 0)
      }
      offscreenIn(ww) {
        let dw = !0;
        for (const [xw, sw] of this.viewChanges)
          if (xw <= this.startMs + 1e3) dw = sw;
          else if (xw <= ww - 1e3 && !sw) return !0;
        return !dw
      }
    }
  },
  42650: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Cw,
      f: () => Ow,
      i: () => Sw,
      l: () => Ww,
      o: () => Vw
    });
    var sw = xw(483),
      Kw = xw(2582),
      ow = xw(8527);
    class vw {
      constructor(ww, dw) {
        this.width = ww, this.capacity = dw, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ww * dw)
      }
      push(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const xw = this.data,
          sw = this.next * this.width;
        for (let Kw = 0; Kw < this.width; Kw++) xw[sw + Kw] = ww[dw + Kw];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const xw = [],
          sw = (this.next - this.size + this.capacity) % this.capacity;
        for (let Kw = 0; Kw < this.size; Kw++) {
          const ow = (sw + Kw) % this.capacity * this.width;
          this.data[ow + ww] >= dw && xw.push(Array.from(this.data.subarray(ow, ow + this.width)))
        }
        return xw
      }
      lines() {
        return this.rows().map((ww => ww.join(",")))
      }
    }
    const Ow = 16,
      Ww = {
        idle: 0,
        Vb: 1,
        Wk: 2,
        Yk: 3,
        aD: 4
      },
      Sw = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Cw = {
        lockGained: 1,
        lockLost: 2,
        lockError: 3,
        visible: 4,
        hidden: 5,
        focus: 6,
        blur: 7,
        jsClient: 8,
        wasmClient: 9,
        droppedCopies: 10,
        stepsLost: 11,
        cameraSetsLost: 12
      },
      Hw = 12e3,
      bw = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      mw = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Dw = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Yw = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      tw = ["nowMs", "change", "count"];

    function Mw(ww) {
      return "js" === ww ? Cw.jsClient : Cw.wasmClient
    }
    class nw {
      constructor() {
        this.steps = new vw(Ow, Hw), this.events = new vw(mw.length, Hw), this.frames = new vw(Dw.length, Hw), this.cameraSets = new vw(ow.w, 256), this.changes = new vw(tw.length, 256)
      }
    }
    const Vw = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(mw.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ww, dw) {
        this.startedClient = ww, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Mw(ww)) : dw && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Cw.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new nw, null !== this.startedClient && this.changeAt(this.startedAtMs, Mw(this.startedClient), 1))
      }
      step(ww, dw) {
        var xw;
        ww[dw + 6] !== Ww.aD && (null === (xw = this.rings) || void 0 === xw || xw.steps.push(ww, dw))
      }
      cameraSet(ww, dw) {
        var xw;
        null === (xw = this.rings) || void 0 === xw || xw.cameraSets.push(ww, dw)
      }
      mouseMove(ww, dw) {
        const xw = this.rings;
        if (null === xw) return;
        const sw = this.sample;
        sw[0] = ww.timeStamp, sw[1] = performance.now(), sw[2] = ww.movementX, sw[3] = ww.movementY, sw[4] = dw ? 1 : 0, xw.events.push(sw)
      }
      frame(ww, dw, xw, sw) {
        const Kw = this.rings;
        if (null === Kw || sw === Sw.none) return;
        const ow = this.sample;
        ow[0] = performance.now(), ow[1] = ww, ow[2] = dw, ow[3] = xw, ow[4] = sw, Kw.frames.push(ow)
      }
      change(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ww, dw)
      }
      changeAt(ww, dw, xw) {
        const sw = this.rings;
        if (null === sw) return;
        const Kw = this.sample;
        Kw[0] = ww, Kw[1] = dw, Kw[2] = xw, sw.changes.push(Kw)
      }
      dumpText() {
        var ww, dw;
        const xw = this.rings;
        return [`look records (${this.startedClient}): ${bw.join(",")}`, ...null !== (ww = null === xw || void 0 === xw ? void 0 : xw.steps.lines()) && void 0 !== ww ? ww : [], `mousemove events: ${mw.join(",")}`, ...null !== (dw = null === xw || void 0 === xw ? void 0 : xw.events.lines()) && void 0 !== dw ? dw : []].join("\n")
      }
      toJson(ww, dw) {
        var xw;
        const Kw = ww - 6e4,
          ow = this.rings,
          vw = function(ww, dw) {
            var xw;
            let sw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const ow = null !== (xw = null === ww || void 0 === ww ? void 0 : ww.rows(sw, Kw)) && void 0 !== xw ? xw : [];
            return {
              columns: dw,
              fromMs: 0 === ow.length ? null : ow[0][sw],
              rows: ow
            }
          };
        return {
          version: sw.e,
          client: null !== (xw = this.startedClient) && void 0 !== xw ? xw : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: ww,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          JD: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...dw,
          outcomes: Ww,
          frameKinds: Sw,
          changes: Cw,
          lookSteps: vw(null === ow || void 0 === ow ? void 0 : ow.steps, bw),
          mouseMoves: vw(null === ow || void 0 === ow ? void 0 : ow.events, mw, 1),
          frames: vw(null === ow || void 0 === ow ? void 0 : ow.frames, Dw),
          cameraSets: vw(null === ow || void 0 === ow ? void 0 : ow.cameraSets, Yw),
          pageChanges: vw(null === ow || void 0 === ow ? void 0 : ow.changes, tw)
        }
      }
      save(ww) {
        const dw = JSON.stringify(this.toJson(performance.now(), ww));
        (0, Kw.e)(new Blob([dw], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  44686: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw,
      g: () => ow
    });
    let sw = Number.NEGATIVE_INFINITY;

    function Kw() {
      sw = performance.now()
    }

    function ow(ww, dw) {
      return dw - sw <= ww
    }
  },
  44657: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw
    });
    const sw = {
      stop: () => sw,
      fade: () => sw,
      rate: () => sw,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => sw,
      fadeRelativeVolume: () => sw,
      setPannerAttr: () => sw,
      setPosition: () => sw,
      setMuffle: () => sw
    }
  },
  44615: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => mw
    });
    var sw = xw(2849),
      Kw = xw(8507),
      ow = xw(42468),
      vw = xw(44507),
      Ow = xw(44449);
    const Ww = {
      states: {
        health: !0,
        aura: !0,
        hotbar: !0,
        heldItemAim: !0,
        crouching: !0,
        flight: !0,
        gliderBoostFuel: !0,
        crosshairTarget: !0,
        inventory: !0,
        crafting: !0,
        stationItems: !0,
        itemInfo: !0,
        creativeVisibility: !0,
        fullInventory: !0,
        replay: !0,
        replayEdits: !0,
        replayRecorder: !0,
        replayVideoExporting: !0,
        players: !0,
        lobbyLeaderboardRows: !0,
        freeCamera: !0
      },
      events: {
        hotbarSlotRequested: !0,
        hotbarScrolled: !0,
        numberKeyPressed: !0,
        shotDamageToShow: !0,
        chatReceived: !0,
        chatRemoved: !0,
        chestToggled: !0,
        chestRefreshed: !0,
        inventorySynced: !0,
        inventoryDropRequested: !0,
        enchantingTableOpened: !0,
        localEffectUpdated: !0,
        kill: !0,
        replayUiActionRequested: !0,
        replayViewerRequested: !0,
        cosmeticsUpdated: !0,
        boardEditRequested: !0,
        ironChestOpenRequested: !0
      },
      commands: {
        clickCodeBlock: !0,
        selectHotbarSlot: !0,
        setCrosshairInteractPrompt: !0,
        sendChatMessage: !0,
        removeInventoryItem: !0,
        swapInventorySlots: !0,
        moveInventoryItem: !0,
        quickMoveInventoryItem: !0,
        setInventoryOpen: !0,
        closeChest: !0,
        focusCrafting: !0,
        craftRecipe: !0,
        salvageItem: !0,
        enchantItem: !0,
        changeIronChestPasskey: !0,
        openIronChest: !0,
        completeTask: !0,
        setServerCookie: !0,
        achievementRequest: !0,
        answerUiRequest: !0,
        requestLeaderboard: !0,
        chooseRewardedAd: !0,
        answerCreatorPurchase: !0,
        ignorePlayer: !0,
        reportPlayer: !0,
        reportWorldCodeChat: !0,
        requestDiscordReportKey: !0,
        reportLobbyOrGame: !0,
        updateMyCosmetic: !0,
        holdEmoteWheel: !0,
        writeOnBoard: !0,
        writeBook: !0,
        writeNameTag: !0,
        setCustomLobbyBlock: !0,
        sendCodeCollab: !0,
        replayAction: !0,
        setReplayPlaying: !0,
        seekReplay: !0,
        setReplayCameraMode: !0,
        syncReplayCameraMode: !0,
        setReplayCameraKeyframe: !0,
        moveReplayCameraKeyframe: !0,
        deleteReplayCameraKeyframes: !0,
        setReplayPlaybackMark: !0,
        playReplayFromStart: !0,
        cropReplay: !0,
        holdReplayForShaderPackFailure: !0,
        exportReplayVideo: !0,
        toggleRecording: !0,
        saveClip: !0,
        setRecorderPrefs: !0,
        setReplayViewerOpen: !0,
        recordFlyingMiddleText: !0,
        dragReplayCamera: !0,
        moveReplayFreecam: !0,
        holdReplayFreecamVertical: !0,
        setShopOpen: !0,
        buyShopItem: !0,
        saveBedwarsQuickBuy: !0,
        setLobbyPromoShown: !0,
        setFreeCameraMovesFly: !0,
        setBlockHighlight: !0,
        lobbyManage: !0
      },
      queries: {
        enchantingOffer: !0,
        worldCodeAiChunk: !0,
        worldCodeAiGameState: !0
      },
      lookups: {
        momentumFrac: !0,
        localPos: !0,
        targetedBlockPos: !0,
        blockAtViewPoint: !0,
        screenPos: !0,
        codeBlockClickable: !0,
        blocksStandingOn: !0,
        dropAhead: !0,
        replayCamera: !0,
        leaveGameReloadsPage: !0,
        freeCameraPos: !0
      }
    };

    function Sw(ww) {
      const dw = {
        ...vw.b[ww]
      };
      for (const xw of Object.keys(Ww[ww])) delete dw[xw];
      return dw
    }

    function Cw() {
      var ww, dw;
      return null === (ww = null === (dw = (0, ow.i)()) || void 0 === dw ? void 0 : dw.localPlayerAlive()) || void 0 === ww || ww
    }

    function Hw() {
      var ww, dw;
      return null !== (ww = null === (dw = (0, ow.i)()) || void 0 === dw ? void 0 : dw.localDeaths()) && void 0 !== ww ? ww : null
    }
    const bw = {
        current: Cw,
        watch: ww => {
          let dw = Cw(),
            xw = Hw();
          return (0, Kw.z)((() => {
            const sw = Cw(),
              Kw = Hw(),
              ow = null !== Kw && null !== xw && Kw !== xw;
            xw = Kw, ow ? (dw || ww(!0), ww(!1), sw && ww(!0), dw = sw) : sw !== dw && (dw = sw, ww(sw))
          }))
        }
      },
      mw = {
        states: {
          ...Sw("states"),
          localPlayerAlive: bw
        },
        events: {
          ...Sw("events"),
          localPlayerAliveSet: {
            watch: bw.watch
          }
        },
        commands: {
          ...Sw("commands"),
          respawn: () => {
            var ww;
            null === (ww = (0, ow.i)()) || void 0 === ww || ww.respawn()
          },
          playEmote: ww => {
            var dw;
            null === (dw = (0, ow.i)()) || void 0 === dw || dw.send(Ow.e.PlayEmote, (0, Ow.J)({
              nS: ww
            }))
          },
          applyTemporaryThirdPerson: ww => {
            var dw;
            let {
              durationMs: xw
            } = ww;
            null === (dw = (0, ow.i)()) || void 0 === dw || dw.thirdPersonFor(xw)
          },
          bindCustomButtonKeys: ww => {
            var dw;
            null === (dw = (0, ow.i)()) || void 0 === dw || dw.bindCustomButtonKeys(ww)
          },
          pressCustomButton: ww => {
            let {
              id: dw,
              down: xw
            } = ww;
            const Kw = (0, ow.i)();
            !0 === (null === Kw || void 0 === Kw ? void 0 : Kw.pressCustomButton(dw, xw)) && xw && Kw.predictSpectatorSwitch(dw, sw.c.get("_spectatorSwitch"))
          },
          setLookSensitivity: () => {},
          wakeUp: ww => {
            const dw = (0, Ow.Y)({
                mb: ww
              }),
              xw = () => {
                const ww = (0, ow.i)();
                return !(null !== ww && void 0 !== ww && ww.isSessionLive) || ww.send(Ow.e.StopSleeping, dw)
              };
            if (!xw()) {
              const ww = (0, Kw.z)((() => {
                xw() && ww()
              }))
            }
          },
          setCameraZoom: ww => {
            var dw;
            null === (dw = (0, ow.i)()) || void 0 === dw || dw.setCameraZoom(ww)
          }
        },
        queries: Sw("queries"),
        lookups: {
          ...Sw("lookups"),
          cameraZoom: () => {
            var ww, dw;
            return null !== (ww = null === (dw = (0, ow.i)()) || void 0 === dw ? void 0 : dw.cameraZoom()) && void 0 !== ww ? ww : 0
          }
        }
      }
  },
  44695: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Cw,
      f: () => Sw,
      j: () => Ww
    });
    var sw = xw(8527),
      Kw = xw(4964),
      ow = xw(8301);
    let vw = !1,
      Ow = !1;

    function Ww(ww) {
      vw = !0;
      try {
        ww()
      } finally {
        vw = !1
      }
    }

    function Sw(ww, dw) {
      if (vw) return !1;
      switch (ww) {
        case sw.mb.MouseDown:
        case sw.mb.MouseUp:
        case sw.mb.TouchStart:
        case sw.mb.TouchEnd:
        case sw.mb.TouchCancel:
        case sw.mb.TouchButton:
          return !0;
        case sw.mb.KeyDown:
        case sw.mb.KeyUp:
          return 0 === (dw & Kw.g.Repeat) && !(0, ow.f)(document.activeElement);
        default:
          return !1
      }
    }

    function Cw(ww) {
      Ow || (Ow = !0, queueMicrotask((() => {
        Ow = !1, ww()
      })))
    }
  },
  44833: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw
    });
    const sw = 2e3
  },
  44838: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      g: () => ow,
      k: () => Kw
    });
    let sw = null;

    function Kw(ww) {
      sw = ww
    }

    function ow(ww) {
      sw === ww && (sw = null)
    }

    function vw() {
      var ww;
      null === (ww = sw) || void 0 === ww || ww()
    }
  },
  44662: (ww, dw, xw) => {
    function sw(ww, dw) {
      if (!Object.prototype.hasOwnProperty.call(ww, dw)) throw new TypeError("attempted to use private field on non-instance");
      return ww
    }
    xw.d(dw, {
      e: () => sw
    })
  },
  44670: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw
    });
    var sw = 0;

    function Kw(ww) {
      return "__private_" + sw++ + "_" + ww
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);