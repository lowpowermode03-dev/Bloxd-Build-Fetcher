export const id = 322;
export const ids = [322];
export const modules = {
  44648: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK
    });
    var pK = iK(1112),
      aK = iK(808);

    function AK() {
      return Date.now() - performance.now()
    }
    class XK {
      constructor() {
        this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = AK(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null, this.embedded = (0, aK.g)(), this.webView = "undefined" !== typeof navigator && (0, pK.j)(navigator.userAgent), this.timers = 0, this.lastTimerMs = this.startMs, this.longestTimerGapMs = 0, this.heartbeat = null, this.watching = !1, this.onView = KK => {
          for (const wK of KK) this.viewChanges.push([wK.time, wK.isIntersecting]);
          this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
        }, this.onHeartbeat = () => {
          const KK = performance.now();
          this.timers++, this.longestTimerGapMs = Math.max(this.longestTimerGapMs, KK - this.lastTimerMs), this.lastTimerMs = KK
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
          const KK = document.createElement("div");
          KK.style.cssText = "position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1", KK.setAttribute("aria-hidden", "true"), document.documentElement.appendChild(KK), this.viewSentinel = KK, this.viewObserver = new IntersectionObserver(this.onView), this.viewObserver.observe(KK)
        }
      }
      animationFrame() {
        this.rafs++
      }
      paced() {
        (0 === this.held || this.heldAtRaf < this.rafs - 1) && (this.heldRunStartMs = 1 === this.rafs ? this.startMs : performance.now()), this.held++, this.heldAtRaf = this.rafs
      }
      words(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          pK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const aK = KK ? this.rafs - 1 : this.rafs;
        return function(KK) {
          let wK = 0 === KK.rafs ? "raf:none" : "raf:some";
          return wK += KK.longestTimerGapMs > 2e3 ? " timers:stopped" : " timers:ran", KK.held > 0 && (wK += " pace:held"), KK.heldRunMs > 1e4 && (wK += " pace:stalled"), KK.blurred && (wK += " blur"), KK.resumed && (wK += " resumed"), KK.embedded && (wK += " embedded"), KK.offscreen && (wK += " offscreen"), KK.clockGainMs > 2e3 && (wK += " clockjump"), KK.webView && (wK += " wv"), KK.linkRead && (wK += " links:read"), KK.joinEarly && (wK += " join:early"), wK
        }({
          clockGainMs: AK() - this.startClockOffsetMs,
          rafs: aK,
          longestTimerGapMs: this.seenTimers(wK).longestGapMs,
          held: this.held,
          heldRunMs: this.held > 0 && this.heldAtRaf === aK ? performance.now() - this.heldRunStartMs : 0,
          blurred: this.blurred,
          resumed: this.resumed,
          embedded: this.embedded,
          offscreen: this.offscreenIn(wK),
          webView: this.webView,
          linkRead: iK >= this.startMs && iK <= wK,
          joinEarly: pK
        })
      }
      seenTimers(KK) {
        return {
          timers: this.timers,
          longestGapMs: Math.max(this.longestTimerGapMs, KK - this.lastTimerMs)
        }
      }
      seen(KK) {
        return {
          spanMs: Math.max(KK - this.startMs, 0),
          rafs: this.rafs,
          ...this.seenTimers(KK)
        }
      }
      restart(KK) {
        this.watch(), this.rafs = 0, this.timers = 0, this.lastTimerMs = KK, this.longestTimerGapMs = 0, this.heartbeat ??= setInterval(this.onHeartbeat, 250), this.held = 0, this.heldAtRaf = -1, this.startMs = KK, this.startClockOffsetMs = AK(), this.blurred = !this.focused, this.resumed = !1
      }
      pause() {
        null !== this.heartbeat && (clearInterval(this.heartbeat), this.heartbeat = null)
      }
      stop() {
        var KK, wK;
        this.pause(), this.watching && (this.watching = !1, window.removeEventListener("blur", this.onBlur), window.removeEventListener("focus", this.onFocus), document.removeEventListener("freeze", this.onLifecycle), document.removeEventListener("resume", this.onLifecycle), null === (KK = this.viewObserver) || void 0 === KK || KK.disconnect(), this.viewObserver = null, null === (wK = this.viewSentinel) || void 0 === wK || wK.remove(), this.viewSentinel = null, this.viewChanges.length = 0)
      }
      offscreenIn(KK) {
        let wK = !0;
        for (const [iK, pK] of this.viewChanges)
          if (iK <= this.startMs + 1e3) wK = pK;
          else if (iK <= KK - 1e3 && !pK) return !0;
        return !wK
      }
    }
  },
  42574: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => WK,
      d: () => VK,
      e: () => QK,
      g: () => rK,
      i: () => uK
    });
    var pK = iK(432),
      aK = iK(2480),
      AK = iK(8645);
    class XK {
      constructor(KK, wK) {
        this.width = KK, this.capacity = wK, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(KK * wK)
      }
      push(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const iK = this.data,
          pK = this.next * this.width;
        for (let aK = 0; aK < this.width; aK++) iK[pK + aK] = KK[wK + aK];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const iK = [],
          pK = (this.next - this.size + this.capacity) % this.capacity;
        for (let aK = 0; aK < this.size; aK++) {
          const AK = (pK + aK) % this.capacity * this.width;
          this.data[AK + KK] >= wK && iK.push(Array.from(this.data.subarray(AK, AK + this.width)))
        }
        return iK
      }
      lines() {
        return this.rows().map((KK => KK.join(",")))
      }
    }
    const VK = 16,
      rK = {
        idle: 0,
        fU: 1,
        VZ: 2,
        sZ: 3,
        Rj: 4
      },
      QK = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      WK = {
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
      UK = 12e3,
      vK = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      sK = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      jK = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      tK = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      RK = ["nowMs", "change", "count"];

    function cK(KK) {
      return "js" === KK ? WK.jsClient : WK.wasmClient
    }
    class PK {
      constructor() {
        this.steps = new XK(VK, UK), this.events = new XK(sK.length, UK), this.frames = new XK(jK.length, UK), this.cameraSets = new XK(AK.u, 256), this.changes = new XK(RK.length, 256)
      }
    }
    const uK = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(sK.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(KK, wK) {
        this.startedClient = KK, this.startedAtMs = performance.now(), null !== this.rings ? this.change(cK(KK)) : wK && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(WK.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new PK, null !== this.startedClient && this.changeAt(this.startedAtMs, cK(this.startedClient), 1))
      }
      step(KK, wK) {
        var iK;
        KK[wK + 6] !== rK.Rj && (null === (iK = this.rings) || void 0 === iK || iK.steps.push(KK, wK))
      }
      cameraSet(KK, wK) {
        var iK;
        null === (iK = this.rings) || void 0 === iK || iK.cameraSets.push(KK, wK)
      }
      mouseMove(KK, wK) {
        const iK = this.rings;
        if (null === iK) return;
        const pK = this.sample;
        pK[0] = KK.timeStamp, pK[1] = performance.now(), pK[2] = KK.movementX, pK[3] = KK.movementY, pK[4] = wK ? 1 : 0, iK.events.push(pK)
      }
      frame(KK, wK, iK, pK) {
        const aK = this.rings;
        if (null === aK || pK === QK.none) return;
        const AK = this.sample;
        AK[0] = performance.now(), AK[1] = KK, AK[2] = wK, AK[3] = iK, AK[4] = pK, aK.frames.push(AK)
      }
      change(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), KK, wK)
      }
      changeAt(KK, wK, iK) {
        const pK = this.rings;
        if (null === pK) return;
        const aK = this.sample;
        aK[0] = KK, aK[1] = wK, aK[2] = iK, pK.changes.push(aK)
      }
      dumpText() {
        var KK, wK;
        const iK = this.rings;
        return [`look records (${this.startedClient}): ${vK.join(",")}`, ...null !== (KK = null === iK || void 0 === iK ? void 0 : iK.steps.lines()) && void 0 !== KK ? KK : [], `mousemove events: ${sK.join(",")}`, ...null !== (wK = null === iK || void 0 === iK ? void 0 : iK.events.lines()) && void 0 !== wK ? wK : []].join("\n")
      }
      toJson(KK, wK) {
        var iK;
        const aK = KK - 6e4,
          AK = this.rings,
          XK = function(KK, wK) {
            var iK;
            let pK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const AK = null !== (iK = null === KK || void 0 === KK ? void 0 : KK.rows(pK, aK)) && void 0 !== iK ? iK : [];
            return {
              columns: wK,
              fromMs: 0 === AK.length ? null : AK[0][pK],
              rows: AK
            }
          };
        return {
          version: pK.b,
          client: null !== (iK = this.startedClient) && void 0 !== iK ? iK : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: KK,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          vj: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...wK,
          outcomes: rK,
          frameKinds: QK,
          changes: WK,
          lookSteps: XK(null === AK || void 0 === AK ? void 0 : AK.steps, vK),
          mouseMoves: XK(null === AK || void 0 === AK ? void 0 : AK.events, sK, 1),
          frames: XK(null === AK || void 0 === AK ? void 0 : AK.frames, jK),
          cameraSets: XK(null === AK || void 0 === AK ? void 0 : AK.cameraSets, tK),
          pageChanges: XK(null === AK || void 0 === AK ? void 0 : AK.changes, RK)
        }
      }
      save(KK) {
        const wK = JSON.stringify(this.toJson(performance.now(), KK));
        (0, aK.d)(new Blob([wK], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  44675: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK,
      e: () => AK
    });
    let pK = Number.NEGATIVE_INFINITY;

    function aK() {
      pK = performance.now()
    }

    function AK(KK, wK) {
      return wK - pK <= KK
    }
  },
  44641: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => pK
    });
    const pK = {
      stop: () => pK,
      fade: () => pK,
      rate: () => pK,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => pK,
      fadeRelativeVolume: () => pK,
      setPannerAttr: () => pK,
      setPosition: () => pK,
      setMuffle: () => pK
    }
  },
  44587: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => sK
    });
    var pK = iK(2765),
      aK = iK(8627),
      AK = iK(42387),
      XK = iK(44467),
      VK = iK(44417);
    const rK = {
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

    function QK(KK) {
      const wK = {
        ...XK.e[KK]
      };
      for (const iK of Object.keys(rK[KK])) delete wK[iK];
      return wK
    }

    function WK() {
      var KK, wK;
      return null === (KK = null === (wK = (0, AK.j)()) || void 0 === wK ? void 0 : wK.localPlayerAlive()) || void 0 === KK || KK
    }

    function UK() {
      var KK, wK;
      return null !== (KK = null === (wK = (0, AK.j)()) || void 0 === wK ? void 0 : wK.localDeaths()) && void 0 !== KK ? KK : null
    }
    const vK = {
        current: WK,
        watch: KK => {
          let wK = WK(),
            iK = UK();
          return (0, aK.r)((() => {
            const pK = WK(),
              aK = UK(),
              AK = null !== aK && null !== iK && aK !== iK;
            iK = aK, AK ? (wK || KK(!0), KK(!1), pK && KK(!0), wK = pK) : pK !== wK && (wK = pK, KK(pK))
          }))
        }
      },
      sK = {
        states: {
          ...QK("states"),
          localPlayerAlive: vK
        },
        events: {
          ...QK("events"),
          localPlayerAliveSet: {
            watch: vK.watch
          }
        },
        commands: {
          ...QK("commands"),
          respawn: () => {
            var KK;
            null === (KK = (0, AK.j)()) || void 0 === KK || KK.respawn()
          },
          playEmote: KK => {
            var wK;
            null === (wK = (0, AK.j)()) || void 0 === wK || wK.send(VK.c.PlayEmote, (0, VK.L)({
              Tr: KK
            }))
          },
          applyTemporaryThirdPerson: KK => {
            var wK;
            let {
              durationMs: iK
            } = KK;
            null === (wK = (0, AK.j)()) || void 0 === wK || wK.thirdPersonFor(iK)
          },
          bindCustomButtonKeys: KK => {
            var wK;
            null === (wK = (0, AK.j)()) || void 0 === wK || wK.bindCustomButtonKeys(KK)
          },
          pressCustomButton: KK => {
            let {
              id: wK,
              down: iK
            } = KK;
            const aK = (0, AK.j)();
            !0 === (null === aK || void 0 === aK ? void 0 : aK.pressCustomButton(wK, iK)) && iK && aK.predictSpectatorSwitch(wK, pK.e.get("_spectatorSwitch"))
          },
          setLookSensitivity: () => {},
          wakeUp: KK => {
            const wK = (0, VK.R)({
                bU: KK
              }),
              iK = () => {
                const KK = (0, AK.j)();
                return !(null !== KK && void 0 !== KK && KK.isSessionLive) || KK.send(VK.c.StopSleeping, wK)
              };
            if (!iK()) {
              const KK = (0, aK.r)((() => {
                iK() && KK()
              }))
            }
          },
          setCameraZoom: KK => {
            var wK;
            null === (wK = (0, AK.j)()) || void 0 === wK || wK.setCameraZoom(KK)
          }
        },
        queries: QK("queries"),
        lookups: {
          ...QK("lookups"),
          cameraZoom: () => {
            var KK, wK;
            return null !== (KK = null === (wK = (0, AK.j)()) || void 0 === wK ? void 0 : wK.cameraZoom()) && void 0 !== KK ? KK : 0
          }
        }
      }
  },
  44680: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => WK,
      g: () => QK,
      h: () => rK
    });
    var pK = iK(8645),
      aK = iK(4964),
      AK = iK(8414);
    let XK = !1,
      VK = !1;

    function rK(KK) {
      XK = !0;
      try {
        KK()
      } finally {
        XK = !1
      }
    }

    function QK(KK, wK) {
      if (XK) return !1;
      switch (KK) {
        case pK.nb.MouseDown:
        case pK.nb.MouseUp:
        case pK.nb.TouchStart:
        case pK.nb.TouchEnd:
        case pK.nb.TouchCancel:
        case pK.nb.TouchButton:
          return !0;
        case pK.nb.KeyDown:
        case pK.nb.KeyUp:
          return 0 === (wK & aK.f.Repeat) && !(0, AK.e)(document.activeElement);
        default:
          return !1
      }
    }

    function WK(KK) {
      VK || (VK = !0, queueMicrotask((() => {
        VK = !1, KK()
      })))
    }
  },
  44808: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => pK
    });
    const pK = 2e3
  },
  44814: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      c: () => AK,
      e: () => aK
    });
    let pK = null;

    function aK(KK) {
      pK = KK
    }

    function AK(KK) {
      pK === KK && (pK = null)
    }

    function XK() {
      var KK;
      null === (KK = pK) || void 0 === KK || KK()
    }
  },
  44654: (KK, wK, iK) => {
    function pK(KK, wK) {
      if (!Object.prototype.hasOwnProperty.call(KK, wK)) throw new TypeError("attempted to use private field on non-instance");
      return KK
    }
    iK.d(wK, {
      b: () => pK
    })
  },
  44656: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK
    });
    var pK = 0;

    function aK(KK) {
      return "__private_" + pK++ + "_" + KK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);