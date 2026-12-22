export const id = 80;
export const ids = [80];
export const modules = {
  54240: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => HF,
      c: () => uF,
      e: () => GF,
      i: () => bF,
      l: () => JF
    });
    var EF = yF(861),
      VF = yF(3864),
      UF = yF(3302),
      ZF = yF(681);
    const pF = Object.freeze({
      wearers: null,
      shownBand: EF.m,
      nearBand: EF.m
    });

    function uF() {
      return {
        players: 0,
        aura: 0,
        pet: 0,
        cape: 0,
        other: 0
      }
    }

    function HF(FF) {
      for (const LF of VF.q) FF[LF] = 0
    }
    const NF = {
      players: 0,
      aura: 0,
      pet: 0,
      cape: 0,
      other: 0
    };
    let rF = 0,
      AF = 0;

    function CF(FF, LF) {
      var yF, EF;
      const VF = FF[LF];
      return void 0 !== VF && "default" !== (null !== (yF = null === (EF = (0, UF.g)(LF, VF)) || void 0 === EF ? void 0 : EF.cosmeticPack) && void 0 !== yF ? yF : "default")
    }

    function JF(FF, LF, yF, EF) {
      FF.players++, FF.aura += yF ? 1 : 0, FF.pet += EF ? 1 : 0, FF.cape += void 0 !== LF.cape && LF.cape !== ZF.c ? 1 : 0, FF.other += CF(LF, "walk") || CF(LF, "hands") ? 1 : 0
    }

    function GF(FF, LF) {
      for (const yF of VF.q) NF[yF] += FF[yF];
      rF += LF, AF++
    }

    function eF(FF, LF, yF) {
      const EF = Math.round(FF),
        VF = LF.findIndex((FF => EF < FF));
      return yF[VF < 0 ? LF.length : VF]
    }

    function bF() {
      if (0 === AF) return pF;
      const FF = {
        wearers: VF.q.map((FF => NF[FF] / AF)),
        shownBand: eF(rF / AF, [1, 4, 12], EF.ab),
        nearBand: eF(NF.players / AF, [2, 6, 16], EF.Q)
      };
      return HF(NF), rF = 0, AF = 0, FF
    }
  },
  45388: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => UF,
      i: () => ZF
    });
    var EF = yF(144),
      VF = yF(39353);

    function UF(FF, LF) {
      return "pet" === FF || "aura" === FF ? (0, VF.e)(LF, FF) : null
    }

    function ZF(FF, LF) {
      var yF, UF, ZF;
      return null !== (yF = null !== (UF = (0, EF.b)(FF, LF)) && void 0 !== UF ? UF : null === (ZF = (0, VF.f)(LF)) || void 0 === ZF ? void 0 : ZF.ownInFirstPerson) && void 0 !== yF && yF
    }
  },
  10144: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      e: () => UF
    });
    var EF = yF(10131);
    let VF = {
      open: async () => {
        throw new Error(EF.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function UF(FF) {
      VF = FF
    }

    function ZF() {
      return VF
    }
  },
  54229: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => UF,
      f: () => VF
    });
    const EF = new Map;

    function VF(FF, LF) {
      EF.set(FF, LF)
    }

    function UF(FF) {
      return FF ? EF.get(FF) : void 0
    }
  },
  10131: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      e: () => HF,
      g: () => NF,
      j: () => uF
    });
    var EF = yF(22);
    const VF = 1500,
      UF = 1e3,
      ZF = {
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
      pF = new Set(Object.values(ZF).filter((FF => "Error" === FF.type)).map((FF => FF.text)));

    function uF(FF) {
      return FF instanceof Error && pF.has(FF.message) ? FF.message : void 0
    }

    function HF(FF) {
      EF.j.Hr("hideBottomMessage", FF.text)
    }

    function NF(FF) {
      var LF;
      const yF = null !== (LF = FF.timeoutMs) && void 0 !== LF ? LF : "Error" === FF.type ? VF : UF;
      EF.j.Hr("showBottomMessage", {
        message: FF.text,
        timeoutLength: yF,
        type: FF.type
      })
    }
  },
  42100: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => NF,
      e: () => pF,
      i: () => HF,
      k: () => uF,
      n: () => QF
    });
    var EF = yF(705),
      VF = yF(2389),
      UF = yF(7760);
    class ZF {
      constructor(FF, LF) {
        this.width = FF, this.capacity = LF, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(FF * LF)
      }
      push(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const yF = this.data,
          EF = this.next * this.width;
        for (let VF = 0; VF < this.width; VF++) yF[EF + VF] = FF[LF + VF];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const yF = [],
          EF = (this.next - this.size + this.capacity) % this.capacity;
        for (let VF = 0; VF < this.size; VF++) {
          const UF = (EF + VF) % this.capacity * this.width;
          this.data[UF + FF] >= LF && yF.push(Array.from(this.data.subarray(UF, UF + this.width)))
        }
        return yF
      }
      lines() {
        return this.rows().map((FF => FF.join(",")))
      }
    }
    const pF = 16,
      uF = {
        idle: 0,
        Ar: 1,
        ILF: 2,
        DLF: 3,
        OC: 4
      },
      HF = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      NF = {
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
      rF = 12e3,
      AF = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      CF = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      JF = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      GF = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      eF = ["nowMs", "change", "count"];

    function bF(FF) {
      return "js" === FF ? NF.jsClient : NF.wasmClient
    }
    class vF {
      constructor() {
        this.steps = new ZF(pF, rF), this.events = new ZF(CF.length, rF), this.frames = new ZF(JF.length, rF), this.cameraSets = new ZF(UF.s, 256), this.changes = new ZF(eF.length, 256)
      }
    }
    const QF = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(CF.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(FF, LF) {
        this.startedClient = FF, this.startedAtMs = performance.now(), null !== this.rings ? this.change(bF(FF)) : LF && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(NF.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new vF, null !== this.startedClient && this.changeAt(this.startedAtMs, bF(this.startedClient), 1))
      }
      step(FF, LF) {
        var yF;
        FF[LF + 6] !== uF.OC && (null === (yF = this.rings) || void 0 === yF || yF.steps.push(FF, LF))
      }
      cameraSet(FF, LF) {
        var yF;
        null === (yF = this.rings) || void 0 === yF || yF.cameraSets.push(FF, LF)
      }
      mouseMove(FF, LF) {
        const yF = this.rings;
        if (null === yF) return;
        const EF = this.sample;
        EF[0] = FF.timeStamp, EF[1] = performance.now(), EF[2] = FF.movementX, EF[3] = FF.movementY, EF[4] = LF ? 1 : 0, yF.events.push(EF)
      }
      frame(FF, LF, yF, EF) {
        const VF = this.rings;
        if (null === VF || EF === HF.none) return;
        const UF = this.sample;
        UF[0] = performance.now(), UF[1] = FF, UF[2] = LF, UF[3] = yF, UF[4] = EF, VF.frames.push(UF)
      }
      change(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), FF, LF)
      }
      changeAt(FF, LF, yF) {
        const EF = this.rings;
        if (null === EF) return;
        const VF = this.sample;
        VF[0] = FF, VF[1] = LF, VF[2] = yF, EF.changes.push(VF)
      }
      dumpText() {
        var FF, LF;
        const yF = this.rings;
        return [`look records (${this.startedClient}): ${AF.join(",")}`, ...null !== (FF = null === yF || void 0 === yF ? void 0 : yF.steps.lines()) && void 0 !== FF ? FF : [], `mousemove events: ${CF.join(",")}`, ...null !== (LF = null === yF || void 0 === yF ? void 0 : yF.events.lines()) && void 0 !== LF ? LF : []].join("\n")
      }
      toJson(FF, LF) {
        var yF;
        const VF = FF - 6e4,
          UF = this.rings,
          ZF = function(FF, LF) {
            var yF;
            let EF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const UF = null !== (yF = null === FF || void 0 === FF ? void 0 : FF.rows(EF, VF)) && void 0 !== yF ? yF : [];
            return {
              columns: LF,
              fromMs: 0 === UF.length ? null : UF[0][EF],
              rows: UF
            }
          };
        return {
          version: EF.d,
          client: null !== (yF = this.startedClient) && void 0 !== yF ? yF : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: FF,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          BC: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...LF,
          outcomes: uF,
          frameKinds: HF,
          changes: NF,
          lookSteps: ZF(null === UF || void 0 === UF ? void 0 : UF.steps, AF),
          mouseMoves: ZF(null === UF || void 0 === UF ? void 0 : UF.events, CF, 1),
          frames: ZF(null === UF || void 0 === UF ? void 0 : UF.frames, JF),
          cameraSets: ZF(null === UF || void 0 === UF ? void 0 : UF.cameraSets, GF),
          pageChanges: ZF(null === UF || void 0 === UF ? void 0 : UF.changes, eF)
        }
      }
      save(FF) {
        const LF = JSON.stringify(this.toJson(performance.now(), FF));
        (0, VF.b)(new Blob([LF], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  45386: (FF, LF, yF) => {
    function EF(FF) {
      switch (FF.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    yF.d(LF, {
      e: () => UF,
      g: () => ZF,
      k: () => VF,
      n: () => EF
    });
    const VF = 8,
      UF = 4,
      ZF = 3
  },
  54232: (FF, LF, yF) => {
    function EF(FF, LF) {
      return LF < 0 || FF < LF ? FF : FF - LF
    }
    yF.d(LF, {
      c: () => EF
    })
  },
  13127: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => ZF
    });
    var EF = yF(15),
      VF = yF(1070),
      UF = yF(104);

    function ZF() {
      const FF = EF.b.get("clientEscMenuOptions");
      return EF.b.get("isTouchScreen") || (0, UF.isMobile)() ? (0, VF.w)(FF) : FF.mouseSensitivity
    }
  },
  12972: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF,
      e: () => ZF,
      h: () => pF,
      l: () => uF
    });
    var EF = yF(22);
    const VF = "touchSprintChanged";
    let UF = !0;

    function ZF() {
      return UF
    }

    function pF(FF) {
      FF !== UF && (UF = FF, EF.j.Hr(VF, FF))
    }

    function uF(FF, LF) {
      return null !== FF && null !== LF && FF > LF
    }
  },
  54223: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF,
      e: () => VF
    });
    const EF = ["recording", "freecam", "keyframe"];

    function VF() {
      const FF = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(FF[1]) << 32n | BigInt(FF[0])
    }
  },
  44070: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => HF,
      e: () => uF,
      f: () => pF
    });
    var EF = yF(1533),
      VF = yF(44048);
    const UF = new TextDecoder,
      ZF = new TextEncoder;

    function pF(FF, LF) {
      const yF = FF.queries.entityName(LF);
      if (yF === VF.Ac) return;
      const ZF = FF.memoryData(FF.scratch(), 4 + yF, 4, "entity_name's answer");
      if (!ZF) return;
      const pF = ZF.getUint32(0, !0),
        uF = UF.decode(new Uint8Array(ZF.buffer, ZF.byteOffset + 4, yF));
      return (0, EF.e)(uF, !1, pF === VF.Ld ? null : pF)
    }

    function uF(FF, LF, yF) {
      const EF = ZF.encode(yF);
      if (EF.length > VF.xb) return !1;
      const UF = FF.memoryView(Uint8Array, FF.scratch(), EF.length, "has_effect's name");
      return !!UF && (UF.set(EF), 1 === FF.queries.hasEffect(LF, EF.length))
    }

    function HF(FF, LF, yF, EF) {
      const ZF = FF.queries.blockData(LF, yF, EF);
      if (ZF === VF.Ac) return;
      const pF = FF.memoryView(Uint8Array, FF.scratch(), ZF, "block_data's answer");
      return pF ? JSON.parse(UF.decode(pF)) : void 0
    }
  },
  39205: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      f: () => uF
    });
    var EF = yF(15);
    const VF = 24,
      UF = "farNametags",
      ZF = 1e5;

    function pF() {
      var FF;
      return null === (FF = EF.b.get("showDistantNametags")) || void 0 === FF || FF
    }

    function uF() {
      var FF;
      return null !== (FF = function() {
        const FF = new URLSearchParams(window.location.search).get(UF),
          LF = null === FF || "" === FF ? NaN : Number(FF);
        return Number.isFinite(LF) && LF >= 0 ? Math.min(LF, ZF) : null
      }()) && void 0 !== FF ? FF : pF() ? 0 : VF
    }
  },
  45379: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      blockIdOf: () => ZJ,
      clearWasmCameraScreen: () => ap,
      creativeItemIds: () => AZ.creativeItemIds,
      decodeMapSettings: () => HJ,
      drainTextRerasters: () => Qr.c,
      enchantmentPerksOf: () => AZ.enchantmentPerksOf,
      endGameHost: () => MJ,
      followCursorAim: () => uJ,
      followMenuPrefs: () => qu,
      loadAudio: () => GJ,
      loadClientGame: () => JJ,
      loadTextIcons: () => Qr.e,
      rasterText: () => vr.c,
      readBoardToEdit: () => UJ,
      readDrawCensus: () => NJ.h,
      setTextHost: () => Qr.q,
      setTextLocalPlayer: () => Qr.t,
      showInCreativeInvenOf: () => AZ.showInCreativeInvenOf,
      startGameHost: () => QJ,
      startShellAnalytics: () => RC,
      startSkyFeed: () => LA,
      textChanged: () => Qr.x,
      warmText: () => vr.i,
      wasmCameraScreen: () => wp,
      watchTouchWalkKeys: () => hC
    });
    var EF = yF(87),
      VF = (yF(42246), yF(1309)),
      UF = yF(42566),
      ZF = yF(439);
    const pF = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var uF = yF(22),
      HF = yF(6383),
      NF = yF(42561),
      rF = yF(1591),
      AF = yF(691),
      CF = yF(441),
      JF = yF(693);
    const GF = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...JF.t.map((FF => `${FF} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...CF.k, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"], "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"];
    var eF = yF(7751),
      bF = yF(41883),
      vF = yF(44048);
    const QF = vF.Bb / 4,
      MF = vF.r.PlaySound,
      wF = vF.r.SoundReset,
      aF = eF.lb.ReplayFailed,
      RF = eF.lb.RecorderEvent;
    class qF {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = FF, this.memory = LF, this.audio = yF, this.serverIds = new Int32Array(256).fill(vF.Wc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(vF.v.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new vF.V(FF, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.gFF(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(FF, LF) {
        const yF = this.eventView();
        return new Uint8Array(yF.buffer, yF.byteOffset + FF, LF)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return vF.v.localId(this.apiView, 0)
      }
      localDeaths() {
        return vF.v.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const FF = this.apiView,
          LF = vF.v.entRenderPtr(FF, 0),
          yF = vF.v.entVisPtr(FF, 0),
          EF = vF.v.entCapacity(FF, 0);
        if (LF !== this.renderPtr || yF !== this.visPtr || EF !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = LF, this.visPtr = yF, this.capacity = EF, this.renderBuffer = this.buffer;
          const FF = this.memoryView(Float32Array, LF, EF * QF, "the render array"),
            VF = this.memoryView(Uint8Array, yF, EF, "the visibility array");
          this.renderCapacity = FF && VF ? EF : 0, this.render = FF && VF ? FF : new Float32Array(0), this.vis = FF && VF ? VF : new Uint8Array(0)
        }
      }
      memoryView(FF, LF, yF, EF) {
        try {
          return (0, bF.q)(FF, this.memory().buffer, LF, yF, EF)
        } catch (VF) {
          return this.keepCorruption(VF), null
        }
      }
      memoryData(FF, LF, yF, EF) {
        try {
          return (0, bF.f)(this.memory().buffer, FF, LF, yF, EF)
        } catch (VF) {
          return this.keepCorruption(VF), null
        }
      }
      scratchData(FF, LF) {
        const yF = this.scratch(),
          EF = this.scratchView;
        return (null === EF || void 0 === EF ? void 0 : EF.buffer) === this.memory().buffer && EF.byteOffset === yF && EF.byteLength >= FF ? EF : (this.scratchView = this.memoryData(yF, FF, 8, LF), this.scratchView)
      }
      reportCorruption(FF) {
        this.keepCorruption(new bF.c(FF))
      }
      keepCorruption(FF) {
        if (!(FF instanceof bF.c)) throw FF;
        this.corruption ??= FF
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(FF, LF, yF) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: EF,
          len: VF
        } = FF;
        this.eventsPtr = EF, this.eventsLen = VF, this.eventsBuffer = null;
        const UF = this.eventView();
        for (let HF = 0; HF < VF;) {
          const FF = UF.getUint32(HF, !0),
            yF = 65535 & FF,
            EF = FF >>> 16,
            VF = HF + eF.kb;
          if (yF === vF.r.EntitySpawned) {
            var ZF;
            if (EF !== vF.Eb.BYTES) throw kF(yF, HF, EF);
            const FF = vF.Eb.serverId(UF, VF);
            this.spawned(FF, vF.Eb.index(UF, VF), vF.Eb.kind(UF, VF)), null === (ZF = LF.entityAdded) || void 0 === ZF || ZF.call(LF, FF)
          } else if ((yF === vF.r.ChunkSlot || yF === vF.r.EntityInfoChanged) && !(0, vF.ae)(yF, UF, VF, EF, LF)) throw kF(yF, HF, EF);
          HF = VF + (0, eF.Qe)(EF)
        }
        try {
          var pF;
          null === (pF = LF.afterPrescan) || void 0 === pF || pF.call(LF), this.throwCorruption(), !yF() && this.dispatch(FF, LF, yF) && (this.throwCorruption(), this.applyListener(), void 0 !== FF.afterWalkMs && (FF.afterWalkMs = performance.now()), LF.afterWalk(FF.kind)), this.throwCorruption()
        } catch (uF) {
          throw uF instanceof bF.c && (this.corruption ??= uF), uF
        } finally {
          yF() || null !== this.corruption || this.applyDespawns(VF, LF)
        }
      }
      applyDespawns(FF, LF) {
        const yF = this.eventView();
        for (let VF = 0; VF < FF;) {
          const FF = yF.getUint32(VF, !0),
            UF = VF + eF.kb;
          if ((65535 & FF) === vF.r.EntityDespawned && FF >>> 16 === vF.Eb.BYTES) {
            const FF = vF.Eb.serverId(yF, UF);
            var EF;
            if (this.despawned(FF, vF.Eb.index(yF, UF))) null === (EF = LF.entityRemoved) || void 0 === EF || EF.call(LF, FF)
          }
          VF = UF + (0, eF.Qe)(FF >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(FF, LF, yF) {
        const {
          len: EF,
          net: VF,
          netOffsets: UF
        } = FF;
        let ZF = this.eventView(),
          pF = 0;
        const uF = LF.netBatch;
        for (let qF = 0; qF < EF;) {
          const FF = ZF.getUint32(qF, !0),
            gF = 65535 & FF,
            fF = FF >>> 16,
            tF = qF + eF.kb,
            PF = pF < VF.length && UF[pF] === qF;
          if (PF && null !== uF && void 0 !== uF && uF.joins(VF[pF])) {
            const FF = pF;
            let HF = tF + (0, eF.Qe)(fF);
            for (pF++; HF < EF && pF < VF.length && UF[pF] === HF && uF.joins(VF[pF]);) HF += eF.kb + (0, eF.Qe)(ZF.getUint32(HF, !0) >>> 16), pF++;
            const NF = pF;
            if (uF.run((() => {
                for (let EF = FF; EF < NF && !yF(); EF++) LF.netEvent(VF[EF])
              })), yF()) return !1;
            ZF = this.eventView(), qF = HF;
            continue
          }
          let nF = !1;
          if (PF) LF.netEvent(VF[pF]), pF++, nF = !0;
          else if (gF === eF.lb.LocalPlayerBound) {
            var HF;
            if (fF !== eF.fc) throw kF(gF, qF, fF);
            null === (HF = LF.localPlayerBound) || void 0 === HF || HF.call(LF, ZF.getInt32(tF, !0)), nF = !0
          } else if (gF === eF.lb.LocalHurt) {
            var NF;
            if (fF !== eF.cc) throw kF(gF, qF, fF);
            null === (NF = LF.localHurt) || void 0 === NF || NF.call(LF, ZF.getInt32(tF, !0), ZF.getFloat32(tF + 4, !0), ZF.getUint32(tF + 8, !0)), nF = !0
          } else if (gF === eF.lb.AttackHit) {
            var rF;
            if (fF !== eF.l) throw kF(gF, qF, fF);
            const FF = ZF.getFloat32(tF, !0),
              yF = ZF.getFloat32(tF + 4, !0),
              EF = ZF.getFloat32(tF + 8, !0),
              VF = ZF.getUint32(tF + 12, !0);
            null === (rF = LF.attackHit) || void 0 === rF || rF.call(LF, FF, yF, EF, 0 !== (VF & eF.w.Crit), 0 !== (VF & eF.w.HitSelf))
          } else if (gF === eF.lb.PhysicsType) {
            var AF;
            if (fF !== eF.Gc) throw kF(gF, qF, fF);
            null === (AF = LF.physicsType) || void 0 === AF || AF.call(LF, ZF.getUint32(tF, !0), ZF.getInt32(tF + 4, !0)), nF = !0
          } else if (gF === eF.lb.VehicleEffect) {
            var CF;
            const FF = XF(ZF, tF, fF);
            if (null === FF) throw kF(gF, qF, fF);
            null === (CF = LF.vehicleEffect) || void 0 === CF || CF.call(LF, FF.op, FF.name, FF.icon, FF.level, FF.durationMs), nF = !0
          } else if (gF === eF.lb.ZoomChanged) {
            var JF;
            if (fF !== eF.ve) throw kF(gF, qF, fF);
            null === (JF = LF.zoomChanged) || void 0 === JF || JF.call(LF, ZF.getFloat32(tF, !0), ZF.getUint8(tF + 4)), nF = !0
          } else if (gF === eF.lb.ZoomDisabled) {
            var GF;
            if (0 !== fF) throw kF(gF, qF, fF);
            null === (GF = LF.zoomDisabled) || void 0 === GF || GF.call(LF), nF = !0
          } else if (gF === eF.lb.BhopDisabled) {
            var bF;
            if (0 !== fF) throw kF(gF, qF, fF);
            null === (bF = LF.bhopDisabled) || void 0 === bF || bF.call(LF), nF = !0
          } else if (gF === eF.lb.GameCamera) {
            var QF;
            null === (QF = LF.gameCamera) || void 0 === QF || QF.call(LF, new Uint8Array(ZF.buffer, ZF.byteOffset + tF, fF).slice()), nF = !0
          } else if (gF === vF.r.ChunkSlot || gF === vF.r.EntityInfoChanged);
          else if (gF >= MF && gF <= wF) {
            if (this.audio && !this.audio.onAudioEvent(gF, ZF, tF, fF)) throw kF(gF, qF, fF)
          } else if (gF >= aF && gF <= RF) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(gF, ZF, tF, fF)) throw kF(gF, qF, fF);
              nF = !0
            }
          } else if (gF >= vF.ed && gF <= vF.fd && gF !== eF.lb.EnvLighting) {
            if (!(0, vF.ae)(gF, ZF, tF, fF, LF)) throw kF(gF, qF, fF);
            nF = !0
          }
          if (nF) {
            if (yF()) return !1;
            ZF = this.eventView()
          }
          qF = tF + (0, eF.Qe)(fF)
        }
        return !yF()
      }
      applyListener() {
        var FF;
        if (!this.audio) return;
        const LF = vF.v.audioViewPtr(this.apiView, 0),
          yF = this.memory().buffer;
        let EF = this.audioView;
        (null === (FF = EF) || void 0 === FF ? void 0 : FF.buffer) === yF && EF.byteOffset === LF || (EF = (0, bF.f)(yF, LF, vF.x.BYTES, 8, "the audio view"), this.audioView = EF), EF && this.audio.applyListener(EF)
      }
      indexOf(FF) {
        return this.indexById.get("number" === typeof FF ? FF : +FF)
      }
      isLocal(FF) {
        return FF !== vF.Wc && FF === vF.v.localId(this.apiView, 0)
      }
      YM(FF) {
        const LF = [0, 0, 0];
        return this.readPosition("number" === typeof FF ? FF : +FF, LF) ? LF : null
      }
      readPosition(FF, LF) {
        const yF = this.apiView;
        if (void 0 !== this.indexById.get(FF) && this.isLocal(FF)) {
          for (let FF = 0; FF < 3; FF++) LF[FF] = vF.v.localPos(yF, 0, FF);
          return !0
        }
        return this.readDrawnPosition(FF, LF)
      }
      readDrawnPosition(FF, LF) {
        const yF = this.apiView,
          EF = this.indexById.get(FF);
        if (void 0 === EF || EF >= this.renderCapacity) return LF[0] = LF[1] = LF[2] = NaN, !1;
        const VF = EF * QF;
        for (let UF = 0; UF < 3; UF++) LF[UF] = this.render[VF + UF] + vF.v.origin(yF, 0, UF);
        return !0
      }
      checkValid(FF) {
        return void 0 !== this.indexOf(FF)
      }
      isAlive(FF) {
        const LF = this.indexOf(FF);
        if (void 0 === LF) return null;
        if (this.ensureViews(), LF >= this.renderCapacity) return null;
        const yF = this.vis[LF];
        return 0 === yF ? null : 0 !== (yF & vF._d.Alive)
      }
      getEntityType(FF) {
        const LF = this.indexOf(FF);
        return void 0 === LF ? this.isLocal("number" === typeof FF ? FF : +FF) ? "Player" : null : fF(this.kinds[LF])
      }
      spawned(FF, LF, yF) {
        if (LF >= 1048576) throw new bF.c(`entity ${FF} spawned at index ${LF}`);
        this.ensureIndex(LF), this.serverIds[LF] === FF && null !== this.idStr[LF] || (this.idStr[LF] = String(FF)), this.serverIds[LF] = FF, this.kinds[LF] = yF, this.indexById.set(FF, LF)
      }
      despawned(FF, LF) {
        let yF = !1;
        return this.indexById.get(FF) === LF && (this.indexById.delete(FF), yF = !0), LF < this.serverIds.length && this.serverIds[LF] === FF && (this.serverIds[LF] = vF.Wc, this.kinds[LF] = 0, this.idStr[LF] = null), yF
      }
      ensureIndex(FF) {
        const LF = this.serverIds.length;
        if (FF < LF) return;
        let yF = 2 * LF;
        for (; yF <= FF;) yF *= 2;
        const EF = new Int32Array(yF).fill(vF.Wc);
        EF.set(this.serverIds), this.serverIds = EF;
        const VF = new Uint16Array(yF);
        VF.set(this.kinds), this.kinds = VF;
        for (let UF = LF; UF < yF; UF++) this.idStr.push(null)
      }
      eventView() {
        const FF = this.memory().buffer;
        return FF !== this.eventsBuffer && (this.eventsBuffer = FF, this.events = new DataView(FF, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const FF = this.memory().buffer;
        this.buffer = FF, this.viewPtr < 0 && (this.viewPtr = this.core.o_()), this.view = new DataView(FF, this.viewPtr, vF.v.BYTES), this.rereadDirectory()
      }
    }

    function gF(FF) {
      return FF >>> vF.d === vF.t.Item
    }

    function fF(FF) {
      var LF, yF;
      const EF = FF & vF.g;
      switch (FF >>> vF.d) {
        case vF.t.Lifeform:
          return null !== (LF = AF.e[EF]) && void 0 !== LF ? LF : null;
        case vF.t.Throwable:
          return null !== (yF = GF[EF]) && void 0 !== yF ? yF : null;
        case vF.t.Mesh:
          return "Mesh";
        case vF.t.Audio:
          return "AudioEntity";
        case vF.t.Item:
          return "Item";
        default:
          return null
      }
    }
    const tF = new TextDecoder;

    function XF(FF, LF, yF) {
      if (yF < eF.be.HEAD_BYTES) return null;
      const EF = FF.getUint32(LF, !0),
        VF = FF.getUint32(LF + 20, !0),
        UF = FF.getUint32(LF + 24, !0),
        ZF = eF.be.HEAD_BYTES + (0, eF.Qe)(VF);
      if (EF !== eF.be.UPDATE && EF !== eF.be.REMOVE || VF > yF || ZF + UF > yF) return null;
      const pF = (yF, EF) => tF.decode(new Uint8Array(FF.buffer, FF.byteOffset + LF + yF, EF)),
        uF = FF.getFloat64(LF + 12, !0);
      return {
        op: EF,
        level: FF.getFloat64(LF + 4, !0),
        durationMs: Number.isNaN(uF) ? null : uF,
        name: pF(eF.be.HEAD_BYTES, VF),
        icon: pF(ZF, UF)
      }
    }

    function kF(FF, LF, yF) {
      return new bF.c(`event ${FF} at ${LF} of ${yF} bytes`)
    }
    var PF = yF(42738),
      nF = yF(419);
    var IF = yF(38998),
      DF = yF(42586),
      WF = yF(2655),
      KF = yF(12761),
      cF = yF(44407),
      mF = yF(2589),
      hF = yF(42484);
    const zF = ["linear", "easeIn", "easeOut", "easeInOut"],
      BF = ["feet", "eye"],
      oF = ["movement", "camera", "cursor"],
      sF = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud", "switchSeq"];

    function SF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (FF === LF || Number.isNaN(FF) && Number.isNaN(LF)) return !0;
      if ("object" !== typeof FF || "object" !== typeof LF || null === FF || null === LF || Array.isArray(FF) !== Array.isArray(LF)) return !1;
      const EF = FF,
        VF = LF;
      for (const UF of new Set([...Object.keys(EF), ...Object.keys(VF)]))
        if (!yF.includes(UF) && !SF(EF[UF], VF[UF])) return !1;
      return !0
    }
    const lF = 1e4,
      OF = 10,
      jF = 120,
      YF = 128,
      xF = 5e3,
      TF = 1e4,
      iF = 5e3,
      dF = 200,
      FL = 333,
      LL = 180,
      yL = 64,
      EL = 6e5,
      VL = 64,
      UL = 128,
      ZL = 360,
      pL = 90,
      uL = 1e6,
      HL = 1e-6,
      NL = -1,
      rL = 2,
      AL = "#000000";
    var CL = yF(42789);

    function JL(FF, LF, yF, EF) {
      if (!(EF > 0)) return LF;
      const VF = LF > FF ? Math.min(LF, FF + yF / EF) : Math.max(LF, FF - yF / EF);
      return Math.abs(LF - VF) < 1e-9 ? LF : VF
    }
    class GL {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.bK = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: AL,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(FF) {
        !this.isGoingOut() && this.sinceTurnMs < FL ? this.waiting = {
          turn: "out",
          transition: FF
        } : (this.waiting = null, this.startOut(FF))
      }
      fadeIn(FF) {
        this.isGoingOut() ? this.sinceTurnMs < FL ? this.waiting = {
          turn: "in",
          minMs: FF
        } : (this.waiting = null, this.startIn(FF)) : this.waiting = null
      }
      advance(FF) {
        const LF = this.waiting;
        if (null === LF) return this.step(FF);
        const yF = FL - this.sinceTurnMs;
        if (yF > FF) return this.step(FF);
        const EF = this.step(yF);
        return this.waiting = null, "out" === LF.turn ? this.startOut(LF.transition) : this.startIn(LF.minMs), this.step(FF - yF) || EF
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(FF) {
        ("in" === this.phase || null === this.phase && this.clearMs < FL) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = FF.colour), this.outMs = FF.outMs, this.holdMs = FF.holdMs, this.inMs = FF.inMs
      }
      startIn(FF) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(FF, this.inMs)
      }
      step(FF) {
        const LF = this.screen;
        this.sinceTurnMs += FF, null === this.phase && (this.clearMs += FF);
        let yF = !1,
          EF = FF;
        if ("out" === this.phase) {
          const VF = (1 - LF.alpha) * this.outMs;
          if (LF.alpha = JL(LF.alpha, 1, FF, this.outMs), LF.alpha < 1) return !1;
          this.phase = "hold", this.bK = 0, EF = Math.max(0, FF - VF), yF = !0
        }
        let VF = FF;
        if ("hold" === this.phase) {
          this.bK += EF;
          const FF = Math.min(this.bK - this.holdMs, this.sinceTurnMs - FL);
          if (FF < 0 || yF) return yF;
          this.phase = "in", this.sinceTurnMs = FF, VF = FF
        }
        return "in" === this.phase && (LF.alpha = JL(LF.alpha, 0, VF, this.inMs), LF.alpha <= 0 && (this.phase = null, this.clearMs = 0)), yF
      }
    }
    const eL = {
      rK: 0,
      GK: 0
    };

    function bL(FF, LF) {
      return LF[0] = FF[0], LF[1] = FF[1], LF[2] = FF[2], LF
    }

    function vL(FF, LF) {
      return bL(FF.position, LF.position), LF.heading = FF.heading, LF.pitch = FF.pitch, LF.fov = FF.fov, LF
    }

    function QL(FF, LF) {
      return Array.isArray(FF) && FF.length === LF && FF.every(Number.isFinite)
    }

    function ML(FF) {
      return QL(FF.position, 3) && Number.isFinite(FF.heading) && Number.isFinite(FF.pitch) && Number.isFinite(FF.fov)
    }
    const wL = zF,
      aL = oF,
      RL = BF;

    function qL(FF, LF, yF, EF) {
      return Number.isFinite(FF) ? Math.min(yF, Math.max(LF, FF)) : EF
    }

    function gL(FF, LF, yF) {
      return void 0 !== FF && Number.isFinite(FF) ? Math.min(yF, Math.max(LF, FF)) : void 0
    }

    function fL(FF) {
      const LF = uL;
      return [Math.min(LF, Math.max(-LF, FF[0])), Math.min(LF, Math.max(-LF, FF[1])), Math.min(LF, Math.max(-LF, FF[2]))]
    }

    function tL(FF) {
      return "string" === typeof FF ? FF : QL(FF, 3) ? fL(FF) : void 0
    }
    const XL = new RegExp("^-[1-9][0-9]*$");

    function kL(FF) {
      return "string" === typeof FF && XL.test(FF)
    }

    function PL(FF) {
      const LF = [];
      if (!Array.isArray(FF)) return LF;
      for (const yF of FF.slice(0, VL)) {
        const FF = tL(yF);
        void 0 === FF || "string" === typeof FF && !kL(FF) || LF.push(FF)
      }
      return LF
    }

    function nL(FF) {
      if (!QL(FF, 3)) return;
      const LF = Math.max(Math.abs(FF[0]), Math.abs(FF[1]), Math.abs(FF[2])),
        yF = Math.hypot(FF[0] / LF, FF[1] / LF, FF[2] / LF);
      return 0 === LF || LF * yF < HL ? void 0 : [FF[0] / LF / yF, FF[1] / LF / yF, FF[2] / LF / yF]
    }

    function IL(FF) {
      if (void 0 !== FF) return "string" === typeof FF ? wL.includes(FF) ? FF : void 0 : QL(FF, 4) ? [qL(FF[0], 0, 1, 0), qL(FF[1], NL, rL, 0), qL(FF[2], 0, 1, 1), qL(FF[3], NL, rL, 1)] : "linear"
    }

    function DL(FF) {
      if (FF) return {
        maxYaw: qL(FF.maxYaw, 0, LL, 0),
        maxPitch: qL(FF.maxPitch, 0, LL, 0),
        returnMs: gL(FF.returnMs, 0, TF)
      }
    }
    const WL = new RegExp("^#[0-9a-fA-F]{6}$");

    function KL(FF) {
      var LF;
      if ("object" !== typeof FF || null === FF) return;
      const yF = iF,
        EF = dF;
      return {
        colour: "string" === typeof FF.colour && WL.test(FF.colour) ? FF.colour : AL,
        outMs: qL(FF.outMs, EF, yF, EF),
        holdMs: qL(null !== (LF = FF.holdMs) && void 0 !== LF ? LF : 0, 0, yF, 0),
        inMs: qL(FF.inMs, EF, yF, EF)
      }
    }

    function cL(FF) {
      return !0 === FF || void 0
    }

    function mL(FF) {
      if ("object" !== typeof FF || null === FF) return !1;
      const LF = FF.lookAt;
      return Number.isFinite(FF.timeMs) && QL(FF.position, 3) && (void 0 === LF || "string" === typeof LF || QL(LF, 3))
    }

    function hL(FF) {
      return {
        ...FF,
        timeMs: qL(FF.timeMs, 0, EL, 0),
        position: fL(FF.position),
        lookAt: tL(FF.lookAt),
        lookDirection: nL(FF.lookDirection),
        fov: gL(FF.fov, OF, jF),
        easing: IL(FF.easing)
      }
    }

    function zL(FF) {
      const LF = [];
      if (!Array.isArray(FF)) return LF;
      for (const yF of FF.slice(0, yL)) {
        if (!mL(yF)) continue;
        const FF = hL(yF);
        (0 === LF.length || FF.timeMs > LF[LF.length - 1].timeMs) && LF.push(FF)
      }
      return LF
    }
    var BL = yF(42796),
      oL = yF(42312);

    function sL(FF, LF) {
      for (let yF = 0; yF < LF.length; yF++) LF[yF] = FF[yF]
    }

    function SL(FF, LF) {
      var yF;
      return null !== (yF = FF.fov) && void 0 !== yF ? yF : LF.getDefaultFov()
    }

    function lL(FF, LF, yF, EF, VF) {
      const UF = 2 / EF,
        ZF = Math.exp(-UF * VF);
      for (let pF = 0; pF < FF.length; pF++) {
        const EF = FF[pF] - yF[pF],
          uF = (LF[pF] + UF * EF) * VF;
        FF[pF] = yF[pF] + (EF + uF) * ZF, LF[pF] = (LF[pF] - UF * uF) * ZF
      }
    }
    class OL {
      constructor(FF, LF, yF, EF) {
        var VF, UF, ZF, pF, uF;
        this.settings = FF, this.zr = LF, this.targets = yF, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.eD = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, hF.q)((0, mF.h)(null !== (VF = FF.viewHeading) && void 0 !== VF ? VF : 0)),
          pitch: (0, hF.k)((0, mF.h)(null !== (UF = FF.viewElevation) && void 0 !== UF ? UF : 45))
        }, this.closestDistance = null !== (ZF = FF.closestDistance) && void 0 !== ZF ? ZF : Math.min(6, null !== (pF = FF.furthestDistance) && void 0 !== pF ? pF : 1 / 0), this.furthestDistance = null !== (uF = FF.furthestDistance) && void 0 !== uF ? uF : Math.max(64, this.closestDistance);
        const HF = (0, hF.i)(this.base.heading, this.base.pitch, this.forward),
          NF = EF.position,
          rF = this.closestDistance;
        this.goal = [NF[0] + HF[0] * rF, NF[1] + HF[1] * rF, NF[2] + HF[2] * rF, rF, this.base.heading, this.base.pitch]
      }
      update(FF, LF, yF) {
        var EF, VF;
        this.placeGoal(null !== (EF = this.settings.fov) && void 0 !== EF ? EF : this.zr.getBaseFov()), this.goal[4] = (0, hF.u)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const UF = null !== (VF = this.settings.smoothMs) && void 0 !== VF ? VF : 400;
        !this.started || UF < 1 ? (sL(this.goal, this.smoothed), this.eD.fill(0), this.started = !0) : lL(this.smoothed, this.eD, this.goal, UF, FF), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, hF.k)(this.smoothed[5]), LF.apply(this.angles, yF);
        const ZF = (0, hF.i)(yF.heading, yF.pitch, this.forward);
        for (let pF = 0; pF < 3; pF++) yF.position[pF] = this.smoothed[pF] - ZF[pF] * this.smoothed[3];
        yF.fov = SL(this.settings, this.zr)
      }
      continueFrom(FF) {
        FF instanceof OL && (sL(FF.goal, this.goal), sL(FF.smoothed, this.smoothed), sL(FF.eD, this.eD), this.framedTargets = FF.framedTargets, this.started = FF.started)
      }
      reset() {
        this.eD.fill(0), this.started = !1
      }
      placeGoal(FF) {
        var LF;
        let yF = 0;
        for (const HF of this.settings.targets) {
          const FF = this.targets.currentAimPoint(HF);
          FF && bL(FF, this.pointAt(yF++))
        }
        if (yF > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const FF = this.targets.aimPoint(this.zr.localPlayerId);
          FF && bL(FF, this.pointAt(yF++))
        }
        const EF = this.goal;
        if (0 === yF) return void(EF[3] = this.withinDistances(EF[3]));
        for (let HF = 0; HF < 3; HF++) {
          let FF = 1 / 0,
            LF = -1 / 0;
          for (let EF = 0; EF < yF; EF++) FF = Math.min(FF, this.points[EF][HF]), LF = Math.max(LF, this.points[EF][HF]);
          EF[HF] = (FF + LF) / 2
        }
        let VF = 0;
        for (let HF = 0; HF < yF; HF++) {
          const FF = this.points[HF];
          VF = Math.max(VF, Math.hypot(FF[0] - EF[0], FF[1] - EF[1], FF[2] - EF[2]))
        }
        const UF = Math.tan((0, mF.h)(FF) / 2),
          ZF = Math.atan(UF * (!0 === this.settings.letterbox ? oL.f : 1)),
          pF = Math.atan(UF * this.zr.getAspectRatio()),
          uF = (VF + (null !== (LF = this.settings.padding) && void 0 !== LF ? LF : 2)) / Math.sin(Math.min(ZF, pF));
        EF[3] = this.withinDistances(uF)
      }
      withinDistances(FF) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, FF))
      }
      pointAt(FF) {
        return FF === this.points.length && this.points.push([0, 0, 0]), this.points[FF]
      }
    }
    class jL {
      constructor(FF) {
        this.limits = FF, this.yawOffset = 0, this.pitchOffset = 0, this.pB = 0, this.pointedAt = null
      }
      continueFrom(FF) {
        this.limits && (this.yawOffset = FF.yawOffset, this.pitchOffset = FF.pitchOffset, this.pB = FF.pB)
      }
      update(FF, LF) {
        const yF = this.limits;
        if (!yF) return;
        const EF = Number.isFinite(LF.rK) ? LF.rK : 0,
          VF = Number.isFinite(LF.GK) ? LF.GK : 0;
        if (LF.pointedAt) this.pB = 0, this.pointedAt = {
          heading: LF.pointedAt.heading,
          pitch: LF.pointedAt.pitch
        };
        else if (0 !== EF || 0 !== VF) this.pB = 0, this.yawOffset += EF, this.pitchOffset += VF;
        else {
          const LF = Math.max(0, this.pB + FF - 200) - Math.max(0, this.pB - 200);
          if (this.pB += FF, void 0 !== yF.returnMs && LF > 0) {
            const FF = yF.returnMs > 0 ? Math.exp(-3 * LF / yF.returnMs) : 0;
            this.yawOffset *= FF, this.pitchOffset *= FF
          }
        }
        this.clampOffsets(yF)
      }
      clampOffsets(FF) {
        if (FF.maxYaw >= 180) this.yawOffset = (0, hF.t)(0, this.yawOffset);
        else {
          const LF = (0, mF.h)(FF.maxYaw);
          this.yawOffset = Math.max(-LF, Math.min(LF, this.yawOffset))
        }
        const LF = (0, mF.h)(FF.maxPitch);
        this.pitchOffset = Math.max(-LF, Math.min(LF, this.pitchOffset))
      }
      apply(FF, LF) {
        this.pointedAt && this.limits && (this.yawOffset = (0, hF.t)(FF.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - FF.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const yF = (0, hF.k)(FF.pitch + this.pitchOffset);
        this.pitchOffset = yF - FF.pitch, LF.heading = (0, hF.q)(FF.heading + this.yawOffset), LF.pitch = yF
      }
      unapply(FF, LF) {
        LF.heading = (0, hF.q)(FF.heading - this.yawOffset), LF.pitch = (0, hF.k)(FF.pitch - this.pitchOffset)
      }
    }
    const YL = 1e-6;

    function xL(FF) {
      return Math.sqrt(FF[0] * FF[0] + FF[1] * FF[1] + FF[2] * FF[2])
    }

    function TL(FF, LF, yF, EF, VF) {
      const UF = VF * VF,
        ZF = UF * VF;
      return (2 * ZF - 3 * UF + 1) * FF + (ZF - 2 * UF + VF) * LF + (-2 * ZF + 3 * UF) * yF + (ZF - UF) * EF
    }

    function iL(FF, LF, yF, EF, VF) {
      const UF = VF * VF;
      return (6 * UF - 6 * VF) * FF + (3 * UF - 4 * VF + 1) * LF + (-6 * UF + 6 * VF) * yF + (3 * UF - 2 * VF) * EF
    }

    function dL(FF, LF) {
      const yF = LF[0] - FF[0],
        EF = LF[1] - FF[1],
        VF = LF[2] - FF[2];
      return Math.sqrt(yF * yF + EF * EF + VF * VF)
    }

    function Fy(FF, LF, yF, EF, VF, UF) {
      for (let ZF = 0; ZF < 3; ZF++) UF[ZF] = VF ? FF[ZF] * EF : yF[ZF] - LF[ZF];
      return VF && function(FF, LF) {
        const yF = xL(FF);
        if (yF > LF) {
          const EF = LF / yF;
          FF[0] *= EF, FF[1] *= EF, FF[2] *= EF
        }
      }(UF, 3 * dL(LF, yF)), UF
    }

    function Ly(FF, LF, yF, EF) {
      for (let VF = 0; VF < 3; VF++) EF[VF] = 6 * (LF[VF] - FF[VF]) - 2 * yF[VF];
      if (xL(EF) < YL)
        for (let VF = 0; VF < 3; VF++) EF[VF] = LF[VF] - FF[VF];
      return EF
    }

    function yy(FF, LF) {
      return [2 * LF[0] - FF[0], 2 * LF[1] - FF[1], 2 * LF[2] - FF[2]]
    }

    function Ey(FF, LF, yF, EF, VF, UF, ZF) {
      if (!UF && !ZF) return 0;
      const pF = UF ? FF : 2 * LF - yF,
        uF = ZF ? yF : 2 * LF - FF,
        HF = UF ? EF : VF,
        NF = ZF ? VF : EF,
        rF = (LF - pF) / HF,
        AF = (uF - LF) / NF;
      if (rF * AF <= 0) return 0;
      const CF = (uF - pF) / (HF + NF),
        JF = 3 * Math.min(Math.abs(rF), Math.abs(AF));
      return Math.max(-JF, Math.min(JF, CF))
    }

    function Vy(FF, LF, yF, EF, VF, UF, ZF) {
      const {
        u: pF,
        segmentMs: uF
      } = FF;
      if (!FF.curved) return yF + (EF - yF) * pF;
      return TL(yF, Ey(LF, yF, EF, FF.beforeMs, uF, UF, !0) * uF, EF, Ey(yF, EF, VF, uF, FF.afterMs, !0, ZF) * uF, pF)
    }

    function Uy(FF) {
      return Math.abs(FF.pitch) >= hF.b
    }
    class Zy {
      constructor(FF, LF, yF, EF, VF) {
        this.nodes = FF, this.prevNodes = yF, this.nextNodes = EF, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = FF.map(((FF, yF) => this.nodeTangent(LF, VF, yF)))
      }
      sample(FF, LF, yF) {
        const {
          index: EF,
          toIndex: VF,
          segmentMs: UF,
          curved: ZF
        } = FF, pF = this.fromAngles, uF = this.toAngles, HF = this.nodeAngles(EF, yF.position, LF, pF), NF = this.nodeAngles(VF, yF.position, LF, uF);
        if (UF > 0 && "aim" !== HF && "aim" !== NF && this.liveTangent(FF, pF)) return yF.heading = (0, hF.q)(pF.heading), void(yF.pitch = pF.pitch);
        if ("none" === HF && "none" === NF) return;
        !ZF && UF > 0 && ("tangent" === HF && this.liveTangent(FF, pF), "tangent" === NF && this.liveTangent(FF, uF)), "none" === HF ? (0, hF.l)(uF, pF) : "none" === NF && (0, hF.l)(pF, uF);
        const rF = ZF && FF.beforeIndex >= 0 && "none" !== this.nodeAngles(FF.beforeIndex, yF.position, LF, this.beforeAngles),
          AF = ZF && FF.afterIndex >= 0 && "none" !== this.nodeAngles(FF.afterIndex, yF.position, LF, this.afterAngles),
          CF = (0, hF.u)(pF.heading, uF.heading),
          JF = Vy(FF, rF ? (0, hF.u)(pF.heading, this.beforeAngles.heading) : 0, pF.heading, CF, AF ? (0, hF.u)(CF, this.afterAngles.heading) : 0, rF, AF);
        yF.heading = (0, hF.q)(JF), yF.pitch = (0, hF.k)(Vy(FF, this.beforeAngles.pitch, pF.pitch, uF.pitch, this.afterAngles.pitch, rF, AF))
      }
      nodeAngles(FF, LF, yF, EF) {
        const VF = this.rawNodeAngles(FF, LF, yF, EF);
        return "none" !== VF && Uy(EF) && !this.borrowHeading(this.prevNodes[FF], LF, yF, EF) && this.borrowHeading(this.nextNodes[FF], LF, yF, EF), VF
      }
      borrowHeading(FF, LF, yF, EF) {
        const VF = this.borrowedAngles;
        return !(FF < 0 || "none" === this.rawNodeAngles(FF, LF, yF, VF) || Uy(VF)) && (EF.heading = VF.heading, !0)
      }
      rawNodeAngles(FF, LF, yF, EF) {
        const VF = this.nodes[FF].keyframe;
        if (VF.lookDirection) return (0, hF.n)(VF.lookDirection, EF), "aim";
        if (void 0 !== VF.lookAt) {
          const FF = yF(VF.lookAt);
          if (FF) return (0, hF.p)(LF, FF, EF), "aim"
        }
        const UF = this.tangents[FF];
        return UF ? ((0, hF.l)(UF, EF), "tangent") : "none"
      }
      liveTangent(FF, LF) {
        const yF = this.nodes[FF.index].position,
          EF = this.nodes[FF.toIndex].position,
          VF = this.derivative;
        for (let UF = 0; UF < 3; UF++) VF[UF] = iL(yF[UF], FF.fromTangent[UF], EF[UF], FF.toTangent[UF], FF.u);
        return xL(VF) > 1e-9 ? ((0, hF.n)(VF, LF), !0) : !(dL(yF, EF) < YL) && ((0, hF.n)(Ly(yF, EF, FF.u < .5 ? FF.toTangent : FF.fromTangent, VF), LF), !0)
      }
      nodeTangent(FF, LF, yF) {
        var EF;
        const VF = FF[yF];
        if (xL(VF) > 1e-9) return (0, hF.n)(VF, {
          heading: 0,
          pitch: 0
        });
        const UF = null !== (EF = this.restDirectionTo(yF, yF + 1, FF, LF)) && void 0 !== EF ? EF : this.restDirectionTo(yF, yF - 1, FF, LF);
        return UF ? (0, hF.n)(UF, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(FF, LF, yF, EF) {
        const VF = this.nodes[FF],
          UF = this.nodes[LF];
        if (!UF || dL(VF.position, UF.position) < YL) return null;
        const [ZF, pF] = LF > FF ? [VF, UF] : [UF, VF], uF = Fy(yF[LF], ZF.position, pF.position, pF.timeMs - ZF.timeMs, EF, [0, 0, 0]);
        return Ly(ZF.position, pF.position, uF, [0, 0, 0])
      }
    }

    function py(FF, LF) {
      const yF = FF.lookDirection || LF.lookDirection ? function(FF, LF) {
        if (!FF || !LF) return FF === LF;
        const yF = xL(FF),
          EF = xL(LF);
        return Math.hypot(FF[0] / yF - LF[0] / EF, FF[1] / yF - LF[1] / EF, FF[2] / yF - LF[2] / EF) < YL
      }(FF.lookDirection, LF.lookDirection) : (EF = FF.lookAt, VF = LF.lookAt, "object" !== typeof EF || "object" !== typeof VF ? EF === VF : dL(EF, VF) < YL);
      var EF, VF;
      return dL(FF.position, LF.position) < YL && FF.fov === LF.fov && yF
    }
    class uy {
      constructor(FF, LF, yF) {
        if (this.smooth = LF, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === FF.length) throw new Error("A camera path needs at least one keyframe");
        for (let ZF = 1; ZF < FF.length; ZF++)
          if (!(FF[ZF].timeMs > FF[ZF - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = FF.map((FF => {
          var LF;
          return {
            timeMs: FF.timeMs,
            position: [...FF.position],
            keyframe: FF,
            easing: (0, CL.r)(null !== (LF = FF.easing) && void 0 !== LF ? LF : "linear")
          }
        }));
        const EF = this.nodes[0],
          VF = this.nodes[this.nodes.length - 1],
          UF = yF && this.nodes.length > 1;
        UF && !py(EF.keyframe, VF.keyframe) && this.nodes.push({
          ...EF,
          timeMs: VF.timeMs + (VF.timeMs - EF.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = UF ? this.nodes[this.nodes.length - 1].timeMs - EF.timeMs : 0, this.prevNodes = this.nodes.map(((FF, LF) => this.neighbour(LF, -1))), this.nextNodes = this.nodes.map(((FF, LF) => this.neighbour(LF, 1))), this.prevGaps = this.prevNodes.map(((FF, LF) => FF >= 0 ? this.gapMs(LF, -1) : 0)), this.nextGaps = this.nextNodes.map(((FF, LF) => FF >= 0 ? this.gapMs(LF, 1) : 0)), this.velocities = this.nodes.map(((FF, LF) => {
          const yF = this.prevNodes[LF],
            EF = this.nextNodes[LF];
          return function(FF, LF, yF, EF, VF, UF) {
            if (UF[0] = 0, UF[1] = 0, UF[2] = 0, !FF && !yF) return UF;
            const ZF = null !== FF && void 0 !== FF ? FF : yy(null !== yF && void 0 !== yF ? yF : LF, LF),
              pF = null !== yF && void 0 !== yF ? yF : yy(null !== FF && void 0 !== FF ? FF : LF, LF),
              uF = FF ? EF : VF,
              HF = yF ? VF : EF,
              NF = dL(ZF, LF),
              rF = dL(LF, pF);
            if (NF < YL || rF < YL) return UF;
            const AF = Math.sqrt(NF),
              CF = Math.sqrt(rF),
              JF = (AF + CF) / (uF + HF);
            for (let GF = 0; GF < 3; GF++) {
              const FF = (LF[GF] - ZF[GF]) / AF - (pF[GF] - ZF[GF]) / (AF + CF) + (pF[GF] - LF[GF]) / CF;
              UF[GF] = FF * JF
            }
            return UF
          }(yF >= 0 ? this.nodes[yF].position : null, FF.position, EF >= 0 ? this.nodes[EF].position : null, this.prevGaps[LF], this.nextGaps[LF], [0, 0, 0])
        })), this.aim = new Zy(this.nodes, this.velocities, this.prevNodes, this.nextNodes, LF)
      }
      sample(FF, LF, yF, EF) {
        const VF = this.findSegment(this.pathTime(FF));
        this.samplePosition(VF, EF.position), this.aim.sample(VF, LF, EF);
        const {
          beforeIndex: UF,
          afterIndex: ZF
        } = VF;
        EF.fov = Vy(VF, UF >= 0 ? this.fovAt(UF, yF) : 0, this.fovAt(VF.index, yF), this.fovAt(VF.toIndex, yF), ZF >= 0 ? this.fovAt(ZF, yF) : 0, UF >= 0, ZF >= 0)
      }
      pathTime(FF) {
        const LF = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || FF <= LF) return FF;
        const yF = FF - LF;
        return LF + yF - this.loopMs * Math.floor(yF / this.loopMs)
      }
      findSegment(FF) {
        const LF = this.nodes,
          yF = this.segment;
        let EF = yF.index;
        for (FF < LF[EF].timeMs && (EF = 0); EF < LF.length - 2 && LF[EF + 1].timeMs <= FF;) EF++;
        const VF = Math.min(EF + 1, LF.length - 1),
          UF = LF[VF].timeMs - LF[EF].timeMs;
        return yF.index = EF, yF.toIndex = VF, yF.segmentMs = UF, yF.u = UF > 0 ? (0, CL.n)((FF - LF[EF].timeMs) / UF, LF[EF].easing) : 1, yF.curved = this.smooth && UF > 0, yF.beforeIndex = this.prevNodes[EF], yF.afterIndex = this.nextNodes[VF], yF.beforeMs = this.prevGaps[EF], yF.afterMs = this.nextGaps[VF], yF
      }
      samplePosition(FF, LF) {
        const {
          fromTangent: yF,
          toTangent: EF,
          curved: VF
        } = FF, UF = this.nodes[FF.index].position, ZF = this.nodes[FF.toIndex].position;
        Fy(this.velocities[FF.index], UF, ZF, FF.segmentMs, VF, yF), Fy(this.velocities[FF.toIndex], UF, ZF, FF.segmentMs, VF, EF);
        const pF = FF.u;
        for (let uF = 0; uF < 3; uF++) LF[uF] = VF ? TL(UF[uF], yF[uF], ZF[uF], EF[uF], pF) : UF[uF] + (ZF[uF] - UF[uF]) * pF
      }
      fovAt(FF, LF) {
        var yF;
        return null !== (yF = this.nodes[FF].keyframe.fov) && void 0 !== yF ? yF : LF
      }
      neighbour(FF, LF) {
        const yF = this.nodes.length - 1,
          EF = FF + LF;
        return EF >= 0 && EF <= yF ? EF : this.loopMs <= 0 || yF < 2 ? -1 : EF < 0 ? yF - 1 : 1
      }
      gapMs(FF, LF) {
        const yF = this.nodes.length - 1;
        if (1 === LF) {
          const LF = FF === yF ? 0 : FF;
          return this.nodes[LF + 1].timeMs - this.nodes[LF].timeMs
        }
        const EF = 0 === FF ? yF : FF;
        return this.nodes[EF].timeMs - this.nodes[EF - 1].timeMs
      }
    }

    function Hy(FF, LF, yF) {
      return null !== yF && Number.isFinite(yF) ? (FF.set(LF, yF), yF) : FF.get(LF)
    }
    class Ny {
      constructor(FF) {
        this.zr = FF, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = LF => FF.getEntityPosition(LF), this.readAimPoint = LF => FF.getEntityAimPoint(LF)
      }
      aimPoint(FF) {
        return "string" !== typeof FF ? QL(FF, 3) ? FF : null : this.resolve(FF, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(FF) {
        const LF = "string" === typeof FF ? this.zr.getEntityAimPoint(FF) : FF;
        return LF && QL(LF, 3) ? LF : null
      }
      feetPosition(FF) {
        return this.resolve(FF, this.readFeet, this.lastFeet)
      }
      heading(FF) {
        const LF = Hy(this.lastHeadings, FF, this.zr.getEntityHeading(FF));
        return void 0 !== LF ? LF : FF === this.zr.localPlayerId ? 0 : this.heading(this.zr.localPlayerId)
      }
      pitch(FF) {
        var LF;
        return null !== (LF = Hy(this.lastPitches, FF, this.zr.getEntityPitch(FF))) && void 0 !== LF ? LF : 0
      }
      lookHeading(FF) {
        var LF;
        return null !== (LF = Hy(this.lastLookHeadings, FF, this.zr.getEntityLookHeading(FF))) && void 0 !== LF ? LF : this.heading(FF)
      }
      resolve(FF, LF, yF) {
        const EF = LF(FF);
        let VF = yF.get(FF);
        return EF && QL(EF, 3) ? (VF || (VF = [0, 0, 0], yF.set(FF, VF)), VF[0] = EF[0], VF[1] = EF[1], VF[2] = EF[2], VF) : VF || (FF === this.zr.localPlayerId ? null : this.resolve(this.zr.localPlayerId, LF, yF))
      }
    }
    const ry = 20 * Math.PI / 180,
      Ay = Math.cos(ry);
    class Cy {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(FF, LF, yF, EF) {
        this.advance(EF);
        const VF = this.slice;
        FF < LF && (FF < this.nearest[VF] || !this.holdsAlong(VF, yF)) && (this.nearest[VF] = FF, this.nearestDir.set(yF, 3 * VF));
        let UF = Math.min(FF, LF);
        for (let uF = 0; uF < 8; uF++) this.nearest[uF] < UF && this.holdsAlong(uF, yF) && (UF = this.nearest[uF]);
        const ZF = this.distance,
          pF = ZF < 0 || UF <= ZF ? UF : UF + (ZF - UF) * Math.exp(-EF / 150);
        return LF - pF < .001 ? (this.reset(), LF) : (this.distance = pF, pF)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      KLF(FF) {
        this.distance = FF.distance, this.nearest.set(FF.nearest), this.nearestDir.set(FF.nearestDir), this.slice = FF.slice, this.sliceLeftMs = FF.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(FF, LF) {
        const yF = 3 * FF;
        return LF[0] * this.nearestDir[yF] + LF[1] * this.nearestDir[yF + 1] + LF[2] * this.nearestDir[yF + 2] >= Ay
      }
      advance(FF) {
        if (FF >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= FF; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function Jy(FF) {
      return {
        heading: FF.heading,
        pitch: FF.pitch
      }
    }

    function Gy(FF, LF) {
      Number.isFinite(FF.heading) && Number.isFinite(FF.pitch) || (0, hF.l)(LF, FF)
    }

    function ey(FF, LF, yF, EF, VF) {
      if (LF) return void(0, hF.n)(LF, VF);
      const UF = EF.aimPoint(yF);
      UF && (0, hF.p)(FF, UF, VF)
    }
    class by {
      constructor(FF, LF, yF, EF) {
        this.settings = FF, this.zr = LF, this.targets = yF, this.base = void 0, this.base = Jy(EF)
      }
      update(FF, LF, yF) {
        var EF;
        const VF = this.settings;
        bL(VF.position, yF.position), ey(VF.position, VF.lookDirection, null !== (EF = VF.lookAt) && void 0 !== EF ? EF : this.zr.localPlayerId, this.targets, this.base), LF.apply(this.base, yF), yF.fov = SL(VF, this.zr)
      }
      continueFrom(FF) {
        FF instanceof by && (0, hF.l)(FF.base, this.base)
      }
      reset(FF) {
        Gy(this.base, FF)
      }
    }
    class vy {
      constructor(FF, LF, yF, EF) {
        this.settings = FF, this.zr = LF, this.targets = yF, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.eD = [0, 0, 0], this.started = !1, this.pull = new Cy, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new BL.e, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = Jy(EF), this.goal = [...EF.position]
      }
      update(FF, LF, yF, EF) {
        var VF, UF;
        const ZF = this.settings,
          pF = null !== (VF = ZF.target) && void 0 !== VF ? VF : this.zr.localPlayerId,
          uF = this.targets.feetPosition(pF),
          HF = "eye" === ZF.anchor,
          NF = HF && !ZF.lookDirection && void 0 === ZF.lookAt;
        this.drag.update(EF);
        let rF = !1;
        var AF, CF;
        uF && (rF = this.foundFeet && dL(this.lastFeet, uF) > 32 + .1 * FF, bL(uF, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (AF = HF ? this.targets.aimPoint(pF) : null) && void 0 !== AF ? AF : uF, pF), NF || this.drag.orbit(this.goal, null !== (CF = this.targets.aimPoint(pF)) && void 0 !== CF ? CF : uF));
        const JF = null !== (UF = ZF.smoothMs) && void 0 !== UF ? UF : 0;
        !this.started || JF < 1 || rF ? (bL(this.goal, this.smoothed), this.eD.fill(0), this.started = !0) : lL(this.smoothed, this.eD, this.goal, JF, FF), rF && this.pull.reset(), bL(this.smoothed, yF.position);
        const GF = !0 === ZF.avoidTerrain ? this.pullIn(pF, FF, yF) : 1;
        let eF = this.goal;
        if ("target" === ZF.offsetSpace) eF = yF.position;
        else if (GF < 1) {
          eF = this.aimOrigin;
          for (let FF = 0; FF < 3; FF++) eF[FF] = yF.position[FF] + (this.goal[FF] - this.smoothed[FF]) * GF
        }
        if (NF) {
          const LF = this.targets.lookHeading(pF),
            yF = this.targets.pitch(pF),
            EF = 1 - Math.exp(-FF / 50),
            VF = (0, hF.q)(this.eyeHeading + (0, hF.t)(this.eyeHeading, LF) * EF),
            UF = this.eyePitch + (yF - this.eyePitch) * EF,
            ZF = pF !== this.zr.localPlayerId && Number.isFinite(VF) && Number.isFinite(UF) && !rF;
          this.eyeHeading = ZF ? VF : (0, hF.q)(LF), this.eyePitch = ZF ? UF : yF, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var bF;
          this.eyeHeading = NaN, this.eyePitch = NaN, ey(eF, ZF.lookDirection, null !== (bF = ZF.lookAt) && void 0 !== bF ? bF : pF, this.targets, this.base)
        }
        LF.apply(NF && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, yF), yF.fov = SL(ZF, this.zr)
      }
      continueFrom(FF) {
        FF instanceof vy && SF(FF.settings.target, this.settings.target) && ((0, hF.l)(FF.base, this.base), bL(FF.goal, this.goal), bL(FF.lastFeet, this.lastFeet), this.foundFeet = FF.foundFeet, bL(FF.smoothed, this.smoothed), bL(FF.eD, this.eD), this.started = FF.started, this.eyeHeading = FF.eyeHeading, this.eyePitch = FF.eyePitch, FF.settings.anchor === this.settings.anchor && this.drag.KLF(FF.drag), !0 === FF.settings.avoidTerrain && this.pull.KLF(FF.pull))
      }
      reset(FF) {
        Gy(this.base, FF), this.eD.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(FF, LF, yF) {
        const EF = this.targets.aimPoint(FF),
          VF = yF.position,
          UF = EF ? dL(EF, VF) : NaN;
        if (!EF || !(UF > 0)) return this.pull.reset(), 1;
        const ZF = this.toCamera;
        for (let uF = 0; uF < 3; uF++) ZF[uF] = (VF[uF] - EF[uF]) / UF;
        const pF = this.pull.update(function(FF, LF, yF, EF) {
          const VF = FF.raycastTerrain(LF, yF, EF);
          return null !== VF && Number.isFinite(VF) ? Math.min(EF, Math.max(0, VF - .2)) : EF
        }(this.zr, EF, ZF, UF), UF, ZF, LF);
        if (pF >= UF) return 1;
        for (let uF = 0; uF < 3; uF++) VF[uF] = EF[uF] + ZF[uF] * pF;
        return pF / UF
      }
      placeGoal(FF, LF) {
        const yF = this.settings.offset;
        let EF = yF[0],
          VF = yF[2];
        if ("target" === this.settings.offsetSpace) {
          const FF = this.targets.heading(LF),
            UF = Math.cos(FF),
            ZF = Math.sin(FF);
          EF = yF[0] * UF + yF[2] * ZF, VF = -yF[0] * ZF + yF[2] * UF
        }
        this.goal[0] = FF[0] + EF, this.goal[1] = FF[1] + yF[1], this.goal[2] = FF[2] + VF
      }
    }
    class Qy {
      constructor(FF, LF, yF, EF) {
        var VF, UF;
        this.settings = FF, this.zr = LF, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = FF.keyframes.length > 0 ? new uy(FF.keyframes, null === (VF = FF.smooth) || void 0 === VF || VF, null !== (UF = FF.loop) && void 0 !== UF && UF) : null, this.base = vL(EF, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = FF => yF.aimPoint(FF)
      }
      update(FF, LF, yF) {
        this.elapsedMs += FF;
        const EF = SL(this.settings, this.zr);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, EF, this.base) : this.base.fov = EF, bL(this.base.position, yF.position), yF.fov = this.base.fov, LF.apply(this.base, yF)
      }
      continueFrom(FF) {
        FF instanceof Qy && SF(FF.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = FF.elapsedMs, vL(FF.base, this.base))
      }
      reset(FF) {
        Gy(this.base, FF), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function My(FF, LF) {
      return function(FF, LF) {
        return SF(FF, LF, sF)
      }(FF, LF)
    }
    class wy {
      constructor(FF, LF, yF) {
        var EF;
        this.settings = FF, this.zr = LF, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const VF = null !== yF && yF.settings.mode === FF.mode,
          UF = VF ? yF.pose : LF.getDefaultPose();
        this.pose = vL(UF, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = vL(VF ? yF.lastGoodPose : UF, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new jL(FF.playerLook), this.targets = null !== (EF = null === yF || void 0 === yF ? void 0 : yF.targets) && void 0 !== EF ? EF : new Ny(LF);
        const ZF = vL(UF, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        VF && yF.look.unapply(ZF, ZF), this.mode = function(FF, LF, yF, EF) {
          switch (FF.mode) {
            case "fixed":
              return new by(FF, LF, yF, EF);
            case "follow":
              return new vy(FF, LF, yF, EF);
            case "path":
              return new Qy(FF, LF, yF, EF);
            case "frame":
              return new OL(FF, LF, yF, EF)
          }
        }(FF, LF, this.targets, ZF), VF && (this.look.continueFrom(yF.look), this.mode.continueFrom(yF.mode))
      }
      update(FF, LF) {
        return this.look.update(FF, LF), this.mode.update(FF, this.look, this.pose, LF), ML(this.pose) ? vL(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), vL(this.lastGoodPose, this.pose), this.mode.reset(ML(this.lastGoodPose) ? this.lastGoodPose : this.zr.getDefaultPose())), this.pose
      }
    }

    function ay(FF) {
      return [0, 0, FF[2], FF[3]]
    }
    class Ry {
      constructor(FF) {
        this.zr = FF, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new GL, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(FF) {
        const LF = function(FF) {
          if ("object" !== typeof FF || null === FF) return {
            mode: "default"
          };
          const LF = {
              blendInMs: gL(FF.blendInMs, 0, lF),
              blendEasing: IL(FF.blendEasing),
              transition: KL(FF.transition),
              letterbox: cL(FF.letterbox),
              hideHud: cL(FF.hideHud)
            },
            yF = {
              mode: "default",
              ...LF
            };
          if ("default" === FF.mode || "fixed" === FF.mode && !QL(FF.position, 3)) return yF;
          const EF = {
            ...LF,
            fov: gL(FF.fov, OF, jF),
            playerFacing: (VF = FF.playerFacing, aL.includes(VF) ? VF : void 0),
            playerLook: DL(FF.playerLook)
          };
          var VF, UF, ZF;
          switch (FF.mode) {
            case "fixed":
              return {
                ...FF, ...EF, position: fL(FF.position), lookAt: tL(FF.lookAt), lookDirection: nL(FF.lookDirection)
              };
            case "follow":
              return {
                ...FF, ...EF, target: "string" === typeof FF.target ? FF.target : void 0, anchor: (ZF = FF.anchor, RL.includes(ZF) ? ZF : void 0), lookAt: tL(FF.lookAt), offset: (UF = FF.offset, Array.isArray(UF) ? [qL(UF[0], -YF, YF, 0), qL(UF[1], -YF, YF, 0), qL(UF[2], -YF, YF, 0)] : [0, 0, 0]), lookDirection: nL(FF.lookDirection), smoothMs: gL(FF.smoothMs, 0, xF)
              };
            case "path":
              return {
                ...FF, ...EF, keyframes: zL(FF.keyframes)
              };
            case "frame":
              return {
                ...FF, ...EF, targets: PL(FF.targets), viewHeading: gL(FF.viewHeading, -ZL, ZL), viewElevation: gL(FF.viewElevation, 0, pL), padding: gL(FF.padding, 0, UL), closestDistance: gL(FF.closestDistance, 0, UL), furthestDistance: gL(FF.furthestDistance, 0, UL), smoothMs: gL(FF.smoothMs, 0, xF)
              };
            default:
              return yF
          }
        }(FF);
        if (SF(LF, this.pending ? this.pending.settings : this.settings)) return;
        const yF = My(this.settings, LF);
        if (void 0 !== LF.transition && !yF) return this.pending = {
          settings: LF,
          shot: "default" === LF.mode ? null : new wy(LF, this.zr, null)
        }, void this.fade.fadeOut(LF.transition);
        const EF = null !== this.pending;
        this.pending = null, !EF && yF || this.fade.fadeIn(dF), this.show(LF, !1)
      }
      show(FF, LF) {
        var yF, EF;
        if (SF(FF, this.settings)) return;
        const VF = !LF && My(this.settings, FF);
        this.settings = FF;
        const UF = null !== this.blend && this.blend.elapsedMs > 0,
          ZF = vL(this.hasOutput ? this.output : this.zr.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === FF.mode ? null : new wy(FF, this.zr, LF ? null : this.shot), VF) return;
        const pF = LF || !this.shot && !this.hasOutput ? 0 : null !== (yF = FF.blendInMs) && void 0 !== yF ? yF : 0;
        if (pF <= 0) return void(this.blend = null);
        const uF = (0, CL.r)(null !== (EF = FF.blendEasing) && void 0 !== EF ? EF : "easeInOut");
        this.blend = {
          from: ZF,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: pF,
          easing: UF ? ay(uF) : uF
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
      update(FF, LF) {
        const yF = Number.isFinite(FF) && FF > 0 ? FF : 0;
        if (this.fade.advance(yF) && null !== this.pending) {
          const {
            settings: FF
          } = this.pending;
          this.pending = null, this.show(FF, !0)
        }
        this.loadingPositions.length = 0;
        const EF = this.pending;
        if (null !== EF && void 0 !== EF && EF.shot) {
          const FF = "path" === EF.settings.mode ? 0 : yF;
          this.noteLoadingPosition(EF.shot.update(FF, eL).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const VF = this.shot ? this.shot.update(yF, LF) : this.zr.getDefaultPose();
        this.shot && this.noteLoadingPosition(VF.position);
        const UF = this.blend;
        if (!UF) return this.writeOutput(VF);
        UF.elapsedMs += yF;
        const ZF = Math.min(1, UF.elapsedMs / UF.durationMs);
        if (UF.headingDelta = Number.isFinite(UF.headingDelta) ? (0, hF.u)(UF.headingDelta, VF.heading - UF.from.heading) : (0, hF.t)(UF.from.heading, VF.heading), function(FF, LF, yF, EF, VF) {
            for (let UF = 0; UF < 3; UF++) VF.position[UF] = FF.position[UF] + (LF.position[UF] - FF.position[UF]) * EF;
            VF.heading = (0, hF.q)(FF.heading + yF * EF), VF.pitch = FF.pitch + (LF.pitch - FF.pitch) * EF, VF.fov = FF.fov + (LF.fov - FF.fov) * EF
          }(UF.from, VF, UF.headingDelta, (0, CL.n)(ZF, UF.easing), this.mixed), ZF >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else UF.fromScripted && this.noteLoadingPosition(UF.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(FF) {
        if (FF.every(Number.isFinite)) {
          const LF = this.loadingPositions;
          LF.push(bL(FF, this.loadingSlots[LF.length]))
        }
      }
      writeOutput(FF) {
        const LF = this.output;
        ML(FF) ? vL(FF, LF) : this.hasOutput || vL(this.zr.getDefaultPose(), LF), LF.pitch = (0, hF.k)(LF.pitch);
        const yF = this.zr.getDefaultFov(),
          EF = Number.isFinite(yF) && yF > 0 && yF < 180,
          VF = EF ? Math.min(OF, yF) : OF,
          UF = EF ? Math.max(jF, yF) : jF;
        return LF.fov = Number.isFinite(LF.fov) ? Math.min(UF, Math.max(VF, LF.fov)) : UF, this.hasOutput = !0, LF
      }
    }
    var qy = yF(44086),
      gy = yF(4200),
      fy = yF(430);

    function ty(FF, LF) {
      switch (FF) {
        case fy.q.next:
          return 1;
        case fy.q.previous:
          return -1;
        case fy.q.view:
          return LF.viewClickSwitches ? 1 : 0;
        default:
          return null
      }
    }
    class Xy {
      constructor(FF, LF) {
        this.now = FF, this.core = LF, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !1, this.predicted = null
      }
      shown() {
        var FF, LF;
        return null !== (FF = null === (LF = this.predicted) || void 0 === LF ? void 0 : LF.settings) && void 0 !== FF ? FF : null
      }
      serverCamera(FF) {
        const LF = this.afterReset || null === FF || void 0 === FF ? void 0 : FF.switchSeq;
        this.afterReset = !1;
        const yF = "number" === typeof LF && Number.isInteger(LF) && LF >= 0 ? LF : void 0,
          EF = this.serverSeq;
        if (this.serverSeq = yF, void 0 === yF || void 0 !== EF && yF < EF) return this.sent = null !== yF && void 0 !== yF ? yF : 0, this.drop(), !0;
        this.sent = Math.max(this.sent, yF);
        const VF = this.predicted;
        return null === VF || ("follow" !== (null === FF || void 0 === FF ? void 0 : FF.mode) ? (this.drop(), !0) : !(yF < VF.seq) && (this.predicted = null, !0))
      }
      click(FF, LF, yF, EF) {
        var VF, UF;
        if (!LF || null === ty(FF, LF) || void 0 === this.serverSeq) return null;
        const ZF = this.now();
        ZF - this.lastClickAt > 1500 && (this.drop(), this.sent = this.serverSeq), this.lastClickAt = ZF;
        const pF = ++this.sent,
          uF = function(FF, LF, yF, EF) {
            const VF = ty(FF, LF),
              {
                order: UF
              } = LF;
            if (null === VF || 0 === VF || "follow" !== yF.mode || void 0 === yF.target) return null;
            const ZF = (0, fy.Fc)(UF, yF.target, VF);
            if (null === ZF || ZF === yF.target) return null;
            const pF = EF(ZF);
            if (null === pF) return null;
            const [uF, HF, NF] = pF, rF = UF.includes(yF.target) ? EF(yF.target) : null, AF = null !== rF && Math.hypot(rF[0] - uF, rF[1] - HF, rF[2] - NF) <= fy.s;
            return {
              ...yF,
              target: ZF,
              blendInMs: AF ? fy.v : 0
            }
          }(FF, LF, null !== (VF = null === (UF = this.predicted) || void 0 === UF ? void 0 : UF.settings) && void 0 !== VF ? VF : yF, EF);
        if ("follow" !== (null === uF || void 0 === uF ? void 0 : uF.mode) || void 0 === uF.target) return null;
        this.predicted = {
          seq: pF,
          settings: uF
        };
        const HF = Number(uF.target);
        var NF;
        Number.isInteger(HF) && (null === (NF = this.core) || void 0 === NF || NF.predict(HF, pF));
        return uF
      }
      expire() {
        return !(null === this.predicted || this.now() - this.lastClickAt <= 1500) && (this.drop(), !0)
      }
      reset() {
        this.predicted = null, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !0
      }
      drop() {
        var FF;
        null !== this.predicted && (this.predicted = null, null === (FF = this.core) || void 0 === FF || FF.clear())
      }
    }

    function ky(FF) {
      if (!kL(FF)) return null;
      const LF = Number(FF);
      return (0 | LF) === LF ? LF : null
    }
    class Py {
      constructor(FF) {
        this.api = FF, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.wU = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = vF.Wc, this.localName = String(vF.Wc)
      }
      readView() {
        this.defaultPoseRead = !1, this.wU = null;
        const FF = this.api.queries.directorView() >= vF.sb.BYTES ? this.api.scratchData(vF.sb.BYTES, "the director's view") : null;
        null !== FF && (this.defaultFov = (0, mF.t)(vF.sb.fov(FF, 0)), this.baseFov = (0, mF.t)(vF.sb.baseFov(FF, 0)), this.aspect = vF.sb.aspect(FF, 0), this.bodyHeading = vF.sb.bodyHeading(FF, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(FF) {
        this.viewHeading = FF
      }
      get localPlayerId() {
        const FF = vF.v.localId(this.api.apiView, 0);
        return FF !== this.localId && (this.localId = FF, this.localName = String(FF)), this.localName
      }
      getEntityPosition(FF) {
        return this.readEntity(FF) ? this.entityFeet : null
      }
      getEntityAimPoint(FF) {
        return this.readEntity(FF) ? this.entityAim : null
      }
      getEntityHeading(FF) {
        const LF = ky(FF);
        if (null === LF) return null;
        const yF = vF.v.localId(this.api.apiView, 0);
        return LF === yF && yF !== vF.Wc ? this.viewHeading : this.readEntity(FF) ? this.entityHeading : null
      }
      getEntityPitch(FF) {
        return this.readEntity(FF) ? this.entityPitch : null
      }
      getEntityLookHeading(FF) {
        return this.readEntity(FF) ? this.entityLookHeading : null
      }
      raycastTerrain(FF, LF, yF) {
        const EF = this.api.queries.cameraSweep(FF[0], FF[1], FF[2], LF[0], LF[1], LF[2], yF);
        return EF < yF - 1e-6 ? EF : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const FF = this.defaultPose;
        FF.fov = this.defaultFov;
        const LF = this.api.queries.directorDefaultPose() >= vF.jb.BYTES ? this.api.scratchData(vF.jb.BYTES, "the director's default pose") : null;
        if (null === LF) return FF;
        for (let yF = 0; yF < 3; yF++) FF.position[yF] = vF.jb.eye(LF, 0, yF);
        return FF.heading = vF.jb.heading(LF, 0), FF.pitch = vF.jb.pitch(LF, 0), FF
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
      readEntity(FF) {
        const LF = ky(FF);
        if (null === LF) return !1;
        if (LF === this.wU) return this.entityLive;
        this.wU = LF;
        const yF = this.api.queries.directorEntity(LF) >= vF.mb.BYTES ? this.api.scratchData(vF.mb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== yF, null === yF) return !1;
        for (let UF = 0; UF < 3; UF++) this.entityFeet[UF] = vF.mb.feet(yF, 0, UF), this.entityAim[UF] = this.entityFeet[UF];
        this.entityAim[1] += vF.mb.eyeHeight(yF, 0), this.entityHeading = vF.mb.heading(yF, 0);
        const EF = vF.mb.pitch(yF, 0);
        this.entityPitch = Number.isNaN(EF) ? null : EF;
        const VF = vF.mb.lookHeading(yF, 0);
        return this.entityLookHeading = Number.isNaN(VF) ? null : VF, !0
      }
    }
    const ny = {
        mode: "default"
      },
      Iy = {
        show: () => {},
        clear: () => {}
      };

    function Dy() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class Wy {
      constructor(FF) {
        this.options = FF, this.zr = void 0, this.director = void 0, this.latest = ny, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          rK: 0,
          GK: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = vF.ib.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.mD = new Int32Array(3 * vF.Id), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * vF.Id), this.switchPrediction = void 0, this.zr = new Py(FF.api), this.director = new Ry(this.zr), this.switchPrediction = new Xy((() => this.now()), FF.watched)
      }
      settingsChanged(FF) {
        let LF = ny;
        if (FF.length > 0) try {
          LF = (0, qy.d)(FF)
        } catch {}
        this.latest = LF, this.switchPrediction.serverCamera(LF) && (this.pending = LF)
      }
      predictSpectatorSwitch(FF, LF) {
        const yF = this.switchPrediction.click(FF, LF, this.latest, (FF => this.zr.getEntityPosition(FF)));
        null !== yF && (this.pending = yF)
      }
      call(FF, LF, yF, EF, VF, UF) {
        var ZF, pF;
        this.holding = !1;
        const uF = this.answeredPose && 0 === (EF & vF.pb.Held);
        let HF;
        try {
          HF = this.answer(FF, LF, yF, EF, VF, UF), this.threw = !1
        } catch (NF) {
          this.options.reportError(NF);
          HF = !this.threw && this.answeredPose && !uF ? this.sendLastPose() : vF.ib.None, this.threw = !0
        }
        return this.answeredPose = HF !== vF.ib.None, this.holding = this.answeredPose && !uF, null === (ZF = (pF = this.options).showFacing) || void 0 === ZF || ZF.call(pF, this.holding ? this.facing : null), HF
      }
      holdsView() {
        return this.holding
      }
      answer(FF, LF, yF, EF, VF, UF) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          zr: ZF
        } = this;
        ZF.readView();
        if (0 !== (EF & vF.pb.Held) || ZF.setViewHeading((0, hF.q)(ZF.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
          const FF = this.pending;
          this.pending = void 0, this.director.setSettings(FF), this.syncShownSettings()
        }
        this.readLook((0, gy.d)(LF), (0, gy.d)(yF), EF, (0, gy.d)(VF), (0, gy.d)(UF));
        const pF = this.director.update(FF / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !pF) return vF.ib.None;
        const uF = this.lastPose;
        return bL(pF.position, uF.position), uF.heading = (0, hF.q)(pF.heading), uF.pitch = (0, hF.k)(pF.pitch), uF.fovRadians = (0, mF.h)(pF.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return vF.ib.Pose;
        switch (this.facing) {
          case "camera":
            return vF.ib.FaceCamera;
          case "cursor":
            return vF.ib.FaceCursor;
          default:
            return vF.ib.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: FF,
          heading: LF,
          pitch: yF,
          fovRadians: EF
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(FF[0], FF[1], FF[2], LF, yF, EF) ? vF.ib.None : this.lastAnswer
      }
      afterFrame(FF) {
        FF ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = ny, this.switchPrediction.reset(), this.idle()
      }
      restart() {
        const FF = this.holding;
        this.idle(), this.holding = FF
      }
      idle() {
        var FF, LF, yF;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new Ry(this.zr), this.pending = null !== (FF = this.switchPrediction.shown()) && void 0 !== FF ? FF : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (LF = (yF = this.options).showFacing) || void 0 === LF || LF.call(yF, null), this.setCentres(0)
      }
      syncShownSettings() {
        const FF = this.director.getSettings();
        if (FF === this.shownSettings) return;
        this.shownSettings = FF;
        const LF = function(FF) {
          var LF;
          const yF = "default" === FF.mode ? "movement" : null !== (LF = FF.playerFacing) && void 0 !== LF ? LF : "movement";
          return "cursor" === yF ? {
            facing: yF,
            mouseTurns: null
          } : {
            facing: yF,
            mouseTurns: "default" !== FF.mode && void 0 !== FF.playerLook ? "look" : "view"
          }
        }(FF);
        this.facing = LF.facing, this.mouseTurns = LF.mouseTurns
      }
      readLook(FF, LF, yF, EF, VF) {
        const UF = this.look;
        (0, BL.p)(UF);
        const ZF = 0 !== (yF & vF.pb.LookPointed);
        if (null === this.mouseTurns && !ZF) return UF.rK = 0, UF.GK = 0, void(UF.pointedAt = void 0);
        let pF;
        ZF && (this.pointedAt.heading = EF, this.pointedAt.pitch = VF, pF = this.pointedAt);
        const {
          zr: uF
        } = this;
        uF.setViewHeading(function(FF, LF, yF, EF, VF, UF) {
          return UF.rK = 0, UF.GK = 0, UF.pointedAt = void 0, void 0 !== EF ? VF ? (UF.pointedAt = EF, FF) : (0, hF.q)(EF.heading) : VF ? (UF.rK = LF, UF.GK = yF, FF) : (0, hF.q)(FF + LF)
        }(uF.getViewHeading(), FF, LF, pF, "look" === this.mouseTurns, UF))
      }
      writeCentres(FF) {
        const LF = this.next,
          yF = Math.min(FF.length, vF.Id);
        for (let EF = 0; EF < yF; EF++)
          for (let yF = 0; yF < 3; yF++) LF[3 * EF + yF] = Math.floor(FF[EF][yF] / vF.G);
        this.setCentres(yF)
      }
      setCentres(FF) {
        const {
          mD: LF,
          next: yF
        } = this;
        let EF = FF === this.centresLen;
        for (let VF = 0; EF && VF < 3 * FF; VF++) EF = LF[VF] === yF[VF];
        EF || (LF.fill(0), LF.set(yF.subarray(0, 3 * FF)), this.centresLen = FF, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const FF = this.options.cmd();
        null !== FF && (0, vF.xf)(FF, 0, this.mD, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var FF, LF, yF;
        return null !== (FF = null === (LF = (yF = this.options).screen) || void 0 === LF ? void 0 : LF.call(yF)) && void 0 !== FF ? FF : Iy
      }
      hidden() {
        var FF;
        return (null !== (FF = this.options.isPageHidden) && void 0 !== FF ? FF : Dy)()
      }
      now() {
        var FF, LF, yF;
        return null !== (FF = null === (LF = (yF = this.options).now) || void 0 === LF ? void 0 : LF.call(yF)) && void 0 !== FF ? FF : performance.now()
      }
    }
    var Ky = yF(870);
    var cy = yF(41889);
    const my = vF.G * vF.G * vF.G,
      hy = Math.log2(vF.G),
      zy = vF.G - 1,
      By = 65535,
      oy = vF.O.BYTES / 4,
      sy = new Uint16Array(my);

    function Sy(FF, LF, yF) {
      return FF * vF.G * vF.G + LF * vF.G + yF
    }
    class ly {
      constructor(FF) {
        this.chunk = FF
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(FF, LF, yF) {
        return Sy(FF, LF, yF)
      }
    }
    class Oy {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class jy {
      constructor(FF, LF, yF, EF) {
        this.table = FF, this.slot = LF, this.generation = yF, this.epoch = EF, this.aC = new ly(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = sy, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get zLF() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get cLF() {
        const FF = this.gameVoxels(),
          LF = this.layers ??= new Uint16Array(vF.G);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let yF = 0; 0 !== this.staleLayers; yF++) {
          const EF = 1 << yF;
          0 !== (this.staleLayers & EF) && (this.staleLayers &= ~EF, LF[yF] = Yy(FF, yF))
        }
        return LF
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const FF = this.voxelData(),
          LF = this.writes;
        if (null === LF || 0 === LF.ids.size) return FF;
        if (LF.from !== FF) {
          const yF = LF.patched ??= new Uint16Array(my);
          yF.set(FF);
          for (const [FF, EF] of LF.ids) yF[FF] = EF;
          LF.from = FF
        }
        return LF.patched
      }
      written(FF) {
        var LF;
        return null === (LF = this.writes) || void 0 === LF ? void 0 : LF.ids.get(FF)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(FF, LF, yF) {
        const EF = this.writes ??= new Oy;
        EF.ids.set(FF, LF), yF && EF.cleared.add(FF), null !== EF.from && (EF.patched[FF] = LF);
        const VF = 1 << (FF >> hy & zy);
        EF.layers |= VF, this.staleLayers |= VF, this.writeCount++
      }
      clearWrites() {
        const FF = this.writes;
        null !== FF && (this.staleLayers |= FF.layers, FF.ids.clear(), FF.cleared.clear(), FF.layers = 0, FF.from = null)
      }
      dataCleared(FF) {
        var LF;
        return !0 === (null === (LF = this.writes) || void 0 === LF ? void 0 : LF.cleared.has(FF))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const FF = this.table.slotWords(),
          LF = this.slot * oy;
        if (this.epoch !== this.table.epoch || LF + oy > FF.length || 0 === FF[LF + 3] || FF[LF + 2] !== this.generation) return this.data = sy, this.dataPtr = 0, sy;
        this.version = FF[LF + 1];
        const yF = FF[LF + 0],
          EF = FF.buffer;
        return yF === this.dataPtr && EF === this.dataBuffer || (this.dataPtr = yF, this.dataBuffer = EF, this.data = this.table.voxelsAt(EF, yF)), this.data
      }
    }

    function Yy(FF, LF) {
      const yF = FF[LF * vF.G];
      for (let EF = 0; EF < vF.G; EF++) {
        const VF = Sy(EF, LF, 0);
        for (let LF = 0; LF < vF.G; LF++)
          if (FF[VF + LF] !== yF) return By
      }
      return yF
    }
    const xy = new Uint32Array(0);

    function Ty(FF, LF, yF) {
      return Sy(FF & zy, LF & zy, yF & zy)
    }
    class iy {
      constructor(FF, LF) {
        this.memory = FF, this.apiView = LF, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = xy, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = xy, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(FF, LF, yF, EF, VF, UF) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, UF === vF.S.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
        if (UF !== vF.S.Stored && UF !== vF.S.Unloaded) throw new bF.c(`ChunkSlot flags ${UF}`);
        const ZF = (0, cy.d)(FF, LF, yF);
        if (ZF < 0) return null;
        if (UF === vF.S.Unloaded) return this.chunks.delete(ZF), null;
        const pF = this.chunks.get(ZF);
        return (null === pF || void 0 === pF ? void 0 : pF.slot) === EF && pF.generation === VF || this.chunks.set(ZF, new jy(this, EF, VF, this.epoch)), void 0 === pF ? "arrived" : null
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const FF = this.apiView(),
          LF = vF.v.chunkSlotsPtr(FF, 0),
          yF = vF.v.chunkSlotsLen(FF, 0);
        LF === this.slotsPtr && yF === this.slotsLen || (this.slotsPtr = LF, this.slotsLen = yF, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const FF = this.apiView(),
          LF = vF.v.walkThroughPtr(FF, 0),
          yF = vF.v.walkThroughLen(FF, 0);
        LF === this.walkPtr && yF === this.walkLen || (this.walkPtr = LF, this.walkLen = yF, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const FF of this.written) FF.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const FF = this.memory().buffer;
        var LF;
        FF !== this.slotsBuffer && (this.slotsBuffer = FF, this.slots = null !== (LF = (0, bF.q)(Uint32Array, FF, this.slotsPtr, this.slotsLen * oy, "the chunk directory")) && void 0 !== LF ? LF : xy);
        return this.slots
      }
      voxelsAt(FF, LF) {
        try {
          var yF;
          return null !== (yF = (0, bF.q)(Uint16Array, FF, LF, my, "a chunk's voxels")) && void 0 !== yF ? yF : sy
        } catch (EF) {
          if (!(EF instanceof bF.c)) throw EF;
          return this.corruption ??= EF, sy
        }
      }
      chunk(FF, LF, yF) {
        var EF;
        return null !== (EF = this.chunks.get((0, cy.d)(FF, LF, yF))) && void 0 !== EF ? EF : null
      }
      isLoaded(FF, LF, yF) {
        return void 0 !== this.chunkAt(Math.floor(FF), Math.floor(LF), Math.floor(yF))
      }
      Hp(FF, LF, yF) {
        var EF;
        const VF = Math.floor(FF),
          UF = Math.floor(LF),
          ZF = Math.floor(yF),
          pF = this.chunkAt(VF, UF, ZF);
        if (!pF) return 0;
        const uF = Ty(VF, UF, ZF);
        return null !== (EF = pF.written(uF)) && void 0 !== EF ? EF : pF.voxelData()[uF]
      }
      setOverlay(FF, LF, yF, EF) {
        let VF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const UF = this.chunkAt(FF, LF, yF);
        return !!UF && (UF.hasWrites() || this.written.push(UF), UF.write(Ty(FF, LF, yF), EF, VF), !0)
      }
      version(FF, LF, yF) {
        var EF, VF;
        return null !== (EF = null === (VF = this.chunks.get((0, cy.d)(FF, LF, yF))) || void 0 === VF ? void 0 : VF.zLF) && void 0 !== EF ? EF : null
      }
      scan(FF, LF, yF, EF, VF, UF, ZF, pF) {
        const uF = vF.G;
        let HF = 0;
        for (let NF = Math.floor(LF / uF); NF * uF < VF; NF++) {
          const rF = NF * uF,
            AF = Math.min(VF - rF, uF);
          for (let VF = Math.floor(FF / uF); VF * uF < EF; VF++) {
            const CF = VF * uF,
              JF = Math.min(EF - CF, uF);
            for (let EF = Math.floor(yF / uF); EF * uF < UF; EF++) {
              const GF = this.chunks.get((0, cy.d)(VF, NF, EF));
              if (!GF) continue;
              const eF = EF * uF,
                bF = Math.max(yF - eF, 0),
                vF = Math.min(UF - eF, uF),
                QF = GF.cLF,
                MF = GF.gameVoxels();
              for (let yF = Math.max(LF - rF, 0); yF < AF; yF++) {
                const LF = QF[yF];
                if (LF === By || 0 !== ZF[LF]) {
                  HF++;
                  for (let LF = Math.max(FF - CF, 0); LF < JF; LF++) {
                    const FF = Sy(LF, yF, 0);
                    for (let EF = bF; EF < vF; EF++) {
                      const VF = MF[FF + EF];
                      0 !== ZF[VF] && pF.push(CF + LF, rF + yF, eF + EF, VF)
                    }
                  }
                }
              }
            }
          }
        }
        return HF
      }
      columnTops(FF, LF, yF, EF, VF, UF, ZF, pF, uF) {
        ! function(FF, LF, yF, EF, VF, UF, ZF, pF, uF, HF, NF) {
          const rF = Ky.g.qr,
            AF = VF - yF;
          let CF = AF * (UF - EF);
          HF.fill(0, 0, CF);
          for (let JF = Math.floor((pF - 1) / rF);
            (JF + 1) * rF > ZF; JF--) {
            const GF = JF * rF;
            for (let eF = Math.floor(yF / rF); eF * rF < VF; eF++) {
              const bF = eF * rF,
                vF = Math.max(yF - bF, 0),
                QF = Math.min(VF - bF, rF);
              for (let VF = Math.floor(EF / rF); VF * rF < UF; VF++) {
                const MF = FF(eF, JF, VF);
                if (!MF) continue;
                const wF = VF * rF,
                  aF = Math.max(EF - wF, 0),
                  RF = Math.min(UF - wF, rF),
                  qF = MF.cLF,
                  gF = MF.aC,
                  fF = gF.data;
                for (let FF = Math.min(pF - 1 - GF, rF - 1); FF >= Math.max(ZF - GF, 0); FF--) {
                  const VF = qF[FF],
                    UF = VF === LF;
                  if (UF || 0 !== uF[VF]) {
                    for (let LF = vF; LF < QF; LF++)
                      for (let ZF = aF; ZF < RF; ZF++) {
                        const pF = (wF + ZF - EF) * AF + bF + LF - yF;
                        if (0 !== HF[pF]) continue;
                        const rF = UF ? fF[gF.index(LF, FF, ZF)] : VF;
                        0 !== uF[rF] && (HF[pF] = rF, NF[pF] = GF + FF, CF--)
                      }
                    if (0 === CF) return
                  }
                }
              }
            }
          }
        }(((FF, LF, yF) => {
          var EF;
          return null !== (EF = this.chunks.get((0, cy.d)(FF, LF, yF))) && void 0 !== EF ? EF : null
        }), By, FF, LF, yF, EF, VF, UF, ZF, pF, uF)
      }
      dataCleared(FF, LF, yF) {
        var EF;
        const VF = Math.floor(FF),
          UF = Math.floor(LF),
          ZF = Math.floor(yF);
        return !0 === (null === (EF = this.chunkAt(VF, UF, ZF)) || void 0 === EF ? void 0 : EF.dataCleared(Ty(VF, UF, ZF)))
      }
      isWalkThrough(FF) {
        if (!Number.isInteger(FF) || FF < 0 || FF > 65535) return !1;
        const LF = this.walkWords(),
          yF = FF >>> 5;
        return yF < LF.length && 1 === (LF[yF] >>> (31 & FF) & 1)
      }
      walkWords() {
        const FF = this.memory().buffer;
        var LF;
        FF !== this.walkBuffer && (this.walkBuffer = FF, this.walk = null !== (LF = (0, bF.q)(Uint32Array, FF, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== LF ? LF : xy);
        return this.walk
      }
      chunkAt(FF, LF, yF) {
        if ((0 | FF) !== FF || (0 | LF) !== LF || (0 | yF) !== yF) return;
        const EF = (0, cy.d)(FF >> hy, LF >> hy, yF >> hy);
        return EF !== this.lastKey && (this.lastKey = EF, this.lastChunk = this.chunks.get(EF)), this.lastChunk
      }
    }
    var dy = yF(45386),
      FE = yF(54209),
      LE = yF(9693),
      yE = yF(54216);
    const EE = {
        Sp: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(ZF.ec.map((FF => [FF, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(ZF.ec.map((FF => [FF, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      VE = {
        [PF.g.WOOD]: {},
        [PF.g.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [PF.g.SPEED]: {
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
      UE = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      ZE = {
        Sp: 2.5,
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
        steering: UE
      },
      pE = {
        ...UE,
        gripStrength: 5,
        turnRate: 2.2
      },
      uE = {
        Sp: 3,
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
        steering: pE,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function HE(FF, LF) {
      return {
        ...uE,
        speedMultiplier: LF,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: FF
        },
        horizontalBounciness: 0,
        steering: {
          ...pE,
          turnRate: 1.65
        }
      }
    }
    const NE = {
      [PF.h.KART]: {},
      [PF.h.OFF_ROADER]: uE,
      [PF.h.CAR]: {
        Sp: 2.75,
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
          ...UE,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((FF => [FF, .6])))
      },
      [PF.h.GOLD_MINING_DRILL]: HE("Gold Mining Drill", 5),
      [PF.h.IRON_MINING_DRILL]: HE("Iron Mining Drill", 4),
      [PF.h.DIAMOND_MINING_DRILL]: HE("Diamond Mining Drill", 6),
      [PF.h.MOONSTONE_MINING_DRILL]: HE("Moonstone Mining Drill", 7),
      [PF.h.ARMORED_CAR]: {
        Sp: 4.5,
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
          ...UE,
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

    function rE(FF) {
      return {
        model: "cameraDirection",
        maxSpeed: FF,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const AE = {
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
          activeMovementType: PF.k.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: rE(13)
      },
      CE = {
        [PF.i.WOOD]: {},
        [PF.i.IRON]: {
          airborneMovement: rE(17)
        },
        [PF.i.GOLD]: {
          airborneMovement: rE(21)
        },
        [PF.i.DIAMOND]: {
          airborneMovement: rE(25)
        }
      },
      JE = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...eE("Red"),
        airborneMode: {
          activeMovementType: PF.k.FLOATING,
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
      GE = {
        [PF.d.YELLOW]: eE("Yellow"),
        [PF.d.WHITE]: eE("White"),
        [PF.d.RED]: eE("Red"),
        [PF.d.PURPLE]: eE("Purple"),
        [PF.d.PINK]: eE("Pink"),
        [PF.d.ORANGE]: eE("Orange"),
        [PF.d.MAGENTA]: eE("Magenta"),
        [PF.d.LIME]: eE("Lime"),
        [PF.d.LIGHT_GRAY]: eE("Light Gray"),
        [PF.d.LIGHT_BLUE]: eE("Light Blue"),
        [PF.d.GREEN]: eE("Green"),
        [PF.d.GRAY]: eE("Gray"),
        [PF.d.CYAN]: eE("Cyan"),
        [PF.d.BROWN]: eE("Brown"),
        [PF.d.BLUE]: eE("Blue"),
        [PF.d.BLACK]: eE("Black")
      };

    function eE(FF) {
      return {
        effect: {
          name: "Floating",
          icon: `${FF} Balloon`,
          duration: 16e3
        }
      }
    }
    const bE = {
      [PF.p.ROTATION_1]: {
        fixedHeading: 0
      },
      [PF.p.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [PF.p.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [PF.p.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var vE = function(FF) {
      return FF[FF.Unset = 0] = "Unset", FF[FF.Off = 1] = "Off", FF[FF.On = 2] = "On", FF
    }(vE || {});
    class QE {
      constructor(FF, LF) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...yE.d,
          ...FF
        };
        const yF = {};
        for (const uF in LF) {
          const FF = Number(uF);
          yF[FF] = {
            ...this.baseSettings,
            ...LF[FF]
          }
        }
        this.tierSettings = {
          ...yF
        };
        const EF = {},
          VF = {};
        for (const uF in this.baseSettings) {
          const FF = this.baseSettings[uF];
          if ("number" !== typeof FF) continue;
          let LF = FF,
            yF = FF;
          for (const EF in this.tierSettings) {
            const FF = this.tierSettings[EF][uF];
            "number" === typeof FF && (FF > yF && (yF = FF), FF < LF && (LF = FF))
          }
          EF[uF] = LF, VF[uF] = yF
        }
        this.minSettings = {
          ...EF
        }, this.maxSettings = {
          ...VF
        };
        const UF = this.buildTierLookups((FF => FF.speedMultiplierByBlock), ME),
          ZF = this.buildTierLookups((FF => FF.canAutoStepByBlock), wE);
        this.baseBlockLookups = {
          speedMultiplier: UF.base,
          canAutoStep: ZF.base
        };
        const pF = {};
        for (const uF in this.tierSettings) {
          const FF = Number(uF);
          pF[FF] = {
            speedMultiplier: UF.tiers[FF],
            canAutoStep: ZF.tiers[FF]
          }
        }
        this.tierBlockLookups = pF
      }
      getAllSettingsForTier(FF) {
        return null === FF ? this.baseSettings : this.tierSettings[FF]
      }
      getBlockLookupsForTier(FF) {
        return null === FF ? this.baseBlockLookups : this.tierBlockLookups[FF]
      }
      getMinSetting(FF) {
        return this.minSettings[FF]
      }
      getMaxSetting(FF) {
        return this.maxSettings[FF]
      }
      buildTierLookups(FF, LF) {
        const yF = FF(this.baseSettings),
          EF = LF(yF),
          VF = {};
        for (const UF in this.tierSettings) {
          const ZF = Number(UF),
            pF = FF(this.tierSettings[ZF]);
          VF[ZF] = pF === yF ? EF : LF(pF)
        }
        return {
          base: EF,
          tiers: VF
        }
      }
    }

    function ME(FF) {
      return (0, ZF.lc)(FF) ? null : (0, ZF.O)(LE.m, (LF => {
        var yF;
        return null !== (yF = FF[(0, LE.c)(LF)]) && void 0 !== yF ? yF : 1
      }), Float64Array)
    }

    function wE(FF) {
      return (0, ZF.lc)(FF) ? null : (0, ZF.O)(LE.m, (LF => {
        const yF = FF[(0, LE.c)(LF)];
        return void 0 === yF ? vE.Unset : yF ? vE.On : vE.Off
      }), Uint8Array)
    }
    const aE = {
      [PF.n.DEFAULT]: new QE(yE.d, {}),
      [PF.n.BOAT]: new QE(EE, VE),
      [PF.n.GLIDER]: new QE(AE, CE),
      [PF.n.BALLOON]: new QE(JE, GE),
      [PF.n.SLEEPING]: new QE({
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
      }, bE),
      [PF.n.RIDING_MOB]: new QE({
        Sp: 1,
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
      [PF.n.CAR]: new QE(ZE, NE),
      [PF.n.HOVERCRAFT]: new QE({
        Sp: .5,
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
    const RE = (0, LE.i)("Water"),
      qE = (0, LE.i)("Lava"),
      gE = ((0, LE.i)("Air"), (0, LE.i)("River Water"), {
        physicsState: {
          type: PF.n.CAR,
          tier: PF.h.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      }),
      fE = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function tE(FF, LF, yF) {
      return {
        meshItemName: `INTERNAL_MESH_${FF}`,
        physicsState: {
          type: PF.n.CAR,
          tier: LF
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
            icon: FF
          },
          ...yF
        }
      }
    }
    const XE = (kE = PF.n.CAR, PE = PF.h.OFF_ROADER, aE[kE].getAllSettingsForTier(PE));
    var kE, PE;
    const nE = {
      Boat: {
        meshItemName: "INTERNAL_MESH_Boat",
        physicsState: {
          type: PF.n.BOAT,
          tier: PF.g.WOOD
        },
        validBlockIds: [RE, qE],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      "Obsidian Boat": {
        meshItemName: "INTERNAL_MESH_Obsidian Boat",
        physicsState: {
          type: PF.n.BOAT,
          tier: PF.g.OBSIDIAN
        },
        validBlockIds: [RE, qE],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Speedboat: {
        meshItemName: "INTERNAL_MESH_Speedboat",
        physicsState: {
          type: PF.n.BOAT,
          tier: PF.g.SPEED
        },
        validBlockIds: [RE],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Hovercraft: {
        meshItemName: "INTERNAL_MESH_Hovercraft",
        physicsState: {
          type: PF.n.HOVERCRAFT,
          tier: null
        },
        validBlockIds: "solidBlocksOrFluid",
        meshSize: 4,
        placeSound: null
      },
      "Yellow Kart": {
        ...gE,
        meshItemName: "INTERNAL_MESH_Yellow Kart"
      },
      "White Kart": {
        ...gE,
        meshItemName: "INTERNAL_MESH_White Kart"
      },
      "Red Kart": {
        ...gE,
        meshItemName: "INTERNAL_MESH_Red Kart"
      },
      "Purple Kart": {
        ...gE,
        meshItemName: "INTERNAL_MESH_Purple Kart"
      },
      "Pink Kart": {
        ...gE,
        meshItemName: "INTERNAL_MESH_Pink Kart"
      },
      "Orange Kart": {
        ...gE,
        meshItemName: "INTERNAL_MESH_Orange Kart"
      },
      "Magenta Kart": {
        ...gE,
        meshItemName: "INTERNAL_MESH_Magenta Kart"
      },
      "Lime Kart": {
        ...gE,
        meshItemName: "INTERNAL_MESH_Lime Kart"
      },
      "Light Gray Kart": {
        ...gE,
        meshItemName: "INTERNAL_MESH_Light Gray Kart"
      },
      "Light Blue Kart": {
        ...gE,
        meshItemName: "INTERNAL_MESH_Light Blue Kart"
      },
      "Green Kart": {
        ...gE,
        meshItemName: "INTERNAL_MESH_Green Kart"
      },
      "Gray Kart": {
        ...gE,
        meshItemName: "INTERNAL_MESH_Gray Kart"
      },
      "Cyan Kart": {
        ...gE,
        meshItemName: "INTERNAL_MESH_Cyan Kart"
      },
      "Brown Kart": {
        ...gE,
        meshItemName: "INTERNAL_MESH_Brown Kart"
      },
      "Blue Kart": {
        ...gE,
        meshItemName: "INTERNAL_MESH_Blue Kart"
      },
      "Black Kart": {
        ...gE,
        meshItemName: "INTERNAL_MESH_Black Kart"
      },
      "Off Roader": {
        meshItemName: "INTERNAL_MESH_Off Roader",
        physicsState: {
          type: PF.n.CAR,
          tier: PF.h.OFF_ROADER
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
        ...fE,
        meshItemName: "INTERNAL_MESH_Gold Mining Drill",
        physicsState: {
          type: PF.n.CAR,
          tier: PF.h.GOLD_MINING_DRILL
        }
      },
      "Iron Mining Drill": {
        ...fE,
        meshItemName: "INTERNAL_MESH_Iron Mining Drill",
        physicsState: {
          type: PF.n.CAR,
          tier: PF.h.IRON_MINING_DRILL
        }
      },
      "Diamond Mining Drill": {
        ...fE,
        meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
        physicsState: {
          type: PF.n.CAR,
          tier: PF.h.DIAMOND_MINING_DRILL
        }
      },
      "Moonstone Mining Drill": {
        ...fE,
        meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
        physicsState: {
          type: PF.n.CAR,
          tier: PF.h.MOONSTONE_MINING_DRILL
        }
      },
      "Armored Car": {
        meshItemName: "INTERNAL_MESH_Armored Car",
        physicsState: {
          type: PF.n.CAR,
          tier: PF.h.ARMORED_CAR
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
          type: PF.n.CAR,
          tier: PF.h.CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      "City Mini": tE("City Mini", PF.h.CAR),
      "Muscle Car": tE("Muscle Car", PF.h.CAR),
      "Police Car": tE("Police Car", PF.h.CAR),
      "F1 Racer": tE("F1 Racer", PF.h.KART),
      Truck: tE("Truck", PF.h.ARMORED_CAR),
      "Monster Truck": tE("Monster Truck", PF.h.OFF_ROADER),
      "Amphibious Buggy": {
        ...tE("Amphibious Buggy", PF.h.OFF_ROADER, {
          Sp: .5,
          jumpMultiplier: .5 * XE.jumpMultiplier / XE.Sp,
          fluidDragVertical: 2,
          fluidDragHorizontal: .5,
          fluidSpeedMultiplier: .6,
          steering: {
            ...XE.steering,
            gripInFluid: !0
          }
        }),
        validBlockIds: "solidBlocksOrFluid",
        parkedBodySize: {
          width: .5,
          height: 1.2
        }
      },
      Motorcycle: tE("Motorcycle", PF.h.KART)
    };
    Object.values(nE).map((FF => FF.meshItemName));
    const IE = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      DE = {
        "Yellow Balloon": {
          ...IE,
          physicsState: {
            type: PF.n.BALLOON,
            tier: PF.d.YELLOW
          }
        },
        "White Balloon": {
          ...IE,
          physicsState: {
            type: PF.n.BALLOON,
            tier: PF.d.WHITE
          }
        },
        "Red Balloon": {
          ...IE,
          physicsState: {
            type: PF.n.BALLOON,
            tier: PF.d.RED
          }
        },
        "Purple Balloon": {
          ...IE,
          physicsState: {
            type: PF.n.BALLOON,
            tier: PF.d.PURPLE
          }
        },
        "Pink Balloon": {
          ...IE,
          physicsState: {
            type: PF.n.BALLOON,
            tier: PF.d.PINK
          }
        },
        "Orange Balloon": {
          ...IE,
          physicsState: {
            type: PF.n.BALLOON,
            tier: PF.d.ORANGE
          }
        },
        "Magenta Balloon": {
          ...IE,
          physicsState: {
            type: PF.n.BALLOON,
            tier: PF.d.MAGENTA
          }
        },
        "Lime Balloon": {
          ...IE,
          physicsState: {
            type: PF.n.BALLOON,
            tier: PF.d.LIME
          }
        },
        "Light Gray Balloon": {
          ...IE,
          physicsState: {
            type: PF.n.BALLOON,
            tier: PF.d.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...IE,
          physicsState: {
            type: PF.n.BALLOON,
            tier: PF.d.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...IE,
          physicsState: {
            type: PF.n.BALLOON,
            tier: PF.d.GREEN
          }
        },
        "Gray Balloon": {
          ...IE,
          physicsState: {
            type: PF.n.BALLOON,
            tier: PF.d.GRAY
          }
        },
        "Cyan Balloon": {
          ...IE,
          physicsState: {
            type: PF.n.BALLOON,
            tier: PF.d.CYAN
          }
        },
        "Brown Balloon": {
          ...IE,
          physicsState: {
            type: PF.n.BALLOON,
            tier: PF.d.BROWN
          }
        },
        "Blue Balloon": {
          ...IE,
          physicsState: {
            type: PF.n.BALLOON,
            tier: PF.d.BLUE
          }
        },
        "Black Balloon": {
          ...IE,
          physicsState: {
            type: PF.n.BALLOON,
            tier: PF.d.BLACK
          }
        }
      };
    const WE = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      KE = {
        "Wood Hang Glider": {
          ...WE,
          physicsState: {
            type: PF.n.GLIDER,
            tier: PF.i.WOOD
          }
        },
        "Iron Hang Glider": {
          ...WE,
          physicsState: {
            type: PF.n.GLIDER,
            tier: PF.i.IRON
          }
        },
        "Gold Hang Glider": {
          ...WE,
          physicsState: {
            type: PF.n.GLIDER,
            tier: PF.i.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...WE,
          physicsState: {
            type: PF.n.GLIDER,
            tier: PF.i.DIAMOND
          }
        }
      };
    const cE = new Set(Object.values(DE).map((FF => FF.physicsState.type))),
      mE = new Set(Object.values(KE).map((FF => FF.physicsState.type)));

    function hE(FF) {
      return FF === PF.n.DEFAULT || function(FF) {
        return cE.has(FF) || mE.has(FF)
      }(FF)
    }
    var zE = yF(15),
      BE = yF(45388),
      oE = yF(42474),
      sE = yF(39218),
      SE = yF(45394);
    const lE = {
        now: () => performance.now(),
        after: (FF, LF) => {
          const yF = setTimeout(LF, FF);
          return () => {
            clearTimeout(yF)
          }
        }
      },
      OE = SE.d / SE.i * 1e3 + 200;
    class jE {
      constructor(FF, LF, yF) {
        this.send = FF, this.isSuspended = LF, this.clock = yF, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(FF, LF) {
        const yF = (0, SE.l)(FF, LF);
        null !== yF && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(FF)}: 100 are already waiting to be sent`) : (this.held.push({
          message: yF,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(yF))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < SE.d || this.clock.now() - this.sentAt[0] >= OE
      }
      sendNow(FF) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > SE.d && this.sentAt.shift(), this.send(FF)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= SE.h) return;
        const FF = this.held.map((FF => {
          let {
            message: LF
          } = FF;
          return LF.Qu
        }));
        this.held.length = 0, console.warn(`Dropping ${FF.length} game messages, the oldest held over ${SE.h} ms: ${JSON.stringify(FF)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const FF = this.isSuspended() ? 250 : this.sentAt[0] + OE - this.clock.now();
        this.cancelFlush = this.clock.after(FF, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const FF = this.held[0];
            this.held.shift(), this.sendNow(FF.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var YE = yF(4308),
      xE = yF.n(YE);
    const TE = [1, 1, 1];

    function iE(FF) {
      if (!FF) return [...TE];
      try {
        const [LF, yF, EF] = xE()(FF).rgb().array();
        return [LF / 255, yF / 255, EF / 255]
      } catch (LF) {
        return console.warn(`Invalid groundArrowPath colour "${FF}":`, LF), [...TE]
      }
    }
    var dE = yF(7838),
      FV = yF(894);
    const LV = {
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
      yV = new Map,
      EV = new WeakMap;

    function VV(FF, LF) {
      let {
        howl: yF,
        id: EF,
        restore: VF,
        input: UF,
        masterGain: ZF
      } = LF;
      yF.off("stop", VF, EF), yF.off("end", VF, EF), EV.delete(FF), FF.disconnect(UF), FF.connect(ZF)
    }

    function UV(FF, LF, yF) {
      const EF = yV.get(yF);
      if ((null === EF || void 0 === EF ? void 0 : EF.context) === FF) return EF;
      const {
        hz: VF,
        dry: UF,
        wet: ZF
      } = LV[yF], pF = FF.createBiquadFilter();
      pF.type = "lowpass", pF.frequency.value = VF;
      const uF = FF.createGain();
      if (uF.gain.value = UF, pF.connect(uF).connect(LF), ZF > 0) {
        const yF = FF.createConvolver();
        yF.buffer = function(FF) {
          const LF = Math.round(2.2 * FF.sampleRate),
            yF = FF.createBuffer(2, LF, FF.sampleRate);
          for (let EF = 0; EF < 2; EF++) {
            const FF = yF.getChannelData(EF);
            for (let yF = 0; yF < LF; yF++) FF[yF] = (2 * Math.random() - 1) * (1 - yF / LF) ** 3
          }
          return yF
        }(FF);
        const EF = FF.createGain();
        EF.gain.value = ZF, pF.connect(yF).connect(EF).connect(LF)
      }
      return yV.set(yF, pF), pF
    }
    var ZV = yF(39011);
    const pV = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      uV = [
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
      HV = uV.map((FF => {
        let [LF] = FF;
        return LF
      })),
      NV = Uint8Array.from(uV, (FF => {
        let [, LF] = FF;
        return LF
      })),
      rV = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      AV = 8,
      CV = [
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
    var JV = yF(13456),
      GV = yF(38979),
      eV = yF(1669),
      bV = yF(42490);
    const vV = "waterEnter",
      QV = "waterDive",
      MV = "waterSwim",
      wV = "waterUnder",
      aV = "waterMove",
      RV = "waterBubble",
      qV = [wV, aV],
      gV = [vV, QV, MV, RV, ...qV];

    function fV(FF, LF) {
      const yF = FF.getDurationMs();
      return yF > 0 ? FF.loudness * Math.max(0, 1 - (LF - FF.startMs) / yF) : 0
    }
    class tV {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = FF, this.maxPerGroup = LF, this.voices = []
      }
      admit(FF) {
        if (this.voices = this.voices.filter((FF => FF.isAlive())), null !== FF.group) {
          const LF = this.voices.filter((LF => LF.group === FF.group));
          if (LF.length >= this.maxPerGroup && !this.dropLeastWorth(LF, FF)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, FF)) && (this.voices.push(FF), !0)
      }
      dropLeastWorth(FF, LF) {
        let yF = null,
          EF = 1 / 0;
        for (const VF of FF) {
          if (!VF.canStop()) continue;
          const FF = fV(VF, LF.startMs);
          FF < EF && (yF = VF, EF = FF)
        }
        return !(!yF || LF.loudness < EF) && (this.voices.splice(this.voices.indexOf(yF), 1), yF.stop(), !0)
      }
    }
    class XV {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FV.i;
        this.sound = FF, this.onError = LF, this.idle = yF, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = FF => {
          this.cancelIdle = null;
          try {
            if (FF.timeRemaining() >= 1) {
              let FF = this.queue.shift();
              for (; void 0 !== FF && !this.load(FF);) FF = this.queue.shift()
            }
          } catch (LF) {
            this.onError(LF)
          } finally {
            this.schedule()
          }
        }
      }
      preload(FF) {
        const LF = [...FF].sort(((FF, LF) => FF - LF));
        for (const yF of LF) this.asked.has(yF) || (this.asked.add(yF), this.queue.push(yF));
        this.schedule()
      }
      cancel() {
        var FF;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (FF = this.cancelIdle) || void 0 === FF || FF.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(FF) {
        const LF = this.sound(FF, !1),
          yF = this.sound(FF, !0),
          [EF, VF] = "unloaded" === LF.state() && "unloaded" !== yF.state() ? [yF, LF] : [LF, yF],
          UF = this.gen,
          ZF = () => {
            try {
              UF === this.gen && "unloaded" === VF.state() && VF.load()
            } catch (FF) {
              this.onError(FF)
            }
          },
          pF = EF.state();
        return "unloaded" === pF ? (EF.once("load", ZF), EF.load(), !0) : "unloaded" === VF.state() && ("loading" === pF ? (EF.once("load", ZF), !1) : (VF.load(), !0))
      }
    }
    var kV = yF(44236);

    function PV(FF) {
      var LF;
      const yF = function(FF) {
        let LF = 0,
          yF = HV.length;
        for (; LF < yF;) {
          const EF = LF + yF >>> 1;
          HV[EF] < FF ? LF = EF + 1 : yF = EF
        }
        return LF
      }(FF);
      if ("" === FF || null === (LF = HV[yF]) || void 0 === LF || !LF.startsWith(FF)) return null;
      if (HV[yF] === FF) return [yF, 1];
      let EF = yF + 1;
      for (; EF < HV.length && HV[EF].startsWith(FF);) EF++;
      return [yF, EF - yF]
    }

    function nV(FF) {
      let [LF, yF] = FF, EF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === yF ? LF : LF + Math.floor(EF() * yF)
    }

    function IV(FF) {
      for (const LF of CV)
        if (LF[0] <= FF && FF < LF[0] + LF[1]) return LF;
      return null
    }

    function DV(FF) {
      const LF = [];
      for (const yF of FF) {
        const FF = PV(yF);
        if (null !== FF)
          for (let yF = FF[0]; yF < FF[0] + FF[1]; yF++) LF.push(yF)
      }
      return LF
    }

    function WV(FF) {
      const LF = [];
      for (let yF = 0; yF < NV.length; yF++) NV[yF] === FF && LF.push(yF);
      return LF
    }
    const KV = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      cV = Ky.g.YC * Ky.g.playerEyeToHeightRatio,
      mV = [0, 0, -1, 0, 1, 0],
      hV = pV.indexOf("note");

    function zV(FF) {
      return FF >= 0 ? Math.min(1, FF) : 0
    }
    class BV {
      constructor(FF, LF, yF, EF, VF) {
        this.group = FF, this.loudness = LF, this.startMs = yF, this.howl = EF, this.host = VF, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const FF = this.host.alive(this.id);
        return FF ? 1e3 * this.howl.duration(this.id) / FF.rate : 0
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
    class oV {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          EF = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = FF, this.listener = LF, this.now = yF, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new tV, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: FF => this.aliveVoice(FF),
          started: FF => this.started.has(FF),
          drop: FF => {
            var LF;
            null === (LF = this.live.get(FF)) || void 0 === LF || LF.howl.stop(FF), this.forget(FF)
          }
        }, this.handlers = {
          playSound: (FF, LF, yF, EF, VF, UF, ZF, pF, uF) => {
            if (EF >= HV.length) return;
            const HF = 0 !== (VF & vF.Vd.Loop);
            (0, eV.o)("audio") && HV[EF].startsWith("water") && (0, eV.i)("audio", `water: play ${HV[EF]} volume ${ZF.toFixed(2)}${HF?" loop":""}${VF&vF.Vd.TwoD?"":" spatial (not the local player's)"}`), VF & vF.Vd.TwoD ? this.start(EF, !1, ZF, UF, pF, HF, IV(EF)) : this.startSpatial(EF, ZF, UF, pF, HF, FF, LF, yF, uF, this.earDistSq(FF, LF, yF), IV(EF))
          },
          soundPos: (FF, LF, yF, EF) => {
            const VF = this.core.get(EF);
            var UF;
            void 0 !== VF && (null === (UF = this.live.get(VF)) || void 0 === UF || UF.howl.pos(yF, LF, FF, VF))
          },
          soundSet: (FF, LF, yF, EF) => {
            const VF = this.core.get(FF),
              UF = void 0 === VF ? void 0 : this.live.get(VF);
            void 0 !== VF && UF && (this.setRel(VF, LF), UF.rate = yF, UF.howl.rate(yF, VF), UF.spatial && UF.howl.pannerAttr({
              refDistance: EF
            }, VF))
          },
          soundFade: (FF, LF, yF, EF) => {
            const VF = this.core.get(FF);
            void 0 !== VF && this.fade(VF, LF, yF, 0 !== (EF & vF.Rd.StopAfter))
          },
          soundStop: FF => {
            const LF = this.core.get(FF);
            var yF;
            void 0 !== LF && (null === (yF = this.live.get(LF)) || void 0 === yF || yF.howl.stop(LF), this.forget(LF))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new XV(((FF, LF) => this.howl(FF, LF)), (FF => {
          this.errors++, console.error("Audio preload failed", FF)
        }), EF)
      }
      preload(FF) {
        this.loader.preload(FF)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let FF = 0; FF < HV.length; FF++) {
          if (GV.d.has(pV[NV[FF]])) continue;
          const LF = [];
          for (const yF of [!1, !0]) {
            const EF = sV(FF, yF),
              VF = this.howls.get(EF);
            void 0 !== VF && "loading" !== VF.state() && LF.push({
              key: EF,
              howl: VF
            })
          }
          if (LF.some((FF => {
              let {
                howl: LF
              } = FF;
              return "loaded" === LF.state()
            })))
            for (const {
                key: FF,
                howl: yF
              }
              of LF) this.howls.delete(FF), "loaded" === yF.state() ? (0, JV.h)(yF) : yF.unload()
        }
      }
      onAudioEvent(FF, LF, yF, EF) {
        if (FF < vF.r.PlaySound || FF > vF.r.SoundReset) return !1;
        try {
          return (0, vF.ae)(FF, LF, yF, EF, this.handlers)
        } catch (VF) {
          return this.errors++, console.error("Audio event failed", VF), !0
        }
      }
      applyListener(FF) {
        const LF = 0 !== vF.x.underwater(FF, 0);
        LF !== this.underwater && (this.underwater = LF, this.listener.muffle(LF));
        const yF = 0 !== vF.x.waterNear(FF, 0);
        if (yF !== this.waterNear && (this.waterNear = yF, yF)) try {
          for (const FF of DV(qV)) {
            const LF = this.howl(FF, !1);
            "unloaded" === LF.state() && LF.load()
          }
        } catch (UF) {
          this.errors++, console.error("Audio preload failed", UF)
        }
        const EF = this.nextPose;
        for (let ZF = 0; ZF < 3; ZF++) EF[2 - ZF] = vF.x.listener(FF, 0, ZF), EF[5 - ZF] = vF.x.forward(FF, 0, ZF), EF[8 - ZF] = vF.x.up(FF, 0, ZF);
        0 === EF[3] && 0 === EF[4] && 0 === EF[5] && EF.set(this.posed ? this.pose.subarray(3) : mV, 3);
        for (let ZF = 0; ZF < 9; ZF++)
          if (!Number.isFinite(EF[ZF])) return;
        const VF = this.pose;
        if (this.posed) {
          let FF = !0;
          for (let LF = 0; LF < 9 && FF; LF++) FF = EF[LF] === VF[LF];
          if (FF) return
        }
        this.listener.apply(EF) && (VF.set(EF), this.posed = !0)
      }
      playGame(FF, LF, yF, EF, VF, UF, ZF) {
        const pF = PV(FF);
        if (null === pF) return kV.e;
        const uF = nV(pF),
          HF = pF[1] > 1 ? pF : null;
        if (!yF) {
          const {
            howl: FF,
            id: yF
          } = this.start(uF, !1, LF, 0, 1, ZF, HF);
          return this.gameSound(FF, yF, !1)
        }
        const NF = yF[0],
          rF = yF[1] + cV,
          AF = yF[2];
        if (!Number.isFinite(NF) || !Number.isFinite(rF) || !Number.isFinite(AF)) return kV.e;
        let CF;
        if (EF) {
          const FF = NF - EF[0],
            LF = rF - EF[1],
            yF = AF - EF[2];
          if (CF = FF * FF + LF * LF + yF * yF, CF > VF * VF) return kV.e
        } else CF = this.earDistSq(NF, rF, AF);
        const JF = this.startSpatial(uF, LF, 0, 1, ZF, NF, rF, AF, UF, CF, HF);
        return JF ? this.gameSound(JF.howl, JF.id, !0) : kV.e
      }
      setMaster(FF, LF) {
        this.level = zV(FF);
        const yF = LF ? this.level : 0;
        if (yF !== this.master) {
          this.master = yF;
          for (const [FF, LF] of this.live) LF.fadeMs = 0, LF.gain = LF.rel * this.master, (0, JV.d)(LF.howl, LF.gain, FF)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const LF of [...this.core.values()]) {
          var FF;
          null === (FF = this.live.get(LF)) || void 0 === FF || FF.howl.stop(LF)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [FF, LF] of [...this.live]) LF.howl.stop(FF), this.forget(FF);
        this.core.clear()
      }
      gameSound(FF, LF, yF) {
        const EF = {
          stop: () => (this.live.has(LF) && FF.stop(LF), EF),
          fade: (FF, yF, VF) => {
            var UF, ZF;
            const pF = this.level > 0 ? yF / this.level : yF > 0 && null !== (UF = null === (ZF = this.live.get(LF)) || void 0 === ZF ? void 0 : ZF.rel) && void 0 !== UF ? UF : 0;
            return this.fade(LF, pF, VF, !1), EF
          },
          rate: yF => {
            const VF = this.live.get(LF);
            return VF && (VF.rate = function(FF) {
              return FF > 0 && FF < 1 / 0 ? FF : 1
            }(yF), FF.rate(VF.rate, LF)), EF
          },
          getVolume: () => {
            var FF, yF;
            return (null !== (FF = null === (yF = this.live.get(LF)) || void 0 === yF ? void 0 : yF.rel) && void 0 !== FF ? FF : 0) * this.level
          },
          getRelativeVolume: () => {
            var FF, yF;
            return null !== (FF = null === (yF = this.live.get(LF)) || void 0 === yF ? void 0 : yF.rel) && void 0 !== FF ? FF : 0
          },
          setRelativeVolume: FF => (this.setRel(LF, FF), EF),
          setPannerAttr: VF => {
            if (yF && this.live.has(LF)) {
              const yF = {
                ...KV,
                refDistance: 3
              };
              for (const [FF, LF] of Object.entries(VF)) "number" !== typeof LF && "string" !== typeof LF || (yF[FF] = LF);
              FF.pannerAttr({
                coneOuterAngle: yF.coneOuterAngle
              }, LF), FF.pannerAttr(yF, LF)
            }
            return EF
          },
          setPosition: VF => (yF && this.live.has(LF) && Number.isFinite(VF[0] + VF[1] + VF[2]) && FF.pos(VF[2], VF[1], VF[0], LF), EF),
          setMuffle: yF => (this.live.has(LF) && this.listener.muffleSound(FF, LF, yF), EF)
        };
        return EF
      }
      startSpatial(FF, LF, yF, EF, VF, UF, ZF, pF, uF, HF, NF) {
        const rF = this.howl(FF, !0);
        let AF = null;
        if (!VF) {
          if (this.failed.has(rF)) return null;
          const yF = NV[FF] === hV ? null : (CF = HV[FF]).replace(/[_\-\s]*\d+$/, "") || CF,
            EF = function(FF, LF, yF) {
              return yF <= 0 ? 0 : FF * yF / Math.max(LF, yF)
            }(zV(LF), Math.sqrt(HF), uF);
          if (AF = new BV(yF, EF, this.now(), rF, this.voiceHost), !this.voices.admit(AF)) return null
        }
        var CF;
        this.loadOnFirstPlay(rF, NF, !0);
        const JF = function(FF, LF, yF, EF, VF) {
          if ("loaded" !== FF.state() || 0 !== FF._queue.length || !Number.isFinite(LF + yF + EF)) return VF();
          FF._pos = [EF, yF, LF];
          try {
            return VF()
          } finally {
            FF._pos = null
          }
        }(rF, UF, ZF, pF, (() => this.start(FF, !0, LF, yF, EF, VF, NF)));
        return AF && (AF.id = JF.id, AF.direct = "loaded" === rF.state() && !rF._playLock), rF.pannerAttr({
          coneOuterAngle: 360
        }, JF.id), rF.pannerAttr({
          ...KV,
          refDistance: uF
        }, JF.id), rF.pos(pF, ZF, UF, JF.id), !VF && this.posed && (0, bV.e)() && (0, bV.d)(pV[NV[FF]], HV[FF], UF - this.pose[2], pF - this.pose[0]), JF
      }
      aliveVoice(FF) {
        const LF = this.live.get(FF);
        if (!LF) return;
        const yF = LF.howl._soundById(FF);
        if (yF && !yF._ended) return LF;
        this.forget(FF)
      }
      earDistSq(FF, LF, yF) {
        if (!this.posed) return 0;
        const EF = FF - this.pose[2],
          VF = LF - this.pose[1],
          UF = yF - this.pose[0];
        return EF * EF + VF * VF + UF * UF
      }
      start(FF, LF, yF, EF, VF, UF, ZF) {
        const pF = zV(yF),
          uF = this.howl(FF, LF);
        this.loadOnFirstPlay(uF, ZF, LF);
        const HF = uF.play(JV.c),
          NF = pF * this.master;
        return (0, JV.d)(uF, NF, HF), this.live.set(HF, {
          howl: uF,
          rel: pF,
          gain: NF,
          fadeFrom: NF,
          fadeAt: 0,
          fadeMs: 0,
          rate: VF,
          handle: EF,
          spatial: LF,
          stopTimer: void 0
        }), 0 !== EF && this.core.set(EF, HF), 1 !== VF && uF.rate(VF, HF), UF && uF.loop(!0, HF), {
          howl: uF,
          id: HF
        }
      }
      loadOnFirstPlay(FF, LF, yF) {
        "unloaded" === FF.state() && (FF.load(), null !== LF && this.loadPick(LF, yF))
      }
      loadPick(FF, LF) {
        let [yF, EF] = FF;
        for (let UF = yF; UF < yF + EF; UF++) {
          var VF;
          const FF = this.howl(UF, LF);
          "unloaded" === FF.state() && "loading" !== (null === (VF = this.howls.get(sV(UF, !LF))) || void 0 === VF ? void 0 : VF.state()) && FF.load()
        }
      }
      howl(FF, LF) {
        const yF = sV(FF, LF);
        let EF = this.howls.get(yF);
        if (!EF) {
          const VF = this.createHowl(HV[FF], LF);
          VF.on("end", (FF => {
            VF.loop(FF) || this.forget(FF)
          })), VF.on("stop", (FF => {
            this.forget(FF)
          })), VF.on("play", (FF => {
            this.live.has(FF) && this.started.add(FF)
          })), VF.on("loaderror", (FF => {
            if ("loaded" !== VF.state()) {
              this.failed.add(VF);
              for (const [FF, LF] of this.live) LF.howl === VF && this.forget(FF)
            } else "number" === typeof FF && this.forget(FF)
          })), this.howls.set(yF, VF), EF = VF
        }
        return EF
      }
      setRel(FF, LF) {
        const yF = this.live.get(FF);
        yF && (SV(yF), yF.fadeMs = 0, yF.rel = zV(LF), yF.gain = yF.rel * this.master, (0, JV.d)(yF.howl, yF.gain, FF))
      }
      fade(FF, LF, yF, EF) {
        const VF = this.live.get(FF);
        if (!VF) return;
        SV(VF);
        const {
          howl: UF
        } = VF, ZF = this.gainNow(VF);
        VF.rel = zV(LF), VF.gain = VF.rel * this.master;
        const pF = yF > 0 ? Math.min(yF, 65535) : 0,
          uF = "loaded" !== UF.state() || UF._playLock,
          HF = 0 === pF || ZF === VF.gain || uF && UF._queue.some((FF => "fade" === FF.event));
        VF.fadeMs = HF ? 0 : pF, HF ? (0, JV.d)(UF, VF.gain, FF) : (VF.fadeFrom = ZF, VF.fadeAt = this.now(), UF.fade(ZF, VF.gain, pF, FF)), EF && (HF ? UF.stop(FF) : VF.stopTimer = setTimeout((() => {
          VF.stopTimer = void 0, UF.stop(FF)
        }), pF))
      }
      gainNow(FF) {
        if (FF.fadeMs > 0) {
          const LF = (this.now() - FF.fadeAt) / FF.fadeMs;
          if (LF < 1) return FF.fadeFrom + (FF.gain - FF.fadeFrom) * Math.max(0, LF);
          FF.fadeMs = 0
        }
        return FF.gain
      }
      forget(FF) {
        this.started.delete(FF);
        const LF = this.live.get(FF);
        LF && (SV(LF), this.live.delete(FF), 0 !== LF.handle && this.core.get(LF.handle) === FF && this.core.delete(LF.handle))
      }
    }

    function sV(FF, LF) {
      return 2 * FF + (LF ? 1 : 0)
    }

    function SV(FF) {
      void 0 !== FF.stopTimer && (clearTimeout(FF.stopTimer), FF.stopTimer = void 0)
    }
    var lV = yF(44070);

    function OV(FF, LF) {
      return LF.set(FF), LF
    }
    class jV {
      constructor(FF, LF, yF, EF) {
        this.key = FF, this.model = LF, this.host = EF, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.iK = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.yJ = !1, this.capacity = Math.max(1, Math.ceil(yF)), this.records = new Float32Array(this.capacity * dy.e), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * vF.ic.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(EF.cmd())
      }
      setOrigin(FF, LF, yF) {
        this.origin[0] = FF, this.origin[1] = LF, this.origin[2] = yF
      }
      markDirty(FF) {
        !this.yJ && FF >= 0 && FF < this.capacity && FF < vF.ic.Max && this.FW(FF, FF + 1)
      }
      commit(FF) {
        if (this.yJ) return;
        (FF = Math.min(Math.max(Math.floor(FF), 0), this.capacity, vF.ic.Max)) > this.count && this.FW(this.count, FF), this.count = FF;
        const {
          origin: LF,
          sentOrigin: yF,
          dirtyList: EF
        } = this, VF = this.iK !== FF, UF = yF[0] !== LF[0] || yF[1] !== LF[1] || yF[2] !== LF[2];
        if (0 === EF.length && !VF && !UF) return;
        const ZF = this.host.cmd();
        if (!ZF || !this.make(ZF)) return;
        const pF = EF.length,
          {
            records: uF,
            tailView: HF
          } = this;
        for (let NF = 0; NF < pF; NF++) {
          const FF = EF[NF],
            LF = FF * dy.e,
            yF = NF * vF.ic.Bytes,
            VF = 0 !== uF[LF + dy.g] ? vF.ic.Hidden : 0;
          HF.setUint32(yF, (FF | VF) >>> 0, !0), HF.setFloat32(yF + 4, uF[LF], !0), HF.setFloat32(yF + 8, uF[LF + 1], !0), HF.setFloat32(yF + 12, uF[LF + 2], !0)
        }
        if ((0, vF.Fe)(ZF, 0, this.key, FF, LF, pF, this.tailOf(pF))) {
          for (let FF = 0; FF < pF; FF++) this.isDirty[EF[FF]] = 0;
          EF.length = 0, this.iK = FF, yF[0] = LF[0], yF[1] = LF[1], yF[2] = LF[2]
        }
      }
      grow(FF) {
        (FF = Math.ceil(FF)) <= this.capacity || this.yJ || (this.records = OV(this.records, new Float32Array(FF * dy.e)), this.isDirty = OV(this.isDirty, new Uint8Array(FF)), this.tail = new Uint8Array(FF * vF.ic.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = FF)
      }
      dispose() {
        this.yJ || (this.yJ = !0, this.host.yJ(this, this.made ? this.key : null))
      }
      make(FF) {
        if (!this.made && FF) {
          const {
            item: LF,
            scale: yF,
            yaw: EF
          } = this.model;
          this.made = (0, vF.Je)(FF, 0, this.key, LF, yF, EF)
        }
        return this.made
      }
      tailOf(FF) {
        const LF = FF * vF.ic.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === LF || (this.tailCut = this.tail.subarray(0, LF)), this.tailCut
      }
      FW(FF, LF) {
        const {
          dirtyList: yF,
          isDirty: EF
        } = this;
        for (let VF = FF; VF < LF; VF++) 0 === EF[VF] && (EF[VF] = 1, yF.push(VF))
      }
    }
    var YV = yF(45398);
    const xV = new TextEncoder,
      TV = new Uint8Array(0),
      iV = [0, 0, 0];
    class dV {
      constructor(FF, LF) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: FF,
          serverId: LF,
          owes: FF => {
            this.owing.add(FF)
          },
          settled: (FF, LF) => {
            this.owing.delete(FF), LF && this.live.delete(FF)
          }
        }
      }
      create(FF, LF) {
        return function(FF) {
          return JF.l.includes(FF)
        }(FF) ? this.add({
          lifeform: AF.e.indexOf(FF)
        }, LF) : null
      }
      createCosmetic(FF, LF) {
        const yF = YV.COSMETIC_MODEL_KEYS.get(FF);
        return void 0 === yF ? null : this.add({
          attachment: yF
        }, LF)
      }
      add(FF, LF) {
        const yF = new FU(++this.keys, FF, LF, this.host);
        return this.live.add(yF), yF
      }
      disposeAll() {
        for (const FF of [...this.live]) FF.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const FF = this.host.cmd();
        for (const LF of this.owing)
          if (!LF.sync(FF)) return
      }
    }
    class FU {
      constructor(FF, LF, yF, EF) {
        this.key = FF, this.source = LF, this.scale = yF, this.host = EF, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = TV, this.perch = null, this.opacity = 1, this.owed = 1, this.yJ = !1, this.sync()
      }
      setPose(FF, LF) {
        this.yJ || (this.feet[0] = FF[0], this.feet[1] = FF[1], this.feet[2] = FF[2], this.yaw = LF, this.owed |= 2, this.sync())
      }
      setVisible(FF) {
        this.yJ || FF === this.visible || (this.visible = FF, this.owed |= 4, this.sync())
      }
      setClip(FF) {
        this.yJ || FF === this.clip || (this.clip = FF, this.clipBytes = null === FF ? TV : xV.encode(FF), this.owed |= 16, this.sync())
      }
      setPerch(FF) {
        this.yJ || (this.perch = FF, this.owed |= 32, this.sync())
      }
      setOpacity(FF) {
        !this.yJ && FF !== this.opacity && Number.isFinite(FF) && (this.opacity = FF, this.owed |= 64, this.sync())
      }
      dispose() {
        this.yJ || (this.yJ = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(FF) ? (this.host.settled(this, this.yJ), !0) : (this.host.owes(this), !1)
      }
      write(FF) {
        if (!FF) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, vF.Re)(FF, 0, this.key, this.source.lifeform, this.scale) : (0, vF.me)(FF, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: LF,
          perch: yF
        } = this, EF = (2 & LF ? vF.Mc.Pose : 0) | (4 & LF ? vF.Mc.Visible : 0) | (16 & LF ? vF.Mc.Clip : 0) | (32 & LF ? vF.Mc.Perch : 0) | (64 & LF ? vF.Mc.Opacity : 0);
        if (0 !== EF) {
          var VF, UF;
          if (!(0, vF.Qe)(FF, 0, this.key, EF, this.visible ? 1 : 0, yF ? 1 : 0, this.feet, this.yaw, yF ? this.host.serverId(yF.wU) : 0, null !== (VF = null === yF || void 0 === yF ? void 0 : yF.offset) && void 0 !== VF ? VF : iV, null !== (UF = null === yF || void 0 === yF ? void 0 : yF.yaw) && void 0 !== UF ? UF : 0, this.opacity, 16 & LF ? this.clipBytes : TV)) return !1;
          this.owed &= -119
        }
        if (8 & this.owed) {
          if (!(0, vF.Me)(FF, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var LU = yF(44388);

    function yU(FF, LF, yF, EF) {
      return (0, LU.c)(), (0, vF.zf)(FF, LF, yF, EF)
    }
    var EU = yF(44061),
      VU = yF(44399);
    const UU = [0, 0, 0],
      ZU = [0, 0, 0],
      pU = [0, 0, 0],
      uU = [0, 0, 0],
      HU = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      NU = [0, 0, 0],
      rU = [0, 0],
      AU = [1, 1, 1],
      CU = 1 / 3;
    const JU = FE.f;

    function GU(FF) {
      const LF = FE.c[FF],
        yF = LF && FE.f[LF.mainMultiblock];
      return yF && {
        main: yF,
        x: LF.compX,
        y: LF.compY,
        z: LF.compZ
      }
    }

    function eU(FF) {
      if (null === FF || void 0 === FF) return vF.Wc;
      const LF = +FF;
      return Number.isInteger(LF) && LF >= -2147483648 && LF <= 2147483647 && String(LF) === String(FF) ? LF : vF.Wc
    }

    function bU(FF, LF, yF) {
      return (0, vF.Hf)(FF, 0, LF, null !== yF && void 0 !== yF ? yF : Number.NaN)
    }
    class vU {
      constructor(FF) {
        this.deps = FF, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new dV((() => this.deps.cmd()), eU), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * dy.k), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new jE((FF => {
          const LF = this.deps.sendCmd();
          null !== LF && yU(LF, 0, EU.d.GameCodeMessage, (0, qy.h)((0, EU.B)(FF)))
        }), (() => this.deps.connectionSuspended()), lE), this.poolHost = {
          cmd: () => this.deps.cmd(),
          yJ: (FF, LF) => {
            this.livePools.delete(FF), null !== LF && (this.owedFrees.push(LF), this.flushOwed())
          }
        }, this.api = FF.api, this.live = FF.live, this.chunks = FF.chunks, this.items = FF.items, this.tables = FF.tables
      }
      isLocal(FF) {
        return null !== FF && void 0 !== FF && +FF === this.api.localId
      }
      assertLocal(FF, LF) {
        if (!this.isLocal(FF)) throw new Error(`Attempted to ${LF} for a player that is not the local player`)
      }
      YM(FF) {
        const LF = this.api.YM(FF);
        if (!LF) throw new Error(`Entity ${FF} has no replicated position`);
        return LF
      }
      checkValid(FF) {
        return !!this.deps.isSessionLive() && (null === FF || void 0 === FF || this.api.checkValid(FF))
      }
      isAlive(FF) {
        return !1 !== this.api.isAlive(FF)
      }
      getItemStat(FF, LF, yF) {
        return this.isLocal(FF) || null !== FF && "Player" === this.api.getEntityType(FF) ? this.tables.getItemStat(LF, yF) : this.tables.getDefaultItemStat(LF, yF)
      }
      getClientOption(FF, LF) {
        return this.assertLocal(FF, "get a client option"), this.tables.getClientOption(LF)
      }
      openShop(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          yF = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(FF, "open shop"), uF.j.Hr("showShopFromServer", {
          toggle: LF,
          TF: yF
        }, !0)
      }
      sendMessage(FF, LF, yF) {
        this.assertLocal(FF, "send a message");
        const EF = "string" === typeof LF ? [{
          str: LF,
          style: yF
        }] : LF;
        uF.j.Hr("chat", {
          content: EF
        }, !0)
      }
      getEntityType(FF) {
        return this.api.getEntityType(FF)
      }
      getEntityName(FF) {
        const LF = eU(FF);
        return LF === vF.Wc ? void 0 : (0, lV.f)(this.api, LF)
      }
      hasEffect(FF, LF) {
        const yF = eU(FF);
        return yF !== vF.Wc && (0, lV.e)(this.api, yF, LF)
      }
      getMetaInfo(FF) {
        return this.tables.getMetaInfo(FF)
      }
      getPlayerDbId(FF) {
        return this.assertLocal(FF, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(FF, LF, yF) {
        if (!this.chunks.dataCleared(FF, LF, yF)) return (0, lV.b)(this.api, FF, LF, yF)
      }
      eA(FF, LF, yF, EF) {
        this.setBlockId(FF, LF, yF, this.tables.getItemId(EF))
      }
      setOtherEntitySetting(FF, LF, yF, EF) {
        if (!this.isLocal(FF)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(vF.bd, yF)) throw new Error(`Unknown other-entity setting ${yF}`);
        const VF = vF.bd[yF],
          UF = eU(LF);
        if (UF === vF.Wc || !this.deps.beforeWrite()) return;
        const ZF = (0, qy.h)(EF);
        if (ZF.length > 16384) throw new Error(`The other-entity setting ${yF}'s value is over 16384 bytes`);
        const pF = this.api.memoryView(Uint8Array, this.api.scratch(), ZF.length, "set_other_entity_setting's value");
        pF && (pF.set(ZF), this.api.queries.setOtherEntitySetting(UF, VF, ZF.length))
      }
      getPositionView(FF) {
        return this.live.position(+FF)
      }
      readDrawnPosition(FF, LF) {
        return this.api.readDrawnPosition(eU(FF), LF)
      }
      getDrawnHeading(FF) {
        const LF = this.drawnEntity(FF);
        if (!LF) return null;
        if (1 === vF.mb.headingIsDrawn(LF, 0)) return vF.mb.heading(LF, 0);
        const yF = this.api.apiView;
        return this.isLocal(FF) && 0 === (vF.v.playerFlags(yF, 0) & vF.xd.FreeCam) ? vF.v.heading(yF, 0) : null
      }
      getDrawnEyeHeight(FF) {
        const LF = this.drawnEntity(FF),
          yF = LF ? vF.mb.eyeHeight(LF, 0) : 0;
        return yF > 0 ? yF : null
      }
      getServerOpacity(FF) {
        const LF = this.drawnEntity(FF);
        return LF ? vF.mb.opacity(LF, 0) : 1
      }
      isArmourPartWorn(FF, LF) {
        const yF = this.drawnEntity(FF);
        return null !== yF && 0 !== (vF.mb.armourWorn(yF, 0) & 1 << AF.b.indexOf(LF))
      }
      drawnEntity(FF) {
        const LF = eU(FF);
        return LF === vF.Wc || this.api.queries.directorEntity(LF) < vF.mb.BYTES ? null : this.api.scratchData(vF.mb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(FF) {
        const LF = eU(FF);
        return LF !== vF.Wc && 1 === this.api.queries.entityDrawn(LF)
      }
      getPlayerIds() {
        return VU.g.ids()
      }
      getPlayerCosmetics(FF) {
        var LF;
        return null !== (LF = (0, VU.h)(FF)) && void 0 !== LF ? LF : null
      }
      getLocalPlayerMovement() {
        const FF = vF.v.playerFlags(this.api.apiView, 0);
        return 0 === (FF & vF.xd.Replay) && this.api.readDrawnPosition(this.api.localId, pU) ? {
          onGround: 0 !== (FF & vF.xd.OnGround),
          jumpHeld: 0 !== (FF & vF.xd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return !hE(FF = this.deps.localPhysicsType()) && FF !== PF.n.SLEEPING;
        var FF
      }
      LO(FF) {
        return this.isLocal(FF) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var FF, LF;
        return "Gun" === (null === (FF = this.aliveHeld()) || void 0 === FF || null === (LF = FF.typeObj) || void 0 === LF ? void 0 : LF.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var FF, LF;
        const yF = (0, oE.c)(zE.b.get("crosshairGameView"), zE.b.get("crosshairShownOverride"));
        if (null !== yF) return yF;
        const EF = null === (FF = this.aliveHeld()) || void 0 === FF ? void 0 : FF.typeObj,
          VF = "Gun" === (null === EF || void 0 === EF ? void 0 : EF.type),
          UF = VF || !0 === (null === EF || void 0 === EF ? void 0 : EF.showsAimingUi),
          ZF = 0 === (vF.v.playerFlags(this.api.apiView, 0) & vF.xd.ZoomFirstPerson),
          pF = null !== (LF = this.tables.getClientOption("gunshotOrigin")) && void 0 !== LF ? LF : null;
        return (0, oE.f)({
          gun: VF,
          aimable: UF
        }, ZF, (0, sE.e)(), pF)
      }
      setCrosshairShown(FF) {
        zE.b.set({
          crosshairShownOverride: FF
        })
      }
      getInventoryFreeSlotCount(FF) {
        return this.isLocal(FF) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(FF) {
        return this.isLocal(FF) ? this.items.selectedSlot : null
      }
      getItemSlot(FF, LF) {
        return this.isLocal(FF) ? this.items.slot(LF) : null
      }
      swapInventorySlots(FF, LF) {
        return this.items.swap(FF, LF)
      }
      isPlayerCrouching(FF) {
        if (this.isLocal(FF)) return 0 !== (vF.v.playerFlags(this.api.apiView, 0) & vF.xd.Crouching);
        const LF = eU(FF);
        return LF !== vF.Wc && 1 === this.api.queries.entityCrouching(LF)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (vF.v.playerFlags(this.api.apiView, 0) & vF.xd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.VY()
      }
      getActionRay() {
        const FF = this.api.apiView;
        for (let LF = 0; LF < 3; LF++) HU.origin[LF] = vF.v.oLF(FF, 0, LF), HU.direction[LF] = vF.v.actionDir(FF, 0, LF);
        return HU
      }
      canModifyBlockAt(FF, LF, yF) {
        return 1 === this.api.queries.canModify(FF, LF, yF)
      }
      isSolidToPlayerBlockId(FF) {
        return this.tables.isSolidBlockId(FF) && !this.chunks.isWalkThrough(FF)
      }
      blockNameToBlockId(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(FF, LF)
      }
      blockIdToBlockName(FF) {
        return this.tables.nameOfId(FF)
      }
      sLF(FF, LF, yF, EF, VF) {
        return 1 === this.api.queries.terrainBlocked(EF, FF, LF, yF, eU(null !== VF && void 0 !== VF ? VF : null))
      }
      getChunkVersion(FF, LF, yF) {
        return this.chunks.version(FF, LF, yF)
      }
      scanBlocks(FF, LF, yF, EF, VF, UF, ZF, pF) {
        return this.chunks.scan(FF, LF, yF, EF, VF, UF, ZF, pF)
      }
      readColumnTops(FF, LF, yF, EF, VF, UF, ZF, pF, uF) {
        this.chunks.columnTops(FF, LF, yF, EF, VF, UF, ZF, pF, uF)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(FF, LF, yF) {
        return this.chunks.isLoaded(FF, LF, yF)
      }
      getBlockId(FF, LF, yF) {
        return this.chunks.Hp(FF, LF, yF)
      }
      playSound(FF, LF, yF, EF, VF) {
        let UF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(FF)) return null;
        const ZF = this.playSoundFrom(LF, yF, VF, UF);
        return 1 === EF ? ZF : ZF.rate(EF)
      }
      preloadSounds(FF) {
        var LF, yF;
        null === (LF = (yF = this.deps).preloadSounds) || void 0 === LF || LF.call(yF, FF)
      }
      prepareSoundMuffle(FF) {
        ! function(FF) {
          (0, dE.whenAudioOutput)((() => {
            (0, FV.i)((() => {
              const {
                ctx: LF,
                masterGain: yF
              } = dE.howlerOutput;
              LF && yF && UV(LF, yF, FF)
            }))
          }))
        }(FF)
      }
      setLavaMuffle(FF) {
        (0, ZV.g)(FF)
      }
      playSoundFrom(FF, LF, yF, EF) {
        var VF, UF;
        const ZF = this.deps.playSound;
        if (!ZF) return kV.e;
        const pF = null === yF || void 0 === yF ? void 0 : yF.WF,
          uF = null !== (VF = null === yF || void 0 === yF ? void 0 : yF.maxHearDist) && void 0 !== VF ? VF : 15,
          HF = null !== (UF = null === yF || void 0 === yF ? void 0 : yF.refDistance) && void 0 !== UF ? UF : 3;
        let NF = null;
        if (Array.isArray(pF)) UU[0] = pF[0], UU[1] = pF[1], UU[2] = pF[2], NF = UU;
        else if (void 0 !== pF && null !== pF) {
          const FF = eU(pF);
          if (!this.api.isLocal(FF)) {
            if (!this.api.readPosition(FF, UU)) return kV.e;
            NF = UU
          }
        }
        return ZF(FF, LF, NF, NF && this.ear(), uF, HF, EF)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, ZU)) ZU[1] += cV;
        else {
          const FF = this.api.apiView;
          if (0 === vF.v.viewProj(FF, 0, 3) && 0 === vF.v.viewProj(FF, 0, 7) && 0 === vF.v.viewProj(FF, 0, 11)) return null;
          for (let LF = 0; LF < 3; LF++) ZU[LF] = vF.v.eye(FF, 0, LF)
        }
        return Number.isFinite(ZU[0] + ZU[1] + ZU[2]) ? ZU : null
      }
      setBlockId(FF, LF, yF, EF) {
        if (!Number.isInteger(EF) || EF < 0 || EF > 65535) throw new Error(`Invalid block id ${EF}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(FF, LF, yF)) return;
        const VF = Math.floor(FF),
          UF = Math.floor(LF),
          ZF = Math.floor(yF),
          pF = this.predictedCells(VF, UF, ZF, EF);
        if (1 === this.api.queries.eA(VF, UF, ZF, EF)) {
          for (let FF = 0; FF < pF.length; FF += 5) this.chunks.setOverlay(pF[FF], pF[FF + 1], pF[FF + 2], pF[FF + 3], 1 === pF[FF + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(FF) {
        return (0, BE.i)(zE.b.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, FF)
      }
      createParticles(FF, LF) {
        return this.deps.particles.create(FF, LF)
      }
      playParticleEffect(FF) {
        this.deps.particles.playEffect(FF)
      }
      burstParticlePreset(FF, LF, yF) {
        this.deps.particles.burstPreset(FF, LF, yF)
      }
      createGameMesh(FF, LF, yF) {
        const EF = ++this.meshKeys,
          VF = this.deps.cmd();
        if (!VF) return EF;
        const {
          look: UF,
          colour: ZF
        } = function(FF) {
          switch (FF.kind) {
            case void 0:
            case "flatEmissive":
              return FF.onTop ? {
                look: vF.Nb.FlatOnTop,
                colour: [...FF.rgb, FF.alpha]
              } : FF.opaque ? {
                look: vF.Nb.FlatOpaque,
                colour: [...FF.rgb, 1]
              } : {
                look: vF.Nb.Flat,
                colour: [...FF.rgb, FF.alpha]
              };
            case "chevronPath":
              return {
                look: vF.Nb.Chevrons, colour: [...iE(FF.colour), FF.alpha]
              };
            case "furnaceFire":
              return {
                look: vF.Nb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(LF), pF = Math.floor(FF.positions.length / 3), uF = function(FF, LF) {
          const yF = Math.floor(FF.positions.length / 3),
            EF = FF.indices.length,
            VF = yF * (LF ? 5 : 3),
            UF = new Uint8Array(4 * (VF + EF)),
            ZF = new DataView(UF.buffer);
          for (let HF = 0; HF < 3 * yF; HF++) ZF.setFloat32(4 * HF, FF.positions[HF], !0);
          if (LF) {
            var pF;
            const LF = null !== (pF = FF.uvs) && void 0 !== pF ? pF : [];
            for (let FF = 0; FF < 2 * yF; FF++) {
              var uF;
              ZF.setFloat32(4 * (3 * yF + FF), null !== (uF = LF[FF]) && void 0 !== uF ? uF : 0, !0)
            }
          }
          for (let HF = 0; HF < EF; HF++) ZF.setUint32(4 * (VF + HF), FF.indices[HF], !0);
          return UF
        }(FF, (0, dy.n)(LF));
        return (0, vF.xe)(VF, 0, EF, UF, ZF, yF, pF, FF.indices.length, uF) && this.liveMeshes.add(EF), EF
      }
      setGameMesh(FF, LF) {
        var yF;
        const EF = this.deps.cmd();
        if (!EF) return;
        let VF = 0;
        LF.anchor && (VF |= vF.Qb.Anchor, NU[0] = LF.anchor[0], NU[1] = LF.anchor[1], NU[2] = LF.anchor[2]), void 0 !== LF.visible && (VF |= vF.Qb.Visible), LF.uvOffset && (VF |= vF.Qb.UvOffset, rU[0] = LF.uvOffset[0], rU[1] = LF.uvOffset[1]);
        const UF = null !== (yF = LF.visibility) && void 0 !== yF ? yF : 1;
        void 0 !== LF.visibility && (VF |= vF.Qb.Visibility), LF.scale && (VF |= vF.Qb.Scale, AU[0] = LF.scale[0], AU[1] = LF.scale[1], AU[2] = LF.scale[2]), 0 !== VF && (0, vF.Ae)(EF, 0, FF, VF, LF.visible ? 1 : 0, NU, rU, UF, AU)
      }
      disposeGameMesh(FF) {
        const LF = this.deps.cmd();
        LF && !(0, vF.ze)(LF, 0, FF) || this.liveMeshes.delete(FF)
      }
      hasPackModel(FF) {
        var LF, yF, EF;
        return null !== (LF = null === (yF = (EF = this.deps).hasPackModel) || void 0 === yF ? void 0 : yF.call(EF, FF)) && void 0 !== LF && LF
      }
      disposeGameOutput() {
        const FF = FF => {
          try {
            FF()
          } catch (LF) {
            console.error("Error freeing client game output", LF)
          }
        };
        for (const LF of [...this.liveMeshes]) FF((() => {
          this.disposeGameMesh(LF)
        }));
        for (const LF of [...this.livePools]) FF((() => {
          LF.dispose()
        }));
        FF((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), FF((() => {
          this.setGroundArrowStyle(null)
        })), FF((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), FF((() => {
          this.setCrosshairShown(null)
        })), FF((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), FF((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(FF, LF) {
        const yF = this.tables.idOf(FF.item);
        if (void 0 === yF) return null;
        const EF = new jV(++this.poolKeys, {
          item: yF,
          scale: FF.scale,
          yaw: FF.yaw
        }, LF, this.poolHost);
        return this.livePools.add(EF), EF
      }
      createMobModel(FF, LF) {
        return this.mobModels.create(FF, LF)
      }
      createCosmeticModel(FF, LF) {
        return this.mobModels.createCosmetic(FF, LF)
      }
      setRouteChevrons(FF) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !FF || 0 === FF.cells.length) return;
        const LF = `${FF.colour} ${FF.alpha}`;
        LF !== this.routeLook && (this.routeLook = LF, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(FF) {
          const [LF, yF, EF] = FF[0].pos, VF = [], UF = [], ZF = [];
          return FF.forEach(((FF, pF) => {
            let {
              pos: uF,
              way: [HF, NF]
            } = FF;
            const rF = uF[0] - LF + .5,
              AF = uF[1] - yF + .04,
              CF = uF[2] - EF + .5,
              [JF, GF] = [.35 * -NF, .35 * HF],
              [eF, bF] = [pF * CU, (pF + 1) * CU],
              vF = VF.length / 3;
            VF.push(rF - .5 * HF + JF, AF, CF - .5 * NF + GF), VF.push(rF - .5 * HF - JF, AF, CF - .5 * NF - GF), VF.push(rF + .5 * HF + JF, AF, CF + .5 * NF + GF), VF.push(rF + .5 * HF - JF, AF, CF + .5 * NF - GF), UF.push(0, eF, 1, eF, 0, bF, 1, bF), ZF.push(vF, vF + 1, vF + 2, vF + 1, vF + 3, vF + 2)
          })), {
            positions: VF,
            uvs: UF,
            indices: ZF
          }
        }(FF.cells), {
          kind: "chevronPath",
          colour: FF.colour,
          alpha: FF.alpha
        }, FF.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(FF) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(FF, 250) / 1e3 * 1.2 * CU) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(FF) {
        this.pendingStyle = FF, this.flushOwed()
      }
      setLavaLights(FF, LF) {
        const yF = 4 * Math.max(0, Math.min(LF, dy.k));
        for (let EF = 0; EF < this.pendingLava.length; EF++) this.pendingLava[EF] = EF < yF ? FF[EF] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const FF = this.owedFrees;
        if (0 === FF.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const LF = this.deps.cmd();
        if (!LF) return FF.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let yF = 0;
        for (; yF < FF.length && (0, vF.Ge)(LF, 0, FF[yF]);) yF++;
        FF.splice(0, yF);
        const EF = this.pendingStyle;
        if (void 0 !== EF) {
          (EF ? (0, vF.Lf)(LF, 0, EF.width, EF.alpha, 1, EF.endAtSolidFace ? 1 : 0) : (0, vF.Lf)(LF, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const VF = this.pendingFar;
        void 0 !== VF && (0, vF.Ef)(LF, 0, null !== VF && void 0 !== VF ? VF : 0, null === VF ? 1 : 0) && (this.pendingFar = void 0);
        const UF = this.pendingTurn;
        void 0 !== UF && (0, vF.fe)(LF, 0, UF.direction, UF.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, vF.Sf)(LF, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(FF, LF) {
        const yF = this.deps.cmd(),
          EF = eU(FF);
        yF && EF !== vF.Wc && (0, vF.Zf)(yF, 0, EF, LF)
      }
      setFacingTolerance(FF, LF) {
        const yF = this.deps.cmd(),
          EF = eU(FF);
        yF && EF !== vF.Wc && bU(yF, EF, LF)
      }
      forEachEntity(FF) {
        const {
          api: LF
        } = this;
        for (let yF = 0; yF < LF.idStr.length; yF++) {
          const EF = LF.idStr[yF];
          null === EF || gF(LF.kinds[yF]) || FF(EF)
        }
      }
      getEntityInfo(FF) {
        return this.deps.entityInfo.get(FF)
      }
      isEntityInteractable(FF) {
        const LF = eU(FF);
        return LF !== vF.Wc && 1 === this.api.queries.entityInteractable(LF)
      }
      isLocalPlayer(FF) {
        return this.isLocal(FF)
      }
      getLineOwner(FF) {
        var LF;
        const yF = null === (LF = this.deps.entityInfo.get(FF)) || void 0 === LF ? void 0 : LF.meshOpts;
        if (!yF) return null;
        try {
          const {
            lineToEId: FF
          } = JSON.parse(yF);
          return null !== FF && void 0 !== FF ? FF : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const FF = this.api.apiView;
        return uU[0] = vF.v.eye(FF, 0, 0), uU[1] = vF.v.eye(FF, 0, 1), uU[2] = vF.v.eye(FF, 0, 2), uU
      }
      getCameraFar() {
        return vF.v.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(FF) {
        null !== FF && (this.farSet = !0), this.pendingFar = FF, this.flushOwed()
      }
      turnCamera(FF, LF) {
        this.writeTurn({
          direction: [FF[0], FF[1], FF[2]],
          ms: LF
        })
      }
      writeTurn(FF) {
        const LF = this.deps.cmd();
        this.pendingTurn = LF && !(0, vF.fe)(LF, 0, FF.direction, FF.ms) ? FF : void 0
      }
      clearPickupDelay(FF) {
        const LF = this.deps.cmd(),
          yF = eU(FF);
        LF && yF !== vF.Wc && (0, vF.ie)(LF, 0, yF)
      }
      sendChat(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const yF = this.deps.sendCmd();
        return null !== yF && yU(yF, 0, EU.d.Chat, (0, qy.h)((0, EU.q)({
          xN: FF,
          TN: LF
        })))
      }
      sendMessageToServer(FF, LF) {
        this.gameMessages.push(FF, LF)
      }
      predictedCells(FF, LF, yF, EF) {
        const VF = this.chunks,
          UF = [],
          ZF = (FF, LF, yF, EF, VF) => {
            UF.push(FF, LF, yF, EF, this.tables.blockRootId(VF) === this.tables.blockRootId(EF) ? 0 : 1)
          },
          pF = VF.Hp(FF, LF, yF),
          uF = GU(pF);
        if (uF) {
          const [EF, UF, HF] = [FF - uF.x, LF - uF.y, yF - uF.z], NF = JU[VF.Hp(EF, UF, HF)], rF = null === NF || void 0 === NF ? void 0 : NF.positions.some((FF => FF.id === pF && FF.x === uF.x && FF.y === uF.y && FF.z === uF.z));
          for (const FF of (rF && NF ? NF : uF.main).positions) VF.Hp(EF + FF.x, UF + FF.y, HF + FF.z) === FF.id && ZF(EF + FF.x, UF + FF.y, HF + FF.z, 0, FF.id)
        }
        const HF = GU(EF);
        if (HF)
          for (const rF of HF.main.positions) {
            const [EF, UF, pF] = [FF + rF.x - HF.x, LF + rF.y - HF.y, yF + rF.z - HF.z];
            ZF(EF, UF, pF, rF.id, VF.Hp(EF, UF, pF))
          } else ZF(FF, LF, yF, EF, pF);
        const NF = this.tables;
        if ((0 !== NF.attachedTopOf(pF) || 0 !== NF.attachedTopOf(EF)) && VF.isLoaded(FF, LF + 1, yF)) {
          let uF = VF.Hp(FF, LF + 1, yF);
          for (let EF = 0; EF < UF.length; EF += 5) UF[EF] === FF && UF[EF + 1] === LF + 1 && UF[EF + 2] === yF && (uF = UF[EF + 3]);
          const HF = this.attachedTopWrite(pF, EF, uF);
          void 0 !== HF && ZF(FF, LF + 1, yF, HF, uF)
        }
        return UF
      }
      attachedTopWrite(FF, LF, yF) {
        const EF = this.tables,
          VF = EF.attachedTopOf(FF),
          UF = EF.attachedTopOf(LF),
          ZF = 0 !== VF && 0 !== yF && EF.blockRootId(yF) === EF.blockRootId(VF);
        return 0 !== VF && 0 !== UF && EF.blockRootId(FF) === EF.blockRootId(LF) ? ZF && yF !== UF ? UF : void 0 : 0 === UF || !ZF && 0 !== yF ? ZF ? 0 : void 0 : UF
      }
    }
    const QU = vF.dc + vF.hc * vF.nc.BYTES,
      MU = 2147483647,
      wU = new TextDecoder,
      aU = new TextEncoder,
      RU = Object.freeze({
        xZ: 0,
        ku: null,
        amountAddedToSlot: 0
      }),
      qU = new Proxy({}, {
        get: () => () => vF.ad
      });

    function gU(FF) {
      return Number.isInteger(FF) && FF >= 0 && FF <= 65535
    }

    function fU(FF) {
      return Number.isInteger(FF) && FF >= 0 && FF <= 4294967295
    }
    class tU {
      constructor(FF) {
        this.deps = FF, this.kL = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(vF.hc), this.ids = new Uint16Array(vF.hc), this.amounts = new Uint16Array(vF.hc), this.attrRead = new Float64Array(vF.hc).fill(-1), this.stale = new Uint16Array(vF.hc), this.staleVersion = new Uint32Array(vF.hc), this.instances = new Uint32Array(vF.hc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(FF) {
        var LF;
        return Number.isInteger(FF) && FF >= 0 && FF < this.len && 0 !== this.ids[FF] && null !== (LF = this.facades[FF]) && void 0 !== LF ? LF : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const FF = [];
        for (let LF = 0; LF < Math.min(vF.gd, this.len); LF++) FF.push(this.slot(LF));
        return FF
      }
      freeSlots() {
        let FF = 0;
        for (let LF = 0; LF < Math.min(vF.gd - vF.i, this.len); LF++) 0 === this.ids[LF] && FF++;
        return FF
      }
      amountOf(FF) {
        let LF = 0;
        for (let EF = 0; EF < Math.min(vF.gd, this.len); EF++) {
          const VF = this.slot(EF);
          var yF;
          if ((null === VF || void 0 === VF ? void 0 : VF.name) === FF) LF += null !== (yF = VF.amount) && void 0 !== yF ? yF : 1
        }
        return LF
      }
      instance(FF) {
        var LF;
        return null !== (LF = this.instances[FF]) && void 0 !== LF ? LF : 0
      }
      watch(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      touch() {
        this.version++
      }
      flush(FF) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const yF of [...this.listeners]) try {
            yF()
          } catch (LF) {
            FF(LF)
          }
        }
      }
      chestOpened(FF, LF, yF) {
        this.kL[0] = FF, this.kL[1] = LF, this.kL[2] = yF, this.version++
      }
      refresh() {
        const FF = this.deps.api.apiView,
          LF = vF.v.inventoryViewPtr(FF, 0),
          yF = vF.v.inventoryVersion(FF, 0),
          EF = vF.v.selectedSlot(FF, 0);
        EF !== this.selected && (this.selected = EF, this.version++);
        const VF = vF.v.slotIcon(FF, 0);
        if (VF !== this.slotIconId && (this.slotIconId = VF, this.iconChanged = !0), LF === this.viewPtr && yF === this.viewVersion) return;
        this.viewPtr = LF, this.viewVersion = yF;
        const UF = this.deps.api.memoryData(LF, QU, 4, "the inventory view"),
          ZF = UF ? Math.min(UF.getUint32(0, !0), vF.hc) : 0;
        ZF !== this.len && (this.len = ZF, this.version++);
        let pF = 0;
        for (let uF = 0; uF < vF.hc; uF++) {
          const FF = vF.dc + uF * vF.nc.BYTES,
            LF = null !== UF && uF < ZF ? vF.nc.item(UF, FF) : 0;
          if (0 === LF || null === UF) {
            0 !== this.ids[uF] && (this.ids[uF] = 0, this.attrRead[uF] = -1, this.instances[uF]++, this.version++);
            continue
          }
          const yF = vF.nc.amount(UF, FF),
            EF = vF.nc.attrVersion(UF, FF);
          LF === this.ids[uF] && yF === this.amounts[uF] || this.fill(uF, LF, yF), EF !== this.attrRead[uF] && (this.stale[pF] = uF, this.staleVersion[pF] = EF, pF++)
        }
        pF > 0 && this.fetchAttributes(pF)
      }
      fill(FF, LF, yF) {
        const {
          tables: EF
        } = this.deps, VF = LF !== this.ids[FF];
        let UF = this.facades[FF];
        UF || (UF = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[FF] = UF), VF && (UF.name = EF.nameOfId(LF), UF.typeObj = EF.itemType(LF), UF.attributes = {
          customAttributes: {}
        }, this.attrRead[FF] = -1, this.instances[FF]++), UF.amount = 0 === yF ? null : yF, this.ids[FF] = LF, this.amounts[FF] = yF, this.version++
      }
      fetchAttributes(FF) {
        const {
          api: LF,
          onError: yF
        } = this.deps, EF = LF.memoryView(Uint16Array, LF.scratch(), FF, "item_attributes_batch's slots");
        if (!EF) return void this.markRead(FF);
        EF.set(this.stale.subarray(0, FF));
        const VF = LF.queries.itemAttributesBatch(FF),
          UF = 4294967295 === VF ? null : LF.memoryData(LF.scratch(), VF, 4, "item_attributes_batch's answer");
        if (!UF) return void this.markRead(FF);
        const ZF = new Uint8Array(UF.buffer, UF.byteOffset, VF);
        for (let uF = 0; uF + 8 <= VF;) {
          const FF = UF.getUint16(uF, !0),
            LF = UF.getUint32(uF + 4, !0),
            EF = ZF.subarray(uF + 8, uF + 8 + LF);
          uF += 8 + (0, eF.Qe)(LF);
          const VF = this.facades[FF];
          if (VF && 0 !== this.ids[FF] && 0 !== LF) {
            try {
              VF.attributes = JSON.parse(wU.decode(EF))
            } catch (pF) {
              yF(pF)
            }
            this.version++
          }
        }
        this.markRead(FF)
      }
      markRead(FF) {
        for (let LF = 0; LF < FF; LF++) this.attrRead[this.stale[LF]] = this.staleVersion[LF]
      }
      swap(FF, LF) {
        return gU(FF) && gU(LF) && this.settle(this.queries().invSwap(FF, LF))
      }
      move(FF, LF, yF) {
        return gU(FF) && gU(LF) && fU(yF) && this.settle(this.queries().invMove(FF, LF, yF))
      }
      quickMove(FF, LF, yF, EF) {
        var VF, UF;
        if (!gU(FF) || !gU(LF) || !gU(yF) || null !== EF && !fU(EF)) return null;
        const ZF = this.queries().invQuickMove(FF, LF, yF, null === EF ? -1 : Math.min(EF, MU)),
          pF = ZF === vF.ad ? vF.Db : null !== (VF = null === (UF = this.extras()) || void 0 === UF ? void 0 : UF[1]) && void 0 !== VF ? VF : vF.Db;
        return this.settle(ZF), pF === vF.Db ? null : pF
      }
      remove(FF, LF, yF) {
        return gU(FF) && fU(LF) && this.settle(this.queries().invRemove(FF, LF, yF ? 1 : 0))
      }
      selectSlot(FF) {
        return gU(FF) && this.settle(this.queries().selectSlot(FF))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(FF, LF, yF) {
        if (!gU(FF) || !Number.isInteger(LF)) return !1;
        const [EF, VF, UF] = yF;
        return this.settle(this.queries().invEnchant(FF, LF, Math.floor(EF), Math.floor(VF), Math.floor(UF)))
      }
      craft(FF, LF, yF) {
        let EF;
        try {
          EF = this.deps.tables.getItemId(FF)
        } catch {
          return RU
        }
        if (!gU(LF) || null !== yF && (Number.isNaN(yF) || yF < 0)) return RU;
        const VF = null === yF || yF > MU ? -1 : Math.floor(yF),
          UF = this.queries().craft(EF, LF, VF);
        let ZF = RU;
        const pF = UF === vF.ad ? null : this.extras();
        if (pF) {
          const [FF, LF, yF] = pF;
          ZF = {
            xZ: FF,
            ku: LF === vF.Db ? null : LF,
            amountAddedToSlot: yF
          }
        }
        return this.settle(UF), ZF
      }
      salvage(FF, LF, yF) {
        let EF;
        try {
          EF = this.deps.tables.getItemId(LF)
        } catch {
          return !1
        }
        return gU(FF) && Number.isInteger(yF) && this.settle(this.queries().salvage(FF, EF, Math.max(Math.min(yF, MU), -MU)))
      }
      craftingView(FF, LF, yF) {
        var EF;
        if (this.stopped) return null;
        const {
          api: VF,
          onError: UF
        } = this.deps, ZF = FF ? aU.encode(FF) : null;
        if (null !== ZF) {
          if (ZF.length > 1024) return UF(new Error(`The crafting station ${FF}'s name is over 1024 bytes`)), null;
          const LF = VF.memoryView(Uint8Array, VF.scratch(), ZF.length, "crafting_view's station");
          if (!LF) return null;
          LF.set(ZF)
        }
        const pF = gU(LF) && gU(yF),
          uF = VF.queries.craftingView(null !== (EF = null === ZF || void 0 === ZF ? void 0 : ZF.length) && void 0 !== EF ? EF : 0, pF ? LF : 0, pF ? yF : 0);
        return uF < vF.eb.BYTES ? (VF.reportCorruption(`crafting_view's answer of ${uF} bytes`), null) : VF.memoryData(VF.scratch(), uF, 1, "crafting_view's answer")
      }
      queries() {
        var FF, LF;
        return !1 === (null === (FF = (LF = this.deps).beforeOp) || void 0 === FF ? void 0 : FF.call(LF)) ? (this.stopped = !0, qU) : this.deps.api.queries
      }
      extras() {
        const {
          api: FF
        } = this.deps;
        return FF.memoryView(Uint32Array, FF.scratch(), 3, "a sync query's extra words")
      }
      settle(FF) {
        if (FF === vF.Zc)(0, LU.c)();
        else if (FF !== vF.ad) {
          const LF = this.deps.cmd();
          LF && function(FF, LF, yF) {
            return (0, LU.c)(), (0, vF.fg)(FF, LF, yF)
          }(LF, 0, FF) || this.deps.onError(new Error(`Sync op ${FF}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), FF !== vF.ad
      }
    }
    const XU = 1 / .6,
      kU = [0, 1, 0],
      PU = [0, 0, 0],
      nU = new Uint8Array(0),
      IU = 1.2 * Ky.g.jC,
      DU = new TextEncoder,
      WU = [0, 0, 0],
      KU = [0, 0, 0],
      cU = new Map;

    function mU(FF) {
      let LF = cU.get(FF);
      return LF || (cU.size >= 64 && cU.clear(), LF = DU.encode(`{"emitRate":${FF}}`), cU.set(FF, LF)), LF
    }

    function hU(FF) {
      return Number.isFinite(FF) && FF > 0 ? FF : 0
    }

    function zU(FF, LF) {
      for (let yF = 0; yF < 3; yF++) {
        const EF = Math.abs(LF[yF]);
        WU[yF] = FF[yF] - EF, KU[yF] = 2 * EF
      }
      return Number.isFinite(WU[0] + WU[1] + WU[2] + KU[0] + KU[1] + KU[2])
    }

    function BU(FF, LF) {
      return "pos1" === FF || "pos2" === FF ? void 0 : LF
    }

    function oU(FF, LF, yF) {
      return FF.length > vF.td.MaxOpts ? (yF(new Error(`${LF}'s particle opts are over ${vF.td.MaxOpts} bytes of JSON`)), null) : FF
    }
    const sU = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class SU {
      constructor(FF) {
        this.deps = FF, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(FF, LF) {
        var yF;
        const EF = this.sink(),
          VF = null !== (yF = LF.half) && void 0 !== yF ? yF : PU;
        if (!EF || this.live >= vF.td.MaxLiveKeys || this.nextKey > vF.td.MaxKey || !zU(LF.pos, VF)) return sU;
        const UF = this.nextKey,
          ZF = oU(function(FF) {
            var LF, yF, EF;
            const VF = JSON.stringify({
              texture: "string" === typeof FF.texture ? FF.texture : "smokePuff",
              capacity: FF.capacity,
              minLifeTime: FF.minLifeTime,
              maxLifeTime: FF.maxLifeTime,
              minSize: FF.minSize,
              maxSize: FF.maxSize,
              minEmitPower: FF.minEmitPower,
              maxEmitPower: FF.maxEmitPower,
              emitRate: hU(FF.emitRate),
              gravity: null !== (LF = FF.gravity) && void 0 !== LF ? LF : PU,
              dir1: null !== (yF = FF.dir1) && void 0 !== yF ? yF : kU,
              dir2: null !== (EF = FF.dir2) && void 0 !== EF ? EF : kU,
              colorGradients: FF.colorGradients,
              blendMode: FF.blendMode,
              shrinkFrom: FF.shrinkFrom
            });
            return DU.encode(VF)
          }(FF), "createParticles", this.deps.onError),
          pF = FF.isLocal ? vF.td.Local : 0;
        return ZF && (0, vF.$e)(EF, 0, UF, 0, vF.td.PresetNone, pF, WU, KU, ZF) ? (this.nextKey++, this.live++, this.started = !0, new lU(this, this.session, UF, FF, VF)) : sU
      }
      playEffect(FF) {
        const LF = this.sink(),
          {
            pos1: yF,
            pos2: EF
          } = FF;
        if (!LF || !yF || !EF) return;
        for (let UF = 0; UF < 3; UF++) WU[UF] = Math.min(yF[UF], EF[UF]), KU[UF] = Math.abs(EF[UF] - yF[UF]);
        if (!Number.isFinite(WU[0] + WU[1] + WU[2] + KU[0] + KU[1] + KU[2])) return;
        const VF = oU(DU.encode(JSON.stringify(FF, BU)), "playParticleEffect", this.deps.onError);
        VF && (0, vF.We)(LF, 0, 0, vF.td.PresetNone, vF.td.HasBox, 0, WU, KU, VF)
      }
      burstPreset(FF, LF, yF) {
        const EF = this.sink(),
          VF = Math.min(Math.floor(yF), vF.td.MaxBurst);
        if (!EF || !Object.hasOwn(vF.Tb, FF) || !(VF > 0)) return;
        const UF = IU;
        for (let ZF = 0; ZF < 3; ZF++) WU[ZF] = LF[ZF] - UF / 2, KU[ZF] = UF;
        Number.isFinite(WU[0] + WU[1] + WU[2]) && (0, vF.We)(EF, 0, 0, vF.Tb[FF], vF.td.HasBox, VF, WU, KU, nU)
      }
      sessionEnded() {
        this.session++;
        const FF = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !FF || (0, vF.df)(FF, 0)
      }
      isSession(FF) {
        return FF === this.session
      }
      sinkFor(FF) {
        return this.isSession(FF) ? this.deps.cmd() : null
      }
      stop(FF, LF) {
        const yF = this.sinkFor(FF);
        yF && (0, vF.ff)(yF, 0, LF) && this.live--
      }
    }
    class lU {
      constructor(FF, LF, yF, EF, VF) {
        this.owner = FF, this.session = LF, this.key = yF, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(VF[0]), Math.abs(VF[1]), Math.abs(VF[2])], this.rate = hU(EF.emitRate), this.emitted = this.rate > 0;
        const UF = EF.maxLifeTime * XU * 1e3 + 250;
        this.stopDelayMs = UF >= 0 ? Math.min(UF, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(FF, LF) {
        const yF = this.sink();
        if (yF) {
          if (LF)
            for (let FF = 0; FF < 3; FF++) this.half[FF] = Math.abs(LF[FF]);
          zU(FF, this.half) && (0, vF.if)(yF, 0, this.key, vF.td.HasBox, WU, KU, nU)
        }
      }
      setEmitRate(FF) {
        const LF = this.sink(),
          yF = hU(FF);
        LF && yF !== this.rate && (0, vF.if)(LF, 0, this.key, 0, PU, PU, mU(yF)) && (this.rate = yF, this.emitted ||= yF > 0)
      }
      emit(FF) {
        const LF = this.sink(),
          yF = Math.min(Math.floor(FF), vF.td.MaxBurst);
        LF && yF > 0 && (0, vF.We)(LF, 0, this.key, vF.td.PresetNone, 0, yF, PU, PU, nU) && (this.emitted = !0)
      }
      emitPoints(FF, LF, yF) {
        const EF = this.sink(),
          VF = Math.min(Math.floor(yF), vF.td.MaxPoints, Math.floor(LF.length / 4));
        if (!EF || !(VF > 0) || !Number.isFinite(FF[0] + FF[1] + FF[2])) return;
        const UF = new Uint8Array(LF.buffer, LF.byteOffset, VF * vF.td.PointBytes);
        (0, vF._e)(EF, 0, this.key, VF, FF, UF) && (this.emitted = !0)
      }
      setDirections(FF, LF) {
        const yF = this.sink();
        if (!yF || !Number.isFinite(FF[0] + FF[1] + FF[2] + LF[0] + LF[1] + LF[2])) return;
        const EF = DU.encode(JSON.stringify({
          dir1: [FF[0], FF[1], FF[2]],
          dir2: [LF[0], LF[1], LF[2]]
        }));
        (0, vF.if)(yF, 0, this.key, 0, PU, PU, EF)
      }
      stop() {
        const FF = this.sink();
        this.stopped = !0, FF && (this.emitted ? (this.rate > 0 && (0, vF.if)(FF, 0, this.key, 0, PU, PU, mU(0)), setTimeout((() => {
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
    const OU = JF.p,
      jU = new TextDecoder;

    function YU(FF, LF) {
      const {
        serverIds: yF,
        kinds: EF
      } = FF;
      let VF = 0;
      for (let UF = 0; UF < yF.length; UF++) {
        const FF = yF[UF];
        if (FF !== vF.Wc && !gF(EF[UF])) {
          if (VF === LF.length) {
            const FF = new Int32Array(Math.max(64, 2 * VF));
            FF.set(LF), LF = FF
          }
          LF[VF++] = FF
        }
      }
      return {
        ids: LF,
        count: VF
      }
    }

    function xU(FF, LF) {
      return FF.length >= LF ? FF : new Int32Array(Math.max(LF, 2 * FF.length))
    }

    function TU(FF, LF, yF, EF) {
      for (let VF = 0; VF < yF; VF += 4096) {
        const UF = Math.min(4096, yF - VF),
          ZF = FF.memoryView(Int32Array, FF.scratch(), UF, "entity_info_batch's ids");
        if (!ZF) return !1;
        ZF.set(LF.subarray(VF, VF + UF));
        const pF = FF.queries.entityInfoBatch(UF),
          uF = 4294967295 === pF ? null : FF.memoryData(FF.scratch(), pF, 4, "entity_info_batch's records");
        if (!uF) return !1;
        for (let FF = 0; FF + vF.Hb.BYTES <= pF;) {
          const LF = vF.Hb.len(uF, FF);
          EF(vF.Hb.serverId(uF, FF), iU(uF, FF, LF)), FF += vF.Hb.BYTES + (0, eF.Qe)(LF)
        }
      }
      return !0
    }

    function iU(FF, LF, yF) {
      var EF, VF, UF;
      const ZF = vF.Hb.kind(FF, LF),
        pF = 0 === ZF ? null : fF(ZF);
      if (null === pF) return null;
      const uF = vF.Hb.variation(FF, LF),
        HF = vF.Hb.pose(FF, LF),
        NF = vF.Hb.meta(FF, LF),
        rF = vF.Hb.mesh(FF, LF),
        AF = 0 !== (vF.Hb.flags(FF, LF) & vF.Fb.HasOpts),
        CF = OU[pF];
      return Object.freeze({
        type: pF,
        variation: uF === vF.Yc ? void 0 : null !== (EF = null !== (VF = null === CF || void 0 === CF ? void 0 : CF[uF]) && void 0 !== VF ? VF : null === CF || void 0 === CF ? void 0 : CF[0]) && void 0 !== EF ? EF : "default",
        pose: HF === vF.bc ? void 0 : null !== (UF = vF.Ab[HF]) && void 0 !== UF ? UF : vF.Ab[0],
        metaInfo: NF === vF.bc ? void 0 : vF.Jc[NF],
        meshKind: rF === vF.bc ? void 0 : vF.Fc[rF],
        meshOpts: AF ? jU.decode(new Uint8Array(FF.buffer, FF.byteOffset + LF + vF.Hb.BYTES, yF)) : void 0
      })
    }
    const dU = 1,
      FZ = 2;
    class LZ {
      constructor(FF) {
        this.deps = FF, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(FF, LF) {
        this.wanted = LF ? this.wanted | FF : this.wanted & ~FF;
        const yF = 0 !== this.wanted;
        if (yF === this.held) return;
        const EF = this.deps.cmd();
        null !== EF ? (0, vF.kg)(EF, 0, yF ? 1 : 0) ? (this.held = yF, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class yZ {
      constructor(FF) {
        this.deps = FF, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(FF) {
        var LF;
        return this.complete || this.fill(), null !== (LF = this.entries.get("string" === typeof FF ? FF : String(FF))) && void 0 !== LF ? LF : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(FF) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const FF = new Int32Array(2 * this.pending.length);
            FF.set(this.pending), this.pending = FF
          }
          this.pending[this.pendingCount++] = FF
        }
      }
      removed(FF) {
        this.entries.size > 0 && this.entries.delete(String(FF))
      }
      refresh() {
        const FF = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (FF > 0 && this.complete) {
          const {
            api: LF
          } = this.deps;
          let yF = 0;
          const EF = this.ids = xU(this.ids, FF);
          for (let VF = 0; VF < FF; VF++) {
            const FF = this.pending[VF],
              UF = LF.indexById.get(FF);
            void 0 === UF || gF(LF.kinds[UF]) ? this.entries.delete(String(FF)) : EF[yF++] = FF
          }
          yF > 0 && !this.batch(EF, yF) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(dU, !1)
      }
      fill() {
        const {
          api: FF
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: FF
          } = this.deps, LF = FF.on;
          FF.want(dU, !0), !LF && FF.on && (this.refill = this.midFrame)
        }
        const {
          ids: LF,
          count: yF
        } = YU(FF, this.ids);
        this.ids = LF, yF > 0 && !this.batch(LF, yF) && (this.refill = !0)
      }
      batch(FF, LF) {
        return TU(this.deps.api, FF, LF, ((FF, LF) => {
          null === LF ? this.entries.delete(String(FF)) : this.entries.set(String(FF), LF)
        }))
      }
    }
    var EZ = yF(7760);

    function VZ(FF) {
      if ("message" !== FF.type || FF.xN !== EZ.sc.NewClientOptions || FF.payloadKind !== eF.Lc.Msgpack) return null;
      const LF = (0, qy.d)(FF.payload);
      if (null === LF || "object" !== typeof LF || Array.isArray(LF)) throw new Error("NewClientOptions whose body isn't an object of options");
      return LF
    }
    var UZ = yF(727),
      ZZ = yF(42479);

    function pZ(FF, LF, yF, EF, UF, ZF, pF) {
      var HF, NF, rF;
      switch (FF) {
        case vF.Wd.ToggleMenu: {
          const FF = vF.K[LF];
          VF.e.toggleDialog("inventory", null !== FF && void 0 !== FF ? FF : null);
          break
        }
        case vF.Wd.EditBoard:
          uF.j.Hr("EditBoard", {
            pos: 0 === LF ? null : yF
          });
          break;
        case vF.Wd.EditCodeBlock:
        case vF.Wd.ViewCodeBlock:
          uF.j.Hr("EditCodeBlock", {
            pos: yF,
            canChangePos: FF === vF.Wd.EditCodeBlock,
            source: "code_block"
          });
          break;
        case vF.Wd.EditCustomLobbyBlock:
          uF.j.Hr("EditCustomLobbyBlock", {
            pos: yF
          });
          break;
        case vF.Wd.OpenIronChest:
          uF.j.Hr("OpenIronChest", {
            pos: yF
          });
          break;
        case vF.Wd.EditNameTag:
          uF.j.Hr("EditNameTag", null !== (HF = null === (NF = UF.held()) || void 0 === NF || null === (rF = NF.attributes.customAttributes) || void 0 === rF ? void 0 : rF.text) && void 0 !== HF ? HF : "");
          break;
        case vF.Wd.EditBook: {
          var AF, CF, JF;
          const FF = null === (AF = UF.held()) || void 0 === AF ? void 0 : AF.attributes;
          uF.j.Hr("EditBook", {
            pages: (0, UZ.U)(null === FF || void 0 === FF || null === (CF = FF.customAttributes) || void 0 === CF ? void 0 : CF.pages),
            title: null !== (JF = null === FF || void 0 === FF ? void 0 : FF.customDisplayName) && void 0 !== JF ? JF : "Title",
            isPublished: !(null === FF || void 0 === FF || !FF.customDescription)
          });
          break
        }
        case vF.Wd.CantChangeBlock:
          ! function(FF, LF) {
            const yF = LF.getClientOption("cantChangeError"),
              EF = LF.getClientOption(FF ? "cantBuildError" : "cantBreakError"),
              VF = FF ? yF : EF;
            (LF.getClientOption("canChange") || VF || "You cannot modify this block" !== yF) && uF.j.Hr("showBottomMessage", {
              message: EF || yF,
              type: "Error"
            })
          }(1 === LF, ZF);
          break;
        case vF.Wd.MiddleBarStart:
          uF.j.Hr("middleScreenBarInitiate", {
            duration: EF,
            fE: 1 === yF[0],
            horizBarRemOffset: LF
          });
          break;
        case vF.Wd.MiddleBarStop:
          uF.j.Hr("middleScreenBarRemove");
          break;
        case vF.Wd.Hitmarker:
          uF.j.Hr("localGunHitmarker", {
            qL: 1 === LF
          });
          break;
        case vF.Wd.ShotsLeft:
          uF.j.Hr("localPlayerNewShotsLeft", EF);
          break;
        case vF.Wd.AimingOverlay:
          uF.j.Hr("aimingOverlay", 3 === (3 & LF) ? "sniper" : "none");
          break;
        case vF.Wd.BottomMessage:
          uF.j.Hr("showBottomMessage", JSON.parse(pF()));
          break;
        case vF.Wd.Crosshair:
          UF.inaccuracy = (0, gy.d)(EF), (0, ZZ.b)().crosshairAccuracy(UF.inaccuracy);
          break;
        case vF.Wd.ChargeStage:
          break;
        case vF.Wd.EmoteWheelClose:
          uF.j.Hr("requestEmoteWheelClose");
          break;
        case vF.Wd.BlockMined:
          uF.j.Hr("localBlockMined");
          break;
        default:
          throw new bF.c(`UiEvent of no kind: what ${FF}`)
      }
    }

    function uZ(FF, LF) {
      var yF;
      LF || (LF = {});
      const EF = null !== (yF = LF.customAttributes) && void 0 !== yF ? yF : {};
      var VF, UF, ZF;
      "Gun" === (null === FF || void 0 === FF ? void 0 : FF.type) && (EF.shotsLeft = null !== (VF = null !== (UF = EF.shotsLeft) && void 0 !== UF ? UF : null === (ZF = EF.gunStats) || void 0 === ZF ? void 0 : ZF.clipSize) && void 0 !== VF ? VF : FF.clipSize);
      if (EF.enchantmentTier && (EF.enchantmentTier = EF.enchantmentTier.toString()), EF.enchantments)
        for (const rF in EF.enchantments) {
          const FF = EF.enchantments[rF];
          if ("number" !== typeof FF) {
            const LF = parseInt(FF);
            isNaN(LF) || LF < 0 ? EF.enchantments[rF] = void 0 : EF.enchantments[rF] = LF > 1e9 ? 1e9 : LF
          }
        }
      if (EF.enchantmentData)
        for (const rF in EF.enchantmentData) {
          const FF = EF.enchantmentData[rF];
          if (!FF) continue;
          if ("object" !== typeof FF) {
            EF.enchantmentData[rF] = void 0;
            continue
          }
          const LF = FF.icon,
            yF = FF.description;
          var pF, uF, HF, NF;
          if ("string" !== typeof LF) EF.enchantmentData[rF].icon = null !== (pF = null === LF || void 0 === LF || null === (uF = LF.toString) || void 0 === uF ? void 0 : uF.call(LF)) && void 0 !== pF ? pF : void 0;
          if ("string" !== typeof yF) EF.enchantmentData[rF].description = null !== (HF = null === yF || void 0 === yF || null === (NF = yF.toString) || void 0 === NF ? void 0 : NF.call(yF)) && void 0 !== HF ? HF : void 0
        }
      return LF.customAttributes = EF, LF
    }
    var HZ = yF(39278),
      NZ = yF(2679),
      rZ = yF(42555),
      AZ = yF(39312),
      CZ = yF(7739);
    const JZ = 10,
      GZ = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      eZ = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      bZ = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function vZ(FF, LF) {
      let yF, EF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        VF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const UF = () => (yF = (0, NZ.p)(yF, LF()), yF);
      return {
        current: UF,
        watch(LF) {
          const yF = () => {
              LF(UF())
            },
            ZF = [FF.watch(yF)];
          return null !== EF && ZF.push((0, NZ.t)((FF => {
            FF.some(EF) && yF()
          }))), null !== VF && ZF.push(VF(yF)), () => {
            for (const FF of ZF) FF()
          }
        }
      }
    }

    function QZ(FF) {
      return FF && {
        name: FF.name,
        amount: FF.amount,
        attributes: FF.attributes
      }
    }
    const MZ = new WeakMap;

    function wZ(FF) {
      let LF = MZ.get(FF);
      return void 0 === LF && (LF = (0, AZ.creativeItemIds)().map((LF => ({
        name: FF.nameOfId(LF),
        amount: FF.isStackableId(LF) ? 1 : null,
        attributes: uZ("Gun" === (0, AZ.itemTypeOf)(LF) ? {
          type: "Gun",
          clipSize: (0, AZ.clipSizeOf)(LF)
        } : void 0)
      }))), MZ.set(FF, LF)), LF
    }

    function aZ(FF, LF, yF, EF) {
      const VF = LF => (FF.flush(EF), LF),
        UF = yF => {
          var EF, VF, UF, ZF, pF, uF, HF;
          const NF = FF.slot(yF);
          if (!NF) return null;
          const {
            rootName: rF,
            metaStr: AF
          } = LF.getMetaInfo(NF.name);
          return {
            name: NF.name,
            amount: NF.amount,
            attributes: NF.attributes,
            instance: FF.instance(yF),
            displayName: null !== (EF = NF.attributes.customDisplayName) && void 0 !== EF ? EF : LF.getDisplayName(rF),
            requiresAmmo: "RequiresAmmo" === AF,
            clipSize: null !== (VF = null !== (UF = null === (ZF = NF.attributes.customAttributes) || void 0 === ZF || null === (pF = ZF.gunStats) || void 0 === pF ? void 0 : pF.clipSize) && void 0 !== UF ? UF : null === (uF = LF.getGunStats(rF)) || void 0 === uF ? void 0 : uF.clipSize) && void 0 !== VF ? VF : null === (HF = NF.typeObj) || void 0 === HF ? void 0 : HF.clipSize
          }
        },
        ZF = function(FF, LF) {
          let yF = null,
            EF = {
              focus: null,
              recipes: [],
              detail: null
            },
            VF = -1,
            UF = !1;
          const ZF = new Set;
          return {
            read() {
              var ZF, pF, uF;
              if (null === yF) return null !== EF.focus && (EF = {
                ...EF,
                focus: null
              }), EF;
              const HF = VF === FF.changes;
              if (EF.focus === yF && HF) return EF;
              const NF = HF && UF && (null === (ZF = EF.focus) || void 0 === ZF ? void 0 : ZF.station) === yF.station ? EF.recipes : null;
              if (VF = FF.changes, 0 === FF.length) return EF = {
                focus: yF,
                recipes: [],
                detail: null
              }, EF;
              let rF = 0;
              if (null !== yF.recipe) try {
                rF = LF.getItemId(yF.recipe.name)
              } catch {}
              const AF = FF.craftingView(yF.station, rF, null !== (pF = null === (uF = yF.recipe) || void 0 === uF ? void 0 : uF.YZ) && void 0 !== pF ? pF : 0);
              return UF = null !== AF, EF = null === AF ? {
                focus: yF,
                recipes: [],
                detail: null
              } : function(FF, LF, yF, EF) {
                const VF = null === EF ? function(FF, LF) {
                    let yF = vF.eb.BYTES;
                    const EF = [];
                    for (let VF = vF.eb.recipes(FF, 0); VF > 0; VF--) {
                      const VF = vF._.flags(FF, yF),
                        UF = {
                          name: LF.nameOfId(vF._.item(FF, yF)),
                          YZ: vF._.recipe(FF, yF),
                          requires: [],
                          produces: vF._.produces(FF, yF),
                          haveIngredients: 0 !== (VF & vF.Y.HaveIngredients),
                          listed: 0 !== (VF & vF.Y.Listed)
                        };
                      yF = tZ(FF, yF, ((yF, EF, VF) => {
                        UF.requires.push({
                          items: gZ(FF, EF, yF, LF),
                          amt: VF
                        })
                      })), EF.push(UF)
                    }
                    return {
                      recipes: EF,
                      at: yF
                    }
                  }(FF, LF) : {
                    recipes: EF,
                    at: fZ(FF)
                  },
                  {
                    recipes: UF
                  } = VF;
                let {
                  at: ZF
                } = VF;
                const pF = vF.eb.flags(FF, 0);
                if (null === yF.recipe || 0 === (pF & vF.cb.Detail)) return {
                  focus: yF,
                  recipes: UF,
                  detail: null
                };
                const uF = {},
                  HF = {};
                for (let AF = vF.eb.ingredients(FF, 0); AF > 0; AF--) {
                  const yF = vF.W.item(FF, ZF),
                    EF = vF.W.from(FF, ZF),
                    VF = vF.W.amount(FF, ZF);
                  ZF += vF.W.BYTES;
                  const UF = EF === vF.J ? null : gZ(FF, ZF, EF, LF);
                  if (null !== UF && (ZF += 2 * EF), 0 === yF) continue;
                  const pF = LF.nameOfId(yF);
                  uF[pF] = VF, null !== UF && (HF[pF] = UF)
                }
                const {
                  name: NF,
                  YZ: rF
                } = yF.recipe;
                return {
                  focus: yF,
                  recipes: UF,
                  detail: {
                    name: NF,
                    YZ: rF,
                    craftAllTimes: vF.eb.craftAllTimes(FF, 0),
                    roomForOne: 0 !== (pF & vF.cb.RoomForOne),
                    resultStackable: Boolean(LF.getItemStat(NF, "stackable")),
                    amounts: uF,
                    ingredientsCraftedFrom: HF
                  }
                }
              }(AF, LF, yF, NF), EF
            },
            setFocus(FF) {
              yF = FF;
              for (const LF of [...ZF]) LF()
            },
            watchFocus: FF => (ZF.add(FF), () => {
              ZF.delete(FF)
            })
          }
        }(FF, LF);
      return {
        states: {
          inventory: vZ(FF, (() => {
            const yF = FF.length;
            if (0 === yF) return GZ;
            const EF = [];
            for (let LF = 0; LF < vF.gd; LF++) EF.push(QZ(FF.slot(LF)));
            const VF = FF.slotIcon,
              UF = EF[FF.selectedSlot];
            0 !== VF && UF && (EF[FF.selectedSlot] = {
              ...UF,
              icon: LF.nameOfId(VF)
            });
            const ZF = !0 === LF.getClientOption("creative");
            let pF = [],
              uF = null;
            if (yF > vF.gd) {
              for (let LF = vF.gd; LF < yF; LF++) pF.push(QZ(FF.slot(LF)));
              uF = {
                type: null,
                pos: [...FF.kL],
                numSlots: yF - vF.gd,
                ironChest: null
              }
            } else ZF && (pF = wZ(LF));
            return {
              player: EF,
              chestOrCreative: pF,
              chest: uF,
              creative: ZF,
              selectedSlot: FF.selectedSlot,
              freeSlots: FF.freeSlots()
            }
          }), (0, NZ.i)("creative")),
          hotbar: vZ(FF, (() => {
            if (0 === FF.length) return eZ;
            const LF = [];
            for (let FF = 0; FF < JZ; FF++) LF.push(UF(FF));
            return {
              items: LF,
              ammo: FF.amountOf("Ammo"),
              selectedSlot: FF.selectedSlot
            }
          }), (0, NZ.g)("DisplayName", "GunStats")),
          crafting: vZ(FF, ZF.read, null, ZF.watchFocus),
          heldItemAim: vZ(FF, (() => {
            var EF;
            if (!yF()) return bZ;
            const VF = null === (EF = FF.held()) || void 0 === EF ? void 0 : EF.typeObj,
              UF = "Gun" === (null === VF || void 0 === VF ? void 0 : VF.type),
              ZF = void 0 !== VF && void 0 !== LF.getItemStat(VF.name, "dashImpulse");
            return {
              gun: UF,
              aimable: UF || !0 === (null === VF || void 0 === VF ? void 0 : VF.showsAimingUi),
              chargeName: "Chargeable" === (null === VF || void 0 === VF ? void 0 : VF.type) ? VF.name : null,
              dashName: ZF ? VF.name : null
            }
          }), null, (FF => function(FF, LF) {
            let yF = FF();
            return (0, CZ.C)((() => {
              const EF = FF();
              EF !== yF && (yF = EF, LF(EF))
            }))
          }(yF, FF)))
        },
        events: {
          hotbarSlotRequested: (0, NZ.c)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, NZ.c)("ScrollInventorySlot"),
          numberKeyPressed: (0, NZ.c)("numkeyPressed"),
          inventoryDropRequested: (0, NZ.c)("DropInvenItem"),
          chestToggled: (0, NZ.c)("chestToggleFromServer"),
          chestRefreshed: (0, NZ.c)("chestRefreshedFromServer", qZ),
          inventorySynced: (0, NZ.c)("syncedInvenFromServer", qZ),
          enchantingTableOpened: (0, NZ.c)("enchantingTable", (FF => {
            let {
              position: yF,
              Hp: EF
            } = FF;
            return {
              position: [...yF],
              blockName: LF.getMetaInfo(EF).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(LF) {
            FF.selectSlot(LF), FF.flush(EF)
          },
          removeInventoryItem(LF) {
            let {
              slot: yF,
              amount: EF,
              drop: UF
            } = LF;
            return VF(FF.remove(yF, EF, UF))
          },
          swapInventorySlots(LF) {
            let {
              a: yF,
              b: EF
            } = LF;
            return VF(FF.swap(yF, EF))
          },
          moveInventoryItem(LF) {
            let {
              from: yF,
              to: EF,
              amount: UF
            } = LF;
            return VF(FF.move(yF, EF, UF))
          },
          quickMoveInventoryItem(LF) {
            let {
              slot: yF,
              start: EF,
              end: UF,
              amount: ZF
            } = LF;
            return VF(FF.quickMove(yF, EF, UF, ZF))
          },
          closeChest() {
            FF.closeChest(), FF.flush(EF), uF.j.Hr("chestClosedByPlayer")
          },
          focusCrafting(FF) {
            ZF.setFocus(FF)
          },
          craftRecipe(LF) {
            let {
              name: yF,
              YZ: EF,
              times: UF
            } = LF;
            return VF(FF.craft(yF, EF, UF))
          },
          salvageItem(LF) {
            let {
              slot: yF,
              name: EF,
              amount: UF
            } = LF;
            return VF(FF.salvage(yF, EF, UF))
          },
          enchantItem(LF) {
            let {
              slot: yF,
              level: EF,
              tablePos: VF
            } = LF;
            FF.enchant(yF, EF, VF)
          }
        },
        queries: {
          enchantingOffer(yF) {
            let {
              slot: EF,
              blockName: VF
            } = yF;
            return function(FF, LF, yF, EF) {
              const VF = FF.slot(yF);
              if (!VF || !LF.getClientOption("canCraft") || !(0, HZ.n)(EF) || (0, HZ.l)(VF.attributes)) return RZ;
              const UF = (0, AZ.enchantmentPerksOf)(LF.getItemId(VF.name));
              if (0 === UF.length) return RZ;
              const ZF = [];
              for (let pF = 0; pF < rZ.e; pF++) {
                const {
                  commonProb: FF,
                  uncommonProb: LF,
                  rareProb: yF,
                  epicProb: VF,
                  legendaryProb: UF,
                  level: uF
                } = (0, HZ.e)(EF, pF);
                ZF.push({
                  level: uF,
                  odds: [FF, LF, yF, VF, UF].map((FF => 100 * FF))
                })
              }
              return {
                perks: [...UF],
                options: ZF
              }
            }(FF, LF, EF, VF)
          }
        }
      }
    }
    const RZ = Object.freeze({
      perks: [],
      options: []
    });

    function qZ() {
      return null
    }

    function gZ(FF, LF, yF, EF) {
      const VF = [];
      for (let UF = 0; UF < yF; UF++) {
        const yF = FF.getUint16(LF + 2 * UF, !0);
        0 !== yF && VF.push(EF.nameOfId(yF))
      }
      return VF
    }

    function fZ(FF) {
      let LF = vF.eb.BYTES;
      for (let yF = vF.eb.recipes(FF, 0); yF > 0; yF--) LF = tZ(FF, LF);
      return LF
    }

    function tZ(FF, LF, yF) {
      let EF = vF._.requires(FF, LF);
      for (LF += vF._.BYTES; EF > 0; EF--) {
        const EF = vF.$.items(FF, LF);
        null === yF || void 0 === yF || yF(EF, LF + vF.$.BYTES, vF.$.amount(FF, LF)), LF += vF.$.BYTES + 2 * EF
      }
      return LF
    }
    class XZ {
      constructor(FF) {
        this.api = FF, this.positions = new Map, this.targeted = {
          bY: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          PD: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(FF) {
        let LF = this.positions.get(FF);
        return LF || (this.api.checkValid(FF) || this.api.isLocal(FF) ? (LF = [NaN, NaN, NaN], this.api.readPosition(FF, LF), this.positions.set(FF, LF), LF) : null)
      }
      VY() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [LF, yF] of this.positions) this.api.readPosition(LF, yF) || this.api.checkValid(LF) || this.api.isLocal(LF) || this.positions.delete(LF);
        const FF = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (vF.v.playerFlags(FF, 0) & vF.xd.Breaking) && vF.v.breakingProgress(FF, 0) >= 0, this.isBreaking)
          for (let LF = 0; LF < 3; LF++) this.breaking[LF] = vF.v.breakingPos(FF, 0, LF)
      }
      refreshTarget() {
        const FF = this.api.apiView,
          LF = vF.v.targetBlockId(FF, 0);
        if (this.hasTarget = LF !== vF.Xc, this.hasTarget) {
          const yF = this.targeted;
          yF.bY = LF;
          for (let LF = 0; LF < 3; LF++) yF.position[LF] = vF.v.targetBlock(FF, 0, LF), yF.normal[LF] = vF.v.targetNormal(FF, 0, LF), yF.PD[LF] = vF.v.targetAdjacent(FF, 0, LF)
        }
      }
      despawned(FF) {
        const LF = this.positions.get(FF);
        LF && !this.api.isLocal(FF) && (LF.fill(NaN), this.positions.delete(FF))
      }
    }
    var kZ = yF(44090),
      PZ = yF(44074),
      nZ = yF(42100),
      IZ = yF(39019);
    const DZ = 1,
      WZ = 2;
    class KZ {
      constructor() {
        this.game = new IZ.d, this.client = new IZ.d, this.held = 0, this.movesFly = null
      }
      setGame(FF) {
        if (null === FF || "object" !== typeof FF) return !1;
        const {
          key: LF,
          value: yF
        } = FF;
        return "string" === typeof LF && (this.game.setBooleanType(LF, Boolean(yF)), !0)
      }
      setClient(FF, LF) {
        this.client.setBooleanType(FF, LF)
      }
      clearGame() {
        this.game = new IZ.d, this.movesFly = null
      }
      setMovesFly(FF) {
        this.movesFly = FF
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? DZ : 0) | (this.client._getTotalBooleanVal() ? WZ : 0)
      }
      write(FF) {
        const LF = this.perms(),
          {
            movesFly: yF
          } = this;
        if (LF === this.held && null === yF) return !0;
        let EF = vF.Kb.Keep;
        return null !== yF && (EF = yF ? vF.Kb.On : vF.Kb.Off), !(!FF || !(0, vF.te)(FF, 0, EF, LF, yF ? 1 : 0)) && (this.held = LF, this.movesFly = null, !0)
      }
    }
    var cZ = yF(44273);
    class mZ {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = FF, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: HF.d,
          get y() {
            return LF()
          }
        }
      }
      get hasView() {
        const FF = this.api.apiView,
          LF = vF.v.viewProj;
        return 0 !== LF(FF, 0, 3) || 0 !== LF(FF, 0, 7) || 0 !== LF(FF, 0, 11) || 0 !== LF(FF, 0, 15)
      }
      get cameraPosition() {
        const FF = this.api.apiView,
          {
            eye: LF
          } = this;
        for (let yF = 0; yF < 3; yF++) LF[yF] = vF.v.eye(FF, 0, yF);
        return LF
      }
      get cameraDirection() {
        const FF = this.api.apiView,
          LF = vF.v.viewProj,
          yF = LF(FF, 0, 3),
          EF = LF(FF, 0, 7),
          VF = LF(FF, 0, 11),
          UF = Math.hypot(yF, EF, VF),
          {
            forward: ZF
          } = this;
        return UF > 0 && (ZF[0] = yF / UF, ZF[1] = EF / UF, ZF[2] = VF / UF), ZF
      }
      get cameraHeading() {
        return vF.v.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return vF.v.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return vF.v.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return vF.v.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(FF) {
        return this.screenPos(FF, !0)
      }
      screenPos(FF, LF) {
        this.clip(FF, LF);
        const {
          clipX: yF,
          clipY: EF,
          clipW: VF
        } = this;
        if (VF > 0) {
          const FF = yF / VF * 50,
            LF = -EF / VF * 50;
          return Math.abs(FF) <= this.screenBandPct.x && Math.abs(LF) <= this.screenBandPct.y ? {
            x: 50 + FF,
            y: 50 + LF
          } : this.clampToBand(FF, LF)
        }
        const UF = this.cameraPosition,
          ZF = Math.hypot(FF[0] - UF[0], FF[1] - UF[1], FF[2] - UF[2]),
          pF = this.api.apiView,
          uF = vF.v.viewProj,
          HF = ZF > 0 ? yF / ZF : 0,
          NF = ZF > 0 ? -EF / ZF : 0,
          rF = Math.hypot(uF(pF, 0, 1), uF(pF, 0, 5), uF(pF, 0, 9)),
          AF = HF / Math.hypot(uF(pF, 0, 0), uF(pF, 0, 4), uF(pF, 0, 8)),
          CF = NF / rF,
          JF = !(Math.abs(AF) >= .001 || Math.abs(CF) >= .001);
        return this.clampToBand(HF, JF ? -(rF || 1) : NF)
      }
      projectDirectionToScreenPos(FF) {
        if (!this.hasView) return;
        const LF = this.cameraPosition,
          yF = this.along;
        for (let EF = 0; EF < 3; EF++) yF[EF] = LF[EF] + 10 * FF[EF];
        return this.screenPos(yF, !1)
      }
      projectWorldPosToViewport(FF) {
        this.clip(FF, !0);
        const {
          clipX: LF,
          clipY: yF,
          clipW: EF
        } = this;
        return EF > 0 ? {
          x: 50 + LF / EF * 50,
          y: 50 - yF / EF * 50
        } : null
      }
      clip(FF, LF) {
        LF && (0, cZ.d)();
        const yF = this.api.apiView,
          EF = FF[0] - vF.v.origin(yF, 0, 0),
          VF = FF[1] - vF.v.origin(yF, 0, 1),
          UF = FF[2] - vF.v.origin(yF, 0, 2),
          ZF = vF.v.viewProj;
        this.clipX = ZF(yF, 0, 0) * EF + ZF(yF, 0, 4) * VF + ZF(yF, 0, 8) * UF + ZF(yF, 0, 12), this.clipY = ZF(yF, 0, 1) * EF + ZF(yF, 0, 5) * VF + ZF(yF, 0, 9) * UF + ZF(yF, 0, 13), this.clipW = ZF(yF, 0, 3) * EF + ZF(yF, 0, 7) * VF + ZF(yF, 0, 11) * UF + ZF(yF, 0, 15)
      }
      clampToBand(FF, LF) {
        return (0, HF.e)(FF, LF, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var hZ = yF(7774);
    const zZ = new TextEncoder,
      BZ = new Uint8Array(vF.N * vF.L);
    class oZ {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(FF) {
        this.buttons = FF, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(FF) {
        if (this.held) return;
        const LF = new Uint8Array(vF.N),
          yF = new Uint8Array(vF.N);
        let EF = 0,
          VF = 0;
        for (const {
            id: UF,
            keycode: ZF
          }
          of this.buttons) {
          if (EF === vF.N) break;
          const {
            read: FF,
            written: pF
          } = zZ.encodeInto(UF, BZ.subarray(VF, VF + vF.L));
          if (FF < UF.length) continue;
          const uF = hZ.j[ZF];
          LF[EF] = "number" === typeof uF ? uF : 0, yF[EF] = pF, EF++, VF += pF
        }
        this.held = (0, vF.be)(FF, 0, EF, LF, yF, BZ.subarray(0, VF))
      }
    }

    function sZ(FF, LF, yF) {
      const EF = zZ.encode(LF);
      return EF.length <= vF.L && function(FF, LF, yF, EF) {
        return (0, LU.c)(), (0, vF.lf)(FF, LF, yF, EF)
      }(FF, 0, yF ? 1 : 0, EF)
    }
    const SZ = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      lZ = new TextDecoder,
      OZ = new TextEncoder,
      jZ = new Uint8Array(0),
      YZ = [0, 0, 0],
      xZ = {
        off: vF.yd.Off,
        key: vF.yd.Key,
        touch: vF.yd.Touch
      };
    class TZ {
      constructor(FF) {
        var LF;
        this.options = FF, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new oZ, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = PF.n.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new KZ, this.stopped = () => !1, this.onError = void 0, this.netBatch = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.br = FF => {
          if ((0, bF.i)(FF)) throw FF;
          this.onError(FF)
        }, this.api = FF.api, this.tables = FF.tables, this.onError = null !== (LF = FF.onError) && void 0 !== LF ? LF : FF => {
          console.error("Error in client game callback", FF)
        };
        const yF = FF.batchUpdates;
        this.netBatch = yF ? function(FF, LF) {
          return {
            joins: FF => "message" === FF.type && FF.xN === EZ.sc.NewClientOptions,
            run: yF => {
              const EF = {};
              try {
                FF((() => {
                  try {
                    yF()
                  } catch (FF) {
                    EF.threw = !0, EF.error = FF
                  }
                }))
              } catch (VF) {
                LF(VF)
              }
              if (EF.threw) throw EF.error
            }
          }
        }(yF, this.onError) : void 0, this.renderFrame = new mZ(this.api, FF.screenBandY), this.live = new XZ(this.api), this.chunks = new iy(this.api.memory, (() => this.api.apiView)), this.items = new tU({
          api: this.api,
          tables: FF.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: FF.beforeOp
        });
        const EF = () => this.stopped() ? null : this.cmd,
          VF = () => this.sessionLive;
        this.entityInfoWatch = new LZ({
          cmd: EF,
          onError: this.onError
        }), this.entityInfo = new yZ({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: VF
        }), this.particles = new SU({
          cmd: EF,
          isSessionLive: VF,
          onError: this.onError
        }), this.clientApi = new vU({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: FF.tables,
          cmd: EF,
          sendCmd: () => this.sendCmd(),
          isSessionLive: VF,
          beforeWrite: () => {
            var LF;
            if (this.stopped()) return !1;
            const yF = this.generation;
            return !1 !== (null === (LF = FF.beforeWrite) || void 0 === LF ? void 0 : LF.call(FF)) && yF === this.generation
          },
          playerDbId: () => {
            const FF = this.session;
            if (null === FF) throw new Error("No game session has started, so the local player has no DB id");
            return FF.playerDbId
          },
          playSound: FF.playSound,
          preloadSounds: FF.preloadSounds,
          hasPackModel: FF.hasPackModel,
          connectionSuspended: FF.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new Wy({
          api: this.api,
          reportError: LF => {
            var yF;
            this.br(LF), null === (yF = FF.reportCameraFault) || void 0 === yF || yF.call(FF, LF)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: FF.cameraScreen,
          showFacing: FF.showCameraFacing,
          watched: {
            predict: (FF, LF) => {
              this.predictFollowTarget(FF, LF)
            },
            clear: () => {
              this.clearFollowPrediction()
            }
          }
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= aZ(this.items, this.tables, (() => this.localPlayerAlive()), this.br), this.itemSources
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
      clickCodeBlock(FF) {
        const LF = this.sessionLive ? this.sendCmd() : null;
        return null !== LF && (yF = LF, EF = 0, VF = FF[0], UF = FF[1], ZF = FF[2], (0, LU.c)(), (0, vF.ke)(yF, EF, VF, UF, ZF));
        var yF, EF, VF, UF, ZF
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(FF) {
        const LF = this.liveCmd();
        return null === LF ? (this.pendingZoom = FF, !1) : (this.pendingZoom = null, (0, vF.bg)(LF, 0, FF, 1))
      }
      fW(FF) {
        const LF = this.stopped() ? null : this.cmd;
        return null !== LF && (0, vF._f)(LF, 0, FF ? 1 : 0)
      }
      respawn() {
        const FF = this.sessionLive ? this.sendCmd() : null;
        return null !== FF && (LF = FF, yF = 0, (0, LU.c)(), (0, vF.vf)(LF, yF));
        var LF, yF
      }
      bindCustomButtonKeys(FF) {
        this.customButtons.set(FF)
      }
      pressCustomButton(FF, LF) {
        const yF = this.sessionLive ? this.sendCmd() : null;
        return null !== yF && sZ(yF, FF, LF)
      }
      predictSpectatorSwitch(FF, LF) {
        this.sessionLive && this.scriptedCamera.predictSpectatorSwitch(FF, LF)
      }
      padMove(FF, LF, yF, EF, VF, UF) {
        const ZF = this.liveCmd();
        return null !== ZF && (0, vF.Se)(ZF, 0, FF, LF, yF, EF, VF, UF)
      }
      thirdPersonFor(FF) {
        const LF = this.liveCmd();
        return null !== LF && (0, vF.gg)(LF, 0, null !== FF && void 0 !== FF ? FF : 1 / 0)
      }
      predictFollowTarget(FF, LF) {
        const yF = this.liveCmd();
        return null !== yF && (0, vF.jf)(yF, 0, FF, LF, 0)
      }
      clearFollowPrediction() {
        const FF = this.liveCmd();
        return null !== FF && (0, vF.jf)(FF, 0, 0, 0, 1)
      }
      send(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const EF = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== EF && yU(EF, yF ? eF.Rd : 0, FF, (0, qy.h)(LF))
      }
      socketAttached(FF) {
        this.openSocket = FF, this.socketLeftSinceAttach = !1
      }
      socketDetached(FF) {
        this.openSocket === FF && (this.openSocket = 0)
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
      attach(FF) {
        const LF = () => FF.isStopped;
        this.stopped = LF, this.cmd = FF.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const yF = this.api.apiView;
        this.overflowGen = vF.v.eventOverflowGen(yF, 0), this.resyncOwed = 0 !== vF.v.eventOverflowMask(yF, 0), FF.setGameHost(this), FF.setEventWalker((FF => {
          this.api.walk(FF, this, LF)
        }))
      }
      watchPromptPick(FF) {
        this.promptWatch = FF, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : iZ(vF.v.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? vF.mc.None : vF.v.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : vF.v.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === FF || FF >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, FF, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(FF) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(FF)
      }
      netEvent(FF) {
        "connection" === FF.type ? FF.phase === eF.Q.Activated && FF.conn !== this.activeConn && FF.conn > this.closedThrough ? (this.endSession(), this.activeConn = FF.conn, this.endGameGrants(), this.dropGameCamera()) : FF.phase !== eF.Q.Left && FF.phase !== eF.Q.Closed || FF.conn !== this.activeConn ? FF.phase === eF.Q.Resumed && 0 !== this.activeConn && FF.conn > this.closedThrough && (this.activeConn = FF.conn) : this.closeGame() : FF.conn === this.activeConn && 0 !== FF.conn && (FF.xN === PZ.o ? this.gunHit(FF.payload) : FF.xN === EZ.sc.EditItemCraftingRecipes || FF.xN === PZ.S ? this.items.touch() : (this.serverOptions(FF), this.gameMessage(FF)));
        const LF = this.options.onNetEvent;
        LF && this.guard((() => {
          LF(FF)
        }))
      }
      serverOptions(FF) {
        const LF = this.options.serverOptions,
          yF = LF ? this.decoded(VZ, FF) : null;
        if (LF && yF) {
          this.guard((() => {
            LF.applyNewClientOptions(yF)
          }));
          const FF = yF.holdThirdPerson;
          void 0 !== FF && (this.thirdPersonWanted = FF, this.writeOwedThirdPerson())
        }
      }
      gameMessage(FF) {
        let LF = null;
        try {
          LF = function(FF) {
            if ("message" !== FF.type || FF.xN !== EZ.sc.GameCodeMessage || FF.payloadKind !== eF.Lc.Msgpack) return null;
            const LF = (0, qy.d)(FF.payload);
            if (null === LF || "object" !== typeof LF || "string" !== typeof LF.messageType) throw new Error("GameCodeMessage without a messageType");
            return LF
          }(FF)
        } catch (yF) {
          this.sessionLive && this.onError(yF)
        }
        if (LF) {
          const {
            messageType: FF,
            data: yF
          } = LF;
          if ((0, DF.i)(FF)) return void this.guard((() => {
            (0, DF.e)(FF, yF)
          }));
          "freeCamPerms" === FF && this.freeCam.setGame(yF) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (LF => {
            LF.onReceivedMessageFromServer(FF, yF)
          }))
        }
      }
      decoded(FF, LF) {
        try {
          return FF(LF)
        } catch (yF) {
          return this.onError(yF), null
        }
      }
      setClientFreeCameraGrant(FF, LF) {
        this.freeCam.setClient(FF, LF), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(FF) {
        this.freeCam.setMovesFly(FF), this.writeFreeCam()
      }
      setBlockHighlight(FF) {
        this.highlight = FF, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const FF = this.thirdPersonWanted;
        FF !== this.thirdPersonHeld && this.thirdPersonFor(FF ? void 0 : 0) && (this.thirdPersonHeld = FF)
      }
      writeOwedHighlight() {
        const FF = this.liveCmd();
        if (null === FF || !this.highlightOwed) return;
        const LF = this.highlight;
        this.highlightOwed = null === LF ? !(0, vF.Ce)(FF, 0, YZ, YZ, 0) : !(0, vF.Ce)(FF, 0, LF.pos, LF.normal, 1)
      }
      localPlayerBound(FF) {
        var LF, yF;
        if (0 === this.activeConn || this.sessionLive && FF === this.boundId) return;
        const EF = this.sessionLive;
        let VF, UF, pF, uF;
        this.endSession(), EF && this.restartGameCamera();
        try {
          var HF;
          this.session = null;
          const FF = this.options.sessionInfo(this.activeConn);
          if (this.session = FF, !FF) return;
          VF = FF.gameNameWithVariation, UF = null !== (HF = (0, ZF.wb)(VF)) && void 0 !== HF ? HF : void 0, pF = (0, nF.j)(FF.lobbyName), uF = (0, nF.v)(FF.lobbyName)
        } catch (QF) {
          return void this.onError(QF)
        }
        const NF = {
          localPlayerId: String(FF)
        };
        let rF = {},
          AF = [];
        try {
          var CF, JF;
          rF = null !== (CF = null === (JF = this.options.gameFactory((0, ZF.Cb)(VF))) || void 0 === JF ? void 0 : JF(uF, pF, UF, NF)) && void 0 !== CF ? CF : {}
        } catch (QF) {
          this.br(QF)
        }
        try {
          var GF, eF;
          AF = function(FF, LF) {
            return Object.values({
              ...FF,
              ...LF
            }).filter((FF => null !== FF))
          }(null === (GF = (eF = this.options).defaultPlugins) || void 0 === GF ? void 0 : GF.call(eF, uF, pF, UF, NF), rF.plugins)
        } catch (QF) {
          this.br(QF)
        }
        const bF = [rF, ...AF];
        this.owners = bF, this.tickers = bF.filter((FF => void 0 !== FF.Kr)), this.renderers = bF.filter((FF => void 0 !== FF.onAfterRender)), this.receivers = bF.filter((FF => void 0 !== FF.onReceivedMessageFromServer)), this.writeAltVeto(bF), this.writeHooks(bF), this.writePublicLobby(uF), this.writeLocalDbId(null !== (LF = null === (yF = this.session) || void 0 === yF ? void 0 : yF.playerDbId) && void 0 !== LF ? LF : null), this.boundId = FF, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(bF, (FF => {
          var LF;
          null === (LF = FF.onCreate) || void 0 === LF || LF.call(FF, this.clientApi)
        }));
        const vF = this.generation;
        setTimeout((() => {
          vF === this.generation && !0 === this.tables.getClientOption("creative") && wZ(this.tables)
        }), 0)
      }
      chunkSlot(FF, LF, yF, EF, VF, UF) {
        const ZF = this.chunks.apply(FF, LF, yF, EF, VF, UF);
        "arrived" === ZF ? (0, IF.f)() : "reset" === ZF && (0, IF.b)()
      }
      entityAdded(FF) {
        var LF;
        this.entityInfo.stale(FF), null === (LF = this.options.replayEntities) || void 0 === LF || LF.entityAdded(FF)
      }
      entityInfoChanged(FF) {
        var LF;
        this.entityInfo.stale(FF), null === (LF = this.options.replayEntities) || void 0 === LF || LF.entityInfoChanged(FF)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const FF = performance.now();
          this.round(this.tickers, dZ), (0, CZ.e)(performance.now() - FF)
        }
      }
      afterWalk(FF) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const LF = this.options.replayEntities;
        LF && this.guard((() => {
          this.entityInfoWatch.want(FZ, LF.wantsWatch), LF.flush(this.entityInfoWatch.on)
        }));
        const yF = this.api.apiView,
          EF = vF.v.frameMs(yF, 0);
        nZ.n.frame(EF, vF.v.heading(yF, 0), vF.v.pitch(yF, 0), nZ.i[FF]);
        const VF = (0, CZ.k)(FF, EF);
        if (null !== VF) {
          const FF = this.renderFrame;
          this.guard((() => {
            (0, ZZ.b)().turnDamageIndicators(FF.cameraHeading), (0, ZZ.b)().turnSoundCues(FF.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(VF)
          })), this.round(this.renderers, (LF => {
            LF.onAfterRender(VF, FF)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== VF)
        } catch (ZF) {
          this.br(ZF)
        }
        this.showZoom(), this.items.flush(this.br), this.writePromptWatch(), this.writeCustomButtons();
        const UF = this.ticks;
        this.ticks = 0, (0, CZ.h)(UF, FF, VF, this.br)
      }
      entityRemoved(FF) {
        this.live.despawned(FF), this.entityInfo.removed(FF)
      }
      ackEventOverflow() {
        const FF = this.api.apiView,
          LF = vF.v.eventOverflowGen(FF, 0),
          yF = LF - this.overflowGen >>> 0;
        if (0 === yF && !this.resyncOwed) return;
        this.overflowGen = LF;
        const EF = vF.v.eventOverflowMask(FF, 0),
          VF = this.cmd;
        0 === EF || null === VF || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, vF.pe)(VF, 0, EF);
        const UF = this.options.onEventOverflow;
        0 !== yF && UF && this.guard((() => {
          UF(EF, yF)
        }))
      }
      gameCall(FF, LF, yF, EF, VF, UF, ZF, pF, uF) {
        if (FF === vF._b.Director) try {
          return this.scriptedCamera.call(LF, yF, EF, VF, UF, ZF)
        } catch (HF) {
          return this.br(HF), vF.ib.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return FF === vF._b.AltVeto ? vF.l.Allow : 0;
        try {
          return this.callGames(FF, LF, yF, EF, VF, UF, ZF, pF)
        } catch (HF) {
          throw (0, bF.i)(HF) && (this.fault = HF), HF
        }
      }
      takeFault() {
        const FF = this.fault;
        return this.fault = void 0, FF
      }
      callGames(FF, LF, yF, EF, VF, UF, ZF, pF) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: uF
        } = this.options, HF = String(this.boundId);
        switch (FF) {
          case vF._b.AltVeto:
          case vF._b.AltAction: {
            const pF = 0 !== ZF,
              [NF, rF, AF] = pF ? [LF, yF, EF] : [void 0, void 0, void 0],
              CF = pF ? uF.nameOfId(VF) : "Air",
              JF = iZ(UF);
            if (FF === vF._b.AltAction) return this.first((FF => {
              var LF;
              return null === (LF = FF.onPlayerAltAction) || void 0 === LF ? void 0 : LF.call(FF, HF, NF, rF, AF, CF, JF)
            })), 0;
            const GF = this.first((FF => {
              var LF;
              return null === (LF = FF.onPlayerAttemptAltAction) || void 0 === LF ? void 0 : LF.call(FF, HF, NF, rF, AF, CF, JF)
            }));
            return "preventAction" === GF ? vF.l.Prevent : "preventPlacement" === GF ? vF.l.PreventPlacement : vF.l.Allow
          }
          case vF._b.Click: {
            const FF = pF,
              NF = 0 !== (FF & vF.T.Alt),
              rF = 0 !== (FF & vF.T.HasPos),
              AF = rF ? uF.nameOfId(VF) : "Air",
              [CF, JF, GF] = rF ? [LF, yF, EF] : [null, null, null],
              eF = iZ(UF),
              bF = 0 !== (FF & vF.T.Up),
              QF = iZ(ZF);
            if (0 === (FF & vF.T.AttackOnly) && this.first((FF => {
                var LF, yF;
                return bF ? null === (LF = FF.onPlayerClickUp) || void 0 === LF ? void 0 : LF.call(FF, HF, NF, CF, JF, GF, AF, eF) : null === (yF = FF.onPlayerClick) || void 0 === yF ? void 0 : yF.call(FF, HF, NF, CF, JF, GF, AF, eF)
              })), !bF && !NF && null !== QF) {
              const FF = this.clientApi.getPositionView(QF),
                LF = FF ? [FF[0], FF[1], FF[2]] : [0, 0, 0];
              this.first((FF => {
                var yF;
                return null === (yF = FF.onPlayerAttackEntity) || void 0 === yF ? void 0 : yF.call(FF, HF, QF, LF)
              }))
            }
            return 0
          }
          case vF._b.ChangeBlock: {
            const FF = uF.nameOfId(VF),
              ZF = uF.nameOfId(UF);
            return this.first((VF => {
              var UF;
              return null === (UF = VF.onPlayerChangeBlock) || void 0 === UF ? void 0 : UF.call(VF, HF, LF, yF, EF, FF, ZF)
            })), 0
          }
          case vF._b.DropItem: {
            const FF = uF.nameOfId(LF);
            return this.first((LF => {
              var VF;
              return null === (VF = LF.onPlayerDropItem) || void 0 === VF ? void 0 : VF.call(LF, HF, FF, yF, EF)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${FF}`)), 0
        }
      }
      changeBlockFail(FF, LF, yF, EF, VF, UF, ZF) {
        const pF = VF === vF.Oc ? null : lZ.decode(this.api.eventBytes(UF, Math.min(VF, ZF)));
        this.failures.push({
          iF: [FF, LF, yF],
          dF: EF,
          FL: pF
        })
      }
      changeBlockFailEnd() {
        const FF = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (LF => {
          var yF;
          null === (yF = LF.onChangeBlockFail) || void 0 === yF || yF.call(LF, FF)
        })), this.Hr("blockChangeRefused", null), this.Hr("EditBoard", {
          pos: null
        }), this.Hr("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(FF, LF, yF, EF, VF, UF) {
        FF === vF.pc.ChestOpened ? this.items.chestOpened(yF, EF, VF) : FF !== vF.pc.Synced && FF !== vF.pc.ChestClosed && FF !== vF.pc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(FF, LF, yF, EF) {
            switch (FF) {
              case vF.pc.Synced:
                uF.j.Hr("syncedInvenFromServer");
                break;
              case vF.pc.ChestOpened:
              case vF.pc.ChestClosed:
                uF.j.Hr("chestToggleFromServer", FF === vF.pc.ChestOpened, !0);
                break;
              case vF.pc.ChestRefreshed:
                uF.j.Hr("chestRefreshedFromServer");
                break;
              case vF.pc.EnchantingTable:
                uF.j.Hr("enchantingTable", {
                  Hp: EF,
                  position: yF
                });
                break;
              case vF.pc.HotbarRequest:
                uF.j.Hr("setSelectedInventorySlotI", LF, !0);
                break;
              case vF.pc.Scrolled:
                uF.j.Hr("ScrollInventorySlot", LF);
                break;
              case vF.pc.NumberKey:
                uF.j.Hr("numkeyPressed", LF + 1);
                break;
              case vF.pc.DropRequested:
                uF.j.Hr("DropInvenItem", 0 !== LF);
                break;
              default:
                throw new bF.c(`InventoryEvent of no kind: what ${FF}`)
            }
          }(FF, LF, [yF, EF, VF], UF)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(FF, LF, yF, EF) {
        this.Hr("shotPlayer", {
          playerId: String(FF),
          damage: LF,
          wasCrit: 0 !== EF,
          distance: yF
        })
      }
      localHurt(FF, LF, yF) {
        if (0 === (yF & eF.jc.Watched)) this.Hr("closeShopOnDamaged", null);
        else if (!(0, KF.h)()) return;
        this.guard((() => {
          uF.j.Hr("damagedByOtherPlayer", {
            AU: null,
            direction: Number.isNaN(LF) ? null : LF,
            DE: FF
          })
        }))
      }
      attackHit(FF, LF, yF, EF, VF) {
        this.guard((() => {
          uF.j.Hr("yourAttackHit", {
            qL: EF,
            screenPos: this.renderFrame.projectDirectionToScreenPos([FF, LF, yF]),
            hitSelf: VF
          })
        }))
      }
      physicsType(FF) {
        this.localPhysicsType = FF, this.Hr("PlayerPhysicsTypeUpdate", FF)
      }
      vehicleEffect(FF, LF, yF, EF, VF) {
        this.guard((() => {
          FF === eF.be.UPDATE ? (0, cF.f)(LF, {
            icon: yF,
            level: EF,
            displayName: null,
            durationMs: VF
          }) : WF.d.remove(LF)
        }))
      }
      zoomChanged(FF) {
        this.zoom = FF, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.Hr("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.Hr("showBottomMessage", SZ)
      }
      showZoom() {
        const FF = this.scriptedCamera.holdsView();
        !this.zoomUnshown || FF && this.zoomHeld || (this.zoomUnshown = !1, this.Hr("cameraZoomSet", this.zoom)), this.zoomHeld = FF
      }
      gunHit(FF) {
        this.guard((() => {
          const {
            AU: LF,
            CU: yF
          } = (0, kZ.e)(PZ.o, FF);
          uF.j.Hr("damagedByOtherPlayer", {
            AU: LF,
            direction: yF
          })
        }))
      }
      uiEvent(FF, LF, yF, EF, VF, UF, ZF, pF) {
        this.guard((() => {
          pZ(FF, LF, [yF, EF, VF], UF, this.items, this.options.tables, (() => lZ.decode(this.api.eventBytes(ZF, pF))))
        }))
      }
      writeAltVeto(FF) {
        const LF = this.cmd;
        if (!LF) return;
        let yF;
        try {
          yF = function(FF, LF) {
            const yF = new Set;
            let EF = !1;
            for (const VF of FF)
              if (VF.onPlayerAttemptAltAction) {
                if (EF = !0, !VF.altVetoBlocks) return {
                  mode: vF.Zd.All,
                  roots: []
                };
                for (const FF of VF.altVetoBlocks) yF.add(LF.getMetaInfo(FF).rootId)
              } return EF ? yF.size > vF.Ec ? {
              mode: vF.Zd.All,
              roots: []
            } : {
              mode: vF.Zd.Filter,
              roots: [...yF]
            } : {
              mode: vF.Zd.Off,
              roots: []
            }
          }(FF, this.options.tables)
        } catch (VF) {
          this.onError(VF), yF = {
            mode: vF.Zd.All,
            roots: []
          }
        }
        if (yF.mode === vF.Zd.Off && !this.vetoSet) return;
        const EF = new Uint8Array(new Uint32Array(yF.roots).buffer);
        (0, vF.Df)(LF, 0, yF.mode, yF.roots.length, EF) ? this.vetoSet = yF.mode !== vF.Zd.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(FF) {
        const LF = this.cmd;
        if (!LF) return;
        const yF = function(FF) {
          let LF = 0;
          for (const yF of FF) yF.onPlayerAltAction && (LF |= 1 << vF._b.AltAction), (yF.onPlayerClick || yF.onPlayerClickUp || yF.onPlayerAttackEntity) && (LF |= 1 << vF._b.Click), yF.onPlayerChangeBlock && (LF |= 1 << vF._b.ChangeBlock), yF.onPlayerDropItem && (LF |= 1 << vF._b.DropItem);
          return LF
        }(FF);
        (0 !== yF || this.hooksSet) && ((0, vF.Pf)(LF, 0, yF) ? this.hooksSet = 0 !== yF : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const FF = this.cmd;
        FF && !this.stopped() && this.customButtons.write(FF)
      }
      writePromptWatch() {
        const FF = this.cmd,
          LF = this.promptWatch;
        LF !== this.promptWatchSent && FF && !this.stopped() && (0, vF.og)(FF, 0, xZ[LF]) && (this.promptWatchSent = LF)
      }
      writePublicLobby(FF) {
        const LF = this.cmd;
        LF && FF !== this.writtenPublicLobby && ((0, vF.$f)(LF, 0, FF ? 1 : 0) ? this.writtenPublicLobby = FF : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(FF) {
        const LF = this.cmd;
        LF && ((0, vF.Wf)(LF, 0, null === FF ? 0 : 1, null === FF ? jZ : OZ.encode(FF)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(FF) {
        const LF = this.generation;
        for (const EF of this.owners) {
          if (LF !== this.generation) break;
          try {
            const LF = FF(EF);
            if (void 0 !== LF) return LF
          } catch (yF) {
            this.br(yF)
          }
        }
      }
      Hr(FF, LF) {
        this.guard((() => {
          uF.j.Hr(FF, LF)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (FF) {
          this.br(FF)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (FF) {
          this.br(FF)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = PF.n.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const FF = this.owners;
        let LF;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (EF) {
          LF = EF
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (EF) {
          LF ??= EF
        }
        this.round(FF, Fp, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (EF) {
          LF ??= EF
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (EF) {
          LF ??= EF
        }
        const yF = this.options.onSessionEnd;
        if (yF) try {
          yF()
        } catch (EF) {
          this.onError(EF)
        }
        void 0 !== LF && this.br(LF)
      }
      round(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const EF = this.generation;
        for (const UF of FF) {
          if (EF !== this.generation) break;
          try {
            LF(UF)
          } catch (VF) {
            yF ? this.onError(VF) : this.br(VF)
          }
        }
      }
      guard(FF) {
        try {
          FF()
        } catch (LF) {
          this.br(LF)
        }
      }
    }

    function iZ(FF) {
      return FF === vF.Sc ? null : String(FF)
    }

    function dZ(FF) {
      FF.Kr(eF.Yd)
    }

    function Fp(FF) {
      var LF;
      null === (LF = FF.onClose) || void 0 === LF || LF.call(FF)
    }

    function Lp(FF, LF) {
      FF.watch((() => {
        const yF = function(FF) {
          const LF = [],
            yF = Math.min(JZ, FF.length);
          for (let VF = 0; VF < yF; VF++) {
            var EF;
            const yF = null === (EF = FF.slot(VF)) || void 0 === EF ? void 0 : EF.typeObj,
              UF = yF ? (0, AZ.gunTypeOf)(yF.id) : void 0;
            void 0 !== UF && LF.push(rV[UF])
          }
          return LF
        }(FF);
        yF.length > 0 && (LF.preload(yF.flatMap((FF => WV(FF)))), LF.preload(WV(AV)))
      }))
    }
    const yp = "lavaEnter",
      Ep = "lavaExit",
      Vp = "lavaPop",
      Up = [yp, Ep, Vp];
    const Zp = [...Up, ...gV];
    var pp = yF(38995),
      Hp = yF(38974),
      Np = yF(13462),
      rp = yF(39002);

    function Ap(FF) {
      const LF = (0, Hp.countDecodesAs)(new dE.Howl({
          src: [...(0, Np.q)(FF).src],
          pool: 15,
          preload: !1
        }), "sound"),
        yF = LF.load.bind(LF);
      return LF.load = () => (LF._preload = !0, (0, rp.e)(FF), yF()), LF
    }

    function Cp(FF, LF, yF) {
      const EF = FF.listener;
      if (EF.positionX) Jp(EF.positionX, LF, yF, 0), Jp(EF.positionY, LF, yF, 1), Jp(EF.positionZ, LF, yF, 2), Jp(EF.forwardX, LF, yF, 3), Jp(EF.forwardY, LF, yF, 4), Jp(EF.forwardZ, LF, yF, 5), Jp(EF.upX, LF, yF, 6), Jp(EF.upY, LF, yF, 7), Jp(EF.upZ, LF, yF, 8);
      else {
        let FF = !1;
        for (let EF = 0; EF < 9; EF++) FF ||= LF[EF] !== yF[EF];
        FF && (EF.setPosition(LF[0], LF[1], LF[2]), EF.setOrientation(LF[3], LF[4], LF[5], LF[6], LF[7], LF[8]), yF.set(LF))
      }
    }

    function Jp(FF, LF, yF, EF) {
      LF[EF] !== yF[EF] && (FF.value = LF[EF], yF[EF] = LF[EF])
    }
    class Gp {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(FF) {
        this.pose.set(FF);
        const LF = dE.Howler.ctx;
        return !!LF && (LF !== this.watchedCtx && (this.watchedCtx = LF, this.written.fill(Number.NaN), LF.addEventListener("statechange", (() => {
          "running" === LF.state && Cp(LF, this.pose, this.written)
        }))), "running" === LF.state && Cp(LF, FF, this.written), !0)
      }
      muffle(FF) {
        (0, ZV.h)(FF)
      }
      muffleSound(FF, LF, yF) {
        ! function(FF, LF, yF) {
          var EF;
          const VF = FF,
            UF = VF._webAudio ? null === (EF = VF._soundById(LF)) || void 0 === EF ? void 0 : EF._node : void 0,
            {
              ctx: ZF,
              masterGain: pF
            } = dE.howlerOutput;
          if (!UF || !ZF || !pF) return;
          const uF = EV.get(UF);
          if ((null === uF || void 0 === uF ? void 0 : uF.id) === LF && uF.muffle === yF) return;
          if (uF && VV(UF, uF), null === yF) return;
          const HF = UV(ZF, pF, yF);
          UF.disconnect(pF), UF.connect(HF);
          const NF = () => {
            const FF = EV.get(UF);
            (null === FF || void 0 === FF ? void 0 : FF.id) === LF && VV(UF, FF)
          };
          EV.set(UF, {
            howl: VF,
            id: LF,
            muffle: yF,
            restore: NF,
            input: HF,
            masterGain: pF
          }), VF.once("stop", NF, LF), VF.loop(LF) || VF.once("end", NF, LF)
        }(FF, LF, yF)
      }
    }
    var ep = yF(42307);
    class bp {
      constructor(FF) {
        this.screen = FF, this.hidesHud = !1
      }
      show(FF, LF) {
        this.screen.setFade(FF.colour, FF.alpha), this.screen.setLetterbox(!0 === LF.letterbox, FF.alpha < 1), this.setHudHidden(!0 === LF.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(FF) {
        this.hidesHud !== FF && (this.hidesHud = FF, zE.b.set({
          isUiHiddenByCamera: FF
        }))
      }
    }
    let vp = null,
      Qp = null;

    function Mp() {
      return null === vp && (vp = document.createElement("div"), vp.className = "WasmCameraLayer", vp.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(vp)), vp
    }

    function wp() {
      return Qp ??= new bp(new ep.e(Mp)), Qp
    }

    function ap() {
      var FF;
      null === (FF = Qp) || void 0 === FF || FF.clear(), Rp(null)
    }

    function Rp(FF) {
      zE.b.get("scriptedCameraFacing") !== FF && zE.b.set({
        scriptedCameraFacing: FF
      })
    }
    var qp = yF(9810),
      gp = yF(9733),
      fp = yF(44121),
      tp = yF(44450),
      Xp = yF(6283);
    const kp = Object.entries(vF.Xb).reduce(((FF, LF) => {
      let [yF, EF] = LF;
      return FF[EF] = yF, FF
    }), []);

    function Pp(FF, LF) {
      var yF;
      return 0 !== ((null !== (yF = FF.itemFlags[LF]) && void 0 !== yF ? yF : 0) & vF.tc.Stackable)
    }
    const np = /^(0|[1-9][0-9]*)$/,
      Ip = {
        displayName: (FF, LF) => (0, AZ.displayNameOf)(LF),
        description: (FF, LF) => (0, AZ.descriptionOf)(LF),
        type: (FF, LF) => (0, AZ.itemTypeOf)(LF),
        clipSize: (FF, LF) => (0, AZ.clipSizeOf)(LF),
        armourReduction: (FF, LF) => (0, AZ.armourReductionOf)(LF),
        dashImpulse: (FF, LF) => (0, AZ.dashImpulseOf)(LF),
        scopeType: (FF, LF) => (0, AZ.scopeTypeOf)(LF),
        stackable: Pp,
        harvestType: (FF, LF) => kp[FF.blockHarvestTypes[LF]],
        harvestLevel: (FF, LF) => {
          const yF = FF.blockHarvestLevels[LF];
          return yF === vF.yc ? void 0 : yF
        },
        harvests: (FF, LF) => {
          var yF;
          const EF = null !== (yF = FF.itemHarvests[LF]) && void 0 !== yF ? yF : 0;
          return 0 !== EF ? kp[EF] : void 0 === (0, AZ.harvestsNullLevelOf)(LF) ? void 0 : null
        },
        level: (FF, LF) => {
          var yF, EF;
          const VF = null !== (yF = FF.itemLevels[LF]) && void 0 !== yF ? yF : vF.yc;
          return VF !== vF.yc ? VF : null !== (EF = (0, AZ.harvestsNullLevelOf)(LF)) && void 0 !== EF ? EF : void 0
        }
      };

    function Dp(FF, LF, yF) {
      return Kp(new Uint8Array(Math.floor(FF.length / LF)), FF, LF, yF)
    }

    function Wp(FF, LF, yF) {
      return Kp(new Uint16Array(Math.floor(FF.length / LF)), FF, LF, yF)
    }

    function Kp(FF, LF, yF, EF) {
      const VF = new DataView(LF.buffer, LF.byteOffset, LF.byteLength);
      for (let UF = 0; UF < FF.length; UF++) FF[UF] = EF(VF, UF * yF);
      return FF
    }
    class cp {
      constructor(FF, LF) {
        this.options = LF, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = FF => {
          const LF = this.idOf(FF);
          if (void 0 === LF) throw new Error(`No item is named ${FF}, an item's root`);
          return LF
        };
        const yF = LF => {
            const yF = LF();
            return new Uint8Array(FF.memory().buffer, FF.scratch(), yF).slice()
          },
          EF = (new TextDecoder).decode(yF((() => FF.queries.itemNames()))).split("\n"),
          VF = yF((() => FF.queries.blockProps())),
          UF = yF((() => FF.queries.itemProps()));
        this.props = {
          blockFlags: Dp(VF, vF.D.BYTES, vF.D.flags),
          blockHarvestTypes: Dp(VF, vF.D.BYTES, vF.D.harvestType),
          blockHarvestLevels: Dp(VF, vF.D.BYTES, vF.D.harvestLevel),
          blockAttachedTops: Wp(VF, vF.D.BYTES, vF.D.attachedTop),
          itemFlags: Dp(UF, vF.xc.BYTES, vF.xc.flags),
          itemHarvests: Dp(UF, vF.xc.BYTES, vF.xc.harvests),
          itemLevels: Dp(UF, vF.xc.BYTES, vF.xc.level)
        }, (0, Xp.m)(Object.freeze(EF)), (0, tp.h)()
      }
      idOf(FF) {
        if ("number" === typeof FF) return void 0 === (0, Xp.h)(FF) ? void 0 : FF;
        const LF = (0, Xp.e)(FF);
        return void 0 === LF && np.test(FF) ? void 0 === (0, Xp.h)(+FF) ? void 0 : +FF : LF
      }
      getMetaInfo(FF) {
        if (!FF || FF === qp.b) return qp.e;
        const LF = this.idOf(FF);
        if (void 0 === LF) throw new Error(`Item ${FF} not found in registry`);
        return this.metaOf(LF)
      }
      blockRootId(FF) {
        return 0 !== FF && void 0 !== (0, Xp.h)(FF) ? this.metaOf(FF).rootId : FF
      }
      metaOf(FF) {
        return this.metas[FF] ??= (0, gp.j)((0, Xp.h)(FF), FF, this.rootIdOf, (0, AZ.rootMetaDescOf)(FF))
      }
      getItemId(FF) {
        if (!FF || FF === qp.b) return 0;
        const LF = this.idOf(FF);
        if (void 0 === LF) throw new Error(`Invalid block name. You sent ${FF}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return LF
      }
      getItemName(FF) {
        if (!FF || FF === qp.b) return qp.b;
        const LF = this.idOf(FF);
        if (void 0 === LF) throw new Error(`Item ${FF} not found in registry`);
        return (0, Xp.h)(LF)
      }
      blockNameToBlockId(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (FF === qp.b) return 0;
        let yF = this.idOf(FF);
        if (void 0 === yF || !this.isBlockId(yF)) {
          const LF = FF.indexOf("|"),
            EF = LF > 0 ? (0, Xp.e)(FF.slice(0, LF)) : void 0;
          yF = void 0 !== EF && this.isBlockId(EF) && (0, AZ.rootMetaDescOf)(EF) === FF ? EF : void 0
        }
        if (void 0 !== yF) return yF;
        if (!LF) throw new Error(`Invalid block name. You sent ${FF}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(FF) {
        return FF > 0 && FF < this.props.blockFlags.length
      }
      nameOfId(FF) {
        return 0 !== FF && (0, Xp.h)(FF) || qp.b
      }
      itemType(FF) {
        const LF = FF ? this.idOf(FF) : void 0;
        if (!LF) return null;
        let yF = this.types.get(LF);
        return void 0 === yF && (yF = Object.freeze({
          id: LF,
          name: (0, Xp.h)(LF),
          meta: this.getMetaInfo(LF),
          stackable: Pp(this.props, LF),
          type: (0, AZ.itemTypeNameOf)(LF),
          clipSize: (0, AZ.clipSizeOf)(LF),
          scopeType: (0, AZ.scopeTypeOf)(LF),
          showsAimingUi: (0, AZ.showsAimingUi)(LF)
        }), this.types.set(LF, yF)), yF
      }
      getItemStat(FF, LF) {
        if (fp.e.has(LF)) {
          const yF = "minChargeStateToUse" === LF ? this.getMetaInfo(FF).rootName : this.getItemName(FF),
            EF = this.options.get((0, fp.i)(yF, LF));
          if (null !== EF && void 0 !== EF) return EF
        }
        return this.defaultStat(FF, LF, this.statOf(LF))
      }
      getDisplayName(FF) {
        return this.getItemStat(FF, "displayName")
      }
      getDefaultItemStat(FF, LF) {
        return this.defaultStat(FF, LF, this.statOf(LF))
      }
      statOf(FF) {
        const LF = Ip[FF];
        return void 0 === LF && function(FF, LF) {
          throw new Error(`ClientApi.${FF} is not available yet in the wasm client (${LF})`)
        }(`getItemStat("${FF}")`, `a table of the stat: the wasm client answers ${Object.keys(Ip).join(", ")}`), LF
      }
      defaultStat(FF, LF, yF) {
        const EF = this.idOf(FF),
          VF = void 0 === EF ? void 0 : yF(this.props, EF);
        return null !== VF && void 0 !== VF || "displayName" !== LF ? VF : this.getItemName(FF)
      }
      getClientOption(FF) {
        return this.options.get(FF)
      }
      getGunStats(FF) {
        return this.getClientOption(`${FF}GunStats`)
      }
      watchClientOption(FF, LF) {
        return this.options.subscribe(FF, LF)
      }
      isSolidBlockId(FF) {
        var LF;
        return 0 !== ((null !== (LF = this.props.blockFlags[FF]) && void 0 !== LF ? LF : 0) & vF.A.Solid)
      }
      isStackableId(FF) {
        return Pp(this.props, FF)
      }
      isFluidBlockId(FF) {
        var LF;
        return 0 !== ((null !== (LF = this.props.blockFlags[FF]) && void 0 !== LF ? LF : 0) & vF.A.Fluid)
      }
      canPlaceOverBlockId(FF) {
        var LF;
        return 0 !== ((null !== (LF = this.props.blockFlags[FF]) && void 0 !== LF ? LF : 0) & vF.A.PlaceOver)
      }
      attachedTopOf(FF) {
        var LF;
        return null !== (LF = this.props.blockAttachedTops[FF]) && void 0 !== LF ? LF : 0
      }
      isDroplessBlockId(FF) {
        return (0, AZ.dropsNothing)(FF)
      }
    }

    function mp(FF, LF) {
      const yF = new Map;
      return (EF, VF) => {
        const UF = LF.idOf(EF),
          ZF = void 0 === UF ? null : (EF => {
            let VF = yF.get(EF);
            if (void 0 === VF) {
              const UF = FF.queries.salvageRecipe(EF),
                ZF = new DataView(FF.memory().buffer, FF.scratch(), UF),
                pF = [];
              for (let FF = 0; FF + vF.Nd.BYTES <= UF; FF += vF.Nd.BYTES) pF.push(Object.freeze({
                item: LF.nameOfId(vF.Nd.item(ZF, FF)),
                amt: vF.Nd.amount(ZF, FF)
              }));
              VF = 0 === pF.length ? null : Object.freeze(pF), yF.set(EF, VF)
            }
            return VF
          })(UF);
        if (null === ZF || void 0 === VF) return ZF;
        const pF = VF <= 0 ? 1 : VF;
        return ZF.map((FF => {
          let {
            item: LF,
            amt: yF
          } = FF;
          return {
            item: LF,
            amt: yF * pF
          }
        }))
      }
    }
    var hp = yF(41876),
      zp = yF(1609),
      Bp = yF(39257),
      op = yF(10144),
      sp = yF(10131),
      Sp = yF(42225),
      lp = yF(1149),
      Op = yF(6016),
      jp = yF(42962),
      Yp = yF(54223);
    const xp = -1,
      Tp = new Uint8Array(0),
      ip = new TextEncoder;

    function dp(FF) {
      if (null === FF) return null;
      const LF = ip.encode(FF);
      return LF.byteLength < eF.id ? LF : LF.subarray(0, eF.id - 1)
    }
    class Fu {
      constructor(FF) {
        this.deps = FF, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = xp, this.keyframesSettled = !1, this.reloadFrom = xp
      }
      reloadKeyframes() {
        var FF, LF;
        this.keyframesVersion = xp, this.reloadFrom = null !== (FF = null === (LF = this.view()) || void 0 === LF ? void 0 : LF.version) && void 0 !== FF ? FF : xp
      }
      setPlayback(FF) {
        const LF = 1 === this.deps.core.cFF(FF);
        return LF && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = xp, this.reloadFrom = xp), LF
      }
      async open(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const EF = await this.deps.replay.open(FF, LF, yF);
        return "opening" === EF && (this.reloadKeyframes(), this.deps.recorder.prefetch()), EF
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(FF)), LF)
      }
      setSpeed(FF) {
        this.deps.replay.setSpeed(FF)
      }
      setCameraMode(FF) {
        this.deps.replay.setCameraMode(Yp.d.indexOf(FF))
      }
      view() {
        var FF;
        const LF = vF.v.replayViewPtr(this.deps.apiView(), 0);
        if (0 === LF) return this.lastView = null, null;
        const yF = new DataView(this.deps.buffer(), LF, vF.Ed.BYTES),
          EF = vF.Ed.version(yF, 0),
          VF = this.lastView;
        if (null !== VF && VF.version === EF) return VF;
        const UF = vF.Ed.markIn(yF, 0),
          ZF = {
            version: EF,
            state: vF.Ed.state(yF, 0),
            cameraMode: null !== (FF = Yp.d[vF.Ed.cameraMode(yF, 0)]) && void 0 !== FF ? FF : "recording",
            Kr: vF.Ed.Kr(yF, 0),
            totalTicks: vF.Ed.totalTicks(yF, 0),
            speed: vF.Ed.speed(yF, 0),
            mark: UF === vF.Bd ? null : {
              inTick: UF,
              outTick: vF.Ed.markOut(yF, 0)
            },
            editVersion: vF.Ed.editVersion(yF, 0)
          };
        return this.lastView = ZF, ZF
      }
      keyframes() {
        const FF = this.view();
        if (null === FF) return [];
        FF.version !== this.reloadFrom && (this.reloadFrom = xp);
        const LF = this.reloadFrom === xp && FF.state !== eF.Kd.Cropping && FF.state !== eF.Kd.None,
          yF = LF ? FF.editVersion : FF.version;
        if (yF === this.keyframesVersion && LF === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: EF
        } = this.deps, VF = EF.vFF(), UF = EF.hC(), ZF = [];
        if (0 !== UF && VF > 0) {
          const FF = new DataView(this.deps.buffer(), UF, VF * eF.Zc);
          for (let LF = 0; LF < VF; LF++) {
            const yF = LF * eF.Zc,
              EF = LF => FF.getFloat64(yF + LF, !0);
            ZF.push({
              Kr: FF.getUint32(yF + eF.hd, !0),
              position: [EF(eF.fd), EF(eF.fd + 8), EF(eF.fd + 16)],
              direction: [EF(eF._c), EF(eF._c + 8), EF(eF._c + 16)],
              easing: [EF(eF.cd), EF(eF.cd + 8), EF(eF.cd + 16), EF(eF.cd + 24)]
            })
          }
        }
        return this.keyframesVersion = yF, this.keyframesSettled = LF, this.lastKeyframes = ZF, ZF
      }
      addKeyframe() {
        const FF = this.deps.apiView(),
          LF = [vF.v.eye(FF, 0, 0), vF.v.eye(FF, 0, 1), vF.v.eye(FF, 0, 2)];
        return this.deps.replay.addKeyframe(LF, function(FF, LF) {
          const yF = Math.cos(LF);
          return [yF * Math.sin(FF), -Math.sin(LF), yF * Math.cos(FF)]
        }(vF.v.heading(FF, 0), vF.v.pitch(FF, 0)))
      }
      setKeyframe(FF) {
        return this.deps.replay.setKeyframe(FF.Kr, Float64Array.from([...FF.position, ...FF.direction, ...FF.easing]))
      }
      moveKeyframe(FF, LF) {
        return this.deps.replay.moveKeyframe(FF, LF)
      }
      deleteKeyframes(FF, LF) {
        return this.deps.replay.deleteKeyframes(FF, LF)
      }
      setMark(FF) {
        var LF, yF;
        return this.deps.replay.setMark(null !== (LF = null === FF || void 0 === FF ? void 0 : FF.inTick) && void 0 !== LF ? LF : -1, null !== (yF = null === FF || void 0 === FF ? void 0 : FF.outTick) && void 0 !== yF ? yF : -1)
      }
      crop(FF, LF) {
        const yF = this.deps.replay.crop(FF, LF);
        return yF && this.reloadKeyframes(), yF
      }
      save(FF) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(FF)
      }
      recorderControl(FF) {
        this.deps.recorder.control(FF)
      }
      recorderPrefs(FF, LF) {
        this.deps.recorder.prefs(FF, LF)
      }
      recorderOption(FF, LF) {
        const yF = this.deps.cmd();
        return null !== yF && (0, vF.pf)(yF, 0, FF, null === LF ? Tp : ip.encode(LF))
      }
      recordFlyingText(FF, LF, yF, EF) {
        const VF = this.deps.cmd(),
          UF = Math.max(0, Math.min(4294967295, Math.round(EF)));
        return null !== VF && (0, vF.nf)(VF, 0, LF, yF, UF, ip.encode(FF))
      }
      recordPlayerKilled(FF, LF, yF, EF) {
        const VF = this.deps.cmd();
        return null !== VF && (0, vF.sf)(VF, 0, FF, LF, Math.max(0, yF), ip.encode(EF))
      }
      recordKillfeed(FF, LF, yF) {
        var EF, VF;
        const UF = this.deps.cmd(),
          ZF = function(FF) {
            const LF = FF.reduce(((FF, LF) => {
                var yF;
                return FF + EZ.yb + (null !== (yF = null === LF || void 0 === LF ? void 0 : LF.byteLength) && void 0 !== yF ? yF : 0)
              }), 0),
              yF = new Uint8Array(LF),
              EF = new DataView(yF.buffer);
            let VF = 0;
            for (const ZF of FF) {
              var UF;
              EF.setUint16(VF, null !== (UF = null === ZF || void 0 === ZF ? void 0 : ZF.byteLength) && void 0 !== UF ? UF : eF.id, !0), VF += EZ.yb, null !== ZF && (yF.set(ZF, VF), VF += ZF.byteLength)
            }
            return yF
          }([dp(FF.name), dp(FF.colour), dp(LF.name), dp(LF.colour), dp(yF)]);
        return null !== UF && (0, vF.of)(UF, 0, null !== (EF = FF.id) && void 0 !== EF ? EF : vF.Wc, null !== (VF = LF.id) && void 0 !== VF ? VF : vF.Wc, ZF)
      }
      recorderSession(FF, LF) {
        this.deps.recorder.session({
          session: LF,
          lobbyType: FF.lobbyType,
          game: FF.gameNameWithVariation,
          lobby: FF.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.JFF()
      }
      filePartDone(FF, LF) {
        this.deps.recorder.filePartDone(FF, LF)
      }
      fileDone(FF) {
        this.deps.recorder.fileDone(FF)
      }
    }
    const Lu = -2147483648;
    class yu {
      constructor(FF) {
        var LF;
        this.deps = FF, this.state = rZ.b, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (LF = FF.now) && void 0 !== LF ? LF : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var FF, LF, yF;
        return null === (FF = null === (LF = (yF = this.deps).live) || void 0 === LF ? void 0 : LF.call(yF)) || void 0 === FF || FF
      }
      activated(FF) {
        var LF, yF;
        this.live && (this.viewerShown(!0 === (null === (LF = (yF = this.deps).viewerOpen) || void 0 === LF ? void 0 : LF.call(yF))), this.deps.client.recorderSession(FF, (0, Yp.e)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var FF, LF;
        this.live && (this.state.recording || !0 !== (null === (FF = (LF = this.deps).viewerOpen) || void 0 === FF ? void 0 : FF.call(LF))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(eF.xd.ToggleRecording)) : this.deps.notify(sp.b.appCantSave) : this.deps.notify(sp.b.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(eF.xd.SaveClip) : this.deps.notify(sp.b.appCantSave) : this.deps.notify(sp.b.clippingNotOn)
      }
      viewerShown(FF) {
        this.live && this.deps.client.recorderControl(FF ? eF.xd.ViewerOpened : eF.xd.ViewerClosed)
      }
      setPrefs(FF, LF) {
        if (this.live) {
          const yF = FF && this.deps.canDownload();
          yF && this.releaseOptions(), this.deps.client.recorderPrefs(yF, LF)
        }
      }
      setAllOptions(FF) {
        var LF;
        this.live && (null === (LF = this.heldOptions) || void 0 === LF || LF.clear(), FF.forEach(((FF, LF) => {
          this.sendOption(LF, FF)
        })))
      }
      setOption(FF, LF) {
        this.live && (this.heldOptions ? this.heldOptions.set(FF, LF) : this.sendOption(FF, LF))
      }
      releaseOptions() {
        const FF = this.heldOptions;
        if (FF) {
          this.heldOptions = null;
          for (const [LF, yF] of FF) this.sendOption(LF, yF)
        }
      }
      sendOption(FF, LF) {
        var yF;
        this.deps.client.recorderOption(FF, void 0 === LF || null === LF ? null : null !== (yF = JSON.stringify(LF)) && void 0 !== yF ? yF : null)
      }
      recordFlyingText(FF, LF, yF, EF) {
        this.live && this.deps.client.recordFlyingText(FF, LF, yF, EF)
      }
      recordPlayerKilled(FF, LF, yF, EF) {
        this.live && this.deps.client.recordPlayerKilled(FF, LF, yF, EF)
      }
      recordKillfeed(FF, LF, yF) {
        this.live && this.deps.client.recordKillfeed(FF, LF, yF)
      }
      Kr() {
        let FF = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, FF = {
            ...FF,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const LF = Math.floor((this.now() - this.recordingSince) / 1e3);
          LF !== FF.seconds && (FF = {
            ...FF,
            seconds: LF
          })
        }
        this.set(FF)
      }
      onEvent(FF) {
        var LF, yF;
        const {
          notify: EF
        } = this.deps, VF = sp.b;
        switch (FF.what) {
          case eF.wd.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), EF(VF.recordingStarted);
            break;
          case eF.wd.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && EF(VF.recordingStopped), this.saveState(eF.Ed.Recording, "saving");
            break;
          case eF.wd.RecordingDiscarded:
            this.stopRecording(), EF(VF.recordingDiscarded);
            break;
          case eF.wd.RecordingTurnedOff:
            this.stopRecording(), EF(VF.recordingTurnedOff);
            break;
          case eF.wd.LimitReached:
            this.deps.canDownload() && EF(VF.limitReached);
            break;
          case eF.wd.ClipSaved:
            this.saveState(eF.Ed.Clip, "saving");
            break;
          case eF.wd.ClipEmpty:
            EF(VF.clipEmpty);
            break;
          case eF.wd.ClippingNotOn:
            EF(VF.clippingNotOn);
            break;
          case eF.wd.Disallowed:
            EF(VF.disallowed);
            break;
          case eF.wd.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case eF.wd.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case eF.wd.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case eF.wd.SaveBusy:
            null === (LF = (yF = this.deps).onSaveState) || void 0 === LF || LF.call(yF, FF.kind, "busy"), EF(VF.saveBusy);
            break;
          case eF.wd.CloseViewerFirst:
            EF(VF.closeViewerFirst)
        }
      }
      fileReady(FF, LF) {
        if (!this.deps.canDownload()) return this.saveState(FF, "failed"), void this.deps.notify(sp.b.appCantSave);
        this.deps.download(LF), this.saveState(FF, "done"), this.deps.notify(FF === eF.Ed.Clip ? sp.b.clipSaved : sp.b.recordingSaved)
      }
      failed(FF) {
        this.saveState(FF, "failed"), this.deps.notify(FF === eF.Ed.Clip ? sp.b.clipFailed : sp.b.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(rZ.b)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(FF, LF) {
        var yF, EF;
        null === (yF = (EF = this.deps).onSaveState) || void 0 === yF || yF.call(EF, FF, LF)
      }
      set(FF) {
        FF !== this.state && (this.state = FF, this.deps.onState(FF))
      }
    }
    const Eu = new TextDecoder;

    function Vu(FF, LF, yF, EF) {
      const VF = [];
      for (let UF = 0; UF < EF; UF++) {
        if (LF + EZ.yb > yF) return null;
        const EF = FF.getUint16(LF, !0);
        if (LF += EZ.yb, EF !== eF.id) {
          if (LF + EF > yF) return null;
          VF.push(Eu.decode(new Uint8Array(FF.buffer, FF.byteOffset + LF, EF))), LF += EF
        } else VF.push(null)
      }
      return LF === yF ? VF : null
    }

    function Uu(FF, LF) {
      let yF = new DataView(new ArrayBuffer(0)),
        EF = !0;
      const VF = {
        replayFailed: (LF, yF, EF) => {
          FF.replayFailed({
            reason: LF,
            code: yF,
            version: EF
          })
        },
        replayOption: (LF, VF, UF, ZF) => {
          const pF = function(FF, LF, yF, EF) {
            switch (LF) {
              case eF.Hd.Cleared:
                return 0 === EF ? null : void 0;
              case eF.Hd.Text:
                return Eu.decode(new Uint8Array(FF.buffer, FF.byteOffset + yF, EF));
              case eF.Hd.Int:
                return EF === Int32Array.BYTES_PER_ELEMENT ? FF.getInt32(yF, !0) : void 0;
              case eF.Hd.Double:
                return EF === Float64Array.BYTES_PER_ELEMENT ? FF.getFloat64(yF, !0) : void 0;
              default:
                return
            }
          }(yF, VF, UF, ZF);
          void 0 !== pF ? FF.replayOption({
            key: LF,
            value: pF
          }) : EF = !1
        },
        replayUiEvent: (LF, VF, UF, ZF, pF, uF) => {
          const HF = function(FF, LF, yF, EF, VF, UF, ZF) {
            const pF = UF + ZF;
            switch (LF) {
              case eF.Id.FlyingText: {
                const ZF = Vu(FF, UF, pF, 1);
                return null !== ZF && null !== ZF[0] ? {
                  what: LF,
                  eU: yF,
                  GU: EF,
                  angle: VF,
                  contentJson: ZF[0]
                } : null
              }
              case eF.Id.PlayerKilled: {
                const EF = Vu(FF, UF, pF, 3);
                return EF ? {
                  what: LF,
                  killstreak: yF,
                  dead: EF[0],
                  killer: EF[1],
                  withItem: EF[2]
                } : null
              }
              case eF.Id.Killfeed: {
                const yF = Vu(FF, UF, pF, 7);
                return yF ? {
                  what: LF,
                  killerId: yF[0],
                  killerName: yF[1],
                  killerColour: yF[2],
                  victimId: yF[3],
                  victimName: yF[4],
                  victimColour: yF[5],
                  withItem: yF[6]
                } : null
              }
              default:
                return null
            }
          }(yF, LF, VF, UF, ZF, pF, uF);
          null !== HF ? FF.replayUiEvent(HF) : EF = !1
        },
        replayFilePart: (yF, VF, UF, ZF) => {
          const pF = LF();
          UF + ZF > pF.byteLength ? EF = !1 : FF.filePart(yF, VF, new Uint8Array(pF, UF, ZF).slice())
        },
        replayFileReady: (LF, yF, EF, VF) => {
          FF.fileReady({
            save: LF,
            kind: yF,
            parts: EF,
            bytes: VF
          })
        },
        recorderEvent: (LF, yF, EF) => {
          FF.recorderEvent({
            what: LF,
            kind: yF,
            save: EF
          })
        },
        replayOpened: (LF, EF, VF) => {
          FF.replayOpened(Eu.decode(new Uint8Array(yF.buffer, yF.byteOffset + EF, VF)))
        }
      };
      return (FF, LF, UF, ZF) => !(FF < eF.lb.ReplayFailed || FF > eF.lb.RecorderEvent) && (yF = LF, EF = !0, (0, vF.ae)(FF, LF, UF, ZF, VF) && EF)
    }

    function Zu(FF) {
      let LF = null;
      const yF = Uu(FF, (() => {
        if (null === LF) throw new Error("a recorder event read outside recorderEventReader's call");
        return LF.buffer
      }));
      return (FF, EF) => {
        LF = EF;
        try {
          ! function(FF, LF) {
            const yF = FF.slice(),
              EF = new DataView(yF.buffer);
            for (let VF = 0; VF < yF.byteLength;) {
              if (VF + eF.kb > yF.byteLength) throw new Error(`the recorder module's events end mid-head at ${VF}`);
              const FF = EF.getUint32(VF, !0),
                UF = 65535 & FF,
                ZF = FF >>> 16,
                pF = VF + eF.kb;
              if (pF + ZF > yF.byteLength || !LF(UF, EF, pF, ZF)) throw new Error(`the recorder module wrote a malformed event ${UF} (${ZF} bytes) at ${VF}`);
              VF = pF + (0, eF.Qe)(ZF)
            }
          }(FF, yF)
        } finally {
          LF = null
        }
      }
    }
    class pu {
      constructor(FF, LF) {
        this.acks = FF, this.handlers = LF, this.parts = new Map
      }
      onPart(FF, LF, yF) {
        let EF = this.parts.get(FF);
        EF || (EF = [], this.parts.set(FF, EF)), EF[LF] = yF, this.acks.filePartDone(FF, LF)
      }
      onReady(FF) {
        var LF;
        const yF = null !== (LF = this.parts.get(FF.save)) && void 0 !== LF ? LF : [];
        this.parts.delete(FF.save);
        const EF = function(FF, LF, yF) {
          if (FF.length !== LF) return null;
          let EF = 0;
          for (let ZF = 0; ZF < LF; ZF++) {
            if (void 0 === FF[ZF]) return null;
            EF += FF[ZF].byteLength
          }
          if (EF !== yF) return null;
          if (1 === LF) return FF[0];
          const VF = new Uint8Array(yF);
          let UF = 0;
          for (const ZF of FF) VF.set(ZF, UF), UF += ZF.byteLength;
          return VF
        }(yF, FF.parts, FF.bytes);
        this.acks.fileDone(FF.save), null === EF ? this.handlers.fileIncomplete(FF.save, FF.kind) : this.handlers.fileReady(FF.save, FF.kind, EF)
      }
      onDiscarded(FF) {
        this.parts.delete(FF)
      }
    }

    function uu() {
      return yF.e(84).then((() => yF(65220)))
    }
    class Hu {
      constructor(FF) {
        var LF;
        this.deps = FF, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: yF
        } = FF;
        this.recorder = new yu({
          client: yF,
          live: () => {
            var FF;
            return !0 !== (null === (FF = this.viewer) || void 0 === FF ? void 0 : FF.inPlayback)
          },
          viewerOpen: FF.viewerOpen,
          notify: FF.notify,
          download: LF => {
            var yF;
            null === (yF = FF.download) || void 0 === yF || yF.call(FF, LF)
          },
          canDownload: null !== (LF = FF.canDownload) && void 0 !== LF ? LF : () => !0,
          onState: FF.onRecorderState,
          onSaveState: FF.onSaveState
        }), this.parts = new pu(yF, {
          fileReady: (FF, LF, yF) => {
            var EF;
            LF === eF.Ed.Edited ? null === (EF = this.viewer) || void 0 === EF || EF.saveDone(yF) : this.recorder.fileReady(LF, yF)
          },
          fileIncomplete: (FF, LF) => {
            this.saveFailed(LF)
          }
        });
        const EF = {
          replayFailed: FF => {
            var LF;
            null === (LF = this.viewer) || void 0 === LF || LF.onFailed(FF)
          },
          replayOption: LF => {
            var yF;
            null === (yF = FF.onReplayOption) || void 0 === yF || yF.call(FF, LF)
          },
          replayUiEvent: LF => {
            var yF;
            null === (yF = FF.onReplayUiEvent) || void 0 === yF || yF.call(FF, LF)
          },
          filePart: (FF, LF, yF) => {
            this.parts.onPart(FF, LF, yF)
          },
          fileReady: FF => {
            this.parts.onReady(FF)
          },
          replayOpened: LF => {
            var yF;
            null === (yF = FF.onReplayOpened) || void 0 === yF || yF.call(FF, LF)
          },
          recorderEvent: FF => {
            var LF;
            switch (FF.what) {
              case eF.wd.FileDiscarded:
                this.parts.onDiscarded(FF.save);
                break;
              case eF.wd.SaveFailed:
                this.saveFailed(FF.kind);
                break;
              case eF.wd.SaveBusy:
                if (null !== (LF = this.viewer) && void 0 !== LF && LF.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(FF);
                break;
              default:
                this.recorder.onEvent(FF)
            }
          }
        };
        this.sink = function(FF, LF) {
          return {
            onReplayEvent: Uu(FF, LF)
          }
        }(EF, FF.buffer), this.recorderEvents = Zu(EF)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var FF;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (FF = this.deps.loadViewer) && void 0 !== FF ? FF : uu)().catch((FF => {
          throw this.viewerChunk = null, FF
        })), this.viewerChunk.then((FF => (this.viewer ??= new FF.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var FF, LF;
            null === (FF = (LF = this.deps).onViewerChange) || void 0 === FF || FF.call(LF)
          }
        }), this.viewer))))
      }
      activated(FF) {
        this.recorder.activated(FF)
      }
      afterFrame(FF) {
        try {
          FF > 0 && this.recorder.Kr()
        } finally {
          var LF;
          null === (LF = this.viewer) || void 0 === LF || LF.afterFrame()
        }
      }
      end() {
        var FF;
        null === (FF = this.viewer) || void 0 === FF || FF.end()
      }
      saveFailed(FF) {
        var LF;
        FF === eF.Ed.Edited ? null === (LF = this.viewer) || void 0 === LF || LF.saveFailed(!1) : this.recorder.failed(FF)
      }
    }
    var Nu = yF(44080),
      ru = yF(44092),
      Au = yF(7766),
      Cu = yF(44276);
    class Ju {
      constructor(FF) {
        this.deps = FF, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(FF, LF) {
        if (!this.deps.live() || 0 === FF && 0 === LF) return;
        const yF = (0, gy.l)(0, performance.now()),
          EF = this.deps.dragScale();
        (0, Cu.k)((() => {
          (0, gy.r)(eF.Rb.MouseDown, 0, 0, 0, yF), (0, gy.r)(eF.Rb.MouseMove, 0, FF * EF, LF * EF, 0), (0, gy.r)(eF.Rb.MouseUp, 0, 0, 0, yF)
        }))
      }
      move(FF) {
        var LF, yF;
        this.analogue[0] = null !== (LF = null === FF || void 0 === FF ? void 0 : FF.x) && void 0 !== LF ? LF : 0, this.analogue[1] = null !== (yF = null === FF || void 0 === FF ? void 0 : FF.y) && void 0 !== yF ? yF : 0, this.send()
      }
      holdVertical(FF, LF) {
        const yF = "freeCamUp" === FF ? vF.Mb.Up : vF.Mb.Down;
        this.keys = LF ? this.keys | yF : this.keys & ~yF, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const FF = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== FF && !(0, vF.ve)(FF, 0, this.analogue, this.keys)
      }
    }
    var Gu = yF(6538),
      eu = yF(1070),
      bu = yF(104),
      vu = yF(13127),
      Qu = yF(39205),
      Mu = yF(12972),
      wu = yF(5899);

    function au() {
      const FF = zE.b.get("clientEscMenuOptions"),
        LF = (0, eu.w)(FF);
      return {
        mouse: (0, bu.isMobile)() ? LF : FF.mouseSensitivity,
        touch: LF,
        fovPercent: (0, eu.l)(FF)
      }
    }

    function Ru() {
      const FF = (0, vu.e)(),
        LF = au().mouse;
      return LF > 0 ? FF / LF : 1
    }

    function qu(FF) {
      const LF = () => {
        FF.setSoundPrefs(zE.b.get("soundVolume"), zE.b.get("soundOnFromAd"))
      };
      let yF = null;
      const EF = () => {
        const {
          showFog: LF,
          enableLighting: EF,
          fogChunkDistance: VF,
          chunkFadeIn: UF
        } = zE.b.get("clientEscMenuOptions"), ZF = {
          showFog: LF,
          lighting: EF,
          fogChunks: VF,
          chunkFade: UF,
          cellLight: (0, Gu.i)("cellLight") ? (0, Gu.i)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        yF && (0, eF.ye)(yF) === (0, eF.ye)(ZF) && yF.fogChunks === VF || (yF = ZF, FF.setEnvPrefs(yF))
      };
      let VF = null;
      const UF = () => {
        const LF = function() {
          const FF = zE.b.get("clientEscMenuOptions");
          return {
            nametagsHidden: zE.b.get("areNametagsHidden"),
            crouchToggle: FF.crouchIsToggle,
            bhopDisabled: FF.disableBunnyHopping,
            disableBobbing: FF.disableBobbing,
            ezTowering: FF.ezTowering,
            ezBridging: FF.ezBridging,
            showChunkBorders: FF.showChunkBorders,
            touchWalk: !(0, Mu.e)(),
            edgeGuard: FF.touchEdgeGuard,
            nametagCutDistance: (0, Qu.f)(),
            plainOthers: (0, wu.j)()
          }
        }();
        (0, ZF.dd)(VF, LF) || (VF = LF, FF.setUiPrefs(LF))
      };
      let pF = null;
      const HF = () => {
        const LF = au();
        (0, ZF.dd)(pF, LF) || (pF = LF, FF.setLookPrefs(LF))
      };
      LF(), EF(), UF(), HF();
      const NF = [(0, uF.l)("appManagerUpdated|soundVolume", LF), (0, uF.l)("appManagerUpdated|soundOnFromAd", LF), (0, uF.l)("appManagerUpdated|clientEscMenuOptions", (() => {
        EF(), UF(), HF()
      })), (0, uF.l)(Mu.b, UF), (0, uF.l)("appManagerUpdated|enabledDebugFeatures", EF), (0, uF.l)("appManagerUpdated|areNametagsHidden", UF), (0, uF.l)("appManagerUpdated|showDistantNametags", UF), (0, eu.x)(HF)];
      return () => {
        for (const FF of NF) FF()
      }
    }
    var gu = yF(44241),
      fu = yF(44245);
    var tu = (0, fu.b)("lend"),
      Xu = (0, fu.b)("starting"),
      ku = (0, fu.b)("generation"),
      Pu = (0, fu.b)("end");
    class nu {
      constructor(FF) {
        this.deps = FF, Object.defineProperty(this, Pu, {
          value: Iu
        }), Object.defineProperty(this, tu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Xu, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, ku, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, gu.e)(this, tu)[tu] || (0, gu.e)(this, Xu)[Xu]
      }
      async start(FF) {
        if (this.active) return "busy";
        const LF = (0, gu.e)(this, ku)[ku];
        (0, gu.e)(this, Xu)[Xu] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, gu.e)(this, Xu)[Xu] = !1
        }
        if (LF !== (0, gu.e)(this, ku)[ku]) return "refused";
        const yF = this.deps.beginSave();
        if (!yF) return "refused";
        const EF = Number(BigInt.asUintN(32, FF)),
          VF = Number(BigInt.asUintN(32, FF >> 32n));
        let UF = "refused";
        return this.deps.recorderCall(((FF, LF) => {
          const ZF = yF.editState,
            pF = FF.stage(ZF.length);
          0 !== pF ? (new Uint8Array(LF.buffer, pF, ZF.length).set(ZF), FF.OLF(yF.headLen, EF, VF) && (UF = "sealing")) : UF = "tooLarge"
        }), !0), "sealing" !== UF ? (yF.end(), UF) : ((0, gu.e)(this, tu)[tu] = yF, "sealing")
      }
      beforeRecorderStep() {
        const FF = (0, gu.e)(this, tu)[tu];
        if (!FF) return null;
        let LF = -1,
          yF = 0;
        if (!this.deps.recorderCall((FF => {
            LF = FF.jLF(), LF > 0 && (yF = FF.YLF())
          }))) return (0, gu.e)(this, Pu)[Pu](FF, "stopped");
        if (LF < 0) return (0, gu.e)(this, Pu)[Pu](FF, "read");
        if (0 === LF) return null;
        const EF = FF.head(yF, LF);
        let VF = !1;
        if (EF && this.deps.recorderCall(((FF, yF) => {
            const UF = FF.stage(LF);
            0 !== UF && (new Uint8Array(yF.buffer, UF, LF).set(EF), VF = !0)
          }), !0), VF) return null;
        const UF = FF.givenUp();
        this.deps.recorderCall((FF => {
          FF.xLF()
        }));
        const ZF = (0, gu.e)(this, Pu)[Pu](FF, UF ? "givenUp" : "stopped");
        return UF && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), ZF
      }
      stop() {
        (0, gu.e)(this, ku)[ku]++;
        const FF = (0, gu.e)(this, tu)[tu];
        FF && (this.deps.recorderCall((FF => {
          FF.xLF()
        })), (0, gu.e)(this, Pu)[Pu](FF, "stopped"))
      }
    }

    function Iu(FF, LF) {
      return (0, gu.e)(this, tu)[tu] = null, FF.end(), LF
    }

    function Du(FF, LF) {
      const yF = new Uint8Array(4),
        EF = new DataView(yF.buffer);
      return EF.setUint8(0, FF ? 1 : 0), EF.setUint16(2, Math.max(0, Math.min(65535, Math.round(LF))), !0), yF
    }

    function Wu(FF, LF) {
      return FF > function(FF) {
        return 16777216 + 314572.8 * Math.max(0, FF)
      }(LF) + 33554432
    }
    let Ku = null;

    function cu(FF) {
      return Ku ??= async function(FF) {
        const LF = FF.loadInFlight();
        LF && await LF.catch((() => {}));
        if (FF.trapped()) return "trapped";
        if (FF.busy() || !Wu(FF.memoryBytes(), FF.clipSeconds())) return "Ar";
        FF.unload();
        let yF = !1;
        try {
          yF = await FF.load()
        } catch {
          yF = !1
        }
        if (!yF) return FF.trapped() ? "trapped" : FF.yJ() ? "yJ" : "failed";
        return "recycled"
      }(FF).finally((() => {
        Ku = null
      })), Ku
    }
    const mu = "Replay recording couldn't load, so try again.",
      hu = "Replay recording stopped working, so reload the page to record replays again.",
      zu = new Set([eF.xd.ToggleRecording, eF.xd.SaveClip]);
    let Bu = 0;
    const ou = new WeakSet;
    var su = (0, fu.b)("bindings"),
      Su = (0, fu.b)("module"),
      lu = (0, fu.b)("memory"),
      Ou = (0, fu.b)("trapped"),
      ju = (0, fu.b)("busyAtStep"),
      Yu = (0, fu.b)("yJ"),
      xu = (0, fu.b)("recycleDue"),
      Tu = (0, fu.b)("loading"),
      iu = (0, fu.b)("generation"),
      du = (0, fu.b)("viewDrawn"),
      FH = (0, fu.b)("refusedByGame"),
      LH = (0, fu.b)("loadedAhead"),
      yH = (0, fu.b)("clip"),
      EH = (0, fu.b)("session"),
      VH = (0, fu.b)("control"),
      UH = (0, fu.b)("deferred"),
      ZH = (0, fu.b)("coreU8"),
      pH = (0, fu.b)("coreU32"),
      uH = (0, fu.b)("moduleU8"),
      HH = (0, fu.b)("edited"),
      NH = (0, fu.b)("sendSession"),
      rH = (0, fu.b)("checkNotInEvents"),
      AH = (0, fu.b)("clipping"),
      CH = (0, fu.b)("busy"),
      JH = (0, fu.b)("useHeldClipping"),
      GH = (0, fu.b)("loadAhead"),
      eH = (0, fu.b)("reportLoad"),
      bH = (0, fu.b)("unloadOvertaken"),
      vH = (0, fu.b)("dropLoadAhead"),
      QH = (0, fu.b)("use"),
      MH = (0, fu.b)("ensureLoaded"),
      wH = (0, fu.b)("loadOnce"),
      aH = (0, fu.b)("recycleAfterStep"),
      RH = (0, fu.b)("settleRecycle"),
      qH = (0, fu.b)("load"),
      gH = (0, fu.b)("attach"),
      fH = (0, fu.b)("resendHeld"),
      tH = (0, fu.b)("recycle"),
      XH = (0, fu.b)("send"),
      kH = (0, fu.b)("unload"),
      PH = (0, fu.b)("moduleGone"),
      nH = (0, fu.b)("dropModule"),
      IH = (0, fu.b)("coreBytes"),
      DH = (0, fu.b)("coreWords"),
      WH = (0, fu.b)("moduleBytes"),
      KH = (0, fu.b)("loadFailed"),
      cH = (0, fu.b)("call"),
      mH = (0, fu.b)("guard"),
      hH = (0, fu.b)("trapOn");
    class zH {
      constructor(FF) {
        this.deps = FF, Object.defineProperty(this, hH, {
          value: eN
        }), Object.defineProperty(this, mH, {
          value: GN
        }), Object.defineProperty(this, cH, {
          value: JN
        }), Object.defineProperty(this, KH, {
          value: CN
        }), Object.defineProperty(this, WH, {
          value: AN
        }), Object.defineProperty(this, DH, {
          value: rN
        }), Object.defineProperty(this, IH, {
          value: NN
        }), Object.defineProperty(this, nH, {
          value: HN
        }), Object.defineProperty(this, PH, {
          value: uN
        }), Object.defineProperty(this, kH, {
          value: pN
        }), Object.defineProperty(this, XH, {
          value: ZN
        }), Object.defineProperty(this, tH, {
          value: UN
        }), Object.defineProperty(this, fH, {
          value: VN
        }), Object.defineProperty(this, gH, {
          value: EN
        }), Object.defineProperty(this, qH, {
          value: yN
        }), Object.defineProperty(this, RH, {
          value: LN
        }), Object.defineProperty(this, aH, {
          value: FN
        }), Object.defineProperty(this, wH, {
          value: dH
        }), Object.defineProperty(this, MH, {
          value: iH
        }), Object.defineProperty(this, QH, {
          value: TH
        }), Object.defineProperty(this, vH, {
          value: xH
        }), Object.defineProperty(this, bH, {
          value: YH
        }), Object.defineProperty(this, eH, {
          value: jH
        }), Object.defineProperty(this, GH, {
          value: OH
        }), Object.defineProperty(this, JH, {
          value: lH
        }), Object.defineProperty(this, CH, {
          value: SH
        }), Object.defineProperty(this, AH, {
          value: sH
        }), Object.defineProperty(this, rH, {
          value: oH
        }), Object.defineProperty(this, NH, {
          value: BH
        }), Object.defineProperty(this, su, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Su, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, lu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ou, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, ju, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Yu, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, xu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Tu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, iu, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, du, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, FH, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, LH, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, yH, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, EH, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, VH, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, UH, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ZH, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, pH, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, uH, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, HH, {
          writable: !0,
          value: void 0
        }), (0, gu.e)(this, HH)[HH] = new nu({
          ensureLoaded: () => (0, gu.e)(this, MH)[MH]("edited"),
          recorderCall: (FF, LF) => {
            LF && (0, gu.e)(this, rH)[rH]("an edited save's stage");
            const yF = (0, gu.e)(this, cH)[cH](((LF, yF) => (FF(LF, yF), !0)));
            return null !== yF && void 0 !== yF && yF
          },
          beginSave: FF.beginSave,
          givenUp: FF.givenUp
        })
      }
      get active() {
        return null !== (0, gu.e)(this, Su)[Su]
      }
      get trapped() {
        return (0, gu.e)(this, Ou)[Ou]
      }
      get busy() {
        return (0, gu.e)(this, ju)[ju]
      }
      get loading() {
        return null !== (0, gu.e)(this, Tu)[Tu]
      }
      prefetch() {
        (0, gu.e)(this, Yu)[Yu] || (0, gu.e)(this, Ou)[Ou] || (0, gu.e)(this, Su)[Su] || (0, gu.e)(this, Tu)[Tu] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, gu.e)(this, du)[du] = !0, (0, gu.e)(this, JH)[JH]("clip")
      }
      gateOpened() {
        (0, gu.e)(this, FH)[FH] && (0, gu.e)(this, JH)[JH]("gate")
      }
      gateClosed() {
        (0, gu.e)(this, vH)[vH]()
      }
      prefs(FF, LF) {
        (0, gu.e)(this, yH)[yH] = {
          on: FF,
          seconds: LF
        }, (0, gu.e)(this, XH)[XH](eF.sd.Prefs, Du(FF, LF)), FF || (0, gu.e)(this, vH)[vH](), (0, gu.e)(this, JH)[JH]("clip")
      }
      control(FF) {
        const LF = function(FF) {
          return new Uint8Array([FF, 0, 0, 0])
        }(FF);
        if (zu.has(FF)) {
          if (!(0, gu.e)(this, Ou)[Ou]) return (0, gu.e)(this, Su)[Su] ? void(0, gu.e)(this, XH)[XH](eF.sd.Control, LF) : ((0, gu.e)(this, VH)[VH] = LF, void(0, gu.e)(this, QH)[QH]("press"));
          this.deps.failed(hu)
        } else(0, gu.e)(this, Yu)[Yu] || this.deps.coreCommand(eF.sd.Control, LF)
      }
      session(FF) {
        (0, gu.e)(this, EH)[EH] = FF, (0, gu.e)(this, NH)[NH](FF)
      }
      filePartDone(FF, LF) {
        (0, gu.e)(this, XH)[XH](eF.sd.FilePartDone, function(FF, LF) {
          const yF = new Uint8Array(8),
            EF = new DataView(yF.buffer);
          return EF.setUint32(0, FF, !0), EF.setUint32(4, LF, !0), yF
        }(FF, LF))
      }
      fileDone(FF) {
        return (0, gu.e)(this, XH)[XH](eF.sd.FileDone, function(FF) {
          const LF = new Uint8Array(4);
          return new DataView(LF.buffer).setUint32(0, FF, !0), LF
        }(FF)), (0, gu.e)(this, aH)[aH]()
      }
      saveEdited(FF) {
        return (0, gu.e)(this, rH)[rH]("saveEdited"), (0, gu.e)(this, HH)[HH].start(FF)
      }
      afterFrame() {
        if (!(0, gu.e)(this, Su)[Su]) return;
        "read" === (0, gu.e)(this, HH)[HH].beforeRecorderStep() && (0, gu.e)(this, aH)[aH]();
        const FF = (0, gu.e)(this, xu)[xu];
        (0, gu.e)(this, xu)[xu] = null;
        const LF = (0, gu.e)(this, Su)[Su],
          yF = (0, gu.e)(this, lu)[lu];
        if (!LF || !yF) return void(null === FF || void 0 === FF || FF.resolve((0, gu.e)(this, Ou)[Ou] ? "trapped" : "Ar"));
        const {
          core: EF
        } = this.deps, VF = EF.AFF(2);
        let UF, ZF, pF, uF, HF = 0,
          NF = 0;
        if (0 !== VF) {
          var rF, AF;
          const FF = (0, gu.e)(this, DH)[DH]();
          HF = null !== (rF = FF[VF >>> 2]) && void 0 !== rF ? rF : 0, NF = null !== (AF = FF[1 + (VF >>> 2)]) && void 0 !== AF ? AF : 0
        }
        try {
          if (NF > 0) {
            const FF = LF.feed(NF);
            0 !== FF && (0, gu.e)(this, WH)[WH](yF).set((0, gu.e)(this, IH)[IH]().subarray(HF, HF + NF), FF)
          }
          UF = LF.step(), ZF = LF.FyF(), pF = LF.LyF(), uF = LF.yyF()
        } catch (JF) {
          if (!(0, gu.e)(this, hH)[hH](JF)) throw null === FF || void 0 === FF || FF.resolve("Ar"), JF;
          return void(null === FF || void 0 === FF || FF.resolve("trapped"))
        }
        if (UF > 0) {
          const FF = EF.NFF(2, UF);
          0 !== FF && (0, gu.e)(this, IH)[IH]().set((0, gu.e)(this, WH)[WH](yF).subarray(ZF, ZF + UF), FF)
        }
        if (pF > 0) {
          (0, gu.e)(this, UH)[UH] = [];
          try {
            this.deps.events(new Uint8Array(yF.buffer, uF, pF), yF)
          } catch (JF) {
            throw null === FF || void 0 === FF || FF.resolve("Ar"), JF
          } finally {
            const FF = (0, gu.e)(this, UH)[UH];
            (0, gu.e)(this, UH)[UH] = null;
            for (const [LF, yF] of FF)(0, gu.e)(this, XH)[XH](LF, yF)
          }
        }
        const CF = (0, gu.e)(this, CH)[CH]();
        if (!(0, gu.e)(this, AH)[AH]() && !CF) return (0, gu.e)(this, kH)[kH](), void(null === FF || void 0 === FF || FF.resolve("Ar"));
        CF !== (0, gu.e)(this, ju)[ju] && null !== (0, gu.e)(this, Su)[Su] && ((0, gu.e)(this, ju)[ju] = CF, this.deps.busyOrModuleChanged()), null === FF || void 0 === FF || FF.resolve((0, gu.e)(this, tH)[tH]())
      }
      dispose() {
        (0, gu.e)(this, Yu)[Yu] = !0, (0, gu.e)(this, kH)[kH]()
      }
    }

    function BH(FF) {
      (0, gu.e)(this, XH)[XH](eF.sd.Session, function(FF) {
        const LF = new TextEncoder,
          yF = LF.encode(FF.game).subarray(0, 65535),
          EF = LF.encode(FF.lobby).subarray(0, 65535),
          VF = new Uint8Array(22 + yF.length + 2 + EF.length),
          UF = new DataView(VF.buffer);
        UF.setFloat64(0, FF.unixMs, !0), UF.setBigUint64(8, BigInt.asUintN(64, FF.session), !0), UF.setUint8(16, FF.lobbyType);
        let ZF = 20;
        for (const pF of [yF, EF]) UF.setUint16(ZF, pF.length, !0), VF.set(pF, ZF + 2), ZF += 2 + pF.length;
        return VF
      }({
        ...FF,
        unixMs: this.deps.unixNow()
      }))
    }

    function oH(FF) {
      false
    }

    function sH() {
      var FF, LF;
      return null !== (FF = null === (LF = (0, gu.e)(this, yH)[yH]) || void 0 === LF ? void 0 : LF.on) && void 0 !== FF && FF
    }

    function SH() {
      const FF = (0, gu.e)(this, Su)[Su];
      let LF = !0;
      if (FF) try {
        LF = FF.busy()
      } catch (yF) {
        if (!(0, gu.e)(this, hH)[hH](yF)) throw yF
      }
      return LF || (0, gu.e)(this, HH)[HH].active
    }

    function lH(FF) {
      (0, gu.e)(this, AH)[AH]() && ((0, gu.e)(this, du)[du] ? (0, gu.e)(this, QH)[QH](FF) : (0, gu.e)(this, GH)[GH]())
    }

    function OH() {
      if ((0, gu.e)(this, LH)[LH] || (0, gu.e)(this, Yu)[Yu] || (0, gu.e)(this, Ou)[Ou] || (0, gu.e)(this, Su)[Su] || (0, gu.e)(this, Tu)[Tu] || !this.deps.loadsAhead()) return;
      (0, gu.e)(this, LH)[LH] = !0;
      const FF = (0, gu.e)(this, iu)[iu],
        LF = ++Bu,
        yF = performance.now();
      this.deps.load().then((EF => {
        (0, gu.e)(this, eH)[eH](EF, "clip", "loading", yF), FF !== (0, gu.e)(this, iu)[iu] && (0, gu.e)(this, bH)[bH](LF)
      }), (FF => {
        console.warn("[bloxd-wasm-client] the recorder module didn't load ahead of the first view, so the first view loads it:", FF)
      }))
    }

    function jH(FF, LF, yF, EF) {
      try {
        const VF = FF.TLF();
        if ("object" !== typeof VF || null === VF || ou.has(VF)) return;
        ou.add(VF), this.deps.loaded(LF, yF, performance.now() - EF)
      } catch (VF) {
        console.warn("[bloxd-wasm-client] recorder_load wasn't reported:", VF)
      }
    }

    function YH(FF) {
      FF === Bu && this.deps.unload()
    }

    function xH() {
      !(0, gu.e)(this, LH)[LH] || (0, gu.e)(this, Su)[Su] || (0, gu.e)(this, Tu)[Tu] || (0, gu.e)(this, kH)[kH]()
    }
    async function TH(FF) {
      if (!(0, gu.e)(this, Yu)[Yu]) return this.deps.allowed() ? void await (0, gu.e)(this, MH)[MH](FF) : ((0, gu.e)(this, VH)[VH] = null, void((0, gu.e)(this, FH)[FH] = !0));
      (0, gu.e)(this, VH)[VH] = null
    }

    function iH(FF) {
      return (0, gu.e)(this, Ou)[Ou] || (0, gu.e)(this, Yu)[Yu] ? Promise.resolve(!1) : (0, gu.e)(this, Su)[Su] ? Promise.resolve(!0) : ((0, gu.e)(this, FH)[FH] = !1, (0, gu.e)(this, Tu)[Tu] ??= (0, gu.e)(this, wH)[wH](FF), (0, gu.e)(this, Tu)[Tu])
    }
    async function dH(FF) {
      let LF = !1;
      try {
        return LF = await (0, gu.e)(this, qH)[qH](FF), LF
      } finally {
        LF || ((0, gu.e)(this, VH)[VH] = null), (0, gu.e)(this, Tu)[Tu] = null
      }
    }

    function FN() {
      if (!(0, gu.e)(this, Su)[Su]) return Promise.resolve((0, gu.e)(this, Ou)[Ou] ? "trapped" : "Ar");
      if (!(0, gu.e)(this, xu)[xu]) {
        let FF = () => {};
        const LF = new Promise((LF => {
          FF = LF
        }));
        (0, gu.e)(this, xu)[xu] = {
          promise: LF,
          resolve: FF
        }
      }
      return (0, gu.e)(this, xu)[xu].promise
    }

    function LN(FF) {
      const LF = (0, gu.e)(this, xu)[xu];
      (0, gu.e)(this, xu)[xu] = null, null === LF || void 0 === LF || LF.resolve(FF)
    }
    async function yN(FF) {
      let LF = (0, gu.e)(this, su)[su];
      if (!LF) {
        const yF = (0, gu.e)(this, iu)[iu],
          VF = ++Bu,
          UF = (0, gu.e)(this, du)[du] ? "in_game" : "loading",
          ZF = performance.now();
        try {
          LF = await this.deps.load()
        } catch (EF) {
          return yF === (0, gu.e)(this, iu)[iu] && await (0, gu.e)(this, KH)[KH](EF), !1
        }
        if ((0, gu.e)(this, eH)[eH](LF, FF, UF, ZF), yF !== (0, gu.e)(this, iu)[iu]) return (0, gu.e)(this, bH)[bH](VF), !1;
        const pF = LF,
          uF = (0, gu.e)(this, mH)[mH]((() => pF.QFF()));
        if (void 0 === uF) return !1;
        const HF = this.deps.core.MFF();
        if (uF !== HF) return await (0, gu.e)(this, KH)[KH](new Error(`recorder port version ${uF}, the core's ${HF}`)), !1;
        (0, gu.e)(this, su)[su] = LF
      }
      const yF = LF;
      try {
        if (!(0, gu.e)(this, mH)[mH]((() => ((0, gu.e)(this, Su)[Su] = new yF.dLF, (0, gu.e)(this, lu)[lu] = yF.TLF(), !0)))) return !1;
        (0, gu.e)(this, fH)[fH]();
        const FF = (0, gu.e)(this, VH)[VH];
        return (0, gu.e)(this, VH)[VH] = null, FF && (0, gu.e)(this, XH)[XH](eF.sd.Control, FF), (0, gu.e)(this, gH)[gH]()
      } catch (EF) {
        return (0, gu.e)(this, kH)[kH](), await (0, gu.e)(this, KH)[KH](EF), !1
      }
    }

    function EN() {
      return this.deps.core.rFF(0), 1 === this.deps.core.rFF(1) || ((0, gu.e)(this, kH)[kH](), this.deps.failed(mu), !1)
    }

    function VN() {
      (0, gu.e)(this, yH)[yH] && (0, gu.e)(this, XH)[XH](eF.sd.Prefs, Du((0, gu.e)(this, yH)[yH].on, (0, gu.e)(this, yH)[yH].seconds)), (0, gu.e)(this, EH)[EH] && (0, gu.e)(this, NH)[NH]((0, gu.e)(this, EH)[EH])
    }

    function UN() {
      return cu({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var FF, LF;
          return null !== (FF = null === (LF = (0, gu.e)(this, yH)[yH]) || void 0 === LF ? void 0 : LF.seconds) && void 0 !== FF ? FF : 0
        },
        trapped: () => (0, gu.e)(this, Ou)[Ou],
        busy: () => (0, gu.e)(this, CH)[CH](),
        loadInFlight: () => (0, gu.e)(this, Tu)[Tu],
        yJ: () => (0, gu.e)(this, Yu)[Yu],
        unload: () => {
          (0, gu.e)(this, kH)[kH]()
        },
        load: () => (0, gu.e)(this, MH)[MH]("recycle")
      })
    }

    function ZN(FF, LF) {
      (0, gu.e)(this, UH)[UH] ? (0, gu.e)(this, UH)[UH].push([FF, LF]): (0, gu.e)(this, cH)[cH](((yF, EF) => {
        const VF = yF.iLF(LF.length);
        0 !== VF && (new Uint8Array(EF.buffer, VF, LF.length).set(LF), yF.command(FF, LF.length))
      }))
    }

    function pN() {
      (0, gu.e)(this, iu)[iu]++, (0, gu.e)(this, LH)[LH] = !1, (0, gu.e)(this, RH)[RH]("Ar"), (0, gu.e)(this, HH)[HH].stop(), this.deps.core.rFF(0), (0, gu.e)(this, nH)[nH](), (0, gu.e)(this, Ou)[Ou] || ((0, gu.e)(this, su)[su] = null, this.deps.unload()), (0, gu.e)(this, PH)[PH]()
    }

    function uN() {
      (0, gu.e)(this, ju)[ju] = !1, this.deps.busyOrModuleChanged()
    }

    function HN() {
      (0, gu.e)(this, cH)[cH]((FF => {
        FF.free()
      })), (0, gu.e)(this, Su)[Su] = null, (0, gu.e)(this, lu)[lu] = null, (0, gu.e)(this, uH)[uH] = null
    }

    function NN() {
      var FF;
      const LF = this.deps.coreBuffer();
      return (null === (FF = (0, gu.e)(this, ZH)[ZH]) || void 0 === FF ? void 0 : FF.buffer) !== LF && ((0, gu.e)(this, ZH)[ZH] = new Uint8Array(LF)), (0, gu.e)(this, ZH)[ZH]
    }

    function rN() {
      var FF;
      const LF = this.deps.coreBuffer();
      return (null === (FF = (0, gu.e)(this, pH)[pH]) || void 0 === FF ? void 0 : FF.buffer) !== LF && ((0, gu.e)(this, pH)[pH] = new Uint32Array(LF, 0, LF.byteLength >>> 2)), (0, gu.e)(this, pH)[pH]
    }

    function AN(FF) {
      var LF;
      const yF = FF.buffer;
      return (null === (LF = (0, gu.e)(this, uH)[uH]) || void 0 === LF ? void 0 : LF.buffer) !== yF && ((0, gu.e)(this, uH)[uH] = new Uint8Array(yF)), (0, gu.e)(this, uH)[uH]
    }
    async function CN(FF) {
      await this.deps.staleOr(FF, (() => {
        this.deps.failed(mu)
      }))
    }

    function JN(FF) {
      const LF = (0, gu.e)(this, Su)[Su],
        yF = (0, gu.e)(this, lu)[lu];
      if (LF && yF) return (0, gu.e)(this, mH)[mH]((() => FF(LF, yF)))
    }

    function GN(FF) {
      if (!(0, gu.e)(this, Ou)[Ou]) try {
        return FF()
      } catch (LF) {
        if (!(0, gu.e)(this, hH)[hH](LF)) throw LF;
        return
      }
    }

    function eN(FF) {
      return FF instanceof WebAssembly.RuntimeError && ((0, gu.e)(this, Ou)[Ou] = !0, (0, gu.e)(this, Su)[Su] = null, (0, gu.e)(this, lu)[lu] = null, (0, gu.e)(this, uH)[uH] = null, (0, gu.e)(this, su)[su] = null, (0, gu.e)(this, VH)[VH] = null, (0, gu.e)(this, PH)[PH](), (0, gu.e)(this, RH)[RH]("trapped"), this.deps.core.rFF(0), (0, gu.e)(this, HH)[HH].stop(), this.deps.crash(this.deps.markTrapped(FF)), this.deps.failed(hu), !0)
    }
    var bN = yF(54229);
    const vN = new Map([
      ["skyblock", () => yF.e(68).then((() => yF(65310)))]
    ]);

    function QN(FF) {
      const LF = vN.get(FF);
      return LF ? LF().then((() => {
        const LF = (0, bN.e)(FF);
        if (!LF) throw new Error(`${FF}'s replay hook module registered no hook`);
        return LF
      })) : null
    }
    class MN {
      constructor(FF) {
        this.deps = FF, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(FF) {
        if (this.pending.clear(), FF === this.game && null !== this.hook) return void(this.all = !0);
        const LF = ++this.generation;
        this.game = FF, this.hook = null, this.all = !1;
        const yF = this.deps.loadHook(FF);
        null === yF || void 0 === yF || yF.then((FF => {
          LF === this.generation && (this.hook = FF, this.all = !0)
        }), (FF => {
          LF === this.generation && this.deps.onError(FF)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(FF) {
        null === this.hook || this.all || this.pending.set(FF, !0)
      }
      entityInfoChanged(FF) {
        null === this.hook || this.all || this.pending.has(FF) || this.pending.set(FF, !1)
      }
      flush(FF) {
        const {
          hook: LF
        } = this;
        if (null === LF || !FF || !this.all && 0 === this.pending.size) return;
        const yF = this.deps.cmd();
        if (null === yF) return;
        const {
          api: EF
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: FF,
            count: LF
          } = YU(EF, this.ids);
          this.ids = FF;
          for (let yF = 0; yF < LF; yF++) this.pending.set(FF[yF], !0)
        }
        const VF = this.ids = xU(this.ids, this.pending.size);
        let UF = 0;
        for (const HF of this.pending.keys()) VF[UF++] = HF;
        const ZF = [],
          pF = TU(EF, VF, UF, ((FF, LF) => {
            null !== LF && ZF.push({
              serverId: FF,
              info: LF,
              spawned: !0 === this.pending.get(FF)
            })
          }));
        if (pF) {
          this.pending.clear();
          for (const {
              serverId: FF,
              info: EF,
              spawned: VF
            }
            of ZF) try {
            LF(EF, {
              setFacingTolerance: LF => {
                null === LF && VF || bU(yF, FF, LF) || this.pending.set(FF, VF)
              }
            })
          } catch (uF) {
            this.deps.onError(uF)
          }
        }
      }
    }
    var wN = (0, fu.b)("bindings"),
      aN = (0, fu.b)("module"),
      RN = (0, fu.b)("memory"),
      qN = (0, fu.b)("trapped"),
      gN = (0, fu.b)("generation"),
      fN = (0, fu.b)("loading"),
      tN = (0, fu.b)("lend"),
      XN = (0, fu.b)("givenUp"),
      kN = (0, fu.b)("afterSave"),
      PN = (0, fu.b)("opens"),
      nN = (0, fu.b)("saveAskedAt"),
      IN = (0, fu.b)("unload"),
      DN = (0, fu.b)("dropModule"),
      WN = (0, fu.b)("loadFailed"),
      KN = (0, fu.b)("saveReadsBody"),
      cN = (0, fu.b)("command"),
      mN = (0, fu.b)("call"),
      hN = (0, fu.b)("guard"),
      zN = (0, fu.b)("trapOn");
    class BN {
      constructor(FF) {
        this.deps = FF, Object.defineProperty(this, zN, {
          value: xN
        }), Object.defineProperty(this, hN, {
          value: YN
        }), Object.defineProperty(this, mN, {
          value: jN
        }), Object.defineProperty(this, cN, {
          value: ON
        }), Object.defineProperty(this, KN, {
          get: lN,
          set: void 0
        }), Object.defineProperty(this, WN, {
          value: SN
        }), Object.defineProperty(this, DN, {
          value: sN
        }), Object.defineProperty(this, IN, {
          value: oN
        }), Object.defineProperty(this, wN, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, aN, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, RN, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, qN, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, gN, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, fN, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, tN, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, XN, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, kN, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, PN, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, nN, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, gu.e)(this, aN)[aN] && null === (0, gu.e)(this, kN)[kN]
      }
      async open(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, gu.e)(this, qN)[qN]) return eF.Dd.ModuleTrap;
        let EF = (0, gu.e)(this, wN)[wN];
        if (!EF) {
          const FF = (0, gu.e)(this, gN)[gN];
          (0, gu.e)(this, fN)[fN]++;
          try {
            EF = await this.deps.load()
          } catch (UF) {
            return (0, gu.e)(this, fN)[fN]--, FF !== (0, gu.e)(this, gN)[gN] ? "stopped" : (0, gu.e)(this, WN)[WN](UF, LF)
          }
          if ((0, gu.e)(this, fN)[fN]--, FF !== (0, gu.e)(this, gN)[gN]) return (0, gu.e)(this, wN)[wN] || 0 !== (0, gu.e)(this, fN)[fN] || (0, gu.e)(this, qN)[qN] || this.deps.unload(), "stopped";
          if ((0, gu.e)(this, qN)[qN]) return eF.Dd.ModuleTrap;
          const yF = EF.QFF(),
            VF = this.deps.core.MFF();
          if (yF !== VF) return (0, gu.e)(this, WN)[WN](new Error(`replay port version ${yF}, the core's ${VF}`), LF);
          (0, gu.e)(this, wN)[wN] = EF
        }
        if (!(0, gu.e)(this, aN)[aN]) {
          const FF = EF;
          if (!(0, gu.e)(this, hN)[hN]((() => {
              (0, gu.e)(this, aN)[aN] = new FF.EyF, (0, gu.e)(this, RN)[RN] = FF.VyF()
            }))) return eF.Dd.ModuleTrap
        }
        let VF = !1;
        return (0, gu.e)(this, mN)[mN](((LF, EF) => {
          null !== (0, gu.e)(this, kN)[kN] && LF.step(0, 0);
          const UF = LF.stage(FF.length);
          0 !== UF && (new Uint8Array(EF.buffer, UF, FF.length).set(FF), LF.open(), null !== yF && LF.UyF(yF), (0, gu.e)(this, XN)[XN] = (0, gu.e)(this, tN)[tN], (0, gu.e)(this, kN)[kN] = null, (0, gu.e)(this, PN)[PN]++, VF = !0)
        })) ? VF ? "opening" : eF.Dd.TooLarge : eF.Dd.ModuleTrap
      }
      beforeFrame(FF) {
        const LF = (0, gu.e)(this, aN)[aN],
          yF = (0, gu.e)(this, RN)[RN];
        if (!LF || !yF || null !== (0, gu.e)(this, kN)[kN]) return;
        const {
          core: EF
        } = this.deps, VF = EF.bFF(FF);
        if (VF < 0) return;
        const UF = Math.floor(VF);
        let ZF, pF;
        try {
          ZF = LF.step(UF, VF - UF), pF = LF.FyF()
        } catch (HF) {
          return void(0, gu.e)(this, zN)[zN](HF)
        }
        const uF = EF.NFF(1, ZF);
        if (0 === uF) {
          const FF = (0, gu.e)(this, mN)[mN]((FF => {
            FF.close()
          }));
          if (!FF) return;
          return (0, gu.e)(this, KN)[KN] ? (0, gu.e)(this, kN)[kN] = "drop" : (0, gu.e)(this, DN)[DN](), void EF.eFF(eF.Dd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), uF, ZF).set(new Uint8Array(yF.buffer, pF, ZF))
      }
      play() {
        (0, gu.e)(this, cN)[cN]((FF => {
          FF.play()
        }))
      }
      pause() {
        (0, gu.e)(this, cN)[cN]((FF => {
          FF.pause()
        }))
      }
      seek(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, gu.e)(this, cN)[cN]((yF => {
          yF.seek(FF, LF)
        }))
      }
      setMark(FF, LF) {
        return (0, gu.e)(this, cN)[cN]((yF => {
          yF.ZyF(FF, LF)
        }))
      }
      addKeyframe(FF, LF) {
        return (0, gu.e)(this, cN)[cN]((yF => {
          yF.pyF(FF[0], FF[1], FF[2], LF[0], LF[1], LF[2])
        }))
      }
      setKeyframe(FF, LF) {
        return (0, gu.e)(this, cN)[cN]((yF => {
          yF.uyF(FF, LF)
        }))
      }
      moveKeyframe(FF, LF) {
        return (0, gu.e)(this, cN)[cN]((yF => {
          yF.HyF(FF, LF)
        }))
      }
      deleteKeyframes(FF, LF) {
        return (0, gu.e)(this, cN)[cN]((yF => {
          yF.NyF(FF, LF)
        }))
      }
      crop(FF, LF) {
        return null === (0, gu.e)(this, tN)[tN] && (0, gu.e)(this, cN)[cN]((yF => {
          yF.crop(FF, LF)
        }))
      }
      beginSave() {
        const FF = (0, gu.e)(this, nN)[nN];
        if ((0, gu.e)(this, nN)[nN] = null, null !== FF && FF !== (0, gu.e)(this, PN)[PN]) return null;
        let LF = 0,
          yF = null;
        if ((0, gu.e)(this, mN)[mN](((FF, EF) => {
            LF = FF.save(), 0 !== LF && (yF = new Uint8Array(EF.buffer, FF.AyF(), FF.CyF()).slice())
          })), 0 === LF || !yF) return null;
        const EF = {
          headLen: LF,
          editState: yF,
          givenUp: () => (0, gu.e)(this, XN)[XN] === EF,
          head: (FF, LF) => {
            if ((0, gu.e)(this, tN)[tN] !== EF || !(0, gu.e)(this, KN)[KN]) return null;
            let yF = null;
            return (0, gu.e)(this, mN)[mN](((EF, VF) => {
              const UF = EF.JyF();
              0 !== UF && FF >= 0 && LF >= 0 && FF + LF <= UF && (yF = new Uint8Array(VF.buffer, EF.GyF() + FF, LF))
            })), yF
          },
          end: () => {
            if ((0, gu.e)(this, tN)[tN] !== EF) return;
            (0, gu.e)(this, tN)[tN] = null, (0, gu.e)(this, XN)[XN] = null, (0, gu.e)(this, mN)[mN]((FF => {
              FF.eyF()
            }));
            const FF = (0, gu.e)(this, kN)[kN];
            (0, gu.e)(this, kN)[kN] = null, "unload" === FF ? (0, gu.e)(this, IN)[IN]() : "drop" === FF && (0, gu.e)(this, DN)[DN]()
          }
        };
        return (0, gu.e)(this, tN)[tN] = EF, EF
      }
      askSave() {
        (0, gu.e)(this, nN)[nN] = (0, gu.e)(this, PN)[PN]
      }
      setSpeed(FF) {
        (0, gu.e)(this, cN)[cN]((LF => {
          LF.byF(FF)
        }))
      }
      setCameraMode(FF) {
        (0, gu.e)(this, cN)[cN]((LF => {
          LF.vyF(FF)
        }))
      }
      close() {
        (0, gu.e)(this, cN)[cN]((FF => {
          FF.close()
        }))
      }
      stop() {
        (0, gu.e)(this, gN)[gN]++, (0, gu.e)(this, KN)[KN] && ((0, gu.e)(this, mN)[mN]((FF => {
          FF.close()
        })), (0, gu.e)(this, aN)[aN]) ? (0, gu.e)(this, kN)[kN] = "unload" : (0, gu.e)(this, IN)[IN]()
      }
    }

    function oN() {
      (0, gu.e)(this, DN)[DN](), (0, gu.e)(this, qN)[qN] || ((0, gu.e)(this, wN)[wN] = null, this.deps.unload())
    }

    function sN() {
      (0, gu.e)(this, mN)[mN]((FF => {
        FF.free()
      })), (0, gu.e)(this, aN)[aN] = null, (0, gu.e)(this, RN)[RN] = null
    }
    async function SN(FF, LF) {
      return await this.deps.staleOr(FF, (() => {}), {
        beforeReload: LF
      }) ? "reloading" : eF.Dd.ModuleLoad
    }

    function lN() {
      return null !== (0, gu.e)(this, tN)[tN] && (0, gu.e)(this, XN)[XN] !== (0, gu.e)(this, tN)[tN]
    }

    function ON(FF) {
      return null === (0, gu.e)(this, kN)[kN] && (0, gu.e)(this, mN)[mN](FF)
    }

    function jN(FF) {
      const LF = (0, gu.e)(this, aN)[aN],
        yF = (0, gu.e)(this, RN)[RN];
      return !(!LF || !yF) && (0, gu.e)(this, hN)[hN]((() => {
        FF(LF, yF)
      }))
    }

    function YN(FF) {
      if ((0, gu.e)(this, qN)[qN]) return !1;
      try {
        return FF(), !0
      } catch (LF) {
        return (0, gu.e)(this, zN)[zN](LF), !1
      }
    }

    function xN(FF) {
      if (!(FF instanceof WebAssembly.RuntimeError)) throw FF;
      (0, gu.e)(this, qN)[qN] = !0, (0, gu.e)(this, aN)[aN] = null, (0, gu.e)(this, RN)[RN] = null, (0, gu.e)(this, wN)[wN] = null, this.deps.crash(this.deps.markTrapped(FF)), this.deps.core.eFF(eF.Dd.ModuleTrap)
    }
    var TN = yF(9487),
      iN = yF(44423);
    const dN = "[bloxd-wasm-client]";
    const Fr = String(Lu);

    function Lr(FF) {
      return null === FF || FF === Fr ? void 0 : FF
    }

    function yr(FF) {
      var LF, yF, EF, VF, UF, ZF, pF;
      switch (FF.what) {
        case eF.Id.FlyingText: {
          let LF;
          try {
            LF = JSON.parse(FF.contentJson)
          } catch (HF) {
            return void console.warn(`${dN} a replay's flying text isn't JSON`, HF)
          }
          uF.j.Hr("forceFlyingMiddleMessage", {
            content: LF,
            GU: FF.GU,
            angle: FF.angle,
            eU: FF.eU
          });
          break
        }
        case eF.Id.PlayerKilled:
          (0, iN.i)({
            kind: "killed",
            body: {
              deadEId: null !== (LF = Lr(FF.dead)) && void 0 !== LF ? LF : "",
              killerEId: Lr(FF.killer),
              withItem: null !== (yF = FF.withItem) && void 0 !== yF ? yF : "",
              killstreak: FF.killstreak
            }
          });
          break;
        case eF.Id.Killfeed:
          (0, iN.i)({
            kind: "custom",
            body: {
              killer: {
                eId: Lr(FF.killerId),
                name: null !== (EF = FF.killerName) && void 0 !== EF ? EF : void 0,
                colour: null !== (VF = FF.killerColour) && void 0 !== VF ? VF : void 0
              },
              victim: {
                eId: Lr(FF.victimId),
                name: null !== (UF = FF.victimName) && void 0 !== UF ? UF : void 0,
                colour: null !== (ZF = FF.victimColour) && void 0 !== ZF ? ZF : void 0
              },
              withItem: null !== (pF = FF.withItem) && void 0 !== pF ? pF : ""
            }
          })
      }
    }
    const Er = "[bloxd-wasm-client]";

    function Vr(FF) {
      if (void 0 === FF || null === FF || "" === FF) return null;
      const LF = Number(FF);
      return Number.isInteger(LF) && LF > Lu && LF <= 2147483647 ? LF : null
    }

    function Ur(FF) {
      return {
        id: Vr(FF.eId),
        name: "string" === typeof FF.name ? FF.name : null,
        colour: "string" === typeof FF.colour ? FF.colour : null
      }
    }

    function Zr(FF) {
      const LF = (0, ru.l)(EZ.sc.PlayerKilled, (LF => {
          var yF, EF;
          const VF = (0, Nu.i)(LF);
          if (!(0, Nu.c)(VF)) return;
          const {
            deadEId: UF,
            killerEId: ZF,
            withItem: pF,
            killstreak: uF
          } = VF;
          FF.recordPlayerKilled(null !== (yF = Vr(UF)) && void 0 !== yF ? yF : Lu, null !== (EF = Vr(ZF)) && void 0 !== EF ? EF : Lu, "number" === typeof uF ? uF : 0, "string" === typeof pF ? pF : "")
        })),
        yF = (0, ru.l)(EZ.sc.CustomKillfeed, (LF => {
          const yF = (0, Nu.i)(LF);
          if (!(0, Nu.c)(yF) || !(0, Nu.c)(yF.killer) || !(0, Nu.c)(yF.victim)) return;
          const {
            killer: EF,
            victim: VF,
            withItem: UF
          } = yF;
          FF.recordKillfeed(Ur(EF), Ur(VF), "string" === typeof UF ? UF : null)
        }));
      return () => {
        LF(), yF()
      }
    }

    function pr(FF) {
      let LF = null;
      const yF = () => {
        const {
          enableClipping: yF,
          clipDurationSeconds: EF
        } = zE.b.get("clientEscMenuOptions"), VF = `${yF}:${EF}`;
        VF !== LF && (LF = VF, FF.recorder.setPrefs(yF, EF))
      };
      return yF(), (0, uF.l)("appManagerUpdated|clientEscMenuOptions", yF)
    }

    function ur(FF) {
      return !0 === FF.get("canRecordReplays")
    }

    function Hr(FF) {
      return !1 === FF.get("canRecordReplays")
    }
    const Nr = "replayModule",
      rr = "recorderModule",
      Ar = 64 << 20;

    function Cr(FF, LF, yF) {
      return function() {
        return FF.isStopped ? yF : LF(...arguments)
      }
    }
    const Jr = {
      open: () => Promise.reject(new Error(sp.b.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Gr() {
      return yF.e(90).then((() => yF(65289)))
    }

    function er(FF) {
      (0, sp.g)({
        text: FF,
        type: "Error"
      })
    }
    class br {
      constructor(FF) {
        this.deps = FF, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: LF,
          api: EF,
          core: VF
        } = FF, UF = () => FF.memory().buffer, pF = () => LF.isStopped ? null : LF.rings.cmd, uF = Cr(LF, ((FF, LF) => VF.NFF(FF, LF)), 0), HF = () => VF.MFF();
        let NF = null;
        this.replay = new BN({
          core: {
            bFF: Cr(LF, (FF => VF.bFF(FF)), -1),
            NFF: uF,
            MFF: HF,
            eFF: Cr(LF, (FF => {
              VF.eFF(FF)
            }), void 0)
          },
          coreBuffer: UF,
          load: async () => (NF = await yF.e(91).then((() => yF(65297))), NF.loadReplayModule()),
          unload: () => {
            var FF;
            null === (FF = NF) || void 0 === FF || FF.unloadReplayModule()
          },
          markTrapped: FF => NF ? NF.markReplayTrapped(FF) : new Error(String(FF)),
          staleOr: (LF, yF, EF) => FF.staleOr(Nr, LF, yF, EF),
          crash: LF => {
            FF.reportFault(Nr, LF)
          }
        });
        let rF = null;
        const AF = () => {
          var FF, LF;
          return null !== (FF = null === (LF = rF) || void 0 === LF ? void 0 : LF.recorderMemoryBytes()) && void 0 !== FF ? FF : 0
        };
        this.recorder = new zH({
          core: {
            rFF: Cr(LF, (FF => VF.rFF(FF)), 0),
            AFF: Cr(LF, (FF => VF.AFF(FF)), 0),
            NFF: uF,
            MFF: HF
          },
          coreCommand: (FF, LF) => {
            var yF, EF;
            return null !== (yF = null === (EF = pF()) || void 0 === EF ? void 0 : EF.writeCmd(FF, 0, LF)) && void 0 !== yF && yF
          },
          coreBuffer: UF,
          load: async () => (rF = await Gr(), rF.loadRecorderModule()),
          prefetch: () => {
            Gr().then((FF => FF.prefetchRecorderModule())).catch((FF => {
              console.warn(`${Er} the recorder module didn't prefetch, so a save loads it:`, FF)
            }))
          },
          unload: () => {
            var FF;
            null === (FF = rF) || void 0 === FF || FF.unloadRecorderModule()
          },
          markTrapped: FF => rF ? rF.markRecorderTrapped(FF) : new Error(String(FF)),
          memoryBytes: AF,
          staleOr: (LF, yF) => FF.staleOr(rr, LF, yF),
          crash: LF => {
            FF.reportFault(rr, LF)
          },
          allowed: () => ur(FF.options),
          loadsAhead: () => !Hr(FF.options) && (0, Op.d)(),
          loaded: (FF, LF, yF) => {
            (0, zp.H)({
              cause: FF,
              phase: LF,
              ms: yF
            })
          },
          failed: FF => {
            this.runtime.recorder.stopped(), er(FF)
          },
          events: (FF, LF) => {
            this.runtime.recorderEvents(FF, LF)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: er,
          unixNow: () => Date.now(),
          busyOrModuleChanged: () => {
            GF()
          }
        });
        const CF = new Fu({
          core: {
            cFF: Cr(LF, (FF => VF.cFF(FF)), 0),
            JFF: Cr(LF, (() => {
              VF.JFF()
            }), void 0),
            hC: Cr(LF, (() => VF.hC()), 0),
            vFF: Cr(LF, (() => VF.vFF()), 0)
          },
          buffer: UF,
          apiView: () => EF.apiView,
          cmd: pF,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new MN({
          api: EF,
          cmd: pF,
          loadHook: QN,
          onError: FF => {
            console.warn(`${Er} the recorded game's replay hooks:`, FF)
          }
        });
        let JF = null;
        const GF = () => {
            var FF;
            const LF = (0, jp.f)(eF.recorder.current, this.recorder.busy, AF()),
              yF = null !== (FF = null === LF || void 0 === LF ? void 0 : LF.recState) && void 0 !== FF ? FF : null;
            yF !== JF && (JF = yF, (0, lp.jb)())
          },
          eF = new Hu({
            client: CF,
            buffer: UF,
            setHoldDraws: FF => {
              LF.setHoldDraws(FF)
            },
            notify: sp.g,
            onRecorderState: () => {
              var FF;
              null === (FF = (0, jp.k)()) || void 0 === FF || FF.recorderChanged(), GF()
            },
            onViewerChange: () => {
              var FF;
              null === (FF = (0, jp.k)()) || void 0 === FF || FF.viewerChanged()
            },
            onReplayOption: LF => {
              ! function(FF, LF) {
                var yF, EF;
                const VF = EZ.ub[LF.key];
                if (void 0 === VF) return;
                let UF = null !== (yF = LF.value) && void 0 !== yF ? yF : JSON.parse(JSON.stringify(null !== (EF = TN.b[VF]) && void 0 !== EF ? EF : null));
                if (null !== LF.value && LF.key < EZ.Zb.Environment && "string" === typeof UF) try {
                  UF = JSON.parse(UF)
                } catch (ZF) {
                  return void console.warn(`${dN} a replay's ${VF} isn't JSON`, ZF)
                }
                FF.applyNewClientOptions({
                  [VF]: UF
                })
              }(FF.options, LF)
            },
            onReplayUiEvent: yr,
            onReplayOpened: LF => {
              this.entityHooks.opened((0, ZF.Cb)(LF)), FF.replayShaderPack(LF)
            },
            meshPending: () => {
              var FF, yF;
              return null !== (FF = null === (yF = LF.lastHeader) || void 0 === yF ? void 0 : yF.renderPending) && void 0 !== FF ? FF : 0
            },
            viewerOpen: Sp.b,
            download: FF => {
              (0, Bp.k)(FF)
            },
            canDownload: Bp.g
          });
        this.runtime = eF, EF.replay = eF.sink, (0, jp.x)(eF, {
          memoryBytes: AF,
          busy: () => this.recorder.busy
        });
        const bF = new Ju({
          live: () => {
            var FF;
            return !LF.isStopped && !0 === (null === (FF = eF.currentViewer) || void 0 === FF ? void 0 : FF.inPlayback)
          },
          cmd: pF,
          dragScale: Ru
        });
        var vF, QF, MF;
        this.freecam = bF, (0, jp.u)(bF), this.recordedOptions = function(FF, LF) {
          const yF = EZ.ub,
            EF = yF.map(((yF, EF) => LF.subscribe(yF, (LF => {
              FF.setOption(EF, LF)
            }))));
          return {
            sendAll() {
              FF.setAllOptions(yF.map((FF => LF.get(FF))))
            },
            stop() {
              for (const FF of EF) FF()
            }
          }
        }(eF.recorder, FF.options), this.stops = [(0, CZ.o)((FF => {
          bF.flush();
          try {
            this.replay.beforeFrame(FF)
          } catch (LF) {
            this.deps.reportFault("replayFrame", LF)
          }
        })), (0, CZ.G)(((FF, LF) => {
          try {
            this.recorder.afterFrame(), LF && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (yF) {
            this.deps.reportFault("recorderFrame", yF)
          }
          try {
            eF.afterFrame(FF)
          } catch (yF) {
            this.deps.reportFault("replayRuntime", yF)
          }
        })), pr(eF), (vF = FF.options, QF = () => {
          this.recorder.gateOpened()
        }, MF = () => {
          this.recorder.gateClosed()
        }, vF.subscribe("canRecordReplays", (() => {
          ur(vF) ? QF() : Hr(vF) && MF()
        }))), () => {
          this.recordedOptions.stop()
        }, Zr(eF.recorder), (0, Au.k)((FF => {
          let {
            action: LF,
            down: yF
          } = FF;
          var EF;
          yF && (null === (EF = (0, jp.k)()) || void 0 === EF || EF.keyDown(LF))
        }))];
        const wF = () => {
          const FF = eF.currentViewer;
          return !0 === (null === FF || void 0 === FF ? void 0 : FF.isOpen) ? FF : null
        };
        (0, op.e)({
          open: (FF, LF) => this.open(FF, LF),
          replayKey: () => {
            var FF, LF;
            return null !== (FF = null === (LF = wF()) || void 0 === LF ? void 0 : LF.id) && void 0 !== FF ? FF : null
          },
          maxBytes: Ar,
          saveRefusal: () => {
            var FF, LF;
            return null !== (FF = null === (LF = wF()) || void 0 === LF ? void 0 : LF.saveRefusal) && void 0 !== FF ? FF : null
          },
          encode: () => {
            var FF, LF;
            return null !== (FF = null === (LF = wF()) || void 0 === LF ? void 0 : LF.save()) && void 0 !== FF ? FF : Promise.resolve(null)
          },
          fileHandle: () => {
            var FF, LF;
            return null !== (FF = null === (LF = eF.currentViewer) || void 0 === LF ? void 0 : LF.fileHandle) && void 0 !== FF ? FF : null
          },
          markSaved: (FF, LF) => {
            var yF;
            null === (yF = eF.currentViewer) || void 0 === yF || yF.markSaved(FF, LF)
          }
        })
      }
      netEvent(FF) {
        if ("connection" === FF.type)
          if (FF.phase === eF.Q.Activated) {
            this.activeConn = FF.conn;
            const LF = this.deps.sessionInfo(FF.conn);
            null !== LF && (this.runtime.activated({
              lobbyType: (0, nF.j)(LF.lobbyName),
              gameNameWithVariation: LF.gameNameWithVariation,
              lobbyName: LF.lobbyName
            }), this.recordedOptions.sendAll())
          } else FF.phase !== eF.Q.Left && FF.phase !== eF.Q.Closed || FF.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const FF of this.stops) FF();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, jp.p)() === this.runtime && (0, jp.x)(null), (0, jp.n)() === this.freecam && (0, jp.u)(null), (0, op.e)(Jr), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(FF, LF) {
        const {
          running: yF
        } = this.deps;
        if (yF.isStopped) throw new Error(sp.b.coreStopped.text);
        if (FF.byteLength > Ar) throw new Error(sp.b.cantOpen.text);
        const EF = performance.now();
        let VF;
        try {
          VF = await async function(FF) {
            const LF = await FF.loadViewer();
            return LF.inPlayback || (0, CZ.N)().leaveGame(null), LF
          }(this.runtime)
        } catch (UF) {
          throw console.warn(`${Er} the replay viewer didn't load`, UF), new Error(sp.b.viewerLoadFailed.text)
        }
        if (yF.isStopped) throw new Error(sp.b.coreStopped.text);
        await VF.open(FF, LF), (0, zp.J)(performance.now() - EF)
      }
    }
    var vr = yF(41636),
      Qr = yF(41704),
      Mr = yF(44311),
      wr = yF(44386),
      ar = yF(3371),
      Rr = yF(44317);
    class qr extends Error {
      constructor() {
        super("a newer request for this sky image took its place"), this.name = "SkyDecodeSuperseded"
      }
    }
    class gr extends Error {
      constructor() {
        super(`sky image decode abandoned, unsettled after ${Mr.e} ms`), this.name = "SkyDecodeAbandoned"
      }
    }

    function fr(FF) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const LF = URL.createObjectURL(new Blob([FF], {
        type: "text/javascript"
      }));
      let yF;
      try {
        yF = new Worker(LF)
      } catch (EF) {
        throw URL.revokeObjectURL(LF), EF
      }
      return {
        worker: yF,
        stop: () => {
          yF.terminate(), URL.revokeObjectURL(LF)
        }
      }
    }
    const tr = new class {
        constructor() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fr;
          this.start = FF, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(FF, LF) {
          return new Promise(((yF, EF) => {
            let VF;
            try {
              var UF;
              VF = null !== (UF = this.running) && void 0 !== UF ? UF : this.started()
            } catch (uF) {
              return void EF(uF)
            }
            const ZF = this.nextJob++;
            this.jobs.set(ZF, {
              resolve: yF,
              reject: EF
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const pF = FF.slice();
            VF.worker.postMessage({
              job: ZF,
              png: pF.buffer,
              maxSide: LF
            }, [pF.buffer])
          }))
        }
        started() {
          const FF = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return FF.worker.onmessage = FF => {
            this.answered(FF.data)
          }, FF.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, FF.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = FF, FF
        }
        answered(FF) {
          const LF = null !== FF && void 0 !== FF ? FF : {},
            yF = "number" === typeof LF.job ? this.jobs.get(LF.job) : void 0;
          if (void 0 === yF) return;
          this.jobs.delete(LF.job);
          const {
            width: EF,
            height: VF,
            texels: UF
          } = LF;
          "number" === typeof EF && "number" === typeof VF && UF instanceof Uint8Array && UF.length === EF * VF && EF > 0 ? yF.resolve({
            texels: UF,
            width: EF,
            height: VF
          }) : yF.reject(new Error("string" === typeof LF.error ? LF.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(FF) {
          const LF = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const yF = [...this.jobs.values()];
          this.jobs.clear();
          for (const EF of yF) EF.reject(null !== FF && void 0 !== FF ? FF : new Error("the R8 texels worker stopped"));
          null === LF || void 0 === LF || LF.stop()
        }
      },
      Xr = {
        takes: Mr.C,
        decode: (FF, LF) => tr.decode(FF, LF),
        register: FF => {
          let {
            texels: LF,
            width: yF,
            height: EF
          } = FF;
          return (0, Mr.u)(LF, yF, EF)
        }
      },
      kr = new Set;

    function Pr(FF, LF) {
      const yF = LF instanceof Error ? LF.message : String(LF);
      !kr.has(yF) && kr.size < 4 && (kr.add(yF), console.warn(`skyTexels: ${FF} didn't decode to R8 texels; the stars load as bitmaps`, LF))
    }
    const nr = [1e3, 3e3, 9e3];
    class Ir {
      constructor(FF) {
        this.host = FF, this.sets = new Map, this.table = [], this.generation = 0, this.yJ = !1
      }
      onEvent(FF) {
        const LF = function(FF) {
          if (FF.byteLength !== eF.Vd) return null;
          const LF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
          return {
            want: LF.getUint16(0, !0),
            release: LF.getUint16(2, !0)
          }
        }(FF);
        LF && !this.yJ && (LF.release !== eF.Xd && this.release(LF.release), LF.want !== eF.Xd && this.want(LF.want))
      }
      reset(FF) {
        if (!this.yJ) {
          for (const [FF, LF] of this.sets) "ready" === LF.state && this.releaseAll(LF.distinct), this.sets.delete(FF);
          this.table = FF, this.generation++
        }
      }
      dispose() {
        if (this.yJ) return;
        this.yJ = !0, this.generation++, this.table = [];
        const FF = [...this.sets.values()];
        this.sets.clear();
        let LF = null;
        for (const EF of FF)
          for (const FF of "ready" === EF.state ? EF.distinct : []) try {
            this.host.J_(FF)
          } catch (yF) {
            LF ??= {
              error: yF
            }
          }
        if (LF) throw LF.error
      }
      isReady(FF) {
        var LF;
        return "ready" === (null === (LF = this.sets.get(FF)) || void 0 === LF ? void 0 : LF.state)
      }
      want(FF) {
        const LF = this.sets.get(FF);
        if ("loading" === (null === LF || void 0 === LF ? void 0 : LF.state)) return LF.wanted = !0, void this.capAnswer(FF, LF);
        if ("ready" === (null === LF || void 0 === LF ? void 0 : LF.state)) return void this.host.sendReady(Wr(FF, LF.images, LF.size));
        const yF = this.table[FF];
        if (!yF || 1 !== yF.urls.length && yF.urls.length !== EZ.kc.CubeFaces) return this.host.sendReady(Kr(FF)), void this.host.onLoadFailed(FF, "", new Error(`no image set ${FF}`));
        const EF = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(FF, EF), this.load(FF, yF, EF, this.generation, 0), this.capAnswer(FF, EF)
      }
      capAnswer(FF, LF) {
        this.host.wait(4e3, (() => {
          this.sets.get(FF) === LF && LF.wanted && this.host.sendReady(Kr(FF))
        }))
      }
      load(FF, LF, yF, EF, VF) {
        const UF = [...new Set(LF.urls)];
        Promise.allSettled(UF.map((FF => this.host.loadImage(FF, LF)))).then((ZF => {
          const pF = ZF.flatMap((FF => "fulfilled" === FF.status ? [FF.value] : [])),
            uF = EF === this.generation && this.sets.get(FF) === yF,
            HF = ZF.findIndex((FF => "rejected" === FF.status));
          if (!uF || !yF.wanted) return this.yJ ? void this.releaseAfterDispose(pF.map(Dr)) : (this.releaseAll(pF.map(Dr)), void(uF && this.sets.delete(FF)));
          HF < 0 ? this.loaded(FF, LF, UF, pF) : (this.releaseAll(pF.map(Dr)), this.host.sendReady(Kr(FF)), VF < nr.length ? this.host.wait(nr[VF], (() => {
            EF === this.generation && this.sets.get(FF) === yF && (yF.wanted ? this.load(FF, LF, yF, EF, VF + 1) : this.sets.delete(FF))
          })) : (this.sets.delete(FF), this.host.onLoadFailed(FF, UF[HF], ZF[HF].reason)))
        }))
      }
      loaded(FF, LF, yF, EF) {
        const [VF] = EF, UF = [VF.width, VF.height], ZF = EF.every((FF => FF.width === UF[0] && FF.height === UF[1])), pF = LF.urls.length === EZ.kc.CubeFaces;
        if (!ZF || UF[0] <= 0 || UF[1] <= 0 || UF[0] > 65535 || UF[1] > 65535 || pF && UF[0] !== UF[1]) {
          this.releaseAll(EF.map(Dr)), this.sets.delete(FF), this.host.sendReady(Kr(FF));
          const yF = EF.map((FF => `${FF.width}x${FF.height}`));
          return void this.host.onLoadFailed(FF, LF.urls[0], new Error(`set ${FF}'s images can't make its texture: ${yF.join(", ")}`))
        }
        const uF = LF.urls.map((FF => EF[yF.indexOf(FF)].id)),
          HF = EF.map(Dr);
        this.sets.set(FF, {
          state: "ready",
          images: uF,
          distinct: HF,
          size: UF
        }), this.host.sendReady(Wr(FF, uF, UF))
      }
      release(FF) {
        const LF = this.sets.get(FF);
        "loading" === (null === LF || void 0 === LF ? void 0 : LF.state) ? LF.wanted = !1: "ready" === (null === LF || void 0 === LF ? void 0 : LF.state) && (this.releaseAll(LF.distinct), this.sets.delete(FF))
      }
      releaseAll(FF) {
        for (const LF of FF) this.host.J_(LF)
      }
      releaseAfterDispose(FF) {
        for (const LF of FF) try {
          this.host.J_(LF)
        } catch {}
      }
    }

    function Dr(FF) {
      return FF.id
    }

    function Wr(FF, LF, yF) {
      const EF = new Uint8Array(EZ.kc.SkyImagesReadyBytes),
        VF = new DataView(EF.buffer);
      return VF.setUint16(0, FF, !0), VF.setUint16(2, LF.length, !0), VF.setUint16(4, yF[0], !0), VF.setUint16(6, yF[1], !0), LF.slice(0, EZ.kc.CubeFaces).forEach(((FF, LF) => {
        VF.setUint32(8 + 4 * LF, FF, !0)
      })), EF
    }

    function Kr(FF) {
      const LF = new Uint8Array(EZ.kc.SkyImagesReadyBytes),
        yF = new DataView(LF.buffer);
      return yF.setUint16(0, FF, !0), yF.setUint16(2, EZ.kc.Failed, !0), LF
    }
    const cr = new class {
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
      request(FF, LF) {
        let {
          downloads: yF = !1
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return new Promise(((EF, VF) => {
          const UF = {
              resolve: EF,
              reject: VF
            },
            ZF = this.byKey.get(FF);
          if (void 0 !== ZF) {
            var pF;
            const LF = ZF.request,
              EF = yF && (null !== (pF = this.olderByKey.get(FF)) && void 0 !== pF ? pF : 0) >= 1;
            if ("waiting" === ZF.state || "running" === ZF.state || EF) return ZF.request = UF, void(null === LF || void 0 === LF || LF.reject(new qr));
            ZF.request = null, ZF.older = !0, this.countOlder(FF, 1), null === LF || void 0 === LF || LF.reject(new qr)
          }
          const uF = {
            key: FF,
            state: "waiting",
            make: LF,
            request: UF,
            older: !1,
            slotTimer: null,
            abandonTimer: null
          };
          this.byKey.set(FF, uF), this.waiting.push(uF), this.pump()
        }))
      }
      pump() {
        for (; this.waiting.length > 0 && this.inSlots.size < 1;) this.start(this.waiting.shift())
      }
      start(FF) {
        let LF;
        FF.state = "running", this.inSlots.add(FF), FF.slotTimer = setTimeout((() => {
          FF.slotTimer = null, FF.state = "overdue", this.freeOverdueSlots()
        }), Rr.c), FF.abandonTimer = setTimeout((() => {
          FF.abandonTimer = null, this.leave(FF), FF.state = "abandoned";
          const LF = FF.request;
          FF.request = null, null === LF || void 0 === LF || LF.reject(new gr), this.freeOverdueSlots()
        }), Mr.e);
        try {
          LF = FF.make()
        } catch (yF) {
          LF = Promise.reject(yF)
        }
        LF.then((LF => {
          this.settle(FF, LF, null)
        }), (LF => {
          this.settle(FF, null, LF)
        }))
      }
      leave(FF) {
        this.inSlots.delete(FF), "hung" === FF.state && this.hung--
      }
      countOlder(FF, LF) {
        var yF;
        const EF = (null !== (yF = this.olderByKey.get(FF)) && void 0 !== yF ? yF : 0) + LF;
        EF > 0 ? this.olderByKey.set(FF, EF) : this.olderByKey.delete(FF)
      }
      freeOverdueSlots() {
        for (const FF of this.inSlots) {
          if (this.hung >= 1) break;
          "overdue" === FF.state && (this.inSlots.delete(FF), FF.state = "hung", this.hung++)
        }
        this.pump()
      }
      settle(FF, LF, yF) {
        for (const UF of [FF.slotTimer, FF.abandonTimer]) null !== UF && clearTimeout(UF);
        FF.slotTimer = null, FF.abandonTimer = null, this.leave(FF), FF.older && this.countOlder(FF.key, -1);
        const EF = this.byKey.get(FF.key);
        EF === FF && this.byKey.delete(FF.key);
        const VF = FF.request;
        if (FF.request = null, null === LF) null === VF || void 0 === VF || VF.reject(yF);
        else if (null !== VF) VF.resolve(LF);
        else if (void 0 !== EF && EF !== FF && null !== EF.request) {
          const yF = EF.request;
          EF.request = null, "waiting" === EF.state && (this.waiting.splice(this.waiting.indexOf(EF), 1), this.byKey.delete(FF.key)), yF.resolve(LF)
        } else LF.close();
        this.freeOverdueSlots()
      }
    };
    async function mr(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xr;
      const {
        orientation: EF
      } = LF;
      let VF, UF;
      try {
        VF = await (0, ar.A)(FF)
      } catch (pF) {
        throw new Mr.g("fetch", FF, {
          cause: pF
        })
      }
      if (!0 === LF.r8 && "none" === EF && yF.takes()) {
        const LF = await async function(FF, LF, yF, EF) {
          let VF;
          try {
            VF = await EF.decode(FF, yF)
          } catch (ZF) {
            return Pr(LF, ZF), null
          }
          const UF = EF.register(VF);
          return null === UF ? (Pr(LF, new Error("the renderer no longer takes R8 texels")), null) : {
            id: UF,
            width: VF.width,
            height: VF.height
          }
        }(VF, FF, 1024, yF);
        if (null !== LF) return LF
      }
      try {
        UF = await cr.request({}, (() => zr(VF, EF)))
      } catch (pF) {
        throw new Mr.g("decode", FF, {
          cause: pF
        })
      }
      const ZF = VF.byteLength <= UF.width * UF.height * 4 ? VF : null;
      return {
        id: (0, Mr.s)(UF, null !== ZF && void 0 !== ZF ? ZF : new Uint8Array(0), hr(ZF, FF, EF), FF),
        width: UF.width,
        height: UF.height
      }
    }

    function hr(FF, LF, yF) {
      const EF = {};
      return () => cr.request(EF, (async () => zr(null !== FF && void 0 !== FF ? FF : await (0, ar.A)(LF), yF)), {
        downloads: null === FF
      })
    }
    async function zr(FF, LF) {
      const yF = new Blob([FF.slice()]);
      let EF = await createImageBitmap(yF, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        imageOrientation: LF
      });
      const VF = 1024 / Math.max(EF.width, EF.height);
      if (VF < 1) {
        const FF = EF;
        try {
          EF = await createImageBitmap(FF, {
            resizeWidth: Math.max(1, Math.round(FF.width * VF)),
            resizeHeight: Math.max(1, Math.round(FF.height * VF)),
            resizeQuality: "high",
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } finally {
          FF.close()
        }
      }
      return EF
    }
    var Br = yF(3029),
      or = yF(38861),
      sr = (yF(930), yF(6028));
    const Sr = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function lr(FF) {
      return FF.map((FF => FF.replace(Sr, "/textures/skyBoxes/$1/1024/$2")))
    }
    const Or = Br.f.length,
      jr = new Set([...Br.f, "earth"]);

    function Yr(FF) {
      const LF = [],
        yF = [],
        EF = (FF, EF) => {
          if ("custom" === EF.type) {
            yF.push({
              id: FF,
              kind: EZ.kc.KindCustom,
              set: LF.length,
              earth: null
            });
            const VF = [EF.px, EF.py, EF.pz, EF.nx, EF.ny, EF.nz];
            LF.push({
              urls: lr(VF),
              orientation: "none"
            })
          } else yF.push({
            id: FF,
            kind: EZ.kc.KindEarth,
            set: 0,
            earth: EF
          })
        };
      Br.f.forEach(((LF, yF) => {
        var VF;
        EF(yF, null !== (VF = xr(FF[LF])) && void 0 !== VF ? VF : or.l[LF])
      }));
      const VF = xr(FF.earth);
      "earth" === (null === VF || void 0 === VF ? void 0 : VF.type) && EF(Or, VF);
      const UF = new TextEncoder,
        ZF = [],
        pF = [];
      for (const [CF, JF] of Object.entries(FF)) {
        const FF = jr.has(CF) ? null : xr(JF);
        if (null === FF) continue;
        const LF = UF.encode(CF);
        LF.length > 255 ? pF.push(`Ignoring texture pack skybox ${CF}, whose name is over 255 bytes`) : ZF.length === EZ.kc.MaxAdded ? pF.push(`Ignoring texture pack skybox ${CF}, past the ${EZ.kc.MaxAdded} skies a pack can add`) : (ZF.push(LF), EF(EZ.kc.AddedId, FF))
      }
      const uF = LF.length;
      LF.push({
        urls: or.g.map((FF => or.i + FF)),
        orientation: "none",
        r8: !0
      }), LF.push({
        urls: [or.j],
        orientation: "flipY"
      }), LF.push({
        urls: [or.e],
        orientation: "flipY"
      });
      const HF = EZ.kc.SkyTableHeaderBytes + yF.length * EZ.kc.SkyTableEntryBytes,
        NF = new Uint8Array(HF + ZF.reduce(((FF, LF) => FF + 1 + LF.length), 0)),
        rF = new DataView(NF.buffer);
      rF.setUint16(0, uF, !0), rF.setUint16(2, uF + 1, !0), rF.setUint16(4, uF + 2, !0), rF.setUint16(6, yF.length, !0), yF.forEach(((FF, LF) => {
        const yF = EZ.kc.SkyTableHeaderBytes + LF * EZ.kc.SkyTableEntryBytes;
        rF.setUint16(yF, FF.id, !0), rF.setUint8(yF + 2, FF.kind);
        const EF = yF + 4;
        FF.earth ? function(FF, LF, yF) {
          const EF = FF;
          let VF = 0,
            UF = 0;
          for (const [ZF, pF] of Tr) {
            const FF = EF[ZF];
            "number" === typeof FF && Number.isFinite(FF) && (LF.setFloat32(yF + 4 * pF, FF, !0), VF |= 1 << pF)
          }
          for (const [ZF, pF, uF] of ir) {
            const FF = EF[ZF];
            Array.isArray(FF) && 3 === FF.length && FF.every((FF => "number" === typeof FF && Number.isFinite(FF))) && (FF.forEach(((FF, EF) => {
              LF.setFloat32(yF + uF + 4 * EF, FF, !0)
            })), VF |= pF)
          }
          dr.forEach(((FF, UF) => {
            let [ZF, pF] = FF;
            const uF = EF[ZF];
            "number" === typeof uF && Number.isFinite(uF) && (LF.setFloat32(yF + EZ.C.CameraOffsetAt + 4 * UF, uF, !0), VF |= pF)
          }));
          for (const [ZF, pF] of FA) {
            const FF = EF[ZF];
            null !== FF && void 0 !== FF && (VF |= pF, FF && (UF |= pF >>> 14))
          }
          LF.setUint32(yF + EZ.C.PresentAt, VF, !0), LF.setUint8(yF + EZ.C.FlagsAt, UF)
        }(FF.earth, rF, EF) : rF.setUint16(EF, FF.set, !0)
      }));
      let AF = HF;
      for (const CF of ZF) NF[AF] = CF.length, NF.set(CF, AF + 1), AF += 1 + CF.length;
      return {
        payload: NF,
        sets: LF,
        leftOut: pF
      }
    }

    function xr(FF) {
      if ("object" !== typeof FF || null === FF) return null;
      const LF = FF;
      if ("earth" === LF.type) return FF;
      return "custom" === LF.type && ["px", "py", "pz", "nx", "ny", "nz"].every((FF => {
        const yF = LF[FF];
        return "string" === typeof yF && yF.length > 0
      })) ? FF : null
    }
    const Tr = [
        ["inclination", EZ.C.Inclination],
        ["turbidity", EZ.C.Turbidity],
        ["luminance", EZ.C.Luminance],
        ["rayleigh", EZ.C.Rayleigh],
        ["mieCoefficient", EZ.C.MieCoefficient],
        ["mieDirectionalG", EZ.C.MieDirectionalG],
        ["distance", EZ.C.Distance],
        ["azimuth", EZ.C.Azimuth]
      ],
      ir = [
        ["sunPosition", EZ.C.SunPosition, EZ.C.SunPositionAt],
        ["up", EZ.C.Up, EZ.C.UpAt],
        ["vertexTint", EZ.C.VertexTint, EZ.C.VertexTintAt]
      ],
      dr = [
        ["xCameraOffset", EZ.C.CameraOffsetX],
        ["yCameraOffset", EZ.C.CameraOffsetY],
        ["zCameraOffset", EZ.C.CameraOffsetZ]
      ],
      FA = [
        ["useSunPosition", EZ.C.UseSunPosition],
        ["dithering", EZ.C.Dithering],
        ["infiniteDistance", EZ.C.InfiniteDistance]
      ];

    function LA(FF, LF, yF) {
      const EF = new EA({
        writeCmd: FF,
        warn: LF,
        followPack: yA(yF, LF)
      });
      return EF.start(), EF
    }

    function yA(FF, LF) {
      return yF => {
        let EF = () => {};
        const VF = FF((FF => {
          EF(), EF = () => {}, null !== FF ? EF = FF.subscribe((FF => {
            yF(function(FF, LF, yF) {
              if ("object" !== typeof FF || null === FF) return null;
              const EF = FF.skyBoxes;
              if ("object" !== typeof EF || null === EF) return null;
              if ("player" === LF) return EF;
              return Object.fromEntries(Object.entries(EF).filter((FF => {
                let [LF, EF] = FF;
                return !! function(FF) {
                  if ("object" !== typeof FF || null === FF) return !1;
                  return "earth" === FF.type || Object.entries(FF).every((FF => {
                    let [LF, yF] = FF;
                    return "type" === LF || ("" === (EF = yF) || null !== function(FF) {
                      var LF, yF, EF;
                      return "string" !== typeof FF ? null : null !== (LF = null === (yF = VA.exec(FF)) || void 0 === yF || null === (EF = yF.groups) || void 0 === EF ? void 0 : EF.base64) && void 0 !== LF ? LF : null
                    }(EF));
                    var EF
                  }))
                }(EF) || (yF(`Ignoring texture pack skybox ${LF}, whose faces are not all data URLs`, null), !1)
              })))
            }(FF.pack, null === FF.gameSource ? "player" : "customGame", LF))
          })) : yF(null)
        }));
        return () => {
          VF(), EF()
        }
      }
    }
    class EA {
      constructor(FF) {
        var LF, yF, EF;
        this.host = FF, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.yJ = !1, this.wait = null !== (LF = FF.wait) && void 0 !== LF ? LF : (FF, LF) => {
          setTimeout(LF, FF)
        }, this.loader = new Ir({
          loadImage: null !== (yF = FF.loadImage) && void 0 !== yF ? yF : mr,
          J_: null !== (EF = FF.J_) && void 0 !== EF ? EF : Mr.z,
          sendReady: FF => {
            this.queue.push({
              kind: EZ.kc.SkyImagesReady,
              payload: FF
            })
          },
          onLoadFailed: (LF, yF, EF) => {
            FF.warn(`sky image set ${LF} (${yF}) didn't load: the last sky stays`, EF)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(wr.e, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((FF => {
          this.write(null !== FF && void 0 !== FF ? FF : {})
        }))
      }
      onEvent(FF) {
        this.loader.onEvent(FF)
      }
      drain() {
        if (0 === this.queue.length) return;
        let FF = 0;
        for (; FF < this.queue.length && this.host.writeCmd(this.queue[FF].kind, 0, this.queue[FF].payload);) FF++;
        FF > 0 && this.queue.splice(0, FF)
      }
      dispose() {
        this.yJ = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(FF) {
        if (this.yJ) return;
        const LF = Yr(FF);
        if (!(this.written && (yF = this.written, EF = LF, yF.payload.length === EF.payload.length && yF.payload.every(((FF, LF) => FF === EF.payload[LF])) && yF.sets.length === EF.sets.length && yF.sets.every(((FF, LF) => {
            const yF = EF.sets[LF];
            return FF.orientation === yF.orientation && FF.urls.length === yF.urls.length && FF.urls.every(((FF, LF) => FF === yF.urls[LF]))
          }))))) {
          var yF, EF;
          for (const FF of LF.leftOut) this.host.warn(FF, null);
          this.written = LF, this.loader.reset(LF.sets), this.queue = this.queue.filter((FF => FF.kind !== EZ.kc.SkyImagesReady)), this.queue.push({
            kind: EZ.kc.SkyTable,
            payload: LF.payload
          })
        }
      }
    }
    const VA = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var UA = yF(3864);

    function ZA(FF, LF) {
      return 1e3 / FF >= .85 * LF
    }

    function pA(FF) {
      return null !== FF && FF >= 48
    }

    function uA(FF) {
      return 1e3 / (pA(FF) ? FF : 60)
    }
    const HA = {
      main_saturated: "high_refresh_main_saturated",
      main_partial: "high_refresh_main_partial",
      downstream: "high_refresh_downstream",
      unclear: "high_refresh_unclear"
    };

    function NA(FF, LF) {
      let {
        busyMs: yF,
        frameMs: EF
      } = FF;
      if (yF / LF < .9) return null;
      const VF = EF - yF;
      return yF / EF >= .85 || VF < 3 ? "main_saturated" : VF < LF + 2 ? "main_partial" : null
    }

    function rA(FF, LF) {
      let {
        busyMs: yF,
        frameMs: EF
      } = FF;
      return yF / LF <= .6 || EF - yF >= LF + 6 ? "downstream" : "unclear"
    }

    function AA(FF) {
      let {
        frameMs: LF,
        refreshHz: yF,
        windowRefreshHz: EF,
        slowFrames: VF
      } = FF;
      if (null === LF) return "unknown";
      const UF = pA(yF);
      if (UF && ZA(LF, yF)) return "cap";
      if (!UF && ZA(LF, 48)) return "unknown";
      const ZF = uA(yF);
      var pF;
      if (UF && yF > 60 && ZA(LF, 60)) return null === VF ? HA.unclear : HA[null !== (pF = NA(VF, ZF)) && void 0 !== pF ? pF : rA(VF, ZF)];
      if (null === VF) return "unknown";
      const uF = NA(VF, ZF);
      if (null !== uF) return uF;
      const HF = UF ? null : null !== yF && void 0 !== yF ? yF : EF;
      return null !== HF && !pA(EF) && ZA(LF, HF) ? "throttled" : rA(VF, ZF)
    }
    var CA = yF(1616),
      JA = yF(1693);
    const GA = {
      perMin: null,
      timeShare: null,
      scriptShare: null
    };
    class eA {
      constructor() {
        var FF, LF;
        this.supported = "undefined" !== typeof PerformanceObserver && null !== (FF = null === (LF = PerformanceObserver.supportedEntryTypes) || void 0 === LF ? void 0 : LF.includes("long-animation-frame")) && void 0 !== FF && FF, this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0
      }
      start(FF) {
        this.supported && (this.worst = CA.thisPageLoadSampled ? new JA.e(FF, (FF => {
          let {
            values: LF,
            context: yF
          } = FF;
          (0, CA.logClientMeasurement)(JA.c, LF, yF)
        })) : null, this.visibleSinceMs = document.hidden ? null : performance.now(), this.observer = new PerformanceObserver((FF => {
          this.onEntries(FF.getEntries())
        })), this.observer.observe({
          type: "long-animation-frame"
        }), window.addEventListener("visibilitychange", (() => {
          const FF = performance.now();
          var LF;
          document.hidden ? (this.closeVisibleSpan(FF), this.closeWorstFrameWindow(), null === (LF = this.worst) || void 0 === LF || LF.flush()) : this.visibleSinceMs = FF
        }), {
          capture: !0
        }))
      }
      markFrame(FF) {
        this.blockingFromMs = FF, this.blockingMs = 0
      }
      blockingSinceMark() {
        return null === this.observer ? null : (this.onEntries(this.observer.takeRecords()), this.blockingMs)
      }
      snapshotAndReset() {
        const FF = performance.now();
        this.closeVisibleSpan(FF), this.closeWorstFrameWindow();
        const LF = this.supported ? function(FF) {
          const {
            count: LF,
            durationMs: yF,
            scriptMs: EF,
            foregroundMs: VF
          } = FF;
          return VF < 5e3 ? GA : {
            perMin: 6e4 * LF / VF,
            timeShare: Math.min(1, yF / VF),
            scriptShare: Math.min(1, EF / VF)
          }
        }(this.totals) : GA;
        return this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = document.hidden || null === this.observer ? null : FF, LF
      }
      closeWorstFrameWindow() {
        if (null === this.worst) return;
        const FF = "inGame" === zE.b.get("gameState");
        this.worst.closeWindow(FF && this.inGameAtLastWorstFrameWindow), this.inGameAtLastWorstFrameWindow = FF
      }
      onEntries(FF) {
        if (!document.hidden)
          for (const yF of FF) {
            var LF;
            this.totals.count++, this.totals.durationMs += yF.duration, this.totals.scriptMs += (0, JA.l)(yF), null === (LF = this.worst) || void 0 === LF || LF.onEntry(yF), yF.startTime + yF.duration > this.blockingFromMs && (this.blockingMs += yF.blockingDuration)
          }
      }
      closeVisibleSpan(FF) {
        null !== this.visibleSinceMs && (this.totals.foregroundMs += FF - this.visibleSinceMs, this.visibleSinceMs = null)
      }
    }
    const bA = 5e3;
    class vA {
      constructor(FF) {
        this.onProbe = FF, this.stopWorker = null, this.probedVisit = !1, this.workerClockOffsetMs = 0, this.recentFastestMs = [], this.bucketEndsAtMs = -1 / 0
      }
      get probed() {
        return this.probedVisit
      }
      get running() {
        return null !== this.stopWorker
      }
      followVisit(FF) {
        if (this.probedVisit = null !== FF && function(FF) {
            return "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict".indexOf(FF[FF.length - 1]) % 4 === 0
          }(FF) && !(0, wu.f)(), this.probedVisit && null === this.stopWorker) this.startWorker();
        else if (!this.probedVisit) {
          var LF;
          null === (LF = this.stopWorker) || void 0 === LF || LF.call(this)
        }
      }
      startWorker() {
        let FF;
        const LF = URL.createObjectURL(new Blob(['\nlet timer = 0\nlet intended = 0\nlet echoed = []\nconst schedule = () => {\n\tintended += -Math.log(1 - Math.random()) * 50\n\ttimer = setTimeout(() => {\n\t\tconst now = performance.now()\n\t\tif (now - intended <= 20) {\n\t\t\tpostMessage([now, echoed])\n\t\t\techoed = []\n\t\t} else {\n\t\t\tintended = now\n\t\t}\n\t\tschedule()\n\t}, Math.max(0, intended - performance.now()))\n}\nonmessage = (event) => {\n\tif (typeof event.data === "boolean") {\n\t\tclearTimeout(timer)\n\t\techoed = []\n\t\tif (event.data) {\n\t\t\tintended = performance.now()\n\t\t\tschedule()\n\t\t}\n\t\treturn\n\t}\n\techoed.push(event.data, performance.now() - event.data)\n}\npostMessage(performance.timeOrigin)\n'], {
          type: "text/javascript"
        }));
        try {
          FF = new Worker(LF)
        } catch (VF) {
          return URL.revokeObjectURL(LF), void console.warn("Main-thread busy probe: worker didn't start, so main_busy_share stays null", VF)
        }
        const yF = () => {
            FF.postMessage(!document.hidden)
          },
          EF = () => {
            document.removeEventListener("visibilitychange", yF), FF.terminate(), URL.revokeObjectURL(LF), this.stopWorker === EF && (this.stopWorker = null)
          };
        this.stopWorker = EF, FF.onerror = FF => {
          console.warn("Main-thread busy probe: worker failed, so main_busy_share stays null", FF.message), EF()
        }, FF.onmessage = yF => {
          if ("number" === typeof yF.data) return URL.revokeObjectURL(LF), void(this.workerClockOffsetMs = yF.data - performance.timeOrigin);
          const [EF, VF] = yF.data;
          FF.postMessage(EF);
          for (let FF = 0; FF < VF.length; FF += 2) {
            const LF = VF[FF + 1];
            this.onProbe(VF[FF] + this.workerClockOffsetMs, LF - this.baselineRoundTripMs(LF))
          }
        }, document.addEventListener("visibilitychange", yF), yF()
      }
      baselineRoundTripMs(FF) {
        const LF = performance.now();
        if (LF >= this.bucketEndsAtMs) {
          const FF = 6,
            yF = Math.min(FF, Math.floor((LF - this.bucketEndsAtMs) / bA) + 1);
          for (let LF = 0; LF < yF; LF++) this.recentFastestMs.push(1 / 0);
          this.recentFastestMs.splice(0, this.recentFastestMs.length - FF), this.bucketEndsAtMs = LF + bA
        }
        const yF = this.recentFastestMs.length - 1;
        return this.recentFastestMs[yF] = Math.min(this.recentFastestMs[yF], FF), Math.min(...this.recentFastestMs)
      }
    }
    const QA = 4096;
    class MA {
      constructor() {
        this.spanEndMs = new Float64Array(QA), this.spanCounted = new Uint8Array(QA), this.spanHead = 0, this.spanCount = 0, this.pending = [], this.spare = [], this.probes = [], this.delaySumMs = 0
      }
      onFrameStart(FF, LF) {
        this.spanCount === QA && (this.spanHead = this.spanHead + 1 & 4095, this.spanCount--);
        const yF = this.spanHead + this.spanCount & 4095;
        for (this.spanEndMs[yF] = FF, this.spanCounted[yF] = LF ? 1 : 0, this.spanCount++; this.spanEndMs[this.spanHead] < FF - 5e3;) this.spanHead = this.spanHead + 1 & 4095, this.spanCount--;
        if (0 === this.pending.length) return;
        const EF = this.pending;
        this.pending = this.spare, this.spare = EF;
        for (let VF = 0; VF < EF.length; VF += 2) this.onProbe(EF[VF], EF[VF + 1]);
        EF.length = 0
      }
      onProbe(FF, LF) {
        const yF = this.spanCount;
        if (0 === yF || FF > this.spanEnd(yF - 1)) return this.pending.push(FF, LF), void(this.pending.length > 400 && this.pending.splice(0, 2));
        let EF = yF - 1;
        for (; EF > 0 && this.spanEnd(EF - 1) >= FF;) EF--;
        0 !== EF && 0 !== this.spanCounted[this.spanHead + EF & 4095] && (this.probes.push([this.spanEnd(EF) - this.spanEnd(EF - 1), LF > 1]), this.delaySumMs += LF)
      }
      spanEnd(FF) {
        return this.spanEndMs[this.spanHead + FF & 4095]
      }
      snapshotAndReset(FF, LF) {
        const {
          probes: yF
        } = this, EF = FF && yF.length >= 50, VF = {
          busyShare: EF ? wA(yF) : null,
          meanDelayMs: EF ? this.delaySumMs / yF.length : null,
          slowFrames: EF ? aA(yF, LF) : null
        };
        return yF.length = 0, this.delaySumMs = 0, VF
      }
    }

    function wA(FF) {
      return FF.filter((FF => {
        let [, LF] = FF;
        return LF
      })).length / FF.length
    }

    function aA(FF, LF) {
      const yF = FF.filter((FF => {
          let [yF] = FF;
          return yF >= 1.5 * LF
        })),
        EF = yF.length >= 20 ? yF : FF;
      let VF = 0;
      for (const [ZF] of EF) VF += 1 / ZF;
      const UF = EF.length / VF;
      return {
        busyMs: wA(EF) * UF,
        frameMs: UF
      }
    }
    var RA = yF(1153);
    const qA = {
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
    class gA {
      constructor(FF) {
        this.minFrameIntervals = FF, this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, this.longAnimationFrameTracker = new eA, this.busyShare = new MA, this.busyProbe = new vA(((FF, LF) => {
          this.busyShare.onProbe(FF, LF)
        })), this.intervalsToSkip = 0, this.gpuSource = null, this.stopFollowingVisits = null
      }
      start(FF, LF) {
        this.gpuSource = FF, this.longAnimationFrameTracker.start(LF), this.busyProbe.followVisit((0, RA.peekVisitSessionId)()), this.stopFollowingVisits = (0, RA.onVisitStarted)((FF => {
          this.busyProbe.followVisit(FF)
        }))
      }
      stop() {
        var FF;
        null === (FF = this.stopFollowingVisits) || void 0 === FF || FF.call(this), this.busyProbe.followVisit(null)
      }
      rM(FF) {
        this.tickMsSum += FF
      }
      onGpuSampleStarted() {
        this.intervalsToSkip = 2
      }
      onFrameStart(FF, LF, yF) {
        const EF = null !== LF && 0 === this.intervalsToSkip;
        this.intervalsToSkip = Math.max(0, this.intervalsToSkip - 1), this.busyShare.onFrameStart(FF, EF), EF && (this.frameTimeSumMs += LF, this.frameTimeCount++, LF > 50 && (this.framesOver50ms++, LF > 100 && this.framesOver100ms++)), yF && this.foregroundFrames++
      }
      reset() {
        var FF;
        null === (FF = this.gpuSource) || void 0 === FF || FF.reset()
      }
      snapshotAndReset(FF, LF) {
        var yF, EF, VF;
        const UF = this.frameTimeCount >= this.minFrameIntervals,
          ZF = UF ? this.frameTimeSumMs / this.frameTimeCount : null,
          pF = FF => UF && this.frameTimeSumMs >= 5e3 ? 6e4 * FF / this.frameTimeSumMs : null,
          uF = this.longAnimationFrameTracker.snapshotAndReset(),
          HF = this.busyShare.snapshotAndReset(this.busyProbe.running, uA(FF)),
          NF = null === (yF = this.gpuSource) || void 0 === yF ? void 0 : yF.snapshotAndReset(),
          rF = {
            frameMs: ZF,
            tickMs: UF ? this.tickMsSum / this.foregroundFrames : null,
            frameLimiter: this.busyProbe.probed ? AA({
              frameMs: ZF,
              refreshHz: FF,
              windowRefreshHz: LF,
              slowFrames: HF.slowFrames
            }) : null,
            mainBusyShare: HF.busyShare,
            mainProbeDelayMs: HF.meanDelayMs,
            longAnimationFramesPerMin: uF.perMin,
            longAnimationFrameTimeShare: uF.timeShare,
            longAnimationFrameScriptShare: uF.scriptShare,
            framesOver50msPerMin: pF(this.framesOver50ms),
            framesOver100msPerMin: pF(this.framesOver100ms),
            gpuPassMs: null !== (EF = null === NF || void 0 === NF ? void 0 : NF.passMs) && void 0 !== EF ? EF : null,
            gpuSubmitToDoneMs: null !== (VF = null === NF || void 0 === NF ? void 0 : NF.submitToDoneMs) && void 0 !== VF ? VF : null
          };
        return this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, rF
      }
    }
    class fA {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tA;
        this.onChange = FF, this.dropped = !1, this.streak = 0, this.streakStartMs = 0, this.firstFrameMs = -1, this.framesMs = 0
      }
      onInterval(FF, LF) {
        -1 === this.firstFrameMs && (this.firstFrameMs = FF - LF), this.framesMs += LF
      }
      discardWindow() {
        this.firstFrameMs = -1, this.framesMs = 0
      }
      onWindow(FF, LF, yF, EF) {
        const {
          firstFrameMs: VF,
          framesMs: UF
        } = this, ZF = null === yF ? null : yF + .5 * (null !== EF && void 0 !== EF ? EF : 0);
        this.discardWindow(), null === FF || UF < 5e3 || !this.countsTowardChange(FF, LF, ZF) ? this.streak = 0 : (0 === this.streak++ && (this.streakStartMs = VF), this.streak < 2 || (this.dropped = !this.dropped, this.streak = 0, this.onChange({
          change: this.dropped ? "refresh_drop_30" : "refresh_recovered",
          atMs: this.streakStartMs
        })))
      }
      countsTowardChange(FF, LF, yF) {
        return this.dropped ? FF >= 48 : 30 === FF && null !== LF && LF >= 48 && null !== yF && yF < 12.5
      }
    }

    function tA(FF) {
      uF.j.Hr("refreshRateChange", FF)
    }
    class XA {
      constructor() {
        this.paused = null, this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0, this.renderTickStartMs = -1, this.dropNextInterval = !1, this.prevRenderTickBeginMs = -1, this.prevAnimationFrameMs = -1, this.prevAnimationFrameIntervalMs = -1, this.adjacentPairMaxMs = new Float64Array(8192), this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0, this.refreshRateVoteCounts = new Map, this.latchedRefreshHz = null, this.limiterTelemetry = new gA(30), this.refreshDrops = new fA
      }
      get started() {
        return null !== this.paused
      }
      start(FF, LF, yF) {
        this.paused = FF, this.limiterTelemetry.start(LF, yF)
      }
      onAnimationFrame(FF) {
        if (this.isSampling()) {
          if (-1 !== this.prevAnimationFrameMs) {
            const LF = FF - this.prevAnimationFrameMs;
            if (LF < 1.5 || LF > 400) return void this.resetAnimationFrameChain(); - 1 !== this.prevAnimationFrameIntervalMs && this.adjacentPairs < 8192 && (this.adjacentPairMaxMs[this.adjacentPairs++] = Math.max(LF, this.prevAnimationFrameIntervalMs)), this.refreshDrops.onInterval(FF, LF), this.prevAnimationFrameIntervalMs = LF
          }
          this.prevAnimationFrameMs = FF
        } else this.discardRefreshWindow()
      }
      onFrameStart(FF) {
        if (!this.isSampling()) return this.limiterTelemetry.onFrameStart(FF, null, !1), void this.resetRenderTickChain();
        const LF = FF - this.prevRenderTickBeginMs;
        if (this.limiterTelemetry.onFrameStart(FF, -1 !== this.prevRenderTickBeginMs && LF <= 400 ? LF : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
          const LF = FF - this.prevRenderTickBeginMs;
          LF >= 1.5 && LF <= 400 && (this.frameIntervalSumMs += LF, this.frameIntervalSumSqMs += LF * LF, this.frameIntervalCount++)
        }
        this.dropNextInterval = !1, this.prevRenderTickBeginMs = FF, this.renderTickStartMs = FF
      }
      onFrameEnd(FF) {
        this.onFrameCpu(FF - this.renderTickStartMs)
      }
      onFrameCpu(FF) {
        document.hidden || this.renderTickStartMs < 0 ? this.renderTickStartMs = -1 : (this.renderTickStartMs = -1, FF >= 0 && FF < 100 ? (this.cpuFrameMsSum += FF, this.cpuFrameMsCount++) : FF >= 100 && (this.dropNextInterval = !0))
      }
      onGpuSampleStarted() {
        this.limiterTelemetry.onGpuSampleStarted()
      }
      rM(FF) {
        this.isSampling() && this.limiterTelemetry.rM(FF)
      }
      onVisibilityChange() {
        this.resetRenderTickChain(), this.discardRefreshWindow()
      }
      snapshotAndReset() {
        var FF;
        const LF = this.cpuFrameMsCount > 0 ? this.cpuFrameMsSum / this.cpuFrameMsCount : null;
        this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0;
        let yF = null;
        this.isSampling() || this.discardRefreshWindow(), this.adjacentPairs >= 30 && (yF = function(FF) {
          const LF = Math.max(3, Math.floor(.1 * (FF.length - 1))),
            yF = kA(1e3 / FF[LF]),
            EF = function(FF) {
              const LF = 3,
                yF = 1.1 * FF[LF];
              let EF = LF + 1;
              for (; EF < FF.length && FF[EF] <= yF;) EF++;
              return FF[LF + Math.floor((EF - 1 - LF) / 2)]
            }(FF),
            VF = kA(1e3 / EF);
          if (VF <= yF) return yF;
          const UF = FF.every((FF => Number.isInteger(FF)));
          return function(FF, LF) {
            const yF = Math.max(.1 * LF, 1);
            let EF = 0;
            for (const VF of FF) {
              const FF = Math.max(1, Math.round(VF / LF));
              Math.abs(VF - FF * LF) <= yF && EF++
            }
            return EF / FF.length
          }(FF, UF ? 1e3 / VF : EF) >= .9 ? VF : yF
        }(this.adjacentPairMaxMs.subarray(0, this.adjacentPairs).sort()));
        let EF = null,
          VF = null;
        if (this.frameIntervalCount >= 30 && (EF = this.frameIntervalSumMs / this.frameIntervalCount, EF > 0)) {
          const FF = EF * EF,
            LF = Math.max(0, this.frameIntervalSumSqMs / this.frameIntervalCount - FF);
          VF = Math.sqrt(LF) / EF
        }
        var UF;
        null !== yF && this.refreshRateVoteCounts.set(yF, (null !== (UF = this.refreshRateVoteCounts.get(yF)) && void 0 !== UF ? UF : 0) + 1);
        this.latchedRefreshHz = this.computeHighestConfirmedRefreshHz();
        const ZF = null === yF ? null : this.latchedRefreshHz;
        let pF = null;
        if (null !== ZF && null !== EF && null !== LF) {
          1e3 / EF < .85 * ZF && (pF = Math.min(1, Math.max(0, LF / EF)))
        }
        this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0;
        const uF = this.limiterTelemetry.snapshotAndReset(null !== (FF = this.latchedRefreshHz) && void 0 !== FF ? FF : this.provisionalRefreshHz(), yF);
        return this.refreshDrops.onWindow(yF, this.latchedRefreshHz, LF, uF.tickMs), {
          cpuFrameMs: LF,
          refreshHz: ZF,
          cpuBottleneck: pF,
          frameIntervalCv: VF,
          ...uF
        }
      }
      provisionalRefreshHz() {
        let FF = null,
          LF = 2;
        for (const [yF, EF] of this.refreshRateVoteCounts) EF > LF && (FF = yF, LF = EF);
        return FF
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
        let FF = 0;
        for (const yF of this.refreshRateVoteCounts.values()) FF += yF;
        if (FF < 20) return this.latchedRefreshHz;
        let LF = this.latchedRefreshHz;
        for (const [yF, EF] of this.refreshRateVoteCounts) {
          EF >= 5 && EF >= .05 * FF && (null === LF || yF > LF) && (LF = yF)
        }
        return LF
      }
    }

    function kA(FF) {
      let LF = UA.e[0],
        yF = Math.abs(FF - LF);
      for (const EF of UA.e) {
        const VF = Math.abs(FF - EF);
        VF < yF && (LF = EF, yF = VF)
      }
      return LF
    }
    var PA = yF(5771),
      nA = yF(5792),
      IA = yF(1768);
    class DA {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, ru.l)(PZ.K, (FF => {
          this.onReply((0, Nu.g)(PZ.K, FF), performance.now())
        }))
      }
      onFrame(FF, LF) {
        null === this.id ? this.id = FF : FF !== this.id && (this.id = FF, this.sentMs = document.hidden ? null : LF)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(FF, LF) {
        FF === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(LF - this.sentMs), (0, IA.i)(this.roundTripMs, LF), this.sentMs = null)
      }
      take() {
        const FF = this.roundTripMs;
        return this.roundTripMs = null, FF
      }
      stop() {
        this.stopReplies()
      }
    }
    class WA {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(FF, LF, yF, EF) {
        const VF = FF - this.sampled >>> 0,
          UF = LF - this.timed >>> 0,
          ZF = yF - this.frameUs >>> 0,
          pF = this.primed;
        return this.sampled = FF, this.timed = LF, this.frameUs = yF, this.primed = !0, !(!pF || VF > 64 || UF > 64) && (EF && ZF <= 1e6 * UF && (this.windowTimed += UF, this.windowUs += ZF), EF && VF > 0)
      }
      reset() {}
      snapshotAndReset() {
        const FF = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: FF,
          submitToDoneMs: null
        }
      }
    }
    const KA = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class cA {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(FF, LF) {
        const yF = Math.min(4096, this.count + LF);
        this.samples.fill(FF, this.count, yF), this.count = yF
      }
      clear() {
        this.count = 0
      }
      take() {
        const FF = this.count;
        if (this.count = 0, FF < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const LF = this.samples.subarray(0, FF).sort(),
          yF = yF => LF[Math.min(FF - 1, Math.floor(yF * FF))];
        return {
          lagP50Ms: yF(.5),
          lagP90Ms: yF(.9)
        }
      }
    }
    class mA {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(FF) {
        "held" === FF ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const FF = this.held + this.drawn,
          LF = FF >= 60 ? this.held / FF : null;
        return this.clear(), LF
      }
    }
    class hA {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new cA, this.frames = new mA
      }
      onFrame(FF, LF, yF) {
        const EF = FF.headerWord(EZ.M.Pacing),
          VF = FF.headerWord(EZ.M.PacingLagUs),
          UF = (EF >>> EZ.cb.LagsShift) - (this.word >>> EZ.cb.LagsShift) & EZ.cb.CountMask,
          ZF = UF > 0 ? (VF - this.lagUs >>> 0) / UF / 1e3 : 0,
          pF = this.primed && UF <= 64 && ZF <= 6e4;
        this.word = EF, this.lagUs = VF, this.primed = !0, LF && this.atDefault() && (pF && UF > 0 && this.lags.add(ZF, UF), "paced" === yF ? this.frames.add("held") : "drawn" === yF && this.frames.add("drawn"))
      }
      onPeekHeld(FF) {
        FF && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & EZ.cb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(FF) {
        return FF ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), KA)
      }
    }
    var zA = yF(54232);
    const BA = {
      busyness: null,
      tasksPerMin: null,
      keptPerMin: null,
      replacedPerMin: null
    };
    class oA {
      constructor(FF) {
        this.source = FF, this.now = {
          results: 0,
          workerMs: 0,
          Ar: 0,
          replaced: 0
        }, this.before = {
          results: 0,
          workerMs: 0,
          Ar: 0,
          replaced: 0
        }, this.beforeMs = -1, this.generated = !1
      }
      snapshot(FF, LF) {
        if (!this.source(this.now)) return this.beforeMs = -1, BA;
        const {
          now: yF,
          before: EF
        } = this, VF = FF - this.beforeMs, UF = this.beforeMs < 0;
        if (this.before = yF, this.now = EF, this.beforeMs = FF, this.generated ||= yF.results > 0, UF || VF <= 0 || !LF || !this.generated) return BA;
        const ZF = FF => 6e4 * FF / VF,
          pF = (0, zA.c)(yF.Ar, EF.Ar),
          uF = (0, zA.c)(yF.replaced, EF.replaced),
          HF = pF + uF > 0;
        return {
          busyness: Math.min(1, (0, zA.c)(yF.workerMs, EF.workerMs) / VF),
          tasksPerMin: ZF((0, zA.c)(yF.results, EF.results)),
          keptPerMin: HF ? ZF(pF) : null,
          replacedPerMin: HF ? ZF(uF) : null
        }
      }
    }
    var sA = yF(44238);
    class SA {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => -1;
        this.tracker = FF, this.stalled = LF, this.lastBlockingLinkRead = yF, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new sA.e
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
      drawn(FF) {
        this.endGap(FF, !0)
      }
      unloading() {
        this.endGap(performance.now(), !1), this.reset()
      }
      paused(FF) {
        this.lastDrawnMs >= 0 && this.endGap(FF, !0, !1), this.reset()
      }
      endGap(FF, LF) {
        if ((!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && !this.tracker.isSampling()) return void this.reset();
        const yF = this.tracker.limiterTelemetry.longAnimationFrameTracker,
          EF = this.lastDrawnMs < 0 ? 0 : FF - this.lastDrawnMs;
        this.lastDrawnMs = FF, LF && this.firstDrawnMs < 0 && (this.firstDrawnMs = FF);
        const VF = !this.stallPending && EF > 5e3,
          UF = this.firstDrawnMs >= 0 && FF - this.firstDrawnMs <= 3e4,
          ZF = VF ? this.gap.words(LF, FF, this.lastBlockingLinkRead(FF), UF) : "",
          pF = VF ? this.gap.seenTimers(FF) : null;
        this.gap.restart(FF), this.stallPending || (null !== pF ? (this.stallPending = !0, setTimeout((() => {
          this.stallPending = !1, this.stalled(EF, yF.blockingSinceMark(), ZF, pF)
        }), 0)) : yF.markFrame(FF))
      }
      stop() {
        this.gap.stop()
      }
    }
    var lA = yF(54240);
    class OA {
      constructor() {
        this.steps = [], this.cancel = null, this.waitingSinceMs = 0, this.onIdle = FF => {
          this.cancel = null;
          const LF = !0 === FF.didTimeout || performance.now() - this.waitingSinceMs >= 500;
          let yF = !1;
          for (; this.steps.length > 0 && (FF.timeRemaining() >= 4 || !yF && LF) && (this.runStep(), yF = !0, (0, FV.e)()););
          yF && (this.waitingSinceMs = performance.now()), this.schedule()
        }
      }
      start(FF) {
        this.drain(), this.steps = FF, this.waitingSinceMs = performance.now(), this.schedule()
      }
      drain() {
        this.unschedule();
        try {
          for (; this.steps.length > 0;) this.runStep()
        } catch (FF) {
          queueMicrotask((() => {
            throw FF
          }))
        }
      }
      runStep() {
        const FF = this.steps,
          LF = FF.shift();
        if (void 0 !== LF) try {
          LF() || this.steps !== FF || FF.unshift(LF)
        } catch (yF) {
          throw this.steps = [], yF
        }
      }
      schedule() {
        if (this.steps.length > 0 && null === this.cancel) {
          let FF = !1;
          const LF = Math.max(1, 500 - (performance.now() - this.waitingSinceMs)),
            yF = (0, FV.i)((LF => {
              FF = !0, this.onIdle(LF)
            }), {
              timeoutMs: LF
            });
          FF || (this.cancel = yF)
        }
      }
      unschedule() {
        var FF;
        null === (FF = this.cancel) || void 0 === FF || FF.call(this), this.cancel = null
      }
    }
    var jA = yF(2172),
      YA = yF(965),
      xA = yF(7747),
      TA = yF(44419);
    const iA = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class dA {
      constructor(FF) {
        this.deps = FF, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = FF.startedHiddenAtMs, this.hiddenFromStart = FF.startedHiddenAtMs >= 0
      }
      visibilityChanged(FF, LF) {
        if (FF) return this.end(LF, !0), this.hiddenAtMs = LF, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const yF = LF - this.hiddenAtMs,
          EF = this.hiddenFromStart,
          VF = EF ? TA.d : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(LF);
        const UF = this.deps.menuOpen(),
          ZF = UF && !this.menuSeen;
        this.menuSeen ||= UF, !this.deps.sampled || yF < 1e3 || this.sent >= 5 || (this.show = {
          showMs: LF,
          hiddenMs: yF,
          showIndex: this.shows,
          hideCause: VF,
          startedHidden: EF,
          menuOpen: UF,
          firstMenuShow: ZF,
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
      animationFrame(FF) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const LF = this.show;
        if (null !== LF) {
          if (LF.firstRafMs < 0) LF.firstRafMs = FF;
          else {
            const yF = FF - LF.lastRafMs;
            LF.firstGapMs < 0 && (LF.firstGapMs = yF), LF.longestGapMs = Math.max(LF.longestGapMs, yF)
          }
          LF.lastRafMs = FF, FF - LF.showMs >= 2e3 && this.end(FF, !1)
        }
      }
      frameRan(FF, LF) {
        const yF = this.show;
        null !== yF && ("skipped" === LF ? yF.frameSkipped = !0 : (0, xA.d)(LF) && yF.coreRenderUs < 0 && (yF.coreRenderUs = FF.headerWord(EZ.M.RenderUs)))
      }
      stop() {
        var FF, LF;
        null === (FF = this.show) || void 0 === FF || null === (LF = FF.longFrames) || void 0 === LF || LF.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(FF, LF) {
        const yF = this.show;
        if (null === yF) return;
        this.show = null, this.sent++;
        const EF = {
          hidden_ms: Math.round(yF.hiddenMs),
          window_ms: Math.round(FF - yF.showMs),
          show_index: yF.showIndex
        };
        Number.isNaN(yF.hideCause.blurToHideMs) || (EF.blur_to_hide_ms = Math.round(yF.hideCause.blurToHideMs)), Number.isNaN(yF.hideCause.lockLossToHideMs) || (EF.lock_loss_to_hide_ms = Math.round(yF.hideCause.lockLossToHideMs)), yF.firstRafMs >= 0 && (EF.show_to_first_raf_ms = Math.round(Math.max(0, yF.firstRafMs - yF.showMs))), yF.firstGapMs >= 0 && (EF.first_gap_ms = Math.round(yF.firstGapMs), EF.longest_gap_2s_ms = Math.round(yF.longestGapMs)), null !== yF.longFrames && (EF.loaf_blocking_2s_ms = Math.round(yF.longFrames.blockingBetween(yF.showMs, Math.min(FF, yF.showMs + 2e3))), yF.longFrames.stop()), yF.coreRenderUs >= 0 && (EF.core_render_us = yF.coreRenderUs), this.deps.send({
          values: EF,
          context: {
            client: "wasm",
            renderer: iA[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== yF.lossesAtShow),
            frame_skipped: String(yF.frameSkipped),
            menu_open_at_show: String(yF.menuOpen),
            first_menu_show_this_page: String(yF.firstMenuShow),
            in_game: String(yF.inGame),
            rehid: String(LF),
            started_hidden: String(yF.startedHidden),
            hide_reason: yF.hideCause.reason
          }
        })
      }
    }

    function FC() {
      var FF, LF;
      if ("undefined" === typeof PerformanceObserver || null === (FF = null === (LF = PerformanceObserver.supportedEntryTypes) || void 0 === LF ? void 0 : LF.includes("long-animation-frame")) || void 0 === FF || !FF) return null;
      const yF = [],
        EF = FF => {
          yF.push(...FF)
        },
        VF = new PerformanceObserver((FF => {
          EF(FF.getEntries())
        }));
      return VF.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(FF, LF) {
          EF(VF.takeRecords());
          let UF = 0;
          for (const EF of yF) EF.startTime + EF.duration > FF && EF.startTime < LF && (UF += EF.blockingDuration);
          return UF
        },
        stop() {
          VF.disconnect()
        }
      }
    }
    var LC = yF(39202),
      yC = yF(44230);
    var EC = yF(6030),
      VC = yF(3860),
      UC = yF(771),
      ZC = yF(861),
      pC = yF(905),
      uC = yF(909),
      HC = yF(6814),
      NC = yF(6783),
      rC = yF(736),
      AC = yF(5861),
      CC = yF(7270),
      JC = yF(42202),
      GC = yF(5788),
      eC = yF(42013),
      bC = yF(41960),
      vC = yF(39197);
    const QC = {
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
    class MC {
      constructor(FF) {
        this.update = FF, this.data = {}, this.fields = (wC ??= (0, VC.f)(), wC), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, HC.c)({
          refreshHz: FF.frame.refreshHz,
          msaa: FF.shell.msaa(),
          autoMsaaOff: (0, vC.d)()
        })
      }
      step(FF) {
        const LF = Math.min(this.fields.length, this.next + FF);
        for (; this.next < LF; this.next++) {
          const FF = this.fields[this.next].name;
          this.data[FF] = aC(FF, this.update, this.deviceLabels)
        }
        return this.next === this.fields.length
      }
    }
    let wC = null;

    function aC(FF, LF, yF) {
      var EF, VF, UF, ZF, pF;
      const {
        shell: uF,
        frame: HF,
        pacing: NF,
        fps: rF,
        initialFps: AF,
        lightFailures: CF,
        colyseusPing: JF,
        page: GF,
        spotDrawn: eF,
        worn: bF,
        worldgen: vF
      } = LF, {
        canvas: QF
      } = uF;
      let MF;
      if ((0, UC.Zb)(FF)) MF = (0, PA.b)(FF);
      else if ((0, PA.j)(FF)) MF = GF[FF];
      else if ((0, HC.g)(FF)) MF = yF[FF];
      else switch (FF) {
        case "fps":
          MF = rF;
          break;
        case "Pu":
          MF = AF;
          break;
        case "Ku":
          MF = (0, sr.z)((0, yC.e)().n);
          break;
        case "cu":
          MF = Math.max(QF.width, QF.height);
          break;
        case "mu":
          MF = Math.min(QF.width, QF.height);
          break;
        case "hu":
          MF = navigator.hardwareConcurrency || null;
          break;
        case "zu":
          MF = (0, bu.getWebGpuSupported)();
          break;
        case "Bu":
          MF = null === uF.fallbackReason ? null : QC[uF.fallbackReason];
          break;
        case "ou":
          MF = HF.cpuFrameMs;
          break;
        case "su":
          MF = HF.refreshHz;
          break;
        case "Su":
          MF = HF.cpuBottleneck;
          break;
        case "lu":
          MF = HF.frameIntervalCv;
          break;
        case "Ou":
          MF = HF.frameMs;
          break;
        case "ju":
          MF = HF.tickMs;
          break;
        case "FH":
          MF = HF.mainBusyShare;
          break;
        case "yH":
          MF = HF.mainProbeDelayMs;
          break;
        case "Yu":
          MF = HF.longAnimationFramesPerMin;
          break;
        case "xu":
          MF = HF.longAnimationFrameTimeShare;
          break;
        case "Tu":
          MF = HF.longAnimationFrameScriptShare;
          break;
        case "iu":
          MF = HF.framesOver50msPerMin;
          break;
        case "du":
          MF = HF.framesOver100msPerMin;
          break;
        case "EH":
          MF = HF.gpuPassMs;
          break;
        case "VH":
          MF = HF.gpuSubmitToDoneMs;
          break;
        case "UH":
          MF = NF.lagP50Ms;
          break;
        case "ZH":
          MF = NF.lagP90Ms;
          break;
        case "pH":
          MF = NF.heldShare;
          break;
        case "QH":
          MF = (0, UA.m)(CF);
          break;
        case "Wu":
          MF = JF;
          break;
        case "uH":
        case "HH":
        case "NH":
        case "rH":
        case "AH":
        case "CH":
        case "JH":
        case "GH":
        case "eH":
        case "bH":
        case "vH":
        case "gH":
        case "fH":
          MF = null;
          break;
        case "wH":
          MF = vF.busyness;
          break;
        case "aH":
          MF = vF.tasksPerMin;
          break;
        case "RH":
          MF = vF.keptPerMin;
          break;
        case "qH":
          MF = vF.replacedPerMin;
          break;
        case "tH":
          MF = bF.wearers;
          break;
        case "OH":
          MF = (0, bu.getPlatformType)();
          break;
        case "jH":
          MF = (0, bu.getGpuVendor)();
          break;
        case "YH":
          MF = eC.b[uF.backend];
          break;
        case "xH":
          MF = (0, rC.c)();
          break;
        case "TH":
          MF = (0, bu.getOperatingSystem)();
          break;
        case "iH":
          MF = (0, bu.getTrafficSource)();
          break;
        case "dH":
          MF = null !== (EF = zE.b.get("gameEntrySource")) && void 0 !== EF ? EF : ZC.m;
          break;
        case "FN":
          MF = null !== (VF = HF.frameLimiter) && void 0 !== VF ? VF : ZC.m;
          break;
        case "LN":
          MF = (0, pC.h)();
          break;
        case "yN":
          MF = null !== (UF = (0, uC.i)()) && void 0 !== UF ? UF : ZC.m;
          break;
        case "EN":
          MF = (0, pC.c)(QF.width, QF.height);
          break;
        case "VN":
          MF = (0, VC.i)(-(new Date).getTimezoneOffset());
          break;
        case "CN":
          MF = null !== (ZF = uF.fallbackReason) && void 0 !== ZF ? ZF : ZC.m;
          break;
        case "eN":
          MF = "ready";
          break;
        case "bN":
          MF = (0, bu.getSoftwareRenderer)();
          break;
        case "ZN":
          MF = (0, AC.e)();
          break;
        case "pN":
          MF = (0, CC.d)().replayState;
          break;
        case "uN":
          MF = (0, CC.d)().replaySelection;
          break;
        case "HN":
          MF = null !== uF.shaderPackReach() ? "true" : "false";
          break;
        case "NN":
          MF = JC.shaderPackPage.presetLabel(null !== uF.shaderPackReach());
          break;
        case "rN": {
          const FF = uF.shaderPackImpl();
          MF = null === FF ? "none" : (0, bC.e)(FF, eF);
          break
        }
        case "vN":
          MF = null !== (pF = uF.shaderPackReach()) && void 0 !== pF && pF.sceneDepth ? "true" : "false";
          break;
        case "QN": {
          const FF = uF.shaderPackReach();
          MF = null !== FF && void 0 !== FF && FF.sunShadow ? "all" : null !== FF && void 0 !== FF && FF.airShadow ? "air" : "none";
          break
        }
        case "MN":
          MF = (0, GC.e)();
          break;
        case "wN":
          MF = YA.B;
          break;
        case "XN":
          MF = (0, PA.m)();
          break;
        case "kN":
          MF = NC.d;
          break;
        case "PN":
          MF = bF.shownBand;
          break;
        case "nN":
          MF = bF.nearBand;
          break;
        case "UN": {
          const FF = uF.jT();
          MF = null === FF ? ZC.m : String(FF);
          break
        }
        case "JN":
        case "GN":
          MF = ZC.m;
          break;
        default:
          throw new Error(`Unhandled field name: ${FF}`)
      }
      if (void 0 === MF) throw new Error(`Metric ${FF} has no value`);
      return MF
    }

    function RC(FF) {
      return new qC(FF)
    }
    class qC {
      constructor(FF) {
        var LF, EF, VF;
        this.shell = FF, this.tracker = new XA, this.gpu = new WA, this.pacing = new hA, this.worldgen = void 0, this.flushTimer = void 0, this.sending = new OA, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new DA, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new SA(this.tracker, ((FF, LF, yF, EF) => {
          this.shell.mainStalled(FF, LF, yF, EF)
        }), (FF => this.shell.F_(FF))), this.showFrames = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0), this.stopFirstFlushPoll())
        }, this.onVisibility = FF => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, FF.timeStamp), document.hidden && (this.ranSinceFlush = !1, this.sending.drain(), this.shell.sendWrittenCmds())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, this.onPageHide = () => {
          this.sending.drain()
        }, this.showFrames = function(FF) {
          const LF = CA.thisPageLoadSampled;
          let yF = 0;
          LF && "webgpu" !== FF.backend && FF.canvas.addEventListener("webglcontextlost", (() => {
            yF++
          }));
          const EF = new TA.b,
            VF = new dA({
              sampled: LF,
              backend: FF.backend,
              menuOpen: jA.p,
              inGame: () => FF.inGame(),
              renderLosses: () => yF + YA.D.inPage(),
              startedHiddenAtMs: document.hidden ? performance.now() : -1,
              longFrames: FC,
              hideCauses: EF,
              send: FF => {
                let {
                  values: LF,
                  context: yF
                } = FF;
                (0, CA.logClientMeasurement)("tab_show_frames", LF, yF)
              }
            });
          return LF && EF.listen(), VF
        }(FF), this.worldgen = new oA(FF.readWorldgenCounts), (0, LC.d)(FF.backend, FF.canvas, FF.adapterVendor), this.tracker.start((() => !FF.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), LF = "wasm", EF = () => {
          const {
            n: LF,
            sampleCount: yF
          } = (0, yC.e)();
          return `${FF.backend}, quality steps aim at up to ${EC.d.target.maxFps} fps, pixel n ${LF}, msaa ${yF}`
        }, VF = LF => {
          LF.setLoadCounts(FF.readLoadCounts), this.frameDebug = LF
        }, (0, eV.o)("frame") && yF.e(44).then((() => yF(65318))).then((FF => {
          let {
            startFrameDebug: yF
          } = FF;
          VF(yF(LF, EF()))
        }), (FF => {
          console.error("[debug:frame] the frame topic didn't load", FF)
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(FF) {
        var LF;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(FF), this.tracker.onAnimationFrame(FF), null === (LF = this.frameDebug) || void 0 === LF || LF.animationFrame()
      }
      sendsWent(FF, LF, yF) {
        this.ping.onFrame(FF.headerWord(EZ.M.PingSent), LF), this.sendsStartMs = LF, this.sendsEndMs = yF
      }
      frameRan(FF, LF, yF, EF) {
        var VF;
        this.ping.onFrame(FF.headerWord(EZ.M.PingSent), yF);
        const UF = this.tracker;
        this.pacing.onFrame(FF, UF.isSampling(), EF);
        const ZF = FF.headerWord(EZ.M.TickUs) / 1e3 + (0, CZ.O)();
        var pF;
        (UF.rM(ZF), this.showFrames.frameRan(FF, EF), null === (VF = this.frameDebug) || void 0 === VF || VF.wasmFrame(FF, LF, yF, EF, UF.isSampling(), ZF), null !== this.game) && (null === (pF = this.frameDebug) || void 0 === pF || pF.inGame());
        const uF = this.sendsStartMs >= LF ? this.sendsEndMs - this.sendsStartMs : 0,
          HF = Math.max(0, yF - LF - ZF - uF);
        if ("drawn" !== EF) return void("paced" === EF ? (this.pacedCpuMs += HF, this.mainStall.paced()) : "skipped" === EF && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(LF), UF.onFrameStart(LF);
        this.gpu.onFrame(FF.headerWord(EZ.M.GpuSampled), FF.headerWord(EZ.M.GpuTimed), FF.headerWord(EZ.M.GpuFrameUs), UF.isSampling()) && UF.onGpuSampleStarted(), UF.onFrameCpu(HF + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(LF)
      }
      framePaced() {
        var FF;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (FF = this.frameDebug) || void 0 === FF || FF.wasmPeekPaced(this.tracker.isSampling())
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
        const FF = this.shell.joinedGame();
        if (FF !== this.game) {
          const yF = null === this.game;
          var LF;
          if (this.game = FF, null !== FF) null === (LF = this.frameDebug) || void 0 === LF || LF.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, yF ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== FF
      }
      armFirstFlushPoll() {
        this.firstFlushPoll ??= setInterval(this.pollFirstFlush, 250)
      }
      stopFirstFlushPoll() {
        null !== this.firstFlushPoll && (clearInterval(this.firstFlushPoll), this.firstFlushPoll = null)
      }
      countFpsFrame(FF) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = FF
        }
        this.fpsFrames++;
        const LF = FF - this.fpsSpanStartMs;
        if (!(LF < nA.d)) {
          if (!document.hidden) {
            const yF = 1e3 * this.fpsFrames / LF;
            this.firstSpanFps ??= yF, this.initialFps = this.firstSpanFps, this.fpsOverTime = yF, (0, IA.h)(yF, FF)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = FF
        }
      }
      flush() {
        this.sending.drain();
        const FF = this.followGame(),
          {
            cpuFrameMs: LF,
            refreshHz: yF,
            cpuBottleneck: EF,
            frameIntervalCv: VF,
            ...UF
          } = this.tracker.snapshotAndReset(),
          ZF = this.shell.inGame(),
          pF = ZF && this.inGameAtLastFlush,
          uF = pF ? UF : function(FF) {
            let {
              frameLimiter: LF
            } = FF;
            return {
              ...qA,
              frameLimiter: null === LF ? null : "unknown"
            }
          }(UF),
          HF = this.pacing.snapshotAndReset(pF),
          NF = (0, lA.i)();
        this.inGameAtLastFlush = ZF;
        const rF = this.shell.canSend(),
          AF = this.worldgen.snapshot(performance.now(), this.ranSinceFlush && rF);
        this.ranSinceFlush = !document.hidden && rF, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const CF = this.shell.shaderPackSpotFrames(),
          JF = this.spotFramesAtLastFlush,
          GF = null !== CF && null !== JF && CF !== JF && CF > 0;
        if (this.spotFramesAtLastFlush = CF, !FF || !rF) return;
        const eF = performance.now(),
          bF = (0, PA.v)((0, PA.u)(eF), this.unsentPage),
          QF = new MC({
            shell: this.shell,
            frame: {
              cpuFrameMs: LF,
              refreshHz: yF,
              cpuBottleneck: EF,
              frameIntervalCv: VF,
              ...uF
            },
            pacing: HF,
            fps: this.fpsOverTime,
            initialFps: this.initialFps,
            lightFailures: this.pendingLightFailures,
            colyseusPing: this.ping.take(),
            page: bF,
            spotDrawn: GF,
            worn: NF,
            worldgen: AF
          }),
          MF = this.game;
        let wF = null,
          aF = !1;
        this.sending.start([() => QF.step(40), () => (wF = function(FF) {
          const LF = (0, qy.h)((0, EU.i)(FF)),
            yF = new Uint8Array(vF.Pd.BYTES + LF.length);
          return new DataView(yF.buffer).setUint16(0, EU.d.AnalyticsUpdate, !0), yF.set(LF, vF.Pd.BYTES), yF
        }(QF.data), !0), () => (aF = null !== wF && this.send(MF, bF, wF), !0), () => (aF && (0, PA.r)(QF.data, "wasm", eF), !0)]), document.hidden && this.sending.drain()
      }
      send(FF, LF, yF) {
        return this.shell.joinedGame() === FF && this.shell.canSend() ? function(FF, LF, yF) {
          return (0, LU.c)(), FF(vF.p.Send, LF, yF)
        }(this.shell.writeCmd, eF.Rd, yF) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, UA.i), !0) : (this.unsentPage = LF, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"), !1) : (this.unsentPage = LF, !1)
      }
    }
    var gC = yF(59),
      fC = yF(1842),
      tC = yF(1877),
      XC = yF(1175),
      kC = yF(784),
      PC = yF(42425),
      nC = yF(7639);
    const IC = new Set(["forward", "backward", "left", "right"].flatMap((FF => gC.k[FF]))),
      DC = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class WC {
      constructor(FF) {
        this.deps = FF, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(FF, LF, yF) {
        const EF = KC(FF, LF);
        !this.reported && null !== EF && this.deps.inTouchLayout() && (this.held.add(EF), this.keys.add(`${FF||"none"}/${LF}`), this.since ??= yF)
      }
      keyUp(FF, LF) {
        const yF = KC(FF, LF);
        null !== yF && this.held.delete(yF), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(FF) {
        if (this.reported || null === this.since) return;
        const LF = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === LF) return void this.releaseAll();
        if (FF - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, LF)), this.padInHold ||= this.deps.padActive(), FF - this.since < 1500) return;
        const yF = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, yF || this.stillHolds++, (yF || this.stillHolds >= 3) && (this.reported = !0, this.deps.br({
          moved: yF,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (yF ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function KC(FF, LF) {
      if ("" !== FF) return IC.has(FF) ? FF : null;
      const yF = LF.toLowerCase();
      return DC.has(yF) ? yF : null
    }

    function cC() {
      const FF = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((FF => FF ? [FF.id.slice(0, 60)] : []));
      return FF.length > 0 ? FF.join(" | ") : "none"
    }

    function mC(FF) {
      const LF = FF.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, CA.logClientLineFromEveryPage)(LF, {
        ...(0, XC.b)(),
        client: "wasm",
        keys: FF.keys.slice(0, 120),
        holds: String(FF.holds),
        max_speed: FF.maxSpeed.toFixed(2),
        active_device: zE.b.get("activeInputDevice"),
        pads: cC().slice(0, 160),
        pad_holds: String(FF.padHolds),
        focused: String(document.hasFocus()),
        site: kC.siteUsed,
        mobile: String((0, bu.isMobile)()),
        xH: (0, rC.c)(),
        android: String((0, tC.b)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, tC.h)(navigator.userAgent))
      })
    }

    function hC(FF) {
      const LF = new WC({
        speed: () => function(FF) {
          if (null === FF || void 0 === FF || !FF.isCoreRunning || !FF.localPlayerAlive()) return null;
          const LF = FF.api.apiView;
          return Math.hypot(vF.v.localVel(LF, 0, 0), vF.v.localVel(LF, 0, 2))
        }(FF()),
        inTouchLayout: () => zE.b.get("isTouchScreen") && "inGame" === zE.b.get("gameState") && !(0, jA.p)(),
        joystickPushed: PC.e,
        padActive: fC.m,
        br: mC
      });
      let yF = 0;
      const EF = () => {
          window.clearInterval(yF), yF = 0
        },
        VF = FF => {
          FF.repeat || (0, nC.c)(FF.target) || (LF.keyDown(FF.code, FF.key, performance.now()), LF.timing && 0 === yF && (yF = window.setInterval((() => {
            LF.sample(performance.now()), LF.done ? pF() : LF.timing || EF()
          }), 100)))
        },
        UF = FF => {
          LF.keyUp(FF.code, FF.key)
        },
        ZF = () => {
          LF.releaseAll()
        };
      window.addEventListener("keydown", VF, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", UF, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", ZF);
      const pF = () => {
        EF(), window.removeEventListener("keydown", VF, {
          capture: !0
        }), window.removeEventListener("keyup", UF, {
          capture: !0
        }), window.removeEventListener("blur", ZF)
      };
      return pF
    }
    var zC = yF(9728);
    const BC = (0, LE.i)("Noticeboard"),
      oC = (0, LE.i)("Standing Noticeboard|meta|rot4|lrud");

    function sC(FF) {
      return BC <= FF && FF <= oC
    }
    const SC = new Uint8Array(oC - BC + 1);
    for (let aJ = BC; aJ <= oC; aJ++) SC[aJ - BC] = (0, zC.l)(LE.f[aJ].meta.metaStr);
    const lC = 64,
      OC = lC * lC,
      [jC, YC, xC, TC] = [0, 1, 2, 3];

    function iC(FF) {
      var LF, yF;
      return "string" === typeof(null === FF || void 0 === FF || null === (LF = FF.persisted) || void 0 === LF || null === (yF = LF.shared) || void 0 === yF ? void 0 : yF.text)
    }

    function dC(FF, LF) {
      let [yF, , EF] = LF;
      const [VF, , UF] = zC.r[FF][YC];
      return yF * VF + EF * UF
    }

    function FJ(FF, LF, yF) {
      return yF[1] - LF[1] || dC(FF, LF) - dC(FF, yF)
    }

    function LJ(FF, LF, yF, EF, VF) {
      var UF;
      let ZF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : FF(LF[0], LF[1], LF[2]);
      if (!(SC[ZF - BC] & 1 << yF)) return null;
      const [pF, uF, HF] = zC.r[VF][yF], NF = [LF[0] + pF, LF[1] + uF, LF[2] + HF], rF = FF(NF[0], NF[1], NF[2]), AF = null === (UF = LE.f[rF]) || void 0 === UF ? void 0 : UF.meta;
      return (null === AF || void 0 === AF ? void 0 : AF.rootId) === EF && AF.rot === VF && SC[rF - BC] & 1 << (1 ^ yF) ? NF : null
    }

    function yJ(FF, LF, yF, EF) {
      const VF = FF(LF, yF, EF);
      if (!sC(VF)) return null;
      const {
        rootId: UF,
        rot: ZF
      } = LE.f[VF].meta, pF = (LF, yF) => {
        let EF = LF,
          VF = 1;
        for (let pF = LJ(FF, EF, yF, UF, ZF); pF && VF < lC; pF = LJ(FF, EF, yF, UF, ZF)) EF = pF, VF++;
        return {
          end: EF,
          cells: VF
        }
      }, uF = pF(pF([LF, yF, EF], jC).end, xC).end, HF = pF(uF, YC).cells, [NF, , rF] = zC.r[ZF][YC];
      let AF = 1;
      FF: for (; AF < lC; AF++)
        for (let LF = 0; LF < HF; LF++)
          if (!LJ(FF, [uF[0] + NF * LF, uF[1] - AF + 1, uF[2] + rF * LF], TC, UF, ZF)) break FF;
      return {
        anchor: uF,
        rootId: UF,
        rot: ZF,
        width: HF,
        height: AF
      }
    }

    function EJ(FF, LF) {
      for (const yF of function(FF) {
          let {
            anchor: LF,
            rot: yF,
            width: EF,
            height: VF
          } = FF;
          const [UF, , ZF] = zC.r[yF][YC], pF = [];
          for (let uF = 0; uF < VF; uF++)
            for (let FF = 0; FF < EF; FF++) pF.push([LF[0] + UF * FF, LF[1] - uF, LF[2] + ZF * FF]);
          return pF
        }(FF))
        if (iC(LF(yF[0], yF[1], yF[2]))) return yF;
      return null
    }

    function VJ(FF, LF, yF, EF, VF) {
      const UF = FF(yF, EF, VF);
      if (!sC(UF)) return null;
      const {
        rootId: ZF,
        rot: pF
      } = LE.f[UF].meta, uF = [
        [yF, EF, VF]
      ], HF = new Set([uF[0].join()]);
      let NF = uF[0],
        rF = null;
      for (let AF = 0; AF < uF.length; AF++) {
        const yF = uF[AF];
        if (FJ(pF, yF, NF) < 0 && (NF = yF), iC(LF(yF[0], yF[1], yF[2]))) {
          const LF = yJ(FF, yF[0], yF[1], yF[2]);
          (!rF || FJ(pF, LF.anchor, rF.anchor) < 0) && (rF = LF)
        }
        for (let LF = 0; LF < 4 && uF.length < OC; LF++) {
          const EF = LJ(FF, yF, LF, ZF, pF);
          EF && !HF.has(EF.join()) && (HF.add(EF.join()), uF.push(EF))
        }
      }
      return rF ??= yJ(FF, NF[0], NF[1], NF[2]), {
        cells: uF,
        topLeft: NF,
        rect: rF,
        textCell: EJ(rF, LF)
      }
    }

    function UJ(FF, LF, yF) {
      const EF = new Map;
      return function(FF, LF, yF) {
        var EF, VF, UF, ZF, pF, uF, HF;
        const NF = VJ(FF, LF, yF[0], yF[1], yF[2]),
          rF = NF ? null !== (EF = NF.textCell) && void 0 !== EF ? EF : NF.rect.anchor : yF,
          AF = LF(rF[0], rF[1], rF[2]);
        return {
          pos: [yF[0], yF[1], yF[2]],
          noticeboardSpan: NF && {
            width: NF.rect.width,
            height: NF.rect.height
          },
          text: null !== (VF = null === AF || void 0 === AF || null === (UF = AF.persisted) || void 0 === UF || null === (ZF = UF.shared) || void 0 === ZF ? void 0 : ZF.text) && void 0 !== VF ? VF : "",
          textSize: null !== (pF = null === AF || void 0 === AF || null === (uF = AF.persisted) || void 0 === uF || null === (HF = uF.shared) || void 0 === HF ? void 0 : HF.textSize) && void 0 !== pF ? pF : null
        }
      }(((FF, yF, EF) => LF.Hp(FF, yF, EF)), ((LF, yF, VF) => {
        const UF = `${LF},${yF},${VF}`;
        return EF.has(UF) || EF.set(UF, (0, lV.b)(FF, LF, yF, VF)), EF.get(UF)
      }), yF)
    }

    function ZJ(FF) {
      if (FF === qp.b) return 0;
      const LF = (0, Xp.e)(FF);
      if (void 0 !== LF && LF <= AZ.MAX_BLOCK_ID) return LF;
      const yF = (0, Xp.e)(FF.split("|")[0]);
      if (void 0 !== yF && yF <= AZ.MAX_BLOCK_ID && (0, AZ.rootMetaDescOf)(yF) === FF) return yF;
      throw new Error(`Invalid block name. You sent ${FF}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
    var pJ = yF(44224);

    function uJ(FF) {
      const LF = null !== FF && 0 !== (vF.v.playerFlags(FF.api.apiView, 0) & vF.xd.CursorAim);
      LF !== (0, pJ.q)() && (0, pJ.Q)(LF, null !== FF)
    }

    function HJ(FF) {
      return (0, kZ.e)(PZ.B, FF)
    }
    var NJ = yF(44443);
    const rJ = new class {
      constructor(FF) {
        this.importGame = FF, this.loads = new Map, this.loaded = new Map
      }
      load(FF) {
        const LF = (0, ZF.Cb)(FF);
        if (!pF.has(LF)) return Promise.resolve(void 0);
        let yF = this.loads.get(LF);
        return yF || (yF = this.importGame(LF).then((FF => {
          const yF = FF.default;
          if ("function" !== typeof yF) throw new Error(`${LF}'s client code has no default-exported factory`);
          return this.loaded.set(LF, yF), yF
        })).catch((FF => {
          throw this.loads.delete(LF), FF
        })), this.loads.set(LF, yF)), yF
      }
      loadedFactory(FF) {
        const LF = (0, ZF.Cb)(FF);
        if (!pF.has(LF)) return;
        const yF = this.loaded.get(LF);
        if (!yF) throw new Error(`${LF}'s client code started before it loaded`);
        return yF
      }
    }((FF => yF(54249)(`./${FF}/${FF}Client`)));
    let AJ = null,
      CJ = null;
    async function JJ(FF) {
      AJ ??= Promise.all([yF.e(127), yF.e(36)]).then((() => yF(65252))).then((FF => {
        CJ = FF.createDefaultClientPlugins
      }), (FF => {
        throw AJ = null, FF
      })), await Promise.all([rJ.load(FF), AJ])
    }

    function GJ(FF) {
      FF.load(new oV(Ap, new Gp, void 0, pp.h))
    }
    let eJ = !1;
    const bJ = new WeakMap;

    function vJ(FF) {
      try {
        FF()
      } catch (LF) {
        console.error("[bloxd-wasm-client] a session-end step failed", LF)
      }
    }

    function QJ(FF, LF) {
      ! function() {
        var FF, LF;
        dE.Howler.volume();
        const yF = dE.Howler;
        null === (FF = yF._autoResume) || void 0 === FF || FF.call(yF), null === (LF = yF._autoSuspend) || void 0 === LF || LF.call(yF)
      }();
      const yF = new qF(LF.core, LF.memory, LF.audio);
      let ZF;
      try {
        ZF = new cp(yF, LF.options)
      } catch (CF) {
        return FF.crash(hp.F, CF), null
      }(0, NF.f)(mp(yF, ZF));
      const pF = new br({
        running: FF,
        api: yF,
        core: LF.core,
        memory: LF.memory,
        staleOr: LF.staleOr,
        reportFault: LF.reportReplayFault,
        options: LF.options,
        sessionInfo: LF.sessionInfo,
        replayShaderPack: LF.replayShaderPack
      });
      (0, CZ.H)();
      const AF = new TZ({
        api: yF,
        tables: ZF,
        sessionInfo: LF.sessionInfo,
        gameFactory: FF => rJ.loadedFactory(FF),
        defaultPlugins: (FF, LF, yF, EF) => {
          if (null === CJ) throw new Error("The default plugins started before they loaded");
          return CJ(FF, LF, yF, EF)
        },
        serverOptions: LF.options,
        onNetEvent: FF => {
          pF.netEvent(FF), LF.onNetEvent(FF)
        },
        playSound: (FF, yF, EF, VF, UF, ZF, pF) => LF.audio.playGame(FF, yF, EF, VF, UF, ZF, pF),
        preloadSounds: FF => {
          LF.audio.preload(DV(FF))
        },
        onSessionEnd: () => {
          vJ(UF.k), vJ(ap), vJ((() => {
            VF.e.closeDialog()
          })), vJ((() => {
            LF.audio.endSession()
          }))
        },
        beforeWrite: LF.beforeWrite,
        beforeOp: LF.beforeOp,
        cameraScreen: wp,
        showCameraFacing: Rp,
        reportCameraFault: LF.reportCameraFault,
        onEventOverflow: LF.onEventOverflow,
        screenBandY: HF.h,
        replayEntities: pF.entityHooks,
        hasPackModel: LF.hasPackModel,
        connectionSuspended: LF.connectionSuspended,
        batchUpdates: FF => {
          (0, EF.unstable_batchedUpdates)(FF)
        }
      });
      return AF.attach(FF), bJ.set(AF, pF), Lp(AF.items, LF.audio), LF.audio.preload(DV(Zp)),
        function(FF) {
          FF.setClientFreeCameraGrant("isDev", !1);
          const LF = LF => {
            FF.setClientFreeCameraGrant("hasDeveloperRank", LF.playerHasRank("developer"))
          };
          wJ.set(FF, (0, uF.l)("userContextUpdated", LF))
        }(AF), eJ || (eJ = !0, (0, uF.l)("appManagerUpdated|menuStack", (FF => {
          0 === FF.length && (0, rF.r)().includes(rF.e) && (0, rF.v)(rF.e)
        }))), AF
    }

    function MJ(FF) {
      try {
        FF.closeGame()
      } finally {
        var LF, yF;
        null === (LF = bJ.get(FF)) || void 0 === LF || LF.stop(), bJ.delete(FF), null === (yF = wJ.get(FF)) || void 0 === yF || yF(), wJ.delete(FF)
      }
    }
    const wJ = new WeakMap
  },
  54209: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => AF,
      f: () => pF
    });
    var EF = yF(9712),
      VF = yF(9693),
      UF = yF(439),
      ZF = yF(6222);
    const pF = {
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
      ...uF("White"),
      ...uF("Orange"),
      ...uF("Magenta"),
      ...uF("Light Blue"),
      ...uF("Yellow"),
      ...uF("Lime"),
      ...uF("Pink"),
      ...uF("Gray"),
      ...uF("Light Gray"),
      ...uF("Cyan"),
      ...uF("Purple"),
      ...uF("Blue"),
      ...uF("Brown"),
      ...uF("Green"),
      ...uF("Red"),
      ...uF("Black"),
      ...uF("Draugr"),
      ...uF("Skull"),
      ...uF("Rainbow"),
      ...HF("Sheep"),
      ...HF("Cow"),
      ...HF("Pig"),
      ...HF("Horse"),
      ...HF("Camel"),
      ...HF("Wolf"),
      ...HF("Deer"),
      ...HF("Wildcat"),
      ...NF("Radar"),
      ...NF("Inactive Radar"),
      ...NF("Active Radar"),
      ...rF("Magenta"),
      ...rF("Light Gray"),
      ...rF("Red"),
      ...rF("White"),
      ...rF("Orange"),
      ...rF("Light Blue"),
      ...rF("Yellow"),
      ...rF("Lime"),
      ...rF("Pink"),
      ...rF("Gray"),
      ...rF("Cyan"),
      ...rF("Purple"),
      ...rF("Blue"),
      ...rF("Brown"),
      ...rF("Green"),
      ...rF("Black"),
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
        const FF = "Lunite Auto Miner";
        return {
          [FF]: {
            positions: [{
              block: FF,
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
          [`${FF}|meta|rot2`]: {
            positions: [{
              block: `${FF}|meta|rot2`,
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
          [`${FF}|meta|rot3`]: {
            positions: [{
              block: `${FF}|meta|rot3`,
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
          [`${FF}|meta|rot4`]: {
            positions: [{
              block: `${FF}|meta|rot4`,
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
        const FF = {
            1: FF => ({
              x: 0,
              z: FF
            }),
            2: FF => ({
              x: FF,
              z: 0
            }),
            3: FF => ({
              x: 0,
              z: -FF
            }),
            4: FF => ({
              x: -FF,
              z: 0
            })
          },
          LF = {};
        for (let yF = 1; yF <= 4; yF++) {
          const VF = 1 === yF ? "" : `|meta|rot${yF}`;
          LF[`${EF.d[0].block}${VF}`] = {
            positions: EF.d.map((LF => {
              let {
                block: EF,
                y: UF,
                z: ZF
              } = LF;
              return {
                block: `${EF}${VF}`,
                y: UF,
                ...FF[yF](ZF)
              }
            }))
          }
        }
        return LF
      }(),
      ... function() {
        const FF = {};
        for (let LF = 1; LF <= EF.q; LF++) {
          const yF = (0, EF.Yb)(LF),
            VF = EF.t[LF - 1],
            UF = [{
              block: yF,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const FF of EF.l)
            for (let LF = 1; LF <= VF; LF++) {
              if ("southwest" === FF && 1 === LF) continue;
              const {
                x: yF,
                z: VF
              } = EF.o[FF];
              UF.push({
                block: (0, EF.Xb)(FF, LF),
                x: yF,
                y: LF - 1,
                z: VF
              })
            }
          FF[yF] = {
            positions: UF
          }
        }
        return FF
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
        const FF = {};
        for (const LF in VF.f) {
          const {
            model: yF,
            meta: EF
          } = VF.f[LF];
          if ("door" === yF && !LF.includes("|") && !LF.startsWith("_") && LF === EF.rootName)
            for (let VF = 1; VF <= 4; VF++)
              for (const yF of [!1, !0]) {
                const EF = (0, ZF.m)(LF, VF, yF);
                FF[EF] = {
                  positions: [{
                    block: EF,
                    x: 0,
                    y: 0,
                    z: 0
                  }, {
                    block: (0, ZF.m)(`_${LF} Top`, VF, yF),
                    x: 0,
                    y: 1,
                    z: 0
                  }]
                }
              }
        }
        return FF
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

    function uF(FF) {
      return {
        [`${FF} Banner`]: {
          positions: [{
            block: `${FF} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${FF} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${FF} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${FF} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${FF} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${FF} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${FF} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${FF} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${FF} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${FF} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${FF} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${FF} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${FF} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${FF} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${FF} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${FF} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${FF} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${FF} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${FF} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${FF} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${FF} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${FF} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${FF} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function HF(FF) {
      const LF = (0, UF.Nb)(FF);
      return {
        [LF]: {
          positions: [{
            block: LF,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${LF} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${LF} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${LF} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${LF}|meta|rot2`]: {
          positions: [{
            block: `${LF}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${LF} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${LF} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${LF} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${LF}|meta|rot3`]: {
          positions: [{
            block: `${LF}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${LF} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${LF} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${LF} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${LF}|meta|rot4`]: {
          positions: [{
            block: `${LF}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${LF} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${LF} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${LF} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function NF(FF) {
      const LF = `_${FF} Back`,
        yF = `_${FF} Dish`;
      return {
        [FF]: {
          positions: [{
            block: FF,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: LF,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: yF,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${FF}|meta|rot2`]: {
          positions: [{
            block: `${FF}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${LF}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${yF}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${FF}|meta|rot3`]: {
          positions: [{
            block: `${FF}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${LF}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${yF}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${FF}|meta|rot4`]: {
          positions: [{
            block: `${FF}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${LF}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${yF}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function rF(FF) {
      const LF = `Small ${FF} Pod`;
      return {
        [LF]: {
          positions: [{
            block: LF,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${FF} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${FF} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const CF in pF) {
      for (const FF of pF[CF].positions)
        if (FF.id = VF.f[FF.block].id, CF === FF.block && (0 !== FF.x || 0 !== FF.y || 0 !== FF.z)) throw new Error(`Multiblock "${CF}" has main block "${FF.block}" at non-origin position (${FF.x}, ${FF.y}, ${FF.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      pF[VF.f[CF].id] = pF[CF]
    }
    const AF = {};
    for (const CF in pF)
      for (const {
          block: FF,
          x: LF,
          y: yF,
          z: EF
        }
        of pF[CF].positions) {
        const UF = {
          mainMultiblock: CF,
          compX: LF,
          compY: yF,
          compZ: EF
        };
        AF[FF] = UF, AF[VF.f[FF].id] = UF
      }
  },
  38861: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => UF,
      g: () => pF,
      i: () => ZF,
      j: () => VF,
      l: () => EF
    });
    const EF = {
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
      VF = "/textures/dayNight/sun.png",
      UF = "/textures/dayNight/moon.png",
      ZF = "/textures/dayNight/stars",
      pF = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  45394: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => uF,
      d: () => UF,
      h: () => pF,
      i: () => ZF,
      l: () => HF
    });
    const EF = 64,
      VF = 8e3,
      UF = 20,
      ZF = 10,
      pF = 5e3,
      uF = pF + 3e3;

    function HF(FF, LF) {
      const yF = JSON.stringify(LF);
      return 0 === FF.length || FF.length > EF || yF.length > VF ? (console.error(`Not sending game message ${JSON.stringify(FF.slice(0,EF))}: its type must be 1-${EF} characters and its data's JSON at most ${VF} (${yF.length})`), null) : {
        Qu: FF,
        Mu: yF
      }
    }
  },
  44121: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => UF,
      i: () => pF
    });
    var EF = yF(439),
      VF = yF(9769);
    const UF = new Set(VF.i),
      ZF = new Map;

    function pF(FF, LF) {
      let yF = ZF.get(LF);
      void 0 === yF && (yF = new Map, ZF.set(LF, yF));
      let VF = yF.get(FF);
      return void 0 === VF && (VF = `${FF}${(0,EF.q)(LF)}`, yF.set(FF, VF)), VF
    }
  },
  54216: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF
    });
    const EF = {
      Sp: 1,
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
  54249: (FF, LF, yF) => {
    var EF = {
      "./bedwars/bedwarsClient": [65322, 188, 143, 287, 227, 10],
      "./bridgeBattle/bridgeBattleClient": [65443, 11],
      "./buildAFactory2/buildAFactory2Client": [65445, 102, 101, 103, 99, 224, 12],
      "./carDash/carDashClient": [65501, 103, 13],
      "./classic/classicClient": [65509, 14],
      "./classic/smp2/smp2Client": [65514, 15],
      "./clutch/clutchClient": [65535, 16],
      "./containmentBreach/containmentBreachClient": [65544, 17],
      "./cooking/cookingClient": [65662, 18],
      "./defusal/defusalClient": [65669, 19],
      "./frontline/frontlineClient": [65677, 102, 101, 103, 99, 20],
      "./goalRush/goalRushClient": [65700, 21],
      "./greenville/greenvilleClient": [65709, 223, 177, 22],
      "./hideseek/hideseekClient": [65812, 23],
      "./luckyBedwars/luckyBedwarsClient": [65821, 188, 143, 287, 227, 24],
      "./murderMystery/murderMysteryClient": [65823, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [65826, 26],
      "./oneBlock/oneBlockClient": [65828, 27],
      "./plots/plotsClient": [65844, 224, 28],
      "./pvpCiv/pvpCivClient": [65912, 29],
      "./secretSanta/secretSantaClient": [65918, 223, 30],
      "./shooting/shootingClient": [65936, 143, 287, 31],
      "./skyIslands/skyIslandsClient": [65939, 32],
      "./skyblock/skyblockClient": [65948, 102, 321, 127, 177, 33],
      "./snowballForts/snowballFortsClient": [66039, 223, 34],
      "./tsunami/tsunamiClient": [66044, 35]
    };

    function VF(FF) {
      if (!yF.o(EF, FF)) return Promise.resolve().then((() => {
        var LF = new Error("Cannot find module '" + FF + "'");
        throw LF.code = "MODULE_NOT_FOUND", LF
      }));
      var LF = EF[FF],
        VF = LF[0];
      return Promise.all(LF.slice(1).map(yF.e)).then((() => yF(VF)))
    }
    VF.keys = () => Object.keys(EF), VF.id = 54249, FF.exports = VF
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);