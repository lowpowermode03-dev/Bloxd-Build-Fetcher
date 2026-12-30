export const id = 322;
export const ids = [322];
export const modules = {
  44945: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm
    });
    var dm = Um(1116),
      xm = Um(876);

    function Am() {
      return Date.now() - performance.now()
    }
    class Dm {
      constructor() {
        this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = Am(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null, this.embedded = (0, xm.i)(), this.webView = "undefined" !== typeof navigator && (0, dm.h)(navigator.userAgent), this.timers = 0, this.lastTimerMs = this.startMs, this.longestTimerGapMs = 0, this.heartbeat = null, this.watching = !1, this.onView = mm => {
          for (const Hm of mm) this.viewChanges.push([Hm.time, Hm.isIntersecting]);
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
      words(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const xm = mm ? this.rafs - 1 : this.rafs;
        return function(mm) {
          let Hm = 0 === mm.rafs ? "raf:none" : "raf:some";
          return Hm += mm.longestTimerGapMs > 2e3 ? " timers:stopped" : " timers:ran", mm.held > 0 && (Hm += " pace:held"), mm.heldRunMs > 1e4 && (Hm += " pace:stalled"), mm.blurred && (Hm += " blur"), mm.resumed && (Hm += " resumed"), mm.embedded && (Hm += " embedded"), mm.offscreen && (Hm += " offscreen"), mm.clockGainMs > 2e3 && (Hm += " clockjump"), mm.webView && (Hm += " wv"), mm.linkRead && (Hm += " links:read"), mm.joinEarly && (Hm += " join:early"), Hm
        }({
          clockGainMs: Am() - this.startClockOffsetMs,
          rafs: xm,
          longestTimerGapMs: this.seenTimers(Hm).longestGapMs,
          held: this.held,
          heldRunMs: this.held > 0 && this.heldAtRaf === xm ? performance.now() - this.heldRunStartMs : 0,
          blurred: this.blurred,
          resumed: this.resumed,
          embedded: this.embedded,
          offscreen: this.offscreenIn(Hm),
          webView: this.webView,
          linkRead: Um >= this.startMs && Um <= Hm,
          joinEarly: dm
        })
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
        this.watch(), this.rafs = 0, this.timers = 0, this.lastTimerMs = mm, this.longestTimerGapMs = 0, this.heartbeat ??= setInterval(this.onHeartbeat, 250), this.held = 0, this.heldAtRaf = -1, this.startMs = mm, this.startClockOffsetMs = Am(), this.blurred = !this.focused, this.resumed = !1
      }
      pause() {
        null !== this.heartbeat && (clearInterval(this.heartbeat), this.heartbeat = null)
      }
      stop() {
        var mm, Hm;
        this.pause(), this.watching && (this.watching = !1, window.removeEventListener("blur", this.onBlur), window.removeEventListener("focus", this.onFocus), document.removeEventListener("freeze", this.onLifecycle), document.removeEventListener("resume", this.onLifecycle), null === (mm = this.viewObserver) || void 0 === mm || mm.disconnect(), this.viewObserver = null, null === (Hm = this.viewSentinel) || void 0 === Hm || Hm.remove(), this.viewSentinel = null, this.viewChanges.length = 0)
      }
      offscreenIn(mm) {
        let Hm = !0;
        for (const [Um, dm] of this.viewChanges)
          if (Um <= this.startMs + 1e3) Hm = dm;
          else if (Um <= mm - 1e3 && !dm) return !0;
        return !Hm
      }
    }
  },
  42915: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Fm,
      d: () => Bm,
      e: () => Lm,
      i: () => Pm,
      m: () => sm
    });
    var dm = Um(478),
      xm = Um(2446),
      Am = Um(8576);
    class Dm {
      constructor(mm, Hm) {
        this.width = mm, this.capacity = Hm, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(mm * Hm)
      }
      push(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Um = this.data,
          dm = this.next * this.width;
        for (let xm = 0; xm < this.width; xm++) Um[dm + xm] = mm[Hm + xm];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Um = [],
          dm = (this.next - this.size + this.capacity) % this.capacity;
        for (let xm = 0; xm < this.size; xm++) {
          const Am = (dm + xm) % this.capacity * this.width;
          this.data[Am + mm] >= Hm && Um.push(Array.from(this.data.subarray(Am, Am + this.width)))
        }
        return Um
      }
      lines() {
        return this.rows().map((mm => mm.join(",")))
      }
    }
    const Bm = 16,
      Pm = {
        idle: 0,
        Gh: 1,
        Fy: 2,
        Iy: 3,
        ak: 4
      },
      Lm = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Fm = {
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
      hm = 12e3,
      bm = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      am = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      km = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Rm = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      lm = ["nowMs", "change", "count"];

    function Im(mm) {
      return "js" === mm ? Fm.jsClient : Fm.wasmClient
    }
    class Nm {
      constructor() {
        this.steps = new Dm(Bm, hm), this.events = new Dm(am.length, hm), this.frames = new Dm(km.length, hm), this.cameraSets = new Dm(Am.v, 256), this.changes = new Dm(lm.length, 256)
      }
    }
    const sm = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(am.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(mm, Hm) {
        this.startedClient = mm, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Im(mm)) : Hm && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Fm.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new Nm, null !== this.startedClient && this.changeAt(this.startedAtMs, Im(this.startedClient), 1))
      }
      step(mm, Hm) {
        var Um;
        mm[Hm + 6] !== Pm.ak && (null === (Um = this.rings) || void 0 === Um || Um.steps.push(mm, Hm))
      }
      cameraSet(mm, Hm) {
        var Um;
        null === (Um = this.rings) || void 0 === Um || Um.cameraSets.push(mm, Hm)
      }
      mouseMove(mm, Hm) {
        const Um = this.rings;
        if (null === Um) return;
        const dm = this.sample;
        dm[0] = mm.timeStamp, dm[1] = performance.now(), dm[2] = mm.movementX, dm[3] = mm.movementY, dm[4] = Hm ? 1 : 0, Um.events.push(dm)
      }
      frame(mm, Hm, Um, dm) {
        const xm = this.rings;
        if (null === xm || dm === Lm.none) return;
        const Am = this.sample;
        Am[0] = performance.now(), Am[1] = mm, Am[2] = Hm, Am[3] = Um, Am[4] = dm, xm.frames.push(Am)
      }
      change(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), mm, Hm)
      }
      changeAt(mm, Hm, Um) {
        const dm = this.rings;
        if (null === dm) return;
        const xm = this.sample;
        xm[0] = mm, xm[1] = Hm, xm[2] = Um, dm.changes.push(xm)
      }
      dumpText() {
        var mm, Hm;
        const Um = this.rings;
        return [`look records (${this.startedClient}): ${bm.join(",")}`, ...null !== (mm = null === Um || void 0 === Um ? void 0 : Um.steps.lines()) && void 0 !== mm ? mm : [], `mousemove events: ${am.join(",")}`, ...null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.events.lines()) && void 0 !== Hm ? Hm : []].join("\n")
      }
      toJson(mm, Hm) {
        var Um;
        const xm = mm - 6e4,
          Am = this.rings,
          Dm = function(mm, Hm) {
            var Um;
            let dm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Am = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.rows(dm, xm)) && void 0 !== Um ? Um : [];
            return {
              columns: Hm,
              fromMs: 0 === Am.length ? null : Am[0][dm],
              rows: Am
            }
          };
        return {
          version: dm.d,
          client: null !== (Um = this.startedClient) && void 0 !== Um ? Um : "not started",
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
          Lk: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Hm,
          outcomes: Pm,
          frameKinds: Lm,
          changes: Fm,
          lookSteps: Dm(null === Am || void 0 === Am ? void 0 : Am.steps, bm),
          mouseMoves: Dm(null === Am || void 0 === Am ? void 0 : Am.events, am, 1),
          frames: Dm(null === Am || void 0 === Am ? void 0 : Am.frames, km),
          cameraSets: Dm(null === Am || void 0 === Am ? void 0 : Am.cameraSets, Rm),
          pageChanges: Dm(null === Am || void 0 === Am ? void 0 : Am.changes, lm)
        }
      }
      save(mm) {
        const Hm = JSON.stringify(this.toJson(performance.now(), mm));
        (0, xm.b)(new Blob([Hm], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  44985: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      f: () => Am
    });
    let dm = Number.NEGATIVE_INFINITY;

    function xm() {
      dm = performance.now()
    }

    function Am(mm, Hm) {
      return Hm - dm <= mm
    }
  },
  44940: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => dm
    });
    const dm = {
      stop: () => dm,
      fade: () => dm,
      rate: () => dm,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => dm,
      fadeRelativeVolume: () => dm,
      setPannerAttr: () => dm,
      setPosition: () => dm,
      setMuffle: () => dm
    }
  },
  44893: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => am
    });
    var dm = Um(2727),
      xm = Um(8555),
      Am = Um(42722),
      Dm = Um(44792),
      Bm = Um(44736);
    const Pm = {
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

    function Lm(mm) {
      const Hm = {
        ...Dm.e[mm]
      };
      for (const Um of Object.keys(Pm[mm])) delete Hm[Um];
      return Hm
    }

    function Fm() {
      var mm, Hm;
      return null === (mm = null === (Hm = (0, Am.h)()) || void 0 === Hm ? void 0 : Hm.localPlayerAlive()) || void 0 === mm || mm
    }

    function hm() {
      var mm, Hm;
      return null !== (mm = null === (Hm = (0, Am.h)()) || void 0 === Hm ? void 0 : Hm.localDeaths()) && void 0 !== mm ? mm : null
    }
    const bm = {
        current: Fm,
        watch: mm => {
          let Hm = Fm(),
            Um = hm();
          return (0, xm.z)((() => {
            const dm = Fm(),
              xm = hm(),
              Am = null !== xm && null !== Um && xm !== Um;
            Um = xm, Am ? (Hm || mm(!0), mm(!1), dm && mm(!0), Hm = dm) : dm !== Hm && (Hm = dm, mm(dm))
          }))
        }
      },
      am = {
        states: {
          ...Lm("states"),
          localPlayerAlive: bm
        },
        events: {
          ...Lm("events"),
          localPlayerAliveSet: {
            watch: bm.watch
          }
        },
        commands: {
          ...Lm("commands"),
          respawn: () => {
            var mm;
            null === (mm = (0, Am.h)()) || void 0 === mm || mm.respawn()
          },
          playEmote: mm => {
            var Hm;
            null === (Hm = (0, Am.h)()) || void 0 === Hm || Hm.send(Bm.c.PlayEmote, (0, Bm.M)({
              dL: mm
            }))
          },
          applyTemporaryThirdPerson: mm => {
            var Hm;
            let {
              durationMs: Um
            } = mm;
            null === (Hm = (0, Am.h)()) || void 0 === Hm || Hm.thirdPersonFor(Um)
          },
          bindCustomButtonKeys: mm => {
            var Hm;
            null === (Hm = (0, Am.h)()) || void 0 === Hm || Hm.bindCustomButtonKeys(mm)
          },
          pressCustomButton: mm => {
            let {
              id: Hm,
              down: Um
            } = mm;
            const xm = (0, Am.h)();
            !0 === (null === xm || void 0 === xm ? void 0 : xm.pressCustomButton(Hm, Um)) && Um && xm.predictSpectatorSwitch(Hm, dm.c.get("_spectatorSwitch"))
          },
          setLookSensitivity: () => {},
          wakeUp: mm => {
            const Hm = (0, Bm.X)({
                gh: mm
              }),
              Um = () => {
                const mm = (0, Am.h)();
                return !(null !== mm && void 0 !== mm && mm.isSessionLive) || mm.send(Bm.c.StopSleeping, Hm)
              };
            if (!Um()) {
              const mm = (0, xm.z)((() => {
                Um() && mm()
              }))
            }
          },
          setCameraZoom: mm => {
            var Hm;
            null === (Hm = (0, Am.h)()) || void 0 === Hm || Hm.setCameraZoom(mm)
          }
        },
        queries: Lm("queries"),
        lookups: {
          ...Lm("lookups"),
          cameraZoom: () => {
            var mm, Hm;
            return null !== (mm = null === (Hm = (0, Am.h)()) || void 0 === Hm ? void 0 : Hm.cameraZoom()) && void 0 !== mm ? mm : 0
          }
        }
      }
  },
  44994: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Fm,
      f: () => Lm,
      h: () => Pm
    });
    var dm = Um(8576),
      xm = Um(4938),
      Am = Um(8343);
    let Dm = !1,
      Bm = !1;

    function Pm(mm) {
      Dm = !0;
      try {
        mm()
      } finally {
        Dm = !1
      }
    }

    function Lm(mm, Hm) {
      if (Dm) return !1;
      switch (mm) {
        case dm.ib.MouseDown:
        case dm.ib.MouseUp:
        case dm.ib.TouchStart:
        case dm.ib.TouchEnd:
        case dm.ib.TouchCancel:
        case dm.ib.TouchButton:
          return !0;
        case dm.ib.KeyDown:
        case dm.ib.KeyUp:
          return 0 === (Hm & xm.g.Repeat) && !(0, Am.i)(document.activeElement);
        default:
          return !1
      }
    }

    function Fm(mm) {
      Bm || (Bm = !0, queueMicrotask((() => {
        Bm = !1, mm()
      })))
    }
  },
  45113: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    const dm = 2e3
  },
  45122: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm,
      e: () => Am,
      i: () => xm
    });
    let dm = null;

    function xm(mm) {
      dm = mm
    }

    function Am(mm) {
      dm === mm && (dm = null)
    }

    function Dm() {
      var mm;
      null === (mm = dm) || void 0 === mm || mm()
    }
  },
  44949: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      if (!Object.prototype.hasOwnProperty.call(mm, Hm)) throw new TypeError("attempted to use private field on non-instance");
      return mm
    }
    Um.d(Hm, {
      c: () => dm
    })
  },
  44955: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm
    });
    var dm = 0;

    function xm(mm) {
      return "__private_" + dm++ + "_" + mm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);