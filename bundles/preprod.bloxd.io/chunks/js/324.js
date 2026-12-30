export const id = 324;
export const ids = [324];
export const modules = {
  44573: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm
    });
    var am = Qm(1117),
      Xm = Qm(857);

    function Om() {
      return Date.now() - performance.now()
    }
    class nm {
      constructor() {
        this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.longestRunMs = 0, this.longestRunWord = null, this.longestRunPartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = Om(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null, this.embedded = (0, Xm.h)(), this.webView = "undefined" !== typeof navigator && (0, am.h)(navigator.userAgent), this.timers = 0, this.lastTimerMs = this.startMs, this.longestTimerGapMs = 0, this.heartbeat = null, this.watching = !1, this.onView = mm => {
          for (const xm of mm) this.viewChanges.push([xm.time, xm.isIntersecting]);
          this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
        }, this.onHeartbeat = () => {
          const mm = performance.now();
          this.timers++, this.longestTimerGapMs = Math.max(this.longestTimerGapMs, mm - this.lastTimerMs), this.lastTimerMs = mm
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
          const mm = document.createElement("div");
          mm.style.cssText = "position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1", mm.setAttribute("aria-hidden", "true"), document.documentElement.appendChild(mm), this.viewSentinel = mm, this.viewObserver = new IntersectionObserver(this.onView), this.viewObserver.observe(mm)
        }
      }
      animationFrame() {
        this.rafs++
      }
      paced() {
        (0 === this.held || this.heldAtRaf < this.rafs - 1) && (this.heldRunStartMs = 1 === this.rafs ? this.startMs : performance.now()), this.held++, this.heldAtRaf = this.rafs
      }
      words(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Xm = mm ? this.rafs - 1 : this.rafs;
        return function(mm) {
          let xm = 0 === mm.rafs ? "raf:none" : "raf:some";
          return xm += mm.longestTimerGapMs > 2e3 ? " timers:stopped" : " timers:ran", mm.held > 0 && (xm += " pace:held"), mm.heldRunMs > 1e4 && (xm += " pace:stalled"), mm.blurred && (xm += " blur"), mm.resumed && (xm += " resumed"), mm.embedded && (xm += " embedded"), mm.offscreen && (xm += " offscreen"), mm.clockGainMs > 2e3 && (xm += " clockjump"), mm.webView && (xm += " wv"), mm.linkRead && (xm += " links:read"), mm.joinEarly && (xm += " join:early"), xm
        }({
          clockGainMs: Om() - this.startClockOffsetMs,
          rafs: Xm,
          longestTimerGapMs: this.seenTimers(xm).longestGapMs,
          held: this.held,
          heldRunMs: this.heldRunMs(mm, performance.now()),
          blurred: this.blurred,
          resumed: this.resumed,
          embedded: this.embedded,
          offscreen: this.offscreenIn(xm),
          webView: this.webView,
          linkRead: Qm >= this.startMs && Qm <= xm,
          joinEarly: am
        })
      }
      heldRunMs(mm, xm) {
        const Qm = mm ? this.rafs - 1 : this.rafs;
        return this.held > 0 && this.heldAtRaf === Qm ? xm - this.heldRunStartMs : 0
      }
      ran(mm, xm, Qm) {
        mm > this.longestRunMs && (this.longestRunMs = mm, this.longestRunWord = xm, this.longestRunPartMs = Qm)
      }
      get heldRun() {
        return null === this.longestRunWord ? null : {
          ms: this.longestRunMs,
          word: this.longestRunWord,
          partMs: this.longestRunPartMs
        }
      }
      focusWord() {
        var mm;
        return this.focused ? null : document.hasFocus() && "IFRAME" === (null === (mm = document.activeElement) || void 0 === mm ? void 0 : mm.tagName) ? "focus:frame" : "focus:away"
      }
      seenTimers(mm) {
        return {
          timers: this.timers,
          longestGapMs: Math.max(this.longestTimerGapMs, mm - this.lastTimerMs)
        }
      }
      seen(mm) {
        return {
          spanMs: Math.max(mm - this.startMs, 0),
          rafs: this.rafs,
          ...this.seenTimers(mm)
        }
      }
      restart(mm) {
        this.watch(), this.rafs = 0, this.timers = 0, this.lastTimerMs = mm, this.longestTimerGapMs = 0, this.heartbeat ??= setInterval(this.onHeartbeat, 250), this.held = 0, this.heldAtRaf = -1, this.longestRunMs = 0, this.longestRunWord = null, this.longestRunPartMs = 0, this.startMs = mm, this.startClockOffsetMs = Om(), this.blurred = !this.focused, this.resumed = !1
      }
      pause() {
        null !== this.heartbeat && (clearInterval(this.heartbeat), this.heartbeat = null)
      }
      stop() {
        var mm, xm;
        this.pause(), this.watching && (this.watching = !1, window.removeEventListener("blur", this.onBlur), window.removeEventListener("focus", this.onFocus), document.removeEventListener("freeze", this.onLifecycle), document.removeEventListener("resume", this.onLifecycle), null === (mm = this.viewObserver) || void 0 === mm || mm.disconnect(), this.viewObserver = null, null === (xm = this.viewSentinel) || void 0 === xm || xm.remove(), this.viewSentinel = null, this.viewChanges.length = 0)
      }
      offscreenIn(mm) {
        let xm = !0;
        for (const [Qm, am] of this.viewChanges)
          if (Qm <= this.startMs + 1e3) xm = am;
          else if (Qm <= mm - 1e3 && !am) return !0;
        return !xm
      }
    }
  },
  42492: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Km,
      g: () => gm,
      h: () => cm,
      j: () => Ym,
      m: () => tm
    });
    var am = Qm(451),
      Xm = Qm(2411),
      Om = Qm(8532);
    class nm {
      constructor(mm, xm) {
        this.width = mm, this.capacity = xm, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(mm * xm)
      }
      push(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Qm = this.data,
          am = this.next * this.width;
        for (let Xm = 0; Xm < this.width; Xm++) Qm[am + Xm] = mm[xm + Xm];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Qm = [],
          am = (this.next - this.size + this.capacity) % this.capacity;
        for (let Xm = 0; Xm < this.size; Xm++) {
          const Om = (am + Xm) % this.capacity * this.width;
          this.data[Om + mm] >= xm && Qm.push(Array.from(this.data.subarray(Om, Om + this.width)))
        }
        return Qm
      }
      lines() {
        return this.rows().map((mm => mm.join(",")))
      }
    }
    const gm = 16,
      Ym = {
        idle: 0,
        RK: 1,
        iN: 2,
        qN: 3,
        oF: 4
      },
      cm = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Km = {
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
      ym = 12e3,
      em = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Fm = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      bm = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Vm = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Dm = ["nowMs", "change", "count"];

    function um(mm) {
      return "js" === mm ? Km.jsClient : Km.wasmClient
    }
    class Pm {
      constructor() {
        this.steps = new nm(gm, ym), this.events = new nm(Fm.length, ym), this.frames = new nm(bm.length, ym), this.cameraSets = new nm(Om.t, 256), this.changes = new nm(Dm.length, 256)
      }
    }
    const tm = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Fm.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(mm, xm) {
        this.startedClient = mm, this.startedAtMs = performance.now(), null !== this.rings ? this.change(um(mm)) : xm && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Km.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new Pm, null !== this.startedClient && this.changeAt(this.startedAtMs, um(this.startedClient), 1))
      }
      step(mm, xm) {
        var Qm;
        mm[xm + 6] !== Ym.oF && (null === (Qm = this.rings) || void 0 === Qm || Qm.steps.push(mm, xm))
      }
      cameraSet(mm, xm) {
        var Qm;
        null === (Qm = this.rings) || void 0 === Qm || Qm.cameraSets.push(mm, xm)
      }
      mouseMove(mm, xm) {
        const Qm = this.rings;
        if (null === Qm) return;
        const am = this.sample;
        am[0] = mm.timeStamp, am[1] = performance.now(), am[2] = mm.movementX, am[3] = mm.movementY, am[4] = xm ? 1 : 0, Qm.events.push(am)
      }
      frame(mm, xm, Qm, am) {
        const Xm = this.rings;
        if (null === Xm || am === cm.none) return;
        const Om = this.sample;
        Om[0] = performance.now(), Om[1] = mm, Om[2] = xm, Om[3] = Qm, Om[4] = am, Xm.frames.push(Om)
      }
      change(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), mm, xm)
      }
      changeAt(mm, xm, Qm) {
        const am = this.rings;
        if (null === am) return;
        const Xm = this.sample;
        Xm[0] = mm, Xm[1] = xm, Xm[2] = Qm, am.changes.push(Xm)
      }
      dumpText() {
        var mm, xm;
        const Qm = this.rings;
        return [`look records (${this.startedClient}): ${em.join(",")}`, ...null !== (mm = null === Qm || void 0 === Qm ? void 0 : Qm.steps.lines()) && void 0 !== mm ? mm : [], `mousemove events: ${Fm.join(",")}`, ...null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.events.lines()) && void 0 !== xm ? xm : []].join("\n")
      }
      toJson(mm, xm) {
        var Qm;
        const Xm = mm - 6e4,
          Om = this.rings,
          nm = function(mm, xm) {
            var Qm;
            let am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Om = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.rows(am, Xm)) && void 0 !== Qm ? Qm : [];
            return {
              columns: xm,
              fromMs: 0 === Om.length ? null : Om[0][am],
              rows: Om
            }
          };
        return {
          version: am.c,
          client: null !== (Qm = this.startedClient) && void 0 !== Qm ? Qm : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: mm,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          tF: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...xm,
          outcomes: Ym,
          frameKinds: cm,
          changes: Km,
          lookSteps: nm(null === Om || void 0 === Om ? void 0 : Om.steps, em),
          mouseMoves: nm(null === Om || void 0 === Om ? void 0 : Om.events, Fm, 1),
          frames: nm(null === Om || void 0 === Om ? void 0 : Om.frames, bm),
          cameraSets: nm(null === Om || void 0 === Om ? void 0 : Om.cameraSets, Vm),
          pageChanges: nm(null === Om || void 0 === Om ? void 0 : Om.changes, Dm)
        }
      }
      save(mm) {
        const xm = JSON.stringify(this.toJson(performance.now(), mm));
        (0, Xm.e)(new Blob([xm], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  44602: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Xm,
      g: () => Om
    });
    let am = Number.NEGATIVE_INFINITY;

    function Xm() {
      am = performance.now()
    }

    function Om(mm, xm) {
      return xm - am <= mm
    }
  },
  44571: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => am
    });
    const am = {
      stop: () => am,
      fade: () => am,
      rate: () => am,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => am,
      fadeRelativeVolume: () => am,
      setPannerAttr: () => am,
      setPosition: () => am,
      setMuffle: () => am
    }
  },
  44528: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Fm
    });
    var am = Qm(2724),
      Xm = Qm(8514),
      Om = Qm(42310),
      nm = Qm(44439),
      gm = Qm(44387);
    const Ym = {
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

    function cm(mm) {
      const xm = {
        ...nm.d[mm]
      };
      for (const Qm of Object.keys(Ym[mm])) delete xm[Qm];
      return xm
    }

    function Km() {
      var mm, xm;
      return null === (mm = null === (xm = (0, Om.g)()) || void 0 === xm ? void 0 : xm.localPlayerAlive()) || void 0 === mm || mm
    }

    function ym() {
      var mm, xm;
      return null !== (mm = null === (xm = (0, Om.g)()) || void 0 === xm ? void 0 : xm.localDeaths()) && void 0 !== mm ? mm : null
    }
    const em = {
        current: Km,
        watch: mm => {
          let xm = Km(),
            Qm = ym();
          return (0, Xm.q)((() => {
            const am = Km(),
              Xm = ym(),
              Om = null !== Xm && null !== Qm && Xm !== Qm;
            Qm = Xm, Om ? (xm || mm(!0), mm(!1), am && mm(!0), xm = am) : am !== xm && (xm = am, mm(am))
          }))
        }
      },
      Fm = {
        states: {
          ...cm("states"),
          localPlayerAlive: em
        },
        events: {
          ...cm("events"),
          localPlayerAliveSet: {
            watch: em.watch
          }
        },
        commands: {
          ...cm("commands"),
          respawn: () => {
            var mm;
            null === (mm = (0, Om.g)()) || void 0 === mm || mm.respawn()
          },
          playEmote: mm => {
            var xm;
            null === (xm = (0, Om.g)()) || void 0 === xm || xm.send(gm.e.PlayEmote, (0, gm.S)({
              tY: mm
            }))
          },
          applyTemporaryThirdPerson: mm => {
            var xm;
            let {
              durationMs: Qm
            } = mm;
            null === (xm = (0, Om.g)()) || void 0 === xm || xm.thirdPersonFor(Qm)
          },
          bindCustomButtonKeys: mm => {
            var xm;
            null === (xm = (0, Om.g)()) || void 0 === xm || xm.bindCustomButtonKeys(mm)
          },
          pressCustomButton: mm => {
            let {
              id: xm,
              down: Qm
            } = mm;
            const Xm = (0, Om.g)();
            !0 === (null === Xm || void 0 === Xm ? void 0 : Xm.pressCustomButton(xm, Qm)) && Qm && Xm.predictSpectatorSwitch(xm, am.d.get("_spectatorSwitch"))
          },
          setLookSensitivity: () => {},
          wakeUp: mm => {
            const xm = (0, gm.bb)({
                og: mm
              }),
              Qm = () => {
                const mm = (0, Om.g)();
                return !(null !== mm && void 0 !== mm && mm.isSessionLive) || mm.send(gm.e.StopSleeping, xm)
              };
            if (!Qm()) {
              const mm = (0, Xm.q)((() => {
                Qm() && mm()
              }))
            }
          },
          setCameraZoom: mm => {
            var xm;
            null === (xm = (0, Om.g)()) || void 0 === xm || xm.setCameraZoom(mm)
          }
        },
        queries: cm("queries"),
        lookups: {
          ...cm("lookups"),
          cameraZoom: () => {
            var mm, xm;
            return null !== (mm = null === (xm = (0, Om.g)()) || void 0 === xm ? void 0 : xm.cameraZoom()) && void 0 !== mm ? mm : 0
          }
        }
      }
  },
  44610: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Km,
      e: () => cm,
      h: () => Ym
    });
    var am = Qm(8532),
      Xm = Qm(5031),
      Om = Qm(8336);
    let nm = !1,
      gm = !1;

    function Ym(mm) {
      nm = !0;
      try {
        mm()
      } finally {
        nm = !1
      }
    }

    function cm(mm, xm) {
      if (nm) return !1;
      switch (mm) {
        case am.kb.MouseDown:
        case am.kb.MouseUp:
        case am.kb.TouchStart:
        case am.kb.TouchEnd:
        case am.kb.TouchCancel:
        case am.kb.TouchButton:
          return !0;
        case am.kb.KeyDown:
        case am.kb.KeyUp:
          return 0 === (xm & Xm.e.Repeat) && !(0, Om.d)(document.activeElement);
        default:
          return !1
      }
    }

    function Km(mm) {
      gm || (gm = !0, queueMicrotask((() => {
        gm = !1, mm()
      })))
    }
  },
  44734: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am
    });
    const am = 2e3
  },
  44736: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm,
      i: () => Om,
      m: () => Xm
    });
    let am = null;

    function Xm(mm) {
      am = mm
    }

    function Om(mm) {
      am === mm && (am = null)
    }

    function nm() {
      var mm;
      null === (mm = am) || void 0 === mm || mm()
    }
  },
  44579: (mm, xm, Qm) => {
    function am(mm, xm) {
      if (!Object.prototype.hasOwnProperty.call(mm, xm)) throw new TypeError("attempted to use private field on non-instance");
      return mm
    }
    Qm.d(xm, {
      b: () => am
    })
  },
  44584: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm
    });
    var am = 0;

    function Xm(mm) {
      return "__private_" + am++ + "_" + mm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);