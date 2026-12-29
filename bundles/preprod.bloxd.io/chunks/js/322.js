export const id = 322;
export const ids = [322];
export const modules = {
  44616: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh
    });
    var xh = Bh(1876),
      Vh = Bh(845);

    function kh() {
      return Date.now() - performance.now()
    }
    class Oh {
      constructor() {
        this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = kh(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null, this.embedded = (0, Vh.c)(), this.webView = "undefined" !== typeof navigator && (0, xh.g)(navigator.userAgent), this.timers = 0, this.lastTimerMs = this.startMs, this.longestTimerGapMs = 0, this.heartbeat = null, this.watching = !1, this.onView = hh => {
          for (const bh of hh) this.viewChanges.push([bh.time, bh.isIntersecting]);
          this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
        }, this.onHeartbeat = () => {
          const hh = performance.now();
          this.timers++, this.longestTimerGapMs = Math.max(this.longestTimerGapMs, hh - this.lastTimerMs), this.lastTimerMs = hh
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
          const hh = document.createElement("div");
          hh.style.cssText = "position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1", hh.setAttribute("aria-hidden", "true"), document.documentElement.appendChild(hh), this.viewSentinel = hh, this.viewObserver = new IntersectionObserver(this.onView), this.viewObserver.observe(hh)
        }
      }
      animationFrame() {
        this.rafs++
      }
      paced() {
        (0 === this.held || this.heldAtRaf < this.rafs - 1) && (this.heldRunStartMs = 1 === this.rafs ? this.startMs : performance.now()), this.held++, this.heldAtRaf = this.rafs
      }
      words(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Vh = hh ? this.rafs - 1 : this.rafs;
        return function(hh) {
          let bh = 0 === hh.rafs ? "raf:none" : "raf:some";
          return bh += hh.longestTimerGapMs > 2e3 ? " timers:stopped" : " timers:ran", hh.held > 0 && (bh += " pace:held"), hh.heldRunMs > 1e4 && (bh += " pace:stalled"), hh.blurred && (bh += " blur"), hh.resumed && (bh += " resumed"), hh.embedded && (bh += " embedded"), hh.offscreen && (bh += " offscreen"), hh.clockGainMs > 2e3 && (bh += " clockjump"), hh.webView && (bh += " wv"), hh.linkRead && (bh += " links:read"), hh.joinEarly && (bh += " join:early"), bh
        }({
          clockGainMs: kh() - this.startClockOffsetMs,
          rafs: Vh,
          longestTimerGapMs: this.seenTimers(bh).longestGapMs,
          held: this.held,
          heldRunMs: this.held > 0 && this.heldAtRaf === Vh ? performance.now() - this.heldRunStartMs : 0,
          blurred: this.blurred,
          resumed: this.resumed,
          embedded: this.embedded,
          offscreen: this.offscreenIn(bh),
          webView: this.webView,
          linkRead: Bh >= this.startMs && Bh <= bh,
          joinEarly: xh
        })
      }
      seenTimers(hh) {
        return {
          timers: this.timers,
          longestGapMs: Math.max(this.longestTimerGapMs, hh - this.lastTimerMs)
        }
      }
      seen(hh) {
        return {
          spanMs: Math.max(hh - this.startMs, 0),
          rafs: this.rafs,
          ...this.seenTimers(hh)
        }
      }
      restart(hh) {
        this.watch(), this.rafs = 0, this.timers = 0, this.lastTimerMs = hh, this.longestTimerGapMs = 0, this.heartbeat ??= setInterval(this.onHeartbeat, 250), this.held = 0, this.heldAtRaf = -1, this.startMs = hh, this.startClockOffsetMs = kh(), this.blurred = !this.focused, this.resumed = !1
      }
      pause() {
        null !== this.heartbeat && (clearInterval(this.heartbeat), this.heartbeat = null)
      }
      stop() {
        var hh, bh;
        this.pause(), this.watching && (this.watching = !1, window.removeEventListener("blur", this.onBlur), window.removeEventListener("focus", this.onFocus), document.removeEventListener("freeze", this.onLifecycle), document.removeEventListener("resume", this.onLifecycle), null === (hh = this.viewObserver) || void 0 === hh || hh.disconnect(), this.viewObserver = null, null === (bh = this.viewSentinel) || void 0 === bh || bh.remove(), this.viewSentinel = null, this.viewChanges.length = 0)
      }
      offscreenIn(hh) {
        let bh = !0;
        for (const [Bh, xh] of this.viewChanges)
          if (Bh <= this.startMs + 1e3) bh = xh;
          else if (Bh <= hh - 1e3 && !xh) return !0;
        return !bh
      }
    }
  },
  42588: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => nh,
      e: () => vh,
      f: () => Rh,
      g: () => Zh,
      k: () => mh
    });
    var xh = Bh(423),
      Vh = Bh(2382),
      kh = Bh(8393);
    class Oh {
      constructor(hh, bh) {
        this.width = hh, this.capacity = bh, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(hh * bh)
      }
      push(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Bh = this.data,
          xh = this.next * this.width;
        for (let Vh = 0; Vh < this.width; Vh++) Bh[xh + Vh] = hh[bh + Vh];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Bh = [],
          xh = (this.next - this.size + this.capacity) % this.capacity;
        for (let Vh = 0; Vh < this.size; Vh++) {
          const kh = (xh + Vh) % this.capacity * this.width;
          this.data[kh + hh] >= bh && Bh.push(Array.from(this.data.subarray(kh, kh + this.width)))
        }
        return Bh
      }
      lines() {
        return this.rows().map((hh => hh.join(",")))
      }
    }
    const vh = 16,
      Zh = {
        idle: 0,
        ZW: 1,
        RD: 2,
        nD: 3,
        zH: 4
      },
      Rh = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      nh = {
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
      oh = 12e3,
      Wh = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Th = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Hh = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      th = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      fh = ["nowMs", "change", "count"];

    function Xh(hh) {
      return "js" === hh ? nh.jsClient : nh.wasmClient
    }
    class Kh {
      constructor() {
        this.steps = new Oh(vh, oh), this.events = new Oh(Th.length, oh), this.frames = new Oh(Hh.length, oh), this.cameraSets = new Oh(kh.v, 256), this.changes = new Oh(fh.length, 256)
      }
    }
    const mh = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Th.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(hh, bh) {
        this.startedClient = hh, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Xh(hh)) : bh && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(nh.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new Kh, null !== this.startedClient && this.changeAt(this.startedAtMs, Xh(this.startedClient), 1))
      }
      step(hh, bh) {
        var Bh;
        hh[bh + 6] !== Zh.zH && (null === (Bh = this.rings) || void 0 === Bh || Bh.steps.push(hh, bh))
      }
      cameraSet(hh, bh) {
        var Bh;
        null === (Bh = this.rings) || void 0 === Bh || Bh.cameraSets.push(hh, bh)
      }
      mouseMove(hh, bh) {
        const Bh = this.rings;
        if (null === Bh) return;
        const xh = this.sample;
        xh[0] = hh.timeStamp, xh[1] = performance.now(), xh[2] = hh.movementX, xh[3] = hh.movementY, xh[4] = bh ? 1 : 0, Bh.events.push(xh)
      }
      frame(hh, bh, Bh, xh) {
        const Vh = this.rings;
        if (null === Vh || xh === Rh.none) return;
        const kh = this.sample;
        kh[0] = performance.now(), kh[1] = hh, kh[2] = bh, kh[3] = Bh, kh[4] = xh, Vh.frames.push(kh)
      }
      change(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), hh, bh)
      }
      changeAt(hh, bh, Bh) {
        const xh = this.rings;
        if (null === xh) return;
        const Vh = this.sample;
        Vh[0] = hh, Vh[1] = bh, Vh[2] = Bh, xh.changes.push(Vh)
      }
      dumpText() {
        var hh, bh;
        const Bh = this.rings;
        return [`look records (${this.startedClient}): ${Wh.join(",")}`, ...null !== (hh = null === Bh || void 0 === Bh ? void 0 : Bh.steps.lines()) && void 0 !== hh ? hh : [], `mousemove events: ${Th.join(",")}`, ...null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.events.lines()) && void 0 !== bh ? bh : []].join("\n")
      }
      toJson(hh, bh) {
        var Bh;
        const Vh = hh - 6e4,
          kh = this.rings,
          Oh = function(hh, bh) {
            var Bh;
            let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const kh = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.rows(xh, Vh)) && void 0 !== Bh ? Bh : [];
            return {
              columns: bh,
              fromMs: 0 === kh.length ? null : kh[0][xh],
              rows: kh
            }
          };
        return {
          version: xh.c,
          client: null !== (Bh = this.startedClient) && void 0 !== Bh ? Bh : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: hh,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          gH: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...bh,
          outcomes: Zh,
          frameKinds: Rh,
          changes: nh,
          lookSteps: Oh(null === kh || void 0 === kh ? void 0 : kh.steps, Wh),
          mouseMoves: Oh(null === kh || void 0 === kh ? void 0 : kh.events, Th, 1),
          frames: Oh(null === kh || void 0 === kh ? void 0 : kh.frames, Hh),
          cameraSets: Oh(null === kh || void 0 === kh ? void 0 : kh.cameraSets, th),
          pageChanges: Oh(null === kh || void 0 === kh ? void 0 : kh.changes, fh)
        }
      }
      save(hh) {
        const bh = JSON.stringify(this.toJson(performance.now(), hh));
        (0, Vh.e)(new Blob([bh], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  44654: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh,
      f: () => kh
    });
    let xh = Number.NEGATIVE_INFINITY;

    function Vh() {
      xh = performance.now()
    }

    function kh(hh, bh) {
      return bh - xh <= hh
    }
  },
  44612: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh
    });
    const xh = {
      stop: () => xh,
      fade: () => xh,
      rate: () => xh,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => xh,
      fadeRelativeVolume: () => xh,
      setPannerAttr: () => xh,
      setPosition: () => xh,
      setMuffle: () => xh
    }
  },
  44557: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Th
    });
    var xh = Bh(2678),
      Vh = Bh(8378),
      kh = Bh(42390),
      Oh = Bh(44440),
      vh = Bh(44393);
    const Zh = {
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

    function Rh(hh) {
      const bh = {
        ...Oh.e[hh]
      };
      for (const Bh of Object.keys(Zh[hh])) delete bh[Bh];
      return bh
    }

    function nh() {
      var hh, bh;
      return null === (hh = null === (bh = (0, kh.h)()) || void 0 === bh ? void 0 : bh.localPlayerAlive()) || void 0 === hh || hh
    }

    function oh() {
      var hh, bh;
      return null !== (hh = null === (bh = (0, kh.h)()) || void 0 === bh ? void 0 : bh.localDeaths()) && void 0 !== hh ? hh : null
    }
    const Wh = {
        current: nh,
        watch: hh => {
          let bh = nh(),
            Bh = oh();
          return (0, Vh.r)((() => {
            const xh = nh(),
              Vh = oh(),
              kh = null !== Vh && null !== Bh && Vh !== Bh;
            Bh = Vh, kh ? (bh || hh(!0), hh(!1), xh && hh(!0), bh = xh) : xh !== bh && (bh = xh, hh(xh))
          }))
        }
      },
      Th = {
        states: {
          ...Rh("states"),
          localPlayerAlive: Wh
        },
        events: {
          ...Rh("events"),
          localPlayerAliveSet: {
            watch: Wh.watch
          }
        },
        commands: {
          ...Rh("commands"),
          respawn: () => {
            var hh;
            null === (hh = (0, kh.h)()) || void 0 === hh || hh.respawn()
          },
          playEmote: hh => {
            var bh;
            null === (bh = (0, kh.h)()) || void 0 === bh || bh.send(vh.c.PlayEmote, (0, vh.J)({
              EZ: hh
            }))
          },
          applyTemporaryThirdPerson: hh => {
            var bh;
            let {
              durationMs: Bh
            } = hh;
            null === (bh = (0, kh.h)()) || void 0 === bh || bh.thirdPersonFor(Bh)
          },
          bindCustomButtonKeys: hh => {
            var bh;
            null === (bh = (0, kh.h)()) || void 0 === bh || bh.bindCustomButtonKeys(hh)
          },
          pressCustomButton: hh => {
            let {
              id: bh,
              down: Bh
            } = hh;
            const Vh = (0, kh.h)();
            !0 === (null === Vh || void 0 === Vh ? void 0 : Vh.pressCustomButton(bh, Bh)) && Bh && Vh.predictSpectatorSwitch(bh, xh.c.get("_spectatorSwitch"))
          },
          setLookSensitivity: () => {},
          wakeUp: hh => {
            const bh = (0, vh.T)({
                bW: hh
              }),
              Bh = () => {
                const hh = (0, kh.h)();
                return !(null !== hh && void 0 !== hh && hh.isSessionLive) || hh.send(vh.c.StopSleeping, bh)
              };
            if (!Bh()) {
              const hh = (0, Vh.r)((() => {
                Bh() && hh()
              }))
            }
          },
          setCameraZoom: hh => {
            var bh;
            null === (bh = (0, kh.h)()) || void 0 === bh || bh.setCameraZoom(hh)
          }
        },
        queries: Rh("queries"),
        lookups: {
          ...Rh("lookups"),
          cameraZoom: () => {
            var hh, bh;
            return null !== (hh = null === (bh = (0, kh.h)()) || void 0 === bh ? void 0 : bh.cameraZoom()) && void 0 !== hh ? hh : 0
          }
        }
      }
  },
  44657: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => nh,
      e: () => Rh,
      i: () => Zh
    });
    var xh = Bh(8393),
      Vh = Bh(4835),
      kh = Bh(8185);
    let Oh = !1,
      vh = !1;

    function Zh(hh) {
      Oh = !0;
      try {
        hh()
      } finally {
        Oh = !1
      }
    }

    function Rh(hh, bh) {
      if (Oh) return !1;
      switch (hh) {
        case xh._.MouseDown:
        case xh._.MouseUp:
        case xh._.TouchStart:
        case xh._.TouchEnd:
        case xh._.TouchCancel:
        case xh._.TouchButton:
          return !0;
        case xh._.KeyDown:
        case xh._.KeyUp:
          return 0 === (bh & Vh.f.Repeat) && !(0, kh.c)(document.activeElement);
        default:
          return !1
      }
    }

    function nh(hh) {
      vh || (vh = !0, queueMicrotask((() => {
        vh = !1, hh()
      })))
    }
  },
  44781: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xh
    });
    const xh = 2e3
  },
  44788: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh,
      f: () => kh,
      h: () => Vh
    });
    let xh = null;

    function Vh(hh) {
      xh = hh
    }

    function kh(hh) {
      xh === hh && (xh = null)
    }

    function Oh() {
      var hh;
      null === (hh = xh) || void 0 === hh || hh()
    }
  },
  44623: (hh, bh, Bh) => {
    function xh(hh, bh) {
      if (!Object.prototype.hasOwnProperty.call(hh, bh)) throw new TypeError("attempted to use private field on non-instance");
      return hh
    }
    Bh.d(bh, {
      e: () => xh
    })
  },
  44625: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh
    });
    var xh = 0;

    function Vh(hh) {
      return "__private_" + xh++ + "_" + hh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);