export const id = 325;
export const ids = [325];
export const modules = {
  45138: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU
    });
    var EU = aU(1179),
      cU = aU(908);

    function XU(UU) {
      let pU = 0 === UU.rafs ? "raf:none" : "raf:some";
      return pU += UU.longestTimerGapMs > 2e3 ? " timers:stopped" : " timers:ran", UU.held > 0 && (pU += " pace:held"), UU.heldRunMs > 1e4 && (pU += " pace:stalled"), UU.blurred && (pU += " blur"), UU.resumed && (pU += " resumed"), UU.embedded && (pU += " embedded"), UU.offscreen && (pU += " offscreen"), UU.clockGainMs > 2e3 && (pU += " clockjump"), UU.webView && (pU += " wv"), UU.linkRead && (pU += " links:read"), UU.joinEarly && (pU += " join:early"), pU
    }

    function dU() {
      return Date.now() - performance.now()
    }
    class HU {
      constructor() {
        this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.longestRunMs = 0, this.longestRunWord = null, this.longestRunPartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = dU(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null, this.embedded = (0, cU.h)(), this.webView = "undefined" !== typeof navigator && (0, EU.k)(navigator.userAgent), this.timers = 0, this.lastTimerMs = this.startMs, this.longestTimerGapMs = 0, this.heartbeat = null, this.watching = !1, this.onView = UU => {
          for (const pU of UU) this.viewChanges.push([pU.time, pU.isIntersecting]);
          this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
        }, this.onHeartbeat = () => {
          const UU = performance.now();
          this.timers++, this.longestTimerGapMs = Math.max(this.longestTimerGapMs, UU - this.lastTimerMs), this.lastTimerMs = UU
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
          const UU = document.createElement("div");
          UU.style.cssText = "position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1", UU.setAttribute("aria-hidden", "true"), document.documentElement.appendChild(UU), this.viewSentinel = UU, this.viewObserver = new IntersectionObserver(this.onView), this.viewObserver.observe(UU)
        }
      }
      animationFrame() {
        this.rafs++
      }
      paced() {
        (0 === this.held || this.heldAtRaf < this.rafs - 1) && (this.heldRunStartMs = 1 === this.rafs ? this.startMs : performance.now()), this.held++, this.heldAtRaf = this.rafs
      }
      words(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          EU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const cU = UU ? this.rafs - 1 : this.rafs;
        return XU({
          clockGainMs: dU() - this.startClockOffsetMs,
          rafs: cU,
          longestTimerGapMs: this.seenTimers(pU).longestGapMs,
          held: this.held,
          heldRunMs: this.heldRunMs(UU, performance.now()),
          blurred: this.blurred,
          resumed: this.resumed,
          embedded: this.embedded,
          offscreen: this.offscreenIn(pU),
          webView: this.webView,
          linkRead: aU >= this.startMs && aU <= pU,
          joinEarly: EU
        })
      }
      heldRunMs(UU, pU) {
        const aU = UU ? this.rafs - 1 : this.rafs;
        return this.held > 0 && this.heldAtRaf === aU ? pU - this.heldRunStartMs : 0
      }
      ran(UU, pU, aU) {
        UU > this.longestRunMs && (this.longestRunMs = UU, this.longestRunWord = pU, this.longestRunPartMs = aU)
      }
      get heldRun() {
        return null === this.longestRunWord ? null : {
          ms: this.longestRunMs,
          word: this.longestRunWord,
          partMs: this.longestRunPartMs
        }
      }
      focusWord() {
        var UU;
        return this.focused ? null : document.hasFocus() && "IFRAME" === (null === (UU = document.activeElement) || void 0 === UU ? void 0 : UU.tagName) ? "focus:frame" : "focus:away"
      }
      seenTimers(UU) {
        return {
          timers: this.timers,
          longestGapMs: Math.max(this.longestTimerGapMs, UU - this.lastTimerMs)
        }
      }
      seen(UU) {
        return {
          spanMs: Math.max(UU - this.startMs, 0),
          rafs: this.rafs,
          ...this.seenTimers(UU)
        }
      }
      restart(UU) {
        this.watch(), this.rafs = 0, this.timers = 0, this.lastTimerMs = UU, this.longestTimerGapMs = 0, this.heartbeat ??= setInterval(this.onHeartbeat, 250), this.held = 0, this.heldAtRaf = -1, this.longestRunMs = 0, this.longestRunWord = null, this.longestRunPartMs = 0, this.startMs = UU, this.startClockOffsetMs = dU(), this.blurred = !this.focused, this.resumed = !1
      }
      pause() {
        null !== this.heartbeat && (clearInterval(this.heartbeat), this.heartbeat = null)
      }
      stop() {
        var UU, pU;
        this.pause(), this.watching && (this.watching = !1, window.removeEventListener("blur", this.onBlur), window.removeEventListener("focus", this.onFocus), document.removeEventListener("freeze", this.onLifecycle), document.removeEventListener("resume", this.onLifecycle), null === (UU = this.viewObserver) || void 0 === UU || UU.disconnect(), this.viewObserver = null, null === (pU = this.viewSentinel) || void 0 === pU || pU.remove(), this.viewSentinel = null, this.viewChanges.length = 0)
      }
      offscreenIn(UU) {
        let pU = !0;
        for (const [aU, EU] of this.viewChanges)
          if (aU <= this.startMs + 1e3) pU = EU;
          else if (aU <= UU - 1e3 && !EU) return !0;
        return !pU
      }
    }
  },
  43110: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => DU,
      e: () => HU,
      f: () => hU,
      i: () => sU,
      l: () => rU
    });
    var EU = aU(463),
      cU = aU(2489),
      XU = aU(8673);
    class dU {
      constructor(UU, pU) {
        this.width = UU, this.capacity = pU, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(UU * pU)
      }
      push(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const aU = this.data,
          EU = this.next * this.width;
        for (let cU = 0; cU < this.width; cU++) aU[EU + cU] = UU[pU + cU];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const aU = [],
          EU = (this.next - this.size + this.capacity) % this.capacity;
        for (let cU = 0; cU < this.size; cU++) {
          const XU = (EU + cU) % this.capacity * this.width;
          this.data[XU + UU] >= pU && aU.push(Array.from(this.data.subarray(XU, XU + this.width)))
        }
        return aU
      }
      lines() {
        return this.rows().map((UU => UU.join(",")))
      }
    }
    const HU = 16,
      sU = {
        idle: 0,
        pA: 1,
        nB: 2,
        qB: 3,
        jM: 4
      },
      hU = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      DU = {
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
      vU = 12e3,
      AU = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      nU = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      MU = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      KU = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      VU = ["nowMs", "change", "count"];

    function bU(UU) {
      return "js" === UU ? DU.jsClient : DU.wasmClient
    }
    class CU {
      constructor() {
        this.steps = new dU(HU, vU), this.events = new dU(nU.length, vU), this.frames = new dU(MU.length, vU), this.cameraSets = new dU(XU.B, 256), this.changes = new dU(VU.length, 256)
      }
    }
    const rU = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(nU.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(UU, pU) {
        this.startedClient = UU, this.startedAtMs = performance.now(), null !== this.rings ? this.change(bU(UU)) : pU && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(DU.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new CU, null !== this.startedClient && this.changeAt(this.startedAtMs, bU(this.startedClient), 1))
      }
      step(UU, pU) {
        var aU;
        UU[pU + 6] !== sU.jM && (null === (aU = this.rings) || void 0 === aU || aU.steps.push(UU, pU))
      }
      cameraSet(UU, pU) {
        var aU;
        null === (aU = this.rings) || void 0 === aU || aU.cameraSets.push(UU, pU)
      }
      mouseMove(UU, pU) {
        const aU = this.rings;
        if (null === aU) return;
        const EU = this.sample;
        EU[0] = UU.timeStamp, EU[1] = performance.now(), EU[2] = UU.movementX, EU[3] = UU.movementY, EU[4] = pU ? 1 : 0, aU.events.push(EU)
      }
      frame(UU, pU, aU, EU) {
        const cU = this.rings;
        if (null === cU || EU === hU.none) return;
        const XU = this.sample;
        XU[0] = performance.now(), XU[1] = UU, XU[2] = pU, XU[3] = aU, XU[4] = EU, cU.frames.push(XU)
      }
      change(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), UU, pU)
      }
      changeAt(UU, pU, aU) {
        const EU = this.rings;
        if (null === EU) return;
        const cU = this.sample;
        cU[0] = UU, cU[1] = pU, cU[2] = aU, EU.changes.push(cU)
      }
      dumpText() {
        var UU, pU;
        const aU = this.rings;
        return [`look records (${this.startedClient}): ${AU.join(",")}`, ...null !== (UU = null === aU || void 0 === aU ? void 0 : aU.steps.lines()) && void 0 !== UU ? UU : [], `mousemove events: ${nU.join(",")}`, ...null !== (pU = null === aU || void 0 === aU ? void 0 : aU.events.lines()) && void 0 !== pU ? pU : []].join("\n")
      }
      toJson(UU, pU) {
        var aU;
        const cU = UU - 6e4,
          XU = this.rings,
          dU = function(UU, pU) {
            var aU;
            let EU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const XU = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.rows(EU, cU)) && void 0 !== aU ? aU : [];
            return {
              columns: pU,
              fromMs: 0 === XU.length ? null : XU[0][EU],
              rows: XU
            }
          };
        return {
          version: EU.b,
          client: null !== (aU = this.startedClient) && void 0 !== aU ? aU : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: UU,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          YM: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...pU,
          outcomes: sU,
          frameKinds: hU,
          changes: DU,
          lookSteps: dU(null === XU || void 0 === XU ? void 0 : XU.steps, AU),
          mouseMoves: dU(null === XU || void 0 === XU ? void 0 : XU.events, nU, 1),
          frames: dU(null === XU || void 0 === XU ? void 0 : XU.frames, MU),
          cameraSets: dU(null === XU || void 0 === XU ? void 0 : XU.cameraSets, KU),
          pageChanges: dU(null === XU || void 0 === XU ? void 0 : XU.changes, VU)
        }
      }
      save(UU) {
        const pU = JSON.stringify(this.toJson(performance.now(), UU));
        (0, cU.e)(new Blob([pU], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  45178: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => cU,
      f: () => XU
    });
    let EU = Number.NEGATIVE_INFINITY;

    function cU() {
      EU = performance.now()
    }

    function XU(UU, pU) {
      return pU - EU <= UU
    }
  },
  45136: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU
    });
    const EU = {
      stop: () => EU,
      fade: () => EU,
      rate: () => EU,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => EU,
      fadeRelativeVolume: () => EU,
      setPannerAttr: () => EU,
      setPosition: () => EU,
      setMuffle: () => EU
    }
  },
  45091: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => nU
    });
    var EU = aU(2791),
      cU = aU(8660),
      XU = aU(42927),
      dU = aU(44984),
      HU = aU(44930);
    const sU = {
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

    function hU(UU) {
      const pU = {
        ...dU.e[UU]
      };
      for (const aU of Object.keys(sU[UU])) delete pU[aU];
      return pU
    }

    function DU() {
      var UU, pU;
      return null === (UU = null === (pU = (0, XU.j)()) || void 0 === pU ? void 0 : pU.localPlayerAlive()) || void 0 === UU || UU
    }

    function vU() {
      var UU, pU;
      return null !== (UU = null === (pU = (0, XU.j)()) || void 0 === pU ? void 0 : pU.localDeaths()) && void 0 !== UU ? UU : null
    }
    const AU = {
        current: DU,
        watch: UU => {
          let pU = DU(),
            aU = vU();
          return (0, cU.C)((() => {
            const EU = DU(),
              cU = vU(),
              XU = null !== cU && null !== aU && cU !== aU;
            aU = cU, XU ? (pU || UU(!0), UU(!1), EU && UU(!0), pU = EU) : EU !== pU && (pU = EU, UU(EU))
          }))
        }
      },
      nU = {
        states: {
          ...hU("states"),
          localPlayerAlive: AU
        },
        events: {
          ...hU("events"),
          localPlayerAliveSet: {
            watch: AU.watch
          }
        },
        commands: {
          ...hU("commands"),
          respawn: () => {
            var UU;
            null === (UU = (0, XU.j)()) || void 0 === UU || UU.respawn()
          },
          playEmote: UU => {
            var pU;
            null === (pU = (0, XU.j)()) || void 0 === pU || pU.send(HU.c.PlayEmote, (0, HU.S)({
              rs: UU
            }))
          },
          applyTemporaryThirdPerson: UU => {
            var pU;
            let {
              durationMs: aU
            } = UU;
            null === (pU = (0, XU.j)()) || void 0 === pU || pU.thirdPersonFor(aU)
          },
          bindCustomButtonKeys: UU => {
            var pU;
            null === (pU = (0, XU.j)()) || void 0 === pU || pU.bindCustomButtonKeys(UU)
          },
          pressCustomButton: UU => {
            let {
              id: pU,
              down: aU
            } = UU;
            const cU = (0, XU.j)();
            !0 === (null === cU || void 0 === cU ? void 0 : cU.pressCustomButton(pU, aU)) && aU && cU.predictSpectatorSwitch(pU, EU.e.get("_spectatorSwitch"))
          },
          setLookSensitivity: () => {},
          wakeUp: UU => {
            const pU = (0, HU.cb)({
                ld: UU
              }),
              aU = () => {
                const UU = (0, XU.j)();
                return !(null !== UU && void 0 !== UU && UU.isSessionLive) || UU.send(HU.c.StopSleeping, pU)
              };
            if (!aU()) {
              const UU = (0, cU.C)((() => {
                aU() && UU()
              }))
            }
          },
          setCameraZoom: UU => {
            var pU;
            null === (pU = (0, XU.j)()) || void 0 === pU || pU.setCameraZoom(UU)
          }
        },
        queries: hU("queries"),
        lookups: {
          ...hU("lookups"),
          cameraZoom: () => {
            var UU, pU;
            return null !== (UU = null === (pU = (0, XU.j)()) || void 0 === pU ? void 0 : pU.cameraZoom()) && void 0 !== UU ? UU : 0
          }
        }
      }
  },
  45183: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => DU,
      d: () => hU,
      g: () => sU
    });
    var EU = aU(8673),
      cU = aU(5061),
      XU = aU(8477);
    let dU = !1,
      HU = !1;

    function sU(UU) {
      dU = !0;
      try {
        UU()
      } finally {
        dU = !1
      }
    }

    function hU(UU, pU) {
      if (dU) return !1;
      switch (UU) {
        case EU.pb.MouseDown:
        case EU.pb.MouseUp:
        case EU.pb.TouchStart:
        case EU.pb.TouchEnd:
        case EU.pb.TouchCancel:
        case EU.pb.TouchButton:
          return !0;
        case EU.pb.KeyDown:
        case EU.pb.KeyUp:
          return 0 === (pU & cU.e.Repeat) && !(0, XU.e)(document.activeElement);
        default:
          return !1
      }
    }

    function DU(UU) {
      HU || (HU = !0, queueMicrotask((() => {
        HU = !1, UU()
      })))
    }
  },
  45311: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU
    });
    const EU = 2e3
  },
  45313: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      e: () => XU,
      g: () => cU
    });
    let EU = null;

    function cU(UU) {
      EU = UU
    }

    function XU(UU) {
      EU === UU && (EU = null)
    }

    function dU() {
      var UU;
      null === (UU = EU) || void 0 === UU || UU()
    }
  },
  45147: (UU, pU, aU) => {
    function EU(UU, pU) {
      if (!Object.prototype.hasOwnProperty.call(UU, pU)) throw new TypeError("attempted to use private field on non-instance");
      return UU
    }
    aU.d(pU, {
      b: () => EU
    })
  },
  45155: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU
    });
    var EU = 0;

    function cU(UU) {
      return "__private_" + EU++ + "_" + UU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);