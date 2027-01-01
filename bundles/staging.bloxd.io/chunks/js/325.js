export const id = 325;
export const ids = [325];
export const modules = {
  44901: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC
    });
    var IC = zC(1224),
      wC = zC(951);

    function cC(CC) {
      let FC = 0 === CC.rafs ? "raf:none" : "raf:some";
      return FC += CC.longestTimerGapMs > 2e3 ? " timers:stopped" : " timers:ran", CC.held > 0 && (FC += " pace:held"), CC.heldRunMs > 1e4 && (FC += " pace:stalled"), CC.blurred && (FC += " blur"), CC.resumed && (FC += " resumed"), CC.embedded && (FC += " embedded"), CC.offscreen && (FC += " offscreen"), CC.clockGainMs > 2e3 && (FC += " clockjump"), CC.webView && (FC += " wv"), CC.linkRead && (FC += " links:read"), CC.joinEarly && (FC += " join:early"), FC
    }

    function gC() {
      return Date.now() - performance.now()
    }
    class yC {
      constructor() {
        this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.longestRunMs = 0, this.longestRunWord = null, this.longestRunPartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = gC(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null, this.embedded = (0, wC.h)(), this.webView = "undefined" !== typeof navigator && (0, IC.j)(navigator.userAgent), this.timers = 0, this.lastTimerMs = this.startMs, this.longestTimerGapMs = 0, this.heartbeat = null, this.watching = !1, this.onView = CC => {
          for (const FC of CC) this.viewChanges.push([FC.time, FC.isIntersecting]);
          this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
        }, this.onHeartbeat = () => {
          const CC = performance.now();
          this.timers++, this.longestTimerGapMs = Math.max(this.longestTimerGapMs, CC - this.lastTimerMs), this.lastTimerMs = CC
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
          const CC = document.createElement("div");
          CC.style.cssText = "position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1", CC.setAttribute("aria-hidden", "true"), document.documentElement.appendChild(CC), this.viewSentinel = CC, this.viewObserver = new IntersectionObserver(this.onView), this.viewObserver.observe(CC)
        }
      }
      animationFrame() {
        this.rafs++
      }
      paced() {
        (0 === this.held || this.heldAtRaf < this.rafs - 1) && (this.heldRunStartMs = 1 === this.rafs ? this.startMs : performance.now()), this.held++, this.heldAtRaf = this.rafs
      }
      words(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          IC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const wC = CC ? this.rafs - 1 : this.rafs;
        return cC({
          clockGainMs: gC() - this.startClockOffsetMs,
          rafs: wC,
          longestTimerGapMs: this.seenTimers(FC).longestGapMs,
          held: this.held,
          heldRunMs: this.heldRunMs(CC, performance.now()),
          blurred: this.blurred,
          resumed: this.resumed,
          embedded: this.embedded,
          offscreen: this.offscreenIn(FC),
          webView: this.webView,
          linkRead: zC >= this.startMs && zC <= FC,
          joinEarly: IC
        })
      }
      heldRunMs(CC, FC) {
        const zC = CC ? this.rafs - 1 : this.rafs;
        return this.held > 0 && this.heldAtRaf === zC ? FC - this.heldRunStartMs : 0
      }
      ran(CC, FC, zC) {
        CC > this.longestRunMs && (this.longestRunMs = CC, this.longestRunWord = FC, this.longestRunPartMs = zC)
      }
      get heldRun() {
        return null === this.longestRunWord ? null : {
          ms: this.longestRunMs,
          word: this.longestRunWord,
          partMs: this.longestRunPartMs
        }
      }
      focusWord() {
        var CC;
        return this.focused ? null : document.hasFocus() && "IFRAME" === (null === (CC = document.activeElement) || void 0 === CC ? void 0 : CC.tagName) ? "focus:frame" : "focus:away"
      }
      seenTimers(CC) {
        return {
          timers: this.timers,
          longestGapMs: Math.max(this.longestTimerGapMs, CC - this.lastTimerMs)
        }
      }
      seen(CC) {
        return {
          spanMs: Math.max(CC - this.startMs, 0),
          rafs: this.rafs,
          ...this.seenTimers(CC)
        }
      }
      restart(CC) {
        this.watch(), this.rafs = 0, this.timers = 0, this.lastTimerMs = CC, this.longestTimerGapMs = 0, this.heartbeat ??= setInterval(this.onHeartbeat, 250), this.held = 0, this.heldAtRaf = -1, this.longestRunMs = 0, this.longestRunWord = null, this.longestRunPartMs = 0, this.startMs = CC, this.startClockOffsetMs = gC(), this.blurred = !this.focused, this.resumed = !1
      }
      pause() {
        null !== this.heartbeat && (clearInterval(this.heartbeat), this.heartbeat = null)
      }
      stop() {
        var CC, FC;
        this.pause(), this.watching && (this.watching = !1, window.removeEventListener("blur", this.onBlur), window.removeEventListener("focus", this.onFocus), document.removeEventListener("freeze", this.onLifecycle), document.removeEventListener("resume", this.onLifecycle), null === (CC = this.viewObserver) || void 0 === CC || CC.disconnect(), this.viewObserver = null, null === (FC = this.viewSentinel) || void 0 === FC || FC.remove(), this.viewSentinel = null, this.viewChanges.length = 0)
      }
      offscreenIn(CC) {
        let FC = !0;
        for (const [zC, IC] of this.viewChanges)
          if (zC <= this.startMs + 1e3) FC = IC;
          else if (zC <= CC - 1e3 && !IC) return !0;
        return !FC
      }
    }
  },
  42852: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => vC,
      h: () => yC,
      i: () => GC,
      l: () => kC,
      p: () => UC
    });
    var IC = zC(474),
      wC = zC(2477),
      cC = zC(8710);
    class gC {
      constructor(CC, FC) {
        this.width = CC, this.capacity = FC, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(CC * FC)
      }
      push(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const zC = this.data,
          IC = this.next * this.width;
        for (let wC = 0; wC < this.width; wC++) zC[IC + wC] = CC[FC + wC];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const zC = [],
          IC = (this.next - this.size + this.capacity) % this.capacity;
        for (let wC = 0; wC < this.size; wC++) {
          const cC = (IC + wC) % this.capacity * this.width;
          this.data[cC + CC] >= FC && zC.push(Array.from(this.data.subarray(cC, cC + this.width)))
        }
        return zC
      }
      lines() {
        return this.rows().map((CC => CC.join(",")))
      }
    }
    const yC = 16,
      kC = {
        idle: 0,
        Kp: 1,
        qD: 2,
        dD: 3,
        jN: 4
      },
      GC = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      vC = {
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
      pC = 12e3,
      nC = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      MC = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      NC = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      iC = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      tC = ["nowMs", "change", "count"];

    function JC(CC) {
      return "js" === CC ? vC.jsClient : vC.wasmClient
    }
    class fC {
      constructor() {
        this.steps = new gC(yC, pC), this.events = new gC(MC.length, pC), this.frames = new gC(NC.length, pC), this.cameraSets = new gC(cC.x, 256), this.changes = new gC(tC.length, 256)
      }
    }
    const UC = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(MC.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(CC, FC) {
        this.startedClient = CC, this.startedAtMs = performance.now(), null !== this.rings ? this.change(JC(CC)) : FC && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(vC.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new fC, null !== this.startedClient && this.changeAt(this.startedAtMs, JC(this.startedClient), 1))
      }
      step(CC, FC) {
        var zC;
        CC[FC + 6] !== kC.jN && (null === (zC = this.rings) || void 0 === zC || zC.steps.push(CC, FC))
      }
      cameraSet(CC, FC) {
        var zC;
        null === (zC = this.rings) || void 0 === zC || zC.cameraSets.push(CC, FC)
      }
      mouseMove(CC, FC) {
        const zC = this.rings;
        if (null === zC) return;
        const IC = this.sample;
        IC[0] = CC.timeStamp, IC[1] = performance.now(), IC[2] = CC.movementX, IC[3] = CC.movementY, IC[4] = FC ? 1 : 0, zC.events.push(IC)
      }
      frame(CC, FC, zC, IC) {
        const wC = this.rings;
        if (null === wC || IC === GC.none) return;
        const cC = this.sample;
        cC[0] = performance.now(), cC[1] = CC, cC[2] = FC, cC[3] = zC, cC[4] = IC, wC.frames.push(cC)
      }
      change(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), CC, FC)
      }
      changeAt(CC, FC, zC) {
        const IC = this.rings;
        if (null === IC) return;
        const wC = this.sample;
        wC[0] = CC, wC[1] = FC, wC[2] = zC, IC.changes.push(wC)
      }
      dumpText() {
        var CC, FC;
        const zC = this.rings;
        return [`look records (${this.startedClient}): ${nC.join(",")}`, ...null !== (CC = null === zC || void 0 === zC ? void 0 : zC.steps.lines()) && void 0 !== CC ? CC : [], `mousemove events: ${MC.join(",")}`, ...null !== (FC = null === zC || void 0 === zC ? void 0 : zC.events.lines()) && void 0 !== FC ? FC : []].join("\n")
      }
      toJson(CC, FC) {
        var zC;
        const wC = CC - 6e4,
          cC = this.rings,
          gC = function(CC, FC) {
            var zC;
            let IC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const cC = null !== (zC = null === CC || void 0 === CC ? void 0 : CC.rows(IC, wC)) && void 0 !== zC ? zC : [];
            return {
              columns: FC,
              fromMs: 0 === cC.length ? null : cC[0][IC],
              rows: cC
            }
          };
        return {
          version: IC.e,
          client: null !== (zC = this.startedClient) && void 0 !== zC ? zC : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: CC,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          LN: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...FC,
          outcomes: kC,
          frameKinds: GC,
          changes: vC,
          lookSteps: gC(null === cC || void 0 === cC ? void 0 : cC.steps, nC),
          mouseMoves: gC(null === cC || void 0 === cC ? void 0 : cC.events, MC, 1),
          frames: gC(null === cC || void 0 === cC ? void 0 : cC.frames, NC),
          cameraSets: gC(null === cC || void 0 === cC ? void 0 : cC.cameraSets, iC),
          pageChanges: gC(null === cC || void 0 === cC ? void 0 : cC.changes, tC)
        }
      }
      save(CC) {
        const FC = JSON.stringify(this.toJson(performance.now(), CC));
        (0, wC.e)(new Blob([FC], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  44937: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      e: () => cC
    });
    let IC = Number.NEGATIVE_INFINITY;

    function wC() {
      IC = performance.now()
    }

    function cC(CC, FC) {
      return FC - IC <= CC
    }
  },
  44896: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => IC
    });
    const IC = {
      stop: () => IC,
      fade: () => IC,
      rate: () => IC,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => IC,
      fadeRelativeVolume: () => IC,
      setPannerAttr: () => IC,
      setPosition: () => IC,
      setMuffle: () => IC
    }
  },
  44846: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => MC
    });
    var IC = zC(2778),
      wC = zC(8695),
      cC = zC(42653),
      gC = zC(44737),
      yC = zC(44684);
    const kC = {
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

    function GC(CC) {
      const FC = {
        ...gC.e[CC]
      };
      for (const zC of Object.keys(kC[CC])) delete FC[zC];
      return FC
    }

    function vC() {
      var CC, FC;
      return null === (CC = null === (FC = (0, cC.h)()) || void 0 === FC ? void 0 : FC.localPlayerAlive()) || void 0 === CC || CC
    }

    function pC() {
      var CC, FC;
      return null !== (CC = null === (FC = (0, cC.h)()) || void 0 === FC ? void 0 : FC.localDeaths()) && void 0 !== CC ? CC : null
    }
    const nC = {
        current: vC,
        watch: CC => {
          let FC = vC(),
            zC = pC();
          return (0, wC.w)((() => {
            const IC = vC(),
              wC = pC(),
              cC = null !== wC && null !== zC && wC !== zC;
            zC = wC, cC ? (FC || CC(!0), CC(!1), IC && CC(!0), FC = IC) : IC !== FC && (FC = IC, CC(IC))
          }))
        }
      },
      MC = {
        states: {
          ...GC("states"),
          localPlayerAlive: nC
        },
        events: {
          ...GC("events"),
          localPlayerAliveSet: {
            watch: nC.watch
          }
        },
        commands: {
          ...GC("commands"),
          respawn: () => {
            var CC;
            null === (CC = (0, cC.h)()) || void 0 === CC || CC.respawn()
          },
          playEmote: CC => {
            var FC;
            null === (FC = (0, cC.h)()) || void 0 === FC || FC.send(yC.d.PlayEmote, (0, yC.L)({
              Wk: CC
            }))
          },
          applyTemporaryThirdPerson: CC => {
            var FC;
            let {
              durationMs: zC
            } = CC;
            null === (FC = (0, cC.h)()) || void 0 === FC || FC.thirdPersonFor(zC)
          },
          bindCustomButtonKeys: CC => {
            var FC;
            null === (FC = (0, cC.h)()) || void 0 === FC || FC.bindCustomButtonKeys(CC)
          },
          pressCustomButton: CC => {
            let {
              id: FC,
              down: zC
            } = CC;
            const wC = (0, cC.h)();
            !0 === (null === wC || void 0 === wC ? void 0 : wC.pressCustomButton(FC, zC)) && zC && wC.predictSpectatorSwitch(FC, IC.d.get("_spectatorSwitch"))
          },
          setLookSensitivity: () => {},
          wakeUp: CC => {
            const FC = (0, yC.X)({
                Og: CC
              }),
              zC = () => {
                const CC = (0, cC.h)();
                return !(null !== CC && void 0 !== CC && CC.isSessionLive) || CC.send(yC.d.StopSleeping, FC)
              };
            if (!zC()) {
              const CC = (0, wC.w)((() => {
                zC() && CC()
              }))
            }
          },
          setCameraZoom: CC => {
            var FC;
            null === (FC = (0, cC.h)()) || void 0 === FC || FC.setCameraZoom(CC)
          }
        },
        queries: GC("queries"),
        lookups: {
          ...GC("lookups"),
          cameraZoom: () => {
            var CC, FC;
            return null !== (CC = null === (FC = (0, cC.h)()) || void 0 === FC ? void 0 : FC.cameraZoom()) && void 0 !== CC ? CC : 0
          }
        }
      }
  },
  44940: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => vC,
      e: () => GC,
      f: () => kC
    });
    var IC = zC(8710),
      wC = zC(5071),
      cC = zC(8506);
    let gC = !1,
      yC = !1;

    function kC(CC) {
      gC = !0;
      try {
        CC()
      } finally {
        gC = !1
      }
    }

    function GC(CC, FC) {
      if (gC) return !1;
      switch (CC) {
        case IC.eb.MouseDown:
        case IC.eb.MouseUp:
        case IC.eb.TouchStart:
        case IC.eb.TouchEnd:
        case IC.eb.TouchCancel:
        case IC.eb.TouchButton:
          return !0;
        case IC.eb.KeyDown:
        case IC.eb.KeyUp:
          return 0 === (FC & wC.i.Repeat) && !(0, cC.e)(document.activeElement);
        default:
          return !1
      }
    }

    function vC(CC) {
      yC || (yC = !0, queueMicrotask((() => {
        yC = !1, CC()
      })))
    }
  },
  45062: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => IC
    });
    const IC = 2e3
  },
  45067: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      e: () => cC,
      h: () => wC
    });
    let IC = null;

    function wC(CC) {
      IC = CC
    }

    function cC(CC) {
      IC === CC && (IC = null)
    }

    function gC() {
      var CC;
      null === (CC = IC) || void 0 === CC || CC()
    }
  },
  44909: (CC, FC, zC) => {
    function IC(CC, FC) {
      if (!Object.prototype.hasOwnProperty.call(CC, FC)) throw new TypeError("attempted to use private field on non-instance");
      return CC
    }
    zC.d(FC, {
      e: () => IC
    })
  },
  44915: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC
    });
    var IC = 0;

    function wC(CC) {
      return "__private_" + IC++ + "_" + CC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);