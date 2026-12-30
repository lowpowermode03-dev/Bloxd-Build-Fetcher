export const id = 324;
export const ids = [324];
export const modules = {
  44994: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD
    });
    var cD = aD(1137),
      mD = aD(837);

    function kD() {
      return Date.now() - performance.now()
    }
    class TD {
      constructor() {
        this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.longestRunMs = 0, this.longestRunWord = null, this.longestRunPartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = kD(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null, this.embedded = (0, mD.d)(), this.webView = "undefined" !== typeof navigator && (0, cD.j)(navigator.userAgent), this.timers = 0, this.lastTimerMs = this.startMs, this.longestTimerGapMs = 0, this.heartbeat = null, this.watching = !1, this.onView = DD => {
          for (const ED of DD) this.viewChanges.push([ED.time, ED.isIntersecting]);
          this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
        }, this.onHeartbeat = () => {
          const DD = performance.now();
          this.timers++, this.longestTimerGapMs = Math.max(this.longestTimerGapMs, DD - this.lastTimerMs), this.lastTimerMs = DD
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
          const DD = document.createElement("div");
          DD.style.cssText = "position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1", DD.setAttribute("aria-hidden", "true"), document.documentElement.appendChild(DD), this.viewSentinel = DD, this.viewObserver = new IntersectionObserver(this.onView), this.viewObserver.observe(DD)
        }
      }
      animationFrame() {
        this.rafs++
      }
      paced() {
        (0 === this.held || this.heldAtRaf < this.rafs - 1) && (this.heldRunStartMs = 1 === this.rafs ? this.startMs : performance.now()), this.held++, this.heldAtRaf = this.rafs
      }
      words(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          cD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const mD = DD ? this.rafs - 1 : this.rafs;
        return function(DD) {
          let ED = 0 === DD.rafs ? "raf:none" : "raf:some";
          return ED += DD.longestTimerGapMs > 2e3 ? " timers:stopped" : " timers:ran", DD.held > 0 && (ED += " pace:held"), DD.heldRunMs > 1e4 && (ED += " pace:stalled"), DD.blurred && (ED += " blur"), DD.resumed && (ED += " resumed"), DD.embedded && (ED += " embedded"), DD.offscreen && (ED += " offscreen"), DD.clockGainMs > 2e3 && (ED += " clockjump"), DD.webView && (ED += " wv"), DD.linkRead && (ED += " links:read"), DD.joinEarly && (ED += " join:early"), ED
        }({
          clockGainMs: kD() - this.startClockOffsetMs,
          rafs: mD,
          longestTimerGapMs: this.seenTimers(ED).longestGapMs,
          held: this.held,
          heldRunMs: this.heldRunMs(DD, performance.now()),
          blurred: this.blurred,
          resumed: this.resumed,
          embedded: this.embedded,
          offscreen: this.offscreenIn(ED),
          webView: this.webView,
          linkRead: aD >= this.startMs && aD <= ED,
          joinEarly: cD
        })
      }
      heldRunMs(DD, ED) {
        const aD = DD ? this.rafs - 1 : this.rafs;
        return this.held > 0 && this.heldAtRaf === aD ? ED - this.heldRunStartMs : 0
      }
      ran(DD, ED, aD) {
        DD > this.longestRunMs && (this.longestRunMs = DD, this.longestRunWord = ED, this.longestRunPartMs = aD)
      }
      get heldRun() {
        return null === this.longestRunWord ? null : {
          ms: this.longestRunMs,
          word: this.longestRunWord,
          partMs: this.longestRunPartMs
        }
      }
      focusWord() {
        var DD;
        return this.focused ? null : document.hasFocus() && "IFRAME" === (null === (DD = document.activeElement) || void 0 === DD ? void 0 : DD.tagName) ? "focus:frame" : "focus:away"
      }
      seenTimers(DD) {
        return {
          timers: this.timers,
          longestGapMs: Math.max(this.longestTimerGapMs, DD - this.lastTimerMs)
        }
      }
      seen(DD) {
        return {
          spanMs: Math.max(DD - this.startMs, 0),
          rafs: this.rafs,
          ...this.seenTimers(DD)
        }
      }
      restart(DD) {
        this.watch(), this.rafs = 0, this.timers = 0, this.lastTimerMs = DD, this.longestTimerGapMs = 0, this.heartbeat ??= setInterval(this.onHeartbeat, 250), this.held = 0, this.heldAtRaf = -1, this.longestRunMs = 0, this.longestRunWord = null, this.longestRunPartMs = 0, this.startMs = DD, this.startClockOffsetMs = kD(), this.blurred = !this.focused, this.resumed = !1
      }
      pause() {
        null !== this.heartbeat && (clearInterval(this.heartbeat), this.heartbeat = null)
      }
      stop() {
        var DD, ED;
        this.pause(), this.watching && (this.watching = !1, window.removeEventListener("blur", this.onBlur), window.removeEventListener("focus", this.onFocus), document.removeEventListener("freeze", this.onLifecycle), document.removeEventListener("resume", this.onLifecycle), null === (DD = this.viewObserver) || void 0 === DD || DD.disconnect(), this.viewObserver = null, null === (ED = this.viewSentinel) || void 0 === ED || ED.remove(), this.viewSentinel = null, this.viewChanges.length = 0)
      }
      offscreenIn(DD) {
        let ED = !0;
        for (const [aD, cD] of this.viewChanges)
          if (aD <= this.startMs + 1e3) ED = cD;
          else if (aD <= DD - 1e3 && !cD) return !0;
        return !ED
      }
    }
  },
  42878: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => ID,
      e: () => vD,
      g: () => sD,
      j: () => nD,
      m: () => bD
    });
    var cD = aD(436),
      mD = aD(2487),
      kD = aD(8578);
    class TD {
      constructor(DD, ED) {
        this.width = DD, this.capacity = ED, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(DD * ED)
      }
      push(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const aD = this.data,
          cD = this.next * this.width;
        for (let mD = 0; mD < this.width; mD++) aD[cD + mD] = DD[ED + mD];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const aD = [],
          cD = (this.next - this.size + this.capacity) % this.capacity;
        for (let mD = 0; mD < this.size; mD++) {
          const kD = (cD + mD) % this.capacity * this.width;
          this.data[kD + DD] >= ED && aD.push(Array.from(this.data.subarray(kD, kD + this.width)))
        }
        return aD
      }
      lines() {
        return this.rows().map((DD => DD.join(",")))
      }
    }
    const vD = 16,
      nD = {
        idle: 0,
        Dy: 1,
        jB: 2,
        qB: 3,
        fC: 4
      },
      sD = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      ID = {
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
      uD = 12e3,
      yD = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      SD = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      CD = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      FD = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      jD = ["nowMs", "change", "count"];

    function VD(DD) {
      return "js" === DD ? ID.jsClient : ID.wasmClient
    }
    class eD {
      constructor() {
        this.steps = new TD(vD, uD), this.events = new TD(SD.length, uD), this.frames = new TD(CD.length, uD), this.cameraSets = new TD(kD.t, 256), this.changes = new TD(jD.length, 256)
      }
    }
    const bD = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(SD.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(DD, ED) {
        this.startedClient = DD, this.startedAtMs = performance.now(), null !== this.rings ? this.change(VD(DD)) : ED && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(ID.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new eD, null !== this.startedClient && this.changeAt(this.startedAtMs, VD(this.startedClient), 1))
      }
      step(DD, ED) {
        var aD;
        DD[ED + 6] !== nD.fC && (null === (aD = this.rings) || void 0 === aD || aD.steps.push(DD, ED))
      }
      cameraSet(DD, ED) {
        var aD;
        null === (aD = this.rings) || void 0 === aD || aD.cameraSets.push(DD, ED)
      }
      mouseMove(DD, ED) {
        const aD = this.rings;
        if (null === aD) return;
        const cD = this.sample;
        cD[0] = DD.timeStamp, cD[1] = performance.now(), cD[2] = DD.movementX, cD[3] = DD.movementY, cD[4] = ED ? 1 : 0, aD.events.push(cD)
      }
      frame(DD, ED, aD, cD) {
        const mD = this.rings;
        if (null === mD || cD === sD.none) return;
        const kD = this.sample;
        kD[0] = performance.now(), kD[1] = DD, kD[2] = ED, kD[3] = aD, kD[4] = cD, mD.frames.push(kD)
      }
      change(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), DD, ED)
      }
      changeAt(DD, ED, aD) {
        const cD = this.rings;
        if (null === cD) return;
        const mD = this.sample;
        mD[0] = DD, mD[1] = ED, mD[2] = aD, cD.changes.push(mD)
      }
      dumpText() {
        var DD, ED;
        const aD = this.rings;
        return [`look records (${this.startedClient}): ${yD.join(",")}`, ...null !== (DD = null === aD || void 0 === aD ? void 0 : aD.steps.lines()) && void 0 !== DD ? DD : [], `mousemove events: ${SD.join(",")}`, ...null !== (ED = null === aD || void 0 === aD ? void 0 : aD.events.lines()) && void 0 !== ED ? ED : []].join("\n")
      }
      toJson(DD, ED) {
        var aD;
        const mD = DD - 6e4,
          kD = this.rings,
          TD = function(DD, ED) {
            var aD;
            let cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const kD = null !== (aD = null === DD || void 0 === DD ? void 0 : DD.rows(cD, mD)) && void 0 !== aD ? aD : [];
            return {
              columns: ED,
              fromMs: 0 === kD.length ? null : kD[0][cD],
              rows: kD
            }
          };
        return {
          version: cD.d,
          client: null !== (aD = this.startedClient) && void 0 !== aD ? aD : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: DD,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          oC: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...ED,
          outcomes: nD,
          frameKinds: sD,
          changes: ID,
          lookSteps: TD(null === kD || void 0 === kD ? void 0 : kD.steps, yD),
          mouseMoves: TD(null === kD || void 0 === kD ? void 0 : kD.events, SD, 1),
          frames: TD(null === kD || void 0 === kD ? void 0 : kD.frames, CD),
          cameraSets: TD(null === kD || void 0 === kD ? void 0 : kD.cameraSets, FD),
          pageChanges: TD(null === kD || void 0 === kD ? void 0 : kD.changes, jD)
        }
      }
      save(DD) {
        const ED = JSON.stringify(this.toJson(performance.now(), DD));
        (0, mD.d)(new Blob([ED], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  45027: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD,
      g: () => kD
    });
    let cD = Number.NEGATIVE_INFINITY;

    function mD() {
      cD = performance.now()
    }

    function kD(DD, ED) {
      return ED - cD <= DD
    }
  },
  44985: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD
    });
    const cD = {
      stop: () => cD,
      fade: () => cD,
      rate: () => cD,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => cD,
      fadeRelativeVolume: () => cD,
      setPannerAttr: () => cD,
      setPosition: () => cD,
      setMuffle: () => cD
    }
  },
  44946: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => SD
    });
    var cD = aD(2797),
      mD = aD(8559),
      kD = aD(42683),
      TD = aD(44817),
      vD = aD(44758);
    const nD = {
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

    function sD(DD) {
      const ED = {
        ...TD.b[DD]
      };
      for (const aD of Object.keys(nD[DD])) delete ED[aD];
      return ED
    }

    function ID() {
      var DD, ED;
      return null === (DD = null === (ED = (0, kD.e)()) || void 0 === ED ? void 0 : ED.localPlayerAlive()) || void 0 === DD || DD
    }

    function uD() {
      var DD, ED;
      return null !== (DD = null === (ED = (0, kD.e)()) || void 0 === ED ? void 0 : ED.localDeaths()) && void 0 !== DD ? DD : null
    }
    const yD = {
        current: ID,
        watch: DD => {
          let ED = ID(),
            aD = uD();
          return (0, mD.A)((() => {
            const cD = ID(),
              mD = uD(),
              kD = null !== mD && null !== aD && mD !== aD;
            aD = mD, kD ? (ED || DD(!0), DD(!1), cD && DD(!0), ED = cD) : cD !== ED && (ED = cD, DD(cD))
          }))
        }
      },
      SD = {
        states: {
          ...sD("states"),
          localPlayerAlive: yD
        },
        events: {
          ...sD("events"),
          localPlayerAliveSet: {
            watch: yD.watch
          }
        },
        commands: {
          ...sD("commands"),
          respawn: () => {
            var DD;
            null === (DD = (0, kD.e)()) || void 0 === DD || DD.respawn()
          },
          playEmote: DD => {
            var ED;
            null === (ED = (0, kD.e)()) || void 0 === ED || ED.send(vD.b.PlayEmote, (0, vD.I)({
              nn: DD
            }))
          },
          applyTemporaryThirdPerson: DD => {
            var ED;
            let {
              durationMs: aD
            } = DD;
            null === (ED = (0, kD.e)()) || void 0 === ED || ED.thirdPersonFor(aD)
          },
          bindCustomButtonKeys: DD => {
            var ED;
            null === (ED = (0, kD.e)()) || void 0 === ED || ED.bindCustomButtonKeys(DD)
          },
          pressCustomButton: DD => {
            let {
              id: ED,
              down: aD
            } = DD;
            const mD = (0, kD.e)();
            !0 === (null === mD || void 0 === mD ? void 0 : mD.pressCustomButton(ED, aD)) && aD && mD.predictSpectatorSwitch(ED, cD.e.get("_spectatorSwitch"))
          },
          setLookSensitivity: () => {},
          wakeUp: DD => {
            const ED = (0, vD.U)({
                Sv: DD
              }),
              aD = () => {
                const DD = (0, kD.e)();
                return !(null !== DD && void 0 !== DD && DD.isSessionLive) || DD.send(vD.b.StopSleeping, ED)
              };
            if (!aD()) {
              const DD = (0, mD.A)((() => {
                aD() && DD()
              }))
            }
          },
          setCameraZoom: DD => {
            var ED;
            null === (ED = (0, kD.e)()) || void 0 === ED || ED.setCameraZoom(DD)
          }
        },
        queries: sD("queries"),
        lookups: {
          ...sD("lookups"),
          cameraZoom: () => {
            var DD, ED;
            return null !== (DD = null === (ED = (0, kD.e)()) || void 0 === ED ? void 0 : ED.cameraZoom()) && void 0 !== DD ? DD : 0
          }
        }
      }
  },
  45034: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => ID,
      h: () => sD,
      l: () => nD
    });
    var cD = aD(8578),
      mD = aD(4936),
      kD = aD(8351);
    let TD = !1,
      vD = !1;

    function nD(DD) {
      TD = !0;
      try {
        DD()
      } finally {
        TD = !1
      }
    }

    function sD(DD, ED) {
      if (TD) return !1;
      switch (DD) {
        case cD.pb.MouseDown:
        case cD.pb.MouseUp:
        case cD.pb.TouchStart:
        case cD.pb.TouchEnd:
        case cD.pb.TouchCancel:
        case cD.pb.TouchButton:
          return !0;
        case cD.pb.KeyDown:
        case cD.pb.KeyUp:
          return 0 === (ED & mD.c.Repeat) && !(0, kD.h)(document.activeElement);
        default:
          return !1
      }
    }

    function ID(DD) {
      vD || (vD = !0, queueMicrotask((() => {
        vD = !1, DD()
      })))
    }
  },
  45155: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cD
    });
    const cD = 2e3
  },
  45159: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      f: () => kD,
      g: () => mD
    });
    let cD = null;

    function mD(DD) {
      cD = DD
    }

    function kD(DD) {
      cD === DD && (cD = null)
    }

    function TD() {
      var DD;
      null === (DD = cD) || void 0 === DD || DD()
    }
  },
  44997: (DD, ED, aD) => {
    function cD(DD, ED) {
      if (!Object.prototype.hasOwnProperty.call(DD, ED)) throw new TypeError("attempted to use private field on non-instance");
      return DD
    }
    aD.d(ED, {
      c: () => cD
    })
  },
  44999: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD
    });
    var cD = 0;

    function mD(DD) {
      return "__private_" + cD++ + "_" + DD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);