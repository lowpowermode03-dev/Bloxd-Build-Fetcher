export const id = 80;
export const ids = [80];
export const modules = {
  54266: (II, LI, eI) => {
    eI.d(LI, {
      b: () => GI,
      d: () => fI,
      f: () => cI,
      j: () => BI,
      n: () => vI
    });
    var AI = eI(887),
      XI = eI(3808),
      aI = eI(3200),
      KI = eI(703);
    const SI = Object.freeze({
      wearers: null,
      shownBand: AI.g,
      nearBand: AI.g
    });

    function fI() {
      return {
        players: 0,
        aura: 0,
        pet: 0,
        cape: 0,
        other: 0
      }
    }

    function GI(II) {
      for (const LI of XI.s) II[LI] = 0
    }
    const uI = {
      players: 0,
      aura: 0,
      pet: 0,
      cape: 0,
      other: 0
    };
    let yI = 0,
      TI = 0;

    function HI(II, LI) {
      var eI, AI;
      const XI = II[LI];
      return void 0 !== XI && "default" !== (null !== (eI = null === (AI = (0, aI.j)(LI, XI)) || void 0 === AI ? void 0 : AI.cosmeticPack) && void 0 !== eI ? eI : "default")
    }

    function vI(II, LI, eI, AI) {
      II.players++, II.aura += eI ? 1 : 0, II.pet += AI ? 1 : 0, II.cape += void 0 !== LI.cape && LI.cape !== KI.d ? 1 : 0, II.other += HI(LI, "walk") || HI(LI, "hands") ? 1 : 0
    }

    function cI(II, LI) {
      for (const eI of XI.s) uI[eI] += II[eI];
      yI += LI, TI++
    }

    function JI(II, LI, eI) {
      const AI = Math.round(II),
        XI = LI.findIndex((II => AI < II));
      return eI[XI < 0 ? LI.length : XI]
    }

    function BI() {
      if (0 === TI) return SI;
      const II = {
        wearers: XI.s.map((II => uI[II] / TI)),
        shownBand: JI(yI / TI, [1, 4, 12], AI.O),
        nearBand: JI(uI.players / TI, [2, 6, 16], AI.E)
      };
      return GI(uI), yI = 0, TI = 0, II
    }
  },
  45214: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      c: () => KI
    });
    var AI = eI(162),
      XI = eI(39243);

    function aI(II, LI) {
      return "pet" === II || "aura" === II ? (0, XI.c)(LI, II) : null
    }

    function KI(II, LI) {
      var eI, aI, KI;
      return null !== (eI = null !== (aI = (0, AI.b)(II, LI)) && void 0 !== aI ? aI : null === (KI = (0, XI.f)(LI)) || void 0 === KI ? void 0 : KI.ownInFirstPerson) && void 0 !== eI && eI
    }
  },
  9960: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      e: () => aI
    });
    var AI = eI(9938);
    let XI = {
      open: async () => {
        throw new Error(AI.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function aI(II) {
      XI = II
    }

    function KI() {
      return XI
    }
  },
  54252: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI,
      f: () => XI
    });
    const AI = new Map;

    function XI(II, LI) {
      AI.set(II, LI)
    }

    function aI(II) {
      return II ? AI.get(II) : void 0
    }
  },
  9938: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      e: () => GI,
      f: () => uI,
      h: () => fI
    });
    var AI = eI(29);
    const XI = 1500,
      aI = 1e3,
      KI = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      SI = new Set(Object.values(KI).filter((II => "Error" === II.type)).map((II => II.text)));

    function fI(II) {
      return II instanceof Error && SI.has(II.message) ? II.message : void 0
    }

    function GI(II) {
      AI.i.zy("hideBottomMessage", II.text)
    }

    function uI(II) {
      var LI;
      const eI = null !== (LI = II.timeoutMs) && void 0 !== LI ? LI : "Error" === II.type ? XI : aI;
      AI.i.zy("showBottomMessage", {
        message: II.text,
        timeoutLength: eI,
        type: II.type
      })
    }
  },
  41987: (II, LI, eI) => {
    eI.d(LI, {
      d: () => uI,
      e: () => SI,
      f: () => GI,
      i: () => fI,
      m: () => pI
    });
    var AI = eI(728),
      XI = eI(2303),
      aI = eI(7679);
    class KI {
      constructor(II, LI) {
        this.width = II, this.capacity = LI, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(II * LI)
      }
      push(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eI = this.data,
          AI = this.next * this.width;
        for (let XI = 0; XI < this.width; XI++) eI[AI + XI] = II[LI + XI];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const eI = [],
          AI = (this.next - this.size + this.capacity) % this.capacity;
        for (let XI = 0; XI < this.size; XI++) {
          const aI = (AI + XI) % this.capacity * this.width;
          this.data[aI + II] >= LI && eI.push(Array.from(this.data.subarray(aI, aI + this.width)))
        }
        return eI
      }
      lines() {
        return this.rows().map((II => II.join(",")))
      }
    }
    const SI = 16,
      fI = {
        idle: 0,
        my: 1,
        oII: 2,
        ILI: 3,
        gH: 4
      },
      GI = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      uI = {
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
      yI = 12e3,
      TI = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      HI = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      vI = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      cI = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      JI = ["nowMs", "change", "count"];

    function BI(II) {
      return "js" === II ? uI.jsClient : uI.wasmClient
    }
    class hI {
      constructor() {
        this.steps = new KI(SI, yI), this.events = new KI(HI.length, yI), this.frames = new KI(vI.length, yI), this.cameraSets = new KI(aI.p, 256), this.changes = new KI(JI.length, 256)
      }
    }
    const pI = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(HI.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(II, LI) {
        this.startedClient = II, this.startedAtMs = performance.now(), null !== this.rings ? this.change(BI(II)) : LI && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(uI.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new hI, null !== this.startedClient && this.changeAt(this.startedAtMs, BI(this.startedClient), 1))
      }
      step(II, LI) {
        var eI;
        II[LI + 6] !== fI.gH && (null === (eI = this.rings) || void 0 === eI || eI.steps.push(II, LI))
      }
      cameraSet(II, LI) {
        var eI;
        null === (eI = this.rings) || void 0 === eI || eI.cameraSets.push(II, LI)
      }
      mouseMove(II, LI) {
        const eI = this.rings;
        if (null === eI) return;
        const AI = this.sample;
        AI[0] = II.timeStamp, AI[1] = performance.now(), AI[2] = II.movementX, AI[3] = II.movementY, AI[4] = LI ? 1 : 0, eI.events.push(AI)
      }
      frame(II, LI, eI, AI) {
        const XI = this.rings;
        if (null === XI || AI === GI.none) return;
        const aI = this.sample;
        aI[0] = performance.now(), aI[1] = II, aI[2] = LI, aI[3] = eI, aI[4] = AI, XI.frames.push(aI)
      }
      change(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), II, LI)
      }
      changeAt(II, LI, eI) {
        const AI = this.rings;
        if (null === AI) return;
        const XI = this.sample;
        XI[0] = II, XI[1] = LI, XI[2] = eI, AI.changes.push(XI)
      }
      dumpText() {
        var II, LI;
        const eI = this.rings;
        return [`look records (${this.startedClient}): ${TI.join(",")}`, ...null !== (II = null === eI || void 0 === eI ? void 0 : eI.steps.lines()) && void 0 !== II ? II : [], `mousemove events: ${HI.join(",")}`, ...null !== (LI = null === eI || void 0 === eI ? void 0 : eI.events.lines()) && void 0 !== LI ? LI : []].join("\n")
      }
      toJson(II, LI) {
        var eI;
        const XI = II - 6e4,
          aI = this.rings,
          KI = function(II, LI) {
            var eI;
            let AI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const aI = null !== (eI = null === II || void 0 === II ? void 0 : II.rows(AI, XI)) && void 0 !== eI ? eI : [];
            return {
              columns: LI,
              fromMs: 0 === aI.length ? null : aI[0][AI],
              rows: aI
            }
          };
        return {
          version: AI.b,
          client: null !== (eI = this.startedClient) && void 0 !== eI ? eI : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: II,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          rH: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...LI,
          outcomes: fI,
          frameKinds: GI,
          changes: uI,
          lookSteps: KI(null === aI || void 0 === aI ? void 0 : aI.steps, TI),
          mouseMoves: KI(null === aI || void 0 === aI ? void 0 : aI.events, HI, 1),
          frames: KI(null === aI || void 0 === aI ? void 0 : aI.frames, vI),
          cameraSets: KI(null === aI || void 0 === aI ? void 0 : aI.cameraSets, cI),
          pageChanges: KI(null === aI || void 0 === aI ? void 0 : aI.changes, JI)
        }
      }
      save(II) {
        const LI = JSON.stringify(this.toJson(performance.now(), II));
        (0, XI.e)(new Blob([LI], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  45210: (II, LI, eI) => {
    function AI(II) {
      switch (II.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    eI.d(LI, {
      e: () => aI,
      g: () => KI,
      h: () => XI,
      j: () => AI
    });
    const XI = 8,
      aI = 4,
      KI = 3
  },
  54261: (II, LI, eI) => {
    function AI(II, LI) {
      return LI < 0 || II < LI ? II : II - LI
    }
    eI.d(LI, {
      d: () => AI
    })
  },
  12952: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI
    });
    var AI = eI(26),
      XI = eI(1110),
      aI = eI(121);

    function KI() {
      const II = AI.e.get("clientEscMenuOptions");
      return AI.e.get("isTouchScreen") || (0, aI.isMobile)() ? (0, XI.p)(II) : II.mouseSensitivity
    }
  },
  12825: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI,
      d: () => KI,
      h: () => SI,
      i: () => fI
    });
    var AI = eI(29);
    const XI = "touchSprintChanged";
    let aI = !0;

    function KI() {
      return aI
    }

    function SI(II) {
      II !== aI && (aI = II, AI.i.zy(XI, II))
    }

    function fI(II, LI) {
      return null !== II && null !== LI && II > LI
    }
  },
  54250: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI,
      e: () => XI
    });
    const AI = ["recording", "freecam", "keyframe"];

    function XI() {
      const II = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(II[1]) << 32n | BigInt(II[0])
    }
  },
  43913: (II, LI, eI) => {
    eI.d(LI, {
      b: () => GI,
      d: () => fI,
      h: () => SI
    });
    var AI = eI(1518),
      XI = eI(43890);
    const aI = new TextDecoder,
      KI = new TextEncoder;

    function SI(II, LI) {
      const eI = II.queries.entityName(LI);
      if (eI === XI.Sc) return;
      const KI = II.memoryData(II.scratch(), 4 + eI, 4, "entity_name's answer");
      if (!KI) return;
      const SI = KI.getUint32(0, !0),
        fI = aI.decode(new Uint8Array(KI.buffer, KI.byteOffset + 4, eI));
      return (0, AI.d)(fI, !1, SI === XI.de ? null : SI)
    }

    function fI(II, LI, eI) {
      const AI = KI.encode(eI);
      if (AI.length > XI.Eb) return !1;
      const aI = II.memoryView(Uint8Array, II.scratch(), AI.length, "has_effect's name");
      return !!aI && (aI.set(AI), 1 === II.queries.hasEffect(LI, AI.length))
    }

    function GI(II, LI, eI, AI) {
      const KI = II.queries.blockData(LI, eI, AI);
      if (KI === XI.Sc) return;
      const SI = II.memoryView(Uint8Array, II.scratch(), KI, "block_data's answer");
      return SI ? JSON.parse(aI.decode(SI)) : void 0
    }
  },
  39115: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI,
      i: () => fI
    });
    var AI = eI(26);
    const XI = 24,
      aI = "farNametags",
      KI = 1e5;

    function SI() {
      var II;
      return null === (II = AI.e.get("showDistantNametags")) || void 0 === II || II
    }

    function fI() {
      var II;
      return null !== (II = function() {
        const II = new URLSearchParams(window.location.search).get(aI),
          LI = null === II || "" === II ? NaN : Number(II);
        return Number.isFinite(LI) && LI >= 0 ? Math.min(LI, KI) : null
      }()) && void 0 !== II ? II : SI() ? 0 : XI
    }
  },
  45205: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      blockIdOf: () => Sv,
      clearWasmCameraScreen: () => dS,
      creativeItemIds: () => TK.creativeItemIds,
      decodeMapSettings: () => uv,
      drainTextRerasters: () => zy.d,
      enchantmentPerksOf: () => TK.enchantmentPerksOf,
      endGameHost: () => dv,
      followCursorAim: () => Gv,
      followMenuPrefs: () => mf,
      loadAudio: () => Jv,
      loadClientGame: () => cv,
      loadTextIcons: () => zy.e,
      rasterText: () => py.e,
      readBoardToEdit: () => Kv,
      readDrawCensus: () => yv.f,
      setTextHost: () => zy.k,
      setTextLocalPlayer: () => zy.o,
      showInCreativeInvenOf: () => TK.showInCreativeInvenOf,
      startGameHost: () => zv,
      startShellAnalytics: () => mH,
      startSkyFeed: () => eT,
      textChanged: () => zy.s,
      warmText: () => py.m,
      wasmCameraScreen: () => zS,
      watchTouchWalkKeys: () => VH
    });
    var AI = eI(97),
      XI = (eI(42125), eI(1315)),
      aI = eI(42486),
      KI = eI(441);
    const SI = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var fI = eI(29),
      GI = eI(6248),
      uI = eI(42481),
      yI = eI(1565),
      TI = eI(716),
      HI = eI(445),
      vI = eI(719);
    const cI = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...vI.m.map((II => `${II} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...HI.g, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"], "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"];
    var JI = eI(7670),
      BI = eI(41772),
      hI = eI(43890);
    const pI = hI.Kb / 4,
      zI = hI.r.PlaySound,
      dI = hI.r.SoundReset,
      CI = JI.gb.ReplayFailed,
      wI = JI.gb.RecorderEvent;
    class mI {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = II, this.memory = LI, this.audio = eI, this.serverIds = new Int32Array(256).fill(hI.id), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(hI.u.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new hI._(II, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.r_(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(II, LI) {
        const eI = this.eventView();
        return new Uint8Array(eI.buffer, eI.byteOffset + II, LI)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return hI.u.localId(this.apiView, 0)
      }
      localDeaths() {
        return hI.u.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const II = this.apiView,
          LI = hI.u.entRenderPtr(II, 0),
          eI = hI.u.entVisPtr(II, 0),
          AI = hI.u.entCapacity(II, 0);
        if (LI !== this.renderPtr || eI !== this.visPtr || AI !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = LI, this.visPtr = eI, this.capacity = AI, this.renderBuffer = this.buffer;
          const II = this.memoryView(Float32Array, LI, AI * pI, "the render array"),
            XI = this.memoryView(Uint8Array, eI, AI, "the visibility array");
          this.renderCapacity = II && XI ? AI : 0, this.render = II && XI ? II : new Float32Array(0), this.vis = II && XI ? XI : new Uint8Array(0)
        }
      }
      memoryView(II, LI, eI, AI) {
        try {
          return (0, BI.r)(II, this.memory().buffer, LI, eI, AI)
        } catch (XI) {
          return this.keepCorruption(XI), null
        }
      }
      memoryData(II, LI, eI, AI) {
        try {
          return (0, BI.e)(this.memory().buffer, II, LI, eI, AI)
        } catch (XI) {
          return this.keepCorruption(XI), null
        }
      }
      scratchData(II, LI) {
        const eI = this.scratch(),
          AI = this.scratchView;
        return (null === AI || void 0 === AI ? void 0 : AI.buffer) === this.memory().buffer && AI.byteOffset === eI && AI.byteLength >= II ? AI : (this.scratchView = this.memoryData(eI, II, 8, LI), this.scratchView)
      }
      reportCorruption(II) {
        this.keepCorruption(new BI.c(II))
      }
      keepCorruption(II) {
        if (!(II instanceof BI.c)) throw II;
        this.corruption ??= II
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(II, LI, eI) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: AI,
          len: XI
        } = II;
        this.eventsPtr = AI, this.eventsLen = XI, this.eventsBuffer = null;
        const aI = this.eventView();
        for (let GI = 0; GI < XI;) {
          const II = aI.getUint32(GI, !0),
            eI = 65535 & II,
            AI = II >>> 16,
            XI = GI + JI.db;
          if (eI === hI.r.EntitySpawned) {
            var KI;
            if (AI !== hI.Ob.BYTES) throw lI(eI, GI, AI);
            const II = hI.Ob.serverId(aI, XI);
            this.spawned(II, hI.Ob.index(aI, XI), hI.Ob.kind(aI, XI)), null === (KI = LI.entityAdded) || void 0 === KI || KI.call(LI, II)
          } else if ((eI === hI.r.ChunkSlot || eI === hI.r.EntityInfoChanged) && !(0, hI.ze)(eI, aI, XI, AI, LI)) throw lI(eI, GI, AI);
          GI = XI + (0, JI.qe)(AI)
        }
        try {
          var SI;
          null === (SI = LI.afterPrescan) || void 0 === SI || SI.call(LI), this.throwCorruption(), !eI() && this.dispatch(II, LI, eI) && (this.throwCorruption(), this.applyListener(), void 0 !== II.afterWalkMs && (II.afterWalkMs = performance.now()), LI.afterWalk(II.kind)), this.throwCorruption()
        } catch (fI) {
          throw fI instanceof BI.c && (this.corruption ??= fI), fI
        } finally {
          eI() || null !== this.corruption || this.applyDespawns(XI, LI)
        }
      }
      applyDespawns(II, LI) {
        const eI = this.eventView();
        for (let XI = 0; XI < II;) {
          const II = eI.getUint32(XI, !0),
            aI = XI + JI.db;
          if ((65535 & II) === hI.r.EntityDespawned && II >>> 16 === hI.Ob.BYTES) {
            const II = hI.Ob.serverId(eI, aI);
            var AI;
            if (this.despawned(II, hI.Ob.index(eI, aI))) null === (AI = LI.entityRemoved) || void 0 === AI || AI.call(LI, II)
          }
          XI = aI + (0, JI.qe)(II >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(II, LI, eI) {
        const {
          len: AI,
          net: XI,
          netOffsets: aI
        } = II;
        let KI = this.eventView(),
          SI = 0;
        const fI = LI.netBatch;
        for (let mI = 0; mI < AI;) {
          const II = KI.getUint32(mI, !0),
            UI = 65535 & II,
            sI = II >>> 16,
            WI = mI + JI.db,
            nI = SI < XI.length && aI[SI] === mI;
          if (nI && null !== fI && void 0 !== fI && fI.joins(XI[SI])) {
            const II = SI;
            let GI = WI + (0, JI.qe)(sI);
            for (SI++; GI < AI && SI < XI.length && aI[SI] === GI && fI.joins(XI[SI]);) GI += JI.db + (0, JI.qe)(KI.getUint32(GI, !0) >>> 16), SI++;
            const uI = SI;
            if (fI.run((() => {
                for (let AI = II; AI < uI && !eI(); AI++) LI.netEvent(XI[AI])
              })), eI()) return !1;
            KI = this.eventView(), mI = GI;
            continue
          }
          let DI = !1;
          if (nI) LI.netEvent(XI[SI]), SI++, DI = !0;
          else if (UI === JI.gb.LocalPlayerBound) {
            var GI;
            if (sI !== JI.Pb) throw lI(UI, mI, sI);
            null === (GI = LI.localPlayerBound) || void 0 === GI || GI.call(LI, KI.getInt32(WI, !0)), DI = !0
          } else if (UI === JI.gb.LocalHurt) {
            var uI;
            if (sI !== JI.Nb) throw lI(UI, mI, sI);
            null === (uI = LI.localHurt) || void 0 === uI || uI.call(LI, KI.getInt32(WI, !0), KI.getFloat32(WI + 4, !0), KI.getUint32(WI + 8, !0)), DI = !0
          } else if (UI === JI.gb.AttackHit) {
            var yI;
            if (sI !== JI.k) throw lI(UI, mI, sI);
            const II = KI.getFloat32(WI, !0),
              eI = KI.getFloat32(WI + 4, !0),
              AI = KI.getFloat32(WI + 8, !0),
              XI = KI.getUint32(WI + 12, !0);
            null === (yI = LI.attackHit) || void 0 === yI || yI.call(LI, II, eI, AI, 0 !== (XI & JI.y.Crit), 0 !== (XI & JI.y.HitSelf))
          } else if (UI === JI.gb.PhysicsType) {
            var TI;
            if (sI !== JI.jc) throw lI(UI, mI, sI);
            null === (TI = LI.physicsType) || void 0 === TI || TI.call(LI, KI.getUint32(WI, !0), KI.getInt32(WI + 4, !0)), DI = !0
          } else if (UI === JI.gb.VehicleEffect) {
            var HI;
            const II = FI(KI, WI, sI);
            if (null === II) throw lI(UI, mI, sI);
            null === (HI = LI.vehicleEffect) || void 0 === HI || HI.call(LI, II.op, II.name, II.icon, II.level, II.durationMs), DI = !0
          } else if (UI === JI.gb.ZoomChanged) {
            var vI;
            if (sI !== JI._d) throw lI(UI, mI, sI);
            null === (vI = LI.zoomChanged) || void 0 === vI || vI.call(LI, KI.getFloat32(WI, !0), KI.getUint8(WI + 4)), DI = !0
          } else if (UI === JI.gb.ZoomDisabled) {
            var cI;
            if (0 !== sI) throw lI(UI, mI, sI);
            null === (cI = LI.zoomDisabled) || void 0 === cI || cI.call(LI), DI = !0
          } else if (UI === JI.gb.BhopDisabled) {
            var BI;
            if (0 !== sI) throw lI(UI, mI, sI);
            null === (BI = LI.bhopDisabled) || void 0 === BI || BI.call(LI), DI = !0
          } else if (UI === JI.gb.GameCamera) {
            var pI;
            null === (pI = LI.gameCamera) || void 0 === pI || pI.call(LI, new Uint8Array(KI.buffer, KI.byteOffset + WI, sI).slice()), DI = !0
          } else if (UI === hI.r.ChunkSlot || UI === hI.r.EntityInfoChanged);
          else if (UI >= zI && UI <= dI) {
            if (this.audio && !this.audio.onAudioEvent(UI, KI, WI, sI)) throw lI(UI, mI, sI)
          } else if (UI >= CI && UI <= wI) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(UI, KI, WI, sI)) throw lI(UI, mI, sI);
              DI = !0
            }
          } else if (UI >= hI.vd && UI <= hI.zd && UI !== JI.gb.EnvLighting) {
            if (!(0, hI.ze)(UI, KI, WI, sI, LI)) throw lI(UI, mI, sI);
            DI = !0
          }
          if (DI) {
            if (eI()) return !1;
            KI = this.eventView()
          }
          mI = WI + (0, JI.qe)(sI)
        }
        return !eI()
      }
      applyListener() {
        var II;
        if (!this.audio) return;
        const LI = hI.u.audioViewPtr(this.apiView, 0),
          eI = this.memory().buffer;
        let AI = this.audioView;
        (null === (II = AI) || void 0 === II ? void 0 : II.buffer) === eI && AI.byteOffset === LI || (AI = (0, BI.e)(eI, LI, hI.y.BYTES, 8, "the audio view"), this.audioView = AI), AI && this.audio.applyListener(AI)
      }
      indexOf(II) {
        return this.indexById.get("number" === typeof II ? II : +II)
      }
      isLocal(II) {
        return II !== hI.id && II === hI.u.localId(this.apiView, 0)
      }
      uC(II) {
        const LI = [0, 0, 0];
        return this.readPosition("number" === typeof II ? II : +II, LI) ? LI : null
      }
      readPosition(II, LI) {
        const eI = this.apiView;
        if (void 0 !== this.indexById.get(II) && this.isLocal(II)) {
          for (let II = 0; II < 3; II++) LI[II] = hI.u.localPos(eI, 0, II);
          return !0
        }
        return this.readDrawnPosition(II, LI)
      }
      readDrawnPosition(II, LI) {
        const eI = this.apiView,
          AI = this.indexById.get(II);
        if (void 0 === AI || AI >= this.renderCapacity) return LI[0] = LI[1] = LI[2] = NaN, !1;
        const XI = AI * pI;
        for (let aI = 0; aI < 3; aI++) LI[aI] = this.render[XI + aI] + hI.u.origin(eI, 0, aI);
        return !0
      }
      checkValid(II) {
        return void 0 !== this.indexOf(II)
      }
      isAlive(II) {
        const LI = this.indexOf(II);
        if (void 0 === LI) return null;
        if (this.ensureViews(), LI >= this.renderCapacity) return null;
        const eI = this.vis[LI];
        return 0 === eI ? null : 0 !== (eI & hI.ve.Alive)
      }
      getEntityType(II) {
        const LI = this.indexOf(II);
        return void 0 === LI ? this.isLocal("number" === typeof II ? II : +II) ? "Player" : null : sI(this.kinds[LI])
      }
      spawned(II, LI, eI) {
        if (LI >= 1048576) throw new BI.c(`entity ${II} spawned at index ${LI}`);
        this.ensureIndex(LI), this.serverIds[LI] === II && null !== this.idStr[LI] || (this.idStr[LI] = String(II)), this.serverIds[LI] = II, this.kinds[LI] = eI, this.indexById.set(II, LI)
      }
      despawned(II, LI) {
        let eI = !1;
        return this.indexById.get(II) === LI && (this.indexById.delete(II), eI = !0), LI < this.serverIds.length && this.serverIds[LI] === II && (this.serverIds[LI] = hI.id, this.kinds[LI] = 0, this.idStr[LI] = null), eI
      }
      ensureIndex(II) {
        const LI = this.serverIds.length;
        if (II < LI) return;
        let eI = 2 * LI;
        for (; eI <= II;) eI *= 2;
        const AI = new Int32Array(eI).fill(hI.id);
        AI.set(this.serverIds), this.serverIds = AI;
        const XI = new Uint16Array(eI);
        XI.set(this.kinds), this.kinds = XI;
        for (let aI = LI; aI < eI; aI++) this.idStr.push(null)
      }
      eventView() {
        const II = this.memory().buffer;
        return II !== this.eventsBuffer && (this.eventsBuffer = II, this.events = new DataView(II, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const II = this.memory().buffer;
        this.buffer = II, this.viewPtr < 0 && (this.viewPtr = this.core.Xk()), this.view = new DataView(II, this.viewPtr, hI.u.BYTES), this.rereadDirectory()
      }
    }

    function UI(II) {
      return II >>> hI.c === hI.s.Item
    }

    function sI(II) {
      var LI, eI;
      const AI = II & hI.g;
      switch (II >>> hI.c) {
        case hI.s.Lifeform:
          return null !== (LI = TI.i[AI]) && void 0 !== LI ? LI : null;
        case hI.s.Throwable:
          return null !== (eI = cI[AI]) && void 0 !== eI ? eI : null;
        case hI.s.Mesh:
          return "Mesh";
        case hI.s.Audio:
          return "AudioEntity";
        case hI.s.Item:
          return "Item";
        default:
          return null
      }
    }
    const WI = new TextDecoder;

    function FI(II, LI, eI) {
      if (eI < JI.Bd.HEAD_BYTES) return null;
      const AI = II.getUint32(LI, !0),
        XI = II.getUint32(LI + 20, !0),
        aI = II.getUint32(LI + 24, !0),
        KI = JI.Bd.HEAD_BYTES + (0, JI.qe)(XI);
      if (AI !== JI.Bd.UPDATE && AI !== JI.Bd.REMOVE || XI > eI || KI + aI > eI) return null;
      const SI = (eI, AI) => WI.decode(new Uint8Array(II.buffer, II.byteOffset + LI + eI, AI)),
        fI = II.getFloat64(LI + 12, !0);
      return {
        op: AI,
        level: II.getFloat64(LI + 4, !0),
        durationMs: Number.isNaN(fI) ? null : fI,
        name: SI(JI.Bd.HEAD_BYTES, XI),
        icon: SI(KI, aI)
      }
    }

    function lI(II, LI, eI) {
      return new BI.c(`event ${II} at ${LI} of ${eI} bytes`)
    }
    var nI = eI(42634),
      DI = eI(424);
    var OI = eI(38916),
      MI = eI(42505),
      NI = eI(2548),
      ZI = eI(12602),
      jI = eI(44273),
      QI = eI(2487),
      iI = eI(42406);
    const VI = ["linear", "easeIn", "easeOut", "easeInOut"],
      EI = ["feet", "eye"],
      xI = ["movement", "camera", "cursor"],
      YI = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud", "switchSeq"];

    function rI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (II === LI || Number.isNaN(II) && Number.isNaN(LI)) return !0;
      if ("object" !== typeof II || "object" !== typeof LI || null === II || null === LI || Array.isArray(II) !== Array.isArray(LI)) return !1;
      const AI = II,
        XI = LI;
      for (const aI of new Set([...Object.keys(AI), ...Object.keys(XI)]))
        if (!eI.includes(aI) && !rI(AI[aI], XI[aI])) return !1;
      return !0
    }
    const RI = 1e4,
      qI = 10,
      tI = 120,
      gI = 128,
      PI = 5e3,
      bI = 1e4,
      kI = 5e3,
      oI = 200,
      IL = 333,
      LL = 180,
      eL = 64,
      AL = 6e5,
      XL = 64,
      aL = 128,
      KL = 360,
      SL = 90,
      fL = 1e6,
      GL = 1e-6,
      uL = -1,
      yL = 2,
      TL = "#000000";
    var HL = eI(42683);

    function vL(II, LI, eI, AI) {
      if (!(AI > 0)) return LI;
      const XI = LI > II ? Math.min(LI, II + eI / AI) : Math.max(LI, II - eI / AI);
      return Math.abs(LI - XI) < 1e-9 ? LI : XI
    }
    class cL {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.hN = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: TL,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(II) {
        !this.isGoingOut() && this.sinceTurnMs < IL ? this.waiting = {
          turn: "out",
          transition: II
        } : (this.waiting = null, this.startOut(II))
      }
      fadeIn(II) {
        this.isGoingOut() ? this.sinceTurnMs < IL ? this.waiting = {
          turn: "in",
          minMs: II
        } : (this.waiting = null, this.startIn(II)) : this.waiting = null
      }
      advance(II) {
        const LI = this.waiting;
        if (null === LI) return this.step(II);
        const eI = IL - this.sinceTurnMs;
        if (eI > II) return this.step(II);
        const AI = this.step(eI);
        return this.waiting = null, "out" === LI.turn ? this.startOut(LI.transition) : this.startIn(LI.minMs), this.step(II - eI) || AI
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(II) {
        ("in" === this.phase || null === this.phase && this.clearMs < IL) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = II.colour), this.outMs = II.outMs, this.holdMs = II.holdMs, this.inMs = II.inMs
      }
      startIn(II) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(II, this.inMs)
      }
      step(II) {
        const LI = this.screen;
        this.sinceTurnMs += II, null === this.phase && (this.clearMs += II);
        let eI = !1,
          AI = II;
        if ("out" === this.phase) {
          const XI = (1 - LI.alpha) * this.outMs;
          if (LI.alpha = vL(LI.alpha, 1, II, this.outMs), LI.alpha < 1) return !1;
          this.phase = "hold", this.hN = 0, AI = Math.max(0, II - XI), eI = !0
        }
        let XI = II;
        if ("hold" === this.phase) {
          this.hN += AI;
          const II = Math.min(this.hN - this.holdMs, this.sinceTurnMs - IL);
          if (II < 0 || eI) return eI;
          this.phase = "in", this.sinceTurnMs = II, XI = II
        }
        return "in" === this.phase && (LI.alpha = vL(LI.alpha, 0, XI, this.inMs), LI.alpha <= 0 && (this.phase = null, this.clearMs = 0)), eI
      }
    }
    const JL = {
      yN: 0,
      JN: 0
    };

    function BL(II, LI) {
      return LI[0] = II[0], LI[1] = II[1], LI[2] = II[2], LI
    }

    function hL(II, LI) {
      return BL(II.position, LI.position), LI.heading = II.heading, LI.pitch = II.pitch, LI.fov = II.fov, LI
    }

    function pL(II, LI) {
      return Array.isArray(II) && II.length === LI && II.every(Number.isFinite)
    }

    function zL(II) {
      return pL(II.position, 3) && Number.isFinite(II.heading) && Number.isFinite(II.pitch) && Number.isFinite(II.fov)
    }
    const dL = VI,
      CL = xI,
      wL = EI;

    function mL(II, LI, eI, AI) {
      return Number.isFinite(II) ? Math.min(eI, Math.max(LI, II)) : AI
    }

    function UL(II, LI, eI) {
      return void 0 !== II && Number.isFinite(II) ? Math.min(eI, Math.max(LI, II)) : void 0
    }

    function sL(II) {
      const LI = fL;
      return [Math.min(LI, Math.max(-LI, II[0])), Math.min(LI, Math.max(-LI, II[1])), Math.min(LI, Math.max(-LI, II[2]))]
    }

    function WL(II) {
      return "string" === typeof II ? II : pL(II, 3) ? sL(II) : void 0
    }
    const FL = new RegExp("^-[1-9][0-9]*$");

    function lL(II) {
      return "string" === typeof II && FL.test(II)
    }

    function nL(II) {
      const LI = [];
      if (!Array.isArray(II)) return LI;
      for (const eI of II.slice(0, XL)) {
        const II = WL(eI);
        void 0 === II || "string" === typeof II && !lL(II) || LI.push(II)
      }
      return LI
    }

    function DL(II) {
      if (!pL(II, 3)) return;
      const LI = Math.max(Math.abs(II[0]), Math.abs(II[1]), Math.abs(II[2])),
        eI = Math.hypot(II[0] / LI, II[1] / LI, II[2] / LI);
      return 0 === LI || LI * eI < GL ? void 0 : [II[0] / LI / eI, II[1] / LI / eI, II[2] / LI / eI]
    }

    function OL(II) {
      if (void 0 !== II) return "string" === typeof II ? dL.includes(II) ? II : void 0 : pL(II, 4) ? [mL(II[0], 0, 1, 0), mL(II[1], uL, yL, 0), mL(II[2], 0, 1, 1), mL(II[3], uL, yL, 1)] : "linear"
    }

    function ML(II) {
      if (II) return {
        maxYaw: mL(II.maxYaw, 0, LL, 0),
        maxPitch: mL(II.maxPitch, 0, LL, 0),
        returnMs: UL(II.returnMs, 0, bI)
      }
    }
    const NL = new RegExp("^#[0-9a-fA-F]{6}$");

    function ZL(II) {
      var LI;
      if ("object" !== typeof II || null === II) return;
      const eI = kI,
        AI = oI;
      return {
        colour: "string" === typeof II.colour && NL.test(II.colour) ? II.colour : TL,
        outMs: mL(II.outMs, AI, eI, AI),
        holdMs: mL(null !== (LI = II.holdMs) && void 0 !== LI ? LI : 0, 0, eI, 0),
        inMs: mL(II.inMs, AI, eI, AI)
      }
    }

    function jL(II) {
      return !0 === II || void 0
    }

    function QL(II) {
      if ("object" !== typeof II || null === II) return !1;
      const LI = II.lookAt;
      return Number.isFinite(II.timeMs) && pL(II.position, 3) && (void 0 === LI || "string" === typeof LI || pL(LI, 3))
    }

    function iL(II) {
      return {
        ...II,
        timeMs: mL(II.timeMs, 0, AL, 0),
        position: sL(II.position),
        lookAt: WL(II.lookAt),
        lookDirection: DL(II.lookDirection),
        fov: UL(II.fov, qI, tI),
        easing: OL(II.easing)
      }
    }

    function VL(II) {
      const LI = [];
      if (!Array.isArray(II)) return LI;
      for (const eI of II.slice(0, eL)) {
        if (!QL(eI)) continue;
        const II = iL(eI);
        (0 === LI.length || II.timeMs > LI[LI.length - 1].timeMs) && LI.push(II)
      }
      return LI
    }
    var EL = eI(42692),
      xL = eI(42219);

    function YL(II, LI) {
      for (let eI = 0; eI < LI.length; eI++) LI[eI] = II[eI]
    }

    function rL(II, LI) {
      var eI;
      return null !== (eI = II.fov) && void 0 !== eI ? eI : LI.getDefaultFov()
    }

    function RL(II, LI, eI, AI, XI) {
      const aI = 2 / AI,
        KI = Math.exp(-aI * XI);
      for (let SI = 0; SI < II.length; SI++) {
        const AI = II[SI] - eI[SI],
          fI = (LI[SI] + aI * AI) * XI;
        II[SI] = eI[SI] + (AI + fI) * KI, LI[SI] = (LI[SI] - aI * fI) * KI
      }
    }
    class qL {
      constructor(II, LI, eI, AI) {
        var XI, aI, KI, SI, fI;
        this.settings = II, this.IT = LI, this.targets = eI, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.mF = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, iI.v)((0, QI.f)(null !== (XI = II.viewHeading) && void 0 !== XI ? XI : 0)),
          pitch: (0, iI.l)((0, QI.f)(null !== (aI = II.viewElevation) && void 0 !== aI ? aI : 45))
        }, this.closestDistance = null !== (KI = II.closestDistance) && void 0 !== KI ? KI : Math.min(6, null !== (SI = II.furthestDistance) && void 0 !== SI ? SI : 1 / 0), this.furthestDistance = null !== (fI = II.furthestDistance) && void 0 !== fI ? fI : Math.max(64, this.closestDistance);
        const GI = (0, iI.i)(this.base.heading, this.base.pitch, this.forward),
          uI = AI.position,
          yI = this.closestDistance;
        this.goal = [uI[0] + GI[0] * yI, uI[1] + GI[1] * yI, uI[2] + GI[2] * yI, yI, this.base.heading, this.base.pitch]
      }
      update(II, LI, eI) {
        var AI, XI;
        this.placeGoal(null !== (AI = this.settings.fov) && void 0 !== AI ? AI : this.IT.getBaseFov()), this.goal[4] = (0, iI.y)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const aI = null !== (XI = this.settings.smoothMs) && void 0 !== XI ? XI : 400;
        !this.started || aI < 1 ? (YL(this.goal, this.smoothed), this.mF.fill(0), this.started = !0) : RL(this.smoothed, this.mF, this.goal, aI, II), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, iI.l)(this.smoothed[5]), LI.apply(this.angles, eI);
        const KI = (0, iI.i)(eI.heading, eI.pitch, this.forward);
        for (let SI = 0; SI < 3; SI++) eI.position[SI] = this.smoothed[SI] - KI[SI] * this.smoothed[3];
        eI.fov = rL(this.settings, this.IT)
      }
      continueFrom(II) {
        II instanceof qL && (YL(II.goal, this.goal), YL(II.smoothed, this.smoothed), YL(II.mF, this.mF), this.framedTargets = II.framedTargets, this.started = II.started)
      }
      reset() {
        this.mF.fill(0), this.started = !1
      }
      placeGoal(II) {
        var LI;
        let eI = 0;
        for (const GI of this.settings.targets) {
          const II = this.targets.currentAimPoint(GI);
          II && BL(II, this.pointAt(eI++))
        }
        if (eI > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const II = this.targets.aimPoint(this.IT.localPlayerId);
          II && BL(II, this.pointAt(eI++))
        }
        const AI = this.goal;
        if (0 === eI) return void(AI[3] = this.withinDistances(AI[3]));
        for (let GI = 0; GI < 3; GI++) {
          let II = 1 / 0,
            LI = -1 / 0;
          for (let AI = 0; AI < eI; AI++) II = Math.min(II, this.points[AI][GI]), LI = Math.max(LI, this.points[AI][GI]);
          AI[GI] = (II + LI) / 2
        }
        let XI = 0;
        for (let GI = 0; GI < eI; GI++) {
          const II = this.points[GI];
          XI = Math.max(XI, Math.hypot(II[0] - AI[0], II[1] - AI[1], II[2] - AI[2]))
        }
        const aI = Math.tan((0, QI.f)(II) / 2),
          KI = Math.atan(aI * (!0 === this.settings.letterbox ? xL.g : 1)),
          SI = Math.atan(aI * this.IT.getAspectRatio()),
          fI = (XI + (null !== (LI = this.settings.padding) && void 0 !== LI ? LI : 2)) / Math.sin(Math.min(KI, SI));
        AI[3] = this.withinDistances(fI)
      }
      withinDistances(II) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, II))
      }
      pointAt(II) {
        return II === this.points.length && this.points.push([0, 0, 0]), this.points[II]
      }
    }
    class tL {
      constructor(II) {
        this.limits = II, this.yawOffset = 0, this.pitchOffset = 0, this.sZ = 0, this.pointedAt = null
      }
      continueFrom(II) {
        this.limits && (this.yawOffset = II.yawOffset, this.pitchOffset = II.pitchOffset, this.sZ = II.sZ)
      }
      update(II, LI) {
        const eI = this.limits;
        if (!eI) return;
        const AI = Number.isFinite(LI.yN) ? LI.yN : 0,
          XI = Number.isFinite(LI.JN) ? LI.JN : 0;
        if (LI.pointedAt) this.sZ = 0, this.pointedAt = {
          heading: LI.pointedAt.heading,
          pitch: LI.pointedAt.pitch
        };
        else if (0 !== AI || 0 !== XI) this.sZ = 0, this.yawOffset += AI, this.pitchOffset += XI;
        else {
          const LI = Math.max(0, this.sZ + II - 200) - Math.max(0, this.sZ - 200);
          if (this.sZ += II, void 0 !== eI.returnMs && LI > 0) {
            const II = eI.returnMs > 0 ? Math.exp(-3 * LI / eI.returnMs) : 0;
            this.yawOffset *= II, this.pitchOffset *= II
          }
        }
        this.clampOffsets(eI)
      }
      clampOffsets(II) {
        if (II.maxYaw >= 180) this.yawOffset = (0, iI.x)(0, this.yawOffset);
        else {
          const LI = (0, QI.f)(II.maxYaw);
          this.yawOffset = Math.max(-LI, Math.min(LI, this.yawOffset))
        }
        const LI = (0, QI.f)(II.maxPitch);
        this.pitchOffset = Math.max(-LI, Math.min(LI, this.pitchOffset))
      }
      apply(II, LI) {
        this.pointedAt && this.limits && (this.yawOffset = (0, iI.x)(II.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - II.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const eI = (0, iI.l)(II.pitch + this.pitchOffset);
        this.pitchOffset = eI - II.pitch, LI.heading = (0, iI.v)(II.heading + this.yawOffset), LI.pitch = eI
      }
      unapply(II, LI) {
        LI.heading = (0, iI.v)(II.heading - this.yawOffset), LI.pitch = (0, iI.l)(II.pitch - this.pitchOffset)
      }
    }
    const gL = 1e-6;

    function PL(II) {
      return Math.sqrt(II[0] * II[0] + II[1] * II[1] + II[2] * II[2])
    }

    function bL(II, LI, eI, AI, XI) {
      const aI = XI * XI,
        KI = aI * XI;
      return (2 * KI - 3 * aI + 1) * II + (KI - 2 * aI + XI) * LI + (-2 * KI + 3 * aI) * eI + (KI - aI) * AI
    }

    function kL(II, LI, eI, AI, XI) {
      const aI = XI * XI;
      return (6 * aI - 6 * XI) * II + (3 * aI - 4 * XI + 1) * LI + (-6 * aI + 6 * XI) * eI + (3 * aI - 2 * XI) * AI
    }

    function oL(II, LI) {
      const eI = LI[0] - II[0],
        AI = LI[1] - II[1],
        XI = LI[2] - II[2];
      return Math.sqrt(eI * eI + AI * AI + XI * XI)
    }

    function Ie(II, LI, eI, AI, XI, aI) {
      for (let KI = 0; KI < 3; KI++) aI[KI] = XI ? II[KI] * AI : eI[KI] - LI[KI];
      return XI && function(II, LI) {
        const eI = PL(II);
        if (eI > LI) {
          const AI = LI / eI;
          II[0] *= AI, II[1] *= AI, II[2] *= AI
        }
      }(aI, 3 * oL(LI, eI)), aI
    }

    function Le(II, LI, eI, AI) {
      for (let XI = 0; XI < 3; XI++) AI[XI] = 6 * (LI[XI] - II[XI]) - 2 * eI[XI];
      if (PL(AI) < gL)
        for (let XI = 0; XI < 3; XI++) AI[XI] = LI[XI] - II[XI];
      return AI
    }

    function ee(II, LI) {
      return [2 * LI[0] - II[0], 2 * LI[1] - II[1], 2 * LI[2] - II[2]]
    }

    function Ae(II, LI, eI, AI, XI, aI, KI) {
      if (!aI && !KI) return 0;
      const SI = aI ? II : 2 * LI - eI,
        fI = KI ? eI : 2 * LI - II,
        GI = aI ? AI : XI,
        uI = KI ? XI : AI,
        yI = (LI - SI) / GI,
        TI = (fI - LI) / uI;
      if (yI * TI <= 0) return 0;
      const HI = (fI - SI) / (GI + uI),
        vI = 3 * Math.min(Math.abs(yI), Math.abs(TI));
      return Math.max(-vI, Math.min(vI, HI))
    }

    function Xe(II, LI, eI, AI, XI, aI, KI) {
      const {
        u: SI,
        segmentMs: fI
      } = II;
      if (!II.curved) return eI + (AI - eI) * SI;
      return bL(eI, Ae(LI, eI, AI, II.beforeMs, fI, aI, !0) * fI, AI, Ae(eI, AI, XI, fI, II.afterMs, !0, KI) * fI, SI)
    }

    function ae(II) {
      return Math.abs(II.pitch) >= iI.c
    }
    class Ke {
      constructor(II, LI, eI, AI, XI) {
        this.nodes = II, this.prevNodes = eI, this.nextNodes = AI, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
          heading: 0,
          pitch: 0
        }, this.fromAngles = {
          heading: 0,
          pitch: 0
        }, this.toAngles = {
          heading: 0,
          pitch: 0
        }, this.afterAngles = {
          heading: 0,
          pitch: 0
        }, this.borrowedAngles = {
          heading: 0,
          pitch: 0
        }, this.tangents = II.map(((II, eI) => this.nodeTangent(LI, XI, eI)))
      }
      sample(II, LI, eI) {
        const {
          index: AI,
          toIndex: XI,
          segmentMs: aI,
          curved: KI
        } = II, SI = this.fromAngles, fI = this.toAngles, GI = this.nodeAngles(AI, eI.position, LI, SI), uI = this.nodeAngles(XI, eI.position, LI, fI);
        if (aI > 0 && "aim" !== GI && "aim" !== uI && this.liveTangent(II, SI)) return eI.heading = (0, iI.v)(SI.heading), void(eI.pitch = SI.pitch);
        if ("none" === GI && "none" === uI) return;
        !KI && aI > 0 && ("tangent" === GI && this.liveTangent(II, SI), "tangent" === uI && this.liveTangent(II, fI)), "none" === GI ? (0, iI.o)(fI, SI) : "none" === uI && (0, iI.o)(SI, fI);
        const yI = KI && II.beforeIndex >= 0 && "none" !== this.nodeAngles(II.beforeIndex, eI.position, LI, this.beforeAngles),
          TI = KI && II.afterIndex >= 0 && "none" !== this.nodeAngles(II.afterIndex, eI.position, LI, this.afterAngles),
          HI = (0, iI.y)(SI.heading, fI.heading),
          vI = Xe(II, yI ? (0, iI.y)(SI.heading, this.beforeAngles.heading) : 0, SI.heading, HI, TI ? (0, iI.y)(HI, this.afterAngles.heading) : 0, yI, TI);
        eI.heading = (0, iI.v)(vI), eI.pitch = (0, iI.l)(Xe(II, this.beforeAngles.pitch, SI.pitch, fI.pitch, this.afterAngles.pitch, yI, TI))
      }
      nodeAngles(II, LI, eI, AI) {
        const XI = this.rawNodeAngles(II, LI, eI, AI);
        return "none" !== XI && ae(AI) && !this.borrowHeading(this.prevNodes[II], LI, eI, AI) && this.borrowHeading(this.nextNodes[II], LI, eI, AI), XI
      }
      borrowHeading(II, LI, eI, AI) {
        const XI = this.borrowedAngles;
        return !(II < 0 || "none" === this.rawNodeAngles(II, LI, eI, XI) || ae(XI)) && (AI.heading = XI.heading, !0)
      }
      rawNodeAngles(II, LI, eI, AI) {
        const XI = this.nodes[II].keyframe;
        if (XI.lookDirection) return (0, iI.r)(XI.lookDirection, AI), "aim";
        if (void 0 !== XI.lookAt) {
          const II = eI(XI.lookAt);
          if (II) return (0, iI.t)(LI, II, AI), "aim"
        }
        const aI = this.tangents[II];
        return aI ? ((0, iI.o)(aI, AI), "tangent") : "none"
      }
      liveTangent(II, LI) {
        const eI = this.nodes[II.index].position,
          AI = this.nodes[II.toIndex].position,
          XI = this.derivative;
        for (let aI = 0; aI < 3; aI++) XI[aI] = kL(eI[aI], II.fromTangent[aI], AI[aI], II.toTangent[aI], II.u);
        return PL(XI) > 1e-9 ? ((0, iI.r)(XI, LI), !0) : !(oL(eI, AI) < gL) && ((0, iI.r)(Le(eI, AI, II.u < .5 ? II.toTangent : II.fromTangent, XI), LI), !0)
      }
      nodeTangent(II, LI, eI) {
        var AI;
        const XI = II[eI];
        if (PL(XI) > 1e-9) return (0, iI.r)(XI, {
          heading: 0,
          pitch: 0
        });
        const aI = null !== (AI = this.restDirectionTo(eI, eI + 1, II, LI)) && void 0 !== AI ? AI : this.restDirectionTo(eI, eI - 1, II, LI);
        return aI ? (0, iI.r)(aI, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(II, LI, eI, AI) {
        const XI = this.nodes[II],
          aI = this.nodes[LI];
        if (!aI || oL(XI.position, aI.position) < gL) return null;
        const [KI, SI] = LI > II ? [XI, aI] : [aI, XI], fI = Ie(eI[LI], KI.position, SI.position, SI.timeMs - KI.timeMs, AI, [0, 0, 0]);
        return Le(KI.position, SI.position, fI, [0, 0, 0])
      }
    }

    function Se(II, LI) {
      const eI = II.lookDirection || LI.lookDirection ? function(II, LI) {
        if (!II || !LI) return II === LI;
        const eI = PL(II),
          AI = PL(LI);
        return Math.hypot(II[0] / eI - LI[0] / AI, II[1] / eI - LI[1] / AI, II[2] / eI - LI[2] / AI) < gL
      }(II.lookDirection, LI.lookDirection) : (AI = II.lookAt, XI = LI.lookAt, "object" !== typeof AI || "object" !== typeof XI ? AI === XI : oL(AI, XI) < gL);
      var AI, XI;
      return oL(II.position, LI.position) < gL && II.fov === LI.fov && eI
    }
    class fe {
      constructor(II, LI, eI) {
        if (this.smooth = LI, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
            index: 0,
            toIndex: 0,
            u: 0,
            segmentMs: 0,
            curved: !1,
            beforeIndex: -1,
            afterIndex: -1,
            beforeMs: 0,
            afterMs: 0,
            fromTangent: [0, 0, 0],
            toTangent: [0, 0, 0]
          }, 0 === II.length) throw new Error("A camera path needs at least one keyframe");
        for (let KI = 1; KI < II.length; KI++)
          if (!(II[KI].timeMs > II[KI - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = II.map((II => {
          var LI;
          return {
            timeMs: II.timeMs,
            position: [...II.position],
            keyframe: II,
            easing: (0, HL.l)(null !== (LI = II.easing) && void 0 !== LI ? LI : "linear")
          }
        }));
        const AI = this.nodes[0],
          XI = this.nodes[this.nodes.length - 1],
          aI = eI && this.nodes.length > 1;
        aI && !Se(AI.keyframe, XI.keyframe) && this.nodes.push({
          ...AI,
          timeMs: XI.timeMs + (XI.timeMs - AI.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = aI ? this.nodes[this.nodes.length - 1].timeMs - AI.timeMs : 0, this.prevNodes = this.nodes.map(((II, LI) => this.neighbour(LI, -1))), this.nextNodes = this.nodes.map(((II, LI) => this.neighbour(LI, 1))), this.prevGaps = this.prevNodes.map(((II, LI) => II >= 0 ? this.gapMs(LI, -1) : 0)), this.nextGaps = this.nextNodes.map(((II, LI) => II >= 0 ? this.gapMs(LI, 1) : 0)), this.velocities = this.nodes.map(((II, LI) => {
          const eI = this.prevNodes[LI],
            AI = this.nextNodes[LI];
          return function(II, LI, eI, AI, XI, aI) {
            if (aI[0] = 0, aI[1] = 0, aI[2] = 0, !II && !eI) return aI;
            const KI = null !== II && void 0 !== II ? II : ee(null !== eI && void 0 !== eI ? eI : LI, LI),
              SI = null !== eI && void 0 !== eI ? eI : ee(null !== II && void 0 !== II ? II : LI, LI),
              fI = II ? AI : XI,
              GI = eI ? XI : AI,
              uI = oL(KI, LI),
              yI = oL(LI, SI);
            if (uI < gL || yI < gL) return aI;
            const TI = Math.sqrt(uI),
              HI = Math.sqrt(yI),
              vI = (TI + HI) / (fI + GI);
            for (let cI = 0; cI < 3; cI++) {
              const II = (LI[cI] - KI[cI]) / TI - (SI[cI] - KI[cI]) / (TI + HI) + (SI[cI] - LI[cI]) / HI;
              aI[cI] = II * vI
            }
            return aI
          }(eI >= 0 ? this.nodes[eI].position : null, II.position, AI >= 0 ? this.nodes[AI].position : null, this.prevGaps[LI], this.nextGaps[LI], [0, 0, 0])
        })), this.aim = new Ke(this.nodes, this.velocities, this.prevNodes, this.nextNodes, LI)
      }
      sample(II, LI, eI, AI) {
        const XI = this.findSegment(this.pathTime(II));
        this.samplePosition(XI, AI.position), this.aim.sample(XI, LI, AI);
        const {
          beforeIndex: aI,
          afterIndex: KI
        } = XI;
        AI.fov = Xe(XI, aI >= 0 ? this.fovAt(aI, eI) : 0, this.fovAt(XI.index, eI), this.fovAt(XI.toIndex, eI), KI >= 0 ? this.fovAt(KI, eI) : 0, aI >= 0, KI >= 0)
      }
      pathTime(II) {
        const LI = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || II <= LI) return II;
        const eI = II - LI;
        return LI + eI - this.loopMs * Math.floor(eI / this.loopMs)
      }
      findSegment(II) {
        const LI = this.nodes,
          eI = this.segment;
        let AI = eI.index;
        for (II < LI[AI].timeMs && (AI = 0); AI < LI.length - 2 && LI[AI + 1].timeMs <= II;) AI++;
        const XI = Math.min(AI + 1, LI.length - 1),
          aI = LI[XI].timeMs - LI[AI].timeMs;
        return eI.index = AI, eI.toIndex = XI, eI.segmentMs = aI, eI.u = aI > 0 ? (0, HL.j)((II - LI[AI].timeMs) / aI, LI[AI].easing) : 1, eI.curved = this.smooth && aI > 0, eI.beforeIndex = this.prevNodes[AI], eI.afterIndex = this.nextNodes[XI], eI.beforeMs = this.prevGaps[AI], eI.afterMs = this.nextGaps[XI], eI
      }
      samplePosition(II, LI) {
        const {
          fromTangent: eI,
          toTangent: AI,
          curved: XI
        } = II, aI = this.nodes[II.index].position, KI = this.nodes[II.toIndex].position;
        Ie(this.velocities[II.index], aI, KI, II.segmentMs, XI, eI), Ie(this.velocities[II.toIndex], aI, KI, II.segmentMs, XI, AI);
        const SI = II.u;
        for (let fI = 0; fI < 3; fI++) LI[fI] = XI ? bL(aI[fI], eI[fI], KI[fI], AI[fI], SI) : aI[fI] + (KI[fI] - aI[fI]) * SI
      }
      fovAt(II, LI) {
        var eI;
        return null !== (eI = this.nodes[II].keyframe.fov) && void 0 !== eI ? eI : LI
      }
      neighbour(II, LI) {
        const eI = this.nodes.length - 1,
          AI = II + LI;
        return AI >= 0 && AI <= eI ? AI : this.loopMs <= 0 || eI < 2 ? -1 : AI < 0 ? eI - 1 : 1
      }
      gapMs(II, LI) {
        const eI = this.nodes.length - 1;
        if (1 === LI) {
          const LI = II === eI ? 0 : II;
          return this.nodes[LI + 1].timeMs - this.nodes[LI].timeMs
        }
        const AI = 0 === II ? eI : II;
        return this.nodes[AI].timeMs - this.nodes[AI - 1].timeMs
      }
    }

    function Ge(II, LI, eI) {
      return null !== eI && Number.isFinite(eI) ? (II.set(LI, eI), eI) : II.get(LI)
    }
    class ue {
      constructor(II) {
        this.IT = II, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = LI => II.getEntityPosition(LI), this.readAimPoint = LI => II.getEntityAimPoint(LI)
      }
      aimPoint(II) {
        return "string" !== typeof II ? pL(II, 3) ? II : null : this.resolve(II, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(II) {
        const LI = "string" === typeof II ? this.IT.getEntityAimPoint(II) : II;
        return LI && pL(LI, 3) ? LI : null
      }
      feetPosition(II) {
        return this.resolve(II, this.readFeet, this.lastFeet)
      }
      heading(II) {
        const LI = Ge(this.lastHeadings, II, this.IT.getEntityHeading(II));
        return void 0 !== LI ? LI : II === this.IT.localPlayerId ? 0 : this.heading(this.IT.localPlayerId)
      }
      pitch(II) {
        var LI;
        return null !== (LI = Ge(this.lastPitches, II, this.IT.getEntityPitch(II))) && void 0 !== LI ? LI : 0
      }
      lookHeading(II) {
        var LI;
        return null !== (LI = Ge(this.lastLookHeadings, II, this.IT.getEntityLookHeading(II))) && void 0 !== LI ? LI : this.heading(II)
      }
      resolve(II, LI, eI) {
        const AI = LI(II);
        let XI = eI.get(II);
        return AI && pL(AI, 3) ? (XI || (XI = [0, 0, 0], eI.set(II, XI)), XI[0] = AI[0], XI[1] = AI[1], XI[2] = AI[2], XI) : XI || (II === this.IT.localPlayerId ? null : this.resolve(this.IT.localPlayerId, LI, eI))
      }
    }
    const ye = 20 * Math.PI / 180,
      Te = Math.cos(ye);
    class He {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(II, LI, eI, AI) {
        this.advance(AI);
        const XI = this.slice;
        II < LI && (II < this.nearest[XI] || !this.holdsAlong(XI, eI)) && (this.nearest[XI] = II, this.nearestDir.set(eI, 3 * XI));
        let aI = Math.min(II, LI);
        for (let fI = 0; fI < 8; fI++) this.nearest[fI] < aI && this.holdsAlong(fI, eI) && (aI = this.nearest[fI]);
        const KI = this.distance,
          SI = KI < 0 || aI <= KI ? aI : aI + (KI - aI) * Math.exp(-AI / 150);
        return LI - SI < .001 ? (this.reset(), LI) : (this.distance = SI, SI)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      LLI(II) {
        this.distance = II.distance, this.nearest.set(II.nearest), this.nearestDir.set(II.nearestDir), this.slice = II.slice, this.sliceLeftMs = II.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(II, LI) {
        const eI = 3 * II;
        return LI[0] * this.nearestDir[eI] + LI[1] * this.nearestDir[eI + 1] + LI[2] * this.nearestDir[eI + 2] >= Te
      }
      advance(II) {
        if (II >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= II; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function ve(II) {
      return {
        heading: II.heading,
        pitch: II.pitch
      }
    }

    function ce(II, LI) {
      Number.isFinite(II.heading) && Number.isFinite(II.pitch) || (0, iI.o)(LI, II)
    }

    function Je(II, LI, eI, AI, XI) {
      if (LI) return void(0, iI.r)(LI, XI);
      const aI = AI.aimPoint(eI);
      aI && (0, iI.t)(II, aI, XI)
    }
    class Be {
      constructor(II, LI, eI, AI) {
        this.settings = II, this.IT = LI, this.targets = eI, this.base = void 0, this.base = ve(AI)
      }
      update(II, LI, eI) {
        var AI;
        const XI = this.settings;
        BL(XI.position, eI.position), Je(XI.position, XI.lookDirection, null !== (AI = XI.lookAt) && void 0 !== AI ? AI : this.IT.localPlayerId, this.targets, this.base), LI.apply(this.base, eI), eI.fov = rL(XI, this.IT)
      }
      continueFrom(II) {
        II instanceof Be && (0, iI.o)(II.base, this.base)
      }
      reset(II) {
        ce(this.base, II)
      }
    }
    class he {
      constructor(II, LI, eI, AI) {
        this.settings = II, this.IT = LI, this.targets = eI, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.mF = [0, 0, 0], this.started = !1, this.pull = new He, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new EL.b, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = ve(AI), this.goal = [...AI.position]
      }
      update(II, LI, eI, AI) {
        var XI, aI;
        const KI = this.settings,
          SI = null !== (XI = KI.target) && void 0 !== XI ? XI : this.IT.localPlayerId,
          fI = this.targets.feetPosition(SI),
          GI = "eye" === KI.anchor,
          uI = GI && !KI.lookDirection && void 0 === KI.lookAt;
        this.drag.update(AI);
        let yI = !1;
        var TI, HI;
        fI && (yI = this.foundFeet && oL(this.lastFeet, fI) > 32 + .1 * II, BL(fI, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (TI = GI ? this.targets.aimPoint(SI) : null) && void 0 !== TI ? TI : fI, SI), uI || this.drag.orbit(this.goal, null !== (HI = this.targets.aimPoint(SI)) && void 0 !== HI ? HI : fI));
        const vI = null !== (aI = KI.smoothMs) && void 0 !== aI ? aI : 0;
        !this.started || vI < 1 || yI ? (BL(this.goal, this.smoothed), this.mF.fill(0), this.started = !0) : RL(this.smoothed, this.mF, this.goal, vI, II), yI && this.pull.reset(), BL(this.smoothed, eI.position);
        const cI = !0 === KI.avoidTerrain ? this.pullIn(SI, II, eI) : 1;
        let JI = this.goal;
        if ("target" === KI.offsetSpace) JI = eI.position;
        else if (cI < 1) {
          JI = this.aimOrigin;
          for (let II = 0; II < 3; II++) JI[II] = eI.position[II] + (this.goal[II] - this.smoothed[II]) * cI
        }
        if (uI) {
          const LI = this.targets.lookHeading(SI),
            eI = this.targets.pitch(SI),
            AI = 1 - Math.exp(-II / 50),
            XI = (0, iI.v)(this.eyeHeading + (0, iI.x)(this.eyeHeading, LI) * AI),
            aI = this.eyePitch + (eI - this.eyePitch) * AI,
            KI = SI !== this.IT.localPlayerId && Number.isFinite(XI) && Number.isFinite(aI) && !yI;
          this.eyeHeading = KI ? XI : (0, iI.v)(LI), this.eyePitch = KI ? aI : eI, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var BI;
          this.eyeHeading = NaN, this.eyePitch = NaN, Je(JI, KI.lookDirection, null !== (BI = KI.lookAt) && void 0 !== BI ? BI : SI, this.targets, this.base)
        }
        LI.apply(uI && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, eI), eI.fov = rL(KI, this.IT)
      }
      continueFrom(II) {
        II instanceof he && rI(II.settings.target, this.settings.target) && ((0, iI.o)(II.base, this.base), BL(II.goal, this.goal), BL(II.lastFeet, this.lastFeet), this.foundFeet = II.foundFeet, BL(II.smoothed, this.smoothed), BL(II.mF, this.mF), this.started = II.started, this.eyeHeading = II.eyeHeading, this.eyePitch = II.eyePitch, II.settings.anchor === this.settings.anchor && this.drag.LLI(II.drag), !0 === II.settings.avoidTerrain && this.pull.LLI(II.pull))
      }
      reset(II) {
        ce(this.base, II), this.mF.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(II, LI, eI) {
        const AI = this.targets.aimPoint(II),
          XI = eI.position,
          aI = AI ? oL(AI, XI) : NaN;
        if (!AI || !(aI > 0)) return this.pull.reset(), 1;
        const KI = this.toCamera;
        for (let fI = 0; fI < 3; fI++) KI[fI] = (XI[fI] - AI[fI]) / aI;
        const SI = this.pull.update(function(II, LI, eI, AI) {
          const XI = II.raycastTerrain(LI, eI, AI);
          return null !== XI && Number.isFinite(XI) ? Math.min(AI, Math.max(0, XI - .2)) : AI
        }(this.IT, AI, KI, aI), aI, KI, LI);
        if (SI >= aI) return 1;
        for (let fI = 0; fI < 3; fI++) XI[fI] = AI[fI] + KI[fI] * SI;
        return SI / aI
      }
      placeGoal(II, LI) {
        const eI = this.settings.offset;
        let AI = eI[0],
          XI = eI[2];
        if ("target" === this.settings.offsetSpace) {
          const II = this.targets.heading(LI),
            aI = Math.cos(II),
            KI = Math.sin(II);
          AI = eI[0] * aI + eI[2] * KI, XI = -eI[0] * KI + eI[2] * aI
        }
        this.goal[0] = II[0] + AI, this.goal[1] = II[1] + eI[1], this.goal[2] = II[2] + XI
      }
    }
    class pe {
      constructor(II, LI, eI, AI) {
        var XI, aI;
        this.settings = II, this.IT = LI, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = II.keyframes.length > 0 ? new fe(II.keyframes, null === (XI = II.smooth) || void 0 === XI || XI, null !== (aI = II.loop) && void 0 !== aI && aI) : null, this.base = hL(AI, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = II => eI.aimPoint(II)
      }
      update(II, LI, eI) {
        this.elapsedMs += II;
        const AI = rL(this.settings, this.IT);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, AI, this.base) : this.base.fov = AI, BL(this.base.position, eI.position), eI.fov = this.base.fov, LI.apply(this.base, eI)
      }
      continueFrom(II) {
        II instanceof pe && rI(II.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = II.elapsedMs, hL(II.base, this.base))
      }
      reset(II) {
        ce(this.base, II), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function ze(II, LI) {
      return function(II, LI) {
        return rI(II, LI, YI)
      }(II, LI)
    }
    class de {
      constructor(II, LI, eI) {
        var AI;
        this.settings = II, this.IT = LI, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const XI = null !== eI && eI.settings.mode === II.mode,
          aI = XI ? eI.pose : LI.getDefaultPose();
        this.pose = hL(aI, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = hL(XI ? eI.lastGoodPose : aI, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new tL(II.playerLook), this.targets = null !== (AI = null === eI || void 0 === eI ? void 0 : eI.targets) && void 0 !== AI ? AI : new ue(LI);
        const KI = hL(aI, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        XI && eI.look.unapply(KI, KI), this.mode = function(II, LI, eI, AI) {
          switch (II.mode) {
            case "fixed":
              return new Be(II, LI, eI, AI);
            case "follow":
              return new he(II, LI, eI, AI);
            case "path":
              return new pe(II, LI, eI, AI);
            case "frame":
              return new qL(II, LI, eI, AI)
          }
        }(II, LI, this.targets, KI), XI && (this.look.continueFrom(eI.look), this.mode.continueFrom(eI.mode))
      }
      update(II, LI) {
        return this.look.update(II, LI), this.mode.update(II, this.look, this.pose, LI), zL(this.pose) ? hL(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), hL(this.lastGoodPose, this.pose), this.mode.reset(zL(this.lastGoodPose) ? this.lastGoodPose : this.IT.getDefaultPose())), this.pose
      }
    }

    function Ce(II) {
      return [0, 0, II[2], II[3]]
    }
    class we {
      constructor(II) {
        this.IT = II, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new cL, this.shot = null, this.blend = null, this.mixed = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.output = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(II) {
        const LI = function(II) {
          if ("object" !== typeof II || null === II) return {
            mode: "default"
          };
          const LI = {
              blendInMs: UL(II.blendInMs, 0, RI),
              blendEasing: OL(II.blendEasing),
              transition: ZL(II.transition),
              letterbox: jL(II.letterbox),
              hideHud: jL(II.hideHud)
            },
            eI = {
              mode: "default",
              ...LI
            };
          if ("default" === II.mode || "fixed" === II.mode && !pL(II.position, 3)) return eI;
          const AI = {
            ...LI,
            fov: UL(II.fov, qI, tI),
            playerFacing: (XI = II.playerFacing, CL.includes(XI) ? XI : void 0),
            playerLook: ML(II.playerLook)
          };
          var XI, aI, KI;
          switch (II.mode) {
            case "fixed":
              return {
                ...II, ...AI, position: sL(II.position), lookAt: WL(II.lookAt), lookDirection: DL(II.lookDirection)
              };
            case "follow":
              return {
                ...II, ...AI, target: "string" === typeof II.target ? II.target : void 0, anchor: (KI = II.anchor, wL.includes(KI) ? KI : void 0), lookAt: WL(II.lookAt), offset: (aI = II.offset, Array.isArray(aI) ? [mL(aI[0], -gI, gI, 0), mL(aI[1], -gI, gI, 0), mL(aI[2], -gI, gI, 0)] : [0, 0, 0]), lookDirection: DL(II.lookDirection), smoothMs: UL(II.smoothMs, 0, PI)
              };
            case "path":
              return {
                ...II, ...AI, keyframes: VL(II.keyframes)
              };
            case "frame":
              return {
                ...II, ...AI, targets: nL(II.targets), viewHeading: UL(II.viewHeading, -KL, KL), viewElevation: UL(II.viewElevation, 0, SL), padding: UL(II.padding, 0, aL), closestDistance: UL(II.closestDistance, 0, aL), furthestDistance: UL(II.furthestDistance, 0, aL), smoothMs: UL(II.smoothMs, 0, PI)
              };
            default:
              return eI
          }
        }(II);
        if (rI(LI, this.pending ? this.pending.settings : this.settings)) return;
        const eI = ze(this.settings, LI);
        if (void 0 !== LI.transition && !eI) return this.pending = {
          settings: LI,
          shot: "default" === LI.mode ? null : new de(LI, this.IT, null)
        }, void this.fade.fadeOut(LI.transition);
        const AI = null !== this.pending;
        this.pending = null, !AI && eI || this.fade.fadeIn(oI), this.show(LI, !1)
      }
      show(II, LI) {
        var eI, AI;
        if (rI(II, this.settings)) return;
        const XI = !LI && ze(this.settings, II);
        this.settings = II;
        const aI = null !== this.blend && this.blend.elapsedMs > 0,
          KI = hL(this.hasOutput ? this.output : this.IT.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === II.mode ? null : new de(II, this.IT, LI ? null : this.shot), XI) return;
        const SI = LI || !this.shot && !this.hasOutput ? 0 : null !== (eI = II.blendInMs) && void 0 !== eI ? eI : 0;
        if (SI <= 0) return void(this.blend = null);
        const fI = (0, HL.l)(null !== (AI = II.blendEasing) && void 0 !== AI ? AI : "easeInOut");
        this.blend = {
          from: KI,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: SI,
          easing: aI ? Ce(fI) : fI
        }
      }
      getSettings() {
        return this.settings
      }
      getScreenFade() {
        return this.fade.getScreen()
      }
      getLoadingPositions() {
        return this.loadingPositions
      }
      isActive() {
        return null !== this.shot || null !== this.blend
      }
      update(II, LI) {
        const eI = Number.isFinite(II) && II > 0 ? II : 0;
        if (this.fade.advance(eI) && null !== this.pending) {
          const {
            settings: II
          } = this.pending;
          this.pending = null, this.show(II, !0)
        }
        this.loadingPositions.length = 0;
        const AI = this.pending;
        if (null !== AI && void 0 !== AI && AI.shot) {
          const II = "path" === AI.settings.mode ? 0 : eI;
          this.noteLoadingPosition(AI.shot.update(II, JL).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const XI = this.shot ? this.shot.update(eI, LI) : this.IT.getDefaultPose();
        this.shot && this.noteLoadingPosition(XI.position);
        const aI = this.blend;
        if (!aI) return this.writeOutput(XI);
        aI.elapsedMs += eI;
        const KI = Math.min(1, aI.elapsedMs / aI.durationMs);
        if (aI.headingDelta = Number.isFinite(aI.headingDelta) ? (0, iI.y)(aI.headingDelta, XI.heading - aI.from.heading) : (0, iI.x)(aI.from.heading, XI.heading), function(II, LI, eI, AI, XI) {
            for (let aI = 0; aI < 3; aI++) XI.position[aI] = II.position[aI] + (LI.position[aI] - II.position[aI]) * AI;
            XI.heading = (0, iI.v)(II.heading + eI * AI), XI.pitch = II.pitch + (LI.pitch - II.pitch) * AI, XI.fov = II.fov + (LI.fov - II.fov) * AI
          }(aI.from, XI, aI.headingDelta, (0, HL.j)(KI, aI.easing), this.mixed), KI >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else aI.fromScripted && this.noteLoadingPosition(aI.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(II) {
        if (II.every(Number.isFinite)) {
          const LI = this.loadingPositions;
          LI.push(BL(II, this.loadingSlots[LI.length]))
        }
      }
      writeOutput(II) {
        const LI = this.output;
        zL(II) ? hL(II, LI) : this.hasOutput || hL(this.IT.getDefaultPose(), LI), LI.pitch = (0, iI.l)(LI.pitch);
        const eI = this.IT.getDefaultFov(),
          AI = Number.isFinite(eI) && eI > 0 && eI < 180,
          XI = AI ? Math.min(qI, eI) : qI,
          aI = AI ? Math.max(tI, eI) : tI;
        return LI.fov = Number.isFinite(LI.fov) ? Math.min(aI, Math.max(XI, LI.fov)) : aI, this.hasOutput = !0, LI
      }
    }
    var me = eI(43934),
      Ue = eI(4102),
      se = eI(435);

    function We(II, LI) {
      switch (II) {
        case se.t.next:
          return 1;
        case se.t.previous:
          return -1;
        case se.t.view:
          return LI.viewClickSwitches ? 1 : 0;
        default:
          return null
      }
    }
    class Fe {
      constructor(II, LI) {
        this.now = II, this.core = LI, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !1, this.predicted = null
      }
      shown() {
        var II, LI;
        return null !== (II = null === (LI = this.predicted) || void 0 === LI ? void 0 : LI.settings) && void 0 !== II ? II : null
      }
      serverCamera(II) {
        const LI = this.afterReset || null === II || void 0 === II ? void 0 : II.switchSeq;
        this.afterReset = !1;
        const eI = "number" === typeof LI && Number.isInteger(LI) && LI >= 0 ? LI : void 0,
          AI = this.serverSeq;
        if (this.serverSeq = eI, void 0 === eI || void 0 !== AI && eI < AI) return this.sent = null !== eI && void 0 !== eI ? eI : 0, this.drop(), !0;
        this.sent = Math.max(this.sent, eI);
        const XI = this.predicted;
        return null === XI || ("follow" !== (null === II || void 0 === II ? void 0 : II.mode) ? (this.drop(), !0) : !(eI < XI.seq) && (this.predicted = null, !0))
      }
      click(II, LI, eI, AI) {
        var XI, aI;
        if (!LI || null === We(II, LI) || void 0 === this.serverSeq) return null;
        const KI = this.now();
        KI - this.lastClickAt > 1500 && (this.drop(), this.sent = this.serverSeq), this.lastClickAt = KI;
        const SI = ++this.sent,
          fI = function(II, LI, eI, AI) {
            const XI = We(II, LI),
              {
                order: aI
              } = LI;
            if (null === XI || 0 === XI || "follow" !== eI.mode || void 0 === eI.target) return null;
            const KI = (0, se.Sc)(aI, eI.target, XI);
            if (null === KI || KI === eI.target) return null;
            const SI = AI(KI);
            if (null === SI) return null;
            const [fI, GI, uI] = SI, yI = aI.includes(eI.target) ? AI(eI.target) : null, TI = null !== yI && Math.hypot(yI[0] - fI, yI[1] - GI, yI[2] - uI) <= se.w;
            return {
              ...eI,
              target: KI,
              blendInMs: TI ? se.z : 0
            }
          }(II, LI, null !== (XI = null === (aI = this.predicted) || void 0 === aI ? void 0 : aI.settings) && void 0 !== XI ? XI : eI, AI);
        if ("follow" !== (null === fI || void 0 === fI ? void 0 : fI.mode) || void 0 === fI.target) return null;
        this.predicted = {
          seq: SI,
          settings: fI
        };
        const GI = Number(fI.target);
        var uI;
        Number.isInteger(GI) && (null === (uI = this.core) || void 0 === uI || uI.predict(GI, SI));
        return fI
      }
      expire() {
        return !(null === this.predicted || this.now() - this.lastClickAt <= 1500) && (this.drop(), !0)
      }
      reset() {
        this.predicted = null, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !0
      }
      drop() {
        var II;
        null !== this.predicted && (this.predicted = null, null === (II = this.core) || void 0 === II || II.clear())
      }
    }

    function le(II) {
      if (!lL(II)) return null;
      const LI = Number(II);
      return (0 | LI) === LI ? LI : null
    }
    class ne {
      constructor(II) {
        this.api = II, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.pa = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = hI.id, this.localName = String(hI.id)
      }
      readView() {
        this.defaultPoseRead = !1, this.pa = null;
        const II = this.api.queries.directorView() >= hI.Bb.BYTES ? this.api.scratchData(hI.Bb.BYTES, "the director's view") : null;
        null !== II && (this.defaultFov = (0, QI.r)(hI.Bb.fov(II, 0)), this.baseFov = (0, QI.r)(hI.Bb.baseFov(II, 0)), this.aspect = hI.Bb.aspect(II, 0), this.bodyHeading = hI.Bb.bodyHeading(II, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(II) {
        this.viewHeading = II
      }
      get localPlayerId() {
        const II = hI.u.localId(this.api.apiView, 0);
        return II !== this.localId && (this.localId = II, this.localName = String(II)), this.localName
      }
      getEntityPosition(II) {
        return this.readEntity(II) ? this.entityFeet : null
      }
      getEntityAimPoint(II) {
        return this.readEntity(II) ? this.entityAim : null
      }
      getEntityHeading(II) {
        const LI = le(II);
        if (null === LI) return null;
        const eI = hI.u.localId(this.api.apiView, 0);
        return LI === eI && eI !== hI.id ? this.viewHeading : this.readEntity(II) ? this.entityHeading : null
      }
      getEntityPitch(II) {
        return this.readEntity(II) ? this.entityPitch : null
      }
      getEntityLookHeading(II) {
        return this.readEntity(II) ? this.entityLookHeading : null
      }
      raycastTerrain(II, LI, eI) {
        const AI = this.api.queries.cameraSweep(II[0], II[1], II[2], LI[0], LI[1], LI[2], eI);
        return AI < eI - 1e-6 ? AI : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const II = this.defaultPose;
        II.fov = this.defaultFov;
        const LI = this.api.queries.directorDefaultPose() >= hI.tb.BYTES ? this.api.scratchData(hI.tb.BYTES, "the director's default pose") : null;
        if (null === LI) return II;
        for (let eI = 0; eI < 3; eI++) II.position[eI] = hI.tb.eye(LI, 0, eI);
        return II.heading = hI.tb.heading(LI, 0), II.pitch = hI.tb.pitch(LI, 0), II
      }
      getDefaultFov() {
        return this.defaultFov
      }
      getBaseFov() {
        return this.baseFov
      }
      getAspectRatio() {
        return this.aspect
      }
      readEntity(II) {
        const LI = le(II);
        if (null === LI) return !1;
        if (LI === this.pa) return this.entityLive;
        this.pa = LI;
        const eI = this.api.queries.directorEntity(LI) >= hI.ub.BYTES ? this.api.scratchData(hI.ub.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== eI, null === eI) return !1;
        for (let aI = 0; aI < 3; aI++) this.entityFeet[aI] = hI.ub.feet(eI, 0, aI), this.entityAim[aI] = this.entityFeet[aI];
        this.entityAim[1] += hI.ub.eyeHeight(eI, 0), this.entityHeading = hI.ub.heading(eI, 0);
        const AI = hI.ub.pitch(eI, 0);
        this.entityPitch = Number.isNaN(AI) ? null : AI;
        const XI = hI.ub.lookHeading(eI, 0);
        return this.entityLookHeading = Number.isNaN(XI) ? null : XI, !0
      }
    }
    const De = {
        mode: "default"
      },
      Oe = {
        show: () => {},
        clear: () => {}
      };

    function Me() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class Ne {
      constructor(II) {
        this.options = II, this.IT = void 0, this.director = void 0, this.latest = De, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          yN: 0,
          JN: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = hI.rb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.eD = new Int32Array(3 * hI.$d), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * hI.$d), this.switchPrediction = void 0, this.IT = new ne(II.api), this.director = new we(this.IT), this.switchPrediction = new Fe((() => this.now()), II.watched)
      }
      settingsChanged(II) {
        let LI = De;
        if (II.length > 0) try {
          LI = (0, me.b)(II)
        } catch {}
        this.latest = LI, this.switchPrediction.serverCamera(LI) && (this.pending = LI)
      }
      predictSpectatorSwitch(II, LI) {
        const eI = this.switchPrediction.click(II, LI, this.latest, (II => this.IT.getEntityPosition(II)));
        null !== eI && (this.pending = eI)
      }
      call(II, LI, eI, AI, XI, aI) {
        var KI, SI;
        this.holding = !1;
        const fI = this.answeredPose && 0 === (AI & hI.yb.Held);
        let GI;
        try {
          GI = this.answer(II, LI, eI, AI, XI, aI), this.threw = !1
        } catch (uI) {
          this.options.reportError(uI);
          GI = !this.threw && this.answeredPose && !fI ? this.sendLastPose() : hI.rb.None, this.threw = !0
        }
        return this.answeredPose = GI !== hI.rb.None, this.holding = this.answeredPose && !fI, null === (KI = (SI = this.options).showFacing) || void 0 === KI || KI.call(SI, this.holding ? this.facing : null), GI
      }
      holdsView() {
        return this.holding
      }
      answer(II, LI, eI, AI, XI, aI) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          IT: KI
        } = this;
        KI.readView();
        if (0 !== (AI & hI.yb.Held) || KI.setViewHeading((0, iI.v)(KI.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
          const II = this.pending;
          this.pending = void 0, this.director.setSettings(II), this.syncShownSettings()
        }
        this.readLook((0, Ue.b)(LI), (0, Ue.b)(eI), AI, (0, Ue.b)(XI), (0, Ue.b)(aI));
        const SI = this.director.update(II / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !SI) return hI.rb.None;
        const fI = this.lastPose;
        return BL(SI.position, fI.position), fI.heading = (0, iI.v)(SI.heading), fI.pitch = (0, iI.l)(SI.pitch), fI.fovRadians = (0, QI.f)(SI.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return hI.rb.Pose;
        switch (this.facing) {
          case "camera":
            return hI.rb.FaceCamera;
          case "cursor":
            return hI.rb.FaceCursor;
          default:
            return hI.rb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: II,
          heading: LI,
          pitch: eI,
          fovRadians: AI
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(II[0], II[1], II[2], LI, eI, AI) ? hI.rb.None : this.lastAnswer
      }
      afterFrame(II) {
        II ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = De, this.switchPrediction.reset(), this.idle()
      }
      restart() {
        const II = this.holding;
        this.idle(), this.holding = II
      }
      idle() {
        var II, LI, eI;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new we(this.IT), this.pending = null !== (II = this.switchPrediction.shown()) && void 0 !== II ? II : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (LI = (eI = this.options).showFacing) || void 0 === LI || LI.call(eI, null), this.setCentres(0)
      }
      syncShownSettings() {
        const II = this.director.getSettings();
        if (II === this.shownSettings) return;
        this.shownSettings = II;
        const LI = function(II) {
          var LI;
          const eI = "default" === II.mode ? "movement" : null !== (LI = II.playerFacing) && void 0 !== LI ? LI : "movement";
          return "cursor" === eI ? {
            facing: eI,
            mouseTurns: null
          } : {
            facing: eI,
            mouseTurns: "default" !== II.mode && void 0 !== II.playerLook ? "look" : "view"
          }
        }(II);
        this.facing = LI.facing, this.mouseTurns = LI.mouseTurns
      }
      readLook(II, LI, eI, AI, XI) {
        const aI = this.look;
        (0, EL.k)(aI);
        const KI = 0 !== (eI & hI.yb.LookPointed);
        if (null === this.mouseTurns && !KI) return aI.yN = 0, aI.JN = 0, void(aI.pointedAt = void 0);
        let SI;
        KI && (this.pointedAt.heading = AI, this.pointedAt.pitch = XI, SI = this.pointedAt);
        const {
          IT: fI
        } = this;
        fI.setViewHeading(function(II, LI, eI, AI, XI, aI) {
          return aI.yN = 0, aI.JN = 0, aI.pointedAt = void 0, void 0 !== AI ? XI ? (aI.pointedAt = AI, II) : (0, iI.v)(AI.heading) : XI ? (aI.yN = LI, aI.JN = eI, II) : (0, iI.v)(II + LI)
        }(fI.getViewHeading(), II, LI, SI, "look" === this.mouseTurns, aI))
      }
      writeCentres(II) {
        const LI = this.next,
          eI = Math.min(II.length, hI.$d);
        for (let AI = 0; AI < eI; AI++)
          for (let eI = 0; eI < 3; eI++) LI[3 * AI + eI] = Math.floor(II[AI][eI] / hI.F);
        this.setCentres(eI)
      }
      setCentres(II) {
        const {
          eD: LI,
          next: eI
        } = this;
        let AI = II === this.centresLen;
        for (let XI = 0; AI && XI < 3 * II; XI++) AI = LI[XI] === eI[XI];
        AI || (LI.fill(0), LI.set(eI.subarray(0, 3 * II)), this.centresLen = II, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const II = this.options.cmd();
        null !== II && (0, hI.Zf)(II, 0, this.eD, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var II, LI, eI;
        return null !== (II = null === (LI = (eI = this.options).screen) || void 0 === LI ? void 0 : LI.call(eI)) && void 0 !== II ? II : Oe
      }
      hidden() {
        var II;
        return (null !== (II = this.options.isPageHidden) && void 0 !== II ? II : Me)()
      }
      now() {
        var II, LI, eI;
        return null !== (II = null === (LI = (eI = this.options).now) || void 0 === LI ? void 0 : LI.call(eI)) && void 0 !== II ? II : performance.now()
      }
    }
    var Ze = eI(896);
    var je = eI(41782);
    const Qe = hI.F * hI.F * hI.F,
      ie = Math.log2(hI.F),
      Ve = hI.F - 1,
      Ee = 65535,
      xe = hI.U.BYTES / 4,
      Ye = new Uint16Array(Qe);

    function re(II, LI, eI) {
      return II * hI.F * hI.F + LI * hI.F + eI
    }
    class Re {
      constructor(II) {
        this.chunk = II
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(II, LI, eI) {
        return re(II, LI, eI)
      }
    }
    class qe {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class te {
      constructor(II, LI, eI, AI) {
        this.table = II, this.slot = LI, this.generation = eI, this.epoch = AI, this.wH = new Re(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = Ye, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get aLI() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get eLI() {
        const II = this.gameVoxels(),
          LI = this.layers ??= new Uint16Array(hI.F);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let eI = 0; 0 !== this.staleLayers; eI++) {
          const AI = 1 << eI;
          0 !== (this.staleLayers & AI) && (this.staleLayers &= ~AI, LI[eI] = ge(II, eI))
        }
        return LI
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const II = this.voxelData(),
          LI = this.writes;
        if (null === LI || 0 === LI.ids.size) return II;
        if (LI.from !== II) {
          const eI = LI.patched ??= new Uint16Array(Qe);
          eI.set(II);
          for (const [II, AI] of LI.ids) eI[II] = AI;
          LI.from = II
        }
        return LI.patched
      }
      written(II) {
        var LI;
        return null === (LI = this.writes) || void 0 === LI ? void 0 : LI.ids.get(II)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(II, LI, eI) {
        const AI = this.writes ??= new qe;
        AI.ids.set(II, LI), eI && AI.cleared.add(II), null !== AI.from && (AI.patched[II] = LI);
        const XI = 1 << (II >> ie & Ve);
        AI.layers |= XI, this.staleLayers |= XI, this.writeCount++
      }
      clearWrites() {
        const II = this.writes;
        null !== II && (this.staleLayers |= II.layers, II.ids.clear(), II.cleared.clear(), II.layers = 0, II.from = null)
      }
      dataCleared(II) {
        var LI;
        return !0 === (null === (LI = this.writes) || void 0 === LI ? void 0 : LI.cleared.has(II))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const II = this.table.slotWords(),
          LI = this.slot * xe;
        if (this.epoch !== this.table.epoch || LI + xe > II.length || 0 === II[LI + 3] || II[LI + 2] !== this.generation) return this.data = Ye, this.dataPtr = 0, Ye;
        this.version = II[LI + 1];
        const eI = II[LI + 0],
          AI = II.buffer;
        return eI === this.dataPtr && AI === this.dataBuffer || (this.dataPtr = eI, this.dataBuffer = AI, this.data = this.table.voxelsAt(AI, eI)), this.data
      }
    }

    function ge(II, LI) {
      const eI = II[LI * hI.F];
      for (let AI = 0; AI < hI.F; AI++) {
        const XI = re(AI, LI, 0);
        for (let LI = 0; LI < hI.F; LI++)
          if (II[XI + LI] !== eI) return Ee
      }
      return eI
    }
    const Pe = new Uint32Array(0);

    function be(II, LI, eI) {
      return re(II & Ve, LI & Ve, eI & Ve)
    }
    class ke {
      constructor(II, LI) {
        this.memory = II, this.apiView = LI, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = Pe, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = Pe, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(II, LI, eI, AI, XI, aI) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, aI === hI.V.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
        if (aI !== hI.V.Stored && aI !== hI.V.Unloaded) throw new BI.c(`ChunkSlot flags ${aI}`);
        const KI = (0, je.c)(II, LI, eI);
        if (KI < 0) return null;
        if (aI === hI.V.Unloaded) return this.chunks.delete(KI), null;
        const SI = this.chunks.get(KI);
        return (null === SI || void 0 === SI ? void 0 : SI.slot) === AI && SI.generation === XI || this.chunks.set(KI, new te(this, AI, XI, this.epoch)), void 0 === SI ? "arrived" : null
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const II = this.apiView(),
          LI = hI.u.chunkSlotsPtr(II, 0),
          eI = hI.u.chunkSlotsLen(II, 0);
        LI === this.slotsPtr && eI === this.slotsLen || (this.slotsPtr = LI, this.slotsLen = eI, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const II = this.apiView(),
          LI = hI.u.walkThroughPtr(II, 0),
          eI = hI.u.walkThroughLen(II, 0);
        LI === this.walkPtr && eI === this.walkLen || (this.walkPtr = LI, this.walkLen = eI, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const II of this.written) II.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const II = this.memory().buffer;
        var LI;
        II !== this.slotsBuffer && (this.slotsBuffer = II, this.slots = null !== (LI = (0, BI.r)(Uint32Array, II, this.slotsPtr, this.slotsLen * xe, "the chunk directory")) && void 0 !== LI ? LI : Pe);
        return this.slots
      }
      voxelsAt(II, LI) {
        try {
          var eI;
          return null !== (eI = (0, BI.r)(Uint16Array, II, LI, Qe, "a chunk's voxels")) && void 0 !== eI ? eI : Ye
        } catch (AI) {
          if (!(AI instanceof BI.c)) throw AI;
          return this.corruption ??= AI, Ye
        }
      }
      chunk(II, LI, eI) {
        var AI;
        return null !== (AI = this.chunks.get((0, je.c)(II, LI, eI))) && void 0 !== AI ? AI : null
      }
      isLoaded(II, LI, eI) {
        return void 0 !== this.chunkAt(Math.floor(II), Math.floor(LI), Math.floor(eI))
      }
      uS(II, LI, eI) {
        var AI;
        const XI = Math.floor(II),
          aI = Math.floor(LI),
          KI = Math.floor(eI),
          SI = this.chunkAt(XI, aI, KI);
        if (!SI) return 0;
        const fI = be(XI, aI, KI);
        return null !== (AI = SI.written(fI)) && void 0 !== AI ? AI : SI.voxelData()[fI]
      }
      setOverlay(II, LI, eI, AI) {
        let XI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const aI = this.chunkAt(II, LI, eI);
        return !!aI && (aI.hasWrites() || this.written.push(aI), aI.write(be(II, LI, eI), AI, XI), !0)
      }
      version(II, LI, eI) {
        var AI, XI;
        return null !== (AI = null === (XI = this.chunks.get((0, je.c)(II, LI, eI))) || void 0 === XI ? void 0 : XI.aLI) && void 0 !== AI ? AI : null
      }
      scan(II, LI, eI, AI, XI, aI, KI, SI) {
        const fI = hI.F;
        let GI = 0;
        for (let uI = Math.floor(LI / fI); uI * fI < XI; uI++) {
          const yI = uI * fI,
            TI = Math.min(XI - yI, fI);
          for (let XI = Math.floor(II / fI); XI * fI < AI; XI++) {
            const HI = XI * fI,
              vI = Math.min(AI - HI, fI);
            for (let AI = Math.floor(eI / fI); AI * fI < aI; AI++) {
              const cI = this.chunks.get((0, je.c)(XI, uI, AI));
              if (!cI) continue;
              const JI = AI * fI,
                BI = Math.max(eI - JI, 0),
                hI = Math.min(aI - JI, fI),
                pI = cI.eLI,
                zI = cI.gameVoxels();
              for (let eI = Math.max(LI - yI, 0); eI < TI; eI++) {
                const LI = pI[eI];
                if (LI === Ee || 0 !== KI[LI]) {
                  GI++;
                  for (let LI = Math.max(II - HI, 0); LI < vI; LI++) {
                    const II = re(LI, eI, 0);
                    for (let AI = BI; AI < hI; AI++) {
                      const XI = zI[II + AI];
                      0 !== KI[XI] && SI.push(HI + LI, yI + eI, JI + AI, XI)
                    }
                  }
                }
              }
            }
          }
        }
        return GI
      }
      columnTops(II, LI, eI, AI, XI, aI, KI, SI, fI) {
        ! function(II, LI, eI, AI, XI, aI, KI, SI, fI, GI, uI) {
          const yI = Ze.i.jy,
            TI = XI - eI;
          let HI = TI * (aI - AI);
          GI.fill(0, 0, HI);
          for (let vI = Math.floor((SI - 1) / yI);
            (vI + 1) * yI > KI; vI--) {
            const cI = vI * yI;
            for (let JI = Math.floor(eI / yI); JI * yI < XI; JI++) {
              const BI = JI * yI,
                hI = Math.max(eI - BI, 0),
                pI = Math.min(XI - BI, yI);
              for (let XI = Math.floor(AI / yI); XI * yI < aI; XI++) {
                const zI = II(JI, vI, XI);
                if (!zI) continue;
                const dI = XI * yI,
                  CI = Math.max(AI - dI, 0),
                  wI = Math.min(aI - dI, yI),
                  mI = zI.eLI,
                  UI = zI.wH,
                  sI = UI.data;
                for (let II = Math.min(SI - 1 - cI, yI - 1); II >= Math.max(KI - cI, 0); II--) {
                  const XI = mI[II],
                    aI = XI === LI;
                  if (aI || 0 !== fI[XI]) {
                    for (let LI = hI; LI < pI; LI++)
                      for (let KI = CI; KI < wI; KI++) {
                        const SI = (dI + KI - AI) * TI + BI + LI - eI;
                        if (0 !== GI[SI]) continue;
                        const yI = aI ? sI[UI.index(LI, II, KI)] : XI;
                        0 !== fI[yI] && (GI[SI] = yI, uI[SI] = cI + II, HI--)
                      }
                    if (0 === HI) return
                  }
                }
              }
            }
          }
        }(((II, LI, eI) => {
          var AI;
          return null !== (AI = this.chunks.get((0, je.c)(II, LI, eI))) && void 0 !== AI ? AI : null
        }), Ee, II, LI, eI, AI, XI, aI, KI, SI, fI)
      }
      dataCleared(II, LI, eI) {
        var AI;
        const XI = Math.floor(II),
          aI = Math.floor(LI),
          KI = Math.floor(eI);
        return !0 === (null === (AI = this.chunkAt(XI, aI, KI)) || void 0 === AI ? void 0 : AI.dataCleared(be(XI, aI, KI)))
      }
      isWalkThrough(II) {
        if (!Number.isInteger(II) || II < 0 || II > 65535) return !1;
        const LI = this.walkWords(),
          eI = II >>> 5;
        return eI < LI.length && 1 === (LI[eI] >>> (31 & II) & 1)
      }
      walkWords() {
        const II = this.memory().buffer;
        var LI;
        II !== this.walkBuffer && (this.walkBuffer = II, this.walk = null !== (LI = (0, BI.r)(Uint32Array, II, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== LI ? LI : Pe);
        return this.walk
      }
      chunkAt(II, LI, eI) {
        if ((0 | II) !== II || (0 | LI) !== LI || (0 | eI) !== eI) return;
        const AI = (0, je.c)(II >> ie, LI >> ie, eI >> ie);
        return AI !== this.lastKey && (this.lastKey = AI, this.lastChunk = this.chunks.get(AI)), this.lastChunk
      }
    }
    var oe = eI(45210),
      IA = eI(54245),
      LA = eI(9539),
      eA = eI(54248);
    const AA = {
        gS: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(KI.pc.map((II => [II, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(KI.pc.map((II => [II, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      XA = {
        [nI.f.WOOD]: {},
        [nI.f.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [nI.f.SPEED]: {
          fluidSpeedMultiplier: 60,
          airSpeedMultiplier: 56,
          movementForceMultiplier: .07,
          steering: {
            turnRate: 1.6,
            corneringSpeedDamping: .2,
            gripStrength: 4.5,
            gripInFluid: !0
          },
          horizontalBounciness: .2,
          fluidDragVertical: 1,
          fluidSkip: {
            minSpeed: 11,
            launchSpeedFraction: .4,
            launchApproachRate: 25
          }
        }
      },
      aA = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      KA = {
        gS: 2.5,
        fluidDrag: 1,
        fluidDragHorizontal: 1,
        fluidDragVertical: 0,
        gravityMultiplier: 3,
        width: .25,
        height: 1.1,
        canRun: !1,
        jumpMultiplier: 2.25,
        canAutoStep: !0,
        riderOffset: [0, .25, -.5],
        pose: "driving",
        effect: {
          name: "Driving",
          icon: "Red Kart"
        },
        speedMultiplier: 12,
        fluidSpeedMultiplier: .4 / 12,
        movementForceMultiplier: .5,
        maxPushDistance: 10,
        standingFriction: 2,
        disableFootstepSounds: !0,
        horizontalBounciness: .6,
        steering: aA
      },
      SA = {
        ...aA,
        gripStrength: 5,
        turnRate: 2.2
      },
      fA = {
        gS: 3,
        gravityMultiplier: 4,
        jumpMultiplier: 3,
        speedMultiplier: 10,
        fluidSpeedMultiplier: .04,
        riderOffset: [0, .25, -.2],
        effect: {
          name: "Driving",
          icon: "Off Roader"
        },
        horizontalBounciness: .3,
        verticalBounciness: .4,
        steering: SA,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function GA(II, LI) {
      return {
        ...fA,
        speedMultiplier: LI,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: II
        },
        horizontalBounciness: 0,
        steering: {
          ...SA,
          turnRate: 1.65
        }
      }
    }
    const uA = {
      [nI.g.KART]: {},
      [nI.g.OFF_ROADER]: fA,
      [nI.g.CAR]: {
        gS: 2.75,
        gravityMultiplier: 3.5,
        jumpMultiplier: 2.625,
        speedMultiplier: 11,
        fluidSpeedMultiplier: .0367,
        riderOffset: [0, 0, -.25],
        effect: {
          name: "Driving",
          icon: "Light Blue Car"
        },
        horizontalBounciness: .45,
        steering: {
          ...aA,
          gripStrength: 7.5,
          turnRate: 2.6
        },
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .0125,
          maxIntensity: .25,
          durationMs: 250
        },
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((II => [II, .6])))
      },
      [nI.g.GOLD_MINING_DRILL]: GA("Gold Mining Drill", 5),
      [nI.g.IRON_MINING_DRILL]: GA("Iron Mining Drill", 4),
      [nI.g.DIAMOND_MINING_DRILL]: GA("Diamond Mining Drill", 6),
      [nI.g.MOONSTONE_MINING_DRILL]: GA("Moonstone Mining Drill", 7),
      [nI.g.ARMORED_CAR]: {
        gS: 4.5,
        gravityMultiplier: 4,
        jumpMultiplier: 2.5,
        speedMultiplier: 9,
        fluidSpeedMultiplier: .4 / 9,
        riderOffset: [0, .25, -.2],
        effect: {
          name: "Driving",
          icon: "Armored Car"
        },
        standingFriction: 1.6,
        horizontalBounciness: .15,
        verticalBounciness: .15,
        steering: {
          ...aA,
          gripStrength: 6,
          turnRate: 1.6,
          corneringSpeedDamping: .35
        },
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .03,
          maxIntensity: .5,
          durationMs: 300
        }
      }
    };

    function yA(II) {
      return {
        model: "cameraDirection",
        maxSpeed: II,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const TA = {
        gravityMultiplier: 0,
        width: .5,
        height: 1.4,
        canRun: !0,
        canAutoStep: !0,
        pose: "gliding",
        effect: {
          name: "Gliding",
          icon: "Gliding"
        },
        airborneMode: {
          activeMovementType: nI.j.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: yA(13)
      },
      HA = {
        [nI.h.WOOD]: {},
        [nI.h.IRON]: {
          airborneMovement: yA(17)
        },
        [nI.h.GOLD]: {
          airborneMovement: yA(21)
        },
        [nI.h.DIAMOND]: {
          airborneMovement: yA(25)
        }
      },
      vA = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...JA("Red"),
        airborneMode: {
          activeMovementType: nI.j.FLOATING,
          durationMs: 16e3,
          exitsVehicleOnEnd: !0
        },
        airborneMovement: {
          model: "heading"
        },
        airborneFallSpeedLimit: {
          maxFallSpeed: 3,
          slowDownSeconds: .15,
          compensateGravity: !0
        }
      },
      cA = {
        [nI.e.YELLOW]: JA("Yellow"),
        [nI.e.WHITE]: JA("White"),
        [nI.e.RED]: JA("Red"),
        [nI.e.PURPLE]: JA("Purple"),
        [nI.e.PINK]: JA("Pink"),
        [nI.e.ORANGE]: JA("Orange"),
        [nI.e.MAGENTA]: JA("Magenta"),
        [nI.e.LIME]: JA("Lime"),
        [nI.e.LIGHT_GRAY]: JA("Light Gray"),
        [nI.e.LIGHT_BLUE]: JA("Light Blue"),
        [nI.e.GREEN]: JA("Green"),
        [nI.e.GRAY]: JA("Gray"),
        [nI.e.CYAN]: JA("Cyan"),
        [nI.e.BROWN]: JA("Brown"),
        [nI.e.BLUE]: JA("Blue"),
        [nI.e.BLACK]: JA("Black")
      };

    function JA(II) {
      return {
        effect: {
          name: "Floating",
          icon: `${II} Balloon`,
          duration: 16e3
        }
      }
    }
    const BA = {
      [nI.q.ROTATION_1]: {
        fixedHeading: 0
      },
      [nI.q.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [nI.q.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [nI.q.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var hA = function(II) {
      return II[II.Unset = 0] = "Unset", II[II.Off = 1] = "Off", II[II.On = 2] = "On", II
    }(hA || {});
    class pA {
      constructor(II, LI) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...eA.e,
          ...II
        };
        const eI = {};
        for (const fI in LI) {
          const II = Number(fI);
          eI[II] = {
            ...this.baseSettings,
            ...LI[II]
          }
        }
        this.tierSettings = {
          ...eI
        };
        const AI = {},
          XI = {};
        for (const fI in this.baseSettings) {
          const II = this.baseSettings[fI];
          if ("number" !== typeof II) continue;
          let LI = II,
            eI = II;
          for (const AI in this.tierSettings) {
            const II = this.tierSettings[AI][fI];
            "number" === typeof II && (II > eI && (eI = II), II < LI && (LI = II))
          }
          AI[fI] = LI, XI[fI] = eI
        }
        this.minSettings = {
          ...AI
        }, this.maxSettings = {
          ...XI
        };
        const aI = this.buildTierLookups((II => II.speedMultiplierByBlock), zA),
          KI = this.buildTierLookups((II => II.canAutoStepByBlock), dA);
        this.baseBlockLookups = {
          speedMultiplier: aI.base,
          canAutoStep: KI.base
        };
        const SI = {};
        for (const fI in this.tierSettings) {
          const II = Number(fI);
          SI[II] = {
            speedMultiplier: aI.tiers[II],
            canAutoStep: KI.tiers[II]
          }
        }
        this.tierBlockLookups = SI
      }
      getAllSettingsForTier(II) {
        return null === II ? this.baseSettings : this.tierSettings[II]
      }
      getBlockLookupsForTier(II) {
        return null === II ? this.baseBlockLookups : this.tierBlockLookups[II]
      }
      getMinSetting(II) {
        return this.minSettings[II]
      }
      getMaxSetting(II) {
        return this.maxSettings[II]
      }
      buildTierLookups(II, LI) {
        const eI = II(this.baseSettings),
          AI = LI(eI),
          XI = {};
        for (const aI in this.tierSettings) {
          const KI = Number(aI),
            SI = II(this.tierSettings[KI]);
          XI[KI] = SI === eI ? AI : LI(SI)
        }
        return {
          base: AI,
          tiers: XI
        }
      }
    }

    function zA(II) {
      return (0, KI.uc)(II) ? null : (0, KI.R)(LA.m, (LI => {
        var eI;
        return null !== (eI = II[(0, LA.g)(LI)]) && void 0 !== eI ? eI : 1
      }), Float64Array)
    }

    function dA(II) {
      return (0, KI.uc)(II) ? null : (0, KI.R)(LA.m, (LI => {
        const eI = II[(0, LA.g)(LI)];
        return void 0 === eI ? hA.Unset : eI ? hA.On : hA.Off
      }), Uint8Array)
    }
    const CA = {
      [nI.m.DEFAULT]: new pA(eA.e, {}),
      [nI.m.BOAT]: new pA(AA, XA),
      [nI.m.GLIDER]: new pA(TA, HA),
      [nI.m.BALLOON]: new pA(vA, cA),
      [nI.m.SLEEPING]: new pA({
        canRun: !1,
        jumpMultiplier: 0,
        speedMultiplier: 0,
        pose: "sleeping",
        effect: {
          name: "Sleeping",
          icon: "Red Bed"
        },
        movementForceMultiplier: 0,
        disableBaseMovement: !0
      }, BA),
      [nI.m.RIDING_MOB]: new pA({
        gS: 1,
        fluidDrag: 4,
        gravityMultiplier: 6,
        canRun: !0,
        jumpMultiplier: 1,
        canAutoStep: !0,
        height: 1.5,
        pose: "riding",
        effect: {
          name: "Riding",
          icon: "Riding"
        },
        speedMultiplier: 2.25,
        movementForceMultiplier: .9
      }, {}),
      [nI.m.CAR]: new pA(KA, uA),
      [nI.m.HOVERCRAFT]: new pA({
        gS: .5,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 3,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: .7,
        canAutoStep: !0,
        riderOffset: [0, .25, -.25],
        pose: "driving",
        effect: {
          name: "Hovering",
          icon: "Hovercraft"
        },
        speedMultiplier: 9,
        movementForceMultiplier: .11,
        maxPushDistance: 6,
        standingFriction: .4,
        disableFootstepSounds: !0
      }, {})
    };
    const wA = (0, LA.k)("Water"),
      mA = (0, LA.k)("Lava"),
      UA = ((0, LA.k)("Air"), (0, LA.k)("River Water"), {
        physicsState: {
          type: nI.m.CAR,
          tier: nI.g.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      }),
      sA = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function WA(II, LI, eI) {
      return {
        meshItemName: `INTERNAL_MESH_${II}`,
        physicsState: {
          type: nI.m.CAR,
          tier: LI
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .25, -.2]
        }],
        settings: {
          effect: {
            name: "Driving",
            icon: II
          },
          ...eI
        }
      }
    }
    const FA = (lA = nI.m.CAR, nA = nI.g.OFF_ROADER, CA[lA].getAllSettingsForTier(nA));
    var lA, nA;
    const DA = {
      Boat: {
        meshItemName: "INTERNAL_MESH_Boat",
        physicsState: {
          type: nI.m.BOAT,
          tier: nI.f.WOOD
        },
        validBlockIds: [wA, mA],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      "Obsidian Boat": {
        meshItemName: "INTERNAL_MESH_Obsidian Boat",
        physicsState: {
          type: nI.m.BOAT,
          tier: nI.f.OBSIDIAN
        },
        validBlockIds: [wA, mA],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Speedboat: {
        meshItemName: "INTERNAL_MESH_Speedboat",
        physicsState: {
          type: nI.m.BOAT,
          tier: nI.f.SPEED
        },
        validBlockIds: [wA],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Hovercraft: {
        meshItemName: "INTERNAL_MESH_Hovercraft",
        physicsState: {
          type: nI.m.HOVERCRAFT,
          tier: null
        },
        validBlockIds: "solidBlocksOrFluid",
        meshSize: 4,
        placeSound: null
      },
      "Yellow Kart": {
        ...UA,
        meshItemName: "INTERNAL_MESH_Yellow Kart"
      },
      "White Kart": {
        ...UA,
        meshItemName: "INTERNAL_MESH_White Kart"
      },
      "Red Kart": {
        ...UA,
        meshItemName: "INTERNAL_MESH_Red Kart"
      },
      "Purple Kart": {
        ...UA,
        meshItemName: "INTERNAL_MESH_Purple Kart"
      },
      "Pink Kart": {
        ...UA,
        meshItemName: "INTERNAL_MESH_Pink Kart"
      },
      "Orange Kart": {
        ...UA,
        meshItemName: "INTERNAL_MESH_Orange Kart"
      },
      "Magenta Kart": {
        ...UA,
        meshItemName: "INTERNAL_MESH_Magenta Kart"
      },
      "Lime Kart": {
        ...UA,
        meshItemName: "INTERNAL_MESH_Lime Kart"
      },
      "Light Gray Kart": {
        ...UA,
        meshItemName: "INTERNAL_MESH_Light Gray Kart"
      },
      "Light Blue Kart": {
        ...UA,
        meshItemName: "INTERNAL_MESH_Light Blue Kart"
      },
      "Green Kart": {
        ...UA,
        meshItemName: "INTERNAL_MESH_Green Kart"
      },
      "Gray Kart": {
        ...UA,
        meshItemName: "INTERNAL_MESH_Gray Kart"
      },
      "Cyan Kart": {
        ...UA,
        meshItemName: "INTERNAL_MESH_Cyan Kart"
      },
      "Brown Kart": {
        ...UA,
        meshItemName: "INTERNAL_MESH_Brown Kart"
      },
      "Blue Kart": {
        ...UA,
        meshItemName: "INTERNAL_MESH_Blue Kart"
      },
      "Black Kart": {
        ...UA,
        meshItemName: "INTERNAL_MESH_Black Kart"
      },
      "Off Roader": {
        meshItemName: "INTERNAL_MESH_Off Roader",
        physicsState: {
          type: nI.m.CAR,
          tier: nI.g.OFF_ROADER
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .25, -.2]
        }, {
          role: "passenger",
          localOffset: [0, .25, -1.2]
        }]
      },
      "Gold Mining Drill": {
        ...sA,
        meshItemName: "INTERNAL_MESH_Gold Mining Drill",
        physicsState: {
          type: nI.m.CAR,
          tier: nI.g.GOLD_MINING_DRILL
        }
      },
      "Iron Mining Drill": {
        ...sA,
        meshItemName: "INTERNAL_MESH_Iron Mining Drill",
        physicsState: {
          type: nI.m.CAR,
          tier: nI.g.IRON_MINING_DRILL
        }
      },
      "Diamond Mining Drill": {
        ...sA,
        meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
        physicsState: {
          type: nI.m.CAR,
          tier: nI.g.DIAMOND_MINING_DRILL
        }
      },
      "Moonstone Mining Drill": {
        ...sA,
        meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
        physicsState: {
          type: nI.m.CAR,
          tier: nI.g.MOONSTONE_MINING_DRILL
        }
      },
      "Armored Car": {
        meshItemName: "INTERNAL_MESH_Armored Car",
        physicsState: {
          type: nI.m.CAR,
          tier: nI.g.ARMORED_CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .25, -.2]
        }, {
          role: "passenger",
          localOffset: [0, .25, -1.2]
        }]
      },
      "Light Blue Car": {
        meshItemName: "INTERNAL_MESH_Car",
        physicsState: {
          type: nI.m.CAR,
          tier: nI.g.CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      "City Mini": WA("City Mini", nI.g.CAR),
      "Muscle Car": WA("Muscle Car", nI.g.CAR),
      "Police Car": WA("Police Car", nI.g.CAR),
      "F1 Racer": WA("F1 Racer", nI.g.KART),
      Truck: WA("Truck", nI.g.ARMORED_CAR),
      "Monster Truck": WA("Monster Truck", nI.g.OFF_ROADER),
      "Amphibious Buggy": {
        ...WA("Amphibious Buggy", nI.g.OFF_ROADER, {
          gS: .5,
          jumpMultiplier: .5 * FA.jumpMultiplier / FA.gS,
          fluidDragVertical: 2,
          fluidDragHorizontal: .5,
          fluidSpeedMultiplier: .6,
          steering: {
            ...FA.steering,
            gripInFluid: !0
          }
        }),
        validBlockIds: "solidBlocksOrFluid",
        parkedBodySize: {
          width: .5,
          height: 1.2
        }
      },
      Motorcycle: WA("Motorcycle", nI.g.KART)
    };
    Object.values(DA).map((II => II.meshItemName));
    const OA = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      MA = {
        "Yellow Balloon": {
          ...OA,
          physicsState: {
            type: nI.m.BALLOON,
            tier: nI.e.YELLOW
          }
        },
        "White Balloon": {
          ...OA,
          physicsState: {
            type: nI.m.BALLOON,
            tier: nI.e.WHITE
          }
        },
        "Red Balloon": {
          ...OA,
          physicsState: {
            type: nI.m.BALLOON,
            tier: nI.e.RED
          }
        },
        "Purple Balloon": {
          ...OA,
          physicsState: {
            type: nI.m.BALLOON,
            tier: nI.e.PURPLE
          }
        },
        "Pink Balloon": {
          ...OA,
          physicsState: {
            type: nI.m.BALLOON,
            tier: nI.e.PINK
          }
        },
        "Orange Balloon": {
          ...OA,
          physicsState: {
            type: nI.m.BALLOON,
            tier: nI.e.ORANGE
          }
        },
        "Magenta Balloon": {
          ...OA,
          physicsState: {
            type: nI.m.BALLOON,
            tier: nI.e.MAGENTA
          }
        },
        "Lime Balloon": {
          ...OA,
          physicsState: {
            type: nI.m.BALLOON,
            tier: nI.e.LIME
          }
        },
        "Light Gray Balloon": {
          ...OA,
          physicsState: {
            type: nI.m.BALLOON,
            tier: nI.e.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...OA,
          physicsState: {
            type: nI.m.BALLOON,
            tier: nI.e.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...OA,
          physicsState: {
            type: nI.m.BALLOON,
            tier: nI.e.GREEN
          }
        },
        "Gray Balloon": {
          ...OA,
          physicsState: {
            type: nI.m.BALLOON,
            tier: nI.e.GRAY
          }
        },
        "Cyan Balloon": {
          ...OA,
          physicsState: {
            type: nI.m.BALLOON,
            tier: nI.e.CYAN
          }
        },
        "Brown Balloon": {
          ...OA,
          physicsState: {
            type: nI.m.BALLOON,
            tier: nI.e.BROWN
          }
        },
        "Blue Balloon": {
          ...OA,
          physicsState: {
            type: nI.m.BALLOON,
            tier: nI.e.BLUE
          }
        },
        "Black Balloon": {
          ...OA,
          physicsState: {
            type: nI.m.BALLOON,
            tier: nI.e.BLACK
          }
        }
      };
    const NA = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      ZA = {
        "Wood Hang Glider": {
          ...NA,
          physicsState: {
            type: nI.m.GLIDER,
            tier: nI.h.WOOD
          }
        },
        "Iron Hang Glider": {
          ...NA,
          physicsState: {
            type: nI.m.GLIDER,
            tier: nI.h.IRON
          }
        },
        "Gold Hang Glider": {
          ...NA,
          physicsState: {
            type: nI.m.GLIDER,
            tier: nI.h.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...NA,
          physicsState: {
            type: nI.m.GLIDER,
            tier: nI.h.DIAMOND
          }
        }
      };
    const jA = new Set(Object.values(MA).map((II => II.physicsState.type))),
      QA = new Set(Object.values(ZA).map((II => II.physicsState.type)));

    function iA(II) {
      return II === nI.m.DEFAULT || function(II) {
        return jA.has(II) || QA.has(II)
      }(II)
    }
    var VA = eI(26),
      EA = eI(45214),
      xA = eI(42397),
      YA = eI(39131),
      rA = eI(45216);
    const RA = {
        now: () => performance.now(),
        after: (II, LI) => {
          const eI = setTimeout(LI, II);
          return () => {
            clearTimeout(eI)
          }
        }
      },
      qA = rA.e / rA.j * 1e3 + 200;
    class tA {
      constructor(II, LI, eI) {
        this.send = II, this.isSuspended = LI, this.clock = eI, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(II, LI) {
        const eI = (0, rA.l)(II, LI);
        null !== eI && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(II)}: 100 are already waiting to be sent`) : (this.held.push({
          message: eI,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(eI))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < rA.e || this.clock.now() - this.sentAt[0] >= qA
      }
      sendNow(II) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > rA.e && this.sentAt.shift(), this.send(II)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= rA.g) return;
        const II = this.held.map((II => {
          let {
            message: LI
          } = II;
          return LI.mf
        }));
        this.held.length = 0, console.warn(`Dropping ${II.length} game messages, the oldest held over ${rA.g} ms: ${JSON.stringify(II)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const II = this.isSuspended() ? 250 : this.sentAt[0] + qA - this.clock.now();
        this.cancelFlush = this.clock.after(II, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const II = this.held[0];
            this.held.shift(), this.sendNow(II.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var gA = eI(4208),
      PA = eI.n(gA);
    const bA = [1, 1, 1];

    function kA(II) {
      if (!II) return [...bA];
      try {
        const [LI, eI, AI] = PA()(II).rgb().array();
        return [LI / 255, eI / 255, AI / 255]
      } catch (LI) {
        return console.warn(`Invalid groundArrowPath colour "${II}":`, LI), [...bA]
      }
    }
    var oA = eI(7735),
      IX = eI(915);
    const LX = {
        underground: {
          hz: 450,
          dry: .45,
          wet: .7
        },
        cabin: {
          hz: 900,
          dry: .7,
          wet: 0
        }
      },
      eX = new Map,
      AX = new WeakMap;

    function XX(II, LI) {
      let {
        howl: eI,
        id: AI,
        restore: XI,
        input: aI,
        masterGain: KI
      } = LI;
      eI.off("stop", XI, AI), eI.off("end", XI, AI), AX.delete(II), II.disconnect(aI), II.connect(KI)
    }

    function aX(II, LI, eI) {
      const AI = eX.get(eI);
      if ((null === AI || void 0 === AI ? void 0 : AI.context) === II) return AI;
      const {
        hz: XI,
        dry: aI,
        wet: KI
      } = LX[eI], SI = II.createBiquadFilter();
      SI.type = "lowpass", SI.frequency.value = XI;
      const fI = II.createGain();
      if (fI.gain.value = aI, SI.connect(fI).connect(LI), KI > 0) {
        const eI = II.createConvolver();
        eI.buffer = function(II) {
          const LI = Math.round(2.2 * II.sampleRate),
            eI = II.createBuffer(2, LI, II.sampleRate);
          for (let AI = 0; AI < 2; AI++) {
            const II = eI.getChannelData(AI);
            for (let eI = 0; eI < LI; eI++) II[eI] = (2 * Math.random() - 1) * (1 - eI / LI) ** 3
          }
          return eI
        }(II);
        const AI = II.createGain();
        AI.gain.value = KI, SI.connect(eI).connect(AI).connect(LI)
      }
      return eX.set(eI, SI), SI
    }
    var KX = eI(38933);
    const SX = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      fX = [
        ["ZombieGrunt1", 34],
        ["ZombieGrunt2", 34],
        ["ZombieGrunt3", 34],
        ["ZombieHurt1", 34],
        ["ZombieHurt2", 34],
        ["ZombieHurt3", 34],
        ["ZombieHurt4", 34],
        ["bass", 35],
        ["bassattack", 35],
        ["bd", 35],
        ["bearRoar1", 15],
        ["bearRoar2", 15],
        ["bearRoar3", 15],
        ["bearRoar4", 15],
        ["bearRoar5", 15],
        ["beep", 38],
        ["bigDrumSwish1", 35],
        ["bigDrumSwish2", 35],
        ["bigDrumSwish3", 35],
        ["bow", 45],
        ["bucketEmpty1", 45],
        ["bucketEmpty2", 45],
        ["bucketEmpty3", 45],
        ["bucketFill1", 45],
        ["bucketFill2", 45],
        ["bucketFill3", 45],
        ["bullet_shell_bounce_general_07", 8],
        ["bullet_shell_bounce_general_08", 8],
        ["burp", 45],
        ["cameraShutter", 36],
        ["cannonFire1", 39],
        ["cannonFire2", 39],
        ["cannonFire3", 39],
        ["carCrash", 1],
        ["carDoorClose", 1],
        ["carDoorOpen", 1],
        ["carDriveLoop", 1],
        ["carEngineStart", 1],
        ["carHorn", 1],
        ["carIdleLoop", 1],
        ["carLockChirp", 1],
        ["cashRegister", 40],
        ["catHiss1", 16],
        ["catHiss2", 16],
        ["catHiss3", 16],
        ["catHiss4", 16],
        ["catHurt1", 16],
        ["catHurt2", 16],
        ["catHurt3", 16],
        ["catMeow1", 16],
        ["catMeow2", 16],
        ["catMeow3", 16],
        ["catMeow4", 16],
        ["catMeow5", 16],
        ["caughtFish", 6],
        ["chestClose", 45],
        ["chestOpen", 45],
        ["cloth1", 4],
        ["cloth2", 4],
        ["cloth3", 4],
        ["cloth4", 4],
        ["coinsDrop", 36],
        ["cowHurt1", 17],
        ["cowMoo1", 17],
        ["cowMoo2", 17],
        ["cowMoo3", 17],
        ["croneAttack1", 18],
        ["croneHurt1", 18],
        ["croneIdle1", 18],
        ["crowdAmbience", 2],
        ["crowdCheer", 2],
        ["crowdMurmur", 52],
        ["cryptWhoosh", 3],
        ["deerGrunt1", 19],
        ["deerHurt1", 19],
        ["dogBark1", 20],
        ["dogBark2", 20],
        ["dogBark3", 20],
        ["dogGrowl1", 20],
        ["dogGrowl2", 20],
        ["dogGrowl3", 20],
        ["dogHurt1", 20],
        ["dogHurt2", 20],
        ["doorClose", 45],
        ["doorClose2", 45],
        ["doorKnock", 3],
        ["doorOpen-bloxd1", 45],
        ["doorOpen-bloxd2", 45],
        ["doorbell", 52],
        ["drink", 45],
        ["drumSwish1", 35],
        ["drumSwish2", 35],
        ["eat1", 45],
        ["equip_leather1", 45],
        ["exp_collect", 41],
        ["exp_levelup", 41],
        ["extinguisherSpray", 5],
        ["fallsmall", 42],
        ["fennecYip1", 21],
        ["fennecYip2", 21],
        ["fennecYip3", 21],
        ["fireAlarmBell", 5],
        ["fireBurn", 43],
        ["fireCrackle", 5],
        ["fireTruckHorn", 5],
        ["firecracker1", 44],
        ["firecracker2", 44],
        ["firecracker3", 44],
        ["firecracker4", 44],
        ["futureStrangePulse", 3],
        ["game_start_countdown_01", 7],
        ["game_start_countdown_02", 7],
        ["game_start_countdown_03", 7],
        ["game_start_countdown_final", 7],
        ["gateCreak", 52],
        ["glass1", 4],
        ["glass2", 4],
        ["glass3", 4],
        ["golemGrunt1", 22],
        ["golemGrunt2", 22],
        ["gorillaIdle1", 23],
        ["gorillaIdle2", 23],
        ["gorillaIdle3", 23],
        ["gorillaIdle4", 23],
        ["gorillaRoar1", 23],
        ["grass1", 4],
        ["grass2", 4],
        ["grass3", 4],
        ["grass4", 4],
        ["gravel1", 4],
        ["gravel2", 4],
        ["gravel3", 4],
        ["gravel4", 4],
        ["handcuffsLock", 37],
        ["harp_pling", 35],
        ["hat", 35],
        ["hauntedHorrorImpact", 3],
        ["headshot_04", 8],
        ["headshot_06", 8],
        ["headshot_08", 8],
        ["headshot_11", 8],
        ["hit1", 50],
        ["hit2", 50],
        ["hit3", 50],
        ["hoeTill1", 45],
        ["hoeTill2", 45],
        ["hoeTill3", 45],
        ["hoeTill4", 45],
        ["horrorAccent1", 3],
        ["horrorFright", 3],
        ["horrorMaleDrone", 3],
        ["horseHurt1", 24],
        ["horseHurt2", 24],
        ["horseIdle1", 24],
        ["horseIdle2", 24],
        ["horseIdle3", 24],
        ["indicatorTick", 1],
        ["intensiveRainLoop", 3],
        ["jobComplete", 36],
        ["keysJingle", 52],
        ["kidsPlaying", 52],
        ["knightGrunt1", 25],
        ["knightGrunt2", 25],
        ["knightGrunt3", 25],
        ["laugh1", 46],
        ["laugh2", 46],
        ["laugh3", 46],
        ["lavaEnter", 14],
        ["lavaExit", 14],
        ["lavaFlow", 0],
        ["lavaNear", 14],
        ["lavaPop1", 14],
        ["lavaPop2", 14],
        ["lavaPop3", 14],
        ["levelup", 35],
        ["lowDrum1", 35],
        ["lowDrum2", 35],
        ["lowDrum3", 35],
        ["magicAccent1", 47],
        ["magicAccent2", 47],
        ["magicAccent3", 47],
        ["magicAccent4", 47],
        ["messageReceive", 36],
        ["metalDoorKnock", 3],
        ["ominousBellHit", 3],
        ["parkBirds", 52],
        ["phoneNotify", 36],
        ["phoneTap", 36],
        ["phoneVibrate", 36],
        ["pickUp", 4],
        ["pigHurt1", 26],
        ["pigHurt2", 26],
        ["pigHurt3", 26],
        ["pigOink1", 26],
        ["pigOink2", 26],
        ["pigOink3", 26],
        ["pigOink4", 26],
        ["pigOink5", 26],
        ["pistol_cock_01", 9],
        ["pistol_cock_02", 9],
        ["pistol_cock_03", 9],
        ["pistol_cock_06", 9],
        ["pistol_magazine_load_01", 9],
        ["pistol_magazine_load_02", 9],
        ["pistol_magazine_load_03", 9],
        ["pistol_magazine_unload_01", 9],
        ["pistol_magazine_unload_02", 9],
        ["pistol_magazine_unload_03", 9],
        ["pistol_shot_01", 9],
        ["pistol_shot_02", 9],
        ["pistol_shot_03", 9],
        ["pistol_shot_04", 9],
        ["pistol_shot_05", 9],
        ["pulseFromTheDark", 3],
        ["radioBeep", 37],
        ["radioChatter", 37],
        ["rainLoop", 53],
        ["rainOnRoofLoop", 53],
        ["reaverAttack1", 27],
        ["reaverAttack2", 27],
        ["reaverAttack3", 27],
        ["reaverGrunt1", 27],
        ["reaverGrunt2", 27],
        ["reaverGrunt3", 27],
        ["reel", 6],
        ["refereeWhistle", 2],
        ["reverseBeep", 1],
        ["rifle_cock_01", 10],
        ["rifle_cock_02", 10],
        ["rifle_magazine_load_01", 10],
        ["rifle_magazine_load_02", 10],
        ["rifle_magazine_load_03", 10],
        ["rifle_magazine_unload_01", 10],
        ["rifle_magazine_unload_02", 10],
        ["rifle_magazine_unload_04", 10],
        ["rifle_shot_01", 10],
        ["rifle_shot_02", 10],
        ["rifle_shot_03", 10],
        ["rifle_shot_04", 10],
        ["rocketEngineLoop", 51],
        ["rpgBeltCloth1", 49],
        ["rpgBeltCloth2", 49],
        ["rpgBeltHandle1", 49],
        ["rpgBeltHandle2", 49],
        ["rpgBookClose", 49],
        ["rpgBookFlip1", 49],
        ["rpgBookFlip2", 49],
        ["rpgBookFlip3", 49],
        ["rpgBookOpen", 49],
        ["rpgBookPlace1", 49],
        ["rpgBookPlace2", 49],
        ["rpgBookPlace3", 49],
        ["rpgChop", 49],
        ["rpgCloth1", 49],
        ["rpgCloth2", 49],
        ["rpgCloth3", 49],
        ["rpgCloth4", 49],
        ["rpgCreak1", 49],
        ["rpgCreak2", 49],
        ["rpgCreak3", 49],
        ["rpgDoorClose1", 49],
        ["rpgDoorClose2", 49],
        ["rpgDoorClose3", 49],
        ["rpgDoorClose4", 49],
        ["rpgDoorOpen1", 49],
        ["rpgDoorOpen2", 49],
        ["rpgDrawKnife1", 49],
        ["rpgDrawKnife2", 49],
        ["rpgDrawKnife3", 49],
        ["rpgDropLeather", 49],
        ["rpgFootstep00", 49],
        ["rpgFootstep01", 49],
        ["rpgFootstep02", 49],
        ["rpgFootstep03", 49],
        ["rpgFootstep04", 49],
        ["rpgFootstep05", 49],
        ["rpgFootstep06", 49],
        ["rpgFootstep07", 49],
        ["rpgFootstep08", 49],
        ["rpgFootstep09", 49],
        ["rpgHandleCoins1", 49],
        ["rpgHandleCoins2", 49],
        ["rpgHandleSmallLeather1", 49],
        ["rpgHandleSmallLeather2", 49],
        ["rpgKnifeSlice1", 49],
        ["rpgKnifeSlice2", 49],
        ["rpgMetalClick", 49],
        ["rpgMetalLatch", 49],
        ["rpgMetalPot1", 49],
        ["rpgMetalPot2", 49],
        ["rpgMetalPot3", 49],
        ["runningSteps", 37],
        ["sand1", 4],
        ["sand2", 4],
        ["sand3", 4],
        ["sand4", 4],
        ["seatbeltClick", 1],
        ["semiAuto_cock_01", 11],
        ["semiAuto_cock_02", 11],
        ["semiAuto_cock_03", 11],
        ["semiAuto_cock_04", 11],
        ["semiAuto_cock_05", 11],
        ["semiAuto_first_shot_01", 11],
        ["semiAuto_magazine_load_01", 11],
        ["semiAuto_magazine_load_02", 11],
        ["semiAuto_magazine_load_03", 11],
        ["semiAuto_magazine_load_04", 11],
        ["semiAuto_magazine_load_05", 11],
        ["semiAuto_magazine_unload_01", 11],
        ["semiAuto_magazine_unload_02", 11],
        ["semiAuto_magazine_unload_03", 11],
        ["semiAuto_magazine_unload_04", 11],
        ["semiAuto_shot_01", 11],
        ["semiAuto_shot_02", 11],
        ["semiAuto_shot_03", 11],
        ["semiAuto_shot_04", 11],
        ["semiAuto_shot_05", 11],
        ["semiAuto_shot_06", 11],
        ["semiAuto_shot_07", 11],
        ["semiAuto_shot_08", 11],
        ["semiAuto_tail_only_shot_01", 11],
        ["sheepBaa1", 28],
        ["sheepBaa2", 28],
        ["sheepBaa3", 28],
        ["sheepBaa4", 28],
        ["sheepHurt1", 28],
        ["shopDoorbell", 52],
        ["shotgun_cock_01", 12],
        ["shotgun_cock_02", 12],
        ["shotgun_cock_03", 12],
        ["shotgun_cock_04", 12],
        ["shotgun_cock_05", 12],
        ["shotgun_load_bullet_01", 12],
        ["shotgun_load_bullet_02", 12],
        ["shotgun_load_bullet_03", 12],
        ["shotgun_load_bullet_04", 12],
        ["shotgun_load_bullet_05", 12],
        ["shotgun_load_bullet_06", 12],
        ["shotgun_load_bullet_07", 12],
        ["shotgun_load_bullet_08", 12],
        ["shotgun_shot_01", 12],
        ["shotgun_shot_02", 12],
        ["shotgun_shot_03", 12],
        ["shotgun_shot_04", 12],
        ["sirenChirp", 37],
        ["sirenWail", 37],
        ["sirenYelp", 37],
        ["skeletonRattle1", 29],
        ["skeletonRattle2", 29],
        ["skeletonRattle3", 29],
        ["skeletonRattle4", 29],
        ["snare", 35],
        ["snow1", 4],
        ["snow2", 4],
        ["snow3", 4],
        ["snow4", 4],
        ["sonarBeep", 35],
        ["splash1", 48],
        ["stagGrunt1", 30],
        ["stagHurt1", 30],
        ["stalkerAttack1", 31],
        ["stalkerIdle1", 31],
        ["step_cloth1", 50],
        ["step_cloth2", 50],
        ["step_cloth3", 50],
        ["step_cloth4", 50],
        ["step_grass1", 50],
        ["step_grass2", 50],
        ["step_grass3", 50],
        ["step_grass4", 50],
        ["step_grass5", 50],
        ["step_gravel1", 50],
        ["step_gravel2", 50],
        ["step_gravel3", 50],
        ["step_gravel4", 50],
        ["step_sand2", 50],
        ["step_sand3", 50],
        ["step_sand4", 50],
        ["step_sand5", 50],
        ["step_snow1", 50],
        ["step_snow2", 50],
        ["step_snow3", 50],
        ["step_snow4", 50],
        ["step_stone1", 50],
        ["step_stone2", 50],
        ["step_stone3", 50],
        ["step_stone4", 50],
        ["step_stone5", 50],
        ["step_stone6", 50],
        ["step_wood1", 50],
        ["step_wood2", 50],
        ["step_wood3", 50],
        ["step_wood4", 50],
        ["step_wood5", 50],
        ["step_wood6", 50],
        ["stone1", 4],
        ["stone2", 4],
        ["stone3", 4],
        ["stone4", 4],
        ["stunZap", 37],
        ["submachine_cock_01", 13],
        ["submachine_cock_02", 13],
        ["submachine_cock_03", 13],
        ["submachine_cock_04", 13],
        ["submachine_first_shot_01", 13],
        ["submachine_magazine_load_01", 13],
        ["submachine_magazine_load_02", 13],
        ["submachine_magazine_load_03", 13],
        ["submachine_magazine_load_04", 13],
        ["submachine_magazine_unload_01", 13],
        ["submachine_magazine_unload_02", 13],
        ["submachine_magazine_unload_03", 13],
        ["submachine_shot_01", 13],
        ["submachine_shot_02", 13],
        ["submachine_shot_03", 13],
        ["submachine_shot_04", 13],
        ["submachine_shot_05", 13],
        ["submachine_shot_06", 13],
        ["submachine_shot_07", 13],
        ["submachine_shot_08", 13],
        ["submachine_shot_09", 13],
        ["submachine_tail_only_shot_01", 13],
        ["successfulBowHit", 45],
        ["suspenseRiser", 3],
        ["sweep6", 50],
        ["thunderRain", 53],
        ["tillPurchase", 36],
        ["trapdoorOpen", 45],
        ["trumpetFlare", 35],
        ["trumpetNote1", 35],
        ["trumpetNote2", 35],
        ["trumpetNote3", 35],
        ["tyreScreech", 1],
        ["uiClick", 36],
        ["vanIdleLoop", 1],
        ["warperGrunt1", 32],
        ["warperGrunt2", 32],
        ["warperGrunt3", 32],
        ["warperGrunt4", 32],
        ["warperGrunt5", 32],
        ["warperPhase1", 32],
        ["warperPhase2", 32],
        ["waterBubble1", 14],
        ["waterBubble2", 14],
        ["waterBubble3", 14],
        ["waterDive", 14],
        ["waterEnter1", 14],
        ["waterEnter2", 14],
        ["waterMove", 14],
        ["waterSwim1", 14],
        ["waterSwim2", 14],
        ["waterSwim3", 14],
        ["waterSwim4", 14],
        ["waterUnder", 14],
        ["whistle", 37],
        ["wood1", 4],
        ["wood2", 4],
        ["wood3", 4],
        ["wood4", 4],
        ["wraithGrunt1", 33],
        ["wraithGrunt2", 33],
        ["wraithHurt", 33],
        ["zapAccent1", 3],
        ["zapAccent2", 3]
      ],
      GX = fX.map((II => {
        let [LI] = II;
        return LI
      })),
      uX = Uint8Array.from(fX, (II => {
        let [, LI] = II;
        return LI
      })),
      yX = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      TX = 8,
      HX = [
        [20, 3],
        [23, 3],
        [26, 2],
        [30, 3],
        [57, 4],
        [83, 2],
        [86, 2],
        [115, 3],
        [125, 4],
        [129, 4],
        [137, 4],
        [171, 3],
        [198, 4],
        [202, 3],
        [205, 3],
        [208, 5],
        [227, 2],
        [229, 3],
        [232, 3],
        [235, 4],
        [292, 4],
        [297, 5],
        [303, 5],
        [308, 4],
        [312, 8],
        [327, 5],
        [332, 8],
        [340, 4],
        [352, 4],
        [362, 4],
        [366, 5],
        [371, 4],
        [375, 4],
        [379, 4],
        [383, 6],
        [389, 6],
        [395, 4],
        [400, 4],
        [405, 4],
        [409, 3],
        [412, 9],
        [442, 3],
        [446, 2],
        [449, 4],
        [455, 4]
      ];
    var vX = eI(13274),
      cX = eI(38895),
      JX = eI(1615),
      BX = eI(42411);
    const hX = "waterEnter",
      pX = "waterDive",
      zX = "waterSwim",
      dX = "waterUnder",
      CX = "waterMove",
      wX = "waterBubble",
      mX = [dX, CX],
      UX = [hX, pX, zX, wX, ...mX];

    function sX(II, LI) {
      const eI = II.getDurationMs();
      return eI > 0 ? II.loudness * Math.max(0, 1 - (LI - II.startMs) / eI) : 0
    }
    class WX {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = II, this.maxPerGroup = LI, this.voices = []
      }
      admit(II) {
        if (this.voices = this.voices.filter((II => II.isAlive())), null !== II.group) {
          const LI = this.voices.filter((LI => LI.group === II.group));
          if (LI.length >= this.maxPerGroup && !this.dropLeastWorth(LI, II)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, II)) && (this.voices.push(II), !0)
      }
      dropLeastWorth(II, LI) {
        let eI = null,
          AI = 1 / 0;
        for (const XI of II) {
          if (!XI.canStop()) continue;
          const II = sX(XI, LI.startMs);
          II < AI && (eI = XI, AI = II)
        }
        return !(!eI || LI.loudness < AI) && (this.voices.splice(this.voices.indexOf(eI), 1), eI.stop(), !0)
      }
    }
    class FX {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IX.f;
        this.sound = II, this.onError = LI, this.idle = eI, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = II => {
          this.cancelIdle = null;
          try {
            if (II.timeRemaining() >= 1) {
              let II = this.queue.shift();
              for (; void 0 !== II && !this.load(II);) II = this.queue.shift()
            }
          } catch (LI) {
            this.onError(LI)
          } finally {
            this.schedule()
          }
        }
      }
      preload(II) {
        const LI = [...II].sort(((II, LI) => II - LI));
        for (const eI of LI) this.asked.has(eI) || (this.asked.add(eI), this.queue.push(eI));
        this.schedule()
      }
      cancel() {
        var II;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (II = this.cancelIdle) || void 0 === II || II.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(II) {
        const LI = this.sound(II, !1),
          eI = this.sound(II, !0),
          [AI, XI] = "unloaded" === LI.state() && "unloaded" !== eI.state() ? [eI, LI] : [LI, eI],
          aI = this.gen,
          KI = () => {
            try {
              aI === this.gen && "unloaded" === XI.state() && XI.load()
            } catch (II) {
              this.onError(II)
            }
          },
          SI = AI.state();
        return "unloaded" === SI ? (AI.once("load", KI), AI.load(), !0) : "unloaded" === XI.state() && ("loading" === SI ? (AI.once("load", KI), !1) : (XI.load(), !0))
      }
    }
    var lX = eI(44105);

    function nX(II) {
      var LI;
      const eI = function(II) {
        let LI = 0,
          eI = GX.length;
        for (; LI < eI;) {
          const AI = LI + eI >>> 1;
          GX[AI] < II ? LI = AI + 1 : eI = AI
        }
        return LI
      }(II);
      if ("" === II || null === (LI = GX[eI]) || void 0 === LI || !LI.startsWith(II)) return null;
      if (GX[eI] === II) return [eI, 1];
      let AI = eI + 1;
      for (; AI < GX.length && GX[AI].startsWith(II);) AI++;
      return [eI, AI - eI]
    }

    function DX(II) {
      let [LI, eI] = II, AI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === eI ? LI : LI + Math.floor(AI() * eI)
    }

    function OX(II) {
      for (const LI of HX)
        if (LI[0] <= II && II < LI[0] + LI[1]) return LI;
      return null
    }

    function MX(II) {
      const LI = [];
      for (const eI of II) {
        const II = nX(eI);
        if (null !== II)
          for (let eI = II[0]; eI < II[0] + II[1]; eI++) LI.push(eI)
      }
      return LI
    }

    function NX(II) {
      const LI = [];
      for (let eI = 0; eI < uX.length; eI++) uX[eI] === II && LI.push(eI);
      return LI
    }
    const ZX = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      jX = Ze.i.kH * Ze.i.playerEyeToHeightRatio,
      QX = [0, 0, -1, 0, 1, 0],
      iX = SX.indexOf("note");

    function VX(II) {
      return II >= 0 ? Math.min(1, II) : 0
    }
    class EX {
      constructor(II, LI, eI, AI, XI) {
        this.group = II, this.loudness = LI, this.startMs = eI, this.howl = AI, this.host = XI, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const II = this.host.alive(this.id);
        return II ? 1e3 * this.howl.duration(this.id) / II.rate : 0
      }
      isAlive() {
        return void 0 !== this.host.alive(this.id)
      }
      canStop() {
        return this.isAlive() && (this.direct || this.host.started(this.id)) && this.howl.playing(this.id) && !this.howl._playLock
      }
      stop() {
        this.host.drop(this.id)
      }
    }
    class xX {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          AI = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = II, this.listener = LI, this.now = eI, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new WX, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: II => this.aliveVoice(II),
          started: II => this.started.has(II),
          drop: II => {
            var LI;
            null === (LI = this.live.get(II)) || void 0 === LI || LI.howl.stop(II), this.forget(II)
          }
        }, this.handlers = {
          playSound: (II, LI, eI, AI, XI, aI, KI, SI, fI) => {
            if (AI >= GX.length) return;
            const GI = 0 !== (XI & hI.se.Loop);
            (0, JX.q)("audio") && GX[AI].startsWith("water") && (0, JX.l)("audio", `water: play ${GX[AI]} volume ${KI.toFixed(2)}${GI?" loop":""}${XI&hI.se.TwoD?"":" spatial (not the local player's)"}`), XI & hI.se.TwoD ? this.start(AI, !1, KI, aI, SI, GI, OX(AI)) : this.startSpatial(AI, KI, aI, SI, GI, II, LI, eI, fI, this.earDistSq(II, LI, eI), OX(AI))
          },
          soundPos: (II, LI, eI, AI) => {
            const XI = this.core.get(AI);
            var aI;
            void 0 !== XI && (null === (aI = this.live.get(XI)) || void 0 === aI || aI.howl.pos(eI, LI, II, XI))
          },
          soundSet: (II, LI, eI, AI) => {
            const XI = this.core.get(II),
              aI = void 0 === XI ? void 0 : this.live.get(XI);
            void 0 !== XI && aI && (this.setRel(XI, LI), aI.rate = eI, aI.howl.rate(eI, XI), aI.spatial && aI.howl.pannerAttr({
              refDistance: AI
            }, XI))
          },
          soundFade: (II, LI, eI, AI) => {
            const XI = this.core.get(II);
            void 0 !== XI && this.fade(XI, LI, eI, 0 !== (AI & hI.oe.StopAfter))
          },
          soundStop: II => {
            const LI = this.core.get(II);
            var eI;
            void 0 !== LI && (null === (eI = this.live.get(LI)) || void 0 === eI || eI.howl.stop(LI), this.forget(LI))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new FX(((II, LI) => this.howl(II, LI)), (II => {
          this.errors++, console.error("Audio preload failed", II)
        }), AI)
      }
      preload(II) {
        this.loader.preload(II)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let II = 0; II < GX.length; II++) {
          if (cX.d.has(SX[uX[II]])) continue;
          const LI = [];
          for (const eI of [!1, !0]) {
            const AI = YX(II, eI),
              XI = this.howls.get(AI);
            void 0 !== XI && "loading" !== XI.state() && LI.push({
              key: AI,
              howl: XI
            })
          }
          if (LI.some((II => {
              let {
                howl: LI
              } = II;
              return "loaded" === LI.state()
            })))
            for (const {
                key: II,
                howl: eI
              }
              of LI) this.howls.delete(II), "loaded" === eI.state() ? (0, vX.f)(eI) : eI.unload()
        }
      }
      onAudioEvent(II, LI, eI, AI) {
        if (II < hI.r.PlaySound || II > hI.r.SoundReset) return !1;
        try {
          return (0, hI.ze)(II, LI, eI, AI, this.handlers)
        } catch (XI) {
          return this.errors++, console.error("Audio event failed", XI), !0
        }
      }
      applyListener(II) {
        const LI = 0 !== hI.y.underwater(II, 0);
        LI !== this.underwater && (this.underwater = LI, this.listener.muffle(LI));
        const eI = 0 !== hI.y.waterNear(II, 0);
        if (eI !== this.waterNear && (this.waterNear = eI, eI)) try {
          for (const II of MX(mX)) {
            const LI = this.howl(II, !1);
            "unloaded" === LI.state() && LI.load()
          }
        } catch (aI) {
          this.errors++, console.error("Audio preload failed", aI)
        }
        const AI = this.nextPose;
        for (let KI = 0; KI < 3; KI++) AI[2 - KI] = hI.y.listener(II, 0, KI), AI[5 - KI] = hI.y.forward(II, 0, KI), AI[8 - KI] = hI.y.up(II, 0, KI);
        0 === AI[3] && 0 === AI[4] && 0 === AI[5] && AI.set(this.posed ? this.pose.subarray(3) : QX, 3);
        for (let KI = 0; KI < 9; KI++)
          if (!Number.isFinite(AI[KI])) return;
        const XI = this.pose;
        if (this.posed) {
          let II = !0;
          for (let LI = 0; LI < 9 && II; LI++) II = AI[LI] === XI[LI];
          if (II) return
        }
        this.listener.apply(AI) && (XI.set(AI), this.posed = !0)
      }
      playGame(II, LI, eI, AI, XI, aI, KI) {
        const SI = nX(II);
        if (null === SI) return lX.d;
        const fI = DX(SI),
          GI = SI[1] > 1 ? SI : null;
        if (!eI) {
          const {
            howl: II,
            id: eI
          } = this.start(fI, !1, LI, 0, 1, KI, GI);
          return this.gameSound(II, eI, !1)
        }
        const uI = eI[0],
          yI = eI[1] + jX,
          TI = eI[2];
        if (!Number.isFinite(uI) || !Number.isFinite(yI) || !Number.isFinite(TI)) return lX.d;
        let HI;
        if (AI) {
          const II = uI - AI[0],
            LI = yI - AI[1],
            eI = TI - AI[2];
          if (HI = II * II + LI * LI + eI * eI, HI > XI * XI) return lX.d
        } else HI = this.earDistSq(uI, yI, TI);
        const vI = this.startSpatial(fI, LI, 0, 1, KI, uI, yI, TI, aI, HI, GI);
        return vI ? this.gameSound(vI.howl, vI.id, !0) : lX.d
      }
      setMaster(II, LI) {
        this.level = VX(II);
        const eI = LI ? this.level : 0;
        if (eI !== this.master) {
          this.master = eI;
          for (const [II, LI] of this.live) LI.fadeMs = 0, LI.gain = LI.rel * this.master, (0, vX.d)(LI.howl, LI.gain, II)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const LI of [...this.core.values()]) {
          var II;
          null === (II = this.live.get(LI)) || void 0 === II || II.howl.stop(LI)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [II, LI] of [...this.live]) LI.howl.stop(II), this.forget(II);
        this.core.clear()
      }
      gameSound(II, LI, eI) {
        const AI = {
          stop: () => (this.live.has(LI) && II.stop(LI), AI),
          fade: (II, eI, XI) => {
            var aI, KI;
            const SI = this.level > 0 ? eI / this.level : eI > 0 && null !== (aI = null === (KI = this.live.get(LI)) || void 0 === KI ? void 0 : KI.rel) && void 0 !== aI ? aI : 0;
            return this.fade(LI, SI, XI, !1), AI
          },
          rate: eI => {
            const XI = this.live.get(LI);
            return XI && (XI.rate = function(II) {
              return II > 0 && II < 1 / 0 ? II : 1
            }(eI), II.rate(XI.rate, LI)), AI
          },
          getVolume: () => {
            var II, eI;
            return (null !== (II = null === (eI = this.live.get(LI)) || void 0 === eI ? void 0 : eI.rel) && void 0 !== II ? II : 0) * this.level
          },
          getRelativeVolume: () => {
            var II, eI;
            return null !== (II = null === (eI = this.live.get(LI)) || void 0 === eI ? void 0 : eI.rel) && void 0 !== II ? II : 0
          },
          setRelativeVolume: II => (this.setRel(LI, II), AI),
          setPannerAttr: XI => {
            if (eI && this.live.has(LI)) {
              const eI = {
                ...ZX,
                refDistance: 3
              };
              for (const [II, LI] of Object.entries(XI)) "number" !== typeof LI && "string" !== typeof LI || (eI[II] = LI);
              II.pannerAttr({
                coneOuterAngle: eI.coneOuterAngle
              }, LI), II.pannerAttr(eI, LI)
            }
            return AI
          },
          setPosition: XI => (eI && this.live.has(LI) && Number.isFinite(XI[0] + XI[1] + XI[2]) && II.pos(XI[2], XI[1], XI[0], LI), AI),
          setMuffle: eI => (this.live.has(LI) && this.listener.muffleSound(II, LI, eI), AI)
        };
        return AI
      }
      startSpatial(II, LI, eI, AI, XI, aI, KI, SI, fI, GI, uI) {
        const yI = this.howl(II, !0);
        let TI = null;
        if (!XI) {
          if (this.failed.has(yI)) return null;
          const eI = uX[II] === iX ? null : (HI = GX[II]).replace(/[_\-\s]*\d+$/, "") || HI,
            AI = function(II, LI, eI) {
              return eI <= 0 ? 0 : II * eI / Math.max(LI, eI)
            }(VX(LI), Math.sqrt(GI), fI);
          if (TI = new EX(eI, AI, this.now(), yI, this.voiceHost), !this.voices.admit(TI)) return null
        }
        var HI;
        this.loadOnFirstPlay(yI, uI, !0);
        const vI = function(II, LI, eI, AI, XI) {
          if ("loaded" !== II.state() || 0 !== II._queue.length || !Number.isFinite(LI + eI + AI)) return XI();
          II._pos = [AI, eI, LI];
          try {
            return XI()
          } finally {
            II._pos = null
          }
        }(yI, aI, KI, SI, (() => this.start(II, !0, LI, eI, AI, XI, uI)));
        return TI && (TI.id = vI.id, TI.direct = "loaded" === yI.state() && !yI._playLock), yI.pannerAttr({
          coneOuterAngle: 360
        }, vI.id), yI.pannerAttr({
          ...ZX,
          refDistance: fI
        }, vI.id), yI.pos(SI, KI, aI, vI.id), !XI && this.posed && (0, BX.i)() && (0, BX.f)(SX[uX[II]], GX[II], aI - this.pose[2], SI - this.pose[0]), vI
      }
      aliveVoice(II) {
        const LI = this.live.get(II);
        if (!LI) return;
        const eI = LI.howl._soundById(II);
        if (eI && !eI._ended) return LI;
        this.forget(II)
      }
      earDistSq(II, LI, eI) {
        if (!this.posed) return 0;
        const AI = II - this.pose[2],
          XI = LI - this.pose[1],
          aI = eI - this.pose[0];
        return AI * AI + XI * XI + aI * aI
      }
      start(II, LI, eI, AI, XI, aI, KI) {
        const SI = VX(eI),
          fI = this.howl(II, LI);
        this.loadOnFirstPlay(fI, KI, LI);
        const GI = fI.play(vX.c),
          uI = SI * this.master;
        return (0, vX.d)(fI, uI, GI), this.live.set(GI, {
          howl: fI,
          rel: SI,
          gain: uI,
          fadeFrom: uI,
          fadeAt: 0,
          fadeMs: 0,
          rate: XI,
          handle: AI,
          spatial: LI,
          stopTimer: void 0
        }), 0 !== AI && this.core.set(AI, GI), 1 !== XI && fI.rate(XI, GI), aI && fI.loop(!0, GI), {
          howl: fI,
          id: GI
        }
      }
      loadOnFirstPlay(II, LI, eI) {
        "unloaded" === II.state() && (II.load(), null !== LI && this.loadPick(LI, eI))
      }
      loadPick(II, LI) {
        let [eI, AI] = II;
        for (let aI = eI; aI < eI + AI; aI++) {
          var XI;
          const II = this.howl(aI, LI);
          "unloaded" === II.state() && "loading" !== (null === (XI = this.howls.get(YX(aI, !LI))) || void 0 === XI ? void 0 : XI.state()) && II.load()
        }
      }
      howl(II, LI) {
        const eI = YX(II, LI);
        let AI = this.howls.get(eI);
        if (!AI) {
          const XI = this.createHowl(GX[II], LI);
          XI.on("end", (II => {
            XI.loop(II) || this.forget(II)
          })), XI.on("stop", (II => {
            this.forget(II)
          })), XI.on("play", (II => {
            this.live.has(II) && this.started.add(II)
          })), XI.on("loaderror", (II => {
            if ("loaded" !== XI.state()) {
              this.failed.add(XI);
              for (const [II, LI] of this.live) LI.howl === XI && this.forget(II)
            } else "number" === typeof II && this.forget(II)
          })), this.howls.set(eI, XI), AI = XI
        }
        return AI
      }
      setRel(II, LI) {
        const eI = this.live.get(II);
        eI && (rX(eI), eI.fadeMs = 0, eI.rel = VX(LI), eI.gain = eI.rel * this.master, (0, vX.d)(eI.howl, eI.gain, II))
      }
      fade(II, LI, eI, AI) {
        const XI = this.live.get(II);
        if (!XI) return;
        rX(XI);
        const {
          howl: aI
        } = XI, KI = this.gainNow(XI);
        XI.rel = VX(LI), XI.gain = XI.rel * this.master;
        const SI = eI > 0 ? Math.min(eI, 65535) : 0,
          fI = "loaded" !== aI.state() || aI._playLock,
          GI = 0 === SI || KI === XI.gain || fI && aI._queue.some((II => "fade" === II.event));
        XI.fadeMs = GI ? 0 : SI, GI ? (0, vX.d)(aI, XI.gain, II) : (XI.fadeFrom = KI, XI.fadeAt = this.now(), aI.fade(KI, XI.gain, SI, II)), AI && (GI ? aI.stop(II) : XI.stopTimer = setTimeout((() => {
          XI.stopTimer = void 0, aI.stop(II)
        }), SI))
      }
      gainNow(II) {
        if (II.fadeMs > 0) {
          const LI = (this.now() - II.fadeAt) / II.fadeMs;
          if (LI < 1) return II.fadeFrom + (II.gain - II.fadeFrom) * Math.max(0, LI);
          II.fadeMs = 0
        }
        return II.gain
      }
      forget(II) {
        this.started.delete(II);
        const LI = this.live.get(II);
        LI && (rX(LI), this.live.delete(II), 0 !== LI.handle && this.core.get(LI.handle) === II && this.core.delete(LI.handle))
      }
    }

    function YX(II, LI) {
      return 2 * II + (LI ? 1 : 0)
    }

    function rX(II) {
      void 0 !== II.stopTimer && (clearTimeout(II.stopTimer), II.stopTimer = void 0)
    }
    var RX = eI(43913);

    function qX(II, LI) {
      return LI.set(II), LI
    }
    class tX {
      constructor(II, LI, eI, AI) {
        this.key = II, this.model = LI, this.host = AI, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.oN = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.Av = !1, this.capacity = Math.max(1, Math.ceil(eI)), this.records = new Float32Array(this.capacity * oe.e), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * hI.wc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(AI.cmd())
      }
      setOrigin(II, LI, eI) {
        this.origin[0] = II, this.origin[1] = LI, this.origin[2] = eI
      }
      markDirty(II) {
        !this.Av && II >= 0 && II < this.capacity && II < hI.wc.Max && this.mD(II, II + 1)
      }
      commit(II) {
        if (this.Av) return;
        (II = Math.min(Math.max(Math.floor(II), 0), this.capacity, hI.wc.Max)) > this.count && this.mD(this.count, II), this.count = II;
        const {
          origin: LI,
          sentOrigin: eI,
          dirtyList: AI
        } = this, XI = this.oN !== II, aI = eI[0] !== LI[0] || eI[1] !== LI[1] || eI[2] !== LI[2];
        if (0 === AI.length && !XI && !aI) return;
        const KI = this.host.cmd();
        if (!KI || !this.make(KI)) return;
        const SI = AI.length,
          {
            records: fI,
            tailView: GI
          } = this;
        for (let uI = 0; uI < SI; uI++) {
          const II = AI[uI],
            LI = II * oe.e,
            eI = uI * hI.wc.Bytes,
            XI = 0 !== fI[LI + oe.g] ? hI.wc.Hidden : 0;
          GI.setUint32(eI, (II | XI) >>> 0, !0), GI.setFloat32(eI + 4, fI[LI], !0), GI.setFloat32(eI + 8, fI[LI + 1], !0), GI.setFloat32(eI + 12, fI[LI + 2], !0)
        }
        if ((0, hI.ef)(KI, 0, this.key, II, LI, SI, this.tailOf(SI))) {
          for (let II = 0; II < SI; II++) this.isDirty[AI[II]] = 0;
          AI.length = 0, this.oN = II, eI[0] = LI[0], eI[1] = LI[1], eI[2] = LI[2]
        }
      }
      grow(II) {
        (II = Math.ceil(II)) <= this.capacity || this.Av || (this.records = qX(this.records, new Float32Array(II * oe.e)), this.isDirty = qX(this.isDirty, new Uint8Array(II)), this.tail = new Uint8Array(II * hI.wc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = II)
      }
      dispose() {
        this.Av || (this.Av = !0, this.host.Av(this, this.made ? this.key : null))
      }
      make(II) {
        if (!this.made && II) {
          const {
            item: LI,
            scale: eI,
            yaw: AI
          } = this.model;
          this.made = (0, hI.kf)(II, 0, this.key, LI, eI, AI)
        }
        return this.made
      }
      tailOf(II) {
        const LI = II * hI.wc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === LI || (this.tailCut = this.tail.subarray(0, LI)), this.tailCut
      }
      mD(II, LI) {
        const {
          dirtyList: eI,
          isDirty: AI
        } = this;
        for (let XI = II; XI < LI; XI++) 0 === AI[XI] && (AI[XI] = 1, eI.push(XI))
      }
    }
    var gX = eI(45220);
    const PX = new TextEncoder,
      bX = new Uint8Array(0),
      kX = [0, 0, 0];
    class oX {
      constructor(II, LI) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: II,
          serverId: LI,
          owes: II => {
            this.owing.add(II)
          },
          settled: (II, LI) => {
            this.owing.delete(II), LI && this.live.delete(II)
          }
        }
      }
      create(II, LI) {
        return function(II) {
          return vI.h.includes(II)
        }(II) ? this.add({
          lifeform: TI.i.indexOf(II)
        }, LI) : null
      }
      createCosmetic(II, LI) {
        const eI = gX.COSMETIC_MODEL_KEYS.get(II);
        return void 0 === eI ? null : this.add({
          attachment: eI
        }, LI)
      }
      add(II, LI) {
        const eI = new Ia(++this.keys, II, LI, this.host);
        return this.live.add(eI), eI
      }
      disposeAll() {
        for (const II of [...this.live]) II.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const II = this.host.cmd();
        for (const LI of this.owing)
          if (!LI.sync(II)) return
      }
    }
    class Ia {
      constructor(II, LI, eI, AI) {
        this.key = II, this.source = LI, this.scale = eI, this.host = AI, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = bX, this.perch = null, this.opacity = 1, this.owed = 1, this.Av = !1, this.sync()
      }
      setPose(II, LI) {
        this.Av || (this.feet[0] = II[0], this.feet[1] = II[1], this.feet[2] = II[2], this.yaw = LI, this.owed |= 2, this.sync())
      }
      setVisible(II) {
        this.Av || II === this.visible || (this.visible = II, this.owed |= 4, this.sync())
      }
      setClip(II) {
        this.Av || II === this.clip || (this.clip = II, this.clipBytes = null === II ? bX : PX.encode(II), this.owed |= 16, this.sync())
      }
      setPerch(II) {
        this.Av || (this.perch = II, this.owed |= 32, this.sync())
      }
      setOpacity(II) {
        !this.Av && II !== this.opacity && Number.isFinite(II) && (this.opacity = II, this.owed |= 64, this.sync())
      }
      dispose() {
        this.Av || (this.Av = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(II) ? (this.host.settled(this, this.Av), !0) : (this.host.owes(this), !1)
      }
      write(II) {
        if (!II) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, hI.qf)(II, 0, this.key, this.source.lifeform, this.scale) : (0, hI.Me)(II, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: LI,
          perch: eI
        } = this, AI = (2 & LI ? hI.ad.Pose : 0) | (4 & LI ? hI.ad.Visible : 0) | (16 & LI ? hI.ad.Clip : 0) | (32 & LI ? hI.ad.Perch : 0) | (64 & LI ? hI.ad.Opacity : 0);
        if (0 !== AI) {
          var XI, aI;
          if (!(0, hI.nf)(II, 0, this.key, AI, this.visible ? 1 : 0, eI ? 1 : 0, this.feet, this.yaw, eI ? this.host.serverId(eI.pa) : 0, null !== (XI = null === eI || void 0 === eI ? void 0 : eI.offset) && void 0 !== XI ? XI : kX, null !== (aI = null === eI || void 0 === eI ? void 0 : eI.yaw) && void 0 !== aI ? aI : 0, this.opacity, 16 & LI ? this.clipBytes : bX)) return !1;
          this.owed &= -119
        }
        if (8 & this.owed) {
          if (!(0, hI.mf)(II, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var La = eI(44260);

    function ea(II, LI, eI, AI) {
      return (0, La.b)(), (0, hI.ag)(II, LI, eI, AI)
    }
    var Aa = eI(43901),
      Xa = eI(44271);
    const aa = [0, 0, 0],
      Ka = [0, 0, 0],
      Sa = [0, 0, 0],
      fa = [0, 0, 0],
      Ga = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      ua = [0, 0, 0],
      ya = [0, 0],
      Ta = [1, 1, 1],
      Ha = 1 / 3;
    const va = IA.g;

    function ca(II) {
      const LI = IA.c[II],
        eI = LI && IA.g[LI.mainMultiblock];
      return eI && {
        main: eI,
        x: LI.compX,
        y: LI.compY,
        z: LI.compZ
      }
    }

    function Ja(II) {
      if (null === II || void 0 === II) return hI.id;
      const LI = +II;
      return Number.isInteger(LI) && LI >= -2147483648 && LI <= 2147483647 && String(LI) === String(II) ? LI : hI.id
    }

    function Ba(II, LI, eI) {
      return (0, hI.hg)(II, 0, LI, null !== eI && void 0 !== eI ? eI : Number.NaN)
    }
    class ha {
      constructor(II) {
        this.deps = II, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new oX((() => this.deps.cmd()), Ja), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * oe.h), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new tA((II => {
          const LI = this.deps.sendCmd();
          null !== LI && ea(LI, 0, Aa.e.GameCodeMessage, (0, me.e)((0, Aa.E)(II)))
        }), (() => this.deps.connectionSuspended()), RA), this.poolHost = {
          cmd: () => this.deps.cmd(),
          Av: (II, LI) => {
            this.livePools.delete(II), null !== LI && (this.owedFrees.push(LI), this.flushOwed())
          }
        }, this.api = II.api, this.live = II.live, this.chunks = II.chunks, this.items = II.items, this.tables = II.tables
      }
      isLocal(II) {
        return null !== II && void 0 !== II && +II === this.api.localId
      }
      assertLocal(II, LI) {
        if (!this.isLocal(II)) throw new Error(`Attempted to ${LI} for a player that is not the local player`)
      }
      uC(II) {
        const LI = this.api.uC(II);
        if (!LI) throw new Error(`Entity ${II} has no replicated position`);
        return LI
      }
      checkValid(II) {
        return !!this.deps.isSessionLive() && (null === II || void 0 === II || this.api.checkValid(II))
      }
      isAlive(II) {
        return !1 !== this.api.isAlive(II)
      }
      getItemStat(II, LI, eI) {
        return this.isLocal(II) || null !== II && "Player" === this.api.getEntityType(II) ? this.tables.getItemStat(LI, eI) : this.tables.getDefaultItemStat(LI, eI)
      }
      getClientOption(II, LI) {
        return this.assertLocal(II, "get a client option"), this.tables.getClientOption(LI)
      }
      openShop(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eI = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(II, "open shop"), fI.i.zy("showShopFromServer", {
          toggle: LI,
          bI: eI
        }, !0)
      }
      sendMessage(II, LI, eI) {
        this.assertLocal(II, "send a message");
        const AI = "string" === typeof LI ? [{
          str: LI,
          style: eI
        }] : LI;
        fI.i.zy("chat", {
          content: AI
        }, !0)
      }
      getEntityType(II) {
        return this.api.getEntityType(II)
      }
      getEntityName(II) {
        const LI = Ja(II);
        return LI === hI.id ? void 0 : (0, RX.h)(this.api, LI)
      }
      hasEffect(II, LI) {
        const eI = Ja(II);
        return eI !== hI.id && (0, RX.d)(this.api, eI, LI)
      }
      getMetaInfo(II) {
        return this.tables.getMetaInfo(II)
      }
      getPlayerDbId(II) {
        return this.assertLocal(II, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(II, LI, eI) {
        if (!this.chunks.dataCleared(II, LI, eI)) return (0, RX.b)(this.api, II, LI, eI)
      }
      pT(II, LI, eI, AI) {
        this.setBlockId(II, LI, eI, this.tables.getItemId(AI))
      }
      setOtherEntitySetting(II, LI, eI, AI) {
        if (!this.isLocal(II)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(hI.sd, eI)) throw new Error(`Unknown other-entity setting ${eI}`);
        const XI = hI.sd[eI],
          aI = Ja(LI);
        if (aI === hI.id || !this.deps.beforeWrite()) return;
        const KI = (0, me.e)(AI);
        if (KI.length > 16384) throw new Error(`The other-entity setting ${eI}'s value is over 16384 bytes`);
        const SI = this.api.memoryView(Uint8Array, this.api.scratch(), KI.length, "set_other_entity_setting's value");
        SI && (SI.set(KI), this.api.queries.setOtherEntitySetting(aI, XI, KI.length))
      }
      getPositionView(II) {
        return this.live.position(+II)
      }
      readDrawnPosition(II, LI) {
        return this.api.readDrawnPosition(Ja(II), LI)
      }
      getDrawnHeading(II) {
        const LI = this.drawnEntity(II);
        if (!LI) return null;
        if (1 === hI.ub.headingIsDrawn(LI, 0)) return hI.ub.heading(LI, 0);
        const eI = this.api.apiView;
        return this.isLocal(II) && 0 === (hI.u.playerFlags(eI, 0) & hI.Td.FreeCam) ? hI.u.heading(eI, 0) : null
      }
      getDrawnEyeHeight(II) {
        const LI = this.drawnEntity(II),
          eI = LI ? hI.ub.eyeHeight(LI, 0) : 0;
        return eI > 0 ? eI : null
      }
      getServerOpacity(II) {
        const LI = this.drawnEntity(II);
        return LI ? hI.ub.opacity(LI, 0) : 1
      }
      isArmourPartWorn(II, LI) {
        const eI = this.drawnEntity(II);
        return null !== eI && 0 !== (hI.ub.armourWorn(eI, 0) & 1 << TI.c.indexOf(LI))
      }
      drawnEntity(II) {
        const LI = Ja(II);
        return LI === hI.id || this.api.queries.directorEntity(LI) < hI.ub.BYTES ? null : this.api.scratchData(hI.ub.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(II) {
        const LI = Ja(II);
        return LI !== hI.id && 1 === this.api.queries.entityDrawn(LI)
      }
      getPlayerIds() {
        return Xa.c.ids()
      }
      getPlayerCosmetics(II) {
        var LI;
        return null !== (LI = (0, Xa.d)(II)) && void 0 !== LI ? LI : null
      }
      getLocalPlayerMovement() {
        const II = hI.u.playerFlags(this.api.apiView, 0);
        return 0 === (II & hI.Td.Replay) && this.api.readDrawnPosition(this.api.localId, Sa) ? {
          onGround: 0 !== (II & hI.Td.OnGround),
          jumpHeld: 0 !== (II & hI.Td.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return !iA(II = this.deps.localPhysicsType()) && II !== nI.m.SLEEPING;
        var II
      }
      tV(II) {
        return this.isLocal(II) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var II, LI;
        return "Gun" === (null === (II = this.aliveHeld()) || void 0 === II || null === (LI = II.typeObj) || void 0 === LI ? void 0 : LI.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var II, LI;
        const eI = (0, xA.b)(VA.e.get("crosshairGameView"), VA.e.get("crosshairShownOverride"));
        if (null !== eI) return eI;
        const AI = null === (II = this.aliveHeld()) || void 0 === II ? void 0 : II.typeObj,
          XI = "Gun" === (null === AI || void 0 === AI ? void 0 : AI.type),
          aI = XI || !0 === (null === AI || void 0 === AI ? void 0 : AI.showsAimingUi),
          KI = 0 === (hI.u.playerFlags(this.api.apiView, 0) & hI.Td.ZoomFirstPerson),
          SI = null !== (LI = this.tables.getClientOption("gunshotOrigin")) && void 0 !== LI ? LI : null;
        return (0, xA.j)({
          gun: XI,
          aimable: aI
        }, KI, (0, YA.d)(), SI)
      }
      setCrosshairShown(II) {
        VA.e.set({
          crosshairShownOverride: II
        })
      }
      getInventoryFreeSlotCount(II) {
        return this.isLocal(II) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(II) {
        return this.isLocal(II) ? this.items.selectedSlot : null
      }
      getItemSlot(II, LI) {
        return this.isLocal(II) ? this.items.slot(LI) : null
      }
      swapInventorySlots(II, LI) {
        return this.items.swap(II, LI)
      }
      isPlayerCrouching(II) {
        if (this.isLocal(II)) return 0 !== (hI.u.playerFlags(this.api.apiView, 0) & hI.Td.Crouching);
        const LI = Ja(II);
        return LI !== hI.id && 1 === this.api.queries.entityCrouching(LI)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (hI.u.playerFlags(this.api.apiView, 0) & hI.Td.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.yE()
      }
      getActionRay() {
        const II = this.api.apiView;
        for (let LI = 0; LI < 3; LI++) Ga.origin[LI] = hI.u.SLI(II, 0, LI), Ga.direction[LI] = hI.u.actionDir(II, 0, LI);
        return Ga
      }
      canModifyBlockAt(II, LI, eI) {
        return 1 === this.api.queries.canModify(II, LI, eI)
      }
      isSolidToPlayerBlockId(II) {
        return this.tables.isSolidBlockId(II) && !this.chunks.isWalkThrough(II)
      }
      blockNameToBlockId(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(II, LI)
      }
      blockIdToBlockName(II) {
        return this.tables.nameOfId(II)
      }
      fLI(II, LI, eI, AI, XI) {
        return 1 === this.api.queries.terrainBlocked(AI, II, LI, eI, Ja(null !== XI && void 0 !== XI ? XI : null))
      }
      getChunkVersion(II, LI, eI) {
        return this.chunks.version(II, LI, eI)
      }
      scanBlocks(II, LI, eI, AI, XI, aI, KI, SI) {
        return this.chunks.scan(II, LI, eI, AI, XI, aI, KI, SI)
      }
      readColumnTops(II, LI, eI, AI, XI, aI, KI, SI, fI) {
        this.chunks.columnTops(II, LI, eI, AI, XI, aI, KI, SI, fI)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(II, LI, eI) {
        return this.chunks.isLoaded(II, LI, eI)
      }
      getBlockId(II, LI, eI) {
        return this.chunks.uS(II, LI, eI)
      }
      playSound(II, LI, eI, AI, XI) {
        let aI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(II)) return null;
        const KI = this.playSoundFrom(LI, eI, XI, aI);
        return 1 === AI ? KI : KI.rate(AI)
      }
      preloadSounds(II) {
        var LI, eI;
        null === (LI = (eI = this.deps).preloadSounds) || void 0 === LI || LI.call(eI, II)
      }
      prepareSoundMuffle(II) {
        ! function(II) {
          (0, oA.whenAudioOutput)((() => {
            (0, IX.f)((() => {
              const {
                ctx: LI,
                masterGain: eI
              } = oA.howlerOutput;
              LI && eI && aX(LI, eI, II)
            }))
          }))
        }(II)
      }
      setLavaMuffle(II) {
        (0, KX.f)(II)
      }
      playSoundFrom(II, LI, eI, AI) {
        var XI, aI;
        const KI = this.deps.playSound;
        if (!KI) return lX.d;
        const SI = null === eI || void 0 === eI ? void 0 : eI.NI,
          fI = null !== (XI = null === eI || void 0 === eI ? void 0 : eI.maxHearDist) && void 0 !== XI ? XI : 15,
          GI = null !== (aI = null === eI || void 0 === eI ? void 0 : eI.refDistance) && void 0 !== aI ? aI : 3;
        let uI = null;
        if (Array.isArray(SI)) aa[0] = SI[0], aa[1] = SI[1], aa[2] = SI[2], uI = aa;
        else if (void 0 !== SI && null !== SI) {
          const II = Ja(SI);
          if (!this.api.isLocal(II)) {
            if (!this.api.readPosition(II, aa)) return lX.d;
            uI = aa
          }
        }
        return KI(II, LI, uI, uI && this.ear(), fI, GI, AI)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, Ka)) Ka[1] += jX;
        else {
          const II = this.api.apiView;
          if (0 === hI.u.viewProj(II, 0, 3) && 0 === hI.u.viewProj(II, 0, 7) && 0 === hI.u.viewProj(II, 0, 11)) return null;
          for (let LI = 0; LI < 3; LI++) Ka[LI] = hI.u.eye(II, 0, LI)
        }
        return Number.isFinite(Ka[0] + Ka[1] + Ka[2]) ? Ka : null
      }
      setBlockId(II, LI, eI, AI) {
        if (!Number.isInteger(AI) || AI < 0 || AI > 65535) throw new Error(`Invalid block id ${AI}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(II, LI, eI)) return;
        const XI = Math.floor(II),
          aI = Math.floor(LI),
          KI = Math.floor(eI),
          SI = this.predictedCells(XI, aI, KI, AI);
        if (1 === this.api.queries.pT(XI, aI, KI, AI)) {
          for (let II = 0; II < SI.length; II += 5) this.chunks.setOverlay(SI[II], SI[II + 1], SI[II + 2], SI[II + 3], 1 === SI[II + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(II) {
        return (0, EA.c)(VA.e.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, II)
      }
      createParticles(II, LI) {
        return this.deps.particles.create(II, LI)
      }
      playParticleEffect(II) {
        this.deps.particles.playEffect(II)
      }
      burstParticlePreset(II, LI, eI) {
        this.deps.particles.burstPreset(II, LI, eI)
      }
      createGameMesh(II, LI, eI) {
        const AI = ++this.meshKeys,
          XI = this.deps.cmd();
        if (!XI) return AI;
        const {
          look: aI,
          colour: KI
        } = function(II) {
          switch (II.kind) {
            case void 0:
            case "flatEmissive":
              return II.onTop ? {
                look: hI._b.FlatOnTop,
                colour: [...II.rgb, II.alpha]
              } : II.opaque ? {
                look: hI._b.FlatOpaque,
                colour: [...II.rgb, 1]
              } : {
                look: hI._b.Flat,
                colour: [...II.rgb, II.alpha]
              };
            case "chevronPath":
              return {
                look: hI._b.Chevrons, colour: [...kA(II.colour), II.alpha]
              };
            case "furnaceFire":
              return {
                look: hI._b.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(LI), SI = Math.floor(II.positions.length / 3), fI = function(II, LI) {
          const eI = Math.floor(II.positions.length / 3),
            AI = II.indices.length,
            XI = eI * (LI ? 5 : 3),
            aI = new Uint8Array(4 * (XI + AI)),
            KI = new DataView(aI.buffer);
          for (let GI = 0; GI < 3 * eI; GI++) KI.setFloat32(4 * GI, II.positions[GI], !0);
          if (LI) {
            var SI;
            const LI = null !== (SI = II.uvs) && void 0 !== SI ? SI : [];
            for (let II = 0; II < 2 * eI; II++) {
              var fI;
              KI.setFloat32(4 * (3 * eI + II), null !== (fI = LI[II]) && void 0 !== fI ? fI : 0, !0)
            }
          }
          for (let GI = 0; GI < AI; GI++) KI.setUint32(4 * (XI + GI), II.indices[GI], !0);
          return aI
        }(II, (0, oe.j)(LI));
        return (0, hI.Xe)(XI, 0, AI, aI, KI, eI, SI, II.indices.length, fI) && this.liveMeshes.add(AI), AI
      }
      setGameMesh(II, LI) {
        var eI;
        const AI = this.deps.cmd();
        if (!AI) return;
        let XI = 0;
        LI.anchor && (XI |= hI.cc.Anchor, ua[0] = LI.anchor[0], ua[1] = LI.anchor[1], ua[2] = LI.anchor[2]), void 0 !== LI.visible && (XI |= hI.cc.Visible), LI.uvOffset && (XI |= hI.cc.UvOffset, ya[0] = LI.uvOffset[0], ya[1] = LI.uvOffset[1]);
        const aI = null !== (eI = LI.visibility) && void 0 !== eI ? eI : 1;
        void 0 !== LI.visibility && (XI |= hI.cc.Visibility), LI.scale && (XI |= hI.cc.Scale, Ta[0] = LI.scale[0], Ta[1] = LI.scale[1], Ta[2] = LI.scale[2]), 0 !== XI && (0, hI.af)(AI, 0, II, XI, LI.visible ? 1 : 0, ua, ya, aI, Ta)
      }
      disposeGameMesh(II) {
        const LI = this.deps.cmd();
        LI && !(0, hI.Ze)(LI, 0, II) || this.liveMeshes.delete(II)
      }
      hasPackModel(II) {
        var LI, eI, AI;
        return null !== (LI = null === (eI = (AI = this.deps).hasPackModel) || void 0 === eI ? void 0 : eI.call(AI, II)) && void 0 !== LI && LI
      }
      disposeGameOutput() {
        const II = II => {
          try {
            II()
          } catch (LI) {
            console.error("Error freeing client game output", LI)
          }
        };
        for (const LI of [...this.liveMeshes]) II((() => {
          this.disposeGameMesh(LI)
        }));
        for (const LI of [...this.livePools]) II((() => {
          LI.dispose()
        }));
        II((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), II((() => {
          this.setGroundArrowStyle(null)
        })), II((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), II((() => {
          this.setCrosshairShown(null)
        })), II((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), II((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(II, LI) {
        const eI = this.tables.idOf(II.item);
        if (void 0 === eI) return null;
        const AI = new tX(++this.poolKeys, {
          item: eI,
          scale: II.scale,
          yaw: II.yaw
        }, LI, this.poolHost);
        return this.livePools.add(AI), AI
      }
      createMobModel(II, LI) {
        return this.mobModels.create(II, LI)
      }
      createCosmeticModel(II, LI) {
        return this.mobModels.createCosmetic(II, LI)
      }
      setRouteChevrons(II) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !II || 0 === II.cells.length) return;
        const LI = `${II.colour} ${II.alpha}`;
        LI !== this.routeLook && (this.routeLook = LI, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(II) {
          const [LI, eI, AI] = II[0].pos, XI = [], aI = [], KI = [];
          return II.forEach(((II, SI) => {
            let {
              pos: fI,
              way: [GI, uI]
            } = II;
            const yI = fI[0] - LI + .5,
              TI = fI[1] - eI + .04,
              HI = fI[2] - AI + .5,
              [vI, cI] = [.35 * -uI, .35 * GI],
              [JI, BI] = [SI * Ha, (SI + 1) * Ha],
              hI = XI.length / 3;
            XI.push(yI - .5 * GI + vI, TI, HI - .5 * uI + cI), XI.push(yI - .5 * GI - vI, TI, HI - .5 * uI - cI), XI.push(yI + .5 * GI + vI, TI, HI + .5 * uI + cI), XI.push(yI + .5 * GI - vI, TI, HI + .5 * uI - cI), aI.push(0, JI, 1, JI, 0, BI, 1, BI), KI.push(hI, hI + 1, hI + 2, hI + 1, hI + 3, hI + 2)
          })), {
            positions: XI,
            uvs: aI,
            indices: KI
          }
        }(II.cells), {
          kind: "chevronPath",
          colour: II.colour,
          alpha: II.alpha
        }, II.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(II) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(II, 250) / 1e3 * 1.2 * Ha) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(II) {
        this.pendingStyle = II, this.flushOwed()
      }
      setLavaLights(II, LI) {
        const eI = 4 * Math.max(0, Math.min(LI, oe.h));
        for (let AI = 0; AI < this.pendingLava.length; AI++) this.pendingLava[AI] = AI < eI ? II[AI] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const II = this.owedFrees;
        if (0 === II.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const LI = this.deps.cmd();
        if (!LI) return II.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let eI = 0;
        for (; eI < II.length && (0, hI.if)(LI, 0, II[eI]);) eI++;
        II.splice(0, eI);
        const AI = this.pendingStyle;
        if (void 0 !== AI) {
          (AI ? (0, hI.ig)(LI, 0, AI.width, AI.alpha, 1, AI.endAtSolidFace ? 1 : 0) : (0, hI.ig)(LI, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const XI = this.pendingFar;
        void 0 !== XI && (0, hI.gg)(LI, 0, null !== XI && void 0 !== XI ? XI : 0, null === XI ? 1 : 0) && (this.pendingFar = void 0);
        const aI = this.pendingTurn;
        void 0 !== aI && (0, hI.Ge)(LI, 0, aI.direction, aI.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, hI.qg)(LI, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(II, LI) {
        const eI = this.deps.cmd(),
          AI = Ja(II);
        eI && AI !== hI.id && (0, hI.yg)(eI, 0, AI, LI)
      }
      setFacingTolerance(II, LI) {
        const eI = this.deps.cmd(),
          AI = Ja(II);
        eI && AI !== hI.id && Ba(eI, AI, LI)
      }
      forEachEntity(II) {
        const {
          api: LI
        } = this;
        for (let eI = 0; eI < LI.idStr.length; eI++) {
          const AI = LI.idStr[eI];
          null === AI || UI(LI.kinds[eI]) || II(AI)
        }
      }
      getEntityInfo(II) {
        return this.deps.entityInfo.get(II)
      }
      isEntityInteractable(II) {
        const LI = Ja(II);
        return LI !== hI.id && 1 === this.api.queries.entityInteractable(LI)
      }
      isLocalPlayer(II) {
        return this.isLocal(II)
      }
      getLineOwner(II) {
        var LI;
        const eI = null === (LI = this.deps.entityInfo.get(II)) || void 0 === LI ? void 0 : LI.meshOpts;
        if (!eI) return null;
        try {
          const {
            lineToEId: II
          } = JSON.parse(eI);
          return null !== II && void 0 !== II ? II : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const II = this.api.apiView;
        return fa[0] = hI.u.eye(II, 0, 0), fa[1] = hI.u.eye(II, 0, 1), fa[2] = hI.u.eye(II, 0, 2), fa
      }
      getCameraFar() {
        return hI.u.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(II) {
        null !== II && (this.farSet = !0), this.pendingFar = II, this.flushOwed()
      }
      turnCamera(II, LI) {
        this.writeTurn({
          direction: [II[0], II[1], II[2]],
          ms: LI
        })
      }
      writeTurn(II) {
        const LI = this.deps.cmd();
        this.pendingTurn = LI && !(0, hI.Ge)(LI, 0, II.direction, II.ms) ? II : void 0
      }
      clearPickupDelay(II) {
        const LI = this.deps.cmd(),
          eI = Ja(II);
        LI && eI !== hI.id && (0, hI.He)(LI, 0, eI)
      }
      sendChat(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const eI = this.deps.sendCmd();
        return null !== eI && ea(eI, 0, Aa.e.Chat, (0, me.e)((0, Aa.p)({
          Xy: II,
          Ky: LI
        })))
      }
      sendMessageToServer(II, LI) {
        this.gameMessages.push(II, LI)
      }
      predictedCells(II, LI, eI, AI) {
        const XI = this.chunks,
          aI = [],
          KI = (II, LI, eI, AI, XI) => {
            aI.push(II, LI, eI, AI, this.tables.blockRootId(XI) === this.tables.blockRootId(AI) ? 0 : 1)
          },
          SI = XI.uS(II, LI, eI),
          fI = ca(SI);
        if (fI) {
          const [AI, aI, GI] = [II - fI.x, LI - fI.y, eI - fI.z], uI = va[XI.uS(AI, aI, GI)], yI = null === uI || void 0 === uI ? void 0 : uI.positions.some((II => II.id === SI && II.x === fI.x && II.y === fI.y && II.z === fI.z));
          for (const II of (yI && uI ? uI : fI.main).positions) XI.uS(AI + II.x, aI + II.y, GI + II.z) === II.id && KI(AI + II.x, aI + II.y, GI + II.z, 0, II.id)
        }
        const GI = ca(AI);
        if (GI)
          for (const yI of GI.main.positions) {
            const [AI, aI, SI] = [II + yI.x - GI.x, LI + yI.y - GI.y, eI + yI.z - GI.z];
            KI(AI, aI, SI, yI.id, XI.uS(AI, aI, SI))
          } else KI(II, LI, eI, AI, SI);
        const uI = this.tables;
        if ((0 !== uI.attachedTopOf(SI) || 0 !== uI.attachedTopOf(AI)) && XI.isLoaded(II, LI + 1, eI)) {
          let fI = XI.uS(II, LI + 1, eI);
          for (let AI = 0; AI < aI.length; AI += 5) aI[AI] === II && aI[AI + 1] === LI + 1 && aI[AI + 2] === eI && (fI = aI[AI + 3]);
          const GI = this.attachedTopWrite(SI, AI, fI);
          void 0 !== GI && KI(II, LI + 1, eI, GI, fI)
        }
        return aI
      }
      attachedTopWrite(II, LI, eI) {
        const AI = this.tables,
          XI = AI.attachedTopOf(II),
          aI = AI.attachedTopOf(LI),
          KI = 0 !== XI && 0 !== eI && AI.blockRootId(eI) === AI.blockRootId(XI);
        return 0 !== XI && 0 !== aI && AI.blockRootId(II) === AI.blockRootId(LI) ? KI && eI !== aI ? aI : void 0 : 0 === aI || !KI && 0 !== eI ? KI ? 0 : void 0 : aI
      }
    }
    const pa = hI.sc + hI.vc * hI.Dc.BYTES,
      za = 2147483647,
      da = new TextDecoder,
      Ca = new TextEncoder,
      wa = Object.freeze({
        PK: 0,
        Nf: null,
        amountAddedToSlot: 0
      }),
      ma = new Proxy({}, {
        get: () => () => hI.qd
      });

    function Ua(II) {
      return Number.isInteger(II) && II >= 0 && II <= 65535
    }

    function sa(II) {
      return Number.isInteger(II) && II >= 0 && II <= 4294967295
    }
    class Wa {
      constructor(II) {
        this.deps = II, this.nL = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(hI.vc), this.ids = new Uint16Array(hI.vc), this.amounts = new Uint16Array(hI.vc), this.attrRead = new Float64Array(hI.vc).fill(-1), this.stale = new Uint16Array(hI.vc), this.staleVersion = new Uint32Array(hI.vc), this.instances = new Uint32Array(hI.vc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
      }
      get length() {
        return this.len
      }
      get selectedSlot() {
        return this.selected
      }
      get slotIcon() {
        return this.slotIconId
      }
      get changes() {
        return this.version
      }
      slot(II) {
        var LI;
        return Number.isInteger(II) && II >= 0 && II < this.len && 0 !== this.ids[II] && null !== (LI = this.facades[II]) && void 0 !== LI ? LI : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const II = [];
        for (let LI = 0; LI < Math.min(hI.Cd, this.len); LI++) II.push(this.slot(LI));
        return II
      }
      freeSlots() {
        let II = 0;
        for (let LI = 0; LI < Math.min(hI.Cd - hI.j, this.len); LI++) 0 === this.ids[LI] && II++;
        return II
      }
      amountOf(II) {
        let LI = 0;
        for (let AI = 0; AI < Math.min(hI.Cd, this.len); AI++) {
          const XI = this.slot(AI);
          var eI;
          if ((null === XI || void 0 === XI ? void 0 : XI.name) === II) LI += null !== (eI = XI.amount) && void 0 !== eI ? eI : 1
        }
        return LI
      }
      instance(II) {
        var LI;
        return null !== (LI = this.instances[II]) && void 0 !== LI ? LI : 0
      }
      watch(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      touch() {
        this.version++
      }
      flush(II) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const eI of [...this.listeners]) try {
            eI()
          } catch (LI) {
            II(LI)
          }
        }
      }
      chestOpened(II, LI, eI) {
        this.nL[0] = II, this.nL[1] = LI, this.nL[2] = eI, this.version++
      }
      refresh() {
        const II = this.deps.api.apiView,
          LI = hI.u.inventoryViewPtr(II, 0),
          eI = hI.u.inventoryVersion(II, 0),
          AI = hI.u.selectedSlot(II, 0);
        AI !== this.selected && (this.selected = AI, this.version++);
        const XI = hI.u.slotIcon(II, 0);
        if (XI !== this.slotIconId && (this.slotIconId = XI, this.iconChanged = !0), LI === this.viewPtr && eI === this.viewVersion) return;
        this.viewPtr = LI, this.viewVersion = eI;
        const aI = this.deps.api.memoryData(LI, pa, 4, "the inventory view"),
          KI = aI ? Math.min(aI.getUint32(0, !0), hI.vc) : 0;
        KI !== this.len && (this.len = KI, this.version++);
        let SI = 0;
        for (let fI = 0; fI < hI.vc; fI++) {
          const II = hI.sc + fI * hI.Dc.BYTES,
            LI = null !== aI && fI < KI ? hI.Dc.item(aI, II) : 0;
          if (0 === LI || null === aI) {
            0 !== this.ids[fI] && (this.ids[fI] = 0, this.attrRead[fI] = -1, this.instances[fI]++, this.version++);
            continue
          }
          const eI = hI.Dc.amount(aI, II),
            AI = hI.Dc.attrVersion(aI, II);
          LI === this.ids[fI] && eI === this.amounts[fI] || this.fill(fI, LI, eI), AI !== this.attrRead[fI] && (this.stale[SI] = fI, this.staleVersion[SI] = AI, SI++)
        }
        SI > 0 && this.fetchAttributes(SI)
      }
      fill(II, LI, eI) {
        const {
          tables: AI
        } = this.deps, XI = LI !== this.ids[II];
        let aI = this.facades[II];
        aI || (aI = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[II] = aI), XI && (aI.name = AI.nameOfId(LI), aI.typeObj = AI.itemType(LI), aI.attributes = {
          customAttributes: {}
        }, this.attrRead[II] = -1, this.instances[II]++), aI.amount = 0 === eI ? null : eI, this.ids[II] = LI, this.amounts[II] = eI, this.version++
      }
      fetchAttributes(II) {
        const {
          api: LI,
          onError: eI
        } = this.deps, AI = LI.memoryView(Uint16Array, LI.scratch(), II, "item_attributes_batch's slots");
        if (!AI) return void this.markRead(II);
        AI.set(this.stale.subarray(0, II));
        const XI = LI.queries.itemAttributesBatch(II),
          aI = 4294967295 === XI ? null : LI.memoryData(LI.scratch(), XI, 4, "item_attributes_batch's answer");
        if (!aI) return void this.markRead(II);
        const KI = new Uint8Array(aI.buffer, aI.byteOffset, XI);
        for (let fI = 0; fI + 8 <= XI;) {
          const II = aI.getUint16(fI, !0),
            LI = aI.getUint32(fI + 4, !0),
            AI = KI.subarray(fI + 8, fI + 8 + LI);
          fI += 8 + (0, JI.qe)(LI);
          const XI = this.facades[II];
          if (XI && 0 !== this.ids[II] && 0 !== LI) {
            try {
              XI.attributes = JSON.parse(da.decode(AI))
            } catch (SI) {
              eI(SI)
            }
            this.version++
          }
        }
        this.markRead(II)
      }
      markRead(II) {
        for (let LI = 0; LI < II; LI++) this.attrRead[this.stale[LI]] = this.staleVersion[LI]
      }
      swap(II, LI) {
        return Ua(II) && Ua(LI) && this.settle(this.queries().invSwap(II, LI))
      }
      move(II, LI, eI) {
        return Ua(II) && Ua(LI) && sa(eI) && this.settle(this.queries().invMove(II, LI, eI))
      }
      quickMove(II, LI, eI, AI) {
        var XI, aI;
        if (!Ua(II) || !Ua(LI) || !Ua(eI) || null !== AI && !sa(AI)) return null;
        const KI = this.queries().invQuickMove(II, LI, eI, null === AI ? -1 : Math.min(AI, za)),
          SI = KI === hI.qd ? hI.Mb : null !== (XI = null === (aI = this.extras()) || void 0 === aI ? void 0 : aI[1]) && void 0 !== XI ? XI : hI.Mb;
        return this.settle(KI), SI === hI.Mb ? null : SI
      }
      remove(II, LI, eI) {
        return Ua(II) && sa(LI) && this.settle(this.queries().invRemove(II, LI, eI ? 1 : 0))
      }
      selectSlot(II) {
        return Ua(II) && this.settle(this.queries().selectSlot(II))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(II, LI, eI) {
        if (!Ua(II) || !Number.isInteger(LI)) return !1;
        const [AI, XI, aI] = eI;
        return this.settle(this.queries().invEnchant(II, LI, Math.floor(AI), Math.floor(XI), Math.floor(aI)))
      }
      craft(II, LI, eI) {
        let AI;
        try {
          AI = this.deps.tables.getItemId(II)
        } catch {
          return wa
        }
        if (!Ua(LI) || null !== eI && (Number.isNaN(eI) || eI < 0)) return wa;
        const XI = null === eI || eI > za ? -1 : Math.floor(eI),
          aI = this.queries().craft(AI, LI, XI);
        let KI = wa;
        const SI = aI === hI.qd ? null : this.extras();
        if (SI) {
          const [II, LI, eI] = SI;
          KI = {
            PK: II,
            Nf: LI === hI.Mb ? null : LI,
            amountAddedToSlot: eI
          }
        }
        return this.settle(aI), KI
      }
      salvage(II, LI, eI) {
        let AI;
        try {
          AI = this.deps.tables.getItemId(LI)
        } catch {
          return !1
        }
        return Ua(II) && Number.isInteger(eI) && this.settle(this.queries().salvage(II, AI, Math.max(Math.min(eI, za), -za)))
      }
      craftingView(II, LI, eI) {
        var AI;
        if (this.stopped) return null;
        const {
          api: XI,
          onError: aI
        } = this.deps, KI = II ? Ca.encode(II) : null;
        if (null !== KI) {
          if (KI.length > 1024) return aI(new Error(`The crafting station ${II}'s name is over 1024 bytes`)), null;
          const LI = XI.memoryView(Uint8Array, XI.scratch(), KI.length, "crafting_view's station");
          if (!LI) return null;
          LI.set(KI)
        }
        const SI = Ua(LI) && Ua(eI),
          fI = XI.queries.craftingView(null !== (AI = null === KI || void 0 === KI ? void 0 : KI.length) && void 0 !== AI ? AI : 0, SI ? LI : 0, SI ? eI : 0);
        return fI < hI.pb.BYTES ? (XI.reportCorruption(`crafting_view's answer of ${fI} bytes`), null) : XI.memoryData(XI.scratch(), fI, 1, "crafting_view's answer")
      }
      queries() {
        var II, LI;
        return !1 === (null === (II = (LI = this.deps).beforeOp) || void 0 === II ? void 0 : II.call(LI)) ? (this.stopped = !0, ma) : this.deps.api.queries
      }
      extras() {
        const {
          api: II
        } = this.deps;
        return II.memoryView(Uint32Array, II.scratch(), 3, "a sync query's extra words")
      }
      settle(II) {
        if (II === hI.od)(0, La.b)();
        else if (II !== hI.qd) {
          const LI = this.deps.cmd();
          LI && function(II, LI, eI) {
            return (0, La.b)(), (0, hI.Hg)(II, LI, eI)
          }(LI, 0, II) || this.deps.onError(new Error(`Sync op ${II}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), II !== hI.qd
      }
    }
    const Fa = 1 / .6,
      la = [0, 1, 0],
      na = [0, 0, 0],
      Da = new Uint8Array(0),
      Oa = 1.2 * Ze.i.bH,
      Ma = new TextEncoder,
      Na = [0, 0, 0],
      Za = [0, 0, 0],
      ja = new Map;

    function Qa(II) {
      let LI = ja.get(II);
      return LI || (ja.size >= 64 && ja.clear(), LI = Ma.encode(`{"emitRate":${II}}`), ja.set(II, LI)), LI
    }

    function ia(II) {
      return Number.isFinite(II) && II > 0 ? II : 0
    }

    function Va(II, LI) {
      for (let eI = 0; eI < 3; eI++) {
        const AI = Math.abs(LI[eI]);
        Na[eI] = II[eI] - AI, Za[eI] = 2 * AI
      }
      return Number.isFinite(Na[0] + Na[1] + Na[2] + Za[0] + Za[1] + Za[2])
    }

    function Ea(II, LI) {
      return "pos1" === II || "pos2" === II ? void 0 : LI
    }

    function xa(II, LI, eI) {
      return II.length > hI.Pd.MaxOpts ? (eI(new Error(`${LI}'s particle opts are over ${hI.Pd.MaxOpts} bytes of JSON`)), null) : II
    }
    const Ya = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class ra {
      constructor(II) {
        this.deps = II, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(II, LI) {
        var eI;
        const AI = this.sink(),
          XI = null !== (eI = LI.half) && void 0 !== eI ? eI : na;
        if (!AI || this.live >= hI.Pd.MaxLiveKeys || this.nextKey > hI.Pd.MaxKey || !Va(LI.pos, XI)) return Ya;
        const aI = this.nextKey,
          KI = xa(function(II) {
            var LI, eI, AI;
            const XI = JSON.stringify({
              texture: "string" === typeof II.texture ? II.texture : "smokePuff",
              capacity: II.capacity,
              minLifeTime: II.minLifeTime,
              maxLifeTime: II.maxLifeTime,
              minSize: II.minSize,
              maxSize: II.maxSize,
              minEmitPower: II.minEmitPower,
              maxEmitPower: II.maxEmitPower,
              emitRate: ia(II.emitRate),
              gravity: null !== (LI = II.gravity) && void 0 !== LI ? LI : na,
              dir1: null !== (eI = II.dir1) && void 0 !== eI ? eI : la,
              dir2: null !== (AI = II.dir2) && void 0 !== AI ? AI : la,
              colorGradients: II.colorGradients,
              blendMode: II.blendMode,
              shrinkFrom: II.shrinkFrom
            });
            return Ma.encode(XI)
          }(II), "createParticles", this.deps.onError),
          SI = II.isLocal ? hI.Pd.Local : 0;
        return KI && (0, hI.Bf)(AI, 0, aI, 0, hI.Pd.PresetNone, SI, Na, Za, KI) ? (this.nextKey++, this.live++, this.started = !0, new Ra(this, this.session, aI, II, XI)) : Ya
      }
      playEffect(II) {
        const LI = this.sink(),
          {
            pos1: eI,
            pos2: AI
          } = II;
        if (!LI || !eI || !AI) return;
        for (let aI = 0; aI < 3; aI++) Na[aI] = Math.min(eI[aI], AI[aI]), Za[aI] = Math.abs(AI[aI] - eI[aI]);
        if (!Number.isFinite(Na[0] + Na[1] + Na[2] + Za[0] + Za[1] + Za[2])) return;
        const XI = xa(Ma.encode(JSON.stringify(II, Ea)), "playParticleEffect", this.deps.onError);
        XI && (0, hI.uf)(LI, 0, 0, hI.Pd.PresetNone, hI.Pd.HasBox, 0, Na, Za, XI)
      }
      burstPreset(II, LI, eI) {
        const AI = this.sink(),
          XI = Math.min(Math.floor(eI), hI.Pd.MaxBurst);
        if (!AI || !Object.hasOwn(hI.ec, II) || !(XI > 0)) return;
        const aI = Oa;
        for (let KI = 0; KI < 3; KI++) Na[KI] = LI[KI] - aI / 2, Za[KI] = aI;
        Number.isFinite(Na[0] + Na[1] + Na[2]) && (0, hI.uf)(AI, 0, 0, hI.ec[II], hI.Pd.HasBox, XI, Na, Za, Da)
      }
      sessionEnded() {
        this.session++;
        const II = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !II || (0, hI.Cf)(II, 0)
      }
      isSession(II) {
        return II === this.session
      }
      sinkFor(II) {
        return this.isSession(II) ? this.deps.cmd() : null
      }
      stop(II, LI) {
        const eI = this.sinkFor(II);
        eI && (0, hI.Ef)(eI, 0, LI) && this.live--
      }
    }
    class Ra {
      constructor(II, LI, eI, AI, XI) {
        this.owner = II, this.session = LI, this.key = eI, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(XI[0]), Math.abs(XI[1]), Math.abs(XI[2])], this.rate = ia(AI.emitRate), this.emitted = this.rate > 0;
        const aI = AI.maxLifeTime * Fa * 1e3 + 250;
        this.stopDelayMs = aI >= 0 ? Math.min(aI, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(II, LI) {
        const eI = this.sink();
        if (eI) {
          if (LI)
            for (let II = 0; II < 3; II++) this.half[II] = Math.abs(LI[II]);
          Va(II, this.half) && (0, hI.Ff)(eI, 0, this.key, hI.Pd.HasBox, Na, Za, Da)
        }
      }
      setEmitRate(II) {
        const LI = this.sink(),
          eI = ia(II);
        LI && eI !== this.rate && (0, hI.Ff)(LI, 0, this.key, 0, na, na, Qa(eI)) && (this.rate = eI, this.emitted ||= eI > 0)
      }
      emit(II) {
        const LI = this.sink(),
          eI = Math.min(Math.floor(II), hI.Pd.MaxBurst);
        LI && eI > 0 && (0, hI.uf)(LI, 0, this.key, hI.Pd.PresetNone, 0, eI, na, na, Da) && (this.emitted = !0)
      }
      emitPoints(II, LI, eI) {
        const AI = this.sink(),
          XI = Math.min(Math.floor(eI), hI.Pd.MaxPoints, Math.floor(LI.length / 4));
        if (!AI || !(XI > 0) || !Number.isFinite(II[0] + II[1] + II[2])) return;
        const aI = new Uint8Array(LI.buffer, LI.byteOffset, XI * hI.Pd.PointBytes);
        (0, hI.xf)(AI, 0, this.key, XI, II, aI) && (this.emitted = !0)
      }
      setDirections(II, LI) {
        const eI = this.sink();
        if (!eI || !Number.isFinite(II[0] + II[1] + II[2] + LI[0] + LI[1] + LI[2])) return;
        const AI = Ma.encode(JSON.stringify({
          dir1: [II[0], II[1], II[2]],
          dir2: [LI[0], LI[1], LI[2]]
        }));
        (0, hI.Ff)(eI, 0, this.key, 0, na, na, AI)
      }
      stop() {
        const II = this.sink();
        this.stopped = !0, II && (this.emitted ? (this.rate > 0 && (0, hI.Ff)(II, 0, this.key, 0, na, na, Qa(0)), setTimeout((() => {
          this.free()
        }), this.stopDelayMs)) : this.free())
      }
      isLive() {
        return !this.stopped && this.owner.isSession(this.session)
      }
      dispose() {
        this.stopped = !0, this.free()
      }
      free() {
        this.freed || (this.freed = !0, this.owner.stop(this.session, this.key))
      }
    }
    const qa = vI.l,
      ta = new TextDecoder;

    function ga(II, LI) {
      const {
        serverIds: eI,
        kinds: AI
      } = II;
      let XI = 0;
      for (let aI = 0; aI < eI.length; aI++) {
        const II = eI[aI];
        if (II !== hI.id && !UI(AI[aI])) {
          if (XI === LI.length) {
            const II = new Int32Array(Math.max(64, 2 * XI));
            II.set(LI), LI = II
          }
          LI[XI++] = II
        }
      }
      return {
        ids: LI,
        count: XI
      }
    }

    function Pa(II, LI) {
      return II.length >= LI ? II : new Int32Array(Math.max(LI, 2 * II.length))
    }

    function ba(II, LI, eI, AI) {
      for (let XI = 0; XI < eI; XI += 4096) {
        const aI = Math.min(4096, eI - XI),
          KI = II.memoryView(Int32Array, II.scratch(), aI, "entity_info_batch's ids");
        if (!KI) return !1;
        KI.set(LI.subarray(XI, XI + aI));
        const SI = II.queries.entityInfoBatch(aI),
          fI = 4294967295 === SI ? null : II.memoryData(II.scratch(), SI, 4, "entity_info_batch's records");
        if (!fI) return !1;
        for (let II = 0; II + hI.Sb.BYTES <= SI;) {
          const LI = hI.Sb.len(fI, II);
          AI(hI.Sb.serverId(fI, II), ka(fI, II, LI)), II += hI.Sb.BYTES + (0, JI.qe)(LI)
        }
      }
      return !0
    }

    function ka(II, LI, eI) {
      var AI, XI, aI;
      const KI = hI.Sb.kind(II, LI),
        SI = 0 === KI ? null : sI(KI);
      if (null === SI) return null;
      const fI = hI.Sb.variation(II, LI),
        GI = hI.Sb.pose(II, LI),
        uI = hI.Sb.meta(II, LI),
        yI = hI.Sb.mesh(II, LI),
        TI = 0 !== (hI.Sb.flags(II, LI) & hI.Pb.HasOpts),
        HI = qa[SI];
      return Object.freeze({
        type: SI,
        variation: fI === hI.nd ? void 0 : null !== (AI = null !== (XI = null === HI || void 0 === HI ? void 0 : HI[fI]) && void 0 !== XI ? XI : null === HI || void 0 === HI ? void 0 : HI[0]) && void 0 !== AI ? AI : "default",
        pose: GI === hI.pc ? void 0 : null !== (aI = hI.Hb[GI]) && void 0 !== aI ? aI : hI.Hb[0],
        metaInfo: uI === hI.pc ? void 0 : hI.$c[uI],
        meshKind: yI === hI.pc ? void 0 : hI.Xc[yI],
        meshOpts: TI ? ta.decode(new Uint8Array(II.buffer, II.byteOffset + LI + hI.Sb.BYTES, eI)) : void 0
      })
    }
    const oa = 1,
      IK = 2;
    class LK {
      constructor(II) {
        this.deps = II, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(II, LI) {
        this.wanted = LI ? this.wanted | II : this.wanted & ~II;
        const eI = 0 !== this.wanted;
        if (eI === this.held) return;
        const AI = this.deps.cmd();
        null !== AI ? (0, hI.Ng)(AI, 0, eI ? 1 : 0) ? (this.held = eI, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class eK {
      constructor(II) {
        this.deps = II, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(II) {
        var LI;
        return this.complete || this.fill(), null !== (LI = this.entries.get("string" === typeof II ? II : String(II))) && void 0 !== LI ? LI : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(II) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const II = new Int32Array(2 * this.pending.length);
            II.set(this.pending), this.pending = II
          }
          this.pending[this.pendingCount++] = II
        }
      }
      removed(II) {
        this.entries.size > 0 && this.entries.delete(String(II))
      }
      refresh() {
        const II = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (II > 0 && this.complete) {
          const {
            api: LI
          } = this.deps;
          let eI = 0;
          const AI = this.ids = Pa(this.ids, II);
          for (let XI = 0; XI < II; XI++) {
            const II = this.pending[XI],
              aI = LI.indexById.get(II);
            void 0 === aI || UI(LI.kinds[aI]) ? this.entries.delete(String(II)) : AI[eI++] = II
          }
          eI > 0 && !this.batch(AI, eI) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(oa, !1)
      }
      fill() {
        const {
          api: II
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: II
          } = this.deps, LI = II.on;
          II.want(oa, !0), !LI && II.on && (this.refill = this.midFrame)
        }
        const {
          ids: LI,
          count: eI
        } = ga(II, this.ids);
        this.ids = LI, eI > 0 && !this.batch(LI, eI) && (this.refill = !0)
      }
      batch(II, LI) {
        return ba(this.deps.api, II, LI, ((II, LI) => {
          null === LI ? this.entries.delete(String(II)) : this.entries.set(String(II), LI)
        }))
      }
    }
    var AK = eI(7679);

    function XK(II) {
      if ("message" !== II.type || II.Xy !== AK.Bc.NewClientOptions || II.payloadKind !== JI.oc.Msgpack) return null;
      const LI = (0, me.b)(II.payload);
      if (null === LI || "object" !== typeof LI || Array.isArray(LI)) throw new Error("NewClientOptions whose body isn't an object of options");
      return LI
    }
    var aK = eI(757),
      KK = eI(42403);

    function SK(II, LI, eI, AI, aI, KI, SI) {
      var GI, uI, yI;
      switch (II) {
        case hI.te.ToggleMenu: {
          const II = hI.L[LI];
          XI.h.toggleDialog("inventory", null !== II && void 0 !== II ? II : null);
          break
        }
        case hI.te.EditBoard:
          fI.i.zy("EditBoard", {
            pos: 0 === LI ? null : eI
          });
          break;
        case hI.te.EditCodeBlock:
        case hI.te.ViewCodeBlock:
          fI.i.zy("EditCodeBlock", {
            pos: eI,
            canChangePos: II === hI.te.EditCodeBlock,
            source: "code_block"
          });
          break;
        case hI.te.EditCustomLobbyBlock:
          fI.i.zy("EditCustomLobbyBlock", {
            pos: eI
          });
          break;
        case hI.te.OpenIronChest:
          fI.i.zy("OpenIronChest", {
            pos: eI
          });
          break;
        case hI.te.EditNameTag:
          fI.i.zy("EditNameTag", null !== (GI = null === (uI = aI.held()) || void 0 === uI || null === (yI = uI.attributes.customAttributes) || void 0 === yI ? void 0 : yI.text) && void 0 !== GI ? GI : "");
          break;
        case hI.te.EditBook: {
          var TI, HI, vI;
          const II = null === (TI = aI.held()) || void 0 === TI ? void 0 : TI.attributes;
          fI.i.zy("EditBook", {
            pages: (0, aK.V)(null === II || void 0 === II || null === (HI = II.customAttributes) || void 0 === HI ? void 0 : HI.pages),
            title: null !== (vI = null === II || void 0 === II ? void 0 : II.customDisplayName) && void 0 !== vI ? vI : "Title",
            isPublished: !(null === II || void 0 === II || !II.customDescription)
          });
          break
        }
        case hI.te.CantChangeBlock:
          ! function(II, LI) {
            const eI = LI.getClientOption("cantChangeError"),
              AI = LI.getClientOption(II ? "cantBuildError" : "cantBreakError"),
              XI = II ? eI : AI;
            (LI.getClientOption("canChange") || XI || "You cannot modify this block" !== eI) && fI.i.zy("showBottomMessage", {
              message: AI || eI,
              type: "Error"
            })
          }(1 === LI, KI);
          break;
        case hI.te.MiddleBarStart:
          fI.i.zy("middleScreenBarInitiate", {
            duration: AI,
            sA: 1 === eI[0],
            horizBarRemOffset: LI
          });
          break;
        case hI.te.MiddleBarStop:
          fI.i.zy("middleScreenBarRemove");
          break;
        case hI.te.Hitmarker:
          fI.i.zy("localGunHitmarker", {
            UL: 1 === LI
          });
          break;
        case hI.te.ShotsLeft:
          fI.i.zy("localPlayerNewShotsLeft", AI);
          break;
        case hI.te.AimingOverlay:
          fI.i.zy("aimingOverlay", 3 === (3 & LI) ? "sniper" : "none");
          break;
        case hI.te.BottomMessage:
          fI.i.zy("showBottomMessage", JSON.parse(SI()));
          break;
        case hI.te.Crosshair:
          aI.inaccuracy = (0, Ue.b)(AI), (0, KK.e)().crosshairAccuracy(aI.inaccuracy);
          break;
        case hI.te.ChargeStage:
          break;
        case hI.te.EmoteWheelClose:
          fI.i.zy("requestEmoteWheelClose");
          break;
        case hI.te.BlockMined:
          fI.i.zy("localBlockMined");
          break;
        default:
          throw new BI.c(`UiEvent of no kind: what ${II}`)
      }
    }

    function fK(II, LI) {
      var eI;
      LI || (LI = {});
      const AI = null !== (eI = LI.customAttributes) && void 0 !== eI ? eI : {};
      var XI, aI, KI;
      "Gun" === (null === II || void 0 === II ? void 0 : II.type) && (AI.shotsLeft = null !== (XI = null !== (aI = AI.shotsLeft) && void 0 !== aI ? aI : null === (KI = AI.gunStats) || void 0 === KI ? void 0 : KI.clipSize) && void 0 !== XI ? XI : II.clipSize);
      if (AI.enchantmentTier && (AI.enchantmentTier = AI.enchantmentTier.toString()), AI.enchantments)
        for (const yI in AI.enchantments) {
          const II = AI.enchantments[yI];
          if ("number" !== typeof II) {
            const LI = parseInt(II);
            isNaN(LI) || LI < 0 ? AI.enchantments[yI] = void 0 : AI.enchantments[yI] = LI > 1e9 ? 1e9 : LI
          }
        }
      if (AI.enchantmentData)
        for (const yI in AI.enchantmentData) {
          const II = AI.enchantmentData[yI];
          if (!II) continue;
          if ("object" !== typeof II) {
            AI.enchantmentData[yI] = void 0;
            continue
          }
          const LI = II.icon,
            eI = II.description;
          var SI, fI, GI, uI;
          if ("string" !== typeof LI) AI.enchantmentData[yI].icon = null !== (SI = null === LI || void 0 === LI || null === (fI = LI.toString) || void 0 === fI ? void 0 : fI.call(LI)) && void 0 !== SI ? SI : void 0;
          if ("string" !== typeof eI) AI.enchantmentData[yI].description = null !== (GI = null === eI || void 0 === eI || null === (uI = eI.toString) || void 0 === uI ? void 0 : uI.call(eI)) && void 0 !== GI ? GI : void 0
        }
      return LI.customAttributes = AI, LI
    }
    var GK = eI(39186),
      uK = eI(2567),
      yK = eI(42472),
      TK = eI(39211),
      HK = eI(7662);
    const vK = 10,
      cK = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      JK = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      BK = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function hK(II, LI) {
      let eI, AI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        XI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const aI = () => (eI = (0, uK.q)(eI, LI()), eI);
      return {
        current: aI,
        watch(LI) {
          const eI = () => {
              LI(aI())
            },
            KI = [II.watch(eI)];
          return null !== AI && KI.push((0, uK.s)((II => {
            II.some(AI) && eI()
          }))), null !== XI && KI.push(XI(eI)), () => {
            for (const II of KI) II()
          }
        }
      }
    }

    function pK(II) {
      return II && {
        name: II.name,
        amount: II.amount,
        attributes: II.attributes
      }
    }
    const zK = new WeakMap;

    function dK(II) {
      let LI = zK.get(II);
      return void 0 === LI && (LI = (0, TK.creativeItemIds)().map((LI => ({
        name: II.nameOfId(LI),
        amount: II.isStackableId(LI) ? 1 : null,
        attributes: fK("Gun" === (0, TK.itemTypeOf)(LI) ? {
          type: "Gun",
          clipSize: (0, TK.clipSizeOf)(LI)
        } : void 0)
      }))), zK.set(II, LI)), LI
    }

    function CK(II, LI, eI, AI) {
      const XI = LI => (II.flush(AI), LI),
        aI = eI => {
          var AI, XI, aI, KI, SI, fI, GI;
          const uI = II.slot(eI);
          if (!uI) return null;
          const {
            rootName: yI,
            metaStr: TI
          } = LI.getMetaInfo(uI.name);
          return {
            name: uI.name,
            amount: uI.amount,
            attributes: uI.attributes,
            instance: II.instance(eI),
            displayName: null !== (AI = uI.attributes.customDisplayName) && void 0 !== AI ? AI : LI.getDisplayName(yI),
            requiresAmmo: "RequiresAmmo" === TI,
            clipSize: null !== (XI = null !== (aI = null === (KI = uI.attributes.customAttributes) || void 0 === KI || null === (SI = KI.gunStats) || void 0 === SI ? void 0 : SI.clipSize) && void 0 !== aI ? aI : null === (fI = LI.getGunStats(yI)) || void 0 === fI ? void 0 : fI.clipSize) && void 0 !== XI ? XI : null === (GI = uI.typeObj) || void 0 === GI ? void 0 : GI.clipSize
          }
        },
        KI = function(II, LI) {
          let eI = null,
            AI = {
              focus: null,
              recipes: [],
              detail: null
            },
            XI = -1,
            aI = !1;
          const KI = new Set;
          return {
            read() {
              var KI, SI, fI;
              if (null === eI) return null !== AI.focus && (AI = {
                ...AI,
                focus: null
              }), AI;
              const GI = XI === II.changes;
              if (AI.focus === eI && GI) return AI;
              const uI = GI && aI && (null === (KI = AI.focus) || void 0 === KI ? void 0 : KI.station) === eI.station ? AI.recipes : null;
              if (XI = II.changes, 0 === II.length) return AI = {
                focus: eI,
                recipes: [],
                detail: null
              }, AI;
              let yI = 0;
              if (null !== eI.recipe) try {
                yI = LI.getItemId(eI.recipe.name)
              } catch {}
              const TI = II.craftingView(eI.station, yI, null !== (SI = null === (fI = eI.recipe) || void 0 === fI ? void 0 : fI.gK) && void 0 !== SI ? SI : 0);
              return aI = null !== TI, AI = null === TI ? {
                focus: eI,
                recipes: [],
                detail: null
              } : function(II, LI, eI, AI) {
                const XI = null === AI ? function(II, LI) {
                    let eI = hI.pb.BYTES;
                    const AI = [];
                    for (let XI = hI.pb.recipes(II, 0); XI > 0; XI--) {
                      const XI = hI.hb.flags(II, eI),
                        aI = {
                          name: LI.nameOfId(hI.hb.item(II, eI)),
                          gK: hI.hb.recipe(II, eI),
                          requires: [],
                          produces: hI.hb.produces(II, eI),
                          haveIngredients: 0 !== (XI & hI.db.HaveIngredients),
                          listed: 0 !== (XI & hI.db.Listed)
                        };
                      eI = WK(II, eI, ((eI, AI, XI) => {
                        aI.requires.push({
                          items: UK(II, AI, eI, LI),
                          amt: XI
                        })
                      })), AI.push(aI)
                    }
                    return {
                      recipes: AI,
                      at: eI
                    }
                  }(II, LI) : {
                    recipes: AI,
                    at: sK(II)
                  },
                  {
                    recipes: aI
                  } = XI;
                let {
                  at: KI
                } = XI;
                const SI = hI.pb.flags(II, 0);
                if (null === eI.recipe || 0 === (SI & hI.ob.Detail)) return {
                  focus: eI,
                  recipes: aI,
                  detail: null
                };
                const fI = {},
                  GI = {};
                for (let TI = hI.pb.ingredients(II, 0); TI > 0; TI--) {
                  const eI = hI.cb.item(II, KI),
                    AI = hI.cb.from(II, KI),
                    XI = hI.cb.amount(II, KI);
                  KI += hI.cb.BYTES;
                  const aI = AI === hI.H ? null : UK(II, KI, AI, LI);
                  if (null !== aI && (KI += 2 * AI), 0 === eI) continue;
                  const SI = LI.nameOfId(eI);
                  fI[SI] = XI, null !== aI && (GI[SI] = aI)
                }
                const {
                  name: uI,
                  gK: yI
                } = eI.recipe;
                return {
                  focus: eI,
                  recipes: aI,
                  detail: {
                    name: uI,
                    gK: yI,
                    craftAllTimes: hI.pb.craftAllTimes(II, 0),
                    roomForOne: 0 !== (SI & hI.ob.RoomForOne),
                    resultStackable: Boolean(LI.getItemStat(uI, "stackable")),
                    amounts: fI,
                    ingredientsCraftedFrom: GI
                  }
                }
              }(TI, LI, eI, uI), AI
            },
            setFocus(II) {
              eI = II;
              for (const LI of [...KI]) LI()
            },
            watchFocus: II => (KI.add(II), () => {
              KI.delete(II)
            })
          }
        }(II, LI);
      return {
        states: {
          inventory: hK(II, (() => {
            const eI = II.length;
            if (0 === eI) return cK;
            const AI = [];
            for (let LI = 0; LI < hI.Cd; LI++) AI.push(pK(II.slot(LI)));
            const XI = II.slotIcon,
              aI = AI[II.selectedSlot];
            0 !== XI && aI && (AI[II.selectedSlot] = {
              ...aI,
              icon: LI.nameOfId(XI)
            });
            const KI = !0 === LI.getClientOption("creative");
            let SI = [],
              fI = null;
            if (eI > hI.Cd) {
              for (let LI = hI.Cd; LI < eI; LI++) SI.push(pK(II.slot(LI)));
              fI = {
                type: null,
                pos: [...II.nL],
                numSlots: eI - hI.Cd,
                ironChest: null
              }
            } else KI && (SI = dK(LI));
            return {
              player: AI,
              chestOrCreative: SI,
              chest: fI,
              creative: KI,
              selectedSlot: II.selectedSlot,
              freeSlots: II.freeSlots()
            }
          }), (0, uK.j)("creative")),
          hotbar: hK(II, (() => {
            if (0 === II.length) return JK;
            const LI = [];
            for (let II = 0; II < vK; II++) LI.push(aI(II));
            return {
              items: LI,
              ammo: II.amountOf("Ammo"),
              selectedSlot: II.selectedSlot
            }
          }), (0, uK.f)("DisplayName", "GunStats")),
          crafting: hK(II, KI.read, null, KI.watchFocus),
          heldItemAim: hK(II, (() => {
            var AI;
            if (!eI()) return BK;
            const XI = null === (AI = II.held()) || void 0 === AI ? void 0 : AI.typeObj,
              aI = "Gun" === (null === XI || void 0 === XI ? void 0 : XI.type),
              KI = void 0 !== XI && void 0 !== LI.getItemStat(XI.name, "dashImpulse");
            return {
              gun: aI,
              aimable: aI || !0 === (null === XI || void 0 === XI ? void 0 : XI.showsAimingUi),
              chargeName: "Chargeable" === (null === XI || void 0 === XI ? void 0 : XI.type) ? XI.name : null,
              dashName: KI ? XI.name : null
            }
          }), null, (II => function(II, LI) {
            let eI = II();
            return (0, HK.B)((() => {
              const AI = II();
              AI !== eI && (eI = AI, LI(AI))
            }))
          }(eI, II)))
        },
        events: {
          hotbarSlotRequested: (0, uK.c)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, uK.c)("ScrollInventorySlot"),
          numberKeyPressed: (0, uK.c)("numkeyPressed"),
          inventoryDropRequested: (0, uK.c)("DropInvenItem"),
          chestToggled: (0, uK.c)("chestToggleFromServer"),
          chestRefreshed: (0, uK.c)("chestRefreshedFromServer", mK),
          inventorySynced: (0, uK.c)("syncedInvenFromServer", mK),
          enchantingTableOpened: (0, uK.c)("enchantingTable", (II => {
            let {
              position: eI,
              uS: AI
            } = II;
            return {
              position: [...eI],
              blockName: LI.getMetaInfo(AI).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(LI) {
            II.selectSlot(LI), II.flush(AI)
          },
          removeInventoryItem(LI) {
            let {
              slot: eI,
              amount: AI,
              drop: aI
            } = LI;
            return XI(II.remove(eI, AI, aI))
          },
          swapInventorySlots(LI) {
            let {
              a: eI,
              b: AI
            } = LI;
            return XI(II.swap(eI, AI))
          },
          moveInventoryItem(LI) {
            let {
              from: eI,
              to: AI,
              amount: aI
            } = LI;
            return XI(II.move(eI, AI, aI))
          },
          quickMoveInventoryItem(LI) {
            let {
              slot: eI,
              start: AI,
              end: aI,
              amount: KI
            } = LI;
            return XI(II.quickMove(eI, AI, aI, KI))
          },
          closeChest() {
            II.closeChest(), II.flush(AI), fI.i.zy("chestClosedByPlayer")
          },
          focusCrafting(II) {
            KI.setFocus(II)
          },
          craftRecipe(LI) {
            let {
              name: eI,
              gK: AI,
              times: aI
            } = LI;
            return XI(II.craft(eI, AI, aI))
          },
          salvageItem(LI) {
            let {
              slot: eI,
              name: AI,
              amount: aI
            } = LI;
            return XI(II.salvage(eI, AI, aI))
          },
          enchantItem(LI) {
            let {
              slot: eI,
              level: AI,
              tablePos: XI
            } = LI;
            II.enchant(eI, AI, XI)
          }
        },
        queries: {
          enchantingOffer(eI) {
            let {
              slot: AI,
              blockName: XI
            } = eI;
            return function(II, LI, eI, AI) {
              const XI = II.slot(eI);
              if (!XI || !LI.getClientOption("canCraft") || !(0, GK.i)(AI) || (0, GK.f)(XI.attributes)) return wK;
              const aI = (0, TK.enchantmentPerksOf)(LI.getItemId(XI.name));
              if (0 === aI.length) return wK;
              const KI = [];
              for (let SI = 0; SI < yK.f; SI++) {
                const {
                  commonProb: II,
                  uncommonProb: LI,
                  rareProb: eI,
                  epicProb: XI,
                  legendaryProb: aI,
                  level: fI
                } = (0, GK.b)(AI, SI);
                KI.push({
                  level: fI,
                  odds: [II, LI, eI, XI, aI].map((II => 100 * II))
                })
              }
              return {
                perks: [...aI],
                options: KI
              }
            }(II, LI, AI, XI)
          }
        }
      }
    }
    const wK = Object.freeze({
      perks: [],
      options: []
    });

    function mK() {
      return null
    }

    function UK(II, LI, eI, AI) {
      const XI = [];
      for (let aI = 0; aI < eI; aI++) {
        const eI = II.getUint16(LI + 2 * aI, !0);
        0 !== eI && XI.push(AI.nameOfId(eI))
      }
      return XI
    }

    function sK(II) {
      let LI = hI.pb.BYTES;
      for (let eI = hI.pb.recipes(II, 0); eI > 0; eI--) LI = WK(II, LI);
      return LI
    }

    function WK(II, LI, eI) {
      let AI = hI.hb.requires(II, LI);
      for (LI += hI.hb.BYTES; AI > 0; AI--) {
        const AI = hI.kb.items(II, LI);
        null === eI || void 0 === eI || eI(AI, LI + hI.kb.BYTES, hI.kb.amount(II, LI)), LI += hI.kb.BYTES + 2 * AI
      }
      return LI
    }
    class FK {
      constructor(II) {
        this.api = II, this.positions = new Map, this.targeted = {
          qE: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          YF: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(II) {
        let LI = this.positions.get(II);
        return LI || (this.api.checkValid(II) || this.api.isLocal(II) ? (LI = [NaN, NaN, NaN], this.api.readPosition(II, LI), this.positions.set(II, LI), LI) : null)
      }
      yE() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [LI, eI] of this.positions) this.api.readPosition(LI, eI) || this.api.checkValid(LI) || this.api.isLocal(LI) || this.positions.delete(LI);
        const II = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (hI.u.playerFlags(II, 0) & hI.Td.Breaking) && hI.u.breakingProgress(II, 0) >= 0, this.isBreaking)
          for (let LI = 0; LI < 3; LI++) this.breaking[LI] = hI.u.breakingPos(II, 0, LI)
      }
      refreshTarget() {
        const II = this.api.apiView,
          LI = hI.u.targetBlockId(II, 0);
        if (this.hasTarget = LI !== hI.md, this.hasTarget) {
          const eI = this.targeted;
          eI.qE = LI;
          for (let LI = 0; LI < 3; LI++) eI.position[LI] = hI.u.targetBlock(II, 0, LI), eI.normal[LI] = hI.u.targetNormal(II, 0, LI), eI.YF[LI] = hI.u.targetAdjacent(II, 0, LI)
        }
      }
      despawned(II) {
        const LI = this.positions.get(II);
        LI && !this.api.isLocal(II) && (LI.fill(NaN), this.positions.delete(II))
      }
    }
    var lK = eI(43937),
      nK = eI(43921),
      DK = eI(41987),
      OK = eI(38941);
    const MK = 1,
      NK = 2;
    class ZK {
      constructor() {
        this.game = new OK.d, this.client = new OK.d, this.held = 0, this.movesFly = null
      }
      setGame(II) {
        if (null === II || "object" !== typeof II) return !1;
        const {
          key: LI,
          value: eI
        } = II;
        return "string" === typeof LI && (this.game.setBooleanType(LI, Boolean(eI)), !0)
      }
      setClient(II, LI) {
        this.client.setBooleanType(II, LI)
      }
      clearGame() {
        this.game = new OK.d, this.movesFly = null
      }
      setMovesFly(II) {
        this.movesFly = II
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? MK : 0) | (this.client._getTotalBooleanVal() ? NK : 0)
      }
      write(II) {
        const LI = this.perms(),
          {
            movesFly: eI
          } = this;
        if (LI === this.held && null === eI) return !0;
        let AI = hI.Wb.Keep;
        return null !== eI && (AI = eI ? hI.Wb.On : hI.Wb.Off), !(!II || !(0, hI.Se)(II, 0, AI, LI, eI ? 1 : 0)) && (this.held = LI, this.movesFly = null, !0)
      }
    }
    var jK = eI(44134);
    class QK {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = II, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: GI.c,
          get y() {
            return LI()
          }
        }
      }
      get hasView() {
        const II = this.api.apiView,
          LI = hI.u.viewProj;
        return 0 !== LI(II, 0, 3) || 0 !== LI(II, 0, 7) || 0 !== LI(II, 0, 11) || 0 !== LI(II, 0, 15)
      }
      get cameraPosition() {
        const II = this.api.apiView,
          {
            eye: LI
          } = this;
        for (let eI = 0; eI < 3; eI++) LI[eI] = hI.u.eye(II, 0, eI);
        return LI
      }
      get cameraDirection() {
        const II = this.api.apiView,
          LI = hI.u.viewProj,
          eI = LI(II, 0, 3),
          AI = LI(II, 0, 7),
          XI = LI(II, 0, 11),
          aI = Math.hypot(eI, AI, XI),
          {
            forward: KI
          } = this;
        return aI > 0 && (KI[0] = eI / aI, KI[1] = AI / aI, KI[2] = XI / aI), KI
      }
      get cameraHeading() {
        return hI.u.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return hI.u.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return hI.u.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return hI.u.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(II) {
        return this.screenPos(II, !0)
      }
      screenPos(II, LI) {
        this.clip(II, LI);
        const {
          clipX: eI,
          clipY: AI,
          clipW: XI
        } = this;
        if (XI > 0) {
          const II = eI / XI * 50,
            LI = -AI / XI * 50;
          return Math.abs(II) <= this.screenBandPct.x && Math.abs(LI) <= this.screenBandPct.y ? {
            x: 50 + II,
            y: 50 + LI
          } : this.clampToBand(II, LI)
        }
        const aI = this.cameraPosition,
          KI = Math.hypot(II[0] - aI[0], II[1] - aI[1], II[2] - aI[2]),
          SI = this.api.apiView,
          fI = hI.u.viewProj,
          GI = KI > 0 ? eI / KI : 0,
          uI = KI > 0 ? -AI / KI : 0,
          yI = Math.hypot(fI(SI, 0, 1), fI(SI, 0, 5), fI(SI, 0, 9)),
          TI = GI / Math.hypot(fI(SI, 0, 0), fI(SI, 0, 4), fI(SI, 0, 8)),
          HI = uI / yI,
          vI = !(Math.abs(TI) >= .001 || Math.abs(HI) >= .001);
        return this.clampToBand(GI, vI ? -(yI || 1) : uI)
      }
      projectDirectionToScreenPos(II) {
        if (!this.hasView) return;
        const LI = this.cameraPosition,
          eI = this.along;
        for (let AI = 0; AI < 3; AI++) eI[AI] = LI[AI] + 10 * II[AI];
        return this.screenPos(eI, !1)
      }
      projectWorldPosToViewport(II) {
        this.clip(II, !0);
        const {
          clipX: LI,
          clipY: eI,
          clipW: AI
        } = this;
        return AI > 0 ? {
          x: 50 + LI / AI * 50,
          y: 50 - eI / AI * 50
        } : null
      }
      clip(II, LI) {
        LI && (0, jK.c)();
        const eI = this.api.apiView,
          AI = II[0] - hI.u.origin(eI, 0, 0),
          XI = II[1] - hI.u.origin(eI, 0, 1),
          aI = II[2] - hI.u.origin(eI, 0, 2),
          KI = hI.u.viewProj;
        this.clipX = KI(eI, 0, 0) * AI + KI(eI, 0, 4) * XI + KI(eI, 0, 8) * aI + KI(eI, 0, 12), this.clipY = KI(eI, 0, 1) * AI + KI(eI, 0, 5) * XI + KI(eI, 0, 9) * aI + KI(eI, 0, 13), this.clipW = KI(eI, 0, 3) * AI + KI(eI, 0, 7) * XI + KI(eI, 0, 11) * aI + KI(eI, 0, 15)
      }
      clampToBand(II, LI) {
        return (0, GI.f)(II, LI, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var iK = eI(7688);
    const VK = new TextEncoder,
      EK = new Uint8Array(hI.R * hI.N);
    class xK {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(II) {
        this.buttons = II, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(II) {
        if (this.held) return;
        const LI = new Uint8Array(hI.R),
          eI = new Uint8Array(hI.R);
        let AI = 0,
          XI = 0;
        for (const {
            id: aI,
            keycode: KI
          }
          of this.buttons) {
          if (AI === hI.R) break;
          const {
            read: II,
            written: SI
          } = VK.encodeInto(aI, EK.subarray(XI, XI + hI.N));
          if (II < aI.length) continue;
          const fI = iK.l[KI];
          LI[AI] = "number" === typeof fI ? fI : 0, eI[AI] = SI, AI++, XI += SI
        }
        this.held = (0, hI.De)(II, 0, AI, LI, eI, EK.subarray(0, XI))
      }
    }

    function YK(II, LI, eI) {
      const AI = VK.encode(LI);
      return AI.length <= hI.N && function(II, LI, eI, AI) {
        return (0, La.b)(), (0, hI.Kf)(II, LI, eI, AI)
      }(II, 0, eI ? 1 : 0, AI)
    }
    const rK = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      RK = new TextDecoder,
      qK = new TextEncoder,
      tK = new Uint8Array(0),
      gK = [0, 0, 0],
      PK = {
        off: hI.Wd.Off,
        key: hI.Wd.Key,
        touch: hI.Wd.Touch
      };
    class bK {
      constructor(II) {
        var LI;
        this.options = II, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new xK, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = nI.m.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new ZK, this.stopped = () => !1, this.onError = void 0, this.netBatch = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.report = II => {
          if ((0, BI.i)(II)) throw II;
          this.onError(II)
        }, this.api = II.api, this.tables = II.tables, this.onError = null !== (LI = II.onError) && void 0 !== LI ? LI : II => {
          console.error("Error in client game callback", II)
        };
        const eI = II.batchUpdates;
        this.netBatch = eI ? function(II, LI) {
          return {
            joins: II => "message" === II.type && II.Xy === AK.Bc.NewClientOptions,
            run: eI => {
              const AI = {};
              try {
                II((() => {
                  try {
                    eI()
                  } catch (II) {
                    AI.threw = !0, AI.error = II
                  }
                }))
              } catch (XI) {
                LI(XI)
              }
              if (AI.threw) throw AI.error
            }
          }
        }(eI, this.onError) : void 0, this.renderFrame = new QK(this.api, II.screenBandY), this.live = new FK(this.api), this.chunks = new ke(this.api.memory, (() => this.api.apiView)), this.items = new Wa({
          api: this.api,
          tables: II.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: II.beforeOp
        });
        const AI = () => this.stopped() ? null : this.cmd,
          XI = () => this.sessionLive;
        this.entityInfoWatch = new LK({
          cmd: AI,
          onError: this.onError
        }), this.entityInfo = new eK({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: XI
        }), this.particles = new ra({
          cmd: AI,
          isSessionLive: XI,
          onError: this.onError
        }), this.clientApi = new ha({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: II.tables,
          cmd: AI,
          sendCmd: () => this.sendCmd(),
          isSessionLive: XI,
          beforeWrite: () => {
            var LI;
            if (this.stopped()) return !1;
            const eI = this.generation;
            return !1 !== (null === (LI = II.beforeWrite) || void 0 === LI ? void 0 : LI.call(II)) && eI === this.generation
          },
          playerDbId: () => {
            const II = this.session;
            if (null === II) throw new Error("No game session has started, so the local player has no DB id");
            return II.playerDbId
          },
          playSound: II.playSound,
          preloadSounds: II.preloadSounds,
          hasPackModel: II.hasPackModel,
          connectionSuspended: II.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new Ne({
          api: this.api,
          reportError: LI => {
            var eI;
            this.report(LI), null === (eI = II.reportCameraFault) || void 0 === eI || eI.call(II, LI)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: II.cameraScreen,
          showFacing: II.showCameraFacing,
          watched: {
            predict: (II, LI) => {
              this.predictFollowTarget(II, LI)
            },
            clear: () => {
              this.clearFollowPrediction()
            }
          }
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= CK(this.items, this.tables, (() => this.localPlayerAlive()), this.report), this.itemSources
      }
      get isSessionLive() {
        return this.sessionLive
      }
      get isCoreRunning() {
        return this.sessionLive && !this.stopped()
      }
      localPlayerAlive() {
        return !this.sessionLive || this.stopped() || !1 !== this.api.isAlive(this.boundId)
      }
      localDeaths() {
        return this.isCoreRunning ? this.api.localDeaths() : null
      }
      clickCodeBlock(II) {
        const LI = this.sessionLive ? this.sendCmd() : null;
        return null !== LI && (eI = LI, AI = 0, XI = II[0], aI = II[1], KI = II[2], (0, La.b)(), (0, hI.Ie)(eI, AI, XI, aI, KI));
        var eI, AI, XI, aI, KI
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(II) {
        const LI = this.liveCmd();
        return null === LI ? (this.pendingZoom = II, !1) : (this.pendingZoom = null, (0, hI.Gg)(LI, 0, II, 1))
      }
      qD(II) {
        const LI = this.stopped() ? null : this.cmd;
        return null !== LI && (0, hI.Cg)(LI, 0, II ? 1 : 0)
      }
      respawn() {
        const II = this.sessionLive ? this.sendCmd() : null;
        return null !== II && (LI = II, eI = 0, (0, La.b)(), (0, hI.Vf)(LI, eI));
        var LI, eI
      }
      bindCustomButtonKeys(II) {
        this.customButtons.set(II)
      }
      pressCustomButton(II, LI) {
        const eI = this.sessionLive ? this.sendCmd() : null;
        return null !== eI && YK(eI, II, LI)
      }
      predictSpectatorSwitch(II, LI) {
        this.sessionLive && this.scriptedCamera.predictSpectatorSwitch(II, LI)
      }
      padMove(II, LI, eI, AI, XI, aI) {
        const KI = this.liveCmd();
        return null !== KI && (0, hI.tf)(KI, 0, II, LI, eI, AI, XI, aI)
      }
      thirdPersonFor(II) {
        const LI = this.liveCmd();
        return null !== LI && (0, hI.Kg)(LI, 0, null !== II && void 0 !== II ? II : 1 / 0)
      }
      predictFollowTarget(II, LI) {
        const eI = this.liveCmd();
        return null !== eI && (0, hI.Hf)(eI, 0, II, LI, 0)
      }
      clearFollowPrediction() {
        const II = this.liveCmd();
        return null !== II && (0, hI.Hf)(II, 0, 0, 0, 1)
      }
      send(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const AI = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== AI && ea(AI, eI ? JI.id : 0, II, (0, me.e)(LI))
      }
      socketAttached(II) {
        this.openSocket = II, this.socketLeftSinceAttach = !1
      }
      socketDetached(II) {
        this.openSocket === II && (this.openSocket = 0)
      }
      socketLeft() {
        this.openSocket = 0, this.socketLeftSinceAttach = !0
      }
      sendCmd() {
        return this.socketLeftSinceAttach || this.stopped() ? null : this.cmd
      }
      liveCmd() {
        return this.isCoreRunning ? this.cmd : null
      }
      attach(II) {
        const LI = () => II.isStopped;
        this.stopped = LI, this.cmd = II.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const eI = this.api.apiView;
        this.overflowGen = hI.u.eventOverflowGen(eI, 0), this.resyncOwed = 0 !== hI.u.eventOverflowMask(eI, 0), II.setGameHost(this), II.setEventWalker((II => {
          this.api.walk(II, this, LI)
        }))
      }
      watchPromptPick(II) {
        this.promptWatch = II, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : kK(hI.u.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? hI.zc.None : hI.u.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : hI.u.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === II || II >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, II, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(II) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(II)
      }
      netEvent(II) {
        "connection" === II.type ? II.phase === JI.R.Activated && II.conn !== this.activeConn && II.conn > this.closedThrough ? (this.endSession(), this.activeConn = II.conn, this.endGameGrants(), this.dropGameCamera()) : II.phase !== JI.R.Left && II.phase !== JI.R.Closed || II.conn !== this.activeConn ? II.phase === JI.R.Resumed && 0 !== this.activeConn && II.conn > this.closedThrough && (this.activeConn = II.conn) : this.closeGame() : II.conn === this.activeConn && 0 !== II.conn && (II.Xy === nK.q ? this.gunHit(II.payload) : II.Xy === AK.Bc.EditItemCraftingRecipes || II.Xy === nK.T ? this.items.touch() : (this.serverOptions(II), this.gameMessage(II)));
        const LI = this.options.onNetEvent;
        LI && this.guard((() => {
          LI(II)
        }))
      }
      serverOptions(II) {
        const LI = this.options.serverOptions,
          eI = LI ? this.decoded(XK, II) : null;
        if (LI && eI) {
          this.guard((() => {
            LI.applyNewClientOptions(eI)
          }));
          const II = eI.holdThirdPerson;
          void 0 !== II && (this.thirdPersonWanted = II, this.writeOwedThirdPerson())
        }
      }
      gameMessage(II) {
        let LI = null;
        try {
          LI = function(II) {
            if ("message" !== II.type || II.Xy !== AK.Bc.GameCodeMessage || II.payloadKind !== JI.oc.Msgpack) return null;
            const LI = (0, me.b)(II.payload);
            if (null === LI || "object" !== typeof LI || "string" !== typeof LI.messageType) throw new Error("GameCodeMessage without a messageType");
            return LI
          }(II)
        } catch (eI) {
          this.sessionLive && this.onError(eI)
        }
        if (LI) {
          const {
            messageType: II,
            data: eI
          } = LI;
          if ((0, MI.i)(II)) return void this.guard((() => {
            (0, MI.e)(II, eI)
          }));
          "freeCamPerms" === II && this.freeCam.setGame(eI) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (LI => {
            LI.onReceivedMessageFromServer(II, eI)
          }))
        }
      }
      decoded(II, LI) {
        try {
          return II(LI)
        } catch (eI) {
          return this.onError(eI), null
        }
      }
      setClientFreeCameraGrant(II, LI) {
        this.freeCam.setClient(II, LI), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(II) {
        this.freeCam.setMovesFly(II), this.writeFreeCam()
      }
      setBlockHighlight(II) {
        this.highlight = II, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const II = this.thirdPersonWanted;
        II !== this.thirdPersonHeld && this.thirdPersonFor(II ? void 0 : 0) && (this.thirdPersonHeld = II)
      }
      writeOwedHighlight() {
        const II = this.liveCmd();
        if (null === II || !this.highlightOwed) return;
        const LI = this.highlight;
        this.highlightOwed = null === LI ? !(0, hI.df)(II, 0, gK, gK, 0) : !(0, hI.df)(II, 0, LI.pos, LI.normal, 1)
      }
      localPlayerBound(II) {
        var LI, eI;
        if (0 === this.activeConn || this.sessionLive && II === this.boundId) return;
        const AI = this.sessionLive;
        let XI, aI, SI, fI;
        this.endSession(), AI && this.restartGameCamera();
        try {
          var GI;
          this.session = null;
          const II = this.options.sessionInfo(this.activeConn);
          if (this.session = II, !II) return;
          XI = II.gameNameWithVariation, aI = null !== (GI = (0, KI.Fb)(XI)) && void 0 !== GI ? GI : void 0, SI = (0, DI.k)(II.lobbyName), fI = (0, DI.v)(II.lobbyName)
        } catch (pI) {
          return void this.onError(pI)
        }
        const uI = {
          localPlayerId: String(II)
        };
        let yI = {},
          TI = [];
        try {
          var HI, vI;
          yI = null !== (HI = null === (vI = this.options.gameFactory((0, KI.Ib)(XI))) || void 0 === vI ? void 0 : vI(fI, SI, aI, uI)) && void 0 !== HI ? HI : {}
        } catch (pI) {
          this.report(pI)
        }
        try {
          var cI, JI;
          TI = function(II, LI) {
            return Object.values({
              ...II,
              ...LI
            }).filter((II => null !== II))
          }(null === (cI = (JI = this.options).defaultPlugins) || void 0 === cI ? void 0 : cI.call(JI, fI, SI, aI, uI), yI.plugins)
        } catch (pI) {
          this.report(pI)
        }
        const BI = [yI, ...TI];
        this.owners = BI, this.tickers = BI.filter((II => void 0 !== II.gy)), this.renderers = BI.filter((II => void 0 !== II.onAfterRender)), this.receivers = BI.filter((II => void 0 !== II.onReceivedMessageFromServer)), this.writeAltVeto(BI), this.writeHooks(BI), this.writePublicLobby(fI), this.writeLocalDbId(null !== (LI = null === (eI = this.session) || void 0 === eI ? void 0 : eI.playerDbId) && void 0 !== LI ? LI : null), this.boundId = II, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(BI, (II => {
          var LI;
          null === (LI = II.onCreate) || void 0 === LI || LI.call(II, this.clientApi)
        }));
        const hI = this.generation;
        setTimeout((() => {
          hI === this.generation && !0 === this.tables.getClientOption("creative") && dK(this.tables)
        }), 0)
      }
      chunkSlot(II, LI, eI, AI, XI, aI) {
        const KI = this.chunks.apply(II, LI, eI, AI, XI, aI);
        "arrived" === KI ? (0, OI.h)() : "reset" === KI && (0, OI.d)()
      }
      entityAdded(II) {
        var LI;
        this.entityInfo.stale(II), null === (LI = this.options.replayEntities) || void 0 === LI || LI.entityAdded(II)
      }
      entityInfoChanged(II) {
        var LI;
        this.entityInfo.stale(II), null === (LI = this.options.replayEntities) || void 0 === LI || LI.entityInfoChanged(II)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const II = performance.now();
          this.round(this.tickers, oK), (0, HK.e)(performance.now() - II)
        }
      }
      afterWalk(II) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const LI = this.options.replayEntities;
        LI && this.guard((() => {
          this.entityInfoWatch.want(IK, LI.wantsWatch), LI.flush(this.entityInfoWatch.on)
        }));
        const eI = this.api.apiView,
          AI = hI.u.frameMs(eI, 0);
        DK.m.frame(AI, hI.u.heading(eI, 0), hI.u.pitch(eI, 0), DK.f[II]);
        const XI = (0, HK.n)(II, AI);
        if (null !== XI) {
          const II = this.renderFrame;
          this.guard((() => {
            (0, KK.e)().turnDamageIndicators(II.cameraHeading), (0, KK.e)().turnSoundCues(II.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(XI)
          })), this.round(this.renderers, (LI => {
            LI.onAfterRender(XI, II)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== XI)
        } catch (KI) {
          this.report(KI)
        }
        this.showZoom(), this.items.flush(this.report), this.writePromptWatch(), this.writeCustomButtons();
        const aI = this.ticks;
        this.ticks = 0, (0, HK.k)(aI, II, XI, this.report)
      }
      entityRemoved(II) {
        this.live.despawned(II), this.entityInfo.removed(II)
      }
      ackEventOverflow() {
        const II = this.api.apiView,
          LI = hI.u.eventOverflowGen(II, 0),
          eI = LI - this.overflowGen >>> 0;
        if (0 === eI && !this.resyncOwed) return;
        this.overflowGen = LI;
        const AI = hI.u.eventOverflowMask(II, 0),
          XI = this.cmd;
        0 === AI || null === XI || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, hI.Pe)(XI, 0, AI);
        const aI = this.options.onEventOverflow;
        0 !== eI && aI && this.guard((() => {
          aI(AI, eI)
        }))
      }
      gameCall(II, LI, eI, AI, XI, aI, KI, SI, fI) {
        if (II === hI.lc.Director) try {
          return this.scriptedCamera.call(LI, eI, AI, XI, aI, KI)
        } catch (GI) {
          return this.report(GI), hI.rb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return II === hI.lc.AltVeto ? hI.m.Allow : 0;
        try {
          return this.callGames(II, LI, eI, AI, XI, aI, KI, SI)
        } catch (GI) {
          throw (0, BI.i)(GI) && (this.fault = GI), GI
        }
      }
      takeFault() {
        const II = this.fault;
        return this.fault = void 0, II
      }
      callGames(II, LI, eI, AI, XI, aI, KI, SI) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: fI
        } = this.options, GI = String(this.boundId);
        switch (II) {
          case hI.lc.AltVeto:
          case hI.lc.AltAction: {
            const SI = 0 !== KI,
              [uI, yI, TI] = SI ? [LI, eI, AI] : [void 0, void 0, void 0],
              HI = SI ? fI.nameOfId(XI) : "Air",
              vI = kK(aI);
            if (II === hI.lc.AltAction) return this.first((II => {
              var LI;
              return null === (LI = II.onPlayerAltAction) || void 0 === LI ? void 0 : LI.call(II, GI, uI, yI, TI, HI, vI)
            })), 0;
            const cI = this.first((II => {
              var LI;
              return null === (LI = II.onPlayerAttemptAltAction) || void 0 === LI ? void 0 : LI.call(II, GI, uI, yI, TI, HI, vI)
            }));
            return "preventAction" === cI ? hI.m.Prevent : "preventPlacement" === cI ? hI.m.PreventPlacement : hI.m.Allow
          }
          case hI.lc.Click: {
            const II = SI,
              uI = 0 !== (II & hI.W.Alt),
              yI = 0 !== (II & hI.W.HasPos),
              TI = yI ? fI.nameOfId(XI) : "Air",
              [HI, vI, cI] = yI ? [LI, eI, AI] : [null, null, null],
              JI = kK(aI),
              BI = 0 !== (II & hI.W.Up),
              pI = kK(KI);
            if (0 === (II & hI.W.AttackOnly) && this.first((II => {
                var LI, eI;
                return BI ? null === (LI = II.onPlayerClickUp) || void 0 === LI ? void 0 : LI.call(II, GI, uI, HI, vI, cI, TI, JI) : null === (eI = II.onPlayerClick) || void 0 === eI ? void 0 : eI.call(II, GI, uI, HI, vI, cI, TI, JI)
              })), !BI && !uI && null !== pI) {
              const II = this.clientApi.getPositionView(pI),
                LI = II ? [II[0], II[1], II[2]] : [0, 0, 0];
              this.first((II => {
                var eI;
                return null === (eI = II.onPlayerAttackEntity) || void 0 === eI ? void 0 : eI.call(II, GI, pI, LI)
              }))
            }
            return 0
          }
          case hI.lc.ChangeBlock: {
            const II = fI.nameOfId(XI),
              KI = fI.nameOfId(aI);
            return this.first((XI => {
              var aI;
              return null === (aI = XI.onPlayerChangeBlock) || void 0 === aI ? void 0 : aI.call(XI, GI, LI, eI, AI, II, KI)
            })), 0
          }
          case hI.lc.DropItem: {
            const II = fI.nameOfId(LI);
            return this.first((LI => {
              var XI;
              return null === (XI = LI.onPlayerDropItem) || void 0 === XI ? void 0 : XI.call(LI, GI, II, eI, AI)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${II}`)), 0
        }
      }
      changeBlockFail(II, LI, eI, AI, XI, aI, KI) {
        const SI = XI === hI.cd ? null : RK.decode(this.api.eventBytes(aI, Math.min(XI, KI)));
        this.failures.push({
          kI: [II, LI, eI],
          oI: AI,
          IL: SI
        })
      }
      changeBlockFailEnd() {
        const II = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (LI => {
          var eI;
          null === (eI = LI.onChangeBlockFail) || void 0 === eI || eI.call(LI, II)
        })), this.zy("blockChangeRefused", null), this.zy("EditBoard", {
          pos: null
        }), this.zy("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(II, LI, eI, AI, XI, aI) {
        II === hI.Fc.ChestOpened ? this.items.chestOpened(eI, AI, XI) : II !== hI.Fc.Synced && II !== hI.Fc.ChestClosed && II !== hI.Fc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(II, LI, eI, AI) {
            switch (II) {
              case hI.Fc.Synced:
                fI.i.zy("syncedInvenFromServer");
                break;
              case hI.Fc.ChestOpened:
              case hI.Fc.ChestClosed:
                fI.i.zy("chestToggleFromServer", II === hI.Fc.ChestOpened, !0);
                break;
              case hI.Fc.ChestRefreshed:
                fI.i.zy("chestRefreshedFromServer");
                break;
              case hI.Fc.EnchantingTable:
                fI.i.zy("enchantingTable", {
                  uS: AI,
                  position: eI
                });
                break;
              case hI.Fc.HotbarRequest:
                fI.i.zy("setSelectedInventorySlotI", LI, !0);
                break;
              case hI.Fc.Scrolled:
                fI.i.zy("ScrollInventorySlot", LI);
                break;
              case hI.Fc.NumberKey:
                fI.i.zy("numkeyPressed", LI + 1);
                break;
              case hI.Fc.DropRequested:
                fI.i.zy("DropInvenItem", 0 !== LI);
                break;
              default:
                throw new BI.c(`InventoryEvent of no kind: what ${II}`)
            }
          }(II, LI, [eI, AI, XI], aI)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(II, LI, eI, AI) {
        this.zy("shotPlayer", {
          playerId: String(II),
          damage: LI,
          wasCrit: 0 !== AI,
          distance: eI
        })
      }
      localHurt(II, LI, eI) {
        if (0 === (eI & JI.Sb.Watched)) this.zy("closeShopOnDamaged", null);
        else if (!(0, ZI.g)()) return;
        this.guard((() => {
          fI.i.zy("damagedByOtherPlayer", {
            ua: null,
            direction: Number.isNaN(LI) ? null : LI,
            MA: II
          })
        }))
      }
      attackHit(II, LI, eI, AI, XI) {
        this.guard((() => {
          fI.i.zy("yourAttackHit", {
            UL: AI,
            screenPos: this.renderFrame.projectDirectionToScreenPos([II, LI, eI]),
            hitSelf: XI
          })
        }))
      }
      physicsType(II) {
        this.localPhysicsType = II, this.zy("PlayerPhysicsTypeUpdate", II)
      }
      vehicleEffect(II, LI, eI, AI, XI) {
        this.guard((() => {
          II === JI.Bd.UPDATE ? (0, jI.g)(LI, {
            icon: eI,
            level: AI,
            displayName: null,
            durationMs: XI
          }) : NI.e.remove(LI)
        }))
      }
      zoomChanged(II) {
        this.zoom = II, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.zy("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.zy("showBottomMessage", rK)
      }
      showZoom() {
        const II = this.scriptedCamera.holdsView();
        !this.zoomUnshown || II && this.zoomHeld || (this.zoomUnshown = !1, this.zy("cameraZoomSet", this.zoom)), this.zoomHeld = II
      }
      gunHit(II) {
        this.guard((() => {
          const {
            ua: LI,
            ya: eI
          } = (0, lK.b)(nK.q, II);
          fI.i.zy("damagedByOtherPlayer", {
            ua: LI,
            direction: eI
          })
        }))
      }
      uiEvent(II, LI, eI, AI, XI, aI, KI, SI) {
        this.guard((() => {
          SK(II, LI, [eI, AI, XI], aI, this.items, this.options.tables, (() => RK.decode(this.api.eventBytes(KI, SI))))
        }))
      }
      writeAltVeto(II) {
        const LI = this.cmd;
        if (!LI) return;
        let eI;
        try {
          eI = function(II, LI) {
            const eI = new Set;
            let AI = !1;
            for (const XI of II)
              if (XI.onPlayerAttemptAltAction) {
                if (AI = !0, !XI.altVetoBlocks) return {
                  mode: hI.ue.All,
                  roots: []
                };
                for (const II of XI.altVetoBlocks) eI.add(LI.getMetaInfo(II).rootId)
              } return AI ? eI.size > hI.Uc ? {
              mode: hI.ue.All,
              roots: []
            } : {
              mode: hI.ue.Filter,
              roots: [...eI]
            } : {
              mode: hI.ue.Off,
              roots: []
            }
          }(II, this.options.tables)
        } catch (XI) {
          this.onError(XI), eI = {
            mode: hI.ue.All,
            roots: []
          }
        }
        if (eI.mode === hI.ue.Off && !this.vetoSet) return;
        const AI = new Uint8Array(new Uint32Array(eI.roots).buffer);
        (0, hI.cg)(LI, 0, eI.mode, eI.roots.length, AI) ? this.vetoSet = eI.mode !== hI.ue.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(II) {
        const LI = this.cmd;
        if (!LI) return;
        const eI = function(II) {
          let LI = 0;
          for (const eI of II) eI.onPlayerAltAction && (LI |= 1 << hI.lc.AltAction), (eI.onPlayerClick || eI.onPlayerClickUp || eI.onPlayerAttackEntity) && (LI |= 1 << hI.lc.Click), eI.onPlayerChangeBlock && (LI |= 1 << hI.lc.ChangeBlock), eI.onPlayerDropItem && (LI |= 1 << hI.lc.DropItem);
          return LI
        }(II);
        (0 !== eI || this.hooksSet) && ((0, hI.mg)(LI, 0, eI) ? this.hooksSet = 0 !== eI : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const II = this.cmd;
        II && !this.stopped() && this.customButtons.write(II)
      }
      writePromptWatch() {
        const II = this.cmd,
          LI = this.promptWatch;
        LI !== this.promptWatchSent && II && !this.stopped() && (0, hI.Og)(II, 0, PK[LI]) && (this.promptWatchSent = LI)
      }
      writePublicLobby(II) {
        const LI = this.cmd;
        LI && II !== this.writtenPublicLobby && ((0, hI.Fg)(LI, 0, II ? 1 : 0) ? this.writtenPublicLobby = II : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(II) {
        const LI = this.cmd;
        LI && ((0, hI.ug)(LI, 0, null === II ? 0 : 1, null === II ? tK : qK.encode(II)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(II) {
        const LI = this.generation;
        for (const AI of this.owners) {
          if (LI !== this.generation) break;
          try {
            const LI = II(AI);
            if (void 0 !== LI) return LI
          } catch (eI) {
            this.report(eI)
          }
        }
      }
      zy(II, LI) {
        this.guard((() => {
          fI.i.zy(II, LI)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (II) {
          this.report(II)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (II) {
          this.report(II)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = nI.m.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const II = this.owners;
        let LI;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (AI) {
          LI = AI
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (AI) {
          LI ??= AI
        }
        this.round(II, IS, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (AI) {
          LI ??= AI
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (AI) {
          LI ??= AI
        }
        const eI = this.options.onSessionEnd;
        if (eI) try {
          eI()
        } catch (AI) {
          this.onError(AI)
        }
        void 0 !== LI && this.report(LI)
      }
      round(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const AI = this.generation;
        for (const aI of II) {
          if (AI !== this.generation) break;
          try {
            LI(aI)
          } catch (XI) {
            eI ? this.onError(XI) : this.report(XI)
          }
        }
      }
      guard(II) {
        try {
          II()
        } catch (LI) {
          this.report(LI)
        }
      }
    }

    function kK(II) {
      return II === hI.ed ? null : String(II)
    }

    function oK(II) {
      II.gy(JI.qd)
    }

    function IS(II) {
      var LI;
      null === (LI = II.onClose) || void 0 === LI || LI.call(II)
    }

    function LS(II, LI) {
      II.watch((() => {
        const eI = function(II) {
          const LI = [],
            eI = Math.min(vK, II.length);
          for (let XI = 0; XI < eI; XI++) {
            var AI;
            const eI = null === (AI = II.slot(XI)) || void 0 === AI ? void 0 : AI.typeObj,
              aI = eI ? (0, TK.gunTypeOf)(eI.id) : void 0;
            void 0 !== aI && LI.push(yX[aI])
          }
          return LI
        }(II);
        eI.length > 0 && (LI.preload(eI.flatMap((II => NX(II)))), LI.preload(NX(TX)))
      }))
    }
    const eS = "lavaEnter",
      AS = "lavaExit",
      XS = "lavaPop",
      aS = [eS, AS, XS];
    const KS = [...aS, ...UX];
    var SS = eI(38909),
      fS = eI(38887),
      GS = eI(13280),
      uS = eI(38925);

    function yS(II) {
      const LI = (0, fS.countDecodesAs)(new oA.Howl({
          src: [...(0, GS.u)(II).src],
          pool: 15,
          preload: !1
        }), "sound"),
        eI = LI.load.bind(LI);
      return LI.load = () => (LI._preload = !0, (0, uS.e)(II), eI()), LI
    }

    function TS(II, LI, eI) {
      const AI = II.listener;
      if (AI.positionX) HS(AI.positionX, LI, eI, 0), HS(AI.positionY, LI, eI, 1), HS(AI.positionZ, LI, eI, 2), HS(AI.forwardX, LI, eI, 3), HS(AI.forwardY, LI, eI, 4), HS(AI.forwardZ, LI, eI, 5), HS(AI.upX, LI, eI, 6), HS(AI.upY, LI, eI, 7), HS(AI.upZ, LI, eI, 8);
      else {
        let II = !1;
        for (let AI = 0; AI < 9; AI++) II ||= LI[AI] !== eI[AI];
        II && (AI.setPosition(LI[0], LI[1], LI[2]), AI.setOrientation(LI[3], LI[4], LI[5], LI[6], LI[7], LI[8]), eI.set(LI))
      }
    }

    function HS(II, LI, eI, AI) {
      LI[AI] !== eI[AI] && (II.value = LI[AI], eI[AI] = LI[AI])
    }
    class vS {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(II) {
        this.pose.set(II);
        const LI = oA.Howler.ctx;
        return !!LI && (LI !== this.watchedCtx && (this.watchedCtx = LI, this.written.fill(Number.NaN), LI.addEventListener("statechange", (() => {
          "running" === LI.state && TS(LI, this.pose, this.written)
        }))), "running" === LI.state && TS(LI, II, this.written), !0)
      }
      muffle(II) {
        (0, KX.i)(II)
      }
      muffleSound(II, LI, eI) {
        ! function(II, LI, eI) {
          var AI;
          const XI = II,
            aI = XI._webAudio ? null === (AI = XI._soundById(LI)) || void 0 === AI ? void 0 : AI._node : void 0,
            {
              ctx: KI,
              masterGain: SI
            } = oA.howlerOutput;
          if (!aI || !KI || !SI) return;
          const fI = AX.get(aI);
          if ((null === fI || void 0 === fI ? void 0 : fI.id) === LI && fI.muffle === eI) return;
          if (fI && XX(aI, fI), null === eI) return;
          const GI = aX(KI, SI, eI);
          aI.disconnect(SI), aI.connect(GI);
          const uI = () => {
            const II = AX.get(aI);
            (null === II || void 0 === II ? void 0 : II.id) === LI && XX(aI, II)
          };
          AX.set(aI, {
            howl: XI,
            id: LI,
            muffle: eI,
            restore: uI,
            input: GI,
            masterGain: SI
          }), XI.once("stop", uI, LI), XI.loop(LI) || XI.once("end", uI, LI)
        }(II, LI, eI)
      }
    }
    var cS = eI(42213);
    class JS {
      constructor(II) {
        this.screen = II, this.hidesHud = !1
      }
      show(II, LI) {
        this.screen.setFade(II.colour, II.alpha), this.screen.setLetterbox(!0 === LI.letterbox, II.alpha < 1), this.setHudHidden(!0 === LI.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(II) {
        this.hidesHud !== II && (this.hidesHud = II, VA.e.set({
          isUiHiddenByCamera: II
        }))
      }
    }
    let BS = null,
      hS = null;

    function pS() {
      return null === BS && (BS = document.createElement("div"), BS.className = "WasmCameraLayer", BS.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(BS)), BS
    }

    function zS() {
      return hS ??= new JS(new cS.e(pS)), hS
    }

    function dS() {
      var II;
      null === (II = hS) || void 0 === II || II.clear(), CS(null)
    }

    function CS(II) {
      VA.e.get("scriptedCameraFacing") !== II && VA.e.set({
        scriptedCameraFacing: II
      })
    }
    var wS = eI(9662),
      mS = eI(9580),
      US = eI(43978),
      sS = eI(44310),
      WS = eI(6120);
    const FS = Object.entries(hI.ic).reduce(((II, LI) => {
      let [eI, AI] = LI;
      return II[AI] = eI, II
    }), []);

    function lS(II, LI) {
      var eI;
      return 0 !== ((null !== (eI = II.itemFlags[LI]) && void 0 !== eI ? eI : 0) & hI.Hc.Stackable)
    }
    const nS = /^(0|[1-9][0-9]*)$/,
      DS = {
        displayName: (II, LI) => (0, TK.displayNameOf)(LI),
        description: (II, LI) => (0, TK.descriptionOf)(LI),
        type: (II, LI) => (0, TK.itemTypeOf)(LI),
        clipSize: (II, LI) => (0, TK.clipSizeOf)(LI),
        armourReduction: (II, LI) => (0, TK.armourReductionOf)(LI),
        dashImpulse: (II, LI) => (0, TK.dashImpulseOf)(LI),
        scopeType: (II, LI) => (0, TK.scopeTypeOf)(LI),
        stackable: lS,
        harvestType: (II, LI) => FS[II.blockHarvestTypes[LI]],
        harvestLevel: (II, LI) => {
          const eI = II.blockHarvestLevels[LI];
          return eI === hI.Oc ? void 0 : eI
        },
        harvests: (II, LI) => {
          var eI;
          const AI = null !== (eI = II.itemHarvests[LI]) && void 0 !== eI ? eI : 0;
          return 0 !== AI ? FS[AI] : void 0 === (0, TK.harvestsNullLevelOf)(LI) ? void 0 : null
        },
        level: (II, LI) => {
          var eI, AI;
          const XI = null !== (eI = II.itemLevels[LI]) && void 0 !== eI ? eI : hI.Oc;
          return XI !== hI.Oc ? XI : null !== (AI = (0, TK.harvestsNullLevelOf)(LI)) && void 0 !== AI ? AI : void 0
        }
      };

    function OS(II, LI, eI) {
      return NS(new Uint8Array(Math.floor(II.length / LI)), II, LI, eI)
    }

    function MS(II, LI, eI) {
      return NS(new Uint16Array(Math.floor(II.length / LI)), II, LI, eI)
    }

    function NS(II, LI, eI, AI) {
      const XI = new DataView(LI.buffer, LI.byteOffset, LI.byteLength);
      for (let aI = 0; aI < II.length; aI++) II[aI] = AI(XI, aI * eI);
      return II
    }
    class ZS {
      constructor(II, LI) {
        this.options = LI, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = II => {
          const LI = this.idOf(II);
          if (void 0 === LI) throw new Error(`No item is named ${II}, an item's root`);
          return LI
        };
        const eI = LI => {
            const eI = LI();
            return new Uint8Array(II.memory().buffer, II.scratch(), eI).slice()
          },
          AI = (new TextDecoder).decode(eI((() => II.queries.itemNames()))).split("\n"),
          XI = eI((() => II.queries.blockProps())),
          aI = eI((() => II.queries.itemProps()));
        this.props = {
          blockFlags: OS(XI, hI.D.BYTES, hI.D.flags),
          blockHarvestTypes: OS(XI, hI.D.BYTES, hI.D.harvestType),
          blockHarvestLevels: OS(XI, hI.D.BYTES, hI.D.harvestLevel),
          blockAttachedTops: MS(XI, hI.D.BYTES, hI.D.attachedTop),
          itemFlags: OS(aI, hI.Kc.BYTES, hI.Kc.flags),
          itemHarvests: OS(aI, hI.Kc.BYTES, hI.Kc.harvests),
          itemLevels: OS(aI, hI.Kc.BYTES, hI.Kc.level)
        }, (0, WS.m)(Object.freeze(AI)), (0, sS.f)()
      }
      idOf(II) {
        if ("number" === typeof II) return void 0 === (0, WS.f)(II) ? void 0 : II;
        const LI = (0, WS.d)(II);
        return void 0 === LI && nS.test(II) ? void 0 === (0, WS.f)(+II) ? void 0 : +II : LI
      }
      getMetaInfo(II) {
        if (!II || II === wS.e) return wS.g;
        const LI = this.idOf(II);
        if (void 0 === LI) throw new Error(`Item ${II} not found in registry`);
        return this.metaOf(LI)
      }
      blockRootId(II) {
        return 0 !== II && void 0 !== (0, WS.f)(II) ? this.metaOf(II).rootId : II
      }
      metaOf(II) {
        return this.metas[II] ??= (0, mS.i)((0, WS.f)(II), II, this.rootIdOf, (0, TK.rootMetaDescOf)(II))
      }
      getItemId(II) {
        if (!II || II === wS.e) return 0;
        const LI = this.idOf(II);
        if (void 0 === LI) throw new Error(`Invalid block name. You sent ${II}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return LI
      }
      getItemName(II) {
        if (!II || II === wS.e) return wS.e;
        const LI = this.idOf(II);
        if (void 0 === LI) throw new Error(`Item ${II} not found in registry`);
        return (0, WS.f)(LI)
      }
      blockNameToBlockId(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (II === wS.e) return 0;
        let eI = this.idOf(II);
        if (void 0 === eI || !this.isBlockId(eI)) {
          const LI = II.indexOf("|"),
            AI = LI > 0 ? (0, WS.d)(II.slice(0, LI)) : void 0;
          eI = void 0 !== AI && this.isBlockId(AI) && (0, TK.rootMetaDescOf)(AI) === II ? AI : void 0
        }
        if (void 0 !== eI) return eI;
        if (!LI) throw new Error(`Invalid block name. You sent ${II}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(II) {
        return II > 0 && II < this.props.blockFlags.length
      }
      nameOfId(II) {
        return 0 !== II && (0, WS.f)(II) || wS.e
      }
      itemType(II) {
        const LI = II ? this.idOf(II) : void 0;
        if (!LI) return null;
        let eI = this.types.get(LI);
        return void 0 === eI && (eI = Object.freeze({
          id: LI,
          name: (0, WS.f)(LI),
          meta: this.getMetaInfo(LI),
          stackable: lS(this.props, LI),
          type: (0, TK.itemTypeNameOf)(LI),
          clipSize: (0, TK.clipSizeOf)(LI),
          scopeType: (0, TK.scopeTypeOf)(LI),
          showsAimingUi: (0, TK.showsAimingUi)(LI)
        }), this.types.set(LI, eI)), eI
      }
      getItemStat(II, LI) {
        if (US.e.has(LI)) {
          const eI = "minChargeStateToUse" === LI ? this.getMetaInfo(II).rootName : this.getItemName(II),
            AI = this.options.get((0, US.h)(eI, LI));
          if (null !== AI && void 0 !== AI) return AI
        }
        return this.defaultStat(II, LI, this.statOf(LI))
      }
      getDisplayName(II) {
        return this.getItemStat(II, "displayName")
      }
      getDefaultItemStat(II, LI) {
        return this.defaultStat(II, LI, this.statOf(LI))
      }
      statOf(II) {
        const LI = DS[II];
        return void 0 === LI && function(II, LI) {
          throw new Error(`ClientApi.${II} is not available yet in the wasm client (${LI})`)
        }(`getItemStat("${II}")`, `a table of the stat: the wasm client answers ${Object.keys(DS).join(", ")}`), LI
      }
      defaultStat(II, LI, eI) {
        const AI = this.idOf(II),
          XI = void 0 === AI ? void 0 : eI(this.props, AI);
        return null !== XI && void 0 !== XI || "displayName" !== LI ? XI : this.getItemName(II)
      }
      getClientOption(II) {
        return this.options.get(II)
      }
      getGunStats(II) {
        return this.getClientOption(`${II}GunStats`)
      }
      watchClientOption(II, LI) {
        return this.options.subscribe(II, LI)
      }
      isSolidBlockId(II) {
        var LI;
        return 0 !== ((null !== (LI = this.props.blockFlags[II]) && void 0 !== LI ? LI : 0) & hI.C.Solid)
      }
      isStackableId(II) {
        return lS(this.props, II)
      }
      isFluidBlockId(II) {
        var LI;
        return 0 !== ((null !== (LI = this.props.blockFlags[II]) && void 0 !== LI ? LI : 0) & hI.C.Fluid)
      }
      canPlaceOverBlockId(II) {
        var LI;
        return 0 !== ((null !== (LI = this.props.blockFlags[II]) && void 0 !== LI ? LI : 0) & hI.C.PlaceOver)
      }
      attachedTopOf(II) {
        var LI;
        return null !== (LI = this.props.blockAttachedTops[II]) && void 0 !== LI ? LI : 0
      }
      isDroplessBlockId(II) {
        return (0, TK.dropsNothing)(II)
      }
    }

    function jS(II, LI) {
      const eI = new Map;
      return (AI, XI) => {
        const aI = LI.idOf(AI),
          KI = void 0 === aI ? null : (AI => {
            let XI = eI.get(AI);
            if (void 0 === XI) {
              const aI = II.queries.salvageRecipe(AI),
                KI = new DataView(II.memory().buffer, II.scratch(), aI),
                SI = [];
              for (let II = 0; II + hI.he.BYTES <= aI; II += hI.he.BYTES) SI.push(Object.freeze({
                item: LI.nameOfId(hI.he.item(KI, II)),
                amt: hI.he.amount(KI, II)
              }));
              XI = 0 === SI.length ? null : Object.freeze(SI), eI.set(AI, XI)
            }
            return XI
          })(aI);
        if (null === KI || void 0 === XI) return KI;
        const SI = XI <= 0 ? 1 : XI;
        return KI.map((II => {
          let {
            item: LI,
            amt: eI
          } = II;
          return {
            item: LI,
            amt: eI * SI
          }
        }))
      }
    }
    var QS = eI(41769),
      iS = eI(1576),
      VS = eI(39161),
      ES = eI(9960),
      xS = eI(9938),
      YS = eI(42105),
      rS = eI(1182),
      RS = eI(5869),
      qS = eI(42845),
      tS = eI(54250);
    const gS = -1,
      PS = new Uint8Array(0),
      bS = new TextEncoder;

    function kS(II) {
      if (null === II) return null;
      const LI = bS.encode(II);
      return LI.byteLength < JI.Ec ? LI : LI.subarray(0, JI.Ec - 1)
    }
    class oS {
      constructor(II) {
        this.deps = II, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = gS, this.keyframesSettled = !1, this.reloadFrom = gS
      }
      reloadKeyframes() {
        var II, LI;
        this.keyframesVersion = gS, this.reloadFrom = null !== (II = null === (LI = this.view()) || void 0 === LI ? void 0 : LI.version) && void 0 !== II ? II : gS
      }
      setPlayback(II) {
        const LI = 1 === this.deps.core.aII(II);
        return LI && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = gS, this.reloadFrom = gS), LI
      }
      async open(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const AI = await this.deps.replay.open(II, LI, eI);
        return "opening" === AI && (this.reloadKeyframes(), this.deps.recorder.prefetch()), AI
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(II)), LI)
      }
      setSpeed(II) {
        this.deps.replay.setSpeed(II)
      }
      setCameraMode(II) {
        this.deps.replay.setCameraMode(tS.c.indexOf(II))
      }
      view() {
        var II;
        const LI = hI.u.replayViewPtr(this.deps.apiView(), 0);
        if (0 === LI) return this.lastView = null, null;
        const eI = new DataView(this.deps.buffer(), LI, hI.Zd.BYTES),
          AI = hI.Zd.version(eI, 0),
          XI = this.lastView;
        if (null !== XI && XI.version === AI) return XI;
        const aI = hI.Zd.markIn(eI, 0),
          KI = {
            version: AI,
            state: hI.Zd.state(eI, 0),
            cameraMode: null !== (II = tS.c[hI.Zd.cameraMode(eI, 0)]) && void 0 !== II ? II : "recording",
            gy: hI.Zd.gy(eI, 0),
            totalTicks: hI.Zd.totalTicks(eI, 0),
            speed: hI.Zd.speed(eI, 0),
            mark: aI === hI.Xd ? null : {
              inTick: aI,
              outTick: hI.Zd.markOut(eI, 0)
            },
            editVersion: hI.Zd.editVersion(eI, 0)
          };
        return this.lastView = KI, KI
      }
      keyframes() {
        const II = this.view();
        if (null === II) return [];
        II.version !== this.reloadFrom && (this.reloadFrom = gS);
        const LI = this.reloadFrom === gS && II.state !== JI.fd.Cropping && II.state !== JI.fd.None,
          eI = LI ? II.editVersion : II.version;
        if (eI === this.keyframesVersion && LI === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: AI
        } = this.deps, XI = AI.M_(), aI = AI.xH(), KI = [];
        if (0 !== aI && XI > 0) {
          const II = new DataView(this.deps.buffer(), aI, XI * JI.vc);
          for (let LI = 0; LI < XI; LI++) {
            const eI = LI * JI.vc,
              AI = LI => II.getFloat64(eI + LI, !0);
            KI.push({
              gy: II.getUint32(eI + JI.Cc, !0),
              position: [AI(JI.Bc), AI(JI.Bc + 8), AI(JI.Bc + 16)],
              direction: [AI(JI.xc), AI(JI.xc + 8), AI(JI.xc + 16)],
              easing: [AI(JI.yc), AI(JI.yc + 8), AI(JI.yc + 16), AI(JI.yc + 24)]
            })
          }
        }
        return this.keyframesVersion = eI, this.keyframesSettled = LI, this.lastKeyframes = KI, KI
      }
      addKeyframe() {
        const II = this.deps.apiView(),
          LI = [hI.u.eye(II, 0, 0), hI.u.eye(II, 0, 1), hI.u.eye(II, 0, 2)];
        return this.deps.replay.addKeyframe(LI, function(II, LI) {
          const eI = Math.cos(LI);
          return [eI * Math.sin(II), -Math.sin(LI), eI * Math.cos(II)]
        }(hI.u.heading(II, 0), hI.u.pitch(II, 0)))
      }
      setKeyframe(II) {
        return this.deps.replay.setKeyframe(II.gy, Float64Array.from([...II.position, ...II.direction, ...II.easing]))
      }
      moveKeyframe(II, LI) {
        return this.deps.replay.moveKeyframe(II, LI)
      }
      deleteKeyframes(II, LI) {
        return this.deps.replay.deleteKeyframes(II, LI)
      }
      setMark(II) {
        var LI, eI;
        return this.deps.replay.setMark(null !== (LI = null === II || void 0 === II ? void 0 : II.inTick) && void 0 !== LI ? LI : -1, null !== (eI = null === II || void 0 === II ? void 0 : II.outTick) && void 0 !== eI ? eI : -1)
      }
      crop(II, LI) {
        const eI = this.deps.replay.crop(II, LI);
        return eI && this.reloadKeyframes(), eI
      }
      save(II) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(II)
      }
      recorderControl(II) {
        this.deps.recorder.control(II)
      }
      recorderPrefs(II, LI) {
        this.deps.recorder.prefs(II, LI)
      }
      recorderOption(II, LI) {
        const eI = this.deps.cmd();
        return null !== eI && (0, hI.Rf)(eI, 0, II, null === LI ? PS : bS.encode(LI))
      }
      recordFlyingText(II, LI, eI, AI) {
        const XI = this.deps.cmd(),
          aI = Math.max(0, Math.min(4294967295, Math.round(AI)));
        return null !== XI && (0, hI.Nf)(XI, 0, LI, eI, aI, bS.encode(II))
      }
      recordPlayerKilled(II, LI, eI, AI) {
        const XI = this.deps.cmd();
        return null !== XI && (0, hI.Uf)(XI, 0, II, LI, Math.max(0, eI), bS.encode(AI))
      }
      recordKillfeed(II, LI, eI) {
        var AI, XI;
        const aI = this.deps.cmd(),
          KI = function(II) {
            const LI = II.reduce(((II, LI) => {
                var eI;
                return II + AK.Hb + (null !== (eI = null === LI || void 0 === LI ? void 0 : LI.byteLength) && void 0 !== eI ? eI : 0)
              }), 0),
              eI = new Uint8Array(LI),
              AI = new DataView(eI.buffer);
            let XI = 0;
            for (const KI of II) {
              var aI;
              AI.setUint16(XI, null !== (aI = null === KI || void 0 === KI ? void 0 : KI.byteLength) && void 0 !== aI ? aI : JI.Ec, !0), XI += AK.Hb, null !== KI && (eI.set(KI, XI), XI += KI.byteLength)
            }
            return eI
          }([kS(II.name), kS(II.colour), kS(LI.name), kS(LI.colour), kS(eI)]);
        return null !== aI && (0, hI.Pf)(aI, 0, null !== (AI = II.id) && void 0 !== AI ? AI : hI.id, null !== (XI = LI.id) && void 0 !== XI ? XI : hI.id, KI)
      }
      recorderSession(II, LI) {
        this.deps.recorder.session({
          session: LI,
          lobbyType: II.lobbyType,
          game: II.gameNameWithVariation,
          lobby: II.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.U_()
      }
      filePartDone(II, LI) {
        this.deps.recorder.filePartDone(II, LI)
      }
      fileDone(II) {
        this.deps.recorder.fileDone(II)
      }
    }
    const If = -2147483648;
    class Lf {
      constructor(II) {
        var LI;
        this.deps = II, this.state = yK.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (LI = II.now) && void 0 !== LI ? LI : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var II, LI, eI;
        return null === (II = null === (LI = (eI = this.deps).live) || void 0 === LI ? void 0 : LI.call(eI)) || void 0 === II || II
      }
      activated(II) {
        var LI, eI;
        this.live && (this.viewerShown(!0 === (null === (LI = (eI = this.deps).viewerOpen) || void 0 === LI ? void 0 : LI.call(eI))), this.deps.client.recorderSession(II, (0, tS.e)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var II, LI;
        this.live && (this.state.recording || !0 !== (null === (II = (LI = this.deps).viewerOpen) || void 0 === II ? void 0 : II.call(LI))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(JI.Oc.ToggleRecording)) : this.deps.notify(xS.b.appCantSave) : this.deps.notify(xS.b.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(JI.Oc.SaveClip) : this.deps.notify(xS.b.appCantSave) : this.deps.notify(xS.b.clippingNotOn)
      }
      viewerShown(II) {
        this.live && this.deps.client.recorderControl(II ? JI.Oc.ViewerOpened : JI.Oc.ViewerClosed)
      }
      setPrefs(II, LI) {
        if (this.live) {
          const eI = II && this.deps.canDownload();
          eI && this.releaseOptions(), this.deps.client.recorderPrefs(eI, LI)
        }
      }
      setAllOptions(II) {
        var LI;
        this.live && (null === (LI = this.heldOptions) || void 0 === LI || LI.clear(), II.forEach(((II, LI) => {
          this.sendOption(LI, II)
        })))
      }
      setOption(II, LI) {
        this.live && (this.heldOptions ? this.heldOptions.set(II, LI) : this.sendOption(II, LI))
      }
      releaseOptions() {
        const II = this.heldOptions;
        if (II) {
          this.heldOptions = null;
          for (const [LI, eI] of II) this.sendOption(LI, eI)
        }
      }
      sendOption(II, LI) {
        var eI;
        this.deps.client.recorderOption(II, void 0 === LI || null === LI ? null : null !== (eI = JSON.stringify(LI)) && void 0 !== eI ? eI : null)
      }
      recordFlyingText(II, LI, eI, AI) {
        this.live && this.deps.client.recordFlyingText(II, LI, eI, AI)
      }
      recordPlayerKilled(II, LI, eI, AI) {
        this.live && this.deps.client.recordPlayerKilled(II, LI, eI, AI)
      }
      recordKillfeed(II, LI, eI) {
        this.live && this.deps.client.recordKillfeed(II, LI, eI)
      }
      gy() {
        let II = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, II = {
            ...II,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const LI = Math.floor((this.now() - this.recordingSince) / 1e3);
          LI !== II.seconds && (II = {
            ...II,
            seconds: LI
          })
        }
        this.set(II)
      }
      onEvent(II) {
        var LI, eI;
        const {
          notify: AI
        } = this.deps, XI = xS.b;
        switch (II.what) {
          case JI.Nc.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), AI(XI.recordingStarted);
            break;
          case JI.Nc.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && AI(XI.recordingStopped), this.saveState(JI.Xc.Recording, "saving");
            break;
          case JI.Nc.RecordingDiscarded:
            this.stopRecording(), AI(XI.recordingDiscarded);
            break;
          case JI.Nc.RecordingTurnedOff:
            this.stopRecording(), AI(XI.recordingTurnedOff);
            break;
          case JI.Nc.LimitReached:
            this.deps.canDownload() && AI(XI.limitReached);
            break;
          case JI.Nc.ClipSaved:
            this.saveState(JI.Xc.Clip, "saving");
            break;
          case JI.Nc.ClipEmpty:
            AI(XI.clipEmpty);
            break;
          case JI.Nc.ClippingNotOn:
            AI(XI.clippingNotOn);
            break;
          case JI.Nc.Disallowed:
            AI(XI.disallowed);
            break;
          case JI.Nc.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case JI.Nc.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case JI.Nc.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case JI.Nc.SaveBusy:
            null === (LI = (eI = this.deps).onSaveState) || void 0 === LI || LI.call(eI, II.kind, "busy"), AI(XI.saveBusy);
            break;
          case JI.Nc.CloseViewerFirst:
            AI(XI.closeViewerFirst)
        }
      }
      fileReady(II, LI) {
        if (!this.deps.canDownload()) return this.saveState(II, "failed"), void this.deps.notify(xS.b.appCantSave);
        this.deps.download(LI), this.saveState(II, "done"), this.deps.notify(II === JI.Xc.Clip ? xS.b.clipSaved : xS.b.recordingSaved)
      }
      failed(II) {
        this.saveState(II, "failed"), this.deps.notify(II === JI.Xc.Clip ? xS.b.clipFailed : xS.b.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(yK.c)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(II, LI) {
        var eI, AI;
        null === (eI = (AI = this.deps).onSaveState) || void 0 === eI || eI.call(AI, II, LI)
      }
      set(II) {
        II !== this.state && (this.state = II, this.deps.onState(II))
      }
    }
    const ef = new TextDecoder;

    function Af(II, LI, eI, AI) {
      const XI = [];
      for (let aI = 0; aI < AI; aI++) {
        if (LI + AK.Hb > eI) return null;
        const AI = II.getUint16(LI, !0);
        if (LI += AK.Hb, AI !== JI.Ec) {
          if (LI + AI > eI) return null;
          XI.push(ef.decode(new Uint8Array(II.buffer, II.byteOffset + LI, AI))), LI += AI
        } else XI.push(null)
      }
      return LI === eI ? XI : null
    }

    function Xf(II, LI) {
      let eI = new DataView(new ArrayBuffer(0)),
        AI = !0;
      const XI = {
        replayFailed: (LI, eI, AI) => {
          II.replayFailed({
            reason: LI,
            code: eI,
            version: AI
          })
        },
        replayOption: (LI, XI, aI, KI) => {
          const SI = function(II, LI, eI, AI) {
            switch (LI) {
              case JI.Zc.Cleared:
                return 0 === AI ? null : void 0;
              case JI.Zc.Text:
                return ef.decode(new Uint8Array(II.buffer, II.byteOffset + eI, AI));
              case JI.Zc.Int:
                return AI === Int32Array.BYTES_PER_ELEMENT ? II.getInt32(eI, !0) : void 0;
              case JI.Zc.Double:
                return AI === Float64Array.BYTES_PER_ELEMENT ? II.getFloat64(eI, !0) : void 0;
              default:
                return
            }
          }(eI, XI, aI, KI);
          void 0 !== SI ? II.replayOption({
            key: LI,
            value: SI
          }) : AI = !1
        },
        replayUiEvent: (LI, XI, aI, KI, SI, fI) => {
          const GI = function(II, LI, eI, AI, XI, aI, KI) {
            const SI = aI + KI;
            switch (LI) {
              case JI.bd.FlyingText: {
                const KI = Af(II, aI, SI, 1);
                return null !== KI && null !== KI[0] ? {
                  what: LI,
                  va: eI,
                  Ha: AI,
                  angle: XI,
                  contentJson: KI[0]
                } : null
              }
              case JI.bd.PlayerKilled: {
                const AI = Af(II, aI, SI, 3);
                return AI ? {
                  what: LI,
                  killstreak: eI,
                  dead: AI[0],
                  killer: AI[1],
                  withItem: AI[2]
                } : null
              }
              case JI.bd.Killfeed: {
                const eI = Af(II, aI, SI, 7);
                return eI ? {
                  what: LI,
                  killerId: eI[0],
                  killerName: eI[1],
                  killerColour: eI[2],
                  victimId: eI[3],
                  victimName: eI[4],
                  victimColour: eI[5],
                  withItem: eI[6]
                } : null
              }
              default:
                return null
            }
          }(eI, LI, XI, aI, KI, SI, fI);
          null !== GI ? II.replayUiEvent(GI) : AI = !1
        },
        replayFilePart: (eI, XI, aI, KI) => {
          const SI = LI();
          aI + KI > SI.byteLength ? AI = !1 : II.filePart(eI, XI, new Uint8Array(SI, aI, KI).slice())
        },
        replayFileReady: (LI, eI, AI, XI) => {
          II.fileReady({
            save: LI,
            kind: eI,
            parts: AI,
            bytes: XI
          })
        },
        recorderEvent: (LI, eI, AI) => {
          II.recorderEvent({
            what: LI,
            kind: eI,
            save: AI
          })
        },
        replayOpened: (LI, AI, XI) => {
          II.replayOpened(ef.decode(new Uint8Array(eI.buffer, eI.byteOffset + AI, XI)))
        }
      };
      return (II, LI, aI, KI) => !(II < JI.gb.ReplayFailed || II > JI.gb.RecorderEvent) && (eI = LI, AI = !0, (0, hI.ze)(II, LI, aI, KI, XI) && AI)
    }

    function af(II) {
      let LI = null;
      const eI = Xf(II, (() => {
        if (null === LI) throw new Error("a recorder event read outside recorderEventReader's call");
        return LI.buffer
      }));
      return (II, AI) => {
        LI = AI;
        try {
          ! function(II, LI) {
            const eI = II.slice(),
              AI = new DataView(eI.buffer);
            for (let XI = 0; XI < eI.byteLength;) {
              if (XI + JI.db > eI.byteLength) throw new Error(`the recorder module's events end mid-head at ${XI}`);
              const II = AI.getUint32(XI, !0),
                aI = 65535 & II,
                KI = II >>> 16,
                SI = XI + JI.db;
              if (SI + KI > eI.byteLength || !LI(aI, AI, SI, KI)) throw new Error(`the recorder module wrote a malformed event ${aI} (${KI} bytes) at ${XI}`);
              XI = SI + (0, JI.qe)(KI)
            }
          }(II, eI)
        } finally {
          LI = null
        }
      }
    }
    class Kf {
      constructor(II, LI) {
        this.acks = II, this.handlers = LI, this.parts = new Map
      }
      onPart(II, LI, eI) {
        let AI = this.parts.get(II);
        AI || (AI = [], this.parts.set(II, AI)), AI[LI] = eI, this.acks.filePartDone(II, LI)
      }
      onReady(II) {
        var LI;
        const eI = null !== (LI = this.parts.get(II.save)) && void 0 !== LI ? LI : [];
        this.parts.delete(II.save);
        const AI = function(II, LI, eI) {
          if (II.length !== LI) return null;
          let AI = 0;
          for (let KI = 0; KI < LI; KI++) {
            if (void 0 === II[KI]) return null;
            AI += II[KI].byteLength
          }
          if (AI !== eI) return null;
          if (1 === LI) return II[0];
          const XI = new Uint8Array(eI);
          let aI = 0;
          for (const KI of II) XI.set(KI, aI), aI += KI.byteLength;
          return XI
        }(eI, II.parts, II.bytes);
        this.acks.fileDone(II.save), null === AI ? this.handlers.fileIncomplete(II.save, II.kind) : this.handlers.fileReady(II.save, II.kind, AI)
      }
      onDiscarded(II) {
        this.parts.delete(II)
      }
    }

    function Sf() {
      return eI.e(84).then((() => eI(65308)))
    }
    class ff {
      constructor(II) {
        var LI;
        this.deps = II, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: eI
        } = II;
        this.recorder = new Lf({
          client: eI,
          live: () => {
            var II;
            return !0 !== (null === (II = this.viewer) || void 0 === II ? void 0 : II.inPlayback)
          },
          viewerOpen: II.viewerOpen,
          notify: II.notify,
          download: LI => {
            var eI;
            null === (eI = II.download) || void 0 === eI || eI.call(II, LI)
          },
          canDownload: null !== (LI = II.canDownload) && void 0 !== LI ? LI : () => !0,
          onState: II.onRecorderState,
          onSaveState: II.onSaveState
        }), this.parts = new Kf(eI, {
          fileReady: (II, LI, eI) => {
            var AI;
            LI === JI.Xc.Edited ? null === (AI = this.viewer) || void 0 === AI || AI.saveDone(eI) : this.recorder.fileReady(LI, eI)
          },
          fileIncomplete: (II, LI) => {
            this.saveFailed(LI)
          }
        });
        const AI = {
          replayFailed: II => {
            var LI;
            null === (LI = this.viewer) || void 0 === LI || LI.onFailed(II)
          },
          replayOption: LI => {
            var eI;
            null === (eI = II.onReplayOption) || void 0 === eI || eI.call(II, LI)
          },
          replayUiEvent: LI => {
            var eI;
            null === (eI = II.onReplayUiEvent) || void 0 === eI || eI.call(II, LI)
          },
          filePart: (II, LI, eI) => {
            this.parts.onPart(II, LI, eI)
          },
          fileReady: II => {
            this.parts.onReady(II)
          },
          replayOpened: LI => {
            var eI;
            null === (eI = II.onReplayOpened) || void 0 === eI || eI.call(II, LI)
          },
          recorderEvent: II => {
            var LI;
            switch (II.what) {
              case JI.Nc.FileDiscarded:
                this.parts.onDiscarded(II.save);
                break;
              case JI.Nc.SaveFailed:
                this.saveFailed(II.kind);
                break;
              case JI.Nc.SaveBusy:
                if (null !== (LI = this.viewer) && void 0 !== LI && LI.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(II);
                break;
              default:
                this.recorder.onEvent(II)
            }
          }
        };
        this.sink = function(II, LI) {
          return {
            onReplayEvent: Xf(II, LI)
          }
        }(AI, II.buffer), this.recorderEvents = af(AI)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var II;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (II = this.deps.loadViewer) && void 0 !== II ? II : Sf)().catch((II => {
          throw this.viewerChunk = null, II
        })), this.viewerChunk.then((II => (this.viewer ??= new II.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var II, LI;
            null === (II = (LI = this.deps).onViewerChange) || void 0 === II || II.call(LI)
          }
        }), this.viewer))))
      }
      activated(II) {
        this.recorder.activated(II)
      }
      afterFrame(II) {
        try {
          II > 0 && this.recorder.gy()
        } finally {
          var LI;
          null === (LI = this.viewer) || void 0 === LI || LI.afterFrame()
        }
      }
      end() {
        var II;
        null === (II = this.viewer) || void 0 === II || II.end()
      }
      saveFailed(II) {
        var LI;
        II === JI.Xc.Edited ? null === (LI = this.viewer) || void 0 === LI || LI.saveFailed(!1) : this.recorder.failed(II)
      }
    }
    var Gf = eI(43926),
      uf = eI(43942),
      yf = eI(7681),
      Tf = eI(44142);
    class Hf {
      constructor(II) {
        this.deps = II, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(II, LI) {
        if (!this.deps.live() || 0 === II && 0 === LI) return;
        const eI = (0, Ue.g)(0, performance.now()),
          AI = this.deps.dragScale();
        (0, Tf.j)((() => {
          (0, Ue.i)(JI.Eb.MouseDown, 0, 0, 0, eI), (0, Ue.i)(JI.Eb.MouseMove, 0, II * AI, LI * AI, 0), (0, Ue.i)(JI.Eb.MouseUp, 0, 0, 0, eI)
        }))
      }
      move(II) {
        var LI, eI;
        this.analogue[0] = null !== (LI = null === II || void 0 === II ? void 0 : II.x) && void 0 !== LI ? LI : 0, this.analogue[1] = null !== (eI = null === II || void 0 === II ? void 0 : II.y) && void 0 !== eI ? eI : 0, this.send()
      }
      holdVertical(II, LI) {
        const eI = "freeCamUp" === II ? hI.Zb.Up : hI.Zb.Down;
        this.keys = LI ? this.keys | eI : this.keys & ~eI, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const II = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== II && !(0, hI.We)(II, 0, this.analogue, this.keys)
      }
    }
    var vf = eI(6397),
      Jf = eI(1110),
      Bf = eI(121),
      hf = eI(12952),
      pf = eI(39115),
      zf = eI(12825),
      df = eI(5763);

    function Cf() {
      const II = VA.e.get("clientEscMenuOptions"),
        LI = (0, Jf.p)(II);
      return {
        mouse: (0, Bf.isMobile)() ? LI : II.mouseSensitivity,
        touch: LI,
        fovPercent: (0, Jf.j)(II)
      }
    }

    function wf() {
      const II = (0, hf.d)(),
        LI = Cf().mouse;
      return LI > 0 ? II / LI : 1
    }

    function mf(II) {
      const LI = () => {
        II.setSoundPrefs(VA.e.get("soundVolume"), VA.e.get("soundOnFromAd"))
      };
      let eI = null;
      const AI = () => {
        const {
          showFog: LI,
          enableLighting: AI,
          fogChunkDistance: XI,
          chunkFadeIn: aI
        } = VA.e.get("clientEscMenuOptions"), KI = {
          showFog: LI,
          lighting: AI,
          fogChunks: XI,
          chunkFade: aI,
          cellLight: (0, vf.k)("cellLight") ? (0, vf.k)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        eI && (0, JI.ae)(eI) === (0, JI.ae)(KI) && eI.fogChunks === XI || (eI = KI, II.setEnvPrefs(eI))
      };
      let XI = null;
      const aI = () => {
        const LI = function() {
          const II = VA.e.get("clientEscMenuOptions");
          return {
            nametagsHidden: VA.e.get("areNametagsHidden"),
            crouchToggle: II.crouchIsToggle,
            bhopDisabled: II.disableBunnyHopping,
            disableBobbing: II.disableBobbing,
            ezTowering: II.ezTowering,
            ezBridging: II.ezBridging,
            showChunkBorders: II.showChunkBorders,
            touchWalk: !(0, zf.d)(),
            edgeGuard: II.touchEdgeGuard,
            nametagCutDistance: (0, pf.i)(),
            plainOthers: (0, df.m)()
          }
        }();
        (0, KI.id)(XI, LI) || (XI = LI, II.setUiPrefs(LI))
      };
      let SI = null;
      const GI = () => {
        const LI = Cf();
        (0, KI.id)(SI, LI) || (SI = LI, II.setLookPrefs(LI))
      };
      LI(), AI(), aI(), GI();
      const uI = [(0, fI.j)("appManagerUpdated|soundVolume", LI), (0, fI.j)("appManagerUpdated|soundOnFromAd", LI), (0, fI.j)("appManagerUpdated|clientEscMenuOptions", (() => {
        AI(), aI(), GI()
      })), (0, fI.j)(zf.c, aI), (0, fI.j)("appManagerUpdated|enabledDebugFeatures", AI), (0, fI.j)("appManagerUpdated|areNametagsHidden", aI), (0, fI.j)("appManagerUpdated|showDistantNametags", aI), (0, Jf.s)(GI)];
      return () => {
        for (const II of uI) II()
      }
    }
    var Uf = eI(44115),
      sf = eI(44121);
    var Wf = (0, sf.b)("lend"),
      Ff = (0, sf.b)("starting"),
      lf = (0, sf.b)("generation"),
      nf = (0, sf.b)("end");
    class Df {
      constructor(II) {
        this.deps = II, Object.defineProperty(this, nf, {
          value: Of
        }), Object.defineProperty(this, Wf, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ff, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, lf, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, Uf.e)(this, Wf)[Wf] || (0, Uf.e)(this, Ff)[Ff]
      }
      async start(II) {
        if (this.active) return "busy";
        const LI = (0, Uf.e)(this, lf)[lf];
        (0, Uf.e)(this, Ff)[Ff] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, Uf.e)(this, Ff)[Ff] = !1
        }
        if (LI !== (0, Uf.e)(this, lf)[lf]) return "refused";
        const eI = this.deps.beginSave();
        if (!eI) return "refused";
        const AI = Number(BigInt.asUintN(32, II)),
          XI = Number(BigInt.asUintN(32, II >> 32n));
        let aI = "refused";
        return this.deps.recorderCall(((II, LI) => {
          const KI = eI.editState,
            SI = II.stage(KI.length);
          0 !== SI ? (new Uint8Array(LI.buffer, SI, KI.length).set(KI), II.yLI(eI.headLen, AI, XI) && (aI = "sealing")) : aI = "tooLarge"
        }), !0), "sealing" !== aI ? (eI.end(), aI) : ((0, Uf.e)(this, Wf)[Wf] = eI, "sealing")
      }
      beforeRecorderStep() {
        const II = (0, Uf.e)(this, Wf)[Wf];
        if (!II) return null;
        let LI = -1,
          eI = 0;
        if (!this.deps.recorderCall((II => {
            LI = II.TLI(), LI > 0 && (eI = II.HLI())
          }))) return (0, Uf.e)(this, nf)[nf](II, "stopped");
        if (LI < 0) return (0, Uf.e)(this, nf)[nf](II, "read");
        if (0 === LI) return null;
        const AI = II.head(eI, LI);
        let XI = !1;
        if (AI && this.deps.recorderCall(((II, eI) => {
            const aI = II.stage(LI);
            0 !== aI && (new Uint8Array(eI.buffer, aI, LI).set(AI), XI = !0)
          }), !0), XI) return null;
        const aI = II.givenUp();
        this.deps.recorderCall((II => {
          II.vLI()
        }));
        const KI = (0, Uf.e)(this, nf)[nf](II, aI ? "givenUp" : "stopped");
        return aI && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), KI
      }
      stop() {
        (0, Uf.e)(this, lf)[lf]++;
        const II = (0, Uf.e)(this, Wf)[Wf];
        II && (this.deps.recorderCall((II => {
          II.vLI()
        })), (0, Uf.e)(this, nf)[nf](II, "stopped"))
      }
    }

    function Of(II, LI) {
      return (0, Uf.e)(this, Wf)[Wf] = null, II.end(), LI
    }

    function Mf(II, LI) {
      const eI = new Uint8Array(4),
        AI = new DataView(eI.buffer);
      return AI.setUint8(0, II ? 1 : 0), AI.setUint16(2, Math.max(0, Math.min(65535, Math.round(LI))), !0), eI
    }

    function Nf(II, LI) {
      return II > function(II) {
        return 16777216 + 314572.8 * Math.max(0, II)
      }(LI) + 33554432
    }
    let Zf = null;

    function jf(II) {
      return Zf ??= async function(II) {
        const LI = II.loadInFlight();
        LI && await LI.catch((() => {}));
        if (II.trapped()) return "trapped";
        if (II.busy() || !Nf(II.memoryBytes(), II.clipSeconds())) return "my";
        II.unload();
        let eI = !1;
        try {
          eI = await II.load()
        } catch {
          eI = !1
        }
        if (!eI) return II.trapped() ? "trapped" : II.Av() ? "Av" : "failed";
        return "recycled"
      }(II).finally((() => {
        Zf = null
      })), Zf
    }
    const Qf = "Replay recording couldn't load, so try again.",
      Vf = "Replay recording stopped working, so reload the page to record replays again.",
      Ef = new Set([JI.Oc.ToggleRecording, JI.Oc.SaveClip]);
    let xf = 0;
    const Yf = new WeakSet;
    var rf = (0, sf.b)("bindings"),
      Rf = (0, sf.b)("module"),
      qf = (0, sf.b)("memory"),
      tf = (0, sf.b)("trapped"),
      gf = (0, sf.b)("busyAtStep"),
      Pf = (0, sf.b)("Av"),
      bf = (0, sf.b)("recycleDue"),
      kf = (0, sf.b)("loading"),
      of = (0, sf.b)("generation"),
      IG = (0, sf.b)("viewDrawn"),
      LG = (0, sf.b)("refusedByGame"),
      eG = (0, sf.b)("loadedAhead"),
      AG = (0, sf.b)("clip"),
      XG = (0, sf.b)("session"),
      aG = (0, sf.b)("control"),
      KG = (0, sf.b)("deferred"),
      SG = (0, sf.b)("coreU8"),
      fG = (0, sf.b)("coreU32"),
      GG = (0, sf.b)("moduleU8"),
      uG = (0, sf.b)("edited"),
      yG = (0, sf.b)("sendSession"),
      TG = (0, sf.b)("checkNotInEvents"),
      HG = (0, sf.b)("clipping"),
      vG = (0, sf.b)("busy"),
      cG = (0, sf.b)("useHeldClipping"),
      JG = (0, sf.b)("loadAhead"),
      BG = (0, sf.b)("reportLoad"),
      hG = (0, sf.b)("unloadOvertaken"),
      pG = (0, sf.b)("dropLoadAhead"),
      zG = (0, sf.b)("use"),
      dG = (0, sf.b)("ensureLoaded"),
      CG = (0, sf.b)("loadOnce"),
      wG = (0, sf.b)("recycleAfterStep"),
      mG = (0, sf.b)("settleRecycle"),
      UG = (0, sf.b)("load"),
      sG = (0, sf.b)("attach"),
      WG = (0, sf.b)("resendHeld"),
      FG = (0, sf.b)("recycle"),
      lG = (0, sf.b)("send"),
      nG = (0, sf.b)("unload"),
      DG = (0, sf.b)("moduleGone"),
      OG = (0, sf.b)("dropModule"),
      MG = (0, sf.b)("coreBytes"),
      NG = (0, sf.b)("coreWords"),
      ZG = (0, sf.b)("moduleBytes"),
      jG = (0, sf.b)("loadFailed"),
      QG = (0, sf.b)("call"),
      iG = (0, sf.b)("guard"),
      VG = (0, sf.b)("trapOn");
    class EG {
      constructor(II) {
        this.deps = II, Object.defineProperty(this, VG, {
          value: Bu
        }), Object.defineProperty(this, iG, {
          value: Ju
        }), Object.defineProperty(this, QG, {
          value: cu
        }), Object.defineProperty(this, jG, {
          value: vu
        }), Object.defineProperty(this, ZG, {
          value: Hu
        }), Object.defineProperty(this, NG, {
          value: Tu
        }), Object.defineProperty(this, MG, {
          value: yu
        }), Object.defineProperty(this, OG, {
          value: uu
        }), Object.defineProperty(this, DG, {
          value: Gu
        }), Object.defineProperty(this, nG, {
          value: fu
        }), Object.defineProperty(this, lG, {
          value: Su
        }), Object.defineProperty(this, FG, {
          value: Ku
        }), Object.defineProperty(this, WG, {
          value: au
        }), Object.defineProperty(this, sG, {
          value: Xu
        }), Object.defineProperty(this, UG, {
          value: Au
        }), Object.defineProperty(this, mG, {
          value: eu
        }), Object.defineProperty(this, wG, {
          value: Lu
        }), Object.defineProperty(this, CG, {
          value: Iu
        }), Object.defineProperty(this, dG, {
          value: oG
        }), Object.defineProperty(this, zG, {
          value: kG
        }), Object.defineProperty(this, pG, {
          value: bG
        }), Object.defineProperty(this, hG, {
          value: PG
        }), Object.defineProperty(this, BG, {
          value: gG
        }), Object.defineProperty(this, JG, {
          value: tG
        }), Object.defineProperty(this, cG, {
          value: qG
        }), Object.defineProperty(this, vG, {
          value: RG
        }), Object.defineProperty(this, HG, {
          value: rG
        }), Object.defineProperty(this, TG, {
          value: YG
        }), Object.defineProperty(this, yG, {
          value: xG
        }), Object.defineProperty(this, rf, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Rf, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, qf, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, tf, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, gf, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Pf, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, bf, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, kf, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, of, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, IG, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, LG, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, eG, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, AG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, XG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, aG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, KG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, SG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, fG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, GG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, uG, {
          writable: !0,
          value: void 0
        }), (0, Uf.e)(this, uG)[uG] = new Df({
          ensureLoaded: () => (0, Uf.e)(this, dG)[dG]("edited"),
          recorderCall: (II, LI) => {
            LI && (0, Uf.e)(this, TG)[TG]("an edited save's stage");
            const eI = (0, Uf.e)(this, QG)[QG](((LI, eI) => (II(LI, eI), !0)));
            return null !== eI && void 0 !== eI && eI
          },
          beginSave: II.beginSave,
          givenUp: II.givenUp
        })
      }
      get active() {
        return null !== (0, Uf.e)(this, Rf)[Rf]
      }
      get trapped() {
        return (0, Uf.e)(this, tf)[tf]
      }
      get busy() {
        return (0, Uf.e)(this, gf)[gf]
      }
      get loading() {
        return null !== (0, Uf.e)(this, kf)[kf]
      }
      prefetch() {
        (0, Uf.e)(this, Pf)[Pf] || (0, Uf.e)(this, tf)[tf] || (0, Uf.e)(this, Rf)[Rf] || (0, Uf.e)(this, kf)[kf] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, Uf.e)(this, IG)[IG] = !0, (0, Uf.e)(this, cG)[cG]("clip")
      }
      gateOpened() {
        (0, Uf.e)(this, LG)[LG] && (0, Uf.e)(this, cG)[cG]("gate")
      }
      gateClosed() {
        (0, Uf.e)(this, pG)[pG]()
      }
      prefs(II, LI) {
        (0, Uf.e)(this, AG)[AG] = {
          on: II,
          seconds: LI
        }, (0, Uf.e)(this, lG)[lG](JI.Lc.Prefs, Mf(II, LI)), II || (0, Uf.e)(this, pG)[pG](), (0, Uf.e)(this, cG)[cG]("clip")
      }
      control(II) {
        const LI = function(II) {
          return new Uint8Array([II, 0, 0, 0])
        }(II);
        if (Ef.has(II)) {
          if (!(0, Uf.e)(this, tf)[tf]) return (0, Uf.e)(this, Rf)[Rf] ? void(0, Uf.e)(this, lG)[lG](JI.Lc.Control, LI) : ((0, Uf.e)(this, aG)[aG] = LI, void(0, Uf.e)(this, zG)[zG]("press"));
          this.deps.failed(Vf)
        } else(0, Uf.e)(this, Pf)[Pf] || this.deps.coreCommand(JI.Lc.Control, LI)
      }
      session(II) {
        (0, Uf.e)(this, XG)[XG] = II, (0, Uf.e)(this, yG)[yG](II)
      }
      filePartDone(II, LI) {
        (0, Uf.e)(this, lG)[lG](JI.Lc.FilePartDone, function(II, LI) {
          const eI = new Uint8Array(8),
            AI = new DataView(eI.buffer);
          return AI.setUint32(0, II, !0), AI.setUint32(4, LI, !0), eI
        }(II, LI))
      }
      fileDone(II) {
        return (0, Uf.e)(this, lG)[lG](JI.Lc.FileDone, function(II) {
          const LI = new Uint8Array(4);
          return new DataView(LI.buffer).setUint32(0, II, !0), LI
        }(II)), (0, Uf.e)(this, wG)[wG]()
      }
      saveEdited(II) {
        return (0, Uf.e)(this, TG)[TG]("saveEdited"), (0, Uf.e)(this, uG)[uG].start(II)
      }
      afterFrame() {
        if (!(0, Uf.e)(this, Rf)[Rf]) return;
        "read" === (0, Uf.e)(this, uG)[uG].beforeRecorderStep() && (0, Uf.e)(this, wG)[wG]();
        const II = (0, Uf.e)(this, bf)[bf];
        (0, Uf.e)(this, bf)[bf] = null;
        const LI = (0, Uf.e)(this, Rf)[Rf],
          eI = (0, Uf.e)(this, qf)[qf];
        if (!LI || !eI) return void(null === II || void 0 === II || II.resolve((0, Uf.e)(this, tf)[tf] ? "trapped" : "my"));
        const {
          core: AI
        } = this.deps, XI = AI.p_(2);
        let aI, KI, SI, fI, GI = 0,
          uI = 0;
        if (0 !== XI) {
          var yI, TI;
          const II = (0, Uf.e)(this, NG)[NG]();
          GI = null !== (yI = II[XI >>> 2]) && void 0 !== yI ? yI : 0, uI = null !== (TI = II[1 + (XI >>> 2)]) && void 0 !== TI ? TI : 0
        }
        try {
          if (uI > 0) {
            const II = LI.feed(uI);
            0 !== II && (0, Uf.e)(this, ZG)[ZG](eI).set((0, Uf.e)(this, MG)[MG]().subarray(GI, GI + uI), II)
          }
          aI = LI.step(), KI = LI.hLI(), SI = LI.pLI(), fI = LI.zLI()
        } catch (vI) {
          if (!(0, Uf.e)(this, VG)[VG](vI)) throw null === II || void 0 === II || II.resolve("my"), vI;
          return void(null === II || void 0 === II || II.resolve("trapped"))
        }
        if (aI > 0) {
          const II = AI.B_(2, aI);
          0 !== II && (0, Uf.e)(this, MG)[MG]().set((0, Uf.e)(this, ZG)[ZG](eI).subarray(KI, KI + aI), II)
        }
        if (SI > 0) {
          (0, Uf.e)(this, KG)[KG] = [];
          try {
            this.deps.events(new Uint8Array(eI.buffer, fI, SI), eI)
          } catch (vI) {
            throw null === II || void 0 === II || II.resolve("my"), vI
          } finally {
            const II = (0, Uf.e)(this, KG)[KG];
            (0, Uf.e)(this, KG)[KG] = null;
            for (const [LI, eI] of II)(0, Uf.e)(this, lG)[lG](LI, eI)
          }
        }
        const HI = (0, Uf.e)(this, vG)[vG]();
        if (!(0, Uf.e)(this, HG)[HG]() && !HI) return (0, Uf.e)(this, nG)[nG](), void(null === II || void 0 === II || II.resolve("my"));
        HI !== (0, Uf.e)(this, gf)[gf] && null !== (0, Uf.e)(this, Rf)[Rf] && ((0, Uf.e)(this, gf)[gf] = HI, this.deps.busyOrModuleChanged()), null === II || void 0 === II || II.resolve((0, Uf.e)(this, FG)[FG]())
      }
      dispose() {
        (0, Uf.e)(this, Pf)[Pf] = !0, (0, Uf.e)(this, nG)[nG]()
      }
    }

    function xG(II) {
      (0, Uf.e)(this, lG)[lG](JI.Lc.Session, function(II) {
        const LI = new TextEncoder,
          eI = LI.encode(II.game).subarray(0, 65535),
          AI = LI.encode(II.lobby).subarray(0, 65535),
          XI = new Uint8Array(22 + eI.length + 2 + AI.length),
          aI = new DataView(XI.buffer);
        aI.setFloat64(0, II.unixMs, !0), aI.setBigUint64(8, BigInt.asUintN(64, II.session), !0), aI.setUint8(16, II.lobbyType);
        let KI = 20;
        for (const SI of [eI, AI]) aI.setUint16(KI, SI.length, !0), XI.set(SI, KI + 2), KI += 2 + SI.length;
        return XI
      }({
        ...II,
        unixMs: this.deps.unixNow()
      }))
    }

    function YG(II) {
      false
    }

    function rG() {
      var II, LI;
      return null !== (II = null === (LI = (0, Uf.e)(this, AG)[AG]) || void 0 === LI ? void 0 : LI.on) && void 0 !== II && II
    }

    function RG() {
      const II = (0, Uf.e)(this, Rf)[Rf];
      let LI = !0;
      if (II) try {
        LI = II.busy()
      } catch (eI) {
        if (!(0, Uf.e)(this, VG)[VG](eI)) throw eI
      }
      return LI || (0, Uf.e)(this, uG)[uG].active
    }

    function qG(II) {
      (0, Uf.e)(this, HG)[HG]() && ((0, Uf.e)(this, IG)[IG] ? (0, Uf.e)(this, zG)[zG](II) : (0, Uf.e)(this, JG)[JG]())
    }

    function tG() {
      if ((0, Uf.e)(this, eG)[eG] || (0, Uf.e)(this, Pf)[Pf] || (0, Uf.e)(this, tf)[tf] || (0, Uf.e)(this, Rf)[Rf] || (0, Uf.e)(this, kf)[kf] || !this.deps.loadsAhead()) return;
      (0, Uf.e)(this, eG)[eG] = !0;
      const II = (0, Uf.e)(this, of)[of],
        LI = ++xf,
        eI = performance.now();
      this.deps.load().then((AI => {
        (0, Uf.e)(this, BG)[BG](AI, "clip", "loading", eI), II !== (0, Uf.e)(this, of)[of] && (0, Uf.e)(this, hG)[hG](LI)
      }), (II => {
        console.warn("[bloxd-wasm-client] the recorder module didn't load ahead of the first view, so the first view loads it:", II)
      }))
    }

    function gG(II, LI, eI, AI) {
      try {
        const XI = II.cLI();
        if ("object" !== typeof XI || null === XI || Yf.has(XI)) return;
        Yf.add(XI), this.deps.loaded(LI, eI, performance.now() - AI)
      } catch (XI) {
        console.warn("[bloxd-wasm-client] recorder_load wasn't reported:", XI)
      }
    }

    function PG(II) {
      II === xf && this.deps.unload()
    }

    function bG() {
      !(0, Uf.e)(this, eG)[eG] || (0, Uf.e)(this, Rf)[Rf] || (0, Uf.e)(this, kf)[kf] || (0, Uf.e)(this, nG)[nG]()
    }
    async function kG(II) {
      if (!(0, Uf.e)(this, Pf)[Pf]) return this.deps.allowed() ? void await (0, Uf.e)(this, dG)[dG](II) : ((0, Uf.e)(this, aG)[aG] = null, void((0, Uf.e)(this, LG)[LG] = !0));
      (0, Uf.e)(this, aG)[aG] = null
    }

    function oG(II) {
      return (0, Uf.e)(this, tf)[tf] || (0, Uf.e)(this, Pf)[Pf] ? Promise.resolve(!1) : (0, Uf.e)(this, Rf)[Rf] ? Promise.resolve(!0) : ((0, Uf.e)(this, LG)[LG] = !1, (0, Uf.e)(this, kf)[kf] ??= (0, Uf.e)(this, CG)[CG](II), (0, Uf.e)(this, kf)[kf])
    }
    async function Iu(II) {
      let LI = !1;
      try {
        return LI = await (0, Uf.e)(this, UG)[UG](II), LI
      } finally {
        LI || ((0, Uf.e)(this, aG)[aG] = null), (0, Uf.e)(this, kf)[kf] = null
      }
    }

    function Lu() {
      if (!(0, Uf.e)(this, Rf)[Rf]) return Promise.resolve((0, Uf.e)(this, tf)[tf] ? "trapped" : "my");
      if (!(0, Uf.e)(this, bf)[bf]) {
        let II = () => {};
        const LI = new Promise((LI => {
          II = LI
        }));
        (0, Uf.e)(this, bf)[bf] = {
          promise: LI,
          resolve: II
        }
      }
      return (0, Uf.e)(this, bf)[bf].promise
    }

    function eu(II) {
      const LI = (0, Uf.e)(this, bf)[bf];
      (0, Uf.e)(this, bf)[bf] = null, null === LI || void 0 === LI || LI.resolve(II)
    }
    async function Au(II) {
      let LI = (0, Uf.e)(this, rf)[rf];
      if (!LI) {
        const eI = (0, Uf.e)(this, of)[of],
          XI = ++xf,
          aI = (0, Uf.e)(this, IG)[IG] ? "in_game" : "loading",
          KI = performance.now();
        try {
          LI = await this.deps.load()
        } catch (AI) {
          return eI === (0, Uf.e)(this, of)[of] && await (0, Uf.e)(this, jG)[jG](AI), !1
        }
        if ((0, Uf.e)(this, BG)[BG](LI, II, aI, KI), eI !== (0, Uf.e)(this, of)[of]) return (0, Uf.e)(this, hG)[hG](XI), !1;
        const SI = LI,
          fI = (0, Uf.e)(this, iG)[iG]((() => SI.j_()));
        if (void 0 === fI) return !1;
        const GI = this.deps.core.Q_();
        if (fI !== GI) return await (0, Uf.e)(this, jG)[jG](new Error(`recorder port version ${fI}, the core's ${GI}`)), !1;
        (0, Uf.e)(this, rf)[rf] = LI
      }
      const eI = LI;
      try {
        if (!(0, Uf.e)(this, iG)[iG]((() => ((0, Uf.e)(this, Rf)[Rf] = new eI.BLI, (0, Uf.e)(this, qf)[qf] = eI.cLI(), !0)))) return !1;
        (0, Uf.e)(this, WG)[WG]();
        const II = (0, Uf.e)(this, aG)[aG];
        return (0, Uf.e)(this, aG)[aG] = null, II && (0, Uf.e)(this, lG)[lG](JI.Lc.Control, II), (0, Uf.e)(this, sG)[sG]()
      } catch (AI) {
        return (0, Uf.e)(this, nG)[nG](), await (0, Uf.e)(this, jG)[jG](AI), !1
      }
    }

    function Xu() {
      return this.deps.core.h_(0), 1 === this.deps.core.h_(1) || ((0, Uf.e)(this, nG)[nG](), this.deps.failed(Qf), !1)
    }

    function au() {
      (0, Uf.e)(this, AG)[AG] && (0, Uf.e)(this, lG)[lG](JI.Lc.Prefs, Mf((0, Uf.e)(this, AG)[AG].on, (0, Uf.e)(this, AG)[AG].seconds)), (0, Uf.e)(this, XG)[XG] && (0, Uf.e)(this, yG)[yG]((0, Uf.e)(this, XG)[XG])
    }

    function Ku() {
      return jf({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var II, LI;
          return null !== (II = null === (LI = (0, Uf.e)(this, AG)[AG]) || void 0 === LI ? void 0 : LI.seconds) && void 0 !== II ? II : 0
        },
        trapped: () => (0, Uf.e)(this, tf)[tf],
        busy: () => (0, Uf.e)(this, vG)[vG](),
        loadInFlight: () => (0, Uf.e)(this, kf)[kf],
        Av: () => (0, Uf.e)(this, Pf)[Pf],
        unload: () => {
          (0, Uf.e)(this, nG)[nG]()
        },
        load: () => (0, Uf.e)(this, dG)[dG]("recycle")
      })
    }

    function Su(II, LI) {
      (0, Uf.e)(this, KG)[KG] ? (0, Uf.e)(this, KG)[KG].push([II, LI]): (0, Uf.e)(this, QG)[QG](((eI, AI) => {
        const XI = eI.JLI(LI.length);
        0 !== XI && (new Uint8Array(AI.buffer, XI, LI.length).set(LI), eI.command(II, LI.length))
      }))
    }

    function fu() {
      (0, Uf.e)(this, of)[of]++, (0, Uf.e)(this, eG)[eG] = !1, (0, Uf.e)(this, mG)[mG]("my"), (0, Uf.e)(this, uG)[uG].stop(), this.deps.core.h_(0), (0, Uf.e)(this, OG)[OG](), (0, Uf.e)(this, tf)[tf] || ((0, Uf.e)(this, rf)[rf] = null, this.deps.unload()), (0, Uf.e)(this, DG)[DG]()
    }

    function Gu() {
      (0, Uf.e)(this, gf)[gf] = !1, this.deps.busyOrModuleChanged()
    }

    function uu() {
      (0, Uf.e)(this, QG)[QG]((II => {
        II.free()
      })), (0, Uf.e)(this, Rf)[Rf] = null, (0, Uf.e)(this, qf)[qf] = null, (0, Uf.e)(this, GG)[GG] = null
    }

    function yu() {
      var II;
      const LI = this.deps.coreBuffer();
      return (null === (II = (0, Uf.e)(this, SG)[SG]) || void 0 === II ? void 0 : II.buffer) !== LI && ((0, Uf.e)(this, SG)[SG] = new Uint8Array(LI)), (0, Uf.e)(this, SG)[SG]
    }

    function Tu() {
      var II;
      const LI = this.deps.coreBuffer();
      return (null === (II = (0, Uf.e)(this, fG)[fG]) || void 0 === II ? void 0 : II.buffer) !== LI && ((0, Uf.e)(this, fG)[fG] = new Uint32Array(LI, 0, LI.byteLength >>> 2)), (0, Uf.e)(this, fG)[fG]
    }

    function Hu(II) {
      var LI;
      const eI = II.buffer;
      return (null === (LI = (0, Uf.e)(this, GG)[GG]) || void 0 === LI ? void 0 : LI.buffer) !== eI && ((0, Uf.e)(this, GG)[GG] = new Uint8Array(eI)), (0, Uf.e)(this, GG)[GG]
    }
    async function vu(II) {
      await this.deps.staleOr(II, (() => {
        this.deps.failed(Qf)
      }))
    }

    function cu(II) {
      const LI = (0, Uf.e)(this, Rf)[Rf],
        eI = (0, Uf.e)(this, qf)[qf];
      if (LI && eI) return (0, Uf.e)(this, iG)[iG]((() => II(LI, eI)))
    }

    function Ju(II) {
      if (!(0, Uf.e)(this, tf)[tf]) try {
        return II()
      } catch (LI) {
        if (!(0, Uf.e)(this, VG)[VG](LI)) throw LI;
        return
      }
    }

    function Bu(II) {
      return II instanceof WebAssembly.RuntimeError && ((0, Uf.e)(this, tf)[tf] = !0, (0, Uf.e)(this, Rf)[Rf] = null, (0, Uf.e)(this, qf)[qf] = null, (0, Uf.e)(this, GG)[GG] = null, (0, Uf.e)(this, rf)[rf] = null, (0, Uf.e)(this, aG)[aG] = null, (0, Uf.e)(this, DG)[DG](), (0, Uf.e)(this, mG)[mG]("trapped"), this.deps.core.h_(0), (0, Uf.e)(this, uG)[uG].stop(), this.deps.crash(this.deps.markTrapped(II)), this.deps.failed(Vf), !0)
    }
    var hu = eI(54252);
    const pu = new Map([
      ["skyblock", () => eI.e(68).then((() => eI(65402)))]
    ]);

    function zu(II) {
      const LI = pu.get(II);
      return LI ? LI().then((() => {
        const LI = (0, hu.e)(II);
        if (!LI) throw new Error(`${II}'s replay hook module registered no hook`);
        return LI
      })) : null
    }
    class du {
      constructor(II) {
        this.deps = II, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(II) {
        if (this.pending.clear(), II === this.game && null !== this.hook) return void(this.all = !0);
        const LI = ++this.generation;
        this.game = II, this.hook = null, this.all = !1;
        const eI = this.deps.loadHook(II);
        null === eI || void 0 === eI || eI.then((II => {
          LI === this.generation && (this.hook = II, this.all = !0)
        }), (II => {
          LI === this.generation && this.deps.onError(II)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(II) {
        null === this.hook || this.all || this.pending.set(II, !0)
      }
      entityInfoChanged(II) {
        null === this.hook || this.all || this.pending.has(II) || this.pending.set(II, !1)
      }
      flush(II) {
        const {
          hook: LI
        } = this;
        if (null === LI || !II || !this.all && 0 === this.pending.size) return;
        const eI = this.deps.cmd();
        if (null === eI) return;
        const {
          api: AI
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: II,
            count: LI
          } = ga(AI, this.ids);
          this.ids = II;
          for (let eI = 0; eI < LI; eI++) this.pending.set(II[eI], !0)
        }
        const XI = this.ids = Pa(this.ids, this.pending.size);
        let aI = 0;
        for (const GI of this.pending.keys()) XI[aI++] = GI;
        const KI = [],
          SI = ba(AI, XI, aI, ((II, LI) => {
            null !== LI && KI.push({
              serverId: II,
              info: LI,
              spawned: !0 === this.pending.get(II)
            })
          }));
        if (SI) {
          this.pending.clear();
          for (const {
              serverId: II,
              info: AI,
              spawned: XI
            }
            of KI) try {
            LI(AI, {
              setFacingTolerance: LI => {
                null === LI && XI || Ba(eI, II, LI) || this.pending.set(II, XI)
              }
            })
          } catch (fI) {
            this.deps.onError(fI)
          }
        }
      }
    }
    var Cu = (0, sf.b)("bindings"),
      wu = (0, sf.b)("module"),
      mu = (0, sf.b)("memory"),
      Uu = (0, sf.b)("trapped"),
      su = (0, sf.b)("generation"),
      Wu = (0, sf.b)("loading"),
      Fu = (0, sf.b)("lend"),
      lu = (0, sf.b)("givenUp"),
      nu = (0, sf.b)("afterSave"),
      Du = (0, sf.b)("opens"),
      Ou = (0, sf.b)("saveAskedAt"),
      Mu = (0, sf.b)("unload"),
      Nu = (0, sf.b)("dropModule"),
      Zu = (0, sf.b)("loadFailed"),
      ju = (0, sf.b)("saveReadsBody"),
      Qu = (0, sf.b)("command"),
      iu = (0, sf.b)("call"),
      Vu = (0, sf.b)("guard"),
      Eu = (0, sf.b)("trapOn");
    class xu {
      constructor(II) {
        this.deps = II, Object.defineProperty(this, Eu, {
          value: bu
        }), Object.defineProperty(this, Vu, {
          value: Pu
        }), Object.defineProperty(this, iu, {
          value: gu
        }), Object.defineProperty(this, Qu, {
          value: tu
        }), Object.defineProperty(this, ju, {
          get: qu,
          set: void 0
        }), Object.defineProperty(this, Zu, {
          value: Ru
        }), Object.defineProperty(this, Nu, {
          value: ru
        }), Object.defineProperty(this, Mu, {
          value: Yu
        }), Object.defineProperty(this, Cu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, mu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Uu, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, su, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Wu, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Fu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, lu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, nu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Du, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Ou, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, Uf.e)(this, wu)[wu] && null === (0, Uf.e)(this, nu)[nu]
      }
      async open(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, Uf.e)(this, Uu)[Uu]) return JI.Vc.ModuleTrap;
        let AI = (0, Uf.e)(this, Cu)[Cu];
        if (!AI) {
          const II = (0, Uf.e)(this, su)[su];
          (0, Uf.e)(this, Wu)[Wu]++;
          try {
            AI = await this.deps.load()
          } catch (aI) {
            return (0, Uf.e)(this, Wu)[Wu]--, II !== (0, Uf.e)(this, su)[su] ? "stopped" : (0, Uf.e)(this, Zu)[Zu](aI, LI)
          }
          if ((0, Uf.e)(this, Wu)[Wu]--, II !== (0, Uf.e)(this, su)[su]) return (0, Uf.e)(this, Cu)[Cu] || 0 !== (0, Uf.e)(this, Wu)[Wu] || (0, Uf.e)(this, Uu)[Uu] || this.deps.unload(), "stopped";
          if ((0, Uf.e)(this, Uu)[Uu]) return JI.Vc.ModuleTrap;
          const eI = AI.j_(),
            XI = this.deps.core.Q_();
          if (eI !== XI) return (0, Uf.e)(this, Zu)[Zu](new Error(`replay port version ${eI}, the core's ${XI}`), LI);
          (0, Uf.e)(this, Cu)[Cu] = AI
        }
        if (!(0, Uf.e)(this, wu)[wu]) {
          const II = AI;
          if (!(0, Uf.e)(this, Vu)[Vu]((() => {
              (0, Uf.e)(this, wu)[wu] = new II.dLI, (0, Uf.e)(this, mu)[mu] = II.wLI()
            }))) return JI.Vc.ModuleTrap
        }
        let XI = !1;
        return (0, Uf.e)(this, iu)[iu](((LI, AI) => {
          null !== (0, Uf.e)(this, nu)[nu] && LI.step(0, 0);
          const aI = LI.stage(II.length);
          0 !== aI && (new Uint8Array(AI.buffer, aI, II.length).set(II), LI.open(), null !== eI && LI.mLI(eI), (0, Uf.e)(this, lu)[lu] = (0, Uf.e)(this, Fu)[Fu], (0, Uf.e)(this, nu)[nu] = null, (0, Uf.e)(this, Du)[Du]++, XI = !0)
        })) ? XI ? "opening" : JI.Vc.TooLarge : JI.Vc.ModuleTrap
      }
      beforeFrame(II) {
        const LI = (0, Uf.e)(this, wu)[wu],
          eI = (0, Uf.e)(this, mu)[mu];
        if (!LI || !eI || null !== (0, Uf.e)(this, nu)[nu]) return;
        const {
          core: AI
        } = this.deps, XI = AI.n_(II);
        if (XI < 0) return;
        const aI = Math.floor(XI);
        let KI, SI;
        try {
          KI = LI.step(aI, XI - aI), SI = LI.hLI()
        } catch (GI) {
          return void(0, Uf.e)(this, Eu)[Eu](GI)
        }
        const fI = AI.B_(1, KI);
        if (0 === fI) {
          const II = (0, Uf.e)(this, iu)[iu]((II => {
            II.close()
          }));
          if (!II) return;
          return (0, Uf.e)(this, ju)[ju] ? (0, Uf.e)(this, nu)[nu] = "drop" : (0, Uf.e)(this, Nu)[Nu](), void AI.l_(JI.Vc.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), fI, KI).set(new Uint8Array(eI.buffer, SI, KI))
      }
      play() {
        (0, Uf.e)(this, Qu)[Qu]((II => {
          II.play()
        }))
      }
      pause() {
        (0, Uf.e)(this, Qu)[Qu]((II => {
          II.pause()
        }))
      }
      seek(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, Uf.e)(this, Qu)[Qu]((eI => {
          eI.seek(II, LI)
        }))
      }
      setMark(II, LI) {
        return (0, Uf.e)(this, Qu)[Qu]((eI => {
          eI.ULI(II, LI)
        }))
      }
      addKeyframe(II, LI) {
        return (0, Uf.e)(this, Qu)[Qu]((eI => {
          eI.sLI(II[0], II[1], II[2], LI[0], LI[1], LI[2])
        }))
      }
      setKeyframe(II, LI) {
        return (0, Uf.e)(this, Qu)[Qu]((eI => {
          eI.WLI(II, LI)
        }))
      }
      moveKeyframe(II, LI) {
        return (0, Uf.e)(this, Qu)[Qu]((eI => {
          eI.FLI(II, LI)
        }))
      }
      deleteKeyframes(II, LI) {
        return (0, Uf.e)(this, Qu)[Qu]((eI => {
          eI.lLI(II, LI)
        }))
      }
      crop(II, LI) {
        return null === (0, Uf.e)(this, Fu)[Fu] && (0, Uf.e)(this, Qu)[Qu]((eI => {
          eI.crop(II, LI)
        }))
      }
      beginSave() {
        const II = (0, Uf.e)(this, Ou)[Ou];
        if ((0, Uf.e)(this, Ou)[Ou] = null, null !== II && II !== (0, Uf.e)(this, Du)[Du]) return null;
        let LI = 0,
          eI = null;
        if ((0, Uf.e)(this, iu)[iu](((II, AI) => {
            LI = II.save(), 0 !== LI && (eI = new Uint8Array(AI.buffer, II.nLI(), II.DLI()).slice())
          })), 0 === LI || !eI) return null;
        const AI = {
          headLen: LI,
          editState: eI,
          givenUp: () => (0, Uf.e)(this, lu)[lu] === AI,
          head: (II, LI) => {
            if ((0, Uf.e)(this, Fu)[Fu] !== AI || !(0, Uf.e)(this, ju)[ju]) return null;
            let eI = null;
            return (0, Uf.e)(this, iu)[iu](((AI, XI) => {
              const aI = AI.OLI();
              0 !== aI && II >= 0 && LI >= 0 && II + LI <= aI && (eI = new Uint8Array(XI.buffer, AI.MLI() + II, LI))
            })), eI
          },
          end: () => {
            if ((0, Uf.e)(this, Fu)[Fu] !== AI) return;
            (0, Uf.e)(this, Fu)[Fu] = null, (0, Uf.e)(this, lu)[lu] = null, (0, Uf.e)(this, iu)[iu]((II => {
              II.NLI()
            }));
            const II = (0, Uf.e)(this, nu)[nu];
            (0, Uf.e)(this, nu)[nu] = null, "unload" === II ? (0, Uf.e)(this, Mu)[Mu]() : "drop" === II && (0, Uf.e)(this, Nu)[Nu]()
          }
        };
        return (0, Uf.e)(this, Fu)[Fu] = AI, AI
      }
      askSave() {
        (0, Uf.e)(this, Ou)[Ou] = (0, Uf.e)(this, Du)[Du]
      }
      setSpeed(II) {
        (0, Uf.e)(this, Qu)[Qu]((LI => {
          LI.ZLI(II)
        }))
      }
      setCameraMode(II) {
        (0, Uf.e)(this, Qu)[Qu]((LI => {
          LI.jLI(II)
        }))
      }
      close() {
        (0, Uf.e)(this, Qu)[Qu]((II => {
          II.close()
        }))
      }
      stop() {
        (0, Uf.e)(this, su)[su]++, (0, Uf.e)(this, ju)[ju] && ((0, Uf.e)(this, iu)[iu]((II => {
          II.close()
        })), (0, Uf.e)(this, wu)[wu]) ? (0, Uf.e)(this, nu)[nu] = "unload" : (0, Uf.e)(this, Mu)[Mu]()
      }
    }

    function Yu() {
      (0, Uf.e)(this, Nu)[Nu](), (0, Uf.e)(this, Uu)[Uu] || ((0, Uf.e)(this, Cu)[Cu] = null, this.deps.unload())
    }

    function ru() {
      (0, Uf.e)(this, iu)[iu]((II => {
        II.free()
      })), (0, Uf.e)(this, wu)[wu] = null, (0, Uf.e)(this, mu)[mu] = null
    }
    async function Ru(II, LI) {
      return await this.deps.staleOr(II, (() => {}), {
        beforeReload: LI
      }) ? "reloading" : JI.Vc.ModuleLoad
    }

    function qu() {
      return null !== (0, Uf.e)(this, Fu)[Fu] && (0, Uf.e)(this, lu)[lu] !== (0, Uf.e)(this, Fu)[Fu]
    }

    function tu(II) {
      return null === (0, Uf.e)(this, nu)[nu] && (0, Uf.e)(this, iu)[iu](II)
    }

    function gu(II) {
      const LI = (0, Uf.e)(this, wu)[wu],
        eI = (0, Uf.e)(this, mu)[mu];
      return !(!LI || !eI) && (0, Uf.e)(this, Vu)[Vu]((() => {
        II(LI, eI)
      }))
    }

    function Pu(II) {
      if ((0, Uf.e)(this, Uu)[Uu]) return !1;
      try {
        return II(), !0
      } catch (LI) {
        return (0, Uf.e)(this, Eu)[Eu](LI), !1
      }
    }

    function bu(II) {
      if (!(II instanceof WebAssembly.RuntimeError)) throw II;
      (0, Uf.e)(this, Uu)[Uu] = !0, (0, Uf.e)(this, wu)[wu] = null, (0, Uf.e)(this, mu)[mu] = null, (0, Uf.e)(this, Cu)[Cu] = null, this.deps.crash(this.deps.markTrapped(II)), this.deps.core.l_(JI.Vc.ModuleTrap)
    }
    var ku = eI(9355),
      ou = eI(44288);
    const Iy = "[bloxd-wasm-client]";
    const Ly = String(If);

    function ey(II) {
      return null === II || II === Ly ? void 0 : II
    }

    function Ay(II) {
      var LI, eI, AI, XI, aI, KI, SI;
      switch (II.what) {
        case JI.bd.FlyingText: {
          let LI;
          try {
            LI = JSON.parse(II.contentJson)
          } catch (GI) {
            return void console.warn(`${Iy} a replay's flying text isn't JSON`, GI)
          }
          fI.i.zy("forceFlyingMiddleMessage", {
            content: LI,
            Ha: II.Ha,
            angle: II.angle,
            va: II.va
          });
          break
        }
        case JI.bd.PlayerKilled:
          (0, ou.e)({
            kind: "killed",
            body: {
              deadEId: null !== (LI = ey(II.dead)) && void 0 !== LI ? LI : "",
              killerEId: ey(II.killer),
              withItem: null !== (eI = II.withItem) && void 0 !== eI ? eI : "",
              killstreak: II.killstreak
            }
          });
          break;
        case JI.bd.Killfeed:
          (0, ou.e)({
            kind: "custom",
            body: {
              killer: {
                eId: ey(II.killerId),
                name: null !== (AI = II.killerName) && void 0 !== AI ? AI : void 0,
                colour: null !== (XI = II.killerColour) && void 0 !== XI ? XI : void 0
              },
              victim: {
                eId: ey(II.victimId),
                name: null !== (aI = II.victimName) && void 0 !== aI ? aI : void 0,
                colour: null !== (KI = II.victimColour) && void 0 !== KI ? KI : void 0
              },
              withItem: null !== (SI = II.withItem) && void 0 !== SI ? SI : ""
            }
          })
      }
    }
    const Xy = "[bloxd-wasm-client]";

    function ay(II) {
      if (void 0 === II || null === II || "" === II) return null;
      const LI = Number(II);
      return Number.isInteger(LI) && LI > If && LI <= 2147483647 ? LI : null
    }

    function Ky(II) {
      return {
        id: ay(II.eId),
        name: "string" === typeof II.name ? II.name : null,
        colour: "string" === typeof II.colour ? II.colour : null
      }
    }

    function Sy(II) {
      const LI = (0, uf.n)(AK.Bc.PlayerKilled, (LI => {
          var eI, AI;
          const XI = (0, Gf.e)(LI);
          if (!(0, Gf.b)(XI)) return;
          const {
            deadEId: aI,
            killerEId: KI,
            withItem: SI,
            killstreak: fI
          } = XI;
          II.recordPlayerKilled(null !== (eI = ay(aI)) && void 0 !== eI ? eI : If, null !== (AI = ay(KI)) && void 0 !== AI ? AI : If, "number" === typeof fI ? fI : 0, "string" === typeof SI ? SI : "")
        })),
        eI = (0, uf.n)(AK.Bc.CustomKillfeed, (LI => {
          const eI = (0, Gf.e)(LI);
          if (!(0, Gf.b)(eI) || !(0, Gf.b)(eI.killer) || !(0, Gf.b)(eI.victim)) return;
          const {
            killer: AI,
            victim: XI,
            withItem: aI
          } = eI;
          II.recordKillfeed(Ky(AI), Ky(XI), "string" === typeof aI ? aI : null)
        }));
      return () => {
        LI(), eI()
      }
    }

    function fy(II) {
      let LI = null;
      const eI = () => {
        const {
          enableClipping: eI,
          clipDurationSeconds: AI
        } = VA.e.get("clientEscMenuOptions"), XI = `${eI}:${AI}`;
        XI !== LI && (LI = XI, II.recorder.setPrefs(eI, AI))
      };
      return eI(), (0, fI.j)("appManagerUpdated|clientEscMenuOptions", eI)
    }

    function Gy(II) {
      return !0 === II.get("canRecordReplays")
    }

    function uy(II) {
      return !1 === II.get("canRecordReplays")
    }
    const yy = "replayModule",
      Ty = "recorderModule",
      Hy = 64 << 20;

    function vy(II, LI, eI) {
      return function() {
        return II.isStopped ? eI : LI(...arguments)
      }
    }
    const cy = {
      open: () => Promise.reject(new Error(xS.b.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Jy() {
      return eI.e(90).then((() => eI(65382)))
    }

    function By(II) {
      (0, xS.f)({
        text: II,
        type: "Error"
      })
    }
    class hy {
      constructor(II) {
        this.deps = II, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: LI,
          api: AI,
          core: XI
        } = II, aI = () => II.memory().buffer, SI = () => LI.isStopped ? null : LI.rings.cmd, fI = vy(LI, ((II, LI) => XI.B_(II, LI)), 0), GI = () => XI.Q_();
        let uI = null;
        this.replay = new xu({
          core: {
            n_: vy(LI, (II => XI.n_(II)), -1),
            B_: fI,
            Q_: GI,
            l_: vy(LI, (II => {
              XI.l_(II)
            }), void 0)
          },
          coreBuffer: aI,
          load: async () => (uI = await eI.e(91).then((() => eI(65390))), uI.loadReplayModule()),
          unload: () => {
            var II;
            null === (II = uI) || void 0 === II || II.unloadReplayModule()
          },
          markTrapped: II => uI ? uI.markReplayTrapped(II) : new Error(String(II)),
          staleOr: (LI, eI, AI) => II.staleOr(yy, LI, eI, AI),
          crash: LI => {
            II.reportFault(yy, LI)
          }
        });
        let yI = null;
        const TI = () => {
          var II, LI;
          return null !== (II = null === (LI = yI) || void 0 === LI ? void 0 : LI.recorderMemoryBytes()) && void 0 !== II ? II : 0
        };
        this.recorder = new EG({
          core: {
            h_: vy(LI, (II => XI.h_(II)), 0),
            p_: vy(LI, (II => XI.p_(II)), 0),
            B_: fI,
            Q_: GI
          },
          coreCommand: (II, LI) => {
            var eI, AI;
            return null !== (eI = null === (AI = SI()) || void 0 === AI ? void 0 : AI.writeCmd(II, 0, LI)) && void 0 !== eI && eI
          },
          coreBuffer: aI,
          load: async () => (yI = await Jy(), yI.loadRecorderModule()),
          prefetch: () => {
            Jy().then((II => II.prefetchRecorderModule())).catch((II => {
              console.warn(`${Xy} the recorder module didn't prefetch, so a save loads it:`, II)
            }))
          },
          unload: () => {
            var II;
            null === (II = yI) || void 0 === II || II.unloadRecorderModule()
          },
          markTrapped: II => yI ? yI.markRecorderTrapped(II) : new Error(String(II)),
          memoryBytes: TI,
          staleOr: (LI, eI) => II.staleOr(Ty, LI, eI),
          crash: LI => {
            II.reportFault(Ty, LI)
          },
          allowed: () => Gy(II.options),
          loadsAhead: () => !uy(II.options) && (0, RS.e)(),
          loaded: (II, LI, eI) => {
            (0, iS.J)({
              cause: II,
              phase: LI,
              ms: eI
            })
          },
          failed: II => {
            this.runtime.recorder.stopped(), By(II)
          },
          events: (II, LI) => {
            this.runtime.recorderEvents(II, LI)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: By,
          unixNow: () => Date.now(),
          busyOrModuleChanged: () => {
            cI()
          }
        });
        const HI = new oS({
          core: {
            aII: vy(LI, (II => XI.aII(II)), 0),
            U_: vy(LI, (() => {
              XI.U_()
            }), void 0),
            xH: vy(LI, (() => XI.xH()), 0),
            M_: vy(LI, (() => XI.M_()), 0)
          },
          buffer: aI,
          apiView: () => AI.apiView,
          cmd: SI,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new du({
          api: AI,
          cmd: SI,
          loadHook: zu,
          onError: II => {
            console.warn(`${Xy} the recorded game's replay hooks:`, II)
          }
        });
        let vI = null;
        const cI = () => {
            var II;
            const LI = (0, qS.d)(JI.recorder.current, this.recorder.busy, TI()),
              eI = null !== (II = null === LI || void 0 === LI ? void 0 : LI.recState) && void 0 !== II ? II : null;
            eI !== vI && (vI = eI, (0, rS.N)())
          },
          JI = new ff({
            client: HI,
            buffer: aI,
            setHoldDraws: II => {
              LI.setHoldDraws(II)
            },
            notify: xS.f,
            onRecorderState: () => {
              var II;
              null === (II = (0, qS.j)()) || void 0 === II || II.recorderChanged(), cI()
            },
            onViewerChange: () => {
              var II;
              null === (II = (0, qS.j)()) || void 0 === II || II.viewerChanged()
            },
            onReplayOption: LI => {
              ! function(II, LI) {
                var eI, AI;
                const XI = AK.Db[LI.key];
                if (void 0 === XI) return;
                let aI = null !== (eI = LI.value) && void 0 !== eI ? eI : JSON.parse(JSON.stringify(null !== (AI = ku.b[XI]) && void 0 !== AI ? AI : null));
                if (null !== LI.value && LI.key < AK.ac.Environment && "string" === typeof aI) try {
                  aI = JSON.parse(aI)
                } catch (KI) {
                  return void console.warn(`${Iy} a replay's ${XI} isn't JSON`, KI)
                }
                II.applyNewClientOptions({
                  [XI]: aI
                })
              }(II.options, LI)
            },
            onReplayUiEvent: Ay,
            onReplayOpened: LI => {
              this.entityHooks.opened((0, KI.Ib)(LI)), II.replayShaderPack(LI)
            },
            meshPending: () => {
              var II, eI;
              return null !== (II = null === (eI = LI.lastHeader) || void 0 === eI ? void 0 : eI.renderPending) && void 0 !== II ? II : 0
            },
            viewerOpen: YS.d,
            download: II => {
              (0, VS.l)(II)
            },
            canDownload: VS.i
          });
        this.runtime = JI, AI.replay = JI.sink, (0, qS.u)(JI, {
          memoryBytes: TI,
          busy: () => this.recorder.busy
        });
        const BI = new Hf({
          live: () => {
            var II;
            return !LI.isStopped && !0 === (null === (II = JI.currentViewer) || void 0 === II ? void 0 : II.inPlayback)
          },
          cmd: SI,
          dragScale: wf
        });
        var hI, pI, zI;
        this.freecam = BI, (0, qS.s)(BI), this.recordedOptions = function(II, LI) {
          const eI = AK.Db,
            AI = eI.map(((eI, AI) => LI.subscribe(eI, (LI => {
              II.setOption(AI, LI)
            }))));
          return {
            sendAll() {
              II.setAllOptions(eI.map((II => LI.get(II))))
            },
            stop() {
              for (const II of AI) II()
            }
          }
        }(JI.recorder, II.options), this.stops = [(0, HK.r)((II => {
          BI.flush();
          try {
            this.replay.beforeFrame(II)
          } catch (LI) {
            this.deps.reportFault("replayFrame", LI)
          }
        })), (0, HK.E)(((II, LI) => {
          try {
            this.recorder.afterFrame(), LI && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (eI) {
            this.deps.reportFault("recorderFrame", eI)
          }
          try {
            JI.afterFrame(II)
          } catch (eI) {
            this.deps.reportFault("replayRuntime", eI)
          }
        })), fy(JI), (hI = II.options, pI = () => {
          this.recorder.gateOpened()
        }, zI = () => {
          this.recorder.gateClosed()
        }, hI.subscribe("canRecordReplays", (() => {
          Gy(hI) ? pI() : uy(hI) && zI()
        }))), () => {
          this.recordedOptions.stop()
        }, Sy(JI.recorder), (0, yf.i)((II => {
          let {
            action: LI,
            down: eI
          } = II;
          var AI;
          eI && (null === (AI = (0, qS.j)()) || void 0 === AI || AI.keyDown(LI))
        }))];
        const dI = () => {
          const II = JI.currentViewer;
          return !0 === (null === II || void 0 === II ? void 0 : II.isOpen) ? II : null
        };
        (0, ES.e)({
          open: (II, LI) => this.open(II, LI),
          replayKey: () => {
            var II, LI;
            return null !== (II = null === (LI = dI()) || void 0 === LI ? void 0 : LI.id) && void 0 !== II ? II : null
          },
          maxBytes: Hy,
          saveRefusal: () => {
            var II, LI;
            return null !== (II = null === (LI = dI()) || void 0 === LI ? void 0 : LI.saveRefusal) && void 0 !== II ? II : null
          },
          encode: () => {
            var II, LI;
            return null !== (II = null === (LI = dI()) || void 0 === LI ? void 0 : LI.save()) && void 0 !== II ? II : Promise.resolve(null)
          },
          fileHandle: () => {
            var II, LI;
            return null !== (II = null === (LI = JI.currentViewer) || void 0 === LI ? void 0 : LI.fileHandle) && void 0 !== II ? II : null
          },
          markSaved: (II, LI) => {
            var eI;
            null === (eI = JI.currentViewer) || void 0 === eI || eI.markSaved(II, LI)
          }
        })
      }
      netEvent(II) {
        if ("connection" === II.type)
          if (II.phase === JI.R.Activated) {
            this.activeConn = II.conn;
            const LI = this.deps.sessionInfo(II.conn);
            null !== LI && (this.runtime.activated({
              lobbyType: (0, DI.k)(LI.lobbyName),
              gameNameWithVariation: LI.gameNameWithVariation,
              lobbyName: LI.lobbyName
            }), this.recordedOptions.sendAll())
          } else II.phase !== JI.R.Left && II.phase !== JI.R.Closed || II.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const II of this.stops) II();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, qS.o)() === this.runtime && (0, qS.u)(null), (0, qS.m)() === this.freecam && (0, qS.s)(null), (0, ES.e)(cy), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(II, LI) {
        const {
          running: eI
        } = this.deps;
        if (eI.isStopped) throw new Error(xS.b.coreStopped.text);
        if (II.byteLength > Hy) throw new Error(xS.b.cantOpen.text);
        const AI = performance.now();
        let XI;
        try {
          XI = await async function(II) {
            const LI = await II.loadViewer();
            return LI.inPlayback || (0, HK.L)().leaveGame(null), LI
          }(this.runtime)
        } catch (aI) {
          throw console.warn(`${Xy} the replay viewer didn't load`, aI), new Error(xS.b.viewerLoadFailed.text)
        }
        if (eI.isStopped) throw new Error(xS.b.coreStopped.text);
        await XI.open(II, LI), (0, iS.K)(performance.now() - AI)
      }
    }
    var py = eI(41510),
      zy = eI(41598),
      dy = eI(44169),
      Cy = eI(44256),
      wy = eI(3263),
      my = eI(44174);
    class Uy extends Error {
      constructor() {
        super("a newer request for this sky image took its place"), this.name = "SkyDecodeSuperseded"
      }
    }
    class sy extends Error {
      constructor() {
        super(`sky image decode abandoned, unsettled after ${dy.b} ms`), this.name = "SkyDecodeAbandoned"
      }
    }

    function Wy(II) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const LI = URL.createObjectURL(new Blob([II], {
        type: "text/javascript"
      }));
      let eI;
      try {
        eI = new Worker(LI)
      } catch (AI) {
        throw URL.revokeObjectURL(LI), AI
      }
      return {
        worker: eI,
        stop: () => {
          eI.terminate(), URL.revokeObjectURL(LI)
        }
      }
    }
    const Fy = new class {
        constructor() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wy;
          this.start = II, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(II, LI) {
          return new Promise(((eI, AI) => {
            let XI;
            try {
              var aI;
              XI = null !== (aI = this.running) && void 0 !== aI ? aI : this.started()
            } catch (fI) {
              return void AI(fI)
            }
            const KI = this.nextJob++;
            this.jobs.set(KI, {
              resolve: eI,
              reject: AI
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const SI = II.slice();
            XI.worker.postMessage({
              job: KI,
              png: SI.buffer,
              maxSide: LI
            }, [SI.buffer])
          }))
        }
        started() {
          const II = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return II.worker.onmessage = II => {
            this.answered(II.data)
          }, II.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, II.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = II, II
        }
        answered(II) {
          const LI = null !== II && void 0 !== II ? II : {},
            eI = "number" === typeof LI.job ? this.jobs.get(LI.job) : void 0;
          if (void 0 === eI) return;
          this.jobs.delete(LI.job);
          const {
            width: AI,
            height: XI,
            texels: aI
          } = LI;
          "number" === typeof AI && "number" === typeof XI && aI instanceof Uint8Array && aI.length === AI * XI && AI > 0 ? eI.resolve({
            texels: aI,
            width: AI,
            height: XI
          }) : eI.reject(new Error("string" === typeof LI.error ? LI.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(II) {
          const LI = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const eI = [...this.jobs.values()];
          this.jobs.clear();
          for (const AI of eI) AI.reject(null !== II && void 0 !== II ? II : new Error("the R8 texels worker stopped"));
          null === LI || void 0 === LI || LI.stop()
        }
      },
      ly = {
        takes: dy.A,
        decode: (II, LI) => Fy.decode(II, LI),
        register: II => {
          let {
            texels: LI,
            width: eI,
            height: AI
          } = II;
          return (0, dy.t)(LI, eI, AI)
        }
      },
      ny = new Set;

    function Dy(II, LI) {
      const eI = LI instanceof Error ? LI.message : String(LI);
      !ny.has(eI) && ny.size < 4 && (ny.add(eI), console.warn(`skyTexels: ${II} didn't decode to R8 texels; the stars load as bitmaps`, LI))
    }
    const Oy = [1e3, 3e3, 9e3];
    class My {
      constructor(II) {
        this.host = II, this.sets = new Map, this.table = [], this.generation = 0, this.Av = !1
      }
      onEvent(II) {
        const LI = function(II) {
          if (II.byteLength !== JI.ld) return null;
          const LI = new DataView(II.buffer, II.byteOffset, II.byteLength);
          return {
            want: LI.getUint16(0, !0),
            release: LI.getUint16(2, !0)
          }
        }(II);
        LI && !this.Av && (LI.release !== JI.pd && this.release(LI.release), LI.want !== JI.pd && this.want(LI.want))
      }
      reset(II) {
        if (!this.Av) {
          for (const [II, LI] of this.sets) "ready" === LI.state && this.releaseAll(LI.distinct), this.sets.delete(II);
          this.table = II, this.generation++
        }
      }
      dispose() {
        if (this.Av) return;
        this.Av = !0, this.generation++, this.table = [];
        const II = [...this.sets.values()];
        this.sets.clear();
        let LI = null;
        for (const AI of II)
          for (const II of "ready" === AI.state ? AI.distinct : []) try {
            this.host.oR(II)
          } catch (eI) {
            LI ??= {
              error: eI
            }
          }
        if (LI) throw LI.error
      }
      isReady(II) {
        var LI;
        return "ready" === (null === (LI = this.sets.get(II)) || void 0 === LI ? void 0 : LI.state)
      }
      want(II) {
        const LI = this.sets.get(II);
        if ("loading" === (null === LI || void 0 === LI ? void 0 : LI.state)) return LI.wanted = !0, void this.capAnswer(II, LI);
        if ("ready" === (null === LI || void 0 === LI ? void 0 : LI.state)) return void this.host.sendReady(Zy(II, LI.images, LI.size));
        const eI = this.table[II];
        if (!eI || 1 !== eI.urls.length && eI.urls.length !== AK.vc.CubeFaces) return this.host.sendReady(jy(II)), void this.host.onLoadFailed(II, "", new Error(`no image set ${II}`));
        const AI = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(II, AI), this.load(II, eI, AI, this.generation, 0), this.capAnswer(II, AI)
      }
      capAnswer(II, LI) {
        this.host.wait(4e3, (() => {
          this.sets.get(II) === LI && LI.wanted && this.host.sendReady(jy(II))
        }))
      }
      load(II, LI, eI, AI, XI) {
        const aI = [...new Set(LI.urls)];
        Promise.allSettled(aI.map((II => this.host.loadImage(II, LI)))).then((KI => {
          const SI = KI.flatMap((II => "fulfilled" === II.status ? [II.value] : [])),
            fI = AI === this.generation && this.sets.get(II) === eI,
            GI = KI.findIndex((II => "rejected" === II.status));
          if (!fI || !eI.wanted) return this.Av ? void this.releaseAfterDispose(SI.map(Ny)) : (this.releaseAll(SI.map(Ny)), void(fI && this.sets.delete(II)));
          GI < 0 ? this.loaded(II, LI, aI, SI) : (this.releaseAll(SI.map(Ny)), this.host.sendReady(jy(II)), XI < Oy.length ? this.host.wait(Oy[XI], (() => {
            AI === this.generation && this.sets.get(II) === eI && (eI.wanted ? this.load(II, LI, eI, AI, XI + 1) : this.sets.delete(II))
          })) : (this.sets.delete(II), this.host.onLoadFailed(II, aI[GI], KI[GI].reason)))
        }))
      }
      loaded(II, LI, eI, AI) {
        const [XI] = AI, aI = [XI.width, XI.height], KI = AI.every((II => II.width === aI[0] && II.height === aI[1])), SI = LI.urls.length === AK.vc.CubeFaces;
        if (!KI || aI[0] <= 0 || aI[1] <= 0 || aI[0] > 65535 || aI[1] > 65535 || SI && aI[0] !== aI[1]) {
          this.releaseAll(AI.map(Ny)), this.sets.delete(II), this.host.sendReady(jy(II));
          const eI = AI.map((II => `${II.width}x${II.height}`));
          return void this.host.onLoadFailed(II, LI.urls[0], new Error(`set ${II}'s images can't make its texture: ${eI.join(", ")}`))
        }
        const fI = LI.urls.map((II => AI[eI.indexOf(II)].id)),
          GI = AI.map(Ny);
        this.sets.set(II, {
          state: "ready",
          images: fI,
          distinct: GI,
          size: aI
        }), this.host.sendReady(Zy(II, fI, aI))
      }
      release(II) {
        const LI = this.sets.get(II);
        "loading" === (null === LI || void 0 === LI ? void 0 : LI.state) ? LI.wanted = !1: "ready" === (null === LI || void 0 === LI ? void 0 : LI.state) && (this.releaseAll(LI.distinct), this.sets.delete(II))
      }
      releaseAll(II) {
        for (const LI of II) this.host.oR(LI)
      }
      releaseAfterDispose(II) {
        for (const LI of II) try {
          this.host.oR(LI)
        } catch {}
      }
    }

    function Ny(II) {
      return II.id
    }

    function Zy(II, LI, eI) {
      const AI = new Uint8Array(AK.vc.SkyImagesReadyBytes),
        XI = new DataView(AI.buffer);
      return XI.setUint16(0, II, !0), XI.setUint16(2, LI.length, !0), XI.setUint16(4, eI[0], !0), XI.setUint16(6, eI[1], !0), LI.slice(0, AK.vc.CubeFaces).forEach(((II, LI) => {
        XI.setUint32(8 + 4 * LI, II, !0)
      })), AI
    }

    function jy(II) {
      const LI = new Uint8Array(AK.vc.SkyImagesReadyBytes),
        eI = new DataView(LI.buffer);
      return eI.setUint16(0, II, !0), eI.setUint16(2, AK.vc.Failed, !0), LI
    }
    const Qy = new class {
      constructor() {
        this.waiting = [], this.inSlots = new Set, this.byKey = new Map, this.hung = 0, this.olderByKey = new Map
      }
      counts() {
        return {
          running: this.inSlots.size,
          hung: this.hung,
          waiting: this.waiting.length
        }
      }
      request(II, LI) {
        let {
          downloads: eI = !1
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return new Promise(((AI, XI) => {
          const aI = {
              resolve: AI,
              reject: XI
            },
            KI = this.byKey.get(II);
          if (void 0 !== KI) {
            var SI;
            const LI = KI.request,
              AI = eI && (null !== (SI = this.olderByKey.get(II)) && void 0 !== SI ? SI : 0) >= 1;
            if ("waiting" === KI.state || "running" === KI.state || AI) return KI.request = aI, void(null === LI || void 0 === LI || LI.reject(new Uy));
            KI.request = null, KI.older = !0, this.countOlder(II, 1), null === LI || void 0 === LI || LI.reject(new Uy)
          }
          const fI = {
            key: II,
            state: "waiting",
            make: LI,
            request: aI,
            older: !1,
            slotTimer: null,
            abandonTimer: null
          };
          this.byKey.set(II, fI), this.waiting.push(fI), this.pump()
        }))
      }
      pump() {
        for (; this.waiting.length > 0 && this.inSlots.size < 1;) this.start(this.waiting.shift())
      }
      start(II) {
        let LI;
        II.state = "running", this.inSlots.add(II), II.slotTimer = setTimeout((() => {
          II.slotTimer = null, II.state = "overdue", this.freeOverdueSlots()
        }), my.c), II.abandonTimer = setTimeout((() => {
          II.abandonTimer = null, this.leave(II), II.state = "abandoned";
          const LI = II.request;
          II.request = null, null === LI || void 0 === LI || LI.reject(new sy), this.freeOverdueSlots()
        }), dy.b);
        try {
          LI = II.make()
        } catch (eI) {
          LI = Promise.reject(eI)
        }
        LI.then((LI => {
          this.settle(II, LI, null)
        }), (LI => {
          this.settle(II, null, LI)
        }))
      }
      leave(II) {
        this.inSlots.delete(II), "hung" === II.state && this.hung--
      }
      countOlder(II, LI) {
        var eI;
        const AI = (null !== (eI = this.olderByKey.get(II)) && void 0 !== eI ? eI : 0) + LI;
        AI > 0 ? this.olderByKey.set(II, AI) : this.olderByKey.delete(II)
      }
      freeOverdueSlots() {
        for (const II of this.inSlots) {
          if (this.hung >= 1) break;
          "overdue" === II.state && (this.inSlots.delete(II), II.state = "hung", this.hung++)
        }
        this.pump()
      }
      settle(II, LI, eI) {
        for (const aI of [II.slotTimer, II.abandonTimer]) null !== aI && clearTimeout(aI);
        II.slotTimer = null, II.abandonTimer = null, this.leave(II), II.older && this.countOlder(II.key, -1);
        const AI = this.byKey.get(II.key);
        AI === II && this.byKey.delete(II.key);
        const XI = II.request;
        if (II.request = null, null === LI) null === XI || void 0 === XI || XI.reject(eI);
        else if (null !== XI) XI.resolve(LI);
        else if (void 0 !== AI && AI !== II && null !== AI.request) {
          const eI = AI.request;
          AI.request = null, "waiting" === AI.state && (this.waiting.splice(this.waiting.indexOf(AI), 1), this.byKey.delete(II.key)), eI.resolve(LI)
        } else LI.close();
        this.freeOverdueSlots()
      }
    };
    async function iy(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ly;
      const {
        orientation: AI
      } = LI;
      let XI, aI;
      try {
        XI = await (0, wy.A)(II)
      } catch (SI) {
        throw new dy.f("fetch", II, {
          cause: SI
        })
      }
      if (!0 === LI.r8 && "none" === AI && eI.takes()) {
        const LI = await async function(II, LI, eI, AI) {
          let XI;
          try {
            XI = await AI.decode(II, eI)
          } catch (KI) {
            return Dy(LI, KI), null
          }
          const aI = AI.register(XI);
          return null === aI ? (Dy(LI, new Error("the renderer no longer takes R8 texels")), null) : {
            id: aI,
            width: XI.width,
            height: XI.height
          }
        }(XI, II, 1024, eI);
        if (null !== LI) return LI
      }
      try {
        aI = await Qy.request({}, (() => Ey(XI, AI)))
      } catch (SI) {
        throw new dy.f("decode", II, {
          cause: SI
        })
      }
      const KI = XI.byteLength <= aI.width * aI.height * 4 ? XI : null;
      return {
        id: (0, dy.p)(aI, null !== KI && void 0 !== KI ? KI : new Uint8Array(0), Vy(KI, II, AI), II),
        width: aI.width,
        height: aI.height
      }
    }

    function Vy(II, LI, eI) {
      const AI = {};
      return () => Qy.request(AI, (async () => Ey(null !== II && void 0 !== II ? II : await (0, wy.A)(LI), eI)), {
        downloads: null === II
      })
    }
    async function Ey(II, LI) {
      const eI = new Blob([II.slice()]);
      let AI = await createImageBitmap(eI, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        imageOrientation: LI
      });
      const XI = 1024 / Math.max(AI.width, AI.height);
      if (XI < 1) {
        const II = AI;
        try {
          AI = await createImageBitmap(II, {
            resizeWidth: Math.max(1, Math.round(II.width * XI)),
            resizeHeight: Math.max(1, Math.round(II.height * XI)),
            resizeQuality: "high",
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } finally {
          II.close()
        }
      }
      return AI
    }
    var xy = eI(2973),
      Yy = eI(38775),
      ry = (eI(954), eI(5873));
    const Ry = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function qy(II) {
      return II.map((II => II.replace(Ry, "/textures/skyBoxes/$1/1024/$2")))
    }
    const ty = xy.e.length,
      gy = new Set([...xy.e, "earth"]);

    function Py(II) {
      const LI = [],
        eI = [],
        AI = (II, AI) => {
          if ("custom" === AI.type) {
            eI.push({
              id: II,
              kind: AK.vc.KindCustom,
              set: LI.length,
              earth: null
            });
            const XI = [AI.px, AI.py, AI.pz, AI.nx, AI.ny, AI.nz];
            LI.push({
              urls: qy(XI),
              orientation: "none"
            })
          } else eI.push({
            id: II,
            kind: AK.vc.KindEarth,
            set: 0,
            earth: AI
          })
        };
      xy.e.forEach(((LI, eI) => {
        var XI;
        AI(eI, null !== (XI = by(II[LI])) && void 0 !== XI ? XI : Yy.j[LI])
      }));
      const XI = by(II.earth);
      "earth" === (null === XI || void 0 === XI ? void 0 : XI.type) && AI(ty, XI);
      const aI = new TextEncoder,
        KI = [],
        SI = [];
      for (const [HI, vI] of Object.entries(II)) {
        const II = gy.has(HI) ? null : by(vI);
        if (null === II) continue;
        const LI = aI.encode(HI);
        LI.length > 255 ? SI.push(`Ignoring texture pack skybox ${HI}, whose name is over 255 bytes`) : KI.length === AK.vc.MaxAdded ? SI.push(`Ignoring texture pack skybox ${HI}, past the ${AK.vc.MaxAdded} skies a pack can add`) : (KI.push(LI), AI(AK.vc.AddedId, II))
      }
      const fI = LI.length;
      LI.push({
        urls: Yy.d.map((II => Yy.e + II)),
        orientation: "none",
        r8: !0
      }), LI.push({
        urls: [Yy.f],
        orientation: "flipY"
      }), LI.push({
        urls: [Yy.b],
        orientation: "flipY"
      });
      const GI = AK.vc.SkyTableHeaderBytes + eI.length * AK.vc.SkyTableEntryBytes,
        uI = new Uint8Array(GI + KI.reduce(((II, LI) => II + 1 + LI.length), 0)),
        yI = new DataView(uI.buffer);
      yI.setUint16(0, fI, !0), yI.setUint16(2, fI + 1, !0), yI.setUint16(4, fI + 2, !0), yI.setUint16(6, eI.length, !0), eI.forEach(((II, LI) => {
        const eI = AK.vc.SkyTableHeaderBytes + LI * AK.vc.SkyTableEntryBytes;
        yI.setUint16(eI, II.id, !0), yI.setUint8(eI + 2, II.kind);
        const AI = eI + 4;
        II.earth ? function(II, LI, eI) {
          const AI = II;
          let XI = 0,
            aI = 0;
          for (const [KI, SI] of ky) {
            const II = AI[KI];
            "number" === typeof II && Number.isFinite(II) && (LI.setFloat32(eI + 4 * SI, II, !0), XI |= 1 << SI)
          }
          for (const [KI, SI, fI] of oy) {
            const II = AI[KI];
            Array.isArray(II) && 3 === II.length && II.every((II => "number" === typeof II && Number.isFinite(II))) && (II.forEach(((II, AI) => {
              LI.setFloat32(eI + fI + 4 * AI, II, !0)
            })), XI |= SI)
          }
          IT.forEach(((II, aI) => {
            let [KI, SI] = II;
            const fI = AI[KI];
            "number" === typeof fI && Number.isFinite(fI) && (LI.setFloat32(eI + AK.B.CameraOffsetAt + 4 * aI, fI, !0), XI |= SI)
          }));
          for (const [KI, SI] of LT) {
            const II = AI[KI];
            null !== II && void 0 !== II && (XI |= SI, II && (aI |= SI >>> 14))
          }
          LI.setUint32(eI + AK.B.PresentAt, XI, !0), LI.setUint8(eI + AK.B.FlagsAt, aI)
        }(II.earth, yI, AI) : yI.setUint16(AI, II.set, !0)
      }));
      let TI = GI;
      for (const HI of KI) uI[TI] = HI.length, uI.set(HI, TI + 1), TI += 1 + HI.length;
      return {
        payload: uI,
        sets: LI,
        leftOut: SI
      }
    }

    function by(II) {
      if ("object" !== typeof II || null === II) return null;
      const LI = II;
      if ("earth" === LI.type) return II;
      return "custom" === LI.type && ["px", "py", "pz", "nx", "ny", "nz"].every((II => {
        const eI = LI[II];
        return "string" === typeof eI && eI.length > 0
      })) ? II : null
    }
    const ky = [
        ["inclination", AK.B.Inclination],
        ["turbidity", AK.B.Turbidity],
        ["luminance", AK.B.Luminance],
        ["rayleigh", AK.B.Rayleigh],
        ["mieCoefficient", AK.B.MieCoefficient],
        ["mieDirectionalG", AK.B.MieDirectionalG],
        ["distance", AK.B.Distance],
        ["azimuth", AK.B.Azimuth]
      ],
      oy = [
        ["sunPosition", AK.B.SunPosition, AK.B.SunPositionAt],
        ["up", AK.B.Up, AK.B.UpAt],
        ["vertexTint", AK.B.VertexTint, AK.B.VertexTintAt]
      ],
      IT = [
        ["xCameraOffset", AK.B.CameraOffsetX],
        ["yCameraOffset", AK.B.CameraOffsetY],
        ["zCameraOffset", AK.B.CameraOffsetZ]
      ],
      LT = [
        ["useSunPosition", AK.B.UseSunPosition],
        ["dithering", AK.B.Dithering],
        ["infiniteDistance", AK.B.InfiniteDistance]
      ];

    function eT(II, LI, eI) {
      const AI = new XT({
        writeCmd: II,
        warn: LI,
        followPack: AT(eI, LI)
      });
      return AI.start(), AI
    }

    function AT(II, LI) {
      return eI => {
        let AI = () => {};
        const XI = II((II => {
          AI(), AI = () => {}, null !== II ? AI = II.subscribe((II => {
            eI(function(II, LI, eI) {
              if ("object" !== typeof II || null === II) return null;
              const AI = II.skyBoxes;
              if ("object" !== typeof AI || null === AI) return null;
              if ("player" === LI) return AI;
              return Object.fromEntries(Object.entries(AI).filter((II => {
                let [LI, AI] = II;
                return !! function(II) {
                  if ("object" !== typeof II || null === II) return !1;
                  return "earth" === II.type || Object.entries(II).every((II => {
                    let [LI, eI] = II;
                    return "type" === LI || ("" === (AI = eI) || null !== function(II) {
                      var LI, eI, AI;
                      return "string" !== typeof II ? null : null !== (LI = null === (eI = aT.exec(II)) || void 0 === eI || null === (AI = eI.groups) || void 0 === AI ? void 0 : AI.base64) && void 0 !== LI ? LI : null
                    }(AI));
                    var AI
                  }))
                }(AI) || (eI(`Ignoring texture pack skybox ${LI}, whose faces are not all data URLs`, null), !1)
              })))
            }(II.pack, null === II.gameSource ? "player" : "customGame", LI))
          })) : eI(null)
        }));
        return () => {
          XI(), AI()
        }
      }
    }
    class XT {
      constructor(II) {
        var LI, eI, AI;
        this.host = II, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.Av = !1, this.wait = null !== (LI = II.wait) && void 0 !== LI ? LI : (II, LI) => {
          setTimeout(LI, II)
        }, this.loader = new My({
          loadImage: null !== (eI = II.loadImage) && void 0 !== eI ? eI : iy,
          oR: null !== (AI = II.oR) && void 0 !== AI ? AI : dy.x,
          sendReady: II => {
            this.queue.push({
              kind: AK.vc.SkyImagesReady,
              payload: II
            })
          },
          onLoadFailed: (LI, eI, AI) => {
            II.warn(`sky image set ${LI} (${eI}) didn't load: the last sky stays`, AI)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(Cy.d, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((II => {
          this.write(null !== II && void 0 !== II ? II : {})
        }))
      }
      onEvent(II) {
        this.loader.onEvent(II)
      }
      drain() {
        if (0 === this.queue.length) return;
        let II = 0;
        for (; II < this.queue.length && this.host.writeCmd(this.queue[II].kind, 0, this.queue[II].payload);) II++;
        II > 0 && this.queue.splice(0, II)
      }
      dispose() {
        this.Av = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(II) {
        if (this.Av) return;
        const LI = Py(II);
        if (!(this.written && (eI = this.written, AI = LI, eI.payload.length === AI.payload.length && eI.payload.every(((II, LI) => II === AI.payload[LI])) && eI.sets.length === AI.sets.length && eI.sets.every(((II, LI) => {
            const eI = AI.sets[LI];
            return II.orientation === eI.orientation && II.urls.length === eI.urls.length && II.urls.every(((II, LI) => II === eI.urls[LI]))
          }))))) {
          var eI, AI;
          for (const II of LI.leftOut) this.host.warn(II, null);
          this.written = LI, this.loader.reset(LI.sets), this.queue = this.queue.filter((II => II.kind !== AK.vc.SkyImagesReady)), this.queue.push({
            kind: AK.vc.SkyTable,
            payload: LI.payload
          })
        }
      }
    }
    const aT = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var KT = eI(3808);

    function ST(II, LI) {
      return 1e3 / II >= .85 * LI
    }

    function fT(II) {
      return null !== II && II >= 48
    }

    function GT(II) {
      return 1e3 / (fT(II) ? II : 60)
    }
    const uT = {
      main_saturated: "high_refresh_main_saturated",
      main_partial: "high_refresh_main_partial",
      downstream: "high_refresh_downstream",
      unclear: "high_refresh_unclear"
    };

    function yT(II, LI) {
      let {
        busyMs: eI,
        frameMs: AI
      } = II;
      if (eI / LI < .9) return null;
      const XI = AI - eI;
      return eI / AI >= .85 || XI < 3 ? "main_saturated" : XI < LI + 2 ? "main_partial" : null
    }

    function TT(II, LI) {
      let {
        busyMs: eI,
        frameMs: AI
      } = II;
      return eI / LI <= .6 || AI - eI >= LI + 6 ? "downstream" : "unclear"
    }

    function HT(II) {
      let {
        frameMs: LI,
        refreshHz: eI,
        windowRefreshHz: AI,
        slowFrames: XI
      } = II;
      if (null === LI) return "unknown";
      const aI = fT(eI);
      if (aI && ST(LI, eI)) return "cap";
      if (!aI && ST(LI, 48)) return "unknown";
      const KI = GT(eI);
      var SI;
      if (aI && eI > 60 && ST(LI, 60)) return null === XI ? uT.unclear : uT[null !== (SI = yT(XI, KI)) && void 0 !== SI ? SI : TT(XI, KI)];
      if (null === XI) return "unknown";
      const fI = yT(XI, KI);
      if (null !== fI) return fI;
      const GI = aI ? null : null !== eI && void 0 !== eI ? eI : AI;
      return null !== GI && !fT(AI) && ST(LI, GI) ? "throttled" : TT(XI, KI)
    }
    var vT = eI(1584),
      cT = eI(1628);
    const JT = {
      perMin: null,
      timeShare: null,
      scriptShare: null
    };
    class BT {
      constructor() {
        var II, LI;
        this.supported = "undefined" !== typeof PerformanceObserver && null !== (II = null === (LI = PerformanceObserver.supportedEntryTypes) || void 0 === LI ? void 0 : LI.includes("long-animation-frame")) && void 0 !== II && II, this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0
      }
      start(II) {
        this.supported && (this.worst = vT.thisPageLoadSampled ? new cT.e(II, (II => {
          let {
            values: LI,
            context: eI
          } = II;
          (0, vT.logClientMeasurement)(cT.c, LI, eI)
        })) : null, this.visibleSinceMs = document.hidden ? null : performance.now(), this.observer = new PerformanceObserver((II => {
          this.onEntries(II.getEntries())
        })), this.observer.observe({
          type: "long-animation-frame"
        }), window.addEventListener("visibilitychange", (() => {
          const II = performance.now();
          var LI;
          document.hidden ? (this.closeVisibleSpan(II), this.closeWorstFrameWindow(), null === (LI = this.worst) || void 0 === LI || LI.flush()) : this.visibleSinceMs = II
        }), {
          capture: !0
        }))
      }
      markFrame(II) {
        this.blockingFromMs = II, this.blockingMs = 0
      }
      blockingSinceMark() {
        return null === this.observer ? null : (this.onEntries(this.observer.takeRecords()), this.blockingMs)
      }
      snapshotAndReset() {
        const II = performance.now();
        this.closeVisibleSpan(II), this.closeWorstFrameWindow();
        const LI = this.supported ? function(II) {
          const {
            count: LI,
            durationMs: eI,
            scriptMs: AI,
            foregroundMs: XI
          } = II;
          return XI < 5e3 ? JT : {
            perMin: 6e4 * LI / XI,
            timeShare: Math.min(1, eI / XI),
            scriptShare: Math.min(1, AI / XI)
          }
        }(this.totals) : JT;
        return this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = document.hidden || null === this.observer ? null : II, LI
      }
      closeWorstFrameWindow() {
        if (null === this.worst) return;
        const II = "inGame" === VA.e.get("gameState");
        this.worst.closeWindow(II && this.inGameAtLastWorstFrameWindow), this.inGameAtLastWorstFrameWindow = II
      }
      onEntries(II) {
        if (!document.hidden)
          for (const eI of II) {
            var LI;
            this.totals.count++, this.totals.durationMs += eI.duration, this.totals.scriptMs += (0, cT.o)(eI), null === (LI = this.worst) || void 0 === LI || LI.onEntry(eI), eI.startTime + eI.duration > this.blockingFromMs && (this.blockingMs += eI.blockingDuration)
          }
      }
      closeVisibleSpan(II) {
        null !== this.visibleSinceMs && (this.totals.foregroundMs += II - this.visibleSinceMs, this.visibleSinceMs = null)
      }
    }
    const hT = 5e3;
    class pT {
      constructor(II) {
        this.onProbe = II, this.stopWorker = null, this.probedVisit = !1, this.workerClockOffsetMs = 0, this.recentFastestMs = [], this.bucketEndsAtMs = -1 / 0
      }
      get probed() {
        return this.probedVisit
      }
      get running() {
        return null !== this.stopWorker
      }
      followVisit(II) {
        if (this.probedVisit = null !== II && function(II) {
            return "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict".indexOf(II[II.length - 1]) % 4 === 0
          }(II) && !(0, df.j)(), this.probedVisit && null === this.stopWorker) this.startWorker();
        else if (!this.probedVisit) {
          var LI;
          null === (LI = this.stopWorker) || void 0 === LI || LI.call(this)
        }
      }
      startWorker() {
        let II;
        const LI = URL.createObjectURL(new Blob(['\nlet timer = 0\nlet intended = 0\nlet echoed = []\nconst schedule = () => {\n\tintended += -Math.log(1 - Math.random()) * 50\n\ttimer = setTimeout(() => {\n\t\tconst now = performance.now()\n\t\tif (now - intended <= 20) {\n\t\t\tpostMessage([now, echoed])\n\t\t\techoed = []\n\t\t} else {\n\t\t\tintended = now\n\t\t}\n\t\tschedule()\n\t}, Math.max(0, intended - performance.now()))\n}\nonmessage = (event) => {\n\tif (typeof event.data === "boolean") {\n\t\tclearTimeout(timer)\n\t\techoed = []\n\t\tif (event.data) {\n\t\t\tintended = performance.now()\n\t\t\tschedule()\n\t\t}\n\t\treturn\n\t}\n\techoed.push(event.data, performance.now() - event.data)\n}\npostMessage(performance.timeOrigin)\n'], {
          type: "text/javascript"
        }));
        try {
          II = new Worker(LI)
        } catch (XI) {
          return URL.revokeObjectURL(LI), void console.warn("Main-thread busy probe: worker didn't start, so main_busy_share stays null", XI)
        }
        const eI = () => {
            II.postMessage(!document.hidden)
          },
          AI = () => {
            document.removeEventListener("visibilitychange", eI), II.terminate(), URL.revokeObjectURL(LI), this.stopWorker === AI && (this.stopWorker = null)
          };
        this.stopWorker = AI, II.onerror = II => {
          console.warn("Main-thread busy probe: worker failed, so main_busy_share stays null", II.message), AI()
        }, II.onmessage = eI => {
          if ("number" === typeof eI.data) return URL.revokeObjectURL(LI), void(this.workerClockOffsetMs = eI.data - performance.timeOrigin);
          const [AI, XI] = eI.data;
          II.postMessage(AI);
          for (let II = 0; II < XI.length; II += 2) {
            const LI = XI[II + 1];
            this.onProbe(XI[II] + this.workerClockOffsetMs, LI - this.baselineRoundTripMs(LI))
          }
        }, document.addEventListener("visibilitychange", eI), eI()
      }
      baselineRoundTripMs(II) {
        const LI = performance.now();
        if (LI >= this.bucketEndsAtMs) {
          const II = 6,
            eI = Math.min(II, Math.floor((LI - this.bucketEndsAtMs) / hT) + 1);
          for (let LI = 0; LI < eI; LI++) this.recentFastestMs.push(1 / 0);
          this.recentFastestMs.splice(0, this.recentFastestMs.length - II), this.bucketEndsAtMs = LI + hT
        }
        const eI = this.recentFastestMs.length - 1;
        return this.recentFastestMs[eI] = Math.min(this.recentFastestMs[eI], II), Math.min(...this.recentFastestMs)
      }
    }
    const zT = 4096;
    class dT {
      constructor() {
        this.spanEndMs = new Float64Array(zT), this.spanCounted = new Uint8Array(zT), this.spanHead = 0, this.spanCount = 0, this.pending = [], this.spare = [], this.probes = [], this.delaySumMs = 0
      }
      onFrameStart(II, LI) {
        this.spanCount === zT && (this.spanHead = this.spanHead + 1 & 4095, this.spanCount--);
        const eI = this.spanHead + this.spanCount & 4095;
        for (this.spanEndMs[eI] = II, this.spanCounted[eI] = LI ? 1 : 0, this.spanCount++; this.spanEndMs[this.spanHead] < II - 5e3;) this.spanHead = this.spanHead + 1 & 4095, this.spanCount--;
        if (0 === this.pending.length) return;
        const AI = this.pending;
        this.pending = this.spare, this.spare = AI;
        for (let XI = 0; XI < AI.length; XI += 2) this.onProbe(AI[XI], AI[XI + 1]);
        AI.length = 0
      }
      onProbe(II, LI) {
        const eI = this.spanCount;
        if (0 === eI || II > this.spanEnd(eI - 1)) return this.pending.push(II, LI), void(this.pending.length > 400 && this.pending.splice(0, 2));
        let AI = eI - 1;
        for (; AI > 0 && this.spanEnd(AI - 1) >= II;) AI--;
        0 !== AI && 0 !== this.spanCounted[this.spanHead + AI & 4095] && (this.probes.push([this.spanEnd(AI) - this.spanEnd(AI - 1), LI > 1]), this.delaySumMs += LI)
      }
      spanEnd(II) {
        return this.spanEndMs[this.spanHead + II & 4095]
      }
      snapshotAndReset(II, LI) {
        const {
          probes: eI
        } = this, AI = II && eI.length >= 50, XI = {
          busyShare: AI ? CT(eI) : null,
          meanDelayMs: AI ? this.delaySumMs / eI.length : null,
          slowFrames: AI ? wT(eI, LI) : null
        };
        return eI.length = 0, this.delaySumMs = 0, XI
      }
    }

    function CT(II) {
      return II.filter((II => {
        let [, LI] = II;
        return LI
      })).length / II.length
    }

    function wT(II, LI) {
      const eI = II.filter((II => {
          let [eI] = II;
          return eI >= 1.5 * LI
        })),
        AI = eI.length >= 20 ? eI : II;
      let XI = 0;
      for (const [KI] of AI) XI += 1 / KI;
      const aI = AI.length / XI;
      return {
        busyMs: CT(AI) * aI,
        frameMs: aI
      }
    }
    var mT = eI(1187);
    const UT = {
      frameMs: null,
      tickMs: null,
      frameLimiter: "unknown",
      mainBusyShare: null,
      mainProbeDelayMs: null,
      longAnimationFramesPerMin: null,
      longAnimationFrameTimeShare: null,
      longAnimationFrameScriptShare: null,
      framesOver50msPerMin: null,
      framesOver100msPerMin: null,
      gpuPassMs: null,
      gpuSubmitToDoneMs: null
    };
    class sT {
      constructor(II) {
        this.minFrameIntervals = II, this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, this.longAnimationFrameTracker = new BT, this.busyShare = new dT, this.busyProbe = new pT(((II, LI) => {
          this.busyShare.onProbe(II, LI)
        })), this.intervalsToSkip = 0, this.gpuSource = null, this.stopFollowingVisits = null
      }
      start(II, LI) {
        this.gpuSource = II, this.longAnimationFrameTracker.start(LI), this.busyProbe.followVisit((0, mT.peekVisitSessionId)()), this.stopFollowingVisits = (0, mT.onVisitStarted)((II => {
          this.busyProbe.followVisit(II)
        }))
      }
      stop() {
        var II;
        null === (II = this.stopFollowingVisits) || void 0 === II || II.call(this), this.busyProbe.followVisit(null)
      }
      eC(II) {
        this.tickMsSum += II
      }
      onGpuSampleStarted() {
        this.intervalsToSkip = 2
      }
      onFrameStart(II, LI, eI) {
        const AI = null !== LI && 0 === this.intervalsToSkip;
        this.intervalsToSkip = Math.max(0, this.intervalsToSkip - 1), this.busyShare.onFrameStart(II, AI), AI && (this.frameTimeSumMs += LI, this.frameTimeCount++, LI > 50 && (this.framesOver50ms++, LI > 100 && this.framesOver100ms++)), eI && this.foregroundFrames++
      }
      reset() {
        var II;
        null === (II = this.gpuSource) || void 0 === II || II.reset()
      }
      snapshotAndReset(II, LI) {
        var eI, AI, XI;
        const aI = this.frameTimeCount >= this.minFrameIntervals,
          KI = aI ? this.frameTimeSumMs / this.frameTimeCount : null,
          SI = II => aI && this.frameTimeSumMs >= 5e3 ? 6e4 * II / this.frameTimeSumMs : null,
          fI = this.longAnimationFrameTracker.snapshotAndReset(),
          GI = this.busyShare.snapshotAndReset(this.busyProbe.running, GT(II)),
          uI = null === (eI = this.gpuSource) || void 0 === eI ? void 0 : eI.snapshotAndReset(),
          yI = {
            frameMs: KI,
            tickMs: aI ? this.tickMsSum / this.foregroundFrames : null,
            frameLimiter: this.busyProbe.probed ? HT({
              frameMs: KI,
              refreshHz: II,
              windowRefreshHz: LI,
              slowFrames: GI.slowFrames
            }) : null,
            mainBusyShare: GI.busyShare,
            mainProbeDelayMs: GI.meanDelayMs,
            longAnimationFramesPerMin: fI.perMin,
            longAnimationFrameTimeShare: fI.timeShare,
            longAnimationFrameScriptShare: fI.scriptShare,
            framesOver50msPerMin: SI(this.framesOver50ms),
            framesOver100msPerMin: SI(this.framesOver100ms),
            gpuPassMs: null !== (AI = null === uI || void 0 === uI ? void 0 : uI.passMs) && void 0 !== AI ? AI : null,
            gpuSubmitToDoneMs: null !== (XI = null === uI || void 0 === uI ? void 0 : uI.submitToDoneMs) && void 0 !== XI ? XI : null
          };
        return this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, yI
      }
    }
    class WT {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FT;
        this.onChange = II, this.dropped = !1, this.streak = 0, this.streakStartMs = 0, this.firstFrameMs = -1, this.framesMs = 0
      }
      onInterval(II, LI) {
        -1 === this.firstFrameMs && (this.firstFrameMs = II - LI), this.framesMs += LI
      }
      discardWindow() {
        this.firstFrameMs = -1, this.framesMs = 0
      }
      onWindow(II, LI, eI, AI) {
        const {
          firstFrameMs: XI,
          framesMs: aI
        } = this, KI = null === eI ? null : eI + .5 * (null !== AI && void 0 !== AI ? AI : 0);
        this.discardWindow(), null === II || aI < 5e3 || !this.countsTowardChange(II, LI, KI) ? this.streak = 0 : (0 === this.streak++ && (this.streakStartMs = XI), this.streak < 2 || (this.dropped = !this.dropped, this.streak = 0, this.onChange({
          change: this.dropped ? "refresh_drop_30" : "refresh_recovered",
          atMs: this.streakStartMs
        })))
      }
      countsTowardChange(II, LI, eI) {
        return this.dropped ? II >= 48 : 30 === II && null !== LI && LI >= 48 && null !== eI && eI < 12.5
      }
    }

    function FT(II) {
      fI.i.zy("refreshRateChange", II)
    }
    class lT {
      constructor() {
        this.paused = null, this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0, this.renderTickStartMs = -1, this.dropNextInterval = !1, this.prevRenderTickBeginMs = -1, this.prevAnimationFrameMs = -1, this.prevAnimationFrameIntervalMs = -1, this.adjacentPairMaxMs = new Float64Array(8192), this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0, this.refreshRateVoteCounts = new Map, this.latchedRefreshHz = null, this.limiterTelemetry = new sT(30), this.refreshDrops = new WT
      }
      get started() {
        return null !== this.paused
      }
      start(II, LI, eI) {
        this.paused = II, this.limiterTelemetry.start(LI, eI)
      }
      onAnimationFrame(II) {
        if (this.isSampling()) {
          if (-1 !== this.prevAnimationFrameMs) {
            const LI = II - this.prevAnimationFrameMs;
            if (LI < 1.5 || LI > 400) return void this.resetAnimationFrameChain(); - 1 !== this.prevAnimationFrameIntervalMs && this.adjacentPairs < 8192 && (this.adjacentPairMaxMs[this.adjacentPairs++] = Math.max(LI, this.prevAnimationFrameIntervalMs)), this.refreshDrops.onInterval(II, LI), this.prevAnimationFrameIntervalMs = LI
          }
          this.prevAnimationFrameMs = II
        } else this.discardRefreshWindow()
      }
      onFrameStart(II) {
        if (!this.isSampling()) return this.limiterTelemetry.onFrameStart(II, null, !1), void this.resetRenderTickChain();
        const LI = II - this.prevRenderTickBeginMs;
        if (this.limiterTelemetry.onFrameStart(II, -1 !== this.prevRenderTickBeginMs && LI <= 400 ? LI : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
          const LI = II - this.prevRenderTickBeginMs;
          LI >= 1.5 && LI <= 400 && (this.frameIntervalSumMs += LI, this.frameIntervalSumSqMs += LI * LI, this.frameIntervalCount++)
        }
        this.dropNextInterval = !1, this.prevRenderTickBeginMs = II, this.renderTickStartMs = II
      }
      onFrameEnd(II) {
        this.onFrameCpu(II - this.renderTickStartMs)
      }
      onFrameCpu(II) {
        document.hidden || this.renderTickStartMs < 0 ? this.renderTickStartMs = -1 : (this.renderTickStartMs = -1, II >= 0 && II < 100 ? (this.cpuFrameMsSum += II, this.cpuFrameMsCount++) : II >= 100 && (this.dropNextInterval = !0))
      }
      onGpuSampleStarted() {
        this.limiterTelemetry.onGpuSampleStarted()
      }
      eC(II) {
        this.isSampling() && this.limiterTelemetry.eC(II)
      }
      onVisibilityChange() {
        this.resetRenderTickChain(), this.discardRefreshWindow()
      }
      snapshotAndReset() {
        var II;
        const LI = this.cpuFrameMsCount > 0 ? this.cpuFrameMsSum / this.cpuFrameMsCount : null;
        this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0;
        let eI = null;
        this.isSampling() || this.discardRefreshWindow(), this.adjacentPairs >= 30 && (eI = function(II) {
          const LI = Math.max(3, Math.floor(.1 * (II.length - 1))),
            eI = nT(1e3 / II[LI]),
            AI = function(II) {
              const LI = 3,
                eI = 1.1 * II[LI];
              let AI = LI + 1;
              for (; AI < II.length && II[AI] <= eI;) AI++;
              return II[LI + Math.floor((AI - 1 - LI) / 2)]
            }(II),
            XI = nT(1e3 / AI);
          if (XI <= eI) return eI;
          const aI = II.every((II => Number.isInteger(II)));
          return function(II, LI) {
            const eI = Math.max(.1 * LI, 1);
            let AI = 0;
            for (const XI of II) {
              const II = Math.max(1, Math.round(XI / LI));
              Math.abs(XI - II * LI) <= eI && AI++
            }
            return AI / II.length
          }(II, aI ? 1e3 / XI : AI) >= .9 ? XI : eI
        }(this.adjacentPairMaxMs.subarray(0, this.adjacentPairs).sort()));
        let AI = null,
          XI = null;
        if (this.frameIntervalCount >= 30 && (AI = this.frameIntervalSumMs / this.frameIntervalCount, AI > 0)) {
          const II = AI * AI,
            LI = Math.max(0, this.frameIntervalSumSqMs / this.frameIntervalCount - II);
          XI = Math.sqrt(LI) / AI
        }
        var aI;
        null !== eI && this.refreshRateVoteCounts.set(eI, (null !== (aI = this.refreshRateVoteCounts.get(eI)) && void 0 !== aI ? aI : 0) + 1);
        this.latchedRefreshHz = this.computeHighestConfirmedRefreshHz();
        const KI = null === eI ? null : this.latchedRefreshHz;
        let SI = null;
        if (null !== KI && null !== AI && null !== LI) {
          1e3 / AI < .85 * KI && (SI = Math.min(1, Math.max(0, LI / AI)))
        }
        this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0;
        const fI = this.limiterTelemetry.snapshotAndReset(null !== (II = this.latchedRefreshHz) && void 0 !== II ? II : this.provisionalRefreshHz(), eI);
        return this.refreshDrops.onWindow(eI, this.latchedRefreshHz, LI, fI.tickMs), {
          cpuFrameMs: LI,
          refreshHz: KI,
          cpuBottleneck: SI,
          frameIntervalCv: XI,
          ...fI
        }
      }
      provisionalRefreshHz() {
        let II = null,
          LI = 2;
        for (const [eI, AI] of this.refreshRateVoteCounts) AI > LI && (II = eI, LI = AI);
        return II
      }
      isSampling() {
        return !document.hidden && null !== this.paused && !this.paused()
      }
      resetRenderTickChain() {
        this.prevRenderTickBeginMs = -1, this.renderTickStartMs = -1, this.dropNextInterval = !1, this.limiterTelemetry.reset()
      }
      resetAnimationFrameChain() {
        this.prevAnimationFrameMs = -1, this.prevAnimationFrameIntervalMs = -1
      }
      discardRefreshWindow() {
        this.resetAnimationFrameChain(), this.adjacentPairs = 0, this.refreshDrops.discardWindow()
      }
      computeHighestConfirmedRefreshHz() {
        let II = 0;
        for (const eI of this.refreshRateVoteCounts.values()) II += eI;
        if (II < 20) return this.latchedRefreshHz;
        let LI = this.latchedRefreshHz;
        for (const [eI, AI] of this.refreshRateVoteCounts) {
          AI >= 5 && AI >= .05 * II && (null === LI || eI > LI) && (LI = eI)
        }
        return LI
      }
    }

    function nT(II) {
      let LI = KT.e[0],
        eI = Math.abs(II - LI);
      for (const AI of KT.e) {
        const XI = Math.abs(II - AI);
        XI < eI && (LI = AI, eI = XI)
      }
      return LI
    }
    var DT = eI(5654),
      OT = eI(5669),
      MT = eI(1719);
    class NT {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, uf.n)(nK.I, (II => {
          this.onReply((0, Gf.c)(nK.I, II), performance.now())
        }))
      }
      onFrame(II, LI) {
        null === this.id ? this.id = II : II !== this.id && (this.id = II, this.sentMs = document.hidden ? null : LI)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(II, LI) {
        II === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(LI - this.sentMs), (0, MT.j)(this.roundTripMs, LI), this.sentMs = null)
      }
      take() {
        const II = this.roundTripMs;
        return this.roundTripMs = null, II
      }
      stop() {
        this.stopReplies()
      }
    }
    class ZT {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(II, LI, eI, AI) {
        const XI = II - this.sampled >>> 0,
          aI = LI - this.timed >>> 0,
          KI = eI - this.frameUs >>> 0,
          SI = this.primed;
        return this.sampled = II, this.timed = LI, this.frameUs = eI, this.primed = !0, !(!SI || XI > 64 || aI > 64) && (AI && KI <= 1e6 * aI && (this.windowTimed += aI, this.windowUs += KI), AI && XI > 0)
      }
      reset() {}
      snapshotAndReset() {
        const II = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: II,
          submitToDoneMs: null
        }
      }
    }
    const jT = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class QT {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(II, LI) {
        const eI = Math.min(4096, this.count + LI);
        this.samples.fill(II, this.count, eI), this.count = eI
      }
      clear() {
        this.count = 0
      }
      take() {
        const II = this.count;
        if (this.count = 0, II < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const LI = this.samples.subarray(0, II).sort(),
          eI = eI => LI[Math.min(II - 1, Math.floor(eI * II))];
        return {
          lagP50Ms: eI(.5),
          lagP90Ms: eI(.9)
        }
      }
    }
    class iT {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(II) {
        "held" === II ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const II = this.held + this.drawn,
          LI = II >= 60 ? this.held / II : null;
        return this.clear(), LI
      }
    }
    class VT {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new QT, this.frames = new iT
      }
      onFrame(II, LI, eI) {
        const AI = II.headerWord(AK.R.Pacing),
          XI = II.headerWord(AK.R.PacingLagUs),
          aI = (AI >>> AK.jb.LagsShift) - (this.word >>> AK.jb.LagsShift) & AK.jb.CountMask,
          KI = aI > 0 ? (XI - this.lagUs >>> 0) / aI / 1e3 : 0,
          SI = this.primed && aI <= 64 && KI <= 6e4;
        this.word = AI, this.lagUs = XI, this.primed = !0, LI && this.atDefault() && (SI && aI > 0 && this.lags.add(KI, aI), "paced" === eI ? this.frames.add("held") : "drawn" === eI && this.frames.add("drawn"))
      }
      onPeekHeld(II) {
        II && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & AK.jb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(II) {
        return II ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), jT)
      }
    }
    var ET = eI(54261);
    const xT = {
      busyness: null,
      tasksPerMin: null,
      keptPerMin: null,
      replacedPerMin: null
    };
    class YT {
      constructor(II) {
        this.source = II, this.now = {
          results: 0,
          workerMs: 0,
          my: 0,
          replaced: 0
        }, this.before = {
          results: 0,
          workerMs: 0,
          my: 0,
          replaced: 0
        }, this.beforeMs = -1, this.generated = !1
      }
      snapshot(II, LI) {
        if (!this.source(this.now)) return this.beforeMs = -1, xT;
        const {
          now: eI,
          before: AI
        } = this, XI = II - this.beforeMs, aI = this.beforeMs < 0;
        if (this.before = eI, this.now = AI, this.beforeMs = II, this.generated ||= eI.results > 0, aI || XI <= 0 || !LI || !this.generated) return xT;
        const KI = II => 6e4 * II / XI,
          SI = (0, ET.d)(eI.my, AI.my),
          fI = (0, ET.d)(eI.replaced, AI.replaced),
          GI = SI + fI > 0;
        return {
          busyness: Math.min(1, (0, ET.d)(eI.workerMs, AI.workerMs) / XI),
          tasksPerMin: KI((0, ET.d)(eI.results, AI.results)),
          keptPerMin: GI ? KI(SI) : null,
          replacedPerMin: GI ? KI(fI) : null
        }
      }
    }
    var rT = eI(44111);
    class RT {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => -1;
        this.tracker = II, this.stalled = LI, this.lastBlockingLinkRead = eI, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new rT.d
      }
      animationFrame() {
        this.gap.animationFrame()
      }
      paced() {
        this.gap.paced()
      }
      reset() {
        this.lastDrawnMs = -1, this.gap.pause()
      }
      newGame() {
        this.reset(), this.firstDrawnMs = -1
      }
      drawn(II) {
        this.endGap(II, !0)
      }
      unloading() {
        this.endGap(performance.now(), !1), this.reset()
      }
      paused(II) {
        this.lastDrawnMs >= 0 && this.endGap(II, !0, !1), this.reset()
      }
      endGap(II, LI) {
        if ((!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && !this.tracker.isSampling()) return void this.reset();
        const eI = this.tracker.limiterTelemetry.longAnimationFrameTracker,
          AI = this.lastDrawnMs < 0 ? 0 : II - this.lastDrawnMs;
        this.lastDrawnMs = II, LI && this.firstDrawnMs < 0 && (this.firstDrawnMs = II);
        const XI = !this.stallPending && AI > 5e3,
          aI = this.firstDrawnMs >= 0 && II - this.firstDrawnMs <= 3e4,
          KI = XI ? this.gap.words(LI, II, this.lastBlockingLinkRead(II), aI) : "",
          SI = XI ? this.gap.seenTimers(II) : null;
        this.gap.restart(II), this.stallPending || (null !== SI ? (this.stallPending = !0, setTimeout((() => {
          this.stallPending = !1, this.stalled(AI, eI.blockingSinceMark(), KI, SI)
        }), 0)) : eI.markFrame(II))
      }
      stop() {
        this.gap.stop()
      }
    }
    var qT = eI(54266);
    class tT {
      constructor() {
        this.steps = [], this.cancel = null, this.waitingSinceMs = 0, this.onIdle = II => {
          this.cancel = null;
          const LI = !0 === II.didTimeout || performance.now() - this.waitingSinceMs >= 500;
          let eI = !1;
          for (; this.steps.length > 0 && (II.timeRemaining() >= 4 || !eI && LI) && (this.runStep(), eI = !0, (0, IX.c)()););
          eI && (this.waitingSinceMs = performance.now()), this.schedule()
        }
      }
      start(II) {
        this.drain(), this.steps = II, this.waitingSinceMs = performance.now(), this.schedule()
      }
      drain() {
        this.unschedule();
        try {
          for (; this.steps.length > 0;) this.runStep()
        } catch (II) {
          queueMicrotask((() => {
            throw II
          }))
        }
      }
      runStep() {
        const II = this.steps,
          LI = II.shift();
        if (void 0 !== LI) try {
          LI() || this.steps !== II || II.unshift(LI)
        } catch (eI) {
          throw this.steps = [], eI
        }
      }
      schedule() {
        if (this.steps.length > 0 && null === this.cancel) {
          let II = !1;
          const LI = Math.max(1, 500 - (performance.now() - this.waitingSinceMs)),
            eI = (0, IX.f)((LI => {
              II = !0, this.onIdle(LI)
            }), {
              timeoutMs: LI
            });
          II || (this.cancel = eI)
        }
      }
      unschedule() {
        var II;
        null === (II = this.cancel) || void 0 === II || II.call(this), this.cancel = null
      }
    }
    var gT = eI(2089),
      PT = eI(986),
      bT = eI(7667),
      kT = eI(44286);
    const oT = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class IH {
      constructor(II) {
        this.deps = II, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = II.startedHiddenAtMs, this.hiddenFromStart = II.startedHiddenAtMs >= 0
      }
      visibilityChanged(II, LI) {
        if (II) return this.end(LI, !0), this.hiddenAtMs = LI, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const eI = LI - this.hiddenAtMs,
          AI = this.hiddenFromStart,
          XI = AI ? kT.e : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(LI);
        const aI = this.deps.menuOpen(),
          KI = aI && !this.menuSeen;
        this.menuSeen ||= aI, !this.deps.sampled || eI < 1e3 || this.sent >= 5 || (this.show = {
          showMs: LI,
          hiddenMs: eI,
          showIndex: this.shows,
          hideCause: XI,
          startedHidden: AI,
          menuOpen: aI,
          firstMenuShow: KI,
          inGame: this.deps.inGame(),
          lossesAtShow: this.deps.renderLosses(),
          longFrames: this.deps.longFrames(),
          firstRafMs: -1,
          lastRafMs: -1,
          firstGapMs: -1,
          longestGapMs: -1,
          coreRenderUs: -1,
          frameSkipped: !1
        })
      }
      animationFrame(II) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const LI = this.show;
        if (null !== LI) {
          if (LI.firstRafMs < 0) LI.firstRafMs = II;
          else {
            const eI = II - LI.lastRafMs;
            LI.firstGapMs < 0 && (LI.firstGapMs = eI), LI.longestGapMs = Math.max(LI.longestGapMs, eI)
          }
          LI.lastRafMs = II, II - LI.showMs >= 2e3 && this.end(II, !1)
        }
      }
      frameRan(II, LI) {
        const eI = this.show;
        null !== eI && ("skipped" === LI ? eI.frameSkipped = !0 : (0, bT.b)(LI) && eI.coreRenderUs < 0 && (eI.coreRenderUs = II.headerWord(AK.R.RenderUs)))
      }
      stop() {
        var II, LI;
        null === (II = this.show) || void 0 === II || null === (LI = II.longFrames) || void 0 === LI || LI.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(II, LI) {
        const eI = this.show;
        if (null === eI) return;
        this.show = null, this.sent++;
        const AI = {
          hidden_ms: Math.round(eI.hiddenMs),
          window_ms: Math.round(II - eI.showMs),
          show_index: eI.showIndex
        };
        Number.isNaN(eI.hideCause.blurToHideMs) || (AI.blur_to_hide_ms = Math.round(eI.hideCause.blurToHideMs)), Number.isNaN(eI.hideCause.lockLossToHideMs) || (AI.lock_loss_to_hide_ms = Math.round(eI.hideCause.lockLossToHideMs)), eI.firstRafMs >= 0 && (AI.show_to_first_raf_ms = Math.round(Math.max(0, eI.firstRafMs - eI.showMs))), eI.firstGapMs >= 0 && (AI.first_gap_ms = Math.round(eI.firstGapMs), AI.longest_gap_2s_ms = Math.round(eI.longestGapMs)), null !== eI.longFrames && (AI.loaf_blocking_2s_ms = Math.round(eI.longFrames.blockingBetween(eI.showMs, Math.min(II, eI.showMs + 2e3))), eI.longFrames.stop()), eI.coreRenderUs >= 0 && (AI.core_render_us = eI.coreRenderUs), this.deps.send({
          values: AI,
          context: {
            client: "wasm",
            renderer: oT[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== eI.lossesAtShow),
            frame_skipped: String(eI.frameSkipped),
            menu_open_at_show: String(eI.menuOpen),
            first_menu_show_this_page: String(eI.firstMenuShow),
            in_game: String(eI.inGame),
            rehid: String(LI),
            started_hidden: String(eI.startedHidden),
            hide_reason: eI.hideCause.reason
          }
        })
      }
    }

    function LH() {
      var II, LI;
      if ("undefined" === typeof PerformanceObserver || null === (II = null === (LI = PerformanceObserver.supportedEntryTypes) || void 0 === LI ? void 0 : LI.includes("long-animation-frame")) || void 0 === II || !II) return null;
      const eI = [],
        AI = II => {
          eI.push(...II)
        },
        XI = new PerformanceObserver((II => {
          AI(II.getEntries())
        }));
      return XI.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(II, LI) {
          AI(XI.takeRecords());
          let aI = 0;
          for (const AI of eI) AI.startTime + AI.duration > II && AI.startTime < LI && (aI += AI.blockingDuration);
          return aI
        },
        stop() {
          XI.disconnect()
        }
      }
    }
    var eH = eI(39106),
      AH = eI(44096);
    var XH = eI(5880),
      aH = eI(3805),
      KH = eI(803),
      SH = eI(887),
      fH = eI(929),
      GH = eI(936),
      uH = eI(6682),
      yH = eI(6657),
      TH = eI(767),
      HH = eI(5726),
      vH = eI(7138),
      cH = eI(42080),
      JH = eI(5666),
      BH = eI(41908),
      hH = eI(41852),
      pH = eI(39097);
    const zH = {
      none: !0,
      compatibility_mode: !0,
      not_requested: !1,
      webgl_holdback: !1,
      off_after_loss: !1,
      old_intel_driver: !1,
      old_intel_selftest: !0,
      intel_gen9: !1,
      gpu_class_webgl: !1,
      gpu_wasm_arm: !1,
      safari_26: !1,
      safari_27: !1,
      ios_27: !1,
      few_wasm_memories: !1,
      firefox_148: !1,
      win_old_chromium: !1,
      no_webgpu_api: !1,
      no_adapter: !0,
      compatibility_held: !0,
      software_adapter: !0,
      adapter_error: !0,
      load_failed: !0,
      start_no_adapter: !0,
      device_failed: !0,
      start_failed: !0,
      _unloaded: null
    };
    class dH {
      constructor(II) {
        this.update = II, this.data = {}, this.fields = (CH ??= (0, aH.e)(), CH), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, uH.c)({
          refreshHz: II.frame.refreshHz,
          msaa: II.shell.msaa(),
          autoMsaaOff: (0, pH.e)()
        })
      }
      step(II) {
        const LI = Math.min(this.fields.length, this.next + II);
        for (; this.next < LI; this.next++) {
          const II = this.fields[this.next].name;
          this.data[II] = wH(II, this.update, this.deviceLabels)
        }
        return this.next === this.fields.length
      }
    }
    let CH = null;

    function wH(II, LI, eI) {
      var AI, XI, aI, KI, SI;
      const {
        shell: fI,
        frame: GI,
        pacing: uI,
        fps: yI,
        initialFps: TI,
        lightFailures: HI,
        colyseusPing: vI,
        page: cI,
        spotDrawn: JI,
        worn: BI,
        worldgen: hI
      } = LI, {
        canvas: pI
      } = fI;
      let zI;
      if ((0, KH.Sb)(II)) zI = (0, DT.b)(II);
      else if ((0, DT.g)(II)) zI = cI[II];
      else if ((0, uH.g)(II)) zI = eI[II];
      else switch (II) {
        case "fps":
          zI = yI;
          break;
        case "Zf":
          zI = TI;
          break;
        case "Yf":
          zI = (0, ry.y)((0, AH.i)().n);
          break;
        case "rf":
          zI = Math.max(pI.width, pI.height);
          break;
        case "Rf":
          zI = Math.min(pI.width, pI.height);
          break;
        case "qf":
          zI = navigator.hardwareConcurrency || null;
          break;
        case "tf":
          zI = (0, Bf.getWebGpuSupported)();
          break;
        case "gf":
          zI = null === fI.fallbackReason ? null : zH[fI.fallbackReason];
          break;
        case "Pf":
          zI = GI.cpuFrameMs;
          break;
        case "bf":
          zI = GI.refreshHz;
          break;
        case "kf":
          zI = GI.cpuBottleneck;
          break;
        case "IG":
          zI = GI.frameIntervalCv;
          break;
        case "LG":
          zI = GI.frameMs;
          break;
        case "eG":
          zI = GI.tickMs;
          break;
        case "fG":
          zI = GI.mainBusyShare;
          break;
        case "GG":
          zI = GI.mainProbeDelayMs;
          break;
        case "AG":
          zI = GI.longAnimationFramesPerMin;
          break;
        case "XG":
          zI = GI.longAnimationFrameTimeShare;
          break;
        case "aG":
          zI = GI.longAnimationFrameScriptShare;
          break;
        case "KG":
          zI = GI.framesOver50msPerMin;
          break;
        case "SG":
          zI = GI.framesOver100msPerMin;
          break;
        case "uG":
          zI = GI.gpuPassMs;
          break;
        case "yG":
          zI = GI.gpuSubmitToDoneMs;
          break;
        case "TG":
          zI = uI.lagP50Ms;
          break;
        case "HG":
          zI = uI.lagP90Ms;
          break;
        case "vG":
          zI = uI.heldShare;
          break;
        case "WG":
          zI = (0, KT.h)(HI);
          break;
        case "Ef":
          zI = vI;
          break;
        case "cG":
        case "JG":
        case "hG":
        case "pG":
        case "zG":
        case "dG":
        case "CG":
        case "wG":
        case "mG":
        case "UG":
        case "sG":
        case "OG":
        case "MG":
          zI = null;
          break;
        case "FG":
          zI = hI.busyness;
          break;
        case "lG":
          zI = hI.tasksPerMin;
          break;
        case "nG":
          zI = hI.keptPerMin;
          break;
        case "DG":
          zI = hI.replacedPerMin;
          break;
        case "NG":
          zI = BI.wearers;
          break;
        case "eu":
          zI = (0, Bf.getPlatformType)();
          break;
        case "Au":
          zI = (0, Bf.getGpuVendor)();
          break;
        case "Xu":
          zI = BH.b[fI.backend];
          break;
        case "au":
          zI = (0, TH.d)();
          break;
        case "Ku":
          zI = (0, Bf.getOperatingSystem)();
          break;
        case "Su":
          zI = (0, Bf.getTrafficSource)();
          break;
        case "fu":
          zI = null !== (AI = VA.e.get("gameEntrySource")) && void 0 !== AI ? AI : SH.g;
          break;
        case "Gu":
          zI = null !== (XI = GI.frameLimiter) && void 0 !== XI ? XI : SH.g;
          break;
        case "uu":
          zI = (0, fH.g)();
          break;
        case "yu":
          zI = null !== (aI = (0, GH.i)()) && void 0 !== aI ? aI : SH.g;
          break;
        case "Tu":
          zI = (0, fH.e)(pI.width, pI.height);
          break;
        case "Hu":
          zI = (0, aH.g)(-(new Date).getTimezoneOffset());
          break;
        case "du":
          zI = null !== (KI = fI.fallbackReason) && void 0 !== KI ? KI : SH.g;
          break;
        case "mu":
          zI = "ready";
          break;
        case "Uu":
          zI = (0, Bf.getSoftwareRenderer)();
          break;
        case "cu":
          zI = (0, HH.d)();
          break;
        case "Ju":
          zI = (0, vH.h)().replayState;
          break;
        case "Bu":
          zI = (0, vH.h)().replaySelection;
          break;
        case "hu":
          zI = null !== fI.shaderPackReach() ? "true" : "false";
          break;
        case "pu":
          zI = cH.shaderPackPage.presetLabel(null !== fI.shaderPackReach());
          break;
        case "zu": {
          const II = fI.shaderPackImpl();
          zI = null === II ? "none" : (0, hH.i)(II, JI);
          break
        }
        case "su":
          zI = null !== (SI = fI.shaderPackReach()) && void 0 !== SI && SI.sceneDepth ? "true" : "false";
          break;
        case "Wu": {
          const II = fI.shaderPackReach();
          zI = null !== II && void 0 !== II && II.sunShadow ? "all" : null !== II && void 0 !== II && II.airShadow ? "air" : "none";
          break
        }
        case "Fu":
          zI = (0, JH.d)();
          break;
        case "lu":
          zI = PT.B;
          break;
        case "Qu":
          zI = (0, DT.k)();
          break;
        case "iu":
          zI = yH.c;
          break;
        case "Vu":
          zI = BI.shownBand;
          break;
        case "Eu":
          zI = BI.nearBand;
          break;
        case "vu": {
          const II = fI.yR();
          zI = null === II ? SH.g : String(II);
          break
        }
        case "Cu":
        case "wu":
          zI = SH.g;
          break;
        default:
          throw new Error(`Unhandled field name: ${II}`)
      }
      if (void 0 === zI) throw new Error(`Metric ${II} has no value`);
      return zI
    }

    function mH(II) {
      return new UH(II)
    }
    class UH {
      constructor(II) {
        var LI, AI, XI;
        this.shell = II, this.tracker = new lT, this.gpu = new ZT, this.pacing = new VT, this.worldgen = void 0, this.flushTimer = void 0, this.sending = new tT, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new NT, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new RT(this.tracker, ((II, LI, eI, AI) => {
          this.shell.mainStalled(II, LI, eI, AI)
        }), (II => this.shell.JR(II))), this.showFrames = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0), this.stopFirstFlushPoll())
        }, this.onVisibility = II => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, II.timeStamp), document.hidden && (this.ranSinceFlush = !1, this.sending.drain(), this.shell.sendWrittenCmds())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, this.onPageHide = () => {
          this.sending.drain()
        }, this.showFrames = function(II) {
          const LI = vT.thisPageLoadSampled;
          let eI = 0;
          LI && "webgpu" !== II.backend && II.canvas.addEventListener("webglcontextlost", (() => {
            eI++
          }));
          const AI = new kT.c,
            XI = new IH({
              sampled: LI,
              backend: II.backend,
              menuOpen: gT.x,
              inGame: () => II.inGame(),
              renderLosses: () => eI + PT.F.inPage(),
              startedHiddenAtMs: document.hidden ? performance.now() : -1,
              longFrames: LH,
              hideCauses: AI,
              send: II => {
                let {
                  values: LI,
                  context: eI
                } = II;
                (0, vT.logClientMeasurement)("tab_show_frames", LI, eI)
              }
            });
          return LI && AI.listen(), XI
        }(II), this.worldgen = new YT(II.readWorldgenCounts), (0, eH.d)(II.backend, II.canvas, II.adapterVendor), this.tracker.start((() => !II.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), LI = "wasm", AI = () => {
          const {
            n: LI,
            sampleCount: eI
          } = (0, AH.i)();
          return `${II.backend}, quality steps aim at up to ${XH.e.target.maxFps} fps, pixel n ${LI}, msaa ${eI}`
        }, XI = LI => {
          LI.setLoadCounts(II.readLoadCounts), this.frameDebug = LI
        }, (0, JX.q)("frame") && eI.e(44).then((() => eI(65406))).then((II => {
          let {
            startFrameDebug: eI
          } = II;
          XI(eI(LI, AI()))
        }), (II => {
          console.error("[debug:frame] the frame topic didn't load", II)
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(II) {
        var LI;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(II), this.tracker.onAnimationFrame(II), null === (LI = this.frameDebug) || void 0 === LI || LI.animationFrame()
      }
      sendsWent(II, LI, eI) {
        this.ping.onFrame(II.headerWord(AK.R.PingSent), LI), this.sendsStartMs = LI, this.sendsEndMs = eI
      }
      frameRan(II, LI, eI, AI) {
        var XI;
        this.ping.onFrame(II.headerWord(AK.R.PingSent), eI);
        const aI = this.tracker;
        this.pacing.onFrame(II, aI.isSampling(), AI);
        const KI = II.headerWord(AK.R.TickUs) / 1e3 + (0, HK.N)();
        var SI;
        (aI.eC(KI), this.showFrames.frameRan(II, AI), null === (XI = this.frameDebug) || void 0 === XI || XI.wasmFrame(II, LI, eI, AI, aI.isSampling(), KI), null !== this.game) && (null === (SI = this.frameDebug) || void 0 === SI || SI.inGame());
        const fI = this.sendsStartMs >= LI ? this.sendsEndMs - this.sendsStartMs : 0,
          GI = Math.max(0, eI - LI - KI - fI);
        if ("drawn" !== AI) return void("paced" === AI ? (this.pacedCpuMs += GI, this.mainStall.paced()) : "skipped" === AI && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(LI), aI.onFrameStart(LI);
        this.gpu.onFrame(II.headerWord(AK.R.GpuSampled), II.headerWord(AK.R.GpuTimed), II.headerWord(AK.R.GpuFrameUs), aI.isSampling()) && aI.onGpuSampleStarted(), aI.onFrameCpu(GI + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(LI)
      }
      framePaced() {
        var II;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (II = this.frameDebug) || void 0 === II || II.wasmPeekPaced(this.tracker.isSampling())
      }
      joinedGameChanging() {
        this.shell.canSend() && this.sending.drain(), this.armFirstFlushPoll()
      }
      stop() {
        clearInterval(this.flushTimer), this.stopFirstFlushPoll(), this.sending.drain(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.mainStall.stop(), this.showFrames.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const II = this.shell.joinedGame();
        if (II !== this.game) {
          const eI = null === this.game;
          var LI;
          if (this.game = II, null !== II) null === (LI = this.frameDebug) || void 0 === LI || LI.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, eI ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== II
      }
      armFirstFlushPoll() {
        this.firstFlushPoll ??= setInterval(this.pollFirstFlush, 250)
      }
      stopFirstFlushPoll() {
        null !== this.firstFlushPoll && (clearInterval(this.firstFlushPoll), this.firstFlushPoll = null)
      }
      countFpsFrame(II) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = II
        }
        this.fpsFrames++;
        const LI = II - this.fpsSpanStartMs;
        if (!(LI < OT.b)) {
          if (!document.hidden) {
            const eI = 1e3 * this.fpsFrames / LI;
            this.firstSpanFps ??= eI, this.initialFps = this.firstSpanFps, this.fpsOverTime = eI, (0, MT.g)(eI, II)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = II
        }
      }
      flush() {
        this.sending.drain();
        const II = this.followGame(),
          {
            cpuFrameMs: LI,
            refreshHz: eI,
            cpuBottleneck: AI,
            frameIntervalCv: XI,
            ...aI
          } = this.tracker.snapshotAndReset(),
          KI = this.shell.inGame(),
          SI = KI && this.inGameAtLastFlush,
          fI = SI ? aI : function(II) {
            let {
              frameLimiter: LI
            } = II;
            return {
              ...UT,
              frameLimiter: null === LI ? null : "unknown"
            }
          }(aI),
          GI = this.pacing.snapshotAndReset(SI),
          uI = (0, qT.j)();
        this.inGameAtLastFlush = KI;
        const yI = this.shell.canSend(),
          TI = this.worldgen.snapshot(performance.now(), this.ranSinceFlush && yI);
        this.ranSinceFlush = !document.hidden && yI, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const HI = this.shell.shaderPackSpotFrames(),
          vI = this.spotFramesAtLastFlush,
          cI = null !== HI && null !== vI && HI !== vI && HI > 0;
        if (this.spotFramesAtLastFlush = HI, !II || !yI) return;
        const JI = performance.now(),
          BI = (0, DT.r)((0, DT.n)(JI), this.unsentPage),
          pI = new dH({
            shell: this.shell,
            frame: {
              cpuFrameMs: LI,
              refreshHz: eI,
              cpuBottleneck: AI,
              frameIntervalCv: XI,
              ...fI
            },
            pacing: GI,
            fps: this.fpsOverTime,
            initialFps: this.initialFps,
            lightFailures: this.pendingLightFailures,
            colyseusPing: this.ping.take(),
            page: BI,
            spotDrawn: cI,
            worn: uI,
            worldgen: TI
          }),
          zI = this.game;
        let dI = null,
          CI = !1;
        this.sending.start([() => pI.step(40), () => (dI = function(II) {
          const LI = (0, me.e)((0, Aa.j)(II)),
            eI = new Uint8Array(hI.ke.BYTES + LI.length);
          return new DataView(eI.buffer).setUint16(0, Aa.e.AnalyticsUpdate, !0), eI.set(LI, hI.ke.BYTES), eI
        }(pI.data), !0), () => (CI = null !== dI && this.send(zI, BI, dI), !0), () => (CI && (0, DT.m)(pI.data, "wasm", JI), !0)]), document.hidden && this.sending.drain()
      }
      send(II, LI, eI) {
        return this.shell.joinedGame() === II && this.shell.canSend() ? function(II, LI, eI) {
          return (0, La.b)(), II(hI.o.Send, LI, eI)
        }(this.shell.writeCmd, JI.id, eI) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, KT.g), !0) : (this.unsentPage = LI, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"), !1) : (this.unsentPage = LI, !1)
      }
    }
    var sH = eI(61),
      WH = eI(1784),
      FH = eI(1800),
      lH = eI(1204),
      nH = eI(813),
      DH = eI(42359),
      OH = eI(7548);
    const MH = new Set(["forward", "backward", "left", "right"].flatMap((II => sH.j[II]))),
      NH = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class ZH {
      constructor(II) {
        this.deps = II, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(II, LI, eI) {
        const AI = jH(II, LI);
        !this.reported && null !== AI && this.deps.inTouchLayout() && (this.held.add(AI), this.keys.add(`${II||"none"}/${LI}`), this.since ??= eI)
      }
      keyUp(II, LI) {
        const eI = jH(II, LI);
        null !== eI && this.held.delete(eI), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(II) {
        if (this.reported || null === this.since) return;
        const LI = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === LI) return void this.releaseAll();
        if (II - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, LI)), this.padInHold ||= this.deps.padActive(), II - this.since < 1500) return;
        const eI = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, eI || this.stillHolds++, (eI || this.stillHolds >= 3) && (this.reported = !0, this.deps.report({
          moved: eI,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (eI ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function jH(II, LI) {
      if ("" !== II) return MH.has(II) ? II : null;
      const eI = LI.toLowerCase();
      return NH.has(eI) ? eI : null
    }

    function QH() {
      const II = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((II => II ? [II.id.slice(0, 60)] : []));
      return II.length > 0 ? II.join(" | ") : "none"
    }

    function iH(II) {
      const LI = II.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, vT.logClientLineFromEveryPage)(LI, {
        ...(0, lH.e)(),
        client: "wasm",
        keys: II.keys.slice(0, 120),
        holds: String(II.holds),
        max_speed: II.maxSpeed.toFixed(2),
        active_device: VA.e.get("activeInputDevice"),
        pads: QH().slice(0, 160),
        pad_holds: String(II.padHolds),
        focused: String(document.hasFocus()),
        site: nH.siteUsed,
        mobile: String((0, Bf.isMobile)()),
        au: (0, TH.d)(),
        android: String((0, FH.e)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, FH.j)(navigator.userAgent))
      })
    }

    function VH(II) {
      const LI = new ZH({
        speed: () => function(II) {
          if (null === II || void 0 === II || !II.isCoreRunning || !II.localPlayerAlive()) return null;
          const LI = II.api.apiView;
          return Math.hypot(hI.u.localVel(LI, 0, 0), hI.u.localVel(LI, 0, 2))
        }(II()),
        inTouchLayout: () => VA.e.get("isTouchScreen") && "inGame" === VA.e.get("gameState") && !(0, gT.x)(),
        joystickPushed: DH.c,
        padActive: WH.j,
        report: iH
      });
      let eI = 0;
      const AI = () => {
          window.clearInterval(eI), eI = 0
        },
        XI = II => {
          II.repeat || (0, OH.i)(II.target) || (LI.keyDown(II.code, II.key, performance.now()), LI.timing && 0 === eI && (eI = window.setInterval((() => {
            LI.sample(performance.now()), LI.done ? SI() : LI.timing || AI()
          }), 100)))
        },
        aI = II => {
          LI.keyUp(II.code, II.key)
        },
        KI = () => {
          LI.releaseAll()
        };
      window.addEventListener("keydown", XI, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", aI, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", KI);
      const SI = () => {
        AI(), window.removeEventListener("keydown", XI, {
          capture: !0
        }), window.removeEventListener("keyup", aI, {
          capture: !0
        }), window.removeEventListener("blur", KI)
      };
      return SI
    }
    var EH = eI(9567);
    const xH = (0, LA.k)("Noticeboard"),
      YH = (0, LA.k)("Standing Noticeboard|meta|rot4|lrud");

    function rH(II) {
      return xH <= II && II <= YH
    }
    const RH = new Uint8Array(YH - xH + 1);
    for (let wv = xH; wv <= YH; wv++) RH[wv - xH] = (0, EH.r)(LA.j[wv].meta.metaStr);
    const qH = 64,
      tH = qH * qH,
      [gH, PH, bH, kH] = [0, 1, 2, 3];

    function oH(II) {
      var LI, eI;
      return "string" === typeof(null === II || void 0 === II || null === (LI = II.persisted) || void 0 === LI || null === (eI = LI.shared) || void 0 === eI ? void 0 : eI.text)
    }

    function Iv(II, LI) {
      let [eI, , AI] = LI;
      const [XI, , aI] = EH.u[II][PH];
      return eI * XI + AI * aI
    }

    function Lv(II, LI, eI) {
      return eI[1] - LI[1] || Iv(II, LI) - Iv(II, eI)
    }

    function ev(II, LI, eI, AI, XI) {
      var aI;
      let KI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : II(LI[0], LI[1], LI[2]);
      if (!(RH[KI - xH] & 1 << eI)) return null;
      const [SI, fI, GI] = EH.u[XI][eI], uI = [LI[0] + SI, LI[1] + fI, LI[2] + GI], yI = II(uI[0], uI[1], uI[2]), TI = null === (aI = LA.j[yI]) || void 0 === aI ? void 0 : aI.meta;
      return (null === TI || void 0 === TI ? void 0 : TI.rootId) === AI && TI.rot === XI && RH[yI - xH] & 1 << (1 ^ eI) ? uI : null
    }

    function Av(II, LI, eI, AI) {
      const XI = II(LI, eI, AI);
      if (!rH(XI)) return null;
      const {
        rootId: aI,
        rot: KI
      } = LA.j[XI].meta, SI = (LI, eI) => {
        let AI = LI,
          XI = 1;
        for (let SI = ev(II, AI, eI, aI, KI); SI && XI < qH; SI = ev(II, AI, eI, aI, KI)) AI = SI, XI++;
        return {
          end: AI,
          cells: XI
        }
      }, fI = SI(SI([LI, eI, AI], gH).end, bH).end, GI = SI(fI, PH).cells, [uI, , yI] = EH.u[KI][PH];
      let TI = 1;
      II: for (; TI < qH; TI++)
        for (let LI = 0; LI < GI; LI++)
          if (!ev(II, [fI[0] + uI * LI, fI[1] - TI + 1, fI[2] + yI * LI], kH, aI, KI)) break II;
      return {
        anchor: fI,
        rootId: aI,
        rot: KI,
        width: GI,
        height: TI
      }
    }

    function Xv(II, LI) {
      for (const eI of function(II) {
          let {
            anchor: LI,
            rot: eI,
            width: AI,
            height: XI
          } = II;
          const [aI, , KI] = EH.u[eI][PH], SI = [];
          for (let fI = 0; fI < XI; fI++)
            for (let II = 0; II < AI; II++) SI.push([LI[0] + aI * II, LI[1] - fI, LI[2] + KI * II]);
          return SI
        }(II))
        if (oH(LI(eI[0], eI[1], eI[2]))) return eI;
      return null
    }

    function av(II, LI, eI, AI, XI) {
      const aI = II(eI, AI, XI);
      if (!rH(aI)) return null;
      const {
        rootId: KI,
        rot: SI
      } = LA.j[aI].meta, fI = [
        [eI, AI, XI]
      ], GI = new Set([fI[0].join()]);
      let uI = fI[0],
        yI = null;
      for (let TI = 0; TI < fI.length; TI++) {
        const eI = fI[TI];
        if (Lv(SI, eI, uI) < 0 && (uI = eI), oH(LI(eI[0], eI[1], eI[2]))) {
          const LI = Av(II, eI[0], eI[1], eI[2]);
          (!yI || Lv(SI, LI.anchor, yI.anchor) < 0) && (yI = LI)
        }
        for (let LI = 0; LI < 4 && fI.length < tH; LI++) {
          const AI = ev(II, eI, LI, KI, SI);
          AI && !GI.has(AI.join()) && (GI.add(AI.join()), fI.push(AI))
        }
      }
      return yI ??= Av(II, uI[0], uI[1], uI[2]), {
        cells: fI,
        topLeft: uI,
        rect: yI,
        textCell: Xv(yI, LI)
      }
    }

    function Kv(II, LI, eI) {
      const AI = new Map;
      return function(II, LI, eI) {
        var AI, XI, aI, KI, SI, fI, GI;
        const uI = av(II, LI, eI[0], eI[1], eI[2]),
          yI = uI ? null !== (AI = uI.textCell) && void 0 !== AI ? AI : uI.rect.anchor : eI,
          TI = LI(yI[0], yI[1], yI[2]);
        return {
          pos: [eI[0], eI[1], eI[2]],
          noticeboardSpan: uI && {
            width: uI.rect.width,
            height: uI.rect.height
          },
          text: null !== (XI = null === TI || void 0 === TI || null === (aI = TI.persisted) || void 0 === aI || null === (KI = aI.shared) || void 0 === KI ? void 0 : KI.text) && void 0 !== XI ? XI : "",
          textSize: null !== (SI = null === TI || void 0 === TI || null === (fI = TI.persisted) || void 0 === fI || null === (GI = fI.shared) || void 0 === GI ? void 0 : GI.textSize) && void 0 !== SI ? SI : null
        }
      }(((II, eI, AI) => LI.uS(II, eI, AI)), ((LI, eI, XI) => {
        const aI = `${LI},${eI},${XI}`;
        return AI.has(aI) || AI.set(aI, (0, RX.b)(II, LI, eI, XI)), AI.get(aI)
      }), eI)
    }

    function Sv(II) {
      if (II === wS.e) return 0;
      const LI = (0, WS.d)(II);
      if (void 0 !== LI && LI <= TK.MAX_BLOCK_ID) return LI;
      const eI = (0, WS.d)(II.split("|")[0]);
      if (void 0 !== eI && eI <= TK.MAX_BLOCK_ID && (0, TK.rootMetaDescOf)(eI) === II) return eI;
      throw new Error(`Invalid block name. You sent ${II}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
    var fv = eI(44082);

    function Gv(II) {
      const LI = null !== II && 0 !== (hI.u.playerFlags(II.api.apiView, 0) & hI.Td.CursorAim);
      LI !== (0, fv.o)() && (0, fv.H)(LI, null !== II)
    }

    function uv(II) {
      return (0, lK.b)(nK.y, II)
    }
    var yv = eI(44307);
    const Tv = new class {
      constructor(II) {
        this.importGame = II, this.loads = new Map, this.loaded = new Map
      }
      load(II) {
        const LI = (0, KI.Ib)(II);
        if (!SI.has(LI)) return Promise.resolve(void 0);
        let eI = this.loads.get(LI);
        return eI || (eI = this.importGame(LI).then((II => {
          const eI = II.default;
          if ("function" !== typeof eI) throw new Error(`${LI}'s client code has no default-exported factory`);
          return this.loaded.set(LI, eI), eI
        })).catch((II => {
          throw this.loads.delete(LI), II
        })), this.loads.set(LI, eI)), eI
      }
      loadedFactory(II) {
        const LI = (0, KI.Ib)(II);
        if (!SI.has(LI)) return;
        const eI = this.loaded.get(LI);
        if (!eI) throw new Error(`${LI}'s client code started before it loaded`);
        return eI
      }
    }((II => eI(54271)(`./${II}/${II}Client`)));
    let Hv = null,
      vv = null;
    async function cv(II) {
      Hv ??= Promise.all([eI.e(127), eI.e(36)]).then((() => eI(65335))).then((II => {
        vv = II.createDefaultClientPlugins
      }), (II => {
        throw Hv = null, II
      })), await Promise.all([Tv.load(II), Hv])
    }

    function Jv(II) {
      II.load(new xX(yS, new vS, void 0, SS.k))
    }
    let Bv = !1;
    const hv = new WeakMap;

    function pv(II) {
      try {
        II()
      } catch (LI) {
        console.error("[bloxd-wasm-client] a session-end step failed", LI)
      }
    }

    function zv(II, LI) {
      ! function() {
        var II, LI;
        oA.Howler.volume();
        const eI = oA.Howler;
        null === (II = eI._autoResume) || void 0 === II || II.call(eI), null === (LI = eI._autoSuspend) || void 0 === LI || LI.call(eI)
      }();
      const eI = new mI(LI.core, LI.memory, LI.audio);
      let KI;
      try {
        KI = new ZS(eI, LI.options)
      } catch (HI) {
        return II.crash(QS.H, HI), null
      }(0, uI.e)(jS(eI, KI));
      const SI = new hy({
        running: II,
        api: eI,
        core: LI.core,
        memory: LI.memory,
        staleOr: LI.staleOr,
        reportFault: LI.reportReplayFault,
        options: LI.options,
        sessionInfo: LI.sessionInfo,
        replayShaderPack: LI.replayShaderPack
      });
      (0, HK.H)();
      const TI = new bK({
        api: eI,
        tables: KI,
        sessionInfo: LI.sessionInfo,
        gameFactory: II => Tv.loadedFactory(II),
        defaultPlugins: (II, LI, eI, AI) => {
          if (null === vv) throw new Error("The default plugins started before they loaded");
          return vv(II, LI, eI, AI)
        },
        serverOptions: LI.options,
        onNetEvent: II => {
          SI.netEvent(II), LI.onNetEvent(II)
        },
        playSound: (II, eI, AI, XI, aI, KI, SI) => LI.audio.playGame(II, eI, AI, XI, aI, KI, SI),
        preloadSounds: II => {
          LI.audio.preload(MX(II))
        },
        onSessionEnd: () => {
          pv(aI.j), pv(dS), pv((() => {
            XI.h.closeDialog()
          })), pv((() => {
            LI.audio.endSession()
          }))
        },
        beforeWrite: LI.beforeWrite,
        beforeOp: LI.beforeOp,
        cameraScreen: zS,
        showCameraFacing: CS,
        reportCameraFault: LI.reportCameraFault,
        onEventOverflow: LI.onEventOverflow,
        screenBandY: GI.h,
        replayEntities: SI.entityHooks,
        hasPackModel: LI.hasPackModel,
        connectionSuspended: LI.connectionSuspended,
        batchUpdates: II => {
          (0, AI.unstable_batchedUpdates)(II)
        }
      });
      return TI.attach(II), hv.set(TI, SI), LS(TI.items, LI.audio), LI.audio.preload(MX(KS)),
        function(II) {
          II.setClientFreeCameraGrant("isDev", !1);
          const LI = LI => {
            II.setClientFreeCameraGrant("hasDeveloperRank", LI.playerHasRank("developer"))
          };
          Cv.set(II, (0, fI.j)("userContextUpdated", LI))
        }(TI), Bv || (Bv = !0, (0, fI.j)("appManagerUpdated|menuStack", (II => {
          0 === II.length && (0, yI.s)().includes(yI.e) && (0, yI.v)(yI.e)
        }))), TI
    }

    function dv(II) {
      try {
        II.closeGame()
      } finally {
        var LI, eI;
        null === (LI = hv.get(II)) || void 0 === LI || LI.stop(), hv.delete(II), null === (eI = Cv.get(II)) || void 0 === eI || eI(), Cv.delete(II)
      }
    }
    const Cv = new WeakMap
  },
  54245: (II, LI, eI) => {
    eI.d(LI, {
      c: () => TI,
      g: () => SI
    });
    var AI = eI(9563),
      XI = eI(9539),
      aI = eI(441),
      KI = eI(6051);
    const SI = {
      "Maple Door": {
        positions: [{
          block: "Maple Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot1|open": {
        positions: [{
          block: "Maple Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot2|closed": {
        positions: [{
          block: "Maple Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot2|open": {
        positions: [{
          block: "Maple Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot3|closed": {
        positions: [{
          block: "Maple Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot3|open": {
        positions: [{
          block: "Maple Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot4|closed": {
        positions: [{
          block: "Maple Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot4|open": {
        positions: [{
          block: "Maple Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door": {
        positions: [{
          block: "Pine Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot1|open": {
        positions: [{
          block: "Pine Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot2|closed": {
        positions: [{
          block: "Pine Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot2|open": {
        positions: [{
          block: "Pine Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot3|closed": {
        positions: [{
          block: "Pine Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot3|open": {
        positions: [{
          block: "Pine Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot4|closed": {
        positions: [{
          block: "Pine Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot4|open": {
        positions: [{
          block: "Pine Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door": {
        positions: [{
          block: "Plum Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot1|open": {
        positions: [{
          block: "Plum Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot2|closed": {
        positions: [{
          block: "Plum Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot2|open": {
        positions: [{
          block: "Plum Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot3|closed": {
        positions: [{
          block: "Plum Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot3|open": {
        positions: [{
          block: "Plum Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot4|closed": {
        positions: [{
          block: "Plum Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot4|open": {
        positions: [{
          block: "Plum Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door": {
        positions: [{
          block: "Cedar Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot1|open": {
        positions: [{
          block: "Cedar Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot2|closed": {
        positions: [{
          block: "Cedar Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot2|open": {
        positions: [{
          block: "Cedar Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot3|closed": {
        positions: [{
          block: "Cedar Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot3|open": {
        positions: [{
          block: "Cedar Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot4|closed": {
        positions: [{
          block: "Cedar Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot4|open": {
        positions: [{
          block: "Cedar Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door": {
        positions: [{
          block: "Aspen Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot1|open": {
        positions: [{
          block: "Aspen Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot2|closed": {
        positions: [{
          block: "Aspen Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot2|open": {
        positions: [{
          block: "Aspen Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot3|closed": {
        positions: [{
          block: "Aspen Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot3|open": {
        positions: [{
          block: "Aspen Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot4|closed": {
        positions: [{
          block: "Aspen Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot4|open": {
        positions: [{
          block: "Aspen Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door": {
        positions: [{
          block: "Jungle Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot1|open": {
        positions: [{
          block: "Jungle Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot2|closed": {
        positions: [{
          block: "Jungle Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot2|open": {
        positions: [{
          block: "Jungle Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot3|closed": {
        positions: [{
          block: "Jungle Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot3|open": {
        positions: [{
          block: "Jungle Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot4|closed": {
        positions: [{
          block: "Jungle Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot4|open": {
        positions: [{
          block: "Jungle Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door": {
        positions: [{
          block: "Palm Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot1|open": {
        positions: [{
          block: "Palm Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot2|closed": {
        positions: [{
          block: "Palm Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot2|open": {
        positions: [{
          block: "Palm Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot3|closed": {
        positions: [{
          block: "Palm Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot3|open": {
        positions: [{
          block: "Palm Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot4|closed": {
        positions: [{
          block: "Palm Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot4|open": {
        positions: [{
          block: "Palm Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door": {
        positions: [{
          block: "Pear Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot1|open": {
        positions: [{
          block: "Pear Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot2|closed": {
        positions: [{
          block: "Pear Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot2|open": {
        positions: [{
          block: "Pear Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot3|closed": {
        positions: [{
          block: "Pear Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot3|open": {
        positions: [{
          block: "Pear Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot4|closed": {
        positions: [{
          block: "Pear Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot4|open": {
        positions: [{
          block: "Pear Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door": {
        positions: [{
          block: "Cherry Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot1|open": {
        positions: [{
          block: "Cherry Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot2|closed": {
        positions: [{
          block: "Cherry Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot2|open": {
        positions: [{
          block: "Cherry Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot3|closed": {
        positions: [{
          block: "Cherry Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot3|open": {
        positions: [{
          block: "Cherry Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot4|closed": {
        positions: [{
          block: "Cherry Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot4|open": {
        positions: [{
          block: "Cherry Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door": {
        positions: [{
          block: "Spectral Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot1|open": {
        positions: [{
          block: "Spectral Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot2|closed": {
        positions: [{
          block: "Spectral Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot2|open": {
        positions: [{
          block: "Spectral Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot3|closed": {
        positions: [{
          block: "Spectral Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot3|open": {
        positions: [{
          block: "Spectral Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot4|closed": {
        positions: [{
          block: "Spectral Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot4|open": {
        positions: [{
          block: "Spectral Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door": {
        positions: [{
          block: "Mango Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot1|open": {
        positions: [{
          block: "Mango Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot2|closed": {
        positions: [{
          block: "Mango Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot2|open": {
        positions: [{
          block: "Mango Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot3|closed": {
        positions: [{
          block: "Mango Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot3|open": {
        positions: [{
          block: "Mango Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot4|closed": {
        positions: [{
          block: "Mango Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot4|open": {
        positions: [{
          block: "Mango Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "White Bed": {
        positions: [{
          block: "White Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "White Bed|meta|rot2": {
        positions: [{
          block: "White Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "White Bed|meta|rot3": {
        positions: [{
          block: "White Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "White Bed|meta|rot4": {
        positions: [{
          block: "White Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Orange Bed": {
        positions: [{
          block: "Orange Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Orange Bed|meta|rot2": {
        positions: [{
          block: "Orange Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Orange Bed|meta|rot3": {
        positions: [{
          block: "Orange Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Orange Bed|meta|rot4": {
        positions: [{
          block: "Orange Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Magenta Bed": {
        positions: [{
          block: "Magenta Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Magenta Bed|meta|rot2": {
        positions: [{
          block: "Magenta Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Magenta Bed|meta|rot3": {
        positions: [{
          block: "Magenta Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Magenta Bed|meta|rot4": {
        positions: [{
          block: "Magenta Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Light Blue Bed": {
        positions: [{
          block: "Light Blue Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Light Blue Bed|meta|rot2": {
        positions: [{
          block: "Light Blue Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Light Blue Bed|meta|rot3": {
        positions: [{
          block: "Light Blue Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Light Blue Bed|meta|rot4": {
        positions: [{
          block: "Light Blue Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Yellow Bed": {
        positions: [{
          block: "Yellow Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Yellow Bed|meta|rot2": {
        positions: [{
          block: "Yellow Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Yellow Bed|meta|rot3": {
        positions: [{
          block: "Yellow Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Yellow Bed|meta|rot4": {
        positions: [{
          block: "Yellow Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Lime Bed": {
        positions: [{
          block: "Lime Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Lime Bed|meta|rot2": {
        positions: [{
          block: "Lime Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Lime Bed|meta|rot3": {
        positions: [{
          block: "Lime Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Lime Bed|meta|rot4": {
        positions: [{
          block: "Lime Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Pink Bed": {
        positions: [{
          block: "Pink Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Pink Bed|meta|rot2": {
        positions: [{
          block: "Pink Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Pink Bed|meta|rot3": {
        positions: [{
          block: "Pink Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Pink Bed|meta|rot4": {
        positions: [{
          block: "Pink Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Gray Bed": {
        positions: [{
          block: "Gray Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Gray Bed|meta|rot2": {
        positions: [{
          block: "Gray Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Gray Bed|meta|rot3": {
        positions: [{
          block: "Gray Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Gray Bed|meta|rot4": {
        positions: [{
          block: "Gray Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Light Gray Bed": {
        positions: [{
          block: "Light Gray Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Light Gray Bed|meta|rot2": {
        positions: [{
          block: "Light Gray Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Light Gray Bed|meta|rot3": {
        positions: [{
          block: "Light Gray Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Light Gray Bed|meta|rot4": {
        positions: [{
          block: "Light Gray Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Cyan Bed": {
        positions: [{
          block: "Cyan Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Cyan Bed|meta|rot2": {
        positions: [{
          block: "Cyan Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Cyan Bed|meta|rot3": {
        positions: [{
          block: "Cyan Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Cyan Bed|meta|rot4": {
        positions: [{
          block: "Cyan Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Purple Bed": {
        positions: [{
          block: "Purple Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Purple Bed|meta|rot2": {
        positions: [{
          block: "Purple Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Purple Bed|meta|rot3": {
        positions: [{
          block: "Purple Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Purple Bed|meta|rot4": {
        positions: [{
          block: "Purple Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Blue Bed": {
        positions: [{
          block: "Blue Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Blue Bed|meta|rot2": {
        positions: [{
          block: "Blue Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Blue Bed|meta|rot3": {
        positions: [{
          block: "Blue Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Blue Bed|meta|rot4": {
        positions: [{
          block: "Blue Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Brown Bed": {
        positions: [{
          block: "Brown Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Brown Bed|meta|rot2": {
        positions: [{
          block: "Brown Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Brown Bed|meta|rot3": {
        positions: [{
          block: "Brown Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Brown Bed|meta|rot4": {
        positions: [{
          block: "Brown Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Green Bed": {
        positions: [{
          block: "Green Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Green Bed|meta|rot2": {
        positions: [{
          block: "Green Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Green Bed|meta|rot3": {
        positions: [{
          block: "Green Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Green Bed|meta|rot4": {
        positions: [{
          block: "Green Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Red Bed": {
        positions: [{
          block: "Red Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Red Bed|meta|rot2": {
        positions: [{
          block: "Red Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Red Bed|meta|rot3": {
        positions: [{
          block: "Red Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Red Bed|meta|rot4": {
        positions: [{
          block: "Red Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Black Bed": {
        positions: [{
          block: "Black Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Black Bed|meta|rot2": {
        positions: [{
          block: "Black Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Black Bed|meta|rot3": {
        positions: [{
          block: "Black Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Black Bed|meta|rot4": {
        positions: [{
          block: "Black Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Tall Grass": {
        positions: [{
          block: "Tall Grass",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "Tall Grass|Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Tall Grass": {
        positions: [{
          block: "Jungle Tall Grass",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "Jungle Tall Grass|Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "White Strongbed": {
        positions: [{
          block: "White Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "White Strongbed|meta|rot2": {
        positions: [{
          block: "White Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "White Strongbed|meta|rot3": {
        positions: [{
          block: "White Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "White Strongbed|meta|rot4": {
        positions: [{
          block: "White Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Orange Strongbed": {
        positions: [{
          block: "Orange Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Orange Strongbed|meta|rot2": {
        positions: [{
          block: "Orange Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Orange Strongbed|meta|rot3": {
        positions: [{
          block: "Orange Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Orange Strongbed|meta|rot4": {
        positions: [{
          block: "Orange Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Magenta Strongbed": {
        positions: [{
          block: "Magenta Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Magenta Strongbed|meta|rot2": {
        positions: [{
          block: "Magenta Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Magenta Strongbed|meta|rot3": {
        positions: [{
          block: "Magenta Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Magenta Strongbed|meta|rot4": {
        positions: [{
          block: "Magenta Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Light Blue Strongbed": {
        positions: [{
          block: "Light Blue Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Light Blue Strongbed|meta|rot2": {
        positions: [{
          block: "Light Blue Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Light Blue Strongbed|meta|rot3": {
        positions: [{
          block: "Light Blue Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Light Blue Strongbed|meta|rot4": {
        positions: [{
          block: "Light Blue Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Yellow Strongbed": {
        positions: [{
          block: "Yellow Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Yellow Strongbed|meta|rot2": {
        positions: [{
          block: "Yellow Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Yellow Strongbed|meta|rot3": {
        positions: [{
          block: "Yellow Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Yellow Strongbed|meta|rot4": {
        positions: [{
          block: "Yellow Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Lime Strongbed": {
        positions: [{
          block: "Lime Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Lime Strongbed|meta|rot2": {
        positions: [{
          block: "Lime Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Lime Strongbed|meta|rot3": {
        positions: [{
          block: "Lime Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Lime Strongbed|meta|rot4": {
        positions: [{
          block: "Lime Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Pink Strongbed": {
        positions: [{
          block: "Pink Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Pink Strongbed|meta|rot2": {
        positions: [{
          block: "Pink Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Pink Strongbed|meta|rot3": {
        positions: [{
          block: "Pink Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Pink Strongbed|meta|rot4": {
        positions: [{
          block: "Pink Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Gray Strongbed": {
        positions: [{
          block: "Gray Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Gray Strongbed|meta|rot2": {
        positions: [{
          block: "Gray Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Gray Strongbed|meta|rot3": {
        positions: [{
          block: "Gray Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Gray Strongbed|meta|rot4": {
        positions: [{
          block: "Gray Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Light Gray Strongbed": {
        positions: [{
          block: "Light Gray Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Light Gray Strongbed|meta|rot2": {
        positions: [{
          block: "Light Gray Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Light Gray Strongbed|meta|rot3": {
        positions: [{
          block: "Light Gray Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Light Gray Strongbed|meta|rot4": {
        positions: [{
          block: "Light Gray Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Cyan Strongbed": {
        positions: [{
          block: "Cyan Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Cyan Strongbed|meta|rot2": {
        positions: [{
          block: "Cyan Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Cyan Strongbed|meta|rot3": {
        positions: [{
          block: "Cyan Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Cyan Strongbed|meta|rot4": {
        positions: [{
          block: "Cyan Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Purple Strongbed": {
        positions: [{
          block: "Purple Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Purple Strongbed|meta|rot2": {
        positions: [{
          block: "Purple Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Purple Strongbed|meta|rot3": {
        positions: [{
          block: "Purple Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Purple Strongbed|meta|rot4": {
        positions: [{
          block: "Purple Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Blue Strongbed": {
        positions: [{
          block: "Blue Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Blue Strongbed|meta|rot2": {
        positions: [{
          block: "Blue Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Blue Strongbed|meta|rot3": {
        positions: [{
          block: "Blue Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Blue Strongbed|meta|rot4": {
        positions: [{
          block: "Blue Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Brown Strongbed": {
        positions: [{
          block: "Brown Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Brown Strongbed|meta|rot2": {
        positions: [{
          block: "Brown Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Brown Strongbed|meta|rot3": {
        positions: [{
          block: "Brown Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Brown Strongbed|meta|rot4": {
        positions: [{
          block: "Brown Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Green Strongbed": {
        positions: [{
          block: "Green Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Green Strongbed|meta|rot2": {
        positions: [{
          block: "Green Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Green Strongbed|meta|rot3": {
        positions: [{
          block: "Green Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Green Strongbed|meta|rot4": {
        positions: [{
          block: "Green Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Red Strongbed": {
        positions: [{
          block: "Red Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Red Strongbed|meta|rot2": {
        positions: [{
          block: "Red Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Red Strongbed|meta|rot3": {
        positions: [{
          block: "Red Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Red Strongbed|meta|rot4": {
        positions: [{
          block: "Red Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Black Strongbed": {
        positions: [{
          block: "Black Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Black Strongbed|meta|rot2": {
        positions: [{
          block: "Black Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Black Strongbed|meta|rot3": {
        positions: [{
          block: "Black Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Black Strongbed|meta|rot4": {
        positions: [{
          block: "Black Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Leaf Bed": {
        positions: [{
          block: "Leaf Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Leaf Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Leaf Bed|meta|rot2": {
        positions: [{
          block: "Leaf Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Leaf Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Leaf Bed|meta|rot3": {
        positions: [{
          block: "Leaf Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Leaf Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Leaf Bed|meta|rot4": {
        positions: [{
          block: "Leaf Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Leaf Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Vending Machine": {
        positions: [{
          block: "Vending Machine",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Vending Machine Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Vending Machine|meta|rot2": {
        positions: [{
          block: "Vending Machine|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Vending Machine Top|meta|rot2",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Vending Machine|meta|rot3": {
        positions: [{
          block: "Vending Machine|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Vending Machine Top|meta|rot3",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Vending Machine|meta|rot4": {
        positions: [{
          block: "Vending Machine|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Vending Machine Top|meta|rot4",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      ...fI("White"),
      ...fI("Orange"),
      ...fI("Magenta"),
      ...fI("Light Blue"),
      ...fI("Yellow"),
      ...fI("Lime"),
      ...fI("Pink"),
      ...fI("Gray"),
      ...fI("Light Gray"),
      ...fI("Cyan"),
      ...fI("Purple"),
      ...fI("Blue"),
      ...fI("Brown"),
      ...fI("Green"),
      ...fI("Red"),
      ...fI("Black"),
      ...fI("Draugr"),
      ...fI("Skull"),
      ...fI("Rainbow"),
      ...GI("Sheep"),
      ...GI("Cow"),
      ...GI("Pig"),
      ...GI("Horse"),
      ...GI("Camel"),
      ...GI("Wolf"),
      ...GI("Deer"),
      ...GI("Wildcat"),
      ...uI("Radar"),
      ...uI("Inactive Radar"),
      ...uI("Active Radar"),
      ...yI("Magenta"),
      ...yI("Light Gray"),
      ...yI("Red"),
      ...yI("White"),
      ...yI("Orange"),
      ...yI("Light Blue"),
      ...yI("Yellow"),
      ...yI("Lime"),
      ...yI("Pink"),
      ...yI("Gray"),
      ...yI("Cyan"),
      ...yI("Purple"),
      ...yI("Blue"),
      ...yI("Brown"),
      ...yI("Green"),
      ...yI("Black"),
      "Auto Miner": {
        positions: [{
          block: "Auto Miner",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Auto Miner Body",
          x: 0,
          y: 1,
          z: -1
        }, {
          block: "_Auto Miner Drill Front",
          x: 0,
          y: 1,
          z: -2
        }, {
          block: "_Auto Miner Drill Back",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Foot Front",
          x: 0,
          y: 0,
          z: -2
        }]
      },
      "Auto Miner|meta|rot2": {
        positions: [{
          block: "Auto Miner|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Auto Miner Body|meta|rot2",
          x: -1,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Drill Front|meta|rot2",
          x: -2,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Drill Back|meta|rot2",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Foot Front|meta|rot2",
          x: -2,
          y: 0,
          z: 0
        }]
      },
      "Auto Miner|meta|rot3": {
        positions: [{
          block: "Auto Miner|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Auto Miner Body|meta|rot3",
          x: 0,
          y: 1,
          z: 1
        }, {
          block: "_Auto Miner Drill Front|meta|rot3",
          x: 0,
          y: 1,
          z: 2
        }, {
          block: "_Auto Miner Drill Back|meta|rot3",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Foot Front|meta|rot3",
          x: 0,
          y: 0,
          z: 2
        }]
      },
      "Auto Miner|meta|rot4": {
        positions: [{
          block: "Auto Miner|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Auto Miner Body|meta|rot4",
          x: 1,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Drill Front|meta|rot4",
          x: 2,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Drill Back|meta|rot4",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Foot Front|meta|rot4",
          x: 2,
          y: 0,
          z: 0
        }]
      },
      ... function() {
        const II = "Lunite Auto Miner";
        return {
          [II]: {
            positions: [{
              block: II,
              x: 0,
              y: 0,
              z: 0
            }, {
              block: "_Lunite Auto Miner Body",
              x: 0,
              y: 1,
              z: -1
            }, {
              block: "_Lunite Auto Miner Drill Front",
              x: 0,
              y: 1,
              z: -2
            }, {
              block: "_Lunite Auto Miner Drill Back",
              x: 0,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Foot Front",
              x: 0,
              y: 0,
              z: -2
            }]
          },
          [`${II}|meta|rot2`]: {
            positions: [{
              block: `${II}|meta|rot2`,
              x: 0,
              y: 0,
              z: 0
            }, {
              block: "_Lunite Auto Miner Body|meta|rot2",
              x: -1,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Drill Front|meta|rot2",
              x: -2,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Drill Back|meta|rot2",
              x: 0,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Foot Front|meta|rot2",
              x: -2,
              y: 0,
              z: 0
            }]
          },
          [`${II}|meta|rot3`]: {
            positions: [{
              block: `${II}|meta|rot3`,
              x: 0,
              y: 0,
              z: 0
            }, {
              block: "_Lunite Auto Miner Body|meta|rot3",
              x: 0,
              y: 1,
              z: 1
            }, {
              block: "_Lunite Auto Miner Drill Front|meta|rot3",
              x: 0,
              y: 1,
              z: 2
            }, {
              block: "_Lunite Auto Miner Drill Back|meta|rot3",
              x: 0,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Foot Front|meta|rot3",
              x: 0,
              y: 0,
              z: 2
            }]
          },
          [`${II}|meta|rot4`]: {
            positions: [{
              block: `${II}|meta|rot4`,
              x: 0,
              y: 0,
              z: 0
            }, {
              block: "_Lunite Auto Miner Body|meta|rot4",
              x: 1,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Drill Front|meta|rot4",
              x: 2,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Drill Back|meta|rot4",
              x: 0,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Foot Front|meta|rot4",
              x: 2,
              y: 0,
              z: 0
            }]
          }
        }
      }(),
      ... function() {
        const II = {
            1: II => ({
              x: 0,
              z: II
            }),
            2: II => ({
              x: II,
              z: 0
            }),
            3: II => ({
              x: 0,
              z: -II
            }),
            4: II => ({
              x: -II,
              z: 0
            })
          },
          LI = {};
        for (let eI = 1; eI <= 4; eI++) {
          const XI = 1 === eI ? "" : `|meta|rot${eI}`;
          LI[`${AI.c[0].block}${XI}`] = {
            positions: AI.c.map((LI => {
              let {
                block: AI,
                y: aI,
                z: KI
              } = LI;
              return {
                block: `${AI}${XI}`,
                y: aI,
                ...II[eI](KI)
              }
            }))
          }
        }
        return LI
      }(),
      ... function() {
        const II = {};
        for (let LI = 1; LI <= AI.n; LI++) {
          const eI = (0, AI.ac)(LI),
            XI = AI.q[LI - 1],
            aI = [{
              block: eI,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const II of AI.h)
            for (let LI = 1; LI <= XI; LI++) {
              if ("southwest" === II && 1 === LI) continue;
              const {
                x: eI,
                z: XI
              } = AI.l[II];
              aI.push({
                block: (0, AI.Yb)(II, LI),
                x: eI,
                y: LI - 1,
                z: XI
              })
            }
          II[eI] = {
            positions: aI
          }
        }
        return II
      }(),
      "Solar Panel": {
        positions: [{
          block: "Solar Panel",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel SE",
          x: 1,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel NW",
          x: 0,
          y: 0,
          z: -1
        }, {
          block: "_Solar Panel NE",
          x: 1,
          y: 0,
          z: -1
        }]
      },
      "Solar Panel|meta|rot2": {
        positions: [{
          block: "Solar Panel|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel SE|meta|rot2",
          x: 0,
          y: 0,
          z: -1
        }, {
          block: "_Solar Panel NW|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel NE|meta|rot2",
          x: -1,
          y: 0,
          z: -1
        }]
      },
      "Solar Panel|meta|rot3": {
        positions: [{
          block: "Solar Panel|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel SE|meta|rot3",
          x: -1,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel NW|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }, {
          block: "_Solar Panel NE|meta|rot3",
          x: -1,
          y: 0,
          z: 1
        }]
      },
      "Solar Panel|meta|rot4": {
        positions: [{
          block: "Solar Panel|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel SE|meta|rot4",
          x: 0,
          y: 0,
          z: 1
        }, {
          block: "_Solar Panel NW|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel NE|meta|rot4",
          x: 1,
          y: 0,
          z: 1
        }]
      },
      ... function() {
        const II = {};
        for (const LI in XI.j) {
          const {
            model: eI,
            meta: AI
          } = XI.j[LI];
          if ("door" === eI && !LI.includes("|") && !LI.startsWith("_") && LI === AI.rootName)
            for (let XI = 1; XI <= 4; XI++)
              for (const eI of [!1, !0]) {
                const AI = (0, KI.n)(LI, XI, eI);
                II[AI] = {
                  positions: [{
                    block: AI,
                    x: 0,
                    y: 0,
                    z: 0
                  }, {
                    block: (0, KI.n)(`_${LI} Top`, XI, eI),
                    x: 0,
                    y: 1,
                    z: 0
                  }]
                }
              }
        }
        return II
      }(),
      "Homestead Core": {
        positions: [{
          block: "Homestead Core",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Homestead Core Mid",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Homestead Core Top",
          x: 0,
          y: 2,
          z: 0
        }]
      }
    };

    function fI(II) {
      return {
        [`${II} Banner`]: {
          positions: [{
            block: `${II} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${II} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${II} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${II} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${II} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${II} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${II} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${II} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${II} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${II} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${II} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${II} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${II} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${II} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${II} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${II} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${II} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${II} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${II} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${II} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${II} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${II} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${II} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function GI(II) {
      const LI = (0, aI.Qb)(II);
      return {
        [LI]: {
          positions: [{
            block: LI,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${LI} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${LI} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${LI} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${LI}|meta|rot2`]: {
          positions: [{
            block: `${LI}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${LI} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${LI} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${LI} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${LI}|meta|rot3`]: {
          positions: [{
            block: `${LI}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${LI} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${LI} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${LI} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${LI}|meta|rot4`]: {
          positions: [{
            block: `${LI}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${LI} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${LI} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${LI} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function uI(II) {
      const LI = `_${II} Back`,
        eI = `_${II} Dish`;
      return {
        [II]: {
          positions: [{
            block: II,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: LI,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: eI,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${II}|meta|rot2`]: {
          positions: [{
            block: `${II}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${LI}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${eI}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${II}|meta|rot3`]: {
          positions: [{
            block: `${II}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${LI}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${eI}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${II}|meta|rot4`]: {
          positions: [{
            block: `${II}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${LI}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${eI}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function yI(II) {
      const LI = `Small ${II} Pod`;
      return {
        [LI]: {
          positions: [{
            block: LI,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${II} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${II} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const HI in SI) {
      for (const II of SI[HI].positions)
        if (II.id = XI.j[II.block].id, HI === II.block && (0 !== II.x || 0 !== II.y || 0 !== II.z)) throw new Error(`Multiblock "${HI}" has main block "${II.block}" at non-origin position (${II.x}, ${II.y}, ${II.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      SI[XI.j[HI].id] = SI[HI]
    }
    const TI = {};
    for (const HI in SI)
      for (const {
          block: II,
          x: LI,
          y: eI,
          z: AI
        }
        of SI[HI].positions) {
        const aI = {
          mainMultiblock: HI,
          compX: LI,
          compY: eI,
          compZ: AI
        };
        TI[II] = aI, TI[XI.j[II].id] = aI
      }
  },
  38775: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      d: () => SI,
      e: () => KI,
      f: () => XI,
      j: () => AI
    });
    const AI = {
        default: {
          type: "earth",
          vertexTint: [137, 207, 240]
        },
        gloomy: {
          type: "custom",
          nx: "/textures/skyBoxes/gloomy/_nx.jpg",
          ny: "/textures/skyBoxes/gloomy/_ny.jpg",
          nz: "/textures/skyBoxes/gloomy/_nz.jpg",
          px: "/textures/skyBoxes/gloomy/_px.jpg",
          py: "/textures/skyBoxes/gloomy/_py.jpg",
          pz: "/textures/skyBoxes/gloomy/_pz.jpg"
        },
        interstellar: {
          type: "custom",
          nx: "/textures/skyBoxes/interstellar/_nx.jpg",
          ny: "/textures/skyBoxes/interstellar/_ny.jpg",
          nz: "/textures/skyBoxes/interstellar/_nz.jpg",
          px: "/textures/skyBoxes/interstellar/_px.jpg",
          py: "/textures/skyBoxes/interstellar/_py.jpg",
          pz: "/textures/skyBoxes/interstellar/_pz.jpg"
        },
        space_blue: {
          type: "custom",
          nx: "/textures/skyBoxes/space_blue/_nx.jpg",
          ny: "/textures/skyBoxes/space_blue/_ny.jpg",
          nz: "/textures/skyBoxes/space_blue/_nz.jpg",
          px: "/textures/skyBoxes/space_blue/_px.jpg",
          py: "/textures/skyBoxes/space_blue/_py.jpg",
          pz: "/textures/skyBoxes/space_blue/_pz.jpg"
        },
        space_lightblue: {
          type: "custom",
          nx: "/textures/skyBoxes/space_lightblue/_nx.jpg",
          ny: "/textures/skyBoxes/space_lightblue/_ny.jpg",
          nz: "/textures/skyBoxes/space_lightblue/_nz.jpg",
          px: "/textures/skyBoxes/space_lightblue/_px.jpg",
          py: "/textures/skyBoxes/space_lightblue/_py.jpg",
          pz: "/textures/skyBoxes/space_lightblue/_pz.jpg"
        },
        space_red: {
          type: "custom",
          nx: "/textures/skyBoxes/space_red/_nx.jpg",
          ny: "/textures/skyBoxes/space_red/_ny.jpg",
          nz: "/textures/skyBoxes/space_red/_nz.jpg",
          px: "/textures/skyBoxes/space_red/_px.jpg",
          py: "/textures/skyBoxes/space_red/_py.jpg",
          pz: "/textures/skyBoxes/space_red/_pz.jpg"
        },
        underwater: {
          type: "custom",
          nx: "/textures/skyBoxes/underwater/water.jpg",
          ny: "/textures/skyBoxes/underwater/water.jpg",
          nz: "/textures/skyBoxes/underwater/water.jpg",
          px: "/textures/skyBoxes/underwater/water.jpg",
          py: "/textures/skyBoxes/underwater/water.jpg",
          pz: "/textures/skyBoxes/underwater/water.jpg"
        },
        starry: {
          type: "custom",
          nx: "/textures/skyBoxes/starry/_nx.jpg",
          ny: "/textures/skyBoxes/starry/_ny.jpg",
          nz: "/textures/skyBoxes/starry/_nz.jpg",
          px: "/textures/skyBoxes/starry/_px.jpg",
          py: "/textures/skyBoxes/starry/_py.jpg",
          pz: "/textures/skyBoxes/starry/_pz.jpg"
        },
        space_red_2: {
          type: "custom",
          nx: "/textures/skyBoxes/space_red_2/_nx.jpg",
          ny: "/textures/skyBoxes/space_red_2/_ny.jpg",
          nz: "/textures/skyBoxes/space_red_2/_nz.jpg",
          px: "/textures/skyBoxes/space_red_2/_px.jpg",
          py: "/textures/skyBoxes/space_red_2/_py.jpg",
          pz: "/textures/skyBoxes/space_red_2/_pz.jpg"
        },
        space_white: {
          type: "custom",
          nx: "/textures/skyBoxes/space_white/_nx.jpg",
          ny: "/textures/skyBoxes/space_white/_ny.jpg",
          nz: "/textures/skyBoxes/space_white/_nz.jpg",
          px: "/textures/skyBoxes/space_white/_px.jpg",
          py: "/textures/skyBoxes/space_white/_py.jpg",
          pz: "/textures/skyBoxes/space_white/_pz.jpg"
        }
      },
      XI = "/textures/dayNight/sun.png",
      aI = "/textures/dayNight/moon.png",
      KI = "/textures/dayNight/stars",
      SI = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  45216: (II, LI, eI) => {
    eI.d(LI, {
      b: () => fI,
      e: () => aI,
      g: () => SI,
      j: () => KI,
      l: () => GI
    });
    const AI = 64,
      XI = 8e3,
      aI = 20,
      KI = 10,
      SI = 5e3,
      fI = SI + 3e3;

    function GI(II, LI) {
      const eI = JSON.stringify(LI);
      return 0 === II.length || II.length > AI || eI.length > XI ? (console.error(`Not sending game message ${JSON.stringify(II.slice(0,AI))}: its type must be 1-${AI} characters and its data's JSON at most ${XI} (${eI.length})`), null) : {
        mf: II,
        Uf: eI
      }
    }
  },
  43978: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI,
      h: () => SI
    });
    var AI = eI(441),
      XI = eI(9623);
    const aI = new Set(XI.m),
      KI = new Map;

    function SI(II, LI) {
      let eI = KI.get(LI);
      void 0 === eI && (eI = new Map, KI.set(LI, eI));
      let XI = eI.get(II);
      return void 0 === XI && (XI = `${II}${(0,AI.q)(LI)}`, eI.set(II, XI)), XI
    }
  },
  54248: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI
    });
    const AI = {
      gS: 1,
      fluidDrag: -1,
      fluidDragHorizontal: -1,
      fluidDragVertical: -1,
      gravityMultiplier: 2,
      width: .5,
      height: 1.8,
      canRun: !0,
      jumpMultiplier: 1,
      upwardImpulseOnUse: 0,
      canAutoStep: !0,
      canAutoStepByBlock: {},
      riderOffset: [0, 0, 0],
      pose: "standing",
      effect: null,
      standingFriction: 5,
      maxPushDistance: 0,
      movementForceMultiplier: 1,
      disableBaseMovement: !1,
      speedMultiplier: 1,
      landSpeedMultiplier: 1,
      fluidSpeedMultiplier: 1,
      airSpeedMultiplier: 1,
      speedMultiplierByBlock: {},
      disableFootstepSounds: !1,
      horizontalBounciness: 0,
      verticalBounciness: 0,
      minHorizontalSpeedToBounce: 0,
      minVerticalSpeedToBounce: 0,
      horizontalImpactCameraShake: null,
      verticalImpactCameraShake: null,
      steering: null,
      fixedHeading: null,
      fluidSkip: null,
      airborneMode: null,
      airborneMovement: null,
      airborneFallSpeedLimit: null
    }
  },
  54271: (II, LI, eI) => {
    var AI = {
      "./bedwars/bedwarsClient": [65415, 188, 143, 287, 227, 10],
      "./bridgeBattle/bridgeBattleClient": [65548, 11],
      "./buildAFactory2/buildAFactory2Client": [65553, 102, 101, 103, 99, 224, 12],
      "./carDash/carDashClient": [65621, 103, 13],
      "./classic/classicClient": [65623, 14],
      "./classic/smp2/smp2Client": [65626, 15],
      "./clutch/clutchClient": [65644, 16],
      "./containmentBreach/containmentBreachClient": [65648, 17],
      "./cooking/cookingClient": [65805, 18],
      "./defusal/defusalClient": [65808, 19],
      "./frontline/frontlineClient": [65816, 102, 101, 103, 99, 20],
      "./goalRush/goalRushClient": [65838, 21],
      "./greenville/greenvilleClient": [65843, 223, 177, 22],
      "./hideseek/hideseekClient": [65942, 23],
      "./luckyBedwars/luckyBedwarsClient": [65948, 188, 143, 287, 227, 24],
      "./murderMystery/murderMysteryClient": [65956, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [65963, 26],
      "./oneBlock/oneBlockClient": [65970, 27],
      "./plots/plotsClient": [65987, 224, 28],
      "./pvpCiv/pvpCivClient": [66051, 29],
      "./secretSanta/secretSantaClient": [66058, 223, 30],
      "./shooting/shootingClient": [66073, 143, 287, 31],
      "./skyIslands/skyIslandsClient": [66076, 32],
      "./skyblock/skyblockClient": [66081, 102, 321, 127, 177, 33],
      "./snowballForts/snowballFortsClient": [66154, 223, 34],
      "./tsunami/tsunamiClient": [66163, 35]
    };

    function XI(II) {
      if (!eI.o(AI, II)) return Promise.resolve().then((() => {
        var LI = new Error("Cannot find module '" + II + "'");
        throw LI.code = "MODULE_NOT_FOUND", LI
      }));
      var LI = AI[II],
        XI = LI[0];
      return Promise.all(LI.slice(1).map(eI.e)).then((() => eI(XI)))
    }
    XI.keys = () => Object.keys(AI), XI.id = 54271, II.exports = XI
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);