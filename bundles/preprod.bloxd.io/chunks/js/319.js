export const id = 319;
export const ids = [319];
export const modules = {
  44679: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ
    });
    var aZ = QZ(1866),
      sZ = QZ(859);

    function GZ() {
      return Date.now() - performance.now()
    }
    class pZ {
      constructor() {
        this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = GZ(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null, this.embedded = (0, sZ.c)(), this.webView = "undefined" !== typeof navigator && (0, aZ.h)(navigator.userAgent), this.timers = 0, this.lastTimerMs = this.startMs, this.longestTimerGapMs = 0, this.heartbeat = null, this.watching = !1, this.onView = ZZ => {
          for (const fZ of ZZ) this.viewChanges.push([fZ.time, fZ.isIntersecting]);
          this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
        }, this.onHeartbeat = () => {
          const ZZ = performance.now();
          this.timers++, this.longestTimerGapMs = Math.max(this.longestTimerGapMs, ZZ - this.lastTimerMs), this.lastTimerMs = ZZ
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
          const ZZ = document.createElement("div");
          ZZ.style.cssText = "position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1", ZZ.setAttribute("aria-hidden", "true"), document.documentElement.appendChild(ZZ), this.viewSentinel = ZZ, this.viewObserver = new IntersectionObserver(this.onView), this.viewObserver.observe(ZZ)
        }
      }
      animationFrame() {
        this.rafs++
      }
      paced() {
        (0 === this.held || this.heldAtRaf < this.rafs - 1) && (this.heldRunStartMs = 1 === this.rafs ? this.startMs : performance.now()), this.held++, this.heldAtRaf = this.rafs
      }
      words(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          aZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const sZ = ZZ ? this.rafs - 1 : this.rafs;
        return function(ZZ) {
          let fZ = 0 === ZZ.rafs ? "raf:none" : "raf:some";
          return fZ += ZZ.longestTimerGapMs > 2e3 ? " timers:stopped" : " timers:ran", ZZ.held > 0 && (fZ += " pace:held"), ZZ.heldRunMs > 1e4 && (fZ += " pace:stalled"), ZZ.blurred && (fZ += " blur"), ZZ.resumed && (fZ += " resumed"), ZZ.embedded && (fZ += " embedded"), ZZ.offscreen && (fZ += " offscreen"), ZZ.clockGainMs > 2e3 && (fZ += " clockjump"), ZZ.webView && (fZ += " wv"), ZZ.linkRead && (fZ += " links:read"), ZZ.joinEarly && (fZ += " join:early"), fZ
        }({
          clockGainMs: GZ() - this.startClockOffsetMs,
          rafs: sZ,
          longestTimerGapMs: this.seenTimers(fZ).longestGapMs,
          held: this.held,
          heldRunMs: this.held > 0 && this.heldAtRaf === sZ ? performance.now() - this.heldRunStartMs : 0,
          blurred: this.blurred,
          resumed: this.resumed,
          embedded: this.embedded,
          offscreen: this.offscreenIn(fZ),
          webView: this.webView,
          linkRead: QZ >= this.startMs && QZ <= fZ,
          joinEarly: aZ
        })
      }
      seenTimers(ZZ) {
        return {
          timers: this.timers,
          longestGapMs: Math.max(this.longestTimerGapMs, ZZ - this.lastTimerMs)
        }
      }
      seen(ZZ) {
        return {
          spanMs: Math.max(ZZ - this.startMs, 0),
          rafs: this.rafs,
          ...this.seenTimers(ZZ)
        }
      }
      restart(ZZ) {
        this.watch(), this.rafs = 0, this.timers = 0, this.lastTimerMs = ZZ, this.longestTimerGapMs = 0, this.heartbeat ??= setInterval(this.onHeartbeat, 250), this.held = 0, this.heldAtRaf = -1, this.startMs = ZZ, this.startClockOffsetMs = GZ(), this.blurred = !this.focused, this.resumed = !1
      }
      pause() {
        null !== this.heartbeat && (clearInterval(this.heartbeat), this.heartbeat = null)
      }
      stop() {
        var ZZ, fZ;
        this.pause(), this.watching && (this.watching = !1, window.removeEventListener("blur", this.onBlur), window.removeEventListener("focus", this.onFocus), document.removeEventListener("freeze", this.onLifecycle), document.removeEventListener("resume", this.onLifecycle), null === (ZZ = this.viewObserver) || void 0 === ZZ || ZZ.disconnect(), this.viewObserver = null, null === (fZ = this.viewSentinel) || void 0 === fZ || fZ.remove(), this.viewSentinel = null, this.viewChanges.length = 0)
      }
      offscreenIn(ZZ) {
        let fZ = !0;
        for (const [QZ, aZ] of this.viewChanges)
          if (QZ <= this.startMs + 1e3) fZ = aZ;
          else if (QZ <= ZZ - 1e3 && !aZ) return !0;
        return !fZ
      }
    }
  },
  42628: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => gZ,
      f: () => yZ,
      h: () => NZ,
      i: () => rZ,
      j: () => oZ
    });
    var aZ = QZ(475),
      sZ = QZ(2341),
      GZ = QZ(8385);
    class pZ {
      constructor(ZZ, fZ) {
        this.width = ZZ, this.capacity = fZ, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ZZ * fZ)
      }
      push(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const QZ = this.data,
          aZ = this.next * this.width;
        for (let sZ = 0; sZ < this.width; sZ++) QZ[aZ + sZ] = ZZ[fZ + sZ];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const QZ = [],
          aZ = (this.next - this.size + this.capacity) % this.capacity;
        for (let sZ = 0; sZ < this.size; sZ++) {
          const GZ = (aZ + sZ) % this.capacity * this.width;
          this.data[GZ + ZZ] >= fZ && QZ.push(Array.from(this.data.subarray(GZ, GZ + this.width)))
        }
        return QZ
      }
      lines() {
        return this.rows().map((ZZ => ZZ.join(",")))
      }
    }
    const yZ = 16,
      rZ = {
        idle: 0,
        ZC: 1,
        YV: 2,
        mV: 3,
        vv: 4
      },
      NZ = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      gZ = {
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
      IZ = 12e3,
      CZ = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      KZ = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      vZ = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      uZ = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      qZ = ["nowMs", "change", "count"];

    function zZ(ZZ) {
      return "js" === ZZ ? gZ.jsClient : gZ.wasmClient
    }
    class hZ {
      constructor() {
        this.steps = new pZ(yZ, IZ), this.events = new pZ(KZ.length, IZ), this.frames = new pZ(vZ.length, IZ), this.cameraSets = new pZ(GZ.t, 256), this.changes = new pZ(qZ.length, 256)
      }
    }
    const oZ = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(KZ.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ZZ, fZ) {
        this.startedClient = ZZ, this.startedAtMs = performance.now(), null !== this.rings ? this.change(zZ(ZZ)) : fZ && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(gZ.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new hZ, null !== this.startedClient && this.changeAt(this.startedAtMs, zZ(this.startedClient), 1))
      }
      step(ZZ, fZ) {
        var QZ;
        ZZ[fZ + 6] !== rZ.vv && (null === (QZ = this.rings) || void 0 === QZ || QZ.steps.push(ZZ, fZ))
      }
      cameraSet(ZZ, fZ) {
        var QZ;
        null === (QZ = this.rings) || void 0 === QZ || QZ.cameraSets.push(ZZ, fZ)
      }
      mouseMove(ZZ, fZ) {
        const QZ = this.rings;
        if (null === QZ) return;
        const aZ = this.sample;
        aZ[0] = ZZ.timeStamp, aZ[1] = performance.now(), aZ[2] = ZZ.movementX, aZ[3] = ZZ.movementY, aZ[4] = fZ ? 1 : 0, QZ.events.push(aZ)
      }
      frame(ZZ, fZ, QZ, aZ) {
        const sZ = this.rings;
        if (null === sZ || aZ === NZ.none) return;
        const GZ = this.sample;
        GZ[0] = performance.now(), GZ[1] = ZZ, GZ[2] = fZ, GZ[3] = QZ, GZ[4] = aZ, sZ.frames.push(GZ)
      }
      change(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ZZ, fZ)
      }
      changeAt(ZZ, fZ, QZ) {
        const aZ = this.rings;
        if (null === aZ) return;
        const sZ = this.sample;
        sZ[0] = ZZ, sZ[1] = fZ, sZ[2] = QZ, aZ.changes.push(sZ)
      }
      dumpText() {
        var ZZ, fZ;
        const QZ = this.rings;
        return [`look records (${this.startedClient}): ${CZ.join(",")}`, ...null !== (ZZ = null === QZ || void 0 === QZ ? void 0 : QZ.steps.lines()) && void 0 !== ZZ ? ZZ : [], `mousemove events: ${KZ.join(",")}`, ...null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.events.lines()) && void 0 !== fZ ? fZ : []].join("\n")
      }
      toJson(ZZ, fZ) {
        var QZ;
        const sZ = ZZ - 6e4,
          GZ = this.rings,
          pZ = function(ZZ, fZ) {
            var QZ;
            let aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const GZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.rows(aZ, sZ)) && void 0 !== QZ ? QZ : [];
            return {
              columns: fZ,
              fromMs: 0 === GZ.length ? null : GZ[0][aZ],
              rows: GZ
            }
          };
        return {
          version: aZ.d,
          client: null !== (QZ = this.startedClient) && void 0 !== QZ ? QZ : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: ZZ,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          gv: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...fZ,
          outcomes: rZ,
          frameKinds: NZ,
          changes: gZ,
          lookSteps: pZ(null === GZ || void 0 === GZ ? void 0 : GZ.steps, CZ),
          mouseMoves: pZ(null === GZ || void 0 === GZ ? void 0 : GZ.events, KZ, 1),
          frames: pZ(null === GZ || void 0 === GZ ? void 0 : GZ.frames, vZ),
          cameraSets: pZ(null === GZ || void 0 === GZ ? void 0 : GZ.cameraSets, uZ),
          pageChanges: pZ(null === GZ || void 0 === GZ ? void 0 : GZ.changes, qZ)
        }
      }
      save(ZZ) {
        const fZ = JSON.stringify(this.toJson(performance.now(), ZZ));
        (0, sZ.c)(new Blob([fZ], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  44716: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      f: () => GZ
    });
    let aZ = Number.NEGATIVE_INFINITY;

    function sZ() {
      aZ = performance.now()
    }

    function GZ(ZZ, fZ) {
      return fZ - aZ <= ZZ
    }
  },
  44672: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => aZ
    });
    const aZ = {
      stop: () => aZ,
      fade: () => aZ,
      rate: () => aZ,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => aZ,
      setPannerAttr: () => aZ,
      setPosition: () => aZ,
      setMuffle: () => aZ
    }
  },
  44621: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => KZ
    });
    var aZ = QZ(2671),
      sZ = QZ(8367),
      GZ = QZ(42445),
      pZ = QZ(44516),
      yZ = QZ(44466);
    const rZ = {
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

    function NZ(ZZ) {
      const fZ = {
        ...pZ.c[ZZ]
      };
      for (const QZ of Object.keys(rZ[ZZ])) delete fZ[QZ];
      return fZ
    }

    function gZ() {
      var ZZ, fZ;
      return null === (ZZ = null === (fZ = (0, GZ.h)()) || void 0 === fZ ? void 0 : fZ.localPlayerAlive()) || void 0 === ZZ || ZZ
    }

    function IZ() {
      var ZZ, fZ;
      return null !== (ZZ = null === (fZ = (0, GZ.h)()) || void 0 === fZ ? void 0 : fZ.localDeaths()) && void 0 !== ZZ ? ZZ : null
    }
    const CZ = {
        current: gZ,
        watch: ZZ => {
          let fZ = gZ(),
            QZ = IZ();
          return (0, sZ.x)((() => {
            const aZ = gZ(),
              sZ = IZ(),
              GZ = null !== sZ && null !== QZ && sZ !== QZ;
            QZ = sZ, GZ ? (fZ || ZZ(!0), ZZ(!1), aZ && ZZ(!0), fZ = aZ) : aZ !== fZ && (fZ = aZ, ZZ(aZ))
          }))
        }
      },
      KZ = {
        states: {
          ...NZ("states"),
          localPlayerAlive: CZ
        },
        events: {
          ...NZ("events"),
          localPlayerAliveSet: {
            watch: CZ.watch
          }
        },
        commands: {
          ...NZ("commands"),
          respawn: () => {
            var ZZ;
            null === (ZZ = (0, GZ.h)()) || void 0 === ZZ || ZZ.respawn()
          },
          playEmote: ZZ => {
            var fZ;
            null === (fZ = (0, GZ.h)()) || void 0 === fZ || fZ.send(yZ.b.PlayEmote, (0, yZ.K)({
              Xy: ZZ
            }))
          },
          applyTemporaryThirdPerson: ZZ => {
            var fZ;
            let {
              durationMs: QZ
            } = ZZ;
            null === (fZ = (0, GZ.h)()) || void 0 === fZ || fZ.thirdPersonFor(QZ)
          },
          bindCustomButtonKeys: ZZ => {
            var fZ;
            null === (fZ = (0, GZ.h)()) || void 0 === fZ || fZ.bindCustomButtonKeys(ZZ)
          },
          pressCustomButton: ZZ => {
            let {
              id: fZ,
              down: QZ
            } = ZZ;
            const sZ = (0, GZ.h)();
            !0 === (null === sZ || void 0 === sZ ? void 0 : sZ.pressCustomButton(fZ, QZ)) && QZ && sZ.predictSpectatorSwitch(fZ, aZ.c.get("_spectatorSwitch"))
          },
          setLookSensitivity: () => {},
          wakeUp: ZZ => {
            const fZ = (0, yZ.U)({
                Hy: ZZ
              }),
              QZ = () => {
                const ZZ = (0, GZ.h)();
                return !(null !== ZZ && void 0 !== ZZ && ZZ.isSessionLive) || ZZ.send(yZ.b.StopSleeping, fZ)
              };
            if (!QZ()) {
              const ZZ = (0, sZ.x)((() => {
                QZ() && ZZ()
              }))
            }
          },
          setCameraZoom: ZZ => {
            var fZ;
            null === (fZ = (0, GZ.h)()) || void 0 === fZ || fZ.setCameraZoom(ZZ)
          }
        },
        queries: NZ("queries"),
        lookups: {
          ...NZ("lookups"),
          cameraZoom: () => {
            var ZZ, fZ;
            return null !== (ZZ = null === (fZ = (0, GZ.h)()) || void 0 === fZ ? void 0 : fZ.cameraZoom()) && void 0 !== ZZ ? ZZ : 0
          }
        }
      }
  },
  44718: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => gZ,
      f: () => NZ,
      h: () => rZ
    });
    var aZ = QZ(8385),
      sZ = QZ(4543),
      GZ = QZ(8169);
    let pZ = !1,
      yZ = !1;

    function rZ(ZZ) {
      pZ = !0;
      try {
        ZZ()
      } finally {
        pZ = !1
      }
    }

    function NZ(ZZ, fZ) {
      if (pZ) return !1;
      switch (ZZ) {
        case aZ.hb.MouseDown:
        case aZ.hb.MouseUp:
        case aZ.hb.TouchStart:
        case aZ.hb.TouchEnd:
        case aZ.hb.TouchCancel:
        case aZ.hb.TouchButton:
          return !0;
        case aZ.hb.KeyDown:
        case aZ.hb.KeyUp:
          return 0 === (fZ & sZ.h.Repeat) && !(0, GZ.d)(document.activeElement);
        default:
          return !1
      }
    }

    function gZ(ZZ) {
      yZ || (yZ = !0, queueMicrotask((() => {
        yZ = !1, ZZ()
      })))
    }
  },
  44838: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ
    });
    const aZ = 2e3
  },
  44843: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      h: () => GZ,
      i: () => sZ
    });
    let aZ = null;

    function sZ(ZZ) {
      aZ = ZZ
    }

    function GZ(ZZ) {
      aZ === ZZ && (aZ = null)
    }

    function pZ() {
      var ZZ;
      null === (ZZ = aZ) || void 0 === ZZ || ZZ()
    }
  },
  44684: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      if (!Object.prototype.hasOwnProperty.call(ZZ, fZ)) throw new TypeError("attempted to use private field on non-instance");
      return ZZ
    }
    QZ.d(fZ, {
      b: () => aZ
    })
  },
  44693: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ
    });
    var aZ = 0;

    function sZ(ZZ) {
      return "__private_" + aZ++ + "_" + ZZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);